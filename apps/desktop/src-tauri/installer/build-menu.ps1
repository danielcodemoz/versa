$ErrorActionPreference='Stop'
Push-Location $PSScriptRoot
try {
    $compiler = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
    $generator = Join-Path $env:TEMP ("VersaCover-" + [Guid]::NewGuid().ToString("N") + ".exe")
    try {
        & $compiler /nologo /r:System.Drawing.dll /out:$generator VersaCover.cs
        if ($LASTEXITCODE) {throw 'Cover compilation failed'}
        & $generator "$PSScriptRoot\sidebar-hd.bmp"
        if ($LASTEXITCODE) {throw 'Cover rendering failed'}
    } finally {
        if (Test-Path -LiteralPath $generator) {Remove-Item -LiteralPath $generator}
    }
    $vs=Get-ChildItem "$env:ProgramFiles\Microsoft Visual Studio\*\*\VC\Tools\MSVC\*" -Directory |
        Where-Object { Test-Path "$_\bin\Hostx64\x64\cl.exe" } | Sort-Object Name -Descending | Select-Object -First 1
    $kits=[Environment]::GetFolderPath('ProgramFilesX86')+'\Windows Kits\10'
    $sdk=(Get-ChildItem "$kits\Include" -Directory | Sort-Object Name -Descending | Select-Object -First 1).Name
    if(!$vs -or !$sdk){throw 'Visual Studio C++ x64 and Windows SDK required'}
    $env:PATH="$vs\bin\Hostx64\x64;$env:PATH"
    $env:INCLUDE="$vs\include;$kits\Include\$sdk\um;$kits\Include\$sdk\ucrt;$kits\Include\$sdk\shared"
    $env:LIB="$vs\lib\x64;$kits\Lib\$sdk\um\x64;$kits\Lib\$sdk\ucrt\x64"
    $opts=@('/nologo','/MT','/O2','/std:c++17','/EHsc','/utf-8','menu.cpp','User32.lib','Shell32.lib','Ole32.lib','Uuid.lib')
    & cl.exe @opts /DTEST_MENU /Fe:test-menu.exe
    if($LASTEXITCODE){throw 'Menu test compilation failed'}
    & .\test-menu.exe
    if($LASTEXITCODE){throw 'Menu test failed'}
    & cl.exe @opts /LD /Fe:VersaMenu.dll
    if($LASTEXITCODE){throw 'Explorer menu compilation failed'}
} finally {Pop-Location}
$ErrorActionPreference="Stop"
$work=Join-Path $env:TEMP ("versa-menu-"+[guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $work |Out-Null
$hook=Get-Content -Raw -LiteralPath "$PSScriptRoot\branding.nsh"
$hook=$hook.Substring($hook.IndexOf('!define VERSA_CLSID'))
$hook=$hook.Substring(0,$hook.IndexOf('!macro NSIS_HOOK_PREUNINSTALL'))
# Keep extraction and cleanup identical. Redirect the registration target to
# a test record without touching COM, the shell or the real user installation.
$hook=($hook -split "\r?\n"|ForEach-Object {
    if($_ -like '*WriteRegStr*InprocServer32*""*'){'    WriteINIStr "$INSTDIR\probe.ini" "menu" "path" "$INSTDIR\$R1"'}
    elseif($_ -notmatch 'WriteRegStr|SHChangeNotify'){$_}
}) -join [Environment]::NewLine
Set-Content -LiteralPath "$work\hooks.nsh" -Encoding ascii -Value $hook
Set-Content -LiteralPath "$work\VersaMenu.dll" -Value 'new fixture' -Encoding ascii
@'
Unicode True
Name "Versa test"
OutFile "test.exe"
RequestExecutionLevel user
SilentInstall silent
InstallDir "$EXEDIR\test"
!include "hooks.nsh"
Section
  !insertmacro NSIS_HOOK_POSTINSTALL
SectionEnd
'@ | Set-Content -LiteralPath "$work\probe.nsi" -Encoding ascii
$compiler=Join-Path $env:LOCALAPPDATA 'tauri\NSIS\makensis.exe'
if(!(Test-Path -LiteralPath $compiler)){$compiler=Join-Path $env:USERPROFILE 'AppData\Local\tauri\NSIS\makensis.exe'}
if(!(Test-Path -LiteralPath $compiler)){$compiler=Join-Path ${env:ProgramFiles(x86)} 'NSIS\makensis.exe'}
& $compiler /V2 "$work\probe.nsi"
if($LASTEXITCODE){throw "NSIS"}
$dir=New-Item -ItemType Directory -Path "$work\test"
$legacy=Join-Path $dir 'VersaMenu.dll'
Set-Content -LiteralPath $legacy -Value 'previous' -Encoding ascii
function Invoke-MenuFixture {
    $p=Start-Process -FilePath "$work\test.exe" -WindowStyle Hidden -Wait -PassThru
    if($p.ExitCode){throw 'upgrade'}
    $path=((Get-Content "$dir\probe.ini"|Where-Object {$_ -match '^path='}) -replace '^path=','')
    if(!(Test-Path -LiteralPath $path) -or ((Get-FileHash -LiteralPath $path).Hash -ne (Get-FileHash "$work\VersaMenu.dll").Hash)){throw "content"}
    return $path
}
$one=[IO.File]::OpenRead($legacy)
try{
    $a=Invoke-MenuFixture
    $two=[IO.File]::OpenRead($a)
    try{
        $b=Invoke-MenuFixture
        if($a -eq $b -or !(Test-Path $legacy) -or !(Test-Path $a)){throw 'locked files'}
    }finally{$two.Dispose()}
}finally{$one.Dispose()}
$c=Invoke-MenuFixture
if((Test-Path $legacy) -or (Test-Path $b) -or $c -eq $b){throw 'cleanup'}
'OK: locked legacy, locked current, verified payload, slot reuse and cleanup'

fn main() {
    #[cfg(all(windows, target_arch="x86_64"))]
    if std::env::var("TARGET").unwrap_or_default().starts_with("x86_64-pc-windows") {
        compile_updates();
    }

    tauri_build::build()
}

#[cfg(all(windows, target_arch="x86_64"))]
fn compile_updates() {
    use std::process::Command;
    println!("cargo:rerun-if-changed=updates/ReleaseCheck.cs");
    println!("cargo:rerun-if-changed=tauri.conf.json");
    let source = std::fs::read_to_string("updates/ReleaseCheck.cs").unwrap();
    assert!(source.contains(&format!("Installed = \"{}\"", env!("CARGO_PKG_VERSION"))), "Update the installed release number in ReleaseCheck.cs");
    let bin = std::path::Path::new("updates/output");
    std::fs::create_dir_all(bin).unwrap();
    let csc = std::path::PathBuf::from(std::env::var_os("WINDIR").unwrap())
        .join(r"Microsoft.NET\Framework64\v4.0.30319\csc.exe");
    for (name, mode, define) in [
        ("CheckTests.exe", "/target:exe", "/define:CHECK_TESTS"),
        ("CheckUpdates.exe", "/target:winexe", "/optimize+"),
    ] {
        let status = Command::new(&csc)
            .args(["/nologo", "/codepage:65001", "/platform:x64", "/reference:System.Web.Extensions.dll",
                   "/reference:System.Windows.Forms.dll", mode, define])
            .arg(format!("/out:updates/output/{name}"))
            .arg("updates/ReleaseCheck.cs")
            .status().expect("Windows Framework C# compiler required");
        assert!(status.success(), "Windows updater build failed");
    }
    assert!(Command::new(bin.join("CheckTests.exe")).status().unwrap().success());
}

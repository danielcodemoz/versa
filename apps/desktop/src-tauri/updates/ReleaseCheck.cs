// Windows x64, .NET Framework 4.x. Built next to the app; no service or scheduled task.
using System;
using System.IO;
using System.Net;
using System.Text;
using System.Windows.Forms;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Threading;
using System.Diagnostics;
using System.Web.Script.Serialization;
using System.Text.RegularExpressions;
using System.Globalization;

internal static class ReleaseCheck {
    const string Product = "Versa", Repo = "danielcodemoz/versa";
    const string Prefix = "v", Pattern = "Versa-Setup-{v}.exe", Installed = "0.1.9";
    const string Api = "https://api.github.com/repos/" + Repo + "/releases?per_page=50";
    static readonly bool En = CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "en";
    static string T(string pt, string en) { return En ? en : pt; }
    static readonly string Title = Product + T(" · Actualizações", " · Updates");
    static readonly string Root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "DanielPro", Product, "Updates");
    public sealed class Asset {
        public string name, digest, browser_download_url, state;
        public long size;
    }
    public sealed class Release {
        public string tag_name;
        public bool draft, prerelease;
        public Asset[] assets;
    }
    internal static Version Parse(string s) {
        Version v;
        if (s == null || !Regex.IsMatch(s, @"\A(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})\z") || !Version.TryParse(s, out v)) return null;
        return v;
    }
    internal static Asset Select(Release[] list, out Version best) {
        best = Parse(Installed.Split('-')[0]);
        bool candidate = Installed.Contains("-");
        Asset found = null;
        if (list == null || best == null) return null;
        foreach (Release r in list) {
            if (r == null || r.draft || r.prerelease || r.assets == null || r.tag_name == null || !r.tag_name.StartsWith(Prefix, StringComparison.Ordinal)) continue;
            Version v = Parse(r.tag_name.Substring(Prefix.Length));
            if (v == null || v < best || (v == best && !candidate)) continue;
            string name = Pattern.Replace("{v}", v.ToString());
            string url = "https://github.com/" + Repo + "/releases/download/" + r.tag_name + "/" + name;
            foreach (Asset a in r.assets) {
                if (a == null || a.name != name || a.state != "uploaded" || a.browser_download_url != url ||
                    a.size < 100000 || a.size > 1073741824 || a.digest == null || !Regex.IsMatch(a.digest, @"\Asha256:[a-f0-9]{64}\z")) continue;
                best = v; candidate = false; found = a; break;
            }
        }
        return found;
    }
    static bool Ask(string s) {
        return MessageBox.Show(s, Title, MessageBoxButtons.YesNo, MessageBoxIcon.Question,
            MessageBoxDefaultButton.Button2) == DialogResult.Yes;
    }
    static void Info(string s) { MessageBox.Show(s, Title, MessageBoxButtons.OK, MessageBoxIcon.Information); }
    static void Fetch(string url, Stream output, long limit, bool binary) {
        Uri uri = new Uri(url);
        for (int i=0; i<4; i++) {
            var req = (HttpWebRequest)WebRequest.Create(uri);
            req.UserAgent = "DanielPro-UpdateCheck";
            req.Timeout = req.ReadWriteTimeout = 20000;
            req.AllowAutoRedirect = false;
            using (var res = (HttpWebResponse)req.GetResponse()) {
                if (binary && ((int)res.StatusCode == 302 || (int)res.StatusCode == 307)) {
                    uri = new Uri(uri, res.Headers["Location"]);
                    if (uri.Scheme != "https" || !uri.IsDefaultPort || uri.UserInfo.Length != 0 ||
                        (uri.Host != "release-assets.githubusercontent.com" && uri.Host != "objects.githubusercontent.com")) throw new InvalidDataException();
                    continue;
                }
                if (res.StatusCode != HttpStatusCode.OK || res.ContentLength > limit) throw new InvalidDataException();
                using (var stream = res.GetResponseStream()) {
                    var buffer = new byte[65536]; int n;
                    while ((n = stream.Read(buffer,0,buffer.Length)) > 0) {
                        if (output.Length + n > limit) throw new InvalidDataException();
                        output.Write(buffer,0,n);
                    }
                }
                return;
            }
        }
        throw new InvalidDataException();
    }
    static void Verify(Stream f, Asset a) {
        if (f.Length != a.size) throw new InvalidDataException();
        f.Position=0;
        using (var sha = SHA256.Create()) {
            if ("sha256:" + BitConverter.ToString(sha.ComputeHash(f)).Replace("-","").ToLowerInvariant() != a.digest)
                throw new InvalidDataException();
        }
    }
    static bool Consent(bool manual) {
        string pref = Path.Combine(Root,"automatic.txt");
        if (!manual && File.Exists(pref)) return File.ReadAllText(pref) == "yes";
        var choice = MessageBox.Show(T("Procurar actualizações no GitHub ao abrir? Apenas é consultada a lista pública de versões. Nenhum ficheiro pessoal é enviado. Escolhe Não para usar apenas a verificação manual.",
            "Check GitHub for updates on startup? Only the public release list is requested. No personal files are sent. Choose No for manual checks only."),
            Title, MessageBoxButtons.YesNoCancel, MessageBoxIcon.Question, MessageBoxDefaultButton.Button2);
        if (choice == DialogResult.Cancel) return false;
        bool auto = choice == DialogResult.Yes;
        File.WriteAllText(pref,auto ? "yes" : "no");
        return manual || auto;
    }
#if CHECK_TESTS
    public static void Main() {
        Version version;
        var tag = Prefix + "99999.0.0";
        var name = Pattern.Replace("{v}", "99999.0.0");
        var asset = new Asset { name=name, state="uploaded", size=123456, digest="sha256:"+new string('a',64),
            browser_download_url="https://github.com/"+Repo+"/releases/download/"+tag+"/"+name };
        var release = new Release {tag_name=tag,assets=new[]{asset}};
        var list = new[]{release};
        if (Select(list,out version)!=asset || version.ToString()!="99999.0.0") throw new Exception("stable");
        release.prerelease=true;
        if (Select(list,out version)!=null) throw new Exception("preview");
        release.prerelease=false;
        asset.browser_download_url+=".other";
        if (Select(list,out version)!=null) throw new Exception("origin");
        if (Parse("1.2")!=null || Parse("0.1.0-beta")!=null || Parse("01.0.0")!=null) throw new Exception("version");
        var f=new MemoryStream(new byte[123456]);
        try { Verify(f,asset); throw new Exception("tamper"); } catch (InvalidDataException) {}
        Console.WriteLine("PASS "+Product);
    }
#else
    [STAThread]
    public static void Main(string[] args) {
        if (!Environment.Is64BitProcess || new WindowsPrincipal(WindowsIdentity.GetCurrent()).IsInRole(WindowsBuiltInRole.Administrator)) return;
        bool manual = args.Length == 0, notify = manual;
        try {
            Process parent = null;
            if (!manual) {
                int pid;
                if (args.Length!=1 || !int.TryParse(args[0],out pid)) return;
                parent = Process.GetProcessById(pid);
                if (parent.WaitForExit(10000)) return;
            }
            bool created;
            using (var guard = new Mutex(true, @"Local\DanielPro-Updates-versa", out created)) {
                if (!created) return;
                Directory.CreateDirectory(Root);
                if (!Consent(manual)) return;
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                Version newer;
                Asset item;
                using (var data=new MemoryStream()) {
                    Fetch(Api,data,4194304,false);
                    var parser=new JavaScriptSerializer { MaxJsonLength=4194304 };
                    item=Select(parser.Deserialize<Release[]>(Encoding.UTF8.GetString(data.ToArray())),out newer);
                }
                if (parent!=null && parent.HasExited) return;
                if (item==null) {
                    if (manual) Info(T("Não foi encontrado um instalador estável mais recente.","No newer stable installer was found."));
                    return;
                }
                if (!Ask(Product+" "+Installed+" → "+newer+"\n"+item.name+" ("+Math.Ceiling(item.size/1048576.0)+" MiB)\n\n"+T("Descarregar do GitHub?","Download from GitHub?"))) return;
                notify=true;
                var dir=Directory.CreateDirectory(Path.Combine(Root,Guid.NewGuid().ToString("N")));
                string path=Path.Combine(dir.FullName,item.name);
                string incomplete=path+".part";
                try {
                    using (var f=new FileStream(incomplete,FileMode.CreateNew,FileAccess.ReadWrite,FileShare.None)) {
                        Fetch(item.browser_download_url,f,item.size,true);
                        Verify(f,item);
                    }
                    File.Move(incomplete,path);
                } finally { if (File.Exists(incomplete)) File.Delete(incomplete); }
                File.WriteAllText(path+":Zone.Identifier","[ZoneTransfer]\r\nZoneId=3\r\n",Encoding.ASCII);
                if (!Ask(T("SHA-256 confirmado. Guarda o trabalho e fecha a aplicação. Abrir o instalador depois de fechar?","SHA-256 verified. Save your work and close the app. Open the installer after closing?")+"\n\n"+path)) return;
                if (parent!=null && !parent.WaitForExit(180000)) {
                    Info(T("Aplicação ainda aberta. Instalador guardado em ","App still open. Installer saved in ")+path);
                    return;
                }
                using (var f=new FileStream(path,FileMode.Open,FileAccess.Read,FileShare.Read)) {
                    Verify(f,item);
                    Process.Start(new ProcessStartInfo(path){UseShellExecute=true,WorkingDirectory=dir.FullName});
                }
            }
        } catch (Exception) {
            if (notify) Info(T("Não foi possível concluir a actualização. A instalação actual foi preservada.","Could not complete the update. The existing installation was preserved."));
        }
    }
#endif
}

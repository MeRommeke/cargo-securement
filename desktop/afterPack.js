// When the Windows app is built on Linux (no wine), electron-builder cannot set the .exe icon and version info.
// This hook does it in plain JavaScript (resedit). On a Windows build machine electron-builder does it itself.
const path = require("path"), fs = require("fs");
exports.default = async function (ctx) {
  if (ctx.electronPlatformName !== "win32" || process.platform === "win32") return;
  const ResEdit = await import("resedit").then(m => m.default || m);
  const name = ctx.packager.appInfo.productFilename, version = ctx.packager.appInfo.version;
  const exe = path.join(ctx.appOutDir, `${name}.exe`);
  const data = fs.readFileSync(exe);
  const pe = ResEdit.NtExecutable.from(data, { ignoreCert: true });
  const res = ResEdit.NtExecutableResource.from(pe);
  const ico = ResEdit.Data.IconFile.from(fs.readFileSync(path.join(__dirname, "build", "icon.ico")));
  const groups = ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
  const target = groups.length ? groups[0] : { id: 1, lang: 1033 };
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries, target.id, target.lang, ico.icons.map(i => i.data));
  const vi = ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0];
  if (vi) {
    const [a, b, c] = version.split(".").map(n => parseInt(n, 10) || 0);
    vi.setFileVersion(a, b, c, 0, 1033); vi.setProductVersion(a, b, c, 0, 1033);
    vi.setStringValues({ lang: 1033, codepage: 1200 }, {
      ProductName: "Cargo Securement Intelligence", FileDescription: "Cargo Securement Intelligence",
      CompanyName: "Marc Rom", LegalCopyright: "© 2026 Marc Rom", OriginalFilename: `${name}.exe`, InternalName: name
    });
    vi.outputToResourceEntries(res.entries);
  }
  res.outputResource(pe);
  fs.writeFileSync(exe, Buffer.from(pe.generate()));
  console.log("  • exe icon and version info set (resedit)");
};

// Sets one version number everywhere:  node tools/set-version.js 1.4.0
//   web/data/stowwise-data.js  (meta.calculator, shown in the app and on the PDF)
//   web/sw.js                  (phone app cache – phones pick up the new version)
//   desktop/package.json       (installer version)
const fs = require("fs"), path = require("path");
const v = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(v || "")) { console.error("Usage: node tools/set-version.js 1.4.0"); process.exit(1); }
const root = path.join(__dirname, "..");
const edit = (f, fn) => { const p = path.join(root, f); fs.writeFileSync(p, fn(fs.readFileSync(p, "utf8"))); console.log("updated", f); };
edit("web/data/stowwise-data.js", s => s.replace(/"calculator":\s*"[^"]*"/, `"calculator": "${v.replace(/\.0$/, "")}"`));
edit("web/sw.js", s => s.replace(/const VERSION = "[^"]*"/, `const VERSION = "cs-${v}"`));
edit("desktop/package.json", s => { const j = JSON.parse(s); j.version = v; return JSON.stringify(j, null, 2) + "\n"; });
console.log(`Now commit, then:  git tag v${v} && git push --tags`);

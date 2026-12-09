// Copies the calculator (../web) into this folder so the desktop app carries the same page as the phone app.
const fs = require("fs"), path = require("path");
const src = path.join(__dirname, "..", "web"), dst = path.join(__dirname, "web");
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log("web copied to", dst);

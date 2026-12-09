// Cargo Securement Intelligence – desktop app (Windows and macOS).
// The window shows the same calculator page as the phone app (web/index.html), fully offline.
// Save and PDF report ask where to put the file; calculation files (.json) open from Explorer / Finder.
const { app, BrowserWindow, Menu, shell, dialog, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

let win = null;
let pendingFile = null;            // a file given at start-up, opened once the page is ready
let lastDir = null;                // the folder the user saved to last

const isMac = process.platform === "darwin";
const fileArg = argv => argv.slice(1).find(a => /\.json$/i.test(a) && fs.existsSync(a));

function sendFile(file){
  if (!file) return;
  try {
    const txt = fs.readFileSync(file, "utf8");
    if (win && !win.webContents.isLoading()) win.webContents.send("open-file", txt);
    else pendingFile = file;
  } catch (e) { dialog.showErrorBox("Could not open the file", String(e.message || e)); }
}

function clickInPage(id){
  if (win) win.webContents.executeJavaScript(`document.getElementById(${JSON.stringify(id)})?.click()`).catch(() => {});
}

function createWindow(){
  win = new BrowserWindow({
    width: 1460, height: 920, minWidth: 380, minHeight: 560,
    title: "Cargo Securement Intelligence",
    backgroundColor: "#FFFFFF",
    icon: path.join(__dirname, "web", "icons", "icon-512.png"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, sandbox: true, spellcheck: false }
  });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  win.webContents.on("did-finish-load", () => { if (pendingFile){ const f = pendingFile; pendingFile = null; sendFile(f); } });

  // links to other sites open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/i.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("file:")) { e.preventDefault(); if (/^https?:/i.test(url)) shell.openExternal(url); } });

  // Save / PDF report: a normal "Save as" dialog, starting in Documents (or the last folder used)
  win.webContents.session.on("will-download", (_e, item) => {
    const start = lastDir || app.getPath("documents");
    item.setSaveDialogOptions({ title: "Save", defaultPath: path.join(start, item.getFilename()) });
    item.once("done", (_ev, state) => { if (state === "completed") lastDir = path.dirname(item.getSavePath()); });
  });
}

function buildMenu(){
  const t = [
    ...(isMac ? [{ role: "appMenu" }] : []),
    { label: "File", submenu: [
      { label: "New calculation", accelerator: "CmdOrCtrl+N", click: () => clickInPage("new-calc") },
      { label: "Open…", accelerator: "CmdOrCtrl+O", click: async () => {
          const r = await dialog.showOpenDialog(win, { title: "Open a calculation", defaultPath: lastDir || app.getPath("documents"), filters: [{ name: "Cargo Securement calculation", extensions: ["json"] }], properties: ["openFile"] });
          if (!r.canceled && r.filePaths[0]){ lastDir = path.dirname(r.filePaths[0]); sendFile(r.filePaths[0]); }
        } },
      { label: "Save…", accelerator: "CmdOrCtrl+S", click: () => clickInPage("save-calc") },
      { label: "PDF report…", accelerator: "CmdOrCtrl+P", click: () => clickInPage("dl-pdf") },
      { type: "separator" },
      isMac ? { role: "close" } : { role: "quit", label: "Exit" }
    ] },
    { label: "Edit", submenu: [{ role: "undo" }, { role: "redo" }, { type: "separator" }, { role: "cut" }, { role: "copy" }, { role: "paste" }, { role: "selectAll" }] },
    { label: "View", submenu: [{ role: "resetZoom" }, { role: "zoomIn" }, { role: "zoomOut" }, { type: "separator" }, { role: "togglefullscreen" }, { type: "separator" }, { role: "reload" }, { role: "toggleDevTools" }] },
    { label: "Help", submenu: [{ label: "About Cargo Securement Intelligence", click: () => dialog.showMessageBox(win, {
        type: "info", title: "About", message: "Cargo Securement Intelligence",
        detail: `Version ${app.getVersion()}\nCalculation after the IMO/ILO/UNECE CTU Code (2014), Annex 7.\nIndicative calculation – not a certificate.`
      }) }] }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(t));
}

// one window only: opening a second copy (or a .json file) goes to the running app
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", (_e, argv) => {
    if (win){ if (win.isMinimized()) win.restore(); win.focus(); }
    sendFile(fileArg(argv));
  });
  app.on("open-file", (e, file) => { e.preventDefault(); if (app.isReady()) sendFile(file); else pendingFile = file; });   // macOS Finder
  app.whenReady().then(() => {
    buildMenu();
    createWindow();
    const f = fileArg(process.argv); if (f) pendingFile = f;
    app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
  app.on("window-all-closed", () => { if (!isMac) app.quit(); });
}

ipcMain.handle("app-version", () => app.getVersion());

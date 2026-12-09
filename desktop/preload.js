// Bridge between the desktop app and the calculator page: only what the page needs, nothing else.
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("desktopApp", {
  platform: process.platform,
  version: () => ipcRenderer.invoke("app-version"),
  onOpenFile: cb => ipcRenderer.on("open-file", (_e, txt) => cb(txt))
});

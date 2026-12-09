# Cargo Securement Intelligence

One calculator, three ways to use it:

| Where | What | How it is made |
|---|---|---|
| Windows | Installer (`Cargo-Securement-Intelligence-Setup-x.y.z.exe`) | GitHub builds it on a Windows machine |
| Mac | App in a `.dmg` (Intel and Apple Silicon) | GitHub builds it on a Mac |
| iPhone / Android | Home-screen web app, works offline | GitHub Pages hosts the `web` folder |

All three run the same page: `web/index.html` with `web/js/engine.js` (the calculation), `web/js/ui.js` (the page) and `web/data/stowwise-data.js` (products, pallets, containers, friction, commodities).

## Folders

- `web/` – the calculator. Change the calculation, data or layout here only.
- `desktop/` – the desktop wrapper (Electron): window, File menu, Save/Open dialogs, double-click a saved `.json` to open it.
- `.github/workflows/build.yml` – the automatic builds.
- `tools/set-version.js` – sets one version number everywhere.

## Making a new version

```
node tools/set-version.js 1.4.0
git commit -am "Version 1.4.0"
git tag v1.4.0
git push && git push --tags
```

About 10 minutes later, the **Releases** page of the repository has the Windows installer and the Mac `.dmg`, and the phone app is updated. Phones pick up the new version the next time the app is opened with a connection.

## Installing

**Windows:** run the installer. Until the installer is code-signed, Windows SmartScreen shows "Windows protected your PC": click **More info → Run anyway**.

**Mac:** open the `.dmg` and drag the app into Applications. Until it is signed and notarised by Apple, the first start is blocked: open **System Settings → Privacy & Security** and click **Open Anyway** (once).

**iPhone:** open the phone-app link in **Safari** → Share button → **Add to Home Screen**.
**Android:** open the link in **Chrome** → menu ⋮ → **Install app** (or *Add to Home screen*).
The app then starts from its own icon, full screen, and works without a connection.

## Signing later (optional)

- Apple: Apple Developer Program (about €99/year) → add the certificate and notarisation secrets to the repository and remove `CSC_IDENTITY_AUTO_DISCOVERY: "false"` for the Mac build.
- Windows: a code-signing certificate (about €200–400/year, or Azure Trusted Signing) → add it as a repository secret.

## Hosting the phone app

GitHub Pages is free for **public** repositories. For a **private** repository it needs a paid GitHub plan (Pro, about $4/month); the alternative is Cloudflare Pages (free, also for private repositories), pointed at the `web` folder.

## Running it on your own computer

```
cd desktop
npm install
npm start
```

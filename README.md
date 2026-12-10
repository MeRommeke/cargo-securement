# Cargo Securement Intelligence

Cargo securement calculator (IMO/ILO/UNECE CTU Code 2014) with load diagram and PDF report.

**Link for users:** https://rommarc.github.io/cargo-securement/

It runs in any browser on Windows, Mac, iPhone and Android. On a phone it can be added to the home screen and then also works offline:
- **iPhone:** open the link in **Safari** → Share button → **Add to Home Screen**.
- **Android:** open the link in **Chrome** → menu ⋮ → **Install app** (or *Add to Home screen*).

Everyone always gets the latest version: phones and browsers pick it up the next time the page is opened with a connection.

## Folders

- `web/` – the calculator: `index.html`, `js/engine.js` (the calculation), `js/ui.js` (the page) and `data/stowwise-data.js` (products, pallets, containers, friction, commodities).
- `.github/workflows/build.yml` – publishes the `web` folder to GitHub Pages on every push to `main`.
- `tools/set-version.js` – sets the version number (shown in the app and on the PDF, and refreshes the phone cache).

## Making a new version

```
node tools/set-version.js 1.4.0
git commit -am "Version 1.4.0"
git push
```

About a minute later the link shows the new version.

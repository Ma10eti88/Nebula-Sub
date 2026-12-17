# Nebula Subs — GitHub Pages PWA

This package wraps the supplied Nebula Subs Subtitle Studio page as an installable Progressive Web App.

## Publish with GitHub Pages

1. Create a new GitHub repository (for example, `nebula-subs`).
2. Upload **all files and folders in this package** to the repository's root. Keep `index.html`, `manifest.webmanifest`, and `sw.js` together; keep the `icons` folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Open the URL shown in Settings → Pages.
7. Visit the site once while online. On a supported browser, use its **Install app** / **Add to Home Screen** option.

## What works offline

The service worker caches the app shell (HTML, manifest and icons), so the page can reopen offline after its first successful visit. User-selected media and subtitle files are processed locally in the browser and are not uploaded by the app.

Translation providers, Google Fonts, the Whisper model download, and the optional Cobalt downloader server are external services; those features may need an internet connection. The app shell being available offline does not mean every external feature works offline.

## Updating the app

After changing files, upload/commit the new versions to GitHub. If you change the app shell and want clients to receive a fresh cache, increment `CACHE_NAME` in `sw.js` (for example, `nebula-subs-shell-v2`).

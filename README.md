# Collect

A web app that keeps pictures, files, links and text in one place on your phone. Everything you add stays in the browser on your device; nothing is uploaded.

`index.html` is the whole app. `sw.js` lets it open offline, and `manifest.webmanifest` and the icons are for the Home Screen.

Saved items live in the IndexedDB database `collect` (stores `state`, `files`, `prev`). Keep those names, or convert old data, when changing the app.

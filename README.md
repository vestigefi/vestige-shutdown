# Vestige shutdown page

Static page served at https://vestige.fi via GitHub Pages after Vestige shut down on December 31st, 2026.

- `index.html` / `404.html`: the shutdown page (404 catches all old app routes).
- `sw.js`: replaces the old app's cached service worker, clears its caches and unregisters itself.
- `CNAME`: custom domain for GitHub Pages.

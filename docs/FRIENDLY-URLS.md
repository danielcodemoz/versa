# Friendly public web URLs

Live GETs on 1 December 2026 confirmed the existing server already maps `/editor`, `/windows` and `/pro` to the corresponding public pages (200 with correct page titles). Public navigation and canonical URLs use those aliases. The physical HTML entries, legacy links, Tauri desktop mode (`/desktop.html?desktop=main`, `/desktop-editor.html`), downloads, assets, workers and conversion/API paths remain unchanged. The Vite dev and preview servers map only the three exact routes (query preserved) to mirror production.

**Before publication** regenerate committed `dist/` via `npm ci && npm run build` in an authorized isolated environment and commit all generated changes. Run the complete Playwright suite and the new friendly-routes tests; then verify public routes, old routes and downloads after deployment. Do not merge source-only changes without the regenerated build. No server routing change is required for the three verified aliases.

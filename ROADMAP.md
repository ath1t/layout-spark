# Layout Spark Roadmap

Versioned plan. Each version is one reviewable change with concrete checks.
Merged, deployed, and device-confirmed are tracked as separate states.

## v1.0 — Shipped

- [x] Single-file random poster-layout generator: 28 layouts, 3 formats (Poster/Square/Story), 4 palettes
- [x] Editable brand, headline, product, contact
- [x] Desktop/mobile preview, dark mode, SVG download
- [x] Live at https://ath1t.is-a.dev/layout-spark/

Checks: live page 200; JS syntax valid; user text escaped in preview and SVG.

## v1.1 — Audit fixes (this change)

- [x] Watermark is `Developed by Thio © 2026` in preview, SVG export, and README
- [x] SVG export text wraps and scales to fit its block (fit-to-box), matching the preview for long text in all formats
- [x] PNG export (2×) beside SVG, same presentation
- [x] README: live link, correct `index.html` filename
- [x] MIT LICENSE
- [x] Meta description, Open Graph/Twitter tags, canonical, inline favicon
- [x] Accessibility: `aria-pressed` toggles, live-region announcements, `focus-visible`, dark-mode contrast fix
- [x] Dark mode persists and follows `prefers-color-scheme`; `prefers-reduced-motion` respected
- [x] Generate never repeats the same layout consecutively
- [x] `tests/test.mjs` covers text-fit bounds and XML escaping

Checks: `node tests/test.mjs` passes (long text, all formats, narrow/rotated boxes); live page verified after deploy. Device confirmation pending Thio.

## v1.2 — Composition control

- [ ] Seed in URL (`?seed=`) so a layout can be shared and reproduced
- [ ] History: back/forward through generated layouts, undo
- [ ] Lock individual blocks (logo/headline/product/contact) while regenerating the rest
- [ ] Save content + palette + format locally and restore on reload

Checks: shared seed URL reproduces the exact layout; locked blocks unchanged across 20 generations; reload restores state.

## v1.3 — Export quality

- [ ] Export size options (1×/2×/4× PNG, print-size SVG)
- [ ] Optional transparent background
- [ ] Font choice for export with embedded fallback note

Checks: exported PNG dimensions match the chosen scale for all 3 formats; SVG opens in a browser and Inkscape without missing-font errors.

## v1.4 — Layout library

- [ ] More layout families (Swiss grid, brutalist, Y2K) with a family filter
- [ ] Bounds pass: no block unintentionally clipped or colliding with edition/watermark/footer
- [ ] Layout thumbnails to pick a composition directly

Checks: bounds test over every layout × format; thumbnail click renders that exact layout.

## v2.0 — Release

- [ ] Version number in UI and README, changelog, tagged GitHub release
- [ ] README screenshots (needs Thio's captures)
- [ ] Final accessibility pass (keyboard-only flow, screen-reader announcements)

Checks: release artifact contains `index.html`, README, LICENSE, ROADMAP; live site matches the tagged version.

# Layout Spark

A single-file random poster-layout generator inspired by off-kilter editorial composition — 28 layouts, 3 formats, 4 palettes, editable brand/headline/product/contact.

**Live:** https://ath1t.is-a.dev/layout-spark/

## Open it

Visit the live site, or open `index.html` in any modern web browser. No installation, server, or dependencies are required.

## Use it

1. Choose a **format**: Poster, Square, or Story.
2. Choose a **palette**.
3. Edit brand, headline, product, and contact.
4. Select **Generate layout** for a new composition (never the same layout twice in a row).
5. Use **Desktop** or **Mobile** to preview at each device scale.
6. Select **Dark mode** or **Light mode** for the editor interface (remembered, and follows your system preference first).
7. Choose **Download SVG** for a standalone vector version, or **Download PNG** for a 2× raster version. Export text wraps and scales to fit its block, matching the preview.

## Features

- Randomized logo, headline, product, contact, and accent-element placement
- Responsive editor for desktop and mobile browsers
- Four color palettes and three artboard formats
- Valid, self-contained SVG exports with fit-to-box wrapped text, plus PNG export
- Accessible controls: `aria-pressed` toggles, live-region layout announcements, visible focus, reduced-motion support
- Watermark: `Developed by Thio © 2026`

## Files

- `index.html` — the complete application
- `tests/test.mjs` — SVG text-fit and escaping tests (`node tests/test.mjs`)
- `ROADMAP.md` — versioned plan
- `README.md` — this guide
- `LICENSE` — MIT

## Notes

The SVG download contains editable vector text and shapes. Open it in a browser, Figma, Illustrator, Inkscape, or another SVG-compatible editor to customize it further.

See [ROADMAP.md](ROADMAP.md) for what's next.

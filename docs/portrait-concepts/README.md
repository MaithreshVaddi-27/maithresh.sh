# Hero Portrait Concepts — Systems Monograph

Generated from `docs/proffesional-passport-size-pic.png` using ImageMagick sigmoidal contrast, studio-background floodfill masking, and 3×3 tie-mask cleanup so **both** Light mode (dark ink on Archival Paper) and Dark mode (chiaroscuro Bone highlights on Obsidian) keep **positive photographic polarity** (never a photo negative), with the navy tie mapped to the active theme accent (Cobalt / Forest / etc.).

Open [`index.html`](./index.html) via a local HTTP server (`python3 -m http.server 4198 --directory docs/portrait-concepts`) to compare all 5 side-by-side across **Archival Light**, **Obsidian Dark**, and **Forest Theme Test**.

| # | File | Raw Size | Gzip Size | Visual Character | Best Fit |
| --- | --- | --- | --- | --- | --- |
| 01 | `01-editorial-halftone.svg` | 252.4 KB | 35.7 KB | Fine 45° rotated print halftone dots, crisp glasses, Cobalt tie | Classic monograph / editorial print look |
| 02 | `02-engraving-scanline.svg` | 71.0 KB | **18.2 KB** | 102-line intaglio banknote / oscilloscope engraving, 6 weights | **Top pick** — sharpest features, echoes Workbench conduit |
| 03 | `03-ascii-highres.svg` | 24.6 KB | **3.7 KB** | Bold `88×60` gap-free monospace ASCII + Cobalt tie + reduced-motion guard | Lightest drop-in upgrade to terminal aesthetic |
| 04 | `04-cobalt-bayer-dither.svg` | 369.7 KB | 22.7 KB | Fine `80×86` 4×4 Bayer dither using rounded square micro-tiles | **Co-top pick** — directly echoes the GitHub Contribution Matrix |
| 05 | `05-blueprint-stipple-contour.svg` | 272.6 KB | 65.6 KB | R2 quasirandom stipple + filtered Sobel contours + ruler/corner ticks | Technical aerospace / patent-plate aesthetic |

**Integration note:** When you pick one to replace `assets/illustrations/terminal-portrait.svg`, we should wire it so the manual navbar light/dark toggle (not only OS `prefers-color-scheme`) flips `.layer-light`/`.layer-dark` and theme accent colors live — keeping external loading and zero `data:` URIs.

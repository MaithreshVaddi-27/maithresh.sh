# Remaining Issues & Owner Decisions — `maithresh.sh` (`v4.2.0`)

**Date:** 2026-12-31 · **Baseline:** `v4.2.0` (unstaged working tree awaiting owner review/commit)

---

## 1. Prioritized Owner-Manual Items (Outside Automated Code Scope)

| Priority | Item | Action Needed |
| :---: | :--- | :--- |
| **P0** | **`resume/Resume.pdf` public phone number & summary drift** | No `.tex` source exists in this repo. Regenerate externally to: (a) remove/mask the personal phone number before publishing publicly, (b) update summary from *"internships"* to *"full-time roles and internships"* + *Backend Engineer*, and (c) optionally update `1,100+`/`130+` to exact `1,206`/`134` and fix the `localfirst` hyphenation glyph. *(File permissions are already `0644`.)* |
| **P0** | **Git history still holds redacted phone digits (`7569d00`)** | Working-tree audit reports are redacted and `docs/portrait-concepts/` is untracked. Only run `git filter-repo` + force push if you explicitly want prior commit history scrubbed. |
| **P1** | **Hero portrait upgrade (optional editorial polish)** | Current ASCII `terminal-portrait.svg` now renders cleanly inside an obsidian `#11141b` bezel in both modes. To elevate further toward a flagship human-designed monograph, swap in a crisp curated portrait/engraving (from `docs/portrait-concepts/` or a paired Light/Dark photo). |
| **P1** | **`CrimeSleuth` Colab 14-class `.pth` source** | Portfolio copy now accurately reflects committed `My-Work` code (`openai/clip-vit-base-patch16` + `yolov8n.pt` + Gemini) and honestly notes the resume's uncommitted Colab `.pth` classifier. Commit the notebook or remove the `.pth` line from the resume for 100% parity. |
| **P2** | **Review diff & deploy `v4.2.0`** | Live `https://maithresh.pages.dev/` still reflects `01c90c6`. Review `git diff`, then authorize commit/push/Cloudflare deploy. |
| **P2** | **macOS permission for Brave DevTools MCP** | Grant the terminal/IDE access to Brave's `Application Support` folder in *System Settings → Privacy & Security → Files & Folders* if you want live Brave DevTools MCP attachment alongside Playwright. |

---

## 2. Resolved Since `v4.1.1`
- Light-mode cold-gray clash, inverted `--inset` well, lavender heatmap ramp, dark-only project icon squares, harsh inverted portrait, `175` text nodes `< 12px`, `14px` mobile `CommandPalette` input, 5 competing primary row CTAs, `.stack-note` specificity, descender/underline crowding, broken wrapped inline `code`, unsuppressed theme-switch transitions, semantic conduit mismatch, invisible SVG zero-height `linearGradient`, LightningCSS-stripped `.site-header` `backdrop-filter`, deprecated `browsing-topics` console warning, `CrimeSleuth` committed-code accuracy, `CareerOS-Pro` ordering (`SYS-05` / workbench `04`, immediately after `Resume Crew`), and 9 duplicate unused `dist/assets/*.svg` copies.

---

## 3. Accepted Technical Caveats (Non-Blocking)
- **`npx astryx doctor` `button-actions` / `core-props`:** Skipped due to gitignored `My-Work/Github-repo's/SignatureSense/.../nav2.jsx` and pure JS/JSX (no TypeScript installed).
- **CommandPalette open animation:** Kept Astryx's native layer behavior rather than overriding internal library transitions with `!important`.
- **Site-external honesty limits:** Preserved verbatim (`CiteLatch` Q7 blinded human eval pending; `Open Skillbook` external `skills.sh` stale `v1.7`; `CareerOS-Pro` `human_review` HTTP approval API not yet exposed).
- **Unverified environments:** Physical iOS Safari, Android Chrome, Windows Chrome, NVDA, and VoiceOver hardware checks remain manual.

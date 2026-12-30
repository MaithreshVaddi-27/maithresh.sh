# Remaining Issues & Owner Decisions — `maithresh.sh`

**Date:** 2026-12-30 · **Baseline:** `v4.1.1` (unstaged working tree awaiting review/commit)

---

## 1. Owner-Manual Items (Outside Code Scope)

| Priority | Item | Action Needed |
| :---: | :--- | :--- |
| **P0** | **`resume/Resume.pdf` content & public phone number** | No `.tex` source exists in this repo. Regenerate externally to: (a) update summary from *"internships"* to *"full-time roles and internships"* + add *Backend Engineer*, (b) remove/mask the personal phone number before publishing publicly, and (c) optionally update `1,100+`/`130+` to exact `1,206`/`134` and fix the `localfirst` hyphenation glyph. *(File permissions are already fixed to `0644`.)* |
| **P0** | **Git history still holds redacted phone digits (`7569d00`)** | Working-tree copies of `01-repository-and-ui-audit.md` and `03-my-work-source-of-truth.md` are redacted, and `docs/portrait-concepts/` is untracked. Only rewrite git history (`git filter-repo` + force push) if you explicitly want prior commit `7569d00` scrubbed too. |
| **P1** | **Hero portrait selection** | Currently ships the reduced-motion-safe ASCII `terminal-portrait.svg`. Choose one local concept from `docs/portrait-concepts/` (e.g., `06-ascii-editorial-mono.svg` `5.3 KB gz` or `02-engraving-scanline.svg` `18.2 KB gz`), or generate a paired Light/Dark raster portrait via Gemini / Nano Banana or ChatGPT using the prompts in `docs/portrait-concepts/AI_IMAGE_PROMPTS.md`. |
| **P1** | **`CrimeSleuth` `"14-class ... .pth"` verification** | Matches `resume/Resume.pdf`, but the Colab training notebook and `.pth` weight file are not committed inside `My-Work/Github-repo's/CrimeSleuth` (only `yolov8n.pt` + PyTorch + Gemini appear in committed files). Confirm or soften later if desired. |
| **P2** | **Review `git status` & commit/push** | All changes are intentionally left unstaged/uncommitted until you review and authorize commit/push/deploy. |

---

## 2. Known Technical Caveats (Accepted / Non-Blocking)

- **`npx astryx doctor` `button-actions` check:** Skipped because `doctor` walks gitignored `My-Work/` (487 MB) and encounters `My-Work/Github-repo's/SignatureSense/frontend/src/components/nav2.jsx`. Ignored in `.oxlintrc.json` and `.gitignore`; safe to leave intact.
- **`npx astryx doctor` `core-props` check:** Skipped because TypeScript is not installed (pure JS/JSX Vite SPA).
- **`src/` raw `<div>`/`<span>` (`145`) & `monograph.css` `!important` (`29`):** Most `!important` declarations live inside `@media (prefers-reduced-motion: reduce)` and `@media print`; layout wrappers remain semantic and pass all visual/a11y checks.
- **Chunk sizes:** `BackgroundAndContact` (`193 KB` raw / `57.6 KB` gz) and `ArchitectureWorkbench` (`72 KB` raw / `25.3 KB` gz) are already lazy-loaded below the fold behind `<Suspense>` skeletons.
- **CiteLatch / Open Skillbook / CareerOS-Pro honest repo limits:** Preserved verbatim in UI drawers and `llms.txt` (`Q7` blinded human eval pending; `skills.sh` external index stale `v1.7`; `CareerOS-Pro` `human_review` HTTP approval API not yet exposed).

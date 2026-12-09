# UX, Footer & Astryx Design System Audit

> Scope: `AGENTS.md`, `src/app/App.jsx`, `src/components/layout/Navbar.jsx`, `src/features/background/BackgroundAndContact.jsx`, `src/styles/monograph.css`.

## 1. Footer Audit (`src/features/background/BackgroundAndContact.jsx:489-504`)

### Current State
- Minimal 1-row bar:
  - Left: `Maithresh Vaddi · ~/maithresh · Systems Monograph`
  - Right: `Built with React 19 + Astryx` + `Back to top` link.
- Missing:
  - **In-page navigation**: No quick links to `#systems`, `#workbench`, `#automations`, `#stack`, `#background`.
  - **Professional & developer links**: GitHub, LinkedIn, LeetCode, HackerRank are only in the contact button row above, not structured in the footer.
  - **Contact information**: Direct email (`maithreshvaddi16@gmail.com`) and location/availability (`Hyderabad, India · Open to AI/ML & Backend Internships`) are not surfaced cleanly in the footer.
  - **Visual hierarchy**: Single flat `HStack` with muted text lacks clear column grouping and typographic hierarchy.

### Recommended Footer Architecture (Astryx-native)
- Preserve the Systems Monograph aesthetic (obsidian surface, hairline top border, Newsreader / Inter / JetBrains Mono typography, cobalt accent).
- Structure using Astryx layout primitives (`VStack`, `HStack`, `Divider`, `Heading`, `Text`, `Link`, `Icon`, `StatusDot`) — no new `<div>` wrappers:
  - **Top band (3-column responsive grid):**
    1. **Identity & Status**: `~/maithresh` brand mark + concise role summary (`AI/ML & Backend Engineer · Hyderabad, IN`) + live availability indicator (`StatusDot` + `Open to AI/ML & Backend Internships`).
    2. **Navigation**: Vertical list of section links (`Systems`, `Architecture`, `Automations`, `Stack`, `Background`, `Contact`).
    3. **Profiles & Contact**: Direct `mailto:maithreshvaddi16@gmail.com`, `GitHub`, `LinkedIn`, `LeetCode`, `HackerRank` with external link icons and proper `rel="noopener noreferrer"`.
  - **Bottom colophon bar** (separated by Astryx `<Divider variant="subtle" />`):
    - Left: `© 2026 Maithresh Vaddi · Built with React 19 & Astryx`
    - Right: `Back to top` link (`#top`) with `arrowUp` icon.

## 2. Astryx Design System Compliance (`AGENTS.md`)

- **Pass:** `Theme` wraps `App` with `monographTheme`, `npx astryx doctor --built dist` passes with 25/25 checks, `Heading`, `Text`, `Button`, `Badge`, `Divider`, `HStack`, `VStack`, `Icon`, `Link`, `SegmentedControl`, `Spinner`, `StatusDot`, `TabList`/`Tab` are used consistently.
- **Note on Existing User Changes:** `git diff` shows the user recently updated `HeroSection.jsx:85` (`label="Active"`) and replaced several hardcoded hex colors in `monograph.css` with CSS tokens (`var(--ink-body)`, `var(--surface-muted)`, `var(--hairline)`, `var(--inset)`, `var(--surface-elevated)`, `var(--ink-subtle)`, `var(--ink-strong)`). We MUST preserve all of these user edits.
- **Improvement Opportunities:**
  - When updating the footer and any touched components, use Astryx components (`VStack`, `HStack`, `Text`, `Link`, `Divider`, `Icon`) rather than adding raw `<div>`/`<span>` tags.
  - Keep all `monograph.css` rules using existing CSS custom properties (`var(--ink-*)`, `var(--surface*)`, `var(--hairline*)`, `var(--cobalt-*)`) — no new hardcoded hex colors.

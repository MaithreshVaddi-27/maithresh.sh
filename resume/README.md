# Resume Directory

Place your compiled resume PDF here as:

```text
resume/Resume.pdf
```

`vite.config.js` copies `resume/` into `dist/resume/` on build so the portfolio links to `${BASE}resume/Resume.pdf` cleanly on both Cloudflare Pages (`/`) and GitHub Pages (`/maithresh.sh/`).

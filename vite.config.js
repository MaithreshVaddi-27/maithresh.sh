import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { cpSync, mkdirSync } from 'node:fs'

const STATIC_ENTRIES = ['assets', 'resume', '_headers', 'robots.txt', 'sitemap.xml', 'llms.txt', '.well-known']
const BASE = process.env.VITE_BASE || '/'
const skipOsFiles = (src) => !src.endsWith('/.DS_Store') && !src.endsWith('.DS_Store')

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    {
      // CSP meta fallback for hosts without _headers support (GitHub Pages
      // mirror). Build-only so Vite dev/HMR is unaffected; on Cloudflare the
      // _headers CSP intersects with this identical policy.
      name: 'build-csp-meta',
      apply: 'build',
      transformIndexHtml(html) {
        const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self' https://github-contributions-api.jogruber.de; object-src 'none'; base-uri 'self'; form-action 'self' mailto:">`
        return html.replace('</head>', `${csp}\n</head>`)
      },
    },
    {
      name: 'copy-static-and-external-links',
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          const links = [
            `<link rel="ard" href="${BASE}.well-known/ard.json" type="application/json">`,
            `<link rel="author" href="${BASE}llms.txt" type="text/markdown">`,
            `<link rel="sitemap" type="application/xml" title="Sitemap" href="${BASE}sitemap.xml">`,
          ].join('\n')
          return html.replace('</head>', `${links}\n</head>`)
        },
      },
      closeBundle() {
        for (const entry of STATIC_ENTRIES) {
          if (entry === 'assets' || entry === '.well-known' || entry === 'resume') {
            mkdirSync(`dist/${entry}`, { recursive: true })
            cpSync(entry, `dist/${entry}`, { recursive: true, filter: skipOsFiles })
          } else {
            cpSync(entry, `dist/${entry}`, { filter: skipOsFiles })
          }
        }
      },
    },
  ],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
            return 'react-vendor'
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'icons'
          }
          if (id.includes('node_modules/@stylexjs')) {
            return 'stylex-runtime'
          }
        },
      },
    },
  },
})

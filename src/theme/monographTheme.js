import { defineTheme } from '@astryxdesign/core/theme'
import { themes, defaultThemeSlug } from '../astryx-themes'

const baseTheme = themes[defaultThemeSlug]

/**
 * Systems Monograph (Cobalt Blue + Newsreader Editorial Serif) theme.
 * Uses #2563eb primary Cobalt fill (>= 5.17:1 WCAG AA contrast with #ffffff)
 * and #60a5fa Cobalt highlight text on #0b0d11 obsidian.
 */
export const monographTheme = defineTheme({
  name: 'systems-monograph-cobalt',
  extends: baseTheme,
  motion: {
    tempo: 0.85,
    character: 'crisp',
  },
  tokens: {
    '--color-background-body': ['#0b0d11', '#0b0d11'],
    '--color-background-surface': ['#11141b', '#11141b'],
    '--color-background-card': ['#141821', '#141821'],
    '--color-background-muted': ['#181d28', '#181d28'],
    '--color-text-primary': ['#f4f2ed', '#f4f2ed'],
    '--color-text-secondary': ['#a1a8b5', '#a1a8b5'],
    '--color-text-accent': ['#60a5fa', '#60a5fa'],
    '--color-accent': ['#2563eb', '#2563eb'],
    '--color-on-accent': ['#ffffff', '#ffffff'],
    '--color-border': ['#202634', '#202634'],
    '--color-border-emphasized': ['#64748b', '#64748b'],
    '--color-success': ['#64af4c', '#64af4c'],
    '--color-warning': ['#fbbf24', '#fbbf24'],
    '--color-error': ['#ef4444', '#ef4444'],
    '--color-info': ['#60a5fa', '#60a5fa'],
    '--color-background-blue': ['#172554', '#172554'],
    '--color-text-blue': ['#93c5fd', '#93c5fd'],
    '--color-border-blue': ['#2563eb', '#2563eb'],
    '--text-heading-1-size': 'clamp(2rem, 4.8vw, 4.1rem)',
    '--text-heading-1-weight': '400',
    '--text-heading-1-leading': '1.05',
    '--text-heading-2-size': 'clamp(2rem, 3.4vw, 2.75rem)',
    '--text-heading-2-weight': '400',
    '--text-heading-2-leading': '1.1',
    '--text-heading-3-size': '1.375rem',
    '--text-heading-3-weight': '400',
    '--text-heading-3-leading': '1.25',
    '--text-heading-4-size': '1.0625rem',
    '--text-heading-4-weight': '400',
    '--text-heading-4-leading': '1.3',
    '--font-family-body': "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    '--font-family-heading': "'Newsreader Variable', Georgia, serif",
    '--font-family-code': "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
    '--radius-inner': '6px',
    '--radius-element': '8px',
    '--radius-container': '12px',
  },
  components: {
    token: {
      base: {
        fontFamily: 'var(--font-family-code)',
        fontSize: '11px',
        borderRadius: 'var(--radius-inner)',
        padding: '4px 10px',
        backgroundColor: '#141821',
        color: '#cbd5e1',
        borderColor: '#202634',
      },
      'color:blue': {
        backgroundColor: 'transparent',
        color: '#93c5fd',
        borderColor: 'rgba(96, 165, 250, 0.42)',
      },
    },
  },
})

import { createElement } from 'react'
import { defineTheme } from '@astryxdesign/core/theme'
import {
  ArrowUp,
  CheckCheck,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { themes, defaultThemeSlug } from '../astryx-themes'

const baseTheme = themes[defaultThemeSlug]
const lucideIcon = (Comp) => ({ size }) =>
  createElement(Comp, { strokeWidth: size === 'sm' || size === 'xsm' ? 2.15 : 1.85 })

/**
 * Systems Monograph (Dual-Mode Archival Paper Light / Obsidian Dark + Cobalt) theme.
 * True [light, dark] token pairs drive Astryx's native light-dark() CSS engine,
 * with >= 5.17:1 WCAG AA contrast on primary CTA fills (#ffffff on #1d4ed8 / #2563eb).
 */
export const monographTheme = defineTheme({
  name: 'systems-monograph-cobalt',
  extends: baseTheme,
  motion: {
    tempo: 0.85,
    character: 'crisp',
  },
  icons: {
    externalLink: lucideIcon(ExternalLink),
    menu: lucideIcon(Menu),
    close: lucideIcon(X),
    copy: lucideIcon(Copy),
    checkDouble: lucideIcon(CheckCheck),
    chevronDown: lucideIcon(ChevronDown),
    chevronUp: lucideIcon(ChevronUp),
    arrowUp: lucideIcon(ArrowUp),
    search: lucideIcon(Search),
  },
  tokens: {
    '--color-background-body': ['#f8f6f1', '#0b0d11'],
    '--color-background-surface': ['#ffffff', '#11141b'],
    '--color-background-card': ['#f1eee7', '#141821'],
    '--color-background-muted': ['#e8e4da', '#181d28'],
    '--color-text-primary': ['#111318', '#f4f2ed'],
    '--color-text-secondary': ['#475569', '#a1a8b5'],
    '--color-text-accent': ['#1d4ed8', '#60a5fa'],
    '--color-accent': ['#1d4ed8', '#2563eb'],
    '--color-on-accent': ['#ffffff', '#ffffff'],
    '--color-border': ['#d8d2c7', '#202634'],
    '--color-border-emphasized': ['#64748b', '#64748b'],
    '--color-success': ['#166534', '#64af4c'],
    '--color-on-success': ['#ffffff', '#111318'],
    '--color-warning': ['#b45309', '#fbbf24'],
    '--color-on-warning': ['#ffffff', '#111318'],
    '--color-error': ['#b91c1c', '#ef4444'],
    '--color-on-error': ['#ffffff', '#111318'],
    '--color-info': ['#1d4ed8', '#60a5fa'],
    '--color-on-info': ['#ffffff', '#111318'],
    '--color-background-blue': ['#dbeafe', '#172554'],
    '--color-text-blue': ['#1e40af', '#93c5fd'],
    '--color-border-blue': ['#1d4ed8', '#2563eb'],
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
        backgroundColor: 'var(--color-background-card)',
        color: 'var(--color-text-primary)',
        borderColor: 'var(--color-border)',
      },
      'color:blue': {
        backgroundColor: 'color-mix(in srgb, var(--color-accent) 8%, transparent)',
        color: 'var(--color-text-blue)',
        borderColor: 'color-mix(in srgb, var(--color-accent) 34%, transparent)',
      },
    },
    button: {
      'variant:primary': {
        color: 'var(--color-on-accent)',
      },
    },
  },
})

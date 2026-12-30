import { useMemo } from 'react'
import { CommandPalette } from '@astryxdesign/core/CommandPalette'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { Text } from '@astryxdesign/core/Text'
import { ArrowRight, ExternalLink, FileText, Mail, Moon, Sun } from 'lucide-react'
import { PROJECTS, MORE_PROJECTS } from '../../data/projects'
import { GITHUB, RESUME_URL } from '../../data/content'
import { prefetchSection } from '../../utils/sectionLoaders'

const EMAIL_ADDRESS = 'maithreshvaddi16@gmail.com'

function jumpTo(href, loaderKey) {
  if (loaderKey) prefetchSection(loaderKey)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const go = () => {
    const el = document.querySelector(href)
    if (!el) return false
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
    return true
  }
  if (!go()) {
    let attempts = 0
    const poll = () => {
      attempts += 1
      if (go() || attempts > 20) return
      window.setTimeout(poll, 80)
    }
    window.setTimeout(poll, 80)
  }
}

export default function PortfolioCommandPalette({
  isOpen,
  onOpenChange,
  themeMode,
  onToggleTheme,
}) {
  const items = useMemo(() => {
    const navItems = [
      { id: 'nav-systems', label: 'Featured AI & Agentic Systems', description: 'SYS-01 through SYS-05', group: 'Navigate', kind: 'nav', run: () => jumpTo('#systems', 'systems') },
      { id: 'nav-workbench', label: 'Architecture Workbench', description: 'Interactive pipeline traces & JSON', group: 'Navigate', kind: 'nav', run: () => jumpTo('#workbench', 'workbench') },
      { id: 'nav-automations', label: 'Automations & Team ML', description: '13 workflows + scoped team builds', group: 'Navigate', kind: 'nav', run: () => jumpTo('#automations', 'automations') },
      { id: 'nav-stack', label: 'Engineering Stack', description: '4 domains · local + cloud', group: 'Navigate', kind: 'nav', run: () => jumpTo('#stack', 'stack') },
      { id: 'nav-background', label: 'Education & Training', description: 'KMIT CSE · certifications · workshops', group: 'Navigate', kind: 'nav', run: () => jumpTo('#background', 'background') },
      { id: 'nav-contact', label: 'Commit Activity & Contact', description: 'GitHub telemetry & links', group: 'Navigate', kind: 'nav', run: () => jumpTo('#contact', 'background') },
    ]

    const repoItems = [...PROJECTS, ...MORE_PROJECTS].map((item) => ({
      id: `repo-${item.title}`,
      label: item.title.split(' — ')[0],
      description: item.tag,
      group: 'Repositories',
      kind: 'external',
      run: () => window.open(item.href, '_blank', 'noopener,noreferrer'),
    }))

    const actionItems = [
      {
        id: 'action-theme',
        label: themeMode === 'light' ? 'Switch to dark theme' : 'Switch to light theme',
        description: `Currently ${themeMode} mode`,
        group: 'Actions',
        kind: 'theme',
        run: onToggleTheme,
      },
      {
        id: 'action-copy-email',
        label: 'Copy email address',
        description: EMAIL_ADDRESS,
        group: 'Actions',
        kind: 'mail',
        run: () => {
          navigator.clipboard?.writeText(EMAIL_ADDRESS).catch(() => {
            window.location.href = `mailto:${EMAIL_ADDRESS}`
          })
        },
      },
      {
        id: 'action-resume',
        label: 'Open Resume PDF',
        description: 'Opens in a new tab',
        group: 'Actions',
        kind: 'resume',
        run: () => window.open(RESUME_URL, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'action-github',
        label: 'Open GitHub Profile',
        description: 'github.com/MaithreshVaddi-27',
        group: 'Actions',
        kind: 'external',
        run: () => window.open(GITHUB, '_blank', 'noopener,noreferrer'),
      },
    ]

    return [...navItems, ...actionItems, ...repoItems]
  }, [themeMode, onToggleTheme])

  const searchSource = useMemo(() => {
    const toSearchable = (it) => ({
      id: it.id,
      label: it.label,
      description: it.description,
      auxiliaryData: { group: it.group, kind: it.kind, run: it.run },
    })
    return {
      bootstrap: () => items.map(toSearchable),
      search: (query) => {
        const q = query.trim().toLowerCase()
        if (!q) return items.map(toSearchable)
        return items
          .filter(
            (it) =>
              it.label.toLowerCase().includes(q) ||
              it.description.toLowerCase().includes(q) ||
              it.group.toLowerCase().includes(q)
          )
          .map(toSearchable)
      },
    }
  }, [items])

  const handleSelect = (id) => {
    const target = items.find((it) => it.id === id)
    if (!target) return
    onOpenChange(false)
    window.requestAnimationFrame(() => target.run())
  }

  const iconForKind = (kind) => {
    if (kind === 'external') return ExternalLink
    if (kind === 'theme') return themeMode === 'light' ? Moon : Sun
    if (kind === 'mail') return Mail
    if (kind === 'resume') return FileText
    return ArrowRight
  }

  return (
    <CommandPalette
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      searchSource={searchSource}
      label="Quick jump command palette"
      onValueChange={handleSelect}
      emptySearchText="No matching sections, repos, or actions."
      renderItem={(item) => (
        <HStack justify="between" align="center" gap={3}>
          <HStack gap={2} align="center">
            <Icon icon={iconForKind(item.auxiliaryData?.kind)} size="sm" color="secondary" />
            <Text size="sm" color="primary" weight="medium">
              {item.label}
            </Text>
          </HStack>
          <Text size="xsm" color="secondary">
            {item.description}
          </Text>
        </HStack>
      )}
    />
  )
}

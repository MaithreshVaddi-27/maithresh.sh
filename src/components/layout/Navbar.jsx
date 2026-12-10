import { useEffect, useRef, useState } from 'react'
import { useAutoAnimateReducedMotion } from '../../utils/useAutoAnimateReducedMotion'
import { Button } from '@astryxdesign/core/Button'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { VStack } from '@astryxdesign/core/VStack'
import { GITHUB } from '../../data/content'
import { prefetchSection } from '../../utils/sectionLoaders'

const LINKS = [
  ['#systems', 'Systems', 'systems'],
  ['#workbench', 'Architecture', 'workbench'],
  ['#automations', 'Automations', 'automations'],
  ['#stack', 'Stack', 'stack'],
  ['#background', 'Background', 'background'],
  ['#contact', 'Contact', 'background'],
]

function scrollAndFocusSection(href) {
  const target = document.querySelector(href)
  if (!target) return false
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  return true
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeHash, setActiveHash] = useState('#top')
  const headerRef = useRef(null)
  const [drawerSlotRef] = useAutoAnimateReducedMotion({ duration: 200 })

  useEffect(() => {
    let rafId = 0
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()')
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateActive = () => {
      rafId = 0
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 16)

      if (!supportsScrollTimeline && !motionMq.matches) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const ratio = Math.min(1, Math.max(0, scrollY / maxScroll))
        headerRef.current?.style.setProperty('--scroll-progress', ratio.toFixed(4))
      }

      const headerOffset = 100
      let current = '#top'
      for (const [href] of LINKS) {
        const el = document.querySelector(href)
        if (el && el.getBoundingClientRect().top <= headerOffset) {
          current = href
        }
      }
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48) {
        current = '#contact'
      }
      setActiveHash((prev) => (prev === current ? prev : current))
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive)
      }
    }

    const onResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false)
      }
      onScroll()
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    const mainEl = document.getElementById('main')
    const observer = mainEl ? new MutationObserver(onScroll) : null
    if (observer && mainEl) {
      observer.observe(mainEl, { childList: true, subtree: true })
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      observer?.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        headerRef.current?.querySelector('.mobile-toggle button')?.focus()
      }
    }
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  return (
    <header ref={headerRef} className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="monograph-container" ref={drawerSlotRef}>
        <nav className="nav-row" aria-label="Primary navigation">
          <a href="#top" className="brand-mark">
            <svg
              viewBox="0 0 256 256"
              aria-hidden="true"
              className="brand-glyph"
              width="22"
              height="22"
            >
              <path
                className="brand-m"
                fill="#f4f2ed"
                d="M28 40 H68 L128 109.3 L168 40 V102 L128 171.3 L68 102 V216 H28 Z"
              />
              <path
                className="brand-bar"
                fill="#60a5fa"
                d="M188 40 H228 V216 H188 Z"
              />
            </svg>
            <span>
              <span className="brand-tld">~/</span>maithresh
            </span>
          </a>

          <ul className="nav-links">
            {LINKS.map(([href, label, loaderKey]) => (
              <li key={href}>
                <a
                  href={href}
                  className={`nav-link${activeHash === href ? ' is-current' : ''}`}
                  aria-current={activeHash === href ? 'location' : undefined}
                  onMouseEnter={() => prefetchSection(loaderKey)}
                  onFocus={() => prefetchSection(loaderKey)}
                  onClick={() => {
                    prefetchSection(loaderKey)
                    if (!document.querySelector(href)) {
                      window.setTimeout(
                        () =>
                          document
                            .querySelector(href)
                            ?.scrollIntoView({
                              behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                                .matches
                                ? 'auto'
                                : 'smooth',
                            }),
                        400
                      )
                    }
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <span className="nav-availability">
              <HStack gap={1.5} align="center">
                <StatusDot variant="accent" label="Availability" />
                <span className="nav-status-label">Open to Full-time &amp; Internships</span>
              </HStack>
            </span>
            <span className="nav-github-desktop">
              <Button
                label="GitHub"
                aria-label="GitHub profile (opens in new tab)"
                variant="secondary"
                size="sm"
                endContent={<Icon icon="externalLink" size="sm" />}
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
              />
            </span>
            <span className="mobile-toggle">
              <Button
                label={menuOpen ? 'Close' : 'Menu'}
                variant="ghost"
                size="sm"
                icon={<Icon icon={menuOpen ? 'close' : 'menu'} size="sm" />}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls={menuOpen ? 'mobile-nav-drawer' : undefined}
              />
            </span>
          </div>
        </nav>

        {menuOpen && (
          <div className="mobile-drawer" id="mobile-nav-drawer">
            <VStack gap={2} paddingBlock={3}>
              {LINKS.map(([href, label, loaderKey]) => (
                <a
                  key={href}
                  href={href}
                  className={`mobile-nav-link${activeHash === href ? ' is-current' : ''}`}
                  aria-current={activeHash === href ? 'location' : undefined}
                  onMouseEnter={() => prefetchSection(loaderKey)}
                  onFocus={() => prefetchSection(loaderKey)}
                  onClick={(e) => {
                    e.preventDefault()
                    setMenuOpen(false)
                    prefetchSection(loaderKey)
                    if (!scrollAndFocusSection(href)) {
                      window.setTimeout(() => scrollAndFocusSection(href), 400)
                    }
                  }}
                >
                  {label}
                </a>
              ))}
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-nav-link mobile-nav-github"
                onClick={() => setMenuOpen(false)}
              >
                GitHub ↗
              </a>
            </VStack>
          </div>
        )}
      </div>
      <div className="header-progress" aria-hidden="true" />
    </header>
  )
}

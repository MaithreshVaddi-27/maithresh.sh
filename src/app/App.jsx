import { Suspense, useEffect } from 'react'
import { Theme } from '@astryxdesign/core/theme'
import { monographTheme } from '../theme/monographTheme'
import ErrorBoundary from '../components/common/ErrorBoundary'
import SectionSkeleton from '../components/common/SectionSkeleton'
import Navbar from '../components/layout/Navbar'
import HeroSection from '../features/hero/HeroSection'
import {
  ArchitectureWorkbench,
  AutomationsAndTeam,
  BackgroundAndContact,
  FeaturedSystems,
  StackMatrix,
  prefetchBelowFold,
} from '../utils/sectionLoaders'

export default function App() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(prefetchBelowFold, { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const timerId = window.setTimeout(prefetchBelowFold, 900)
    return () => window.clearTimeout(timerId)
  }, [])

  return (
    <Theme theme={monographTheme} mode="dark">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <ErrorBoundary>
          <HeroSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={5} height={320} />}>
            <FeaturedSystems />
          </Suspense>
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={1} height={620} />}>
            <ArchitectureWorkbench />
          </Suspense>
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={6} height={180} />}>
            <AutomationsAndTeam />
          </Suspense>
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={4} height={200} />}>
            <StackMatrix />
          </Suspense>
        </ErrorBoundary>
        <ErrorBoundary>
          <Suspense fallback={<SectionSkeleton cards={6} height={240} />}>
            <BackgroundAndContact />
          </Suspense>
        </ErrorBoundary>
      </main>
    </Theme>
  )
}

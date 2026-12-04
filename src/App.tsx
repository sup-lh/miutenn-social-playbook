import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'
import type { LoopItem } from './data/playbookData'
import { API_MODULES, type ApiModuleSpec } from './data/apiReferenceData'
import { AmbientDaylight } from './components/AmbientDaylight'
import { CurvedViewportFrame } from './components/CurvedViewportFrame'
import { PageCurtainLoader } from './components/PageCurtainLoader'
import { PlaybookSignature2D } from './components/PlaybookSignature2D'
import { HeroStage } from './components/HeroStage'

const loadLoopWorks = () => import('./components/LoopWorksSection')
const loadChronicle = () => import('./components/ChronicleSection')
const loadApiReference = () => import('./components/ApiReferenceSection')
const loadFooter = () => import('./components/FooterSection')
const loadDrawer = () => import('./components/DetailDrawer')
const loadApiDrawer = () => import('./components/ApiDrawer')

const LoopWorksSection = lazy(loadLoopWorks)
const ChronicleSection = lazy(loadChronicle)
const ApiReferenceSection = lazy(loadApiReference)
const FooterSection = lazy(loadFooter)
const DetailDrawer = lazy(() => loadDrawer().then((m) => ({ default: m.DetailDrawer })))
const ApiDrawer = lazy(() => loadApiDrawer().then((m) => ({ default: m.ApiDrawer })))

export default function App() {
  const [revealed, setRevealed] = useState(false)
  const [loaderDone, setLoaderDone] = useState(false)
  const [lampOn, setLampOn] = useState(true)
  const [drawerItem, setDrawerItem] = useState<LoopItem | null>(null)
  const [apiModule, setApiModule] = useState<ApiModuleSpec | null>(null)
  const [scrollPct, setScrollPct] = useState('00')

  const lenisRef = useRef<Lenis | null>(null)
  const anyDrawerOpen = drawerItem !== null || apiModule !== null

  // Real lazy chunks promise driving adaptive preloader progress
  const lazyChunksPromise = useMemo(
    () =>
      Promise.all([
        loadLoopWorks(),
        loadChronicle(),
        loadApiReference(),
        loadFooter(),
        loadDrawer(),
        loadApiDrawer(),
      ]),
    [],
  )

  // Desktop fine-pointer-only Lenis smooth scroll; 100% native scroll on mobile & tablet touch
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktopPointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 768px)',
    ).matches

    if (reduced || !desktopPointer) return

    const lenis = new Lenis({
      lerp: 0.145,
      wheelMultiplier: 1.05,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause Lenis cleanly while preloader is lifting or any reading drawer is open
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (anyDrawerOpen || !revealed) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [anyDrawerOpen, revealed])

  // Lock body scroll on mobile/tablet when any drawer is open
  useEffect(() => {
    if (!anyDrawerOpen) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prev || ''
    }
  }, [anyDrawerOpen])

  // Far-left subtle vertical scroll readout (00 -> 99)
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const pct = Math.min(99, Math.max(0, Math.round((window.scrollY / max) * 99)))
      setScrollPct(String(pct).padStart(2, '0'))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleRevealStart = useCallback(() => setRevealed(true), [])
  const handleLoaderDone = useCallback(() => setLoaderDone(true), [])
  const handleToggleLamp = useCallback(() => setLampOn((v) => !v), [])
  const handleSelectLoop = useCallback((item: LoopItem) => {
    setApiModule(null)
    setDrawerItem(item)
  }, [])
  const handleCloseDrawer = useCallback(() => setDrawerItem(null), [])
  const handleSelectApiModule = useCallback((mod: ApiModuleSpec) => {
    setDrawerItem(null)
    setApiModule(mod)
  }, [])
  const handleCloseApiDrawer = useCallback(() => setApiModule(null), [])
  const handleOpenFirstApi = useCallback(() => {
    setDrawerItem(null)
    setApiModule(API_MODULES[0])
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      {/* Layer 0: Viewport-level seamless daylight behind transparent graph paper */}
      <AmbientDaylight lampOn={lampOn} />

      {/* Layer 2: Subtle inline SVG paper grain */}
      <div className="fixed inset-0 z-30 pointer-events-none paper-grain" aria-hidden="true" />

      {/* Layer 3: Breathing top & bottom curved viewport arches + HTML ember progress bead */}
      <CurvedViewportFrame />

      {/* Opening seamless curved-paper frontispiece preloader */}
      {!loaderDone ? (
        <PageCurtainLoader
          lazyChunksPromise={lazyChunksPromise}
          onRevealStart={handleRevealStart}
          onDone={handleLoaderDone}
        />
      ) : null}

      {/* Floating Header seated cleanly beneath the curved top aperture */}
      <header className="fixed top-4 sm:top-6 inset-x-0 z-40 pointer-events-none">
        <div className="max-w-[780px] mx-auto px-5 sm:px-6 md:px-4 flex items-center justify-between gap-3">
          <a
            href="#hero"
            className="pointer-events-auto cursor-target inline-flex items-center"
            aria-label="返回顶部"
          >
            <PlaybookSignature2D variant="nav" revealed={revealed} />
          </a>

          <nav
            aria-label="页面导航"
            className="pointer-events-auto flex items-center gap-2.5 sm:gap-5 font-mono-editorial text-[11.5px] sm:text-[12px] text-[var(--ink-muted)]"
          >
            <a href="#loops" className="cursor-target hover:text-[var(--ink)] transition-colors whitespace-nowrap">
              闭环
            </a>
            <a href="#chronicle" className="cursor-target hover:text-[var(--ink)] transition-colors whitespace-nowrap">
              编年
            </a>
            <a href="#ledger" className="cursor-target hover:text-[var(--ink)] transition-colors whitespace-nowrap">
              网站
            </a>
            <a href="#api" className="cursor-target hover:text-[var(--ink)] transition-colors whitespace-nowrap">
              接口
            </a>
            <a
              href="https://github.com/sup-lh/miutenn-social-playbook"
              target="_blank"
              rel="noreferrer"
              className="cursor-target hover:text-[var(--ember)] transition-colors whitespace-nowrap"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      {/* Desktop far-left quiet vertical progress rail */}
      <div
        aria-hidden="true"
        className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-none select-none"
      >
        <span className="font-mono-editorial text-[11px] text-[var(--ink-faint)]">00</span>
        <div className="w-[1px] h-16 bg-[var(--rule-strong)] relative">
          <span
            className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[var(--ember)] transition-all duration-150"
            style={{ top: `${Math.min(92, Number(scrollPct))}%` }}
          />
        </div>
        <span className="font-mono-editorial text-[11px] text-[var(--ink)] font-semibold">
          {scrollPct}
        </span>
      </div>

      {/* Layer 1: Transparent Swiss Graph Paper Main Canvas */}
      <main className="relative z-10 graph-paper">
        <HeroStage revealed={revealed} lampOn={lampOn} onToggleLamp={handleToggleLamp} />

        <Suspense fallback={null}>
          <LoopWorksSection onSelect={handleSelectLoop} />
          <ChronicleSection />
          <ApiReferenceSection onSelectModule={handleSelectApiModule} />
          <FooterSection onOpenApiDrawer={handleOpenFirstApi} />
        </Suspense>
      </main>

      {/* Right Slide-Over Pure White Reading Drawers */}
      <Suspense fallback={null}>
        <DetailDrawer
          item={drawerItem}
          onClose={handleCloseDrawer}
          onSelect={handleSelectLoop}
        />
        <ApiDrawer
          moduleSpec={apiModule}
          onClose={handleCloseApiDrawer}
          onSelect={handleSelectApiModule}
        />
      </Suspense>
    </div>
  )
}

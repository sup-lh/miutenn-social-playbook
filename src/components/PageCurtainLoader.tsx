import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DisplayCabinetSVG } from './DisplayCabinetSVG'

interface PageCurtainLoaderProps {
  lazyChunksPromise: Promise<unknown>
  onRevealStart: () => void
  onDone: () => void
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function easeInOutQuart(t: number) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2
}

/**
 * Seamless curved-paper frontispiece preloader.
 * - Zero stripes, zero text, zero fake % counters.
 * - Adaptive real-readiness progress (DOM + lazy chunks + fonts + window.load).
 * - Two-beat choreography: unfold -> 180ms LED lit beat -> 740ms concave arch lift into top aperture.
 */
export function PageCurtainLoader({
  lazyChunksPromise,
  onRevealStart,
  onDone,
}: PageCurtainLoaderProps) {
  const [unmounted, setUnmounted] = useState(false)
  const [foldProgress, setFoldProgress] = useState(1)
  const [lampLit, setLampLit] = useState(false)
  const [subjectOpacity, setSubjectOpacity] = useState(1)

  const curtainFillRef = useRef<SVGPathElement>(null)
  const curtainEdgeRef = useRef<SVGPathElement>(null)
  const revealedFiredRef = useRef(false)
  const onRevealStartRef = useRef(onRevealStart)
  const onDoneRef = useRef(onDone)
  onRevealStartRef.current = onRevealStart
  onDoneRef.current = onDone

  // Remove inline zero-flash #curtain-boot right on mount
  useLayoutEffect(() => {
    const boot = document.getElementById('curtain-boot')
    if (boot) boot.remove()
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      onRevealStartRef.current()
      onDoneRef.current()
      setUnmounted(true)
      return
    }

    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    let domReady = document.readyState !== 'loading'
    let chunksReady = false
    let fontsReady = false
    let windowLoaded = document.readyState === 'complete'

    const onDom = () => {
      domReady = true
    }
    const onLoad = () => {
      windowLoaded = true
    }
    if (!domReady) document.addEventListener('DOMContentLoaded', onDom, { once: true })
    if (!windowLoaded) window.addEventListener('load', onLoad, { once: true })

    lazyChunksPromise.then(() => {
      chunksReady = true
    })

    const fontTimeout = window.setTimeout(() => {
      fontsReady = true
    }, 2800)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true
        window.clearTimeout(fontTimeout)
      })
    } else {
      fontsReady = true
    }

    const loadCapTimeout = window.setTimeout(() => {
      domReady = true
      chunksReady = true
      fontsReady = true
      windowLoaded = true
    }, 4200)

    const startTime = performance.now()
    let displayProgress = 0.08
    let phase: 'loading' | 'lit' | 'lifting' | 'done' = 'loading'
    let phaseStart = startTime
    let lastTime = startTime
    let rafId = 0

    const tick = (now: number) => {
      const dt = Math.min(64, Math.max(8, now - lastTime))
      lastTime = now

      if (phase === 'loading') {
        const elapsed = now - startTime
        const rawTarget =
          0.1 +
          (domReady ? 0.16 : 0) +
          (chunksReady ? 0.26 : 0) +
          (fontsReady ? 0.32 : 0) +
          (windowLoaded ? 0.16 : 0)

        const allReady = domReady && chunksReady && fontsReady && windowLoaded
        const minBreath = Math.min(1, elapsed / 640)

        if (allReady) {
          const target = Math.min(1, easeInOutCubic(minBreath))
          displayProgress += (target - displayProgress) * (1 - Math.exp(-dt * 0.018))
          if (minBreath >= 1 && displayProgress > 0.985) {
            displayProgress = 1
            setFoldProgress(0)
            setLampLit(true)
            phase = 'lit'
            phaseStart = now
          } else {
            setFoldProgress(Math.max(0, 1 - displayProgress))
          }
        } else {
          const slowCreep = Math.min(0.84, 0.12 + (elapsed / 4200) * 0.72)
          const cappedTarget = Math.min(0.88, Math.max(rawTarget * 0.88, slowCreep))
          displayProgress += (cappedTarget - displayProgress) * (1 - Math.exp(-dt * 0.008))
          setFoldProgress(Math.max(0.12, 1 - displayProgress))
        }
      } else if (phase === 'lit') {
        if (now - phaseStart >= 180) {
          phase = 'lifting'
          phaseStart = now
        }
      } else if (phase === 'lifting') {
        const raw = Math.min(1, (now - phaseStart) / 740)
        const eased = easeInOutQuart(raw)
        const edgeY = 1000 * (1 - eased)
        const archDip = Math.sin(raw * Math.PI) * 190
        const ctrlY = Math.max(-40, edgeY - archDip)

        const fillD = `M 0 0 L 1440 0 L 1440 ${edgeY.toFixed(1)} Q 720 ${ctrlY.toFixed(1)} 0 ${edgeY.toFixed(1)} Z`
        const edgeD = `M 0 ${edgeY.toFixed(1)} Q 720 ${ctrlY.toFixed(1)} 1440 ${edgeY.toFixed(1)}`

        curtainFillRef.current?.setAttribute('d', fillD)
        curtainEdgeRef.current?.setAttribute('d', edgeD)

        setSubjectOpacity(Math.max(0, 1 - raw * 2.4))

        if (raw >= 0.28 && !revealedFiredRef.current) {
          revealedFiredRef.current = true
          onRevealStartRef.current()
        }

        if (raw >= 1) {
          phase = 'done'
          document.documentElement.style.overflow = prevOverflow || ''
          if (!revealedFiredRef.current) {
            revealedFiredRef.current = true
            onRevealStartRef.current()
          }
          onDoneRef.current()
          setUnmounted(true)
          return
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(fontTimeout)
      window.clearTimeout(loadCapTimeout)
      document.removeEventListener('DOMContentLoaded', onDom)
      window.removeEventListener('load', onLoad)
      document.documentElement.style.overflow = prevOverflow || ''
    }
  }, [lazyChunksPromise])

  if (unmounted) return null

  return (
    <div
      data-preloader="curtain"
      className="fixed inset-0 z-50 pointer-events-auto"
      aria-hidden="true"
    >
      {/* Seamless warm drafting-paper frontispiece with concave arch hem */}
      <svg
        className="w-full h-full block"
        viewBox="0 0 1440 1000"
        preserveAspectRatio="none"
        style={{ filter: 'drop-shadow(0 18px 34px rgba(20, 20, 20, 0.065))' }}
      >
        <defs>
          <linearGradient id="frontispiece-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F9F8F3" />
            <stop offset="100%" stopColor="#F4F2EA" />
          </linearGradient>
        </defs>
        <path
          ref={curtainFillRef}
          d="M 0 0 L 1440 0 L 1440 1000 Q 720 1000 0 1000 Z"
          fill="url(#frontispiece-grad)"
        />
        <path
          ref={curtainEdgeRef}
          d="M 0 1000 Q 720 1000 1440 1000"
          fill="none"
          stroke="rgba(20, 20, 20, 0.095)"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Sole centered mechanical protagonist — zero text, zero numbers */}
      <div
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{
          opacity: subjectOpacity,
          transform: `translateY(${(1 - subjectOpacity) * -22}px)`,
        }}
      >
        <DisplayCabinetSVG foldProgress={foldProgress} lampOn={lampLit} width={142} height={172} />
      </div>
    </div>
  )
}

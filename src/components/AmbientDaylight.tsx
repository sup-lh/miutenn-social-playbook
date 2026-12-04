import { useEffect, useRef } from 'react'

interface AmbientDaylightProps {
  lampOn: boolean
}

/**
 * Viewport-level seamless daylight behind transparent graph paper.
 * Never clipped inside a section, eliminating horizontal light cutoffs.
 * Pointer reflection dims smoothly when the interactive cabinet LED is turned off.
 */
export function AmbientDaylight({ lampOn }: AmbientDaylightProps) {
  const warmOrbRef = useRef<HTMLDivElement>(null)
  const coolOrbRef = useRef<HTMLDivElement>(null)
  const pointerOrbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 768px)',
    ).matches

    let rafId = 0
    let targetX = window.innerWidth * 0.56
    let targetY = window.innerHeight * 0.36
    let curX = targetX
    let curY = targetY
    let hasMoved = false

    const updateScrollOrbs = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      if (warmOrbRef.current) {
        const tx = -4 + p * 14
        const ty = -6 + p * 18
        warmOrbRef.current.style.transform = `translate3d(${tx}vw, ${ty}vh, 0)`
      }
      if (coolOrbRef.current) {
        const tx = 6 - p * 14
        const ty = 10 - p * 16
        coolOrbRef.current.style.transform = `translate3d(${tx}vw, ${ty}vh, 0)`
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      hasMoved = true
    }

    const tick = () => {
      if (finePointer && !reduced && pointerOrbRef.current) {
        curX += (targetX - curX) * 0.06
        curY += (targetY - curY) * 0.06
        pointerOrbRef.current.style.transform = `translate3d(${curX - 240}px, ${curY - 240}px, 0)`
        pointerOrbRef.current.style.opacity = hasMoved && lampOn ? '1' : '0'
      }
      rafId = requestAnimationFrame(tick)
    }

    updateScrollOrbs()
    window.addEventListener('scroll', updateScrollOrbs, { passive: true })
    if (finePointer && !reduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      window.removeEventListener('scroll', updateScrollOrbs)
      window.removeEventListener('pointermove', onPointerMove)
      cancelAnimationFrame(rafId)
    }
  }, [lampOn])

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Top-left warm skylight orb */}
      <div
        ref={warmOrbRef}
        className="absolute -top-[18vh] -left-[12vw] w-[72vw] h-[72vw] max-w-[920px] max-h-[920px] rounded-full transition-opacity duration-700"
        style={{
          opacity: lampOn ? 1 : 0.45,
          background:
            'radial-gradient(circle, rgba(255, 236, 179, 0.36) 0%, rgba(255, 244, 214, 0.14) 44%, rgba(253, 253, 251, 0) 72%)',
        }}
      />
      {/* Bottom-right cool architectural counterweight */}
      <div
        ref={coolOrbRef}
        className="absolute -bottom-[20vh] -right-[14vw] w-[66vw] h-[66vw] max-w-[840px] max-h-[840px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 223, 235, 0.24) 0%, rgba(214, 223, 235, 0.08) 46%, rgba(253, 253, 251, 0) 72%)',
        }}
      />
      {/* Desktop pointer warm reflection linked to cabinet LED state */}
      <div
        ref={pointerOrbRef}
        className="hidden md:block fixed top-0 left-0 w-[480px] h-[480px] rounded-full transition-opacity duration-500"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle, rgba(255, 227, 130, 0.22) 0%, rgba(255, 244, 214, 0.08) 40%, rgba(253, 253, 251, 0) 70%)',
        }}
      />
    </div>
  )
}

import { useEffect, useRef } from 'react'

/**
 * Top & bottom breathing architectural horizon arches.
 * The top progress bead is rendered as an HTML div (never an SVG circle inside
 * preserveAspectRatio="none") so it remains a crisp 7px circle on every viewport width.
 */
export function CurvedViewportFrame() {
  const topHostRef = useRef<HTMLDivElement>(null)
  const topPathRef = useRef<SVGPathElement>(null)
  const topStrokeRef = useRef<SVGPathElement>(null)
  const botPathRef = useRef<SVGPathElement>(null)
  const botStrokeRef = useRef<SVGPathElement>(null)
  const beadRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let rafId = 0
    let lastY = window.scrollY
    let flex = 0
    let progress = 0

    const renderFrame = () => {
      const y = window.scrollY
      const dy = y - lastY
      lastY = y

      const targetFlex = Math.max(-7, Math.min(7, dy * 0.22))
      flex += (targetFlex - flex) * 0.14

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const targetProgress = Math.min(1, Math.max(0, y / maxScroll))
      progress += (targetProgress - progress) * 0.2

      const topEdgeY = 26
      const topCtrlY = Math.max(4, Math.min(34, 6 + flex * 0.7))
      const topFill = `M 0 0 L 1440 0 L 1440 ${topEdgeY} Q 720 ${topCtrlY} 0 ${topEdgeY} Z`
      const topLine = `M 0 ${topEdgeY} Q 720 ${topCtrlY} 1440 ${topEdgeY}`

      const botEdgeY = 12
      const botCtrlY = Math.max(4, Math.min(34, 32 + flex * 0.7))
      const botFill = `M 0 38 L 1440 38 L 1440 ${botEdgeY} Q 720 ${botCtrlY} 0 ${botEdgeY} Z`
      const botLine = `M 0 ${botEdgeY} Q 720 ${botCtrlY} 1440 ${botEdgeY}`

      topPathRef.current?.setAttribute('d', topFill)
      topStrokeRef.current?.setAttribute('d', topLine)
      botPathRef.current?.setAttribute('d', botFill)
      botStrokeRef.current?.setAttribute('d', botLine)

      if (beadRef.current && topHostRef.current) {
        const hostW = topHostRef.current.clientWidth || window.innerWidth
        const hostH = topHostRef.current.clientHeight || 38
        const u = 0.04 + progress * 0.92
        const inv = 1 - u
        const bySvg = inv * inv * topEdgeY + 2 * inv * u * topCtrlY + u * u * topEdgeY
        const bxPx = u * hostW
        const byPx = (bySvg / 38) * hostH
        beadRef.current.style.transform = `translate3d(${bxPx - 3.5}px, ${byPx - 3.5}px, 0)`
        beadRef.current.style.opacity = progress > 0.01 ? '1' : '0.68'
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    rafId = requestAnimationFrame(renderFrame)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <>
      {/* Top Curved Aperture */}
      <div
        ref={topHostRef}
        className="fixed top-0 inset-x-0 h-[24px] sm:h-[38px] z-40 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full block"
          viewBox="0 0 1440 38"
          preserveAspectRatio="none"
        >
          <path
            ref={topPathRef}
            d="M 0 0 L 1440 0 L 1440 26 Q 720 6 0 26 Z"
            fill="#F8F7F2"
          />
          <path
            ref={topStrokeRef}
            d="M 0 26 Q 720 6 1440 26"
            fill="none"
            stroke="rgba(20, 20, 20, 0.09)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {/* Distortion-free pure HTML progress bead */}
        <div
          ref={beadRef}
          className="absolute top-0 left-0 w-[7px] h-[7px] rounded-full bg-[var(--ember)] transition-opacity duration-300"
          style={{
            boxShadow: '0 0 0 2.5px rgba(248, 247, 242, 0.9)',
          }}
        />
      </div>

      {/* Bottom Curved Aperture */}
      <div
        className="fixed bottom-0 inset-x-0 h-[20px] sm:h-[32px] z-40 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full block"
          viewBox="0 0 1440 38"
          preserveAspectRatio="none"
        >
          <path
            ref={botPathRef}
            d="M 0 38 L 1440 38 L 1440 12 Q 720 32 0 12 Z"
            fill="#F8F7F2"
          />
          <path
            ref={botStrokeRef}
            d="M 0 12 Q 720 32 1440 12"
            fill="none"
            stroke="rgba(20, 20, 20, 0.085)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </>
  )
}

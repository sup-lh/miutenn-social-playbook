import { useEffect, useRef, useState } from 'react'
import { DisplayCabinetSVG } from './DisplayCabinetSVG'

interface CuratorCompanionProps {
  lampOn: boolean
  onToggleLamp: () => void
}

/**
 * Interactive Hero companion: minimalist pen-line Operations Architect + Miutenn LED Glass Cabinet.
 * - Eyes track desktop pointer subtly; clicking character triggers a playful blink.
 * - Clicking cabinet toggles the warm LED light & bidirectionally modulates viewport ambient glow.
 * - Strictly NO native title="..." tooltips; aria-label only.
 */
export function CuratorCompanion({ lampOn, onToggleLamp }: CuratorCompanionProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [pupil, setPupil] = useState({ x: 0, y: 0 })
  const [blinking, setBlinking] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!finePointer) return

    const onMove = (e: PointerEvent) => {
      const rect = hostRef.current?.getBoundingClientRect()
      if (!rect) return
      const cx = rect.left + 44
      const cy = rect.top + 68
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy) || 1
      const maxR = 2.1
      const ratio = Math.min(1, dist / 240)
      setPupil({
        x: (dx / dist) * maxR * ratio,
        y: (dy / dist) * maxR * ratio,
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const triggerBlink = () => {
    setBlinking(true)
    setFeedback('API 10/10 绿灯')
    window.setTimeout(() => setBlinking(false), 180)
    window.setTimeout(() => setFeedback((cur) => (cur === 'API 10/10 绿灯' ? null : cur)), 1500)
  }

  const handleToggleLamp = () => {
    const next = !lampOn
    onToggleLamp()
    setFeedback(next ? '柜灯已点亮' : '柜灯已切换为柔和态')
    window.setTimeout(() => setFeedback(null), 1400)
  }

  return (
    <div
      ref={hostRef}
      className="relative inline-flex items-end gap-1 select-none"
    >
      {/* Subtle transient feedback whisper (never native OS tooltip) */}
      <span
        aria-live="polite"
        className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono-editorial text-[11px] text-[var(--ink-muted)] transition-opacity duration-300"
        style={{ opacity: feedback ? 1 : 0 }}
      >
        {feedback || '\u00A0'}
      </span>

      {/* Minimalist Pen-Line Operations Architect Character */}
      <button
        type="button"
        onClick={triggerBlink}
        aria-label="点击与架构小人互动眨眼"
        className="cursor-target group relative p-0 border-0 bg-transparent cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)] rounded"
      >
        <svg
          width="88"
          height="146"
          viewBox="0 0 92 152"
          fill="none"
          className="block overflow-visible"
        >
          {/* Ground shadow */}
          <ellipse cx="44" cy="144" rx="22" ry="4" fill="rgba(20,20,20,0.065)" />
          {/* Legs */}
          <path d="M 38 112 L 36 141" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 50 112 L 52 141" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" />
          {/* Minimalist shoes */}
          <path d="M 31 141 L 38 141" stroke="#141414" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M 50 141 L 58 141" stroke="#141414" strokeWidth="2.1" strokeLinecap="round" />
          {/* Coat / Torso */}
          <path
            d="M 30 74 C 30 66, 58 66, 58 74 L 61 112 L 27 112 Z"
            fill="#FDFDFB"
            stroke="#141414"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          {/* Pocket drafting square */}
          <rect x="46" y="84" width="8" height="7" rx="1" fill="#FFE382" stroke="#141414" strokeWidth="1.15" />
          {/* Left arm resting */}
          <path
            d="M 30 76 C 22 86, 22 98, 28 104"
            stroke="#141414"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
          />
          {/* Right arm raised holding drafting stylus toward cabinet */}
          <path
            d="M 58 76 C 68 72, 74 64, 78 58"
            stroke="#141414"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tiny drafting pen with ember nib */}
          <line x1="76" y1="62" x2="86" y2="51" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="87" cy="50" r="2" fill="var(--ember)" />

          {/* Head */}
          <circle
            cx="44"
            cy="44"
            r="20"
            fill="#FDFDFB"
            stroke="#141414"
            strokeWidth="1.75"
          />
          {/* Hairline sweep */}
          <path
            d="M 25 40 C 28 24, 56 22, 63 36 C 56 32, 36 33, 25 40 Z"
            fill="#141414"
          />
          {/* Eyes (pointer-tracking & blink) */}
          {blinking ? (
            <>
              <path d="M 34 45 Q 37 47.5 40 45" stroke="#141414" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M 48 45 Q 51 47.5 54 45" stroke="#141414" strokeWidth="1.6" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx={37 + pupil.x} cy={45 + pupil.y} r="2.1" fill="#141414" />
              <circle cx={51 + pupil.x} cy={45 + pupil.y} r="2.1" fill="#141414" />
            </>
          )}
          {/* Quiet smile */}
          <path
            d="M 41 53 Q 44.5 55.5 48 53"
            stroke="#141414"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </button>

      {/* Interactive Miutenn LED Glass Cabinet */}
      <button
        type="button"
        onClick={handleToggleLamp}
        aria-label={lampOn ? '关闭展示柜暖黄灯光' : '点亮展示柜暖黄灯光'}
        aria-pressed={lampOn}
        className="cursor-target relative p-0 border-0 bg-transparent cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)] rounded"
      >
        <DisplayCabinetSVG foldProgress={0} lampOn={lampOn} width={140} height={168} />
      </button>
    </div>
  )
}

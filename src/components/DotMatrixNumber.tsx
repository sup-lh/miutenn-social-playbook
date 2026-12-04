import { useEffect, useRef, useState } from 'react'

const GLYPHS: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '11110', '10001', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  '$': ['00100', '01111', '10100', '01110', '00101', '11110', '00100'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '%': ['11001', '11010', '00100', '00100', '01011', '10011', '00000'],
}

interface DotMatrixNumberProps {
  value: string
  unit?: string
}

/**
 * 5x7 architectural dot-matrix numerals with diagonal ripple illumination.
 * Uses generous rootMargin + passive scroll fallback so mobile fast-flings never leave digits unlit.
 */
export function DotMatrixNumber({ value, unit }: DotMatrixNumberProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [lit, setLit] = useState(false)

  useEffect(() => {
    const el = hostRef.current
    if (!el) return

    const checkVisible = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight + 180 && rect.bottom > -120) {
        setLit(true)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLit(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px 0px 200px 0px', threshold: 0.01 },
    )

    observer.observe(el)
    checkVisible()
    window.addEventListener('scroll', checkVisible, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', checkVisible)
    }
  }, [])

  const chars = value.split('')
  const dotSize = 4.2
  const gap = 2.1
  const cell = dotSize + gap
  const charWidth = 5 * cell
  const charGap = 6
  const totalWidth = chars.length * charWidth + Math.max(0, chars.length - 1) * charGap
  const totalHeight = 7 * cell - gap

  return (
    <div ref={hostRef} className="inline-flex items-end gap-2">
      <svg
        width={totalWidth}
        height={totalHeight}
        viewBox={`0 0 ${totalWidth} ${totalHeight}`}
        aria-label={value}
        className="overflow-visible shrink-0"
      >
        {chars.map((ch, cIdx) => {
          const glyph = GLYPHS[ch] || GLYPHS['0']
          const xOffset = cIdx * (charWidth + charGap)
          return glyph.map((row, rIdx) =>
            row.split('').map((bit, colIdx) => {
              const active = bit === '1'
              const delayMs = (cIdx * 5 + colIdx + rIdx) * 18
              return (
                <rect
                  key={`${cIdx}-${rIdx}-${colIdx}`}
                  x={xOffset + colIdx * cell}
                  y={rIdx * cell}
                  width={dotSize}
                  height={dotSize}
                  rx={1.1}
                  fill={
                    active
                      ? ch === '$'
                        ? 'var(--ember)'
                        : 'var(--ink)'
                      : 'rgba(20, 20, 20, 0.065)'
                  }
                  style={{
                    opacity: active ? (lit ? 1 : 0.12) : 1,
                    transition: `opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
                  }}
                />
              )
            }),
          )
        })}
      </svg>
      {unit ? (
        <span className="font-mono-editorial text-[12px] text-[var(--ink-muted)] leading-none pb-[2px]">
          {unit}
        </span>
      ) : null}
    </div>
  )
}

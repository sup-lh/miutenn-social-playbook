interface PlaybookSignature2DProps {
  variant?: 'nav' | 'watermark'
  revealed?: boolean
}

/**
 * Hand-drawn minimalist fountain-pen signature SVG.
 * Placed strictly in top-left nav (animated pen draw) and bottom-left footer watermark.
 */
export function PlaybookSignature2D({
  variant = 'nav',
  revealed = true,
}: PlaybookSignature2DProps) {
  const isNav = variant === 'nav'
  const w = isNav ? 114 : 178
  const h = isNav ? 28 : 42

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 180 44"
      fill="none"
      aria-label="Miutenn Playbook Signature"
      className="block overflow-visible"
    >
      {/* Continuous fountain-pen cursive "Miutenn" stroke */}
      <path
        d="M 8 31 C 10 19, 14 9, 18 10 C 21 11, 21 26, 25 27 C 28 28, 32 12, 36 12 C 40 12, 40 29, 46 28 C 51 27, 54 18, 57 18 C 59 18, 58 27, 63 27 C 67 27, 71 19, 75 19 C 77 19, 76 28, 82 28 C 87 28, 92 12, 95 9 C 93 17, 92 28, 98 28 C 103 28, 107 20, 113 20 C 117 20, 118 25, 112 26 C 107 27, 108 29, 117 28 C 122 27, 125 19, 129 19 C 132 19, 131 28, 136 28 C 141 28, 144 19, 148 19 C 151 19, 151 28, 157 27"
        stroke="var(--ink)"
        strokeWidth={isNav ? 1.85 : 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={isNav ? 'pen-stroke' : undefined}
        style={
          isNav
            ? ({
                '--pen-len': 380,
                animationPlayState: revealed ? 'running' : 'paused',
                animationDelay: '0.12s',
              } as React.CSSProperties)
            : { opacity: 0.72 }
        }
      />
      {/* Delicate t-crossbar */}
      <path
        d="M 86 15.5 C 93 14.5, 100 14, 105 14.5"
        stroke="var(--ink)"
        strokeWidth={isNav ? 1.55 : 1.25}
        strokeLinecap="round"
        className={isNav ? 'pen-stroke' : undefined}
        style={
          isNav
            ? ({
                '--pen-len': 40,
                animationPlayState: revealed ? 'running' : 'paused',
                animationDelay: '0.72s',
              } as React.CSSProperties)
            : { opacity: 0.72 }
        }
      />
      {/* Signature baseline flourish */}
      <path
        d="M 14 35.5 C 58 33.5, 112 33, 154 35"
        stroke="var(--ink)"
        strokeOpacity={isNav ? 0.24 : 0.16}
        strokeWidth="1.1"
        strokeLinecap="round"
        className={isNav ? 'pen-stroke' : undefined}
        style={
          isNav
            ? ({
                '--pen-len': 160,
                animationPlayState: revealed ? 'running' : 'paused',
                animationDelay: '0.82s',
              } as React.CSSProperties)
            : undefined
        }
      />
      {/* Surgical ember signature full-stop dot */}
      <circle
        cx="166"
        cy="26"
        r={isNav ? 3 : 2.6}
        fill="var(--ember)"
        style={
          isNav
            ? {
                opacity: revealed ? 1 : 0,
                transition: 'opacity 0.35s ease 0.92s',
              }
            : undefined
        }
      />
    </svg>
  )
}

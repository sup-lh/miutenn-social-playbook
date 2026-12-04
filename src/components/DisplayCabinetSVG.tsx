import { useId } from 'react'

interface DisplayCabinetSVGProps {
  /** 1 = compact blueprint folded state, 0 = fully erected showcase cabinet */
  foldProgress?: number
  lampOn?: boolean
  className?: string
  width?: number
  height?: number
}

/**
 * Hand-drawn minimalist Miutenn LED Glass Display Cabinet.
 * Uses React useId() for all SVG <defs> so loader + Hero instances never collide.
 */
export function DisplayCabinetSVG({
  foldProgress = 0,
  lampOn = true,
  className = '',
  width = 148,
  height = 178,
}: DisplayCabinetSVGProps) {
  const uid = useId().replace(/:/g, '')
  const glowId = `cab-glow-${uid}`
  const beamId = `cab-beam-${uid}`

  const f = Math.min(1, Math.max(0, foldProgress))
  // Vertical compression & mechanical lid lift during preloader unfold
  const scaleY = 1 - f * 0.42
  const lidLift = f * -18
  const shelfOpacity = Math.max(0, 1 - f * 1.45)

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 160 192"
      fill="none"
      className={`block overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={beamId} x1="80" y1="30" x2="80" y2="162" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE382" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#FFE382" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFE382" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="22%" r="60%">
          <stop offset="0%" stopColor="#FFE382" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FFE382" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Quiet paper shadow beneath solid-wood base */}
      <ellipse
        cx="80"
        cy="176"
        rx={52 - f * 10}
        ry="5.5"
        fill="rgba(20, 20, 20, 0.065)"
      />

      <g
        style={{
          transformOrigin: '80px 172px',
          transform: `scaleY(${scaleY})`,
        }}
      >
        {/* Warm LED wash inside glass chamber when lampOn */}
        <rect
          x="32"
          y="30"
          width="96"
          height="132"
          rx="2"
          fill={`url(#${glowId})`}
          style={{
            opacity: lampOn && f < 0.15 ? 1 : 0,
            transition: 'opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
        <polygon
          points="42,32 118,32 128,160 32,160"
          fill={`url(#${beamId})`}
          style={{
            opacity: lampOn && f < 0.15 ? 1 : 0,
            transition: 'opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Rear subtle glass depth vertical lines */}
        <line x1="42" y1="34" x2="42" y2="160" stroke="rgba(20,20,20,0.14)" strokeWidth="1" />
        <line x1="118" y1="34" x2="118" y2="160" stroke="rgba(20,20,20,0.14)" strokeWidth="1" />

        {/* Outer minimalist glass frame */}
        <rect
          x="30"
          y="28"
          width="100"
          height="134"
          rx="3"
          fill="rgba(253, 253, 251, 0.42)"
          stroke="#141414"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Glass specular diagonal hairlines */}
        <path
          d="M 38 46 L 52 36 M 38 54 L 46 48"
          stroke="rgba(20,20,20,0.18)"
          strokeWidth="1.05"
          strokeLinecap="round"
        />

        {/* Interior shelves & collectibles */}
        <g style={{ opacity: shelfOpacity }}>
          {/* Shelf 1: Minimalist Designer Handbag Silhouette */}
          <line x1="31" y1="84" x2="129" y2="84" stroke="#141414" strokeWidth="1.3" />
          <path
            d="M 68 62 C 68 53, 92 53, 92 62"
            stroke="#141414"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 59 62 L 101 62 L 104 82 L 56 82 Z"
            fill={lampOn ? '#FFF8DC' : '#FDFDFB'}
            stroke="#141414"
            strokeWidth="1.55"
            strokeLinejoin="round"
            style={{ transition: 'fill 0.38s ease' }}
          />
          {/* Bag clasp dot */}
          <circle cx="80" cy="69" r="2.2" fill={lampOn ? '#FF6B1A' : '#141414'} />

          {/* Shelf 2: Collectible Sculpture + Mini Pedestal */}
          <line x1="31" y1="126" x2="129" y2="126" stroke="#141414" strokeWidth="1.3" />
          <rect
            x="48"
            y="116"
            width="24"
            height="9"
            rx="1.5"
            fill="#F6F4EC"
            stroke="#141414"
            strokeWidth="1.3"
          />
          <circle
            cx="60"
            cy="104"
            r="9.5"
            fill={lampOn ? '#FFE382' : '#FDFDFB'}
            stroke="#141414"
            strokeWidth="1.45"
            style={{ transition: 'fill 0.38s ease' }}
          />
          {/* Small collectible cube & arch on right */}
          <path
            d="M 92 125 L 92 104 C 92 98, 108 98, 108 104 L 108 125"
            fill="#FDFDFB"
            stroke="#141414"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="112" r="2.2" fill="#141414" />

          {/* Bottom shelf: Minimalist storage box */}
          <rect
            x="46"
            y="144"
            width="68"
            height="16"
            rx="2"
            fill="#F8F7F2"
            stroke="#141414"
            strokeWidth="1.35"
          />
          <line x1="72" y1="152" x2="88" y2="152" stroke="#141414" strokeWidth="1.35" strokeLinecap="round" />
        </g>

        {/* Solid wood plinth base */}
        <rect
          x="26"
          y="162"
          width="108"
          height="10"
          rx="2.5"
          fill="#F4F2EA"
          stroke="#141414"
          strokeWidth="1.75"
        />
        {/* Short architectural legs */}
        <line x1="36" y1="172" x2="36" y2="177" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="124" y1="172" x2="124" y2="177" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" />

        {/* Hinged top wooden lid + LED bar */}
        <g style={{ transform: `translateY(${lidLift}px)` }}>
          <rect
            x="26"
            y="20"
            width="108"
            height="9"
            rx="2.5"
            fill="#F4F2EA"
            stroke="#141414"
            strokeWidth="1.75"
          />
          {/* LED light bar strip */}
          <rect
            x="44"
            y="29"
            width="72"
            height="3.8"
            rx="1.9"
            fill={lampOn ? '#FFE382' : '#E5E3DB'}
            stroke="#141414"
            strokeWidth="1.05"
            style={{ transition: 'fill 0.3s ease' }}
          />
          {/* Surgical ember mechanical hinge / LED switch */}
          <circle
            cx="126"
            cy="24.5"
            r="3.2"
            fill={lampOn ? '#FF6B1A' : '#9E9E9E'}
            stroke="#141414"
            strokeWidth="1.1"
            style={{ transition: 'fill 0.25s ease' }}
          />
        </g>
      </g>
    </svg>
  )
}

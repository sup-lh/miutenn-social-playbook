import { useId } from 'react'
import type { LoopId } from '../data/playbookData'

/**
 * Miniature 1px warm postcard window frames with pen-line subjects breaking out
 * past all 4 frame borders. Strictly in-place "comes alive" lighting on hover
 * (ZERO float / tilt / scale). Every gradient uses useId() for isolation.
 */
export function LoopScene({ id }: { id: LoopId }) {
  const uid = useId().replace(/:/g, '')

  if (id === 'auth-api') {
    return (
      <svg
        width="172"
        height="112"
        viewBox="0 0 172 112"
        fill="none"
        className="block overflow-visible shrink-0"
        aria-hidden="true"
      >
        {/* 1px recessed warm postcard frame */}
        <rect
          x="22"
          y="18"
          width="126"
          height="74"
          rx="3"
          className="scene-win-frame"
          stroke="rgba(20,20,20,0.16)"
          strokeWidth="1"
        />
        {/* BM Archway breaking top edge */}
        <path
          d="M 60 92 L 60 22 C 60 9, 112 9, 112 22 L 112 92"
          fill="#FDFDFB"
          stroke="#141414"
          strokeWidth="1.5"
        />
        {/* Lit interior portal windows */}
        <rect x="70" y="34" width="12" height="14" rx="1.5" className="scene-lit-fill" stroke="#141414" strokeWidth="1.2" />
        <rect x="90" y="34" width="12" height="14" rx="1.5" className="scene-lit-fill-d1" stroke="#141414" strokeWidth="1.2" />
        <rect x="76" y="58" width="20" height="34" rx="2" className="scene-lit-fill-d2" stroke="#141414" strokeWidth="1.3" />
        {/* Brass mechanical key breaking left edge */}
        <circle cx="24" cy="56" r="10" fill="#FDFDFB" stroke="#141414" strokeWidth="1.5" />
        <circle cx="24" cy="56" r="3.2" fill="var(--ember)" />
        <path d="M 34 56 L 62 56 M 50 56 L 50 63 M 57 56 L 57 61" stroke="#141414" strokeWidth="1.5" strokeLinecap="round" />
        {/* Flowing API signal wire breaking right edge */}
        <path d="M 112 52 L 154 52" stroke="#141414" strokeWidth="1.4" className="scene-wire-active" />
        <circle cx="158" cy="52" r="5" className="scene-lit-fill-d2" stroke="#141414" strokeWidth="1.4" />
        <circle cx="158" cy="52" r="2" fill="var(--ember)" className="scene-on-hover" />
      </svg>
    )
  }

  if (id === 'organic-loop') {
    const beam = `org-beam-${uid}`
    return (
      <svg
        width="172"
        height="112"
        viewBox="0 0 172 112"
        fill="none"
        className="block overflow-visible shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={beam} x1="86" y1="22" x2="86" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE382" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFE382" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect
          x="22"
          y="18"
          width="126"
          height="74"
          rx="3"
          className="scene-win-frame"
          stroke="rgba(20,20,20,0.16)"
          strokeWidth="1"
        />
        {/* Drive Folder breaking left-top */}
        <path
          d="M 12 36 L 32 36 L 38 43 L 62 43 L 62 78 L 12 78 Z"
          fill="#FDFDFB"
          stroke="#141414"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <line x1="20" y1="56" x2="52" y2="56" stroke="rgba(20,20,20,0.28)" strokeWidth="1.15" />
        <line x1="20" y1="64" x2="44" y2="64" stroke="rgba(20,20,20,0.22)" strokeWidth="1.15" />

        {/* Signal wire from Drive to Dual-End Cabinet */}
        <path d="M 62 58 L 96 58" stroke="#141414" strokeWidth="1.35" className="scene-wire-active" />

        {/* Mini illuminated showcase breaking top & bottom */}
        <polygon points="104,24 138,24 142,88 100,88" fill={`url(#${beam})`} className="scene-on-hover" />
        <rect x="98" y="12" width="46" height="86" rx="2.5" fill="rgba(253,253,251,0.55)" stroke="#141414" strokeWidth="1.5" />
        <rect x="108" y="18" width="26" height="3.5" rx="1.5" className="scene-lit-fill" stroke="#141414" strokeWidth="1" />
        <line x1="99" y1="54" x2="143" y2="54" stroke="#141414" strokeWidth="1.15" />
        <rect x="111" y="34" width="20" height="18" rx="1.5" className="scene-lit-fill-d1" stroke="#141414" strokeWidth="1.25" />

        {/* Spinning film reel breaking right edge */}
        <g className="scene-reel-spin">
          <circle cx="152" cy="36" r="12" fill="#FDFDFB" stroke="#141414" strokeWidth="1.45" />
          <circle cx="152" cy="36" r="2.5" fill="var(--ember)" />
          <circle cx="152" cy="29" r="2" fill="#141414" />
          <circle cx="152" cy="43" r="2" fill="#141414" />
          <circle cx="145" cy="36" r="2" fill="#141414" />
          <circle cx="159" cy="36" r="2" fill="#141414" />
        </g>
      </svg>
    )
  }

  if (id === 'ad-horse-race') {
    return (
      <svg
        width="172"
        height="112"
        viewBox="0 0 172 112"
        fill="none"
        className="block overflow-visible shrink-0"
        aria-hidden="true"
      >
        <rect
          x="22"
          y="18"
          width="126"
          height="74"
          rx="3"
          className="scene-win-frame"
          stroke="rgba(20,20,20,0.16)"
          strokeWidth="1"
        />
        {/* 4 Horse-Race Lanes breaking left & right */}
        {/* Lane 1: Winner ($50 scale-up) */}
        <rect x="34" y="28" width="118" height="11" rx="2" className="scene-lit-fill" stroke="#141414" strokeWidth="1.35" />
        <path d="M 14 33.5 L 34 33.5" stroke="#141414" strokeWidth="1.35" className="scene-wire-active" />
        <circle cx="158" cy="33.5" r="4" fill="var(--ember)" />

        {/* Lane 2: Contender */}
        <rect x="34" y="45" width="76" height="10" rx="2" className="scene-lit-fill-d1" stroke="#141414" strokeWidth="1.25" />
        {/* Lane 3: Suppressed (split to new set) */}
        <rect x="34" y="61" width="44" height="10" rx="2" fill="#FDFDFB" stroke="rgba(20,20,20,0.45)" strokeWidth="1.2" />
        {/* Lane 4: Paused */}
        <rect x="34" y="77" width="26" height="9" rx="2" fill="#FDFDFB" stroke="rgba(20,20,20,0.28)" strokeWidth="1.1" strokeDasharray="3 2" />

        {/* Mechanical budget gauge dial breaking bottom-right */}
        <circle cx="136" cy="84" r="16" fill="#FDFDFB" stroke="#141414" strokeWidth="1.5" />
        <path d="M 126 88 A 11 11 0 0 1 146 88" stroke="rgba(20,20,20,0.24)" strokeWidth="1.3" fill="none" />
        <line x1="136" y1="84" x2="144" y2="76" stroke="var(--ember)" strokeWidth="1.65" strokeLinecap="round" />
        <circle cx="136" cy="84" r="2.2" fill="#141414" />
      </svg>
    )
  }

  // feishu-worker
  return (
    <svg
      width="172"
      height="112"
      viewBox="0 0 172 112"
      fill="none"
      className="block overflow-visible shrink-0"
      aria-hidden="true"
    >
      <rect
        x="22"
        y="18"
        width="126"
        height="74"
        rx="3"
        className="scene-win-frame"
        stroke="rgba(20,20,20,0.16)"
        strokeWidth="1"
      />
      {/* Feishu Bitable Swiss Grid breaking left & top */}
      <rect x="14" y="12" width="74" height="72" rx="2.5" fill="#FDFDFB" stroke="#141414" strokeWidth="1.5" />
      <line x1="14" y1="28" x2="88" y2="28" stroke="#141414" strokeWidth="1.25" />
      <line x1="14" y1="47" x2="88" y2="47" stroke="rgba(20,20,20,0.2)" strokeWidth="1" />
      <line x1="14" y1="65" x2="88" y2="65" stroke="rgba(20,20,20,0.2)" strokeWidth="1" />
      <line x1="42" y1="28" x2="42" y2="84" stroke="rgba(20,20,20,0.2)" strokeWidth="1" />
      {/* Staggered lit approval cells */}
      <rect x="46" y="32" width="36" height="11" rx="1.5" className="scene-lit-fill" stroke="#141414" strokeWidth="1.1" />
      <rect x="46" y="51" width="36" height="10" rx="1.5" className="scene-lit-fill-d1" stroke="#141414" strokeWidth="1.1" />
      <rect x="19" y="69" width="18" height="10" rx="1.5" className="scene-lit-fill-d2" stroke="#141414" strokeWidth="1.1" />

      {/* Bidirectional overseas relay wires */}
      <path d="M 88 42 L 130 42" stroke="#141414" strokeWidth="1.35" className="scene-wire-active" />
      <path d="M 130 62 L 88 62" stroke="#141414" strokeWidth="1.35" className="scene-wire-active" />

      {/* Singapore Overseas Worker Tower breaking right & bottom */}
      <path
        d="M 132 98 L 142 30 L 152 98 Z"
        fill="#FDFDFB"
        stroke="#141414"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="136" y1="74" x2="148" y2="74" stroke="#141414" strokeWidth="1.2" />
      <line x1="138" y1="56" x2="146" y2="56" stroke="#141414" strokeWidth="1.2" />
      <circle cx="142" cy="24" r="4" fill="var(--ember)" />
      {/* Signal arcs on hover */}
      <path d="M 132 18 Q 142 10 152 18" stroke="#141414" strokeWidth="1.2" fill="none" className="scene-on-hover" />
      <path d="M 127 13 Q 142 3 157 13" stroke="rgba(20,20,20,0.45)" strokeWidth="1.1" fill="none" className="scene-on-hover" />
    </svg>
  )
}

import { useCallback, useEffect, useRef, useState } from 'react'
import dioramaImg from '../assets/closed-loop-diorama.jpg'

interface ClosedLoopStation {
  id: string
  index: string
  code: string
  title: string
  tag: string
  shortSub: string
  summary: string
  metrics: string
  /** Normalized progress along the closed-loop light rail [0..1) */
  railT: number
  /** Target anchor point [x, y] on the 1200x700 studio canvas */
  anchor: [number, number]
  /** Desktop callout card position [x, y, width, align] on the 1200x700 canvas */
  card: {
    x: number
    y: number
    w: number
    pinFrom: [number, number]
  }
  /** Mobile compact numbered pin coordinate [x%, y%] on the raw 16:9 image */
  mobilePin: [number, number]
}

/**
 * 1200x700 Studio Plate coordinate math:
 * Raw 1376x768 diorama sits centered at x=122..1078 (w=956), y=88..622 (h=534)
 * Formula: canvasX = 122 + (imgPctX / 100) * 956, canvasY = 88 + (imgPctY / 100) * 534
 */
const STATIONS: ClosedLoopStation[] = [
  {
    id: 'drive',
    index: '01',
    code: 'DRIVE',
    title: 'Google Drive 素材仓',
    tag: '素材源头',
    shortSub: '轮询日期目录 · 自动滤除 muted 废片',
    summary:
      'GrokBot视频交付作为唯一大文件仓库，海外脚本按日期目录自动拉取 11–27 MB 英文玻璃展示柜成片，自动拦截带 muted 的无声废片，大视频永不上传飞书。',
    metrics: '唯一视频仓 · 自动滤除 muted',
    railT: 0.04,
    anchor: [302, 266],
    card: { x: 26, y: 62, w: 258, pinFrom: [216, 136] },
    mobilePin: [22, 36],
  },
  {
    id: 'feishu',
    index: '02',
    code: 'FEISHU',
    title: '飞书多维表格 4 表中台',
    tag: '协同中控',
    shortSub: 'Gemini AI 英文文案 · 运营一键过审',
    summary:
      '用 4 张飞书多维表格（素材排期 / 赛马广告组 / 单素材监测 / 执行日志）完整替代自建 Web 后台。Gemini 多模态自动写英文文案，运营勾选审核即放行。',
    metrics: '4 张核心表 · 零自建 Web 后台',
    railT: 0.28,
    anchor: [565, 198],
    card: { x: 406, y: 12, w: 278, pinFrom: [545, 86] },
    mobilePin: [46, 21],
  },
  {
    id: 'worker',
    index: '03',
    code: 'WORKER',
    title: '新加坡云端 Worker 双发',
    tag: '云端执行',
    shortSub: 'MP4 临时直链 · FB / IG 日更 1–3 条',
    summary:
      '新加坡无头脚本临时托管公网 HTTPS MP4 直链，调用永不过期 System User Token（Meta API v25.0 10/10 权限），并行发布 FB Page 与 IG Reels，单素材仅发一次。',
    metrics: 'Meta v25.0 · 10/10 权限绿灯',
    railT: 0.52,
    anchor: [874, 194],
    card: { x: 922, y: 40, w: 254, pinFrom: [922, 102] },
    mobilePin: [79, 28],
  },
  {
    id: 'race',
    index: '04',
    code: 'RACE',
    title: '$10→$50 赛马 & 独立站',
    tag: '投放转化',
    shortSub: '4 素材赛马扩量 · 8 款广告落地页',
    summary:
      '每满 4 条单视频/单图即建 $10/日赛马广告组（严禁轮播，SHOP_NOW + Pixel INITIATED_CHECKOUT），3–7 天后胜出爆款扩至 $50/日，导入 WordPress 8 款精简落地页。',
    metrics: '$10/d 起跑 · 优胜扩至 $50/d',
    railT: 0.74,
    anchor: [835, 442],
    card: { x: 910, y: 556, w: 266, pinFrom: [946, 556] },
    mobilePin: [75, 65],
  },
  {
    id: 'loop',
    index: '05',
    code: 'LOOP',
    title: '双线数据回流 & 爆款裂变',
    tag: '闭环复盘',
    shortSub: '自然/投流分库回写 · 爆款 V1→V1-1',
    summary:
      '每日将自然流（Views / Reach）与投流（Spend / Clicks / LPV）独立回写飞书看板，劣质素材停投记录原因，跑出结果的爆款触发二次剪辑裂变（V1 → V1-1）再入库。',
    metrics: '双线隔离回写 · V1 → V1-1 裂变',
    railT: 0.91,
    anchor: [396, 478],
    card: { x: 26, y: 558, w: 268, pinFrom: [294, 594] },
    mobilePin: [28, 73],
  },
]

/**
 * Closed-loop spline tracing the rendered champagne-amber light rail on the 1200x700 canvas:
 * Left bend (212,368) -> Top-left rail -> Top arch (668,176) -> Right bend (988,326)
 * -> Bottom-right rail -> Bottom bend (574,544) -> Splitter (396,480) -> back to Left bend
 */
const CLOSED_RAIL_PATH =
  'M 212 368 C 210 340, 232 320, 270 296 L 510 202 C 590 172, 668 168, 736 192 L 950 294 C 992 316, 996 346, 960 368 L 638 528 C 584 552, 540 550, 496 530 L 396 480 L 244 402 C 216 388, 212 380, 212 368 Z'

/** Secondary optical telemetry return conduits aligned directly over the rendered light-pipes */
const RETURN_TO_FEISHU_PATH = 'M 424 446 L 466 284 L 502 260'
const RETURN_TO_WORKER_PATH = 'M 432 452 L 774 282'

/** Directional flow micro-pills seated cleanly in open negative space along each loop leg */
const FLOW_ARROWS: Array<{ x: number; y: number; label: string }> = [
  { x: 432, y: 204, label: '① 拉片过滤 ↗' },
  { x: 734, y: 170, label: '② 过审双发 ↘' },
  { x: 938, y: 404, label: '③ 赛马扩量 ↙' },
  { x: 546, y: 562, label: '④ 双线回流 ↖' },
]

export default function ClosedLoopIsoSection() {
  const [activeIndex, setActiveIndex] = useState(3) // Start focused on the iconic $10->$50 Winner & Cabinet stage
  const [autoPlay, setAutoPlay] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  const railPathRef = useRef<SVGPathElement>(null)
  const beadRef = useRef<SVGGElement>(null)
  const progressRef = useRef(STATIONS[3]!.railT)
  const targetRef = useRef(STATIONS[3]!.railT)
  const idleTimerRef = useRef<number | null>(null)
  const tourClockRef = useRef(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const selectStation = useCallback((idx: number, manual = true) => {
    const clamped = ((idx % STATIONS.length) + STATIONS.length) % STATIONS.length
    setActiveIndex(clamped)
    targetRef.current = STATIONS[clamped]!.railT
    tourClockRef.current = 0

    if (manual) {
      setAutoPlay(false)
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current)
      idleTimerRef.current = window.setTimeout(() => {
        setAutoPlay(true)
      }, 12000)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current)
    }
  }, [])

  // Smooth 60fps glowing light-packet motion along the exact rendered 2.5D light rail
  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()

    const positionBead = (t: number) => {
      const pathEl = railPathRef.current
      const beadEl = beadRef.current
      if (!pathEl || !beadEl) return
      const total = pathEl.getTotalLength()
      const pt = pathEl.getPointAtLength((((t % 1) + 1) % 1) * total)
      beadEl.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`)
    }

    positionBead(progressRef.current)
    if (reducedMotion) return

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (autoPlay) {
        tourClockRef.current += dt
        if (tourClockRef.current >= 3.6) {
          tourClockRef.current = 0
          setActiveIndex((prev) => {
            const next = (prev + 1) % STATIONS.length
            targetRef.current = STATIONS[next]!.railT
            return next
          })
        }
      }

      // Advance smoothly clockwise when touring or shortest smooth path when clicking
      let diff = targetRef.current - progressRef.current
      if (autoPlay && diff < -0.002) diff += 1
      if (!autoPlay) {
        if (diff > 0.5) diff -= 1
        if (diff < -0.5) diff += 1
      }

      if (Math.abs(diff) < 0.0008) {
        progressRef.current = targetRef.current
      } else {
        progressRef.current = (progressRef.current + diff * (1 - Math.exp(-dt / 0.28)) + 1) % 1
      }

      positionBead(progressRef.current)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [autoPlay, reducedMotion])

  // Snap bead immediately under reduced-motion when activeIndex changes
  useEffect(() => {
    if (!reducedMotion) return
    progressRef.current = STATIONS[activeIndex]!.railT
    const pathEl = railPathRef.current
    const beadEl = beadRef.current
    if (pathEl && beadEl) {
      const pt = pathEl.getPointAtLength(progressRef.current * pathEl.getTotalLength())
      beadEl.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`)
    }
  }, [activeIndex, reducedMotion])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault()
        selectStation(activeIndex + 1, true)
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault()
        selectStation(activeIndex - 1, true)
      } else if (event.key >= '1' && event.key <= '5') {
        event.preventDefault()
        selectStation(Number(event.key) - 1, true)
      }
    },
    [activeIndex, selectStation],
  )

  const current = STATIONS[activeIndex]!

  return (
    <section
      id="apparatus"
      aria-labelledby="apparatus-heading"
      className="relative max-w-[1040px] mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-24 scroll-mt-20"
    >
      {/* Editorial Section Header (aligned to reading measure) */}
      <div className="max-w-[780px] mx-auto">
        <div className="flex items-end justify-between gap-4 pb-5 border-b border-[var(--rule-strong)]">
          <div>
            <p className="font-mono-editorial text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)] mb-2">
              00 / 2.5D CLOSED-LOOP ARCHITECTURE
            </p>
            <h2
              id="apparatus-heading"
              className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-[1.2] text-[var(--ink)]"
            >
              <span className="section-butter-rule">一图看懂</span> 2.5D 全链路闭环
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current)
              tourClockRef.current = 0
              setAutoPlay((v) => !v)
            }}
            className="cursor-target shrink-0 font-mono-editorial text-[11px] tracking-[0.06em] px-2.5 py-1.5 border border-[var(--rule-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors bg-[var(--paper)]"
          >
            {autoPlay && !reducedMotion ? '● 自动巡航中' : '○ 已暂停 · 恢复'}
          </button>
        </div>

        <p className="mt-4 text-[14.5px] leading-[1.75] text-[var(--ink-secondary)]">
          将 Miutenn 的社媒自动化增长绘制为一座 2.5D 立体微缩环路：视频素材从
          <strong className="font-medium text-[var(--ink)]"> Google Drive 胶片仓</strong>出发，流经
          <strong className="font-medium text-[var(--ink)]">飞书 4 层磨砂玻璃表台</strong>、
          <strong className="font-medium text-[var(--ink)]">新加坡炭黑云端双发塔</strong>与
          <strong className="font-medium text-[var(--ink)]"> $10→$50 赛马柱 & 发光玻璃展示柜落地页</strong>，最终经双色光纤把自然流与投流数据分库回流并触发裂变。
        </p>
      </div>

      {/* Flagship 2.5D Diorama Studio Stage */}
      <div
        className="diorama-plate mt-7 relative overflow-hidden border border-[var(--rule-strong)] bg-[#F6F4ED] shadow-[0_18px_48px_rgba(20,20,20,0.06)] outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)]"
        tabIndex={0}
        role="region"
        aria-label="Miutenn 2.5D 全链路闭环交互架构图"
        onKeyDown={handleKeyDown}
      >
        {/* Top subtle studio metadata bar */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-6 pt-3.5 pb-1 font-mono-editorial text-[10.5px] tracking-[0.08em] text-[#6E6C66] select-none">
          <span className="truncate">FIG 01 · MIUTENN 2.5D GROWTH LOOP</span>
          <span className="hidden sm:inline text-[#141414] font-medium">
            {current.index} {current.code} · {current.title}
          </span>
        </div>

        {/* Desktop & Tablet Panoramic 1200x700 Annotated Studio Canvas */}
        <div className="hidden md:block relative w-full" style={{ aspectRatio: '1200 / 670' }}>
          {/* Base Cycles-grade 2.5D Diorama seated seamlessly in the center */}
          <img
            src={dioramaImg}
            alt="Miutenn 2.5D 立体全链路闭环微缩场景：左侧 Google Drive 胶片仓、顶部飞书 4 表磨砂玻璃叠层、右侧炭黑新加坡云端主机与 FB/IG 双发射台、右下四素材 10 到 50 美元赛马柱与发光玻璃展示柜、左下双色光纤回流枢纽"
            className="absolute pointer-events-none select-none"
            style={{
              left: '10.17%',
              top: '10.6%',
              width: '79.67%',
              height: '79.7%',
              objectFit: 'contain',
              maskImage:
                'radial-gradient(ellipse 96% 94% at 50% 50%, #000 84%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 96% 94% at 50% 50%, #000 84%, transparent 100%)',
            }}
          />

          {/* Interactive Vector Overlay: Closed-Loop Glowing Track, Pointers, Flow Tags & Callout Plaques */}
          <svg
            viewBox="0 0 1200 670"
            className="absolute inset-0 w-full h-full"
            role="presentation"
          >
            <defs>
              <radialGradient id="ember-bead-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FF6B1A" stopOpacity="1" />
                <stop offset="45%" stopColor="#FFE382" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
              </radialGradient>
              <filter id="card-soft-shadow" x="-15%" y="-20%" width="130%" height="150%">
                <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#141414" floodOpacity="0.08" />
              </filter>
            </defs>

            {/* Hidden master path for exact 60fps light-packet sampling + subtle glowing rail highlight */}
            <path
              ref={railPathRef}
              d={CLOSED_RAIL_PATH}
              fill="none"
              stroke="#FF6B1A"
              strokeOpacity="0.18"
              strokeWidth="2.4"
              strokeDasharray="6 10"
              className="diorama-rail-flow"
            />

            {/* Subtle animated return pulse along internal optical feedback pipes */}
            <path
              d={RETURN_TO_FEISHU_PATH}
              fill="none"
              stroke="#2563EB"
              strokeOpacity="0.32"
              strokeWidth="1.6"
              strokeDasharray="4 8"
              className="diorama-rail-flow-slow"
            />
            <path
              d={RETURN_TO_WORKER_PATH}
              fill="none"
              stroke="#FF6B1A"
              strokeOpacity="0.28"
              strokeWidth="1.6"
              strokeDasharray="4 8"
              className="diorama-rail-flow-slow"
            />

            {/* Quiet inline labels for the two internal optical return conduits */}
            <g className="pointer-events-none select-none">
              <rect
                x="412"
                y="346"
                width="82"
                height="22"
                rx="4"
                fill="#FDFDFB"
                fillOpacity="0.92"
                stroke="#2563EB"
                strokeOpacity="0.32"
                strokeWidth="1"
              />
              <text
                x="453"
                y="361"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#1E40AF"
              >
                写回飞书看板
              </text>

              <rect
                x="560"
                y="356"
                width="92"
                height="22"
                rx="4"
                fill="#FDFDFB"
                fillOpacity="0.92"
                stroke="#FF6B1A"
                strokeOpacity="0.32"
                strokeWidth="1"
              />
              <text
                x="606"
                y="371"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#C2410C"
              >
                扩量 / 停投反馈
              </text>
            </g>

            {/* Directional Flow Pills on the 4 Closed-Loop Legs */}
            {FLOW_ARROWS.map((flow) => (
              <g
                key={flow.label}
                transform={`translate(${flow.x} ${flow.y})`}
                className="pointer-events-none select-none"
              >
                <rect
                  x="-46"
                  y="-12"
                  width="92"
                  height="24"
                  rx="12"
                  fill="#141414"
                  fillOpacity="0.9"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#FDFDFB"
                >
                  {flow.label}
                </text>
              </g>
            ))}

            {/* Animated Glowing Data Packet orbiting clockwise along the 2.5D light rail */}
            <g ref={beadRef} className="pointer-events-none">
              <circle cx="0" cy="0" r="18" fill="url(#ember-bead-glow)" />
              <circle cx="0" cy="0" r="5.5" fill="#FF6B1A" stroke="#FFFFFF" strokeWidth="2" />
            </g>

            {/* 5 Interactive Station Anchors, Leader Hairlines & Swiss Editorial Callout Plaques */}
            {STATIONS.map((st, idx) => {
              const active = idx === activeIndex
              const [ax, ay] = st.anchor
              const [px, py] = st.card.pinFrom
              const cx = st.card.x
              const cy = st.card.y
              const cw = st.card.w

              return (
                <g
                  key={st.id}
                  onClick={() => selectStation(idx, true)}
                  onMouseEnter={() => selectStation(idx, true)}
                  className="cursor-pointer"
                  role="button"
                  aria-label={`${st.index} ${st.title}`}
                >
                  {/* Precision hairline connector from card to 3D sculpture */}
                  <line
                    x1={px}
                    y1={py}
                    x2={ax}
                    y2={ay}
                    stroke={active ? '#FF6B1A' : '#141414'}
                    strokeOpacity={active ? 0.85 : 0.28}
                    strokeWidth={active ? 1.8 : 1.15}
                    strokeDasharray={active ? undefined : '3 3'}
                  />

                  {/* Subtle target ring on the 3D sculpture */}
                  {active ? (
                    <circle
                      cx={ax}
                      cy={ay}
                      r="14"
                      fill="#FFE382"
                      fillOpacity="0.32"
                      stroke="#FF6B1A"
                      strokeWidth="1.5"
                    />
                  ) : null}
                  <circle
                    cx={ax}
                    cy={ay}
                    r={active ? 5 : 3.8}
                    fill={active ? '#FF6B1A' : '#141414'}
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                  />

                  {/* Swiss Editorial Callout Card (resting cleanly in outer ivory whitespace) */}
                  <g filter="url(#card-soft-shadow)">
                    <rect
                      x={cx}
                      y={cy}
                      width={cw}
                      height="74"
                      rx="9"
                      fill={active ? '#FFFFFF' : '#FDFDFB'}
                      fillOpacity={active ? 0.98 : 0.92}
                      stroke={active ? '#141414' : '#141414'}
                      strokeOpacity={active ? 0.9 : 0.16}
                      strokeWidth={active ? 1.8 : 1.1}
                    />
                    {/* Index badge */}
                    <rect
                      x={cx + 12}
                      y={cy + 13}
                      width="32"
                      height="24"
                      rx="5"
                      fill={active ? '#FFE382' : '#F3F1E8'}
                      stroke="#141414"
                      strokeOpacity={active ? 0.85 : 0.16}
                      strokeWidth="1"
                    />
                    <text
                      x={cx + 28}
                      y={cy + 30}
                      textAnchor="middle"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="12.5"
                      fontWeight="700"
                      fill={active ? '#141414' : '#4A4A4A'}
                    >
                      {st.index}
                    </text>

                    {/* Station Chinese Title */}
                    <text
                      x={cx + 54}
                      y={cy + 30}
                      fontFamily="-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', sans-serif"
                      fontSize="15.5"
                      fontWeight="700"
                      fill="#141414"
                    >
                      {st.title}
                    </text>

                    {/* Crisp 1-line subtitle */}
                    <text
                      x={cx + 14}
                      y={cy + 58}
                      fontFamily="-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', sans-serif"
                      fontSize="12.5"
                      fill={active ? '#2B2B2B' : '#666666'}
                    >
                      {st.shortSub}
                    </text>

                    {/* Active ember indicator dot */}
                    {active ? (
                      <circle cx={cx + cw - 14} cy={cy + 16} r="4" fill="#FF6B1A" />
                    ) : null}
                  </g>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Mobile Native Composition (< 768px): Uncluttered 2.5D Diorama + Crisp Numbered Pins */}
        <div className="md:hidden relative w-full" style={{ aspectRatio: '1376 / 768' }}>
          <img
            src={dioramaImg}
            alt="Miutenn 2.5D 立体全链路闭环微缩场景"
            className="w-full h-full object-cover block"
          />
          {STATIONS.map((st, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => selectStation(idx, true)}
                aria-label={`${st.index} ${st.title}`}
                style={{
                  left: `${st.mobilePin[0]}%`,
                  top: `${st.mobilePin[1]}%`,
                }}
                className={`-translate-x-1/2 -translate-y-1/2 absolute w-7 h-7 rounded-full font-mono-editorial text-[11px] font-bold flex items-center justify-center transition-all shadow-md ${
                  active
                    ? 'bg-[#FF6B1A] text-white ring-4 ring-[#FFE382]/70 scale-110'
                    : 'bg-[#141414]/88 text-[#FDFDFB] ring-2 ring-white/90'
                }`}
              >
                {st.index}
              </button>
            )
          })}
        </div>

        {/* Quiet bottom caption strip inside the studio plate */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 border-t border-[var(--rule)] bg-[#FDFDFB]/80 font-mono-editorial text-[11px] text-[#6E6C66]">
          <span>
            <span className="inline-block w-2 h-2 rounded-full bg-[#FF6B1A] mr-1.5 align-middle" />
            顺时针闭环流转：01 素材仓 → 02 飞书4表 → 03 云端双发 → 04 赛马转化 → 05 双线回流
          </span>
          <span className="hidden sm:inline text-[#141414]">点击卡片或按 ← / → 切换工位</span>
        </div>
      </div>

      {/* Interactive 5-Station Selector Bar & Plain-Language Business Breakdown */}
      <div className="max-w-[780px] mx-auto mt-5">
        <div
          className="grid grid-cols-2 sm:grid-cols-5 gap-2"
          role="tablist"
          aria-label="闭环五个工位"
        >
          {STATIONS.map((st, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectStation(idx, true)}
                className={`cursor-target text-left px-2.5 py-2 border transition-colors ${
                  idx === STATIONS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  active
                    ? 'border-[var(--ink)] bg-[var(--butter-soft)] text-[var(--ink)]'
                    : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="block font-mono-editorial text-[10px] tracking-[0.08em] uppercase">
                  {active ? (
                    <span className="text-[var(--ember)] font-semibold">
                      ● {st.index} {st.code}
                    </span>
                  ) : (
                    `${st.index} ${st.code}`
                  )}
                </span>
                <span className="mt-0.5 block text-[12.5px] font-medium leading-snug truncate">
                  {st.tag}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-1">
          <div className="min-w-0">
            <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">
              <span className="font-mono-editorial text-[var(--ember)] mr-2">{current.index}</span>
              {current.title}
            </h3>
            <p className="mt-1 text-[13.5px] leading-[1.7] text-[var(--ink-secondary)]">
              {current.summary}
            </p>
          </div>
          <span className="shrink-0 font-mono-editorial text-[11px] text-[var(--ink-muted)] border-b border-[var(--rule-strong)] pb-0.5">
            {current.metrics}
          </span>
        </div>
      </div>
    </section>
  )
}

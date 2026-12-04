import { useCallback, useEffect, useRef, useState } from 'react'
import * as k from '../iso/iso-kit'
import { Dots, FaceText, Line, Plate, Solid } from '../iso/react/draw'
import { spring, useInView, useLoop, useStillness, type Spring } from '../iso/react/live'
import {
  BENCH_GEOMETRY,
  FIG_HEIGHT,
  FIG_WIDTH,
  LOOP_STATIONS,
  PROJECTION,
  STATION_HOTSPOTS,
  dialNeedlePath,
  sampleTrack,
  shortestLoopDelta,
  type LayerBundle,
} from '../iso/closedLoopGeometry'

function renderBundle(bundle: LayerBundle) {
  return (
    <>
      {bundle.haloPath ? <path className="iso-halo" d={bundle.haloPath} /> : null}
      {bundle.solids.map((s) => (
        <Solid
          key={s.key}
          paths={s.paths}
          tone={s.tone}
          crease={s.crease}
          lit={s.lit}
          halo={s.halo}
          inner={
            s.innerLines?.length ? (
              <>
                {s.innerLines.map((il, idx) => (
                  <Line key={`${s.key}-il-${idx}`} d={il.d} tone={il.tone} free={il.free} />
                ))}
              </>
            ) : undefined
          }
        />
      ))}
      {bundle.lines.map((l) => (
        <Line
          key={l.key}
          d={l.d}
          tone={l.tone}
          dotted={l.dotted}
          dashed={l.dashed}
          flow={l.flow}
          free={l.free}
        />
      ))}
      {bundle.dots.map((d) => (
        <Dots key={d.key} points={d.points} size={d.size} tone={d.tone} pulse={d.pulse} />
      ))}
      {bundle.texts.map((t) => (
        <FaceText
          key={t.key}
          transform={t.transform}
          size={t.size}
          tone={t.tone}
          anchor={t.anchor}
        >
          {t.text}
        </FaceText>
      ))}
    </>
  )
}

export default function ClosedLoopIsoSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [touring, setTouring] = useState(true)
  const reducedMotion = useStillness()

  const sectionRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const carriageRef = useRef<SVGGElement>(null)
  const needleRef = useRef<SVGPathElement>(null)

  const inView = useInView(sectionRef)

  // Continuous live motion state (zero React re-renders per animation frame)
  const trackPosRef = useRef(LOOP_STATIONS[0]!.trackU)
  const targetTrackRef = useRef(LOOP_STATIONS[0]!.trackU)
  const dialSpringRef = useRef<Spring>({ at: LOOP_STATIONS[0]!.dialTurn, rate: 0 })
  const targetDialRef = useRef(LOOP_STATIONS[0]!.dialTurn)
  const preferForwardRef = useRef(true)
  const tourClockRef = useRef(0)
  const idleResumeRef = useRef<number | null>(null)

  const selectStation = useCallback(
    (index: number, manual = true) => {
      const clamped = ((index % LOOP_STATIONS.length) + LOOP_STATIONS.length) % LOOP_STATIONS.length
      const station = LOOP_STATIONS[clamped]!
      setActiveIndex(clamped)
      targetTrackRef.current = station.trackU
      targetDialRef.current = station.dialTurn
      preferForwardRef.current = !manual

      if (manual) {
        setTouring(false)
        if (idleResumeRef.current !== null) window.clearTimeout(idleResumeRef.current)
        idleResumeRef.current = window.setTimeout(() => {
          setTouring(true)
          tourClockRef.current = 0
        }, 12000)
      }
    },
    [],
  )

  useEffect(() => {
    return () => {
      if (idleResumeRef.current !== null) window.clearTimeout(idleResumeRef.current)
    }
  }, [])

  // Keep SVG carriage & needle synced at 60fps when visible
  useLoop(
    (dt, calm) => {
      if (touring && !calm) {
        tourClockRef.current += dt
        if (tourClockRef.current >= 3.4) {
          tourClockRef.current = 0
          setActiveIndex((prev) => {
            const next = (prev + 1) % LOOP_STATIONS.length
            const st = LOOP_STATIONS[next]!
            targetTrackRef.current = st.trackU
            targetDialRef.current = st.dialTurn
            preferForwardRef.current = true
            return next
          })
        }
      }

      // Advance carriage smoothly around closed rectangular rail loop
      const delta = shortestLoopDelta(
        trackPosRef.current,
        targetTrackRef.current,
        preferForwardRef.current,
      )
      if (calm || Math.abs(delta) < 0.0008) {
        trackPosRef.current = targetTrackRef.current
      } else {
        const step = delta * (1 - Math.exp(-dt / 0.28))
        trackPosRef.current = (trackPosRef.current + step + 1) % 1
      }

      // Damped mechanical spring for the $10 -> $50 Budget Dial Needle
      spring(dialSpringRef.current, targetDialRef.current, dt, 140, 18, calm)

      if (carriageRef.current) {
        const [cx, cy] = sampleTrack(trackPosRef.current)
        carriageRef.current.setAttribute('transform', k.translateAlong(PROJECTION, [cx, cy, 0]))
      }
      if (needleRef.current) {
        needleRef.current.setAttribute('d', dialNeedlePath(dialSpringRef.current.at))
      }

      return inView
    },
    inView,
  )

  // Ensure initial / reduced-motion static paint is exact
  useEffect(() => {
    const st = LOOP_STATIONS[activeIndex]!
    if (reducedMotion) {
      trackPosRef.current = st.trackU
      dialSpringRef.current.at = st.dialTurn
      dialSpringRef.current.rate = 0
      if (carriageRef.current) {
        const [cx, cy] = sampleTrack(st.trackU)
        carriageRef.current.setAttribute('transform', k.translateAlong(PROJECTION, [cx, cy, 0]))
      }
      if (needleRef.current) {
        needleRef.current.setAttribute('d', dialNeedlePath(st.dialTurn))
      }
    }
  }, [activeIndex, reducedMotion])

  const handleSvgClick = useCallback(
    (event: React.MouseEvent<SVGSVGElement>) => {
      const svg = svgRef.current
      if (!svg) return
      const rect = svg.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const vx = ((event.clientX - rect.left) / rect.width) * FIG_WIDTH
      const vy = ((event.clientY - rect.top) / rect.height) * FIG_HEIGHT

      let bestIdx = -1
      let bestDist = 96
      for (const spot of STATION_HOTSPOTS) {
        const dist = Math.hypot(vx - spot.flat[0], vy - spot.flat[1])
        if (dist < bestDist) {
          bestDist = dist
          bestIdx = spot.index
        }
      }
      if (bestIdx >= 0) {
        selectStation(bestIdx, true)
      }
    },
    [selectStation],
  )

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

  const currentStation = LOOP_STATIONS[activeIndex]!
  const [initCx, initCy] = sampleTrack(LOOP_STATIONS[0]!.trackU)

  return (
    <section
      id="apparatus"
      aria-labelledby="apparatus-heading"
      className="relative max-w-[780px] mx-auto px-5 sm:px-6 md:px-4 pt-12 pb-16 sm:pt-16 sm:pb-24 scroll-mt-20"
    >
      {/* Editorial Section Header */}
      <div className="flex items-end justify-between gap-4 pb-5 border-b border-[var(--rule-strong)]">
        <div>
          <p className="font-mono-editorial text-[11px] tracking-[0.14em] uppercase text-[var(--ink-muted)] mb-2">
            00 / 2.5D CLOSED-LOOP APPARATUS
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
            if (idleResumeRef.current !== null) window.clearTimeout(idleResumeRef.current)
            tourClockRef.current = 0
            setTouring((v) => !v)
          }}
          className="cursor-target shrink-0 font-mono-editorial text-[11px] tracking-[0.06em] uppercase px-2.5 py-1.5 border border-[var(--rule-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors bg-[var(--paper)]"
        >
          {touring && !reducedMotion ? '● 自动巡航中' : '○ 已暂停 · 恢复'}
        </button>
      </div>

      <p className="mt-4 text-[14.5px] leading-[1.75] text-[var(--ink-secondary)] max-w-[650px]">
        把 Miutenn 的社媒增长自动化绘制成一台桌面 2.5D 精密测试台：单个视频素材（高亮滑块）沿闭合导轨顺时针依次经过
        <strong className="font-medium text-[var(--ink)]"> Google Drive 素材仓</strong>、
        <strong className="font-medium text-[var(--ink)]">飞书 4 表审核中台</strong>、
        <strong className="font-medium text-[var(--ink)]">新加坡 FB/IG 双发网关</strong>与
        <strong className="font-medium text-[var(--ink)]"> $10→$50 四素材赛马表盘</strong>，最终把自然流与投流数据分库回流并触发裂变。
      </p>

      {/* Interactive 2.5D Isometric Plate */}
      <div ref={sectionRef} className="iso iso-swiss mt-6" data-theme="light">
        <Plate
          fig="FIG 01 · 2.5D BENCH"
          title="MIUTENN CLOSED LOOP"
          hint="CLICK STATION OR ← / →"
          readout={currentStation.readout}
          keys={[
            { mark: 'lit', label: '当前流转素材 (Ad01-V1)' },
            { mark: 'raised', label: '四大闭环工位实体' },
            { mark: 'dashed', label: '双线数据回流总线' },
          ]}
          caption="点击图中任意工位、下方节点条或按键盘 ← / →，观察素材滑块沿闭合导轨流转与 $10→$50 预算表盘指针联动。"
        >
          <div
            className="iso-stage outline-none focus-visible:ring-1 focus-visible:ring-[var(--ink)] cursor-pointer select-none"
            tabIndex={0}
            role="slider"
            aria-label="Miutenn 2.5D 全链路闭环工位选择"
            aria-valuemin={1}
            aria-valuemax={LOOP_STATIONS.length}
            aria-valuenow={activeIndex + 1}
            aria-valuetext={currentStation.readout}
            onKeyDown={handleKeyDown}
            data-inview={inView ? '' : undefined}
          >
            <svg
              ref={svgRef}
              className="iso-svg"
              viewBox={`0 0 ${FIG_WIDTH} ${FIG_HEIGHT}`}
              role="img"
              aria-label="Miutenn 2.5D isometric closed-loop bench: Google Drive cassette hopper feeds into the Feishu 4-table control console, through the Singapore twin-port FB and IG relay gantry into the 4-lane $10 to $50 horse-race gauge bank and budget dial, with dual-line insights flowing back to close the loop."
              onClick={handleSvgClick}
            >
              {/* Layer 1: Machined Surface Plate, Feet, Datum Groove & Ruler */}
              <g data-layer="plate">{renderBundle(BENCH_GEOMETRY.basePlate)}</g>

              {/* Layer 2: Continuous Closed-Loop Guideway Track & Center Calibration Deck */}
              <g data-layer="track">{renderBundle(BENCH_GEOMETRY.trackAndCenter)}</g>
              <g data-layer="center-hub">{renderBundle(BENCH_GEOMETRY.centerHub)}</g>

              {/* Layer 3A: Station 02 — Feishu 4-Slot Bitable Console (Back-Top) */}
              <g data-layer="feishu">{renderBundle(BENCH_GEOMETRY.feishu)}</g>

              {/* Layer 3B: Station 01 — Google Drive Cassette Hopper (Left) */}
              <g data-layer="drive">{renderBundle(BENCH_GEOMETRY.drive)}</g>

              {/* Layer 4: Moving Lit Asset Carriage gliding along the closed loop */}
              <g
                ref={carriageRef}
                data-part="carriage"
                transform={k.translateAlong(PROJECTION, [initCx, initCy, 0])}
              >
                {renderBundle(BENCH_GEOMETRY.carriage)}
              </g>

              {/* Layer 5A: Station 03 — Singapore Worker & Twin FB/IG Relay Gantry (Right) */}
              <g data-layer="worker">{renderBundle(BENCH_GEOMETRY.worker)}</g>

              {/* Layer 5B: Station 04 — 4-Lane $10→$50 Horse-Race Bank & Budget Dial (Front-Bottom) */}
              <g data-layer="race">{renderBundle(BENCH_GEOMETRY.race)}</g>

              {/* Live Budget Dial Needle ($10/d -> $50/d) */}
              <path
                ref={needleRef}
                data-part="needle"
                className="iso-line"
                data-tone="lit"
                data-free=""
                d={dialNeedlePath(LOOP_STATIONS[0]!.dialTurn)}
                style={{ strokeWidth: 1.25 }}
              />
            </svg>
          </div>
        </Plate>
      </div>

      {/* 5-Stage Editorial Control Strip + Plain-Language Stage Explanation */}
      <div className="mt-5 border-t border-[var(--rule)] pt-4">
        <div
          className="grid grid-cols-2 sm:grid-cols-5 gap-2"
          role="tablist"
          aria-label="闭环五个节点"
        >
          {LOOP_STATIONS.map((st, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectStation(idx, true)}
                className={`cursor-target text-left px-2.5 py-2 border transition-colors ${
                  idx === LOOP_STATIONS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  active
                    ? 'border-[var(--ink)] bg-[var(--butter-soft)] text-[var(--ink)]'
                    : 'border-[var(--rule)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="block font-mono-editorial text-[10px] tracking-[0.08em] uppercase">
                  {active ? (
                    <span className="text-[var(--ember)] font-semibold">● {st.index} {st.code}</span>
                  ) : (
                    `${st.index} ${st.code}`
                  )}
                </span>
                <span className="mt-0.5 block text-[12.5px] font-medium leading-snug truncate">
                  {st.shortLabel.replace(/^\d+\s*/, '')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-1">
          <div className="min-w-0">
            <h3 className="text-[15.5px] font-semibold text-[var(--ink)]">
              <span className="font-mono-editorial text-[var(--ember)] mr-2">
                {currentStation.index}
              </span>
              {currentStation.title}
            </h3>
            <p className="mt-1 text-[13.5px] leading-[1.7] text-[var(--ink-secondary)]">
              {currentStation.summary}
            </p>
          </div>
          <span className="shrink-0 font-mono-editorial text-[11px] text-[var(--ink-muted)] border-b border-[var(--rule-strong)] pb-0.5">
            {currentStation.metrics}
          </span>
        </div>
      </div>
    </section>
  )
}

import * as k from './iso-kit'
import type { Flat, Plan, Point3, Projection, SolidPaths } from './iso-kit'

export const FIG_WIDTH = 660
export const FIG_HEIGHT = 440

export interface LoopStation {
  id: string
  index: string
  code: string
  title: string
  shortLabel: string
  trackU: number
  dialTurn: number
  readout: string
  summary: string
  metrics: string
  /** Isometric highlight anchor [x, y, z] on the bench for click hit-testing */
  anchor: Point3
}

/** Main machined surface plate dimensions (top surface lies at z = 0) */
export const PLATE: Plan = { x: 0, y: 0, w: 256, d: 204, r: 9 }
export const PLATE_H = 11
export const FOOT_H = 6

/** Closed-loop guideway track centerline */
export const TRACK = {
  xMin: 78,
  xMax: 178,
  yMin: 60,
  yMax: 144,
  cornerR: 5,
} as const

/** Budget Dial Gauge coordinates (Station 4) */
export const DIAL = {
  cx: 211,
  cy: 174,
  r: 16.5,
  faceR: 14.2,
  z0: 3.5,
  h: 8.5,
  topZ: 12.0,
} as const

/** Exact 5-stage closed-loop station truth model */
export const LOOP_STATIONS: LoopStation[] = [
  {
    id: 'drive',
    index: '01',
    code: 'DRIVE',
    title: 'Google Drive 素材仓',
    shortLabel: '01 素材入库',
    trackU: 0.0,
    dialTurn: -0.45,
    readout: '01 DRIVE · Ad01-en.mp4 · MUTED 已过滤',
    summary:
      '唯一大文件视频库（GrokBot视频交付）。海外脚本按日期目录轮询，自动剔除带 muted 字样的无声废片，20MB+ 视频永不传飞书。',
    metrics: '11–27 MB 英文成片 · 自动滤除 muted',
    anchor: [39, 124, 16],
  },
  {
    id: 'feishu',
    index: '02',
    code: 'FEISHU',
    title: '飞书多维表格中台',
    shortLabel: '02 飞书排期',
    trackU: 0.233,
    dialTurn: -0.28,
    readout: '02 FEISHU · 表1-表4 就绪 · Gemini 文案过审',
    summary:
      '四张多维表格（素材排期 / 赛马广告组 / 单素材监测 / 执行日志）替代外部后台。Gemini 多模态写英文文案，运营一键勾选审核放行。',
    metrics: '4 张核心表 · 零自建 Web 后台',
    anchor: [70, 30, 18],
  },
  {
    id: 'worker',
    index: '03',
    code: 'WORKER',
    title: '新加坡 Worker & FB/IG 双发',
    shortLabel: '03 云端双发',
    trackU: 0.5,
    dialTurn: -0.12,
    readout: '03 WORKER · HTTPS MP4 中继 · FB+IG v25.0',
    summary:
      '新加坡无头脚本临时托管公网 MP4 直链，用永久 System User Token 并行发往 FB Page 与 IG Reels。日发 1–3 条，单素材仅发一次。',
    metrics: '10/10 Meta v25.0 权限 · 永不过期 Token',
    anchor: [216, 70, 26],
  },
  {
    id: 'race',
    index: '04',
    code: 'RACE',
    title: '$10→$50 四素材赛马引擎',
    shortLabel: '04 赛马扩量',
    trackU: 0.733,
    dialTurn: 0.21,
    readout: '04 RACE · 4条/$10起跑 · Ad01 扩量至 $50/d',
    summary:
      '每满 4 条单视频/单图即建 $10/日赛马组（SHOP_NOW + INITIATED_CHECKOUT），跑 3–7 天后胜出爆款扩至 $50/日，劣质素材停投记因。',
    metrics: '$10/d 起跑 · 3–7天胜出扩至 $50/d',
    anchor: [176, 174, 16],
  },
  {
    id: 'loop',
    index: '05',
    code: 'LOOP',
    title: '双线数据回流与素材裂变',
    shortLabel: '05 回流裂变',
    trackU: 0.881,
    dialTurn: 0.08,
    readout: '05 LOOP · 自然/投流分库回写 · V1 → V1-1',
    summary:
      '每日自动将自然流（Views/Reach）与投流（Spend/Clicks/LPV）独立写回飞书看板，爆款素材触发二次剪辑裂变（V1 → V1-1）再入库。',
    metrics: '双线隔离回写 · 爆款 V1 → V1-1 裂变',
    anchor: [110, 144, 8],
  },
]

/** Fit isometric projection neatly inside the 660x440 plate canvas */
export const PROJECTION: Projection = k.fitProjection(
  [
    ...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0),
    [203, 38, 48],
    [203, 102, 48],
    [70, 20, 28],
    [211, 174, 16],
  ],
  FIG_WIDTH,
  FIG_HEIGHT,
  { pad: 24, headroom: 8, azimuth: 43, elevation: 30 },
)

const P = PROJECTION
const at = (pt: Point3): Flat => k.iso(pt, P)
const byDepth = <T extends [number, number]>(pts: T[]): T[] =>
  [...pts].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P))

/**
 * Sample a smooth (x, y) point along the clockwise rectangular closed-loop track.
 * u = 0 is docked at Station 1 (78, 126) and travels clockwise:
 * (78, 126) -> (78, 60) -> (178, 60) -> (178, 144) -> (78, 144) -> (78, 126)
 */
const TRACK_LEGS: Array<{ from: [number, number]; to: [number, number]; len: number }> = [
  { from: [78, 126], to: [78, 60], len: 66 },
  { from: [78, 60], to: [178, 60], len: 100 },
  { from: [178, 60], to: [178, 144], len: 84 },
  { from: [178, 144], to: [78, 144], len: 100 },
  { from: [78, 144], to: [78, 126], len: 18 },
]
const TRACK_PERIMETER = TRACK_LEGS.reduce((sum, leg) => sum + leg.len, 0)

export function sampleTrack(rawU: number): [number, number] {
  const u = ((rawU % 1) + 1) % 1
  let dist = u * TRACK_PERIMETER
  for (const leg of TRACK_LEGS) {
    if (dist <= leg.len + 1e-6) {
      const t = Math.max(0, Math.min(1, dist / leg.len))
      return [
        leg.from[0] + (leg.to[0] - leg.from[0]) * t,
        leg.from[1] + (leg.to[1] - leg.from[1]) * t,
      ]
    }
    dist -= leg.len
  }
  return [78, 126]
}

/** Shortest signed delta on the circular [0, 1) track (always advances smoothly clockwise when touring) */
export function shortestLoopDelta(currentU: number, targetU: number, preferForward = false): number {
  const cur = ((currentU % 1) + 1) % 1
  const tgt = ((targetU % 1) + 1) % 1
  let diff = tgt - cur
  if (preferForward) {
    if (diff < -0.001) diff += 1
    return diff
  }
  if (diff > 0.5) diff -= 1
  if (diff < -0.5) diff += 1
  return diff
}

/** Compute the live Budget Dial needle path for a normalized turn value (-0.35 .. +0.35) */
export function dialNeedlePath(turn: number): string {
  const angle = turn * Math.PI * 2
  const sx = Math.sin(angle)
  const cy = -Math.cos(angle)
  return k.lineOnTop(
    [DIAL.cx - sx * 2.8, DIAL.cy - cy * 2.8],
    [DIAL.cx + sx * (DIAL.faceR - 2.6), DIAL.cy + cy * (DIAL.faceR - 2.6)],
    DIAL.topZ + 0.25,
    P,
  )
}

export interface SolidSpec {
  key: string
  paths: SolidPaths
  tone?: k.Tone
  crease?: k.Tone | 'none'
  lit?: boolean
  halo?: boolean
  innerLines?: Array<{ d: string; tone?: k.LineTone; free?: boolean | 'start' | 'end' }>
}

export interface LineSpec {
  key: string
  d: string
  tone?: k.LineTone
  dotted?: boolean
  dashed?: boolean
  flow?: boolean
  free?: boolean | 'start' | 'end'
}

export interface DotsSpec {
  key: string
  points: Flat[]
  size?: number
  tone?: k.Tone
  pulse?: boolean
}

export interface FaceTextSpec {
  key: string
  transform: string
  text: string
  size?: number
  tone?: k.Tone
  anchor?: 'start' | 'middle' | 'end'
}

export interface LayerBundle {
  haloPath?: string
  solids: SolidSpec[]
  lines: LineSpec[]
  dots: DotsSpec[]
  texts: FaceTextSpec[]
}

/** Layer 1: Machined Surface Plate, 4 stepped feet, datum groove, corner socket screws & front ruler strip */
export function buildBasePlate(): LayerBundle {
  const solids: SolidSpec[] = []
  const lines: LineSpec[] = []
  const dots: DotsSpec[] = []
  const texts: FaceTextSpec[] = []

  const feet = byDepth(k.corners(PLATE, 22))
  feet.forEach(([x, y], i) => {
    solids.push({
      key: `foot-pad-${i}`,
      paths: k.cylinder(x, y, 7.2, -PLATE_H - FOOT_H, 1.8, P, 24),
      tone: 'lo',
    })
    solids.push({
      key: `foot-col-${i}`,
      paths: k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.8, FOOT_H - 1.8, P, 24),
      tone: 'mid',
    })
  })

  solids.push({
    key: 'surface-plate',
    paths: k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.4),
    tone: 'mid',
    innerLines: [{ d: k.sideSeam(PLATE, -PLATE_H / 2, P, 8), tone: 'faint' }],
  })

  lines.push({
    key: 'plate-datum',
    d: k.planOutline(k.insetPlan(PLATE, 5), 0, P),
    tone: 'lo',
  })

  const screws = k.corners(PLATE, 10)
  lines.push({
    key: 'plate-screws',
    d: screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(''),
    tone: 'lo',
  })
  dots.push({
    key: 'plate-screw-dots',
    points: screws.map(([x, y]) => at([x, y, 0])),
    size: 0.5,
    tone: 'mid',
  })

  // Front-left engraved vernier ruler strip (ticks cleanly rooted to strip.y edge)
  const strip: Plan = { x: 16, y: 186, w: 84, d: 6.5, r: 1 }
  solids.push({
    key: 'vernier-strip',
    paths: k.slabOf(strip, 0, 0.7, P, 3),
    tone: 'lo',
    crease: 'none',
  })
  const ticks = k.topTicks(strip.x + 5, strip.x + strip.w - 5, 4, 4, strip.y, 0.7, [1.8, 3.4], P, 'x')
  lines.push({ key: 'vernier-minor', d: ticks.minor, tone: 'lo' })
  lines.push({ key: 'vernier-major', d: ticks.major, tone: 'mid' })
  dots.push({
    key: 'vernier-rivets',
    points: [at([strip.x + 2.4, strip.y + 3.2, 0.7]), at([strip.x + strip.w - 2.4, strip.y + 3.2, 0.7])],
    size: 0.42,
    tone: 'mid',
  })

  return {
    haloPath: k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P),
    solids,
    lines,
    dots,
    texts,
  }
}

/** Layer 2: Continuous Closed-Loop Guide Rails, 4 Corner Stanchions, 4 Docking Spurs & Center Telemetry Plate */
export function buildTrackAndCenter(): LayerBundle {
  const solids: SolidSpec[] = []
  const lines: LineSpec[] = []
  const dots: DotsSpec[] = []
  const texts: FaceTextSpec[] = []

  // Back-most docking spur (Station 2 -> North rail)
  solids.push({
    key: 'dock-feishu',
    paths: k.slabOf({ x: 88, y: 47, w: 16, d: 8.5, r: 1 }, 0, 2.0, P, 3, 0.3),
    tone: 'lo',
  })
  // West docking spur (Station 1 -> West rail)
  solids.push({
    key: 'dock-drive',
    paths: k.slabOf({ x: 63, y: 118, w: 10.5, d: 16, r: 1 }, 0, 2.0, P, 3, 0.3),
    tone: 'lo',
  })
  // East docking spur (Station 3 -> East rail)
  solids.push({
    key: 'dock-worker',
    paths: k.slabOf({ x: 182.5, y: 70, w: 9.5, d: 16, r: 1 }, 0, 2.0, P, 3, 0.3),
    tone: 'lo',
  })

  // North outer rail (back)
  solids.push({
    key: 'rail-outer-n',
    paths: k.slabOf({ x: 72, y: 54, w: 112, d: 3.0, r: 0.8 }, 0, 2.5, P, 3, 0.35),
    tone: 'mid',
  })
  // West outer rail (back-left)
  solids.push({
    key: 'rail-outer-w',
    paths: k.slabOf({ x: 72, y: 54, w: 3.0, d: 96, r: 0.8 }, 0, 2.5, P, 3, 0.35),
    tone: 'mid',
  })

  // Inner rail ring (north & west)
  solids.push({
    key: 'rail-inner-n',
    paths: k.slabOf({ x: 83, y: 65, w: 90, d: 2.6, r: 0.8 }, 0, 2.2, P, 3, 0.3),
    tone: 'lo',
  })
  solids.push({
    key: 'rail-inner-w',
    paths: k.slabOf({ x: 83, y: 65, w: 2.6, d: 74, r: 0.8 }, 0, 2.2, P, 3, 0.3),
    tone: 'lo',
  })

  // Center Calibration & Telemetry Plate (flush architectural deck inside the loop)
  const centerPlan: Plan = { x: 90, y: 72, w: 76, d: 60, r: 3.5 }
  solids.push({
    key: 'center-deck',
    paths: k.slabOf(centerPlan, 0, 2.2, P, 5, 0.45),
    tone: 'mid',
  })
  lines.push({
    key: 'center-deck-groove',
    d: k.planOutline(k.insetPlan(centerPlan, 3.5), 2.2, P, 4),
    tone: 'faint',
  })
  dots.push({
    key: 'center-deck-rivets',
    points: k.corners(centerPlan, 6.5).map(([x, y]) => at([x, y, 2.2])),
    size: 0.42,
    tone: 'lo',
  })

  // Central dual-line telemetry bus (continuous cross passing under center hub, all 4 ends rooted on perimeter groove)
  lines.push({
    key: 'center-bus-ns',
    d: k.lineOnTop([128, 75.5], [128, 128.5], 2.2, P),
    tone: 'mid',
    dashed: true,
  })
  lines.push({
    key: 'center-bus-we',
    d: k.lineOnTop([93.5, 102], [162.5, 102], 2.2, P),
    tone: 'lo',
    dotted: true,
  })

  texts.push({
    key: 'center-label-brand',
    transform: k.topMatrix([111, 84.5], 2.2, P, 'x'),
    text: 'MIUTENN',
    size: 3.9,
    tone: 'hi',
    anchor: 'middle',
  })
  texts.push({
    key: 'center-label-api',
    transform: k.topMatrix([145, 122.5], 2.2, P, 'x'),
    text: 'META v25.0',
    size: 3.0,
    tone: 'mid',
    anchor: 'middle',
  })

  // Inner rail ring (east & south)
  solids.push({
    key: 'rail-inner-e',
    paths: k.slabOf({ x: 170.4, y: 65, w: 2.6, d: 74, r: 0.8 }, 0, 2.2, P, 3, 0.3),
    tone: 'lo',
  })
  solids.push({
    key: 'rail-inner-s',
    paths: k.slabOf({ x: 83, y: 136.4, w: 90, d: 2.6, r: 0.8 }, 0, 2.2, P, 3, 0.3),
    tone: 'lo',
  })

  // East & South outer rails (front-facing)
  solids.push({
    key: 'rail-outer-e',
    paths: k.slabOf({ x: 181, y: 54, w: 3.0, d: 96, r: 0.8 }, 0, 2.5, P, 3, 0.35),
    tone: 'mid',
  })
  solids.push({
    key: 'rail-outer-s',
    paths: k.slabOf({ x: 72, y: 147, w: 112, d: 3.0, r: 0.8 }, 0, 2.5, P, 3, 0.35),
    tone: 'mid',
  })

  // South docking spur (Station 4 -> South rail)
  solids.push({
    key: 'dock-race',
    paths: k.slabOf({ x: 148, y: 149.5, w: 18, d: 7.5, r: 1 }, 0, 2.0, P, 3, 0.3),
    tone: 'lo',
  })

  // 4 Corner precision rail turn stanchions (sorted by depth)
  const stanchions = byDepth<[number, number]>([
    [73.5, 55.5],
    [182.5, 55.5],
    [73.5, 148.5],
    [182.5, 148.5],
  ])
  stanchions.forEach(([x, y], i) => {
    solids.push({
      key: `rail-post-${i}`,
      paths: k.cylinder(x, y, 2.8, 0, 4.4, P, 20, 0.25),
      tone: 'mid',
    })
    dots.push({
      key: `rail-post-dot-${i}`,
      points: [at([x, y, 4.4])],
      size: 0.45,
      tone: 'hi',
    })
  })

  // Continuous closed-loop animated signal wire running down the rail bed centerline
  lines.push({
    key: 'track-flow-loop',
    d: k.planOutline({ x: 78, y: 60, w: 100, d: 84, r: 4 }, 0.3, P, 5),
    tone: 'mid',
    flow: true,
  })

  return { solids, lines, dots, texts }
}

/** Layer 2B: Central Optical Telemetry Hub (painted right after Track bus lines so hub cleanly masks center cross) */
export function buildCenterHub(): LayerBundle {
  const solids: SolidSpec[] = [
    {
      key: 'center-hub-base',
      paths: k.cylinder(128, 102, 10, 2.2, 2.6, P, 32, 0.35),
      tone: 'mid',
    },
    {
      key: 'center-hub-cap',
      paths: k.cylinder(128, 102, 5.8, 4.8, 1.8, P, 28, 0.25),
      tone: 'hi',
    },
  ]
  const lines: LineSpec[] = [
    {
      key: 'center-hub-ring',
      d: k.ring(128, 102, 3.2, 6.6, P, 20),
      tone: 'mid',
    },
  ]
  const dots: DotsSpec[] = [
    {
      key: 'center-hub-dot',
      points: [at([128, 102, 6.6])],
      size: 0.7,
      tone: 'hi',
    },
  ]
  return { solids, lines, dots, texts: [] }
}

/** Layer 3A: Station 2 — Feishu 4-Table Control Console (Top 12 o'clock) */
export function buildFeishuStation(): LayerBundle {
  const solids: SolidSpec[] = []
  const lines: LineSpec[] = []
  const dots: DotsSpec[] = []
  const texts: FaceTextSpec[] = []

  const plinth: Plan = { x: 24, y: 10, w: 92, d: 40, r: 3 }
  solids.push({
    key: 'fs-plinth',
    paths: k.slabOf(plinth, 0, 3.2, P, 5, 0.45),
    tone: 'mid',
  })

  const chassis: Plan = { x: 27, y: 12, w: 86, d: 31.5, r: 2.5 }
  solids.push({
    key: 'fs-chassis',
    paths: k.slabOf(chassis, 3.2, 8.8, P, 5, 0.55),
    tone: 'mid',
    innerLines: [{ d: k.sideSeam(chassis, 7.6, P, 5), tone: 'faint' }],
  })

  // Rear Gemini AI Copywriter vertical cartridge module
  const aiBox: Plan = { x: 30, y: 13.5, w: 52, d: 8.5, r: 1.5 }
  solids.push({
    key: 'fs-gemini',
    paths: k.slabOf(aiBox, 12, 12.5, P, 4, 0.45),
    tone: 'hi',
    innerLines: [{ d: k.sideSeam(aiBox, 18.2, P, 4), tone: 'faint' }],
  })
  dots.push({
    key: 'fs-gemini-leds',
    points: k.dotGrid(35, 16.5, 8, 2, 5.8, 24.5, P),
    size: 0.55,
    tone: 'hi',
    pulse: true,
  })

  // Approval Toggle Lever Assembly on rear-right deck
  const lx = 98
  const ly = 17.5
  solids.push({
    key: 'fs-lever-collar',
    paths: k.cylinder(lx, ly, 4.6, 12, 2.8, P, 24),
    tone: 'mid',
  })
  solids.push({
    key: 'fs-lever-stem',
    paths: k.cylinder(lx, ly, 1.8, 14.8, 8.2, P, 18),
    tone: 'mid',
    crease: 'none',
  })
  solids.push({
    key: 'fs-lever-cap',
    paths: k.cylinder(lx, ly, 3.8, 23, 3.6, P, 24, 0.3),
    tone: 'hi',
  })
  lines.push({
    key: 'fs-lever-knurl',
    d: k.knurl(lx, ly, 3.8, 23, 26.6, 20, P, 0),
    tone: 'lo',
  })
  dots.push({
    key: 'fs-lever-dot',
    points: [at([lx, ly, 26.6])],
    size: 0.55,
    tone: 'hi',
  })

  // 4 Bitable Module Cartridges (T1, T2, T3, T4)
  const labels = ['T1', 'T2', 'T3', 'T4']
  labels.forEach((label, idx) => {
    const plan: Plan = { x: 31 + idx * 19.5, y: 24.5, w: 16, d: 16.5, r: 1.5 }
    solids.push({
      key: `fs-table-${idx}`,
      paths: k.slabOf(plan, 12, 5.2, P, 4, 0.4),
      tone: 'hi',
      crease: 'lo',
    })
    lines.push({
      key: `fs-table-groove-${idx}`,
      d: k.planOutline(k.insetPlan(plan, 2.1), 17.2, P, 3),
      tone: 'faint',
    })
    texts.push({
      key: `fs-table-text-${idx}`,
      transform: k.topMatrix([plan.x + plan.w / 2, plan.y + plan.d / 2 + 1.5], 17.2, P, 'x'),
      text: label,
      size: 3.4,
      tone: 'hi',
      anchor: 'middle',
    })
  })

  texts.push({
    key: 'fs-plinth-label',
    transform: k.topMatrix([32, 47.8], 3.2, P, 'x'),
    text: '02 FEISHU',
    size: 3.0,
    tone: 'mid',
    anchor: 'start',
  })

  return { solids, lines, dots, texts }
}

/** Layer 3B: Station 1 — Google Drive Cassette Hopper & Muted Filter (Left 9 o'clock) */
export function buildDriveStation(): LayerBundle {
  const solids: SolidSpec[] = []
  const lines: LineSpec[] = []
  const dots: DotsSpec[] = []
  const texts: FaceTextSpec[] = []

  const plinth: Plan = { x: 14, y: 82, w: 50, d: 84, r: 3 }
  solids.push({
    key: 'dr-plinth',
    paths: k.slabOf(plinth, 0, 3.2, P, 5, 0.45),
    tone: 'mid',
  })

  // Rear Magazine Tray
  const tray: Plan = { x: 17, y: 86, w: 28, d: 74, r: 2 }
  solids.push({
    key: 'dr-tray',
    paths: k.slabOf(tray, 3.2, 6.4, P, 4, 0.5),
    tone: 'mid',
    innerLines: [{ d: k.sideSeam(tray, 6.4, P, 4), tone: 'faint' }],
  })

  // 3 Tiered Video Cassettes (Ad01 tallest in back -> Ad03 in front)
  const cassettes = [
    { y: 90, h: 12.5, label: 'A1' },
    { y: 114, h: 9.5, label: 'A2' },
    { y: 138, h: 6.8, label: 'A3' },
  ]
  cassettes.forEach((c, idx) => {
    const plan: Plan = { x: 20, y: c.y, w: 22, d: 19, r: 1.5 }
    const topZ = 9.6 + c.h
    solids.push({
      key: `dr-cassette-${idx}`,
      paths: k.slabOf(plan, 9.6, c.h, P, 4, 0.4),
      tone: 'hi',
      crease: 'lo',
    })
    lines.push({
      key: `dr-reel-a-${idx}`,
      d: k.ring(plan.x + 7.2, plan.y + 9.5, 3.2, topZ, P, 20),
      tone: 'mid',
    })
    lines.push({
      key: `dr-reel-b-${idx}`,
      d: k.ring(plan.x + 15.2, plan.y + 9.5, 3.2, topZ, P, 20),
      tone: 'mid',
    })
    dots.push({
      key: `dr-reel-dots-${idx}`,
      points: [at([plan.x + 7.2, plan.y + 9.5, topZ]), at([plan.x + 15.2, plan.y + 9.5, topZ])],
      size: 0.45,
      tone: 'hi',
    })
  })

  // Knurled Muted Filter Calibration Knob (top-right of Drive plinth)
  const kx = 54
  const ky = 96
  solids.push({
    key: 'dr-filter-knob',
    paths: k.cylinder(kx, ky, 5.6, 3.2, 6.8, P, 28, 0.35),
    tone: 'hi',
  })
  lines.push({
    key: 'dr-filter-knurl',
    d: k.knurl(kx, ky, 5.6, 3.2, 10.0, 26, P, 0),
    tone: 'lo',
  })
  lines.push({
    key: 'dr-filter-index',
    d: k.lineOnTop([kx, ky], [kx + 5.6, ky], 10.0, P),
    tone: 'hi',
  })
  dots.push({
    key: 'dr-filter-dot',
    points: [at([kx, ky, 10.0])],
    size: 0.55,
    tone: 'hi',
  })

  // Optical MUTED Gate Hood aligned with Dock 1
  const gateBase: Plan = { x: 47, y: 112, w: 14.5, d: 28, r: 1.8 }
  solids.push({
    key: 'dr-gate-base',
    paths: k.slabOf(gateBase, 3.2, 7.6, P, 4, 0.4),
    tone: 'mid',
  })
  const gateCap: Plan = { x: 48.5, y: 115, w: 11.5, d: 22, r: 1.5 }
  solids.push({
    key: 'dr-gate-cap',
    paths: k.slabOf(gateCap, 10.8, 7.2, P, 4, 0.4),
    tone: 'hi',
  })
  dots.push({
    key: 'dr-gate-sensors',
    points: k.dotGrid(51.2, 119.5, 2, 4, 4.4, 18.0, P),
    size: 0.5,
    tone: 'hi',
    pulse: true,
  })

  // Twin Optical Guide Posts in front of gate
  const posts: Array<[number, number]> = [
    [54, 148],
    [54, 157],
  ]
  posts.forEach(([px, py], idx) => {
    solids.push({
      key: `dr-sensor-post-${idx}`,
      paths: k.cylinder(px, py, 2.4, 3.2, 8.8, P, 18),
      tone: 'mid',
    })
    dots.push({
      key: `dr-sensor-top-${idx}`,
      points: [at([px, py, 12.0])],
      size: 0.48,
      tone: 'hi',
    })
  })

  texts.push({
    key: 'dr-label',
    transform: k.topMatrix([18, 163.5], 3.2, P, 'x'),
    text: '01 DRIVE',
    size: 3.0,
    tone: 'mid',
    anchor: 'start',
  })

  return { solids, lines, dots, texts }
}

/** Layer 4: Moving Lit Asset Carriage (centered at [0, 0], translated smoothly along the closed loop) */
export function buildAssetCarriage(): LayerBundle {
  const solids: SolidSpec[] = []
  const lines: LineSpec[] = []
  const dots: DotsSpec[] = []
  const texts: FaceTextSpec[] = []

  const bogie: Plan = { x: -7.4, y: -7.4, w: 14.8, d: 14.8, r: 2.0 }
  solids.push({
    key: 'car-bogie',
    paths: k.slabOf(bogie, 2.2, 3.2, P, 4, 0.4),
    tone: 'hi',
    lit: true,
  })

  const hull: Plan = { x: -5.6, y: -5.6, w: 11.2, d: 11.2, r: 1.5 }
  solids.push({
    key: 'car-hull',
    paths: k.slabOf(hull, 5.4, 5.6, P, 4, 0.45),
    tone: 'hi',
    lit: true,
  })

  solids.push({
    key: 'car-cap',
    paths: k.cylinder(0, 0, 3.2, 11.0, 2.2, P, 24, 0.2),
    tone: 'hi',
    lit: true,
  })

  lines.push({
    key: 'car-cap-ring',
    d: k.ring(0, 0, 1.8, 13.2, P, 16),
    tone: 'lit',
  })
  dots.push({
    key: 'car-beacon',
    points: [at([0, 0, 13.2])],
    size: 0.72,
    tone: 'hi',
  })

  return {
    haloPath: k.haloOf(k.insetPlan(bogie, 1.5), 2.2, 0.1, P),
    solids,
    lines,
    dots,
    texts,
  }
}

/** Layer 5A: Station 3 — Singapore Worker & Twin FB/IG Relay Gantry (Right 3 o'clock) */
export function buildWorkerStation(): LayerBundle {
  const solids: SolidSpec[] = []
  const lines: LineSpec[] = []
  const dots: DotsSpec[] = []
  const texts: FaceTextSpec[] = []

  const plinth: Plan = { x: 191, y: 24, w: 51, d: 92, r: 3 }
  solids.push({
    key: 'wk-plinth',
    paths: k.slabOf(plinth, 0, 3.2, P, 5, 0.45),
    tone: 'mid',
  })

  // Rear Gantry Column (cy = 38)
  const colX = 203
  const backY = 38
  solids.push({
    key: 'wk-col-b-flange',
    paths: k.cylinder(colX, backY, 5.4, 3.2, 3.0, P, 24),
    tone: 'mid',
  })
  solids.push({
    key: 'wk-col-b-lower',
    paths: k.cylinder(colX, backY, 3.1, 6.2, 12.5, P, 22),
    tone: 'mid',
    crease: 'none',
    innerLines: [{ d: k.sideArc(colX, backY, 3.1, 12.5, P, 16), tone: 'faint' }],
  })
  solids.push({
    key: 'wk-col-b-collar',
    paths: k.cylinder(colX, backY, 4.5, 18.7, 3.0, P, 24),
    tone: 'hi',
  })
  solids.push({
    key: 'wk-col-b-upper',
    paths: k.cylinder(colX, backY, 3.1, 21.7, 11.8, P, 22),
    tone: 'mid',
    crease: 'none',
  })

  // FB Page Output Transceiver Turret (back-right, cy = 47)
  const txX = 226
  const turrets = [
    { y: 47, label: 'FB', key: 'fb' },
    { y: 89, label: 'IG', key: 'ig' },
  ]

  // Render FB turret (behind front column)
  const fb = turrets[0]!
  solids.push({
    key: 'wk-fb-base',
    paths: k.cylinder(txX, fb.y, 10.5, 3.2, 8.2, P, 36, 0.5),
    tone: 'mid',
  })
  solids.push({
    key: 'wk-fb-knurl-ring',
    paths: k.cylinder(txX, fb.y, 9.0, 11.4, 4.0, P, 32, 0.3),
    tone: 'hi',
  })
  lines.push({
    key: 'wk-fb-knurl',
    d: k.knurl(txX, fb.y, 9.0, 11.4, 15.4, 32, P, 0),
    tone: 'lo',
  })
  solids.push({
    key: 'wk-fb-cap',
    paths: k.cylinder(txX, fb.y, 6.8, 15.4, 3.4, P, 28, 0.3),
    tone: 'hi',
  })
  lines.push({
    key: 'wk-fb-ring',
    d: k.ring(txX, fb.y, 5.2, 18.8, P, 24),
    tone: 'lo',
  })
  texts.push({
    key: 'wk-fb-text',
    transform: k.topMatrix([txX, fb.y + 1.4], 18.8, P, 'x'),
    text: 'FB',
    size: 3.4,
    tone: 'hi',
    anchor: 'middle',
  })

  // Small mid badge block between FB & IG turrets
  const midBadge: Plan = { x: 217, y: 63.5, w: 18, d: 9, r: 1.4 }
  solids.push({
    key: 'wk-badge',
    paths: k.slabOf(midBadge, 3.2, 3.6, P, 3, 0.3),
    tone: 'mid',
  })
  texts.push({
    key: 'wk-badge-text',
    transform: k.topMatrix([226, 69.2], 6.8, P, 'x'),
    text: 'v25.0',
    size: 2.7,
    tone: 'hi',
    anchor: 'middle',
  })

  // Front Gantry Column (cy = 102)
  const frontY = 102
  solids.push({
    key: 'wk-col-f-flange',
    paths: k.cylinder(colX, frontY, 5.4, 3.2, 3.0, P, 24),
    tone: 'mid',
  })
  solids.push({
    key: 'wk-col-f-lower',
    paths: k.cylinder(colX, frontY, 3.1, 6.2, 12.5, P, 22),
    tone: 'mid',
    crease: 'none',
    innerLines: [{ d: k.sideArc(colX, frontY, 3.1, 12.5, P, 16), tone: 'faint' }],
  })
  solids.push({
    key: 'wk-col-f-collar',
    paths: k.cylinder(colX, frontY, 4.5, 18.7, 3.0, P, 24),
    tone: 'hi',
  })
  solids.push({
    key: 'wk-col-f-upper',
    paths: k.cylinder(colX, frontY, 3.1, 21.7, 11.8, P, 22),
    tone: 'mid',
    crease: 'none',
  })

  // Overhead MP4 Direct-Link Relay Beam spanning both columns
  const beam: Plan = { x: 197, y: 31, w: 12.5, d: 78, r: 2.2 }
  solids.push({
    key: 'wk-beam',
    paths: k.slabOf(beam, 33.5, 6.2, P, 4, 0.55),
    tone: 'hi',
    innerLines: [{ d: k.sideSeam(beam, 36.6, P, 4), tone: 'faint' }],
  })

  // Seated Singapore Worker Core Block on top of the beam
  const core: Plan = { x: 198.2, y: 55, w: 10.1, d: 30, r: 1.6 }
  solids.push({
    key: 'wk-core',
    paths: k.slabOf(core, 39.7, 6.0, P, 4, 0.4),
    tone: 'hi',
  })
  dots.push({
    key: 'wk-core-leds',
    points: k.dotGrid(201.4, 60, 2, 5, 4.6, 45.7, P),
    size: 0.52,
    tone: 'hi',
    pulse: true,
  })
  texts.push({
    key: 'wk-beam-label',
    transform: k.topMatrix([203.2, 43], 39.7, P, 'y'),
    text: 'MP4',
    size: 2.8,
    tone: 'mid',
    anchor: 'middle',
  })

  // IG Reels Output Transceiver Turret (front-right, cy = 89)
  const ig = turrets[1]!
  solids.push({
    key: 'wk-ig-base',
    paths: k.cylinder(txX, ig.y, 10.5, 3.2, 8.2, P, 36, 0.5),
    tone: 'mid',
  })
  solids.push({
    key: 'wk-ig-knurl-ring',
    paths: k.cylinder(txX, ig.y, 9.0, 11.4, 4.0, P, 32, 0.3),
    tone: 'hi',
  })
  lines.push({
    key: 'wk-ig-knurl',
    d: k.knurl(txX, ig.y, 9.0, 11.4, 15.4, 32, P, 0),
    tone: 'lo',
  })
  solids.push({
    key: 'wk-ig-cap',
    paths: k.cylinder(txX, ig.y, 6.8, 15.4, 3.4, P, 28, 0.3),
    tone: 'hi',
  })
  lines.push({
    key: 'wk-ig-ring',
    d: k.ring(txX, ig.y, 5.2, 18.8, P, 24),
    tone: 'lo',
  })
  texts.push({
    key: 'wk-ig-text',
    transform: k.topMatrix([txX, ig.y + 1.4], 18.8, P, 'x'),
    text: 'IG',
    size: 3.4,
    tone: 'hi',
    anchor: 'middle',
  })

  texts.push({
    key: 'wk-plinth-label',
    transform: k.topMatrix([208, 113.5], 3.2, P, 'x'),
    text: '03 WORKER',
    size: 2.9,
    tone: 'mid',
    anchor: 'start',
  })

  return { solids, lines, dots, texts }
}

/** Layer 5B: Station 4 — $10→$50 4-Creative Horse-Race Gauge Bank & Live Budget Dial (Bottom 6 o'clock) */
export function buildRaceStation(): LayerBundle {
  const solids: SolidSpec[] = []
  const lines: LineSpec[] = []
  const dots: DotsSpec[] = []
  const texts: FaceTextSpec[] = []

  const plinth: Plan = { x: 112, y: 156, w: 124, d: 37, r: 3.5 }
  solids.push({
    key: 'rc-plinth',
    paths: k.slabOf(plinth, 0, 3.5, P, 5, 0.5),
    tone: 'mid',
  })

  // 4-Lane Race Manifold Tray
  const tray: Plan = { x: 116, y: 160, w: 72, d: 28, r: 2 }
  solids.push({
    key: 'rc-tray',
    paths: k.slabOf(tray, 3.5, 3.0, P, 4, 0.4),
    tone: 'mid',
  })

  // 4 Stepped Spend Gauge Blocks (Ad01 Winner $8.2 -> $50, Ad02..Ad04 trailing)
  const bars = [
    { label: 'A1', h: 15.2, lit: false },
    { label: 'A2', h: 8.6, lit: false },
    { label: 'A3', h: 5.0, lit: false },
    { label: 'A4', h: 3.0, lit: false },
  ]
  bars.forEach((bar, idx) => {
    const plan: Plan = { x: 120 + idx * 16.5, y: 163.5, w: 13.5, d: 20.5, r: 1.2 }
    const topZ = 6.5 + bar.h
    solids.push({
      key: `rc-bar-${idx}`,
      paths: k.slabOf(plan, 6.5, bar.h, P, 4, 0.4),
      tone: idx === 0 ? 'hi' : 'mid',
      crease: 'lo',
      lit: bar.lit,
    })
    lines.push({
      key: `rc-bar-groove-${idx}`,
      d: k.planOutline(k.insetPlan(plan, 1.8), topZ, P, 3),
      tone: 'faint',
    })
    texts.push({
      key: `rc-bar-label-${idx}`,
      transform: k.topMatrix([plan.x + plan.w / 2, plan.y + plan.d / 2 + 1.4], topZ, P, 'x'),
      text: bar.label,
      size: 3.1,
      tone: idx === 0 ? 'hi' : 'mid',
      anchor: 'middle',
    })
  })

  // Horizontal Precision Budget Dial Gauge ($10 -> $50)
  solids.push({
    key: 'rc-dial-drum',
    paths: k.cylinder(DIAL.cx, DIAL.cy, DIAL.r, DIAL.z0, DIAL.h, P, 56, 0.7),
    tone: 'hi',
    crease: 'lo',
    innerLines: [{ d: k.sideArc(DIAL.cx, DIAL.cy, DIAL.r, DIAL.topZ - 3.2, P, 36), tone: 'faint' }],
  })
  lines.push({
    key: 'rc-dial-knurl',
    d: k.knurl(DIAL.cx, DIAL.cy, DIAL.r, DIAL.topZ - 3.2, DIAL.topZ, 64, P, 0),
    tone: 'lo',
  })
  lines.push({
    key: 'rc-dial-ring',
    d: k.ring(DIAL.cx, DIAL.cy, DIAL.faceR, DIAL.topZ, P, 56),
    tone: 'lo',
  })

  // 36 radial ticks cleanly rooted to the outer dial ring (DIAL.faceR)
  const ticks = k.radialTicks(DIAL.cx, DIAL.cy, DIAL.faceR, 36, 6, DIAL.topZ, [1.4, 2.8], P)
  lines.push({ key: 'rc-dial-ticks-minor', d: ticks.minor, tone: 'lo' })
  lines.push({ key: 'rc-dial-ticks-major', d: ticks.major, tone: 'mid' })

  // Central pivot hub ring & dot
  lines.push({
    key: 'rc-dial-pivot-ring',
    d: k.ring(DIAL.cx, DIAL.cy, 2.0, DIAL.topZ, P, 18),
    tone: 'mid',
  })
  dots.push({
    key: 'rc-dial-pivot-dot',
    points: [at([DIAL.cx, DIAL.cy, DIAL.topZ])],
    size: 0.65,
    tone: 'hi',
  })

  texts.push({
    key: 'rc-dial-min',
    transform: k.topMatrix([DIAL.cx - 0.5, DIAL.cy + 7.2], DIAL.topZ, P, 'x'),
    text: '$10',
    size: 2.5,
    tone: 'mid',
    anchor: 'middle',
  })
  texts.push({
    key: 'rc-dial-max',
    transform: k.topMatrix([DIAL.cx + 6.4, DIAL.cy + 4.8], DIAL.topZ, P, 'x'),
    text: '$50',
    size: 2.5,
    tone: 'hi',
    anchor: 'middle',
  })

  texts.push({
    key: 'rc-plinth-label',
    transform: k.topMatrix([118, 191.2], 3.5, P, 'x'),
    text: '04 RACE · $10→$50',
    size: 2.8,
    tone: 'mid',
    anchor: 'start',
  })

  return { solids, lines, dots, texts }
}

/** Pre-computed static geometry bundles for zero-allocation React rendering */
export const BENCH_GEOMETRY = {
  basePlate: buildBasePlate(),
  trackAndCenter: buildTrackAndCenter(),
  centerHub: buildCenterHub(),
  feishu: buildFeishuStation(),
  drive: buildDriveStation(),
  carriage: buildAssetCarriage(),
  worker: buildWorkerStation(),
  race: buildRaceStation(),
}

/** Project each station's 3D anchor to 2D SVG coordinates for click-to-inspect hit zones */
export const STATION_HOTSPOTS: Array<{ id: string; index: number; flat: Flat }> = LOOP_STATIONS.map(
  (st, index) => ({
    id: st.id,
    index,
    flat: at(st.anchor),
  }),
)

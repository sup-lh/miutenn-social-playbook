import { useState } from 'react'
import type { LoopId } from '../data/playbookData'

const AUTH_NODES = [
  {
    key: 'bm',
    label: '企业 BM',
    name: 'Miutenn',
    id: '1849430749406353',
    role: 'Full Access · 管理员',
    note: '2026-11-17 创建（Unverified），挂接 Miutenn Auto Ops 与 Employee 系统用户即可直连自家资产。',
  },
  {
    key: 'fb',
    label: 'FB 主页',
    name: 'Miutenn Page',
    id: '1401831836351453',
    role: 'Full Control · 已换 Page Token',
    note: '通过 System User Token 换取 Page Access Token 后调用 /videos 或 /video_reels 发帖。',
  },
  {
    key: 'ig',
    label: 'INS 商业号',
    name: '@miutenn_home',
    id: '17841449753824031',
    role: 'Content + Insights + Ads',
    note: '已与 FB 主页双向绑定；实测拉出历史 4 条视频、views: 116、reach: 107 与原版英文文案。',
  },
  {
    key: 'ads',
    label: '代理广告户',
    name: 'BF-腾诺维-美国-FB-1238-1',
    id: 'act_1110290191805739',
    role: 'Manage Campaigns + Insights',
    note: '蓝色光标开户（USD / Los Angeles），关联 miutenn pixel (2150164469708551)，已拉出近 30 天转化。',
  },
] as const

const VERIFIED_SCOPES = [
  'pages_show_list',
  'pages_read_engagement',
  'pages_manage_posts',
  'instagram_basic',
  'instagram_content_publish',
  'instagram_manage_insights',
  'ads_management',
  'ads_read',
  'read_insights',
  'business_management',
]

function AuthTopologyVisual() {
  const [selected, setSelected] = useState<(typeof AUTH_NODES)[number]['key']>('bm')
  const active = AUTH_NODES.find((n) => n.key === selected) ?? AUTH_NODES[0]

  return (
    <div className="border-y border-[var(--rule)] py-5 my-6">
      <div className="flex items-baseline justify-between mb-3">
        <span className="font-mono-editorial text-[11px] uppercase tracking-[0.08em] text-[var(--ink-faint)]">
          Verified Asset Topology · v25.0
        </span>
        <span className="font-mono-editorial text-[11px] text-[var(--ink)]">
          expires_at = 0（永不过期）
        </span>
      </div>

      {/* 4 interactive asset nodes (2x2 on mobile, 4-col on sm+) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {AUTH_NODES.map((node) => {
          const isOn = node.key === selected
          return (
            <button
              key={node.key}
              type="button"
              onClick={() => setSelected(node.key)}
              className={`text-left px-3 py-2.5 border transition-colors cursor-pointer ${
                isOn
                  ? 'border-[var(--ink)] bg-[var(--butter-soft)]'
                  : 'border-[var(--rule)] bg-[var(--paper)] hover:border-[var(--rule-strong)]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono-editorial text-[11px] text-[var(--ink-muted)]">
                  {node.label}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: isOn ? 'var(--ember)' : '#141414' }}
                />
              </div>
              <div className="text-[13px] font-semibold text-[var(--ink)] truncate">
                {node.name}
              </div>
            </button>
          )
        })}
      </div>

      {/* Active node blueprint readout */}
      <div className="bg-[var(--surface-muted)] border border-[var(--rule)] px-3.5 py-3 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="font-mono-editorial text-[12px] font-semibold text-[var(--ink)]">
            ID: {active.id}
          </span>
          <span className="font-mono-editorial text-[11px] text-[var(--ink-secondary)]">
            {active.role}
          </span>
        </div>
        <p className="text-[13px] leading-[1.65] text-[var(--ink-secondary)]">{active.note}</p>
      </div>

      {/* 10 verified scopes hairline ledger */}
      <div className="text-[11px] font-mono-editorial text-[var(--ink-faint)] mb-2">
        LIVE VERIFIED SCOPES (10 / 10)
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        {VERIFIED_SCOPES.map((sc) => (
          <div
            key={sc}
            className="flex items-center gap-2 py-1 border-b border-[var(--rule-subtle)] font-mono-editorial text-[11.5px] text-[var(--ink-secondary)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ember)] shrink-0" />
            <span className="truncate">{sc}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AssetPipelineVisual() {
  const files = [
    {
      name: '成片-Ad01-你的包就该这样住在家里-2026-11-27-en.mp4',
      size: '25.9 MB',
      action: '拉取入库 · AI 写文案',
      keep: true,
    },
    {
      name: 'Ad02-en-live-2026-11-28.mp4',
      size: '25.0 MB',
      action: '拉取入库 · 生成唯一 ID',
      keep: true,
    },
    {
      name: 'foshan-80061-Ad05-v3-7shots-live-muted-en-2026-11-28.mp4',
      size: '16.4 MB',
      action: '自动过滤（含 muted 静音标）',
      keep: false,
    },
  ]

  return (
    <div className="border-y border-[var(--rule)] py-5 my-6">
      <div className="flex items-baseline justify-between mb-3">
        <span className="font-mono-editorial text-[11px] uppercase tracking-[0.08em] text-[var(--ink-faint)]">
          GrokBot Drive Intake &amp; Relay
        </span>
        <span className="font-mono-editorial text-[11px] text-[var(--ink-muted)]">
          单素材仅消费 1 次
        </span>
      </div>

      {/* Real file filter ledger */}
      <div className="divide-y divide-[var(--rule)] border border-[var(--rule)] bg-[var(--paper)] mb-4">
        {files.map((f) => (
          <div key={f.name} className="px-3 py-2.5 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono-editorial text-[11.5px] break-all ${
                  f.keep ? 'text-[var(--ink)]' : 'text-[var(--ink-faint)] line-through'
                }`}
              >
                {f.name}
              </span>
              <span className="font-mono-editorial text-[11px] text-[var(--ink-faint)] shrink-0">
                {f.size}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[12px]">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: f.keep ? 'var(--ember)' : 'rgba(20,20,20,0.22)' }}
              />
              <span className={f.keep ? 'text-[var(--ink-secondary)]' : 'text-[var(--ink-faint)]'}>
                {f.action}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Real @miutenn_home live English tone specimen */}
      <div className="bg-[var(--butter-soft)] border border-[var(--rule)] px-3.5 py-3">
        <div className="font-mono-editorial text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)] mb-1">
          Live @miutenn_home Caption Specimen (API Pulled)
        </div>
        <p className="text-[13px] leading-[1.6] text-[var(--ink)] italic">
          “Glass on all 4 sides. No dead angles. 5 levels, solid wood, and an RGB glow that turns the whole room into a vibe. Your collection deserves this.”
        </p>
        <div className="font-mono-editorial text-[11px] text-[var(--ink-muted)] mt-1.5">
          #displaycabinet #figurecollection #rgbdecor #solidwoodfurniture
        </div>
      </div>
    </div>
  )
}

const RACE_STAGES = {
  day1: {
    label: 'Day 1 · 初始均分',
    budget: '$10 / 天（测试组启动）',
    note: '4 条单视频素材进入同一 Ad Set，Meta 算法开始均匀探索受众与版位（严禁多图轮播）。',
    ads: [
      { id: 'Ad01-V1', theme: '手袋灯光展示', spend: 2.6, pct: 26, verdict: '探索中', status: 'active' },
      { id: 'Ad02-V1', theme: '摆件四面通透', spend: 2.5, pct: 25, verdict: '探索中', status: 'active' },
      { id: 'Ad03-V1', theme: '柜顶掀开细节', spend: 2.5, pct: 25, verdict: '探索中', status: 'active' },
      { id: 'Ad04-V1', theme: '客厅氛围切镜', spend: 2.4, pct: 24, verdict: '探索中', status: 'active' },
    ],
  },
  day4: {
    label: 'Day 4 · 算法倾斜',
    budget: '$10 / 天（预算向优胜者集中）',
    note: '算法自动将 74% 预算倾给跑出高点击与结账信号的 Ad01，Ad03 明显被压量，Ad04 无有效互动。',
    ads: [
      { id: 'Ad01-V1', theme: '手袋灯光展示', spend: 7.4, pct: 74, verdict: '强势跑量', status: 'winner' },
      { id: 'Ad02-V1', theme: '摆件四面通透', spend: 1.6, pct: 16, verdict: '继续观察', status: 'active' },
      { id: 'Ad03-V1', theme: '柜顶掀开细节', spend: 0.7, pct: 7, verdict: '疑似被压量', status: 'split' },
      { id: 'Ad04-V1', theme: '客厅氛围切镜', spend: 0.3, pct: 3, verdict: 'CTR 偏低', status: 'pause' },
    ],
  },
  day7: {
    label: 'Day 7 · 赛马裁决',
    budget: '晋级组 $50 / 天 · 新测试组 $10 / 天',
    note: 'Ad01 晋级 $50 放量组；Ad03 拆出与 3 条新素材重组复测；Ad04 关停并写入下线原因归档。',
    ads: [
      { id: 'Ad01-V1', theme: '手袋灯光展示', spend: 8.2, pct: 82, verdict: '晋级 $50 放量组', status: 'winner' },
      { id: 'Ad02-V1', theme: '摆件四面通透', spend: 1.1, pct: 11, verdict: '留组或裂变 V1-1', status: 'active' },
      { id: 'Ad03-V1', theme: '柜顶掀开细节', spend: 0.5, pct: 5, verdict: '拆出重组复测', status: 'split' },
      { id: 'Ad04-V1', theme: '客厅氛围切镜', spend: 0.2, pct: 2, verdict: '关停 · 标下线原因', status: 'pause' },
    ],
  },
} as const

function HorseRaceSandboxVisual() {
  const [stage, setStage] = useState<keyof typeof RACE_STAGES>('day7')
  const cur = RACE_STAGES[stage]

  return (
    <div className="border-y border-[var(--rule)] py-5 my-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono-editorial text-[11px] uppercase tracking-[0.08em] text-[var(--ink-faint)]">
          4-Creative Horse-Race Simulator
        </span>
        <div className="inline-flex border border-[var(--rule)] bg-[var(--paper)]">
          {(['day1', 'day4', 'day7'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setStage(k)}
              className={`px-2.5 py-1 font-mono-editorial text-[11px] cursor-pointer transition-colors ${
                stage === k
                  ? 'bg-[var(--ink)] text-[var(--paper)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {k.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-2 mb-3">
        <span className="text-[13px] font-semibold text-[var(--ink)]">{cur.label}</span>
        <span className="font-mono-editorial text-[11.5px] text-[var(--ink-secondary)]">
          {cur.budget}
        </span>
      </div>

      <div className="space-y-2.5 mb-3.5">
        {cur.ads.map((ad) => (
          <div key={ad.id} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono-editorial font-semibold text-[var(--ink)]">
                  {ad.id}
                </span>
                <span className="text-[var(--ink-muted)] truncate">{ad.theme}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0 font-mono-editorial text-[11.5px]">
                <span className="text-[var(--ink)]">${ad.spend.toFixed(1)}</span>
                <span
                  className={
                    ad.status === 'winner'
                      ? 'text-[var(--ember)] font-semibold'
                      : ad.status === 'pause'
                        ? 'text-[var(--ink-faint)]'
                        : 'text-[var(--ink-secondary)]'
                  }
                >
                  {ad.verdict}
                </span>
              </div>
            </div>
            <div className="h-[7px] w-full bg-[#F1F0EA] overflow-hidden">
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${Math.max(5, ad.pct)}%`,
                  background:
                    ad.status === 'winner'
                      ? 'var(--butter)'
                      : ad.status === 'pause'
                        ? 'rgba(20,20,20,0.16)'
                        : '#141414',
                  borderRight: ad.status === 'winner' ? '3px solid var(--ember)' : 'none',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="text-[12.5px] leading-[1.6] text-[var(--ink-muted)]">{cur.note}</p>
    </div>
  )
}

const BITABLE_TABLES = [
  {
    key: 't1',
    name: '表 1 · 素材与自然流排期',
    role: '纯自然流独立线',
    fields: [
      '素材唯一编号（支持 V1 → V1-1 裂变）',
      'Google Drive 链接 & 静音片标记',
      'AI 英文标题 / 正文 / Hashtags',
      '审核状态（周审一次）& 计划发布日',
      'FB/IG ID & 播放/3秒留存回填',
    ],
  },
  {
    key: 't2',
    name: '表 2 · 投流赛马广告组',
    role: '$10 → $50 分层控制',
    fields: [
      '广告组名 & Meta AdSet ID',
      '所属 Campaign & 当前层级（$10 / $50）',
      '组内素材数公式（满 4 条自动触发）',
      '落地页 URL（默认列表 / 8 品精简页）',
      '组总消耗 / 加购 / 发起结账 / 下单',
    ],
  },
  {
    key: 't3',
    name: '表 3 · 单素材纯投流监测',
    role: '纯投流独立线（与表 1 隔离）',
    fields: [
      '关联素材 ID（表 1）& 所属广告组（表 2）',
      'Meta Ad ID & CTA（固定 SHOP_NOW）',
      '近 7 天消耗 / 曝光 / 点击 / CTR',
      '落地页浏览 / 加购 / 结账 / 下单',
      '赛马动作 & 必填下线原因归档',
    ],
  },
  {
    key: 't4',
    name: '表 4 · 配置与执行日志',
    role: '系统运维（无明文秘钥）',
    fields: [
      'Google Drive 根目录 ID',
      '每日发帖频率上限（默认 1 / 上限 3）',
      '默认转化落地页与 Pixel 事件配置',
      'Worker 定时扫盘与发帖执行日志',
      '异常告警与飞书群日报推送状态',
    ],
  },
] as const

function BitableSchemaVisual() {
  const [tab, setTab] = useState<(typeof BITABLE_TABLES)[number]['key']>('t1')
  const cur = BITABLE_TABLES.find((t) => t.key === tab) ?? BITABLE_TABLES[0]

  return (
    <div className="border-y border-[var(--rule)] py-5 my-6">
      <div className="flex items-baseline justify-between mb-3">
        <span className="font-mono-editorial text-[11px] uppercase tracking-[0.08em] text-[var(--ink-faint)]">
          Feishu Bitable 4-Table Control Plane
        </span>
        <span className="font-mono-editorial text-[11px] text-[var(--ink-muted)]">
          零外部重型前端
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1.5 mb-3.5">
        {BITABLE_TABLES.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`text-left px-3 py-2 border text-[12px] cursor-pointer transition-colors ${
              tab === t.key
                ? 'border-[var(--ink)] bg-[var(--butter-soft)] font-semibold text-[var(--ink)]'
                : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-secondary)] hover:border-[var(--rule-strong)]'
            }`}
          >
            <div className="truncate">{t.name}</div>
          </button>
        ))}
      </div>

      <div className="border border-[var(--rule)] bg-[var(--surface-muted)] px-3.5 py-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] font-semibold text-[var(--ink)]">{cur.name}</span>
          <span className="font-mono-editorial text-[11px] text-[var(--ember)]">{cur.role}</span>
        </div>
        <ul className="space-y-1.5">
          {cur.fields.map((f, i) => (
            <li
              key={f}
              className="flex items-baseline gap-2.5 text-[12.5px] text-[var(--ink-secondary)]"
            >
              <span className="font-mono-editorial text-[11px] text-[var(--ink-faint)]">
                0{i + 1}
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function DrawerVisual({ id }: { id: LoopId }) {
  switch (id) {
    case 'auth-api':
      return <AuthTopologyVisual />
    case 'organic-loop':
      return <AssetPipelineVisual />
    case 'ad-horse-race':
      return <HorseRaceSandboxVisual />
    case 'feishu-worker':
      return <BitableSchemaVisual />
  }
}

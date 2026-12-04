import { useState } from 'react'
import {
  API_ENV_BLOCK,
  API_MODULES,
  API_PROVISIONING_STEPS,
  VERIFIED_API_ASSETS,
  type ApiModuleSpec,
} from '../data/apiReferenceData'
import { RichText } from './RichText'

interface ApiReferenceSectionProps {
  onSelectModule: (mod: ApiModuleSpec) => void
}

/**
 * Section 03: Live-Verified Meta Graph & Marketing API v25.0 Reference Ledger.
 * Strict Swiss Paper Editorial discipline: 780px borderless column, 1px hairlines, zero card walls or pill soup.
 */
export default function ApiReferenceSection({ onSelectModule }: ApiReferenceSectionProps) {
  const [copiedEnv, setCopiedEnv] = useState(false)

  const handleCopyEnv = async () => {
    try {
      await navigator.clipboard.writeText(API_ENV_BLOCK)
      setCopiedEnv(true)
      window.setTimeout(() => setCopiedEnv(false), 1800)
    } catch {
      setCopiedEnv(false)
    }
  }

  return (
    <section id="api" className="relative py-20 sm:py-28">
      <div className="max-w-[780px] mx-auto px-5 sm:px-6 md:px-4">
        {/* Section Header with Giant Hollow 03 */}
        <div className="relative mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="hollow-index font-serif-editorial text-[116px] sm:text-[152px] leading-none absolute -top-10 sm:-top-14 -left-1"
          >
            03
          </span>
          <div className="relative z-10 pt-8 sm:pt-12">
            <div className="font-mono-editorial text-[11.5px] uppercase tracking-[0.1em] text-[var(--ink-faint)] mb-2">
              Live-Verified API Reference · v25.0
            </div>
            <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--ink)]">
              <span className="section-butter-rule">Meta v25.0 接口手册</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.75] text-[var(--ink-muted)] max-w-[580px]">
              全部资产 ID 与 10 项核心 Scope 均已于 2026-12-04 逐项实调返回 <code className="font-mono-editorial text-[12.5px] text-[var(--ink)]">200 OK</code>。点击下方任意接口模块展开右侧阅读抽屉，直接复制可直接运行的脱敏 <code className="font-mono-editorial text-[12.5px] text-[var(--ink)]">curl</code> 模板。
            </p>
          </div>
        </div>

        {/* Interactive 4-Module API Ledger (Opens right-hand ApiDrawer) */}
        <div className="mb-16">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="text-[19px] sm:text-[21px] font-bold tracking-[-0.025em] text-[var(--ink)]">
              四大接口模块（点击查阅与复制）
            </h3>
            <button
              type="button"
              onClick={handleCopyEnv}
              className="cursor-target font-mono-editorial text-[12px] text-[var(--ink)] border-b border-[var(--ink)] pb-0.5 hover:text-[var(--ember)] hover:border-[var(--ember)] transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer p-0"
            >
              {copiedEnv ? '✓ 已复制 .env 变量模板' : '复制统一环境变量模板'}
            </button>
          </div>

          <div className="border-t border-[var(--rule)] divide-y divide-[var(--rule)]">
            {API_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod)}
                className="cursor-target group w-full text-left py-6 sm:py-7 bg-transparent border-0 cursor-pointer flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-6 focus:outline-none focus-visible:bg-[var(--butter-soft)]/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-1.5 font-mono-editorial text-[11.5px] text-[var(--ink-faint)]">
                    <span className="text-[var(--ember)] font-semibold">{mod.index}</span>
                    <span>/</span>
                    <span>{mod.tag}</span>
                    <span className="hidden sm:inline">·</span>
                    <span className="truncate text-[var(--ink-muted)]">{mod.endpointSummary}</span>
                  </div>
                  <div className="text-[18px] sm:text-[20px] font-bold tracking-[-0.02em] text-[var(--ink)] mb-1">
                    {mod.title}
                  </div>
                  <p className="text-[14px] leading-[1.7] text-[var(--ink-muted)]">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="shrink-0 flex sm:flex-col items-baseline sm:items-end justify-between gap-1 font-mono-editorial text-[12px]">
                  <span className="text-[var(--ink-faint)]">{mod.endpoints.length} 组接口</span>
                  <span className="text-[var(--ink-secondary)] group-hover:text-[var(--ember)] transition-colors whitespace-nowrap">
                    查阅 curl →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Verified Live Asset IDs Hairline Table */}
        <div className="mb-16">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="text-[19px] sm:text-[21px] font-bold tracking-[-0.025em] text-[var(--ink)]">
              实测资产与权限真值账本
            </h3>
            <span className="font-mono-editorial text-[11.5px] text-[var(--ink-faint)]">
              expires_at = 0 · 10/10 Scope 生效
            </span>
          </div>

          <div className="border-t border-[var(--rule)] divide-y divide-[var(--rule)]">
            {VERIFIED_API_ASSETS.map((row) => (
              <div
                key={`${row.category}-${row.id}`}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-[86px_1fr_auto] gap-1 sm:gap-5 items-baseline"
              >
                <span className="font-mono-editorial text-[11.5px] text-[var(--ink-faint)]">
                  {row.category}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mb-0.5">
                    <span className="text-[14.5px] font-semibold text-[var(--ink)]">{row.name}</span>
                    <code className="font-mono-editorial text-[11.5px] text-[var(--ink-secondary)] break-all">
                      {row.id}
                    </code>
                  </div>
                  <p className="text-[13px] leading-[1.65] text-[var(--ink-muted)]">
                    {row.verifiedNote}
                  </p>
                </div>
                <span className="font-mono-editorial text-[11.5px] text-[var(--ink-secondary)] sm:text-right shrink-0">
                  {row.permission}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Step Reusable Provisioning SOP */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="text-[19px] sm:text-[21px] font-bold tracking-[-0.025em] text-[var(--ink)]">
              新品牌 BM 10 分钟复现开通 SOP
            </h3>
            <span className="font-mono-editorial text-[11.5px] text-[var(--ink-faint)]">
              Development 模式直连自家资产 · 免 App Review
            </span>
          </div>

          <div className="border-t border-[var(--rule)] divide-y divide-[var(--rule)]">
            {API_PROVISIONING_STEPS.map((item) => (
              <div
                key={item.step}
                className="py-4 grid grid-cols-1 sm:grid-cols-[44px_1fr] gap-1.5 sm:gap-4 items-baseline"
              >
                <span className="font-mono-editorial text-[12px] font-semibold text-[var(--ember)]">
                  {item.step}
                </span>
                <div>
                  <div className="text-[15px] font-semibold text-[var(--ink)] mb-1">
                    {item.title}
                  </div>
                  <p className="text-[13.5px] leading-[1.72] text-[var(--ink-muted)]">
                    <RichText text={item.detail} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

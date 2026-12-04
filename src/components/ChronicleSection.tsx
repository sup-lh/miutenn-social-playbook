import { CHRONICLE_TIMELINE, PLATFORM_LEDGER } from '../data/playbookData'
import { RichText } from './RichText'

/**
 * Section 02: From 0 to 1 Real-World Battle Chronicle & Involved Websites Ledger.
 * Pure borderless Swiss 1px hairlines — zero card walls, zero pill soup.
 */
export default function ChronicleSection() {
  return (
    <section id="chronicle" className="relative py-20 sm:py-28">
      <div className="max-w-[780px] mx-auto px-5 sm:px-6 md:px-4">
        {/* Section Header with Giant Hollow 02 */}
        <div className="relative mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="hollow-index font-serif-editorial text-[116px] sm:text-[152px] leading-none absolute -top-10 sm:-top-14 -left-1"
          >
            02
          </span>
          <div className="relative z-10 pt-8 sm:pt-12">
            <div className="font-mono-editorial text-[11.5px] uppercase tracking-[0.1em] text-[var(--ink-faint)] mb-2">
              Field Chronicle &amp; Platform Ledger
            </div>
            <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--ink)]">
              <span className="section-butter-rule">实战编年与涉及网站</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.75] text-[var(--ink-muted)] max-w-[540px]">
              从 11 月 27 日首次提出配置诉求，到 12 月 4 日 Meta API v25.0 全部 10 项权限绿灯验通的真实推进脉络与工具清册。
            </p>
          </div>
        </div>

        {/* Chronology Ledger */}
        <div className="border-t border-[var(--rule)] divide-y divide-[var(--rule)] mb-20">
          {CHRONICLE_TIMELINE.map((row) => (
            <div
              key={`${row.date}-${row.title}`}
              className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 sm:gap-6"
            >
              <div className="flex sm:flex-col items-baseline sm:items-start gap-2.5 sm:gap-1">
                <span className="font-mono-editorial text-[13px] font-semibold text-[var(--ink)]">
                  {row.date}
                </span>
                <span className="font-mono-editorial text-[11.5px] text-[var(--ink-faint)]">
                  {row.phase}
                </span>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <h3 className="text-[17px] sm:text-[18px] font-bold tracking-[-0.02em] text-[var(--ink)]">
                    {row.title}
                  </h3>
                  <span className="font-mono-editorial text-[11.5px] text-[var(--ember)]">
                    {row.outcome}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.75] text-[var(--ink-muted)]">
                  <RichText text={row.detail} />
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Involved Websites & Systems Hairline Ledger */}
        <div id="ledger" className="pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] text-[var(--ink)]">
              涉及的 8 类网站与系统账本
            </h3>
            <span className="font-mono-editorial text-[11.5px] text-[var(--ink-faint)]">
              全部脱敏 · 无明文口令与隐私邮箱
            </span>
          </div>

          <div className="border-t border-[var(--rule)] divide-y divide-[var(--rule)]">
            {PLATFORM_LEDGER.map((item) => (
              <div
                key={item.name}
                className="py-4 grid grid-cols-1 sm:grid-cols-[72px_1fr_auto] gap-1.5 sm:gap-5 items-baseline"
              >
                <span className="font-mono-editorial text-[11.5px] text-[var(--ink-faint)]">
                  {item.layer}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mb-0.5">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="cursor-target text-[15px] font-semibold text-[var(--ink)] hover:text-[var(--ember)] transition-colors"
                    >
                      {item.name} ↗
                    </a>
                    <span className="font-mono-editorial text-[11.5px] text-[var(--ink-faint)]">
                      {item.domain}
                    </span>
                  </div>
                  <p className="text-[13.5px] leading-[1.68] text-[var(--ink-muted)]">
                    <RichText text={item.role} />
                  </p>
                </div>
                <span className="font-mono-editorial text-[11.5px] text-[var(--ink-secondary)] sm:text-right shrink-0">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

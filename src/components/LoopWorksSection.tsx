import { LOOP_ITEMS, type LoopItem } from '../data/playbookData'
import { LoopScene } from './LoopScenes'

interface LoopWorksSectionProps {
  onSelect: (item: LoopItem) => void
}

/**
 * Section 01: The 4 Closed-Loop Engineering Chapters.
 * Borderless Swiss hairline rows + miniature 1px breakout scenes that light up in place.
 */
export default function LoopWorksSection({ onSelect }: LoopWorksSectionProps) {
  return (
    <section id="loops" className="relative py-20 sm:py-28">
      <div className="max-w-[780px] mx-auto px-5 sm:px-6 md:px-4">
        {/* Section Header with Giant Hollow Outlined Index */}
        <div className="relative mb-12 sm:mb-16">
          <span
            aria-hidden="true"
            className="hollow-index font-serif-editorial text-[116px] sm:text-[152px] leading-none absolute -top-10 sm:-top-14 -left-1"
          >
            01
          </span>
          <div className="relative z-10 pt-8 sm:pt-12">
            <div className="font-mono-editorial text-[11.5px] uppercase tracking-[0.1em] text-[var(--ink-faint)] mb-2">
              Closed-Loop Architecture
            </div>
            <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--ink)]">
              <span className="section-butter-rule">四大核心闭环</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.75] text-[var(--ink-muted)] max-w-[540px]">
              点击任意一行展开右侧纯白阅读抽屉，查看实测资产拓扑、素材解析规则、交互式 4 素材赛马沙盘与 4 表中控结构。
            </p>
          </div>
        </div>

        {/* Borderless Swiss Hairline Rows */}
        <div className="border-t border-[var(--rule)] divide-y divide-[var(--rule)]">
          {LOOP_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className="cursor-target group w-full text-left py-8 sm:py-10 bg-transparent border-0 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-6 focus:outline-none focus-visible:bg-[var(--butter-soft)]/50 transition-colors"
            >
              <div className="min-w-0 flex-1 pr-0 sm:pr-4">
                <div className="flex items-center gap-3 mb-2 font-mono-editorial text-[12px] text-[var(--ink-faint)]">
                  <span className="text-[var(--ink)] font-semibold">{item.index}</span>
                  <span>/</span>
                  <span className="truncate">{item.meta}</span>
                </div>
                <h3 className="text-[21px] sm:text-[23px] font-bold tracking-[-0.025em] text-[var(--ink)] group-hover:text-[var(--ink)] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.72] text-[var(--ink-muted)] mb-3">
                  {item.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono-editorial text-[12px] text-[var(--ink-secondary)] group-hover:text-[var(--ember)] transition-colors">
                  展开深度拆解与可视化
                  <span aria-hidden="true">→</span>
                </span>
              </div>

              {/* Miniature 1px Warm Postcard Window with In-Place Lit Breakout Scene */}
              <div className="self-start sm:self-center">
                <LoopScene id={item.id} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

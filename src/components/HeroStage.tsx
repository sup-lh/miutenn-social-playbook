import { HERO_METRICS } from '../data/playbookData'
import { CuratorCompanion } from './CuratorCompanion'
import { DotMatrixNumber } from './DotMatrixNumber'

interface HeroStageProps {
  revealed: boolean
  lampOn: boolean
  onToggleLamp: () => void
}

/**
 * Multi-Device Editorial Hero Stage:
 * - Phone (<640px): Visually hides crowded 3-line display type (sr-only), shows optically centered
 *   Curator + LED Glass Cabinet as a quiet gallery cover with "↓ 往下滑" cleanly below.
 * - Tablet (640-1023px) & Desktop (>=1024px): Side-by-side iconic poster centered horizontally.
 * - pointer-events-none on display <h1> + explicit z-20 on companion guarantees 100% click hit-rate.
 */
export function HeroStage({ revealed, lampOn, onToggleLamp }: HeroStageProps) {
  const playState = revealed ? 'running' : 'paused'

  return (
    <section id="hero" className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24">
      <div className="max-w-[780px] mx-auto px-5 sm:px-6 md:px-4">
        {/* Main Hero Poster Stage */}
        <div className="relative min-h-[70vh] sm:min-h-[430px] lg:min-h-[490px] flex flex-col justify-center">
          <div className="relative sm:mx-auto sm:w-[530px] md:w-[630px] lg:w-full">
            {/* Unified Instrument Serif 3-Line Display Title (sr-only on phone <640px) */}
            <h1 className="sr-only sm:not-sr-only pointer-events-none relative z-10 font-serif-editorial font-normal text-[96px] md:text-[118px] lg:text-[152px] leading-[0.85] tracking-[-0.03em] text-[var(--ink)] select-none">
              <span className="hero-line-mask">
                <span
                  className="hero-line-inner"
                  style={{ animationPlayState: playState, animationDelay: '0.02s' }}
                >
                  Miutenn
                </span>
              </span>
              <span className="hero-line-mask">
                <span
                  className="hero-line-inner italic tracking-[-0.02em] hero-butter-accent"
                  style={{ animationPlayState: playState, animationDelay: '0.14s' }}
                >
                  Social
                </span>
              </span>
              <span className="hero-line-mask">
                <span
                  className="hero-line-inner"
                  style={{ animationPlayState: playState, animationDelay: '0.26s' }}
                >
                  Loop<span className="text-[var(--ember)]">.</span>
                </span>
              </span>
            </h1>

            {/* Interactive Companion: optically centered on phone, side-by-side at >=640px with explicit z-20 */}
            <div className="relative z-20 flex flex-col items-center sm:block sm:absolute sm:left-[258px] sm:top-[62px] md:left-[314px] md:top-[82px] lg:left-[388px] lg:top-[116px]">
              <div className="translate-x-2 sm:translate-x-0">
                <CuratorCompanion lampOn={lampOn} onToggleLamp={onToggleLamp} />
              </div>
              <a
                href="#loops"
                className="sm:hidden mt-14 font-mono-editorial text-[12px] tracking-[0.06em] text-[var(--ink-faint)] hover:text-[var(--ink)] transition-colors"
              >
                ↓ 往下滑
              </a>
            </div>
          </div>

          {/* Quiet Editorial Subtitle & Desktop Scroll Cue */}
          <div className="hidden sm:flex items-end justify-between gap-6 mt-12 lg:mt-16 pt-6 border-t border-[var(--rule)]">
            <p className="max-w-[520px] text-[15px] leading-[1.78] text-[var(--ink-secondary)]">
              海外玻璃展示柜品牌 <strong className="font-semibold text-[var(--ink)]">Miutenn</strong> 从账号权限破局、Google Drive 取片、FB &amp; INS 双端日更到 4 素材 <span className="font-mono-editorial">$10 → $50</span> 广告赛马的全链路工程复盘与落地蓝图。
            </p>
            <a
              href="#loops"
              className="cursor-target shrink-0 font-mono-editorial text-[12px] tracking-[0.04em] text-[var(--ink-faint)] hover:text-[var(--ink)] transition-colors"
            >
              ↓ 往下滑
            </a>
          </div>

          {/* Phone-only editorial lead below the fold of cover */}
          <p className="sm:hidden mt-10 pt-6 border-t border-[var(--rule)] text-[14.5px] leading-[1.78] text-[var(--ink-secondary)]">
            海外玻璃展示柜品牌 <strong className="font-semibold text-[var(--ink)]">Miutenn</strong> 从权限破局、Google Drive 取片、双端日更到 4 素材 <span className="font-mono-editorial">$10 → $50</span> 广告赛马的全链路工程复盘。
          </p>
        </div>

        {/* Core 5x7 Dot-Matrix Metric Declaration */}
        <div className="mt-16 sm:mt-24 pt-10 border-t border-[var(--rule)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {HERO_METRICS.map((m) => (
              <div key={m.label} className="space-y-2.5">
                <DotMatrixNumber value={m.value} unit={m.unit} />
                <div className="text-[14px] font-semibold text-[var(--ink)] tracking-[-0.01em]">
                  {m.label}
                </div>
                <p className="text-[12.5px] leading-[1.6] text-[var(--ink-muted)]">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

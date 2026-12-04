import { useEffect, useRef } from 'react'
import { LOOP_ITEMS, type LoopItem } from '../data/playbookData'
import { RichText } from './RichText'
import { DrawerVisual } from '../visuals/DrawerVisuals'

interface DetailDrawerProps {
  item: LoopItem | null
  onClose: () => void
  onSelect: (item: LoopItem) => void
}

/**
 * Pure white right-hand reading drawer (max-w-[640px]).
 * Enforces Lenis-safe scrolling: data-lenis-prevent + flex-1 min-h-0 overflow-y-auto overscroll-contain.
 */
export function DetailDrawer({ item, onClose, onSelect }: DetailDrawerProps) {
  const scrollBodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!item) return
    scrollBodyRef.current?.scrollTo({ top: 0 })

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [item, onClose])

  if (!item) return null

  const currentIdx = LOOP_ITEMS.findIndex((x) => x.id === item.id)
  const prevItem = LOOP_ITEMS[(currentIdx - 1 + LOOP_ITEMS.length) % LOOP_ITEMS.length]
  const nextItem = LOOP_ITEMS[(currentIdx + 1) % LOOP_ITEMS.length]

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      {/* Smoked translucent backdrop */}
      <button
        type="button"
        aria-label="关闭阅读抽屉"
        onClick={onClose}
        className="fixed inset-0 bg-[#141414]/25 backdrop-blur-[2px] border-0 cursor-pointer"
      />

      {/* Pure white reading sheet */}
      <aside
        data-lenis-prevent
        className="relative z-10 w-full max-w-[640px] h-full bg-[var(--surface)] border-l border-[var(--rule)] flex flex-col shadow-[-12px_0_40px_rgba(20,20,20,0.08)]"
      >
        {/* Sticky drawer header */}
        <div className="shrink-0 flex items-center justify-between px-6 sm:px-8 py-4 border-b border-[var(--rule)]">
          <div className="flex items-center gap-2.5 font-mono-editorial text-[12px] text-[var(--ink-muted)]">
            <span className="text-[var(--ember)] font-semibold">{item.index}</span>
            <span>/</span>
            <span>0{LOOP_ITEMS.length}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-target px-2.5 py-1 text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--rule)] hover:border-[var(--rule-strong)] transition-colors cursor-pointer bg-transparent"
          >
            关闭 ESC
          </button>
        </div>

        {/* Independent scrollable body */}
        <div
          ref={scrollBodyRef}
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 sm:px-8 py-7"
        >
          <div className="font-mono-editorial text-[11.5px] text-[var(--ink-faint)] mb-2">
            {item.meta}
          </div>
          <h2 className="text-[26px] sm:text-[30px] font-bold tracking-[-0.03em] leading-[1.2] text-[var(--ink)] mb-2.5">
            {item.title}
          </h2>
          <p className="text-[15px] leading-[1.75] text-[var(--ink-secondary)] mb-5">
            {item.summary}
          </p>

          {/* Bespoke visual module unique to this chapter */}
          <DrawerVisual id={item.id} />

          {/* Why it matters */}
          <section className="mb-6">
            <h3 className="font-mono-editorial text-[11.5px] uppercase tracking-[0.08em] text-[var(--ink-faint)] mb-2">
              背景与核心价值
            </h3>
            <p className="text-[14.5px] leading-[1.78] text-[var(--ink-secondary)]">
              <RichText text={item.whyItMatters} />
            </p>
          </section>

          {/* Verified facts */}
          <section className="mb-6">
            <h3 className="font-mono-editorial text-[11.5px] uppercase tracking-[0.08em] text-[var(--ink-faint)] mb-2.5">
              实测事实与关键参数
            </h3>
            <ul className="space-y-2.5">
              {item.keyFacts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.72] text-[var(--ink-secondary)]"
                >
                  <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--ink)] shrink-0" />
                  <span>
                    <RichText text={fact} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Architectural decisions */}
          <section className="mb-6">
            <h3 className="font-mono-editorial text-[11.5px] uppercase tracking-[0.08em] text-[var(--ink-faint)] mb-2.5">
              拍板决策与工程设计
            </h3>
            <ul className="space-y-2.5">
              {item.decisions.map((dec) => (
                <li
                  key={dec}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.72] text-[var(--ink-secondary)]"
                >
                  <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-[var(--ember)] shrink-0" />
                  <span>
                    <RichText text={dec} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Pitfalls */}
          <section className="pb-4">
            <h3 className="font-mono-editorial text-[11.5px] uppercase tracking-[0.08em] text-[var(--ink-faint)] mb-2.5">
              实战避坑笔记
            </h3>
            <div className="border-l-2 border-[var(--butter)] pl-4 space-y-2">
              {item.pitfalls.map((pit) => (
                <p key={pit} className="text-[13.5px] leading-[1.7] text-[var(--ink-muted)]">
                  <RichText text={pit} />
                </p>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky prev / next stepping footer */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-6 sm:px-8 py-3.5 border-t border-[var(--rule)] bg-[var(--paper)]">
          <button
            type="button"
            onClick={() => onSelect(prevItem)}
            className="cursor-target text-left text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer bg-transparent border-0 p-0"
          >
            ← {prevItem.index} {prevItem.title.slice(0, 10)}…
          </button>
          <button
            type="button"
            onClick={() => onSelect(nextItem)}
            className="cursor-target text-right text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer bg-transparent border-0 p-0"
          >
            {nextItem.index} {nextItem.title.slice(0, 10)}… →
          </button>
        </div>
      </aside>
    </div>
  )
}

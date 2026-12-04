import { useEffect, useRef, useState } from 'react'
import { API_MODULES, type ApiModuleSpec } from '../data/apiReferenceData'
import { RichText } from './RichText'

interface ApiDrawerProps {
  moduleSpec: ApiModuleSpec | null
  onClose: () => void
  onSelect: (mod: ApiModuleSpec) => void
}

/**
 * Pure white right-hand API reference reading drawer (max-w-[640px]).
 * Mirrors DetailDrawer scroll safety: data-lenis-prevent + flex-1 min-h-0 overflow-y-auto overscroll-contain.
 */
export function ApiDrawer({ moduleSpec, onClose, onSelect }: ApiDrawerProps) {
  const scrollBodyRef = useRef<HTMLDivElement>(null)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  useEffect(() => {
    if (!moduleSpec) return
    scrollBodyRef.current?.scrollTo({ top: 0 })
    setCopiedCode(null)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [moduleSpec, onClose])

  if (!moduleSpec) return null

  const currentIdx = API_MODULES.findIndex((x) => x.id === moduleSpec.id)
  const prevMod = API_MODULES[(currentIdx - 1 + API_MODULES.length) % API_MODULES.length]
  const nextMod = API_MODULES[(currentIdx + 1) % API_MODULES.length]

  const handleCopyCurl = async (code: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedCode(code)
      window.setTimeout(() => setCopiedCode((cur) => (cur === code ? null : cur)), 1800)
    } catch {
      setCopiedCode(null)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={moduleSpec.title}
    >
      {/* Smoked translucent backdrop */}
      <button
        type="button"
        aria-label="关闭接口文档抽屉"
        onClick={onClose}
        className="fixed inset-0 bg-[#141414]/25 backdrop-blur-[2px] border-0 cursor-pointer"
      />

      {/* Pure white slide-over sheet */}
      <aside
        data-lenis-prevent
        className="relative z-10 w-full max-w-[640px] h-full bg-[var(--surface)] border-l border-[var(--rule)] flex flex-col shadow-[-12px_0_40px_rgba(20,20,20,0.08)]"
      >
        {/* Sticky header */}
        <div className="shrink-0 flex items-center justify-between px-6 sm:px-8 py-4 border-b border-[var(--rule)]">
          <div className="flex items-center gap-2.5 font-mono-editorial text-[12px] text-[var(--ink-muted)]">
            <span className="text-[var(--ember)] font-semibold">{moduleSpec.index}</span>
            <span>/</span>
            <span>META API v25.0</span>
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
            {moduleSpec.tag}
          </div>
          <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] leading-[1.22] text-[var(--ink)] mb-2">
            {moduleSpec.title}
          </h2>
          <p className="text-[14.5px] leading-[1.75] text-[var(--ink-secondary)] mb-5">
            {moduleSpec.subtitle}
          </p>

          {/* Verified scopes line */}
          <div className="border-y border-[var(--rule)] py-3.5 mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-mono-editorial text-[11px] uppercase tracking-[0.08em] text-[var(--ink-faint)]">
              Required Scopes
            </span>
            <span className="font-mono-editorial text-[12px] text-[var(--ink)] break-all">
              {moduleSpec.scopes.join(' · ')}
            </span>
          </div>

          {/* Preconditions / engineering guardrails */}
          <section className="mb-7">
            <h3 className="font-mono-editorial text-[11.5px] uppercase tracking-[0.08em] text-[var(--ink-faint)] mb-2.5">
              调用前置规则与避坑
            </h3>
            <div className="border-l-2 border-[var(--butter)] pl-4 space-y-2">
              {moduleSpec.prerequisites.map((note) => (
                <p key={note} className="text-[13.5px] leading-[1.72] text-[var(--ink-secondary)]">
                  <RichText text={note} />
                </p>
              ))}
            </div>
          </section>

          {/* Endpoint blocks with copyable curl */}
          <section className="space-y-7 pb-4">
            {moduleSpec.endpoints.map((ep) => {
              const isCopied = copiedCode === ep.code
              return (
                <div key={ep.code} className="border-t border-[var(--rule)] pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <div className="flex flex-wrap items-baseline gap-2 min-w-0">
                      <span className="font-mono-editorial text-[11.5px] font-semibold text-[var(--ember)]">
                        {ep.method}
                      </span>
                      <code className="font-mono-editorial text-[12px] text-[var(--ink)] break-all">
                        {ep.path}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCurl(ep.code, ep.curl)}
                      className="cursor-target shrink-0 font-mono-editorial text-[11.5px] text-[var(--ink)] border-b border-[var(--ink)] pb-0.5 hover:text-[var(--ember)] hover:border-[var(--ember)] transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer p-0"
                    >
                      {isCopied ? '✓ 已复制' : '复制 curl'}
                    </button>
                  </div>

                  <h4 className="text-[15.5px] font-bold text-[var(--ink)] mb-1">
                    {ep.title}
                  </h4>
                  <p className="text-[13.5px] leading-[1.68] text-[var(--ink-muted)] mb-3">
                    <RichText text={ep.description} />
                  </p>

                  <pre className="bg-[var(--surface-muted)] border border-[var(--rule)] px-3.5 py-3 overflow-x-auto text-[11.5px] leading-[1.62] font-mono-editorial text-[var(--ink)] mb-2.5">
                    <code>{ep.curl}</code>
                  </pre>

                  <div className="font-mono-editorial text-[11.5px] text-[var(--ink-faint)] leading-[1.55]">
                    预期返回：{ep.responseHint}
                  </div>
                </div>
              )
            })}
          </section>
        </div>

        {/* Sticky prev / next module footer */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-6 sm:px-8 py-3.5 border-t border-[var(--rule)] bg-[var(--paper)]">
          <button
            type="button"
            onClick={() => onSelect(prevMod)}
            className="cursor-target text-left text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer bg-transparent border-0 p-0"
          >
            ← {prevMod.index} {prevMod.title.slice(0, 10)}…
          </button>
          <button
            type="button"
            onClick={() => onSelect(nextMod)}
            className="cursor-target text-right text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer bg-transparent border-0 p-0"
          >
            {nextMod.index} {nextMod.title.slice(0, 10)}… →
          </button>
        </div>
      </aside>
    </div>
  )
}

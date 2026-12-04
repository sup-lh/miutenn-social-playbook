import { useState } from 'react'
import { HEALTH_CHECK_CURL } from '../data/playbookData'
import { PlaybookSignature2D } from './PlaybookSignature2D'

/**
 * Minimalist editorial footer:
 * - Click-to-copy sanitized Meta v25.0 health-check command + quick links.
 * - Bottom hairline pairing: left hand-drawn signature watermark vs right minimalist Showroom Skyline SVG.
 */
interface FooterSectionProps {
  onOpenApiDrawer: () => void
}

export default function FooterSection({ onOpenApiDrawer }: FooterSectionProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(HEALTH_CHECK_CURL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer id="contact" className="relative pt-16 pb-20 sm:pb-24">
      <div className="max-w-[780px] mx-auto px-5 sm:px-6 md:px-4">
        {/* Hairline Closing Ledger */}
        <div className="border-t border-[var(--rule)] pt-10 pb-12">
          <div className="font-mono-editorial text-[11.5px] uppercase tracking-[0.1em] text-[var(--ink-faint)] mb-2">
            Next Action &amp; Verification
          </div>
          <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] text-[var(--ink)] mb-3">
            权限已就绪，随时启动多维表格与海外 Worker 联调
          </h2>
          <p className="text-[14.5px] leading-[1.78] text-[var(--ink-muted)] max-w-[560px] mb-6">
            所有 Meta v25.0 资产 ID 与接口协议已沉淀至仓库 <code className="font-mono-editorial text-[12.5px] text-[var(--ink)]">docs/meta-api-reference.md</code>；Token 仅在服务端通过环境变量注入，可随时用下方脱敏自检命令复核连通性。
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px]">
            <button
              type="button"
              onClick={handleCopy}
              className="cursor-target font-mono-editorial text-[12.5px] text-[var(--ink)] border-b border-[var(--ink)] pb-0.5 hover:text-[var(--ember)] hover:border-[var(--ember)] transition-colors bg-transparent border-t-0 border-x-0 cursor-pointer p-0"
            >
              {copied ? '✓ 已复制 API 自检 curl 命令' : '复制 Meta v25.0 连通自检命令'}
            </button>
            <button
              type="button"
              onClick={onOpenApiDrawer}
              className="cursor-target font-mono-editorial text-[12.5px] text-[var(--ink-secondary)] hover:text-[var(--ember)] transition-colors bg-transparent border-0 cursor-pointer p-0"
            >
              站内查阅完整 API 抽屉 →
            </button>
            <a
              href="https://github.com/sup-lh/miutenn-social-playbook/blob/main/docs/meta-api-reference.md"
              target="_blank"
              rel="noreferrer"
              className="cursor-target font-mono-editorial text-[12.5px] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              Markdown 接口手册 ↗
            </a>
            <a
              href="https://github.com/sup-lh/miutenn-social-playbook"
              target="_blank"
              rel="noreferrer"
              className="cursor-target font-mono-editorial text-[12.5px] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              GitHub 仓库 ↗
            </a>
          </div>
        </div>

        {/* Bottom Signature Pairing: Left Fountain-Pen Watermark vs Right Showroom & Skyline Line-Art */}
        <div className="border-t border-[var(--rule)] pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <PlaybookSignature2D variant="watermark" revealed />
            <p className="mt-2 font-mono-editorial text-[11.5px] text-[var(--ink-faint)]">
              Miutenn Social Automation Playbook · 2026.12
            </p>
          </div>

          {/* Minimalist 2D Architectural Glass Showroom & Skyline Line-Art */}
          <svg
            width="210"
            height="54"
            viewBox="0 0 210 54"
            fill="none"
            aria-hidden="true"
            className="block overflow-visible opacity-80"
          >
            {/* Common hairline ground baseline */}
            <line x1="0" y1="50" x2="210" y2="50" stroke="rgba(20,20,20,0.22)" strokeWidth="1.1" />
            {/* Left minimalist skyline silhouette (Singapore relay node) */}
            <path
              d="M 14 50 L 14 26 L 28 26 L 28 50 M 34 50 L 34 16 L 46 16 L 46 50 M 52 50 L 52 32 L 66 32 L 66 50"
              stroke="rgba(20,20,20,0.42)"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            {/* Signal bridge dot */}
            <path d="M 40 12 Q 95 2 146 18" stroke="rgba(20,20,20,0.2)" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="40" cy="12" r="2.2" fill="var(--ember)" />
            {/* Right glass showcase gallery pavilion */}
            <rect x="108" y="22" width="44" height="28" fill="#FDFDFB" stroke="#141414" strokeWidth="1.25" />
            <rect x="115" y="25" width="30" height="3" fill="var(--butter)" />
            <line x1="108" y1="36" x2="152" y2="36" stroke="rgba(20,20,20,0.3)" strokeWidth="1" />
            {/* Adjacent minimalist Foshan craft workshop roof */}
            <path
              d="M 160 50 L 160 28 L 178 18 L 196 28 L 196 50"
              stroke="rgba(20,20,20,0.48)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <rect x="174" y="34" width="8" height="8" fill="var(--butter)" stroke="#141414" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </footer>
  )
}

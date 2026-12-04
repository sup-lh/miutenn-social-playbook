import { Fragment } from 'react'

function renderInlineCode(text: string, keyPrefix: string) {
  const parts = text.split(/(`[^`]+`)/g)
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={`${keyPrefix}-c-${i}`}
          className="font-mono-editorial text-[0.86em] px-1.5 py-0.5 rounded-[4px] bg-[#F4F3EE] text-[var(--ink)] border border-[rgba(20,20,20,0.08)]"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return <Fragment key={`${keyPrefix}-t-${i}`}>{part}</Fragment>
  })
}

/**
 * Recursively parses **bold** and `inline code` (including inline code nested inside bold).
 */
export function RichText({ text }: { text: string }) {
  const boldParts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {boldParts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
          return (
            <strong key={`b-${idx}`} className="font-semibold text-[var(--ink)]">
              {renderInlineCode(part.slice(2, -2), `b-${idx}`)}
            </strong>
          )
        }
        return <Fragment key={`p-${idx}`}>{renderInlineCode(part, `p-${idx}`)}</Fragment>
      })}
    </>
  )
}

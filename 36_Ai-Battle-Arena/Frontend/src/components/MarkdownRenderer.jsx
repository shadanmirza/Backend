import { useState } from 'react'
import { CheckIcon, CopyIcon } from './Icons.jsx'

function isSafeUrl(url) {
  try {
    const parsed = new URL(url, window.location.origin)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:'
  } catch {
    return false
  }
}

/**
 * Renders inline Markdown tokens (code, bold, italic, links) as safe React elements.
 */
function renderInline(text, keyPrefix) {
  const tokens = []
  const pattern =
    /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)]+\))/g
  let lastIndex = 0
  let match

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index))
    }

    const token = match[0]
    const key = `${keyPrefix}-${match.index}`

    if (token.startsWith('`') && token.endsWith('`')) {
      tokens.push(
        <code
          key={key}
          className="rounded-sm bg-light-surface-container px-1.5 py-0.5 font-mono text-mono-sm text-light-on-surface"
        >
          {token.slice(1, -1)}
        </code>,
      )
    } else if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={key} className="font-semibold text-light-on-surface">
          {renderInline(token.slice(2, -2), `${key}-b`)}
        </strong>,
      )
    } else if (token.startsWith('*') && token.endsWith('*')) {
      tokens.push(
        <em key={key} className="italic">
          {renderInline(token.slice(1, -1), `${key}-i`)}
        </em>,
      )
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
      if (linkMatch && isSafeUrl(linkMatch[2])) {
        tokens.push(
          <a
            key={key}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-light-primary underline decoration-light-primary/40 underline-offset-2 hover:decoration-light-primary"
          >
            {linkMatch[1]}
          </a>,
        )
      } else {
        tokens.push(token)
      }
    }

    lastIndex = pattern.lastIndex
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex))
  }

  return tokens
}

function CodeBlock({ language, meta, code }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {})
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const label = meta || language || 'code'

  return (
    <div className="overflow-hidden rounded-md border border-code-border bg-code-bg">
      <div className="flex items-center justify-between border-b border-code-border px-gutter-md py-2">
        <span className="font-mono text-mono-sm text-on-code-bg/85">{label}</span>
        <div className="flex items-center gap-3">
          {language && meta && (
            <span className="font-label text-label-sm uppercase tracking-wide text-on-code-bg/65">
              {language}
            </span>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1 rounded-sm px-2 py-0.5 font-label text-label-sm text-on-code-bg/80 transition-colors duration-state-change hover:bg-white/10 hover:text-on-code-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            aria-label={copied ? 'Code copied' : 'Copy code'}
          >
            {copied ? (
              <>
                <CheckIcon className="h-3.5 w-3.5 text-light-secondary-container" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      <pre className="overflow-x-auto p-gutter-md font-mono text-mono-md leading-relaxed text-on-code-bg">
        <code>{code}</code>
      </pre>
    </div>
  )
}

function parseMarkdownBlocks(markdown) {
  const lines = String(markdown ?? '').replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (!line.trim()) {
      i += 1
      continue
    }

    // Fenced code block (```lang optional-filename)
    const fenceMatch = /^```([^\s`]*)(?:\s+(.*))?$/.exec(line.trim())
    if (fenceMatch) {
      const language = fenceMatch[1] || ''
      const meta = fenceMatch[2]?.trim() || ''
      const codeLines = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i += 1
      }
      i += 1
      blocks.push({ type: 'code', language, meta, content: codeLines.join('\n') })
      continue
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
      blocks.push({ type: 'hr' })
      i += 1
      continue
    }

    // Heading (# to ####)
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(line)
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        content: headingMatch[2].trim(),
      })
      i += 1
      continue
    }

    // Blockquote
    if (line.trim().startsWith('>')) {
      const quoteLines = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i += 1
      }
      blocks.push({ type: 'blockquote', content: quoteLines.join(' ') })
      continue
    }

    // Simple Markdown table (header + separator row)
    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      /^\|?[\s:-]+\|[\s|:-]+\|?$/.test(lines[i + 1].trim())
    ) {
      const splitRow = (row) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim())

      const headers = splitRow(line)
      const rows = []
      i += 2
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(splitRow(lines[i]))
        i += 1
      }
      blocks.push({ type: 'table', headers, rows })
      continue
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*+]\s+/, ''))
        i += 1
      }
      blocks.push({ type: 'ul', items })
      continue
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''))
        i += 1
      }
      blocks.push({ type: 'ol', items })
      continue
    }

    // Paragraph (collect consecutive plain lines)
    const paraLines = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !lines[i].trim().startsWith('>') &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim())
      i += 1
    }
    blocks.push({ type: 'paragraph', content: paraLines.join(' ') })
  }

  return blocks
}

/**
 * Safe, zero-dependency Markdown renderer styled for Stitch's DESIGN.md.
 * Supports headings, paragraphs, emphasis, inline code, fenced code blocks,
 * ordered/unordered lists, blockquotes, horizontal rules, links, and tables.
 */
export function MarkdownRenderer({ content, className = '' }) {
  const blocks = parseMarkdownBlocks(content)

  return (
    <div className={`flex flex-col gap-gutter-md font-body text-body-md text-light-on-surface ${className}`}>
      {blocks.map((block, index) => {
        const key = `md-${index}`

        switch (block.type) {
          case 'heading': {
            if (block.level === 1) {
              return (
                <h2 key={key} className="font-headline text-headline-lg text-light-on-surface">
                  {renderInline(block.content, key)}
                </h2>
              )
            }
            if (block.level === 2) {
              return (
                <h3 key={key} className="font-headline text-headline-md text-light-on-surface">
                  {renderInline(block.content, key)}
                </h3>
              )
            }
            return (
              <h4 key={key} className="font-headline text-title-md text-light-on-surface">
                {renderInline(block.content, key)}
              </h4>
            )
          }

          case 'paragraph':
            return (
              <p key={key} className="text-pretty text-light-on-surface">
                {renderInline(block.content, key)}
              </p>
            )

          case 'ul':
            return (
              <ul key={key} className="flex list-disc flex-col gap-1.5 pl-5 text-light-on-surface">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-li-${itemIdx}`}>
                    {renderInline(item, `${key}-li-${itemIdx}`)}
                  </li>
                ))}
              </ul>
            )

          case 'ol':
            return (
              <ol key={key} className="flex list-decimal flex-col gap-1.5 pl-5 text-light-on-surface">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-ol-${itemIdx}`}>
                    {renderInline(item, `${key}-ol-${itemIdx}`)}
                  </li>
                ))}
              </ol>
            )

          case 'code':
            return (
              <CodeBlock
                key={key}
                language={block.language}
                meta={block.meta}
                code={block.content}
              />
            )

          case 'blockquote':
            return (
              <blockquote
                key={key}
                className="rounded-r-DEFAULT border-l-4 border-light-primary bg-light-surface-container-low px-gutter-md py-2.5 text-light-on-surface-variant"
              >
                {renderInline(block.content, key)}
              </blockquote>
            )

          case 'table':
            return (
              <div key={key} className="overflow-x-auto rounded-md border border-light-outline-variant">
                <table className="w-full border-collapse text-left font-body text-body-md">
                  <thead className="bg-light-surface-container-low">
                    <tr>
                      {block.headers.map((header, hIdx) => (
                        <th
                          key={`${key}-th-${hIdx}`}
                          className="border-b border-light-outline-variant px-3.5 py-2 font-label text-label-md text-light-on-surface"
                        >
                          {renderInline(header, `${key}-th-${hIdx}`)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={`${key}-tr-${rIdx}`} className="border-b border-light-outline-variant last:border-b-0">
                        {row.map((cell, cIdx) => (
                          <td
                            key={`${key}-td-${rIdx}-${cIdx}`}
                            className="px-3.5 py-2 text-light-on-surface"
                          >
                            {renderInline(cell, `${key}-td-${rIdx}-${cIdx}`)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )

          case 'hr':
            return <hr key={key} className="border-light-outline-variant" />

          default:
            return null
        }
      })}
    </div>
  )
}

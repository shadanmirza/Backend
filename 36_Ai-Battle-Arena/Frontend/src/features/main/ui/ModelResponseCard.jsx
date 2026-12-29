import { useState } from 'react'
import { Badge } from '../../../components/Badge.jsx'
import { Button } from '../../../components/Button.jsx'
import { Card } from '../../../components/Card.jsx'
import { CheckIcon, CopyIcon, TrophyIcon } from '../../../components/Icons.jsx'
import { MarkdownRenderer } from '../../../components/MarkdownRenderer.jsx'

export function ModelResponseCard({
  index,
  title,
  fieldKey,
  markdown,
  score,
  isWinner,
  isTie,
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(markdown ?? '').catch(() => {})
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const formattedScore = Number.isFinite(score) ? score.toFixed(1) : '0.0'

  return (
    <Card
      as="article"
      variant={isWinner ? 'winner' : 'default'}
      className="flex h-full flex-col gap-gutter-md p-gutter-lg"
    >
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-headline text-label-lg ${
              isWinner || index === 1
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-high text-light-on-surface'
            }`}
          >
            {index}
          </div>

          <div>
            <div className="flex items-center gap-gutter-sm">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {title}
              </h3>
              {isWinner && (
                <Badge variant="success" role="status" className="px-2.5 py-0.5">
                  <TrophyIcon className="h-3.5 w-3.5" />
                  <span>Winner</span>
                </Badge>
              )}
              {isTie && (
                <Badge variant="neutral" role="status" className="px-2.5 py-0.5">
                  <span>Tie</span>
                </Badge>
              )}
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              {fieldKey}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <Badge
            variant={isWinner ? 'success' : 'neutral'}
            tabular
            role="status"
            className="text-label-md"
          >
            {formattedScore} / 10
          </Badge>

          <Button
            variant="subtle"
            size="sm"
            onClick={handleCopy}
            aria-label={copied ? `${title} response copied` : `Copy ${title} response`}
          >
            {copied ? (
              <>
                <CheckIcon className="h-3.5 w-3.5 text-light-secondary" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-3.5 w-3.5 text-light-on-surface-variant" />
                <span>Copy response</span>
              </>
            )}
          </Button>
        </div>
      </header>

      <div className="flex-1">
        <MarkdownRenderer content={markdown} />
      </div>
    </Card>
  )
}

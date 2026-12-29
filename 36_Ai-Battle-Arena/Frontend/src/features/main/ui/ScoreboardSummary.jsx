import { Badge } from '../../../components/Badge.jsx'
import { Card } from '../../../components/Card.jsx'
import { TrophyIcon } from '../../../components/Icons.jsx'

function formatScore(score) {
  return Number.isFinite(score) ? score.toFixed(1) : '0.0'
}

export function ScoreboardSummary({ score1, score2, summaryLine }) {
  const diff = score1 - score2
  const absDiff = Math.abs(diff).toFixed(1)
  const isTie = Math.abs(diff) < 0.05
  const winnerLabel = isTie
    ? 'Tie'
    : diff > 0
      ? 'Model 1 Leads'
      : 'Model 2 Leads'

  const defaultLine = isTie
    ? 'Both models tied on the automated evaluation rubric.'
    : `${diff > 0 ? 'Model 1' : 'Model 2'} scored +${absDiff} points higher on the judge evaluation.`

  return (
    <Card
      as="section"
      variant="subtle"
      aria-label="Battle scoreboard summary"
      className="flex flex-col gap-gutter-md px-gutter-lg py-gutter-md sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex flex-col gap-gutter-sm sm:flex-row sm:items-center">
        <Badge
          variant={isTie ? 'neutral' : 'success'}
          role="status"
          className="shrink-0 self-start sm:self-auto"
        >
          <TrophyIcon className="h-3.5 w-3.5" />
          <span>{winnerLabel}</span>
        </Badge>
        <p className="font-body text-body-md font-medium text-light-on-surface">
          {summaryLine || defaultLine}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-gutter-md tabular-nums">
        <div className="flex items-center gap-1.5">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Model 1:
          </span>
          <span
            className={`font-headline text-title-md ${
              diff > 0 && !isTie
                ? 'font-bold text-light-secondary'
                : 'font-semibold text-light-on-surface'
            }`}
          >
            {formatScore(score1)}
          </span>
        </div>
        <span className="text-light-outline-variant" aria-hidden="true">
          /
        </span>
        <div className="flex items-center gap-1.5">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Model 2:
          </span>
          <span
            className={`font-headline text-title-md ${
              diff < 0 && !isTie
                ? 'font-bold text-light-secondary'
                : 'font-semibold text-light-on-surface'
            }`}
          >
            {formatScore(score2)}
          </span>
        </div>
      </div>
    </Card>
  )
}

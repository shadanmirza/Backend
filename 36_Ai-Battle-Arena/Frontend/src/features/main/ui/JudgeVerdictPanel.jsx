import { Badge } from '../../../components/Badge.jsx'
import { Card } from '../../../components/Card.jsx'
import { CheckIcon, JudgeCubeIcon } from '../../../components/Icons.jsx'
import { MarkdownRenderer } from '../../../components/MarkdownRenderer.jsx'

function ScoreMeter({ label, fieldKey, score, isWinner }) {
  const safeScore = Number.isFinite(score) ? Math.min(10, Math.max(0, score)) : 0
  const percent = (safeScore / 10) * 100

  return (
    <div className="flex flex-col gap-gutter-sm">
      <div className="flex items-baseline justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <span className="font-title text-title-md text-light-on-surface">{label}</span>
          {isWinner && (
            <Badge variant="success" className="px-2 py-0.5">
              Winner
            </Badge>
          )}
        </div>
        <span
          className={`font-display text-headline-lg tabular-nums ${
            isWinner ? 'text-light-secondary' : 'text-light-on-surface'
          }`}
        >
          {safeScore.toFixed(1)} / 10
        </span>
      </div>

      <div
        className="h-3 w-full overflow-hidden rounded-full bg-light-surface-container-highest"
        role="progressbar"
        aria-valuenow={safeScore}
        aria-valuemin={0}
        aria-valuemax={10}
        aria-label={`${label} score ${safeScore.toFixed(1)} out of 10`}
      >
        <div
          className={`h-full rounded-full transition-all duration-surface-enter ease-surface-enter ${
            isWinner ? 'bg-light-secondary' : 'bg-light-primary'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <span className="font-mono text-mono-sm text-light-on-surface-variant">
        {fieldKey}: {safeScore.toFixed(1)}
      </span>
    </div>
  )
}

export function JudgeVerdictPanel({ judgeRecommendation }) {
  const score1 = judgeRecommendation?.solution_1_score ?? 0
  const score2 = judgeRecommendation?.solution_2_score ?? 0
  const reasoning = judgeRecommendation?.solutions_reasoning ?? ''

  const diff = score1 - score2
  const isTie = Math.abs(diff) < 0.05
  const model1Wins = !isTie && diff > 0
  const model2Wins = !isTie && diff < 0

  const verdictText = isTie
    ? 'Verdict: Even Match (Tie)'
    : `Verdict: ${model1Wins ? 'Model 1' : 'Model 2'} Recommended (+${Math.abs(diff).toFixed(1)})`

  return (
    <Card
      as="section"
      aria-labelledby="judge-heading"
      className="flex flex-col gap-gutter-lg p-gutter-lg"
    >
      <header className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container">
            <JudgeCubeIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 id="judge-heading" className="font-headline text-headline-lg text-light-on-surface">
              Judge Recommendation &amp; Reasoning
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Automated evaluation across correctness, algorithmic complexity, and production readiness
            </p>
          </div>
        </div>

        <Badge variant={isTie ? 'neutral' : 'success'} className="px-4 py-1.5 text-label-md">
          <CheckIcon className="h-4 w-4" />
          <span>{verdictText}</span>
        </Badge>
      </header>

      {/* Head-to-Head Score Meters */}
      <div className="grid grid-cols-1 gap-gutter-lg rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md md:grid-cols-2">
        <ScoreMeter
          label="Model 1"
          fieldKey="solution_1_score"
          score={score1}
          isWinner={model1Wins}
        />
        <ScoreMeter
          label="Model 2"
          fieldKey="solution_2_score"
          score={score2}
          isWinner={model2Wins}
        />
      </div>

      {/* Reasoning (Markdown Rendered) */}
      <div className="max-w-prose">
        <MarkdownRenderer content={reasoning} />
      </div>
    </Card>
  )
}

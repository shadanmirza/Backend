import { useRef, useState } from 'react'
import { DEFAULT_BATTLE, EXAMPLE_BATTLES } from '../data/sampleBattles.js'
import { getData, hasLiveBackend } from '../services/battleApi.js'
import { ArenaHeader } from '../ui/ArenaHeader.jsx'
import { EmptyArenaState } from '../ui/EmptyArenaState.jsx'
import { JudgeVerdictPanel } from '../ui/JudgeVerdictPanel.jsx'
import { LoadingBattleSkeleton } from '../ui/LoadingBattleSkeleton.jsx'
import { ModelResponseCard } from '../ui/ModelResponseCard.jsx'
import { PromptComposer } from '../ui/PromptComposer.jsx'
import { ScoreboardSummary } from '../ui/ScoreboardSummary.jsx'

export function BattleArenaPage() {
  const [problem, setProblem] = useState(DEFAULT_BATTLE.data.problem)
  const [battleData, setBattleData] = useState(DEFAULT_BATTLE.data)
  const [summaryLine, setSummaryLine] = useState(DEFAULT_BATTLE.summaryLine)
  const [activeExampleId, setActiveExampleId] = useState(DEFAULT_BATTLE.id)
  const [battleCount, setBattleCount] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const textareaRef = useRef(null)

  const handleProblemChange = (value) => {
    setProblem(value)
    if (error) setError('')
    const matchingExample = EXAMPLE_BATTLES.find(
      (item) => item.data.problem === value,
    )
    setActiveExampleId(matchingExample ? matchingExample.id : null)
  }

  const handleSelectExample = (example) => {
    setProblem(example.data.problem)
    setActiveExampleId(example.id)
    setBattleData(example.data)
    setSummaryLine(example.summaryLine)
    setError('')
  }

  const handleNewBattle = () => {
    setProblem('')
    setBattleData(null)
    setSummaryLine('')
    setActiveExampleId(null)
    setError('')
    window.setTimeout(() => {
      textareaRef.current?.focus()
    }, 0)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!problem.trim()) {
      setError('Please enter a question to compare both AI models.')
      textareaRef.current?.focus()
      return
    }

    setError('')
    setIsLoading(true)

    try {
      const result = await getData(problem)
      // const matched = EXAMPLE_BATTLES.find(
      //   (item) => item.data.problem.trim().toLowerCase() === problem.trim().toLowerCase(),
      // )
      setBattleData(result.data.data)
      // setSummaryLine(matched ? matched.summaryLine : '')
      setBattleCount((prev) => prev + 1)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong while running the battle.')
    } finally {
      setIsLoading(false)
      console.log(battleData)
    }
  }

  const score1 = battleData?.judge_recommendation?.solution_1_score ?? 0
  const score2 = battleData?.judge_recommendation?.solution_2_score ?? 0
  const diff = score1 - score2
  const isTie = Math.abs(diff) < 0.05
  const model1Wins = !isTie && diff > 0
  const model2Wins = !isTie && diff < 0

  return (
    <div className="flex min-h-screen flex-col bg-light-surface text-light-on-surface">
      <ArenaHeader
        battleCount={battleCount}
        isLiveBackend={hasLiveBackend()}
        onNewBattle={handleNewBattle}
      />

      <main className="mx-auto flex w-full max-w-340 flex-1 flex-col gap-gutter-xl px-gutter-lg py-gutter-xl lg:px-10">
        <PromptComposer
          problem={problem}
          onProblemChange={handleProblemChange}
          onSubmit={handleSubmit}
          examples={EXAMPLE_BATTLES}
          activeExampleId={activeExampleId}
          onSelectExample={handleSelectExample}
          isLoading={isLoading}
          error={error}
          textareaRef={textareaRef}
        />

        {isLoading ? (
          <LoadingBattleSkeleton />
        ) : battleData ? (
          <>
            <ScoreboardSummary
              score1={score1}
              score2={score2}
              summaryLine={summaryLine}
            />

            <section
              aria-label="Model responses comparison"
              className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-2"
            >
              <ModelResponseCard
                index={1}
                title="Model 1"
                fieldKey="solution_1"
                markdown={battleData.solution_1}
                score={score1}
                isWinner={model1Wins}
                isTie={isTie}
              />
              <ModelResponseCard
                index={2}
                title="Model 2"
                fieldKey="solution_2"
                markdown={battleData.solution_2}
                score={score2}
                isWinner={model2Wins}
                isTie={isTie}
              />
            </section>

            <JudgeVerdictPanel
              judgeRecommendation={battleData.judge_recommendation}
            />
          </>
        ) : (
          <EmptyArenaState />
        )}
      </main>
    </div>
  )
}

export default BattleArenaPage

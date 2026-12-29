import { Button } from '../../../components/Button.jsx'
import { Card } from '../../../components/Card.jsx'
import { AlertIcon, BoltIcon, SpinnerIcon } from '../../../components/Icons.jsx'

export function PromptComposer({
  problem,
  onProblemChange,
  onSubmit,
  examples,
  activeExampleId,
  onSelectExample,
  isLoading,
  error,
  textareaRef,
}) {
  const handleKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && !isLoading) {
      event.preventDefault()
      onSubmit(event)
    }
  }

  return (
    <Card as="section" aria-labelledby="composer-heading" className="flex flex-col gap-gutter-md p-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <h2 id="composer-heading" className="font-title text-title-md text-light-on-surface">
            Prompt
          </h2>
          <span className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-2 py-0.5 font-mono text-mono-sm text-light-on-surface-variant">
            problem
          </span>
        </div>
        <span className="font-label text-label-md text-light-on-surface-variant">
          Both models receive the exact same prompt
        </span>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-gutter-md" noValidate>
        <div>
          <label htmlFor="problem-input" className="sr-only">
            Enter prompt or technical question
          </label>
          <textarea
            ref={textareaRef}
            id="problem-input"
            rows={3}
            value={problem}
            onChange={(e) => onProblemChange(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder="Ask a technical question, request an algorithm, or paste a debugging problem..."
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'composer-error' : 'composer-hint'}
            className={`w-full resize-y rounded-md border bg-light-surface px-gutter-md py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 disabled:opacity-70 ${
              error
                ? 'border-light-error focus:border-light-error focus:ring-light-error/20'
                : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20'
            }`}
          />
          <div className="mt-1.5 flex items-center justify-between gap-gutter-sm">
            {error ? (
              <p
                id="composer-error"
                role="alert"
                className="inline-flex items-center gap-1.5 font-body text-label-md text-light-error"
              >
                <AlertIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{error}</span>
              </p>
            ) : (
              <p id="composer-hint" className="font-body text-label-md text-light-on-surface-variant">
                Press <kbd className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-1.5 py-0.5 font-mono text-mono-sm">Ctrl</kbd> + <kbd className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-1.5 py-0.5 font-mono text-mono-sm">Enter</kbd> to run battle
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between">
          {/* Quick Example Prompt Suggestions */}
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="mr-1 font-label text-label-md text-light-on-surface-variant">
              Examples:
            </span>
            {examples.map((example) => {
              const isActive = activeExampleId === example.id
              return (
                <button
                  key={example.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => onSelectExample(example)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-label text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-60 ${
                    isActive
                      ? 'border-light-primary bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                      : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high hover:text-light-on-surface'
                  }`}
                >
                  {example.label}
                </button>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center justify-end gap-gutter-sm">
            <Button type="submit" variant="primary" size="lg" disabled={isLoading}>
              {isLoading ? (
                <>
                  <SpinnerIcon className="h-4 w-4" />
                  <span>Comparing models...</span>
                </>
              ) : (
                <>
                  <BoltIcon className="h-4 w-4" />
                  <span>Run Battle</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </Card>
  )
}

import { Badge, StatusDot } from '../../../components/Badge.jsx'
import { Button } from '../../../components/Button.jsx'
import { ArenaMarkIcon, PlusIcon, TrendIcon } from '../../../components/Icons.jsx'

export function ArenaHeader({ battleCount, isLiveBackend, onNewBattle }) {
  return (
    <header className="sticky top-0 z-20 border-b border-light-outline-variant bg-light-surface-container-lowest">
      <div className="mx-auto flex h-16 max-w-340 items-center justify-between gap-gutter-md px-gutter-lg lg:px-10">
        <div className="flex items-center gap-gutter-md">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-DEFAULT bg-light-primary text-light-on-primary">
            <ArenaMarkIcon className="h-5 w-5" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-gutter-sm">
              <h1 className="font-headline text-headline-md tracking-tight text-light-on-surface">
                AI Battle Arena
              </h1>
              <Badge variant="default" className="hidden px-2.5 py-0.5 sm:inline-flex">
                <StatusDot
                  color={isLiveBackend ? 'success' : 'primary'}
                  label={isLiveBackend ? 'Backend connected' : 'Sample preview mode'}
                />
                <span>{isLiveBackend ? 'Auto-Judge Ready' : 'Preview Mode'}</span>
              </Badge>
            </div>
            <p className="hidden font-body text-label-md text-light-on-surface-variant md:block">
              Head-to-head model comparison with automated rubric scoring
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-gutter-sm" aria-label="Workspace actions">
          <Badge variant="default" tabular className="hidden px-3 py-1.5 sm:inline-flex">
            <TrendIcon className="h-3.5 w-3.5 text-light-on-surface-variant" />
            <span>Battle #{battleCount}</span>
          </Badge>

          <Button variant="secondary" size="md" onClick={onNewBattle}>
            <PlusIcon className="h-4 w-4 text-light-on-surface-variant" />
            <span>New Battle</span>
          </Button>
        </nav>
      </div>
    </header>
  )
}

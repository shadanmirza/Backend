import { Card } from '../../../components/Card.jsx'

function SkeletonCard() {
  return (
    <Card className="flex flex-col gap-gutter-md p-gutter-lg">
      <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <div className="h-8 w-8 animate-pulse rounded-full bg-light-surface-container-high" />
          <div className="flex flex-col gap-1.5">
            <div className="h-4 w-24 animate-pulse rounded-sm bg-light-surface-container-high" />
            <div className="h-3 w-16 animate-pulse rounded-sm bg-light-surface-container" />
          </div>
        </div>
        <div className="h-7 w-20 animate-pulse rounded-full bg-light-surface-container-high" />
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="h-4 w-3/4 animate-pulse rounded-sm bg-light-surface-container-high" />
        <div className="h-3.5 w-full animate-pulse rounded-sm bg-light-surface-container" />
        <div className="h-3.5 w-5/6 animate-pulse rounded-sm bg-light-surface-container" />
        <div className="mt-2 h-36 w-full animate-pulse rounded-md bg-code-bg/90" />
      </div>
    </Card>
  )
}

export function LoadingBattleSkeleton() {
  return (
    <div className="flex flex-col gap-gutter-xl" role="status" aria-label="Running AI battle evaluation">
      <Card variant="subtle" className="flex items-center justify-between px-gutter-lg py-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <div className="h-6 w-28 animate-pulse rounded-full bg-light-surface-container-high" />
          <div className="h-4 w-64 animate-pulse rounded-sm bg-light-surface-container-high" />
        </div>
        <div className="h-5 w-28 animate-pulse rounded-sm bg-light-surface-container-high" />
      </Card>

      <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
        <SkeletonCard />
        <SkeletonCard />
      </div>

      <Card className="flex flex-col gap-gutter-md p-gutter-lg">
        <div className="h-6 w-64 animate-pulse rounded-sm bg-light-surface-container-high" />
        <div className="grid grid-cols-1 gap-gutter-lg rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md md:grid-cols-2">
          <div className="h-14 animate-pulse rounded-sm bg-light-surface-container-high" />
          <div className="h-14 animate-pulse rounded-sm bg-light-surface-container-high" />
        </div>
        <div className="h-4 w-2/3 animate-pulse rounded-sm bg-light-surface-container" />
      </Card>
    </div>
  )
}

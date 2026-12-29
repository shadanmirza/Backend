import { Card } from '../../../components/Card.jsx'
import { ScaleIcon } from '../../../components/Icons.jsx'

export function EmptyArenaState() {
  return (
    <Card
      as="section"
      variant="subtle"
      className="flex flex-col items-center justify-center px-gutter-lg py-16 text-center"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary">
        <ScaleIcon className="h-6 w-6" />
      </div>
      <h2 className="font-headline text-headline-md text-light-on-surface">
        Ready for your next battle
      </h2>
      <p className="mt-2 max-w-md font-body text-body-md text-light-on-surface-variant">
        Enter a question above or pick one of the example prompts to compare both AI models side by side with automated scoring and judge reasoning.
      </p>
    </Card>
  )
}

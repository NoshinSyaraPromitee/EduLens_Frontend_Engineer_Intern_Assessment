import { formatWeeks, weeksFor } from '../../domain/planner.ts'
import type { Change, PlanItem } from '../../domain/types.ts'

type Props = {
  item: PlanItem
  position: number
  weeklyHours: number
  isPinned: boolean
  disabled: boolean
  onTogglePin: () => void
}

const badges: Record<Exclude<Change['kind'], 'start'>, { text: string; className: string }> = {
  replaced: { text: 'New step', className: 'bg-detour-soft text-detour' },
  retimed: { text: 'New time', className: 'bg-route-soft text-route' },
  kept: { text: 'Same as before', className: 'bg-land text-muted' },
}

export default function StepCard({ item, position, weeklyHours, isPinned, disabled, onTogglePin }: Props) {
  const { step, change } = item
  const badge = change.kind === 'start' ? null : badges[change.kind]
  const isNew = change.kind === 'replaced'

  return (
    <li className="relative pb-8 pl-12 last:pb-0 not-last:before:absolute not-last:before:top-4 not-last:before:bottom-[-1rem] not-last:before:left-[14px] not-last:before:w-1 not-last:before:bg-route">
      <span
        aria-hidden="true"
        className={`absolute top-0 left-0 grid size-8 place-items-center rounded-full border-4 border-white text-sm font-bold text-white ${isNew ? 'bg-detour' : 'bg-route'}`}
      >
        {position}
      </span>

      {change.kind === 'replaced' && (
        <p className="mb-1 text-sm text-muted">
          Before: <s>{change.previous.title}</s>
        </p>
      )}
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg leading-snug font-bold">{step.title}</h3>
        <button
          type="button"
          aria-pressed={isPinned}
          disabled={disabled}
          onClick={onTogglePin}
          className="min-h-10 shrink-0 cursor-pointer rounded-lg border border-line px-3 text-sm font-semibold transition-colors enabled:hover:not-aria-pressed:border-hover enabled:hover:not-aria-pressed:bg-hover enabled:hover:not-aria-pressed:text-white aria-pressed:border-route aria-pressed:bg-route aria-pressed:text-white disabled:cursor-wait"
        >
          {isPinned ? 'Keeping' : 'Keep'}
          <span className="sr-only"> {step.title}</span>
        </button>
      </div>
      <p className="mt-1 text-muted">{step.detail}</p>
      <p className="mt-1 text-sm">
        {step.hours} hours, about{' '}
        {change.kind === 'retimed' && <s className="text-muted">{formatWeeks(change.previousWeeks)}</s>}{' '}
        <span className="font-semibold">{formatWeeks(weeksFor(step, weeklyHours))}</span>
      </p>

      {badge && change.kind !== 'start' && (
        <p className="mt-3 text-sm">
          <span className={`mr-2 inline-block rounded px-2 py-0.5 font-semibold ${badge.className}`}>
            {badge.text}
          </span>
          {change.reason}
        </p>
      )}
    </li>
  )
}

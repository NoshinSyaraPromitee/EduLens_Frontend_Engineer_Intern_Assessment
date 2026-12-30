import { useEffect, useRef, useState } from 'react'
import OptionRadio from './components/OptionRadio.tsx'
import ProfileCard from './components/ProfileCard.tsx'
import StepCard from './components/StepCard.tsx'
import UpdateForm from './components/UpdateForm.tsx'
import { students } from '../data/students.ts'
import { formatHours, updatePlan } from '../domain/planner.ts'
import { loadProgress, saveProgress, startingProgress } from '../data/progress.ts'
import type { Progress, Scenario } from '../domain/types.ts'

const FAKE_DELAY_MS = 800

export default function App() {
  const [student, setStudent] = useState(students[0])
  const [progressById, setProgressById] = useState(loadProgress)
  const [resetCount, setResetCount] = useState(0)
  const [isUpdating, setIsUpdating] = useState(false)
  const [tip, setTip] = useState('')
  const planHeading = useRef<HTMLHeadingElement>(null)

  const savedProgress = progressById[student.id]
  const progress = savedProgress ?? startingProgress(student)
  const { plan, interests, weeklyHours, pinnedIds, summary } = progress

  useEffect(() => saveProgress(progressById), [progressById])

  function setProgress(next: Progress | undefined) {
    setProgressById({ ...progressById, [student.id]: next })
  }

  async function handleUpdate(scenario: Scenario | undefined, hours: number) {
    setIsUpdating(true)
    setTip('')
    await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS))

    const { items, leftOut } = updatePlan({
      plan,
      pinnedIds,
      scenario,
      oldHours: weeklyHours,
      newHours: hours,
    })
    const causes = [
      ...(scenario ? [`"${scenario.label}"`] : []),
      ...(hours !== weeklyHours ? [`${formatHours(hours)} of study a week`] : []),
    ]
    const skipped = leftOut.map(({ title }) => `"${title}"`).join(' and ')
    const newInterest = scenario?.newInterest

    setProgress({
      plan: items,
      interests: newInterest && !interests.includes(newInterest) ? [...interests, newInterest] : interests,
      weeklyHours: hours,
      pinnedIds,
      summary:
        `New plan for ${causes.join(' and ')}.` +
        (skipped && ` No space for ${skipped}. Stop keeping a step, then try again.`),
    })
    setTip(items.find(({ step, change }) => change.kind === 'replaced' && step.tip)?.step.tip ?? '')
    setIsUpdating(false)
    // On a phone the plan sits below the form, so bring it into view.
    planHeading.current?.focus()
  }

  function togglePin(id: string) {
    const nextIds = pinnedIds.includes(id) ? pinnedIds.filter((pinned) => pinned !== id) : [...pinnedIds, id]
    setProgress({ ...progress, pinnedIds: nextIds })
  }

  function startOver() {
    setProgress(undefined)
    setResetCount(resetCount + 1)
    setTip('')
    planHeading.current?.focus()
  }

  return (
    <main className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:grid-cols-[5fr_7fr] md:items-start md:gap-10 md:py-14">
      <div className="space-y-6">
        <fieldset disabled={isUpdating} className="disabled:opacity-60">
          <legend className="mb-2 text-sm text-muted">Student</legend>
          <div className="grid grid-cols-2 gap-2 text-center">
            {students.map((option) => (
              <OptionRadio
                key={option.id}
                name="student"
                checked={option.id === student.id}
                onSelect={() => {
                  setStudent(option)
                  setTip('')
                }}
              >
                {option.name}
              </OptionRadio>
            ))}
          </div>
        </fieldset>
        <ProfileCard student={student} interests={interests} weeklyHours={weeklyHours} />
        <UpdateForm
          key={`${student.id}-${resetCount}`}
          scenarios={student.scenarios}
          weeklyHours={weeklyHours}
          isUpdating={isUpdating}
          onUpdate={handleUpdate}
        />
      </div>

      <section aria-labelledby="plan-heading" aria-busy={isUpdating} className="rounded-2xl bg-white p-5 sm:p-8">
        <div className="flex min-h-10 items-center justify-between gap-3">
          <h2 id="plan-heading" ref={planHeading} tabIndex={-1} className="scroll-mt-6 text-xl font-bold outline-none">
            Your next 3 steps
          </h2>
          <button
            type="button"
            disabled={!savedProgress || isUpdating}
            onClick={startOver}
            aria-label="Start over"
            title="Start over"
            className="group grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg text-route transition-colors enabled:hover:bg-hover enabled:hover:text-white disabled:cursor-default disabled:text-line"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-6 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] motion-safe:group-enabled:animate-undo motion-safe:transition-[rotate] motion-safe:duration-500 motion-safe:group-enabled:group-hover:-rotate-360"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        </div>
        <p role="status" className="mt-1 mb-7 text-muted">
          {isUpdating ? 'Making your new plan...' : summary}
        </p>
        <ol className={`transition-opacity ${isUpdating ? 'opacity-40' : ''}`}>
          {plan.map((item, index) => (
            <StepCard
              key={item.step.id}
              item={item}
              position={index + 1}
              weeklyHours={weeklyHours}
              isPinned={pinnedIds.includes(item.step.id)}
              disabled={isUpdating}
              onTogglePin={() => togglePin(item.step.id)}
            />
          ))}
        </ol>
      </section>

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 text-center">
        {tip && (
          <p className="inline-block animate-tip rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white">{tip}</p>
        )}
      </div>
    </main>
  )
}

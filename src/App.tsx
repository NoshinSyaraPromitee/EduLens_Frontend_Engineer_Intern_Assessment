import { useEffect, useRef, useState } from 'react'
import OptionRadio from './components/OptionRadio.tsx'
import ProfileCard from './components/ProfileCard.tsx'
import StepCard from './components/StepCard.tsx'
import UpdateForm from './components/UpdateForm.tsx'
import { students } from './data.ts'
import { updatePlan } from './planner.ts'
import { loadProgress, saveProgress, startingProgress } from './progress.ts'
import type { Progress, Scenario } from './types.ts'

const FAKE_DELAY_MS = 800

export default function App() {
  const [student, setStudent] = useState(students[0])
  const [progressById, setProgressById] = useState(loadProgress)
  const [resetCount, setResetCount] = useState(0)
  const [isUpdating, setIsUpdating] = useState(false)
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
    await new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS))

    const { items, leftOut } = updatePlan({
      plan,
      pinnedIds,
      scenario,
      oldHours: weeklyHours,
      newHours: hours,
    })
    const changed = items.filter(({ change }) => change.kind !== 'kept').length
    const causes = [
      ...(scenario ? [`"${scenario.label}"`] : []),
      ...(hours !== weeklyHours ? [`${hours} study hours a week`] : []),
    ]
    const skipped = leftOut.map(({ title }) => `"${title}"`).join(' and ')
    const newInterest = scenario?.newInterest

    setProgress({
      plan: items,
      interests: newInterest && !interests.includes(newInterest) ? [...interests, newInterest] : interests,
      weeklyHours: hours,
      pinnedIds,
      summary:
        `Updated for ${causes.join(' and ')}: ${changed} of ${items.length} steps changed.` +
        (skipped && ` No room for ${skipped}. Unpin a step and update again to add more.`),
    })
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
                onSelect={() => setStudent(option)}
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
          {savedProgress && (
            <button
              type="button"
              disabled={isUpdating}
              onClick={startOver}
              className="min-h-10 shrink-0 cursor-pointer text-sm font-semibold text-route underline underline-offset-4 disabled:cursor-wait disabled:opacity-60"
            >
              Start over
            </button>
          )}
        </div>
        <p role="status" className="mt-1 mb-7 text-muted">
          {isUpdating ? 'Finding a better route...' : summary}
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
    </main>
  )
}

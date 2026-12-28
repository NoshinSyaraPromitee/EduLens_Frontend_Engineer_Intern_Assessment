import { useRef, useState } from 'react'
import ProfileCard from './components/ProfileCard.tsx'
import StepCard from './components/StepCard.tsx'
import UpdateForm from './components/UpdateForm.tsx'
import { STARTING_HOURS, startingPlan, student } from './data.ts'
import { updatePlan } from './planner.ts'
import type { Scenario } from './types.ts'

const FAKE_DELAY_MS = 800

export default function App() {
  const [plan, setPlan] = useState(startingPlan)
  const [interests, setInterests] = useState(student.interests)
  const [weeklyHours, setWeeklyHours] = useState(STARTING_HOURS)
  const [pinnedIds, setPinnedIds] = useState<string[]>([])
  const [isUpdating, setIsUpdating] = useState(false)
  const [summary, setSummary] = useState('Pin a step to keep it when your plan changes.')
  const planHeading = useRef<HTMLHeadingElement>(null)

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

    setPlan(items)
    setWeeklyHours(hours)
    const newInterest = scenario?.newInterest
    if (newInterest && !interests.includes(newInterest)) setInterests([...interests, newInterest])
    setSummary(
      `Updated for ${causes.join(' and ')}: ${changed} of ${items.length} steps changed.` +
        (skipped && ` No room for ${skipped}. Unpin a step and update again to add more.`),
    )
    setIsUpdating(false)
    // On a phone the plan sits below the form, so bring it into view.
    planHeading.current?.focus()
  }

  function togglePin(id: string) {
    setPinnedIds(pinnedIds.includes(id) ? pinnedIds.filter((pinned) => pinned !== id) : [...pinnedIds, id])
  }

  return (
    <main className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:grid-cols-[5fr_7fr] md:items-start md:gap-10 md:py-14">
      <div className="space-y-6">
        <ProfileCard student={student} interests={interests} weeklyHours={weeklyHours} />
        <UpdateForm weeklyHours={weeklyHours} isUpdating={isUpdating} onUpdate={handleUpdate} />
      </div>

      <section aria-labelledby="plan-heading" aria-busy={isUpdating} className="rounded-2xl bg-white p-5 sm:p-8">
        <h2 id="plan-heading" ref={planHeading} tabIndex={-1} className="scroll-mt-6 text-xl font-bold outline-none">
          Your next 3 steps
        </h2>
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

import { fixSpelling } from './spelling.ts'
import type { PlanItem, Scenario, Step } from './types.ts'

export const weeksFor = (step: Step, weeklyHours: number) => Math.ceil(step.hours / weeklyHours)

export const formatHours = (hours: number) => (hours === 1 ? '1 hour' : `${hours} hours`)

export const formatWeeks = (weeks: number) => (weeks === 1 ? '1 week' : `${weeks} weeks`)

// shortcut: keyword matching misreads notes like "no exams", replace when a real API can read them
export const matchScenario = (note: string, scenarios: Scenario[]) => {
  const fixedNote = fixSpelling(note)
  return scenarios.find((scenario) => scenario.keywords.test(fixedNote))
}

type UpdateInput = {
  plan: PlanItem[]
  pinnedIds: string[]
  scenario?: Scenario
  oldHours: number
  newHours: number
}

export function updatePlan({ plan, pinnedIds, scenario, oldHours, newHours }: UpdateInput) {
  const isPinned = (step: Step) => pinnedIds.includes(step.id)

  const items = plan.map(({ step }): PlanItem => {
    const previousWeeks = weeksFor(step, oldHours)
    const weeks = weeksFor(step, newHours)
    if (weeks !== previousWeeks) {
      const reason = `With ${formatHours(newHours)} a week, this takes ${formatWeeks(weeks)}, not ${formatWeeks(previousWeeks)}.`
      return { step, change: { kind: 'retimed', previousWeeks, reason } }
    }
    const reason = isPinned(step) ? '' : 'This step is still good for you.'
    return { step, change: { kind: 'kept', reason } }
  })

  const leftOut: Step[] = []
  const freeSlots = plan.flatMap(({ step }, slot) => (isPinned(step) ? [] : [slot]))

  for (const { step, slot, reason } of scenario?.suggestions ?? []) {
    const currentSlot = plan.findIndex((item) => item.step.id === step.id)
    if (currentSlot !== -1) {
      // Already in the plan, so protect its place from the scenario's other suggestions.
      if (freeSlots.includes(currentSlot)) freeSlots.splice(freeSlots.indexOf(currentSlot), 1)
      continue
    }
    const target = freeSlots.includes(slot) ? slot : freeSlots[0]
    if (target === undefined) {
      leftOut.push(step)
      continue
    }
    freeSlots.splice(freeSlots.indexOf(target), 1)
    items[target] = { step, change: { kind: 'replaced', previous: plan[target].step, reason } }
  }

  return { items, leftOut }
}

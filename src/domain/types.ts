export type Step = {
  id: string
  title: string
  detail: string
  hours: number
  tip?: string
}

export type Suggestion = {
  step: Step
  slot: number
  reason: string
}

export type Scenario = {
  id: string
  label: string
  topic: string
  keywords: RegExp
  newInterest?: string
  suggestions: Suggestion[]
}

export type Change =
  | { kind: 'start' }
  | { kind: 'kept'; reason: string }
  | { kind: 'retimed'; previousWeeks: number; reason: string }
  | { kind: 'replaced'; previous: Step; reason: string }

export type PlanItem = {
  step: Step
  change: Change
}

export type Student = {
  id: string
  name: string
  summary: string
  goal: string
  skills: string[]
  interests: string[]
  weeklyHours: number
  steps: Step[]
  scenarios: Scenario[]
}

export type Progress = {
  plan: PlanItem[]
  interests: string[]
  weeklyHours: number
  pinnedIds: string[]
  summary: string
}

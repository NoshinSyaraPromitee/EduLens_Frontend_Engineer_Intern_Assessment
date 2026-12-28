export type Step = {
  id: string
  title: string
  detail: string
  hours: number
}

export type Suggestion = {
  step: Step
  slot: number
  reason: string
}

export type Scenario = {
  id: string
  label: string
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
  name: string
  summary: string
  goal: string
  skills: string[]
  interests: string[]
}

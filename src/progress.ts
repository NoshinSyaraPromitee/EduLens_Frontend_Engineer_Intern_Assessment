import type { Progress, Student } from './types.ts'

const STORAGE_KEY = 'edulens-progress-v1'

type ProgressById = Record<string, Progress | undefined>

export const startingProgress = (student: Student): Progress => ({
  plan: student.steps.map((step) => ({ step, change: { kind: 'start' } })),
  interests: student.interests,
  weeklyHours: student.weeklyHours,
  pinnedIds: [],
  summary: 'Pin a step to keep it when your plan changes.',
})

// shortcut: trusts the saved shape, bump the version in STORAGE_KEY when Progress changes
export function loadProgress(): ProgressById {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function saveProgress(progressById: ProgressById) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progressById))
  } catch {
    // Storage can be full or blocked. The page still works without it.
  }
}

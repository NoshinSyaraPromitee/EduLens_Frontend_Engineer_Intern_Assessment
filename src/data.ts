import type { PlanItem, Scenario, Step, Student } from './types.ts'

export const HOUR_OPTIONS = [4, 8, 12, 20]
export const STARTING_HOURS = 12

export const student: Student = {
  name: 'Nadia Rahman',
  summary: '2nd-year CSE student',
  goal: 'Get a first frontend internship',
  skills: ['Python', 'HTML and CSS', 'Basic JavaScript'],
  interests: ['Web design', 'Education apps'],
}

const startingSteps: Step[] = [
  {
    id: 'react-basics',
    title: 'Learn React state and forms',
    detail: 'Build three small forms without following a tutorial.',
    hours: 12,
  },
  {
    id: 'events-page',
    title: 'Build a campus events page',
    detail: 'Add search and filters, then put it online.',
    hours: 24,
  },
  {
    id: 'apply',
    title: 'Apply to 5 frontend internships',
    detail: 'Write a short, specific note for each one.',
    hours: 6,
  },
]

export const startingPlan: PlanItem[] = startingSteps.map((step) => ({
  step,
  change: { kind: 'start' },
}))

export const scenarios: Scenario[] = [
  {
    id: 'robotics',
    label: 'I discovered I love robotics',
    keywords: /\brobot(s|ics)?\b/i,
    newInterest: 'Robotics',
    suggestions: [
      {
        slot: 1,
        reason: 'Robotics is your new interest, and this project still shows off your React.',
        step: {
          id: 'robot-dashboard',
          title: 'Build a robot sensor dashboard',
          detail: 'Show made-up distance and battery readings in React.',
          hours: 20,
        },
      },
    ],
  },
  {
    id: 'exams',
    label: 'My exams start in 3 weeks',
    keywords: /\b(exams?|finals?|midterms?|mids?)\b/i,
    suggestions: [
      {
        slot: 0,
        reason: 'Your exams have a fixed date, so revision cannot wait.',
        step: {
          id: 'revision',
          title: 'Revise for your exams',
          detail: 'Start with the two subjects you feel least sure about.',
          hours: 18,
        },
      },
      {
        slot: 1,
        reason: 'This fits around revision and keeps your skills fresh.',
        step: {
          id: 'small-fix',
          title: 'Improve one old project',
          detail: 'Fix a single bug or tidy up one screen.',
          hours: 3,
        },
      },
    ],
  },
  {
    id: 'rejection',
    label: 'An internship turned me down',
    keywords: /\b(reject(ed|ion)?|turned me down)\b/i,
    suggestions: [
      {
        slot: 2,
        reason: 'Get feedback on what employers see before you send more applications.',
        step: {
          id: 'cv-review',
          title: 'Get your CV and portfolio reviewed',
          detail: 'Ask one senior student and one developer.',
          hours: 4,
        },
      },
    ],
  },
]

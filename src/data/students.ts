import type { Student } from '../domain/types.ts'

export const HOUR_OPTIONS = [4, 8, 12]
export const MAX_HOURS = 100

const noshin: Student = {
  id: 'noshin',
  name: 'Noshin Syara',
  summary: '2nd-year CSE student',
  goal: 'Get my first frontend internship',
  skills: ['Python', 'HTML and CSS', 'Basic JavaScript'],
  interests: ['Web design', 'Education apps'],
  weeklyHours: 12,
  steps: [
    {
      id: 'react-basics',
      title: 'Learn React forms',
      detail: 'Make 3 small forms on your own.',
      hours: 12,
    },
    {
      id: 'events-page',
      title: 'Make a campus events page',
      detail: 'Add a search box, then put it online.',
      hours: 24,
    },
    {
      id: 'apply',
      title: 'Apply to 5 frontend internships',
      detail: 'Write a short note for each one.',
      hours: 6,
    },
  ],
  scenarios: [
    {
      id: 'robotics',
      label: 'I now love robotics',
      topic: 'robotics',
      keywords: /\brobot(s|ics)?\b/i,
      newInterest: 'Robotics',
      suggestions: [
        {
          slot: 1,
          reason: 'You love robotics now.',
          step: {
            id: 'robot-dashboard',
            title: 'Make a robot info page',
            detail: 'Show the battery and speed of a pretend robot.',
            hours: 20,
            tip: "'Your robot project' still uses React.",
          },
        },
      ],
    },
    {
      id: 'exams',
      label: 'My exams start in 3 weeks',
      topic: 'exams',
      keywords: /\b(exams?|finals?|midterms?|mids?)\b/i,
      suggestions: [
        {
          slot: 0,
          reason: 'Your exams are soon, so study for them first.',
          step: {
            id: 'revision',
            title: 'Study for your exams',
            detail: 'Start with your 2 hardest subjects.',
            hours: 18,
          },
        },
        {
          slot: 1,
          reason: 'This is small, so you still have time to study.',
          step: {
            id: 'small-fix',
            title: 'Fix one old project',
            detail: 'Fix one bug or clean up one page.',
            hours: 3,
          },
        },
      ],
    },
    {
      id: 'rejection',
      label: 'I did not get the internship',
      topic: 'not getting an internship',
      keywords: /\b(reject(ed|ion)?|did not get|didn't get|not getting)\b/i,
      suggestions: [
        {
          slot: 2,
          reason: 'Make your CV better before you apply again.',
          step: {
            id: 'cv-review',
            title: 'Ask people to check your CV',
            detail: 'Ask one older student and one developer.',
            hours: 4,
          },
        },
      ],
    },
  ],
}

const mahriz: Student = {
  id: 'mahriz',
  name: 'Mahriz Hossain',
  summary: 'HSC science student',
  goal: 'Get into an engineering university',
  skills: ['Algebra', 'Mechanics', 'Problem solving'],
  interests: ['Physics', 'Building gadgets'],
  weeklyHours: 20,
  steps: [
    {
      id: 'calculus',
      title: 'Learn basic calculus',
      detail: 'Solve 100 easy problems.',
      hours: 30,
    },
    {
      id: 'physics-papers',
      title: 'Do 5 old physics papers',
      detail: 'Use a timer, then check your mistakes.',
      hours: 20,
    },
    {
      id: 'shortlist',
      title: 'Pick 4 universities',
      detail: 'Look at subjects, entry rules and costs.',
      hours: 5,
    },
  ],
  scenarios: [
    {
      id: 'programming',
      label: 'I now love coding',
      topic: 'coding',
      keywords: /\b(programming|coding)\b/i,
      newInterest: 'Coding',
      suggestions: [
        {
          slot: 2,
          reason: 'You love coding now, so look for places that teach it well.',
          step: {
            id: 'cse-shortlist',
            title: 'Pick 4 universities with CSE',
            detail: 'Look at first-year classes and entry rules.',
            hours: 6,
          },
        },
      ],
    },
    {
      id: 'mock-test',
      label: 'I got low marks in a practice test',
      topic: 'low marks',
      keywords: /\b(mock|practice test|low marks)\b/i,
      suggestions: [
        {
          slot: 1,
          reason: 'Your test shows what is hard for you, so start there.',
          step: {
            id: 'weak-topics',
            title: 'Study your 3 hardest topics',
            detail: 'Try each wrong answer again without notes.',
            hours: 15,
          },
        },
      ],
    },
    {
      id: 'near-home',
      label: 'I need to study near home',
      topic: 'staying near home',
      keywords: /\b(home|nearby)\b/i,
      suggestions: [
        {
          slot: 2,
          reason: 'You need to stay near home, so look there first.',
          step: {
            id: 'nearby-shortlist',
            title: 'Pick engineering universities near home',
            detail: 'Check travel time, entry rules and costs.',
            hours: 4,
          },
        },
      ],
    },
  ],
}

export const students = [noshin, mahriz]

import type { Student } from './types.ts'

export const HOUR_OPTIONS = [4, 8, 12, 20]

const nadia: Student = {
  id: 'nadia',
  name: 'Nadia Rahman',
  summary: '2nd-year CSE student',
  goal: 'Get a first frontend internship',
  skills: ['Python', 'HTML and CSS', 'Basic JavaScript'],
  interests: ['Web design', 'Education apps'],
  weeklyHours: 12,
  steps: [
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
  ],
  scenarios: [
    {
      id: 'robotics',
      label: 'I discovered I love robotics',
      topic: 'robotics',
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
      topic: 'exams',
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
      topic: 'a rejection',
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
  ],
}

const arif: Student = {
  id: 'arif',
  name: 'Arif Hasan',
  summary: 'HSC science student',
  goal: 'Get into an engineering university',
  skills: ['Algebra', 'Mechanics', 'Problem solving'],
  interests: ['Physics', 'Building gadgets'],
  weeklyHours: 20,
  steps: [
    {
      id: 'calculus',
      title: 'Master calculus basics',
      detail: 'Solve 100 limit and derivative problems.',
      hours: 30,
    },
    {
      id: 'physics-papers',
      title: 'Solve 5 past physics papers',
      detail: 'Time yourself, then review every mistake.',
      hours: 20,
    },
    {
      id: 'shortlist',
      title: 'Shortlist 4 universities',
      detail: 'Compare departments, entry rules and costs.',
      hours: 5,
    },
  ],
  scenarios: [
    {
      id: 'programming',
      label: 'I discovered I love programming',
      topic: 'programming',
      keywords: /\b(programming|coding)\b/i,
      newInterest: 'Programming',
      suggestions: [
        {
          slot: 2,
          reason: 'Programming is your new interest, so your university list should reflect it.',
          step: {
            id: 'cse-shortlist',
            title: 'Compare 4 CSE departments',
            detail: 'Look at first-year courses and entry rules.',
            hours: 6,
          },
        },
      ],
    },
    {
      id: 'mock-test',
      label: 'I did badly in a mock test',
      topic: 'a mock test',
      keywords: /\bmock\b/i,
      suggestions: [
        {
          slot: 1,
          reason: 'Your mock test shows what to fix, so start there before doing more papers.',
          step: {
            id: 'weak-topics',
            title: 'Rework your 3 weakest topics',
            detail: 'Redo each question you missed without looking at notes.',
            hours: 15,
          },
        },
      ],
    },
    {
      id: 'near-home',
      label: 'I need to study close to home',
      topic: 'staying close to home',
      keywords: /\b(home|nearby)\b/i,
      suggestions: [
        {
          slot: 2,
          reason: 'You need to stay close to home, so distance now comes first.',
          step: {
            id: 'nearby-shortlist',
            title: 'List engineering universities near home',
            detail: 'Check travel time, entry rules and costs.',
            hours: 4,
          },
        },
      ],
    },
  ],
}

export const students = [nadia, arif]

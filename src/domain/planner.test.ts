import assert from 'node:assert/strict'
import { test } from 'node:test'
import { students } from '../data/students.ts'
import { matchScenario, updatePlan } from './planner.ts'
import { startingProgress } from '../data/progress.ts'
import type { PlanItem } from './types.ts'

const [noshin, mahriz] = students
const [robotics, exams, rejection] = noshin.scenarios
const { plan } = startingProgress(noshin)
const base = { plan, pinnedIds: [], oldHours: 12, newHours: 12 }
const ids = (items: PlanItem[]) => items.map((item) => item.step.id)

test('replaces only the suggested step and remembers the old one', () => {
  const { items } = updatePlan({ ...base, scenario: robotics })
  assert.deepEqual(ids(items), ['react-basics', 'robot-dashboard', 'apply'])
  const { change } = items[1]
  assert.ok(change.kind === 'replaced' && change.previous.id === 'events-page')
})

test('a pinned step stays and the suggestion moves to a free place', () => {
  const { items } = updatePlan({ ...base, scenario: robotics, pinnedIds: ['events-page'] })
  assert.deepEqual(ids(items), ['robot-dashboard', 'events-page', 'apply'])
})

test('nothing is replaced when every step is pinned', () => {
  const pinnedIds = ids(plan)
  const { items, leftOut } = updatePlan({ ...base, scenario: exams, pinnedIds })
  assert.deepEqual(ids(items), pinnedIds)
  assert.equal(leftOut.length, 2)
})

test('the same update twice does not add duplicates', () => {
  for (const student of students) {
    const start = { ...base, plan: startingProgress(student).plan }
    for (const scenario of student.scenarios) {
      const first = updatePlan({ ...start, scenario })
      const second = updatePlan({ ...start, plan: first.items, scenario })
      assert.deepEqual(ids(second.items), ids(first.items))
    }
  }
})

test('fewer hours make steps take longer', () => {
  const { items } = updatePlan({ ...base, newHours: 4 })
  assert.deepEqual(items.map((item) => item.change.kind), ['retimed', 'retimed', 'retimed'])
})

test('notes match whole words', () => {
  assert.equal(matchScenario('My EXAMS are close', noshin.scenarios), exams)
  assert.equal(matchScenario('I got rejected', noshin.scenarios), rejection)
  assert.equal(matchScenario('for example, nothing', noshin.scenarios), undefined)
})

test('notes can have small spelling mistakes', () => {
  const read = (note: string, { scenarios } = noshin) => matchScenario(note, scenarios)?.id
  assert.equal(read('I like robtics'), 'robotics')
  assert.equal(read('my exmas are soon'), 'exams')
  assert.equal(read('I got regected'), 'rejection')
  assert.equal(read('i love codding', mahriz), 'programming')
  assert.equal(read('low marsk', mahriz), 'mock-test')
})

test('real words are not mistaken for spelling mistakes', () => {
  assert.equal(matchScenario('I got selected', noshin.scenarios), undefined)
  assert.equal(matchScenario('I am not coping', mahriz.scenarios), undefined)
  assert.equal(matchScenario('I am nearly done', mahriz.scenarios), undefined)
})

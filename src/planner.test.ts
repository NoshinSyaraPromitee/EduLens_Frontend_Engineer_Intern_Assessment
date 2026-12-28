import assert from 'node:assert/strict'
import { test } from 'node:test'
import { scenarios, startingPlan } from './data.ts'
import { matchScenario, updatePlan } from './planner.ts'

const [robotics, exams, rejection] = scenarios
const base = { plan: startingPlan, pinnedIds: [], oldHours: 12, newHours: 12 }
const ids = (items: typeof startingPlan) => items.map((item) => item.step.id)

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
  const pinnedIds = ids(startingPlan)
  const { items, leftOut } = updatePlan({ ...base, scenario: exams, pinnedIds })
  assert.deepEqual(ids(items), pinnedIds)
  assert.equal(leftOut.length, 2)
})

test('the same update twice does not add duplicates', () => {
  for (const scenario of scenarios) {
    const first = updatePlan({ ...base, scenario })
    const second = updatePlan({ ...base, plan: first.items, scenario })
    assert.deepEqual(ids(second.items), ids(first.items))
  }
})

test('fewer hours make steps take longer', () => {
  const { items } = updatePlan({ ...base, newHours: 4 })
  assert.deepEqual(items.map((item) => item.change.kind), ['retimed', 'retimed', 'retimed'])
})

test('notes match whole words', () => {
  assert.equal(matchScenario('My EXAMS are close', scenarios), exams)
  assert.equal(matchScenario('I got rejected', scenarios), rejection)
  assert.equal(matchScenario('for example, nothing', scenarios), undefined)
})

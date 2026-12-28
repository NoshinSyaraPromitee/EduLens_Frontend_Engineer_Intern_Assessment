import { useState, type FormEvent } from 'react'
import { HOUR_OPTIONS, scenarios } from '../data.ts'
import { matchScenario } from '../planner.ts'
import type { Scenario } from '../types.ts'

type Props = {
  weeklyHours: number
  isUpdating: boolean
  onUpdate: (scenario: Scenario | undefined, hours: number) => void
}

const optionClass =
  'cursor-pointer rounded-lg border border-line px-3 py-2.5 text-sm font-semibold hover:border-route has-checked:border-route has-checked:bg-route-soft has-checked:text-route has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-route'

export default function UpdateForm({ weeklyHours, isUpdating, onUpdate }: Props) {
  const [scenarioId, setScenarioId] = useState('')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState(weeklyHours)
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmedNote = note.trim()
    const scenario = trimmedNote
      ? matchScenario(trimmedNote, scenarios)
      : scenarios.find(({ id }) => id === scenarioId)

    if (trimmedNote && !scenario) {
      setError('We could not read that note yet. Try mentioning robotics, exams or a rejection.')
      return
    }
    if (!scenario && hours === weeklyHours) {
      setError('Pick a change, write a note or choose different study hours first.')
      return
    }
    setError('')
    setScenarioId('')
    setNote('')
    onUpdate(scenario, hours)
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-5 sm:p-6">
      <h2 className="text-xl font-bold">What changed?</h2>
      <fieldset disabled={isUpdating} className="mt-4 space-y-5 disabled:opacity-60">
        <div role="radiogroup" aria-label="Common changes" className="grid gap-2">
          {scenarios.map(({ id, label }) => (
            <label key={id} className={optionClass}>
              <input
                type="radio"
                name="scenario"
                className="sr-only"
                checked={scenarioId === id}
                onChange={() => {
                  setScenarioId(id)
                  setNote('')
                  setError('')
                }}
              />
              {label}
            </label>
          ))}
        </div>

        <label className="block text-sm font-semibold">
          Or write a short note
          <input
            type="text"
            maxLength={120}
            value={note}
            placeholder="I have finals next month"
            aria-describedby={error ? 'update-error' : undefined}
            onChange={(event) => {
              setNote(event.target.value)
              setScenarioId('')
              setError('')
            }}
            className="mt-2 w-full rounded-lg border border-line px-3 py-2.5 text-base font-normal placeholder:text-muted"
          />
        </label>

        <div role="radiogroup" aria-labelledby="hours-label">
          <p id="hours-label" className="text-sm font-semibold">
            Study hours a week
          </p>
          <div className="mt-2 grid grid-cols-4 gap-2 text-center">
            {HOUR_OPTIONS.map((option) => (
              <label key={option} className={optionClass}>
                <input
                  type="radio"
                  name="hours"
                  className="sr-only"
                  checked={hours === option}
                  onChange={() => {
                    setHours(option)
                    setError('')
                  }}
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <button className="w-full cursor-pointer rounded-lg bg-route px-4 py-3 font-semibold text-white hover:brightness-90 disabled:cursor-wait">
          {isUpdating ? 'Updating your plan...' : 'Update my plan'}
        </button>
      </fieldset>
      <p id="update-error" role="alert" className="mt-3 text-sm font-semibold text-detour empty:hidden">
        {error}
      </p>
    </form>
  )
}

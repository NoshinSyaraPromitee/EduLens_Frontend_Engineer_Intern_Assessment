import { Fragment, useState, type FormEvent } from 'react'
import { HOUR_OPTIONS, MAX_HOURS } from '../data.ts'
import { matchScenario } from '../planner.ts'
import type { Scenario } from '../types.ts'
import OptionRadio from './OptionRadio.tsx'

type Props = {
  scenarios: Scenario[]
  weeklyHours: number
  isUpdating: boolean
  onUpdate: (scenario: Scenario | undefined, hours: number) => void
}

const listTopics = new Intl.ListFormat('en', { type: 'disjunction' })

export default function UpdateForm({ scenarios, weeklyHours, isUpdating, onUpdate }: Props) {
  const [scenarioId, setScenarioId] = useState('')
  const [note, setNote] = useState('')
  const [hoursText, setHoursText] = useState(String(weeklyHours))
  const [isCustom, setIsCustom] = useState(!HOUR_OPTIONS.includes(weeklyHours))
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmedNote = note.trim()
    const hours = Number(hoursText)
    const scenario = trimmedNote
      ? matchScenario(trimmedNote, scenarios)
      : scenarios.find(({ id }) => id === scenarioId)

    if (trimmedNote && !scenario) {
      const topics = listTopics.format(scenarios.map(({ topic }) => topic))
      setError(`We did not understand your note. Try writing about ${topics}.`)
      return
    }
    if (!Number.isInteger(hours) || hours < 1 || hours > MAX_HOURS) {
      setError(`Please type whole study hours from 1 to ${MAX_HOURS}.`)
      return
    }
    if (!scenario && hours === weeklyHours) {
      setError('Please pick a change, write a note or change your study hours.')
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
        <div role="radiogroup" aria-label="Common changes" className="grid gap-1">
          {scenarios.map(({ id, label }, index) => (
            <Fragment key={id}>
              {index > 0 && (
                <span aria-hidden="true" className="text-center text-sm text-muted">
                  or
                </span>
              )}
              <OptionRadio
                name="scenario"
                checked={scenarioId === id}
                onSelect={() => {
                  setScenarioId(id)
                  setNote('')
                  setError('')
                }}
              >
                {label}
              </OptionRadio>
            </Fragment>
          ))}
        </div>

        <label className="block text-sm font-semibold">
          Or write a short note
          <input
            type="text"
            maxLength={120}
            value={note}
            placeholder={`Liking ${scenarios[0].topic}`}
            aria-describedby={error ? 'update-error' : undefined}
            onChange={(event) => {
              setNote(event.target.value)
              setScenarioId('')
              setError('')
            }}
            className="mt-2 w-full rounded-lg border border-line px-3 py-2.5 text-base font-normal placeholder:text-muted"
          />
        </label>

        <div role="group" aria-labelledby="hours-label">
          <p id="hours-label" className="text-sm font-semibold">
            Study hours a week
          </p>
          <div className="mt-2 grid grid-cols-[1fr_1fr_1fr_1.6fr] gap-2 text-center">
            {HOUR_OPTIONS.map((option) => (
              <OptionRadio
                key={option}
                name="hours"
                checked={!isCustom && hoursText === String(option)}
                onSelect={() => {
                  setHoursText(String(option))
                  setIsCustom(false)
                  setError('')
                }}
              >
                {option}
              </OptionRadio>
            ))}
            <input
              type="text"
              inputMode="numeric"
              maxLength={3}
              aria-label="Custom study hours"
              placeholder="Custom"
              value={isCustom ? hoursText : ''}
              onChange={(event) => {
                setHoursText(event.target.value)
                setIsCustom(true)
                setError('')
              }}
              className={`min-w-0 rounded-lg border px-2 text-center text-base font-semibold placeholder:text-sm placeholder:text-ink ${isCustom ? 'border-route bg-route-soft text-route' : 'border-line'}`}
            />
          </div>
        </div>

        <button className="w-full cursor-pointer rounded-lg bg-route px-4 py-3 font-semibold text-white transition-colors enabled:hover:bg-hover disabled:cursor-wait">
          {isUpdating ? 'Changing your plan...' : 'Change my plan'}
        </button>
      </fieldset>
      <p id="update-error" role="alert" className="mt-3 text-sm font-semibold text-detour empty:hidden">
        {error}
      </p>
    </form>
  )
}

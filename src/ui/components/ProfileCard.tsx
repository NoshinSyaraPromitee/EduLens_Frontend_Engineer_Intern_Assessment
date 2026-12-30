import { formatHours } from '../../domain/planner.ts'
import type { Student } from '../../domain/types.ts'

type Props = {
  student: Student
  interests: string[]
  weeklyHours: number
}

export default function ProfileCard({ student, interests, weeklyHours }: Props) {
  const rows = [
    { label: 'Skills', value: student.skills.join(', ') },
    { label: 'Interests', value: interests.join(', ') },
    { label: 'Study time', value: `${formatHours(weeklyHours)} a week` },
  ]

  return (
    <section aria-labelledby="student-name">
      <div className="flex items-center gap-4">
        <img src={`/${student.id}.svg`} alt="" width={72} height={72} className="rounded-full" />
        <div>
          <h1 id="student-name" className="text-2xl font-bold">
            {student.name}
          </h1>
          <p className="text-muted">{student.summary}</p>
        </div>
      </div>
      <p className="mt-4 text-lg font-semibold">Goal: {student.goal}</p>
      <dl className="mt-3 space-y-1.5 text-sm">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex gap-3">
            <dt className="w-20 shrink-0 text-muted">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

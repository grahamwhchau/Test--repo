import type { Exercise } from '@/types'
import { EXERCISE_TYPE_LABELS } from '@/lib/exercises/data'

interface ExerciseHistoryProps {
  exercises: Exercise[]
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function getResponsePreview(exercise: Exercise): string {
  const r = exercise.response as Record<string, unknown>

  if (exercise.type === 'expand-sentence') {
    return (r.expanded as string) || '—'
  }
  if (exercise.type === 'because-sentences') {
    return (r.completion as string) || '—'
  }
  if (exercise.type === 'story-builder') {
    return (r.character as string) || '—'
  }
  if (exercise.type === 'picture-description') {
    const seen = r.things_seen as string[]
    return seen?.[0] || '—'
  }
  if (exercise.type === 'fix-sentence') {
    return (r.corrected as string) || '—'
  }
  return '—'
}

export function ExerciseHistory({ exercises }: ExerciseHistoryProps) {
  if (exercises.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <div className="text-5xl mb-3">📝</div>
        <p className="text-lg">No exercises yet. Let&apos;s get started!</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-5 py-3 text-sm font-semibold text-slate-600">
              Date
            </th>
            <th className="px-5 py-3 text-sm font-semibold text-slate-600">
              Exercise
            </th>
            <th className="px-5 py-3 text-sm font-semibold text-slate-600">
              Response preview
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {exercises.map((exercise) => (
            <tr key={exercise.id} className="bg-white hover:bg-slate-50 transition-colors">
              <td className="px-5 py-4 text-sm text-slate-500 whitespace-nowrap">
                {formatDate(exercise.created_at)}
              </td>
              <td className="px-5 py-4">
                <span className="inline-block bg-sky-100 text-sky-700 text-sm font-semibold px-3 py-1 rounded-full">
                  {EXERCISE_TYPE_LABELS[exercise.type]}
                </span>
              </td>
              <td className="px-5 py-4 text-slate-700 max-w-xs truncate text-sm">
                {getResponsePreview(exercise)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

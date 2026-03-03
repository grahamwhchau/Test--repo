import Link from 'next/link'
import { EXERCISE_TYPE_LABELS } from '@/lib/exercises/data'
import type { ExerciseType } from '@/types'

interface Props {
  params: { childId: string }
  searchParams: {
    type?: string
    streak?: string
    total?: string
    name?: string
  }
}

export default function CompletePage({ params, searchParams }: Props) {
  const type = (searchParams.type as ExerciseType) || 'expand-sentence'
  const streak = Number(searchParams.streak ?? 0)
  const total = Number(searchParams.total ?? 0)
  const name = searchParams.name ?? 'you'
  const exerciseLabel = EXERCISE_TYPE_LABELS[type] ?? 'Exercise'

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-sky-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Success badge */}
        <div className="text-8xl mb-4 animate-bounce">⭐</div>

        <h1 className="text-4xl font-bold text-slate-800 mb-2">
          Well done, {name}!
        </h1>
        <p className="text-slate-500 text-xl mb-8">
          You completed <strong>{exerciseLabel}</strong>
        </p>

        {/* Stats */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-8 flex justify-center gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-500">{streak}</div>
            <div className="text-sm font-semibold text-orange-400 mt-1">
              🔥 Day streak
            </div>
          </div>
          <div className="border-l border-slate-200" />
          <div className="text-center">
            <div className="text-4xl font-bold text-sky-500">{total}</div>
            <div className="text-sm font-semibold text-sky-400 mt-1">
              📝 Total exercises
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href={`/exercise/${params.childId}`}
            className="block bg-sky-500 hover:bg-sky-600 text-white font-bold py-4 rounded-2xl text-xl transition-all active:scale-95 shadow-md"
          >
            Do another exercise
          </Link>
          <Link
            href="/dashboard"
            className="block bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-4 rounded-2xl text-lg transition-all"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}

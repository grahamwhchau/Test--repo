import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { getChild } from '@/app/actions/children'
import { getExercises, getStreak } from '@/app/actions/exercises'
import { PageHeader } from '@/components/ui/PageHeader'
import { ExerciseHistory } from '@/components/dashboard/ExerciseHistory'
import { StreakCard } from '@/components/dashboard/StreakCard'

interface Props {
  params: { id: string }
}

export default async function ChildHistoryPage({ params }: Props) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const [child, exercises, streak] = await Promise.all([
    getChild(params.id),
    getExercises(params.id),
    getStreak(params.id),
  ])

  if (!child) redirect('/dashboard')

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-4xl mx-auto px-4 py-8">
        <PageHeader
          title={`${child.name}'s Progress`}
          subtitle={`${child.level} writer${child.year_group ? ` · ${child.year_group}` : ''}`}
          backHref="/dashboard"
          backLabel="Back to dashboard"
        />

        {/* Streak summary */}
        <div className="mb-8">
          <StreakCard
            currentStreak={streak?.current_streak ?? 0}
            totalExercises={streak?.total_exercises ?? 0}
            childName={child.name}
          />
        </div>

        {/* Action */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-slate-700">
            Writing History
          </h2>
          <Link
            href={`/exercise/${child.id}`}
            className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-5 py-2 rounded-2xl text-base transition-all active:scale-95"
          >
            Start Exercise
          </Link>
        </div>

        <ExerciseHistory exercises={exercises} />
      </main>
    </div>
  )
}

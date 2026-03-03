import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { getChild } from '@/app/actions/children'
import { PageHeader } from '@/components/ui/PageHeader'
import { EXERCISE_CATEGORIES } from '@/lib/exercises/data'

interface Props {
  params: { childId: string }
}

export default async function ExerciseSelectionPage({ params }: Props) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const child = await getChild(params.childId)
  if (!child) redirect('/dashboard')

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-3xl mx-auto px-4 py-8">
        <PageHeader
          title={`What shall we write today, ${child.name}?`}
          subtitle="Choose an exercise to get started."
          backHref="/dashboard"
          backLabel="Back to dashboard"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {EXERCISE_CATEGORIES.map((cat) => (
            <Link
              key={cat.type}
              href={`/exercise/${params.childId}/${cat.type}`}
              className={`block border-2 ${cat.color} ${cat.hoverColor} rounded-3xl p-6 transition-all active:scale-95 hover:shadow-md`}
            >
              <div className="text-4xl mb-3">{cat.emoji}</div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">
                {cat.title}
              </h2>
              <p className="text-slate-600 text-base">{cat.description}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

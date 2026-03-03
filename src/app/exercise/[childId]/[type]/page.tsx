import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getChild } from '@/app/actions/children'
import { ExerciseWrapper } from '@/components/exercises/ExerciseWrapper'
import type { ExerciseType } from '@/types'

const VALID_TYPES: ExerciseType[] = [
  'expand-sentence',
  'because-sentences',
  'story-builder',
  'picture-description',
  'fix-sentence',
]

interface Props {
  params: { childId: string; type: string }
}

export default async function ExercisePage({ params }: Props) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  if (!VALID_TYPES.includes(params.type as ExerciseType)) {
    redirect(`/exercise/${params.childId}`)
  }

  const child = await getChild(params.childId)
  if (!child) redirect('/dashboard')

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-2xl mx-auto px-4 py-8">
        <ExerciseWrapper
          child={child}
          type={params.type as ExerciseType}
        />
      </main>
    </div>
  )
}

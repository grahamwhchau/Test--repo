'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import type { Child, ExerciseType, ExerciseResponse } from '@/types'
import { saveExercise } from '@/app/actions/exercises'
import { ExpandSentence } from './ExpandSentence'
import { BecauseSentences } from './BecauseSentences'
import { StoryBuilder } from './StoryBuilder'
import { PictureDescription } from './PictureDescription'
import { FixSentence } from './FixSentence'

interface ExerciseWrapperProps {
  child: Child
  type: ExerciseType
}

export function ExerciseWrapper({ child, type }: ExerciseWrapperProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [saveError, setSaveError] = useState<string | null>(null)

  function handleComplete(prompt: string, response: ExerciseResponse) {
    setSaveError(null)
    startTransition(async () => {
      const result = await saveExercise({
        childId: child.id,
        type,
        prompt,
        response,
      })

      if (result.error) {
        setSaveError('Something went wrong. Please try again.')
        return
      }

      const params = new URLSearchParams({
        type,
        streak: String(result.streak?.current_streak ?? 0),
        total: String(result.streak?.total_exercises ?? 0),
        name: child.name,
      })
      router.push(`/exercise/${child.id}/complete?${params}`)
    })
  }

  const sharedProps = {
    child,
    onComplete: handleComplete,
    saving: isPending,
  }

  return (
    <div>
      {saveError && (
        <div className="mb-4 bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl text-base">
          {saveError}
        </div>
      )}

      {type === 'expand-sentence' && <ExpandSentence {...sharedProps} />}
      {type === 'because-sentences' && <BecauseSentences {...sharedProps} />}
      {type === 'story-builder' && <StoryBuilder {...sharedProps} />}
      {type === 'picture-description' && (
        <PictureDescription {...sharedProps} />
      )}
      {type === 'fix-sentence' && <FixSentence {...sharedProps} />}
    </div>
  )
}

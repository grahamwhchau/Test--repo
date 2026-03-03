'use server'

import { createClient } from '@/lib/supabase/server'
import {
  calculateNewStreak,
  shouldUpdateLastDate,
  getTodayUTC,
} from '@/lib/streak'
import type { ExerciseType, ExerciseResponse, Exercise } from '@/types'

interface SaveExerciseParams {
  childId: string
  type: ExerciseType
  prompt: string
  response: ExerciseResponse
}

interface SaveExerciseResult {
  success?: boolean
  error?: string
  streak?: {
    current_streak: number
    total_exercises: number
  }
}

export async function saveExercise({
  childId,
  type,
  prompt,
  response,
}: SaveExerciseParams): Promise<SaveExerciseResult> {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  // Verify the child belongs to this user
  const { data: child } = await supabase
    .from('children')
    .select('id')
    .eq('id', childId)
    .eq('user_id', user.id)
    .single()

  if (!child) return { error: 'Child not found' }

  // Save the exercise
  const { error: exerciseError } = await supabase.from('exercises').insert({
    child_id: childId,
    type,
    prompt,
    response,
    completed: true,
  })

  if (exerciseError) return { error: exerciseError.message }

  // Update the streak
  const today = getTodayUTC()

  const { data: streakData } = await supabase
    .from('streaks')
    .select('*')
    .eq('child_id', childId)
    .single()

  if (!streakData) {
    // Create streak record if it doesn't exist (safety net)
    await supabase.from('streaks').insert({
      child_id: childId,
      current_streak: 1,
      total_exercises: 1,
      last_completed_date: today,
    })
    return { success: true, streak: { current_streak: 1, total_exercises: 1 } }
  }

  const newStreak = calculateNewStreak(
    streakData.current_streak,
    streakData.last_completed_date,
    today
  )

  const newTotal = streakData.total_exercises + 1
  const updateDate = shouldUpdateLastDate(streakData.last_completed_date, today)

  await supabase
    .from('streaks')
    .update({
      current_streak: newStreak,
      total_exercises: newTotal,
      ...(updateDate ? { last_completed_date: today } : {}),
    })
    .eq('child_id', childId)

  return {
    success: true,
    streak: { current_streak: newStreak, total_exercises: newTotal },
  }
}

export async function getExercises(childId: string): Promise<Exercise[]> {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return []

  const { data } = await supabase
    .from('exercises')
    .select('*')
    .eq('child_id', childId)
    .order('created_at', { ascending: false })

  return (data as Exercise[]) ?? []
}

export async function getStreak(childId: string) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data } = await supabase
    .from('streaks')
    .select('*')
    .eq('child_id', childId)
    .single()

  return data
}

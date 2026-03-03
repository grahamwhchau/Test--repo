'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import type { Child } from '@/types'

export async function getChildren(): Promise<Child[]> {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return []

  const { data } = await supabase
    .from('children')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true })

  return data ?? []
}

export async function getChild(id: string): Promise<Child | null> {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data } = await supabase
    .from('children')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  return data ?? null
}

export async function createChild(
  formData: FormData
): Promise<{ error?: string } | void> {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  // Enforce maximum of 3 children per parent
  const { count } = await supabase
    .from('children')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id)

  if ((count ?? 0) >= 3) {
    return { error: 'You can have a maximum of 3 child profiles.' }
  }

  const name = (formData.get('name') as string)?.trim()
  const age = formData.get('age') ? Number(formData.get('age')) : null
  const year_group = (formData.get('year_group') as string) || null
  const level =
    (formData.get('level') as Child['level']) || 'Beginner'

  if (!name) return { error: 'Please enter a name.' }

  const { data: child, error } = await supabase
    .from('children')
    .insert({ user_id: user.id, name, age, year_group, level })
    .select()
    .single()

  if (error) return { error: error.message }

  // Create initial streak record
  await supabase.from('streaks').insert({
    child_id: child.id,
    current_streak: 0,
    total_exercises: 0,
    last_completed_date: null,
  })

  redirect('/dashboard')
}

export async function updateChild(
  id: string,
  formData: FormData
): Promise<{ error?: string } | void> {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  const name = (formData.get('name') as string)?.trim()
  const age = formData.get('age') ? Number(formData.get('age')) : null
  const year_group = (formData.get('year_group') as string) || null
  const level = formData.get('level') as Child['level']

  if (!name) return { error: 'Please enter a name.' }

  const { error } = await supabase
    .from('children')
    .update({ name, age, year_group, level })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: error.message }

  redirect('/dashboard')
}

export interface Child {
  id: string
  user_id: string
  name: string
  age: number | null
  year_group: string | null
  level: 'Beginner' | 'Developing' | 'Secure'
  created_at: string
}

export interface Exercise {
  id: string
  child_id: string
  type: ExerciseType
  prompt: string
  response: ExerciseResponse
  completed: boolean
  created_at: string
}

export type ExerciseType =
  | 'expand-sentence'
  | 'because-sentences'
  | 'story-builder'
  | 'picture-description'
  | 'fix-sentence'

export interface Streak {
  id: string
  child_id: string
  current_streak: number
  total_exercises: number
  last_completed_date: string | null
  created_at: string
}

export interface ExpandSentenceResponse {
  original: string
  expanded: string
  checklist: {
    adjective: boolean
    adverb: boolean
    where: boolean
    why: boolean
  }
}

export interface BecauseSentenceResponse {
  prompt: string
  completion: string
}

export interface StoryBuilderResponse {
  character: string
  setting: string
  problem: string
  action: string
  ending: string
}

export interface PictureDescriptionResponse {
  imageUrl: string
  things_seen: string[]
  things_happening: string[]
  question: string
}

export interface FixSentenceResponse {
  original: string
  corrected: string
}

export type ExerciseResponse =
  | ExpandSentenceResponse
  | BecauseSentenceResponse
  | StoryBuilderResponse
  | PictureDescriptionResponse
  | FixSentenceResponse

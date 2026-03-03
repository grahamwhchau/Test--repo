import { ExerciseType } from '@/types'

export interface ExpandContent {
  sentence: string
}

export interface PictureContent {
  imageUrl: string
  altText: string
}

export interface FixContent {
  incorrect: string
}

export interface ExerciseCategory {
  type: ExerciseType
  title: string
  description: string
  emoji: string
  color: string
  hoverColor: string
}

export const EXERCISE_CATEGORIES: ExerciseCategory[] = [
  {
    type: 'expand-sentence',
    title: 'Expand the Sentence',
    description: 'Make a short sentence bigger and better!',
    emoji: '✏️',
    color: 'bg-sky-50 border-sky-200',
    hoverColor: 'hover:bg-sky-100',
  },
  {
    type: 'because-sentences',
    title: 'Because Sentences',
    description: 'Finish the sentence with your own reason!',
    emoji: '💭',
    color: 'bg-purple-50 border-purple-200',
    hoverColor: 'hover:bg-purple-100',
  },
  {
    type: 'story-builder',
    title: '5-Sentence Story',
    description: 'Build your own story step by step!',
    emoji: '📖',
    color: 'bg-amber-50 border-amber-200',
    hoverColor: 'hover:bg-amber-100',
  },
  {
    type: 'picture-description',
    title: 'Picture Description',
    description: 'Look at the picture and describe what you see!',
    emoji: '🖼️',
    color: 'bg-green-50 border-green-200',
    hoverColor: 'hover:bg-green-100',
  },
  {
    type: 'fix-sentence',
    title: 'Fix the Sentence',
    description: 'Find the mistakes and write it correctly!',
    emoji: '🔧',
    color: 'bg-rose-50 border-rose-200',
    hoverColor: 'hover:bg-rose-100',
  },
]

export const EXPAND_SENTENCES: ExpandContent[] = [
  { sentence: 'The dog ran.' },
  { sentence: 'The girl smiled.' },
  { sentence: 'The cat jumped.' },
  { sentence: 'The boy ate.' },
  { sentence: 'The bird flew.' },
  { sentence: 'The sun shone.' },
  { sentence: 'The rain fell.' },
  { sentence: 'The children played.' },
  { sentence: 'The horse galloped.' },
  { sentence: 'The fish swam.' },
]

export const BECAUSE_PROMPTS: string[] = [
  'I was excited because ______.',
  'I felt happy because ______.',
  'I was surprised because ______.',
  'I felt sad because ______.',
  'I was nervous because ______.',
  'I was proud because ______.',
  'I felt angry because ______.',
  'I was confused because ______.',
  'I felt scared because ______.',
  'I was delighted because ______.',
]

export const PICTURE_PROMPTS: PictureContent[] = [
  {
    imageUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    altText: 'A beautiful sandy beach with blue waves',
  },
  {
    imageUrl:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80',
    altText: 'A sunlit forest path with tall trees',
  },
  {
    imageUrl:
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80',
    altText: 'A fluffy cat sitting peacefully',
  },
  {
    imageUrl:
      'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80',
    altText: 'Farm animals in a green field',
  },
  {
    imageUrl:
      'https://images.unsplash.com/photo-1526976668912-1a811878dd37?w=800&q=80',
    altText: 'A colourful garden with flowers',
  },
]

export const FIX_SENTENCES: FixContent[] = [
  { incorrect: 'the cat sat on mat.' },
  { incorrect: 'i went to shop yesterday.' },
  { incorrect: 'she runned very fast.' },
  { incorrect: 'they was happy yesterday.' },
  { incorrect: 'my dog dont like cats.' },
  { incorrect: 'the childrens played outside.' },
  { incorrect: 'he goed to school early.' },
  { incorrect: 'we seen a big rainbow.' },
  { incorrect: 'the sun shine brightly today.' },
  { incorrect: 'me and my friend goes to the park.' },
]

export function getRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export const EXERCISE_TYPE_LABELS: Record<ExerciseType, string> = {
  'expand-sentence': 'Expand the Sentence',
  'because-sentences': 'Because Sentences',
  'story-builder': '5-Sentence Story',
  'picture-description': 'Picture Description',
  'fix-sentence': 'Fix the Sentence',
}

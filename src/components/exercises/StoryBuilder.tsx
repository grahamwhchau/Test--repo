'use client'

import { useState } from 'react'
import type { Child, StoryBuilderResponse } from '@/types'
import { PageHeader } from '@/components/ui/PageHeader'

interface Props {
  child: Child
  onComplete: (prompt: string, response: StoryBuilderResponse) => void
  saving: boolean
}

interface StoryField {
  key: keyof StoryBuilderResponse
  number: number
  question: string
  placeholder: string
  emoji: string
}

const STORY_FIELDS: StoryField[] = [
  {
    key: 'character',
    number: 1,
    question: 'Who is the character?',
    placeholder: 'e.g. A brave little fox called Finn…',
    emoji: '🦊',
  },
  {
    key: 'setting',
    number: 2,
    question: 'Where are they?',
    placeholder: 'e.g. Deep in a magical forest…',
    emoji: '🌲',
  },
  {
    key: 'problem',
    number: 3,
    question: 'What problem happens?',
    placeholder: 'e.g. Suddenly, the path disappeared…',
    emoji: '😮',
  },
  {
    key: 'action',
    number: 4,
    question: 'What do they do about it?',
    placeholder: 'e.g. Finn decided to climb the tallest tree…',
    emoji: '💪',
  },
  {
    key: 'ending',
    number: 5,
    question: 'How does it end?',
    placeholder: 'e.g. Finally, he found his way home and…',
    emoji: '🌟',
  },
]

const PROMPT_TEXT =
  'Write a 5-sentence story using the questions below as your guide.'

export function StoryBuilder({ child, onComplete, saving }: Props) {
  const [fields, setFields] = useState<StoryBuilderResponse>({
    character: '',
    setting: '',
    problem: '',
    action: '',
    ending: '',
  })

  function setField(key: keyof StoryBuilderResponse, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }))
  }

  const allFilled = Object.values(fields).every((v) => v.trim().length > 0)

  function handleSubmit() {
    if (!allFilled) return
    onComplete(PROMPT_TEXT, fields)
  }

  return (
    <div>
      <PageHeader
        title="5-Sentence Story"
        subtitle={`Time to be an author, ${child.name}! Write one sentence for each step.`}
        backHref={`/exercise/${child.id}`}
        backLabel="Choose different exercise"
      />

      <div className="space-y-5 mb-8">
        {STORY_FIELDS.map((field) => (
          <div key={field.key} className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
            <label
              htmlFor={`story-${field.key}`}
              className="flex items-center gap-2 text-lg font-bold text-slate-700 mb-3"
            >
              <span className="bg-amber-400 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                {field.number}
              </span>
              <span>{field.emoji}</span>
              <span>{field.question}</span>
            </label>
            <textarea
              id={`story-${field.key}`}
              className="writing-box w-full"
              style={{ minHeight: '5rem' }}
              value={fields[field.key]}
              onChange={(e) => setField(field.key, e.target.value)}
              placeholder={field.placeholder}
            />
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={saving || !allFilled}
        className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-bold text-xl py-5 rounded-2xl transition-all active:scale-95 shadow-md"
      >
        {saving ? 'Saving…' : "I'm done! ✓"}
      </button>

      {!allFilled && (
        <p className="text-center text-slate-400 text-sm mt-3">
          Fill in all five parts to finish your story.
        </p>
      )}
    </div>
  )
}

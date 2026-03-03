'use client'

import { useState, useMemo } from 'react'
import type { Child, BecauseSentenceResponse } from '@/types'
import { BECAUSE_PROMPTS, getRandomItem } from '@/lib/exercises/data'
import { WritingBox } from '@/components/ui/WritingBox'
import { PageHeader } from '@/components/ui/PageHeader'

interface Props {
  child: Child
  onComplete: (prompt: string, response: BecauseSentenceResponse) => void
  saving: boolean
}

export function BecauseSentences({ child, onComplete, saving }: Props) {
  const prompt = useMemo(() => getRandomItem(BECAUSE_PROMPTS), [])
  const [completion, setCompletion] = useState('')

  // The prompt has ______. at the end — display it cleanly
  const displayPrompt = prompt.replace('______.', '')

  function handleSubmit() {
    if (!completion.trim()) return
    onComplete(prompt, {
      prompt,
      completion: completion.trim(),
    })
  }

  return (
    <div>
      <PageHeader
        title="Because Sentences"
        subtitle={`Hi ${child.name}! Finish this sentence in your own words.`}
        backHref={`/exercise/${child.id}`}
        backLabel="Choose different exercise"
      />

      {/* Sentence starter */}
      <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-5 mb-6">
        <p className="text-sm font-semibold text-purple-500 uppercase tracking-wide mb-1">
          Sentence to finish
        </p>
        <p className="text-2xl font-bold text-slate-800">
          {displayPrompt}
          <span className="text-purple-400">because…</span>
        </p>
      </div>

      {/* Hint */}
      <div className="bg-slate-50 rounded-xl px-4 py-3 mb-5 text-slate-500 text-base">
        💡 Try to give a really interesting reason. Use your imagination!
      </div>

      {/* Writing area */}
      <div className="mb-8">
        <WritingBox
          label="Finish the sentence:"
          value={completion}
          onChange={setCompletion}
          placeholder="…because…"
          minRows={4}
          id="completion"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={saving || !completion.trim()}
        className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-bold text-xl py-5 rounded-2xl transition-all active:scale-95 shadow-md"
      >
        {saving ? 'Saving…' : "I'm done! ✓"}
      </button>
    </div>
  )
}

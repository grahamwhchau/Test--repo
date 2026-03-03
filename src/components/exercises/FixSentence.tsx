'use client'

import { useState, useMemo } from 'react'
import type { Child, FixSentenceResponse } from '@/types'
import { FIX_SENTENCES, getRandomItem } from '@/lib/exercises/data'
import { WritingBox } from '@/components/ui/WritingBox'
import { PageHeader } from '@/components/ui/PageHeader'

interface Props {
  child: Child
  onComplete: (prompt: string, response: FixSentenceResponse) => void
  saving: boolean
}

export function FixSentence({ child, onComplete, saving }: Props) {
  const prompt = useMemo(() => getRandomItem(FIX_SENTENCES), [])
  const [corrected, setCorrected] = useState('')

  function handleSubmit() {
    if (!corrected.trim()) return
    onComplete(prompt.incorrect, {
      original: prompt.incorrect,
      corrected: corrected.trim(),
    })
  }

  return (
    <div>
      <PageHeader
        title="Fix the Sentence"
        subtitle={`Can you spot the mistakes, ${child.name}? Rewrite the sentence correctly.`}
        backHref={`/exercise/${child.id}`}
        backLabel="Choose different exercise"
      />

      {/* Incorrect sentence */}
      <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-5 mb-4">
        <p className="text-sm font-semibold text-rose-400 uppercase tracking-wide mb-1">
          Sentence to fix
        </p>
        <p className="text-2xl font-bold text-slate-800 font-mono">
          {prompt.incorrect}
        </p>
      </div>

      {/* Hints */}
      <div className="bg-slate-50 rounded-xl px-4 py-3 mb-6 text-slate-500 text-base">
        💡 Look for: capital letters, full stops, spellings, and missing words.
      </div>

      {/* Writing area */}
      <div className="mb-8">
        <WritingBox
          label="Write the corrected sentence:"
          value={corrected}
          onChange={setCorrected}
          placeholder="The corrected sentence is…"
          minRows={4}
          id="corrected"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={saving || !corrected.trim()}
        className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-bold text-xl py-5 rounded-2xl transition-all active:scale-95 shadow-md"
      >
        {saving ? 'Saving…' : "I'm done! ✓"}
      </button>
    </div>
  )
}

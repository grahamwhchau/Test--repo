'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import type { Child, ExpandSentenceResponse } from '@/types'
import { EXPAND_SENTENCES, getRandomItem } from '@/lib/exercises/data'
import { WritingBox } from '@/components/ui/WritingBox'
import { PageHeader } from '@/components/ui/PageHeader'

interface Props {
  child: Child
  onComplete: (prompt: string, response: ExpandSentenceResponse) => void
  saving: boolean
}

interface CheckItem {
  key: keyof ExpandSentenceResponse['checklist']
  label: string
  hint: string
}

const CHECKLIST_ITEMS: CheckItem[] = [
  { key: 'adjective', label: 'Added an adjective?', hint: 'e.g. big, fluffy, shiny' },
  { key: 'adverb', label: 'Added an adverb?', hint: 'e.g. quickly, quietly, slowly' },
  { key: 'where', label: 'Added where?', hint: 'e.g. in the garden, at school' },
  { key: 'why', label: 'Added why?', hint: 'e.g. because she was happy' },
]

export function ExpandSentence({ child, onComplete, saving }: Props) {
  const prompt = useMemo(() => getRandomItem(EXPAND_SENTENCES), [])
  const [expanded, setExpanded] = useState('')
  const [checklist, setChecklist] = useState({
    adjective: false,
    adverb: false,
    where: false,
    why: false,
  })

  function toggleCheck(key: keyof typeof checklist) {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function handleSubmit() {
    if (!expanded.trim()) return
    onComplete(prompt.sentence, {
      original: prompt.sentence,
      expanded: expanded.trim(),
      checklist,
    })
  }

  return (
    <div>
      <PageHeader
        title="Expand the Sentence"
        subtitle={`Hi ${child.name}! Make this sentence bigger and better.`}
        backHref={`/exercise/${child.id}`}
        backLabel="Choose different exercise"
      />

      {/* Original sentence */}
      <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-5 mb-6">
        <p className="text-sm font-semibold text-sky-500 uppercase tracking-wide mb-1">
          Starting sentence
        </p>
        <p className="text-2xl font-bold text-slate-800">{prompt.sentence}</p>
      </div>

      {/* Writing area */}
      <div className="mb-6">
        <WritingBox
          label="Your expanded sentence:"
          value={expanded}
          onChange={setExpanded}
          placeholder="The big fluffy dog ran quickly through the park because he wanted to play…"
          minRows={5}
          id="expanded"
        />
      </div>

      {/* Self-assessment checklist */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
        <p className="font-bold text-slate-700 mb-3 text-lg">
          Have a look at your sentence. Tick what you added:
        </p>
        <div className="space-y-3">
          {CHECKLIST_ITEMS.map((item) => (
            <label
              key={item.key}
              className="flex items-start gap-3 cursor-pointer group"
            >
              <div className="mt-0.5 flex-shrink-0">
                <input
                  type="checkbox"
                  checked={checklist[item.key]}
                  onChange={() => toggleCheck(item.key)}
                  className="w-6 h-6 rounded-lg accent-sky-500 cursor-pointer"
                />
              </div>
              <div>
                <span className="text-base font-semibold text-slate-700">
                  {item.label}
                </span>
                <span className="text-sm text-slate-400 ml-2">
                  {item.hint}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={saving || !expanded.trim()}
        className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-bold text-xl py-5 rounded-2xl transition-all active:scale-95 shadow-md"
      >
        {saving ? 'Saving…' : "I'm done! ✓"}
      </button>
    </div>
  )
}

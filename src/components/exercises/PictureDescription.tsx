'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import type { Child, PictureDescriptionResponse } from '@/types'
import { PICTURE_PROMPTS, getRandomItem } from '@/lib/exercises/data'
import { PageHeader } from '@/components/ui/PageHeader'

interface Props {
  child: Child
  onComplete: (prompt: string, response: PictureDescriptionResponse) => void
  saving: boolean
}

export function PictureDescription({ child, onComplete, saving }: Props) {
  const picture = useMemo(() => getRandomItem(PICTURE_PROMPTS), [])

  const [thingsSeen, setThingsSeen] = useState(['', '', ''])
  const [thingsHappening, setThingsHappening] = useState(['', ''])
  const [question, setQuestion] = useState('')

  function setThingSeen(index: number, value: string) {
    setThingsSeen((prev) => prev.map((v, i) => (i === index ? value : v)))
  }

  function setThingHappening(index: number, value: string) {
    setThingsHappening((prev) => prev.map((v, i) => (i === index ? value : v)))
  }

  const allFilled =
    thingsSeen.every((v) => v.trim()) &&
    thingsHappening.every((v) => v.trim()) &&
    question.trim()

  function handleSubmit() {
    if (!allFilled) return
    onComplete(`Picture: ${picture.altText}`, {
      imageUrl: picture.imageUrl,
      things_seen: thingsSeen.map((v) => v.trim()),
      things_happening: thingsHappening.map((v) => v.trim()),
      question: question.trim(),
    })
  }

  return (
    <div>
      <PageHeader
        title="Picture Description"
        subtitle={`Look carefully at the picture, ${child.name}!`}
        backHref={`/exercise/${child.id}`}
        backLabel="Choose different exercise"
      />

      {/* Image */}
      <div className="rounded-2xl overflow-hidden border-2 border-green-200 mb-6 aspect-video relative bg-slate-200">
        <Image
          src={picture.imageUrl}
          alt={picture.altText}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 672px) 100vw, 672px"
        />
      </div>

      <div className="space-y-6 mb-8">
        {/* 3 things you see */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
          <p className="text-lg font-bold text-slate-700 mb-3">
            👀 3 things you can see:
          </p>
          <div className="space-y-3">
            {thingsSeen.map((val, i) => (
              <input
                key={i}
                type="text"
                className="input-field"
                value={val}
                onChange={(e) => setThingSeen(i, e.target.value)}
                placeholder={`Thing ${i + 1}…`}
                aria-label={`Thing you see ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* 2 things happening */}
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5">
          <p className="text-lg font-bold text-slate-700 mb-3">
            🎬 2 things happening:
          </p>
          <div className="space-y-3">
            {thingsHappening.map((val, i) => (
              <input
                key={i}
                type="text"
                className="input-field"
                value={val}
                onChange={(e) => setThingHappening(i, e.target.value)}
                placeholder={`Something happening ${i + 1}…`}
                aria-label={`Thing happening ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* 1 question */}
        <div className="bg-purple-50 border border-purple-200 rounded-2xl p-5">
          <p className="text-lg font-bold text-slate-700 mb-3">
            ❓ 1 question you have about the picture:
          </p>
          <input
            type="text"
            className="input-field"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="I wonder…?"
            aria-label="Your question about the picture"
          />
        </div>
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
          Fill in all the boxes to finish.
        </p>
      )}
    </div>
  )
}

'use client'

import { useState, useTransition } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { createChild } from '@/app/actions/children'

const YEAR_GROUPS = [
  'Year 1',
  'Year 2',
  'Year 3',
  'Year 4',
  'Year 5',
  'Year 6',
]

export default function NewChildPage() {
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    const formData = new FormData(event.currentTarget)

    startTransition(async () => {
      const result = await createChild(formData)
      if (result?.error) {
        setError(result.error)
      }
    })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-lg mx-auto px-4 py-8">
        <PageHeader
          title="Add Child Profile"
          subtitle="Create a writing profile for your child."
          backHref="/dashboard"
          backLabel="Back to dashboard"
        />

        <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-base font-semibold text-slate-700 mb-1"
              >
                Child&apos;s name <span className="text-red-400">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="input-field"
                placeholder="e.g. Jake"
              />
            </div>

            <div>
              <label
                htmlFor="age"
                className="block text-base font-semibold text-slate-700 mb-1"
              >
                Age
              </label>
              <input
                id="age"
                name="age"
                type="number"
                min={5}
                max={12}
                className="input-field"
                placeholder="e.g. 7"
              />
            </div>

            <div>
              <label
                htmlFor="year_group"
                className="block text-base font-semibold text-slate-700 mb-1"
              >
                Year group (optional)
              </label>
              <select
                id="year_group"
                name="year_group"
                className="input-field bg-white"
                defaultValue=""
              >
                <option value="">— Select year group —</option>
                {YEAR_GROUPS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <fieldset>
                <legend className="block text-base font-semibold text-slate-700 mb-2">
                  Writing level
                </legend>
                <div className="grid grid-cols-3 gap-3">
                  {(['Beginner', 'Developing', 'Secure'] as const).map(
                    (level) => (
                      <label
                        key={level}
                        className="relative cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="level"
                          value={level}
                          defaultChecked={level === 'Beginner'}
                          className="sr-only peer"
                        />
                        <div className="border-2 border-slate-200 peer-checked:border-sky-500 peer-checked:bg-sky-50 rounded-2xl p-3 text-center transition-colors">
                          <div className="font-semibold text-slate-700 text-sm">
                            {level}
                          </div>
                        </div>
                      </label>
                    )
                  )}
                </div>
              </fieldset>
            </div>

            {error && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl text-base">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white font-bold text-xl py-4 rounded-2xl transition-all active:scale-95 shadow-md"
            >
              {isPending ? 'Creating…' : 'Create Profile'}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}

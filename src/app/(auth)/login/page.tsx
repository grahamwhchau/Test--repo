'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { login } from '@/app/actions/auth'

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    const formData = new FormData(event.currentTarget)

    startTransition(async () => {
      const result = await login(formData)
      if (result?.error) {
        setError(result.error)
      }
    })
  }

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">✏️</div>
        <h1 className="text-3xl font-bold text-slate-800">Writing Practice</h1>
        <p className="text-slate-500 mt-2 text-lg">
          Sign in to your parent account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="block text-base font-semibold text-slate-700 mb-1"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            autoComplete="email"
            className="input-field"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-base font-semibold text-slate-700 mb-1"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            required
            autoComplete="current-password"
            className="input-field"
            placeholder="••••••••"
          />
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
          {isPending ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      <p className="text-center text-slate-600 mt-6 text-base">
        Don&apos;t have an account?{' '}
        <Link
          href="/register"
          className="text-sky-600 font-semibold hover:underline"
        >
          Create one free
        </Link>
      </p>
    </div>
  )
}

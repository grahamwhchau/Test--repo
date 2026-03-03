import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { getChildren } from '@/app/actions/children'
import { getStreak } from '@/app/actions/exercises'
import { PageHeader } from '@/components/ui/PageHeader'
import { logout } from '@/app/actions/auth'

export default async function DashboardPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const children = await getChildren()

  // Fetch streaks for all children in parallel
  const streaks = await Promise.all(
    children.map((child) => getStreak(child.id))
  )
  const streakMap = Object.fromEntries(
    children.map((child, i) => [child.id, streaks[i]])
  )

  const levelColours: Record<string, string> = {
    Beginner: 'bg-green-100 text-green-700',
    Developing: 'bg-amber-100 text-amber-700',
    Secure: 'bg-purple-100 text-purple-700',
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top nav */}
      <nav className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✏️</span>
          <span className="font-bold text-xl text-slate-800">
            Writing Practice
          </span>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="text-slate-500 hover:text-slate-700 text-sm font-medium"
          >
            Sign out
          </button>
        </form>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Welcome back!
            </h1>
            <p className="text-slate-500 text-lg mt-1">
              Choose a child to start a writing session.
            </p>
          </div>
          {children.length < 3 && (
            <Link
              href="/dashboard/children/new"
              className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-5 py-3 rounded-2xl text-base transition-all active:scale-95 shadow-sm"
            >
              + Add Child
            </Link>
          )}
        </div>

        {children.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
            <div className="text-6xl mb-4">👋</div>
            <h2 className="text-2xl font-bold text-slate-700 mb-2">
              Create your first child profile
            </h2>
            <p className="text-slate-500 text-lg mb-6">
              Add a child to get started with writing practice.
            </p>
            <Link
              href="/dashboard/children/new"
              className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-4 rounded-2xl text-xl transition-all active:scale-95 shadow-md inline-block"
            >
              Add a Child
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((child) => {
              const streak = streakMap[child.id]
              return (
                <div
                  key={child.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-800">
                        {child.name}
                      </h2>
                      {child.age && (
                        <p className="text-slate-500 text-base">
                          Age {child.age}
                          {child.year_group
                            ? ` · ${child.year_group}`
                            : ''}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${levelColours[child.level]}`}
                    >
                      {child.level}
                    </span>
                  </div>

                  {/* Streak summary */}
                  <div className="flex gap-4 mb-5 text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <span className="text-xl">🔥</span>
                      <span className="font-semibold">
                        {streak?.current_streak ?? 0}
                      </span>
                      <span>day streak</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xl">📝</span>
                      <span className="font-semibold">
                        {streak?.total_exercises ?? 0}
                      </span>
                      <span>total</span>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-col">
                    <Link
                      href={`/exercise/${child.id}`}
                      className="block text-center bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 rounded-2xl text-base transition-all active:scale-95"
                    >
                      Start Writing
                    </Link>
                    <Link
                      href={`/dashboard/children/${child.id}`}
                      className="block text-center bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-3 rounded-2xl text-base transition-all"
                    >
                      View History
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

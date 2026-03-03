interface StreakCardProps {
  currentStreak: number
  totalExercises: number
  childName: string
}

export function StreakCard({
  currentStreak,
  totalExercises,
  childName,
}: StreakCardProps) {
  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 flex gap-6 items-center">
      <div className="text-center">
        <div className="text-4xl font-bold text-orange-500">{currentStreak}</div>
        <div className="text-sm font-semibold text-orange-400 mt-1">
          {currentStreak === 1 ? 'day streak' : 'day streak'}
        </div>
        <div className="text-2xl mt-1">🔥</div>
      </div>
      <div className="border-l border-amber-200 pl-6">
        <div className="text-2xl font-bold text-slate-700">{totalExercises}</div>
        <div className="text-sm font-semibold text-slate-500">
          Total exercises
        </div>
        <p className="text-base text-slate-600 mt-1">
          {currentStreak > 0
            ? `Keep it up, ${childName}!`
            : `Start your streak today, ${childName}!`}
        </p>
      </div>
    </div>
  )
}

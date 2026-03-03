/**
 * Pure streak calculation functions — easy to unit test.
 */

/**
 * Calculate what the new streak should be after completing an exercise today.
 *
 * Rules:
 * - No previous completion → streak = 1
 * - Last completed today → streak unchanged (already counted)
 * - Last completed yesterday → streak + 1
 * - Last completed more than 1 day ago → streak resets to 1
 */
export function calculateNewStreak(
  currentStreak: number,
  lastCompletedDate: string | null,
  today: string // YYYY-MM-DD
): number {
  if (!lastCompletedDate) {
    return 1
  }

  if (lastCompletedDate === today) {
    return currentStreak
  }

  const yesterday = getPreviousDay(today)
  if (lastCompletedDate === yesterday) {
    return currentStreak + 1
  }

  return 1
}

/**
 * Returns true if the streak total_exercises counter should be incremented.
 * We always increment total — even if the user does multiple exercises in one day.
 */
export function shouldIncrementTotal(): boolean {
  return true
}

/**
 * Returns true if the last_completed_date should be updated to today.
 */
export function shouldUpdateLastDate(
  lastCompletedDate: string | null,
  today: string
): boolean {
  return lastCompletedDate !== today
}

/**
 * Get the date string for the day before the given date (YYYY-MM-DD).
 */
export function getPreviousDay(date: string): string {
  const d = new Date(date)
  d.setUTCDate(d.getUTCDate() - 1)
  return d.toISOString().split('T')[0]
}

/**
 * Get today's date as YYYY-MM-DD (UTC).
 */
export function getTodayUTC(): string {
  return new Date().toISOString().split('T')[0]
}

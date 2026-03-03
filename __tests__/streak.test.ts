import {
  calculateNewStreak,
  shouldUpdateLastDate,
  getPreviousDay,
  getTodayUTC,
} from '../src/lib/streak'

describe('getPreviousDay', () => {
  it('returns the previous day', () => {
    expect(getPreviousDay('2024-01-15')).toBe('2024-01-14')
  })

  it('handles month boundaries', () => {
    expect(getPreviousDay('2024-03-01')).toBe('2024-02-29') // 2024 is leap year
    expect(getPreviousDay('2024-01-01')).toBe('2023-12-31')
  })
})

describe('getTodayUTC', () => {
  it('returns a string in YYYY-MM-DD format', () => {
    const today = getTodayUTC()
    expect(today).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

describe('calculateNewStreak', () => {
  const today = '2024-06-15'

  it('returns 1 when there is no previous completion', () => {
    expect(calculateNewStreak(0, null, today)).toBe(1)
    expect(calculateNewStreak(5, null, today)).toBe(1)
  })

  it('keeps the current streak when already completed today', () => {
    expect(calculateNewStreak(5, '2024-06-15', today)).toBe(5)
    expect(calculateNewStreak(1, today, today)).toBe(1)
  })

  it('increments the streak when last completed yesterday', () => {
    expect(calculateNewStreak(5, '2024-06-14', today)).toBe(6)
    expect(calculateNewStreak(1, '2024-06-14', today)).toBe(2)
    expect(calculateNewStreak(0, '2024-06-14', today)).toBe(1)
  })

  it('resets the streak to 1 when a day was missed', () => {
    expect(calculateNewStreak(5, '2024-06-13', today)).toBe(1)
    expect(calculateNewStreak(10, '2024-01-01', today)).toBe(1)
    expect(calculateNewStreak(7, '2024-06-10', today)).toBe(1)
  })

  it('handles streak reset correctly after a long gap', () => {
    expect(calculateNewStreak(100, '2023-01-01', today)).toBe(1)
  })

  it('handles first exercise ever (streak 0, no date)', () => {
    expect(calculateNewStreak(0, null, '2024-01-01')).toBe(1)
  })
})

describe('shouldUpdateLastDate', () => {
  it('returns true when there is no previous completion', () => {
    expect(shouldUpdateLastDate(null, '2024-06-15')).toBe(true)
  })

  it('returns false when last completed today', () => {
    expect(shouldUpdateLastDate('2024-06-15', '2024-06-15')).toBe(false)
  })

  it('returns true when last completed on a different day', () => {
    expect(shouldUpdateLastDate('2024-06-14', '2024-06-15')).toBe(true)
    expect(shouldUpdateLastDate('2024-01-01', '2024-06-15')).toBe(true)
  })
})

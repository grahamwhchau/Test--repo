import {
  getRandomItem,
  EXPAND_SENTENCES,
  BECAUSE_PROMPTS,
  FIX_SENTENCES,
  PICTURE_PROMPTS,
  EXERCISE_CATEGORIES,
  EXERCISE_TYPE_LABELS,
} from '../src/lib/exercises/data'

describe('getRandomItem', () => {
  it('returns an item from the array', () => {
    const result = getRandomItem(EXPAND_SENTENCES)
    expect(EXPAND_SENTENCES).toContain(result)
  })

  it('works with a single-item array', () => {
    const items = [{ sentence: 'Only item.' }]
    expect(getRandomItem(items)).toEqual({ sentence: 'Only item.' })
  })

  it('always returns a defined value', () => {
    for (let i = 0; i < 20; i++) {
      expect(getRandomItem(EXPAND_SENTENCES)).toBeDefined()
    }
  })
})

describe('EXPAND_SENTENCES', () => {
  it('has at least 5 items', () => {
    expect(EXPAND_SENTENCES.length).toBeGreaterThanOrEqual(5)
  })

  it('every item has a non-empty sentence string', () => {
    EXPAND_SENTENCES.forEach((item) => {
      expect(typeof item.sentence).toBe('string')
      expect(item.sentence.length).toBeGreaterThan(0)
    })
  })

  it('every sentence ends with a full stop', () => {
    EXPAND_SENTENCES.forEach((item) => {
      expect(item.sentence).toMatch(/\.$/)
    })
  })
})

describe('BECAUSE_PROMPTS', () => {
  it('has at least 5 items', () => {
    expect(BECAUSE_PROMPTS.length).toBeGreaterThanOrEqual(5)
  })

  it('every item is a non-empty string', () => {
    BECAUSE_PROMPTS.forEach((prompt) => {
      expect(typeof prompt).toBe('string')
      expect(prompt.length).toBeGreaterThan(0)
    })
  })

  it('every prompt contains "because"', () => {
    BECAUSE_PROMPTS.forEach((prompt) => {
      expect(prompt.toLowerCase()).toContain('because')
    })
  })
})

describe('FIX_SENTENCES', () => {
  it('has at least 5 items', () => {
    expect(FIX_SENTENCES.length).toBeGreaterThanOrEqual(5)
  })

  it('every item has an incorrect property that is a string', () => {
    FIX_SENTENCES.forEach((item) => {
      expect(typeof item.incorrect).toBe('string')
      expect(item.incorrect.length).toBeGreaterThan(0)
    })
  })
})

describe('PICTURE_PROMPTS', () => {
  it('has at least 3 items', () => {
    expect(PICTURE_PROMPTS.length).toBeGreaterThanOrEqual(3)
  })

  it('every item has imageUrl and altText', () => {
    PICTURE_PROMPTS.forEach((item) => {
      expect(typeof item.imageUrl).toBe('string')
      expect(item.imageUrl).toMatch(/^https?:\/\//)
      expect(typeof item.altText).toBe('string')
      expect(item.altText.length).toBeGreaterThan(0)
    })
  })
})

describe('EXERCISE_CATEGORIES', () => {
  it('has exactly 5 categories', () => {
    expect(EXERCISE_CATEGORIES).toHaveLength(5)
  })

  it('every category has required fields', () => {
    EXERCISE_CATEGORIES.forEach((cat) => {
      expect(cat.type).toBeDefined()
      expect(cat.title).toBeDefined()
      expect(cat.description).toBeDefined()
      expect(cat.emoji).toBeDefined()
    })
  })

  it('contains all expected exercise types', () => {
    const types = EXERCISE_CATEGORIES.map((c) => c.type)
    expect(types).toContain('expand-sentence')
    expect(types).toContain('because-sentences')
    expect(types).toContain('story-builder')
    expect(types).toContain('picture-description')
    expect(types).toContain('fix-sentence')
  })
})

describe('EXERCISE_TYPE_LABELS', () => {
  it('has a label for every exercise type', () => {
    const types: string[] = [
      'expand-sentence',
      'because-sentences',
      'story-builder',
      'picture-description',
      'fix-sentence',
    ]
    types.forEach((t) => {
      expect(
        EXERCISE_TYPE_LABELS[t as keyof typeof EXERCISE_TYPE_LABELS]
      ).toBeDefined()
    })
  })
})

import { beforeEach, describe, expect, it } from 'vitest'
import { SETTINGS_KEY, loadSettings, saveSettings, type Store } from './store'
import { DEFAULT_SETTINGS, type Settings } from '../logic/types'

function memoryStore(): Store {
  const map = new Map<string, string>()
  return {
    getItem: (key) => (map.has(key) ? (map.get(key) as string) : null),
    setItem: (key, value) => {
      map.set(key, value)
    },
    removeItem: (key) => {
      map.delete(key)
    },
  }
}

let store: Store

beforeEach(() => {
  store = memoryStore()
})

describe('settings persistence', () => {
  it('returns defaults when nothing is stored', () => {
    expect(loadSettings(store)).toEqual(DEFAULT_SETTINGS)
  })

  it('round trips a settings object', () => {
    const settings: Settings = {
      unlocked: true,
      lastCategoryId: 'mass',
      precision: 6,
    }
    saveSettings(settings, store)
    expect(loadSettings(store)).toEqual(settings)
  })

  it('coerces a truthy non boolean unlocked to false', () => {
    store.setItem(SETTINGS_KEY, JSON.stringify({ unlocked: 'yes' }))
    expect(loadSettings(store).unlocked).toBe(false)
  })

  it('falls back to the default category for an unknown id', () => {
    store.setItem(SETTINGS_KEY, JSON.stringify({ lastCategoryId: 'nope' }))
    expect(loadSettings(store).lastCategoryId).toBe(DEFAULT_SETTINGS.lastCategoryId)
  })

  it('keeps a known category id', () => {
    store.setItem(SETTINGS_KEY, JSON.stringify({ lastCategoryId: 'temperature' }))
    expect(loadSettings(store).lastCategoryId).toBe('temperature')
  })

  it('clamps a precision above the maximum', () => {
    store.setItem(SETTINGS_KEY, JSON.stringify({ precision: 99 }))
    expect(loadSettings(store).precision).toBe(8)
  })

  it('clamps a precision below the minimum', () => {
    store.setItem(SETTINGS_KEY, JSON.stringify({ precision: -4 }))
    expect(loadSettings(store).precision).toBe(0)
  })

  it('truncates a fractional precision', () => {
    store.setItem(SETTINGS_KEY, JSON.stringify({ precision: 3.9 }))
    expect(loadSettings(store).precision).toBe(3)
  })

  it('ignores a non numeric precision', () => {
    store.setItem(SETTINGS_KEY, JSON.stringify({ precision: 'four' }))
    expect(loadSettings(store).precision).toBe(DEFAULT_SETTINGS.precision)
  })

  it('recovers from corrupt json', () => {
    store.setItem(SETTINGS_KEY, '{not json')
    expect(loadSettings(store)).toEqual(DEFAULT_SETTINGS)
  })
})

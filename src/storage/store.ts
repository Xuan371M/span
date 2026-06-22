import {
  DEFAULT_SETTINGS,
  MAX_PRECISION,
  MIN_PRECISION,
  type Settings,
} from '../logic/types'
import { findCategory } from '../logic/units'

export const SETTINGS_KEY = 'span.settings'

export type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

function activeStore(store?: Store): Store | null {
  if (store !== undefined) {
    return store
  }

  if (typeof localStorage === 'undefined') {
    return null
  }

  return localStorage
}

function readJson<T>(store: Store, key: string): T | null {
  const raw = store.getItem(key)
  if (raw === null) {
    return null
  }

  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function defaultSettings(): Settings {
  return { ...DEFAULT_SETTINGS }
}

function sanitizePrecision(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_SETTINGS.precision
  }
  const rounded = Math.trunc(value)
  if (rounded < MIN_PRECISION) {
    return MIN_PRECISION
  }
  if (rounded > MAX_PRECISION) {
    return MAX_PRECISION
  }
  return rounded
}

function sanitizeCategoryId(value: unknown): string {
  if (typeof value === 'string' && findCategory(value) !== null) {
    return value
  }
  return DEFAULT_SETTINGS.lastCategoryId
}

function sanitizeSettings(value: Partial<Settings> | null): Settings {
  if (value === null) {
    return defaultSettings()
  }

  return {
    unlocked: value.unlocked === true,
    lastCategoryId: sanitizeCategoryId(value.lastCategoryId),
    precision: sanitizePrecision(value.precision),
  }
}

export function loadSettings(store?: Store): Settings {
  const target = activeStore(store)
  if (target === null) {
    return defaultSettings()
  }

  return sanitizeSettings(readJson<Partial<Settings>>(target, SETTINGS_KEY))
}

export function saveSettings(settings: Settings, store?: Store): void {
  const target = activeStore(store)
  if (target === null) {
    return
  }

  target.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

import { useCallback, useMemo, useState } from 'react'
import { convertAll } from '../logic/convert'
import { CATEGORIES, findCategory, findUnit } from '../logic/units'
import { loadSettings, saveSettings } from '../storage/store'
import { requestPlus, restorePlus, type UnlockResult } from '../purchase/purchase'
import {
  DEFAULT_CATEGORY_ID,
  type Category,
  type ConvertResult,
  type Settings,
} from '../logic/types'

export type ConverterState = {
  ready: boolean
  settings: Settings
  categories: Category[]
  category: Category
  fromUnit: string
  value: string
  numericValue: number
  results: ConvertResult[]
  precision: number
  unlocked: boolean
  setCategory: (categoryId: string) => void
  setFromUnit: (code: string) => void
  setValue: (next: string) => void
  setPrecision: (next: number) => void
  setUnlocked: (next: boolean) => void
  unlockPlus: () => Promise<UnlockResult>
  restorePurchase: () => Promise<UnlockResult>
}

function resolveCategory(categoryId: string): Category {
  return findCategory(categoryId) ?? findCategory(DEFAULT_CATEGORY_ID) ?? CATEGORIES[0]
}

function defaultUnitFor(category: Category): string {
  return category.baseUnit
}

function parseValue(text: string): number {
  if (text.trim() === '') {
    return 0
  }
  const parsed = Number(text)
  return Number.isFinite(parsed) ? parsed : Number.NaN
}

export function useConverter(): ConverterState {
  const [settings, setSettings] = useState<Settings>(() => loadSettings())
  const [categoryId, setCategoryId] = useState<string>(() => resolveCategory(settings.lastCategoryId).id)
  const category = useMemo(() => resolveCategory(categoryId), [categoryId])
  const [fromUnit, setFromUnitState] = useState<string>(() => defaultUnitFor(resolveCategory(categoryId)))
  const [value, setValueState] = useState<string>('1')

  const persist = useCallback((next: Settings) => {
    setSettings(next)
    saveSettings(next)
  }, [])

  const setCategory = useCallback(
    (nextId: string) => {
      const next = resolveCategory(nextId)
      setCategoryId(next.id)
      setFromUnitState(defaultUnitFor(next))
      persist({ ...settings, lastCategoryId: next.id })
    },
    [persist, settings],
  )

  const setFromUnit = useCallback(
    (code: string) => {
      if (findUnit(category, code) === null) {
        return
      }
      setFromUnitState(code)
    },
    [category],
  )

  const setValue = useCallback((next: string) => {
    setValueState(next)
  }, [])

  const setPrecision = useCallback(
    (next: number) => {
      persist({ ...settings, precision: next })
    },
    [persist, settings],
  )

  const setUnlocked = useCallback(
    (next: boolean) => {
      persist({ ...settings, unlocked: next })
    },
    [persist, settings],
  )

  const unlockPlus = useCallback(async (): Promise<UnlockResult> => {
    const result = await requestPlus()
    if (result === 'granted') {
      persist({ ...settings, unlocked: true })
    }
    return result
  }, [persist, settings])

  const restorePurchase = useCallback(async (): Promise<UnlockResult> => {
    const result = await restorePlus()
    if (result === 'granted') {
      persist({ ...settings, unlocked: true })
    }
    return result
  }, [persist, settings])

  const activeFromUnit = useMemo(
    () => (findUnit(category, fromUnit) !== null ? fromUnit : defaultUnitFor(category)),
    [category, fromUnit],
  )

  const numericValue = useMemo(() => parseValue(value), [value])

  const results = useMemo(
    () => convertAll(numericValue, category, activeFromUnit),
    [numericValue, category, activeFromUnit],
  )

  return {
    ready: true,
    settings,
    categories: CATEGORIES,
    category,
    fromUnit: activeFromUnit,
    value,
    numericValue,
    results,
    precision: settings.precision,
    unlocked: settings.unlocked,
    setCategory,
    setFromUnit,
    setValue,
    setPrecision,
    setUnlocked,
    unlockPlus,
    restorePurchase,
  }
}

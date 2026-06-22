export type Unit = {
  code: string
  name: string
  factorToBase: number
  inverse?: boolean
}

export type Category = {
  id: string
  name: string
  baseUnit: string
  kind: 'linear' | 'temperature'
  units: Unit[]
}

export type ConvertResult = {
  code: string
  name: string
  value: number
}

export type Settings = {
  unlocked: boolean
  lastCategoryId: string
  precision: number
}

export const MIN_PRECISION = 0

export const MAX_PRECISION = 8

export const DEFAULT_PRECISION = 4

export const DEFAULT_CATEGORY_ID = 'length'

export const DEFAULT_SETTINGS: Settings = {
  unlocked: false,
  lastCategoryId: DEFAULT_CATEGORY_ID,
  precision: DEFAULT_PRECISION,
}

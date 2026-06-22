import { type Category, type ConvertResult, type Unit } from './types'
import { findUnit } from './units'

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function toCelsius(value: number, code: string): number {
  if (code === 'F') {
    return ((value - 32) * 5) / 9
  }
  if (code === 'K') {
    return value - 273.15
  }
  return value
}

function fromCelsius(value: number, code: string): number {
  if (code === 'F') {
    return (value * 9) / 5 + 32
  }
  if (code === 'K') {
    return value + 273.15
  }
  return value
}

function convertTemperature(value: number, from: string, to: string): number {
  if (from === to) {
    return value
  }
  return fromCelsius(toCelsius(value, from), to)
}

function toBase(value: number, unit: Unit): number {
  if (unit.inverse === true) {
    if (value === 0) {
      return Number.POSITIVE_INFINITY
    }
    return unit.factorToBase / value
  }
  return value * unit.factorToBase
}

function fromBase(base: number, unit: Unit): number {
  if (unit.inverse === true) {
    if (base === 0) {
      return Number.POSITIVE_INFINITY
    }
    return unit.factorToBase / base
  }
  return base / unit.factorToBase
}

export function convertWithin(value: number, category: Category, from: Unit, to: Unit): number {
  if (!isFiniteNumber(value)) {
    return Number.NaN
  }
  if (category.kind === 'temperature') {
    return convertTemperature(value, from.code, to.code)
  }
  if (from.code === to.code) {
    return value
  }
  return fromBase(toBase(value, from), to)
}

export function convert(value: number, category: Category, fromCode: string, toCode: string): number {
  const from = findUnit(category, fromCode)
  const to = findUnit(category, toCode)
  if (from === null || to === null) {
    return Number.NaN
  }
  return convertWithin(value, category, from, to)
}

export function convertAll(value: number, category: Category, fromCode: string): ConvertResult[] {
  const from = findUnit(category, fromCode)
  if (from === null) {
    return category.units.map((unit) => ({ code: unit.code, name: unit.name, value: Number.NaN }))
  }
  return category.units.map((unit) => ({
    code: unit.code,
    name: unit.name,
    value: convertWithin(value, category, from, unit),
  }))
}

export function formatValue(value: number, precision: number): string {
  if (!isFiniteNumber(value)) {
    return '-'
  }

  const safePrecision = Math.min(8, Math.max(0, Math.trunc(precision)))

  if (value === 0) {
    return '0'
  }

  const magnitude = Math.abs(value)

  if (magnitude < 1e-6 || magnitude >= 1e15) {
    return value.toExponential(safePrecision)
  }

  const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: safePrecision,
    useGrouping: true,
  })

  return formatter.format(value)
}

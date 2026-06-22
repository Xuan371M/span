export type ScrubberConfig = {
  valuePerMinor: number
  pxPerMinor: number
  ticksPerMajor: number
  minValue: number
  maxValue: number
}

export type ScrubberTick = {
  value: number
  offset: number
  major: boolean
}

export const DEFAULT_SCRUBBER_CONFIG: ScrubberConfig = {
  valuePerMinor: 0.1,
  pxPerMinor: 14,
  ticksPerMajor: 10,
  minValue: 0,
  maxValue: 10000,
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

export function clampValue(value: number, config: ScrubberConfig): number {
  if (!isFiniteNumber(value)) {
    return config.minValue
  }
  if (value < config.minValue) {
    return config.minValue
  }
  if (value > config.maxValue) {
    return config.maxValue
  }
  return value
}

export function pxPerValue(config: ScrubberConfig): number {
  return config.pxPerMinor / config.valuePerMinor
}

export function valueToOffset(value: number, config: ScrubberConfig): number {
  const clamped = clampValue(value, config)
  return (clamped - config.minValue) * pxPerValue(config)
}

export function offsetToValue(offset: number, config: ScrubberConfig): number {
  const raw = config.minValue + offset / pxPerValue(config)
  return clampValue(raw, config)
}

export function snapValue(value: number, config: ScrubberConfig): number {
  const clamped = clampValue(value, config)
  const steps = Math.round((clamped - config.minValue) / config.valuePerMinor)
  const snapped = config.minValue + steps * config.valuePerMinor
  const decimals = decimalsFor(config.valuePerMinor)
  const rounded = roundTo(snapped, decimals)
  return clampValue(rounded, config)
}

export function snapOffsetToValue(offset: number, config: ScrubberConfig): number {
  return snapValue(offsetToValue(offset, config), config)
}

export function nudgeValue(value: number, steps: number, config: ScrubberConfig): number {
  const base = snapValue(value, config)
  const next = base + steps * config.valuePerMinor
  return snapValue(next, config)
}

export function visibleTicks(
  centerValue: number,
  viewportPx: number,
  config: ScrubberConfig,
): ScrubberTick[] {
  if (!isFiniteNumber(viewportPx) || viewportPx <= 0) {
    return []
  }
  const half = viewportPx / 2
  const center = clampValue(centerValue, config)
  const span = half / pxPerValue(config)
  const lowValue = clampValue(center - span, config)
  const highValue = clampValue(center + span, config)
  const firstStep = Math.floor((lowValue - config.minValue) / config.valuePerMinor)
  const lastStep = Math.ceil((highValue - config.minValue) / config.valuePerMinor)
  const decimals = decimalsFor(config.valuePerMinor)
  const ticks: ScrubberTick[] = []
  for (let step = firstStep; step <= lastStep; step += 1) {
    const tickValue = roundTo(config.minValue + step * config.valuePerMinor, decimals)
    if (tickValue < config.minValue || tickValue > config.maxValue) {
      continue
    }
    const offset = (tickValue - center) * pxPerValue(config) + half
    const major = step % config.ticksPerMajor === 0
    ticks.push({ value: tickValue, offset, major })
  }
  return ticks
}

function decimalsFor(step: number): number {
  if (!isFiniteNumber(step) || step <= 0) {
    return 0
  }
  if (step >= 1) {
    return 0
  }
  const text = step.toExponential()
  const match = text.match(/e-(\d+)/)
  if (match === null) {
    return 0
  }
  return Number(match[1]) + 2
}

function roundTo(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals)
  return Math.round(value * factor) / factor
}

import { describe, expect, it } from 'vitest'
import {
  DEFAULT_SCRUBBER_CONFIG,
  clampValue,
  nudgeValue,
  offsetToValue,
  pxPerValue,
  snapOffsetToValue,
  snapValue,
  valueToOffset,
  visibleTicks,
  type ScrubberConfig,
} from './scrubber'

const config: ScrubberConfig = {
  valuePerMinor: 0.1,
  pxPerMinor: 14,
  ticksPerMajor: 10,
  minValue: 0,
  maxValue: 1000,
}

describe('scrubber clamp', () => {
  it('clamps below the minimum to the minimum', () => {
    expect(clampValue(-5, config)).toBe(0)
  })

  it('clamps above the maximum to the maximum', () => {
    expect(clampValue(5000, config)).toBe(1000)
  })

  it('keeps a value inside the range untouched', () => {
    expect(clampValue(42, config)).toBe(42)
  })

  it('treats a non-finite value as the minimum', () => {
    expect(clampValue(Number.NaN, config)).toBe(0)
    expect(clampValue(Number.POSITIVE_INFINITY, config)).toBe(0)
    expect(clampValue(Number.NEGATIVE_INFINITY, config)).toBe(0)
  })

  it('never returns a negative value with a non-negative range', () => {
    expect(clampValue(-1000, config)).toBeGreaterThanOrEqual(0)
  })
})

describe('scrubber offset and value mapping', () => {
  it('maps zero offset to the minimum value', () => {
    expect(offsetToValue(0, config)).toBe(0)
  })

  it('maps the minimum value to zero offset', () => {
    expect(valueToOffset(0, config)).toBe(0)
  })

  it('uses pxPerMinor over valuePerMinor as the scale', () => {
    expect(pxPerValue(config)).toBeCloseTo(140, 9)
  })

  it('moves one minor tick worth of pixels per minor value step', () => {
    expect(valueToOffset(0.1, config)).toBeCloseTo(14, 9)
  })

  it('round trips value to offset to value within a snap step', () => {
    for (const value of [0, 0.1, 1, 2.5, 10, 99.9, 500]) {
      const offset = valueToOffset(value, config)
      const back = snapOffsetToValue(offset, config)
      expect(Math.abs(back - value)).toBeLessThanOrEqual(config.valuePerMinor / 2 + 1e-9)
    }
  })

  it('round trips offset to value to offset within half a tick of pixels', () => {
    for (const offset of [0, 14, 140, 357, 1000]) {
      const value = snapOffsetToValue(offset, config)
      const back = valueToOffset(value, config)
      expect(Math.abs(back - offset)).toBeLessThanOrEqual(config.pxPerMinor / 2 + 1e-9)
    }
  })
})

describe('scrubber snapping', () => {
  it('snaps to the nearest minor tick', () => {
    expect(snapValue(1.04, config)).toBeCloseTo(1, 9)
    expect(snapValue(1.06, config)).toBeCloseTo(1.1, 9)
  })

  it('snaps an exact tick to itself', () => {
    expect(snapValue(2.5, config)).toBeCloseTo(2.5, 9)
  })

  it('avoids floating point dust on snapped values', () => {
    expect(snapValue(0.3, config)).toBe(0.3)
  })

  it('clamps a snapped value to the range', () => {
    expect(snapValue(-0.4, config)).toBe(0)
    expect(snapValue(1000.4, config)).toBe(1000)
  })
})

describe('scrubber nudge', () => {
  it('nudges up by one minor tick', () => {
    expect(nudgeValue(1, 1, config)).toBeCloseTo(1.1, 9)
  })

  it('nudges down by one minor tick', () => {
    expect(nudgeValue(1, -1, config)).toBeCloseTo(0.9, 9)
  })

  it('does not go below the minimum when nudging down', () => {
    expect(nudgeValue(0, -1, config)).toBe(0)
  })

  it('nudges multiple steps', () => {
    expect(nudgeValue(1, 5, config)).toBeCloseTo(1.5, 9)
  })
})

describe('scrubber visible ticks', () => {
  it('returns nothing for a non-positive viewport', () => {
    expect(visibleTicks(1, 0, config)).toEqual([])
    expect(visibleTicks(1, -100, config)).toEqual([])
  })

  it('places a tick at the center of the viewport for the center value', () => {
    const ticks = visibleTicks(5, 280, config)
    const centered = ticks.find((tick) => Math.abs(tick.value - 5) < 1e-9)
    expect(centered).toBeDefined()
    expect(centered?.offset).toBeCloseTo(140, 6)
  })

  it('spaces adjacent minor ticks by pxPerMinor', () => {
    const ticks = visibleTicks(5, 280, config)
    const sorted = [...ticks].sort((a, b) => a.offset - b.offset)
    const gap = sorted[1].offset - sorted[0].offset
    expect(gap).toBeCloseTo(config.pxPerMinor, 6)
  })

  it('marks every tenth tick as major', () => {
    const ticks = visibleTicks(10, 600, config)
    const majors = ticks.filter((tick) => tick.major)
    for (const major of majors) {
      const steps = Math.round(major.value / config.valuePerMinor)
      expect(steps % config.ticksPerMajor).toBe(0)
    }
    expect(majors.length).toBeGreaterThan(0)
  })

  it('never emits a tick outside the value range', () => {
    const ticks = visibleTicks(0, 600, config)
    for (const tick of ticks) {
      expect(tick.value).toBeGreaterThanOrEqual(config.minValue)
      expect(tick.value).toBeLessThanOrEqual(config.maxValue)
    }
  })
})

describe('scrubber default config', () => {
  it('is a non-negative range', () => {
    expect(DEFAULT_SCRUBBER_CONFIG.minValue).toBe(0)
    expect(DEFAULT_SCRUBBER_CONFIG.maxValue).toBeGreaterThan(0)
  })
})

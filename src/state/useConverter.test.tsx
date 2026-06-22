import { useEffect } from 'react'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useConverter, type ConverterState } from './useConverter'
import { SETTINGS_KEY } from '../storage/store'

let container: HTMLDivElement
let root: Root
let latest: ConverterState | null

function Probe() {
  const state = useConverter()
  useEffect(() => {
    latest = state
  })
  return null
}

beforeEach(() => {
  localStorage.clear()
  latest = null
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
})

afterEach(() => {
  act(() => {
    root.unmount()
  })
  container.remove()
})

async function mount() {
  act(() => {
    root.render(<Probe />)
  })
  await act(async () => {
    await Promise.resolve()
  })
}

describe('useConverter', () => {
  it('renders with defaults without crashing', async () => {
    await mount()
    expect(latest).not.toBeNull()
    expect(latest?.ready).toBe(true)
    expect(latest?.category.id).toBe('length')
    expect(latest?.fromUnit).toBe('m')
    expect(latest?.precision).toBe(4)
    expect(latest?.unlocked).toBe(false)
    expect(latest?.results.length).toBe(latest?.category.units.length)
  })

  it('produces a full conversion board for the default value', async () => {
    await mount()
    const km = latest?.results.find((result) => result.code === 'km')
    expect(km?.value).toBe(0.001)
  })

  it('switches category and resets the source unit to the base', async () => {
    await mount()
    act(() => {
      latest?.setCategory('temperature')
    })
    expect(latest?.category.id).toBe('temperature')
    expect(latest?.fromUnit).toBe('C')
    const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY) as string)
    expect(stored.lastCategoryId).toBe('temperature')
  })

  it('ignores an unknown category', async () => {
    await mount()
    act(() => {
      latest?.setCategory('nope')
    })
    expect(latest?.category.id).toBe('length')
  })

  it('changes the source unit and recomputes the board', async () => {
    await mount()
    act(() => {
      latest?.setFromUnit('km')
    })
    expect(latest?.fromUnit).toBe('km')
    const meters = latest?.results.find((result) => result.code === 'm')
    expect(meters?.value).toBe(1000)
  })

  it('ignores a source unit that is not in the category', async () => {
    await mount()
    act(() => {
      latest?.setFromUnit('lb')
    })
    expect(latest?.fromUnit).toBe('m')
  })

  it('updates the value and the computed results', async () => {
    await mount()
    act(() => {
      latest?.setValue('2')
    })
    expect(latest?.value).toBe('2')
    const km = latest?.results.find((result) => result.code === 'km')
    expect(km?.value).toBe(0.002)
  })

  it('treats an empty value as zero', async () => {
    await mount()
    act(() => {
      latest?.setValue('')
    })
    expect(latest?.numericValue).toBe(0)
    const ft = latest?.results.find((result) => result.code === 'ft')
    expect(ft?.value).toBe(0)
  })

  it('produces NaN results for an unparseable value', async () => {
    await mount()
    act(() => {
      latest?.setValue('abc')
    })
    expect(Number.isNaN(latest?.numericValue ?? 0)).toBe(true)
    expect(latest?.results.every((result) => Number.isNaN(result.value))).toBe(true)
  })

  it('persists the precision setting', async () => {
    await mount()
    act(() => {
      latest?.setPrecision(2)
    })
    expect(latest?.precision).toBe(2)
    const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY) as string)
    expect(stored.precision).toBe(2)
  })

  it('persists the unlocked flag', async () => {
    await mount()
    act(() => {
      latest?.setUnlocked(true)
    })
    expect(latest?.unlocked).toBe(true)
    const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY) as string)
    expect(stored.unlocked).toBe(true)
  })

  it('grants and persists the unlock through the purchase facade', async () => {
    await mount()
    let result: string | undefined
    await act(async () => {
      result = await latest?.unlockPlus()
    })
    expect(result).toBe('granted')
    expect(latest?.unlocked).toBe(true)
    const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY) as string)
    expect(stored.unlocked).toBe(true)
  })

  it('grants and persists the unlock through restore', async () => {
    await mount()
    let result: string | undefined
    await act(async () => {
      result = await latest?.restorePurchase()
    })
    expect(result).toBe('granted')
    expect(latest?.unlocked).toBe(true)
    const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY) as string)
    expect(stored.unlocked).toBe(true)
  })

  it('restores the last category from storage on mount', async () => {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ unlocked: false, lastCategoryId: 'mass', precision: 4 }),
    )
    await mount()
    expect(latest?.category.id).toBe('mass')
    expect(latest?.fromUnit).toBe('kg')
  })
})

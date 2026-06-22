import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

let container: HTMLDivElement
let root: Root

beforeEach(() => {
  localStorage.clear()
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

function render(node: React.ReactElement) {
  act(() => {
    root.render(node)
  })
}

async function settle() {
  await act(async () => {
    await Promise.resolve()
  })
}

function click(element: Element | null) {
  act(() => {
    element?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  })
}

function setInput(element: HTMLInputElement, next: string) {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
  setter?.call(element, next)
  act(() => {
    element.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

describe('App shell', () => {
  it('mounts without crashing and shows the wordmark', async () => {
    render(<App />)
    await settle()
    expect(container.querySelector('.app-name')?.textContent).toBe('Span')
    expect(container.querySelector('.app-tagline')?.textContent).toBe('unit converter')
  })

  it('renders the converter board with every unit and three tabs', async () => {
    render(<App />)
    await settle()
    expect(container.querySelectorAll('.result-row').length).toBe(11)
    expect(container.querySelectorAll('.tab').length).toBe(3)
    expect(container.querySelector('.category-pill-name')?.textContent).toBe('Length')
  })

  it('updates results live as the value changes', async () => {
    render(<App />)
    await settle()
    const input = container.querySelector('.value-input') as HTMLInputElement
    setInput(input, '2')
    await settle()
    const rows = Array.from(container.querySelectorAll('.result-row'))
    const cm = rows.find((row) => row.querySelector('.result-code')?.textContent === 'cm')
    expect(cm?.querySelector('.result-value')?.textContent).toBe('200')
  })

  it('re-anchors the conversion when a unit row is tapped', async () => {
    render(<App />)
    await settle()
    const rows = Array.from(container.querySelectorAll('.result-row'))
    const cmRow = rows.find((row) => row.querySelector('.result-code')?.textContent === 'cm')
    click(cmRow as Element)
    await settle()
    expect(container.querySelector('.value-unit-code')?.textContent).toBe('cm')
    const active = container.querySelector('.result-row-active')
    expect(active?.querySelector('.result-code')?.textContent).toBe('cm')
  })

  it('renders the board with no value entered without crashing', async () => {
    render(<App />)
    await settle()
    const input = container.querySelector('.value-input') as HTMLInputElement
    setInput(input, '')
    await settle()
    expect(container.querySelector('.screen-empty')).not.toBeNull()
    expect(container.querySelectorAll('.result-row').length).toBe(11)
  })

  it('navigates to the category list and selects a category', async () => {
    render(<App />)
    await settle()
    click(container.querySelector('.category-pill'))
    await settle()
    const rows = Array.from(container.querySelectorAll('.category-row'))
    expect(rows.length).toBe(15)
    const mass = rows.find((row) => row.querySelector('.category-row-name')?.textContent === 'Mass')
    click(mass as Element)
    await settle()
    expect(container.querySelector('.category-pill-name')?.textContent).toBe('Mass')
  })

  it('changes precision from the settings tab', async () => {
    render(<App />)
    await settle()
    const tabs = Array.from(container.querySelectorAll('.tab'))
    const settingsTab = tabs.find((tab) => tab.textContent === 'Settings')
    click(settingsTab as Element)
    await settle()
    const increase = container.querySelector('[aria-label="More decimals"]')
    click(increase)
    await settle()
    expect(container.querySelector('.precision-value')?.textContent).toBe('5')
  })

  it('reserves the ad placeholder on the converter board for free users', async () => {
    render(<App />)
    await settle()
    expect(container.querySelector('.ad-slot')).not.toBeNull()
    expect(container.querySelector('.ad-slot-frame')).not.toBeNull()
  })

  it('shows the span plus paywall in settings', async () => {
    render(<App />)
    await settle()
    const tabs = Array.from(container.querySelectorAll('.tab'))
    const settingsTab = tabs.find((tab) => tab.textContent === 'Settings')
    click(settingsTab as Element)
    await settle()
    expect(container.querySelector('.plus-offer')).not.toBeNull()
    const labels = Array.from(container.querySelectorAll('.section-label')).map(
      (node) => node.textContent,
    )
    expect(labels).toContain('Span Plus')
  })

  it('unlocks span plus and removes the placeholder', async () => {
    render(<App />)
    await settle()
    const tabs = Array.from(container.querySelectorAll('.tab'))
    const settingsTab = tabs.find((tab) => tab.textContent === 'Settings')
    click(settingsTab as Element)
    await settle()
    const unlock = Array.from(container.querySelectorAll('.action-primary')).find(
      (node) => node.textContent === 'Unlock Span Plus',
    )
    click(unlock as Element)
    await settle()
    expect(container.querySelector('.plus-done')).not.toBeNull()
    const convertTab = Array.from(container.querySelectorAll('.tab')).find(
      (tab) => tab.textContent === 'Convert',
    )
    click(convertTab as Element)
    await settle()
    expect(container.querySelector('.ad-slot')).toBeNull()
  })

  it('routes the remove ads affordance to the settings paywall', async () => {
    render(<App />)
    await settle()
    const remove = container.querySelector('.ad-slot-remove')
    click(remove)
    await settle()
    expect(container.querySelector('.plus-offer')).not.toBeNull()
  })
})

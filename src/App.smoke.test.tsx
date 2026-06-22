import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

let container: HTMLDivElement
let root: Root

beforeEach(() => {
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

describe('App shell', () => {
  it('mounts without crashing and shows the wordmark', async () => {
    render(<App />)
    await act(async () => {
      await Promise.resolve()
    })
    expect(container.querySelector('.app-name')?.textContent).toBe('Span')
    expect(container.querySelector('.app-tagline')?.textContent).toBe('unit converter')
  })
})

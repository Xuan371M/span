import { describe, expect, it } from 'vitest'
import App from './App'
import { APP_NAME, APP_TAGLINE } from './copy'
import { PLUS_PRODUCT_ID } from './purchase/entitlements'

describe('Span scaffold', () => {
  it('defines the launch copy', () => {
    expect(APP_NAME).toBe('Span')
    expect(APP_TAGLINE).toBe('unit converter')
  })

  it('defines the plus product id', () => {
    expect(PLUS_PRODUCT_ID).toBe('span_plus')
  })

  it('imports the app root', () => {
    expect(typeof App).toBe('function')
  })
})

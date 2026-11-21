import { afterEach, describe, expect, it, vi } from 'vitest'
import { isLocalPlayHost } from './localPlay'

describe('isLocalPlayHost', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('is true on localhost and loopback', () => {
    for (const hostname of ['localhost', '127.0.0.1', '[::1]']) {
      vi.stubGlobal('window', { location: { hostname } })
      expect(isLocalPlayHost(), hostname).toBe(true)
    }
  })

  it('is false on a deployed host', () => {
    vi.stubGlobal('window', { location: { hostname: 'games.example.com' } })
    expect(isLocalPlayHost()).toBe(false)
  })
})

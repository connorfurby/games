/**
 * Localhost / loopback play: no Google gate, no cloud sync, session-only saves.
 * Keeps DevMode and throwaway runs from touching a real account.
 */
export function isLocalPlayHost(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const h = window.location.hostname
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]'
  } catch {
    return false
  }
}

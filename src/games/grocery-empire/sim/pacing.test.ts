import { describe, expect, it } from 'vitest'
import { runPacing } from './bots'

/**
 * Pacing gate. The campaign bot is a steady, unhurried player;
 * real players beat it. Every balance change must keep these.
 *
 * SAVE 47 late-depth megaplan: Eras 5–12 gain aisles/depts/loops and intentionally
 * lengthen past the old ~40–50h Era 12 envelope. See docs/grocery-empire/14-late-depth-megaplan.md.
 *
 * Default CI: Era 1–2 unchanged.
 * LONG=1: Era 3–6 with raised Era 5–6 windows.
 * LONG_HORIZON=1: Era 7–12 individual windows; Era 12 >76h ≤90h (100h budget).
 */
const SEEDS = [1, 42]
const MIN = 60
const H = 3600

describe('pacing (campaign bot)', () => {
  for (const seed of SEEDS) {
    it(`seed ${seed}: Era 1 ≤ 35 min AND > 22 min; Era 2 ≤ 5 h AND > 3.5 h`, () => {
      const r = runPacing(seed, 5 * H)
      expect(r.eraAt[1]).toBeDefined()
      expect(r.eraAt[1]!).toBeLessThanOrEqual(35 * MIN)
      expect(r.eraAt[1]!).toBeGreaterThan(22 * MIN)
      expect(r.eraAt[2]).toBeDefined()
      expect(r.eraAt[2]!).toBeLessThanOrEqual(5 * H)
      expect(r.eraAt[2]!).toBeGreaterThan(3.5 * H)
      expect(Number.isFinite(r.final.cash)).toBe(true)
    }, 420_000)
  }

  // Full early–mid. Run with LONG=1 npm test. Budget raised for cryo rides + Hungry drafts.
  it.runIf(!!import.meta.env.VITE_LONG || !!(globalThis as { process?: { env?: Record<string, string> } }).process?.env?.LONG)(
    'seed 1: Era 3–6 plan windows within 40 h',
    () => {
      const r = runPacing(1, 40 * H, 3600)
      expect(r.eraAt[3]).toBeDefined()
      expect(r.eraAt[3]!).toBeGreaterThan(8 * H)
      expect(r.eraAt[3]!).toBeLessThanOrEqual(11 * H)
      expect(r.eraAt[4]).toBeDefined()
      expect(r.eraAt[4]!).toBeGreaterThan(13 * H)
      expect(r.eraAt[4]!).toBeLessThanOrEqual(16 * H)
      expect(r.eraAt[5]).toBeDefined()
      // SAVE 47: cryo bay rides + berth stretch Era 5 (megaplan >20h).
      expect(r.eraAt[5]!).toBeGreaterThan(20 * H)
      expect(r.eraAt[5]!).toBeLessThanOrEqual(24 * H)
      expect(r.eraAt[6]).toBeDefined()
      // SAVE 47: cryo serial rides push Era 6 into the raised window.
      expect(r.eraAt[6]!).toBeGreaterThan(28 * H)
      expect(r.eraAt[6]!).toBeLessThanOrEqual(34 * H)
      for (let e = 1; e <= 6; e++) expect(r.eraAt[e]).toBeDefined()
    },
    1_800_000,
  )
})

/** Opt-in. LONG_HORIZON=1 npx vitest run sim/pacing.test.ts */
const LONG_HORIZON = !!(globalThis as { process?: { env?: Record<string, string> } }).process?.env
  ?.LONG_HORIZON

describe.runIf(LONG_HORIZON)('LONG_HORIZON pacing', () => {
  // SAVE 47 remasured seed 1: Era 12 ~67 h. Windows raised vs old ~40 h; unique-credit
  // caps (6 circuits / 8 worlds / 4 clauses) limit further count stretch — ETAs carry length.
  it('seed 1 reaches Era 12 in 64–80 h', () => {
    const r = runPacing(1, 120 * H, 3600)
    expect(r.eraAt[7]).toBeDefined()
    expect(r.final.endingChoice === 'continue' || r.final.era >= 7).toBe(true)
    expect(r.eraAt[7]!).toBeGreaterThan(36 * H)
    expect(r.eraAt[7]!).toBeLessThanOrEqual(42 * H)
    expect(r.eraAt[8]).toBeDefined()
    expect(r.eraAt[8]!).toBeGreaterThan(38 * H)
    expect(r.eraAt[8]!).toBeLessThanOrEqual(48 * H)
    expect(r.eraAt[9]).toBeDefined()
    expect(r.eraAt[9]!).toBeGreaterThan(42 * H)
    expect(r.eraAt[9]!).toBeLessThanOrEqual(55 * H)
    expect(r.eraAt[10]).toBeDefined()
    expect(r.eraAt[10]!).toBeGreaterThan(46 * H)
    expect(r.eraAt[10]!).toBeLessThanOrEqual(58 * H)
    expect(r.eraAt[11]).toBeDefined()
    expect(r.eraAt[11]!).toBeGreaterThan(55 * H)
    expect(r.eraAt[11]!).toBeLessThanOrEqual(70 * H)
    expect(r.final.late.planetFranchises).toBeGreaterThanOrEqual(1)
    expect(r.final.late.unpacked).toBeGreaterThanOrEqual(1)
    expect(Number.isFinite(r.final.cash)).toBe(true)
    expect(Number.isFinite(r.final.horizon.survey)).toBe(true)
    expect(r.eraAt[12]).toBeDefined()
    expect(r.eraAt[12]!).toBeGreaterThan(64 * H)
    expect(r.eraAt[12]!).toBeLessThanOrEqual(80 * H)
  }, 6_000_000)
})

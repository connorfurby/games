import { describe, expect, it } from 'vitest'
import { DEPTH, FLEET, HORIZON, SAVE_VERSION } from './balance'
import { run } from './commands'
import { createInitialState } from './state'
import { setEra } from './helpers'
import { PLANETS, STANDARD_SCORE } from '../content/horizon'
import { tickCryoRide } from './systems/lateDepth'

describe('late depth SAVE 47', () => {
  it('pins SAVE_VERSION 47', () => {
    expect(SAVE_VERSION).toBe(47)
  })

  it('cryo bay ride needs a Cryo Tech and credits rides', () => {
    const s = createInitialState(70)
    setEra(s, 5)
    s.fleet.launched = true
    s.fleet.barges = 1
    s.categories.cryo = true
    s.menus.staff = true
    s.cash = 1e20
    expect(run(s, { type: 'rideCryoBay', facingId: 'frost-brick', bargeClass: 'hauler' }).ok).toBe(false)
    expect(run(s, { type: 'hire', role: 'cryoTech' }).ok).toBe(true)
    expect(run(s, { type: 'rideCryoBay', facingId: 'frost-brick', bargeClass: 'hauler' }).ok).toBe(true)
    expect(s.depth.cryoRide).not.toBeNull()
    s.time = s.depth.cryoRide!.until
    tickCryoRide(s)
    expect(s.depth.cryoRidesDone).toBe(1)
  })

  it('Hungry drafts count toward Continue', () => {
    const s = createInitialState(71)
    setEra(s, 6)
    s.categories.reclaim = true
    s.menus.staff = true
    s.cash = 1e20
    expect(run(s, { type: 'hire', role: 'quartermaster' }).ok).toBe(true)
    for (let i = 0; i < DEPTH.hungryDraftNeed; i++) {
      s.depth.hungryDraftUntil = 0
      const law = (['fasterSpoil', 'richerYield', 'weirdElasticity', 'expensiveAds'] as const)[i % 4]!
      expect(run(s, { type: 'draftHungryLaw', law }).ok).toBe(true)
    }
    expect(s.depth.hungryDrafts).toBe(DEPTH.hungryDraftNeed)
  })

  it('climate restock and bonded release wire', () => {
    const s = createInitialState(72)
    setEra(s, 8)
    s.categories.climate = true
    s.categories.bonded = true
    s.menus.staff = true
    s.cash = 1e30
    s.horizon.planets.push({
      id: PLANETS[0]!.id,
      revealed: true,
      stocked: true,
      slots: [...PLANETS[0]!.standardSlots],
      score: STANDARD_SCORE,
      localPrice: null,
      banTag: null,
      lockedSku: null,
      gateCredited: true,
    })
    s.depth.climateStarvedUntil = s.time + HORIZON.climateStarveSec
    expect(run(s, { type: 'hire', role: 'climateSteward' }).ok).toBe(true)
    expect(run(s, { type: 'restockClimate' }).ok).toBe(true)
    expect(s.depth.climateRestocks).toBe(1)
    s.depth.bondedPending = { kind: 'spoil' }
    expect(run(s, { type: 'hire', role: 'customsClerk' }).ok).toBe(true)
    expect(run(s, { type: 'releaseBonded', kind: 'tariff' }).ok).toBe(true)
    expect(s.depth.bondedReleases).toBe(1)
  })

  it('FLEET cryo need and HORIZON bonded need are positive', () => {
    expect(FLEET.cryoRideNeed).toBeGreaterThan(0)
    expect(HORIZON.bondedReleaseNeed).toBeGreaterThan(0)
    expect(DEPTH.hungryDraftNeed).toBeGreaterThan(0)
  })

  it('late aisles ship ≥6 facings each (density contract)', async () => {
    const { facingsFor } = await import('../content/depth/facings')
    for (const cat of [
      'cryo',
      'reclaim',
      'climate',
      'bonded',
      'nursery',
      'signalware',
      'treaty',
      'last',
    ] as const) {
      expect(facingsFor(cat).length).toBeGreaterThanOrEqual(6)
    }
  })

  it('late depth memo pack is wired and dense', async () => {
    const { LATE_DEPTH_MEMOS } = await import('../content/lateDepthMemos')
    const { LATE_DEPTH_MEMOS_MORE } = await import('../content/lateDepthMemosMore')
    const { MEMO_BY_ID } = await import('../content/memos')
    const all = [...LATE_DEPTH_MEMOS, ...LATE_DEPTH_MEMOS_MORE]
    expect(all.length).toBeGreaterThanOrEqual(250)
    for (const m of all) {
      expect(MEMO_BY_ID[m.id]?.id).toBe(m.id)
    }
    const byEra = new Map<number, number>()
    for (const m of all) byEra.set(m.era, (byEra.get(m.era) ?? 0) + 1)
    for (let e = 5; e <= 12; e++) expect(byEra.get(e) ?? 0).toBeGreaterThanOrEqual(30)
  })

  it('late depth catalog and guide packs exist', async () => {
    const { LATE_DEPTH_CATALOG } = await import('../content/lateDepthCatalog')
    const { LATE_DEPTH_GUIDE } = await import('../content/lateDepthGuide')
    expect(LATE_DEPTH_CATALOG.length).toBeGreaterThanOrEqual(500)
    expect(LATE_DEPTH_GUIDE.length).toBeGreaterThanOrEqual(200)
  })
})

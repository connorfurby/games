import { describe, expect, it } from 'vitest'
import { applyNaturalEraProgress } from './devProgress'
import { createInitialState } from './state'

describe('applyNaturalEraProgress', () => {
  it('unlocks Era 1 desks and aisles without buying memos by hand', () => {
    const s = createInitialState(7)
    applyNaturalEraProgress(s, 1)
    expect(s.era).toBe(1)
    expect(s.menus.staff).toBe(true)
    expect(s.menus.upgrades).toBe(true)
    expect(s.menus.marketing).toBe(true)
    expect(s.categories.produce).toBe(true)
    expect(s.memos['help-wanted']).toBeTruthy()
    expect(s.memos['upgrades-binder']).toBeTruthy()
    expect(s.compute.unlocked).toBe(true)
    expect(s.revealedMenus.staff).toBe(true)
  })

  it('opens Worlds hubs and gate memos by Era 10', () => {
    const s = createInitialState(11)
    applyNaturalEraProgress(s, 10)
    expect(s.era).toBe(10)
    expect(s.menus.planets).toBe(true)
    expect(s.menus.exchange).toBe(true)
    expect(s.menus.cultivars).toBe(true)
    expect(s.menus.signal).toBe(true)
    expect(s.categories.signalware).toBe(true)
    expect(s.memos['survey-office']).toBeTruthy()
    expect(s.memos['exchange-floor']).toBeTruthy()
    expect(s.memos['greenhouse-permit']).toBeTruthy()
    expect(s.memos['relay-mast']).toBeTruthy()
    expect(s.staff.some((m) => m.role === 'translator')).toBe(true)
    expect(s.depth?.deptEverStaffed?.relay).toBe(true)
  })

  it('staffs Embassy and Endless by Era 12', () => {
    const s = createInitialState(13)
    applyNaturalEraProgress(s, 12)
    expect(s.menus.charter).toBe(true)
    expect(s.menus.lastaisle).toBe(true)
    expect(s.memos['ivos-list']).toBeTruthy()
    expect(s.staff.some((m) => m.role === 'listKeeper')).toBe(true)
    expect(s.staff.some((m) => m.role === 'minutesClerk')).toBe(true)
    expect(s.horizon?.list?.length).toBe(5)
  })
})

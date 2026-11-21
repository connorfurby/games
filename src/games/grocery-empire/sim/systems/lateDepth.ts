/**
 * Late-era depth (SAVE 47+): aisle unlocks + decision loops for Eras 5–12.
 * See docs/grocery-empire/14-late-depth-megaplan.md.
 */
import { FACING_BY_ID, facingsFor, type BargeClass } from '../../content/depth'
import type { StopPersonality } from '../../content/horizon/types'
import { upgradeEffect } from '../../content/upgrades'
import { DEPTH, FLEET, HORIZON } from '../balance'
import { addBatch, log, waitLabel } from '../helpers'
import { sumQty } from '../helpers'
import { roleLevels } from '../staffAnnex'
import type { GameState, PrestigeMutatorId } from '../state'

export type CryoRideClass = BargeClass
export type BondedReleaseKind = StopPersonality

/** Unlock an aisle once; log a memo-style line. */
export function unlockAisle(s: GameState, cat: keyof GameState['categories'], label: string) {
  if (s.categories[cat]) return
  s.categories[cat] = true
  const facing = facingsFor(cat)[0]
  if (facing && s.depth && !s.depth.facings[cat]) s.depth.facings[cat] = facing.id
  log(s, `${label} unlocked on the flagship.`, 'memo')
}

export function ensureLateDepth(s: GameState) {
  if (!s.depth) return
  const d = s.depth
  if (d.cryoRidesDone == null) d.cryoRidesDone = 0
  if (d.cryoRide === undefined) d.cryoRide = null
  if (d.hungryDrafts == null) d.hungryDrafts = 0
  if (d.hungryDraftUntil == null) d.hungryDraftUntil = 0
  if (d.climateStarvedUntil == null) d.climateStarvedUntil = 0
  if (d.climateRestocks == null) d.climateRestocks = 0
  if (d.bondedReleases == null) d.bondedReleases = 0
  if (d.bondedPending === undefined) d.bondedPending = null
  if (d.nurseryHauls == null) d.nurseryHauls = 0
  if (d.habitFacingLocks == null) d.habitFacingLocks = 0
  if (d.habitFacingLock === undefined) d.habitFacingLock = null
  if (d.treatyUnlocks == null) d.treatyUnlocks = 0
  if (d.treatyBanUntil == null) d.treatyBanUntil = 0
  if (d.lastFacingScratches == null) d.lastFacingScratches = 0
}

// ─── Era 5: cryo bay ride ───────────────────────────────────────────────────

export function canRideCryoBay(s: GameState, facingId: string, bargeClass: CryoRideClass): string | null {
  if (s.era < 5) return 'Cryo bay rides open in Era 5.'
  if (!s.categories.cryo) return 'Unlock cryo first.'
  if (!s.fleet?.launched && (s.fleet?.barges ?? 0) <= 0) return 'Launch a barge first.'
  ensureLateDepth(s)
  if (s.depth.cryoRide && s.time < s.depth.cryoRide.until) {
    return `Cryo ride in progress (${waitLabel(s.depth.cryoRide.until - s.time)}).`
  }
  const facing = FACING_BY_ID[facingId]
  if (!facing || facing.cat !== 'cryo') return 'Pick a cryo facing.'
  if (!['hauler', 'ark', 'replicator'].includes(bargeClass)) return 'Pick a barge class.'
  if (!s.staff.some((m) => m.role === 'cryoTech')) return 'Hire a Cryo Tech first.'
  return null
}

export function rideCryoBay(s: GameState, facingId: string, bargeClass: CryoRideClass): string | null {
  const why = canRideCryoBay(s, facingId, bargeClass)
  if (why) return why
  ensureLateDepth(s)
  const lifeMul = 1 + 0.05 * roleLevels(s, 'cryoTech')
  const eta =
    (FLEET.cryoRideSec * (1 - Math.min(0.35, upgradeEffect(s, 'cryo-ride-pad')))) / Math.max(0.5, lifeMul)
  s.depth.cryoRide = { facingId, bargeClass, until: s.time + eta }
  if (s.depth.facings) s.depth.facings.cryo = facingId
  log(s, `Cryo ${FACING_BY_ID[facingId]?.name ?? facingId} rides a ${bargeClass}.`, 'info')
  return null
}

export function tickCryoRide(s: GameState) {
  if (!s.depth?.cryoRide) return
  ensureLateDepth(s)
  const ride = s.depth.cryoRide
  if (!ride || s.time < ride.until) return
  s.depth.cryoRide = null
  s.depth.cryoRidesDone = (s.depth.cryoRidesDone ?? 0) + 1
  addBatch(s.backroom, 'cryo', FLEET.cryoRideYield, 0)
  log(s, `Cryo bay ride done (${s.depth.cryoRidesDone}/${FLEET.cryoRideNeed}).`, 'good')
}

// ─── Era 6: Hungry draft ────────────────────────────────────────────────────

export function canDraftHungryLaw(s: GameState, law: PrestigeMutatorId): string | null {
  if (s.era < 6) return 'Hungry drafts open in Era 6.'
  if (!s.categories.reclaim) return 'Unlock reclaim first.'
  ensureLateDepth(s)
  if (s.time < (s.depth.hungryDraftUntil ?? 0)) {
    return `Draft cooling (${waitLabel(s.depth.hungryDraftUntil - s.time)}).`
  }
  if (!s.staff.some((m) => m.role === 'quartermaster' || m.role === 'lawRunner')) {
    return 'Hire a Quartermaster or Law Runner.'
  }
  const ok: PrestigeMutatorId[] = ['fasterSpoil', 'richerYield', 'weirdElasticity', 'expensiveAds']
  if (!ok.includes(law)) return 'Unknown Hungry law.'
  return null
}

export function draftHungryLaw(s: GameState, law: PrestigeMutatorId): string | null {
  const why = canDraftHungryLaw(s, law)
  if (why) return why
  ensureLateDepth(s)
  const picked = [...(s.prestigeCarry?.mutators ?? [])]
  const idx = picked.indexOf(law)
  if (idx >= 0) picked.splice(idx, 1)
  else {
    while (picked.length >= 2) picked.shift()
    picked.push(law)
  }
  s.prestigeCarry.mutators = picked
  s.depth.hungryDrafts = (s.depth.hungryDrafts ?? 0) + 1
  s.depth.hungryDraftUntil =
    s.time + DEPTH.hungryDraftGapSec * (1 - Math.min(0.35, upgradeEffect(s, 'hungry-draft-pad')))
  log(
    s,
    `Hungry law draft: ${picked.join(', ') || 'none'} (${s.depth.hungryDrafts}/${DEPTH.hungryDraftNeed}).`,
    'good',
  )
  return null
}

/** Reclaim spoil multiplier while the Hold is drafting. */
export function reclaimAgeMul(s: GameState): number {
  if (s.era < 6 || !s.categories.reclaim) return 1
  const pol = s.depth?.departments?.hold?.policy
  if (pol === 'tight') return 0.88
  if (pol === 'open-hold') return 1.15
  if ((s.depth?.hungryDrafts ?? 0) < DEPTH.hungryDraftNeed) return 1.08
  return 1
}

// ─── Era 7: climate stockroom ───────────────────────────────────────────────

export function starveClimateAisle(s: GameState) {
  if (!s.categories.climate || !s.depth) return
  ensureLateDepth(s)
  for (const b of s.shelf) {
    if (b.cat === 'climate') b.qty = 0
  }
  s.depth.climateStarvedUntil = s.time + HORIZON.climateStarveSec
  log(s, 'Climate aisle starved until a world restock.', 'warn')
}

export function canRestockClimate(s: GameState): string | null {
  if (s.era < 7) return 'Climate restock opens in Era 7.'
  if (!s.categories.climate) return 'Unlock the climate aisle first.'
  ensureLateDepth(s)
  if ((s.depth.climateStarvedUntil ?? 0) <= s.time && sumQty(s.shelf, 'climate') > 0) {
    return 'Climate aisle is already stocked.'
  }
  const stocked = (s.horizon?.planets ?? []).some((p) => p.stocked)
  if (!stocked) return 'Stock a world first.'
  if (!s.staff.some((m) => m.role === 'climateSteward' || m.role === 'surveyor')) {
    return 'Hire a Climate Steward (or Surveyor).'
  }
  return null
}

export function restockClimate(s: GameState): string | null {
  const why = canRestockClimate(s)
  if (why) return why
  ensureLateDepth(s)
  const yieldMul = 1 + Math.min(0.4, upgradeEffect(s, 'climate-restock-pad'))
  addBatch(s.shelf, 'climate', Math.ceil(HORIZON.climateRestockQty * yieldMul), 0)
  s.depth.climateStarvedUntil = 0
  s.depth.climateRestocks = (s.depth.climateRestocks ?? 0) + 1
  log(s, `Climate aisle restocked from a world (${s.depth.climateRestocks}).`, 'good')
  return null
}

export function climatePullMul(s: GameState): number {
  if (!s.categories.climate || !s.depth) return 1
  if ((s.depth.climateStarvedUntil ?? 0) > s.time) return HORIZON.climateStarvePullMul
  return 1
}

// ─── Era 8: bonded release ──────────────────────────────────────────────────

export function armBondedRelease(s: GameState) {
  if (s.era < 8 || !s.categories.bonded || !s.depth) return
  ensureLateDepth(s)
  if (s.depth.bondedPending) return
  s.depth.bondedPending = { kind: 'spoil' }
}

export function canReleaseBonded(s: GameState, kind: BondedReleaseKind): string | null {
  if (s.era < 8) return 'Bonded releases open in Era 8.'
  if (!s.categories.bonded) return 'Unlock bonded first.'
  ensureLateDepth(s)
  if (!s.depth.bondedPending) return 'No bonded crate pending — settle a stop first.'
  if (
    !s.staff.some(
      (m) => m.role === 'customsClerk' || m.role === 'broker' || m.role === 'stevedore',
    )
  ) {
    return 'Hire a Customs Clerk (or Broker).'
  }
  if (!['spoil', 'tariff', 'delay'].includes(kind)) return 'Pick spoil, tariff, or delay.'
  return null
}

export function releaseBonded(s: GameState, kind: BondedReleaseKind): string | null {
  const why = canReleaseBonded(s, kind)
  if (why) return why
  ensureLateDepth(s)
  s.depth.bondedPending = null
  s.depth.bondedReleases = (s.depth.bondedReleases ?? 0) + 1
  const bondedMul = 1 + Math.min(0.4, upgradeEffect(s, 'bonded-release-pad'))
  addBatch(s.backroom, 'bonded', Math.ceil(HORIZON.bondedReleaseQty * bondedMul), 0)
  if (s.horizon?.pendingStop) s.horizon.pendingStop.kind = kind
  log(
    s,
    `Bonded released with ${kind} stamp (${s.depth.bondedReleases}/${HORIZON.bondedReleaseNeed}).`,
    'good',
  )
  return null
}

// ─── Era 9: bed-to-shelf ────────────────────────────────────────────────────

export function grantNurseryFromBed(s: GameState) {
  if (s.era < 9 || !s.categories.nursery) return
  ensureLateDepth(s)
  if (!s.horizon?.bedLockedChore) return
  const haulMul = 1 + Math.min(0.4, upgradeEffect(s, 'nursery-haul-pad'))
  addBatch(s.shelf, 'nursery', Math.ceil(HORIZON.nurseryHaulQty * haulMul), 0)
  s.depth.nurseryHauls = (s.depth.nurseryHauls ?? 0) + 1
  log(s, `Nursery stocked from the locked bed (${s.depth.nurseryHauls}).`, 'good')
}

export function canOrderNursery(s: GameState): string | null {
  if (!s.categories.nursery) return 'Unlock nursery first.'
  if (s.era >= 9 && !s.horizon?.bedLockedChore) {
    return 'Lock a season bed before nursery restocks.'
  }
  return null
}

// ─── Era 10: habit SKU ──────────────────────────────────────────────────────

export function lockHabitFacing(s: GameState) {
  if (s.era < 10 || !s.categories.signalware || !s.depth) return
  ensureLateDepth(s)
  const facings = facingsFor('signalware')
  const pick = facings[(s.depth.habitFacingLocks ?? 0) % Math.max(1, facings.length)]
  if (!pick) return
  s.depth.facings.signalware = pick.id
  s.depth.habitFacingLock = {
    facingId: pick.id,
    until: s.horizon?.postedHabit?.until ?? s.time + HORIZON.habitFacingLockSec,
  }
  s.depth.habitFacingLocks = (s.depth.habitFacingLocks ?? 0) + 1
  log(s, `Posted habit locks ${pick.name} on Signalware.`, 'warn')
}

export function habitFacingPullMul(s: GameState, cat: string, facingId: string | undefined): number {
  if (cat !== 'signalware' || !s.depth?.habitFacingLock) return 1
  if (s.time >= s.depth.habitFacingLock.until) return 1
  if (facingId && facingId !== s.depth.habitFacingLock.facingId) {
    const sting = HORIZON.habitFacingMismatchMul
    const soften = Math.min(0.35, upgradeEffect(s, 'habit-facing-pad'))
    return Math.min(1, sting + (1 - sting) * soften)
  }
  return 1
}

// ─── Era 11: treaty shelf ───────────────────────────────────────────────────

export function unlockTreatyFacing(s: GameState) {
  if (s.era < 11 || !s.categories.treaty || !s.depth) return
  ensureLateDepth(s)
  const facings = facingsFor('treaty')
  const pick = facings[(s.depth.treatyUnlocks ?? 0) % Math.max(1, facings.length)]
  if (!pick) return
  s.depth.facings.treaty = pick.id
  s.depth.treatyUnlocks = (s.depth.treatyUnlocks ?? 0) + 1
  log(s, `Treaty shelf unlocks ${pick.name}.`, 'good')
}

export function banTreatyFacing(s: GameState) {
  if (!s.categories.treaty || !s.depth) return
  ensureLateDepth(s)
  const banMul = 1 - Math.min(0.35, upgradeEffect(s, 'treaty-seat-pad'))
  s.depth.treatyBanUntil = s.time + HORIZON.treatyBanSec * banMul
  log(s, 'Hearing bans the treaty facing until the docket cools.', 'warn')
}

export function treatyPullMul(s: GameState): number {
  if (!s.categories.treaty || !s.depth) return 1
  if ((s.depth.treatyBanUntil ?? 0) > s.time) return HORIZON.treatyBanPullMul
  return 1
}

// ─── Era 12: list-line scratch on Last Aisle ────────────────────────────────

export function scratchLastFacing(s: GameState) {
  if (!s.categories.last || !s.depth) return
  ensureLateDepth(s)
  const cur = s.depth.facings.last
  const facings = facingsFor('last')
  const soft =
    s.staff.some((m) => m.role === 'rehearsalClerk' || m.role === 'listKeeper') ||
    upgradeEffect(s, 'list-scratch-pad') > 0
  if (cur) delete s.depth.facings.last
  s.depth.lastFacingScratches = (s.depth.lastFacingScratches ?? 0) + 1
  if (soft && facings.length > 0) {
    const next = facings.find((f) => f.id !== cur) ?? facings[0]!
    s.depth.facings.last = next.id
    log(s, 'List Keeper softens the Last Aisle scratch.', 'info')
  } else {
    log(s, 'Rehearsal miss scratched the Last Aisle facing.', 'warn')
  }
}

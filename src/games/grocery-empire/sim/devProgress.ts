/**
 * DevMode natural progression: jump to an era as if you played there —
 * menus, aisles, gate memos, department staff, and hubs unlocked.
 */
import { CATEGORY_IDS, type CategoryId } from '../content/categories'
import { DEPARTMENTS } from '../content/depth'
import { MEMO_BY_ID, MEMOS } from '../content/memos'
import { MENU_IDS, type MenuId } from '../content/menus'
import { ROLES, type RoleId } from '../content/staff'
import { TUTORIALS } from '../content/tutorials'
import { attentionCap } from './formulas'
import { log, setEra, skipOpeningDialogue, unlockMenu } from './helpers'
import { emptyCold, emptyFleet, emptyPolitics, type GameState } from './state'
import { ensureHorizon } from './systems/horizonCore'
import { syncDeptRoster } from './staffDept'

/** Gate memos that open desks / hubs. Granted free in order; later ones need earlier ones. */
const GATE_MEMOS: { era: number; id: string }[] = [
  { era: 0, id: 'ledger-tape' },
  { era: 0, id: 'box-cutter' },
  { era: 0, id: 'chalkboard' },
  { era: 0, id: 'hand-truck' },
  { era: 1, id: 'help-wanted' },
  { era: 1, id: 'flyer' },
  { era: 1, id: 'upgrades-binder' },
  { era: 1, id: 'produce-crates' },
  { era: 1, id: 'household-aisle' },
  { era: 1, id: 'reach-in' },
  { era: 1, id: 'dairy-case' },
  { era: 1, id: 'coffee-permit' },
  { era: 1, id: 'passbook' },
  { era: 1, id: 'back-office' },
  { era: 1, id: 'punch-card' },
  { era: 2, id: 'lot-survey' },
  { era: 2, id: 'trading-desk' },
  { era: 2, id: 'depot-permit' },
  { era: 2, id: 'articles-of-inc' },
  { era: 2, id: 'doctrine-room' },
  { era: 2, id: 'butcher-block' },
  { era: 2, id: 'deli-case' },
  { era: 2, id: 'bakery-oven' },
  { era: 3, id: 'cold-plant-permit' },
  { era: 3, id: 'tank-farm' },
  { era: 3, id: 'momentum' },
  { era: 3, id: 'lobby-office' },
  { era: 3, id: 'private-label-sku' },
  { era: 3, id: 'frozen-aisle' },
  { era: 4, id: 'leave-region' },
  { era: 4, id: 'ocean-lane' },
  { era: 4, id: 'fuel-buffer' },
  { era: 4, id: 'control-tower' },
  { era: 4, id: 'franchise-kit' },
  { era: 5, id: 'barge-berth' },
  { era: 5, id: 'charter-opener' },
  { era: 5, id: 'cryo-bay-desk' },
  { era: 6, id: 'universal-ration' },
  { era: 6, id: 'hold-draft-desk' },
  { era: 7, id: 'survey-office' },
  { era: 7, id: 'probe-yard' },
  { era: 7, id: 'climate-stockroom' },
  { era: 7, id: 'local-chalk' },
  { era: 8, id: 'exchange-floor' },
  { era: 8, id: 'first-manifest' },
  { era: 8, id: 'bonded-customs' },
  { era: 8, id: 'bonded-seal' },
  { era: 9, id: 'greenhouse-permit' },
  { era: 9, id: 'trait-book' },
  { era: 10, id: 'relay-mast' },
  { era: 10, id: 'phrase-desk' },
  { era: 11, id: 'embassy-keys' },
  { era: 11, id: 'clause-board' },
  { era: 12, id: 'ivos-list' },
  { era: 12, id: 'standing-order-last' },
]

const MENUS_AT: { era: number; ids: MenuId[] }[] = [
  { era: 0, ids: ['floor', 'more', 'suppliers', 'books', 'coach'] },
  { era: 1, ids: ['staff', 'marketing', 'backroom', 'build', 'upgrades', 'empire', 'rivals'] },
  { era: 2, ids: ['invest', 'ventures', 'land', 'strategy', 'map'] },
  { era: 3, ids: ['cold', 'politics'] },
  { era: 4, ids: ['logistics'] },
  { era: 5, ids: ['fleet'] },
  { era: 7, ids: ['planets'] },
  { era: 8, ids: ['exchange'] },
  { era: 9, ids: ['cultivars'] },
  { era: 10, ids: ['signal'] },
  { era: 11, ids: ['charter'] },
  { era: 12, ids: ['lastaisle'] },
]

const CATS_AT: { era: number; ids: CategoryId[] }[] = [
  { era: 0, ids: ['cans'] },
  { era: 1, ids: ['produce', 'household'] },
  { era: 2, ids: ['dairy', 'meat', 'deli', 'bakery'] },
  { era: 3, ids: ['frozen'] },
  { era: 4, ids: ['import'] },
  { era: 5, ids: ['cryo'] },
  { era: 6, ids: ['reclaim'] },
  { era: 7, ids: ['climate'] },
  { era: 8, ids: ['bonded'] },
  { era: 9, ids: ['nursery'] },
  { era: 10, ids: ['signalware'] },
  { era: 11, ids: ['treaty'] },
  { era: 12, ids: ['last'] },
]

const ENDING_MEMOS = new Set(['accept-exile', 'reject-silence'])

function cashFor(era: number): number {
  const table = [5e3, 5e4, 5e5, 5e6, 5e7, 5e8, 5e10, 1e15, 1e17, 1e18, 1e19, 1e20, 1e21]
  return table[Math.max(0, Math.min(12, era))] ?? 1e21
}

function ensureRole(s: GameState, role: RoleId) {
  if (!ROLES[role]) return
  if (s.staff.some((m) => m.role === role)) return
  s.staff.push({
    id: s.nextStaffId++,
    name: `Dev ${ROLES[role].name}`,
    role,
    level: Math.max(1, Math.min(8, s.era + 1)),
    xp: 0,
    hiredAt: s.time,
  })
}

function openMenus(s: GameState, era: number) {
  for (const row of MENUS_AT) {
    if (row.era > era) continue
    for (const id of row.ids) unlockMenu(s, id)
  }
  // Arrival chrome is noise in DevMode — show every unlocked room immediately.
  for (const id of MENU_IDS) {
    if (s.menus[id]) s.revealedMenus[id] = true
  }
  s.pendingReveal = []
}

function openCats(s: GameState, era: number) {
  for (const row of CATS_AT) {
    if (row.era > era) continue
    for (const id of row.ids) {
      if (CATEGORY_IDS.includes(id)) s.categories[id] = true
    }
  }
}

function staffDepartments(s: GameState, era: number) {
  if (!s.depth) return
  for (const d of DEPARTMENTS) {
    if (d.era > era) continue
    s.depth.deptEverStaffed[d.id] = true
    ensureRole(s, d.leadRole)
    for (const r of d.specialistRoles) ensureRole(s, r)
  }
  // Roles that gate late memos before the dept lead is enough.
  if (era >= 5) ensureRole(s, 'cryoTech')
  if (era >= 6) {
    ensureRole(s, 'quartermaster')
    ensureRole(s, 'lawRunner')
  }
  if (era >= 7) ensureRole(s, 'climateSteward')
  if (era >= 8) {
    ensureRole(s, 'customsClerk')
    ensureRole(s, 'broker')
  }
  if (era >= 9) ensureRole(s, 'grower')
  if (era >= 10) {
    ensureRole(s, 'translator')
    ensureRole(s, 'nightOperator')
  }
  if (era >= 11) {
    ensureRole(s, 'diplomat')
    ensureRole(s, 'minutesClerk')
  }
  if (era >= 12) {
    ensureRole(s, 'listKeeper')
    ensureRole(s, 'rehearsalClerk')
  }
  syncDeptRoster(s)
}

function forceMemo(s: GameState, id: string) {
  const def = MEMO_BY_ID[id]
  if (!def) return false
  if (ENDING_MEMOS.has(id)) return false
  if ((s.memos[id] ?? 0) > 0) {
    s.memoSeen[id] = true
    return false
  }
  s.memos[id] = 1
  s.memoSeen[id] = true
  s.stats.memosDone += 1
  // Leave-region's run drains capital and re-opens Era 4 — just stamp the flag.
  if (id === 'leave-region') {
    s.politics.leftRegion = true
    unlockMenu(s, 'logistics')
    return true
  }
  try {
    def.run?.(s)
  } catch {
    /* some runs expect horizon fields — ensureHorizon first */
  }
  return true
}

function grantGateMemos(s: GameState, era: number) {
  for (const row of GATE_MEMOS) {
    if (row.era > era) continue
    forceMemo(s, row.id)
  }
  // Sweep any other one-shot desk memo that is already visible (lateDepth packs, etc.).
  for (let pass = 0; pass < 8; pass++) {
    let n = 0
    for (const m of MEMOS) {
      if (m.repeatable || m.standing || m.again || m.fork) continue
      if (ENDING_MEMOS.has(m.id)) continue
      if (m.era > era) continue
      if ((s.memos[m.id] ?? 0) > 0) continue
      try {
        if (!m.visible(s)) continue
      } catch {
        continue
      }
      const blocked = m.blocked?.(s)
      if (blocked) continue
      if (forceMemo(s, m.id)) n++
    }
    if (n === 0) break
  }
}

function seedHubs(s: GameState, era: number) {
  if (era >= 1) {
    s.compute.unlocked = true
    s.compute.archives = Math.max(s.compute.archives, 2)
    s.compute.analysts = Math.max(s.compute.analysts, 1)
    s.compute.reputation = Math.max(s.compute.reputation, 3)
  }
  if (era >= 2) {
    s.compute.ideasUnlocked = true
    s.invest.unlocked = true
    s.depot = true
    s.expansions['side-yard'] = true
    s.builds.cold = Math.max(s.builds.cold ?? 0, 2)
    if (s.stores.length < 2) {
      while (s.stores.length < 2) {
        s.stores.push({
          id: `s${s.nextStoreId++}`,
          name: s.stores.length === 0 ? 'Flagship' : 'Side Door',
          level: 2,
          xp: 0,
          policy: 'standard',
          attentionShare: 0.5,
          drift: 0,
        })
      }
    }
  }
  if (era >= 3) {
    s.cold = {
      ...emptyCold(),
      ...s.cold,
      plants: Math.max(s.cold.plants, 3),
      tanks: Math.max(s.cold.tanks, 4),
      freshness: Math.max(s.cold.freshness, 0.85),
      momentumOn: true,
    }
    s.politics = {
      ...emptyPolitics(),
      ...s.politics,
      capital: Math.max(s.politics.capital, 12),
      lobby: Math.max(s.politics.lobby, 1),
    }
    s.builds.cold = Math.max(s.builds.cold ?? 0, 3)
  }
  if (era >= 4) {
    s.politics.leftRegion = true
    s.fuel = Math.max(s.fuel, 40)
    s.control = Math.max(s.control, 8)
    s.read = Math.max(s.read, 48)
    s.autonomous = true
  }
  if (era >= 5) {
    s.fleet = {
      ...emptyFleet(),
      ...s.fleet,
      barges: Math.max(s.fleet.barges, 6),
      launched: true,
      legacy: Math.max(s.fleet.legacy, 12),
      biomass: Math.max(s.fleet.biomass, era >= 6 ? s.fleet.biomassMax || 100_000 : 40_000),
      biomassMax: Math.max(s.fleet.biomassMax, 100_000),
      charterPool: Math.max(s.fleet.charterPool, 4),
      charterCap: Math.max(s.fleet.charterCap, 20),
    }
  }
  if (era >= 6) {
    s.fleet.biomass = s.fleet.biomassMax
    s.endingChoice = s.endingChoice === 'accept' || s.endingChoice === 'reject' ? s.endingChoice : null
  }
  if (era >= 7) {
    const h = ensureHorizon(s)
    h.continued = true
    if (!s.endingChoice) s.endingChoice = 'continue'
    h.survey = Math.max(h.survey, 80)
    h.freight = Math.max(h.freight, 80)
    h.seed = Math.max(h.seed, 40)
    h.signal = Math.max(h.signal, 40)
    h.seal = Math.max(h.seal, 40)
    if (era >= 9) h.greenhouses = Math.max(h.greenhouses, 1)
    if (era >= 10) h.relays = Math.max(h.relays, 1)
    if (era >= 11) h.embassies = Math.max(h.embassies, 1)
  }
  s.builds.storefront = Math.max(s.builds.storefront ?? 0, Math.min(6, era + 1))
  s.builds.storage = Math.max(s.builds.storage ?? 0, Math.min(7, era + 1))
  if (s.backroom.length === 0 && s.shelf.length === 0) {
    s.backroom = [{ cat: 'cans', qty: 200, age: 0 }]
    s.shelf = [{ cat: 'cans', qty: 60, age: 0 }]
  }
}

function quietCoach(s: GameState, era: number) {
  s.introSeen = true
  skipOpeningDialogue(s)
  s.dialogueQueue = []
  s.chapterQueue = []
  s.offlineReceipt = null
  for (const t of TUTORIALS) {
    if (t.era <= era) s.tutorials.done[t.id] = true
  }
  s.tutorials.queue = []
  s.tutorials.active = null
  s.paused = false
}

function fillResources(s: GameState, era: number) {
  s.cash = Math.max(s.cash, cashFor(era))
  s.compute.attention = Math.max(s.compute.attention, attentionCap(s))
  s.compute.ideas = Math.max(s.compute.ideas, era >= 2 ? 40 : 0)
  s.baskets = Math.max(s.baskets, [80, 800, 5e3, 2e4, 1e5, 5e5, 2e6, 5e6, 1e7, 2e7, 4e7, 8e7, 1e8][era] ?? 1e8)
  s.stats.sold = Math.max(s.stats.sold, s.baskets)
  s.read = Math.max(s.read, era >= 4 ? 48 : s.read)
  if (s.horizon) {
    s.horizon.survey = Math.max(s.horizon.survey, era >= 7 ? 120 : 0)
    s.horizon.freight = Math.max(s.horizon.freight, era >= 8 ? 120 : 0)
    s.horizon.seed = Math.max(s.horizon.seed, era >= 9 ? 60 : 0)
    s.horizon.signal = Math.max(s.horizon.signal, era >= 10 ? 60 : 0)
    s.horizon.seal = Math.max(s.horizon.seal, era >= 11 ? 60 : 0)
  }
}

/**
 * Bring `s` to a playable mid-era sandbox for `era` (0–12).
 * Unlocks menus, aisles, gate memos, department staff, and hubs.
 */
export function applyNaturalEraProgress(s: GameState, era: number) {
  const target = Math.max(0, Math.min(12, Math.floor(era)))
  if (target > s.era) setEra(s, target)
  else s.era = target

  quietCoach(s, target)
  openMenus(s, target)
  openCats(s, target)
  seedHubs(s, target)
  staffDepartments(s, target)
  // Gate memos after staff so blocked() checks pass.
  grantGateMemos(s, target)
  // Menus again — memo runs may open more rooms.
  openMenus(s, target)
  openCats(s, target)
  fillResources(s, target)
  log(s, `DevMode — Era ${target} unlocked as if you played here (menus, memos, departments).`, 'story')
}

/** Polish the current era without changing it (after loading a stage/fixture). */
export function polishCurrentEraProgress(s: GameState) {
  applyNaturalEraProgress(s, s.era)
}

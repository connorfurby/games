import { DEPTH, LOT_SURVEY_LIFETIME } from '../sim/balance'
import { rebootFee } from '../sim/formulas'
import { AMEND_MINUTES, STANDING_ORDERS } from '../sim/balance'
import { log, queueTutorial, setEra, unlockMenu } from '../sim/helpers'
import type { GameState } from '../sim/state'
import { matchedStoreCount } from '../sim/systems/chain'
import { enableMomentum, enableQuadratic } from '../sim/systems/cold'
import { acceptEnding, rejectEnding } from '../sim/systems/endings'
import { applyGuardianPreset, rebootFleet, startDriftWar } from '../sim/systems/fleet'
import { leaveRegion, openPolitics } from '../sim/systems/politics'
import { ERA2_MEMOS } from './era2'
import { COMPANY_MEMOS } from './corp/memos'
import { HORIZON_MEMOS } from './horizonMemos'
import { FLAVOR_MEMOS } from './flavorMemos'
import { FLAVOR_MEMOS_MORE } from './flavorMemosMore'
import { LATE_DEPTH_MEMOS } from './lateDepthMemos'
import { LATE_DEPTH_MEMOS_MORE } from './lateDepthMemosMore'

function starMemoBlock(s: GameState): string | null {
  if ((s.depth?.stars ?? 0) < DEPTH.starMemoFloor) {
    return `Need stars ≥ ${DEPTH.starMemoFloor}.`
  }
  return null
}

function coldPermitBlocked(s: GameState): string | null {
  const starFloor = starMemoBlock(s)
  if (starFloor) return starFloor
  if ((s.depth?.stars ?? 0) < DEPTH.coldPermitStarMin) {
    return `Need stars ≥ ${DEPTH.coldPermitStarMin}.`
  }
  if ((s.depth?.flyerWeeks ?? 0) < DEPTH.flyerWeeksNeed) {
    return `Need ${DEPTH.flyerWeeksNeed} band-held flyer weeks.`
  }
  if ((s.depth?.hotTraitWalks ?? 0) < DEPTH.hotTraitWalkNeed) {
    return `Need ${DEPTH.hotTraitWalkNeed} hot-trait walks.`
  }
  if (matchedStoreCount(s) < DEPTH.matchedStoresNeed) {
    return `Need ${DEPTH.matchedStoresNeed} matched stores.`
  }
  if (!s.depot && !s.depth?.contracts?.commissary) {
    return 'Need depot or commissary.'
  }
  if (!s.depth?.flagship?.chainCredited) {
    return 'Refile flagship planogram after deli + bakery.'
  }
  if ((s.builds.cold ?? 0) < 2) return 'Need a walk-in (cold build ×2).'
  if (s.stores.length < 3) return 'Need at least three stores.'
  return null
}

export interface MemoCost {
  cash?: number
  attention?: number
  ideas?: number
}

export interface MemoDef {
  id: string
  name: string
  /** Dry operations-log voice. */
  voice: string
  effect: string
  era: number
  cost: (s: GameState) => MemoCost
  visible: (s: GameState) => boolean
  /** Extra precondition beyond cost; returns a reason when blocked. */
  blocked?: (s: GameState) => string | null
  run?: (s: GameState) => void
  repeatable?: boolean
  /** Exclusive standing-order group — filing one blocks siblings until Amend. */
  fork?: string
  /** Max ranks for repeatable standing orders (default unlimited / 1 for one-shots). */
  max?: number
  /** Operational standing order (shown on the Standing tab). */
  standing?: boolean
  /** Reset or replacement you can buy again. Lives on the Again tab, not the desk. */
  again?: boolean
  /** Written to the ledger after the memo completes. */
  done: string
}

const c = (cash = 0, attention = 0, ideas = 0) => () => ({ cash, attention, ideas })
const had = (s: GameState, id: string) => (s.memos[id] ?? 0) > 0

export const FORK_IDS = ['hours-posture', 'shelf-posture', 'chain-posture', 'cold-posture'] as const

export const FORK_PAIR: Record<string, [string, string]> = {
  'hours-posture': ['night-store', 'morning-rush'],
  'shelf-posture': ['tight-ship', 'full-shelves'],
  'chain-posture': ['flagship-memo', 'many-doors-memo'],
  'cold-posture': ['cold-vault', 'dry-empire'],
}

export const FORK_LABELS: Record<string, string> = {
  'hours-posture': 'Hours',
  'shelf-posture': 'Shelves',
  'chain-posture': 'Chain',
  'cold-posture': 'Cold',
}

export function FORK_IDS_OWNED(s: GameState, fork: string): boolean {
  const pair = FORK_PAIR[fork]
  if (!pair) return false
  return pair.some((id) => (s.memos[id] ?? 0) > 0)
}

const forkTaken = (s: GameState, fork: string, self: string) => {
  const pair = FORK_PAIR[fork]
  if (!pair) return null
  for (const id of pair) {
    if (id === self) continue
    if ((s.memos[id] ?? 0) > 0) {
      const names: Record<string, string> = {
        'night-store': 'Night Store',
        'morning-rush': 'Morning Rush',
        'tight-ship': 'Tight Ship',
        'full-shelves': 'Full Shelves',
        'flagship-memo': 'Flagship Memo',
        'many-doors-memo': 'Many Doors Memo',
        'cold-vault': 'Cold Vault',
        'dry-empire': 'Dry Empire',
      }
      return names[id] ?? id
    }
  }
  return null
}

/** Repeatable operational standing orders (Attention ranks). */
export const STANDING_ORDER_MEMOS: MemoDef[] = [
  {
    id: 'extra-facing-hour',
    name: 'Extra Facing Hour',
    voice: 'One more pass on the feature aisle before the rush.',
    effect: 'Diminishing feature weight (saturates by rank 10).',
    era: 1,
    standing: true,
    repeatable: true,
    max: STANDING_ORDERS.max,
    cost: (s) => ({
      attention:
        STANDING_ORDERS.baseAttention *
        Math.pow(STANDING_ORDERS.growth, s.memos['extra-facing-hour'] ?? 0),
    }),
    visible: (s) => s.era >= 1 && s.menus.upgrades,
    blocked: (s) =>
      (s.memos['extra-facing-hour'] ?? 0) >= STANDING_ORDERS.max ? 'Maxed.' : null,
    done: 'Extra facing hour logged.',
  },
  {
    id: 'courtesy-call',
    name: 'Courtesy Call',
    voice: 'A polite ring before the clipboard arrives.',
    effect: 'Diminishing inspection heat softener.',
    era: 1,
    standing: true,
    repeatable: true,
    max: STANDING_ORDERS.max,
    cost: (s) => ({
      attention:
        STANDING_ORDERS.baseAttention *
        1.1 *
        Math.pow(STANDING_ORDERS.growth, s.memos['courtesy-call'] ?? 0),
    }),
    visible: (s) => s.stats.inspections > 0 || s.inspection.meter > 0.05,
    blocked: (s) => ((s.memos['courtesy-call'] ?? 0) >= STANDING_ORDERS.max ? 'Maxed.' : null),
    done: 'Courtesy call logged.',
  },
  {
    id: 'circular-rewrite',
    name: 'Circular Rewrite',
    voice: 'Sharper words on the same paper.',
    effect: 'Diminishing ad efficiency step.',
    era: 1,
    standing: true,
    repeatable: true,
    max: STANDING_ORDERS.max,
    cost: (s) => ({
      attention:
        STANDING_ORDERS.baseAttention *
        1.15 *
        Math.pow(STANDING_ORDERS.growth, s.memos['circular-rewrite'] ?? 0),
    }),
    visible: (s) => s.menus.marketing,
    blocked: (s) =>
      (s.memos['circular-rewrite'] ?? 0) >= STANDING_ORDERS.max ? 'Maxed.' : null,
    done: 'Circular rewrite filed.',
  },
  {
    id: 'crate-recount',
    name: 'Crate Recount',
    voice: 'Count twice. Less walks out the door.',
    effect: 'Cuts theft a little (less each time).',
    era: 1,
    standing: true,
    repeatable: true,
    max: STANDING_ORDERS.max,
    cost: (s) => ({
      attention:
        STANDING_ORDERS.baseAttention *
        Math.pow(STANDING_ORDERS.growth, s.memos['crate-recount'] ?? 0),
    }),
    visible: (s) => s.stats.shrunk > 0 || s.stats.ordersPlaced >= 4,
    blocked: (s) => ((s.memos['crate-recount'] ?? 0) >= STANDING_ORDERS.max ? 'Maxed.' : null),
    done: 'Crate recount logged.',
  },
  {
    id: 'break-extension',
    name: 'Break Extension',
    voice: 'Five more minutes in the break room. Cheap morale.',
    effect: 'Diminishing morale recovery.',
    era: 1,
    standing: true,
    repeatable: true,
    max: STANDING_ORDERS.max,
    cost: (s) => ({
      attention:
        STANDING_ORDERS.baseAttention *
        0.9 *
        Math.pow(STANDING_ORDERS.growth, s.memos['break-extension'] ?? 0),
    }),
    visible: (s) => s.staff.length > 0,
    blocked: (s) =>
      (s.memos['break-extension'] ?? 0) >= STANDING_ORDERS.max ? 'Maxed.' : null,
    done: 'Break extension approved.',
  },
]

export const MEMOS: MemoDef[] = [
  // ── Era 0: the counter (cash only) ───────────────────────────────────────
  {
    id: 'ledger-tape',
    name: 'Ledger Tape',
    voice: 'A roll of register tape and a pencil. Write down what sold — the day forgets; the tape does not.',
    effect: 'Opens Books: revenue, costs, and sales per minute.',
    era: 0,
    cost: c(10),
    visible: (s) => s.stats.sold >= 20,
    run: (s) => unlockMenu(s, 'books'),
    done: 'Ledger tape installed. Numbers now have a home.',
  },
  {
    id: 'box-cutter',
    name: 'Box Cutter',
    voice: 'Tearing tape with fingernails is not a business plan. Edge is a habit.',
    effect: '+1 unit per Unpack click.',
    era: 0,
    cost: c(8),
    visible: (s) => s.stats.unpackedManual >= 10,
    done: 'Box cutter acquired. Crates open faster.',
  },
  {
    id: 'chalkboard',
    name: 'Chalkboard Sign',
    voice: '“CANS. CHEAP. INSIDE.” Spelling optional. The sidewalk is your first ad network.',
    effect: '+10% demand.',
    era: 0,
    cost: c(15),
    visible: (s) => s.stats.sold >= 40,
    done: 'Chalkboard on the sidewalk. Foot traffic glances over.',
  },
  {
    id: 'hand-truck',
    name: 'Hand Truck',
    voice: 'Two wheels and a lever. Crates get bigger when you are not carrying them on your spine.',
    effect: '+12 units per wholesale crate.',
    era: 0,
    cost: c(35),
    visible: (s) => s.stats.ordersPlaced >= 3,
    done: 'Hand truck parked by the door. Crates arrive fuller.',
  },
  {
    id: 'dock-plate',
    name: 'Dock Plate',
    voice: 'A steel bridge between truck and threshold. Faster unload, more room just inside.',
    effect: 'Deliveries −40% time · +20 backroom capacity.',
    era: 1,
    cost: c(90, 800),
    visible: (s) => s.compute.unlocked && s.stats.ordersPlaced >= 8,
    done: 'Dock plate bolted down. Trucks leave sooner; the backroom breathes.',
  },
  {
    id: 'help-wanted',
    name: 'Help Wanted Sign',
    voice: 'You cannot unpack and ring up at the same time forever.',
    effect: 'Opens Staff. Hire your first clerk.',
    era: 0,
    cost: c(15),
    visible: (s) => s.baskets >= 120,
    run: (s) => unlockMenu(s, 'staff'),
    done: 'Help wanted sign taped to the glass.',
  },

  // ── Era 1: corner store (cash) ───────────────────────────────────────────
  {
    id: 'flyer',
    name: 'Neighborhood Flyer',
    voice: 'Photocopied. Slightly crooked. Effective.',
    effect: 'Opens Marketing: ads and later, loyalty.',
    era: 1,
    cost: c(25),
    visible: (s) => s.era >= 1,
    run: (s) => unlockMenu(s, 'marketing'),
    done: 'Flyers stapled to every pole on the block.',
  },
  {
    id: 'upgrades-binder',
    name: 'Upgrades Binder',
    voice: 'A three-ring binder of small improvements. Tabs by department.',
    effect: 'Opens Upgrades: groups of upgrades with something to buy at every budget.',
    era: 1,
    cost: c(30),
    visible: (s) => s.era >= 1,
    run: (s) => unlockMenu(s, 'upgrades'),
    done: 'Upgrades binder on the shelf under the register.',
  },
  {
    id: 'produce-crates',
    name: 'Produce Crates',
    voice: 'Fruit sells itself until it does not. Then it sells to the compost bin.',
    effect: 'Unlocks Produce. Higher demand, spoils in about 4 minutes.',
    era: 1,
    cost: c(40),
    visible: (s) => s.era >= 1 && s.baskets >= 350,
    run: (s) => {
      s.categories.produce = true
      unlockMenu(s, 'backroom')
      queueTutorial(s, 'categories')
    },
    done: 'Produce crates stacked by the window. Watch the dates.',
  },
  {
    id: 'household-aisle',
    name: 'Household Aisle',
    voice: 'Sponges, batteries, bin bags. Nobody gets excited; everybody needs them.',
    effect: 'Unlocks Household. Never spoils, steady low demand.',
    era: 1,
    cost: c(60),
    visible: (s) => s.era >= 1 && s.baskets >= 700,
    run: (s) => {
      s.categories.household = true
    },
    done: 'One aisle of things that never go bad.',
  },
  {
    id: 'security-mirror',
    name: 'Security Mirror',
    voice: 'Convex. Slightly judgmental.',
    effect: 'Theft −30%.',
    era: 1,
    cost: c(45),
    visible: (s) => s.stats.shrunk >= 4,
    done: 'Mirror up in the corner. People stand up straighter.',
  },
  {
    id: 'pizza-friday',
    name: 'Pizza Friday',
    voice: 'Morale problems have a cheese-based solution.',
    effect: 'Unlocks Order Pizza on Staff: +15% morale for 3 minutes.',
    era: 1,
    cost: c(20),
    visible: (s) => s.staff.length >= 2 && s.morale < 0.97,
    done: 'Pizza Friday approved. Fridays are any day you choose.',
  },
  {
    id: 'punch-card',
    name: 'Punch Card',
    voice: 'Ten punches, one free can. Costs you later, brings them back now.',
    effect: 'Loyalty tier 1: +8% demand, 3% of revenue owed back as rewards.',
    era: 1,
    cost: c(80),
    visible: (s) => s.menus.marketing && s.baskets >= 1000,
    run: (s) => {
      s.loyalty.tier = Math.max(1, s.loyalty.tier)
      queueTutorial(s, 'loyalty')
    },
    done: 'Punch cards printed. Regulars start keeping them in wallets.',
  },
  {
    id: 'reach-in',
    name: 'Reach-in Cooler Permit',
    voice: 'The city wants a form for anything with a compressor.',
    effect: 'Opens the Cold track in Build. Coolers slow spoilage and allow Dairy.',
    era: 1,
    cost: c(60),
    visible: (s) => (s.categories.produce && s.stats.spoiled >= 3) || s.era >= 2,
    run: (s) => {
      unlockMenu(s, 'build')
    },
    done: 'Cooler permit filed. Cold track open in Build.',
  },
  {
    id: 'dairy-case',
    name: 'Dairy Case',
    voice: 'Milk is a margin with a countdown.',
    effect: 'Unlocks Dairy. High margin, spoils in about 2.5 minutes.',
    era: 1,
    cost: c(150),
    visible: (s) => had(s, 'reach-in'),
    blocked: (s) => ((s.builds.cold ?? 0) >= 1 ? null : 'Needs a Reach-in Cooler (Build → Cold).'),
    run: (s) => {
      s.categories.dairy = true
      queueTutorial(s, 'dairy')
    },
    done: 'Dairy case plugged in and humming.',
  },
  {
    id: 'staff-room',
    name: 'Staff Room',
    voice: 'A chair, a kettle, a door that closes.',
    effect: '+5% morale ceiling.',
    era: 1,
    cost: c(150),
    visible: (s) => s.staff.length >= 3,
    done: 'Staff room cleared out. The kettle is already overused.',
  },
  {
    id: 'coffee-permit',
    name: 'Coffee Cart Permit',
    voice: 'Commuters walk past at 7am holding money.',
    effect: 'Opens Ventures and the Coffee Cart.',
    era: 1,
    cost: c(120),
    visible: (s) => s.era >= 1 && s.baskets >= 1500,
    run: (s) => {
      unlockMenu(s, 'ventures')
    },
    done: 'Cart permit approved. Ventures open.',
  },
  {
    id: 'passbook',
    name: 'Passbook Savings',
    voice: 'A little blue book. The bank pays you to leave money alone.',
    effect: 'Opens Invest. Deposit spare cash for slow, safe interest.',
    era: 1,
    cost: c(50),
    visible: (s) => s.lifetimeRevenue >= 1500,
    run: (s) => unlockMenu(s, 'invest'),
    done: 'Passbook opened at the branch on the corner.',
  },
  {
    id: 'nephew-float',
    name: 'Nephew’s Float',
    voice: 'Your nephew offers eighty dollars. He wants a hundred and twenty back. He is very patient.',
    effect: '+$80 now. $120 owed, repaid from 10% of revenue. No interest beyond that.',
    era: 1,
    cost: c(0),
    visible: (s) => s.era >= 1 && s.debt.taken === 0 && s.staff.length >= 1 && s.cash < 30,
    run: (s) => {
      s.cash += 80
      s.debt.owed += 120
      s.debt.taken += 1
      unlockMenu(s, 'books')
    },
    done: 'Nephew’s float accepted. He sends a thumbs-up emoji.',
  },
  {
    id: 'back-office',
    name: 'Back-Office Desk',
    voice: 'Somebody needs to think about the store instead of standing in it.',
    effect: 'Opens the back office: Analysts make Attention, Archives hold it. Memos start costing Attention.',
    era: 1,
    cost: c(80),
    visible: (s) => s.era >= 1 && s.baskets >= 1200,
    run: (s) => {
      s.compute.unlocked = true
      s.compute.archives += s.empire.perks['extra-archive'] ?? 0
      queueTutorial(s, 'compute')
    },
    done: 'Desk assembled in the back. One analyst, one filing cabinet.',
  },

  // ── Era 1: attention memos ────────────────────────────────────────────────
  {
    id: 'pallet-jack',
    name: 'Pallet Jack',
    voice: 'Hydraulic. Squeaks. Moves a week of stock in one pull.',
    effect: 'Staff unpack +25%.',
    era: 1,
    cost: c(50, 750),
    visible: (s) => s.compute.unlocked && s.staff.length >= 1,
    done: 'Pallet jack in service. Clerks look relieved.',
  },
  {
    id: 'second-wholesaler',
    name: 'Second Wholesaler',
    voice: 'Cheaper, slower, and sometimes the truck is lighter than the invoice.',
    effect: 'Supplier B: 15% cheaper, 30s delivery, 2-crate minimum, sometimes short-ships.',
    era: 1,
    cost: c(40, 1000),
    visible: (s) => s.compute.unlocked,
    run: (s) => {
      unlockMenu(s, 'suppliers')
      queueTutorial(s, 'suppliers')
    },
    done: 'Second wholesaler added to the speed dial.',
  },
  {
    id: 'weekly-circular',
    name: 'Weekly Circular',
    voice: 'Same ads, but on a schedule people expect.',
    effect: 'Each ad level is worth +4% more.',
    era: 1,
    cost: c(100, 1200),
    visible: (s) => s.compute.unlocked && s.ads >= 3,
    done: 'Weekly circular in every mailbox on Thursdays.',
  },
  {
    id: 'weather-radio',
    name: 'Weather Radio',
    voice: 'AM band, static, and a man who says “partly.”',
    effect: 'Shows tomorrow’s weather on the Floor.',
    era: 1,
    cost: c(30, 500),
    visible: (s) => s.compute.unlocked && s.stats.weatherDays >= 1,
    done: 'Weather radio taped to the register. Tomorrow has a forecast.',
  },
  {
    id: 'inspector-prep',
    name: 'Prep for the Inspector',
    voice: 'Wipe-down checklist, laminated. Initial every hour.',
    effect: 'Inspection meter fills 40% slower.',
    era: 1,
    cost: c(60, 1500),
    visible: (s) => s.compute.unlocked && (s.inspection.meter > 0.2 || s.stats.inspections > 0),
    done: 'Inspection prep binder in place.',
  },
  {
    id: 'misting-bar',
    name: 'Misting Bar',
    voice: 'A fine spray over the lettuce. It looks fresh because it stays fresh.',
    effect: 'Produce lasts 40% longer.',
    era: 1,
    cost: c(120, 1500),
    visible: (s) => s.compute.unlocked && s.categories.produce,
    done: 'Misting bar installed. The greens glisten.',
  },
  {
    id: 'radio-spot',
    name: 'Radio Spot',
    voice: 'Thirty seconds between traffic and weather.',
    effect: '+15% demand.',
    era: 1,
    cost: c(250, 2500),
    visible: (s) => s.compute.unlocked && s.menus.marketing,
    done: 'Radio spot running on the morning show.',
  },
  {
    id: 'night-latch',
    name: 'Night Latch',
    voice: 'A lock that opens late. Somebody has to be awake behind it.',
    effect: 'Unlocks Night Clerks. Hours can go up to 2.0×.',
    era: 1,
    cost: c(250, 3000),
    visible: (s) => s.compute.unlocked && s.hours >= 1.3,
    run: (s) => queueTutorial(s, 'night'),
    done: 'Night latch fitted. Late hours possible.',
  },
  {
    id: 'pallet-chain',
    name: 'Pallet Jack Chain',
    voice: 'Three pallet jacks in a train. The stockroom sounds like a freight yard.',
    effect: 'Staff unpack +50%.',
    era: 1,
    cost: c(300, 4000),
    visible: (s) => had(s, 'pallet-jack') && s.staff.length >= 3,
    done: 'Pallet chain rolling. Crates empty themselves, almost.',
  },
  {
    id: 'express-lane',
    name: 'Express Lane',
    voice: '“10 items or fewer.” Enforced by a cashier with a look.',
    effect: 'Checkout capacity ×1.4.',
    era: 1,
    cost: c(300, 3000),
    visible: (s) => s.compute.unlocked && s.staff.some((m) => m.role === 'cashier'),
    done: 'Express lane opened. The line moves.',
  },
  {
    id: 'gold-punch',
    name: 'Gold Punch Card',
    voice: 'Shinier card, deeper discount, more loyal regulars.',
    effect: 'Loyalty tier 2: +14% demand, 6% of revenue owed back as rewards.',
    era: 1,
    cost: c(300, 3000),
    visible: (s) => had(s, 'punch-card') && s.compute.unlocked,
    run: (s) => {
      s.loyalty.tier = 2
    },
    done: 'Gold cards issued to the regulars.',
  },
  {
    id: 'big-ideas',
    name: 'Big Ideas Jack',
    voice: 'When the filing cabinet is full, thoughts spill onto napkins. Keep the napkins.',
    effect: 'While Attention is full, Analysts produce Ideas.',
    era: 1,
    cost: c(0, 1000),
    visible: (s) => s.compute.unlocked && s.stats.attentionFilled >= 1,
    run: (s) => {
      s.compute.ideasUnlocked = true
      queueTutorial(s, 'ideas')
    },
    done: 'Napkin drawer installed. Ideas now accumulate when Attention is full.',
  },
  {
    id: 'scanner-array',
    name: 'Scanner Array',
    voice: 'A grid of diodes behind the desk. Measure once — Attention arrives in a burst. Unstable. Never negative.',
    effect: 'Unlocks the Scanner Array: press it for a burst of Attention every few seconds.',
    era: 1,
    /** Ideas 5 when you have them; otherwise mid cash so the desk still opens. */
    cost: (s) => (s.compute.ideas >= 5 ? { ideas: 5 } : { cash: 120 }),
    visible: (s) => s.compute.unlocked && s.compute.ideasUnlocked,
    run: (s) => {
      s.compute.scanner = true
      queueTutorial(s, 'scanner')
    },
    done: 'Scanner Array humming. Backroom has the big pulse button.',
  },
  {
    id: 'clipboard-rounds',
    name: 'Clipboard Rounds',
    voice: 'Walk the store every hour with a clipboard. Fix what you see.',
    effect: 'Inspection meter drains twice as fast.',
    era: 1,
    cost: c(80, 4000),
    visible: (s) => had(s, 'inspector-prep'),
    done: 'Clipboard rounds on the schedule.',
  },
  {
    id: 'rain-plan',
    name: 'Rain Plan',
    voice: 'Umbrellas by the door, soup on the endcap, fans on the produce.',
    effect: 'Rain bonus doubled; heat spoilage penalty halved.',
    era: 1,
    cost: c(100, 2500),
    visible: (s) => had(s, 'weather-radio'),
    done: 'Rain plan pinned to the corkboard.',
  },
  {
    id: 'mealkit-license',
    name: 'Meal Kit License',
    voice: 'A recipe card and four vegetables is a product now.',
    effect: 'Unlocks the Meal Kits venture. Turns produce into cash.',
    era: 1,
    cost: c(400, 3000),
    visible: (s) => had(s, 'coffee-permit') && s.categories.produce && s.compute.unlocked,
    done: 'Meal kit license framed above the prep table.',
  },
  {
    id: 'auto-order',
    name: 'Auto-Order Clipboard',
    voice: 'A clipboard by the phone with a number circled: call when below this.',
    effect: 'Unlocks auto-restock: fills the backroom at today’s price, emptiest aisle first.',
    era: 1,
    cost: c(200, 6000),
    visible: (s) => s.compute.unlocked && s.stats.ordersPlaced >= 30,
    run: (s) => {
      unlockMenu(s, 'suppliers')
      queueTutorial(s, 'autorestock')
    },
    done: 'Auto-order clipboard hanging by the phone.',
  },
  {
    id: 'buying-club',
    name: 'Buying Club',
    voice: 'Six corner stores, one phone call, better prices for all of you.',
    effect: 'Wholesale −10%.',
    era: 1,
    cost: c(500, 5000),
    visible: (s) => had(s, 'second-wholesaler') && s.stats.ordersPlaced >= 50,
    done: 'Joined the buying club. Invoices shrink.',
  },
  {
    id: 'price-lock',
    name: 'Price Lock Desk',
    voice: 'A stamped form and a phone to the yard. Catch a dip, freeze it for three minutes.',
    effect: 'Unlocks Price Lock in Suppliers: pay about 8 crates to hold crate prices for 3 minutes.',
    era: 1,
    cost: c(200, 2500),
    visible: (s) => had(s, 'second-wholesaler') && s.compute.unlocked && s.stats.ordersPlaced >= 20,
    done: 'Price Lock desk open. Catch a dip, then freeze it.',
  },
  {
    id: 'butcher-block',
    name: 'Butcher Block',
    voice: 'Sharp knives, cold room, expensive mistakes.',
    effect: 'Unlocks Meat. Highest margin, spoils in about 90 seconds. Needs a Walk-in.',
    era: 1,
    cost: c(500, 3000),
    visible: (s) => s.categories.dairy && s.compute.unlocked,
    blocked: (s) => ((s.builds.cold ?? 0) >= 2 ? null : 'Needs a Walk-in Cooler (Build → Cold).'),
    run: (s) => {
      s.categories.meat = true
    },
    done: 'Butcher block installed. Meat counter open.',
  },
  {
    id: 'deli-case',
    name: 'Deli Case',
    voice: 'Sliced to order. The board wilts if you blink.',
    effect: 'Unlocks Deli. High margin, spoils in about 2 minutes.',
    era: 2,
    cost: c(800),
    visible: (s) => s.era >= 2 && s.categories.meat,
    run: (s) => {
      s.categories.deli = true
    },
    done: 'Deli case lit. Knives out.',
  },
  {
    id: 'bakery-oven',
    name: 'Bakery Oven',
    voice: 'Bread sells itself until noon. Then it is just bread.',
    effect: 'Unlocks Bakery. Strong morning pull, quiet afternoon.',
    era: 2,
    cost: c(900),
    visible: (s) => s.era >= 2 && (s.categories.produce || s.stores.length >= 2),
    run: (s) => {
      s.categories.bakery = true
    },
    done: 'Oven fired. Pastries until midday.',
  },
  {
    id: 'frozen-aisle',
    name: 'Frozen Aisle',
    voice: 'Quiet bags that never wilt — if the cold holds.',
    effect: 'Unlocks Frozen. Needs plant or tunnel coverage for full pull.',
    era: 3,
    cost: c(12_000),
    visible: (s) => s.era >= 3 || had(s, 'cold-plant-permit'),
    run: (s) => {
      s.categories.frozen = true
    },
    done: 'Frozen doors fogging. Stock the tunnel.',
  },

  // ── Era 1: ideas memos ────────────────────────────────────────────────────
  {
    id: 'slogan',
    name: 'Slogan Contest',
    voice: 'Customers vote. “Fresher than yesterday” wins.',
    effect: '+10% demand.',
    era: 1,
    cost: c(0, 0, 10),
    visible: (s) => s.compute.ideasUnlocked,
    done: 'New slogan painted over the door.',
  },
  {
    id: 'market-almanac',
    name: 'Market Almanac',
    voice: 'Ten years of wholesale prices in a spiral notebook.',
    effect: 'Crate price dips go deeper, and you can see the usual price.',
    era: 1,
    cost: c(0, 2000, 25),
    visible: (s) => s.compute.ideasUnlocked,
    done: 'Almanac open on the desk. Prices have patterns.',
  },
  {
    id: 'window-lettering',
    name: 'Window Lettering',
    voice: 'Gold leaf, hand-painted. The store has a name now.',
    effect: '+8% demand.',
    era: 1,
    cost: c(200, 0, 35),
    visible: (s) => s.compute.ideasUnlocked && s.stats.ideasEarned >= 20,
    done: 'Window lettered. People photograph it.',
  },
  {
    id: 'planogram',
    name: 'Planogram',
    voice: 'A map of every shelf. Things go where hands reach.',
    effect: '+25% demand.',
    era: 1,
    cost: c(0, 6000, 60),
    visible: (s) => had(s, 'slogan'),
    done: 'Planogram taped to the backroom door. Every facing has a reason.',
  },
  {
    id: 'private-label-sku',
    name: 'Private Label SKU',
    voice: 'Your name on a can. Cheaper to buy, better margin, a hint of what comes later.',
    effect: 'Unlocks Private Label stock.',
    era: 1,
    cost: c(1500, 9000, 100),
    visible: (s) => had(s, 'planogram'),
    run: (s) => {
      s.categories.privateLabel = true
    },
    done: 'First private-label can rolls off someone else’s line.',
  },
  {
    id: 'lot-survey',
    name: 'Survey the Lot',
    voice: 'The empty lot next door has a For Sale sign and a phone number.',
    effect: 'Opens Land: expansions, including buying the lot.',
    era: 1,
    cost: c(500, 5000),
    visible: (s) => s.compute.unlocked && s.lifetimeRevenue >= LOT_SURVEY_LIFETIME,
    blocked: (s) =>
      (s.depth?.invoicesOnTime ?? 0) >= DEPTH.invoiceOnTimeNeedLot
        ? null
        : `Pay ${DEPTH.invoiceOnTimeNeedLot} invoices on time first (${s.depth?.invoicesOnTime ?? 0}/${DEPTH.invoiceOnTimeNeedLot}).`,
    run: (s) => {
      unlockMenu(s, 'land')
      queueTutorial(s, 'land')
    },
    done: 'Surveyor’s report on file. Land menu open.',
  },

  // Era 0–1 flavor memos (small, cheap, mild hooks)
  ...FLAVOR_MEMOS,
  ...FLAVOR_MEMOS_MORE,

  // Era 2 memos (chain, capital, doctrines, ventures)
  ...ERA2_MEMOS,

  // ── Eras 3–6 (from LATE_MEMOS spine) ─────────────────────────────────────
  {
    id: 'cold-plant-permit',
    name: 'Cold Plant Permit',
    voice: 'Compressors the size of trucks. The county wants forms.',
    effect: 'Unlock Cold menu and plant builds.',
    era: 3,
    cost: c(150_000, 4000),
    visible: (s) => {
      if (s.autonomous) return true
      if ((s.builds.cold ?? 0) < 2 || s.stores.length < 3) return false
      if ((s.depth?.flyerWeeks ?? 0) < DEPTH.flyerWeeksNeed) return false
      if ((s.depth?.hotTraitWalks ?? 0) < DEPTH.hotTraitWalkNeed) return false
      if (matchedStoreCount(s) < DEPTH.matchedStoresNeed) return false
      if ((s.depth?.stars ?? 0) < DEPTH.coldPermitStarMin) return false
      if (!s.depot && !s.depth?.contracts?.commissary) return false
      return true
    },
    blocked: (s) => coldPermitBlocked(s),
    run: (s) => {
      setEra(s, 3)
      unlockMenu(s, 'cold')
      queueTutorial(s, 'cold')
    },
    done: 'Cold Plant Permit stamped. The line needs plants.',
  },
  {
    id: 'tank-farm',
    name: 'Tank Farm Spec',
    voice: 'Insurance in steel cylinders.',
    effect: 'Opens Tank Farm buildings: more cold backup.',
    era: 3,
    cost: c(120_000, 2000),
    visible: (s) => had(s, 'cold-plant-permit') && s.cold.plants >= 1,
    run: (s) => unlockMenu(s, 'cold'),
    done: 'Tank Farm spec on the wall. Buffer the line.',
  },
  {
    id: 'momentum',
    name: 'Momentum Clause',
    voice: 'While freshness holds, everything compounds. When it slips, auto-shed.',
    effect: 'Turns on the cold bonus. A power dip can only drop freshness to 25%.',
    era: 3,
    cost: c(400_000, 5000, 40),
    visible: (s) => had(s, 'tank-farm') && s.cold.tanks >= 1,
    run: (s) => {
      enableMomentum(s)
      queueTutorial(s, 'momentum')
    },
    done: 'Momentum Clause signed. Keep supply ahead of demand.',
  },
  {
    id: 'quadratic-plants',
    name: 'County Emptying',
    voice: 'One memo. Every plant counts twice. The region notices.',
    effect: 'Quadratic plant multiplier (once).',
    era: 3,
    cost: c(4_000_000, 8000, 80),
    visible: (s) => had(s, 'momentum') && s.cold.plants >= 3,
    run: (s) => enableQuadratic(s),
    done: 'County Emptying: plants count twice. Yield will vanish.',
  },
  {
    id: 'lobby-office',
    name: 'Lobby Retainer',
    voice: 'A polite person who knows zoning.',
    effect: 'Open Politics; Political Capital wallet.',
    era: 3,
    cost: c(300_000, 3000),
    visible: (s) => had(s, 'cold-plant-permit') && ((s.builds.civic ?? 0) >= 1 || s.empire.level >= 3),
    run: (s) => {
      openPolitics(s)
      queueTutorial(s, 'politics')
    },
    done: 'Lobby retainer signed. Politics open.',
  },
  {
    id: 'monopoly-watch',
    name: 'Acquisition Desk',
    voice: 'Buy neighbors before they form a committee.',
    effect: 'Region acquisition actions.',
    era: 3,
    cost: c(1_500_000, 4000, 20),
    visible: (s) => had(s, 'lobby-office'),
    run: (s) => unlockMenu(s, 'politics'),
    done: 'Acquisition Desk staffed.',
  },
  {
    id: 'leave-region',
    name: 'Leave the Region',
    voice: 'Pack the brand. The map gets bigger.',
    effect: 'Lets you leave the region once its supply is used up.',
    era: 3,
    cost: c(30_000_000, 10_000, 50),
    visible: (s) => had(s, 'monopoly-watch') && s.cold.yieldLeft <= 0,
    blocked: (s) => {
      if (s.politics.capital < 15) return 'Need 15 Political Capital.'
      if ((s.depth?.cooler?.logsSigned ?? 0) < DEPTH.coolerLogNeed) {
        return `Sign ${DEPTH.coolerLogNeed} cooler logs.`
      }
      const blasts = (s.cold.plantList ?? []).filter((p) => p.kind === 'blast').length
      const tunnels = (s.cold.plantList ?? []).filter((p) => p.kind === 'tunnel').length
      if (blasts < 1) return 'Need a blast freezer plant.'
      if (tunnels < 1) return 'Need a tunnel cold plant.'
      if (!s.depth?.leadsOnBoard?.fresh || !s.depth?.leadsOnBoard?.cold) {
        return 'Put Fresh and Cold leads on the Shift Board at least once.'
      }
      if ((s.depth?.stars ?? 0) < DEPTH.leaveStarMin) {
        return `Need stars ≥ ${DEPTH.leaveStarMin}.`
      }
      return null
    },
    run: (s) => leaveRegion(s),
    done: 'Left the region. The map gets bigger.',
  },
  {
    id: 'private-label-works',
    name: 'Private-Label Works',
    voice: 'Your name on the line, not just the can.',
    effect: 'Opens the factory path in Build.',
    era: 3,
    cost: c(2_000_000, 6000, 60),
    visible: (s) => had(s, 'cold-plant-permit') && s.categories.privateLabel,
    run: (s) => {
      s.builds.production = Math.max(s.builds.production ?? 0, 2)
      s.brand = Math.min(1, s.brand + 0.05)
    },
    done: 'Private-label works humming. Brand on every line.',
  },
  {
    id: 'ocean-lane',
    name: 'Ocean Lane Charter',
    voice: 'Fuel, weather, and a schedule that lies.',
    effect: 'Open Logistics; first freighter lane.',
    era: 4,
    cost: c(60_000_000, 5000),
    visible: (s) => s.era >= 4 || s.politics.leftRegion,
    run: (s) => {
      unlockMenu(s, 'logistics')
      s.categories.import = true
      if (s.fleet.lanes < 1) {
        if (!s.fleet.laneList) s.fleet.laneList = []
        if (!s.fleet.nextLaneId) s.fleet.nextLaneId = 1
        const id = `lane-${s.fleet.nextLaneId++}`
        s.fleet.laneList.push({ id, route: 'spice-route', fuel: 40 })
        s.fleet.lanes = s.fleet.laneList.length
        // Manifest assigned on the Dispatch Board — no auto-match.
        s.fuel = Math.max(s.fuel, 60)
      }
      queueTutorial(s, 'logistics')
    },
    done: 'First sea route on the board. Keep it fuelled.',
  },
  {
    id: 'franchise-kit',
    name: 'Franchise Kit',
    voice: 'Partners grow faster. Brand drifts unless sealed.',
    effect: 'Lets you open franchises. They wear on Brand a little; it heals.',
    era: 4,
    cost: c(150_000_000, 4000, 30),
    visible: (s) => had(s, 'ocean-lane') || s.fleet.lanes >= 1,
    run: (s) => unlockMenu(s, 'logistics'),
    done: 'Franchise kit printed. Franchises wear on Brand a little; it heals.',
  },
  {
    id: 'fuel-buffer',
    name: 'Fuel Buffer Policy',
    voice: 'Never launch empty.',
    effect: 'More fuel capacity; routes run more reliably.',
    era: 4,
    cost: c(40_000_000, 2000),
    visible: (s) => had(s, 'ocean-lane') || !!s.menus.logistics,
    done: 'Fuel buffer policy posted. Never launch empty.',
  },
  {
    id: 'control-tower',
    name: 'Control Tower',
    voice: 'Someone has to say which ocean matters today.',
    effect: 'Starts earning Control and lets you set route priorities.',
    era: 4,
    cost: c(500_000_000, 8000, 40),
    visible: (s) => s.fleet.lanes >= 3 || (had(s, 'ocean-lane') && s.fleet.lanes >= 1),
    run: (s) => {
      s.control = Math.max(s.control, 10)
      unlockMenu(s, 'logistics')
    },
    done: 'Control Tower staffed. Fuelled routes now earn Control.',
  },
  {
    id: 'barge-berth',
    name: 'Seed Barge Berth',
    voice: 'A dock that points at the dark.',
    effect: 'Opens Fleet and the barge charter.',
    era: 5,
    cost: c(3_000_000_000, 12_000, 100),
    visible: (s) => s.era >= 4 && (s.autonomous || s.fleet.lanes >= 1 || s.control >= 5),
    blocked: (s) => {
      const star = starMemoBlock(s)
      if (star) return star
      if ((s.depth?.stars ?? 0) < DEPTH.bargeStarMin) {
        return `Need stars ≥ ${DEPTH.bargeStarMin}.`
      }
      if ((s.depth?.dispatch?.cleanManifests ?? 0) < DEPTH.cleanManifestsNeed) {
        return `Need ${DEPTH.cleanManifestsNeed} clean manifests.`
      }
      if (!s.staff.some((m) => m.role === 'dispatcher' || m.role === 'purser')) {
        return 'Hire a Dispatcher or Purser.'
      }
      const handled = s.depth?.defectionsHandled ?? 0
      const loyal = (s.fleet.franchiseList ?? []).filter((f) => !f.defected).length
      if (handled < 1 && loyal < 1) return 'Win back a defection, or hold one franchise.'
      if (!s.categories.import) return 'Unlock Import first.'
      if (!s.depth?.contracts?.portBroker) return 'Unlock Port Broker.'
      if ((s.depth.invoices ?? []).some((i) => !i.paid && i.cat === 'import')) {
        return 'Clear import invoices.'
      }
      if (!s.depth?.flagship?.globeCredited) return 'Refile flagship after Import.'
      return null
    },
    run: (s) => {
      setEra(s, 5)
      unlockMenu(s, 'fleet')
      queueTutorial(s, 'charter')
    },
    done: 'Berth built. The dark has a dock number.',
  },
  {
    id: 'charter-opener',
    name: 'Charter Opener',
    voice: 'Shell, replication, survey, transit. Allocate carefully.',
    effect: '+6 Charter points to spend.',
    era: 5,
    cost: c(0, 0, 0),
    visible: (s) => had(s, 'barge-berth') || s.fleet.launched,
    blocked: (s) => (s.read >= 10 ? null : 'Need 10 Read.'),
    run: (s) => {
      s.read = Math.max(0, s.read - 10)
      s.fleet.charterPool += 6
      queueTutorial(s, 'charter')
    },
    done: 'Charter opener funded. Allocate before you launch hard.',
  },
  {
    id: 'guardian-shell',
    name: 'Guardian Shell',
    voice: 'Cheap. One-time. Keeps the last barge alive.',
    effect: 'Emergency Guardian preset before extinction.',
    era: 5,
    cost: c(5000),
    visible: (s) =>
      (s.fleet.launched || s.fleet.barges > 0) &&
      (s.fleet.barges <= 2 || s.fleet.warOn || !s.fleet.guardianUsed),
    run: (s) => {
      applyGuardianPreset(s)
      queueTutorial(s, 'guardian')
    },
    done: 'Guardian Shell applied. Last barge protected.',
  },
  {
    id: 'elliptic-hull',
    name: 'Elliptic Hull',
    voice: 'Less shell, more replication, then survey.',
    effect: 'Hull efficiency: +2 replication bias on next allocate.',
    era: 5,
    cost: c(40_000, 5000, 20),
    visible: (s) =>
      had(s, 'charter-opener') &&
      Object.values(s.fleet.charter).reduce((a, n) => a + Math.max(0, n), 0) >= 6,
    run: (s) => {
      s.fleet.charter.replication = (s.fleet.charter.replication ?? 0) + 2
    },
    done: 'Elliptic hull: replication leans forward.',
  },
  {
    id: 'reboot-fleet',
    name: 'Reboot Fleet',
    voice: 'Refund Charter. Respec. No shame.',
    effect: 'Respec Charter points. Fee: a slice of cash on hand.',
    era: 5,
    cost: (s) => ({ cash: Math.ceil(rebootFee(s)), attention: 0, ideas: 0 }),
    visible: (s) => s.fleet.launched,
    run: (s) => rebootFleet(s),
    repeatable: true,
    again: true,
    done: 'Fleet rebooted. Charter refunded.',
  },
  {
    id: 'off-brand-war',
    name: 'Off-Brand Contact',
    voice: 'Someone else is stocking the void.',
    effect: 'Lets you take on Off-Brand and earn Legacy.',
    era: 5,
    cost: c(10_000, 2000),
    visible: (s) => s.fleet.launched && s.fleet.biomass < s.fleet.biomassMax * 0.7,
    run: (s) => startDriftWar(s),
    done: 'Off-Brand on the scope. Drift war is live.',
  },
  {
    id: 'universal-ration',
    name: 'Universal Ration',
    voice: 'Every basket that can be filled has been named.',
    effect: 'Open ending choice.',
    era: 6,
    cost: c(0),
    visible: (s) => s.era >= 6 || (s.fleet.biomass <= 0 && s.fleet.launched),
    run: (s) => {
      if (s.era < 6) setEra(s, 6)
      queueTutorial(s, 'endings')
      unlockMenu(s, 'fleet')
    },
    done: 'Universal Ration filed. Accept or Reject.',
  },
  {
    id: 'cryo-bay-desk',
    name: 'Cryo Bay Desk',
    voice: 'Frost bricks leave the berth with a named facing.',
    effect: 'Teaches cryo bay rides — Fleet rides count toward Era 6.',
    era: 5,
    cost: c(50_000, 800),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    blocked: (s) =>
      s.staff.some((m) => m.role === 'cryoTech') ? null : 'Hire a Cryo Tech first.',
    run: (s) => {
      unlockMenu(s, 'fleet')
    },
    done: 'Cryo Bay Desk open. Ride frost from Fleet.',
  },
  {
    id: 'hold-draft-desk',
    name: 'Hold Draft Desk',
    voice: 'Hungry laws rewrite themselves while stars freeze.',
    effect: 'Opens Hungry drafts at the Hold — Continue still wants stamps.',
    era: 6,
    cost: c(80_000, 1200),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    blocked: (s) =>
      s.staff.some((m) => m.role === 'quartermaster' || m.role === 'lawRunner')
        ? null
        : 'Hire a Quartermaster or Law Runner.',
    run: (s) => {
      unlockMenu(s, 'fleet')
    },
    done: 'Hold Draft Desk stamped. Draft Hungry laws on Fleet.',
  },
  {
    id: 'climate-stockroom',
    name: 'Climate Stockroom',
    voice: 'Guests empty the aisle; a stocked world fills it again.',
    effect: 'Teaches climate restock from Planets after a guest starve.',
    era: 7,
    cost: c(200_000, 2000),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      unlockMenu(s, 'planets')
    },
    done: 'Climate Stockroom keyed. Restock from Planets.',
  },
  {
    id: 'bonded-customs',
    name: 'Bonded Customs Slip',
    voice: 'A sealed crate waits on a stamp: spoil, tariff, or delay.',
    effect: 'Teaches bonded release at Exchange after a stop settles.',
    era: 8,
    cost: c(400_000, 3000),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    blocked: (s) =>
      s.staff.some((m) => m.role === 'customsClerk' || m.role === 'broker')
        ? null
        : 'Hire a Customs Clerk or Broker.',
    run: (s) => {
      unlockMenu(s, 'exchange')
    },
    done: 'Bonded Customs Slip filed. Release from Exchange.',
  },
  {
    id: 'accept-exile',
    name: 'Accept Exile',
    voice: 'Another universe. Cosmetics keep. Appetite resets.',
    effect: 'Prestige Accept — bumps groceryUniverses.',
    era: 6,
    cost: c(0),
    visible: (s) => had(s, 'universal-ration') || (s.era >= 6 && s.fleet.biomass <= 0),
    blocked: (s) => (s.endingChoice ? 'Ending already chosen.' : null),
    run: (s) => acceptEnding(s),
    done: 'Accept Exile — hungry universe queued.',
  },
  {
    id: 'reject-silence',
    name: 'Reject',
    voice: 'Disassemble. Gallery mythic. Silence.',
    effect: 'Reject: end the run quietly, with no new-game bonus.',
    era: 6,
    cost: c(0),
    visible: (s) => had(s, 'universal-ration') || (s.era >= 6 && s.fleet.biomass <= 0),
    blocked: (s) => (s.endingChoice ? 'Ending already chosen.' : null),
    run: (s) => rejectEnding(s),
    done: 'Reject — silence and a plaque.',
  },

  // ── Standing-order forks (bias + reveal; never lock aisles/eras/endings) ──
  {
    id: 'night-store',
    name: 'Night Store',
    voice: 'The latch stays late. The quiet hours become a habit.',
    effect: 'Reveals Closer · +2% night efficiency.',
    era: 1,
    cost: c(40, 400),
    fork: 'hours-posture',
    visible: (s) => s.era >= 1 && s.baskets >= 200,
    blocked: (s) => {
      const other = forkTaken(s, 'hours-posture', 'night-store')
      return other ? `Other standing order filed: ${other}.` : null
    },
    done: 'Night Store filed. The closer’s shift has a name.',
  },
  {
    id: 'morning-rush',
    name: 'Morning Rush',
    voice: 'Doors open early. Coffee first, cans second.',
    effect: 'Reveals Sidewalk Bench early · +2% morning demand.',
    era: 1,
    cost: c(40, 400),
    fork: 'hours-posture',
    visible: (s) => s.era >= 1 && s.baskets >= 200,
    blocked: (s) => {
      const other = forkTaken(s, 'hours-posture', 'morning-rush')
      return other ? `Other standing order filed: ${other}.` : null
    },
    done: 'Morning Rush filed. The first hour owns the day.',
  },
  {
    id: 'tight-ship',
    name: 'Tight Ship',
    voice: 'Count everything. Theft becomes a story you refuse to tell.',
    effect: 'Shows anti-theft upgrades early · cuts theft a little.',
    era: 1,
    cost: c(50, 500),
    fork: 'shelf-posture',
    visible: (s) => s.era >= 1 && (s.stats.shrunk > 0 || s.stats.ordersPlaced >= 5),
    blocked: (s) => {
      const other = forkTaken(s, 'shelf-posture', 'tight-ship')
      return other ? `Other standing order filed: ${other}.` : null
    },
    done: 'Tight Ship filed. The clipboard trusts nobody.',
  },
  {
    id: 'full-shelves',
    name: 'Full Shelves',
    voice: 'Empty facings are a confession. Keep them honest.',
    effect: 'Shows shelf-space upgrades early · +3% shelf space.',
    era: 1,
    cost: c(50, 500),
    fork: 'shelf-posture',
    visible: (s) => s.era >= 1 && s.stats.sold >= 80,
    blocked: (s) => {
      const other = forkTaken(s, 'shelf-posture', 'full-shelves')
      return other ? `Other standing order filed: ${other}.` : null
    },
    done: 'Full Shelves filed. Gaps get filled before lunch.',
  },
  {
    id: 'flagship-memo',
    name: 'Flagship Memo',
    voice: 'One door is the museum. The others are footnotes.',
    effect: 'Shows more Floor and Brand upgrades · +3% shoppers at the flagship.',
    era: 2,
    cost: c(200, 2000),
    fork: 'chain-posture',
    visible: (s) => s.era >= 2,
    blocked: (s) => {
      const other = forkTaken(s, 'chain-posture', 'flagship-memo')
      return other ? `Other standing order filed: ${other}.` : null
    },
    done: 'Flagship Memo filed. The first door stays first.',
  },
  {
    id: 'many-doors-memo',
    name: 'Many Doors Memo',
    voice: 'Keys on a ring. Every neighborhood gets a copy.',
    effect: 'Shows store-cost upgrades early · −3% on your next store.',
    era: 2,
    cost: c(200, 2000),
    fork: 'chain-posture',
    visible: (s) => s.era >= 2,
    blocked: (s) => {
      const other = forkTaken(s, 'chain-posture', 'many-doors-memo')
      return other ? `Other standing order filed: ${other}.` : null
    },
    done: 'Many Doors Memo filed. The ring gets heavier on purpose.',
  },
  {
    id: 'cold-vault',
    name: 'Cold Vault',
    voice: 'Compressors hum. Perishables get a longer sentence.',
    effect: 'Reveals cold-chain drills · +4% perishable life.',
    era: 3,
    cost: c(400, 3000, 20),
    fork: 'cold-posture',
    visible: (s) => s.era >= 3 || !!s.categories.produce || !!s.categories.dairy,
    blocked: (s) => {
      const other = forkTaken(s, 'cold-posture', 'cold-vault')
      return other ? `Other standing order filed: ${other}.` : null
    },
    done: 'Cold Vault filed. The case stays honest longer.',
  },
  {
    id: 'dry-empire',
    name: 'Dry Empire',
    voice: 'Cans and paper. Your name on the label.',
    effect: 'Private Label weight +8%. Categories stay unlockable either way.',
    era: 3,
    cost: c(400, 3000, 20),
    fork: 'cold-posture',
    visible: (s) => s.era >= 3 || !!s.memos['private-label-sku'],
    blocked: (s) => {
      const other = forkTaken(s, 'cold-posture', 'dry-empire')
      return other ? `Other standing order filed: ${other}.` : null
    },
    done: 'Dry Empire filed. The label does the talking.',
  },

  // Amend the Minutes — clear one fork so the other standing order can be filed.
  {
    id: 'amend-minutes',
    name: 'Amend the Minutes',
    voice: 'Scratch out the posture. File the other page.',
    effect: 'Clears one standing-order fork so you can file the sibling. Cost doubles each use.',
    era: 1,
    cost: (s) => ({
      ideas: AMEND_MINUTES.ideas * Math.pow(AMEND_MINUTES.growth, s.stats.amendMinutes ?? 0),
    }),
    visible: (s) => s.compute.ideasUnlocked && FORK_IDS.some((f) => FORK_IDS_OWNED(s, f)),
    blocked: (s) => (FORK_IDS.some((f) => FORK_IDS_OWNED(s, f)) ? null : 'No standing-order fork filed.'),
    again: true,
    run: (s) => {
      // Clear the first owned fork found (player can file Amend again for others).
      for (const fork of FORK_IDS) {
        const pair = FORK_PAIR[fork]
        if (!pair) continue
        const owned = pair.filter((id) => (s.memos[id] ?? 0) > 0)
        if (!owned.length) continue
        for (const id of owned) delete s.memos[id]
        s.stats.amendMinutes = (s.stats.amendMinutes ?? 0) + 1
        log(s, `Amended ${fork}: standing order cleared.`, 'good')
        return
      }
    },
    repeatable: true,
    done: 'Minutes amended. File the other standing order when ready.',
  },

  // Eras 7–12 — survey, freight, seed, signal, seal, the list
  ...HORIZON_MEMOS,

  // Eras 5–12 aisle / dept / rival density (late-depth megaplan Phase 8)
  ...LATE_DEPTH_MEMOS,
  ...LATE_DEPTH_MEMOS_MORE,

  // Standing orders — repeatable operational ranks
  ...STANDING_ORDER_MEMOS,

  // Company and town desks — filed once you use each system
  ...COMPANY_MEMOS,
]

// Ghost lateEras doctrine-* memos removed (they were a Read faucet with no effects).
// Late modifiers live as tournament archetypes / hasDoctrine hooks in later slices.
// Eras 3–6 spine memos are authored inline above (and in HORIZON_MEMOS); lateEras.ts still
// exports ENDING_BEATS / CHARTER for endings.

export const MEMO_BY_ID: Record<string, MemoDef> = Object.fromEntries(MEMOS.map((m) => [m.id, m]))

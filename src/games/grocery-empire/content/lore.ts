import type { MenuId } from './menus'
export {
  LATE_AISLE_LORE,
  LATE_DEPT_LORE,
  LATE_FACING_LORE,
  LATE_RIVAL_LORE,
} from './lateDepthLore'
export { LATE_ROLE_LORE, LATE_POLICY_LORE } from './lateDepthRoleLore'
export { LATE_DEPTH_GUIDE } from './lateDepthGuide'
export { LATE_DEPTH_CATALOG } from './lateDepthCatalog'
export { LATE_UI_COPY } from './lateDepthUiCopy'

/** Spoken when an era chapter opens (ledger + chapter card). */
export const ERA_STORY: Record<
  number,
  { title: string; line: string; epigraph: string }
> = {
  0: {
    title: 'The Counter',
    line: 'Era 0 — feature cans, serve regulars, buy on three price dips, staff the opening shift. Your next step always sits in Next goal at the top.',
    epigraph: 'Every empire begins as a shelf someone kept stocked.',
  },
  1: {
    title: 'Corner Store',
    line: 'Era 1 — run shifts, pay suppliers on time, lay out the shelves, then buy the side yard.',
    epigraph: 'The block knows which door stays lit after dark.',
  },
  2: {
    title: 'Chain',
    line: 'Era 2 — run flyer weeks, match each store to its street, and earn 3.7 stars before the cold permit.',
    epigraph: 'A second keyring is heavier than the first.',
  },
  3: {
    title: 'Cold Chain',
    line: 'Era 3 — keep the cooler log signed, build a blast freezer and a cold tunnel, then leave the region.',
    epigraph: 'Cold is a promise you pay for twice.',
  },
  4: {
    title: 'Autonomous Globe',
    line: 'Era 4 — ship clean manifests, win back a store that left, then build the barge berth.',
    epigraph: 'Distance is just another aisle.',
  },
  5: {
    title: 'Seed Barges',
    line: 'Era 5 — open Cryo, hire a Cryo Tech, ride facings from Fleet, clear pockets, staff Mid, hold Off-Brand, feature ration.',
    epigraph: 'Someone still has to name what gets filled.',
  },
  6: {
    title: 'Hungry Universe',
    line: 'Era 6 — open Reclaim and the Hold, draft Hungry laws, weather Hullwake raids, stamp ration week, then continue / accept / reject.',
    epigraph: 'The counter outlives the clerk who opened it.',
  },
  7: {
    title: 'Pantry of Worlds',
    line: 'Era 7 — open Climate, restock from worlds after guest starves, deepen Survey with a Climate Steward, clear Drift locks, stock well (72% or 85%).',
    epigraph: 'A planet is a shelf that learned a climate.',
  },
  8: {
    title: 'The Exchange',
    line: 'Era 8 — open Bonded and Exchange, stamp spoil/tariff/delay releases, answer Keelmark’s stolen bay, pack convoys (72% / 85% with a stevedore).',
    epigraph: 'A route is a promise with a middle.',
  },
  9: {
    title: 'Cultivars',
    line: 'Era 9 — open Nursery and Greenhouse, lock beds before hauls, answer Verdant trait undercuts, keep season chores. Even a weak year counts.',
    epigraph: 'Seed pays rent in traits.',
  },
  10: {
    title: 'The Signal',
    line: 'Era 10 — open Signalware and Relay, lock facings to posted habits, clear Static jams, land phrases (3 of 4 → 72%; perfect is faster).',
    epigraph: 'Someone was hired to hear the orders.',
  },
  11: {
    title: 'Charter of Groceries',
    line: 'Era 11 — open Treaty and Embassy, seat clauses to unlock facings, sit Concord hearings (bans cool), keep four clauses, then sign.',
    epigraph: 'A stamp is a small law.',
  },
  12: {
    title: 'The Last Aisle',
    line: 'Era 12 — open Last Aisle and Endless, fill Ivo’s list, soften rehearsal scratches, answer Ration Board pressure. Accept needs 85%.',
    epigraph: 'One can, and then the plaque or the standing order.',
  },
}

/** First-time department unlock — short story for the ledger. */
export const MENU_LORE: Partial<Record<MenuId, string>> = {
  floor: 'Floor — the heartbeat. Unpack, price, sell.',
  backroom: 'Backroom opened — crates age here until Unpack puts them on offer.',
  suppliers: 'Suppliers — the walking wholesale price is a river. Learn when to step in.',
  staff: 'Staff — hands that unpack while you watch the needle.',
  marketing: 'Marketing — paper and promises that pull feet through the door.',
  books: 'Books — the tape remembers what the day tried to forget.',
  invest: 'Invest — park cash where rent cannot see it.',
  build: 'Build — pay once for more room. Capacity, not habits.',
  upgrades: 'Upgrades — layered cash trees. Empire rank opens the next band.',
  ventures: 'Ventures — side doors that earn while the main aisle runs.',
  land: 'Land — lots, yards, and the next footprint.',
  strategy: 'Strategy: spend Attention to earn Read, spend Read on strategies.',
  cold: 'Cold — plants and tanks. Freshness with a fuel bill.',
  politics: 'Politics — capital, lobby, leave. Regions have teeth.',
  logistics: 'Logistics — lanes, fuel, Control. Brand drift is a quiet thief.',
  fleet: 'Fleet — barges, cryo bay rides, Hungry drafts, guardians. The shelf reaches orbit.',
  empire: 'Empire — baskets become a rank. Rank opens upgrade bands; trait points buy perks.',
  planets: 'Planets — worlds that restock Climate after a guest starve. Six shelves, three tags.',
  exchange: 'Exchange — bonded stamps, stolen bays, convoys that have to fit.',
  cultivars: 'Cultivars — nursery hauls from locked beds. Forgetting is a weak year, not a loss.',
  signal: 'Signal — habit-locked signalware on the wire. File the modal; three of four will hold.',
  charter: 'Charter — seat clauses to unlock treaty facings, clear Concord’s docket, then stamp.',
  lastaisle: 'Last aisle — Ivo’s list, rehearsal scratches, Ration Board pressure. Staff softens lines.',
  coach: 'Coach opened — replay a lesson when the aisle feels loud again.',
  foundation: 'Foundation — the town noticed the store. Give a little back and it remembers.',
  customers: 'Customers — not one crowd but seven. Each wants something different from you.',
  boardroom: 'Boardroom — someone wants to buy a slice. Cash now, a share of every sale later.',
  market: 'Stock Market — the rivals are on the board now. So are their share prices.',
  cityhall: 'City Hall — there’s an election. Whoever wins writes the rules you trade under.',
  court: 'Courthouse — the first summons. Answer it, or lose by default.',
  press: 'Press — the Gazette is for sale. Own the news, then use it.',
  lab: 'Inventions — a back room, three beakers and an idea about carts that don’t wobble.',
  union: 'Union Hall — the crew has organised. They’ll bring demands; you decide.',
  treasury: 'Treasury — the bank will lend now. Credit is a score; keep it high.',
  execs: 'Executives — six empty chairs at the top. Fill them carefully.',
  property: 'Property — the buildings around you are for sale. So is the corner lot.',
  franchise: 'Licensing — independent grocers want your house brand on their shelves. Pick them well.',
  more: 'More — shop, guide, settings, the soft edges of the run.',
}

/** Basket milestones — story ticks as the score climbs. */
export const BASKET_MILESTONES: { at: number; line: string }[] = [
  { at: 5, line: 'Five baskets. The register has a rhythm now.' },
  { at: 25, line: 'Twenty-five baskets. Regulars start recognizing the chalkboard.' },
  { at: 100, line: 'A hundred baskets. The neighborhood treats the door like weather.' },
  { at: 400, line: 'Four hundred baskets. The corner wants a name.' },
  { at: 1000, line: 'A thousand baskets. Somewhere a clerk tells a story that starts here.' },
  { at: 5000, line: 'Five thousand. The ledger stops feeling like a hobby.' },
  { at: 25000, line: 'Twenty-five thousand. The neighborhood feels small.' },
  { at: 100000, line: 'A hundred thousand baskets. The empire has a shadow.' },
]

/** Flavor blurbs shown atop department panels. */
export const PANEL_LORE: Partial<Record<MenuId, string>> = {
  floor: 'The sales floor is the thesis. Everything else is a department that feeds this aisle.',
  backroom: 'Storage is patient. Spoilage is not. Rotate, cool, and leave room for the next truck.',
  suppliers: 'Wholesale walks a sine wave. Buy the dips; unpack when crates land.',
  staff: 'Shift Board first: Open / Mid / Close. People unpack, sell, and guard.',
  marketing: 'Flyer Desk prints weeks. Ads buy glances. Celebrity buys a loud week.',
  books: 'Invoice book + tape. Revenue in, rent out; late fees hit stars.',
  invest: 'The passbook is a quiet second store. Risk grows the pile; panic empties it.',
  build: 'One-time capacity buys. If the shelf is full or seats are gone, you are here.',
  upgrades: 'Layered cash ranks with prereqs and capstone forks. Empire trait points buy perks.',
  ventures: 'Side businesses drip cash. Collect before the jar overflows into nowhere.',
  land: 'Footprint is destiny. Expand when the flagship feels small, not when you are bored.',
  strategy: 'Spend Attention on a tournament, earn Read, buy the next strategy.',
  cold: 'Cooler Log signs buy leave. Plants buy time. Momentum punishes neglect.',
  politics: 'Capital buys hearings. Leaving a region is also a kind of win.',
  logistics: 'Dispatch Board matches cargo. Fuel and Control keep doors honest.',
  fleet: 'Cryo rides, Hungry drafts, Pocket Ops, guardians. Biomass is a red line on the gauge.',
  empire: 'Rank from baskets opens upgrade bands and invest caps. Trait points buy perks.',
  planets: 'Climate restocks from stocked worlds. Drift locks skim until answered.',
  exchange: 'Bonded releases (spoil / tariff / delay). Keelmark steals bays; answer to reopen.',
  cultivars: 'Lock beds, haul nursery, weather Verdant trait undercuts.',
  signal: 'Post habits to lock signalware. Clear Static jams. Relay pays before the first file.',
  charter: 'Seat clauses for treaty facings. Concord hearings ban and skim. Keep four, then stamp.',
  lastaisle: 'Fill the list. Soften scratches. Answer Ration Board line pressure.',
  coach: 'Every spotlight can play again. Skip when the counter already makes sense.',
  more: 'Settings, looks, the guide and today’s corner.',
}

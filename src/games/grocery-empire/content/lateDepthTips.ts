/** Late-era depth tips (Eras 5–12). Wired into TIPS via tips.ts. */
import type { TipDef } from './tips'

export const LATE_DEPTH_TIPS: TipDef[] = [
  {
    id: 'ld-cryo-aisle',
    text: 'Cryo is a real aisle. Feature a facing, then ride it from Fleet with a Cryo Tech on staff.',
    when: (s) => !!s.categories.cryo,
  },
  {
    id: 'ld-cryo-ride',
    text: 'Cryo bay rides pick a facing and a barge class. Rides count toward the Era 6 door.',
    when: (s) => (s.depth?.cryoRidesDone ?? 0) >= 1,
  },
  {
    id: 'ld-cryotech',
    text: 'Hire a Cryo Tech before the bay will accept a ride. Orbit mid still wants a Pilot or Steward.',
    when: (s) => s.staff.some((m) => m.role === 'cryoTech'),
  },
  {
    id: 'ld-frost-brick',
    text: 'Frost Brick is the steady cryo facing. Flash Slab pulls harder and wants a ride sooner.',
    when: (s) => !!s.categories.cryo && s.era >= 5,
  },
  {
    id: 'ld-bay-rime',
    text: 'Bay Rime and Seed Frost deepen the cryo planogram — six facings, not a single brick.',
    when: (s) => !!s.categories.cryo && (s.depth?.cryoRidesDone ?? 0) >= 2,
  },
  {
    id: 'ld-orbit-mid',
    text: 'Staff the middle orbit shift once. The Continue checklist remembers.',
    when: (s) => !!s.depth?.orbitMidOnce || (s.depth?.shifts?.daysCoveredMidOrbit ?? 0) >= 1,
  },
  {
    id: 'ld-drift-war',
    text: 'Off-Brand is a drift war on Fleet. Clear pockets and hold the line before Hungry opens.',
    when: (s) => !!s.fleet?.warOn || (s.depth?.driftWar?.step ?? 0) > 0,
  },
  {
    id: 'ld-charter',
    text: 'Charter points are shell, replication, survey, transit. Reboot refunds them for a fee.',
    when: (s) => s.fleet.launched || (s.fleet?.charterPool ?? 0) > 0,
  },
  {
    id: 'ld-reclaim',
    text: 'Reclaim is Hungry’s aisle. Scrap Stew moves; Void Jerky margins; Hullwake raids the shelf.',
    when: (s) => !!s.categories.reclaim,
  },
  {
    id: 'ld-hold-dept',
    text: 'The Hold department stamps Hungry laws. Hire a Quartermaster or Law Runner, then draft.',
    when: (s) => s.era >= 6 && s.staff.some((m) => m.role === 'quartermaster' || m.role === 'lawRunner'),
  },
  {
    id: 'ld-hungry-draft',
    text: 'Hungry drafts rewrite prestige mutators mid-era. Drafts need a cooldown — buy the Draft Pad if you spam.',
    when: (s) => (s.depth?.hungryDrafts ?? 0) >= 1,
  },
  {
    id: 'ld-hullwake',
    text: 'Hullwake Salvage opens in Era 6 and skims reclaim until you price-war or buy them out.',
    when: (s) => !!s.rivals?.hullwake && !s.rivals.hullwake.bought,
  },
  {
    id: 'ld-ration-week',
    text: 'Ration week wants ledger stamps. Fall behind and the Board skims demand early.',
    when: (s) => s.era >= 6 && (s.depth?.rationWeekUntil ?? 0) > s.time,
  },
  {
    id: 'ld-hold-policy',
    text: 'Hold policies Tight vs Open change reclaim spoil. Pick one on the department desk.',
    when: (s) => !!s.depth?.departments?.hold,
  },
  {
    id: 'ld-stamp-clerk',
    text: 'A Stamp Clerk keeps Hungry paperwork moving. Law Runner carries the satchel between desks.',
    when: (s) => s.staff.some((m) => m.role === 'stampClerk' || m.role === 'lawRunner'),
  },
  {
    id: 'ld-universal-ration',
    text: 'Universal Ration opens Accept / Reject. File it when biomass is gone or Era 6 is live.',
    when: (s) => !!s.memos['universal-ration'] || s.era >= 6,
  },
  {
    id: 'ld-climate',
    text: 'Climate is guest stock from worlds. A starve empties the aisle until you restock from Planets.',
    when: (s) => !!s.categories.climate,
  },
  {
    id: 'ld-climate-restock',
    text: 'Climate restock needs a stocked world and a Climate Steward (or Surveyor).',
    when: (s) => (s.depth?.climateRestocks ?? 0) >= 1,
  },
  {
    id: 'ld-drift-rival',
    text: 'Drift Provisions locks a SKU on a stocked world, then skims climate while the lock holds.',
    when: (s) => !!s.depth?.driftLockPlanet,
  },
  {
    id: 'ld-storm-greens',
    text: 'Storm Greens pull hard and wilt fast. Dune Loaf waits out a stockroom gap.',
    when: (s) => !!s.categories.climate && s.era >= 7,
  },
  {
    id: 'ld-survey-deepen',
    text: 'Survey deepens in Era 7 — Climate Steward is the aisle specialist on the probe yard.',
    when: (s) => s.staff.some((m) => m.role === 'climateSteward'),
  },
  {
    id: 'ld-guest-starve',
    text: 'When guests empty climate, the pull mul tanks until a world restock clears the starve timer.',
    when: (s) => (s.depth?.climateStarvedUntil ?? 0) > s.time,
  },
  {
    id: 'ld-wet-leaf',
    text: 'Wet Leaf is rain-world greens. Feature it when you can restock fast.',
    when: (s) => !!s.categories.climate,
  },
  {
    id: 'ld-probe-yard',
    text: 'Probe yard memos spend Survey. Drift tags crates before they become pantry lies.',
    when: (s) => s.era >= 7 && !!s.horizon,
  },
  {
    id: 'ld-bonded',
    text: 'Bonded crates wait on a stamp: spoil, tariff, or delay. Exchange staff release them.',
    when: (s) => !!s.categories.bonded,
  },
  {
    id: 'ld-bonded-release',
    text: 'Settle a stop to arm a bonded release, then stamp it at Exchange.',
    when: (s) => (s.depth?.bondedReleases ?? 0) >= 1,
  },
  {
    id: 'ld-keelmark',
    text: 'Keelmark steals a convoy bay and skims bonded until you answer the war.',
    when: (s) => (s.depth?.stolenBay ?? -1) >= 0,
  },
  {
    id: 'ld-broker',
    text: 'Broker leads Exchange. Customs Clerk and Stevedore clear cages.',
    when: (s) => s.staff.some((m) => m.role === 'broker' || m.role === 'customsClerk'),
  },
  {
    id: 'ld-duty-drum',
    text: 'Duty Drum and Manifest Pouch deepen bonded — six facings for the cage wall.',
    when: (s) => !!s.categories.bonded && s.era >= 8,
  },
  {
    id: 'ld-exchange-dept',
    text: 'Exchange policies Bonded Care vs Fast Clear change how cages feel.',
    when: (s) => !!s.depth?.departments?.exchange,
  },
  {
    id: 'ld-circuit-fonts',
    text: 'Keelmark stamps your fonts on rival docks. Circuits still need honest bays.',
    when: (s) => s.era >= 8 && !!s.rivals?.keelmark,
  },
  {
    id: 'ld-express-bag',
    text: 'Express Bag moves the moment the cage opens. Tariff Tin stays quiet and rich.',
    when: (s) => !!s.categories.bonded,
  },
  {
    id: 'ld-nursery',
    text: 'Nursery only stocks from a locked season bed. Lock first, haul second.',
    when: (s) => !!s.categories.nursery,
  },
  {
    id: 'ld-bed-lock',
    text: 'Bed-to-shelf hauls credit Greenhouse. Grower leads; Season Hand and Taster support.',
    when: (s) => (s.depth?.nurseryHauls ?? 0) >= 1,
  },
  {
    id: 'ld-verdant',
    text: 'Verdant Commons undercuts a breeding trait and skims nursery until you price-war.',
    when: (s) => !!s.depth?.verdantTrait,
  },
  {
    id: 'ld-greenhouse',
    text: 'Greenhouse policies Bed-First vs Market Bloom. Name the beds — Verdant already does.',
    when: (s) => !!s.depth?.departments?.greenhouse,
  },
  {
    id: 'ld-heirloom',
    text: 'Heirloom Flat and Quiet Cutting deepen nursery beyond three pots.',
    when: (s) => !!s.categories.nursery && s.era >= 9,
  },
  {
    id: 'ld-grower',
    text: 'Hire a Grower before the greenhouse feels like a department.',
    when: (s) => s.staff.some((m) => m.role === 'grower'),
  },
  {
    id: 'ld-taster',
    text: 'Taster spoons are not shared with the rival co-op.',
    when: (s) => s.staff.some((m) => m.role === 'taster'),
  },
  {
    id: 'ld-season-hand',
    text: 'Season Hand gloves keep the next bed alive after a haul.',
    when: (s) => s.staff.some((m) => m.role === 'seasonHand'),
  },
  {
    id: 'ld-signalware',
    text: 'Signalware facings lock to posted habits. Mismatch pull hurts until the habit expires.',
    when: (s) => !!s.categories.signalware,
  },
  {
    id: 'ld-habit-lock',
    text: 'Post a habit on the wire and the Relay locks a signalware facing.',
    when: (s) => (s.depth?.habitFacingLocks ?? 0) >= 1,
  },
  {
    id: 'ld-static',
    text: 'Static FM jams a mark and skims signalware while the dead air lasts.',
    when: (s) => !!s.depth?.jammedSymbol,
  },
  {
    id: 'ld-relay',
    text: 'Translator leads Relay. Night Operator and Handler keep the booth honest.',
    when: (s) => s.staff.some((m) => m.role === 'translator' || m.role === 'nightOperator'),
  },
  {
    id: 'ld-call-in',
    text: 'Call-In Pack and Dead Air Case deepen signalware for night markets.',
    when: (s) => !!s.categories.signalware && s.era >= 10,
  },
  {
    id: 'ld-habit-policy',
    text: 'Relay policies Open Wire vs Habit Lock. Pick the posture on the desk.',
    when: (s) => !!s.depth?.departments?.relay,
  },
  {
    id: 'ld-mast-tin',
    text: 'Mast Tin sells under your relay, not Static’s booth.',
    when: (s) => !!s.categories.signalware,
  },
  {
    id: 'ld-phrase-board',
    text: 'Tonight’s habit belongs on a phrase board in block letters.',
    when: (s) => !!s.horizon?.postedHabit,
  },
  {
    id: 'ld-treaty',
    text: 'Treaty facings unlock when you seat a clause. Hearings can ban them cold.',
    when: (s) => !!s.categories.treaty,
  },
  {
    id: 'ld-treaty-unlock',
    text: 'Each seated clause can unlock another treaty facing on the Embassy shelf.',
    when: (s) => (s.depth?.treatyUnlocks ?? 0) >= 1,
  },
  {
    id: 'ld-concord',
    text: 'Concord Provisioning forces hearings and skims treaty mid-docket.',
    when: (s) => !!s.rivals?.concord && !s.rivals.concord.bought,
  },
  {
    id: 'ld-embassy',
    text: 'Diplomat leads Embassy. Minutes Clerk and Whip count seats.',
    when: (s) => s.staff.some((m) => m.role === 'diplomat' || m.role === 'whip'),
  },
  {
    id: 'ld-footnote',
    text: 'Footnote Tin and Docket Pouch deepen treaty past three gifts.',
    when: (s) => !!s.categories.treaty && s.era >= 11,
  },
  {
    id: 'ld-soft-table',
    text: 'Embassy Soft Table vs Hard Docket — policy on the wall, not a speech.',
    when: (s) => !!s.depth?.departments?.embassy,
  },
  {
    id: 'ld-treaty-ban',
    text: 'A hearing ban zeroes treaty pull until the docket cools.',
    when: (s) => (s.depth?.treatyBanUntil ?? 0) > s.time,
  },
  {
    id: 'ld-signatory',
    text: 'Signatory Crate is same-can pricing with your footnotes, not Concord’s.',
    when: (s) => !!s.categories.treaty,
  },
  {
    id: 'ld-last',
    text: 'Last Aisle facings come from the list. A rehearsal miss can scratch them off.',
    when: (s) => !!s.categories.last,
  },
  {
    id: 'ld-list-scratch',
    text: 'List Keeper and Rehearsal Clerk soften scratches. Mutation Hand keeps gloves on.',
    when: (s) => (s.depth?.lastFacingScratches ?? 0) >= 1,
  },
  {
    id: 'ld-ration-board',
    text: 'The Ration Board pressures a list line and skims last-aisle stock.',
    when: (s) => (s.depth?.rationLine ?? -1) >= 0,
  },
  {
    id: 'ld-endless',
    text: 'Endless department policies Careful List vs Hot List. One aisle closes the campaign.',
    when: (s) => !!s.depth?.departments?.endless,
  },
  {
    id: 'ld-queue-ration',
    text: 'Queue Ration and Allotted Case deepen last aisle under Board pressure.',
    when: (s) => !!s.categories.last && s.era >= 12,
  },
  {
    id: 'ld-list-keeper',
    text: 'Hire a List Keeper before the binder becomes folklore.',
    when: (s) => s.staff.some((m) => m.role === 'listKeeper'),
  },
  {
    id: 'ld-rehearsal',
    text: 'Rehearsal Clerk scripts miss softens — read it aloud before the scratch.',
    when: (s) => s.staff.some((m) => m.role === 'rehearsalClerk'),
  },
  {
    id: 'ld-ivo-line',
    text: 'Ivo Line is a list line on the shelf. Endless Tin survives a miss.',
    when: (s) => !!s.categories.last,
  },
]


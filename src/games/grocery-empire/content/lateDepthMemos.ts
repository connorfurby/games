/**
 * Late-era depth memos (Eras 5–12) — aisle desks, dept kits, rival counters.
 * Density pass for docs/grocery-empire/14-late-depth-megaplan.md Phase 8.
 * Flavor / XP bumps only; gate verbs stay in lateDepth.ts + horizon.
 */

import type { MemoCost, MemoDef } from './memos'

const c = (cash = 0, attention = 0, ideas = 0) => (): MemoCost => ({ cash, attention, ideas })

export const LATE_DEPTH_MEMOS: MemoDef[] = [
  {
    id: 'frost-clipboard',
    name: 'Frost Clipboard',
    voice: 'Bay rides need a sheet that survives condensation.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(40000, 600),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Frost Clipboard filed.',
  },
  {
    id: 'cryo-tag-gun',
    name: 'Cryo Tag Gun',
    voice: 'Frost brick labels stop rubbing off mid-haul.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(60000, 800),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Cryo Tag Gun filed.',
  },
  {
    id: 'barge-bay-chalk',
    name: 'Barge Bay Chalk',
    voice: 'Which facing rides which class — written on the berth wall.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(50000, 700),
    visible: (s) => s.era >= 5 && (!!s.categories.cryo || s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Barge Bay Chalk filed.',
  },
  {
    id: 'orbit-mid-roster',
    name: 'Orbit Mid Roster',
    voice: 'Middle shift stops being a rumor on the schedule board.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(80000, 1000),
    visible: (s) => s.era >= 5 && s.staff.some((m) => m.role === 'pilot' || m.role === 'cryoTech'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Orbit Mid Roster filed.',
  },
  {
    id: 'hull-patch-kit',
    name: 'Hull Patch Kit',
    voice: 'A tin of resin for the barge that scrapes the berth.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(70000, 900),
    visible: (s) => s.era >= 5 && (!!s.categories.cryo || s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hull Patch Kit filed.',
  },
  {
    id: 'cryotech-apron',
    name: 'Cryo Tech Apron',
    voice: 'Pockets for gloves that should not leave the bay.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(30000, 500),
    visible: (s) => s.era >= 5 && s.staff.some((m) => m.role === 'cryoTech'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Cryo Tech Apron filed.',
  },
  {
    id: 'seed-barge-log',
    name: 'Seed Barge Log',
    voice: 'Charter points, biomass, and who owed who a ride.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(90000, 1200),
    visible: (s) => s.era >= 5 && (!!s.categories.cryo || s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Seed Barge Log filed.',
  },
  {
    id: 'drift-war-pinboard',
    name: 'Drift War Pinboard',
    voice: 'Off-Brand sightings get a corkboard, not a shout.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(100000, 1500),
    visible: (s) => s.era >= 5 && (s.fleet.launched || s.fleet.warOn),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Drift War Pinboard filed.',
  },
  {
    id: 'replication-abacus',
    name: 'Replication Abacus',
    voice: 'Beads for shell, survey, transit. Allocation stays honest.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(50000, 800),
    visible: (s) => s.era >= 5 && (!!s.categories.cryo || s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Replication Abacus filed.',
  },
  {
    id: 'frost-brick-sample',
    name: 'Frost Brick Sample',
    voice: 'One brick on the desk so buyers know the cold is real.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(20000, 400),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Frost Brick Sample filed.',
  },
  {
    id: 'flash-slab-warning',
    name: 'Flash Slab Warning Card',
    voice: 'Hot pull — wants a barge soon. Laminated.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(25000, 400),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Flash Slab Warning Card filed.',
  },
  {
    id: 'deep-cell-ledger',
    name: 'Deep Cell Ledger',
    voice: 'Quieter aisle, richer ticket — counted twice.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(35000, 500),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Deep Cell Ledger filed.',
  },
  {
    id: 'orbit-radio-check',
    name: 'Orbit Radio Check',
    voice: 'A script for the mid-shift call so nobody improvises silence.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(45000, 600),
    visible: (s) => s.era >= 5 && (!!s.categories.cryo || s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Orbit Radio Check filed.',
  },
  {
    id: 'guardian-shell-card',
    name: 'Guardian Shell Card',
    voice: 'The last barge keeps a laminated exit plan.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(120000, 2000),
    visible: (s) => s.era >= 5 && (!!s.categories.cryo || s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Guardian Shell Card filed.',
  },
  {
    id: 'biomass-gauge-sticker',
    name: 'Biomass Gauge Sticker',
    voice: 'Red line drawn where the hold starts lying.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(60000, 700),
    visible: (s) => s.era >= 5 && (!!s.categories.cryo || s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Biomass Gauge Sticker filed.',
  },
  {
    id: 'reclaim-stamp-pad',
    name: 'Reclaim Stamp Pad',
    voice: 'Hungry laws need ink that dries on scrap stew labels.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(90000, 1400),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Reclaim Stamp Pad filed.',
  },
  {
    id: 'hold-law-binder',
    name: 'Hold Law Binder',
    voice: 'Drafts, stamps, and the quartermaster’s thumb.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(110000, 1600),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hold Law Binder filed.',
  },
  {
    id: 'scrap-stew-recipe',
    name: 'Scrap Stew Recipe Card',
    voice: 'Leftovers that move — written once, posted forever.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(50000, 800),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Scrap Stew Recipe Card filed.',
  },
  {
    id: 'salvage-bar-scale',
    name: 'Salvage Bar Scale',
    voice: 'A spring scale so reclaim stops arguing by eye.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(60000, 900),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Salvage Bar Scale filed.',
  },
  {
    id: 'void-jerky-hook',
    name: 'Void Jerky Hook',
    voice: 'Tough stock hangs where the aisle can see it.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(40000, 700),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Void Jerky Hook filed.',
  },
  {
    id: 'hullwake-watch',
    name: 'Hullwake Watch Sheet',
    voice: 'Salvage barge berths get a clipboard and a glare.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(150000, 2000),
    visible: (s) => s.era >= 6 && !!s.rivals?.hullwake,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hullwake Watch Sheet filed.',
  },
  {
    id: 'law-runner-satchel',
    name: 'Law Runner Satchel',
    voice: 'Stamps travel. The satchel admits it.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(70000, 1000),
    visible: (s) => s.era >= 6 && s.staff.some((m) => m.role === 'lawRunner'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Law Runner Satchel filed.',
  },
  {
    id: 'quartermaster-desk',
    name: 'Quartermaster Desk Plate',
    voice: 'A nameplate that says who owns the Hold today.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(80000, 1100),
    visible: (s) => s.era >= 6 && s.staff.some((m) => m.role === 'quartermaster'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Quartermaster Desk Plate filed.',
  },
  {
    id: 'ration-week-calendar',
    name: 'Ration Week Calendar',
    voice: 'Ledger days circled before the Board notices.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(100000, 1300),
    visible: (s) => s.era >= 6,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ration Week Calendar filed.',
  },
  {
    id: 'hungry-draft-coolant',
    name: 'Hungry Draft Coolant',
    voice: 'A timer jar so the next law waits its turn.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(120000, 1500),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hungry Draft Coolant filed.',
  },
  {
    id: 'spoil-bin-label',
    name: 'Spoil Bin Label',
    voice: 'Reclaim that died gets a honest bin, not a rumor.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(30000, 500),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Spoil Bin Label filed.',
  },
  {
    id: 'price-war-chalk',
    name: 'Price War Chalk',
    voice: 'Hullwake undercuts get a number on the wall.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(200000, 2500),
    visible: (s) => s.era >= 6 && !!s.rivals?.hullwake,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Price War Chalk filed.',
  },
  {
    id: 'stamp-clerk-lamp',
    name: 'Stamp Clerk Lamp',
    voice: 'Green shade. Laws filed under light, not guesswork.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(50000, 800),
    visible: (s) => s.era >= 6 && s.staff.some((m) => m.role === 'stampClerk'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Stamp Clerk Lamp filed.',
  },
  {
    id: 'open-hold-policy',
    name: 'Open Hold Policy Card',
    voice: 'More spoil, more flow — laminated either way.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(90000, 1200),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Open Hold Policy Card filed.',
  },
  {
    id: 'tight-hold-policy',
    name: 'Tight Hold Policy Card',
    voice: 'Less spoil, less flash — the other laminate.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(90000, 1200),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Tight Hold Policy Card filed.',
  },
  {
    id: 'exile-pin',
    name: 'Exile Pin Cushion',
    voice: 'A pin for the next universe, blank on purpose.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(40000, 600),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Exile Pin Cushion filed.',
  },
  {
    id: 'climate-guest-log',
    name: 'Climate Guest Log',
    voice: 'Who emptied the aisle and which world owes a restock.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(200000, 2000),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Climate Guest Log filed.',
  },
  {
    id: 'wet-leaf-mister',
    name: 'Wet Leaf Mister',
    voice: 'Rain-world greens wilt without a spray bottle.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(150000, 1500),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Wet Leaf Mister filed.',
  },
  {
    id: 'dry-grain-scoop',
    name: 'Dry Grain Scoop',
    voice: 'Arid staple measured without the surveyor arguing.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(140000, 1400),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Dry Grain Scoop filed.',
  },
  {
    id: 'frost-berry-crate',
    name: 'Frost Berry Crate',
    voice: 'Cold-world fruit keeps its own lid.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(160000, 1600),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Frost Berry Crate filed.',
  },
  {
    id: 'climate-steward-badge',
    name: 'Climate Steward Badge',
    voice: 'Restock authority pinned to a coat.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(220000, 2200),
    visible: (s) => s.era >= 7 && s.staff.some((m) => m.role === 'climateSteward'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Climate Steward Badge filed.',
  },
  {
    id: 'stockroom-keyring',
    name: 'Climate Stockroom Keyring',
    voice: 'One key per starved aisle.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(180000, 1800),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Climate Stockroom Keyring filed.',
  },
  {
    id: 'drift-probe-tag',
    name: 'Drift Probe Tag',
    voice: 'Rival crates get a tag before they become pantry.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(300000, 2500),
    visible: (s) => s.era >= 7 && !!s.horizon,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Drift Probe Tag filed.',
  },
  {
    id: 'survey-chalk-map',
    name: 'Survey Chalk Map',
    voice: 'Worlds stocked, worlds locked — wall-sized.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(250000, 2000),
    visible: (s) => s.era >= 7 && !!s.horizon,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Survey Chalk Map filed.',
  },
  {
    id: 'planet-restock-form',
    name: 'Planet Restock Form',
    voice: 'A carbon copy that says the aisle came back from a world.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(200000, 1900),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Planet Restock Form filed.',
  },
  {
    id: 'guest-starve-siren',
    name: 'Guest Starve Siren',
    voice: 'A quiet bell when climate hits zero.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(170000, 1700),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Guest Starve Siren filed.',
  },
  {
    id: 'probe-yard-clipboard',
    name: 'Probe Yard Clipboard',
    voice: 'Launches counted. Drift counted harder.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(280000, 2300),
    visible: (s) => s.era >= 7 && !!s.horizon,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Probe Yard Clipboard filed.',
  },
  {
    id: 'rain-world-poster',
    name: 'Rain World Poster',
    voice: 'Wet Leaf pull explained without a speech.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(120000, 1200),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Rain World Poster filed.',
  },
  {
    id: 'arid-world-poster',
    name: 'Arid World Poster',
    voice: 'Dry Grain’s quiet ticket, illustrated.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(120000, 1200),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Arid World Poster filed.',
  },
  {
    id: 'cold-world-poster',
    name: 'Cold World Poster',
    voice: 'Frost Berry balanced — on paper.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(120000, 1200),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Cold World Poster filed.',
  },
  {
    id: 'surveyor-thermos',
    name: 'Surveyor Thermos',
    voice: 'Coffee survives the probe yard.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(90000, 900),
    visible: (s) => s.era >= 7 && !!s.horizon,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Surveyor Thermos filed.',
  },
  {
    id: 'climate-policy-card',
    name: 'Climate Policy Card',
    voice: 'Starved aisle rules in one sentence.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(210000, 2100),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Climate Policy Card filed.',
  },
  {
    id: 'bonded-cage-tag',
    name: 'Bonded Cage Tag',
    voice: 'Sealed crates wait for a stamp, not a rumor.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(500000, 3000),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bonded Cage Tag filed.',
  },
  {
    id: 'tariff-tin-ledger',
    name: 'Tariff Tin Ledger',
    voice: 'Quieter aisle, richer release — tallied.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(450000, 2800),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Tariff Tin Ledger filed.',
  },
  {
    id: 'express-bag-chute',
    name: 'Express Bag Chute',
    voice: 'Moves fast once the cage opens.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(400000, 2600),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Express Bag Chute filed.',
  },
  {
    id: 'customs-stamp-set',
    name: 'Customs Stamp Set',
    voice: 'Spoil / tariff / delay — three faces, one handle.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(600000, 3500),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'customsClerk' || m.role === 'broker'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Customs Stamp Set filed.',
  },
  {
    id: 'broker-desk-lamp',
    name: 'Broker Desk Lamp',
    voice: 'Exchange light that does not flatter the font.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(550000, 3200),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'broker'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Broker Desk Lamp filed.',
  },
  {
    id: 'stevedore-gloves',
    name: 'Stevedore Gloves',
    voice: 'Bonded crates bite. Gloves admit it.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(350000, 2400),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'stevedore'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Stevedore Gloves filed.',
  },
  {
    id: 'keelmark-font-sheet',
    name: 'Keelmark Font Sheet',
    voice: 'Their crates wear your letters. Keep a sample.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(700000, 4000),
    visible: (s) => s.era >= 8 && !!s.rivals?.keelmark,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Keelmark Font Sheet filed.',
  },
  {
    id: 'stolen-bay-notice',
    name: 'Stolen Bay Notice',
    voice: 'Bay closed until the war answers.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(800000, 4500),
    visible: (s) => s.era >= 8 && !!s.rivals?.keelmark,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Stolen Bay Notice filed.',
  },
  {
    id: 'circuit-manifest',
    name: 'Circuit Manifest Binder',
    voice: 'Fonts, bays, stops — one thick book.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(650000, 3800),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Circuit Manifest Binder filed.',
  },
  {
    id: 'release-queue-board',
    name: 'Release Queue Board',
    voice: 'Pending stamps in chalk order.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(500000, 3000),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Release Queue Board filed.',
  },
  {
    id: 'exchange-floor-mat',
    name: 'Exchange Floor Mat',
    voice: 'Wipe crate mud before the desk.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(200000, 1500),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Exchange Floor Mat filed.',
  },
  {
    id: 'bonded-care-policy',
    name: 'Bonded Care Policy',
    voice: 'Cage rules for the department wall.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(480000, 2900),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bonded Care Policy filed.',
  },
  {
    id: 'fast-clear-policy',
    name: 'Fast Clear Policy',
    voice: 'Open cages, accept spoil — laminated.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(480000, 2900),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Fast Clear Policy filed.',
  },
  {
    id: 'stop-settle-bell',
    name: 'Stop Settle Bell',
    voice: 'One ring when a stop frees a bonded crate.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(380000, 2500),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Stop Settle Bell filed.',
  },
  {
    id: 'customs-clerk-chair',
    name: 'Customs Clerk Chair',
    voice: 'A chair that does not roll away mid-stamp.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(300000, 2200),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'customsClerk' || m.role === 'broker'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Customs Clerk Chair filed.',
  },
  {
    id: 'convoy-bay-chalk',
    name: 'Convoy Bay Chalk',
    voice: 'Which bay Keelmark stole — written large.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(750000, 4200),
    visible: (s) => s.era >= 8 && !!s.rivals?.keelmark,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Convoy Bay Chalk filed.',
  },
  {
    id: 'sprout-tray-tag',
    name: 'Sprout Tray Tag',
    voice: 'Young stock from a locked bed — named.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(2e6, 5000),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Sprout Tray Tag filed.',
  },
  {
    id: 'graft-pot-marker',
    name: 'Graft Pot Marker',
    voice: 'Steady cultivar pot gets a grease pencil.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(2e6, 4800),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Graft Pot Marker filed.',
  },
  {
    id: 'bloom-case-glass',
    name: 'Bloom Case Glass',
    voice: 'Showpiece bloom behind honest glass.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(2e6, 5200),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bloom Case Glass filed.',
  },
  {
    id: 'bed-lock-key',
    name: 'Bed Lock Key',
    voice: 'Season beds do not open on vibes.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(3e6, 6000),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bed Lock Key filed.',
  },
  {
    id: 'grower-smock',
    name: 'Grower Smock',
    voice: 'Soil on the coat means the desk is working.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(2e6, 4500),
    visible: (s) => s.era >= 9 && s.staff.some((m) => m.role === 'grower'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Grower Smock filed.',
  },
  {
    id: 'season-hand-gloves',
    name: 'Season Hand Gloves',
    voice: 'Harvest without crushing the next bed.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(1e6, 4300),
    visible: (s) => s.era >= 9 && s.staff.some((m) => m.role === 'seasonHand'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Season Hand Gloves filed.',
  },
  {
    id: 'taster-spoon',
    name: 'Taster Spoon',
    voice: 'One spoon. No sharing with the rival co-op.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(1e6, 4000),
    visible: (s) => s.era >= 9 && s.staff.some((m) => m.role === 'taster'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Taster Spoon filed.',
  },
  {
    id: 'verdant-seed-library',
    name: 'Verdant Seed Library Card',
    voice: 'Their free packets get a counter-card.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 7000),
    visible: (s) => s.era >= 9 && !!s.rivals?.verdant,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Verdant Seed Library Card filed.',
  },
  {
    id: 'nursery-haul-log',
    name: 'Nursery Haul Log',
    voice: 'Bed-to-shelf counted in the greenhouse.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(2e6, 5500),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Nursery Haul Log filed.',
  },
  {
    id: 'market-bloom-policy',
    name: 'Market Bloom Policy',
    voice: 'Pretty pull vs lasting stock — choose on paper.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(3e6, 5800),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Market Bloom Policy filed.',
  },
  {
    id: 'bed-first-policy',
    name: 'Bed-First Policy',
    voice: 'Lock before haul. Laminated.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(3e6, 5800),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bed-First Policy filed.',
  },
  {
    id: 'greenhouse-hose',
    name: 'Greenhouse Hose',
    voice: 'Beds drink. The hose admits the calendar.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(2e6, 4600),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Greenhouse Hose filed.',
  },
  {
    id: 'cultivar-nameplate',
    name: 'Cultivar Nameplate',
    voice: 'A name is half the harvest — Verdant said it first.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(2e6, 5000),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Cultivar Nameplate filed.',
  },
  {
    id: 'trait-undercut-board',
    name: 'Trait Undercut Board',
    voice: 'Sweet / sturdy / pretty — which trait Verdant stole.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 6500),
    visible: (s) => s.era >= 9 && !!s.rivals?.verdant,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Trait Undercut Board filed.',
  },
  {
    id: 'season-calendar',
    name: 'Season Calendar',
    voice: 'Chores, locks, blooms — one wall.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(2e6, 5300),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Season Calendar filed.',
  },
  {
    id: 'greenhouse-door-mat',
    name: 'Greenhouse Door Mat',
    voice: 'Wipe mud before the tasting table.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(800000, 3000),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Greenhouse Door Mat filed.',
  },
  {
    id: 'wire-tin-label',
    name: 'Wire Tin Label',
    voice: 'Night-market tin tied to the phrase.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(8e6, 8000),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Wire Tin Label filed.',
  },
  {
    id: 'habit-kit-card',
    name: 'Habit Kit Card',
    voice: 'Posted habit locks a facing — card explains why.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(9e6, 8500),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Habit Kit Card filed.',
  },
  {
    id: 'static-box-seal',
    name: 'Static Box Seal',
    voice: 'Quiet box, rich ring — sealed honest.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(8e6, 7800),
    visible: (s) => s.era >= 10 && !!s.rivals?.static,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Static Box Seal filed.',
  },
  {
    id: 'relay-mast-log',
    name: 'Relay Mast Log',
    voice: 'Who posted, who jammed, who answered.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 9000),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Relay Mast Log filed.',
  },
  {
    id: 'translator-headset',
    name: 'Translator Headset',
    voice: 'Night phrases need ears that stay awake.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 8800),
    visible: (s) => s.era >= 10 && s.staff.some((m) => m.role === 'translator'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Translator Headset filed.',
  },
  {
    id: 'night-operator-mug',
    name: 'Night Operator Mug',
    voice: 'The wire does not sleep. The mug admits caffeine.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(6e6, 7000),
    visible: (s) => s.era >= 10 && s.staff.some((m) => m.role === 'nightOperator'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Night Operator Mug filed.',
  },
  {
    id: 'handler-clipboard',
    name: 'Handler Clipboard',
    voice: 'Habit SKUs move with a checklist.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(7e6, 7500),
    visible: (s) => s.era >= 10 && s.staff.some((m) => m.role === 'handler'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Handler Clipboard filed.',
  },
  {
    id: 'static-fm-counter',
    name: 'Static FM Counter Card',
    voice: 'Their on-air price gets a shelf answer.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(2e7, 12000),
    visible: (s) => s.era >= 10 && !!s.rivals?.static,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Static FM Counter Card filed.',
  },
  {
    id: 'jammed-symbol-chart',
    name: 'Jammed Symbol Chart',
    voice: 'Can / star / wave — which mark is dead air.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 10000),
    visible: (s) => s.era >= 10 && !!s.rivals?.static,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Jammed Symbol Chart filed.',
  },
  {
    id: 'habit-lock-timer',
    name: 'Habit Lock Timer',
    voice: 'Mismatch pull until the habit expires.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 9000),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Habit Lock Timer filed.',
  },
  {
    id: 'open-wire-policy',
    name: 'Open Wire Policy',
    voice: 'Relay loud. Laminated.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(8e6, 8200),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Open Wire Policy filed.',
  },
  {
    id: 'habit-lock-policy',
    name: 'Habit Lock Policy',
    voice: 'Posted phrase owns a facing.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(8e6, 8200),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Habit Lock Policy filed.',
  },
  {
    id: 'phrase-board',
    name: 'Phrase Board',
    voice: 'Tonight’s habit in block letters.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(7e6, 7600),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Phrase Board filed.',
  },
  {
    id: 'relay-booth-lamp',
    name: 'Relay Booth Lamp',
    voice: 'Red shade. On-air glow without Static’s branding.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(6e6, 7200),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Relay Booth Lamp filed.',
  },
  {
    id: 'signalware-facing-sheet',
    name: 'Signalware Facing Sheet',
    voice: 'Which kit the habit chose.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(8e6, 8000),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Signalware Facing Sheet filed.',
  },
  {
    id: 'night-market-map',
    name: 'Night Market Map',
    voice: 'Booths under masts — yours and theirs.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 9500),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Night Market Map filed.',
  },
  {
    id: 'seal-gift-tag',
    name: 'Seal Gift Tag',
    voice: 'Gift unlocked by a seated clause.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(3e7, 15000),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Seal Gift Tag filed.',
  },
  {
    id: 'embassy-tin-ledger',
    name: 'Embassy Tin Ledger',
    voice: 'Quiet diplomatic tin — counted twice.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(3e7, 14000),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Embassy Tin Ledger filed.',
  },
  {
    id: 'hearing-case-docket',
    name: 'Hearing Case Docket',
    voice: 'Moves while the docket is hot.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(3e7, 16000),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hearing Case Docket filed.',
  },
  {
    id: 'diplomat-portfolio',
    name: 'Diplomat Portfolio',
    voice: 'Clauses travel in leather, not pockets.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 18000),
    visible: (s) => s.era >= 11 && s.staff.some((m) => m.role === 'diplomat'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Diplomat Portfolio filed.',
  },
  {
    id: 'minutes-clerk-pad',
    name: 'Minutes Clerk Pad',
    voice: 'Who said what before Concord footnotes it.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 17000),
    visible: (s) => s.era >= 11 && s.staff.some((m) => m.role === 'minutesClerk'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Minutes Clerk Pad filed.',
  },
  {
    id: 'whip-count-sheet',
    name: 'Whip Count Sheet',
    voice: 'Seats counted before the hearing opens.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 17500),
    visible: (s) => s.era >= 11 && s.staff.some((m) => m.role === 'whip'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Whip Count Sheet filed.',
  },
  {
    id: 'concord-footnote',
    name: 'Concord Footnote Card',
    voice: 'Their amendment that happens to include a shelf.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 22000),
    visible: (s) => s.era >= 11 && !!s.rivals?.concord,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Concord Footnote Card filed.',
  },
  {
    id: 'treaty-ban-notice',
    name: 'Treaty Ban Notice',
    voice: 'Hearing bans the facing until cool-down.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 20000),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Treaty Ban Notice filed.',
  },
  {
    id: 'soft-table-policy',
    name: 'Soft Table Policy',
    voice: 'Embassy soft seats. Laminated.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 18500),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Soft Table Policy filed.',
  },
  {
    id: 'hard-docket-policy',
    name: 'Hard Docket Policy',
    voice: 'Embassy hard hearings. Laminated.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 18500),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hard Docket Policy filed.',
  },
  {
    id: 'clause-seat-map',
    name: 'Clause Seat Map',
    voice: 'Which clause unlocks which tin.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 19000),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Clause Seat Map filed.',
  },
  {
    id: 'embassy-door-plate',
    name: 'Embassy Door Plate',
    voice: 'Provision counter inside — yours, not Concord’s.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(2e7, 13000),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Embassy Door Plate filed.',
  },
  {
    id: 'hearing-bell',
    name: 'Hearing Bell',
    voice: 'One ring when Concord forces a session.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(3e7, 15500),
    visible: (s) => s.era >= 11 && !!s.rivals?.concord,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hearing Bell filed.',
  },
  {
    id: 'treaty-facing-sheet',
    name: 'Treaty Facing Sheet',
    voice: 'Seated unlock written once.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(3e7, 16500),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Treaty Facing Sheet filed.',
  },
  {
    id: 'signatory-price-list',
    name: 'Signatory Price List',
    voice: 'Same can, same price — with your footnotes.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 21000),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Signatory Price List filed.',
  },
  {
    id: 'embassy-visitor-log',
    name: 'Embassy Visitor Log',
    voice: 'Who sat, who skimmed treaty stock.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(3e7, 14500),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Embassy Visitor Log filed.',
  },
  {
    id: 'ivo-line-card',
    name: 'Ivo Line Card',
    voice: 'A line from the list, on the shelf.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(1e8, 25000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ivo Line Card filed.',
  },
  {
    id: 'endless-tin-tag',
    name: 'Endless Tin Tag',
    voice: 'Quiet tin that survives a miss.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(9e7, 24000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Endless Tin Tag filed.',
  },
  {
    id: 'scratch-pack-warning',
    name: 'Scratch Pack Warning',
    voice: 'Hot pull — rehearsal can wipe it.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(1e8, 26000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Scratch Pack Warning filed.',
  },
  {
    id: 'list-keeper-binder',
    name: 'List Keeper Binder',
    voice: 'Five lines. No extras. No mercy.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 30000),
    visible: (s) => s.era >= 12 && s.staff.some((m) => m.role === 'listKeeper'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'List Keeper Binder filed.',
  },
  {
    id: 'rehearsal-clerk-script',
    name: 'Rehearsal Clerk Script',
    voice: 'Miss softens if someone reads it aloud first.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(1e8, 28000),
    visible: (s) => s.era >= 12 && s.staff.some((m) => m.role === 'rehearsalClerk'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Rehearsal Clerk Script filed.',
  },
  {
    id: 'mutation-hand-gloves',
    name: 'Mutation Hand Gloves',
    voice: 'Last aisle changes. Gloves stay.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(1e8, 27000),
    visible: (s) => s.era >= 12 && s.staff.some((m) => m.role === 'mutationHand'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Mutation Hand Gloves filed.',
  },
  {
    id: 'ration-board-queue',
    name: 'Ration Board Queue Sign',
    voice: 'Fairness is a queue nobody skips — until you answer.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 35000),
    visible: (s) => s.era >= 12 && !!s.rivals?.ration,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ration Board Queue Sign filed.',
  },
  {
    id: 'list-line-pressure',
    name: 'List Line Pressure Chart',
    voice: 'Which line the Board is leaning on.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 33000),
    visible: (s) => s.era >= 12 && !!s.rivals?.ration,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'List Line Pressure Chart filed.',
  },
  {
    id: 'careful-list-policy',
    name: 'Careful List Policy',
    voice: 'Endless careful. Laminated.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(1e8, 29000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Careful List Policy filed.',
  },
  {
    id: 'hot-list-policy',
    name: 'Hot List Policy',
    voice: 'Endless hot. Laminated.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(1e8, 29000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hot List Policy filed.',
  },
  {
    id: 'rehearsal-miss-log',
    name: 'Rehearsal Miss Log',
    voice: 'Scratches counted before the aisle forgets.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 31000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Rehearsal Miss Log filed.',
  },
  {
    id: 'last-aisle-lamp',
    name: 'Last Aisle Lamp',
    voice: 'One bulb. The list reads better under it.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(8e7, 22000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Last Aisle Lamp filed.',
  },
  {
    id: 'endless-door-plate',
    name: 'Endless Door Plate',
    voice: 'The aisle that closes the list — named.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(1e8, 25000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Endless Door Plate filed.',
  },
  {
    id: 'allotted-stamp',
    name: 'Allotted Stamp',
    voice: 'Board language on your ink pad, ironically.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 32000),
    visible: (s) => s.era >= 12 && !!s.rivals?.ration,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Allotted Stamp filed.',
  },
  {
    id: 'final-queue-chalk',
    name: 'Final Queue Chalk',
    voice: 'Everyone eats the same — chalk admits the wait.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 34000),
    visible: (s) => s.era >= 12 && !!s.rivals?.ration,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Final Queue Chalk filed.',
  },
  {
    id: 'list-score-abacus',
    name: 'List Score Abacus',
    voice: 'Filled lines become numbers you can hold.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 30000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'List Score Abacus filed.',
  },
]


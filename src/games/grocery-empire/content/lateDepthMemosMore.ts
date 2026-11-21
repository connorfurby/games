/** Late-depth memos wave 2 (Eras 5–12). Wired via memos.ts. */
import type { MemoCost, MemoDef } from './memos'

const c = (cash = 0, attention = 0, ideas = 0) => (): MemoCost => ({ cash, attention, ideas })

export const LATE_DEPTH_MEMOS_MORE: MemoDef[] = [
  {
    id: 'frost-manifest-copy',
    name: 'Frost Manifest Copy',
    voice: 'Bay rides get a carbon for the Hold.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(50000, 900),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Frost Manifest Copy filed.',
  },
  {
    id: 'rime-brush',
    name: 'Rime Brush',
    voice: 'Clears Bay Rime off the berth rail.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(51500, 918),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Rime Brush filed.',
  },
  {
    id: 'hauler-ride-card',
    name: 'Hauler Ride Card',
    voice: 'Facing × hauler — laminated for Mid.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(53000, 936),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hauler Ride Card filed.',
  },
  {
    id: 'ark-ride-card',
    name: 'Ark Ride Card',
    voice: 'Facing × ark for Flash Slab runs.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(54500, 954),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ark Ride Card filed.',
  },
  {
    id: 'replicator-ride-card',
    name: 'Replicator Ride Card',
    voice: 'Facing × replicator when biomass bites.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(56000, 972),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Replicator Ride Card filed.',
  },
  {
    id: 'mid-shift-thermos',
    name: 'Mid Shift Thermos',
    voice: 'Orbit Mid coffee that survives frost.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(57499, 990),
    visible: (s) => s.era >= 5,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Mid Shift Thermos filed.',
  },
  {
    id: 'pocket-ops-chalk',
    name: 'Pocket Ops Chalk',
    voice: 'Which pocket the next hauler clears.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(59000, 1008),
    visible: (s) => s.era >= 5 && (s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Pocket Ops Chalk filed.',
  },
  {
    id: 'offbrand-dossier',
    name: 'Off-Brand Dossier',
    voice: 'Sightings pinned before the war.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(60500, 1026),
    visible: (s) => s.era >= 5 && (s.fleet.warOn || s.fleet.launched),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Off-Brand Dossier filed.',
  },
  {
    id: 'charter-eraser',
    name: 'Charter Eraser',
    voice: 'Reboot without shame — eraser on a string.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(62000, 1044),
    visible: (s) => s.era >= 5 && (s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Charter Eraser filed.',
  },
  {
    id: 'biomass-alarm',
    name: 'Biomass Alarm Bell',
    voice: 'Rings before Hungry writes itself.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(63500, 1062),
    visible: (s) => s.era >= 5 && (s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Biomass Alarm Bell filed.',
  },
  {
    id: 'cryo-facing-sheet',
    name: 'Cryo Facing Sheet',
    voice: 'Six facings on one page for the bay.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(65000, 1080),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Cryo Facing Sheet filed.',
  },
  {
    id: 'deep-cell-sample',
    name: 'Deep Cell Sample',
    voice: 'Quiet ticket on the desk for buyers.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(66500, 1098),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Deep Cell Sample filed.',
  },
  {
    id: 'hold-ice-tag',
    name: 'Hold Ice Tag',
    voice: 'Mid-shift frost labeled honest.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(68000, 1116),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hold Ice Tag filed.',
  },
  {
    id: 'seed-frost-invoice',
    name: 'Seed Frost Invoice',
    voice: 'Seed-barge frost billed once.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(69500, 1134),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Seed Frost Invoice filed.',
  },
  {
    id: 'guardian-drawer',
    name: 'Guardian Drawer Label',
    voice: 'Last barge exit plan, drawer-sized.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(71000, 1152),
    visible: (s) => s.era >= 5 && (s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Guardian Drawer Label filed.',
  },
  {
    id: 'franchise-frost',
    name: 'Franchise Frost Kit',
    voice: 'Lookalikes get colder branding.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(72500, 1170),
    visible: (s) => s.era >= 5 && (s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Franchise Frost Kit filed.',
  },
  {
    id: 'orbit-radio-script',
    name: 'Orbit Radio Script v2',
    voice: 'Mid call without improvising silence.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(74000, 1188),
    visible: (s) => s.era >= 5,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Orbit Radio Script v2 filed.',
  },
  {
    id: 'barge-class-poster',
    name: 'Barge Class Poster',
    voice: 'Hauler / ark / replicator — wall sized.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(75500, 1206),
    visible: (s) => s.era >= 5 && (s.fleet.launched || (s.fleet?.barges ?? 0) > 0),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Barge Class Poster filed.',
  },
  {
    id: 'cryotech-gloves',
    name: 'Cryo Tech Gloves Spare',
    voice: 'Second pair for the bay that bites.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(77000, 1224),
    visible: (s) => s.era >= 5 && s.staff.some((m) => m.role === 'cryoTech'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Cryo Tech Gloves Spare filed.',
  },
  {
    id: 'ride-eta-timer',
    name: 'Ride ETA Timer Jar',
    voice: 'Cryo Ride Pad in glass form.',
    effect: '+1 Empire XP',
    era: 5,
    cost: c(78499, 1242),
    visible: (s) => s.era >= 5 && !!s.categories.cryo,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ride ETA Timer Jar filed.',
  },
  {
    id: 'reclaim-facing-sheet',
    name: 'Reclaim Facing Sheet',
    voice: 'Six reclaim packs on one clipboard.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(120000, 1600),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Reclaim Facing Sheet filed.',
  },
  {
    id: 'hull-broth-warning',
    name: 'Hull Broth Warning',
    voice: 'Hullwake sniffs this first — posted.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(123600, 1632),
    visible: (s) => s.era >= 6 && !!s.rivals?.hullwake,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hull Broth Warning filed.',
  },
  {
    id: 'ledger-scrap-bin',
    name: 'Ledger Scrap Bin',
    voice: 'Stamped scrap for ration tallies.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(127200, 1664),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ledger Scrap Bin filed.',
  },
  {
    id: 'berth-trim-hook',
    name: 'Berth Trim Hook',
    voice: 'Dock offcuts hang honest.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(130800, 1696),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Berth Trim Hook filed.',
  },
  {
    id: 'hungry-mutator-chart',
    name: 'Hungry Mutator Chart',
    voice: 'Spoil / yield / elasticity / ads.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(134400, 1728),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hungry Mutator Chart filed.',
  },
  {
    id: 'draft-cooldown-jar',
    name: 'Draft Cooldown Jar',
    voice: 'Next law waits in glass.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(138000, 1760),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Draft Cooldown Jar filed.',
  },
  {
    id: 'hold-policy-fork',
    name: 'Hold Policy Fork Card',
    voice: 'Tight vs Open — both laminated.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(141600, 1792),
    visible: (s) => s.era >= 6 && !!s.depth?.departments?.hold,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hold Policy Fork Card filed.',
  },
  {
    id: 'quartermaster-stamp',
    name: 'Quartermaster Stamp',
    voice: 'Name on every Hungry draft.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(145200, 1824),
    visible: (s) => s.era >= 6 && s.staff.some((m) => m.role === 'quartermaster'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Quartermaster Stamp filed.',
  },
  {
    id: 'law-runner-route',
    name: 'Law Runner Route Map',
    voice: 'Hold → Fleet → stamp desk.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(148800, 1855),
    visible: (s) => s.era >= 6 && s.staff.some((m) => m.role === 'lawRunner'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Law Runner Route Map filed.',
  },
  {
    id: 'stamp-ink-refill',
    name: 'Stamp Ink Refill',
    voice: 'Green shade stays wet.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(152400, 1888),
    visible: (s) => s.era >= 6 && s.staff.some((m) => m.role === 'stampClerk'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Stamp Ink Refill filed.',
  },
  {
    id: 'hullwake-flinch-log',
    name: 'Hullwake Flinch Log',
    voice: 'When salvage recalled for inspection.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(156000, 1920),
    visible: (s) => s.era >= 6 && !!s.rivals?.hullwake,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hullwake Flinch Log filed.',
  },
  {
    id: 'price-war-kit',
    name: 'Price War Kit Era 6',
    voice: 'Numbers for reclaim undercuts.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(159600, 1952),
    visible: (s) => s.era >= 6 && !!s.rivals?.hullwake,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Price War Kit Era 6 filed.',
  },
  {
    id: 'ration-stamp-blotter',
    name: 'Ration Stamp Blotter',
    voice: 'Ledger days that do not smear.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(163199, 1984),
    visible: (s) => s.era >= 6,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ration Stamp Blotter filed.',
  },
  {
    id: 'spoil-bin-scale',
    name: 'Spoil Bin Scale',
    voice: 'Reclaim that died, weighed once.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(166800, 2016),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Spoil Bin Scale filed.',
  },
  {
    id: 'accept-exile-folder',
    name: 'Accept Exile Folder',
    voice: 'Cosmetics keep; appetite resets.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(170400, 2048),
    visible: (s) => s.era >= 6,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Accept Exile Folder filed.',
  },
  {
    id: 'reject-plaque-draft',
    name: 'Reject Plaque Draft',
    voice: 'Silence gets stationery early.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(174000, 2080),
    visible: (s) => s.era >= 6,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Reject Plaque Draft filed.',
  },
  {
    id: 'hungry-desk-lamp',
    name: 'Hungry Desk Lamp',
    voice: 'Hold light that does not flatter spoil.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(177600, 2112),
    visible: (s) => s.era >= 6 && !!s.depth?.departments?.hold,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hungry Desk Lamp filed.',
  },
  {
    id: 'reclaim-restock-bell',
    name: 'Reclaim Restock Bell',
    voice: 'Rings after a Hullwake skim.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(181200, 2144),
    visible: (s) => s.era >= 6 && !!s.rivals?.hullwake,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Reclaim Restock Bell filed.',
  },
  {
    id: 'void-jerky-rack',
    name: 'Void Jerky Rack',
    voice: 'Tough stock at eye level.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(184800, 2176),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Void Jerky Rack filed.',
  },
  {
    id: 'scrap-stew-pot',
    name: 'Scrap Stew Pot Lid',
    voice: 'Leftovers that move — covered.',
    effect: '+1 Empire XP',
    era: 6,
    cost: c(188399, 2208),
    visible: (s) => s.era >= 6 && !!s.categories.reclaim,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Scrap Stew Pot Lid filed.',
  },
  {
    id: 'climate-facing-sheet',
    name: 'Climate Facing Sheet',
    voice: 'Six climate packs, one survey wall.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(250000, 2200),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Climate Facing Sheet filed.',
  },
  {
    id: 'storm-greens-mister',
    name: 'Storm Greens Mister',
    voice: 'Guest wilt insurance.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(257500, 2244),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Storm Greens Mister filed.',
  },
  {
    id: 'dune-loaf-bin',
    name: 'Dune Loaf Bin',
    voice: 'Survives Drift’s stockroom wait.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(265000, 2288),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Dune Loaf Bin filed.',
  },
  {
    id: 'glacier-tea-kettle',
    name: 'Glacier Tea Kettle',
    voice: 'Cold-world restock ritual.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(272500, 2332),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Glacier Tea Kettle filed.',
  },
  {
    id: 'starve-timer-card',
    name: 'Starve Timer Card',
    voice: 'Pull mul until a world pays.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(280000, 2376),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Starve Timer Card filed.',
  },
  {
    id: 'restock-carbon',
    name: 'Restock Carbon Copy',
    voice: 'World → aisle, signed twice.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(287500, 2420),
    visible: (s) => s.era >= 7 && (s.depth?.climateRestocks ?? 0) >= 0,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Restock Carbon Copy filed.',
  },
  {
    id: 'drift-lock-binder',
    name: 'Drift Lock Binder',
    voice: 'Which SKU on which world.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(295000, 2464),
    visible: (s) => s.era >= 7 && !!s.rivals?.drift,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Drift Lock Binder filed.',
  },
  {
    id: 'drift-skim-log',
    name: 'Drift Skim Log',
    voice: 'Climate units lost under lock.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(302500, 2508),
    visible: (s) => s.era >= 7 && !!s.rivals?.drift,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Drift Skim Log filed.',
  },
  {
    id: 'steward-key-hook',
    name: 'Steward Key Hook',
    voice: 'One key per starved aisle.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(310000, 2552),
    visible: (s) => s.era >= 7 && s.staff.some((m) => m.role === 'climateSteward'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Steward Key Hook filed.',
  },
  {
    id: 'survey-shift-roster',
    name: 'Survey Shift Roster',
    voice: 'Surveyor + Climate Steward.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(317500, 2596),
    visible: (s) => s.era >= 7 && !!s.horizon,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Survey Shift Roster filed.',
  },
  {
    id: 'probe-tag-refill',
    name: 'Probe Tag Refill',
    voice: 'Drift tags before pantry lies.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(325000, 2640),
    visible: (s) => s.era >= 7 && !!s.rivals?.drift,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Probe Tag Refill filed.',
  },
  {
    id: 'rain-world-kit',
    name: 'Rain World Kit',
    voice: 'Wet Leaf pull without a speech.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(332500, 2684),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Rain World Kit filed.',
  },
  {
    id: 'arid-world-kit',
    name: 'Arid World Kit',
    voice: 'Dry Grain quiet ticket kit.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(339999, 2728),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Arid World Kit filed.',
  },
  {
    id: 'cold-world-kit',
    name: 'Cold World Kit',
    voice: 'Frost Berry balanced kit.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(347500, 2772),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Cold World Kit filed.',
  },
  {
    id: 'guest-empty-report',
    name: 'Guest Empty Report',
    voice: 'Who emptied climate and when.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(355000, 2816),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Guest Empty Report filed.',
  },
  {
    id: 'planet-stock-score',
    name: 'Planet Stock Score Card',
    voice: '72% and 85% on one card.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(362500, 2860),
    visible: (s) => s.era >= 7 && !!s.horizon,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Planet Stock Score Card filed.',
  },
  {
    id: 'climate-policy-wall',
    name: 'Climate Policy Wall',
    voice: 'Starved aisle rules, wall-sized.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(370000, 2904),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Climate Policy Wall filed.',
  },
  {
    id: 'nia-vale-note',
    name: 'Nia Vale Note File',
    voice: '“I surveyed it first.” — filed.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(377500, 2948),
    visible: (s) => s.era >= 7 && !!s.rivals?.drift,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Nia Vale Note File filed.',
  },
  {
    id: 'probe-yard-boots',
    name: 'Probe Yard Boots',
    voice: 'Mud stays off the survey desk.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(385000, 2991),
    visible: (s) => s.era >= 7 && !!s.horizon,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Probe Yard Boots filed.',
  },
  {
    id: 'world-restock-siren',
    name: 'World Restock Siren',
    voice: 'Soft bell when climate hits zero.',
    effect: '+1 Empire XP',
    era: 7,
    cost: c(392499, 3035),
    visible: (s) => s.era >= 7 && !!s.categories.climate,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'World Restock Siren filed.',
  },
  {
    id: 'bonded-facing-sheet',
    name: 'Bonded Facing Sheet',
    voice: 'Six cage packs on one board.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(600000, 3500),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bonded Facing Sheet filed.',
  },
  {
    id: 'duty-drum-dolly',
    name: 'Duty Drum Dolly',
    voice: 'Heavy drums move without arguing.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(618000, 3570),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Duty Drum Dolly filed.',
  },
  {
    id: 'manifest-font-kit',
    name: 'Manifest Font Kit',
    voice: 'Letters Keelmark already stole.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(636000, 3640),
    visible: (s) => s.era >= 8 && !!s.rivals?.keelmark,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Manifest Font Kit filed.',
  },
  {
    id: 'bay-lockbox-key',
    name: 'Bay Lockbox Key',
    voice: 'Cage stock tied to a bay.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(654000, 3710),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bay Lockbox Key filed.',
  },
  {
    id: 'spoil-stamp',
    name: 'Spoil Stamp Face',
    voice: 'Bonded release — spoil.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(672000, 3780),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'customsClerk' || m.role === 'broker'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Spoil Stamp Face filed.',
  },
  {
    id: 'tariff-stamp',
    name: 'Tariff Stamp Face',
    voice: 'Bonded release — tariff.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(690000, 3850),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'customsClerk' || m.role === 'broker'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Tariff Stamp Face filed.',
  },
  {
    id: 'delay-stamp',
    name: 'Delay Stamp Face',
    voice: 'Bonded release — delay.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(708000, 3920),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'customsClerk' || m.role === 'broker'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Delay Stamp Face filed.',
  },
  {
    id: 'release-need-counter',
    name: 'Release Need Counter',
    voice: 'Credits toward Continue.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(726000, 3990),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Release Need Counter filed.',
  },
  {
    id: 'stolen-bay-map',
    name: 'Stolen Bay Map',
    voice: 'Which bay Keelmark owns today.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(744000, 4059),
    visible: (s) => s.era >= 8 && !!s.rivals?.keelmark,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Stolen Bay Map filed.',
  },
  {
    id: 'keel-skim-log',
    name: 'Keelmark Skim Log',
    voice: 'Bonded units lost from the bay.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(762000, 4130),
    visible: (s) => s.era >= 8 && !!s.rivals?.keelmark,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Keelmark Skim Log filed.',
  },
  {
    id: 'broker-font-sheet',
    name: 'Broker Font Sheet',
    voice: 'House fonts vs Keelmark copies.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(780000, 4200),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'broker'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Broker Font Sheet filed.',
  },
  {
    id: 'stevedore-chalk',
    name: 'Stevedore Bay Chalk',
    voice: 'Cage mud and bay numbers.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(798000, 4270),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'stevedore'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Stevedore Bay Chalk filed.',
  },
  {
    id: 'customs-blotter',
    name: 'Customs Blotter',
    voice: 'Three faces, one ink pad.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(815999, 4340),
    visible: (s) => s.era >= 8 && s.staff.some((m) => m.role === 'customsClerk' || m.role === 'broker'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Customs Blotter filed.',
  },
  {
    id: 'exchange-care-card',
    name: 'Exchange Care Card',
    voice: 'Bonded Care laminated.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(834000, 4410),
    visible: (s) => s.era >= 8 && !!s.depth?.departments?.exchange,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Exchange Care Card filed.',
  },
  {
    id: 'fast-clear-card',
    name: 'Fast Clear Card',
    voice: 'Open cages, accept spoil.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(852000, 4480),
    visible: (s) => s.era >= 8 && !!s.depth?.departments?.exchange,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Fast Clear Card filed.',
  },
  {
    id: 'stop-arm-bell',
    name: 'Stop Arm Bell',
    voice: 'Settle arms a bonded crate.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(870000, 4550),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Stop Arm Bell filed.',
  },
  {
    id: 'convoy-practice-sheet',
    name: 'Convoy Practice Sheet',
    voice: '72% leave-out; 85% with stevedore.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(888000, 4620),
    visible: (s) => s.era >= 8 && !!s.depth?.departments?.exchange,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Convoy Practice Sheet filed.',
  },
  {
    id: 'maris-keel-note',
    name: 'Maris Keel Note File',
    voice: '“A convoy is a store that moves.”',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(906000, 4690),
    visible: (s) => s.era >= 8 && !!s.rivals?.keelmark,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Maris Keel Note File filed.',
  },
  {
    id: 'express-chute-oil',
    name: 'Express Chute Oil',
    voice: 'Bags move when cage opens.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(924000, 4760),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Express Chute Oil filed.',
  },
  {
    id: 'tariff-tin-scale',
    name: 'Tariff Tin Scale',
    voice: 'Quiet aisle, rich release — weighed.',
    effect: '+1 Empire XP',
    era: 8,
    cost: c(941999, 4830),
    visible: (s) => s.era >= 8 && !!s.categories.bonded,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Tariff Tin Scale filed.',
  },
  {
    id: 'nursery-facing-sheet',
    name: 'Nursery Facing Sheet',
    voice: 'Six nursery packs, greenhouse wall.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(3e6, 6000),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Nursery Facing Sheet filed.',
  },
  {
    id: 'heirloom-name-book',
    name: 'Heirloom Name Book',
    voice: 'Names Verdant wants.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(3e6, 6120),
    visible: (s) => s.era >= 9 && !!s.rivals?.verdant,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Heirloom Name Book filed.',
  },
  {
    id: 'root-bundle-crate',
    name: 'Root Bundle Crate',
    voice: 'Hot haul from a lock.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(3e6, 6240),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Root Bundle Crate filed.',
  },
  {
    id: 'quiet-cutting-case',
    name: 'Quiet Cutting Case',
    voice: 'Soft pull, rich graft.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(3e6, 6360),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Quiet Cutting Case filed.',
  },
  {
    id: 'bed-lock-ledger',
    name: 'Bed Lock Ledger',
    voice: 'Which bed before which haul.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(3e6, 6480),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bed Lock Ledger filed.',
  },
  {
    id: 'haul-need-counter',
    name: 'Haul Need Counter',
    voice: 'Nursery credits toward Continue.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(3e6, 6600),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Haul Need Counter filed.',
  },
  {
    id: 'verdant-trait-chart',
    name: 'Verdant Trait Chart',
    voice: 'Sweet / sturdy / pretty / …',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 6720),
    visible: (s) => s.era >= 9 && !!s.rivals?.verdant,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Verdant Trait Chart filed.',
  },
  {
    id: 'verdant-skim-log',
    name: 'Verdant Skim Log',
    voice: 'Nursery units under undercut.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 6840),
    visible: (s) => s.era >= 9 && !!s.rivals?.verdant,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Verdant Skim Log filed.',
  },
  {
    id: 'grower-hose-log',
    name: 'Grower Hose Log',
    voice: 'Beds drink on a calendar.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 6959),
    visible: (s) => s.era >= 9 && s.staff.some((m) => m.role === 'grower'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Grower Hose Log filed.',
  },
  {
    id: 'season-hand-roster',
    name: 'Season Hand Roster',
    voice: 'Locks survive the haul.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 7080),
    visible: (s) => s.era >= 9 && s.staff.some((m) => m.role === 'seasonHand'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Season Hand Roster filed.',
  },
  {
    id: 'taster-log',
    name: 'Taster Log Book',
    voice: 'Spoons not shared with co-ops.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 7200),
    visible: (s) => s.era >= 9 && s.staff.some((m) => m.role === 'taster'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Taster Log Book filed.',
  },
  {
    id: 'bed-first-card',
    name: 'Bed-First Card',
    voice: 'Lock before haul.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 7320),
    visible: (s) => s.era >= 9 && !!s.depth?.departments?.greenhouse,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bed-First Card filed.',
  },
  {
    id: 'market-bloom-card',
    name: 'Market Bloom Card',
    voice: 'Pretty pull laminated.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 7440),
    visible: (s) => s.era >= 9 && !!s.depth?.departments?.greenhouse,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Market Bloom Card filed.',
  },
  {
    id: 'season-chore-board',
    name: 'Season Chore Board',
    voice: 'Weak year still counts.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 7560),
    visible: (s) => s.era >= 9 && s.staff.some((m) => m.role === 'seasonHand'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Season Chore Board filed.',
  },
  {
    id: 'marit-note',
    name: 'Marit Solheim Note',
    voice: '“Borrow it from the season.”',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 7680),
    visible: (s) => s.era >= 9 && !!s.rivals?.verdant,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Marit Solheim Note filed.',
  },
  {
    id: 'greenhouse-door-sign',
    name: 'Greenhouse Door Sign',
    voice: 'Mud wiped before tasting.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 7800),
    visible: (s) => s.era >= 9 && !!s.depth?.departments?.greenhouse,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Greenhouse Door Sign filed.',
  },
  {
    id: 'cultivar-rent-card',
    name: 'Cultivar Rent Card',
    voice: 'Seed pays rent in traits.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(4e6, 7920),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Cultivar Rent Card filed.',
  },
  {
    id: 'bloom-case-polish',
    name: 'Bloom Case Polish',
    voice: 'Showpiece glass stays honest.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(5e6, 8040),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Bloom Case Polish filed.',
  },
  {
    id: 'graft-pot-pencil',
    name: 'Graft Pot Pencil',
    voice: 'Grease pencil for steady pots.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(5e6, 8159),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Graft Pot Pencil filed.',
  },
  {
    id: 'sprout-tray-fogger',
    name: 'Sprout Tray Fogger',
    voice: 'Young stock from locked beds.',
    effect: '+1 Empire XP',
    era: 9,
    cost: c(5e6, 8280),
    visible: (s) => s.era >= 9 && !!s.categories.nursery,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Sprout Tray Fogger filed.',
  },
  {
    id: 'signal-facing-sheet',
    name: 'Signalware Facing Sheet',
    voice: 'Six kits under the mast.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 9000),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Signalware Facing Sheet filed.',
  },
  {
    id: 'call-in-script',
    name: 'Call-In Pack Script',
    voice: 'Moves when the wire is hot.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 9180),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Call-In Pack Script filed.',
  },
  {
    id: 'dead-air-inventory',
    name: 'Dead Air Inventory',
    voice: 'Cases for Static’s break.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 9360),
    visible: (s) => s.era >= 10 && !!s.rivals?.static,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Dead Air Inventory filed.',
  },
  {
    id: 'mast-tin-rack',
    name: 'Mast Tin Rack',
    voice: 'Booth tin under your mast.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 9540),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Mast Tin Rack filed.',
  },
  {
    id: 'habit-lock-ledger',
    name: 'Habit Lock Ledger',
    voice: 'Phrase → facing id.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 9720),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Habit Lock Ledger filed.',
  },
  {
    id: 'mismatch-soften-card',
    name: 'Mismatch Soften Card',
    voice: 'Habit Facing Pad in paper.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 9900),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Mismatch Soften Card filed.',
  },
  {
    id: 'jam-symbol-chart-v2',
    name: 'Jam Symbol Chart v2',
    voice: 'Can / star / wave / leaf / bell / key.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 10080),
    visible: (s) => s.era >= 10 && !!s.rivals?.static,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Jam Symbol Chart v2 filed.',
  },
  {
    id: 'static-skim-log',
    name: 'Static Skim Log',
    voice: 'Signalware lost in dead air.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 10260),
    visible: (s) => s.era >= 10 && !!s.rivals?.static,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Static Skim Log filed.',
  },
  {
    id: 'translator-phrasebook',
    name: 'Translator Phrasebook',
    voice: 'Night phrases with ears.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 10440),
    visible: (s) => s.era >= 10 && s.staff.some((m) => m.role === 'translator'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Translator Phrasebook filed.',
  },
  {
    id: 'night-op-schedule',
    name: 'Night Operator Schedule',
    voice: 'Wire shift without Static’s branding.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 10620),
    visible: (s) => s.era >= 10 && s.staff.some((m) => m.role === 'nightOperator'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Night Operator Schedule filed.',
  },
  {
    id: 'handler-checklist',
    name: 'Handler Checklist',
    voice: 'Habit SKUs move checked.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 10800),
    visible: (s) => s.era >= 10 && s.staff.some((m) => m.role === 'handler'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Handler Checklist filed.',
  },
  {
    id: 'open-wire-card',
    name: 'Open Wire Card',
    voice: 'Relay loud.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 10980),
    visible: (s) => s.era >= 10 && !!s.depth?.departments?.relay,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Open Wire Card filed.',
  },
  {
    id: 'habit-lock-card',
    name: 'Habit Lock Card',
    voice: 'Posted phrase owns a facing.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 11160),
    visible: (s) => s.era >= 10 && !!s.depth?.departments?.relay,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Habit Lock Card filed.',
  },
  {
    id: 'jonah-pike-tape',
    name: 'Jonah Pike Tape Log',
    voice: 'On-air prices filed off-air.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 11340),
    visible: (s) => s.era >= 10 && !!s.rivals?.static,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Jonah Pike Tape Log filed.',
  },
  {
    id: 'phrase-board-paint',
    name: 'Phrase Board Paint',
    voice: 'Block letters that survive rain.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 11520),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Phrase Board Paint filed.',
  },
  {
    id: 'relay-booth-chair',
    name: 'Relay Booth Chair',
    voice: 'Does not roll mid-phrase.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 11700),
    visible: (s) => s.era >= 10 && !!s.depth?.departments?.relay,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Relay Booth Chair filed.',
  },
  {
    id: 'wire-tin-labeler',
    name: 'Wire Tin Labeler',
    voice: 'Night-market tin tied honest.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(1e7, 11880),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Wire Tin Labeler filed.',
  },
  {
    id: 'habit-kit-seal',
    name: 'Habit Kit Seal',
    voice: 'Matches the posted phrase.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(2e7, 12060),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Habit Kit Seal filed.',
  },
  {
    id: 'static-box-ring',
    name: 'Static Box Ring Tag',
    voice: 'Quiet box, rich ring.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(2e7, 12239),
    visible: (s) => s.era >= 10 && !!s.categories.signalware,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Static Box Ring Tag filed.',
  },
  {
    id: 'night-market-map-v2',
    name: 'Night Market Map v2',
    voice: 'Booths under masts — yours vs theirs.',
    effect: '+1 Empire XP',
    era: 10,
    cost: c(2e7, 12419),
    visible: (s) => s.era >= 10 && !!s.rivals?.static,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Night Market Map v2 filed.',
  },
  {
    id: 'treaty-facing-sheet',
    name: 'Treaty Facing Sheet',
    voice: 'Six diplomatic packs.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 18000),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Treaty Facing Sheet filed.',
  },
  {
    id: 'footnote-tin-rack',
    name: 'Footnote Tin Rack',
    voice: 'Concord-style, your shelf.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 18360),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Footnote Tin Rack filed.',
  },
  {
    id: 'signatory-price-card',
    name: 'Signatory Price Card',
    voice: 'Same can, same price.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 18720),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Signatory Price Card filed.',
  },
  {
    id: 'docket-pouch-hook',
    name: 'Docket Pouch Hook',
    voice: 'Hot while hearing open.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 19080),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Docket Pouch Hook filed.',
  },
  {
    id: 'clause-unlock-ledger',
    name: 'Clause Unlock Ledger',
    voice: 'Seat → facing.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(4e7, 19440),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Clause Unlock Ledger filed.',
  },
  {
    id: 'ban-cooldown-card',
    name: 'Ban Cooldown Card',
    voice: 'Seat Pad shortens bans.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 19800),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ban Cooldown Card filed.',
  },
  {
    id: 'concord-skim-log',
    name: 'Concord Skim Log',
    voice: 'Treaty lost mid-hearing.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 20160),
    visible: (s) => s.era >= 11 && !!s.rivals?.concord,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Concord Skim Log filed.',
  },
  {
    id: 'diplomat-clause-kit',
    name: 'Diplomat Clause Kit',
    voice: 'Leather, not pockets.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 20520),
    visible: (s) => s.era >= 11 && s.staff.some((m) => m.role === 'diplomat'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Diplomat Clause Kit filed.',
  },
  {
    id: 'minutes-amend-pad',
    name: 'Minutes Amend Pad',
    voice: 'Strike grudges before close.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 20880),
    visible: (s) => s.era >= 11 && s.staff.some((m) => m.role === 'minutesClerk'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Minutes Amend Pad filed.',
  },
  {
    id: 'whip-seat-map',
    name: 'Whip Seat Map',
    voice: 'Seats before hearing.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 21240),
    visible: (s) => s.era >= 11 && s.staff.some((m) => m.role === 'whip'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Whip Seat Map filed.',
  },
  {
    id: 'soft-table-card',
    name: 'Soft Table Card',
    voice: 'Embassy soft seats.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 21600),
    visible: (s) => s.era >= 11 && !!s.depth?.departments?.embassy,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Soft Table Card filed.',
  },
  {
    id: 'hard-docket-card',
    name: 'Hard Docket Card',
    voice: 'Hearings bite.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 21960),
    visible: (s) => s.era >= 11 && !!s.depth?.departments?.embassy,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hard Docket Card filed.',
  },
  {
    id: 'amara-note',
    name: 'Amara Teixeira Note',
    voice: '“A treaty is a long receipt.”',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(5e7, 22320),
    visible: (s) => s.era >= 11 && !!s.rivals?.concord,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Amara Teixeira Note filed.',
  },
  {
    id: 'hearing-bell-polish',
    name: 'Hearing Bell Polish',
    voice: 'One ring when Concord forces.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(6e7, 22680),
    visible: (s) => s.era >= 11 && !!s.rivals?.concord,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hearing Bell Polish filed.',
  },
  {
    id: 'embassy-counter-mat',
    name: 'Embassy Counter Mat',
    voice: 'Provision mud stays off seals.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(6e7, 23040),
    visible: (s) => s.era >= 11 && !!s.depth?.departments?.embassy,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Embassy Counter Mat filed.',
  },
  {
    id: 'seal-gift-tag-v2',
    name: 'Seal Gift Tag v2',
    voice: 'Unlocked by seated clause.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(6e7, 23400),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Seal Gift Tag v2 filed.',
  },
  {
    id: 'embassy-tin-scale',
    name: 'Embassy Tin Scale',
    voice: 'Quiet tin counted twice.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(6e7, 23760),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Embassy Tin Scale filed.',
  },
  {
    id: 'hearing-case-docket-v2',
    name: 'Hearing Case Docket v2',
    voice: 'Moves while docket hot.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(6e7, 24120),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hearing Case Docket v2 filed.',
  },
  {
    id: 'four-clause-binder',
    name: 'Four Clause Binder',
    voice: 'Keep four, then stamp.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(6e7, 24479),
    visible: (s) => s.era >= 11 && !!s.categories.treaty,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Four Clause Binder filed.',
  },
  {
    id: 'concord-committee-joke',
    name: 'Concord Committee Card',
    voice: 'Committee that does not meet.',
    effect: '+1 Empire XP',
    era: 11,
    cost: c(6e7, 24839),
    visible: (s) => s.era >= 11 && !!s.rivals?.concord,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Concord Committee Card filed.',
  },
  {
    id: 'last-facing-sheet',
    name: 'Last Facing Sheet',
    voice: 'Six last-aisle packs.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 30000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Last Facing Sheet filed.',
  },
  {
    id: 'queue-ration-bin',
    name: 'Queue Ration Bin',
    voice: 'Board-shaped stock.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 30600),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Queue Ration Bin filed.',
  },
  {
    id: 'list-keeper-tin-rack',
    name: 'List Keeper Tin Rack',
    voice: 'Softens scratches.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 31200),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'List Keeper Tin Rack filed.',
  },
  {
    id: 'allotted-case-stamp',
    name: 'Allotted Case Stamp',
    voice: 'Board language, your ink.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 31800),
    visible: (s) => s.era >= 12,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Allotted Case Stamp filed.',
  },
  {
    id: 'scratch-log-v2',
    name: 'Scratch Log v2',
    voice: 'Rehearsal misses counted.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 32400),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Scratch Log v2 filed.',
  },
  {
    id: 'soft-scratch-card',
    name: 'Soft Scratch Card',
    voice: 'List Scratch Pad in paper.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 33000),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Soft Scratch Card filed.',
  },
  {
    id: 'ration-line-chart',
    name: 'Ration Line Chart',
    voice: 'Which line is pressured.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 33600),
    visible: (s) => s.era >= 12,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ration Line Chart filed.',
  },
  {
    id: 'ration-skim-log',
    name: 'Ration Skim Log',
    voice: 'Last aisle lost under allotment.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 34200),
    visible: (s) => s.era >= 12,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ration Skim Log filed.',
  },
  {
    id: 'list-keeper-rules',
    name: 'List Keeper Rules',
    voice: 'Five lines. No extras.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 34800),
    visible: (s) => s.era >= 12 && s.staff.some((m) => m.role === 'listKeeper'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'List Keeper Rules filed.',
  },
  {
    id: 'rehearsal-script-v2',
    name: 'Rehearsal Script v2',
    voice: 'Read aloud before scratch.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 35400),
    visible: (s) => s.era >= 12 && s.staff.some((m) => m.role === 'rehearsalClerk'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Rehearsal Script v2 filed.',
  },
  {
    id: 'mutation-glove-box',
    name: 'Mutation Glove Box',
    voice: 'Hot list changes; gloves stay.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 36000),
    visible: (s) => s.era >= 12 && s.staff.some((m) => m.role === 'mutationHand'),
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Mutation Glove Box filed.',
  },
  {
    id: 'careful-list-card',
    name: 'Careful List Card',
    voice: 'Endless careful.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 36600),
    visible: (s) => s.era >= 12 && !!s.depth?.departments?.endless,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Careful List Card filed.',
  },
  {
    id: 'hot-list-card',
    name: 'Hot List Card',
    voice: 'Endless hot.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 37200),
    visible: (s) => s.era >= 12 && !!s.depth?.departments?.endless,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Hot List Card filed.',
  },
  {
    id: 'ward-note',
    name: 'Ward Okonkwo Note',
    voice: '“Fairness is a queue.”',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 37800),
    visible: (s) => s.era >= 12,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ward Okonkwo Note filed.',
  },
  {
    id: 'ivo-line-plaque',
    name: 'Ivo Line Plaque Draft',
    voice: 'One can, then the plaque.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 38400),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Ivo Line Plaque Draft filed.',
  },
  {
    id: 'endless-door-lamp',
    name: 'Endless Door Lamp',
    voice: 'List reads better under one bulb.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 39000),
    visible: (s) => s.era >= 12 && !!s.depth?.departments?.endless,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Endless Door Lamp filed.',
  },
  {
    id: 'list-score-card',
    name: 'List Score Card',
    voice: 'Filled lines become numbers.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 39600),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'List Score Card filed.',
  },
  {
    id: 'final-queue-rope',
    name: 'Final Queue Rope',
    voice: 'Nobody skips — until you answer.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 40200),
    visible: (s) => s.era >= 12,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Final Queue Rope filed.',
  },
  {
    id: 'scratch-pack-warning-v2',
    name: 'Scratch Pack Warning v2',
    voice: 'Hot pull — can be wiped.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 40799),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Scratch Pack Warning v2 filed.',
  },
  {
    id: 'endless-tin-tag-v2',
    name: 'Endless Tin Tag v2',
    voice: 'Quiet tin that survives a miss.',
    effect: '+1 Empire XP',
    era: 12,
    cost: c(2e8, 41400),
    visible: (s) => s.era >= 12 && !!s.categories.last,
    run: (s) => {
      s.empire.xp = (s.empire.xp ?? 0) + 1
    },
    done: 'Endless Tin Tag v2 filed.',
  },
]

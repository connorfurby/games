/** Late tips wave 2. */
import type { TipDef } from './tips'

export const LATE_DEPTH_TIPS_MORE: TipDef[] = [
  {
    id: 'ld2-t-cryo-six',
    text: 'Cryo has six facings now. Feature more than Frost Brick — Bay Rime wants rides.',
    when: (s) => !!s.categories.cryo,
  },
  {
    id: 'ld2-t-ride-pad',
    text: 'Cryo Ride Pad shortens bay ETAs. Buy it if you spam rides for the door.',
    when: (s) => (s.depth?.cryoRidesDone ?? 0) >= 1,
  },
  {
    id: 'ld2-t-classes',
    text: 'Hauler, ark, and replicator are different rides. Match facing to class on the berth chalk.',
    when: (s) => !!s.categories.cryo,
  },
  {
    id: 'ld2-t-mid',
    text: 'Orbit Mid is a checklist row. Put Pilot, Steward, Hull Tech, or Cryo Tech on Mid once.',
    when: (s) => s.era >= 5,
  },
  {
    id: 'ld2-t-seal',
    text: 'Brand Seal in Charter is cheap before Off-Brand and expensive after.',
    when: (s) => s.fleet.launched,
  },
  {
    id: 'ld2-t-pockets',
    text: 'Pocket Ops clear biomass. Two concurrent haulers need Second Berth.',
    when: (s) => s.fleet.launched,
  },
  {
    id: 'ld2-t-reboot',
    text: 'Reboot Fleet refunds Charter for a fee. Eraser on a string.',
    when: (s) => s.fleet.launched,
  },
  {
    id: 'ld2-t-guardian',
    text: 'Guardian Shell is the last-barge laminate. File before extinction.',
    when: (s) => s.fleet.launched,
  },
  {
    id: 'ld2-t-flash',
    text: 'Flash Slab and Bay Rime pull hard and spoil faster — ride them first.',
    when: (s) => !!s.categories.cryo,
  },
  {
    id: 'ld2-t-deep',
    text: 'Deep Cell and Seed Frost are quiet tickets for backed-up ride queues.',
    when: (s) => !!s.categories.cryo,
  },
  {
    id: 'ld2-t-xp-memos',
    text: 'Late desks file XP memos. They do not gate Continue; they thicken the era.',
    when: (s) => s.era >= 5,
  },
  {
    id: 'ld2-t-fleet-panel',
    text: 'Cryo rides and Hungry drafts live on Fleet — not a new hub.',
    when: (s) => s.era >= 5,
  },
  {
    id: 'ld2-t-rec-six',
    text: 'Reclaim has six facings. Hull Broth draws Hullwake; Void Jerky margins.',
    when: (s) => !!s.categories.reclaim,
  },
  {
    id: 'ld2-t-draft-pad',
    text: 'Hungry Draft Pad shortens draft cooldowns. Spam carefully.',
    when: (s) => (s.depth?.hungryDrafts ?? 0) >= 1,
  },
  {
    id: 'ld2-t-hold-roles',
    text: 'Quartermaster, Stamp Clerk, Law Runner — Hold is three desks.',
    when: (s) => s.era >= 6,
  },
  {
    id: 'ld2-t-hw-raid',
    text: 'Hullwake skims reclaim on a timer, then spoils leftovers. War or restock.',
    when: (s) => !!s.rivals?.hullwake,
  },
  {
    id: 'ld2-t-tight',
    text: 'Hold Tight cuts reclaim spoil; Open Hold accepts flash and waste.',
    when: (s) => !!s.depth?.departments?.hold,
  },
  {
    id: 'ld2-t-ledger',
    text: 'Ration week wants ledger stamps. Fall behind and demand slips.',
    when: (s) => s.era >= 6,
  },
  {
    id: 'ld2-t-mutators',
    text: 'Hungry drafts flip prestige mutators mid-era. Check spoil after each.',
    when: (s) => (s.depth?.hungryDrafts ?? 0) >= 1,
  },
  {
    id: 'ld2-t-accept',
    text: 'Accept Exile keeps cosmetics; Reject is silence and a plaque.',
    when: (s) => s.era >= 6,
  },
  {
    id: 'ld2-t-continue',
    text: 'Continue past Hungry needs drafts + stamps + stars — not just biomass zero.',
    when: (s) => s.era >= 6,
  },
  {
    id: 'ld2-t-salvage',
    text: 'Salvage Bar is the balanced reclaim pack when wars are loud.',
    when: (s) => !!s.categories.reclaim,
  },
  {
    id: 'ld2-t-stew',
    text: 'Scrap Stew moves fast; restock after every Hullwake raid.',
    when: (s) => !!s.categories.reclaim,
  },
  {
    id: 'ld2-t-watch',
    text: 'Hullwake Watch Sheet memo tracks berths. File it when the rival opens.',
    when: (s) => !!s.rivals?.hullwake,
  },
  {
    id: 'ld2-t-cli-six',
    text: 'Climate has six facings. Storm Greens wilt; Dune Loaf waits out Drift.',
    when: (s) => !!s.categories.climate,
  },
  {
    id: 'ld2-t-restock-pad',
    text: 'Climate Restock Pad fattens world restocks. Buy when you starve often.',
    when: (s) => (s.depth?.climateRestocks ?? 0) >= 1,
  },
  {
    id: 'ld2-t-steward',
    text: 'Climate Steward (or Surveyor) is required to restock a starved aisle.',
    when: (s) => !!s.categories.climate,
  },
  {
    id: 'ld2-t-drift-lock',
    text: 'Drift locks a world SKU then skims climate while locked. Answer on Rivals.',
    when: (s) => !!s.depth?.driftLockPlanet || !!s.rivals?.drift,
  },
  {
    id: 'ld2-t-starve',
    text: 'Starve zeroes climate pull until a stocked world restock clears the timer.',
    when: (s) => !!s.categories.climate,
  },
  {
    id: 'ld2-t-practice',
    text: 'Practice two planet shelves before you chase 85% scores.',
    when: (s) => s.era >= 7,
  },
  {
    id: 'ld2-t-wet',
    text: 'Wet Leaf needs a mister mindset — hot pull, fast wilt.',
    when: (s) => !!s.categories.climate,
  },
  {
    id: 'ld2-t-glacier',
    text: 'Glacier Tea restocks clean. Feature it after a starve.',
    when: (s) => !!s.categories.climate,
  },
  {
    id: 'ld2-t-probe',
    text: 'Probe yard memos spend Survey. Drift tags crates before pantry lies.',
    when: (s) => s.era >= 7,
  },
  {
    id: 'ld2-t-survey-deep',
    text: 'Era 7 deepens Survey — steward is the aisle specialist.',
    when: (s) => s.era >= 7,
  },
  {
    id: 'ld2-t-guest',
    text: 'Guests empty climate. Restock is a verb on Planets, not a truck.',
    when: (s) => !!s.categories.climate,
  },
  {
    id: 'ld2-t-score',
    text: '72% stocks a world; 85% is the stevedore-grade shelf.',
    when: (s) => s.era >= 7,
  },
  {
    id: 'ld2-t-bond-six',
    text: 'Bonded has six facings. Duty Drum and Manifest Pouch deepen the cage.',
    when: (s) => !!s.categories.bonded,
  },
  {
    id: 'ld2-t-release-pad',
    text: 'Bonded Release Pad fattens releases. Buy if Continue is release-gated.',
    when: (s) => (s.depth?.bondedReleases ?? 0) >= 1,
  },
  {
    id: 'ld2-t-stamps',
    text: 'Spoil, tariff, delay — three stamp faces, one decision.',
    when: (s) => !!s.categories.bonded,
  },
  {
    id: 'ld2-t-keel',
    text: 'Keelmark steals a bay and skims bonded until answered.',
    when: (s) => !!s.rivals?.keelmark,
  },
  {
    id: 'ld2-t-broker',
    text: 'Broker leads Exchange; Customs and Stevedore clear cages.',
    when: (s) => s.era >= 8,
  },
  {
    id: 'ld2-t-care',
    text: 'Bonded Care waits; Fast Clear opens cages and accepts spoil.',
    when: (s) => !!s.depth?.departments?.exchange,
  },
  {
    id: 'ld2-t-arm',
    text: 'Settle a stop to arm a bonded crate, then stamp at Exchange.',
    when: (s) => !!s.categories.bonded,
  },
  {
    id: 'ld2-t-fonts',
    text: 'Keelmark wears your fonts. Keep a font sheet on the desk.',
    when: (s) => !!s.rivals?.keelmark,
  },
  {
    id: 'ld2-t-express',
    text: 'Express Bag clears loud; Tariff Tin stays quiet and rich.',
    when: (s) => !!s.categories.bonded,
  },
  {
    id: 'ld2-t-convoy',
    text: 'Leave an awkward crate out for 72%; stevedore helps 85%.',
    when: (s) => s.era >= 8,
  },
  {
    id: 'ld2-t-lockbox',
    text: 'Bay Lockbox ties cage stock to a convoy bay Keelmark wants.',
    when: (s) => !!s.categories.bonded,
  },
  {
    id: 'ld2-t-annex',
    text: 'Exchange staff can promote from annex seats — hire into the dept.',
    when: (s) => s.era >= 8,
  },
  {
    id: 'ld2-t-nur-six',
    text: 'Nursery has six facings. Heirloom Flat is the name Verdant wants.',
    when: (s) => !!s.categories.nursery,
  },
  {
    id: 'ld2-t-haul-pad',
    text: 'Nursery Haul Pad fattens bed hauls.',
    when: (s) => (s.depth?.nurseryHauls ?? 0) >= 1,
  },
  {
    id: 'ld2-t-lock',
    text: 'Lock a season bed before nursery restocks. No vibes.',
    when: (s) => !!s.categories.nursery,
  },
  {
    id: 'ld2-t-verdant',
    text: 'Verdant undercuts a trait and skims nursery until war.',
    when: (s) => !!s.rivals?.verdant,
  },
  {
    id: 'ld2-t-grower',
    text: 'Grower leads Greenhouse; Season Hand and Taster support.',
    when: (s) => s.era >= 9,
  },
  {
    id: 'ld2-t-bedfirst',
    text: 'Bed-First refuses hauls without locks; Market Bloom chases pretty.',
    when: (s) => !!s.depth?.departments?.greenhouse,
  },
  {
    id: 'ld2-t-spoon',
    text: 'Taster spoons are not shared with the co-op.',
    when: (s) => s.staff.some((m) => m.role === 'taster'),
  },
  {
    id: 'ld2-t-root',
    text: 'Root Bundle is the hot haul; Quiet Cutting is the rich soft pull.',
    when: (s) => !!s.categories.nursery,
  },
  {
    id: 'ld2-t-weak',
    text: 'A weak season still counts. Chores matter more than perfection.',
    when: (s) => s.era >= 9,
  },
  {
    id: 'ld2-t-name',
    text: 'A name is half the harvest — name the flats.',
    when: (s) => !!s.categories.nursery,
  },
  {
    id: 'ld2-t-packets',
    text: 'Verdant free packets are advertising. Counter with named stock.',
    when: (s) => !!s.rivals?.verdant,
  },
  {
    id: 'ld2-t-hose',
    text: 'Beds drink on a calendar. Greenhouse hose is not flavor.',
    when: (s) => s.era >= 9,
  },
  {
    id: 'ld2-t-sig-six',
    text: 'Signalware has six facings. Dead Air Case sells during Static breaks.',
    when: (s) => !!s.categories.signalware,
  },
  {
    id: 'ld2-t-habit-pad',
    text: 'Habit Facing Pad softens mismatch sting.',
    when: (s) => (s.depth?.habitFacingLocks ?? 0) >= 1,
  },
  {
    id: 'ld2-t-post',
    text: 'Post a habit to lock a signalware facing on Relay.',
    when: (s) => !!s.categories.signalware,
  },
  {
    id: 'ld2-t-static',
    text: 'Static jams a mark and skims signalware in dead air.',
    when: (s) => !!s.rivals?.static,
  },
  {
    id: 'ld2-t-trans',
    text: 'Translator leads Relay; Night Operator and Handler keep the booth.',
    when: (s) => s.era >= 10,
  },
  {
    id: 'ld2-t-openwire',
    text: 'Open Wire is loud; Habit Lock owns a kit.',
    when: (s) => !!s.depth?.departments?.relay,
  },
  {
    id: 'ld2-t-phrase',
    text: '3 of 4 marks holds; perfect is faster. Practice phrases.',
    when: (s) => s.era >= 10,
  },
  {
    id: 'ld2-t-callin',
    text: 'Call-In Pack moves when the wire is hot.',
    when: (s) => !!s.categories.signalware,
  },
  {
    id: 'ld2-t-mast',
    text: 'Mast Tin is yours; Static’s booth is not.',
    when: (s) => !!s.categories.signalware,
  },
  {
    id: 'ld2-t-jam',
    text: 'Jammed symbol chart: can, star, wave, leaf, bell, key.',
    when: (s) => !!s.depth?.jammedSymbol,
  },
  {
    id: 'ld2-t-night',
    text: 'Night wage and night frequency upgrades help the wire shift.',
    when: (s) => s.era >= 10,
  },
  {
    id: 'ld2-t-booth',
    text: 'Relay booth lamp — red shade without Static branding.',
    when: (s) => s.era >= 10,
  },
  {
    id: 'ld2-t-tr-six',
    text: 'Treaty has six facings. Footnote Tin is Concord-style on your shelf.',
    when: (s) => !!s.categories.treaty,
  },
  {
    id: 'ld2-t-seat-pad',
    text: 'Treaty Seat Pad shortens ban duration.',
    when: (s) => (s.depth?.treatyUnlocks ?? 0) >= 1,
  },
  {
    id: 'ld2-t-seat',
    text: 'Seat a clause to unlock a treaty facing.',
    when: (s) => !!s.categories.treaty,
  },
  {
    id: 'ld2-t-concord',
    text: 'Concord forces hearings and skims treaty mid-docket.',
    when: (s) => !!s.rivals?.concord,
  },
  {
    id: 'ld2-t-dip',
    text: 'Diplomat leads Embassy; Minutes Clerk and Whip count seats.',
    when: (s) => s.era >= 11,
  },
  {
    id: 'ld2-t-soft',
    text: 'Soft Table eases; Hard Docket bites.',
    when: (s) => !!s.depth?.departments?.embassy,
  },
  {
    id: 'ld2-t-ban',
    text: 'Hearing bans zero treaty pull until cool-down.',
    when: (s) => (s.depth?.treatyBanUntil ?? 0) > s.time || !!s.categories.treaty,
  },
  {
    id: 'ld2-t-four',
    text: 'Keep four clauses, clear hearings, then stamp the charter.',
    when: (s) => s.era >= 11,
  },
  {
    id: 'ld2-t-docket',
    text: 'Docket Pouch moves while the hearing is hot.',
    when: (s) => !!s.categories.treaty,
  },
  {
    id: 'ld2-t-sign',
    text: 'Signatory Crate is same-can pricing with your footnotes.',
    when: (s) => !!s.categories.treaty,
  },
  {
    id: 'ld2-t-gallery',
    text: 'Hearing gallery seats are a civic fit-out that softens ban weeks.',
    when: (s) => s.era >= 11,
  },
  {
    id: 'ld2-t-receipt',
    text: 'A treaty is a long receipt. File the footnotes.',
    when: (s) => s.era >= 11,
  },
  {
    id: 'ld2-t-last-six',
    text: 'Last Aisle has six facings. Allotted Case is hot under Board pressure.',
    when: (s) => !!s.categories.last,
  },
  {
    id: 'ld2-t-scratch-pad',
    text: 'List Scratch Pad helps leave a spare tin after a miss.',
    when: (s) => (s.depth?.lastFacingScratches ?? 0) >= 1,
  },
  {
    id: 'ld2-t-list',
    text: 'Fill Ivo’s list. Staffed departments soften hard lines.',
    when: (s) => !!s.categories.last,
  },
  {
    id: 'ld2-t-board',
    text: 'Ration Board pressures a line and skims last-aisle stock.',
    when: (s) => !!s.rivals?.ration,
  },
  {
    id: 'ld2-t-lk',
    text: 'List Keeper, Rehearsal Clerk, Mutation Hand — Endless is three desks.',
    when: (s) => s.era >= 12,
  },
  {
    id: 'ld2-t-careful',
    text: 'Careful List softens scratches; Hot List keeps pull loud.',
    when: (s) => !!s.depth?.departments?.endless,
  },
  {
    id: 'ld2-t-85',
    text: 'Accepting the ending wants 85%. Practice the list.',
    when: (s) => s.era >= 12,
  },
  {
    id: 'ld2-t-ivo',
    text: 'Ivo Line is a list line on the shelf. Endless Tin survives misses.',
    when: (s) => !!s.categories.last,
  },
  {
    id: 'ld2-t-queue',
    text: 'Queue Ration is Board-shaped stock for the last queue.',
    when: (s) => !!s.categories.last,
  },
  {
    id: 'ld2-t-rehearse',
    text: 'Read the rehearsal script aloud before the scratch.',
    when: (s) => s.era >= 12,
  },
  {
    id: 'ld2-t-pin',
    text: 'List pin board fit-out puts the list where the queue can read it.',
    when: (s) => s.era >= 12,
  },
  {
    id: 'ld2-t-fair',
    text: 'Fairness is a queue. Answer pressure; do not skip it.',
    when: (s) => !!s.rivals?.ration,
  },
]

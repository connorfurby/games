/** Late-aisle lore blurbs for Era 5–12 density. */
export const LATE_AISLE_LORE: Record<string, { era: number; name: string; blurb: string; long: string }> = {
  cryo: { era: 5, name: 'Cryo', blurb: 'Frost bricks ride barge classes. The aisle is cold storage with a berth number.', long: 'Cryo is not a cooler with a new sticker. Frost Brick rides a hauler; Flash Slab wants an ark before it softens; Deep Cell and Seed Frost keep quiet tickets for backed-up berths. Bay Rime and Hold Ice fill the planogram to six. A Cryo Tech on Mid turns the bay into a department, not a pad.' },
  reclaim: { era: 6, name: 'Reclaim', blurb: 'Hungry leftovers. Hullwake skims; Hold stamps rewrite spoil.', long: 'Reclaim feeds Hungry Universe. Scrap Stew moves; Void Jerky margins; Hull Broth draws Hullwake’s nose. The Hold drafts laws that change spoil mid-era. Stamp Clerk, Law Runner, Quartermaster — three roles that make the binder real. Raids skim until price-war or buyout.' },
  climate: { era: 7, name: 'Climate', blurb: 'Guest shelves from stocked worlds. Starve empties; restock fills.', long: 'Climate is guest demand written as weather. Wet Leaf and Storm Greens wilt; Dune Loaf and Glacier Tea wait. Drift locks a world SKU then skims the aisle. Climate Steward restocks from a stocked planet. Starve is a timer, not a flavor line.' },
  bonded: { era: 8, name: 'Bonded', blurb: 'Duty cages. Spoil, tariff, or delay frees the crate.', long: 'Bonded is a cage with three stamps. Sealed Crate, Tariff Tin, Express Bag, Duty Drum, Manifest Pouch, Bay Lockbox. Keelmark steals a convoy bay and skims while fonts argue. Broker, Customs Clerk, Stevedore staff Exchange Care vs Fast Clear.' },
  nursery: { era: 9, name: 'Nursery', blurb: 'Bed-locked stock only. Verdant wants the names.', long: 'Nursery stock only leaves a locked bed. Sprout Tray, Graft Pot, Bloom Case, Heirloom Flat, Root Bundle, Quiet Cutting. Verdant undercuts a trait and skims. Grower, Season Hand, Taster make Greenhouse Bed-First vs Market Bloom mean something.' },
  signalware: { era: 10, name: 'Signalware', blurb: 'Habit-locked kits under the mast. Static jams marks.', long: 'Signalware locks to posted habits. Wire Tin, Habit Kit, Static Box, Call-In Pack, Mast Tin, Dead Air Case. Static FM jams a mark and skims. Translator, Night Operator, Handler staff Open Wire vs Habit Lock.' },
  treaty: { era: 11, name: 'Treaty', blurb: 'Seated clauses unlock facings; hearings ban them cold.', long: 'Treaty facings unlock when clauses seat. Seal Gift, Embassy Tin, Hearing Case, Footnote Tin, Signatory Crate, Docket Pouch. Concord forces hearings and skims; bans zero pull until cool-down. Diplomat, Minutes Clerk, Whip staff Soft Table vs Hard Docket.' },
  last: { era: 12, name: 'Last Aisle', blurb: 'List lines on the shelf. Rehearsal misses scratch; the Board pressures queues.', long: 'Last Aisle is the list made edible. Ivo Line, Endless Tin, Scratch Pack, Queue Ration, List Keeper Tin, Allotted Case. Rehearsal misses scratch; List Keeper softens. Ration Board pressures a line and skims. Endless Careful vs Hot List.' },
}

export const LATE_DEPT_LORE: Record<string, { era: number; name: string; blurb: string; long: string }> = {
  'hold': { era: 6, name: 'Hold', blurb: 'Hungry drafts and reclaim spoil posture.', long: 'The Hold is Hungry’s department. Tight cuts reclaim spoil; Open Hold accepts flash and waste. Drafts flip prestige mutators with a cooldown the Draft Pad shortens.' },
  'exchange': { era: 8, name: 'Exchange', blurb: 'Bonded releases and cage policy.', long: 'Exchange stamps bonded crates. Bonded Care waits; Fast Clear opens cages and accepts spoil. Stolen bays zero a convoy slot until Keelmark is answered.' },
  'greenhouse': { era: 9, name: 'Greenhouse', blurb: 'Bed locks and cultivar posture.', long: 'Greenhouse owns bed-to-shelf. Bed-First refuses hauls without locks; Market Bloom chases pretty pull. Verdant trait undercuts skim nursery until war.' },
  'relay': { era: 10, name: 'Relay', blurb: 'Habit locks and wire posture.', long: 'Relay posts habits that lock signalware facings. Open Wire is loud; Habit Lock owns a kit. Jammed marks skim until Static flinches.' },
  'embassy': { era: 11, name: 'Embassy', blurb: 'Clause seats and hearing posture.', long: 'Embassy seats clauses that unlock treaty facings. Soft Table eases bans; Hard Docket bites. Concord hearings skim mid-docket.' },
  'endless': { era: 12, name: 'Endless', blurb: 'List care vs hot scratches.', long: 'Endless owns the last list. Careful List softens scratches; Hot List keeps pull loud. Board pressure skims Allotted Cases.' },
}

/** Rival pressure lore — Eras 6–12 density. */
export const LATE_RIVAL_LORE: Record<string, { era: number; name: string; long: string }> = {
  hullwake: {
    era: 6,
    name: 'Hullwake Salvage',
    long:
      'Rook Halden parks salvage barges in your berth and skims reclaim until a price war or buyout. Second-pass raids spoil leftover scrap harder. The Hold’s drafts change how much of that skim hurts. Counter with restocks, wars, and the Hullwake Watch Sheet memo.',
  },
  drift: {
    era: 7,
    name: 'Drift Provisions',
    long:
      'Nia Vale locks a SKU on a stocked world, then skims climate while the probe lock holds. Restock from worlds still works; the lock is the ongoing tax. Clear via price war or answering the rival desk.',
  },
  keelmark: {
    era: 8,
    name: 'Keelmark Freight Foods',
    long:
      'Maris Keel stamps your fonts on rival docks and steals a convoy bay. While stolenBay is live, bonded shelf thins. Answer the war to reopen the bay. Manifest Pouches make the font theft feel personal.',
  },
  verdant: {
    era: 9,
    name: 'Verdant Commons',
    long:
      'Marit Solheim undercuts a breeding trait and skims nursery. Named flats and free seed packets are the same fight. Greenhouse Bed-First keeps hauls honest while the co-op lends packets at the gate.',
  },
  static: {
    era: 10,
    name: 'Static FM Foods',
    long:
      'Jonah Pike jams a mark on the wire and skims signalware during dead air. Habit locks still own facings; Dead Air Cases sell into the break. Relay Open Wire vs Habit Lock is the posture choice.',
  },
  concord: {
    era: 11,
    name: 'Concord Provisioning',
    long:
      'Amara Teixeira opens hearings and skims treaty mid-docket. Seated clauses unlock facings; bans zero pull until cool-down. Seat Pad shortens bans. Soft Table vs Hard Docket is Embassy’s fork.',
  },
  ration: {
    era: 12,
    name: 'The Ration Board',
    long:
      'Ward Okonkwo pressures a list line and skims last-aisle stock. Fairness is a queue. Allotted Cases and Queue Rations are shelf answers. Endless Careful softens scratches; Hot List keeps pull loud under pressure.',
  },
}

/** Per-facing density blurbs (late aisles, six each). */
export const LATE_FACING_LORE: { id: string; cat: string; line: string }[] = [

  { id: 'frost-brick', cat: 'cryo', line: 'Steady hold brick. Default ride cargo.' },
  { id: 'flash-slab', cat: 'cryo', line: 'Hot pull. Ride before it softens.' },
  { id: 'deep-cell', cat: 'cryo', line: 'Quiet ticket, longer life.' },
  { id: 'hold-ice', cat: 'cryo', line: 'Mid-shift frost for orbit Mid.' },
  { id: 'seed-frost', cat: 'cryo', line: 'Seed-barge quiet brick.' },
  { id: 'bay-rime', cat: 'cryo', line: 'Rime that wants a ride now.' },
  { id: 'scrap-stew', cat: 'reclaim', line: 'Hungry leftovers that move.' },
  { id: 'salvage-bar', cat: 'reclaim', line: 'Balanced reclaim pack.' },
  { id: 'void-jerky', cat: 'reclaim', line: 'Tough margin stock.' },
  { id: 'hull-broth', cat: 'reclaim', line: 'Hullwake sniffs this first.' },
  { id: 'ledger-scrap', cat: 'reclaim', line: 'Stamped for ration week.' },
  { id: 'berth-trimmings', cat: 'reclaim', line: 'Dock offcuts for the Hold.' },
  { id: 'wet-leaf', cat: 'climate', line: 'Rain-world greens. Fast wilt.' },
  { id: 'dry-grain', cat: 'climate', line: 'Arid staple. Steady.' },
  { id: 'frost-berry', cat: 'climate', line: 'Cold-world fruit.' },
  { id: 'storm-greens', cat: 'climate', line: 'Guest favorite. Starves fast.' },
  { id: 'dune-loaf', cat: 'climate', line: 'Survives a stockroom wait.' },
  { id: 'glacier-tea', cat: 'climate', line: 'Restocks clean from a world.' },
  { id: 'sealed-crate', cat: 'bonded', line: 'Opens after a stamp.' },
  { id: 'tariff-tin', cat: 'bonded', line: 'Quiet aisle, rich release.' },
  { id: 'express-bag', cat: 'bonded', line: 'Moves when the cage opens.' },
  { id: 'duty-drum', cat: 'bonded', line: 'Heavy tariff-friendly drum.' },
  { id: 'manifest-pouch', cat: 'bonded', line: 'Fonts Keelmark copies.' },
  { id: 'bay-lockbox', cat: 'bonded', line: 'Tied to a convoy bay.' },
  { id: 'sprout-tray', cat: 'nursery', line: 'Young stock from a locked bed.' },
  { id: 'graft-pot', cat: 'nursery', line: 'Steady cultivar pot.' },
  { id: 'bloom-case', cat: 'nursery', line: 'Showpiece bloom.' },
  { id: 'heirloom-flat', cat: 'nursery', line: 'Named flat Verdant wants.' },
  { id: 'root-bundle', cat: 'nursery', line: 'Hot haul from a lock.' },
  { id: 'quiet-cutting', cat: 'nursery', line: 'Soft pull, rich graft.' },
  { id: 'wire-tin', cat: 'signalware', line: 'Night-market phrase tin.' },
  { id: 'habit-kit', cat: 'signalware', line: 'Matches a posted habit.' },
  { id: 'static-box', cat: 'signalware', line: 'Quiet box, rich ring.' },
  { id: 'call-in-pack', cat: 'signalware', line: 'Moves when the wire is hot.' },
  { id: 'mast-tin', cat: 'signalware', line: 'Booth tin under your mast.' },
  { id: 'dead-air-case', cat: 'signalware', line: 'Sells during Static’s break.' },
  { id: 'seal-gift', cat: 'treaty', line: 'Unlocked by a seated clause.' },
  { id: 'embassy-tin', cat: 'treaty', line: 'Quiet diplomatic tin.' },
  { id: 'hearing-case', cat: 'treaty', line: 'Moves while the docket is hot.' },
  { id: 'footnote-tin', cat: 'treaty', line: 'Concord-style footnotes, yours.' },
  { id: 'signatory-crate', cat: 'treaty', line: 'Same can, same price.' },
  { id: 'docket-pouch', cat: 'treaty', line: 'Hot while hearing is open.' },
  { id: 'ivo-line', cat: 'last', line: 'A list line on the shelf.' },
  { id: 'endless-tin', cat: 'last', line: 'Survives a rehearsal miss.' },
  { id: 'scratch-pack', cat: 'last', line: 'Hot pull — can be wiped.' },
  { id: 'queue-ration', cat: 'last', line: 'Board-shaped last queue stock.' },
  { id: 'list-keeper-tin', cat: 'last', line: 'Softens a scratch.' },
  { id: 'allotted-case', cat: 'last', line: 'Hot under Board pressure.' },
]


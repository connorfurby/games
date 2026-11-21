/** Late panel header + tooltip copy (Eras 5–12). Wired into Fleet / Planets / Exchange. */

export const LATE_UI_COPY: Record<string, { header: string; tip: string }> = {
  'fleet-cryo': {
    header: 'Cryo bay rides',
    tip: 'Pick a cryo facing and barge class. A Cryo Tech must be on staff.',
  },
  'fleet-hungry': {
    header: 'Hungry drafts',
    tip: 'Pick which mild law to revise at the Hold. Draft Pad shortens the wait.',
  },
  'planets-climate': {
    header: 'Climate restock',
    tip: 'When guests empty Climate, restock from a stocked world with a Climate Steward.',
  },
  'exchange-bonded': {
    header: 'Bonded release',
    tip: 'Settle a stop to arm a crate, then stamp spoil, tariff, or delay.',
  },
  'cultivars-nursery': {
    header: 'Nursery haul',
    tip: 'Lock a season bed before Nursery restocks from the Greenhouse.',
  },
  'signal-habit': {
    header: 'Habit lock',
    tip: 'A posted habit locks one signalware facing. Mismatch kits pull less.',
  },
  'charter-treaty': {
    header: 'Treaty seat',
    tip: 'Seat a clause to unlock a treaty facing. Hearings can ban it cold.',
  },
  'last-scratch': {
    header: 'List scratch',
    tip: 'Rehearsal misses wipe a Last Aisle facing. List Keeper softens the miss.',
  },
}

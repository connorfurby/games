import type { RoleId } from '../staff'

export interface DeptPolicyDef {
  id: string
  name: string
  blurb: string
  /** Pull multiplier while this policy is active. */
  pullMul: number
  /** Aging multiplier while this policy is active. */
  ageMul: number
}

export interface DepartmentDef {
  id: string
  name: string
  era: number
  /** Static seat cap; chain uses dynamic ceil(stores/2) via staffDept. */
  seatCap: number
  leadRole: RoleId
  specialistRoles: RoleId[]
  policies: DeptPolicyDef[]
}

export const DEPARTMENTS: DepartmentDef[] = [
  {
    id: 'fresh',
    name: 'Fresh',
    era: 1,
    seatCap: 3, // lead + 2 specialists
    leadRole: 'produceLead',
    specialistRoles: ['dairyClerk', 'butcher'],
    policies: [
      {
        id: 'turn',
        name: 'Turn',
        blurb: 'Rotate hard — less spoil, quieter pull.',
        pullMul: 0.9,
        ageMul: 0.85,
      },
      {
        id: 'pile',
        name: 'Pile',
        blurb: 'Heap the display — more pull, faster wilt.',
        pullMul: 1.15,
        ageMul: 1.2,
      },
    ],
  },
  {
    id: 'chain',
    name: 'Chain',
    era: 2,
    seatCap: 1, // overridden dynamically: ceil(stores/2)
    leadRole: 'storeManager',
    specialistRoles: [],
    policies: [
      {
        id: 'patrol',
        name: 'Patrol',
        blurb: 'Managers visit stores, so they slip more slowly.',
        pullMul: 1,
        ageMul: 1,
      },
      {
        id: 'push',
        name: 'Push',
        blurb: 'Volume first — more pull, more neglect heat.',
        pullMul: 1.08,
        ageMul: 1,
      },
    ],
  },
  {
    id: 'cold',
    name: 'Cold',
    era: 3,
    seatCap: 3,
    leadRole: 'plantOperator',
    specialistRoles: ['coldDriver', 'lobbyistPerson'],
    policies: [
      {
        id: 'hold',
        name: 'Hold',
        blurb: 'Keep the line steady — fewer brownouts.',
        pullMul: 1,
        ageMul: 0.95,
      },
      {
        id: 'blast',
        name: 'Blast',
        blurb: 'Push output: blast freezers use up supply faster.',
        pullMul: 1.05,
        ageMul: 1,
      },
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    era: 4,
    seatCap: 3,
    leadRole: 'dispatcher',
    specialistRoles: ['franchiseLiaison', 'purser'],
    policies: [
      {
        id: 'schedule',
        name: 'Schedule',
        blurb: 'Tight manifests — fuel lasts longer.',
        pullMul: 1,
        ageMul: 1,
      },
      {
        id: 'push-freight',
        name: 'Push Freight',
        blurb: 'Volume first: more Control, more fuel used.',
        pullMul: 1.06,
        ageMul: 1,
      },
    ],
  },
  {
    id: 'orbit',
    name: 'Orbit',
    era: 5,
    seatCap: 4,
    leadRole: 'pilot',
    specialistRoles: ['steward', 'hullTech', 'cryoTech'],
    policies: [
      {
        id: 'hold-orbit',
        name: 'Hold',
        blurb: 'Steady orbit: Off-Brand presses more slowly.',
        pullMul: 1,
        ageMul: 1,
      },
      {
        id: 'sprint',
        name: 'Sprint',
        blurb: 'Push hard for pockets: faster clears, but Off-Brand hits back harder.',
        pullMul: 1.05,
        ageMul: 1,
      },
      {
        id: 'cryo-bay',
        name: 'Cryo Bay',
        blurb: 'Prioritize cryo rides — less spoil on cryo, quieter pocket clear.',
        pullMul: 0.98,
        ageMul: 0.9,
      },
    ],
  },
  {
    id: 'hold',
    name: 'Hold',
    era: 6,
    seatCap: 3,
    leadRole: 'quartermaster',
    specialistRoles: ['stampClerk', 'lawRunner'],
    policies: [
      {
        id: 'tight',
        name: 'Tight',
        blurb: 'Strict ledger — reclaim spoils slower, stamps cost patience.',
        pullMul: 0.95,
        ageMul: 0.88,
      },
      {
        id: 'open-hold',
        name: 'Open',
        blurb: 'Feed the hungry — more reclaim pull, faster wilt.',
        pullMul: 1.12,
        ageMul: 1.15,
      },
    ],
  },
  {
    id: 'survey',
    name: 'Survey',
    era: 7,
    seatCap: 3,
    leadRole: 'surveyor',
    specialistRoles: ['planogramClerk', 'climateSteward'],
    policies: [
      {
        id: 'volume',
        name: 'Volume',
        blurb: 'World-lead volume — more pull across the cluster.',
        pullMul: 1.08,
        ageMul: 1,
      },
      {
        id: 'margin',
        name: 'Margin',
        blurb: 'World-lead margin — quieter pull, richer shelf.',
        pullMul: 0.95,
        ageMul: 1,
      },
      {
        id: 'fresh',
        name: 'Fresh',
        blurb: 'World-lead fresh — faster turn on stocked worlds.',
        pullMul: 1.05,
        ageMul: 0.92,
      },
    ],
  },
  {
    id: 'exchange',
    name: 'Exchange',
    era: 8,
    seatCap: 3,
    leadRole: 'broker',
    specialistRoles: ['stevedore', 'customsClerk'],
    policies: [
      {
        id: 'bonded-care',
        name: 'Bonded Care',
        blurb: 'Cage stays cool — bonded releases cleaner.',
        pullMul: 0.97,
        ageMul: 0.92,
      },
      {
        id: 'fast-clear',
        name: 'Fast Clear',
        blurb: 'Stamp and move — more pull, more tariff heat.',
        pullMul: 1.1,
        ageMul: 1.05,
      },
    ],
  },
  {
    id: 'greenhouse',
    name: 'Greenhouse',
    era: 9,
    seatCap: 3,
    leadRole: 'grower',
    specialistRoles: ['seasonHand', 'taster'],
    policies: [
      {
        id: 'bed-first',
        name: 'Bed First',
        blurb: 'Nursery only from locked beds — less spoil, quieter pull.',
        pullMul: 0.94,
        ageMul: 0.9,
      },
      {
        id: 'market-bloom',
        name: 'Market Bloom',
        blurb: 'Push nursery to the floor — more pull, faster wilt.',
        pullMul: 1.12,
        ageMul: 1.12,
      },
    ],
  },
  {
    id: 'relay',
    name: 'Relay',
    era: 10,
    seatCap: 3,
    leadRole: 'translator',
    specialistRoles: ['nightOperator', 'handler'],
    policies: [
      {
        id: 'habit-lock',
        name: 'Habit Lock',
        blurb: 'Posted habits hold the matching signalware facing.',
        pullMul: 1,
        ageMul: 1,
      },
      {
        id: 'open-wire',
        name: 'Open Wire',
        blurb: 'Freer shelf — more signalware pull, weaker habit hold.',
        pullMul: 1.1,
        ageMul: 1,
      },
    ],
  },
  {
    id: 'embassy',
    name: 'Embassy',
    era: 11,
    seatCap: 3,
    leadRole: 'diplomat',
    specialistRoles: ['minutesClerk', 'whip'],
    policies: [
      {
        id: 'soft-table',
        name: 'Soft Table',
        blurb: 'Hearings go gentler — treaty facing stays longer.',
        pullMul: 0.96,
        ageMul: 1,
      },
      {
        id: 'hard-docket',
        name: 'Hard Docket',
        blurb: 'Push the table — more treaty pull, hearings bite.',
        pullMul: 1.08,
        ageMul: 1,
      },
    ],
  },
  {
    id: 'endless',
    name: 'Endless',
    era: 12,
    seatCap: 3,
    leadRole: 'listKeeper',
    specialistRoles: ['rehearsalClerk', 'mutationHand'],
    policies: [
      {
        id: 'careful-list',
        name: 'Careful List',
        blurb: 'Rehearsal misses scratch less often.',
        pullMul: 0.95,
        ageMul: 1,
      },
      {
        id: 'hot-list',
        name: 'Hot List',
        blurb: 'Last Aisle moves — misses scratch harder.',
        pullMul: 1.12,
        ageMul: 1,
      },
    ],
  },
]

export const DEPARTMENT_BY_ID: Record<string, DepartmentDef> = Object.fromEntries(
  DEPARTMENTS.map((d) => [d.id, d]),
)

export function policyOf(deptId: string, policyId: string | null | undefined): DeptPolicyDef | null {
  if (!policyId) return null
  const dept = DEPARTMENT_BY_ID[deptId]
  return dept?.policies.find((p) => p.id === policyId) ?? null
}

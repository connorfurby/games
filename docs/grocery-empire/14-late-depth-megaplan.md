# Late-era depth megaplan (Eras 5–12)

**Status:** density expansion in progress (Phase 8 reopened after thin first pass) · supersedes the “no twelfth aisle” backlog exclusion (user chose aisles + departments + lengthen past ~50h).  
**Thesis:** Eras 0–4 open aisles, departments, roles, and desks. Eras 5–12 mostly open hubs + one gate verb + multipliers. This megaplan restores early-era **content density** for Eras 5–12 (especially 6–12) and **intentionally lengthens** the campaign past the old ~40–50h envelope.

**Density shipped (Phase 8 reopen, no subagents):** 6 facings/late aisle · ~287 late memos · ongoing rival skims · tips/dialogue/visitors waves · guide+catalog+role lore packs · late ventures/pads/fit-outs · gate verbs in `lateDepth.ts`. Target volume ~20k LOC of late-depth content.

**Audit pass:** Decision UIs (cryo facing×class, Hungry law pick, bonded stamp) · Floor/Fleet/Planets/Exchange/Cultivar/Signal/Charter/Last Aisle status chips · spine goals for climate restock / bonded releases / nursery hauls / habit facing / treaty unlock / list-scratch staff · Rivals pressure chips · menu purposes · rival skim rate matched to lock gap (not double-fire).

Related: [12-expansion-megaplan.md](12-expansion-megaplan.md) (shipped SAVE 26 length), [05-eras.md](05-eras.md), [07-pacing.md](07-pacing.md), [08-content-catalog.md](08-content-catalog.md).

## Density contract (match Eras 0–4)

Per late era (5–12), ship at least:

| Pillar | Target |
| --- | --- |
| Aisle | 1 new `CategoryId` with ≥3 facings, memo/sim unlock, Floor/Suppliers/Backroom behavior |
| Department | 1 dept with lead + ≥2 specialists + ≥2 policies (Era 5 Orbit / Era 7 Survey deepen instead of a second dept) |
| Roles | 3–5 (new or annex→dept promotion with real `crewEffect` / `roleOnDuty` reads) |
| Gate loop | 1 hard-gated **decision** verb (not a bare cooldown pad) + Next Goal `action` + bot branch |
| Memos / goals / builds | Memo density toward early-era feel; spine goals for every required verb; ≥1 build tier or facing slot |
| Rival | Named pressure loop (Era 6 gets its first chain) |

**Still out of scope:** new top-level hub, Era 13, prestige rewrite, `break_eternity`, multiplying all costs by a constant, lowering CI floors.

## Content map

| Era | Aisle | Department | Gate / decision loop |
| --- | --- | --- | --- |
| 5 Seed Barges | `cryo` | Orbit (deepen) | Cryo bay ride — which cryo facing rides which barge class |
| 6 Hungry Universe | `reclaim` | Hold | Hungry draft — revise mid-era laws; stamps tie to reclaim spoil |
| 7 Pantry of Worlds | `climate` | Survey (deepen) | Climate stockroom — guest ban starves climate aisle until planet restock |
| 8 The Exchange | `bonded` | Exchange | Bonded release — stamp choice (spoil / tariff / delay) frees bonded crates |
| 9 Cultivars | `nursery` | Greenhouse | Bed-to-shelf — nursery only stocks from locked-bed harvest |
| 10 The Signal | `signalware` | Relay | Habit SKU — posted habit also locks a signalware facing |
| 11 Charter | `treaty` | Embassy | Treaty shelf — seated clause unlocks treaty facing; hearing can ban it |
| 12 Last Aisle | `last` | Endless | List-line scratch — rehearsal miss scratches last-aisle facings |

### Roles (summary)

- **Hold (6):** quartermaster (lead), stampClerk, lawRunner (+ optional reclaimHand)
- **Exchange (8):** broker (lead, from annex), stevedore, customsClerk
- **Greenhouse (9):** grower (lead), seasonHand, taster
- **Relay (10):** translator (lead), nightOperator, handler
- **Embassy (11):** diplomat (lead), minutesClerk, whip
- **Endless (12):** listKeeper (lead), rehearsalClerk, mutationHand
- **Orbit/Survey deepen:** cryoTech (5), climateSteward (7)

### Rivals

Era 6 gains a chain (**Hullwake**). Eras 7–12 rivals (Drift → Ration Board) each get a distinct pressure loop matching Penny/FreshWay depth (not only a one-line skim).

## Pacing targets (lengthen · 2B)

Old measured Era 12 ≈ **40.1 h** (window >36 ≤50). New **plan** windows after content lands (remeasure, then assert):

| Door | Plan window | Remeasured (seed 1) | Notes |
| --- | --- | --- | --- |
| Era 5 | >20 h ≤24 h | **21.28 h** | Cryo aisle + bay ride |
| Era 6 | >28 h ≤34 h | **28.31 h** | Hold + reclaim + draft + rival |
| Era 7 | >36 h ≤42 h | **36.85 h** | Climate aisle + stockroom |
| Era 8 | >38 h ≤48 h | **40.68 h** | Bonded + Exchange (unique-credit floor caps count stretch) |
| Era 9 | >42 h ≤55 h | **44.53 h** | Nursery + Greenhouse |
| Era 10 | >46 h ≤58 h | **48.66 h** | Signalware + Relay |
| Era 11 | >55 h ≤70 h | **59.21 h** | Treaty + Embassy |
| Era 12 | >64 h ≤80 h | **67.05 h** | Last aisle + Endless; budget **120 h**. Aspirational 76–90 needs more unique-credit room. |

Default Era 1–2 windows **unchanged**. Never lower floors. Length from counts + cooldowns + ETAs + practice gaps + new aisle/dept loops — not sticker inflation.

`LONG=1` keeps Eras 3–6 (raise Era 5–6 asserts). `LONG_HORIZON=1` asserts Eras 7–12 individually plus Era 12 envelope.

## Implementation phases

0. This doc + backlog/README pointer  
1. Aisle/dept infrastructure (Floor capacity, migrate, weight)  
2. Era 6 rescue  
3. Era 5 deepen  
4. Eras 7–8  
5. Eras 9–10  
6. Eras 11–12  
7. Rival pressure rewrite  
8. Density pass (memos/goals/builds/ventures/upgrades/museum)  
9. Bots + remeasure + raise CI  
10. Pack (05–09, changelog, news, `GAME_VERSION`) + DevMode fixtures  

Each phase that adds state: default in `createInitialState` / `empty*`, explicit `migrate.ts` copy, bump `SAVE_VERSION`. Teach the bot in the same change as every new gate. Update this pack per [00-agent-protocol.md](00-agent-protocol.md).

## Key files

- Aisles: `content/categories.ts`, `content/depth/facings.ts`, memo/sim unlocks  
- Departments: `content/depth/departments.ts`, `content/staff.ts`, `sim/staffDept.ts`  
- Late verbs: `sim/systems/fleet.ts`, `horizon.ts` / `horizonVerbs.ts`, `commands*.ts`  
- Balance: `sim/balance.ts` (`DEPTH` / `FLEET` / `HORIZON` / `LATE`)  
- Goals/bots: `content/goals.ts`, `sim/botsWorlds.ts` / `botsFleet.ts`  
- UI: Floor/Staff/Fleet/Worlds panels; **no new hub**  
- Pacing: `sim/pacing.test.ts`, [07-pacing.md](07-pacing.md)

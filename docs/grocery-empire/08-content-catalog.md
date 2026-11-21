# Content catalog (high level)

Counts drift — treat this as a map, then open the cited file.

## Aisles — `content/categories.ts`

`cans`, `household`, `produce`, `dairy`, `meat`, `deli`, `bakery`, `frozen`, `privateLabel`, `import`, `ration`, plus SAVE 47 late aisles: `cryo` (5), `reclaim` (6), `climate` (7), `bonded` (8), `nursery` (9), `signalware` (10), `treaty` (11), `last` (12).

Unlocked by memos / barge / era door (`setEra`). Facings in `content/depth/facings.ts` (3 each). Planet SKUs (Worlds) remain a separate tagged list in `content/horizon/planets.ts` (~24).

## Roles — `content/staff.ts`

- **Floor:** clerk, receiver, stocker, cashier, security, night, shiftLead  
- **Dept:** produceLead, dairyClerk, butcher, storeManager, plantOperator, coldDriver, lobbyistPerson, dispatcher, franchiseLiaison, purser, pilot, steward, hullTech, **cryoTech**, **quartermaster / stampClerk / lawRunner** (Hold), **listKeeper / rehearsalClerk / mutationHand** (Endless)  
- **Horizon annex:** surveyor, planogramClerk, **climateSteward**, broker, stevedore, **customsClerk**, grower, seasonHand, taster, translator, nightOperator, handler, diplomat, minutesClerk, whip  

Traits: quick / dreamy / frugal / picky (±5%).

Hire names: `STAFF_NAMES` in `content/staff.ts` (144). `hireName` gives Connor, Luke, and Jonas to the next open hires while those names are off the clock, then walks the list. A number is appended only after every name is in use.

## Upgrades — `content/upgrades/`

~470 nodes across trees (Floor, Supply, Brand, People, Automation, Capital, Orbital/space, Lab, Fresh, Logistics, Pantry, Exchange, Cultivar, Signal…). Bands Counter → Institution gated by Empire. Verbs must be read via `upgradeEffect`. `wired.test.ts` enforces wiring.

**40.0 Phase 9 verb nodes (all `upgradeEffect`, content-only, no SAVE bump):** `guest-patience` (Pantry, Era 7 — softens the climate guest's facing-ban cut via `climateBanPullMul`), `bed-lock-pad` (Cultivar, Era 9 — lifts the bed lock for the season's tail, `bedLockOpensIn`), `clause-amend-pad` (Signal, Era 11 — +1 Minutes Clerk amend per docket, `amendsPerDocket`), `endless-edit-pad` and `mutation-clear-pad` (Signal, Era 12, visible after Accept — slower list mutation / restores a mutated line when Ration pressure is cleared). Existing pads (`climate-serve-pad`, `yield-haul-pad`, `clause-seat-pad`, `accept-rehearsal-pad`) cover the climate-serve, season-chore and seating timers.

## Memos / goals / checklist

- Memos: `content/memos.ts` (+ era2 / horizon / flavor merges) — often hard-gates verbs.
- Goals: `content/goals.ts` — Next-goal + bot actions; every **required** verb needs an `action`.
- Checklist: `content/checklist.ts` — through Era 12 after stretch polish; Phase 9 adds climate guest (7), season chore (9), optional amend (11), endless mutation (12). Guide: `late-worlds-guests` / `-bed` / `-table` / `-endless` are era-locked (7 / 9 / 11 / 12).

## Builds / land / ventures / rivals

- Builds: `content/builds.ts` — storefront, storage, cold, production, transit, civic ladders. Facing variants (`BUILD_VARIANTS`) across eras 1–4 (slot keys `track:minTier`) **plus one binary safe/bold slot at the Era 5–6 tier of storefront (`storefront:7` Autonomous Hub — Beacon facade / Autonomous stacks), cold (`cold:5` Cryo Hub — Cryo showcase / Deep-cold bays) and transit (`transit:6` Barge Berth — Berth flags / Berth reefer rack) (SAVE 33)**; Civic stays a pure ladder; soft-cap 1.35; optional hibernate (SAVE 30). Migrate re-keys facings to their def's slot.
- Land expansions: `content/era2.ts` + repeatable stores (max 12).
- Ventures: `content/ventures.ts` — side tills with level-10 forks.
- Rivals: `content/rivals.ts` — one named chain per era from 2, including **Hullwake** (Era 6 reclaim raids). Ration Board (Era 12) still skims demand in ration week when the ledger is behind. Drift–Concord keep World SKU / bay / trait / jam / hearing pressures.
- Upgrades (SAVE 47): `cryo-ride-pad`, `hungry-draft-pad` on the space tree.
- Oddities: 30 feats (adds cryo bay, Hungry draft, climate restock, bonded release).
- Memos: `cryo-bay-desk`, `hold-draft-desk`, `climate-stockroom`, `bonded-customs`.

## Empire / projects / perks / doctrines

- Empire rewards every 5 levels (`empireRewards.ts`), max level in `EMPIRE`.
- Projects: timed builds (`projects.ts`). **Phase 9 verb pads:** `pj-guest-awning` (E7, +`guestAwningPatience`), `pj-bed-glass` (E9, +`bedGlassOpen` of the season tail), `pj-embassy-chair` (E11, +1 amend per docket) — read as `s.projects.done[id]` in `formulas.ts` / `horizon.ts`.
- Perks: trait-point branches (`perks.ts`).
- Doctrines: Read chain (`era2.ts` + late).

## Horizon content

`content/horizon/` — planets, cultivars (traits incl. rich/quiet + named recipes), signal grammar, charter clauses (keep 4, Co-op fork), last-aisle list bank, headlines, dialogue. **Phase 9:** `guests.ts` — six named climate guests (Pilar, Ansel, Orla, Tamsin, Bram, Ismay; eras 7–9) that `serveClimateNeighbor` names in the log and PlanetsPanel shows at the door (`currentClimateGuest`, deterministic from `climateServed`, no state).

## Museum

Relics ~25/wing, survives rebrand. Do not casually change wing size (tests pin it): **25 per wing, Oddities 26**.

**Wing sockets (SAVE 36):** the museum's sockets (3, or 5 once `pj-fifth-socket` is done / `socketsUnlocked ≥ 5`) also light *finished wings*. A finished wing's bonus counts only while it is lit, so lighting wing A at full sockets means leaving another wing dark. `MuseumSave.litWings: WingId[] | null` (mirrored to `state.relics.litWings` by `syncRelics`); `null` = the first `cap` finished wings in wing order, so nobody has to touch it. Pure helpers `effectiveLitWings` / `wingLightBlock` in `content/relicPerks.ts` back `museum.ts` (`litWingsOf`, `canLightWing`, `lightWing(m, wing, cap, swapOut?)`, `darkenWing`), the `setWingSocket { wing, on, swapOut? }` command and `litWingIds(s)` (read by `stats.ts` instead of every finished wing). Relic sockets (×1.35 / ×1.45) are a separate pool and unchanged. MuseumPanel "Wing sockets" section: Light / Leave dark per finished wing, Light disabled at full with the reason in its title. **No new relics or feats this phase** — the Horizon wing is already 25 and a feat for the Phase 8 verbs (ban, carry) would resize it; revisit in a later content phase.


## Build tracks (2026-11-19)

Storefront, Storage, Cold, Production, Transit, Civic, **Signage**. Every tier's card states its real effect (`BUILD_TIERS` in `balance.ts`). Civic has no style choice (by design).


## Company and Town hubs (2026-11-19)

Company: Boardroom, Executives, Stock Market, Treasury, Courthouse, Inventions, Property, Licensing (ids `market`, `lab`, `franchise`). Town: Customers, Foundation, City Hall, Union Hall, Press. Content: `content/corp/{tickers,owners,ceos,legal,town,more}.ts`. Balance: `CORP`, `CO`, `RIVALRY`, `LAW`, `CREDIT`, `INSURE`, `TOWN`, `LAB`, `PROPERTY`, `FRANCHISE`, `EXEC`, `CRISIS` in `balance.ts`.

**Crises** (`content/corp/crises/`, ~240 cards, eras 1–12): eight kinds (Press, Cash, Shelf, Payroll, Side door, Alley, Spectacle, Ticker) with shared outcome presets in `CRISIS.kinds`. Era windows (`era` / `lastEra`); least-seen picker in `sim/corp/more.ts`; the original viral rat (`rat-video`) retires after Era 3. Ticker cards only when listed. Ignore stays mild (bots never answer).

Integration: screens open on `CORP_OPENS` (`sim/corp/tick.ts`). Each screen has three ambitions (`content/corp/ambitions.ts`), a Company-tree node (`content/upgrades/company.ts`) and most have a memo (`content/corp/memos.ts`); all appear only after the player uses that system.

Help pages for each company and town screen are generated in `content/guideCompany.ts` from `content/corp/howto.ts`, ambitions, desks and memos.

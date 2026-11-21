import { useMemo, useState } from 'react'
import { MENUS } from '../../content/menus'
import { LATE_UI_COPY } from '../../content/lateDepthUiCopy'
import { PLANET_SKUS, SKU_BY_ID, type PlanetRun, type StopPersonality } from '../../content/horizon'
import { can } from '../../sim/commands'
import { HORIZON } from '../../sim/balance'
import {
  circuitFreightCost,
  keelBuyoutCost,
  offerCrates,
  pendingSettlement,
  planetDef,
  routeMatchScore,
  routeNetworkMul,
  stockedCount,
  stopTariffMul,
  stopTaxLine,
} from '../../sim/systems/horizon'
import { statMul } from '../../sim/systems/stats'
import { useGame } from '../GameContext'
import { Button, SegmentedControl, Select } from '../kit'
import { StatusChip, type VerbTrayProps } from '../play'
import { clock, money, qty } from '../format'

const BONDED_STAMPS: { id: StopPersonality; label: string }[] = [
  { id: 'spoil', label: 'Spoil' },
  { id: 'tariff', label: 'Tariff' },
  { id: 'delay', label: 'Delay' },
]
import { ConfirmModal, type ConfirmSpec } from '../components/ConfirmModal'
import { HubStage } from '../components/HubStage'
import { ExchangeScene } from '../horizon/ExchangeScene'
import { HorizonGoalStrip } from '../horizon/HorizonGoalStrip'
import { Convoy, liveConvoyScore, tokensFromOffers } from '../puzzles/Convoy'
import { PuzzleFrame, gateTitle, pocket } from '../puzzles/PuzzleFrame'
import { pct } from '../format'

function worldChoices(planets: PlanetRun[], extra: string[]): PlanetRun[] {
  const stocked = planets.filter((p) => p.stocked)
  const base = stocked.length ? stocked : []
  const have = new Set(base.map((p) => p.id))
  for (const id of extra) {
    if (!id || have.has(id)) continue
    const run = planets.find((p) => p.id === id)
    if (run) {
      base.push(run)
      have.add(id)
    }
  }
  return base
}

function wantsLine(id: string): string {
  const def = planetDef(id)
  if (!def) return '—'
  return def.wanted.join(' · ')
}

export function ExchangePanel() {
  const { state: s, dispatch, numberFormat, reducedMotion } = useGame()
  const h = s.horizon
  const [origin, setOrigin] = useState('')
  const [stop, setStop] = useState('')
  const [dest, setDest] = useState('')
  const [good, setGood] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [index, setIndex] = useState<number | null>(null)
  const [confirm, setConfirm] = useState<ConfirmSpec | null>(null)
  const [bondedKind, setBondedKind] = useState<StopPersonality>('spoil')

  const worlds = worldChoices(h.planets, [origin, stop, dest])
  const freightCost = circuitFreightCost(s)
  const open = can(s, { type: 'openCircuit' })
  const circuitIndex = index ?? (h.circuits.length ? h.circuits.length : 0)
  const offers = useMemo(
    () => offerCrates(s, origin || 'pantry', dest || 'orchard', Math.max(0, circuitIndex)),
    [s.seed, origin, dest, circuitIndex],
  )
  const load = tokensFromOffers(offers, selectedIds)
  const formReady = Boolean(origin && stop && dest && good)
  const convoy = formReady
    ? can(s, { type: 'setConvoy', origin, stop, dest, good, load, ...(index != null ? { index } : {}) })
    : {
        ok: false as const,
        reason: worlds.length
          ? 'Choose origin, stop, destination, and a good.'
          : 'Stock a world before a circuit will take a good.',
      }
  const standard = can(s, {
    type: 'fileStandardConvoy',
    ...(origin ? { origin } : {}),
    ...(stop ? { stop } : {}),
    ...(dest ? { dest } : {}),
    ...(good ? { good } : {}),
  })
  const war = can(s, { type: 'priceWarKeel' })
  const buy = can(s, { type: 'buyoutKeel' })
  const warCost = Math.ceil(keelBuyoutCost(s) * HORIZON.keelWarCostFrac)
  const buyCost = keelBuyoutCost(s)
  const live = formReady ? liveConvoyScore(s, origin, dest, good, offers, selectedIds) : 0
  const routeOnly = formReady ? routeMatchScore(origin, dest, good) : 0
  const frozen = Math.max(0, h.keel.frozenUntil - s.time)
  const freightRate =
    stockedCount(s) *
    HORIZON.freightPerPlanet *
    statMul(s, 'freight') *
    (h.clauses.includes('local-shelf') ? 0.9 : 1) *
    stopTariffMul(s)
  const layer = routeNetworkMul(s)
  const pinIndex = index ?? (h.circuits.length ? 0 : null)
  const pin =
    pinIndex != null
      ? can(s, { type: 'setStandingRoute', index: pinIndex })
      : { ok: false, reason: 'File a circuit first.' }
  const clear = index != null ? can(s, { type: 'clearCircuit', index }) : { ok: false, reason: 'Select a circuit.' }
  const mean =
    h.circuits.length > 0 ? h.circuits.reduce((a, c) => a + c.score, 0) / h.circuits.length : 0

  function loadCircuit(i: number) {
    const row = h.circuits[i]
    if (!row) return
    setIndex(i)
    setOrigin(row.origin)
    setStop(row.stop)
    setDest(row.dest)
    setGood(row.good)
    setSelectedIds([])
  }

  const named = (id: string) => planetDef(id)?.name ?? (id || '')
  const keelLive = h.keel.convoys > 0 && !h.keel.bought

  let goalTitle = 'File a trade route'
  let goalLabel = `${h.circuits.length} of ${HORIZON.maxCircuits} routes${mean > 0 ? ` · average score ${pct(mean)}` : ''}`
  let goalPayoff = `Every route you file lifts flagship sales (now ×${layer < 10 ? layer.toFixed(2) : qty(layer)}). The middle stop can spoil, tax or delay the load.`
  const fileStandard = () =>
    dispatch({
      type: 'fileStandardConvoy',
      ...(origin ? { origin } : {}),
      ...(stop ? { stop } : {}),
      ...(dest ? { dest } : {}),
      ...(good ? { good } : {}),
    })
  let goalPrimary: VerbTrayProps['primary'] = {
    label: 'Send the standard convoy',
    tone: 'primary',
    size: 'lg',
    coachId: 'exchange-standard',
    disabled: !standard.ok,
    title: gateTitle(standard, 'A ready-made convoy on this route. Safe, but it scores less than one you pack yourself.'),
    onClick: fileStandard,
  }
  let goalFail: string | undefined = standard.ok ? undefined : standard.reason
  let goalReady = standard.ok || convoy.ok

  const settleCheck = can(s, { type: 'settleStop' })
  const settleNeed = HORIZON.settlementNeed
  const settleDone = h.settlements ?? 0
  const pendingStop = pendingSettlement(s)
  const pendingCircuit = pendingStop ? h.circuits[pendingStop.index] : null
  const taxLine = pendingStop ? stopTaxLine(pendingStop.kind) : null
  const settling = settleDone < settleNeed && (h.settlementUntil > 0 || settleCheck.ok)
  if (settling) {
    goalTitle = pendingStop ? `Settle the ${pendingStop.kind} stop` : 'Settle the stop'
    goalLabel = `${settleDone}/${settleNeed} settlements`
    goalPayoff = taxLine
      ? `You live with: ${taxLine} while this circuit stands`
      : 'Stop settlements open cultivars with credited circuits'
    goalReady = settleCheck.ok
    goalPrimary = {
      label: pendingStop
        ? `Settle ${pendingStop.kind} stop · ${settleDone}/${settleNeed}`
        : `Settle stop · ${settleDone}/${settleNeed}`,
      tone: 'free',
      size: 'lg',
      coachId: 'exchange-settle',
      disabled: !settleCheck.ok,
      title: gateTitle(
        settleCheck,
        taxLine
          ? `Settle ${pendingCircuit ? named(pendingCircuit.stop) : 'the middle stop'}. Accepts ${taxLine}.`
          : 'Settle the middle stop once it arrives. Free.',
      ),
      onClick: () => dispatch({ type: 'settleStop' }),
    }
    goalFail = settleCheck.ok ? undefined : settleCheck.reason
  } else if (keelLive) {
    goalTitle = war.ok ? 'Keel is on your route' : 'Buy out Keel'
    goalLabel = `${h.keel.convoys} convoy${h.keel.convoys === 1 ? '' : 's'}${frozen > 0 ? ` · frozen ${clock(frozen)}` : ''}`
    goalPayoff = 'A war freezes growth; a buyout folds convoys into your network'
    goalReady = war.ok || buy.ok
    goalPrimary = {
      label: war.ok ? `Price war · ${money(warCost, numberFormat)}` : `Buy out · ${money(buyCost, numberFormat)}`,
      tone: 'primary',
      size: 'lg',
      disabled: !(war.ok || buy.ok),
      title: war.ok ? gateTitle(war, `Price war · ${money(warCost, numberFormat)}`) : gateTitle(buy, 'Buy out'),
      onClick: () =>
        setConfirm(
          war.ok
            ? {
                title: 'Start a price war?',
                body: `Spend ${money(warCost, numberFormat)} to freeze up to two Keel convoys.`,
                confirmLabel: 'Start the war',
                onConfirm: () => dispatch({ type: 'priceWarKeel' }),
              }
            : {
                title: 'Buy out Keel & Sons?',
                body: `Spend ${money(buyCost, numberFormat)}. Their convoys join your network.`,
                confirmLabel: 'Buy out',
                onConfirm: () => dispatch({ type: 'buyoutKeel' }),
              },
        ),
    }
    goalFail = war.ok || buy.ok ? undefined : (buy.reason ?? war.reason)
  }

  const bondedCheck = can(s, { type: 'releaseBonded', kind: bondedKind })
  const bondedDone = s.depth?.bondedReleases ?? 0
  const bondedPending = !!s.depth?.bondedPending
  const showBonded = !!s.categories.bonded
  const bondedCopy = LATE_UI_COPY['exchange-bonded']
  const stolenBay = s.depth?.stolenBay ?? -1

  const tray: VerbTrayProps = {
    primary: goalPrimary,
    failReason: goalFail,
    secondaries: [
      ...(goalPrimary.coachId !== 'exchange-standard'
        ? [
            {
              key: 'standard',
              label: 'Send the standard convoy',
              disabled: !standard.ok,
              title: gateTitle(standard, 'File the standard route. It scores 72%.'),
              onClick: fileStandard,
            },
          ]
        : []),
      ...(() => {
        const clear = can(s, { type: 'clearHorizonRival', kind: 'keelmark' })
        return stolenBay >= 0
          ? [
              {
                key: 'clear-keelmark',
                label: `Clear Keelmark · bay ${stolenBay + 1}`,
                coachId: 'exchange-keelmark',
                disabled: !clear.ok,
                title: gateTitle(clear, 'Reopens the stolen convoy bay without a buyout.'),
                onClick: () => dispatch({ type: 'clearHorizonRival', kind: 'keelmark' }),
              },
            ]
          : []
      })(),
      ...(showBonded
        ? [
            {
              key: 'bonded',
              label:
                bondedDone < HORIZON.bondedReleaseNeed ? 'Release bonded' : 'Extra bonded release',
              fact: `${bondedDone}/${HORIZON.bondedReleaseNeed}`,
              disabled: !bondedCheck.ok,
              title: gateTitle(
                bondedCheck,
                `${bondedCopy?.tip ?? 'Stamp a bonded crate.'} Current stamp: ${bondedKind}.`,
              ),
              onClick: () => dispatch({ type: 'releaseBonded', kind: bondedKind }),
            },
          ]
        : []),
      {
        key: 'circuit',
        label: 'Open a new route',
        fact: `${Math.ceil(freightCost)} freight`,
        disabled: !open.ok,
        title: gateTitle(open, 'Reserve an empty circuit'),
        onClick: () => dispatch({ type: 'openCircuit' }),
      },
    ],
  }

  return (
    <section className="ge-panel">
      <HubStage
        purpose={MENUS.exchange.purpose}
        department={MENUS.exchange.name}
        tray={tray}
        scene={
          <ExchangeScene
          origin={named(origin)}
          stop={named(stop)}
          dest={named(dest)}
          convoys={h.keel.convoys}
          reducedMotion={reducedMotion}
          onOpen={() => dispatch({ type: 'openCircuit' })}
        />
        }
      >
      <HorizonGoalStrip
        title={goalTitle}
        progress={h.circuits.length / HORIZON.maxCircuits}
        progressLabel={goalLabel}
        payoff={goalPayoff}
        ready={goalReady}
        coachId="exchange-goal"
      />
      {showBonded || stolenBay >= 0 ? (
        <div className="ge-chip-row" aria-label="Exchange late depth">
          {bondedPending ? (
            <StatusChip tone="ready" title="A stop settled — stamp the cage free.">
              Bonded crate pending
            </StatusChip>
          ) : null}
          {stolenBay >= 0 ? (
            <StatusChip
              tone="warn"
              title="Keelmark stole this convoy bay. Clear it here, or price-war / buy them out on Rivals."
            >
              Keelmark · bay {stolenBay + 1} closed
            </StatusChip>
          ) : null}
        </div>
      ) : null}
      {showBonded ? (
        <div className="p6-stack" style={{ gap: '0.35rem' }} data-coach-id="exchange-bonded">
          <p className="ge-muted">{bondedCopy?.tip ?? 'Pick spoil, tariff, or delay, then release.'}</p>
          <SegmentedControl
            aria-label="Bonded stamp"
            value={bondedKind}
            onChange={(v) => setBondedKind(v as StopPersonality)}
            options={BONDED_STAMPS.map((st) => ({ value: st.id, label: st.label }))}
          />
        </div>
      ) : null}
      <p
        className="hz-pocket"
        data-coach-id="exchange-freight"
        title={
          h.freight >= freightCost
            ? 'Circuit ready'
            : freightRate > 0
              ? `Next circuit in ${clock((freightCost - h.freight) / freightRate)}`
              : 'Freight reserves the circuit'
        }
      >
        <span>Freight</span>
        <strong>{pocket(h.freight, numberFormat)}</strong>
        <span>+{freightRate.toFixed(2)}/s</span>
      </p>

      <PuzzleFrame
        title="Pack a convoy yourself"
        purpose="Pick where it starts, stops and ends, choose a good, then fill the five bays. A good pack beats the standard."
        score={formReady ? live : null}
        hideStandard
        standardDisabled={!standard.ok}
        commitDisabled={!convoy.ok}
        commitTitle={gateTitle(convoy, 'Commit this packed circuit.')}
        commitCoach="exchange-commit"
        commitLabel="Send this convoy"
        onStandard={() =>
          dispatch({
            type: 'fileStandardConvoy',
            ...(origin ? { origin } : {}),
            ...(stop ? { stop } : {}),
            ...(dest ? { dest } : {}),
            ...(good ? { good } : {}),
          })
        }
        onCommit={() =>
          dispatch({
            type: 'setConvoy',
            origin,
            stop,
            dest,
            good,
            load,
            ...(index != null ? { index } : {}),
          })
        }
        wants={
          formReady ? (
            <p className="hz-wants">
              <span>Route</span>
              <em className="hz-want">match {routeOnly.toFixed(1)}</em>
              <strong>
                {named(origin)} → {named(dest)}
              </strong>
            </p>
          ) : null
        }
      >
        <div className="hz-route-grid">
          {(
            [
              ['Start', origin, setOrigin],
              ['Stop', stop, setStop],
              ['End', dest, setDest],
            ] as const
          ).map(([label, value, set]) => (
            <label key={label} className="hz-field">
              <span>{label}</span>
              <Select
                aria-label={label}
                value={value}
                onChange={(v) => set(v)}
                options={[
                  { value: '', label: 'Choose a world' },
                  ...worlds.map((w) => {
                    const def = planetDef(w.id)
                    return { value: w.id, label: `${def?.name ?? w.id} · wants ${def?.wanted.join(', ')}` }
                  }),
                ]}
              />
              {value ? <em className="hz-field__hint">Wants {wantsLine(value)}</em> : null}
            </label>
          ))}
          <label className="hz-field">
            <span>Good</span>
            <Select
              aria-label="Good"
              value={good}
              onChange={(v) => setGood(v)}
              options={[{ value: '', label: 'Choose a good' }, ...PLANET_SKUS.map((sku) => ({ value: sku.id, label: `${sku.name} · ${sku.tags.join(', ')}` }))]}
            />
          </label>
        </div>

        {formReady ? (
          <Convoy
            state={s}
            origin={origin}
            dest={dest}
            good={good}
            circuitIndex={circuitIndex}
            selectedIds={selectedIds}
            onChange={setSelectedIds}
          />
        ) : (
          <p className="hz-note">Pick the route before packing crates.</p>
        )}
      </PuzzleFrame>

      {h.circuits.length > 0 ? (
        <article className="ge-card">
          <header className="ge-empire-block__head">
            <h3>Your routes</h3>
            <p>Tap a route to load it. Pin one and your agents keep sending it for you.</p>
          </header>
          <ul className="hz-list">
            {h.circuits.map((row, i) => (
              <li key={i}>
                <button type="button" className="hz-world-pick" onClick={() => loadCircuit(i)}>
                  <strong>
                    {named(row.origin)} → {named(row.dest)}
                  </strong>
                  <span>
                    {SKU_BY_ID[row.good]?.name ?? row.good}
                    {row.settledKind ? ` · ${row.settledKind} tax` : row.stopKind ? ` · ${row.stopKind} stop` : ''}
                  </span>
                  <em>{pct(row.score)}</em>
                </button>
              </li>
            ))}
          </ul>
          <div className="ge-chip-row">
            {pin.ok ? <Button
              tone="secondary"
              title="Your agents keep sending this route"
              onClick={() => pinIndex != null && dispatch({ type: 'setStandingRoute', index: pinIndex })}
            >
              {h.standingRoute ? 'Pin this route instead' : 'Pin this route'}
            </Button> : null}
            {clear.ok ? <Button
              tone="danger"
              onClick={() => {
                if (index == null) return
                dispatch({ type: 'clearCircuit', index })
                setIndex(null)
              }}
            >
              Remove route
            </Button> : null}
          </div>
        </article>
      ) : null}

      {!h.keel.bought && h.keel.convoys === 0 ? null : !h.keel.bought ? (
        <p className="hz-note">
          Keel & Sons run {h.keel.convoys} convoy{h.keel.convoys === 1 ? '' : 's'} on your routes
          {frozen > 0 ? `, frozen for ${clock(frozen)}` : ''}.
        </p>
      ) : (
        <p className="hz-note">Keel flies your flag. {h.keel.convoys} convoy{h.keel.convoys === 1 ? '' : 's'} in the network.</p>
      )}
      </HubStage>
      <ConfirmModal open={!!confirm} spec={confirm} reducedMotion={reducedMotion} onClose={() => setConfirm(null)} />
    </section>
  )
}

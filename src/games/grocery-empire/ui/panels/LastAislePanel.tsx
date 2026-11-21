import { useState } from 'react'
import { MENUS } from '../../content/menus'
import { FACING_BY_ID } from '../../content/depth'
import { LATE_UI_COPY } from '../../content/lateDepthUiCopy'
import { pickList } from '../../content/horizon'
import { can } from '../../sim/commands'
import { rehearsalMissChance } from '../../sim/systems/horizon'
import { useGame } from '../GameContext'
import { StatusChip, type VerbTrayProps } from '../play'
import { ConfirmModal, type ConfirmSpec } from '../components/ConfirmModal'
import { HubStage } from '../components/HubStage'
import { EndlessBanNote } from '../horizon/EndlessBanNote'
import { HorizonGoalStrip } from '../horizon/HorizonGoalStrip'
import { LastAisleScene } from '../horizon/LastAisleScene'
import { LastList } from '../puzzles/LastList'
import { PuzzleFrame, gateTitle } from '../puzzles/PuzzleFrame'
import { pct } from '../format'

export function LastAislePanel() {
  const { state: s, dispatch, reducedMotion } = useGame()
  const h = s.horizon
  const template = pickList(s.seed)
  const fileCheck = can(s, { type: 'fileStandardList' })
  const lines =
    h.list ??
    template.lines.map((line) => ({
      kind: line.kind,
      want: line.want,
      filled: '',
      score: 0,
    }))
  const [confirm, setConfirm] = useState<ConfirmSpec | null>(null)
  const accept = can(s, { type: 'acceptLastAisle' })
  const reject = can(s, { type: 'rejectLastAisle' })
  const rehearse = can(s, { type: 'rehearseAccept' })
  const ready = h.listScore >= 0.85
  const filled = lines.filter((line) => line.filled.length > 0 || line.score > 0).length
  const rehearsalDone =
    !!h.acceptRehearsal && (h.acceptRehearsalUntil ?? 0) <= s.time
  const needRehearse = ready && !rehearsalDone
  const scratchPct = Math.round(rehearsalMissChance(s) * 100)
  const scratched = h.rehearsalScratch ?? -1

  const confirmAccept = () =>
    setConfirm({
      title: 'Accept the list?',
      body: 'The list becomes a standing order. Endless worlds open. Reject instead pauses the run.',
      confirmLabel: 'Accept',
      onConfirm: () => dispatch({ type: 'acceptLastAisle' }),
    })
  const confirmReject = () =>
    setConfirm({
      title: 'Reject the list?',
      body: 'The run pauses. Last Ration, refused twice.',
      confirmLabel: 'Reject',
      tone: 'danger',
      onConfirm: () => dispatch({ type: 'rejectLastAisle' }),
    })
  const primaryKind: 'rehearse' | 'accept' | 'file' = needRehearse ? 'rehearse' : ready ? 'accept' : 'file'
  const primary: VerbTrayProps['primary'] =
    primaryKind === 'rehearse'
      ? {
          label: h.acceptRehearsal ? 'Rehearsal cooling…' : `Rehearse Accept · ${scratchPct}% scratch`,
          tone: 'primary',
          size: 'lg',
          coachId: 'lastaisle-rehearse',
          disabled: !rehearse.ok,
          title: gateTitle(
            rehearse,
            `A hit starts the desk gap before Accept. A miss (${scratchPct}%) scratches the weakest line to refill.`,
          ),
          onClick: () => dispatch({ type: 'rehearseAccept' }),
        }
      : primaryKind === 'accept'
        ? {
            label: 'Accept · endless',
            tone: 'primary',
            size: 'lg',
            disabled: !accept.ok,
            title: gateTitle(accept, 'Endless worlds. No era 13.'),
            onClick: confirmAccept,
          }
        : {
            label: 'Fill every line with the standard',
            tone: 'primary',
            size: 'lg',
            coachId: 'lastaisle-standard',
            disabled: !fileCheck.ok,
            title: gateTitle(fileCheck, 'Fill every line the safe way. That averages about 75%; accepting needs 85%.'),
            onClick: () => dispatch({ type: 'fileStandardList' }),
          }
  const primaryCheck = primaryKind === 'rehearse' ? rehearse : primaryKind === 'accept' ? accept : fileCheck
  const clearRation = can(s, { type: 'clearHorizonRival', kind: 'ration' })
  const rationPressed = (s.depth?.rationLine ?? -1) >= 0
  const tray: VerbTrayProps = {
    primary,
    failReason: primaryCheck.ok ? undefined : primaryCheck.reason,
    secondaries: [
      ...(ready
        ? [
            ...(primaryKind !== 'accept'
              ? [
                  {
                    key: 'accept',
                    label: 'Accept',
                    disabled: !accept.ok,
                    title: gateTitle(accept, 'Endless worlds. No era 13.'),
                    onClick: confirmAccept,
                  },
                ]
              : []),
            {
              key: 'reject',
              label: 'Reject',
              disabled: !reject.ok,
              title: gateTitle(reject, 'Pause the run'),
              onClick: confirmReject,
            },
          ]
        : []),
      ...(rationPressed
        ? [
            {
              key: 'clear-ration',
              label: `Clear Ration · line ${(s.depth!.rationLine ?? 0) + 1}`,
              coachId: 'lastaisle-ration',
              disabled: !clearRation.ok,
              title: gateTitle(clearRation, 'Eases Ration Board pressure on this list line.'),
              onClick: () => dispatch({ type: 'clearHorizonRival', kind: 'ration' }),
            },
          ]
        : []),
    ],
  }

  return (
    <section className="ge-panel">
      <HubStage
        purpose={MENUS.lastaisle.purpose}
        department={MENUS.lastaisle.name}
        tray={tray}
        scene={
          <LastAisleScene
          filled={filled}
          score={h.listScore}
          reducedMotion={reducedMotion}
          onFile={() => {
            if (fileCheck.ok) dispatch({ type: 'fileStandardList' })
          }}
        />
        }
      >
      <HorizonGoalStrip
        title={ready ? 'Accept or reject the list' : 'Fill five lines'}
        progress={h.listScore}
        progressLabel={`${filled}/5 lines · average ${pct(h.listScore)}`}
        payoff={ready ? 'Accept opens endless worlds. Reject pauses the run.' : 'Use the standard to fill every line.'}
        ready={fileCheck.ok || ready}
        coachId="lastaisle-goal"
      />
      <p className="hz-pocket" data-coach-id="lastaisle-score" title="Accept and Reject open once your average reaches 85%.">
        <span>{template.name}</span>
        <strong>{pct(h.listScore)}</strong>
        {h.endless ? <span>{h.endlessPlanets} endless</span> : null}
      </p>
      {!rehearsalDone && !h.ending ? (
        <p
          className={`hz-pocket${scratchPct >= 100 ? ' hz-pocket--warn' : ''}`}
          data-coach-id="lastaisle-scratch"
          title="Practising below an 85% average always misses. At 85% it can still miss. A miss crosses out your weakest line."
        >
          <span>Chance a practice misses</span>
          <strong>{scratchPct}%</strong>
          {scratched >= 0 ? <span>line {scratched + 1} crossed out</span> : null}
        </p>
      ) : null}
      {s.categories.last ||
      (s.depth?.lastFacingScratches ?? 0) > 0 ||
      (s.depth?.rationLine ?? -1) >= 0 ? (
        <div className="ge-chip-row" aria-label="Last Aisle depth" data-coach-id="last-scratch">
          <StatusChip
            tone={(s.depth?.lastFacingScratches ?? 0) > 0 ? 'warn' : 'idle'}
            title={LATE_UI_COPY['last-scratch']?.tip}
          >
            Facing scratches · {s.depth?.lastFacingScratches ?? 0}
            {s.depth?.facings?.last
              ? ` · ${FACING_BY_ID[s.depth.facings.last]?.name ?? s.depth.facings.last}`
              : ' · facing open'}
          </StatusChip>
          {(s.depth?.rationLine ?? -1) >= 0 ? (
            <StatusChip
              tone="warn"
              title="Ration Board pressures this list line and skims last-aisle stock until cleared."
            >
              Ration · line {(s.depth!.rationLine ?? 0) + 1}
            </StatusChip>
          ) : null}
          {s.staff.some((m) => m.role === 'listKeeper' || m.role === 'rehearsalClerk') ? (
            <StatusChip tone="ready" title="List Keeper / Rehearsal Clerk softens facing wipes on a miss.">
              Soft scratch on duty
            </StatusChip>
          ) : s.categories.last ? (
            <StatusChip tone="waiting" title={LATE_UI_COPY['last-scratch']?.tip}>
              Hire List Keeper
            </StatusChip>
          ) : null}
        </div>
      ) : null}
      {h.ending === 'accept' ? <p className="hz-note">You accepted. The list is a standing order now.</p> : null}
      {h.ending === 'reject' ? <p className="hz-note">You refused. The run is paused.</p> : null}
      <PuzzleFrame
        title="The list"
        purpose="Five lines. Fill each one once you have done what it asks."
        score={h.listScore}
        hideStandard
        hideCommit
        standardDisabled={!fileCheck.ok}
        standardTitle={gateTitle(fileCheck, 'File every line the standard way.')}
        onStandard={() => dispatch({ type: 'fileStandardList' })}
      >
        <LastList
          state={s}
          lines={lines}
          onFill={(index, filledValue) => dispatch({ type: 'fillLastLine', index, filled: filledValue })}
        />
      </PuzzleFrame>

      <div data-coach-id="lastaisle-ending">
        <p className="hz-note" title="Accept and Reject open once your average reaches 85%.">
          At the end: Accept opens endless worlds; Reject pauses the run.
        </p>
        {ready ? null : <p className="hz-note">Keep filling lines until your average reaches 85%.</p>}
      </div>
      {h.endless ? (
        <p className="hz-note">
          {h.endlessPlanets} endless world{h.endlessPlanets === 1 ? '' : 's'} past the named eight. Probes still launch from
          Planets.
        </p>
      ) : null}
      <EndlessBanNote />
      </HubStage>

      <ConfirmModal open={!!confirm} spec={confirm} reducedMotion={reducedMotion} onClose={() => setConfirm(null)} />
    </section>
  )
}

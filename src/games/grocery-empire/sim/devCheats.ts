/** DevMode god-mode pools. Module state only — never written to save. */
import { attentionCap } from './formulas'
import { isDevSave } from './saveKey'
import type { GameState } from './state'

export const DEV_CHEATS = {
  infiniteCash: false,
  infiniteAttention: false,
  infiniteRead: false,
  infiniteIdeas: false,
  infiniteHorizon: false,
}

export type DevCheatId = keyof typeof DEV_CHEATS

export function setDevCheatFlag(id: DevCheatId, on: boolean) {
  DEV_CHEATS[id] = on
}

/** Refill god-mode pools. Safe every tick; no-op outside the sandbox. */
export function applyDevCheats(s: GameState) {
  if (!isDevSave()) return
  if (DEV_CHEATS.infiniteCash) s.cash = Math.max(s.cash, 1e30)
  if (DEV_CHEATS.infiniteAttention) {
    s.compute.unlocked = true
    s.compute.attention = Math.max(s.compute.attention, attentionCap(s), 1e6)
  }
  if (DEV_CHEATS.infiniteRead) s.read = Math.max(s.read, 1e6)
  if (DEV_CHEATS.infiniteIdeas) {
    s.compute.ideasUnlocked = true
    s.compute.ideas = Math.max(s.compute.ideas, 1e6)
  }
  if (DEV_CHEATS.infiniteHorizon && s.horizon) {
    s.horizon.survey = Math.max(s.horizon.survey, 1e6)
    s.horizon.freight = Math.max(s.horizon.freight, 1e6)
    s.horizon.seed = Math.max(s.horizon.seed, 1e6)
    s.horizon.signal = Math.max(s.horizon.signal, 1e6)
    s.horizon.seal = Math.max(s.horizon.seal, 1e6)
  }
}

export type ComboState = {
  comboCount: number;
  comboTier: number;
  comboBest: number;
  holdReady: boolean;
  missStreak: number;
};

const floors = [0, 3, 6, 10, 15];

export function comboName(tier: number): string {
  return ["Open", "Steady", "Held line", "Field line", "Field line"][Math.max(0, Math.min(tier, 4))] ?? "Open";
}

export function applyCombo(state: ComboState, passed: boolean): ComboState {
  if (passed) {
    const comboCount = state.comboCount + 1;
    let comboTier = state.comboTier;
    if (comboCount >= 15) comboTier = 4;
    else if (comboCount >= 10) comboTier = 3;
    else if (comboCount >= 6) comboTier = 2;
    else if (comboCount >= 3) comboTier = 1;
    return {
      comboCount,
      comboTier,
      comboBest: Math.max(state.comboBest, comboCount),
      holdReady: comboCount >= 6 ? true : state.holdReady,
      missStreak: 0,
    };
  }
  if (state.holdReady) {
    return { ...state, holdReady: false, missStreak: state.missStreak + 1 };
  }
  const missStreak = state.missStreak + 1;
  let drop = 1;
  if (missStreak >= 3) drop = 99;
  else if (missStreak >= 2) drop = 2;
  const comboTier = Math.max(0, state.comboTier - drop);
  return {
    comboCount: floors[comboTier] ?? 0,
    comboTier,
    comboBest: state.comboBest,
    holdReady: false,
    missStreak,
  };
}

export function comboMultiplier(tier: number): number {
  return [1, 1.2, 1.5, 2, 2][Math.max(0, Math.min(tier, 4))] ?? 1;
}

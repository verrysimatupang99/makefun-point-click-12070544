import { DEDUCTIONS } from '../content/deductions.js';
import { addNotebookClue, say } from '../state.js';

function hasClue(state, clueId) {
  return state.notebook.some((entry) => entry.id === clueId);
}

export function deductionStates(state) {
  return DEDUCTIONS.map((deduction) => {
    const found = deduction.requires.filter((clueId) => hasClue(state, clueId));
    const done = Boolean(state.deductions?.[deduction.id]);
    return {
      ...deduction,
      found,
      ready: done || found.length >= deduction.needed,
      done,
    };
  });
}

export function confirmedDeductionCount(state) {
  return deductionStates(state).filter((deduction) => deduction.done).length;
}

export function readyDeductionCount(state) {
  return deductionStates(state).filter((deduction) => deduction.ready && !deduction.done).length;
}

export function confirmDeduction(state, deductionId, hooks = {}) {
  const deduction = deductionStates(state).find((entry) => entry.id === deductionId);
  if (!deduction || deduction.done || !deduction.ready) return false;
  state.deductions[deduction.id] = true;
  state.stats.deductionsConfirmed += 1;
  addNotebookClue(state, `deduction-${deduction.id}`, 'deduction', deduction.notebookText);
  hooks.sound?.('clue');
  hooks.effect?.('clue', 1110, 176, '#9ce5c5');
  hooks.toast?.(`Deduction confirmed: ${deduction.title}`, 'good');
  say(state, deduction.conclusion, 'chain');
  return true;
}

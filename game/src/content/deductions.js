export const DEDUCTIONS = [
  {
    id: 'return-route',
    chainNo: 1,
    title: 'Aksa meant to return',
    shortTitle: 'return route',
    requires: ['aksa-sandals-gone', 'footprints-turn-roofward', 'gate-opened-after-rain'],
    needed: 2,
    evidenceLabel: 'sandals · footprints · gate',
    conclusion: 'Aksa left through the rain expecting to come back; his route bent toward the roof, not toward escape.',
    notebookText: 'Deduction: Aksa meant to return. His route bent toward the roof, not toward the front gate.',
  },
  {
    id: 'paper-erasure',
    chainNo: 2,
    title: 'The survey is staged erasure',
    shortTitle: 'paper erasure',
    requires: ['survey-at-dawn', 'ledger-weapon', 'copied-survey-instructions', 'surveyor-card'],
    needed: 2,
    evidenceLabel: 'notice · ledger · copies',
    conclusion: 'The dawn survey is meant to photograph the kost as empty before anyone can contradict the buyer’s paper.',
    notebookText: 'Deduction: the survey is staged erasure; the buyer needs empty rooms before testimony can gather.',
  },
  {
    id: 'heartbeat-signal',
    chainNo: 3,
    title: 'The lantern is a heartbeat',
    shortTitle: 'heartbeat signal',
    requires: ['voice-before-light', 'aksa-signal-sequence', 'sequence-heartbeat', 'gutter-two-one-three', 'chalk-two-one-three', 'tap-rhythm'],
    needed: 2,
    evidenceLabel: 'voice · rhythm · pulse',
    conclusion: 'RED · CLEAR · RED is not a password but a pulse: proof of life visible above the roofs.',
    notebookText: 'Deduction: the lantern sequence is a visible heartbeat, meant to wake witnesses rather than open a lock.',
  },
];

export function deductionCount() {
  return DEDUCTIONS.length;
}

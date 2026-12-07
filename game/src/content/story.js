export const OBJECTIVES = [
  {
    id: 'locked-room',
    chainNo: 1,
    chain: 'the locked room',
    doneFlag: 'room13Unlocked',
    title: 'Find a way into Room 13',
    text: 'Aksa is missing and his door is locked. The house itself seems determined to hide small useful things.',
    doneText: 'Room 13 is open. Whatever Aksa could not carry is still inside.',
  },
  {
    id: 'current',
    chainNo: 2,
    chain: 'current for a careful voice',
    doneFlag: 'tapeHeard',
    title: 'Restore power and hear Aksa’s tape',
    text: 'The desk in Room 13 was made for sound. Bring the circuit back, find what he hid, and listen.',
    doneText: 'Aksa’s voice has pointed the search toward the alley, oil, and the numbers two-one-three.',
  },
  {
    id: 'paper-oil',
    chainNo: 3,
    chain: 'paper, oil and rust',
    doneFlag: 'roofKeyGiven',
    title: 'Win the cart, the crank, and Damas’s trust',
    text: 'The wedang cart is rusted shut and Damas is guarding more than ginger tea. Follow the paper trail.',
    doneText: 'Damas has surrendered the roof stair key and admitted Aksa planned a signal.',
  },
  {
    id: 'roof',
    chainNo: 4,
    chain: 'the roof stair',
    doneFlag: 'roofUnlocked',
    title: 'Open the roof stair',
    text: 'The pulley, antenna, and lantern all point upward. The roof door is the last locked mouth in the house.',
    doneText: 'The roof is open. Rain and the city are waiting above the corridor.',
  },
  {
    id: 'signal',
    chainNo: 5,
    chain: 'the lantern above the city',
    doneFlag: 'endingReached',
    title: 'Assemble and raise the signal lantern',
    text: 'The lantern needs its missing parts and the correct color rhythm before the survey car reaches the gate.',
    doneText: 'The lantern is raised. The house has answered back.',
  },
];

export const OPENING_CLUES = [
  {
    id: 'opening-missing',
    chain: 'house',
    text: 'Aksa vanished from Room 13 sometime before the rain reached the roof mark.',
  },
  {
    id: 'opening-survey',
    chain: 'house',
    text: 'A seal survey arrives at dawn; if the kost looks empty, the tenants lose their evidence and leverage.',
  },
];

export const SIGNAL_SEQUENCE = ['red', 'clear', 'red'];

export const SIGNAL_CLUE_TEXT = 'Aksa’s cassette and the alley tallies agree: two red beats, one clear pause, then red again — in lantern panels, RED · CLEAR · RED.';

export const ENDING_COPY = 'The lantern climbs red-clear-red over the wet roofs. Three windows answer first, then a whistle from the night watch, then motorcycle lamps threading the alley. Aksa is already moving toward the district archive with the true ledger; when the survey car arrives, every tenant is awake, every door is open, and no room in Kost No. 13 is empty enough to erase.';

export const FAILURE_COPY = {
  lanternDark: 'The lantern panels stay dark. Without both lenses and the frame binding, the mast would only lift broken bamboo into the rain.',
  lanternUnpowered: 'The lantern frame moves but the sequence means nothing yet. Aksa warned that voice must come before light.',
  wrongSequence: 'The panels flash out of order. Somewhere below, a pipe clicks twice, once, then three times — the house correcting you.',
};

export function objectiveById(id) {
  return OBJECTIVES.find((objective) => objective.id === id) ?? null;
}

export function endingCopyFor(state) {
  const deductions = Object.values(state.deductions ?? {}).filter(Boolean).length;
  if (deductions >= 3) {
    return `${ENDING_COPY} Your rain ledger holds the route, the paper erasure, and the heartbeat proof; by sunrise the tenants are not only awake, they are impossible to misdescribe.`;
  }
  if (deductions > 0) {
    return `${ENDING_COPY} The deductions you inked into the rain ledger give the tenants more than noise: they give them a shape for the truth.`;
  }
  return ENDING_COPY;
}

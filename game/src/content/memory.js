const FACT_LABELS = {
  tien: {
    'last-heard-backstairs': 'heard the back stairs',
    'survey-explained': 'explained the false survey',
    'brass-spare': 'named the brass spare',
    'ledger-weapon': 'trusts the ledger as evidence',
    'told-about-tape': 'knows the tape was found',
  },
  damas: {
    'oil-hint': 'admitted the oil trick',
    'deflects-motorbike': 'deflected the motorbike question',
    'admits-holding-key': 'confessed the key oath',
    'resented-accusation': 'remembers your accusation',
    'permits-crank': 'permits the crank',
    'gave-roof-key': 'gave the roof key',
    'lens-origin': 'explained the lamp lens',
  },
  ningrum: {
    'sandals-reading': 'read the sandals correctly',
    'mirror-light-hint': 'suggested borrowed light',
    'sequence-heartbeat': 'calls the signal a heartbeat',
    'watch-road': 'is watching the road',
    'damas-fear': 'trusts Damas’s fear',
  },
};

const TRUST_LINES = {
  tien: 'guarded ally',
  damas: 'afraid, persuadable',
  ningrum: 'careful witness',
};

export function memoryLabelsFor(npc, memory) {
  const labels = FACT_LABELS[npc] ?? {};
  return (memory?.facts ?? []).map((fact) => labels[fact] ?? fact.replaceAll('-', ' ')).slice(-4);
}

export function npcTrustLine(npc, state) {
  if (npc === 'damas') {
    if (state.flags.roofKeyGiven) return 'trust earned · roof key surrendered';
    if (state.flags.damasTrust) return 'trust opening · he is cooperating';
    if (state.flags.damasAccused) return 'trust strained · accusation remembered';
  }
  if (npc === 'tien' && state.flags.tapeHeard) return 'trust deepened · tape shared';
  if (npc === 'ningrum' && state.flags.roofUnlocked) return 'trust active · she followed you upstairs';
  return TRUST_LINES[npc] ?? 'watching you';
}

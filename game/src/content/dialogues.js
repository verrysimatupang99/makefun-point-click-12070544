import { addItem, addNotebookClue, rememberChoice, rememberFact } from '../state.js';

const npcNames = {
  tien: 'Ibu Tien',
  damas: 'Damas',
  ningrum: 'Ningrum',
};

function met(state, npc) {
  return (state.memory[npc]?.choices.length ?? 0) > 0;
}

function chose(state, npc, id) {
  return state.memory[npc]?.choices.includes(id) ?? false;
}

function fact(state, npc, id) {
  return state.memory[npc]?.facts.includes(id) ?? false;
}

function baseChoice(id, label, response, extra = {}) {
  return { id, label, response, ...extra };
}

function tienDialogue(state) {
  const pressured = chose(state, 'tien', 'pressLedger');
  const line = !met(state, 'tien')
    ? 'Laras. Either the rain has learned your footsteps, or you have come because Aksa is missing. Do not tell me the second thing gently.'
    : pressured
      ? 'You looked at the ledger as if it were a wound. Ask what you must ask, but remember who kept this house fed before the buyer discovered it.'
      : state.flags.room13Unlocked
        ? 'You have opened his room. Then the night is truly moving. Tell me what the boy left behind.'
        : 'The rain is over the roof mark, Laras. If you are walking instead of sleeping, walk with purpose.';

  const choices = [
    baseChoice('askLastSeen', 'When did you last see Aksa?', 'At maghrib he carried rice upstairs. After midnight I heard him on the back stairs, then the gutter knocking as if it had teeth. I did not hear the front gate.', {
      apply(state) {
        rememberFact(state, 'tien', 'last-heard-backstairs');
        addNotebookClue(state, 'tien-heard-backstairs', 'house', 'Ibu Tien heard Aksa on the back stairs after midnight, but never heard the front gate.');
      },
    }),
    baseChoice('askSurvey', 'What does the survey notice mean?', 'It means a buyer wants empty rooms and clean paperwork. Six in the morning, one look, no tenants. Aksa called it a photograph of a lie.', {
      apply(state) {
        rememberFact(state, 'tien', 'survey-explained');
        addNotebookClue(state, 'survey-lie', 'house', 'Ibu Tien says the dawn survey is meant to photograph the kost as empty.');
      },
    }),
  ];

  if (!state.flags.room13Unlocked) {
    choices.push(baseChoice('askKey', 'Do you have a key to Room 13?', 'I keep the master key, yes. But Aksa changed nothing illegal—he only borrowed the brass spare. If the door is locked, the boy locked it from outside and lost the key in the rain.', {
      apply(state) {
        rememberFact(state, 'tien', 'brass-spare');
        addNotebookClue(state, 'brass-spare-hint', 'locked-room', 'Ibu Tien says Aksa carried the brass spare key and may have lost it in the rain.');
      },
    }));
  }

  if (fact(state, 'tien', 'survey-explained') && !pressured) {
    choices.push(baseChoice('pressLedger', 'Ask why she hides the ledger', 'Because paper is the only weapon they cannot buy without proving they know it exists. If Aksa copied anything into that ledger, it is worth more than all our rent receipts together.', {
      apply(state) {
        rememberFact(state, 'tien', 'ledger-weapon');
        addNotebookClue(state, 'ledger-weapon', 'house', 'Ibu Tien hides the rent ledger because it may hold evidence the buyer cannot afford to acknowledge.');
      },
    }));
  }

  if (state.flags.tapeHeard) {
    choices.push(baseChoice('tellTape', 'Tell her Aksa left a tape', 'Then he trusted you more than his own fear. Voice before light, he used to say when the radio annoyed him. Make the roof answer before dawn, Laras.', {
      apply(state) {
        rememberFact(state, 'tien', 'told-about-tape');
      },
    }));
  }

  choices.push(baseChoice('leave', 'Leave the conversation', 'Keep your shoulders dry and your story dry as well. Wet paper tears.', { closes: true }));
  return { npc: 'tien', name: npcNames.tien, line, choices };
}

function damasDialogue(state) {
  const accused = chose(state, 'damas', 'accuseDamas');
  const inAlley = state.flags.tapeHeard || state.flags.cartOiled;
  const line = !met(state, 'damas')
    ? inAlley
      ? 'You are not rain, so I heard you coming. Say what you want before the cart catches cold.'
      : 'I mopped this floor twice and it still looks guilty. If you are here about Aksa, I know less than the mop.'
    : accused && !state.flags.damasTrust
      ? 'You already decided I am the lock on this night. Why ask the lock questions?'
      : state.flags.roofKeyGiven
        ? 'The roof key is yours now. Whatever Aksa owes me, let the light pay it.'
        : state.flags.damasTrust
          ? 'You heard the tape. Then you know I am a coward with good hearing, not a traitor with a plan.'
          : 'Ask properly, Laras. I am tired, not made of stone.';

  const choices = [];

  if (!inAlley) {
    choices.push(baseChoice('askMop', 'Why mop in the rain?', 'Because water inside can be forgiven. Water outside cannot. Also Ibu Tien throws spoons with terrible accuracy.'));
    choices.push(baseChoice('askCart', 'What happened to your wedang cart?', 'Rust, rain, and my lazy shoulder in that order. The crank is older than my luck. A little coconut oil would shame it into motion.', {
      apply(state) {
        rememberFact(state, 'damas', 'oil-hint');
        addNotebookClue(state, 'damas-oil-hint', 'paper-oil', 'Damas admits coconut oil would free the wedang cart’s rusted crank.');
      },
    }));
    choices.push(baseChoice('askAksaEarly', 'Did Aksa use your motorbike?', 'No. Ask the mud before you ask me. Everyone uses the back alley when they do not want the porch to remember them.', {
      apply(state) {
        rememberFact(state, 'damas', 'deflects-motorbike');
      },
    }));
  } else {
    if (!state.flags.damasTrust) {
      choices.push(baseChoice('playTapeFact', 'Aksa’s tape names you', 'Then the boy was braver than me. He asked me to hold the roof key and keep the cart below the window. I thought hiding both was the same as helping.', {
        apply(state) {
          state.flags.damasTrust = true;
          state.flags.damasBlocking = false;
          rememberFact(state, 'damas', 'admits-holding-key');
          addNotebookClue(state, 'damas-held-key', 'roof', 'Damas admits Aksa asked him to hold the roof key and keep the wedang cart below the window.');
        },
      }));
      choices.push(baseChoice('accuseDamas', 'Accuse him of helping the buyer', 'If I helped the buyer, would I be standing in rain that costs me nothing? I am guilty of being slow, not of being bought.', {
        apply(state) {
          state.flags.damasAccused = true;
          rememberFact(state, 'damas', 'resented-accusation');
        },
      }));
    }

    choices.push(baseChoice('askCrank', 'Ask permission to take the crank', state.flags.cartOiled
      ? 'Take it. Aksa said the cart tooth would fit a roof mouth. I laughed then. I do not laugh now.'
      : 'When the rust lets it go, yes. I am not giving you a handful of orange dust and calling it help.', {
      apply(state) {
        if (state.flags.cartOiled) {
          state.flags.damasTrust = true;
          state.flags.damasBlocking = false;
          rememberFact(state, 'damas', 'permits-crank');
        }
      },
    }));

    if ((state.flags.damasTrust || state.flags.crankTaken) && !state.flags.roofKeyGiven) {
      choices.push(baseChoice('giveRoofKey', 'Ask for the roof key', 'Aksa made me swear to give this only to someone who heard his voice. You have. Open the roof before my courage changes its mind.', {
        apply(state) {
          state.flags.roofKeyGiven = true;
          state.flags.damasTrust = true;
          state.flags.damasBlocking = false;
          addItem(state, 'roofKey');
          rememberFact(state, 'damas', 'gave-roof-key');
          addNotebookClue(state, 'roof-key-from-damas', 'roof', 'Damas surrendered the roof stair key after learning Aksa’s tape had been heard.');
        },
      }));
    }

    choices.push(baseChoice('askLens', 'Ask about the cart lamp lens', 'That clear eye? It came from a bicycle lamp before it came to my cart. If Aksa needs glass for a signal, unscrew it gently and leave me enough light to be afraid by.', {
      apply(state) {
        rememberFact(state, 'damas', 'lens-origin');
        addNotebookClue(state, 'cart-lens-origin', 'signal', 'Damas says the cart’s clear lens came from a bicycle lamp and can be spared if removed gently.');
      },
    }));
  }

  choices.push(baseChoice('leave', 'Leave the conversation', accused && !state.flags.damasTrust ? 'Rain is better company than suspicion.' : 'If the crank complains, tell it I complained first.', { closes: true }));
  return { npc: 'damas', name: npcNames.damas, line, choices };
}

function ningrumDialogue(state) {
  const onRoof = state.flags.roofUnlocked;
  const line = !met(state, 'ningrum')
    ? 'You are Laras. I know because Aksa pointed at your window once and said, “She hears small sounds.” I am Ningrum. I hear pulses; tonight I hear absence.'
    : onRoof
      ? 'The city is too quiet for a road that should already be awake. Tell me the lantern is more than a shape.'
      : state.flags.tapeHeard
        ? 'You have that look people get after a voice returns from a machine. What did Aksa say?'
        : 'The corridor is wrong tonight. Not dangerous exactly. Arranged. As if someone moved every small object into a sentence.';

  const choices = [
    baseChoice('askPulse', 'What did you notice first?', 'His sandals missing, his formal shoes polished, his door locked from outside. People planning to vanish take documents. People planning to return take sandals.', {
      apply(state) {
        rememberFact(state, 'ningrum', 'sandals-reading');
        addNotebookClue(state, 'ningrum-sandals-reading', 'house', 'Ningrum believes Aksa meant to return because he took sandals but left his formal shoes polished.');
      },
    }),
  ];

  if (!state.flags.tileGlint) {
    choices.push(baseChoice('askWindow', 'Ask why the middle window bar is dry', 'Because hands remember shortcuts. The cart lamp outside is low and warm. If you could borrow that light with a mirror, the room might stop hiding its floor.', {
      apply(state) {
        rememberFact(state, 'ningrum', 'mirror-light-hint');
        addNotebookClue(state, 'ningrum-mirror-hint', 'current', 'Ningrum suggests borrowing the alley cart lamp with a mirror to reveal what the floor hides.');
      },
    }));
  }

  if (state.flags.tapeHeard) {
    choices.push(baseChoice('askSequence', 'Check the tape’s color sequence', 'Two red, one clear, then red is not decoration. From a distance it reads as pulse-pause-pulse. Aksa made a heartbeat for the roof.', {
      apply(state) {
        rememberFact(state, 'ningrum', 'sequence-heartbeat');
        addNotebookClue(state, 'sequence-heartbeat', 'signal', 'Ningrum reads RED · CLEAR · RED as a visible heartbeat: pulse, pause, pulse.');
      },
    }));
  }

  if (onRoof) {
    choices.push(baseChoice('askRooftop', 'What should I watch for?', 'The road beyond the banana roofs. If the survey car comes early, its lamps will be white. Aksa’s answering windows will be amber. Do not confuse fear with proof.', {
      apply(state) {
        rememberFact(state, 'ningrum', 'watch-road');
      },
    }));
  } else {
    choices.push(baseChoice('askDamas', 'Do you trust Damas?', 'I trust his fear. It is too specific to be purchased. If he guards the cart, ask what the cart is guarding.', {
      apply(state) {
        rememberFact(state, 'ningrum', 'damas-fear');
      },
    }));
  }

  choices.push(baseChoice('leave', 'Leave the conversation', 'Small sounds, Laras. The house is made of them tonight.', { closes: true }));
  return { npc: 'ningrum', name: npcNames.ningrum, line, choices };
}

export function dialogueFor(npc, state) {
  if (npc === 'tien') return tienDialogue(state);
  if (npc === 'damas') return damasDialogue(state);
  if (npc === 'ningrum') return ningrumDialogue(state);
  return { npc, name: npcNames[npc] ?? 'Resident', line: 'No answer comes.', choices: [] };
}

export function npcDisplayName(npc) {
  return npcNames[npc] ?? npc;
}

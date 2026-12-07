import { itemDisplayName, itemFullName } from '../content/items.js';
import { endingCopyFor, FAILURE_COPY, SIGNAL_CLUE_TEXT, SIGNAL_SEQUENCE } from '../content/story.js';
import {
  addItem,
  addNotebookClue,
  hasItem,
  markExamined,
  markItemUse,
  removeItem,
  say,
} from '../state.js';

export const INVENTORY_PUZZLES = [
  ['bentWire', 'stormDrain'],
  ['key13', 'door13'],
  ['ceramicFuse', 'fuseBox'],
  ['mirrorShard', 'barredWindow'],
  ['cassetteTape', 'tapeDeck'],
  ['coconutOil', 'wedangCart'],
  ['bambooPole', 'bananaTree'],
  ['cartCrank', 'roofWinch'],
  ['roofKey', 'roofDoor'],
  ['redLens', 'signalLantern'],
  ['clearLens', 'signalLantern'],
  ['cottonThread', 'signalLantern'],
];

export function inventoryPuzzleCount() {
  return INVENTORY_PUZZLES.length;
}

export function isInventoryPuzzleTarget(itemId, hotspotId) {
  return INVENTORY_PUZZLES.some(([item, target]) => item === itemId && target === hotspotId);
}

function center(hotspot) {
  return { x: hotspot.x + hotspot.w / 2, y: hotspot.y + hotspot.h / 2 };
}

function rewardItem(state, itemId, hooks, hotspot, text) {
  if (!addItem(state, itemId)) {
    say(state, `You already carry the ${itemDisplayName(itemId)}.`, 'clue');
    return false;
  }
  const at = center(hotspot);
  hooks.effect?.('take', at.x, at.y, '#ffd985');
  hooks.sound?.('take');
  hooks.toast?.(`Taken: ${itemFullName(itemId)}`, 'good');
  say(state, text, 'chain');
  return true;
}

function inspect(state, hotspot, hooks, extraText = '') {
  markExamined(state, hotspot.id);
  state.stats.objectInteractions += 1;
  const added = hotspot.clue ? addNotebookClue(state, hotspot.clue.id, hotspot.clue.chain, hotspot.clue.text) : false;
  const at = center(hotspot);
  hooks.effect?.(added ? 'clue' : 'look', at.x, at.y, added ? '#ffd985' : '#9cd6c6');
  hooks.sound?.(added ? 'clue' : 'look');
  if (added) hooks.toast?.(`Notebook updated: ${hotspot.clue.text}`, 'clue');
  say(state, extraText || hotspot.look, added ? 'chain' : 'clue');
}

function exitLocked(state, hotspot, hooks, text) {
  const at = center(hotspot);
  hooks.effect?.('wrong', at.x, at.y, '#e36f52');
  hooks.sound?.('locked');
  say(state, text, 'warning');
}

function lanternMissing(state) {
  const missing = [];
  if (!state.flags.redLensInstalled) missing.push('red lens');
  if (!state.flags.clearLensInstalled) missing.push('clear lens');
  if (!state.flags.threadBound) missing.push('thread binding');
  if (!state.flags.winchCranked) missing.push('winch crank');
  if (!state.flags.tapeHeard) missing.push('Aksa’s recorded sequence');
  return missing;
}

export function lanternReady(state) {
  return lanternMissing(state).length === 0;
}

export function interactHotspot(state, hotspot, hooks) {
  state.stats.clicks += 1;
  if (hotspot.kind === 'exit') {
    if (hotspot.id === 'door13' && !state.flags.room13Unlocked) {
      inspect(state, hotspot, hooks);
      exitLocked(state, hotspot, hooks, 'Room 13 is locked. The keyhole is clean, recently used, and very sure of itself.');
      return;
    }
    if (hotspot.id === 'roofDoor' && !state.flags.roofUnlocked) {
      inspect(state, hotspot, hooks);
      exitLocked(state, hotspot, hooks, 'The roof stair door is locked with a square-toothed iron keyway. Damas keeps looking anywhere except at it.');
      return;
    }
    hooks.changeScene?.(hotspot.target, hotspot.id);
    return;
  }

  if (hotspot.kind === 'character') {
    hooks.openDialogue?.(hotspot.character);
    return;
  }

  switch (hotspot.id) {
    case 'stormDrain':
      state.flags.drainKeySeen = true;
      if (state.flags.keyRecovered) {
        inspect(state, hotspot, hooks, 'Only black water moves in the drain now. The brass key is already safe in your pocket.');
      } else if (hasItem(state, 'bentWire')) {
        inspect(state, hotspot, hooks, 'The brass key is still below the grate. The bent wire hook in your inventory looks long enough to fish it free.');
      } else {
        inspect(state, hotspot, hooks);
      }
      return;

    case 'jasminePlanter':
      inspect(state, hotspot, hooks);
      if (!state.flags.threadTaken) {
        state.flags.threadTaken = true;
        rewardItem(state, 'cottonThread', hooks, hotspot, 'You loosen the red thread without breaking the jasmine stem. It is waxy, strong, and long enough to bind something small.');
      }
      return;

    case 'spiceCabinet':
      inspect(state, hotspot, hooks);
      if (!state.flags.fuseTaken) {
        state.flags.fuseTaken = true;
        rewardItem(state, 'ceramicFuse', hooks, hotspot, 'Behind the turmeric tins you find the repair box and take the intact ceramic fuse.');
      }
      return;

    case 'icebox':
      inspect(state, hotspot, hooks);
      if (!state.flags.oilTaken) {
        state.flags.oilTaken = true;
        rewardItem(state, 'coconutOil', hooks, hotspot, 'You take the cloudy bottle of coconut oil from beside the cabbage. The icebox door shuts with a relieved sigh.');
      }
      return;

    case 'laundryLine':
      inspect(state, hotspot, hooks);
      if (!state.flags.wireTaken) {
        state.flags.wireTaken = true;
        rewardItem(state, 'bentWire', hooks, hotspot, 'You lift a wire hanger from the line, straighten it, and curl one end into a serviceable hook.');
      }
      return;

    case 'wardrobeMirror':
      inspect(state, hotspot, hooks);
      if (!state.flags.mirrorTaken) {
        state.flags.mirrorTaken = true;
        rewardItem(state, 'mirrorShard', hooks, hotspot, 'The loose shard comes free with a soft tick. Its plaster-wrapped edge makes it safe enough to carry.');
      }
      return;

    case 'looseTile':
      if (!state.flags.tileGlint) {
        inspect(state, hotspot, hooks, 'The tile is loose, but the seam beneath it is black. You need a narrow blade of light before your fingers can mean anything here.');
      } else if (!state.flags.cassetteFound) {
        state.flags.cassetteFound = true;
        inspect(state, hotspot, hooks);
        rewardItem(state, 'cassetteTape', hooks, hotspot, 'In the reflected strip of light, a black cassette edge shows beneath the tile. You lift it free: FOR LARAS.');
      } else {
        inspect(state, hotspot, hooks, 'The tile sits open like a answered question. Nothing else is hidden beneath it.');
      }
      return;

    case 'crateStack':
      inspect(state, hotspot, hooks);
      if (!state.flags.bambooTaken) {
        state.flags.bambooTaken = true;
        rewardItem(state, 'bambooPole', hooks, hotspot, 'You slide the bamboo pole from behind the tea crates. It is light, dry, and longer than the alley is wide.');
      }
      return;

    case 'wedangCart':
      if (!state.flags.cartOiled) {
        inspect(state, hotspot, hooks);
      } else if (!state.flags.crankTaken) {
        if ((state.flags.tapeHeard || state.flags.cartOiled || state.flags.damasBlocking) && !state.flags.damasTrust) {
          state.flags.damasBlocking = true;
          inspect(state, hotspot, hooks, 'Damas shifts one step sideways and puts his shoulder between you and the winch. If you want the crank, you will need his permission.');
        } else {
          state.flags.crankTaken = true;
          inspect(state, hotspot, hooks);
          rewardItem(state, 'cartCrank', hooks, hotspot, 'The oiled winch turns with a ginger-scented creak. Its iron crank lifts out cleanly, bright where your hand closes around it.');
        }
      } else {
        inspect(state, hotspot, hooks, 'The cart winch turns freely now, useful proof that rust can be persuaded without force.');
      }
      return;

    case 'cartLamp':
      if (!state.flags.cartOiled) {
        inspect(state, hotspot, hooks, 'The clear lens unscrews a quarter turn, then catches on rust. Forcing it now would crack the glass.');
      } else if (!state.flags.clearLensTaken) {
        state.flags.clearLensTaken = true;
        inspect(state, hotspot, hooks);
        rewardItem(state, 'clearLens', hooks, hotspot, 'With the cart mechanism loosened, the little lamp lens unscrews cleanly. Ginger steam has clouded but not cracked it.');
      } else {
        inspect(state, hotspot, hooks, 'The cart lamp burns behind its empty rim, smaller but unashamed.');
      }
      return;

    case 'bananaTree':
      if (state.flags.redLensTaken) {
        inspect(state, hotspot, hooks, 'The banana flower hangs lighter now, its hidden red glass already rescued.');
      } else {
        inspect(state, hotspot, hooks);
      }
      return;

    case 'signalLantern': {
      const missing = lanternMissing(state);
      if (missing.length === 0) {
        inspect(state, hotspot, hooks, 'The lantern is whole: red lens, clear lens, thread-bound frame, crank waiting at the winch. Its three dark panels ask for a sequence.');
        hooks.openSignal?.();
      } else {
        inspect(state, hotspot, hooks, `The lantern is not ready. Missing: ${missing.join(', ')}.`);
      }
      return;
    }

    case 'roofWinch':
      if (state.flags.winchCranked) {
        inspect(state, hotspot, hooks, 'The borrowed crank sits in the roof winch as if it had been machined for this frame all along.');
      } else {
        inspect(state, hotspot, hooks);
      }
      return;

    default:
      inspect(state, hotspot, hooks);
  }
}

function rejectUse(state, itemId, hotspot, hooks, text) {
  const at = center(hotspot);
  hooks.effect?.('wrong', at.x, at.y, '#e36f52');
  hooks.sound?.('wrong');
  say(state, text || `The ${itemDisplayName(itemId)} does not answer the ${hotspot.label}.`, 'warning');
}

function consumeUse(state, itemId, hotspotId) {
  markItemUse(state, itemId, hotspotId);
  removeItem(state, itemId);
}

export function useItemOnHotspot(state, itemId, hotspot, hooks) {
  state.stats.clicks += 1;
  const valid = isInventoryPuzzleTarget(itemId, hotspot.id);
  if (!valid) {
    rejectUse(state, itemId, hotspot, hooks);
    state.selectedItem = null;
    return;
  }

  const at = center(hotspot);
  const success = (text, tone = 'chain') => {
    hooks.effect?.('use', at.x, at.y, tone === 'warning' ? '#e36f52' : '#a6efd1');
    hooks.sound?.('use');
    say(state, text, tone);
    state.selectedItem = null;
  };

  switch (`${itemId}:${hotspot.id}`) {
    case 'bentWire:stormDrain':
      if (state.flags.keyRecovered) {
        rejectUse(state, itemId, hotspot, hooks, 'The drain has given up its secret already. The wire hook finds only water now.');
        return;
      }
      state.flags.drainKeySeen = true;
      state.flags.keyRecovered = true;
      markItemUse(state, itemId, hotspot.id);
      addItem(state, 'key13');
      addNotebookClue(state, 'drain-key-recovered', 'locked-room', 'The brass key from the storm drain fits the idea of Room 13 exactly: small, brass, numbered.');
      success('The wire hook bites under the brass bow. One careful lift, one splash, and key 13 drips in your hand.');
      hooks.toast?.('Taken: brass key 13', 'good');
      return;

    case 'key13:door13':
      if (state.flags.room13Unlocked) {
        rejectUse(state, itemId, hotspot, hooks, 'The door is already unlocked. The key turns in air and accomplishes nothing new.');
        return;
      }
      state.flags.room13Unlocked = true;
      markItemUse(state, itemId, hotspot.id);
      success('Key 13 turns once. The lock gives a small brass yes, and Room 13 opens into its own held breath.');
      hooks.changeScene?.('room13', 'door13');
      return;

    case 'ceramicFuse:fuseBox':
      if (state.flags.powerRestored) {
        rejectUse(state, itemId, hotspot, hooks, 'The fuse box is already awake. It hums with the modest pride of a house remembering itself.');
        return;
      }
      state.flags.powerRestored = true;
      consumeUse(state, itemId, hotspot.id);
      addNotebookClue(state, 'power-restored', 'current', 'The ceramic fuse restored power to Aksa’s desk and the roof stair light.');
      hooks.effect?.('power', at.x, at.y, '#ffe6a3');
      success('The ceramic fuse seats with a chalky click. Down the corridor a tube light steadies; in Room 13, the cassette deck wakes.');
      return;

    case 'mirrorShard:barredWindow':
      if (state.flags.tileGlint) {
        rejectUse(state, itemId, hotspot, hooks, 'The mirror already holds the alley lamp in exactly the right narrow angle.');
        return;
      }
      state.flags.tileGlint = true;
      markItemUse(state, itemId, hotspot.id);
      addNotebookClue(state, 'mirror-light-tile', 'current', 'A mirror shard can catch the cart lamp through the barred window and throw light onto the loose tile.');
      success('You tilt the shard until the alley lamp slides through the bars. A thin amber line crosses the floor and stops on the loose tile.');
      return;

    case 'cassetteTape:tapeDeck':
      if (!state.flags.powerRestored) {
        markItemUse(state, itemId, hotspot.id);
        success('The cassette enters the deck, but nothing turns. The machine needs the house current before it can carry Aksa’s voice.', 'warning');
        return;
      }
      if (state.flags.tapeHeard) {
        rejectUse(state, itemId, hotspot, hooks, 'The tape has already given its instructions. Aksa’s voice remains in your notebook, not in need of repetition.');
        return;
      }
      state.flags.tapeHeard = true;
      consumeUse(state, itemId, hotspot.id);
      addNotebookClue(state, 'aksa-signal-sequence', 'signal', SIGNAL_CLUE_TEXT);
      hooks.effect?.('power', at.x, at.y, '#ffe6a3');
      success('Aksa’s voice crackles through rain static: “Two red, one clear, one red. Oil the cart. Borrow its tooth. Damas knows the roof. Voice before light.”');
      return;

    case 'coconutOil:wedangCart':
      if (state.flags.cartOiled) {
        rejectUse(state, itemId, hotspot, hooks, 'The winch is already dark with oil. More would only feed the rust’s vanity.');
        return;
      }
      state.flags.cartOiled = true;
      consumeUse(state, itemId, hotspot.id);
      addNotebookClue(state, 'cart-oiled', 'paper-oil', 'Coconut oil freed the wedang cart winch; its crank can now lift out if Damas allows it.');
      success('Oil sinks into the winch. It turns with a low, ginger-scented creak.');
      return;

    case 'bambooPole:bananaTree':
      if (state.flags.redLensTaken) {
        rejectUse(state, itemId, hotspot, hooks, 'The banana flower has already surrendered its red glass heart.');
        return;
      }
      state.flags.redLensTaken = true;
      markItemUse(state, itemId, hotspot.id);
      addItem(state, 'redLens');
      success('The bamboo tip parts the heavy purple petals. A curved red lens drops into your palm, warm from the cart lamp’s reflection.');
      hooks.toast?.('Taken: red glass lens', 'good');
      return;

    case 'cartCrank:roofWinch':
      if (state.flags.winchCranked) {
        rejectUse(state, itemId, hotspot, hooks, 'The crank is already seated. The winch waits for a signal worth lifting.');
        return;
      }
      state.flags.winchCranked = true;
      consumeUse(state, itemId, hotspot.id);
      addNotebookClue(state, 'crank-installed', 'roof', 'The wedang cart crank fits the roof winch exactly; Aksa planned that substitution.');
      success('The cart crank slides into the roof winch socket and locks. One mechanism borrowed from ginger tea now belongs to the signal.');
      return;

    case 'roofKey:roofDoor':
      if (state.flags.roofUnlocked) {
        rejectUse(state, itemId, hotspot, hooks, 'The roof door stands unlocked. Rain already has a way in.');
        return;
      }
      state.flags.roofUnlocked = true;
      markItemUse(state, itemId, hotspot.id);
      success('The square-toothed key turns with an iron scrape. The roof stair exhales wet concrete, night air, and the sound of the city below.');
      hooks.changeScene?.('rooftop', 'roofDoor');
      return;

    case 'redLens:signalLantern':
      if (state.flags.redLensInstalled) {
        rejectUse(state, itemId, hotspot, hooks, 'The red lens is already seated in the lantern eye.');
        return;
      }
      state.flags.redLensInstalled = true;
      consumeUse(state, itemId, hotspot.id);
      success('The red lens clicks into its ring. Even unlit, it gives the lantern a watchful ember-colored eye.');
      return;

    case 'clearLens:signalLantern':
      if (state.flags.clearLensInstalled) {
        rejectUse(state, itemId, hotspot, hooks, 'The clear lens already waits in its tin ring.');
        return;
      }
      state.flags.clearLensInstalled = true;
      consumeUse(state, itemId, hotspot.id);
      success('The clear lens settles into the center panel. It catches one bead of rain and turns it into a small bright star.');
      return;

    case 'cottonThread:signalLantern':
      if (state.flags.threadBound) {
        rejectUse(state, itemId, hotspot, hooks, 'The cracked corner is already bound tight with red thread.');
        return;
      }
      state.flags.threadBound = true;
      consumeUse(state, itemId, hotspot.id);
      success('You bind the split bamboo corner with red cotton thread, three turns and a knot small enough not to shadow the light.');
      return;

    default:
      rejectUse(state, itemId, hotspot, hooks);
  }
}

export function cycleSignalPanel(state, index) {
  const order = ['dark', 'red', 'clear'];
  const current = state.signalPanels[index] ?? 'dark';
  state.signalPanels[index] = order[(order.indexOf(current) + 1) % order.length];
  return state.signalPanels[index];
}

export function testSignalSequence(state, hooks) {
  const missing = lanternMissing(state);
  if (missing.length > 0) {
    say(state, `${FAILURE_COPY.lanternDark} Missing: ${missing.join(', ')}.`, 'warning');
    hooks.sound?.('wrong');
    return false;
  }
  const correct = state.signalPanels.every((panel, index) => panel === SIGNAL_SEQUENCE[index]);
  if (!correct) {
    state.stats.wrongSignals += 1;
    say(state, FAILURE_COPY.wrongSequence, 'warning');
    hooks.sound?.('wrong');
    return false;
  }
  state.flags.endingReached = true;
  state.ended = true;
  state.stats.endedAt = Date.now();
  state.endingCopy = endingCopyFor(state);
  hooks.effect?.('ending', 775, 300, '#ffd985');
  hooks.sound?.('ending');
  hooks.completeEnding?.(state.endingCopy);
  return true;
}

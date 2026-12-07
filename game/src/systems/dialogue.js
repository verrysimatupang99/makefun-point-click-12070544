import { dialogueFor } from '../content/dialogues.js';
import { rememberChoice } from '../state.js';

export function openDialogue(state, npc) {
  const node = dialogueFor(npc, state);
  state.dialogue = {
    npc,
    name: node.name,
    line: node.line,
    choices: node.choices,
  };
}

export function closeDialogue(state) {
  state.dialogue = null;
}

export function chooseDialogue(state, choiceId, hooks = {}) {
  if (!state.dialogue) return false;
  const npc = state.dialogue.npc;
  const choice = state.dialogue.choices.find((entry) => entry.id === choiceId);
  if (!choice) return false;
  rememberChoice(state, npc, choiceId);
  choice.apply?.(state);
  hooks.sound?.('dialogue');
  hooks.effect?.('clue', 640, 560, '#ffd985');
  if (choice.closes) {
    closeDialogue(state);
    return true;
  }
  const next = dialogueFor(npc, state);
  state.dialogue = {
    npc,
    name: next.name,
    line: choice.response,
    choices: next.choices,
  };
  return true;
}

export function activeDialogue(state) {
  return state.dialogue;
}

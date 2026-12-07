import { inventoryCount, itemDescription, itemDisplayName, itemFullName, itemIcon, ITEM_ORDER } from '../content/items.js';
import { memoryLabelsFor, npcTrustLine } from '../content/memory.js';
import { sceneCounts } from '../content/scenes.js';
import { OBJECTIVES, SIGNAL_SEQUENCE } from '../content/story.js';
import { confirmedDeductionCount, deductionStates, readyDeductionCount } from '../systems/deductions.js';
import { inventoryPuzzleCount } from '../systems/interactions.js';
import { completedChainCount, currentObjective, objectiveStates, scenesVisitedCount } from '../state.js';

function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
}

function portraitSvg(npc) {
  const skin = npc === 'tien' ? '#9f6748' : npc === 'damas' ? '#8e573d' : '#a96f4e';
  const cloth = npc === 'tien' ? '#2c6d68' : npc === 'damas' ? '#526c3e' : '#d7d0bc';
  const accent = npc === 'tien' ? '#d9a34d' : npc === 'damas' ? '#e7dfc8' : '#5d8a91';
  const extra = npc === 'tien'
    ? `<path d="M20 20c10-15 34-15 43 0 4 12 0 25-5 33H25C18 45 16 31 20 20Z" fill="${cloth}"/><path d="M20 25c11 8 28 8 43 0" stroke="${accent}" stroke-width="3" fill="none"/>`
    : npc === 'damas'
      ? `<path d="M20 52c3-19 9-27 21-27s19 8 22 27Z" fill="${cloth}"/><path d="M47 14c8 8 9 24 4 39" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>`
      : `<path d="M20 52c3-19 9-27 21-27s19 8 22 27Z" fill="${cloth}"/><path d="M22 24c8-9 29-10 39 1" stroke="${accent}" stroke-width="5" fill="none"/>`;
  return `<svg viewBox="0 0 84 64" aria-hidden="true">
    <rect x="0" y="0" width="84" height="64" rx="12" fill="#10292c"/>
    ${extra}
    <ellipse cx="42" cy="29" rx="14" ry="16" fill="${skin}"/>
    <path d="M30 24c5-9 19-11 27-1" stroke="#241815" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="36" cy="30" r="1.7" fill="#15110f"/><circle cx="48" cy="30" r="1.7" fill="#15110f"/>
    <path d="M37 39c4 2 7 2 10 0" stroke="#3a2119" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;
}

export class GameUi {
  constructor(elements) {
    this.el = elements;
    this.toastTimer = 0;
    this.signalOpen = false;
    this.onInventorySelect = null;
    this.onDialogueChoice = null;
    this.onSignalCycle = null;
    this.onSignalTest = null;
    this.signalPanel = null;
    this.buildSignalPanel();
  }

  buildSignalPanel() {
    const panel = document.createElement('section');
    panel.id = 'signal-panel';
    panel.className = 'hidden';
    panel.setAttribute('aria-label', 'signal lantern puzzle');
    panel.innerHTML = `
      <div class="signal-card">
        <p class="eyebrow">Direct mechanism · lantern panels</p>
        <h2>Voice before light</h2>
        <p id="signal-instruction">Set the three panels, then raise the lantern. A wrong sequence is only rain noise — try again.</p>
        <div id="signal-lamps"></div>
        <div class="signal-readout"><span>correct trace</span><strong>RED · CLEAR · RED</strong></div>
        <div class="signal-actions">
          <button id="signal-raise" type="button">Raise lantern</button>
          <button id="signal-close" type="button">Step back</button>
        </div>
      </div>`;
    document.querySelector('#game-shell').appendChild(panel);
    this.signalPanel = panel;
    this.signalLamps = panel.querySelector('#signal-lamps');
    panel.querySelector('#signal-close').addEventListener('click', () => this.setSignalOpen(false));
    panel.querySelector('#signal-raise').addEventListener('click', () => this.onSignalTest?.());
  }

  setSignalOpen(open) {
    this.signalOpen = open;
    this.signalPanel.classList.toggle('hidden', !open);
  }

  renderSignal(state) {
    if (!this.signalOpen) return;
    const readout = this.signalPanel.querySelector('.signal-readout');
    const aligned = state.signalPanels.filter((panel, index) => panel === SIGNAL_SEQUENCE[index]).length;
    readout.innerHTML = state.flags.tapeHeard
      ? `<span>Aksa’s tape trace</span><strong>RED · CLEAR · RED</strong><em>${aligned}/3 aligned</em>`
      : '<span>trace unknown</span><strong>LISTEN IN ROOM 13</strong><em>no testimony yet</em>';
    this.signalLamps.innerHTML = '';
    state.signalPanels.forEach((panelState, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `lamp-panel ${panelState}`;
      button.innerHTML = `<span>${index + 1}</span><strong>${panelState.toUpperCase()}</strong>`;
      button.addEventListener('click', () => this.onSignalCycle?.(index));
      this.signalLamps.appendChild(button);
    });
  }

  showToast(text, tone = 'clue') {
    if (!text) return;
    window.clearTimeout(this.toastTimer);
    this.el.toast.textContent = text;
    this.el.toast.dataset.tone = tone;
    this.el.toast.classList.add('visible');
    this.toastTimer = window.setTimeout(() => this.el.toast.classList.remove('visible'), 3800);
  }

  renderInventory(state) {
    const dock = this.el.inventory;
    dock.innerHTML = '';
    const slotCount = Math.max(12, state.inventory.length);
    for (let index = 0; index < slotCount; index += 1) {
      const itemId = state.inventory[index];
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = `inventory-slot${itemId ? ' filled' : ''}${state.selectedItem === itemId ? ' selected' : ''}`;
      slot.disabled = !itemId;
      slot.innerHTML = itemId
        ? `<em>${index + 1}</em><span class="item-icon">${itemIcon(itemId)}</span><strong>${escapeHtml(itemDisplayName(itemId))}</strong><small>${escapeHtml(itemDescription(itemId))}</small>`
        : `<em>${index + 1}</em><span class="empty-mark">·</span><strong>empty</strong>`;
      if (itemId) {
        slot.title = `${itemFullName(itemId)} — ${itemDescription(itemId)}`;
        slot.addEventListener('click', () => this.onInventorySelect?.(itemId));
      }
      dock.appendChild(slot);
    }
  }

  renderObjective(state) {
    const objective = currentObjective(state);
    this.el.objectiveKicker.textContent = `CASE THREAD ${objective.chainNo} · ${objective.chain.toUpperCase()}`;
    this.el.objectiveTitle.textContent = objective.title;
    this.el.objectiveText.textContent = state.flags[objective.doneFlag] ? objective.doneText : objective.text;
    this.el.chainPips.innerHTML = '';
    for (const entry of objectiveStates(state)) {
      const pip = document.createElement('span');
      pip.className = entry.done ? 'done' : entry.id === objective.id ? 'active' : '';
      pip.title = `${entry.chainNo}. ${entry.chain}`;
      this.el.chainPips.appendChild(pip);
    }
  }

  renderScenePlate(state, scene) {
    this.el.sceneTitle.textContent = scene.title;
    this.el.sceneSubtitle.textContent = scene.subtitle;
  }

  renderContentMeter(state) {
    const counts = sceneCounts();
    const chainDone = completedChainCount(state);
    const deductionDone = confirmedDeductionCount(state);
    const deductionReady = readyDeductionCount(state);
    this.el.contentMeter.textContent = `${counts.scenes} scenes · ${counts.hotspots} hotspots · ${inventoryCount()} items · ${inventoryPuzzleCount()} puzzles · ${state.notebook.length} clues · ${chainDone}/${OBJECTIVES.length} chains · ${deductionDone}/3 deductions${deductionReady ? ' · deduction ready' : ''}`;
    const startCounts = `${counts.scenes} scenes · ${counts.hotspots} usable hotspots · ${inventoryCount()} inventory items · ${inventoryPuzzleCount()} inventory puzzles · ${OBJECTIVES.length} chained case threads · 3 deductions`;
    if (this.el.startCounts) this.el.startCounts.textContent = startCounts;
  }

  renderMessage(state) {
    this.el.actionBadge.textContent = state.message.text;
    this.el.actionBadge.dataset.tone = state.message.tone;
    this.el.actionBadge.classList.toggle('visible', Boolean(state.message.text));
  }

  renderDialogue(state) {
    const dialogue = state.dialogue;
    this.el.dialogue.classList.toggle('hidden', !dialogue);
    if (!dialogue) {
      this.el.dialogue.classList.remove('align-left', 'align-right');
      return;
    }
    this.el.dialogue.classList.toggle('align-right', dialogue.npc === 'tien');
    this.el.dialogue.classList.toggle('align-left', dialogue.npc !== 'tien');
    this.el.dialoguePortrait.innerHTML = portraitSvg(dialogue.npc);
    this.el.dialogueName.textContent = dialogue.name;
    this.el.dialogueLine.textContent = dialogue.line;
    this.el.dialogueMemory.innerHTML = '';
    const trust = document.createElement('span');
    trust.className = 'trust-chip';
    trust.textContent = npcTrustLine(dialogue.npc, state);
    this.el.dialogueMemory.appendChild(trust);
    for (const label of memoryLabelsFor(dialogue.npc, state.memory[dialogue.npc])) {
      const chip = document.createElement('span');
      chip.textContent = label;
      this.el.dialogueMemory.appendChild(chip);
    }
    this.el.dialogueChoices.innerHTML = '';
    for (const choice of dialogue.choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice.label;
      button.addEventListener('click', () => this.onDialogueChoice?.(choice.id));
      this.el.dialogueChoices.appendChild(button);
    }
  }

  renderNotebook(state) {
    const counts = sceneCounts();
    const chains = objectiveStates(state);
    this.el.notebookStats.innerHTML = `
      <div><strong>${scenesVisitedCount(state)}/${counts.scenes}</strong><span>scenes crossed</span></div>
      <div><strong>${state.stats.hotspotsExamined}/${counts.hotspots}</strong><span>hotspots examined</span></div>
      <div><strong>${state.stats.inventoryUses}/${inventoryPuzzleCount()}</strong><span>inventory uses</span></div>
      <div><strong>${state.notebook.length}</strong><span>clues kept</span></div>
      <div><strong>${state.stats.wrongSignals}</strong><span>failed signal tests</span></div>
      <div><strong>${confirmedDeductionCount(state)}/3</strong><span>deductions inked</span></div>`;
    this.el.notebookChains.innerHTML = '';
    for (const chain of chains) {
      const row = document.createElement('article');
      row.className = chain.done ? 'chain-row done' : 'chain-row';
      row.innerHTML = `<strong>${chain.chainNo}. ${escapeHtml(chain.chain)}</strong><p>${escapeHtml(chain.done ? chain.doneText : chain.text)}</p><span>${chain.done ? 'COMPLETE' : 'OPEN'}</span>`;
      this.el.notebookChains.appendChild(row);
    }
    this.el.notebookDeductions.innerHTML = '';
    for (const deduction of deductionStates(state)) {
      const card = document.createElement('article');
      card.className = `deduction-card${deduction.done ? ' done' : deduction.ready ? ' ready' : ''}`;
      const evidence = `${Math.min(deduction.found.length, deduction.needed)}/${deduction.needed} evidence`;
      card.innerHTML = `<strong>${deduction.chainNo}. ${escapeHtml(deduction.title)}</strong><p>${escapeHtml(deduction.done ? deduction.conclusion : deduction.ready ? 'The evidence agrees. Confirm the deduction to ink it into the rain ledger.' : `Needs ${escapeHtml(deduction.evidenceLabel)}.`)}</p><span>${deduction.done ? 'INKED' : evidence}</span>`;
      if (!deduction.done) {
        const button = document.createElement('button');
        button.type = 'button';
        button.disabled = !deduction.ready;
        button.textContent = deduction.ready ? 'Confirm deduction' : 'Evidence incomplete';
        button.addEventListener('click', () => this.onDeductionConfirm?.(deduction.id));
        card.appendChild(button);
      }
      this.el.notebookDeductions.appendChild(card);
    }
    this.el.notebookClues.innerHTML = '';
    for (const clue of state.notebook.slice().reverse()) {
      const item = document.createElement('li');
      item.innerHTML = `<span>${escapeHtml(clue.chain)}</span>${escapeHtml(clue.text)}`;
      this.el.notebookClues.appendChild(item);
    }
  }

  renderEnding(state) {
    if (!state.ended) {
      this.el.ending.classList.add('hidden');
      return;
    }
    this.el.ending.classList.remove('hidden');
    this.el.endingCopy.textContent = state.endingCopy;
    const minutes = state.stats.startedAt ? Math.max(1, Math.round((state.stats.endedAt - state.stats.startedAt) / 60000)) : 1;
    this.el.endingStats.innerHTML = `
      <span>${state.stats.hotspotsExamined} hotspots examined</span>
      <span>${state.stats.inventoryUses} inventory uses</span>
      <span>${state.stats.dialogueChoices} dialogue choices</span>
      <span>${scenesVisitedCount(state)} scenes crossed</span>
      <span>${state.stats.wrongSignals} failed signal tests</span>
      <span>${confirmedDeductionCount(state)}/3 deductions inked</span>
      <span>${minutes} minute${minutes === 1 ? '' : 's'} in the rain</span>`;
  }

  render(state, scene) {
    this.renderScenePlate(state, scene);
    this.renderObjective(state);
    this.renderContentMeter(state);
    this.renderInventory(state);
    this.renderMessage(state);
    this.renderDialogue(state);
    this.renderNotebook(state);
    this.renderEnding(state);
    this.renderSignal(state);
  }
}

export function knownItemOrder() {
  return ITEM_ORDER;
}

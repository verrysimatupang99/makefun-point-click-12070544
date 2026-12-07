import { itemDisplayName } from './content/items.js';
import { hotspotsFor, SCENES } from './content/scenes.js';
import { drawHotspotAffordances, drawSelectedItemCursor } from './render/feedback.js';
import { drawHotspotHalo, drawHotspotTag } from './render/paint.js';
import { drawLaras, drawNpc } from './render/people.js';
import { paintScene, paintWeather } from './render/scenes/index.js';
import { KostAudio } from './systems/audio.js';
import { confirmDeduction } from './systems/deductions.js';
import { chooseDialogue, closeDialogue, openDialogue } from './systems/dialogue.js';
import { cycleSignalPanel, interactHotspot, isInventoryPuzzleTarget, testSignalSequence, useItemOnHotspot } from './systems/interactions.js';
import { GameUi } from './ui/hud.js';
import {
  clamp,
  clearSave,
  freshState,
  hasSave,
  loadGame,
  normalizeState,
  noteSceneVisit,
  saveGame,
  say,
} from './state.js';

const LOGICAL_WIDTH = 1280;
const LOGICAL_HEIGHT = 720;
const WALK_SPEED = 430;

const canvas = document.querySelector('#scene-canvas');
const ctx = canvas.getContext('2d');

const elements = {
  sceneTitle: document.querySelector('#scene-title'),
  sceneSubtitle: document.querySelector('#scene-subtitle'),
  objectiveKicker: document.querySelector('#objective-kicker'),
  objectiveTitle: document.querySelector('#objective-title'),
  objectiveText: document.querySelector('#objective-text'),
  chainPips: document.querySelector('#chain-pips'),
  contentMeter: document.querySelector('#content-meter'),
  startCounts: document.querySelector('#start-counts'),
  inventory: document.querySelector('#inventory'),
  dialogue: document.querySelector('#dialogue'),
  dialoguePortrait: document.querySelector('#dialogue-portrait'),
  dialogueName: document.querySelector('#dialogue-name'),
  dialogueLine: document.querySelector('#dialogue-line'),
  dialogueMemory: document.querySelector('#dialogue-memory'),
  dialogueChoices: document.querySelector('#dialogue-choices'),
  notebook: document.querySelector('#notebook'),
  notebookStats: document.querySelector('#notebook-stats'),
  notebookChains: document.querySelector('#notebook-chains'),
  notebookDeductions: document.querySelector('#notebook-deductions'),
  notebookClues: document.querySelector('#notebook-clues'),
  notebookButton: document.querySelector('#notebook-button'),
  notebookClose: document.querySelector('#notebook-close'),
  soundButton: document.querySelector('#sound-button'),
  restartButton: document.querySelector('#restart-button'),
  toast: document.querySelector('#toast'),
  cursorLabel: document.querySelector('#cursor-label'),
  actionBadge: document.querySelector('#action-badge'),
  startScreen: document.querySelector('#start-screen'),
  newGame: document.querySelector('#new-game'),
  continueGame: document.querySelector('#continue-game'),
  ending: document.querySelector('#ending'),
  endingCopy: document.querySelector('#ending-copy'),
  endingStats: document.querySelector('#ending-stats'),
  playAgain: document.querySelector('#play-again'),
  linger: document.querySelector('#linger'),
};

let state = freshState();
let hoverHotspot = null;
let mouse = { x: 0, y: 0, cssX: 0, cssY: 0, inside: false };
let lastFrame = performance.now();
let sceneFade = 0;
let uiKey = '';
const particles = [];
const ripples = [];
const actionLinks = [];
let hotspotFocus = null;
let playerGesture = null;
const audio = new KostAudio();
const ui = new GameUi(elements);

const entryPositions = {
  porch: { default: 225, frontDoor: 642, porchDoor: 642, kitchenArch: 96 },
  kitchen: { default: 180, kitchenArch: 96, frontArch: 96, rearDoor: 1148, backDoor: 1148, stairsUp: 274, stairsDown: 274 },
  corridor: { default: 175, stairsUp: 165, stairsDown: 165, frontDoor: 620, door13: 650, roomDoor: 650, roofDoor: 1118, stairwell: 1118 },
  room13: { default: 180, door13: 180, roomDoor: 180 },
  alley: { default: 170, rearDoor: 445, backDoor: 445 },
  rooftop: { default: 190, roofDoor: 430, stairwell: 430 },
};

function logicalPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (LOGICAL_WIDTH / rect.width),
    y: (event.clientY - rect.top) * (LOGICAL_HEIGHT / rect.height),
    cssX: event.clientX - rect.left,
    cssY: event.clientY - rect.top,
  };
}

function hotspotList() {
  return hotspotsFor(state.scene, state);
}

function hitTest(x, y) {
  const list = hotspotList();
  for (let i = list.length - 1; i >= 0; i -= 1) {
    const hotspot = list[i];
    if (x >= hotspot.x && x <= hotspot.x + hotspot.w && y >= hotspot.y && y <= hotspot.y + hotspot.h) return hotspot;
  }
  return null;
}

function hotspotById(id) {
  return hotspotList().find((hotspot) => hotspot.id === id) ?? null;
}

function effect(type, x, y, color = '#ffd985') {
  const count = type === 'ending' ? 96 : type === 'power' ? 58 : type === 'wrong' ? 24 : 34;
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = type === 'wrong' ? 55 + Math.random() * 95 : 80 + Math.random() * 155;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (type === 'take' ? 70 : 30),
      life: 0.55 + Math.random() * 0.68,
      age: 0,
      size: type === 'ending' ? 2.4 : 1.4 + Math.random() * 2.2,
      color,
      gravity: type === 'power' || type === 'ending' ? 25 : 105,
    });
  }
}

function ripple(x, y, color = '#ffd985') {
  ripples.push({ x, y, age: 0, life: 0.48, color });
}

function triggerActionCue(hotspot, itemId = null) {
  const centerX = hotspot.x + hotspot.w / 2;
  const centerY = hotspot.y + hotspot.h / 2;
  const floorY = SCENES[state.scene]?.floorY ?? 585;
  const handX = state.player.x + (centerX >= state.player.x ? 25 : -25);
  const handY = floorY - 86;
  hotspotFocus = { hotspot, age: 0, life: itemId ? 1.62 : 0.82, itemId };
  playerGesture = { x: centerX, y: centerY, itemId, age: 0, life: itemId ? 1.28 : 0.58 };
  if (itemId) {
    actionLinks.push({
      x1: handX,
      y1: handY,
      x2: centerX,
      y2: centerY,
      age: 0,
      life: 1.58,
      itemId,
      hotspotId: hotspot.id,
      hotspotLabel: hotspot.label,
      color: itemId === 'coconutOil' ? '#ffe08d' : '#a6efd1',
    });
    if (actionLinks.length > 5) actionLinks.shift();
  }
}

function markDirty() {
  uiKey = '';
}

const hooks = {
  changeScene,
  effect,
  sound: (name) => audio.play(name),
  toast: (text, tone) => ui.showToast(text, tone),
  openDialogue(npc) {
    openDialogue(state, npc);
    audio.play('dialogue');
    markDirty();
  },
  openSignal() {
    ui.setSignalOpen(true);
    markDirty();
  },
  completeEnding(copy) {
    state.endingCopy = copy;
    say(state, 'The lantern rises. Across the wet roofs, another light answers.', 'chain');
    ui.setSignalOpen(false);
    markDirty();
  },
};

function selectInventoryItem(itemId) {
  if (!state.inventory.includes(itemId)) return;
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
  say(state, state.selectedItem
    ? `${itemDisplayName(itemId)} selected. Choose the hotspot it belongs with.`
    : `${itemDisplayName(itemId)} lowered.`, 'clue');
  audio.play('click');
  saveGame(state);
  markDirty();
}

function activateHotspot(hotspot) {
  if (!hotspot || state.ended) return;
  audio.ensure();
  const itemId = state.selectedItem;
  state.player.targetX = clamp(hotspot.walkX ?? hotspot.x + hotspot.w / 2, 42, 1238);
  state.player.facing = state.player.targetX >= state.player.x ? 1 : -1;
  state.player.walking = true;
  ripple(hotspot.x + hotspot.w / 2, hotspot.y + hotspot.h / 2, itemId ? '#9ce5c5' : '#ffd985');
  triggerActionCue(hotspot, itemId);
  if (itemId) {
    useItemOnHotspot(state, itemId, hotspot, hooks);
  } else if (hotspot.kind === 'exit') {
    const unlockedExit = !(hotspot.id === 'door13' && !state.flags.room13Unlocked) && !(hotspot.id === 'roofDoor' && !state.flags.roofUnlocked);
    if (unlockedExit) {
      say(state, `Go to ${hotspot.label}…`, 'clue');
      window.setTimeout(() => interactHotspot(state, hotspot, hooks), 180);
    } else {
      interactHotspot(state, hotspot, hooks);
    }
  } else {
    interactHotspot(state, hotspot, hooks);
  }
  saveGame(state);
  markDirty();
}

function activateHotspotById(id) {
  const hotspot = hotspotById(id);
  if (hotspot) activateHotspot(hotspot);
}

function useItemOnHotspotById(itemId, hotspotId) {
  if (!state.inventory.includes(itemId)) return false;
  const hotspot = hotspotById(hotspotId);
  if (!hotspot) return false;
  state.selectedItem = itemId;
  activateHotspot(hotspot);
  return true;
}

function walkTo(x) {
  if (state.ended) return;
  state.player.targetX = clamp(x, 42, 1238);
  state.player.facing = state.player.targetX >= state.player.x ? 1 : -1;
  state.player.walking = true;
  say(state, state.selectedItem ? `${itemDisplayName(state.selectedItem)} stays ready.` : 'Laras crosses through the wet light.', 'clue');
  audio.play('click');
  markDirty();
}

function changeScene(target, via = 'default') {
  if (!SCENES[target]) return;
  closeDialogue(state);
  ui.setSignalOpen(false);
  state.previousScene = state.scene;
  state.scene = target;
  const positions = entryPositions[target] ?? {};
  const x = positions[via] ?? positions.default ?? SCENES[target].entryX;
  state.player.x = x;
  state.player.targetX = x;
  state.player.pendingAction = null;
  state.player.walking = false;
  state.player.facing = x < LOGICAL_WIDTH / 2 ? 1 : -1;
  hoverHotspot = null;
  sceneFade = 1;
  noteSceneVisit(state, target);
  audio.play('click');
  say(state, `${SCENES[target].title}. ${SCENES[target].subtitle}.`, 'clue');
  saveGame(state);
  markDirty();
}

function beginNewGame() {
  clearSave();
  state = freshState();
  state.started = true;
  state.stats.startedAt = Date.now();
  elements.startScreen.classList.add('hidden');
  audio.ensure();
  say(state, 'The rain has already begun. Ibu Tien watches from the porch light; Room 13 waits upstairs.', 'chain');
  saveGame(state);
  markDirty();
}

function continueGame() {
  const loaded = loadGame();
  if (!loaded) {
    beginNewGame();
    return;
  }
  state = loaded;
  state.started = true;
  elements.startScreen.classList.add('hidden');
  audio.ensure();
  say(state, 'The night resumes where the rain left it.', 'chain');
  markDirty();
}

function restartGame() {
  ui.setSignalOpen(false);
  elements.notebook.classList.add('hidden');
  beginNewGame();
}

function updatePlayer(dt) {
  const dx = state.player.targetX - state.player.x;
  if (Math.abs(dx) > 2) {
    const step = Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
    state.player.x += step;
    state.player.step += dt;
    state.player.facing = step >= 0 ? 1 : -1;
    state.player.walking = true;
  } else {
    state.player.x = state.player.targetX;
    state.player.walking = false;
  }
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const particle = particles[i];
    particle.age += dt;
    particle.vy += particle.gravity * dt;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    if (particle.age >= particle.life) particles.splice(i, 1);
  }
  for (let i = ripples.length - 1; i >= 0; i -= 1) {
    ripples[i].age += dt;
    if (ripples[i].age >= ripples[i].life) ripples.splice(i, 1);
  }
  for (let i = actionLinks.length - 1; i >= 0; i -= 1) {
    actionLinks[i].age += dt;
    if (actionLinks[i].age >= actionLinks[i].life) actionLinks.splice(i, 1);
  }
  if (hotspotFocus) {
    hotspotFocus.age += dt;
    if (hotspotFocus.age >= hotspotFocus.life) hotspotFocus = null;
  }
  if (playerGesture) {
    playerGesture.age += dt;
    if (playerGesture.age >= playerGesture.life) playerGesture = null;
  }
}

function drawSpeechBubble() {
  if (!state.dialogue) return;
  const speaker = hotspotList().find((hotspot) => hotspot.kind === 'character' && hotspot.character === state.dialogue.npc);
  if (!speaker) return;
  const spoken = state.dialogue.line.split(/(?<=[.!?])\s+/)[0] ?? state.dialogue.line;
  const words = spoken.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (test.length > 38 && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
    if (lines.length === 3) break;
  }
  if (line && lines.length < 3) lines.push(line);
  const width = 236;
  const height = 30 + lines.length * 17;
  const x = clamp(speaker.x + speaker.w / 2 - width / 2, 18, LOGICAL_WIDTH - width - 18);
  const y = Math.max(104, speaker.y - height - 18);
  ctx.save();
  ctx.fillStyle = 'rgba(8,25,25,0.91)';
  ctx.strokeStyle = 'rgba(255,217,135,0.72)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 9);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(speaker.x + speaker.w / 2 - 8, y + height - 1);
  ctx.lineTo(speaker.x + speaker.w / 2 + 6, y + height - 1);
  ctx.lineTo(speaker.x + speaker.w / 2 - 2, y + height + 13);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe4a5';
  ctx.font = '700 10px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.dialogue.name.toUpperCase(), x + 12, y + 15);
  ctx.fillStyle = '#f1e8cf';
  ctx.font = '13px Georgia, serif';
  lines.forEach((text, index) => ctx.fillText(text, x + 12, y + 34 + index * 17));
  ctx.restore();
}

function drawParticles() {
  for (const particle of particles) {
    const alpha = Math.max(0, 1 - particle.age / particle.life);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * alpha + 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  for (const ring of ripples) {
    const t = ring.age / ring.life;
    ctx.save();
    ctx.globalAlpha = 1 - t;
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = 2 * (1 - t);
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, 10 + t * 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawActionCues(time) {
  if (hotspotFocus) {
    const alpha = Math.max(0, 1 - hotspotFocus.age / hotspotFocus.life);
    ctx.save();
    ctx.globalAlpha = 0.35 + alpha * 0.65;
    drawHotspotHalo(ctx, hotspotFocus.hotspot, time, hotspotFocus.itemId ? 'hover' : 'reveal');
    if (hotspotFocus.itemId) drawHotspotTag(ctx, hotspotFocus.hotspot, hotspotFocus.hotspot.x + hotspotFocus.hotspot.w / 2, hotspotFocus.hotspot.y - 8, true);
    ctx.restore();
  }

  for (const link of actionLinks) {
    const t = clamp(link.age / link.life, 0, 1);
    const alpha = Math.sin((1 - t) * Math.PI * 0.5);
    const floorY = SCENES[state.scene]?.floorY ?? 585;
    const x1 = state.player.x + (link.x2 >= state.player.x ? 25 : -25);
    const y1 = floorY - 86;
    const midX = (x1 + link.x2) / 2;
    const midY = Math.min(y1, link.y2) - 48;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineCap = 'round';
    ctx.setLineDash([12, 8]);
    ctx.lineDashOffset = -time * 90;
    ctx.strokeStyle = 'rgba(255,238,180,0.38)';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(midX, midY, link.x2, link.y2);
    ctx.stroke();
    ctx.strokeStyle = link.color;
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.setLineDash([]);

    const travel = Math.min(1, t * 1.45);
    const inv = 1 - travel;
    const px = inv * inv * x1 + 2 * inv * travel * midX + travel * travel * link.x2;
    const py = inv * inv * y1 + 2 * inv * travel * midY + travel * travel * link.y2;
    ctx.fillStyle = link.color;
    ctx.shadowColor = link.color;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    const label = itemDisplayName(link.itemId).toUpperCase();
    ctx.font = '800 11px Inter, system-ui, sans-serif';
    const width = ctx.measureText(label).width + 18;
    const lx = clamp(px - width / 2, 16, LOGICAL_WIDTH - width - 16);
    const ly = clamp(py - 42, 94, LOGICAL_HEIGHT - 170);
    ctx.fillStyle = 'rgba(7,24,25,0.9)';
    ctx.strokeStyle = link.color;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(lx, ly, width, 22, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff0c7';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, lx + width / 2, ly + 11.5);
    ctx.restore();
  }
}

function drawWorld(time) {
  ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  paintScene(ctx, state, time);

  const scene = SCENES[state.scene];
  for (const hotspot of hotspotList()) {
    if (hotspot.kind === 'character') {
      drawNpc(ctx, hotspot.character, hotspot.x + hotspot.w / 2, scene.floorY, time);
    }
  }

  drawLaras(ctx, state.player, scene.floorY, time, playerGesture);
  drawSpeechBubble();
  drawHotspotAffordances(ctx, state, hotspotList(), time, (hotspot) => Boolean(
    state.selectedItem && isInventoryPuzzleTarget(state.selectedItem, hotspot.id),
  ));

  const reveal = state.revealHotspots;
  if (reveal) {
    const scanOrdered = hotspotList()
      .map((hotspot) => ({
        hotspot,
        distance: Math.abs((hotspot.walkX ?? hotspot.x + hotspot.w / 2) - state.player.x) + (hotspot.kind === 'exit' ? 130 : 0),
      }))
      .sort((a, b) => a.distance - b.distance);
    scanOrdered.forEach(({ hotspot }, index) => {
      drawHotspotHalo(ctx, hotspot, time, 'reveal');
      if (index < 5) drawHotspotTag(ctx, hotspot, hotspot.x + hotspot.w / 2, hotspot.y - 4, false);
    });
  }
  if (hoverHotspot) {
    drawHotspotHalo(ctx, hoverHotspot, time, 'hover');
    drawHotspotTag(ctx, hoverHotspot, hoverHotspot.x + hoverHotspot.w / 2, hoverHotspot.y - 8, true);
  }

  drawActionCues(time);
  drawParticles();
  paintWeather(ctx, state, time);
  if (state.started && mouse.inside && !ui.signalOpen) drawSelectedItemCursor(ctx, state.selectedItem, mouse.x, mouse.y);

  if (sceneFade > 0) {
    ctx.save();
    ctx.globalAlpha = sceneFade;
    ctx.fillStyle = '#020c0d';
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.restore();
  }
}

function renderUiIfNeeded() {
  const key = JSON.stringify({
    scene: state.scene,
    inventory: state.inventory,
    selected: state.selectedItem,
    flags: state.flags,
    notebook: state.notebook,
    memory: state.memory,
    deductions: state.deductions,
    stats: state.stats,
    message: state.message,
    dialogue: state.dialogue,
    ended: state.ended,
    signalPanels: state.signalPanels,
    signalOpen: ui.signalOpen,
    sound: state.sound,
  });
  if (key === uiKey) return;
  uiKey = key;
  ui.render(state, SCENES[state.scene]);
  elements.soundButton.textContent = state.sound ? 'Rain sound on' : 'Rain sound off';
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  const time = now / 1000;
  updatePlayer(dt);
  updateParticles(dt);
  sceneFade = Math.max(0, sceneFade - dt * 1.8);
  drawWorld(time);
  renderUiIfNeeded();
  requestAnimationFrame(frame);
}

function updateHover(event) {
  const point = logicalPoint(event);
  mouse = { ...point, inside: true };
  hoverHotspot = hitTest(point.x, point.y);
  if (hoverHotspot) {
    let activeUse = null;
    for (let i = actionLinks.length - 1; i >= 0; i -= 1) {
      const link = actionLinks[i];
      if (link.hotspotId === hoverHotspot.id && link.age < link.life) {
        activeUse = link;
        break;
      }
    }
    const verb = state.selectedItem
      ? `Use ${itemDisplayName(state.selectedItem)} on ${hoverHotspot.label}`
      : activeUse
        ? `Use ${itemDisplayName(activeUse.itemId)} on ${activeUse.hotspotLabel}`
        : hoverHotspot.kind === 'exit'
          ? `Go to ${hoverHotspot.label}`
          : hoverHotspot.kind === 'character'
            ? `Talk to ${hoverHotspot.label}`
            : `Look at ${hoverHotspot.label}`;
    elements.cursorLabel.textContent = verb;
    elements.cursorLabel.classList.add('visible');
    elements.cursorLabel.style.left = `${point.cssX}px`;
    elements.cursorLabel.style.top = `${point.cssY}px`;
    canvas.style.cursor = state.selectedItem || activeUse ? 'copy' : hoverHotspot.kind === 'exit' ? 'pointer' : 'help';
  } else {
    elements.cursorLabel.classList.remove('visible');
    canvas.style.cursor = 'crosshair';
  }
}

canvas.addEventListener('mousemove', updateHover);
canvas.addEventListener('mouseleave', () => {
  mouse.inside = false;
  hoverHotspot = null;
  elements.cursorLabel.classList.remove('visible');
});
canvas.addEventListener('click', (event) => {
  if (!state.started || ui.signalOpen) return;
  audio.ensure();
  const point = logicalPoint(event);
  const hotspot = hitTest(point.x, point.y);
  if (hotspot) activateHotspot(hotspot);
  else walkTo(point.x);
});

canvas.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  if (state.selectedItem) {
    say(state, `${itemDisplayName(state.selectedItem)} lowered.`, 'clue');
    state.selectedItem = null;
    markDirty();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.repeat && event.key.toLowerCase() !== 'h') return;
  const key = event.key.toLowerCase();
  if (key === 'h') {
    state.revealHotspots = true;
    markDirty();
  } else if (key === 'j') {
    elements.notebook.classList.toggle('hidden');
    audio.play('click');
  } else if (key === 'escape') {
    if (ui.signalOpen) ui.setSignalOpen(false);
    else if (!elements.notebook.classList.contains('hidden')) elements.notebook.classList.add('hidden');
    else if (state.dialogue) closeDialogue(state);
    else if (state.selectedItem) {
      say(state, `${itemDisplayName(state.selectedItem)} lowered.`, 'clue');
      state.selectedItem = null;
    }
    markDirty();
  } else if (/^[1-9]$/.test(key)) {
    const itemId = state.inventory[Number(key) - 1];
    if (itemId) selectInventoryItem(itemId);
  } else if (key === '0') {
    const itemId = state.inventory[9];
    if (itemId) selectInventoryItem(itemId);
  } else if ((key === 'enter' || key === ' ') && hoverHotspot) {
    activateHotspot(hoverHotspot);
  }
});

window.addEventListener('keyup', (event) => {
  if (event.key.toLowerCase() === 'h') {
    state.revealHotspots = false;
    markDirty();
  }
});

ui.onInventorySelect = selectInventoryItem;
ui.onDeductionConfirm = (deductionId) => {
  confirmDeduction(state, deductionId, hooks);
  saveGame(state);
  markDirty();
};
ui.onDialogueChoice = (choiceId) => {
  chooseDialogue(state, choiceId, hooks);
  saveGame(state);
  markDirty();
};
ui.onSignalCycle = (index) => {
  cycleSignalPanel(state, index);
  audio.play('click');
  saveGame(state);
  markDirty();
};
ui.onSignalTest = () => {
  const solved = testSignalSequence(state, hooks);
  saveGame(state);
  markDirty();
  if (!solved) ui.showToast('Signal test failed — adjust the panel colors and raise it again.', 'warning');
};

elements.newGame.addEventListener('click', beginNewGame);
elements.continueGame.addEventListener('click', continueGame);
elements.restartButton.addEventListener('click', restartGame);
elements.notebookButton.addEventListener('click', () => {
  elements.notebook.classList.toggle('hidden');
  audio.play('click');
  markDirty();
});
elements.notebookClose.addEventListener('click', () => elements.notebook.classList.add('hidden'));
elements.soundButton.addEventListener('click', () => {
  state.sound = !state.sound;
  audio.setEnabled(state.sound);
  saveGame(state);
  markDirty();
});
elements.playAgain.addEventListener('click', restartGame);
elements.linger.addEventListener('click', () => {
  elements.ending.classList.add('hidden');
  state.ended = false;
  say(state, 'The lantern keeps burning. You can walk the ending night as long as you like.', 'chain');
  markDirty();
});

if (!hasSave()) elements.continueGame.disabled = true;
normalizeState(state);
ui.render(state, SCENES[state.scene]);
requestAnimationFrame(frame);

window.kostGame = {
  startNew: beginNewGame,
  continueGame,
  state: () => state,
  scene: () => state.scene,
  clickHotspot: activateHotspotById,
  useItem: useItemOnHotspotById,
  chooseDialogue: (choiceId) => {
    const result = chooseDialogue(state, choiceId, hooks);
    saveGame(state);
    markDirty();
    return result;
  },
  confirmDeduction: (deductionId) => {
    const result = confirmDeduction(state, deductionId, hooks);
    saveGame(state);
    markDirty();
    return result;
  },
  reveal(value) {
    state.revealHotspots = Boolean(value);
    markDirty();
  },
  openNotebook() {
    elements.notebook.classList.remove('hidden');
  },
  closeNotebook() {
    elements.notebook.classList.add('hidden');
  },
  openSignal() {
    ui.setSignalOpen(true);
    markDirty();
  },
  cycleSignal(index) {
    cycleSignalPanel(state, index);
    markDirty();
  },
  testSignal() {
    const result = testSignalSequence(state, hooks);
    markDirty();
    return result;
  },
  warp(sceneId, x = null) {
    changeScene(sceneId);
    if (x !== null) {
      state.player.x = x;
      state.player.targetX = x;
    }
  },
};

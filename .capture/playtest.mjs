import { withBrowser, sleep } from './cdp.mjs';

const url = 'http://127.0.0.1:8734/';
const delay = 160;

async function snap(cdp, label) {
  const value = await cdp.evaluate(`(() => { const s = window.kostGame.state(); return { scene:s.scene, inventory:s.inventory, flags:s.flags, message:s.message.text, dialogue:s.dialogue?.line ?? null, ended:s.ended, signal:s.signalPanels, stats:s.stats }; })()`);
  console.log(label, JSON.stringify({ scene: value.scene, inventory: value.inventory, ended: value.ended, signal: value.signal, uses: value.stats.inventoryUses, message: value.message.slice(0, 90) }));
  return value;
}

async function click(cdp, id, label = id, wait = delay) {
  await cdp.evaluate(`window.kostGame.clickHotspot(${JSON.stringify(id)})`);
  await sleep(wait);
  return snap(cdp, `click ${label}`);
}
async function use(cdp, item, target, label = `${item}->${target}`, wait = delay) {
  const ok = await cdp.evaluate(`window.kostGame.useItem(${JSON.stringify(item)}, ${JSON.stringify(target)})`);
  await sleep(wait);
  const value = await snap(cdp, `use ${label}`);
  if (!ok) console.log('  !! use command target unavailable');
  return value;
}
async function choose(cdp, id, wait = delay) {
  const ok = await cdp.evaluate(`window.kostGame.chooseDialogue(${JSON.stringify(id)})`);
  await sleep(wait);
  const value = await snap(cdp, `choose ${id}`);
  if (!ok) console.log('  !! dialogue choice unavailable');
  return value;
}

await withBrowser(async (cdp) => {
  await cdp.navigate(url);
  await sleep(500);
  await cdp.evaluate('localStorage.clear(); window.kostGame.startNew()');
  await sleep(300);
  await click(cdp, 'jasminePlanter');
  await click(cdp, 'frontDoor', 'frontDoor', 430);
  await click(cdp, 'laundryLine');
  await click(cdp, 'stairsDown', 'stairsDown', 430);
  await click(cdp, 'spiceCabinet');
  await click(cdp, 'icebox');
  await click(cdp, 'frontArch', 'frontArch', 430);
  await use(cdp, 'bentWire', 'stormDrain');
  await click(cdp, 'frontDoor', 'frontDoor', 430);
  await use(cdp, 'key13', 'door13', 'key13->door13', 430);
  await click(cdp, 'wardrobeMirror');
  await use(cdp, 'mirrorShard', 'barredWindow');
  await click(cdp, 'looseTile');
  await click(cdp, 'roomDoor', 'roomDoor', 430);
  await use(cdp, 'ceramicFuse', 'fuseBox');
  await click(cdp, 'door13', 'door13', 430);
  await use(cdp, 'cassetteTape', 'tapeDeck');
  await click(cdp, 'roomDoor', 'roomDoor', 430);
  await click(cdp, 'stairsDown', 'stairsDown', 430);
  await click(cdp, 'rearDoor', 'rearDoor', 430);
  await use(cdp, 'coconutOil', 'wedangCart');
  await click(cdp, 'damasAlley');
  await choose(cdp, 'askCrank');
  await choose(cdp, 'giveRoofKey');
  await choose(cdp, 'leave');
  await click(cdp, 'wedangCart');
  await click(cdp, 'cartLamp');
  await click(cdp, 'crateStack');
  await use(cdp, 'bambooPole', 'bananaTree');
  await click(cdp, 'backDoor', 'backDoor', 430);
  await click(cdp, 'stairsUp', 'stairsUp', 430);
  await use(cdp, 'roofKey', 'roofDoor', 'roofKey->roofDoor', 430);
  await use(cdp, 'cartCrank', 'roofWinch');
  await use(cdp, 'redLens', 'signalLantern');
  await use(cdp, 'clearLens', 'signalLantern');
  await use(cdp, 'cottonThread', 'signalLantern');
  await click(cdp, 'signalLantern');
  await cdp.evaluate('window.kostGame.cycleSignal(0); window.kostGame.cycleSignal(1); window.kostGame.cycleSignal(1); window.kostGame.cycleSignal(2)');
  await sleep(150);
  const solved = await cdp.evaluate('window.kostGame.testSignal()');
  await sleep(800);
  const end = await snap(cdp, 'ending');
  console.log('SOLVED', solved, 'ENDED', end.ended, 'FLAGS', Object.keys(end.flags).filter((k) => end.flags[k]).sort().join(','));
  await cdp.screenshot('.capture/playtest-end.jpg', 'jpeg', 88);
});

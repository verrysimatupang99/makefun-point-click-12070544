import { withBrowser, sleep } from './cdp.mjs';

const url = 'http://127.0.0.1:8734/';
const quick = 105;

async function click(cdp, id, wait = quick) {
  await cdp.evaluate(`window.kostGame.clickHotspot(${JSON.stringify(id)})`);
  await sleep(wait);
}
async function use(cdp, item, target, wait = quick) {
  const ok = await cdp.evaluate(`window.kostGame.useItem(${JSON.stringify(item)}, ${JSON.stringify(target)})`);
  if (!ok) throw new Error(`use target unavailable: ${item} on ${target} in ${await cdp.evaluate('window.kostGame.scene()')}`);
  await sleep(wait);
}
async function choose(cdp, id, wait = quick) {
  const ok = await cdp.evaluate(`window.kostGame.chooseDialogue(${JSON.stringify(id)})`);
  if (!ok) throw new Error(`dialogue choice unavailable: ${id}`);
  await sleep(wait);
}
async function hover(cdp, x, y) {
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'none' });
  await sleep(80);
}
async function shot(cdp, name) {
  await cdp.screenshot(`screenshots/${name}`, 'jpeg', 88);
  console.log('captured', name);
}
async function assertScene(cdp, scene) {
  const actual = await cdp.evaluate('window.kostGame.scene()');
  if (actual !== scene) throw new Error(`expected ${scene}, got ${actual}`);
}

await withBrowser(async (cdp) => {
  await cdp.navigate(url);
  await sleep(500);
  await cdp.evaluate('localStorage.clear(); window.kostGame.startNew()');
  await sleep(260);

  await click(cdp, 'jasminePlanter');
  await click(cdp, 'frontDoor', 360);
  await click(cdp, 'laundryLine');
  await click(cdp, 'stairsDown', 360);
  await click(cdp, 'spiceCabinet');
  await click(cdp, 'icebox');
  await click(cdp, 'frontArch', 360);
  await use(cdp, 'bentWire', 'stormDrain');
  await click(cdp, 'frontDoor', 360);
  await use(cdp, 'key13', 'door13', 360);
  await assertScene(cdp, 'room13');
  await click(cdp, 'wardrobeMirror');
  await use(cdp, 'mirrorShard', 'barredWindow');
  await click(cdp, 'looseTile');
  await click(cdp, 'roomDoor', 360);
  await use(cdp, 'ceramicFuse', 'fuseBox');
  await click(cdp, 'door13', 360);
  await assertScene(cdp, 'room13');

  await hover(cdp, 802, 428);
  await cdp.evaluate('window.kostGame.reveal(true)');
  await sleep(180);
  await shot(cdp, '2-room13.jpg');
  await cdp.evaluate('window.kostGame.reveal(false)');

  await use(cdp, 'cassetteTape', 'tapeDeck');
  await click(cdp, 'roomDoor', 340);
  await click(cdp, 'stairsDown', 340);
  await click(cdp, 'rearDoor', 340);
  await assertScene(cdp, 'alley');
  await click(cdp, 'chalkWall', 560);
  await click(cdp, 'crateStack', 4200);
  await click(cdp, 'damasAlley', 140);
  await choose(cdp, 'playTapeFact');
  const deduced = await cdp.evaluate('window.kostGame.confirmDeduction(\'heartbeat-signal\')');
  if (!deduced) throw new Error('heartbeat deduction was not ready');
  await cdp.evaluate('window.kostGame.reveal(true)');
  await use(cdp, 'coconutOil', 'wedangCart', 720);
  await hover(cdp, 874, 468);
  await shot(cdp, '1-cover.jpg');
  await cdp.evaluate('window.kostGame.reveal(false)');

  await choose(cdp, 'askCrank');
  await choose(cdp, 'giveRoofKey');
  await choose(cdp, 'leave');
  await click(cdp, 'wedangCart');
  await click(cdp, 'cartLamp');
  await click(cdp, 'crateStack');
  await use(cdp, 'bambooPole', 'bananaTree');
  await click(cdp, 'backDoor', 340);
  await click(cdp, 'stairsUp', 340);
  await use(cdp, 'roofKey', 'roofDoor', 360);
  await assertScene(cdp, 'rooftop');
  await use(cdp, 'cartCrank', 'roofWinch');
  await use(cdp, 'redLens', 'signalLantern');
  await use(cdp, 'clearLens', 'signalLantern');
  await use(cdp, 'cottonThread', 'signalLantern');
  await click(cdp, 'signalLantern', 250);
  await cdp.evaluate('window.kostGame.cycleSignal(0); window.kostGame.cycleSignal(1); window.kostGame.cycleSignal(1); window.kostGame.cycleSignal(2)');
  await sleep(180);
  await shot(cdp, '3-signal.jpg');

  await sleep(100);
  const solved = await cdp.evaluate('window.kostGame.testSignal()');
  if (!solved) throw new Error('signal sequence did not solve');
  await sleep(900);
  await shot(cdp, '4-ending.jpg');
  console.log('final state', await cdp.evaluate('JSON.stringify({scene:window.kostGame.scene(),ended:window.kostGame.state().ended,uses:window.kostGame.state().stats.inventoryUses,clues:window.kostGame.state().notebook.length})'));
});

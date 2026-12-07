import { withBrowser, sleep } from './cdp.mjs';

const url = process.argv[2] ?? 'http://127.0.0.1:8734/';
const out = process.argv[3] ?? '.capture/peek.jpg';
const script = process.argv[4] ?? 'localStorage.clear(); window.kostGame.startNew()';

await withBrowser(async (cdp) => {
  await cdp.navigate(url);
  await sleep(600);
  await cdp.evaluate(script);
  await sleep(700);
  await cdp.screenshot(out, 'jpeg', 88);
  console.log(out, await cdp.evaluate('JSON.stringify({scene:window.kostGame.scene(),started:window.kostGame.state().started})'));
});

import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const CHROME = '/root/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome';
const PORT = 9227;

export async function sleep(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function launchBrowser(width = 1280, height = 720) {
  const chrome = spawn(CHROME, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    `--remote-debugging-port=${PORT}`,
    `--window-size=${width},${height}`,
    `--user-data-dir=/tmp/kost-cdp-profile-${process.pid}`,
    'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  chrome.stderr.on('data', () => {});
  for (let i = 0; i < 80; i += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const pages = await response.json();
      if (pages.length) return { chrome, wsUrl: pages[0].webSocketDebuggerUrl };
    } catch {
    }
    await sleep(100);
  }
  chrome.kill();
  throw new Error('Chrome remote debugging did not become ready');
}

export class Cdp {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.id && this.pending.has(message.id)) {
        const { resolve, reject } = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message.result);
      } else if (message.method) {
        this.events.push(message);
      }
    });
  }

  async open() {
    await this.ready;
  }

  send(method, params = {}) {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
  }

  async evaluate(expression, awaitPromise = false) {
    const result = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise,
      returnByValue: true,
      userGesture: true,
    });
    if (result.exceptionDetails) {
      throw new Error(`Browser evaluation failed: ${JSON.stringify(result.exceptionDetails)}`);
    }
    return result.result?.value;
  }

  async navigate(url) {
    await this.send('Page.enable');
    await this.send('Runtime.enable');
    await this.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
    await this.send('Page.navigate', { url });
    for (let i = 0; i < 80; i += 1) {
      const ready = await this.evaluate('document.readyState').catch(() => 'loading');
      if (ready === 'complete') return;
      await sleep(100);
    }
    throw new Error('page did not finish loading');
  }

  async screenshot(path, format = 'jpeg', quality = 88) {
    const result = await this.send('Page.captureScreenshot', { format, quality, captureBeyondViewport: false });
    mkdirSync(path.split('/').slice(0, -1).join('/') || '.', { recursive: true });
    writeFileSync(path, Buffer.from(result.data, 'base64'));
  }

  close() {
    this.ws.close();
  }
}

export async function withBrowser(fn) {
  const { chrome, wsUrl } = await launchBrowser();
  const cdp = new Cdp(wsUrl);
  await cdp.open();
  try {
    await fn(cdp);
  } finally {
    cdp.close();
    chrome.kill();
  }
}

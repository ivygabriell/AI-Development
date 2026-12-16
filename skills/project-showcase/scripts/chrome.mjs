// Conversa com o Chrome headless pelo protocolo CDP, sem dependências (Node 22+).
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CANDIDATES = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean);

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const toUrl = (s) => (/^(https?|file|data):/.test(s) ? s : pathToFileURL(resolve(s)).href);
export const isLocal = (u) => /^(file|data):/.test(u) || /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])([:/]|$)/.test(u);

/** Lê `--chave valor` e `--chave` da linha de comando. */
export function args(argv, flags = []) {
  const pos = [], opt = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) { pos.push(argv[i]); continue; }
    const k = argv[i].slice(2);
    opt[k] = flags.includes(k) ? true : argv[++i];
    if (opt[k] === undefined) throw new Error(`--${k} precisa de um valor`);
  }
  return { pos, opt };
}

export function size(s, name = '--size') {
  const m = /^(\d+)x(\d+)$/.exec(s);
  if (!m) throw new Error(`${name} deve ser LARGURAxALTURA, por exemplo 1280x720`);
  return { width: +m[1], height: +m[2] };
}

/** `scale` é a densidade real do Chrome: emulada por CDP, ela desloca os cliques depois de captura ou navegação. */
export async function open(scale = 2) {
  const bin = CANDIDATES.find((p) => existsSync(p));
  if (!bin) throw new Error('Chrome não encontrado. Aponte a variável CHROME para o executável.');
  const dir = mkdtempSync(join(tmpdir(), 'showcase-'));
  const proc = spawn(bin, ['--headless=new', `--force-device-scale-factor=${scale}`, '--remote-debugging-port=0', `--user-data-dir=${dir}`,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--disable-extensions',
    '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  const exited = new Promise((r) => proc.once('exit', r));
  const kill = () => proc.kill();
  process.once('exit', kill); // interrompido no meio, não deixa Chrome aberto
  for (const s of ['SIGINT', 'SIGTERM']) process.once(s, () => { kill(); process.exit(130); });
  const close = async () => {
    proc.kill();
    await Promise.race([exited, sleep(3000)]);
    try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* o sistema limpa */ }
  };
  try {
    const portFile = join(dir, 'DevToolsActivePort');
    for (let i = 0; i < 150 && !existsSync(portFile); i++) await sleep(100);
    await sleep(100);
    const port = readFileSync(portFile, 'utf8').split('\n')[0];
    const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = () => j(new Error('CDP não conectou')); });
    let id = 0;
    const pending = new Map(), handlers = new Map();
    ws.onmessage = ({ data }) => {
      const m = JSON.parse(data);
      if (m.id) {
        const p = pending.get(m.id); pending.delete(m.id);
        m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
      } else for (const h of handlers.get(m.method) ?? []) h(m.params);
    };
    const send = (method, params = {}, ms = 30000) => new Promise((res, rej) => {
      const t = setTimeout(() => { pending.delete(n); rej(new Error(`o Chrome não respondeu a ${method} em ${ms / 1000} s`)); }, ms), n = ++id;
      pending.set(n, { resolve: (v) => { clearTimeout(t); res(v); }, reject: (e) => { clearTimeout(t); rej(e); } });
      ws.send(JSON.stringify({ id, method, params }));
    });
    const on = (method, h) => handlers.set(method, [...(handlers.get(method) ?? []), h]);
    const evaluate = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    const waitFor = async (selector, ms = 15000) => {
      const end = Date.now() + ms;
      while (Date.now() < end) {
        if (await evaluate(`!!document.querySelector(${JSON.stringify(selector)})`)) return;
        await sleep(80);
      }
      throw new Error(`não apareceu na página: ${selector}`);
    };
    const theme = (t) => send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: t }] });
    const viewport = ({ width, height }) =>
      send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 0, mobile: false });
    const settle = () => evaluate(`document.fonts.ready.then(() => Promise.all([...document.images].map(i =>
      i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })))).then(() => new Promise(r =>
      requestAnimationFrame(() => requestAnimationFrame(() => r(1)))))`);
    const goto = async (url) => {
      const loaded = new Promise((r) => on('Page.loadEventFired', r));
      const r = await send('Page.navigate', { url });
      if (r.errorText) throw new Error(`não abriu ${url}: ${r.errorText}`);
      await Promise.race([loaded, sleep(20000)]);
      await settle();
      const broken = await evaluate(`[...document.images].filter(i => !i.naturalWidth).map(i => i.src)`);
      if (broken.length) throw new Error(`imagem que não carregou: ${broken.join(', ')}`);
    };
    await send('Page.enable'); await send('Runtime.enable');
    return { send, on, evaluate, waitFor, theme, viewport, goto, settle, close };
  } catch (e) { await close(); throw e; }
}

/** Roda a tarefa, sempre fecha o Chrome e termina com erro legível. */
export async function run(main) {
  try { await main(); } catch (e) { console.error(`erro: ${e.message}`); process.exitCode = 1; }
}

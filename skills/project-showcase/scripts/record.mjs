// Roteiro JSON -> MP4, GIF e quadro parado (poster), com cursor e legenda visíveis.
// uso: node record.mjs <roteiro.json> <saida-sem-extensao> [--only gif|mp4] [--allow-remote]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { args, isLocal, open, run, size, sleep, toUrl } from './chrome.mjs';

const overlay = (o) => `(() => {
  if (window.__show) return;
  const cur = document.createElement('div'), cap = document.createElement('div');
  cur.setAttribute('aria-hidden', 'true'); cap.setAttribute('aria-hidden', 'true');
  cur.style.cssText = 'position:fixed;left:0;top:0;width:38px;height:38px;z-index:2147483647;pointer-events:none;transform:translate(-60px,-60px);filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))';
  cur.innerHTML = '<svg viewBox="0 0 24 24" width="38" height="38"><path d="M5 3l14 8.2-6.3 1.4L9.4 19z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  cap.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483646;pointer-events:none;max-width:80%;padding:10px 18px;opacity:0;transition:opacity .2s;font-size:20px;line-height:1.35;font-weight:600;text-align:center;box-sizing:border-box;border-radius:' + ${JSON.stringify(o.radius)} + ';background:' + ${JSON.stringify(o.bg)} + ';color:' + ${JSON.stringify(o.fg)} + ';font-family:' + ${JSON.stringify(o.font)};
  document.documentElement.append(cur, cap);
  let x = -60, y = -60;
  window.__show = {
    caption(t) { if (t) cap.textContent = t; cap.style.opacity = t ? 1 : 0; },
    place(a, b) { x = a; y = b; cur.style.transform = 'translate(' + (a - 8) + 'px,' + (b - 5) + 'px)'; },
    move(a, b, ms) { if (x < 0) { x = innerWidth / 2; y = innerHeight * .8; } const x0 = x, y0 = y, t0 = performance.now();
      return new Promise(r => { const f = n => { const p = Math.min(1, (n - t0) / ms), e = p < .5 ? 2*p*p : 1 - (2 - 2*p) ** 2 / 2;
        this.place(x0 + (a - x0) * e, y0 + (b - y0) * e); p < 1 ? requestAnimationFrame(f) : r([a, b]); }; requestAnimationFrame(f); }); },
    ring() { const d = document.createElement('div');
      d.style.cssText = 'position:fixed;left:' + (x - 20) + 'px;top:' + (y - 20) + 'px;width:40px;height:40px;border-radius:50%;box-sizing:border-box;border:3px solid ' + ${JSON.stringify(o.ring)} + ';z-index:2147483645;pointer-events:none';
      document.documentElement.append(d);
      d.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(1.3)', opacity: 0 }], { duration: 450 }).onfinish = () => d.remove(); },
  };
})()`;

run(async () => {
  const { pos: [file, out], opt } = args(process.argv.slice(2), ['allow-remote']);
  if (!file || !out) throw new Error('uso: node record.mjs <roteiro.json> <saida-sem-extensao>');
  const s = JSON.parse(readFileSync(file, 'utf8')), here = dirname(resolve(file));
  const url = (u) => (/^(https?|file):/.test(u) ? u : toUrl(resolve(here, u)));
  const guard = (u) => {
    if (!isLocal(u) && !opt['allow-remote']) throw new Error(`${u} não é local. Grave o projeto rodando aqui, ou use --allow-remote com o aval da pessoa.`);
    return u;
  };
  const idFile = join(here, s.identity ?? 'identity.json');
  const id = existsSync(idFile) ? JSON.parse(readFileSync(idFile, 'utf8')) : null;
  if (!id) console.warn('aviso: sem identity.json ao lado do roteiro; legenda em preto e branco');
  const skin = (s.theme === 'dark' && id?.dark) || id?.colors;
  const o = overlay({ bg: skin?.ink ?? '#111111', fg: skin?.bg ?? '#ffffff', ring: skin?.accent ?? '#111111', font: id?.fonts.body ?? 'system-ui', radius: id?.radius ?? '6px' });
  const vp = size(s.size ?? '1280x720', 'size'), frames = [], tmp = mkdtempSync(join(tmpdir(), 'showcase-rec-')), c = await open();
  const js = JSON.stringify;
  try {
    await c.viewport(vp);
    await c.theme(s.theme ?? 'light');
    await c.send('Page.addScriptToEvaluateOnNewDocument', { source: `addEventListener('DOMContentLoaded', () => ${o})` });
    await c.goto(guard(url(s.url)));
    if (s.waitFor) await c.waitFor(s.waitFor);
    await c.evaluate(o);

    // Captura em laço: cada quadro leva a hora real, então o tempo do vídeo é o da tela.
    let on = true, posterAt = null, fail = null, lost = 0, turn = Promise.resolve();
    // Captura, mouse e troca de página se revezam: trocar de página no meio de uma captura deixa o Chrome sem responder.
    const alone = (fn) => { const r = turn.then(fn); turn = r.catch(() => {}); return r; };
    const mouse = (p, ...types) => alone(async () => {
      for (const type of types) await c.send('Input.dispatchMouseEvent', { type, ...p, ...(type !== 'mouseMoved' && { button: 'left', clickCount: 1 }) });
    });
    const loop = (async () => {
      while (on) {
        const t = performance.now();
        try {
          const { data } = await alone(() => c.send('Page.captureScreenshot', { format: 'jpeg', quality: 92, optimizeForSpeed: true }, 2000));
          const f = join(tmp, `${String(frames.length).padStart(5, '0')}.jpg`);
          writeFileSync(f, Buffer.from(data, 'base64')); frames.push({ f, t }); lost = 0;
        } catch (e) { if (++lost > 4) { fail = e; return; } } // trocar de página descarta a captura em curso
        await sleep(Math.max(0, 33 - (performance.now() - t)));
      }
    })();

    const point = async (sel) => {
      await c.waitFor(sel);
      await c.evaluate(`document.querySelector(${js(sel)}).scrollIntoView({ block: 'nearest', behavior: 'smooth' })`);
      await sleep(250);
      const [x, y] = await c.evaluate(`(() => { const r = document.querySelector(${js(sel)}).getBoundingClientRect();
        const x = r.x + r.width / 2, y = r.y + r.height / 2;
        return window.__show.move(x, y, 550); })()`);
      return { x, y };
    };
    const click = async (sel) => {
      const p = await point(sel);
      await c.evaluate('window.__show.ring()');
      await mouse(p, 'mouseMoved', 'mousePressed', 'mouseReleased');
      await sleep(350);
      await c.evaluate(o); // o clique pode ter trocado de página
    };
    const KEYS = { Enter: 13, Escape: 27, Tab: 9, ArrowDown: 40, ArrowUp: 38, ArrowLeft: 37, ArrowRight: 39 };
    const act = {
      caption: (v) => c.evaluate(`window.__show.caption(${js(v)})`),
      wait: (v) => sleep(v),
      waitFor: (v) => c.waitFor(v),
      hover: async (v) => { await mouse(await point(v), 'mouseMoved'); },
      click,
      type: async ({ into, text }) => { if (into) await click(into); for (const ch of text) { await c.send('Input.insertText', { text: ch }); await sleep(55); } },
      press: async (v) => {
        if (!KEYS[v]) throw new Error(`press aceita ${Object.keys(KEYS).join(', ')}`);
        const k = { key: v, code: v, windowsVirtualKeyCode: KEYS[v], ...(v === 'Enter' && { text: '\r' }) };
        await c.send('Input.dispatchKeyEvent', { type: 'keyDown', ...k }); await c.send('Input.dispatchKeyEvent', { type: 'keyUp', ...k }); await sleep(200);
      },
      scroll: async (v) => { await c.evaluate(`window.scrollBy({ top: ${+v}, behavior: 'smooth' })`); await sleep(700); },
      goto: async (v) => { const u = guard(url(v)); await alone(() => c.goto(u)); await c.evaluate(o); },
      poster: async () => { posterAt = frames.length; await sleep(150); },
    };
    for (const [i, step] of s.steps.entries()) {
      for (const [k, v] of Object.entries(step)) {
        if (!act[k]) throw new Error(`passo ${i + 1}: "${k}" não existe. Use ${Object.keys(act).join(', ')}`);
        try { await act[k](v); } catch (e) { throw new Error(`passo ${i + 1} (${k}): ${e.message}`); }
      }
      if (fail) throw fail;
    }
    on = false; await loop;
    if (fail) throw fail;

    const list = frames.map(({ f, t }, i) => `file '${f}'\nduration ${(((frames[i + 1]?.t ?? t + 40) - t) / 1000).toFixed(4)}`).join('\n');
    writeFileSync(join(tmp, 'list.txt'), `${list}\nfile '${frames.at(-1).f}'\n`);
    mkdirSync(dirname(resolve(out)), { recursive: true });
    const ff = (...a) => execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', join(tmp, 'list.txt'), ...a]);
    const g = { width: 960, fps: 12, colors: 128, ...s.gif }, made = [];
    if (opt.only !== 'gif') { ff('-vf', 'fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2:out_range=tv,format=yuv420p', '-color_range', 'tv', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-movflags', '+faststart', '-an', `${out}.mp4`); made.push(`${out}.mp4`); }
    if (opt.only !== 'mp4') { ff('-vf', `fps=${g.fps},scale=${g.width}:-2:flags=lanczos,split[a][b];[a]palettegen=max_colors=${g.colors}:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`, '-loop', '0', `${out}.gif`); made.push(`${out}.gif`); }
    const still = frames[Math.min(posterAt ?? frames.length - 1, frames.length - 1)].f;
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', still, `${out}-poster.png`]); made.push(`${out}-poster.png`);
    const secs = (frames.at(-1).t - frames[0].t) / 1000;
    console.log(`${secs.toFixed(1)} s, ${frames.length} quadros (${(frames.length / secs).toFixed(0)} por segundo)`);
    for (const f of made) {
      const mb = statSync(f).size / 1e6;
      console.log(`${f}  ${mb.toFixed(2)} MB${f.endsWith('.gif') && mb > 5 ? '  <- pesado: encurte, reduza gif.width ou gif.fps' : ''}`);
    }
    if (opt.only !== 'mp4' && secs > 15) console.warn('aviso: GIF com mais de 15 s; divida a cena ou fique só com o vídeo');
  } finally { await c.close(); rmSync(tmp, { recursive: true, force: true }); }
});

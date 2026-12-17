// Página ou arquivo HTML -> PNG em 2x.
// uso: node shot.mjs <url|arquivo.html> <saida.png> [--size 1280x640] [--theme light|dark|both] [--selector CSS] [--wait CSS] [--full] [--scale 2]
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { args, open, run, size, toUrl } from './chrome.mjs';

run(async () => {
  const { pos: [src, out], opt } = args(process.argv.slice(2), ['full']);
  if (!src || !out?.endsWith('.png')) throw new Error('uso: node shot.mjs <url|arquivo.html> <saida.png> [opções]');
  const themes = opt.theme === 'both' ? ['light', 'dark'] : [opt.theme ?? 'light'];
  const vp = size(opt.size ?? '1280x640'), c = await open(+(opt.scale ?? 2));
  try {
    await c.viewport(vp);
    for (const t of themes) {
      await c.theme(t);
      await c.goto(toUrl(src));
      if (opt.wait) { await c.waitFor(opt.wait); await c.settle(); }
      let clip;
      if (opt.selector) {
        await c.waitFor(opt.selector);
        clip = await c.evaluate(`(() => { const r = document.querySelector(${JSON.stringify(opt.selector)}).getBoundingClientRect();
          return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height, scale: 1 }; })()`);
      } else if (opt.full) {
        const { cssContentSize: s } = await c.send('Page.getLayoutMetrics');
        clip = { x: 0, y: 0, width: s.width, height: s.height, scale: 1 };
      } else {
        const over = await c.evaluate(`[document.documentElement.scrollWidth, document.documentElement.scrollHeight]`);
        if (src.endsWith('.html') && (over[0] > vp.width || over[1] > vp.height))
          console.warn(`aviso: o conteúdo (${over.join('x')}) passa de ${vp.width}x${vp.height} e foi cortado`);
      }
      const { data } = await c.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!clip, ...(clip && { clip }) });
      const file = opt.theme === 'both' ? out.replace(/\.png$/, `-${t}.png`) : out;
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, Buffer.from(data, 'base64'));
      console.log(file);
    }
  } finally { await c.close(); }
});

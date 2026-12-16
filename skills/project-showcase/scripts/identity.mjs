// identity.json -> identity.css, recusando identidade incompleta ou ilegível.
// uso: node identity.mjs docs/assets/src/identity.json
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { run } from './chrome.mjs';

const NEED = ['bg', 'surface', 'ink', 'muted', 'line', 'accent', 'onAccent'];
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

run(async () => {
  const file = process.argv[2];
  if (!file) throw new Error('uso: node identity.mjs <identity.json>');
  const id = JSON.parse(readFileSync(file, 'utf8')), dir = dirname(resolve(file)), bad = [];
  for (const k of ['name', 'tagline', 'lang', 'tone', 'motif']) if (!id[k]) bad.push(`falta ${k}`);
  for (const k of ['heading', 'body', 'mono']) if (!id.fonts?.[k]) bad.push(`falta fonts.${k}`);
  for (const k of ['colors', 'fonts', 'motif']) if (!id.sources?.[k]) bad.push(`falta sources.${k}: diga de que arquivo veio, ou "proposta"`);
  if (id.logo && !existsSync(join(dir, id.logo))) bad.push(`logo não existe: ${id.logo}`);
  for (const f of id.fonts?.files ?? []) if (!existsSync(join(dir, f.path))) bad.push(`fonte não existe: ${f.path}`);
  for (const [theme, c] of [['colors', id.colors], ['dark', id.dark]]) {
    if (!c) { if (theme === 'colors') bad.push('falta colors'); continue; }
    const wrong = NEED.filter((k) => !/^#[0-9a-f]{6}$/i.test(c[k] ?? ''));
    if (wrong.length) { bad.push(`${theme}: use #RRGGBB em ${wrong.join(', ')}`); continue; }
    if (theme === 'colors' && lum(c.bg) < 0.5) bad.push('colors: é o tema claro, usado também no PDF; ponha o escuro em dark');
    for (const [a, b, min] of [['ink', 'bg', 4.5], ['ink', 'surface', 4.5], ['muted', 'bg', 4.5], ['muted', 'surface', 4.5], ['onAccent', 'accent', 4.5], ['accent', 'bg', 3]]) {
      const r = ratio(c[a], c[b]);
      if (r < min) bad.push(`${theme}: ${a} sobre ${b} tem contraste ${r.toFixed(2)}, mínimo ${min}`);
    }
  }
  if (bad.length) throw new Error(`identidade recusada\n  - ${bad.join('\n  - ')}`);
  const vars = (c) => Object.entries(c).map(([k, v]) => `  --${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}: ${v};`).join('\n');
  const css = [
    '/* Gerado por identity.mjs a partir de identity.json. Não edite aqui. */',
    ...(id.fonts.import ?? []).map((u) => `@import url("${u}");`),
    ...(id.fonts.files ?? []).map((f) => `@font-face { font-family: "${f.family}"; font-weight: ${f.weight ?? 400}; src: url("${f.path}"); }`),
    `:root {\n${vars(id.colors)}\n  --font-heading: ${id.fonts.heading};\n  --font-body: ${id.fonts.body};\n  --font-mono: ${id.fonts.mono};\n  --radius: ${id.radius ?? '6px'};\n}`,
    id.dark ? `@media screen and (prefers-color-scheme: dark) { :root {\n${vars(id.dark)}\n} }` : '',
  ].join('\n');
  writeFileSync(join(dir, 'identity.css'), css + '\n');
  console.log(`ok: ${join(dir, 'identity.css')}${id.dark ? '' : ' (só tema claro)'}`);
});

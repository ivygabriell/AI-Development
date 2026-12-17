// Confere a mídia e os links locais de arquivos Markdown.
// uso: node check.mjs README.md docs/*.md
import { existsSync, readFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';

const files = process.argv.slice(2), bad = [], warn = [];
if (!files.length) { console.error('uso: node check.mjs <arquivos.md>'); process.exit(2); }
let media = 0;
for (const f of files) {
  const raw = readFileSync(f, 'utf8'), dir = dirname(resolve(f));
  const md = raw.replace(/^(```|~~~)[\s\S]*?^\1/gm, '').replace(/<!--[\s\S]*?-->/g, '').replace(/`[^`\n]*`/g, '');
  if (raw.includes(homedir())) bad.push(`${f}: contém um caminho da sua pasta pessoal`);
  const imgs = [...md.matchAll(/!\[([^\]]*)\]\(<?([^)\s>]+)>?[^)]*\)/g)].map((m) => [m[2], m[1]]);
  for (const [tag] of md.matchAll(/<img\b[^>]*>/g)) imgs.push([/\bsrc="([^"]*)"/.exec(tag)?.[1] ?? '', /\balt="([^"]*)"/.exec(tag)?.[1] ?? '']);
  const links = [...md.matchAll(/(?<!!)\[(?:[^\[\]]|!?\[[^\]]*\](?:\([^)]*\))?)*\]\(<?([^)\s>]+)>?[^)]*\)/g)].map((m) => m[1]);
  for (const m of md.matchAll(/\b(?:href|srcset|poster)="([^"\s]+)[^"]*"/g)) links.push(m[1]);
  const local = (u) => {
    if (/^(https?:|mailto:|#|data:)/.test(u)) return null;
    const p = join(dir, decodeURI(u.split(/[?#]/)[0]));
    if (!existsSync(p)) { bad.push(`${f}: não existe ${u}`); return null; }
    return p;
  };
  for (const [u, alt] of imgs) {
    media++;
    if (alt.trim().length < 8 || alt.trim() === basename(u)) bad.push(`${f}: ${u} sem texto alternativo que descreva a imagem`);
    const p = local(u);
    if (!p) continue;
    const mb = statSync(p).size / 1e6;
    if (mb > 10) bad.push(`${f}: ${u} tem ${mb.toFixed(1)} MB`); else if (mb > 5) warn.push(`${f}: ${u} tem ${mb.toFixed(1)} MB e demora a abrir`);
    if (/\.gif$/i.test(p) && !existsSync(p.replace(/\.gif$/i, '-poster.png'))) bad.push(`${f}: ${u} sem o quadro parado (-poster.png)`);
  }
  links.forEach(local);
}
for (const w of warn) console.warn(`aviso: ${w}`);
if (bad.length) { console.error(bad.map((b) => `- ${b}`).join('\n')); process.exit(1); }
console.log(`ok: ${files.length} arquivo(s), ${media} mídia(s)`);

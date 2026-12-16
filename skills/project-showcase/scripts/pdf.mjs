// Markdown ou HTML -> PDF com a identidade do projeto, sumário navegável e páginas numeradas.
// uso: node pdf.mjs <doc.md|doc.html> <saida.pdf> --identity docs/assets/src/identity.json [--title T] [--subtitle S] [--art capa.png] [--base URL] [--no-cover]
//      node pdf.mjs <slides.html> <saida.pdf> --slides     (o tamanho vem do @page da página)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { args, open, run, toUrl } from './chrome.mjs';

const MARKED = 'marked@18.4.2'; // versão fixada: suba de propósito
const esc = (t) => String(t ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

run(async () => {
  const { pos: [src, out], opt } = args(process.argv.slice(2), ['slides', 'no-cover']);
  if (!src || !out?.endsWith('.pdf')) throw new Error('uso: node pdf.mjs <doc.md|doc.html> <saida.pdf> --identity <identity.json>');
  let page = src, tmp, id;
  if (opt.identity) id = JSON.parse(readFileSync(opt.identity, 'utf8'));
  if (extname(src) === '.md') {
    if (!id) throw new Error('para Markdown, passe --identity <identity.json>');
    const dir = dirname(resolve(src)), idDir = dirname(resolve(opt.identity));
    if (!existsSync(join(idDir, 'identity.css'))) throw new Error('rode identity.mjs antes: falta identity.css');
    let body = execFileSync('npx', ['--yes', MARKED, '--gfm', '-i', resolve(src)], { encoding: 'utf8', maxBuffer: 64e6 });
    // PDF não anima: GIF e vídeo viram o quadro parado de mesmo nome.
    const missing = [];
    const still = (u) => { const p = u.replace(/\.(gif|mp4|webm|mov)$/i, '-poster.png'); if (!existsSync(join(dir, decodeURI(p)))) missing.push(p); return p; };
    body = body.replace(/<details(?![^>]*\bopen\b)/g, '<details open') // no papel não dá para clicar
      .replace(/<picture>[\s\S]*?(<img[^>]*>)[\s\S]*?<\/picture>/g, '$1')
      .replace(/<video[^>]*src="([^"]+)"[^>]*>[\s\S]*?<\/video>/g, (_, u) => `<img src="${u}" alt="">`)
      .replace(/(<img[^>]*src=")(?!https?:)([^"]+\.(?:gif|mp4|webm|mov))"/gi, (_, a, u) => `${a}${still(u)}"`);
    if (missing.length) throw new Error(`falta o quadro parado para o PDF: ${missing.join(', ')}`);
    const title = opt.title ?? /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(body)?.[1].replace(/<[^>]+>/g, '') ?? id.name;
    const cover = !opt['no-cover'];
    if (cover) body = body.replace(/^[\s\S]*?<h1[^>]*>[\s\S]*?<\/h1>/, ''); // o que vem antes do título (banner, selos) dá lugar à capa
    // Âncoras iguais às do GitHub, para o sumário e os links internos funcionarem.
    const seen = {}, toc = [];
    body = body.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (_, n, t) => {
      const text = t.replace(/<[^>]+>/g, '');
      let slug = text.replace(/&[a-z#0-9]+;/gi, '').trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, '').replaceAll(' ', '-');
      const k = seen[slug] = (seen[slug] ?? -1) + 1; if (k) slug += `-${k}`;
      if (n === '2') toc.push(`<li><a href="#${slug}">${text}</a></li>`);
      return `<h${n} id="${slug}">${t}</h${n}>`;
    });
    // Link para arquivo do repositório não abre fora dele: vira endereço completo ou texto.
    body = body.replace(/<a href="(?!https?:|mailto:|#)([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g, (_, u, r, t) =>
      opt.base ? `<a href="${new URL(u, opt.base.replace(/\/?$/, '/')).href}"${r}>${t}</a>` : t);
    const tpl = readFileSync(join(import.meta.dirname, '../assets/document.html'), 'utf8');
    const logo = id.logo ? `<img class="logo" src="${pathToFileURL(join(idDir, id.logo)).href}" alt="${esc(id.name)}">` : '';
    if (opt.art && !existsSync(opt.art)) throw new Error(`arte da capa não existe: ${opt.art}`);
    const art = opt.art ? `<img class="art" src="${pathToFileURL(resolve(opt.art)).href}" alt="">` : '';
    const fill = { LANG: esc(id.lang), TITLE: esc(title), CSS: pathToFileURL(join(idDir, 'identity.css')).href, BODY: body,
      COVER: cover ? `<header class="cover">${logo}${title === esc(id.name) ? '' : `<p class="doc-name">${esc(id.name)}</p>`}<h1>${title}</h1><p class="sub">${esc(opt.subtitle ?? id.tagline)}</p>${art}</header>` : '',
      TOC: cover && toc.length > 2 ? `<nav class="toc"><p class="toc-title">${/^pt/i.test(id.lang) ? 'Sumário' : 'Contents'}</p><ol>${toc.join('')}</ol></nav>` : '' };
    tmp = join(dir, `.${basename(src, '.md')}-${process.pid}.html`);
    writeFileSync(tmp, tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => fill[k]));
    page = tmp;
  }
  let c;
  try {
    c = await open();
    await c.theme('light');
    await c.goto(toUrl(page));
    const foot = `<div style="width:100%;padding:0 18mm;font:8px Helvetica,Arial,sans-serif;color:${id?.colors.muted ?? '#555'};display:flex;justify-content:space-between"><span>${esc(id?.name)}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
    const { data } = await c.send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, generateTaggedPDF: true, generateDocumentOutline: true,
      ...(!opt.slides && { displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot }) });
    const pdf = Buffer.from(data, 'base64');
    mkdirSync(dirname(resolve(out)), { recursive: true });
    writeFileSync(out, pdf);
    console.log(`${relative('.', out)}  ${(pdf.length / 1e6).toFixed(2)} MB, ${(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length} página(s)`);
  } finally { await c?.close(); if (tmp) rmSync(tmp, { force: true }); }
});

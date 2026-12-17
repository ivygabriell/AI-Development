// Roda comandos de verdade e gera a página que os reproduz num terminal com a identidade do projeto.
// uso: node terminal.mjs <sessao.json> <saida.html>   (depois grave com record.mjs, esperando #done)
import { spawnSync } from 'node:child_process';
import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { homedir, hostname, userInfo } from 'node:os';
import { basename, dirname, resolve } from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import { run } from './chrome.mjs';

run(async () => {
  const [file, out] = process.argv.slice(2);
  if (!file || !out) throw new Error('uso: node terminal.mjs <sessao.json> <saida.html>');
  const s = JSON.parse(readFileSync(file, 'utf8')), cwd = resolve(dirname(file), s.cwd ?? '.');
  const clean = (t) => stripVTControlCharacters(t).replaceAll(realpathSync(cwd), `~/${basename(cwd)}`).replaceAll(cwd, `~/${basename(cwd)}`).replaceAll(homedir(), '~').replaceAll(hostname(), 'host').replaceAll(userInfo().username, 'user').trimEnd();
  const log = s.commands.map(({ run: cmd, expect = 0 }) => {
    const r = spawnSync('bash', ['-c', `exec 2>&1; ${cmd}`], { cwd, encoding: 'utf8', timeout: 120000 });
    if (r.status !== expect) throw new Error(`"${cmd}" saiu com ${r.status}, esperado ${expect}:\n${r.stdout}`);
    return { cmd: clean(cmd), out: clean(r.stdout) };
  });
  const data = JSON.stringify(log).replaceAll('<', '\\u003c');
  const esc = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  writeFileSync(out, `<!doctype html><html lang="${s.lang ?? 'pt-BR'}"><head><meta charset="utf-8"><title>${esc(s.title ?? 'Terminal')}</title>
<link rel="stylesheet" href="identity.css"><style>
*{box-sizing:border-box;margin:0}body{height:100vh;padding:28px;background:var(--surface);color:var(--ink);font-family:var(--font-mono)}
main{height:100%;display:flex;flex-direction:column;border:1px solid var(--line);border-radius:var(--radius);background:var(--bg);overflow:hidden}
header{padding:12px 20px;border-bottom:1px solid var(--line);font:600 16px var(--font-body);color:var(--muted)}
pre{flex:1;overflow:hidden;padding:20px;font:inherit;font-size:${s.fontSize ?? 19}px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}
.p{color:var(--accent);font-weight:700}.c{font-weight:600}.o{color:var(--muted)}
</style></head><body><main><header>${esc(s.title ?? 'Terminal')}</header><pre id="t"></pre></main><script>
const log=${data},t=document.getElementById('t'),z=ms=>new Promise(r=>setTimeout(r,ms));
const add=(c,x='')=>{const e=document.createElement('span');e.className=c;e.textContent=x;t.append(e);t.scrollTop=t.scrollHeight;return e};
(async()=>{await z(700);for(const {cmd,out} of log){add('p','$ ');const e=add('c');for(const ch of cmd){e.textContent+=ch;await z(38)}
await z(350);add('c','\\n');for(const l of out?out.split('\\n'):[]){add('o',l+'\\n');await z(45)}await z(${s.pause ?? 1200})}
add('p','$ ').id='done'})()</script></body></html>`);
  console.log(`${out}: ${log.length} comando(s) executado(s) de verdade`);
});

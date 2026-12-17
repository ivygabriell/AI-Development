#!/usr/bin/env node
// Atualiza as duas fontes de skills do método (decisão 023): o Agent Skills do Addy e a security-audit da Cloudflare.
// O SHA de cada uma fica em fontes.json; os links fixados no fluxo ativo e o marketplace do plugin usam o mesmo SHA.
//
// Uso:
//   node scripts/atualizar-fontes.mjs --verificar               diz o que mudou nas fontes, sem tocar em nada
//   node scripts/atualizar-fontes.mjs --aplicar --corpo <arq>   troca os SHAs, sobe a versão de correção,
//                                                               registra no CHANGELOG e escreve o corpo do PR
// Opções: --raiz <pasta> (padrão: a raiz do repositório). FONTES_GH troca o executável do gh (testes).
// Decisões, planos e as entradas antigas do CHANGELOG são histórico e não mudam.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const valor = (nome) => { const i = args.indexOf(nome); return i >= 0 ? args[i + 1] : undefined; };
const RAIZ = resolve(valor('--raiz') || join(dirname(fileURLToPath(import.meta.url)), '..'));
const HISTORICO = /^(decisoes|planos)\/|^CHANGELOG\.md$/;
const EXTENSOES = /\.(md|json|sh|yml|yaml|mjs)$/;

function falhar(msg) { process.stderr.write(`${msg}\n`); process.exit(2); }

function gh(caminho) {
  // A comparação traz os diffs e passa fácil de 1 MB, o limite padrão do spawnSync
  const r = spawnSync(process.env.FONTES_GH || 'gh', ['api', caminho], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  if (r.status !== 0) return null;
  try { return JSON.parse(r.stdout); } catch { return null; }
}

function arquivosAtivos(pasta = RAIZ) {
  const lista = [];
  for (const nome of readdirSync(pasta)) {
    if (nome === '.git' || nome === 'node_modules') continue;
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) lista.push(...arquivosAtivos(caminho));
    else {
      const rel = relative(RAIZ, caminho);
      if (EXTENSOES.test(rel) && !HISTORICO.test(rel) && rel !== 'scripts/verificar.mjs') lista.push(rel);
    }
  }
  return lista;
}

const fontes = JSON.parse(readFileSync(join(RAIZ, 'fontes.json'), 'utf8'));
const mudancas = [];
for (const [nome, f] of Object.entries(fontes)) {
  if (!f || !f.repo) continue; // a lista de conceitos não é um repositório
  const atual = gh(`repos/${f.repo}/commits/${f.ramo}`);
  if (!atual?.sha) falhar(`Não consegui ler o último commit de ${f.repo}.`);
  if (atual.sha === f.sha) continue;
  const release = gh(`repos/${f.repo}/releases/latest`);
  const comparacao = gh(`repos/${f.repo}/compare/${f.sha}...${atual.sha}`);
  if (!comparacao) falhar(`Não consegui ler a comparação de ${f.repo}.`);
  mudancas.push({ nome, repo: f.repo, de: f.sha, para: atual.sha, versao: release?.tag_name || f.versao || null, comparacao });
}

if (!mudancas.length) {
  process.stdout.write('As fontes estão em dia.\n');
  process.exit(0);
}
if (args.includes('--verificar')) {
  for (const m of mudancas) process.stdout.write(`${m.nome}: ${m.de.slice(0, 7)} → ${m.para.slice(0, 7)} (${m.comparacao.total_commits ?? '?'} commits)\n`);
  process.exit(0);
}
if (!args.includes('--aplicar')) falhar('Use --verificar ou --aplicar --corpo <arquivo>.');

// Troca os SHAs nos links do fluxo ativo e guarda os caminhos citados, para conferir se ainda existem
const citados = new Map();
for (const rel of arquivosAtivos()) {
  const caminho = join(RAIZ, rel);
  let texto = readFileSync(caminho, 'utf8');
  const antes = texto;
  for (const m of mudancas) {
    const padrao = new RegExp(`(github\\.com/${m.repo.replace('/', '\\/')}/(?:blob|tree)/)${m.de}(/[^)\\s\`"']*)?`, 'g');
    texto = texto.replace(padrao, (_, inicio, resto = '') => {
      if (resto && resto !== '/') {
        if (!citados.has(m.nome)) citados.set(m.nome, new Set());
        citados.get(m.nome).add(resto.replace(/^\//, '').replace(/#.*$/, ''));
      }
      return `${inicio}${m.para}${resto}`;
    });
    // O SHA curto e a versão entre parênteses (a tabela de plugins do README); sem versão nova, a antiga sai
    texto = texto.replace(new RegExp(`\`${m.de.slice(0, 7)}\`( \\([^)\\n]*\\))?`, 'g'), () => `\`${m.para.slice(0, 7)}\`${m.versao ? ` (${m.versao})` : ''}`);
  }
  if (texto !== antes) writeFileSync(caminho, texto);
}
for (const m of mudancas) Object.assign(fontes[m.nome], { sha: m.para, versao: m.versao });
writeFileSync(join(RAIZ, 'fontes.json'), `${JSON.stringify(fontes, null, 2)}\n`);

// O marketplace do plugin (decisão 030) instala as fontes no mesmo SHA de fontes.json
const MKT = join(RAIZ, '.claude-plugin/marketplace.json');
if (existsSync(MKT)) {
  const mkt = JSON.parse(readFileSync(MKT, 'utf8'));
  for (const m of mudancas) for (const p of mkt.plugins || []) if (p.source?.repo === m.repo) p.source.sha = m.para;
  writeFileSync(MKT, `${JSON.stringify(mkt, null, 2)}\n`);
}

// Caminhos citados que não existem mais na versão nova
for (const m of mudancas) {
  const arvore = gh(`repos/${m.repo}/git/trees/${m.para}?recursive=1`);
  const existentes = new Set((arvore?.tree || []).map((t) => t.path));
  m.ausentes = [...(citados.get(m.nome) || [])].filter((p) => p && !existentes.has(p) && ![...existentes].some((e) => e.startsWith(`${p}/`))).sort();
}

// Versão de correção e CHANGELOG
const versaoAntiga = readFileSync(join(RAIZ, 'VERSION'), 'utf8').trim();
const versaoNova = versaoAntiga.replace(/\.(\d+)$/, (_, n) => `.${Number(n) + 1}`);
writeFileSync(join(RAIZ, 'VERSION'), `${versaoNova}\n`);
const PLUGIN = join(RAIZ, '.claude-plugin/plugin.json');
if (existsSync(PLUGIN)) {
  const plugin = JSON.parse(readFileSync(PLUGIN, 'utf8'));
  plugin.version = versaoNova;
  writeFileSync(PLUGIN, `${JSON.stringify(plugin, null, 2)}\n`);
}
const hoje = new Date().toISOString().slice(0, 10);
const entrada = [`## ${versaoNova} (${hoje})`, '', 'Fontes de skills atualizadas pela rotina semanal.', ''];
for (const m of mudancas) entrada.push(`- ${m.repo}: ${m.de.slice(0, 7)} → ${m.para.slice(0, 7)}${m.versao ? ` (${m.versao})` : ''}.`);
const changelog = readFileSync(join(RAIZ, 'CHANGELOG.md'), 'utf8');
const i = changelog.indexOf('\n## ');
writeFileSync(join(RAIZ, 'CHANGELOG.md'), `${changelog.slice(0, i + 1)}${entrada.join('\n')}\n\n${changelog.slice(i + 1)}`);

// Corpo do PR
const corpo = ['## O que muda no método', `Atualiza as fontes de skills para a versão mais nova (${versaoNova}).`, ''];
for (const m of mudancas) {
  const c = m.comparacao;
  corpo.push(`### ${m.repo}`, '', `- De \`${m.de.slice(0, 7)}\` para \`${m.para.slice(0, 7)}\`${m.versao ? `, versão ${m.versao}` : ''}. [Comparação](${c.html_url || `https://github.com/${m.repo}/compare/${m.de}...${m.para}`})`);
  corpo.push(`- Commits: ${c.total_commits ?? (c.commits || []).length}`);
  for (const cm of (c.commits || []).slice(-15)) corpo.push(`  - \`${cm.sha.slice(0, 7)}\` ${String(cm.commit?.message || '').split('\n')[0]}`);
  const relevantes = (c.files || []).filter((f) => /^(skills|agents|references|\.claude\/commands)\//.test(f.filename) || /SKILL\.md$/.test(f.filename));
  if (relevantes.length) {
    corpo.push('- Skills, personas, referências e comandos que mudaram:');
    for (const f of relevantes) corpo.push(`  - ${f.status}: \`${f.filename}\``);
  }
  if (m.ausentes.length) {
    corpo.push('- **Atenção, estes caminhos citados pelo método não existem mais na versão nova:**');
    for (const p of m.ausentes) corpo.push(`  - \`${p}\``);
  }
  corpo.push('');
}
corpo.push('## Justificativa e evidência', 'Rotina semanal `atualizar-fontes`. Antes de aprovar, leia a comparação: uma skill que mudou de comportamento pode pedir ajuste nos harnesses e no núcleo, por um PR próprio.', '', '## Checklist', '- [ ] `node scripts/verificar.mjs` passa (o workflow "Verificar o método" roda nesta branch)', '- [ ] Li a comparação e nenhum caminho citado sumiu, ou abri a correção', '- [ ] Sem e-mail, telefone, token ou dado pessoal em nenhum arquivo');
if (valor('--corpo')) writeFileSync(valor('--corpo'), `${corpo.join('\n')}\n`);
process.stdout.write(`Fontes atualizadas: ${mudancas.map((m) => m.nome).join(', ')}. Versão ${versaoNova}.\n`);

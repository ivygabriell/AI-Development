// uso: node --test tests/*.mjs
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';

const SCRIPT = join(import.meta.dirname, '../scripts/drift.mjs');
let dir;
const put = (f, t) => { mkdirSync(dirname(join(dir, f)), { recursive: true }); writeFileSync(join(dir, f), t); };
const git = (...a) => execFileSync('git', a, { cwd: dir, encoding: 'utf8' });
const commit = () => { git('add', '-A'); git('commit', '-qm', 'x'); };
const cli = (...a) => spawnSync('node', [SCRIPT, ...a], { cwd: dir, encoding: 'utf8' });
const hook = (command, cwd = dir) => {
  const r = spawnSync('node', [SCRIPT, 'hook'], { cwd: '/', encoding: 'utf8', input: JSON.stringify({ hook_event_name: 'PreToolUse', tool_name: 'Bash', tool_input: { command }, cwd }) });
  assert.equal(r.status, 0, r.stderr);
  return r.stdout ? JSON.parse(r.stdout) : null;
};
const denied = (command, cwd) => hook(command, cwd)?.hookSpecificOutput?.permissionDecision === 'deny';
const start = () => spawnSync('node', [SCRIPT, 'hook'], { cwd: '/', encoding: 'utf8', input: JSON.stringify({ hook_event_name: 'SessionStart', cwd: dir }) }).stdout;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'drift test-'));
  git('init', '-qb', 'main'); git('config', 'user.email', 't@example.com'); git('config', 'user.name', 't');
  put('src/busca.js', 'a'); put('src/cache.js', 'a'); put('src/busca.test.js', 'a');
  put('README.md', '# P\n\n## Como a busca funciona\n\nTexto da busca.\n\n```\n## falso\n```\n\n## Cache\n\nTexto do cache.\n');
  put('docs/showcase.json', JSON.stringify({ watch: ['src/**'], ignore: ['**/*.test.js'], sections: [
    { doc: 'README.md#como-a-busca-funciona', covers: ['src/busca.js'] }, { doc: 'README.md#cache', covers: ['src/cache.js'] }] }));
  assert.equal(cli('seen', '--all').status, 0);
  commit();
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

test('em dia: status passa e o push segue', () => { assert.equal(cli('status').status, 0); assert.equal(denied('git push'), false); assert.equal(start(), ''); });
test('código mudou: segura push e PR e diz só a seção certa', () => {
  put('src/busca.js', 'b'); commit();
  const why = hook('git push -u origin x').hookSpecificOutput.permissionDecisionReason;
  assert.match(why, /como-a-busca-funciona/); assert.match(why, /src\/busca\.js/); assert.doesNotMatch(why, /#cache/);
  assert.ok(denied('gh pr create --fill')); assert.match(start(), /como-a-busca-funciona/);
});
test('texto atualizado e marcado libera, depois do commit', () => {
  put('src/busca.js', 'b'); commit();
  put('README.md', readFileSync(join(dir, 'README.md'), 'utf8').replace('Texto da busca.', 'Texto novo.'));
  assert.equal(cli('seen', 'README.md#como-a-busca-funciona').status, 0);
  assert.match(hook('git push').hookSpecificOutput.permissionDecisionReason, /commit/);
  assert.equal(denied('git commit -am docs && git push'), false);
  commit(); assert.equal(denied('git push'), false);
});
test('marcar sem mudar o texto exige motivo', () => {
  put('src/busca.js', 'b'); commit();
  assert.equal(cli('seen', 'README.md#como-a-busca-funciona').status, 1);
  assert.equal(cli('seen', 'README.md#como-a-busca-funciona', '--same', 'só renomeou variável').status, 0);
  commit(); assert.equal(denied('git push'), false);
});
test('mudar outra seção não vale como atualização', () => {
  put('src/busca.js', 'b'); put('README.md', readFileSync(join(dir, 'README.md'), 'utf8').replace('Texto do cache.', 'Outro.'));
  assert.equal(cli('seen', 'README.md#como-a-busca-funciona').status, 1);
});
test('arquivo novo sem seção é acusado, teste ignorado não', () => {
  put('src/alerta.js', 'a'); put('src/alerta.test.js', 'a'); commit();
  const why = hook('git push').hookSpecificOutput.permissionDecisionReason;
  assert.match(why, /src\/alerta\.js/); assert.doesNotMatch(why, /alerta\.test/);
});
test('código apagado e seção apagada são acusados', () => {
  git('rm', '-q', 'src/cache.js'); commit(); assert.ok(denied('git push'));
  put('src/cache.js', 'a'); put('README.md', '# P\n\n## Cache\n\nx\n'); commit();
  assert.match(hook('git push').hookSpecificOutput.permissionDecisionReason, /não existe/);
});
test('mudança sem commit não segura o push', () => { put('src/busca.js', 'b'); assert.equal(denied('git push'), false); assert.ok(denied('git commit -am x && git push')); });
test('só reage ao comando de verdade', () => {
  put('src/busca.js', 'b'); commit();
  for (const c of ['git commit -m "antes do git push"', 'echo git push', 'git status', 'git push --dry-run', 'git push origin --delete x', 'git stash push', "cat <<'E'\ngit push\nE", 'SHOWCASE_SKIP=1 git push']) assert.equal(denied(c), false, c);
  for (const c of ['npm test && git push', 'git -c a=b push', 'git add . ; git push --force-with-lease', 'GH_TOKEN=x gh pr create -t "a b"', '(git push)', 'git push 2>&1 | tail -3']) assert.ok(denied(c), c);
});
test('segue a pasta do comando', () => {
  put('src/busca.js', 'b'); commit();
  assert.ok(denied(`cd "${dir}" && git push`, '/')); assert.ok(denied(`git -C "${dir}" push`, '/'));
  assert.equal(denied('git push', '/'), false);
});
test('projeto sem mapa não é afetado; mapa quebrado avisa sem travar', () => {
  put('src/busca.js', 'b'); put('docs/showcase.json', '{'); commit();
  assert.equal(denied('git push'), false); assert.match(hook('git push').systemMessage, /showcase\.json/);
  git('rm', '-q', 'docs/showcase.json'); commit(); assert.equal(hook('git push'), null); assert.equal(start(), '');
});
test('worktree usa a própria branch', () => {
  const wt = `${dir}-wt`; git('worktree', 'add', '-q', '-b', 'f', wt);
  try { writeFileSync(join(wt, 'src/busca.js'), 'b'); execFileSync('git', ['commit', '-qam', 'x'], { cwd: wt }); assert.ok(denied('git push', wt)); assert.equal(denied('git push'), false); }
  finally { rmSync(wt, { recursive: true, force: true }); }
});
test('filtros: chaves, curingas e nome com ponto', () => {
  put('docs/showcase.json', JSON.stringify({ watch: ['src/**/*.{js,ts}'], ignore: ['**/*.test.js'], sections: [{ doc: 'README.md', covers: ['src/{busca,cache}.js'] }] }));
  assert.equal(cli('seen', '--all').status, 0);
  const map = JSON.parse(readFileSync(join(dir, 'docs/showcase.json'), 'utf8'));
  assert.deepEqual(Object.keys(map.sections[0].seen), ['src/busca.js', 'src/cache.js']);
  put('src/a/b/novo.ts', 'x'); put('src/xjs', 'x'); put('src/estilo.css', 'x');
  const out = cli('status').stdout;
  assert.match(out, /novo\.ts/); assert.doesNotMatch(out, /xjs|estilo|busca|cache/);
});

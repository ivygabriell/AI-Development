# O método como plugin do Claude Code

**Pedido da pessoa:** um README mais técnico, que cite as skills e os repositórios usados, como baixá-los e como baixar o método, e que o método seja um plugin do Claude Code, "porque assim fica mais automático". A [decisão 030](../decisoes/030-metodo-como-plugin.md) registra a escolha.

**Alvo:** uma instalação (`/plugin install metodo@metodo-de-desenvolvimento`) traz o método e as duas fontes nos SHAs de `fontes.json`; `/metodo:novo-projeto` prepara o projeto e `/metodo:lead` abre a Lead.

## Tarefas

- [x] **Fontes lidas:** a documentação de plugins e marketplaces do Claude Code (manifesto, skills, `${CLAUDE_PLUGIN_ROOT}`, fontes `github` com `sha`, dependências) e as instruções de instalação do Addy e da Cloudflare. O repositório da Cloudflare não tem `plugin.json`; a skill fica em `skills/security-audit/`.
- [x] **Verificações antes:** plugin e marketplace, os SHAs iguais aos de `fontes.json`, a versão do plugin igual ao `VERSION`, as quatro skills curtas, o atualizador mantendo o marketplace em dia, e o README técnico com todas as skills, as personas e os comandos de instalação. Foram 70 falhas vistas antes da mudança.
- [x] **Plugin:** `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` e `skills/` (`novo-projeto`, `lead`, `atualizar-projeto`, `consultar`).
- [x] **Projeto gerado:** o `CLAUDE.md` e o `DESENVOLVIMENTO.md` mandam consultar o método pela `metodo:consultar`, e o prompt da Lead cita `/metodo:lead`.
- [x] **README técnico.**
- [x] **Busca de divergências depois da passagem a plugin**, a pedido da pessoa:
  - os harnesses citavam `processo/referencias/<papel>.md`, que nenhum projeto recebia. O gerador passa a copiá-las;
  - a "cópia do método" agora se acha pela `metodo:consultar`;
  - o núcleo 02 cita `/metodo:lead`;
  - o modelo de PR e o prompt da sessão do método validam o plugin;
  - o plugin do Addy não liga o hook que pré-carrega a `using-agent-skills` (conferido no código instalado), o que mantém a regra "ninguém pré-carrega".

- [x] **Revisão independente**, feita por um agente sem o contexto desta sessão. Ele relatou 20 achados. A pessoa aprovou as correções e deixou a licença para depois, porque não tem impacto agora. As duas escolhas de regra (uma sessão de Builder por issue; as issues como lista de tarefas) estão na [decisão 031](../decisoes/031-builder-por-issue-e-issues-como-lista.md). Cada achado ganhou uma verificação, e foram vistas 28 falhas antes das correções.

- [x] **Segunda passada do revisor:** dois achados importantes (núcleo 01; README e figura) e três menores, todos corrigidos com verificações escritas antes (8 falhas vistas). No Orca, a branch da Builder voltou a ser `builder/<N>-<slug>`, que é o comportamento testado: o `worker-start` não tem opção de branch.

**Evidência:**
- `node scripts/verificar.mjs` verde.
- `claude plugin validate .` passou. Restam dois avisos que não bloqueiam: o `CLAUDE.md` da raiz não é carregado pelo plugin, o que é de propósito porque ele serve à sessão do método; e falta uma licença, que é decisão da pessoa.
- A instalação foi testada num diretório de configuração isolado e trouxe `metodo` 18.0.0, `agent-skills` 0.6.18 (26 skills) e `security-audit` no SHA `c1c8a8c`. O gerador rodou a partir da cópia instalada.

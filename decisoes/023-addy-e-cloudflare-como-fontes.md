# 023 · Agent Skills e Cloudflare como as duas fontes do método

**Data:** 2026-11-28
**Status:** aceita pela pessoa, sem caso real. Revê a [decisão 021](021-agent-skills-como-base.md) na segurança e a [022](022-integracao-direta-por-impacto.md) na autorização do merge. Substitui o Figma da [015](015-requisitos-e-telas-antes-do-codigo.md) e da [017](017-agente-designer.md) e os especialistas que abrem Builders da [008](008-agentes-especialistas.md).

## Contexto

A pessoa quer o método com só duas fontes de skills. A base é o Agent Skills do Addy Osmani, e a segunda é a `security-audit` da Cloudflare. O motivo dela: os agentes estão mais confiáveis, e quanto menos skills, melhor. Depois, ela vai pôr o método num fluxo automatizado.

A auditoria de 2026-11-28 achou estas divergências:

- A 10.0.0 tirou a Cloudflare.
- O MCP do Figma exige skills próprias.
- O método guardava a spec e o plano em lugares que o `/build auto` não lê.
- A orquestração tinha dois níveis, o que o Addy trata como erro.
- A Lead integrava sem a aprovação humana que a Definição de Pronto do Addy pede.
- O núcleo reescrevia o que as skills já fazem.

As telas continuam no fluxo, sem o Figma como ferramenta base.

## Decisão

1. **Duas fontes.** O Agent Skills (fixado em `e997ac5`) orienta todas as fases. A `security-audit` da Cloudflare (fixada em `c1c8a8c`) faz a auditoria completa antes da primeira publicação e depois de mudança relevante de exposição, sempre com o portão da pessoa. O mapa de riscos e a revisão de PR sensível usam `security-and-hardening` e `security-auditor`. Nenhuma outra skill ou plugin entra no fluxo.
2. **Comandos.** No Claude Code, o método usa os comandos do plugin com o prefixo `/agent-skills:`, como `/agent-skills:review` e `/agent-skills:ship`, porque `/review` e `/ship` já existem no Claude Code. No Codex, usa `@<skill>`. Ninguém pré-carrega `using-agent-skills` nas instruções, porque as duas ferramentas já roteiam as skills.
3. **Artefatos do Addy.** A spec fica em `SPEC.md`, e a mudança numa spec existente fica em `SPEC-<mudança>.md`, na raiz do projeto. O plano fica em `tasks/plan.md` e `tasks/todo.md`. Cada tarefa do plano é uma issue do GitHub, e o plano lista as issues. As metas de qualidade ficam em `CONSTRAINTS.md`. O resto do processo continua em `processo/`.
4. **Telas sem Figma.** O Designer desenha a identidade e as telas na ferramenta que o projeto escolher. A cada aprovação, ele registra em `processo/telas/` as capturas, o `tokens.json` e o catálogo `design-system.md`. Esse registro é a fonte que o Frontend segue. O método não integra nenhuma ferramenta de desenho.
5. **Um nível de orquestração.** A Lead é a sessão principal. Ela abre cada sessão (Product, Architect, Designer, Security, ou uma Builder com o harness de Backend, Frontend ou Ops) e junta os pareceres. Nenhuma sessão abaixo dela abre outras. No Orca, fica o padrão `Nested worker depth = 1`.
6. **Aprovação pelo plano.** Como no `/build auto`, a pessoa aprova o plano uma vez, com uma resposta inequívoca. Essa aprovação cobre a integração das tarefas dele quando a evidência está completa. No Básico, o pedido explícito da pessoa cumpre esse papel. A Lead para e pergunta nos pontos de risco que o Addy lista: falha sem correção óbvia, ambiguidade, autenticação ou permissões, migração destrutiva, pagamentos, exclusões, publicação, segredos e o que `git revert` não desfaz.
7. **Núcleo enxuto.** O núcleo diz quando cada skill entra, quem decide e onde fica a evidência. Ele aponta para as skills e para a Definição de Pronto do Addy em vez de reescrevê-las. Sai `modelos/modelo-spec.md`.
8. **Mantidos de propósito:** as branches integradas ficam no GitHub (decisão 003, de um caso real) e as fichas R-xx em `processo/requisitos.md` (decisão 015). Do Addy entram as branches curtas e o PR de cerca de 100 linhas.

## Consequências

- O fluxo automatizado pode usar `/agent-skills:spec`, `/agent-skills:plan` e `/agent-skills:build auto` sem adaptar caminhos.
- A raiz do projeto volta a ter artefatos do processo: `SPEC*.md`, `tasks/` e `CONSTRAINTS.md`. É o custo de seguir os caminhos fixos do Addy. A decisão 016 continua para o resto.
- Sem o Figma, a fidelidade entre desenho e código depende só do registro em `processo/telas/`.
- Com um nível de orquestração, a Lead coordena mais sessões. Os especialistas deixam de filtrar as dúvidas das Builders, e o Backend, o Frontend e o Ops passam a ser o harness de quem constrói.
- A Cloudflare roda muitos subagentes e exige um ambiente isolado. Por isso continua com o portão de custo.
- Arquivos alterados:
  - núcleo 01, 02, 03 e 05;
  - os oito harnesses e quatro referências (`designer`, `frontend`, `lead` e `security`);
  - os prompts da Lead e da Builder;
  - `CLAUDE-projeto.md`, `AGENTS-projeto.md`, o modelo de PR, o modelo de requisitos e os formulários de issue;
  - `novo-projeto.sh` e `verificar.mjs`;
  - README, CHANGELOG e VERSION (11.0.0);
  - sai `modelos/modelo-spec.md`.

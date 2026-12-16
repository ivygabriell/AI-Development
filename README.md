# AI Development

**Um método de desenvolvimento para o Claude Code, distribuído como plugin.** Você diz o que quer. A Lead organiza o trabalho, os agentes constroem em tarefas pequenas, com teste primeiro e um PR por tarefa, e você aprova só o que tem impacto.

O plugin `metodo` prepara o projeto, abre a Lead e instala as duas únicas fontes de skills do método, nas versões que ele fixa: o [Agent Skills](https://github.com/addyosmani/agent-skills), do Addy Osmani, e a [`security-audit`](https://github.com/cloudflare/security-audit-skill), da Cloudflare ([decisão 023](decisoes/023-addy-e-cloudflare-como-fontes.md)). Tudo roda no Claude Code ([decisão 024](decisoes/024-so-claude-code.md)).

[Como usar](#como-usar) · [Instalar](#adotar-em-um-projeto-novo) · [Como funciona](#como-funciona) · [Quem faz o quê](#quem-faz-o-quê) · [Skills usadas](#skills-usadas) · [Quem aprova o quê](#quem-aprova-o-quê)

## Como usar

Você conversa só com a **Lead**, na sessão principal do Claude Code. Ela abre e fecha as outras sessões (Designer e Builders) e chama as revisões. Com o [Orca](https://github.com/stablyai/orca), faz isso sozinha; sem ele, pede que você abra a sessão e cole o [prompt da Builder](modelos/prompt-builder.md).

| Passo | O que você faz | O que a Lead faz |
|---|---|---|
| 1. Preparar | Instala o plugin ([abaixo](#1-instale-o-plugin)) e, no repositório Git do produto, roda `/metodo:novo-projeto .` uma vez | — |
| 2. Pedir | Roda `/metodo:lead` e conta o que quer, para quem e por quê | Faz uma pergunta por vez até fechar os requisitos e os critérios de aceite, que você aprova |
| 3. Desenhar | Manda referências (sites, apps, marcas) e aprova a identidade e as telas | Abre o Designer, que desenha no Penpot e registra o aprovado em `processo/telas/` |
| 4. Planejar | Responde "aprovo o plano" | Divide em tarefas pequenas, uma issue cada, em `tasks/plan.md` |
| 5. Construir | Nada: acompanha pelo resumo por marco e pode pedir para reverter qualquer item | Abre uma Builder por issue, revisa com as personas e integra sozinha cada PR fora da lista do aprovo (etiqueta `lead-integra`) |
| 6. Liberar | Escreve `aprovo #N` nos PRs com a etiqueta `precisa-da-sua-aprovacao` | Para e pede quando o PR toca segurança, pagamentos, dados, o contrato da API ou as regras, não se desfaz ou publica em produção |
| 7. Publicar | Autoriza a publicação | Na primeira vez, propõe a auditoria de segurança; depois de publicar, confere o resultado |

Exemplo de pedido: `/metodo:lead quero um site de agendamento para a minha barbearia, com login dos clientes`. Um ajuste pequeno segue o mesmo caminho, mais curto: a Lead faz sozinha, mostra o antes e o depois e integra.

## Adotar em um projeto novo

**Requisitos:** Claude Code, Git, Node.js e GitHub CLI (`gh`) autenticado.

### 1. Instale o plugin

No Claude Code:

```text
/plugin marketplace add ivygabriell/AI-Development
/plugin install metodo@metodo-de-desenvolvimento
/reload-plugins
```

Ou no terminal: `claude plugin marketplace add ivygabriell/AI-Development` e `claude plugin install metodo@metodo-de-desenvolvimento`. Como funcionam plugins e marketplaces: [documentação do Claude Code](https://code.claude.com/docs/en/plugins).

O `metodo` declara as duas fontes como dependências, então a instalação traz três plugins ([decisão 030](decisoes/030-metodo-como-plugin.md)):

| Plugin | Repositório | Versão fixada | O que traz |
|---|---|---|---|
| `metodo` | [ivygabriell/AI-Development](https://github.com/ivygabriell/AI-Development) | a do [VERSION](VERSION) | As skills do método e a cópia do núcleo, dos modelos e do gerador |
| `agent-skills` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `57d90c8` (0.6.19) | 26 skills, 5 personas e os comandos `/agent-skills:*` |
| `security-audit` | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | `c1c8a8c` | A skill `security-audit`, da auditoria completa de segurança |

Os SHAs ficam em [`fontes.json`](fontes.json) e no [marketplace](.claude-plugin/marketplace.json). Toda segunda-feira, a rotina `atualizar-fontes` abre um PR quando o Addy ou a Cloudflare mudam. Se você já tinha o Agent Skills pelo marketplace do Addy, desinstale-o (`/plugin uninstall agent-skills@addy-agent-skills`) para não ter dois plugins `agent-skills`.

### 2. As skills do plugin e o que o gerador cria

| Skill do plugin | Quem chama | O que faz |
|---|---|---|
| [`/metodo:novo-projeto`](skills/novo-projeto/SKILL.md) | Você | Roda o gerador [`scripts/novo-projeto.sh`](scripts/novo-projeto.sh), que nunca sobrescreve um arquivo existente |
| [`/metodo:lead`](skills/lead/SKILL.md) | Você | Abre a sessão como Lead, pelo harness `processo/agentes/lead.md` |
| [`/metodo:atualizar-projeto`](skills/atualizar-projeto/SKILL.md) | Você | Compara a versão do projeto com a do plugin e propõe a atualização numa branch |
| [`/metodo:project-showcase`](skills/project-showcase/README.md) | Você e as sessões | Cria o README e a documentação do produto com diagramas, capturas, GIFs, vídeos e PDF, na identidade do projeto, e os atualiza com o modo `sync` |
| [`metodo:consultar`](skills/consultar/SKILL.md) | As sessões, sozinhas | Dá o caminho do núcleo e dos modelos instalados pelo plugin |

O gerador cria no projeto:

| Arquivo | Para quê |
|---|---|
| `CLAUDE.md` | Regras das sessões, a ordem de precedência e a tabela "Quando uma skill do Addy diz outra coisa" |
| `processo/DESENVOLVIMENTO.md`, `processo/memoria-do-projeto.md`, `processo/requisitos.md`, `processo/telas/` | Trilhas, portões, memória, requisitos e o registro das telas |
| `processo/agentes/` e `processo/referencias/` | Os harnesses de cada papel e as referências deles, copiados de [`modelos/agentes/`](modelos/agentes/) e [`modelos/referencias/`](modelos/referencias/) ([decisão 029](decisoes/029-alinhamento-dos-agentes.md)) |
| `processo/aprovacoes.json`, `processo/scripts/politica-de-integracao.mjs`, `processo/hooks/`, `.claude/settings.json` | A política de integração e os hooks que a fazem valer ([decisão 027](decisoes/027-politica-de-integracao.md)) |
| `.github/workflows/ci.yml`, `.github/workflows/politica.yml`, `.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md` | CI, o check "Política de integração", os formulários de tarefa e de bug e o modelo de PR |
| `processo/scripts/nova-tarefa.sh`, `processo/scripts/remover-tarefa.sh` | Uma worktree por tarefa |

Depois, ajuste os caminhos das áreas sensíveis em `processo/aprovacoes.json` à sua stack. Com interface, conecte o [Penpot](https://penpot.app/) pelo [servidor MCP oficial](https://help.penpot.app/mcp/) e anote o arquivo na linha `Telas:` do `processo/DESENVOLVIMENTO.md`. Se usar o [Orca](https://github.com/stablyai/orca), mantenha **Nested worker depth = 1**: só a Lead abre sessões.

### Sem o plugin

Clone este repositório e rode o gerador direto. Este caminho serve para desenvolver e testar o método: sem o plugin, as sessões do projeto não acham o método, porque a `metodo:consultar` e o `/metodo:lead` vêm dele.

```bash
git clone https://github.com/ivygabriell/AI-Development.git
AI-Development/scripts/novo-projeto.sh /caminho/do/projeto
claude --plugin-dir ./AI-Development   # testa o plugin local, sem instalar
```

### Atualizar um projeto que já usa o método

```text
/plugin marketplace update metodo-de-desenvolvimento
/plugin update metodo@metodo-de-desenvolvimento
/plugin install agent-skills@metodo-de-desenvolvimento
/plugin install security-audit@metodo-de-desenvolvimento
/reload-plugins
/metodo:atualizar-projeto
```

O `update` traz a versão nova do `metodo`, mas não instala as dependências que ela pede. Os dois `install` cobrem isso: se a fonte já está instalada, o comando só avisa. Sem eles, quem vem do plugin antigo fica com o `metodo` sem carregar.

A skill lê o [CHANGELOG](CHANGELOG.md) entre as duas versões, gera os modelos numa pasta temporária, mostra o diff preparado e aplica numa branch só o que você aprovar, preservando os ajustes locais.

## Como funciona

![Oito passos: você pede, a Lead entende, o desenho sai no Penpot, a Lead monta o plano, a Builder constrói, as personas revisam, a Lead integra e o produto é publicado. Você aprova o desenho, o plano, a publicação e toda integração sensível.](imagens/fluxo.svg)

Os artefatos ficam nos caminhos que os comandos do Addy esperam: `SPEC.md`, `tasks/plan.md` e `CONSTRAINTS.md`. As issues do GitHub são a lista de tarefas, no lugar do arquivo de tarefas do Addy. Cada tarefa é uma issue, uma branch e um PR, construída com `/agent-skills:build`, uma de cada vez. O `build auto` não se usa. [Fases e portões](nucleo/01-fluxo-de-ponta-a-ponta.md)

## Quanto cuidado cada tarefa recebe

![Três trilhas: Básico para ajuste local que volta com git revert, Padrão para comportamento novo sem área sensível e Profundo para área sensível ou o que é difícil de desfazer.](imagens/trilhas.svg)

A trilha define quantos testes, revisões e personas a tarefa recebe. [Quanto verificar](nucleo/01-fluxo-de-ponta-a-ponta.md#quanto-verificar)

## Quem faz o quê

![A Lead fala com você e abre as sessões: Designer, Builder e Auditoria, e chama as personas de revisão. Nenhuma sessão abre outra.](imagens/equipe.svg)

| Papel | Tipo | Harness e referência | Fundamentos |
|---|---|---|---|
| **Lead** | Sessão principal | [harness](modelos/agentes/lead.md) · [referência](modelos/referencias/lead.md) | *Software Engineering at Google* (cap. 2, 5, 6 e 24), eng-practices do Google, DORA |
| **Product** | Guia que a Lead aplica | [harness](modelos/agentes/product.md) · [referência](modelos/referencias/product.md) | `interview-me`, `idea-refine`, `spec-driven-development`, cap. 4 e 7 do livro |
| **Architect** | Guia que a Lead aplica | [harness](modelos/agentes/architect.md) · [referência](modelos/referencias/architect.md) | Lei de Hyrum, regra da versão única, ADR da `documentation-and-adrs`, STRIDE |
| **Designer** | Sessão | [harness](modelos/agentes/designer.md) · [referência](modelos/referencias/designer.md) | WCAG 2.2 AA, padrões ARIA (APG) do W3C, tokens e componentes do Penpot |
| **Builder** | Sessão, uma por issue, aberta pela Lead em sequência ([decisão 031](decisoes/031-builder-por-issue-e-issues-como-lista.md)) | [harness](modelos/agentes/builder.md) · [referência](modelos/referencias/builder.md) | Cap. 9, 11, 12, 13 e 23 do livro: testes, dublês, CI e revisão |
| **Auditoria** | Sessão, antes de publicar | [núcleo 03](nucleo/03-skills-e-testes.md#revisão-de-segurança) | `security-audit` da Cloudflare |

Cada harness segue a anatomia das personas do Addy: identidade, abordagem em passos, modelo de resposta, regras e composição. No máximo 4 sessões ao mesmo tempo. [Sessões e papéis](nucleo/02-sessoes-e-papeis.md)

## Skills usadas

As skills de execução vêm das duas fontes, e a `metodo:project-showcase` é do próprio método ([decisão 035](decisoes/035-project-showcase-no-metodo.md)). Cada papel carrega só as suas, e a referência de cada papel diz quando usa cada uma.

| Fase | Skill | Quem usa |
|---|---|---|
| Meta | `using-agent-skills` | Ninguém pré-carrega |
| Definir | `interview-me`, `idea-refine`, `spec-driven-development` | Lead, com o guia do Product |
| Definir | `constraint-driven-development` | Lead e Builder |
| Planejar | `planning-and-task-breakdown` | Lead |
| Construir | `incremental-implementation`, `test-driven-development` | Builder (a Lead no Básico) |
| Construir | `context-engineering` | Lead e Builder |
| Construir | `source-driven-development`, `api-and-interface-design` | Architect e Builder |
| Construir | `doubt-driven-development` | Lead, Architect e Builder |
| Construir | `frontend-ui-engineering` | Designer e Builder |
| Verificar | `browser-testing-with-devtools`, `debugging-and-error-recovery` | Builder e Lead |
| Revisar | `code-review-and-quality` | Lead (revisão) e Builder (autorrevisão) |
| Revisar | `code-simplification`, `performance-optimization` | Builder |
| Revisar | `security-and-hardening` | Architect (mapa de riscos) e Builder |
| Revisar | `accessibility-engineering` | Designer e Builder |
| Entregar | `git-workflow-and-versioning`, `shipping-and-launch` | Lead e Builder |
| Entregar | `ci-cd-and-automation` | Builder |
| Entregar | `deprecation-and-migration`, `observability-and-instrumentation` | Architect e Builder |
| Entregar | `documentation-and-adrs` | Lead, Architect e Builder |
| Entregar | `metodo:project-showcase` (do método) | Lead e Builder |
| Auditar | `security-audit` (Cloudflare) | Sessão Auditoria, na Fase 7 |

**Personas de revisão**, que a Lead chama com contexto limpo ([detalhes](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/docs/agents.md)):

| Persona | Quando |
|---|---|
| `code-reviewer` | Padrão e Profundo; sozinha no Padrão com até 2 arquivos e menos de 50 linhas |
| `test-engineer` | Padrão e Profundo |
| `security-auditor` | Profundo e todo PR que toca área sensível |
| `accessibility-auditor` | Quando a mudança mexe em interação, formulário ou navegação (`/agent-skills:a11y`) |
| `web-performance-auditor` | Quando uma meta de desempenho está em risco (`/agent-skills:webperf`) |

**Comandos do Addy** (com o prefixo `/agent-skills:`): `spec`, `plan`, `build` (uma tarefa por vez, nunca `build auto`), `test`, `review`, `constraints`, `code-simplify`, `ship`, `a11y` e `webperf`. A `security-audit` não tem comando: a Lead a pede em linguagem natural, com o escopo que você aprovou.

### Como saber que as skills foram usadas

Cada sessão carrega a skill pela ferramenta Skill, com o nome completo (`agent-skills:<nome>`), antes de usá-la. O hook `registrar-skill.mjs` (`PostToolUse`) anota cada carga e cada persona chamada, com a branch e a sessão ([decisão 033](decisoes/033-skills-carregadas-de-fato.md)).

- **No PR:** a seção "Skills usadas" mostra cada skill e persona exigida, o motivo e quando ela foi carregada. É a saída de `node processo/scripts/skills-carregadas.mjs --pr N`, não uma lista escrita de memória.
- **O que o PR exige:** as skills fixas do papel (a linha "Carregue sempre:" do harness), as dos cenários que o PR declara e as personas da trilha.
- **Sem o registro, o merge não passa:** o `guardar-integracao.mjs` bloqueia e lista o que falta.

### Como a documentação acompanha o código

Depois da primeira documentação, o `docs/showcase.json` liga cada seção aos arquivos que ela explica. Os hooks do plugin avisam no início da sessão e recusam o `git push` e o `gh pr create` enquanto uma seção estiver atrás do código. A sessão atualiza a seção no mesmo PR e repete o comando. Projeto sem esse arquivo não é afetado.

## Quem aprova o quê

![Quem aprova o quê. Precisa da sua aprovação, com a etiqueta precisa-da-sua-aprovacao: segurança (login, permissões, segredos, vulnerabilidade), pagamentos, dados (pessoais, migração, exclusão), contrato da API, publicação em produção, o que não se desfaz com git revert e as regras do método. A Lead integra sozinha todo o resto, com a etiqueta lead-integra, mesmo fora do plano: bug, refatoração, teste, documentação, CI e infraestrutura e o resto do Profundo, depois da revisão da trilha.](imagens/aprovacao.svg)

**Você aprova só o que é maior** ([decisão 034](decisoes/034-aprovacao-so-no-que-e-maior.md)): segurança (login, permissões, segredos, correção de vulnerabilidade), pagamentos, dados (pessoais, migração, exclusão), contrato da API, publicação em produção, o que não se desfaz com `git revert` e as regras do método. Para esses PRs a Lead pede o `aprovo #N`.

**Todo o resto a Lead integra sozinha,** mesmo quando a tarefa nasceu dela e não está no plano: correção de bug, refatoração, teste, documentação, CI e infraestrutura e o resto da trilha Profundo. Ela integra depois da revisão da trilha, que no Profundo é o leque completo de personas, e lista essas integrações no resumo por marco. Você pode reverter qualquer uma. Funcionalidade nova ou critério novo continua pedindo a sua aprovação no plano ou na issue.

**Como você vê, no GitHub:** todo PR começa com a linha **Sua aprovação: precisa** ou **não precisa**, com o motivo, e leva uma etiqueta. Com `precisa-da-sua-aprovacao`, ele espera por você; com `lead-integra`, a Lead integra. O CI fica vermelho se a linha ou a etiqueta não conferem com a política.

A regra vale sempre, em três camadas ([decisão 027](decisoes/027-politica-de-integracao.md)):

1. **`processo/aprovacoes.json`** traduz as áreas sensíveis em caminhos do projeto.
2. **O check "Política de integração"** roda no CI de todo PR, a partir da base do PR.
3. **Os hooks do Claude Code:** `registrar-aprovacao.mjs` (`UserPromptSubmit`) registra o `aprovo #N` que você escreve, `registrar-skill.mjs` (`PostToolUse`) registra as skills carregadas, e `guardar-integracao.mjs` (`PreToolUse`) só deixa passar `gh pr merge N --merge --match-head-commit <SHA>` quando a política aceita o PR e o registro mostra as skills exigidas.

[Portões de aprovação](nucleo/01-fluxo-de-ponta-a-ponta.md#portões-de-aprovação)

## Os 7 princípios

1. **Alvo claro.** Defina o resultado e o aceite antes de construir.
2. **Impacto proporcional.** Use a trilha que cobre as consequências possíveis.
3. **Teste primeiro.** Para comportamento ou bug, veja o teste falhar antes da alteração.
4. **Uma mudança por branch e PR.** Integre depois de validar e conferir o CI.
5. **Revisão independente.** Aplique no Padrão e no Profundo e registre as evidências.
6. **Evidência antes do veredito.** Declare o que verificou e o que ainda está pendente.
7. **Portões explícitos.** A pessoa decide ações de produção, irreversíveis e demais gatilhos.

## Como este repositório cresce

| Onde | O que tem |
|---|---|
| [`.claude-plugin/`](.claude-plugin/) e [`skills/`](skills/) | O plugin `metodo`, o marketplace, as cinco skills e os hooks da documentação |
| [`nucleo/`](nucleo/) | [Fluxo](nucleo/01-fluxo-de-ponta-a-ponta.md), [sessões](nucleo/02-sessoes-e-papeis.md), [testes](nucleo/03-skills-e-testes.md), [referências](nucleo/04-referencias-e-engenharia-reversa.md) e [Git e CI](nucleo/05-git-github-e-ci.md) |
| [`modelos/`](modelos/) | Harnesses, referências, formulários, hooks e arquivos que vão para o projeto |
| [`decisoes/`](decisoes/) | Por que cada regra mudou |
| [`planos/`](planos/), [`scripts/`](scripts/) e [`imagens/`](imagens/) | Planos de mudança, gerador, verificador e atualizador das fontes, figuras deste README |

Uma mudança no método entra por PR, com `node scripts/verificar.mjs` e `claude plugin validate .` verdes. [Instruções da sessão do método](CLAUDE.md)

# AI Development

**Um método para construir software com o Claude Code.** Você diz o que quer. A Lead organiza o trabalho, os agentes constroem em tarefas pequenas, e você aprova só o que tem impacto grande.

As práticas vêm de duas fontes: o [Agent Skills](https://github.com/addyosmani/agent-skills), do Addy Osmani, e a [`security-audit`](https://github.com/cloudflare/security-audit-skill), da Cloudflare ([decisão 023](decisoes/023-addy-e-cloudflare-como-fontes.md)). Tudo roda no Claude Code ([decisão 024](decisoes/024-so-claude-code.md)).

[Como funciona](#como-funciona) · [Quem faz o quê](#quem-faz-o-quê) · [Quem aprova o quê](#quem-aprova-o-quê) · [Começar um projeto](#adotar-em-um-projeto-novo)

## Como funciona

![Oito passos: você pede, a Lead entende, o desenho sai no Penpot, a Lead monta o plano, a Builder constrói, as personas revisam, a Lead integra e o produto é publicado. Você aprova o desenho, o plano, a publicação e toda integração sensível.](imagens/fluxo.svg)

Você conversa só com a Lead. Ela faz as perguntas, fecha o que vai ser construído e divide em tarefas pequenas, uma issue para cada. A Builder constrói uma tarefa por vez, com o teste primeiro e um PR por tarefa. [Fases e portões em detalhe](nucleo/01-fluxo-de-ponta-a-ponta.md)

## Quanto cuidado cada tarefa recebe

![Três trilhas: Básico para ajuste local que volta com git revert, Padrão para comportamento novo sem área sensível e Profundo para área sensível ou o que é difícil de desfazer.](imagens/trilhas.svg)

Uma tarefa simples não paga o custo de uma tarefa arriscada. [Quanto verificar em cada trilha](nucleo/01-fluxo-de-ponta-a-ponta.md#quanto-verificar)

## Quem faz o quê

![A Lead fala com você e abre as sessões: Designer, Builder e Auditoria, e chama as personas de revisão. Nenhuma sessão abre outra.](imagens/equipe.svg)

| Papel | O que faz |
|---|---|
| [**Lead**](modelos/agentes/lead.md) | Conversa com você, escolhe a trilha, monta o plano, revisa e integra |
| [**Product**](modelos/agentes/product.md) e [**Architect**](modelos/agentes/architect.md) | Guias que a Lead aplica: requisitos e aceite; contrato da API, decisões e riscos |
| [**Designer**](modelos/agentes/designer.md) | Identidade e telas no [Penpot](https://penpot.app/), registradas em `processo/telas/` |
| [**Builder**](modelos/agentes/builder.md) | Constrói cada tarefa do plano: API e dados, interface, CI e publicação |
| **Auditoria** | A `security-audit` da Cloudflare, antes da primeira publicação |
| **Revisão** | As [personas do Agent Skills](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/docs/agents.md), que a Lead chama para revisar cada PR |

Cada papel tem um arquivo em `modelos/agentes/` com o que recebe, como trabalha e o que entrega. [Sessões e papéis](nucleo/02-sessoes-e-papeis.md)

## Quem aprova o quê

![A Lead integra sozinha a tarefa do plano aprovado, com CI verde, revisão feita, nada sensível e reversível. Precisa do seu aprovo #N o que muda o escopo, toca área sensível, não se desfaz, publica, custa dinheiro, aceita risco ou muda as regras.](imagens/aprovacao.svg)

A regra vale sempre: o CI e um hook do Claude Code barram o merge que precisa de você e não tem o seu `aprovo #N` ([decisão 027](decisoes/027-politica-de-integracao.md)). [Portões de aprovação](nucleo/01-fluxo-de-ponta-a-ponta.md#portões-de-aprovação)

## Adotar em um projeto novo

1. Instale Git, Node.js, GitHub CLI e o Claude Code. Clone este repositório para ter a cópia local do método.
2. No Claude Code, instale as duas fontes de skills, e só elas: o [Agent Skills](https://github.com/addyosmani/agent-skills#quick-start) e a [`security-audit`](https://github.com/cloudflare/security-audit-skill#installation). Uma rotina semanal abre um PR quando alguma delas muda.
3. Gere os arquivos do projeto:

   ```bash
   scripts/novo-projeto.sh /caminho/do/projeto
   ```

   O gerador cria o `CLAUDE.md`, copia os agentes para `processo/agentes/` e liga a política de integração no CI e nos hooks.
4. Com interface, conecte o Penpot pelo [servidor MCP oficial](https://help.penpot.app/mcp/) e anote o link do arquivo na linha `Telas:` do `processo/DESENVOLVIMENTO.md`.
5. Abra a Lead no Claude Code e conte o que quer construir. Se usar o [Orca](https://github.com/stablyai/orca), mantenha **Nested worker depth = 1**: só a Lead abre sessões.

### Atualizar um projeto que já usa o método

Compare o [VERSION](VERSION) e o [CHANGELOG](CHANGELOG.md). Gere os modelos numa pasta temporária, confira o diff preparado e aplique numa branch o que você aprovar, preservando os ajustes locais.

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
| [`nucleo/`](nucleo/) | [Fluxo](nucleo/01-fluxo-de-ponta-a-ponta.md), [sessões](nucleo/02-sessoes-e-papeis.md), [testes](nucleo/03-skills-e-testes.md), [referências](nucleo/04-referencias-e-engenharia-reversa.md) e [Git e CI](nucleo/05-git-github-e-ci.md) |
| [`modelos/`](modelos/) | Agentes, formulários e arquivos que vão para o projeto |
| [`decisoes/`](decisoes/) | Por que cada regra mudou |
| [`planos/`](planos/), [`scripts/`](scripts/) e [`imagens/`](imagens/) | Planos de mudança, gerador e verificador, figuras deste README |

Uma mudança no método entra por PR, com `node scripts/verificar.mjs` verde. [Instruções da sessão do método](CLAUDE.md)

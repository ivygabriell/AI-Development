# AI Development

**Um método para desenvolver com o Claude Code.** A Lead dimensiona o trabalho pelo impacto da tarefa. Os harnesses, inspirados nos agentes do Addy Osmani, definem o que cada papel recebe, como trabalha e que evidência devolve.

[Escolher a trilha](#fluxo-por-impacto) · [Conhecer os agentes](#agentes-e-harnesses) · [Preparar um projeto](#adotar-em-um-projeto-novo)

## Fluxo por impacto

```mermaid
flowchart TB
    accTitle: Fluxo por impacto
    accDescr: A Lead classifica o pedido e escolhe a verificação adequada. As três trilhas chegam ao PR com aceite, evidência e CI verde.
    P["Pedido"] --> I{"Qual é o impacto?"}
    I -->|"Local e reversível"| B["Básico<br/>Aceite curto e evidência focada"]
    I -->|"Comportamento ou efeito compartilhado"| S["Padrão<br/>Testes e revisão independente"]
    I -->|"Risco alto ou difícil de desfazer"| A["Profundo<br/>Risco, revisão especializada e recuperação"]
    B --> R["PR com aceite, evidência e CI verde"]
    S --> R
    A --> R
    R --> G["Resolver os portões aplicáveis"]
    G --> M["Lead integra"]
    classDef basic fill:#E8F6EE,stroke:#318458,color:#153E2A
    classDef standard fill:#E8F1FC,stroke:#326CB0,color:#152F54
    classDef deep fill:#FCECE8,stroke:#B44936,color:#5B2319
    classDef gate fill:#FFF4CF,stroke:#93741D,color:#493700
    class B basic
    class S standard
    class A deep
    class I,G gate
```

| Situação | Trilha | Evidência esperada |
|---|---|---|
| Trocar a cor de um botão local dentro da identidade aprovada | **Básico** | Antes e depois, contraste, estados afetados e CI verde. Aceite no PR. |
| Criar um filtro ou mudar um componente usado em várias telas | **Padrão** | Aceite e escopo na issue. Testes quando mudar comportamento e revisão independente das regressões plausíveis. |
| Corrigir falha de autorização ou preparar migração destrutiva em produção | **Profundo** | Risco e alcance documentados, revisão especializada, contenção ou recuperação e autorização da ação. |

A Lead reclassifica se a investigação ampliar o alcance. Se o merge publica em produção, a pessoa autoriza a publicação **antes do merge**, inclusive no Básico. [Critérios, fases e portões](nucleo/01-fluxo-de-ponta-a-ponta.md)

### Quando a Lead integra direto

Um ajuste Básico no escopo pode passar com evidência focada. No Padrão, uma correção ou refatoração reversível pode seguir com testes e revisão independente. No Profundo, a Lead usa uma autorização escrita que já cubra a integração e seus efeitos. Em todas as trilhas, aceite, CI, revisão aplicável e portões precisam estar resolvidos no commit verificado. [Critérios de integração direta](nucleo/01-fluxo-de-ponta-a-ponta.md#integração-direta)

## Agentes e harnesses

A Lead pode executar o Básico em uma sessão. A orquestração tem um nível, como no Agent Skills: a Lead abre cada sessão e reúne os pareceres, e nenhuma sessão abre outra. Na conversa com você, a Lead aplica os guias do Product e do Architect. O Designer desenha as telas no Penpot. Uma Builder constrói as issues do plano, uma de cada vez. Para revisar, a Lead chama as personas do Agent Skills.

```mermaid
sequenceDiagram
    accTitle: Da tarefa ao parecer de revisão
    accDescr: A pessoa aprova o plano, a Lead abre o Designer ou a Builder de cada tarefa e solicita revisão independente quando a trilha exige. A Lead integra as tarefas cobertas pela aprovação do plano.
    participant P as Pessoa
    participant L as Lead
    participant D as Designer
    participant B as Builder
    participant R as Revisão
    P->>L: Pedido ou decisão
    L->>L: Classificar impacto e definir aceite
    opt Spec, telas ou plano exigem aprovação
        L->>P: Validar SPEC.md, telas ou tasks/plan.md
        P-->>L: Aprovação registrada
    end
    alt Ajuste básico em uma sessão
        L->>L: Executar e conferir em passagem separada
    else Telas de um requisito
        L->>D: Requisito, referências e formatos
        D-->>L: Telas no Penpot e registro em processo/telas/
    else Construção de uma issue
        L->>B: Issue, harness do Builder e worktree
        B-->>L: PR e evidência
    end
    opt A trilha pede revisão independente
        L->>R: Aceite, testes e recorte da mudança
        R-->>L: Veredito, achados e evidência
    end
    opt Ponto de risco ou publicação fora do plano aprovado
        L->>P: Solicitar autorização
        P-->>L: Decisão registrada
    end
    L->>L: Integrar com CI verde e portões resolvidos
```

| Papel | Quando entra | Entrega |
|---|---|---|
| [**Lead**](modelos/agentes/lead.md) | Em toda tarefa | Trilha, requisitos, spec, contrato, plano, veredito e integração |
| [**Designer**](modelos/agentes/designer.md) | Identidade, tela nova ou mudança de desenho | Telas no Penpot e registro em `processo/telas/` |
| [**Builder**](modelos/agentes/builder.md) | Cada issue do plano: API e dados, interface ou CI e publicação | PR verificado contra o aceite, o contrato e a tela registrada |
| [**Product**](modelos/agentes/product.md) (guia) | Intenção, prioridade ou comportamento novo | Requisitos R-xx, riscos e aceite. A Lead aplica o guia na própria sessão |
| [**Architect**](modelos/agentes/architect.md) (guia) | Contrato, estrutura, decisão transversal ou mudança de exposição | Contrato da API, decisão técnica e mapa de riscos. A Lead aplica o guia na própria sessão |
| Auditoria | Antes da primeira publicação | A `security-audit` da Cloudflare numa sessão que a Lead abre, com a sua aprovação |

Os arquivos em `modelos/agentes/` seguem a anatomia das personas do Addy: identidade, abordagem em passos, modelo de resposta, regras numeradas e composição ([decisão 025](decisoes/025-agentes-como-personas.md)). São três sessões (Lead, Designer e Builder) e dois guias que a Lead aplica na própria conversa com você (Product e Architect). Por padrão há uma Builder só, que segue o plano em sequência; no máximo 4 sessões ao mesmo tempo ([decisão 028](decisoes/028-agentes-enxutos-e-penpot.md)). Cada papel seleciona as skills pertinentes. Todas as sessões rodam no Claude Code, com `claude-opus-5-5`. [Modelo de harness](modelos/agentes/_modelo-harness.md) · [Sessões e papéis](nucleo/02-sessoes-e-papeis.md) · [Decisão de usar só o Claude Code](decisoes/024-so-claude-code.md)

### Agent Skills

| Onde | Como o método usa |
|---|---|
| **Skills e comandos** | As skills do plugin, chamadas pela descrição ou pelos comandos com prefixo (`/agent-skills:spec`, `/agent-skills:plan`, `/agent-skills:build`, `/agent-skills:ship`). Sem o `build auto`, que junta o plano numa branch só. |
| **Revisão** | As personas `code-reviewer`, `test-engineer`, `security-auditor`, `accessibility-auditor` e `web-performance-auditor`, chamadas pela Lead, com contexto limpo. |
| **Segurança** | `security-and-hardening` e `security-auditor` no mapa de riscos e nas revisões de PR. A auditoria completa usa a [`security-audit` da Cloudflare](https://github.com/cloudflare/security-audit-skill), com escopo e aprovação próprios. |

[Personas do Agent Skills](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/docs/agents.md) · [Testes e auditoria](nucleo/03-skills-e-testes.md)

Veja as regras das cinco personas e onde cada uma entrou nos harnesses. [Auditoria das personas](planos/2026-11-27-personas-e-integracao.md)

### Uma tarefa por vez

Em projeto novo, feche requisitos, desenho e spec. Em projeto existente, comece pelo comportamento e pelas verificações que já existem. Planeje apenas o necessário para entregar o próximo resultado verificável. Registre o aceite, as dependências e a evidência na issue. Trabalho com várias tarefas ganha um plano em `tasks/plan.md`, com uma issue por tarefa, e a spec fica em `SPEC.md`, nos caminhos que os comandos do Addy esperam. [Ciclo e skills por fase](nucleo/01-fluxo-de-ponta-a-ponta.md#ciclo-do-agent-skills)

## Adotar em um projeto novo

1. Instale Git, Node.js, GitHub CLI e o Claude Code. Clone este repositório para ter a cópia local do método.
2. Instale as duas fontes de skills do método, e só elas ([decisão 023](decisoes/023-addy-e-cloudflare-como-fontes.md)). Desligue outros plugins de skills nas sessões do projeto.
   - O [Agent Skills](https://github.com/addyosmani/agent-skills) pelo plugin do Claude Code, que traz as skills, as personas e os comandos `/agent-skills:`. [Guia de instalação](https://github.com/addyosmani/agent-skills#quick-start)
   - A [`security-audit` da Cloudflare](https://github.com/cloudflare/security-audit-skill/tree/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8), no Claude Code. As duas fontes ficam fixadas por SHA em `fontes.json`, e a rotina semanal `atualizar-fontes` abre um PR quando alguma delas muda. A auditoria roda numa sessão que a Lead abre, com a sua aprovação. [Instalação](https://github.com/cloudflare/security-audit-skill#installation)

3. Prepare um repositório Git para o produto. Da cópia local do método, gere os modelos.

   ```bash
   scripts/novo-projeto.sh /caminho/do/projeto
   ```

4. Todas as sessões rodam no Claude Code, com `claude-opus-5-5` ([decisão 024](decisoes/024-so-claude-code.md)). O gerador cria o `CLAUDE.md` do projeto e a **política de integração**: `processo/aprovacoes.json`, os hooks em `.claude/settings.json` e o check "Política de integração" no CI. Com eles, a Lead só integra o que a regra permite, e o que precisa de você só passa quando você escreve `aprovo #N` na sessão dela ([decisão 027](decisoes/027-politica-de-integracao.md)). Ajuste os caminhos das áreas sensíveis à stack no primeiro PR.
5. O gerador copia os harnesses para `processo/agentes/` em todo projeto: são a única fonte de regras de cada sessão, e o `CLAUDE.md` do projeto diz o que vale quando uma skill do Addy diz outra coisa ([decisão 029](decisoes/029-alinhamento-dos-agentes.md)). Se usar o [Orca](https://github.com/stablyai/orca), mantenha o padrão **Nested worker depth = 1**: a Lead abre todas as sessões.
6. Em projetos com interface, o Designer desenha no [Penpot](https://penpot.app/) pelo [servidor MCP oficial](https://help.penpot.app/mcp/). Conecte o MCP no Claude Code como a página do Penpot ensina, deixe a aba do arquivo aberta com o plugin conectado e registre o link do arquivo na linha `Telas:` do `processo/DESENVOLVIMENTO.md`. O registro em `processo/telas/` continua sendo a fonte que a Builder segue.
7. Faça o primeiro commit e push após autorização. Confira CI, proteção da `main` quando disponível e a [Fase 0](nucleo/01-fluxo-de-ponta-a-ponta.md#fase-0--descobrir-a-intenção). O primeiro PR da stack ajusta os comandos e o CI do projeto.

### Atualizar um projeto que já usa o método

Compare [VERSION](VERSION) e [CHANGELOG](CHANGELOG.md). Gere os modelos numa pasta temporária com as opções do projeto. Confira o diff preparado e aplique as mudanças aprovadas em uma branch, preservando ajustes locais do CI e dos harnesses.

## Os 7 princípios

1. **Alvo claro.** Defina o resultado e o aceite antes de construir.
2. **Impacto proporcional.** Use a trilha que cobre as consequências possíveis.
3. **Teste primeiro.** Para comportamento ou bug, veja o teste falhar antes da alteração.
4. **Uma mudança por branch e PR.** Integre depois de validar e conferir o CI.
5. **Revisão independente.** Aplique no Padrão e no Profundo e registre as evidências.
6. **Evidência antes do veredito.** Declare o que verificou e o que ainda está pendente.
7. **Portões explícitos.** A pessoa decide ações de produção, irreversíveis e demais gatilhos.

## Como este repositório cresce

| Onde | O que consultar |
|---|---|
| [`nucleo/`](nucleo/) | [Fluxo](nucleo/01-fluxo-de-ponta-a-ponta.md), [sessões](nucleo/02-sessoes-e-papeis.md), [testes](nucleo/03-skills-e-testes.md), [referências](nucleo/04-referencias-e-engenharia-reversa.md) e [Git e CI](nucleo/05-git-github-e-ci.md) |
| [`modelos/`](modelos/) | Harnesses, formulários, prompts e arquivos de projeto |
| [`decisoes/`](decisoes/) | Mudanças de regra e suas justificativas |
| [`planos/`](planos/) e [`scripts/`](scripts/) | Planos de mudança, gerador de projetos e verificador |

A retrospectiva fica na memória do projeto. Quando houver aprendizado reutilizável, registre a mudança de regra em uma decisão e leve a alteração do método por PR. Use `node scripts/verificar.mjs` antes de abrir o PR. [Instruções da sessão do método](CLAUDE.md)

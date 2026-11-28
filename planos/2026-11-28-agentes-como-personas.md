# Auditoria dos agentes contra as personas do Addy

Base: as cinco personas do [Agent Skills](https://github.com/addyosmani/agent-skills/tree/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/agents), o [guia de personas](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/docs/agents.md), o [catálogo de orquestração](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/references/orchestration-patterns.md) e a [configuração por agente](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/docs/advanced-per-agent-configuration.md). [Decisão 025](../decisoes/025-agentes-como-personas.md)

## Anatomia de uma persona do Addy

| Parte | No Addy | Nos harnesses antes |
|---|---|---|
| Frontmatter | `name` e `description` ("papel focado em ... Use para ...") | igual |
| Identidade | "You are an experienced ... Your role is ..." | ausente |
| Configuração | fora da persona: modelo e ferramentas num adaptador por agente | cabeçalho com Ferramenta, Esforço e Onde trabalha |
| Abordagem | seções numeradas com perguntas verificáveis | três parágrafos que apontavam para skills |
| Classificação | tabela de gravidade com ação (Critical a Info) ou rótulos de revisão (Critical, Required, Optional, Nit) | "crítico, importante, menor" |
| Resposta | modelo em markdown, com veredito e seções fixas | prosa |
| Regras | lista numerada | prosa |
| Composição | chame diretamente quando, chame por, não chame de outra persona | prosa com comandos do Orca |

## Agente por agente

| Agente | Lacuna principal | Correspondência no Addy | O que mudou |
|---|---|---|---|
| Lead | Revisava a qualidade sozinha e não tinha modelo de decisão | Fase de junção e decisão do `/ship`; aprovação única do `/build auto` | Revisão em leque com as personas, junção por dimensão, modelo de decisão de integração e a tabela de sessões como adaptador |
| Product | Não tinha modelo de saída nem separava confirmado de hipótese | `interview-me`, `idea-refine`, `spec-driven-development` | Passos de descoberta, requisitos e spec; modelo de requisitos para aprovação |
| Architect | Decisão sem modelo de opções | `api-and-interface-design`, `documentation-and-adrs`, `doubt-driven-development` | Passos da restrição ao ADR; modelo com opções, efeito nos consumidores e portão |
| Designer | Abordagem em prosa, sem modelo de entrega | `frontend-ui-engineering`, `accessibility-engineering` | Referências → identidade → telas em passos; modelo de telas e estados para aprovação |
| Backend | Coordenava em vez de construir; sem o ciclo do `/build` | `/build`, `incremental-implementation`, `test-driven-development`, `test-engineer` | Ciclo de fatias com teste primeiro, cobertura dos caminhos que quebram, paradas de risco e relatório da tarefa |
| Frontend | Idem, sem a verificação no navegador como passo | `/build`, `frontend-ui-engineering`, `browser-testing-with-devtools` | Desenho registrado, fatias com teste, navegador, acessibilidade e desempenho com honestidade de métrica |
| Ops | Idem, sem a prova de que a meta do CI é cobrada | `ci-cd-and-automation`, `shipping-and-launch`, `observability-and-instrumentation` | Mapa do que o merge aciona, meta vista falhar, recuperação ensaiada |
| Security | Sobrepunha-se à persona `security-auditor` na revisão de PR | `security-and-hardening`, `security-auditor` e a `security-audit` da Cloudflare | Fica com o mapa de riscos (STRIDE nas fronteiras) e a auditoria completa; a revisão de PR passa à persona; escala de gravidade do Addy |

## Tarefas

- [x] Reescrever o modelo e os oito harnesses na anatomia das personas.
- [x] Mover modelo, esforço e worktree para a tabela de sessões da Lead.
- [x] Trocar os rótulos de achado pelos do Addy no núcleo.
- [x] Verificações da anatomia no `verificar.mjs`, CHANGELOG e VERSION 13.0.0.

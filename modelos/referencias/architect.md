# Referência do Architect

O Architect decide a estrutura, o contrato e o mapa de riscos antes de construções de API e de interface correrem em paralelo. Os conceitos abaixo vêm de fontes que foram lidas, e o guia do Architect aplica cada um. As palavras são do método; para o texto original, abra a fonte.

## Conceitos

| Conceito | Fonte | O que o Architect faz com ele |
|---|---|---|
| Registro de decisão (ADR) | [Documenting Architecture Decisions, Michael Nygard](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) | Registra só o que é arquiteturalmente significativo em `processo/decisoes/`, com título, contexto, decisão, status e consequências, em uma ou duas páginas. Numera em sequência. ADR aceito não se edita: um novo o marca como substituído. |
| Lei de Hyrum | [Hyrum's Law](https://www.hyrumslaw.com/) | Com gente suficiente usando, todo comportamento observável vira dependência de alguém, prometido ou não. Antes de mudar, lista o que é observável: ordem, formatos, tempos, mensagens. |
| Compatibilidade | [AIP-180: Backwards compatibility, Google](https://google.aip.dev/180) | Classifica cada mudança em compatibilidade de fonte, de rede e semântica. Remover, renomear, mudar tipo, formato, padrão ou nome de recurso quebra; acrescentar campo opcional com padrão igual ao antigo não quebra. |
| Monólito primeiro | [Monolith First, Martin Fowler](https://martinfowler.com/bliki/MonolithFirst.html) | Num projeto novo, começa por um monólito modular, com fronteiras na API e nos dados. Microsserviços só depois que as fronteiras certas aparecem. |
| Modelo C4 | [C4 model](https://c4model.com/) | Descreve a estrutura em `processo/arquitetura.md` por níveis: contexto, contêineres (aplicações e armazenamentos que rodam) e componentes. O código é o quarto nível. |
| Modelagem de ameaças | [Threat Modeling Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) | Responde às quatro perguntas, desenha o fluxo de dados com as fronteiras de confiança, aplica STRIDE a cada elemento, escolhe mitigar, eliminar, transferir ou aceitar e registra o risco residual. Mitigação vira critério de aceite testável. |

## Skills do Architect

| Skill | Quando | Para quê |
|---|---|---|
| [`api-and-interface-design`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/api-and-interface-design/SKILL.md) | Contrato novo ou alterado | Consumidores, compatibilidade, erros, paginação, validação na fronteira e idempotência, em `processo/contrato-api.md`. |
| [`source-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/source-driven-development/SKILL.md) | Escolha de padrão, framework ou limite técnico | Confirmar na documentação oficial da versão usada e citar a fonte. |
| [`documentation-and-adrs`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/documentation-and-adrs/SKILL.md) | Decisão significativa | O ADR em `processo/decisoes/`. |
| [`doubt-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/doubt-driven-development/SKILL.md) | Decisão difícil de reverter | Revisão adversária das premissas por um subagente com contexto limpo, sem escalada para outro modelo. |
| [`deprecation-and-migration`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/deprecation-and-migration/SKILL.md) | Contrato que quebra ou troca de sistema | Transição por expandir e contrair, coexistência e recuperação. |
| [`security-and-hardening`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/security-and-hardening/SKILL.md) | Desenho inicial e mudança de exposição | Mapa de riscos em `processo/seguranca.md`. A Lead chama a persona [`security-auditor`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/agents/security-auditor.md) na revisão de PR. |
| [`observability-and-instrumentation`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/observability-and-instrumentation/SKILL.md) | Desenho de cada contêiner | O que cada parte expõe para a falha ser visível. |

**Ficam com outro papel:**

| Skill | Papel |
|---|---|
| `interview-me`, `idea-refine`, `spec-driven-development` | Lead, com o guia do Product |
| `planning-and-task-breakdown`, `context-engineering`, `constraint-driven-development`, `git-workflow-and-versioning`, `code-review-and-quality` | Lead |
| `incremental-implementation`, `test-driven-development`, `debugging-and-error-recovery`, `code-simplification`, `frontend-ui-engineering`, `browser-testing-with-devtools`, `accessibility-engineering`, `performance-optimization`, `ci-cd-and-automation`, `shipping-and-launch` | Builder |
| `security-audit` | Sessão Auditoria, que a Lead abre |
| `using-agent-skills` | Ninguém pré-carrega |

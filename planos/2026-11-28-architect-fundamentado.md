# Architect fundamentado

Terceiro agente montado como a Lead e o Product, agora como guia que a Lead aplica por padrão (decisão 028), com o mapa de riscos de segurança.

## Fontes lidas em 2026-11-28

| Fonte | Conceito aproveitado |
|---|---|
| [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) | ADR com título, contexto, decisão, status e consequências; aceito não se edita, é substituído |
| [Hyrum's Law](https://www.hyrumslaw.com/) | Todo comportamento observável vira dependência |
| [AIP-180](https://google.aip.dev/180) | Compatibilidade de fonte, de rede e semântica; o que quebra e o que não quebra |
| [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) | Monólito modular primeiro |
| [C4 model](https://c4model.com/) | Contexto, contêineres, componentes e código |
| [Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) | As quatro perguntas, fluxo de dados, fronteiras, STRIDE, respostas e risco residual |

## Tarefas

- [x] Verificações primeiro (42 falhas vistas).
- [x] Referência com os conceitos e a auditoria das 27 skills: 7 entram (`api-and-interface-design`, `source-driven-development`, `documentation-and-adrs`, `doubt-driven-development`, `deprecation-and-migration`, `security-and-hardening`, `observability-and-instrumentation`).
- [x] Guia do Architect: monólito primeiro, C4 em `processo/arquitetura.md`, lei de Hyrum e os três tipos de compatibilidade no contrato, modelagem de ameaças com STRIDE e risco residual, ADR em `processo/decisoes/` e a tabela de desculpas comuns.

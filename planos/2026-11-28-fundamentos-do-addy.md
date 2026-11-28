# Fundamentos nas fontes do Addy

A pessoa perguntou se as fontes dos agentes eram as que o Addy cita, e pediu que não houvesse divergência. Não eram todas. O README do Agent Skills diz que as skills se apoiam no livro *Software Engineering at Google* e no guia de práticas de engenharia do Google, e as skills nomeiam conceitos como a lei de Hyrum, a regra do Beyoncé, a pirâmide de testes, a cerca de Chesterton, o desenvolvimento em tronco, a pesquisa DORA, o OWASP e o STRIDE, a WCAG 2.2, os Core Web Vitals e o OpenTelemetry. Este plano refaz os fundamentos de cada agente sobre essas fontes, um agente por vez.

## Regra

- `fontes.json` (`conceitos`) lista as fontes aprovadas, cada uma com o motivo: as que o Addy cita, as duas fontes de skills e a documentação das ferramentas (Penpot).
- O verificador falha se a referência de um agente revisto citar uma fonte fora da lista. A lista de agentes revistos cresce a cada passo, até cobrir todos.
- Onde uma skill do Addy define o formato (ADR, tamanho de tarefa, critério de aceite, refinamento de ideia), o agente segue a skill.

## Divergências a corrigir

| Divergência | Agente | Correção |
|---|---|---|
| Formato do ADR do Nygard, sem data nem alternativas | Architect | O modelo de `documentation-and-adrs` |
| "Pequeno" pelo INVEST (semanas) | Product | O tamanho de `planning-and-task-breakdown` (XS a L; L ou mais se divide) |
| Aceite em Dado, Quando, Então obrigatório | Product | Critérios de sucesso específicos e testáveis, como em `spec-driven-development` |
| Árvore de oportunidades ao lado da `idea-refine` | Product | Só a `idea-refine` |

## Tarefas

- [x] **Lead.** Fontes trocadas pelos capítulos 5, 6, 2 e 24 do livro, o guia de práticas e a DORA. Saem as decisões tipo 1 e 2, o Tech Lead de Larson, a qualidade interna de Fowler e os capítulos do SRE. Lista de fontes aprovadas em `fontes.json` e a verificação.
- [x] **Product.** Saem os quatro riscos (Cagan), a árvore de oportunidades (Torres), o GOV.UK, o INVEST e o Dado, Quando, Então. Entram a `interview-me`, a `idea-refine`, a `spec-driven-development` e a `planning-and-task-breakdown` como fontes dos conceitos, e os capítulos 7 (objetivo, sinais e métricas) e 4 (engenharia para todos) do livro. O modelo de requisitos troca o aceite em cenário por critérios de sucesso testáveis e o maior risco por premissas.
- [ ] **Architect.**
- [ ] **Designer.**
- [ ] **Builder.**

# Alinhar o método ao Agent Skills e à Cloudflare

Pedido da pessoa em 2026-11-28: remover as divergências antes de moldar o método pelo repositório do Addy. O método passa a usar só duas fontes de skills: o [Agent Skills](https://github.com/addyosmani/agent-skills/tree/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74) (base) e a [`security-audit` da Cloudflare](https://github.com/cloudflare/security-audit-skill/tree/c1c8a8c). As telas continuam no fluxo, mas o Figma deixa de ser ferramenta base. [Decisão 023](../decisoes/023-addy-e-cloudflare-como-fontes.md)

## Divergências e destino

| # | Divergência encontrada | O que muda |
|---|---|---|
| 1 | A 10.0.0 tirou a Cloudflare, e o verificador a bloqueava. | O mapa de riscos e a revisão de PR usam `security-and-hardening` e `security-auditor`. A auditoria completa antes da primeira publicação usa a `security-audit` da Cloudflare, com o portão da pessoa. |
| 2 | O MCP do Figma exige as skills do Figma, e o método as proibia. | O Figma sai do método. O Designer desenha na ferramenta que o projeto escolher, e o registro em `processo/telas/` passa a ser a fonte. |
| 3 | `/build auto` só acha a spec em `SPEC.md`, `SPEC-*.md`, `docs/SPEC.md` ou `spec/`, e `/plan` grava em `tasks/`. O método usava `processo/specs/` e `processo/planos/`. | A spec vai para `SPEC.md` (ou `SPEC-<mudança>.md`) na raiz. O plano vai para `tasks/plan.md` e `tasks/todo.md`. Cada tarefa do plano é uma issue. |
| 4 | O Addy limita a orquestração a um nível e trata roteadores como erro. O método tinha Lead → especialista → Builder (Nested worker depth = 2). | A Lead é a sessão principal: abre cada sessão (especialista ou Builder) e junta os pareceres. Ninguém abaixo dela abre sessões. O Orca fica no padrão (Nested worker depth = 1). |
| 5 | Na Definição de Pronto do Addy, a pessoa aprova antes do merge. O método deixava a Lead integrar sem aprovação. | Como no `/build auto`: a aprovação do plano (ou de um pedido Básico explícito) cobre a integração das tarefas dele. Para nos mesmos pontos de risco do Addy. |
| 6 | O núcleo reescrevia TDD, navegador, metas, CI, Git e definição de pronto. | O núcleo passa a apontar para as skills e guarda só trilha, responsável, portão e onde fica a evidência. Metas e testes-guarda vão para o `CONSTRAINTS.md` de `constraint-driven-development`. |
| 7 | `/review` e `/ship` colidem com comandos do Claude Code. | O método usa `/agent-skills:<comando>` no Claude Code e `@<skill>` no Codex. |
| 8 | `constraint-driven-development` e `code-simplification` não eram usadas. | Entram no ciclo: as metas do projeto na Fase 2 e a simplificação na revisão e na manutenção. |
| 9 | O Addy tem um modelo de spec, e o método mantinha `modelos/modelo-spec.md`. | Sai `modelo-spec.md`. A spec segue `spec-driven-development` e cita os R-xx e as telas. |

**Mantidos de propósito**, porque vieram de pedido explícito da pessoa:

- **Branches:** as branches integradas continuam no GitHub (decisão 003). O Addy apaga a branch depois do merge.
- **Requisitos:** as fichas R-xx com peso ficam em `processo/requisitos.md` (decisão 015). O método passa a adotar as branches curtas e o PR de ~100 linhas do Addy.

## Tarefas

- [x] **1. Verificações primeiro.** Registrar no verificador o estado esperado das nove mudanças e ver as verificações falharem.
- [x] **2. Fontes e Figma.** Cloudflare na Fase 7, no Security, no README e nas referências. Figma fora do núcleo, dos modelos, do gerador e do README. Comandos com prefixo.
- [x] **3. Artefatos do Addy.** `SPEC.md` e `tasks/` no núcleo, no gerador, nos modelos e nos prompts. Sai `modelo-spec.md`.
- [x] **4. Orquestração de um nível.** Lead abre todas as sessões. Backend, Frontend e Ops passam a ser harnesses de quem constrói a tarefa. Núcleo 02, prompts e gerador.
- [x] **5. Aprovação pelo plano.** Integração direta no núcleo 01, no gerador e nos modelos.
- [x] **6. Núcleo enxuto.** Núcleo 03 e 05 apontam para as skills; definição de pronto e metas pelo Addy.
- [x] **7. Decisão, versão e verificação final.** Decisão 023, CHANGELOG 11.0.0 e o verificador verde.

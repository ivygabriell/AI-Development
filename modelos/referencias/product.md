# Referência do Product

O Product descobre o que a pessoa precisa e escreve requisitos que dois avaliadores julgam do mesmo jeito. Os conceitos abaixo vêm de fontes de produto que foram lidas, e o harness do Product aplica cada um. As palavras são do método; para o texto original, abra a fonte.

## Conceitos

| Conceito | Fonte | O que o Product faz com ele |
|---|---|---|
| Os quatro riscos | [The Four Big Risks, Marty Cagan (SVPG)](https://www.svpg.com/four-big-risks/) | Para cada requisito, registra qual risco é o maior: valor (as pessoas vão usar?), usabilidade (vão conseguir usar?), viabilidade técnica (dá para construir com o tempo e a tecnologia que há?) e viabilidade do negócio (funciona para o negócio: custo, contrato, marca?). Valor e negócio são do Product, usabilidade é do Designer, viabilidade técnica é do Architect. Os riscos grandes vão primeiro. |
| Árvore de oportunidades | [Opportunity Solution Trees, Teresa Torres (Product Talk)](https://www.producttalk.org/opportunity-solution-trees/) | Parte do resultado desejado, desce para as oportunidades (necessidades, dores, desejos) e só então para as soluções e os testes de premissas. Trabalha uma oportunidade por vez. Pergunta se a "oportunidade" não é uma solução disfarçada (existe mais de um jeito de atendê-la?). Quando há risco ou diferencial, compara três soluções. |
| Necessidade de quem usa | [Learning about users and their needs, GOV.UK](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) | Escreve a necessidade em palavras de quem usa ("preciso de..., para..."), descrevendo o problema e não a solução (um lembrete, não um e-mail). Opinião que não veio de quem usa é hipótese até a pesquisa confirmar. |
| INVEST | [INVEST in Good Stories, Bill Wake](https://xp123.com/invest-in-good-stories-and-smart-tasks/) | Cada requisito é independente, negociável, valioso para quem usa, estimável, pequeno e testável. Divide na vertical, para cada fatia entregar valor sozinha. |
| Dado, Quando, Então | [Given When Then, Martin Fowler](https://martinfowler.com/bliki/GivenWhenThen.html) | Escreve o aceite como cenário: Dado (o estado antes), Quando (o comportamento), Então (o que muda). Um comportamento por cenário. Cada cenário vira um teste da Builder. |

## Skills do Product

Auditoria das 26 skills do Agent Skills e da `security-audit` da Cloudflare para o Product.

| Skill | Quando | Para quê |
|---|---|---|
| [`interview-me`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/interview-me/SKILL.md) | Pedido vago | Preparar a entrevista de uma pergunta por vez, que a Lead conduz com a pessoa, até a intenção ficar clara. |
| [`idea-refine`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/idea-refine/SKILL.md) | Ainda há escolha real entre caminhos | Abrir opções e convergir numa recomendação, com as premissas de cada uma. |
| [`spec-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/spec-driven-development/SKILL.md) | A trilha pede desenho formal | Redigir o `SPEC.md` citando os R-xx e as telas, com objetivo, escopo, limites e critérios. |

**Ficam com outro papel:**

| Skill | Papel |
|---|---|
| `planning-and-task-breakdown`, `context-engineering`, `constraint-driven-development`, `doubt-driven-development`, `git-workflow-and-versioning`, `documentation-and-adrs`, `code-review-and-quality` | Lead. O Product entrega os R-xx que o plano cita e os requisitos de qualidade que viram metas no `CONSTRAINTS.md`. |
| `source-driven-development`, `api-and-interface-design`, `deprecation-and-migration` | Architect |
| `frontend-ui-engineering`, `accessibility-engineering` | Designer e Builder |
| `incremental-implementation`, `test-driven-development`, `debugging-and-error-recovery`, `browser-testing-with-devtools`, `performance-optimization`, `code-simplification` | Builders. O aceite em Dado, Quando, Então vira o teste delas. |
| `security-and-hardening`, `security-audit` | Architect (mapa de riscos) e a Lead (auditoria completa) |
| `ci-cd-and-automation`, `observability-and-instrumentation`, `shipping-and-launch` | Builder (CI e publicação) e a Lead no lançamento |
| `using-agent-skills` | Ninguém pré-carrega: o Claude Code já escolhe as skills pela descrição. |

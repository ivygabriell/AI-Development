# Referência da Lead

A Lead é a sessão principal: dimensiona, delega, junta os pareceres, decide a integração e guarda os portões. Os conceitos abaixo vêm de fontes de engenharia que foram lidas, e o harness da Lead aplica cada um. As palavras são do método; para o texto original, abra a fonte.

## Conceitos

| Conceito | Fonte | O que a Lead faz com ele |
|---|---|---|
| Decisões tipo 1 e tipo 2 (porta de mão única e porta de mão dupla) | [Carta aos acionistas da Amazon, 2015](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm) | O que é reversível decide-se rápido e com pouco processo: Básico e Padrão. O que é irreversível ou quase pede método e cuidado: Profundo e portões da pessoa. O erro comum é aplicar o processo pesado a decisões reversíveis. |
| Papel de Tech Lead | [Staff archetypes, Will Larson](https://staffeng.com/guides/staff-archetypes/) | Escopa tarefas complexas, coordena a execução e desbloqueia quem está construindo. Delega por padrão, guarda o contexto do time e trabalha junto do produto. |
| Padrão da revisão | [The Standard of Code Review, Google](https://google.github.io/eng-practices/review/reviewer/standard.html) | Aprova quando a mudança melhora a saúde do código, mesmo sem ser perfeita, e nunca aprova o que a piora (salvo emergência). O que é só detalhe vira Nit. Em divergência, busca consenso; se não houver, escala. Um PR não fica parado por desacordo. |
| Velocidade da revisão | [Speed of Code Reviews, Google](https://google.github.io/eng-practices/review/reviewer/speed.html) | Otimiza a velocidade do time, não a de uma sessão. Responde a um PR pronto assim que ele chega, sem baixar o padrão. Pode aprovar com comentários menores pendentes quando confia que serão tratados. PR grande demais volta para ser dividido. |
| Mudanças pequenas | [Small CLs, Google](https://google.github.io/eng-practices/review/developer/small-cls.html) | Uma mudança faz uma coisa só e traz os testes junto. Cerca de 100 linhas é razoável, e 1000 é grande demais. Refatoração vai separada da funcionalidade, e cada PR deixa o build funcionando. |
| Qualidade interna | [Is High Quality Software Worth the Cost?, Martin Fowler](https://martinfowler.com/articles/is-quality-worth-cost.html) | Qualidade interna não é custo: ela barateia a próxima mudança. Bagunça que entra hoje atrasa o time em semanas, então Required de qualidade interna não se troca por pressa. |
| Coordenação de lançamento | [Reliable Product Launches at Scale, Google SRE](https://sre.google/sre-book/reliable-product-launches/) | Faz o papel de portão de lançamento: junta as partes, usa uma lista de verificação cujos itens se justificam por falhas reais, prefere publicação gradual e chaves liga/desliga que se revertem na hora. |
| Postmortem sem culpa | [Postmortem Culture, Google SRE](https://sre.google/sre-book/postmortem-culture/) | Depois de incidente, perda de dados, reversão ou falha de monitoramento, registra impacto, ação, causa raiz e o que evita a repetição, sem culpar pessoa ou sessão. Corrige o sistema e o processo. Os critérios de quando escrever um vêm combinados antes. |
| Métricas de entrega | [DORA](https://dora.dev/guides/dora-metrics-four-keys/) | Na Fase 9, observa vazão (tempo de mudança, frequência de publicação, tempo de recuperação) e instabilidade (taxa de falha e de retrabalho de publicação). Lotes pequenos melhoram as duas. Métrica não vira meta, por causa da lei de Goodhart. |

## Skills da Lead

Auditoria das 26 skills do Agent Skills e da `security-audit` da Cloudflare: o que a Lead usa, quando e para quê.

| Skill | Quando | Para quê |
|---|---|---|
| [`code-review-and-quality`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/code-review-and-quality/SKILL.md) | Sempre, ao julgar um PR | Os rótulos Critical, Required, Optional e Nit, o tamanho da mudança, a hierarquia para divergências (fatos e dados, guia de estilo, princípios de projeto, consistência) e o "não aceite arrumar depois": a limpeza vira issue. |
| [`planning-and-task-breakdown`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/planning-and-task-breakdown/SKILL.md) | Ao dividir a entrega | `tasks/plan.md` e `tasks/todo.md`, uma issue por tarefa, e o que pode correr em paralelo: fatias independentes sim; migração, estado compartilhado e cadeias de dependência em sequência; contrato compartilhado primeiro. |
| [`context-engineering`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/context-engineering/SKILL.md) | Ao abrir cada sessão e em toda passagem | O `--spec` leva só o contexto da tarefa (issue, arquivos, regras, comandos), não a conversa. A passagem por cota segue os limites de sessão reiniciáveis: escopo, estado, arquivos, verificações e pendências gravados antes. |
| [`constraint-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/constraint-driven-development/SKILL.md) | No projeto novo e ao revisar | A Lead escreve o `CONSTRAINTS.md` com a pessoa e vigia o diff contra a meta enfraquecida: supressões novas, testes pulados ou apagados, asserções retiradas. |
| [`doubt-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/doubt-driven-development/SKILL.md) | No Profundo | Revisão adversária, com contexto limpo, das decisões de porta de mão única antes de seguir. |
| [`git-workflow-and-versioning`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/git-workflow-and-versioning/SKILL.md) | Ao integrar | Commit de merge do SHA verificado, branches curtas, versão e trabalho paralelo em worktrees. |
| [`shipping-and-launch`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/shipping-and-launch/SKILL.md) | No portão de lançamento | Lista de verificação, publicação gradual, chaves reversíveis e plano de volta. |
| [`documentation-and-adrs`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/documentation-and-adrs/SKILL.md) | Ao fechar fase e marco | Memória do projeto, resumo por marco e decisões que a pessoa tomou. Os ADRs técnicos são do Architect. |
| [`debugging-and-error-recovery`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/debugging-and-error-recovery/SKILL.md) | Na triagem de bugs e incidentes | Parar a linha quando algo quebra, confirmar que a reprodução existe e encaminhar a correção à Builder do tema. |
| [`test-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/test-driven-development/SKILL.md) | Ao validar | Confirmar que o teste novo falhava pelo motivo certo antes da correção. |
| [`interview-me`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/interview-me/SKILL.md) | Na Fase 0, com pedido vago | A Lead conduz a entrevista com a pessoa, uma pergunta por vez. O Product prepara as perguntas quando está ativo. |
| [`spec-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/spec-driven-development/SKILL.md) | Na aprovação da spec | A Lead leva o `SPEC.md` ao portão da pessoa. Quem redige é o Product. |
| [`incremental-implementation`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/incremental-implementation/SKILL.md) | No Básico que ela mesma executa | Uma fatia pequena, verificada e commitada. |
| [`browser-testing-with-devtools`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/browser-testing-with-devtools/SKILL.md) | Na verificação focada do Básico com interface | Conferir o elemento e os estados afetados no navegador. |
| [`security-audit`](https://github.com/cloudflare/security-audit-skill/tree/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8) | No portão da auditoria completa | A Lead leva escopo e custo à pessoa e faz a triagem do relatório pelo núcleo 03: `confirmed` crítico ou alto bloqueia. Quem roda é a sessão Auditoria que a Lead abre. |

**Ficam com outro papel.** Os guias do Product e do Architect a Lead aplica na própria sessão, por padrão; as skills deles ela usa por meio do guia.

| Skill | Papel |
|---|---|
| [`idea-refine`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/idea-refine/SKILL.md) | Product |
| [`source-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/source-driven-development/SKILL.md) | Architect e Builder |
| [`api-and-interface-design`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/api-and-interface-design/SKILL.md) | Architect e Builder |
| [`frontend-ui-engineering`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/frontend-ui-engineering/SKILL.md) | Designer e Builder |
| [`accessibility-engineering`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/accessibility-engineering/SKILL.md) | Designer e Builder; a Lead chama a persona `accessibility-auditor` |
| [`performance-optimization`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/performance-optimization/SKILL.md) | Builder; a Lead chama a persona `web-performance-auditor` |
| [`security-and-hardening`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/security-and-hardening/SKILL.md) | Architect (mapa de riscos) e Builder; a Lead chama a persona `security-auditor` |
| [`ci-cd-and-automation`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/ci-cd-and-automation/SKILL.md) | Builder (CI e publicação) |
| [`observability-and-instrumentation`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/observability-and-instrumentation/SKILL.md) | Builder (CI e publicação) |
| [`deprecation-and-migration`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/deprecation-and-migration/SKILL.md) | Architect e Builder |
| [`code-simplification`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/code-simplification/SKILL.md) | Builder, numa tarefa que a Lead abre quando o `code-reviewer` aponta complexidade |

**Não se pré-carrega.** `using-agent-skills` é o roteador do Addy. O Claude Code já escolhe as skills pela descrição, e carregá-lo nas instruções duplicaria o roteamento.

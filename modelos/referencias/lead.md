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

## Agent Skills

| Quando | Skill | O que registrar |
|---|---|---|
| Dividir a entrega | [`planning-and-task-breakdown`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/planning-and-task-breakdown/SKILL.md) e [`incremental-implementation`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/incremental-implementation/SKILL.md) | Uma tarefa com aceite verificável, dependências e evidência prevista. |
| Validar o PR | [`code-review-and-quality`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/code-review-and-quality/SKILL.md) e as personas `code-reviewer` e `test-engineer` | Comece pelo aceite e pelos testes. Junte os relatórios. |
| Integrar e publicar | [`git-workflow-and-versioning`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/git-workflow-and-versioning/SKILL.md) e [`shipping-and-launch`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/shipping-and-launch/SKILL.md) | Verifique o commit e o CI. Confira os portões antes de qualquer ação autorizada. |

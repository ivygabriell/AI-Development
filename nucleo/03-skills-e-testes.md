# 03 · Testes e auditoria de segurança

Escolha a [trilha por impacto](01-fluxo-de-ponta-a-ponta.md#impacto-da-tarefa) antes de escolher as skills e o alcance da verificação. As práticas vêm do [Agent Skills](https://github.com/addyosmani/agent-skills/tree/57d90c8b288b6d87787e6451f24af6e095ef4488) e, na auditoria completa, da [`security-audit` da Cloudflare](https://github.com/cloudflare/security-audit-skill/tree/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8) ([decisão 023](../decisoes/023-addy-e-cloudflare-como-fontes.md)). Este arquivo diz quando cada uma entra, quem decide e que evidência fica. O passo a passo está nas skills.

## Como carregar uma skill

Uma skill só vale quando é carregada. Citar o nome no harness não basta: o agente pode aplicar de memória o que lembra dela, e ninguém confere. Por isso, toda sessão carrega cada skill que o seu harness cita pela ferramenta Skill, com o nome completo (`agent-skills:<nome>`), antes do passo que a usa, nunca de memória ([decisão 033](../decisoes/033-skills-carregadas-de-fato.md)). Os comandos do Addy fazem o mesmo: `/agent-skills:build` manda carregar `agent-skills:incremental-implementation` e `agent-skills:test-driven-development`.

**O que cada PR exige:**

- **As skills fixas do papel.** Cada harness tem uma linha **Carregue sempre:**.
- **As skills dos cenários.** O PR declara `Papel:` e, no trabalho da Builder e da Lead, `Cenários:`, com os nomes do mapa de cenários do harness da Builder. Cada cenário exige as skills da sua linha.
- **As personas da trilha.** São as da tabela [Quanto verificar](01-fluxo-de-ponta-a-ponta.md#quanto-verificar):
  - no Básico, nenhuma;
  - no Padrão, `code-reviewer`, e também `test-engineer` acima do corte de 2 arquivos e 50 linhas;
  - no Profundo, as duas e `security-auditor`.
  A Lead cita o PR (`#N`) no pedido de cada persona.
- **As skills da Lead,** que ela carrega na sessão que integra.

**Como o registro é feito e conferido:**

- **Registro.** O hook `processo/hooks/registrar-skill.mjs` anota cada carga da ferramenta Skill, cada persona chamada e cada comando `/agent-skills:<nome>` que a pessoa digita. Cada anotação leva a branch e a sessão e vai para `registro-de-skills.jsonl`, no diretório comum do Git. Quem escreve é o Claude Code, não o agente, e o guarda impede que uma sessão escreva nesse arquivo.
- **Relatório.** A seção "Skills usadas" do PR é a saída de `node processo/scripts/skills-carregadas.mjs --pr N`, não a lista de memória da sessão.
- **Bloqueio.** No `gh pr merge`, o `guardar-integracao.mjs` compara o que o PR exige com o registro e bloqueia o merge, com a lista do que falta.

**O limite:** o registro prova que a skill foi carregada, não que foi seguida. Quem julga se ela foi seguida são as personas e os testes.

## Revisão de segurança

São duas fontes com papéis separados. `security-and-hardening` e a persona `security-auditor`, do Addy, cuidam do mapa de riscos e da revisão do dia a dia. A `security-audit` da Cloudflare faz a auditoria completa do repositório: reconhecimento, busca guiada por cobertura, validação adversária de cada candidato e relatório com os vereditos `confirmed`, `needs_validation` e `rejected`. O mapa de riscos sai do guia do Architect, que a Lead aplica. A revisão de cada PR é da persona `security-auditor`, chamada pela Lead. A auditoria completa roda numa sessão que a Lead abre com a skill da Cloudflare.

| Momento | Fonte | Resultado |
|---|---|---|
| Fase 2, primeiro mapa de riscos | `security-and-hardening` | Quem usa, os dados, as fronteiras de confiança e os controles, em `processo/seguranca.md`, e os controles como critérios de aceite. |
| Revisão de PR sensível ou correção de vulnerabilidade | `security-and-hardening` e a persona `security-auditor` | Veredito, achados com gravidade e correção verificável. |
| Fase 7, antes da primeira publicação e após mudança relevante de exposição ou controles | `security-audit` da Cloudflare, com escopo e custo aprovados pela pessoa ou dispensa registrada | Relatório privado, ledger de cobertura e triagem dos achados no mapa de riscos. |

**Na auditoria completa:**

- A Lead leva motivo, escopo, commit e limite ao portão da pessoa. A skill abre muitos subagentes, então é gatilho de custo.
- O relatório fica fora do repositório. O padrão da Cloudflare é `~/security-audit-skill/<repo>/run-<N>`, e evidência sensível só circula em canal privado.
- A skill só executa código do projeto numa sandbox imposta pelo sistema: sem rede, com ambiente limpo e limites de recurso. Sem essa sandbox, o que depender de execução fica como `needs_validation`.
- Cada achado `confirmed` vira uma issue de correção com teste defensivo. Um achado `confirmed` crítico ou alto bloqueia a publicação até a correção. Um `needs_validation` vira pendência com o fato que falta conferir, e o de infraestrutura vai para uma Builder de CI e publicação.
- Rodadas novas somam cobertura. Registre no mapa de riscos o commit e o que cada rodada cobriu.

## Testes: micro e macro

A prática é a de `test-driven-development`: o teste falha pelo motivo certo, o código mínimo o faz passar e a suíte inteira roda de novo. A escolha da camada segue a pirâmide da skill e a persona `test-engineer`. O CI obrigatório do projeto vale em todas as trilhas.

- **Micro** verifica o menor ponto alterado. Use TDD quando mudar comportamento ou corrigir bug. Num ajuste Básico só visual, de texto ou de documentação, verifique o antes e o depois.
- **Macro** verifica regressões pela suíte, pelo build, pela checagem de tipos e pela exploração do que o ajuste pode afetar.

Quanto testar e quantas revisões chamar em cada trilha está na tabela [Quanto verificar](01-fluxo-de-ponta-a-ponta.md#quanto-verificar) do núcleo 01, junto com o que não se gasta no Básico e no Padrão.

Bug segue `debugging-and-error-recovery`: reproduzir, localizar, reduzir, corrigir e proteger com o teste que falhava antes. Código difícil de ler, mas correto, passa por `code-simplification`, sem mudar o comportamento.

## Metas e testes-guarda

As metas do projeto ficam em `CONSTRAINTS.md`, escritas com `constraint-driven-development`: cobertura, acessibilidade, desempenho, privacidade e os testes-guarda que protegem decisões. Exemplos de teste-guarda: congelar arquivos aprovados, travar a publicação enquanto houver dados fictícios e procurar dado pessoal fora dos arquivos de conteúdo. Cada meta tem um comando no CI. O comando é visto falhando com uma violação conhecida antes de a meta contar como cobrada. Ninguém afrouxa uma meta, desliga uma checagem ou pula um teste para chegar ao verde; mudar uma meta é decisão da pessoa.

## Verificação no navegador

Quando a mudança aparece no navegador, a Lead confere o resultado de verdade. Use `browser-testing-with-devtools` com o Chrome DevTools MCP para DOM, console, rede e desempenho. Use `accessibility-engineering` e `performance-optimization` quando o risco pede. Para um parecer dedicado, peça `accessibility-auditor` ou `web-performance-auditor` (no Claude Code, `/agent-skills:a11y` e `/agent-skills:webperf`).

- No Básico, veja o elemento e os estados afetados.
- No Padrão e no Profundo, cubra os tamanhos de tela, idiomas, estados e preferências (como movimento reduzido) que podem regredir.
- Registre ambiente, dispositivo e a fonte de cada medida. O que só foi visto no código fica como potencial, e a métrica, como não medida.

## Definição de pronto

Vale a [Definição de Pronto do Addy](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/references/definition-of-done.md) (`definition-of-done`): o aceite da tarefa cumprido e a barra fixa do projeto atendida. O método acrescenta a profundidade por trilha:

1. **Básico:** o antes e o depois comprovam o ajuste e foram conferidos nos estados afetados.
2. **Padrão:** os testes novos de comportamento ou de bug falham antes e passam depois. As verificações do projeto e a revisão independente cobrem o alcance.
3. **Profundo:** as evidências cobrem os riscos levantados e os portões da ação foram atendidos. Para publicação de alto impacto, a validação inclui os sinais combinados após publicar.

A aprovação humana que a Definição de Pronto pede antes do merge é a do plano ou do pedido Básico. Um PR fora da lista do aprovo a Lead aprova sozinha, em qualquer trilha ([decisão 034](../decisoes/034-aprovacao-so-no-que-e-maior.md)), conforme a [integração direta](01-fluxo-de-ponta-a-ponta.md#integração-direta). Na [lista do aprovo](01-fluxo-de-ponta-a-ponta.md#o-que-pede-o-aprovo-da-pessoa), ela é o `aprovo #N` da pessoa para aquele PR. A lista cobre segurança, pagamentos, dados, contrato da API, publicação em produção, o que não se desfaz e as regras. Registre o resultado na issue ou no PR. Achados Critical ou Required bloqueiam a integração. Achados de segurança confirmados críticos ou altos bloqueiam a publicação.

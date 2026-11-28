# 03 · Testes e auditoria de segurança

Escolha a [trilha por impacto](01-fluxo-de-ponta-a-ponta.md#impacto-da-tarefa) antes de escolher as skills e o alcance da verificação. As práticas vêm do [Agent Skills](https://github.com/addyosmani/agent-skills/tree/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74) e, na auditoria completa, da [`security-audit` da Cloudflare](https://github.com/cloudflare/security-audit-skill/tree/c1c8a8c) ([decisão 023](../decisoes/023-addy-e-cloudflare-como-fontes.md)). Este arquivo diz quando cada uma entra, quem decide e que evidência fica. O passo a passo está nas skills.

## Revisão de segurança

São duas ferramentas com papéis separados. `security-and-hardening` e a persona `security-auditor`, do Addy, cuidam do mapa de riscos e da revisão do dia a dia. A `security-audit` da Cloudflare faz a auditoria completa do repositório: reconhecimento, busca guiada por cobertura, validação adversária de cada candidato e relatório com os vereditos `confirmed`, `needs_validation` e `rejected`. O Security conduz quando o projeto usa especialistas. Nos outros modos, a Lead conduz.

| Momento | Fonte | Resultado |
|---|---|---|
| Fase 2, primeiro mapa de riscos | `security-and-hardening` | Quem usa, os dados, as fronteiras de confiança e os controles, em `processo/seguranca.md`, e os controles como critérios de aceite. |
| Revisão de PR sensível ou correção de vulnerabilidade | `security-and-hardening`; no Claude Code, a persona `security-auditor`; no Codex, uma sessão independente com a skill | Veredito, achados com gravidade e correção verificável. |
| Fase 7, antes da primeira publicação e após mudança relevante de exposição ou controles | `security-audit` da Cloudflare, com escopo e custo aprovados pela pessoa ou dispensa registrada | Relatório privado, ledger de cobertura e triagem dos achados no mapa de riscos. |

**Na auditoria completa:**

- A Lead leva motivo, escopo, commit e limite ao portão da pessoa. A skill abre muitos subagentes, então é gatilho de custo.
- O relatório fica fora do repositório. O padrão da Cloudflare é `~/security-audit-skill/<repo>/run-<N>`, e evidência sensível só circula em canal privado.
- A skill só executa código do projeto numa sandbox imposta pelo sistema: sem rede, com ambiente limpo e limites de recurso. Sem essa sandbox, o que depender de execução fica como `needs_validation`.
- Cada achado `confirmed` vira uma issue de correção com teste defensivo. Um achado `confirmed` crítico ou alto bloqueia a publicação até a correção. Um `needs_validation` vira pendência com o fato que falta conferir, e o de infraestrutura vai ao Ops.
- Rodadas novas somam cobertura. Registre no mapa de riscos o commit e o que cada rodada cobriu.

## Testes: micro e macro

A prática é a de `test-driven-development`: o teste falha pelo motivo certo, o código mínimo o faz passar e a suíte inteira roda de novo. A escolha da camada segue a pirâmide da skill e a persona `test-engineer`. O CI obrigatório do projeto vale em todas as trilhas.

- **Micro** verifica o menor ponto alterado. Use TDD quando mudar comportamento ou corrigir bug. Num ajuste Básico só visual, de texto ou de documentação, verifique o antes e o depois.
- **Macro** verifica regressões pela suíte, pelo build, pela checagem de tipos e pela exploração do que o ajuste pode afetar.

| Trilha | Quem executa | Lead |
|---|---|---|
| Básico | Verifica o aceite e os efeitos imediatos. Registra evidência e confere o CI. | Confere o diff, a evidência e os estados afetados. |
| Padrão | TDD conforme a mudança, suíte e verificações aplicáveis do projeto. | Valida com contexto independente (`code-reviewer`, `test-engineer`), confere o teste e explora as regressões plausíveis. |
| Profundo | Verifica caminhos normais e de falha, com cobertura dos riscos registrados. Usa `doubt-driven-development` nas decisões de risco. | Valida com revisão independente e especialistas pertinentes. Em publicação de alto impacto, confere a recuperação e o resultado após publicar. |

Bug segue `debugging-and-error-recovery`: reproduzir, localizar, reduzir, corrigir e proteger com o teste que falhava antes. Código difícil de ler, mas correto, passa por `code-simplification`, sem mudar o comportamento.

## Metas e testes-guarda

As metas do projeto ficam em `CONSTRAINTS.md`, escritas com `constraint-driven-development`: cobertura, acessibilidade, desempenho, privacidade e os testes-guarda que protegem decisões. Exemplos de teste-guarda: congelar arquivos aprovados, travar a publicação enquanto houver dados fictícios e procurar dado pessoal fora dos arquivos de conteúdo. Cada meta tem um comando no CI. O comando é visto falhando com uma violação conhecida antes de a meta contar como cobrada. Ninguém afrouxa uma meta, desliga uma checagem ou pula um teste para chegar ao verde; mudar uma meta é decisão da pessoa.

## Verificação no navegador

Quando a mudança aparece no navegador, a Lead confere o resultado de verdade. Use `browser-testing-with-devtools` com o Chrome DevTools MCP para DOM, console, rede e desempenho. Use `accessibility-engineering` e `performance-optimization` quando o risco pede. Para um parecer dedicado, peça `accessibility-auditor` ou `web-performance-auditor` (no Claude Code, `/agent-skills:a11y` e `/agent-skills:webperf`).

- No Básico, veja o elemento e os estados afetados.
- No Padrão e no Profundo, cubra os tamanhos de tela, idiomas, estados e preferências (como movimento reduzido) que podem regredir.
- Registre ambiente, dispositivo e a fonte de cada medida. O que só foi visto no código fica como potencial, e a métrica, como não medida.

## Definição de pronto

Vale a [Definição de Pronto do Addy](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/references/definition-of-done.md) (`definition-of-done`): o aceite da tarefa cumprido e a barra fixa do projeto atendida. O método acrescenta a profundidade por trilha:

1. **Básico:** o antes e o depois comprovam o ajuste e foram conferidos nos estados afetados.
2. **Padrão:** os testes novos de comportamento ou de bug falham antes e passam depois. As verificações do projeto e a revisão independente cobrem o alcance.
3. **Profundo:** as evidências cobrem os riscos levantados e os portões da ação foram atendidos. Para publicação de alto impacto, a validação inclui os sinais combinados após publicar.

A aprovação humana que a Definição de Pronto pede antes do merge é a do plano ou do pedido Básico, conforme a [integração direta](01-fluxo-de-ponta-a-ponta.md#integração-direta). Registre o resultado na issue ou no PR. Achados críticos ou importantes bloqueiam a integração. Achados de segurança confirmados críticos ou altos bloqueiam a publicação.

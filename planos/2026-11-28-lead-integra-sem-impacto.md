# A Lead integra sozinha o que não tem impacto, e o README explica o uso

**Pedido da pessoa:** um README mais claro sobre como usar o método, e mais autonomia para a Lead integrar sozinha, "desde que não gere impacto". A [decisão 032](../decisoes/032-lead-integra-sem-impacto.md) registra a regra.

**Alvo:**
- A Lead integra sem esperar a pessoa todo PR sem impacto, inclusive o que nasceu dela.
- A pessoa entende pelo README, em sete passos, o que ela faz e o que a Lead faz.

## Tarefas

- [x] **Verificações antes:** a definição de "sem impacto" no núcleo 01 e o critério de autorização; o harness da Lead e a tabela de desculpas; o `DESENVOLVIMENTO.md` gerado; a tabela do `CLAUDE.md` do projeto; a Definição de Pronto; a figura; a decisão; a seção "Como usar" do README. Foram 24 falhas vistas antes.
- [x] **Núcleo 01, núcleo 03 e harness da Lead.**
- [x] **Projeto gerado:** `CLAUDE.md` e `DESENVOLVIMENTO.md`.
- [x] **README e figura de aprovação.**

**Evidência:**
- `node scripts/verificar.mjs` verde.
- `claude plugin validate .` passou.
- A figura foi conferida no Chrome.
- A política mecânica (check e hooks) já deixava passar Básico e Padrão sem área sensível; a mudança é só nas regras escritas.

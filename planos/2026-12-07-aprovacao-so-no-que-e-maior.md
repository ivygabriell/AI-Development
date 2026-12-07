# O aprovo #N só no que é maior, e o PR diz se espera a pessoa

**Pedido da pessoa (2026-12-07):** ser mais restrita nos PRs que pedem aprovação, só nos impactos maiores, como segurança, para confiar mais nos agentes. Ela também quer ver com clareza, no PR, se ele espera por ela. A decisão 034 vai registrar a regra.

**O que ela escolheu (perguntas na sessão):**
- **Continuam pedindo o `aprovo #N`:**
  - segurança: autenticação, sessão, permissões e segredos;
  - pagamentos;
  - dados: dados pessoais, migração e exclusão;
  - contrato da API;
  - publicação em produção;
  - o que não se desfaz com `git revert`;
  - as regras do método, que continuam sempre na lista, para que um agente não afrouxe o guarda que o vigia.
- **Passam para a Lead:** CI, infraestrutura e o resto da trilha Profundo. A trilha Profundo continua decidindo quanto verificar, com o leque completo de personas, mas sozinha deixa de pedir a aprovação dela.
- **No PR:** uma etiqueta (`precisa-da-sua-aprovacao` ou `lead-integra`), uma linha "Sua aprovação:" no topo da descrição e a conferência no CI.

**Alvo:**
1. **A política separa duas coisas:**
   - as áreas sensíveis continuam levando o PR ao Profundo;
   - só as áreas de `pedem_aprovacao` (em `processo/aprovacoes.json`), o `merge_publica` e a declaração da Lead pedem a pessoa.
2. **O PR declara `Sua aprovação: precisa | não precisa`,** com o motivo. A Lead declara "precisa" para o que o caminho dos arquivos não mostra: o que não se desfaz, uma vulnerabilidade, dados pessoais num arquivo comum, uma publicação fora do merge.
3. **O CI fica vermelho quando:**
   - falta a linha "Sua aprovação:";
   - a linha diz "não precisa" e a política diz que precisa;
   - a etiqueta não confere com a linha.
4. **O guarda continua exigindo o `aprovo #N`** quando a política diz que precisa, agora pela lista curta.
5. **O texto das regras e do README** diz a mesma coisa:
   - **regras:** núcleos 01 e 03, o harness da Lead, o `CLAUDE.md` e o `DESENVOLVIMENTO.md` gerados;
   - **README:** a figura de aprovação e "Como usar".

## Tarefas

- [x] **Verificações antes, vendo falhar:**
  - a política com `pedem_aprovacao`: workflow no Profundo sem aprovação; migração pede; `merge_publica` pede; a declaração "precisa" pede; "não precisa" com área da lista dá erro;
  - a etiqueta: a que falta e a que não confere;
  - o guarda;
  - os textos;
  - a figura.
- [x] **Política, modelo de `aprovacoes.json`, workflow do CI** (que passa a reagir à etiqueta) **e guarda.**
- [x] **Núcleo 01** (a lista do `aprovo #N` e o que a Lead integra sozinha), **núcleo 03, harness da Lead, `CLAUDE-projeto.md` e gerador.**
- [x] **Modelo de PR, README e figura de aprovação.**
- [x] **Decisão 034** (substitui em parte a 032), **CHANGELOG e versão 21.0.0.** É versão maior, porque muda quem autoriza.

**Evidência esperada:**
- `node scripts/verificar.mjs` verde.
- `claude plugin validate .` passou.
- A figura foi conferida no Chrome, nos temas claro e escuro.

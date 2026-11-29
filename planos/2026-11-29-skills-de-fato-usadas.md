# As skills são de fato carregadas, e o hook prova

**Pedido da pessoa:** "eu preciso que as skills sejam de fato usadas". A decisão 033 vai registrar a regra.

**Problema medido (2026-11-29):**
- Contamos as chamadas da ferramenta Skill nas 165 transcrições do computador. Nenhuma carregou uma skill `agent-skills:*`.
- As skills usadas foram do superpowers e do plugin `metodo` antigo.
- Os harnesses citam as skills pelo nome curto ("use `frontend-ui-engineering`") e nunca mandam carregá-las.
- A seção "Skills usadas" do relatório é declarada pela própria sessão, e nada a confere.

**Fatos testados** (sessão `claude -p` numa pasta de rascunho, com hooks de registro):
- `PreToolUse` e `PostToolUse` com `matcher: "Skill"` disparam quando o modelo carrega uma skill.
- A entrada desses hooks traz `tool_input.skill` com o nome completo, por exemplo `agent-skills:code-simplification`.
- Um comando digitado, como `/agent-skills:code-simplify`, chega ao `UserPromptSubmit` como texto.
- O próprio comando manda o modelo carregar a skill dele ("Invoke the agent-skills:… skill"), e o hook registrou essa carga.

**Alvo:**
1. Toda sessão carrega cada skill pela ferramenta Skill, com o nome completo `agent-skills:<nome>`, antes de aplicá-la. Ninguém aplica uma skill de memória.
2. Um hook do projeto registra cada carga de skill e cada persona chamada, por branch. O registro fica no diretório comum do Git, como o registro das aprovações.
3. As skills exigidas saem do próprio método, não do relato da sessão:
   - cada harness ganha uma linha **"Carregue sempre:"**;
   - o mapa de cenários da Builder diz as skills de cada cenário;
   - a trilha diz as personas.
4. A Lead não consegue integrar um PR sem as skills e as personas exigidas. O `guardar-integracao.mjs` bloqueia o `gh pr merge` e devolve a lista do que falta.
5. A seção "Skills usadas" do PR é gerada pelo registro, com `processo/scripts/skills-carregadas.mjs`. A sessão não a escreve de memória.

## Tarefas

- [x] **Verificações antes, vendo falhar** (`scripts/verificar.mjs`):
  - **a regra no núcleo 03 e nos cinco harnesses:**
    - carregar pela ferramenta Skill com o nome completo;
    - a linha "Carregue sempre:";
    - a desculpa "Já conheço essa skill";
  - **no modelo de PR:** os campos `**Papel:**` e `**Cenários:**`, e "Skills usadas" gerada pelo script;
  - **no projeto gerado:**
    - o hook novo no `claude-settings.json`;
    - os arquivos `processo/hooks/registrar-skill.mjs` e `processo/scripts/skills-carregadas.mjs`;
    - o nome do registro protegido no guarda;
  - **testes de comportamento dos hooks,** com entradas simuladas:
    - a carga é registrada na branch certa;
    - o merge sem a skill do cenário é bloqueado;
    - o merge com tudo carregado passa;
    - o Básico sem persona passa;
    - o Padrão sem `code-reviewer` é bloqueado;
    - escrever no registro pela sessão é bloqueado.
- [x] **Hook de registro** (`modelos/hooks/registrar-skill.mjs`):
  - **eventos:**
    - `PostToolUse` com `matcher: "Skill|Agent|Task"`;
    - `UserPromptSubmit` para o comando digitado pela pessoa;
  - **o que grava:** `{branch, skill, sessao, em}` e, para persona, o texto do pedido, que precisa citar `#N`.
  - **onde grava:** `skills-carregadas.json`, no `git rev-parse --git-common-dir`. É o mesmo arquivo para todas as worktrees.
- [x] **Exigência no merge** (`guardar-integracao.mjs` e `politica-de-integracao.mjs`):
  - **o que lê no PR:** o papel e os cenários do corpo, e a branch da cabeça;
  - **o que lê no projeto:**
    - a linha "Carregue sempre:" do harness do papel, em `processo/agentes/`;
    - as skills dos cenários, no mapa do harness da Builder;
    - as personas da trilha. No Básico não há persona. No Padrão, `code-reviewer`, mais `test-engineer` acima do corte de 2 arquivos e 50 linhas. No Profundo, as duas e `security-auditor`;
  - **o que faz:** compara com o registro e bloqueia, com a lista do que falta;
  - **no CI:** a política só confere se os campos `Papel` e `Cenários` existem e são válidos, porque o registro é local.
- [x] **Relatório gerado:**
  - `modelos/skills-carregadas.mjs --branch <b>` imprime a lista para a seção "Skills usadas" do PR;
  - a Builder cola essa saída no PR, e a Lead confere com o mesmo comando.
- [x] **Regras escritas:**
  - **núcleo 03:** "Como carregar uma skill" e a prova pelo registro;
  - **os cinco harnesses:** a linha "Carregue sempre:", a regra de carregar pelo nome completo e a desculpa nova;
  - **modelo de PR:** os campos novos;
  - **`CLAUDE-projeto.md`:** o uso das skills;
  - **`DESENVOLVIMENTO.md` gerado:** o mesmo;
  - **README:** "Como saber se as skills foram usadas".
- [x] **Gerador e atualização:**
  - `novo-projeto.sh` copia o hook e o script novos;
  - `/metodo:atualizar-projeto` os traz para os projetos que já existem.
- [x] **Decisão 033, CHANGELOG e versão 20.0.0.** É versão maior, porque muda uma regra do núcleo e acrescenta um portão.

**Evidência esperada:**
- `node scripts/verificar.mjs` verde, com os testes de comportamento dos hooks.
- `claude plugin validate .` passou.
- **Uma sessão real `claude -p` num projeto de rascunho gerado pelo `novo-projeto.sh`:**
  - a carga de `agent-skills:test-driven-development` aparece no registro;
  - o `gh pr merge` simulado é bloqueado sem ela.

**Fora do escopo:**
- **Obrigar a sessão a carregar uma skill no meio do trabalho, antes de editar código.** O portão fica no merge, onde a política já trabalha. Um bloqueio no Edit pararia as sessões a cada arquivo.
- **Provar que a sessão seguiu o conteúdo da skill.** O registro prova que ela foi carregada. Quem julga se foi seguida são a revisão das personas e os testes.

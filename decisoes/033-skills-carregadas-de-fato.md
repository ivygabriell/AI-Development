# 033 · As skills são carregadas de fato, e o registro prova

**Data:** 2026-11-29
**Status:** aceita por pedido explícito da pessoa ("eu preciso que as skills sejam de fato usadas"). Testada com hooks numa sessão real, sem caso de projeto ainda.

## Contexto

A pessoa notou que não via mais as skills sendo usadas. Contamos as chamadas da ferramenta Skill nas 165 transcrições do computador dela, e nenhuma carregou uma skill `agent-skills:*`. As que apareciam eram do superpowers e do plugin `metodo` antigo. O Agent Skills só entrou no Claude Code dela com a passagem do método a plugin ([decisão 030](030-metodo-como-plugin.md)).

Havia também uma falha do próprio método:
- Os harnesses citavam as skills pelo nome curto ("use `frontend-ui-engineering`") e nunca mandavam carregá-las. O agente podia aplicar de memória o que lembrava da skill.
- A seção "Skills usadas" do relatório da Builder era declarada pela própria sessão, e nada a conferia.

**Fatos testados** (sessão `claude -p` numa pasta de rascunho, com hooks que gravavam a entrada):
- `PreToolUse` e `PostToolUse` com `matcher: "Skill"` disparam quando o modelo carrega uma skill.
- A entrada desses hooks traz `tool_input.skill` com o nome completo, por exemplo `agent-skills:code-simplification`.
- Um comando digitado, como `/agent-skills:code-simplify`, chega ao `UserPromptSubmit` como texto.
- O próprio comando manda o modelo carregar a skill dele ("Invoke the agent-skills:… skill"), como fazem todos os comandos do Addy.

## Decisão

1. **Carregar, não lembrar.** Toda sessão carrega cada skill que o seu harness cita pela ferramenta Skill, com o nome completo (`agent-skills:<nome>`), antes do passo que a usa, nunca de memória. Cada harness tem uma linha **Carregue sempre:** com as skills fixas do papel.
2. **O registro é do Claude Code.** O hook `processo/hooks/registrar-skill.mjs` (`PostToolUse` com `Skill|Agent|Task`, e `UserPromptSubmit` para o comando digitado) anota cada carga e cada persona chamada, com a branch e a sessão. As anotações vão para `registro-de-skills.jsonl`, no diretório comum do Git. O guarda impede que uma sessão escreva nesse arquivo.
3. **O que se exige sai do método.** A política lê o `Papel:` e os `Cenários:` do PR. Ela exige:
   - as skills do papel;
   - as skills de cada cenário, pelo mapa do harness da Builder;
   - as personas da trilha, pela tabela "Quanto verificar";
   - as skills da Lead, na sessão que integra.

   A Lead cita o PR (`#N`) no pedido de cada persona, e é por esse número que o registro liga o parecer ao PR.
4. **Bloqueio no merge.** O `guardar-integracao.mjs` compara o que o PR exige com o registro e bloqueia o `gh pr merge`, com a lista do que falta.
5. **Relatório gerado.** A seção "Skills usadas" do PR é a saída de `node processo/scripts/skills-carregadas.mjs --pr N`.

## Alternativas consideradas

- **Pré-carregar `using-agent-skills` num hook `SessionStart`.** É o que o Addy oferece para os ambientes sem escolha nativa de skills. O próprio Addy recomenda não ligar esse hook no Claude Code, que já escolhe pela descrição. Além disso, ele não provaria nada: injeta o texto da meta-skill, mas não registra o que foi carregado.
- **Bloquear a edição de código sem as skills carregadas.** O bloqueio pararia a sessão a cada arquivo, e o cenário só fica claro no meio do trabalho. O portão ficou no merge, onde a política já trabalha.
- **Conferir no CI.** O registro é local, porque as sessões rodam na máquina da pessoa. O CI confere só se `Papel:` e `Cenários:` existem e são válidos.

## Consequências

- **Prova de carga, não de uso:** o registro prova que a skill foi carregada, não que foi seguida. Quem julga se foi seguida são as personas e os testes.
- **Momento da carga:** uma sessão pode carregar a skill tarde, só para passar no guarda. O registro guarda a hora de cada carga, e a Lead a compara com os commits quando desconfiar.
- **Toda PR declara `Papel:`.** A Builder e a Lead declaram também `Cenários:`. O mapa da Builder ganha o cenário "Documentação".
- **Os projetos que já existem** recebem o hook, o script e os harnesses novos com `/metodo:atualizar-projeto`.
- **Arquivos:**
  - **regras:** núcleo 01 ("Como a regra é garantida"), núcleo 03 ("Como carregar uma skill"), os cinco harnesses, o modelo de PR e `modelos/CLAUDE-projeto.md`;
  - **código:** a política, o `registro.mjs`, o `guardar-integracao.mjs`, o hook e o script novos e o `claude-settings.json`;
  - **o resto:** o gerador, o README e o verificador.

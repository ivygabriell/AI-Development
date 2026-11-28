# Instruções para as sessões deste projeto

Este arquivo é lido automaticamente por qualquer sessão do Claude Code aberta nesta pasta. Ele foi gerado pelo método de desenvolvimento; ajuste-o à medida que o projeto decidir.

Versão do método: {{VERSAO}}

@processo/DESENVOLVIMENTO.md
@processo/memoria-do-projeto.md

Tudo o que é do processo (regras, requisitos, telas, harnesses, memória, scripts de worktree) fica em `processo/`: a raiz é do código. As exceções são os artefatos que os comandos do Agent Skills procuram em caminho fixo: `SPEC.md`, `SPEC-<mudança>.md`, `CONSTRAINTS.md` e `tasks/`. A documentação do produto usa a própria pasta (`docs/`), que não é do método.

## Como as sessões trabalham aqui

- **Responda em português.** Nomes de comandos e código ficam como são. Pronomes não declarados: use o neutro.
- **Consulte o método na cópia local de AI Development.** O núcleo está em `nucleo/` e os exemplos estão em `modelos/`. Se a localização não estiver registrada em `processo/DESENVOLVIMENTO.md`, peça à Lead.
- **Siga a trilha de impacto da tarefa.** A Lead classifica pelo núcleo 01. Defina o alvo, escreva o teste antes do código quando mudar comportamento ou corrigir bug e registre a evidência prevista.
- **Use o Agent Skills.** Aplique as skills do ciclo do núcleo 01 nos caminhos e portões deste projeto. No Claude Code, os comandos levam o prefixo `/agent-skills:` (por exemplo, `/agent-skills:build auto`). Use as personas quando a Lead pedir parecer especializado.
- **Metas e artefatos do Agent Skills.** A spec fica em `SPEC.md` (ou `SPEC-<mudança>.md`), o plano em `tasks/plan.md` e `tasks/todo.md`, e cada tarefa é uma issue do GitHub. Se houver `CONSTRAINTS.md`, leia-o antes de escrever código; não o enfraqueça para uma mudança passar.
- **Comece lendo a memória** (`processo/memoria-do-projeto.md`) e atualize-a ao fim de cada fase, numa branch, junto com o trabalho da fase.
- **O método é só leitura.** Nunca altere a cópia do método. Registre aprendizados na memória do projeto e proponha ajustes de processo na Fase 9.
- **Só o Claude Code.** Todas as sessões rodam no Claude Code com `claude-opus-5-5`; no Orca, use `--agent claude --model claude-opus-5-5`. No Padrão e no Profundo, a revisão independente vem de uma persona do Agent Skills ou de outra sessão. Em passagem por cota, registre commit, branch e ponto de retomada na issue.
- **Orquestração com o Orca**: se este projeto roda no Orca, a Lead coordena e cada agente supervisionado é uma Builder. A Lead usa o prompt `modelos/prompt-lead-orca.md` do método; os agentes nunca integram e perguntam à Lead com `orca orchestration ask`, nunca à pessoa; o que aciona um gatilho de aprovação (deploy, o irreversível, o merge com gatilho) passa por um portão que só a pessoa resolve; o resto a Lead decide e registra (seção Aprovações do `processo/DESENVOLVIMENTO.md`). Quando back e front são construídos em tarefas paralelas, o contrato da API é fechado e aprovado antes de qualquer tarefa de construção.
- **Com agentes especialistas**: se o projeto tem `processo/agentes/`, cada agente (a Lead, os especialistas) lê primeiro o seu harness ali e atua dentro dele: o harness manda; o que se consulta informa. A Lead abre todas as sessões no Orca, especialistas e Builders, e nenhuma sessão abre outra (um nível de orquestração).
- **Método mais novo:** compare a versão deste projeto com o arquivo `VERSION` do método e consulte o `CHANGELOG.md` antes de propor a atualização.
- **Requisitos e telas.** Cite os R-xx de `processo/requisitos.md` quando aplicáveis. Implemente as telas aprovadas e registradas em `processo/telas/`, que é a fonte do desenho. A Lead aprova ajustes básicos dentro da identidade e do fluxo aprovados. Se o desenho mudar, atualize o desenho e o registro em `processo/telas/` antes do código. Requisito ou tela nova passa pela pessoa.
- **Bugs** seguem o "Ciclo de um bug" do método: issue com o formulário de bug, triagem da Lead, teste que falha por causa do bug antes da correção. Bug achado **fora do escopo** da tarefa vira issue nova; não cresça a tarefa.
- **Política de integração.** Os hooks deste projeto (`.claude/settings.json`) e o check "Política de integração" fazem valer a regra de `processo/aprovacoes.json`: o merge só passa como `gh pr merge N --merge --match-head-commit <SHA>`, com a trilha coerente e, quando preciso, com a aprovação que a pessoa escreve como `aprovo #N`. Nenhuma sessão escreve essa frase nem mexe no registro de aprovações.
- **Integração direta.** Use os critérios do núcleo 01 e os gatilhos em `processo/DESENVOLVIMENTO.md`. A Lead integra e registra quando aceite, CI, revisão e autorizações estão completos. Se houver gatilho pendente para merge ou deploy, obtenha a autorização antes. Nunca use `push --force`.

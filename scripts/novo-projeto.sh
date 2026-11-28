#!/usr/bin/env bash
# Prepara um projeto novo com os modelos do método.
# Uso: scripts/novo-projeto.sh <pasta-do-projeto> [--agente claude|codex] [--especialistas]
#   <pasta-do-projeto>  pasta que já existe (de preferência um repositório Git novo)
#   --agente            põe todos os papéis, inclusive a Lead, numa ferramenta só: claude ou codex (decisão 013);
#                       sem ele, a Lead e Product, Architect, Frontend e Designer ficam no Claude Code, e Backend, Security e Ops no Codex
#   --especialistas     modo com agentes especialistas: copia os harnesses para processo/agentes/
# Copia: formulários de tarefa e de bug (com o config.yml que desliga a issue em branco), modelo de PR, CI, scripts de worktree, e cria CLAUDE.md, AGENTS.md (para o Codex),
# processo/DESENVOLVIMENTO.md e processo/memoria-do-projeto.md carimbados com a versão do método. Nunca sobrescreve arquivos existentes.
# Se o projeto já tem CLAUDE.md ou AGENTS.md, não os toca: só avisa.
set -euo pipefail

raiz="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
uso="Uso: scripts/novo-projeto.sh <pasta-do-projeto> [--agente claude|codex] [--especialistas]"

if [[ $# -lt 1 ]]; then
  echo "$uso" >&2
  exit 1
fi

# As opções podem vir em qualquer posição. O único argumento posicional é a pasta.
especialistas=0
agente=""
restantes=()
args=("$@")
i=0
while [[ $i -lt ${#args[@]} ]]; do
  arg="${args[$i]}"
  if [[ "$arg" == "--especialistas" ]]; then
    especialistas=1
  elif [[ "$arg" == "--agente" ]]; then
    i=$((i + 1))
    agente="${args[$i]:-}"
    [[ -n "$agente" ]] || { echo "--agente precisa de um valor: claude ou codex." >&2; exit 1; }
  elif [[ "$arg" == --agente=* ]]; then
    agente="${arg#--agente=}"
    [[ -n "$agente" ]] || { echo "--agente precisa de um valor: claude ou codex." >&2; exit 1; }
  else
    restantes+=("$arg")
  fi
  i=$((i + 1))
done
case "$agente" in
  "") nome_agente="" ;;
  claude) nome_agente="Claude Code" ;;
  codex) nome_agente="Codex" ;;
  *)
    echo "Ferramenta inválida: '$agente'. Use --agente claude ou --agente codex (todos os papéis numa ferramenta só)." >&2
    exit 1
    ;;
esac
if [[ ${#restantes[@]} -ne 1 ]]; then
  echo "$uso" >&2
  exit 1
fi
alvo="${restantes[0]}"

if [[ ! -d "$alvo" ]]; then
  echo "A pasta $alvo não existe. Crie o repositório do projeto primeiro." >&2
  exit 1
fi
alvo="$(cd "$alvo" && pwd)"

versao="$(tr -d '[:space:]' < "$raiz/VERSION")"

# origem|destino (relativo ao projeto)
copias=(
  "modelos/issue-tarefa.yml|.github/ISSUE_TEMPLATE/tarefa.yml"
  "modelos/issue-bug.yml|.github/ISSUE_TEMPLATE/bug.yml"
  "modelos/issue-config.yml|.github/ISSUE_TEMPLATE/config.yml"
  "modelos/pull_request_template.md|.github/pull_request_template.md"
  "modelos/ci-node.yml|.github/workflows/ci.yml"
  "modelos/nova-tarefa.sh|processo/scripts/nova-tarefa.sh"
  "modelos/remover-tarefa.sh|processo/scripts/remover-tarefa.sh"
  "modelos/memoria-do-projeto.md|processo/memoria-do-projeto.md"
  "modelos/modelo-requisitos.md|processo/requisitos.md"
)
gerados=("processo/DESENVOLVIMENTO.md" "processo/telas")
[[ $especialistas -eq 1 ]] && gerados+=("processo/agentes")

# Antes de escrever qualquer coisa, garante que nada será sobrescrito
conflitos=()
for item in "${copias[@]}"; do
  destino="${item#*|}"
  [[ -e "$alvo/$destino" ]] && conflitos+=("$destino")
done
for destino in "${gerados[@]}"; do
  [[ -e "$alvo/$destino" ]] && conflitos+=("$destino")
done
if [[ ${#conflitos[@]} -gt 0 ]]; then
  echo "Nada foi alterado. Estes arquivos já existem em $alvo:" >&2
  printf '  - %s\n' "${conflitos[@]}" >&2
  exit 1
fi

for item in "${copias[@]}"; do
  origem="${item%%|*}"
  destino="${item#*|}"
  mkdir -p "$alvo/$(dirname "$destino")"
  cp "$raiz/$origem" "$alvo/$destino"
done
chmod +x "$alvo/processo/scripts/nova-tarefa.sh" "$alvo/processo/scripts/remover-tarefa.sh"

# Modo com agentes especialistas (decisão 008): os harnesses vão para processo/agentes/, sem o modelo
if [[ $especialistas -eq 1 ]]; then
  mkdir -p "$alvo/processo/agentes"
  for h in "$raiz"/modelos/agentes/*.md; do
    [[ "$(basename "$h")" == _* ]] && continue
    cp "$h" "$alvo/processo/agentes/"
  done
fi

# CLAUDE.md do projeto: toda sessão já nasce com o contexto
if [[ -e "$alvo/CLAUDE.md" ]]; then
  echo "AVISO: o CLAUDE.md já existe e não foi alterado; acrescente a ele as linhas @processo/DESENVOLVIMENTO.md e @processo/memoria-do-projeto.md." >&2
else
  sed -e "s|{{VERSAO}}|$versao|g" "$raiz/modelos/CLAUDE-projeto.md" > "$alvo/CLAUDE.md"
fi

# AGENTS.md do projeto: o Codex lê este arquivo, não o CLAUDE.md (decisão 013)
if [[ -e "$alvo/AGENTS.md" ]]; then
  echo "AVISO: o AGENTS.md já existe e não foi alterado; acrescente a ele a leitura do CLAUDE.md, do processo/DESENVOLVIMENTO.md e da memória (modelo: modelos/AGENTS-projeto.md do método)." >&2
else
  sed -e "s|{{VERSAO}}|$versao|g" "$raiz/modelos/AGENTS-projeto.md" > "$alvo/AGENTS.md"
fi

linha_especialistas=""
if [[ $especialistas -eq 1 ]]; then
  linha_especialistas="- Com agentes especialistas: cada agente lê primeiro o seu harness em \`processo/agentes/\` e atua dentro dele. A Lead abre todas as sessões, especialistas e Builders, e nenhuma sessão abre outra. No Orca, mantenha o padrão Settings → Orchestration → Nested worker depth = 1."
fi

# Ferramenta padrão de cada papel (decisão 013): a mista, ou uma só com --agente
ferramenta() { if [[ -n "$nome_agente" ]]; then echo "$nome_agente"; else case "$1" in Backend|Security|Ops) echo "Codex" ;; *) echo "Claude Code" ;; esac; fi; }
tabela_papeis=""
for papel in Lead Product Architect Frontend Designer Backend Security Ops; do tabela_papeis+="| $papel | $(ferramenta "$papel") |"$'\n'; done
lead="$(ferramenta Lead)"

mkdir -p "$alvo/processo/telas"
cat > "$alvo/processo/telas/README.md" <<'DOC'
# Telas aprovadas

O registro das telas aprovadas pela pessoa (decisões 015 e 023 do método). É a fonte do desenho: o código segue só o que está aqui. A cada aprovação, o Designer (sem o modo com especialistas, a Lead) acrescenta, num PR: uma captura por tela e estado (`R-NN-nome-estado.png`), a data e onde está o original, e atualiza `tokens.json` e o catálogo `design-system.md`. Toda mudança de tela começa no desenho e neste registro, antes do código. Projeto sem interface: escreva "sem interface" nesta linha e deixe a pasta assim.

| Tela | Requisitos | Estados | Aprovada em | Onde está o original |
|---|---|---|---|---|
DOC
cat > "$alvo/processo/DESENVOLVIMENTO.md" <<DOC
# Como desenvolvemos este projeto

Versão do método: $versao
Lead: $lead
Telas: (onde o desenho fica; o registro em processo/telas/ é a fonte; "sem interface" se não houver)

Consulte o núcleo e os modelos na cópia local do método. Este documento registra o que vale neste projeto.

## Regras que valem aqui

1. **Alvo antes de construir.** Entender, escrever de volta, desenhar e só então construir.
2. **Uma mudança, uma branch.** Nunca commit direto na \`main\`; tudo entra por Pull Request com o CI verde.
3. **Teste primeiro nas mudanças de comportamento e correções de bugs.** Toda tarefa tem evidência e passa pelo CI obrigatório.
4. **A Lead valida antes de integrar.** A trilha define o alcance e quando a revisão precisa ser independente.
5. **As branches integradas ficam no GitHub.** A Lead integra com \`gh pr merge N --merge --match-head-commit <SHA-verificado>\`, sem \`--delete-branch\`.
6. **A pessoa decide o que tem impacto grande** (seção Aprovações, abaixo); o resto a Lead decide e registra.

## Ferramenta por papel

Cada sessão usa a ferramenta do seu papel; a Builder usa a do papel da tarefa (a Lead a abre com o harness desse papel) e vai para a outra quando a cota aperta (com passagem pela issue). No Orca: \`--agent claude --model claude-opus-5-5\` (Claude Code) ou \`--agent codex --model gpt-6.1-sol\` (Codex). Mudar esta tabela é uma decisão da pessoa, registrada na memória.

| Papel | Ferramenta padrão |
|---|---|
$tabela_papeis
## Aprovações

Uma decisão é da pessoa quando aciona pelo menos um gatilho. Ela muda **o que** será construído, é difícil ou impossível de desfazer, atinge usuários reais, custa dinheiro ou muita cota, aceita um risco de segurança ou de dados pessoais ou muda as regras do jogo. Sem gatilho, a Lead decide e registra. Na dúvida, sobe para a pessoa. Para integrar, confira escopo, CI e validação. Se o merge publicar em produção, obtenha a autorização antes dele. Consulte "Portões de aprovação" no núcleo 01 e registre aqui as decisões específicas deste projeto.

- (nenhum ajuste ainda)

## Integração direta

A Lead integra o PR com aceite no escopo, CI e revisões da trilha no SHA verificado, regras da branch atendidas e autorizações resolvidas. No Básico, use verificação focada. No Padrão, use revisão independente e, quando houver duas ferramentas, revisão cruzada. No Profundo, use revisão especializada, recuperação prevista e autorização escrita que cubra a integração. Um merge que publica exige autorização de publicação. Consulte os critérios completos no núcleo 01.

## Impacto da tarefa

- **Básico** para ajuste local e reversível com aceite curto, evidência focada e CI verde.
- **Padrão** para mudança de comportamento ou efeito compartilhado com escopo conhecido, teste e revisão independente.
- **Profundo** para vulnerabilidade, efeito alto em produção, ação difícil de desfazer ou risco relevante a dados, acesso ou disponibilidade. Registre os riscos, como conter ou recuperar e as aprovações aplicáveis.

A Lead registra a trilha, o motivo, a verificação e o portão aplicável na issue ou no PR. Se o alcance mudar, reclassifica antes de seguir. Consulte "Impacto da tarefa" no núcleo 01.

## Agent Skills

Use o ciclo do núcleo 01, só com o Agent Skills e a \`security-audit\` da Cloudflare. Os artefatos ficam nos caminhos do Addy: a spec em \`SPEC.md\` (ou \`SPEC-<mudança>.md\`), o plano em \`tasks/plan.md\` e a lista em \`tasks/todo.md\`, com uma issue por tarefa, e as metas em \`CONSTRAINTS.md\`. No Claude Code, os comandos levam o prefixo (\`/agent-skills:spec\`, \`/agent-skills:plan\`, \`/agent-skills:build auto\`). A aprovação do plano pela pessoa cobre a integração das tarefas dele. A issue guarda o aceite e a evidência da tarefa. Antes de seguir para a próxima, registre o comando e o resultado da verificação.

## Comandos do projeto

- Cópia local do método: (preencha o caminho para consultar o núcleo e os modelos)

- Testes: (preencha)
- Tipos / lint: (preencha)
- Build: (preencha)
- Servidor local: (preencha)

## Tarefas e sessões

- Tarefas: issues com o formulário de tarefa (\`.github/ISSUE_TEMPLATE/tarefa.yml\`). Bugs: o formulário de bug (\`.github/ISSUE_TEMPLATE/bug.yml\`) e o "Ciclo de um bug" do método.
- Worktrees: \`processo/scripts/nova-tarefa.sh <tipo> <slug>\` e \`processo/scripts/remover-tarefa.sh <tipo> <slug>\`.
- Com o Orca: a Lead distribui as tarefas aos agentes (\`orca orchestration worker-start\`); o Orca cria e remove as worktrees, e os scripts acima ficam para quem trabalha sem ele. Prompt: \`modelos/prompt-lead-orca.md\` do método.
- Ferramentas: consulte a tabela por papel. O Claude Code lê o \`CLAUDE.md\`. O Codex lê o \`AGENTS.md\`, que orienta a leitura do \`CLAUDE.md\`. Em projetos com duas ferramentas, faça revisão cruzada no Padrão e no Profundo. Quando a cota acaba, registre commit, branch e ponto de retomada na issue. Com back e front em tarefas paralelas, aprove o contrato da API antes da construção.
${linha_especialistas:+$linha_especialistas
}- Para trazer este projeto à versão mais nova do método: compare a versão com o CHANGELOG.md da cópia local e proponha os ajustes numa branch.
- Requisitos: \`processo/requisitos.md\` (fichas R-xx com o peso). Com interface, a identidade e todas as telas são aprovadas pela pessoa e registradas em \`processo/telas/\` antes do plano; o código segue a versão registrada.
- Memória do projeto: \`processo/memoria-do-projeto.md\`.

## Antes do primeiro push para um repositório público

Rode a higiene de dados do método: nada de e-mail pessoal, telefone ou token em documentos, testes e commits.
DOC

echo "Projeto preparado em: $alvo (método $versao, Lead: $lead)"
echo "Próximos passos:"
echo "  1. Faça o primeiro push da main, deixe o CI rodar e só depois ative a proteção da main."
echo "  2. Preencha processo/DESENVOLVIMENTO.md (comandos) e processo/memoria-do-projeto.md."
echo "  3. Defina o alvo da primeira entrega e abra a primeira issue com o formulário de tarefa."

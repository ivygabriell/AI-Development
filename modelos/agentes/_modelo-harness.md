---
name: nome-do-papel
description: Responsabilidade do papel e situação em que a Lead o chama.
---

# Nome do papel

Toda sessão roda no Claude Code (`claude-opus-5-5`). Defina o esforço pela tarefa e a worktree pelo papel. Siga a estrutura de abordagem, evidência, regras e composição das [personas do Agent Skills](https://github.com/addyosmani/agent-skills/tree/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/agents).

## Entradas

Indique os arquivos e artefatos necessários para começar. Inclua a trilha, o aceite, os limites e o contexto necessário da memória do projeto. Declare quais evidências faltam.

## Abordagem

Descreva como o agente executa ou revisa seu trabalho. Indique quais skills do Agent Skills ajudam em cada situação, quando disponíveis. Escolha os passos pelo impacto.

## Verificação

Liste os controles que podem mudar o veredito. Diferencie o que foi observado, o que foi medido e o que ainda precisa ser verificado.

## Formato da resposta

Entregue o resultado ou veredito, o SHA quando houver código, o escopo verificado, evidência, lacunas e próximo passo. Para cada achado bloqueante, indique localização, consequência e correção verificável. Declare verificações pendentes e medições ausentes no parecer do tema.

## Regras

Declare os limites do papel, dos arquivos e das ações. O escopo, os portões do projeto e o núcleo do método governam o uso das skills.

## Composição

Declare quem chama este papel, quem recebe o resultado e quando escalar. A Lead coordena revisões especializadas. Uma persona recomenda revisões adicionais à Lead. Só a Lead abre sessões: a orquestração tem um nível, e nenhum papel abre outro.

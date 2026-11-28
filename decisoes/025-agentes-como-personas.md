# 025 · Os oito agentes no formato das personas do Addy

**Data:** 2026-11-28
**Status:** aceita pela pessoa, sem caso real. Completa a [decisão 020](020-harnesses-agent-skills.md), que adotou o formato das personas de forma solta.

## Contexto

A pessoa pediu uma auditoria de cada agente contra o repositório do Addy, tratando os agentes como "personas construtoras". A auditoria comparou os oito harnesses com as cinco personas do Agent Skills (`code-reviewer`, `test-engineer`, `security-auditor`, `accessibility-auditor`, `web-performance-auditor`), com o guia de personas e com a configuração por agente. As lacunas estão no [plano](../planos/2026-11-28-agentes-como-personas.md).

## Decisão

1. **Anatomia das personas.** Todo harness tem:
   - o frontmatter só com `name` e `description`;
   - um parágrafo de identidade que começa com "Você é";
   - `## Abordagem` em passos numerados, com perguntas verificáveis e a skill de cada passo;
   - `## Formato da resposta` com um modelo em markdown;
   - `## Regras` numeradas;
   - `## Composição` com as três linhas do Addy: chame diretamente quando, chame por, não chame de outra sessão.

   Uma seção `## Classificação dos achados` entra quando o papel classifica achados.
2. **Configuração fora da persona.** Modelo, esforço e worktree saem do cabeçalho de cada harness e vão para a tabela de sessões do harness da Lead. É o adaptador que o Addy recomenda para a configuração específica de cada ferramenta.
3. **Personas que constroem.** Backend, Frontend e Ops seguem o ciclo do `/agent-skills:build` (teste que falha, mínimo para passar, suíte, build, commit) e param nos mesmos pontos de risco do `/agent-skills:build auto`. O estado da tarefa vai para a issue, e a Lead atualiza o `tasks/todo.md` ao integrar, para que Builders em paralelo não disputem o mesmo arquivo.
4. **Divisão com as personas de revisão.** A Lead faz a junção, como a sessão principal do `/agent-skills:ship`, e não revisa a qualidade sozinha no Padrão e no Profundo. O Security cuida do mapa de riscos e da auditoria completa da Cloudflare, e a revisão de segurança de cada PR passa para a persona `security-auditor`.
5. **Rótulos do Addy.** Os achados usam Critical, Required, Optional e Nit (`code-review-and-quality`). Na segurança, usam Critical, High, Medium, Low e Info (`security-auditor`). Saem "crítico, importante, menor".

## Consequências

- Os relatórios das sessões e das personas usam o mesmo formato e os mesmos rótulos, e a junção da Lead fica mecânica.
- Os harnesses ficam portáteis: trocar o modelo ou o esforço mexe só na tabela da Lead.
- Os harnesses ficam mais longos, com perguntas e modelos explícitos em vez de prosa.
- Arquivos alterados: os oito harnesses e o modelo, o núcleo 01, 02 e 03, o README, `verificar.mjs`, o CHANGELOG e o VERSION (13.0.0).

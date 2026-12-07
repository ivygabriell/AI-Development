# 032 · A Lead integra sozinha o que não tem impacto

**Data:** 2026-11-28
**Status:** aceita por pedido explícito da pessoa, sem caso real. Ampliada pela [decisão 034](034-aprovacao-so-no-que-e-maior.md): a Lead passa a integrar também o Profundo fora da lista do aprovo, inclusive CI e infraestrutura.

## Contexto

Os portões do núcleo 01 já diziam que, sem gatilho, a Lead decide. O critério de autorização da integração direta, porém, exigia que a pessoa tivesse aprovado antes o que ia ser integrado: o plano, a issue ou o pedido Básico. O harness da Lead mandava esperar a aprovação de tudo o que estava fora do plano. Na prática, uma correção de bug, uma refatoração ou um teste que a Lead abriu sozinha parava à espera da pessoa, sem nenhum risco que justificasse a espera. A pessoa pediu mais autonomia para a Lead integrar sozinha, "desde que não gere impacto".

## Decisão

Um PR sem impacto a Lead integra sozinha, mesmo quando a tarefa nasceu dela e não está no plano. Sem impacto quer dizer que tudo isto vale:

- não aciona nenhum dos gatilhos, e em especial não muda o que será construído;
- não toca área sensível;
- volta com `git revert`;
- o merge não publica;
- cumpre os critérios comuns (aceite, CI verde e revisão da trilha no SHA verificado).

A Lead registra cada integração no PR e no resumo por marco. O que muda o que será construído continua pedindo a aprovação da pessoa no plano ou na issue. Área sensível, o que não se desfaz e o merge que publica continuam pedindo o `aprovo #N`.

## Consequências

- **Menos esperas:** a equipe não para em correções, refatorações, testes e documentação. A pessoa acompanha pelo resumo por marco e pode reverter qualquer item.
- **Nada muda na parte mecânica:** o check "Política de integração" e os hooks já deixavam passar Básico e Padrão sem área sensível. A mudança está nas regras escritas, que agora concordam com o que a máquina já fazia.
- **Uma divergência com o Addy, registrada:** a Definição de Pronto do Addy pede aprovação humana antes do merge. O método a delega à Lead no que não tem impacto, e a tabela "Quando uma skill do Addy diz outra coisa" do `CLAUDE.md` do projeto registra isso.
- **Arquivos:** núcleo 01 (o critério de autorização e a seção "Sem impacto: a Lead integra sozinha"), núcleo 03, o harness da Lead, `modelos/CLAUDE-projeto.md`, o gerador, o README, a figura de aprovação e o verificador.

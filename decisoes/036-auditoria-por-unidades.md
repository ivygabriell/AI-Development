# 036 · A auditoria completa é a revisão por unidades, e achado sem conferência segura a publicação

**Data:** 2026-12-17
**Status:** aceita. A pessoa pediu para resolver a pendência do PR #52, com a recomendação de ajustar o núcleo 03 e a Lead antes de integrar. Os detalhes abaixo são escolhas da sessão do método. Ajusta a [decisão 023](023-addy-e-cloudflare-como-fontes.md).

## Contexto

A rotina semanal trouxe a `security-audit` nova (`c1c8a8c` → `15939b9`, 68 commits). Nela, "auditoria completa" deixou de ser o processo de seis fases e passou a ser, por padrão, a revisão por unidades:

- cada unidade tem cerca de 12 arquivos e um revisor, e um segundo agente confere os achados;
- os vereditos passaram a ser `confirmed`, `primitive`, `refuted`, `not-security` e `unclear`, e um achado pode ficar sem conferência;
- nada do projeto é executado;
- um passo opcional envia nomes e versões de pacotes públicos para fora.

O método bloqueava a publicação só com achado `confirmed` de gravidade `critical` ou `high` e mandava o resto por `needs_validation`, que esse modo não usa. Um achado alto sem conferência passaria sem bloquear.

## Decisão

1. **A revisão por unidades é a auditoria completa do método.** As seis fases ficam para quando a pessoa pedir ou para reproduzir um achado `critical` ou `high`, com escopo e aprovação próprios.
2. **Na dúvida, bloqueia.** Achado `critical` ou `high` segura a publicação quando está `confirmed`, `unclear` ou sem conferência. Só a pessoa aceita publicar sem a correção.
3. **Auditoria incompleta não libera a publicação.** A Lead completa o passo ou leva a lacuna à pessoa.
4. **A estimativa vem antes do portão.** A Lead roda o `advise.cjs`, que só lê o repositório, e leva à pessoa os passos, o custo e as perguntas.
5. **A pessoa autoriza à parte** a consulta de dependências, os links simbólicos e a leitura de outro repositório.
6. **O mapa de riscos entra na auditoria** como modelo de ameaças, e as rodadas seguintes partem do `baseline.json`.
7. **A revisão de cada PR não muda.** Ela continua com a persona `security-auditor`. A skill nova também revisa PR, e esse modo fica fora para não haver duas revisões do mesmo recorte.

## Consequências

- A auditoria comum fica mais barata. A medição da Cloudflare é de 50 a 65 agentes e de 1 a 1,5 hora para 50 a 80 mil linhas, sem contar os passos extras, contra 120 a 150 agentes e de 6 a 9 horas nas seis fases.
- A revisão por unidades não reproduz os achados. `confirmed` quer dizer que um segundo modelo leu o código e concordou.
- A publicação pode parar por um achado que depois se mostra falso. O custo é uma conferência a mais.
- O `advise.cjs` foi executado neste repositório, e o `plan-units.cjs` aceitou o `processo/seguranca.md` num projeto de teste. A auditoria inteira ainda não rodou num projeto real.
- A rotina semanal escreveu "Commits: 0" no PR #52, porque a comparação passava de 1 MB e era cortada. O script agora lê a resposta inteira e para com erro quando não consegue.
- Arquivos: `fontes.json`, o marketplace, os núcleos 01 e 03, os harnesses da Lead e da Builder, a referência da Lead, `scripts/atualizar-fontes.mjs`, o verificador e o README.

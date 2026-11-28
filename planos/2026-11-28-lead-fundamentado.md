# Lead fundamentada em conceitos de engenharia

A pessoa pediu para montar um agente por vez, com base em conceitos consagrados da área, como o Addy faz nas skills (o padrão de revisão do Google, a regra do Beyoncé, a lei de Hyrum, o desenvolvimento em tronco). Este é o primeiro, a Lead.

## Fontes lidas em 2026-11-28

| Fonte | Conceito aproveitado |
|---|---|
| [The Standard of Code Review](https://google.github.io/eng-practices/review/reviewer/standard.html) | Aprovar quando melhora a saúde do código; Nit; divergência resolvida por consenso ou escalada |
| [Speed of Code Reviews](https://google.github.io/eng-practices/review/reviewer/speed.html) | Velocidade do time; responder logo; aprovar com comentários menores; PR grande volta para dividir |
| [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html) | Uma coisa por mudança; ~100 linhas razoável, 1000 grande; testes juntos; refatoração separada |
| [Carta aos acionistas da Amazon, 2015](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm) | Decisões tipo 1 e tipo 2 (porta de mão única e de mão dupla) |
| [Staff archetypes](https://staffeng.com/guides/staff-archetypes/) | Tech Lead: escopar, coordenar, desbloquear, delegar por padrão |
| [Is High Quality Software Worth the Cost?](https://martinfowler.com/articles/is-quality-worth-cost.html) | A qualidade interna barateia a próxima mudança |
| [Reliable Product Launches at Scale](https://sre.google/sre-book/reliable-product-launches/) | Coordenação de lançamento: portão, lista justificada por falhas reais, publicação gradual, chaves reversíveis |
| [Postmortem Culture](https://sre.google/sre-book/postmortem-culture/) | Postmortem sem culpa, com critérios combinados antes |
| [DORA](https://dora.dev/guides/dora-metrics-four-keys/) | Vazão e instabilidade; lotes pequenos; métrica não é meta |

A página do Amazon em aboutamazon.com voltou 404; a carta foi lida no registro da SEC. O capítulo de lançamentos do SRE foi lido até cerca de 78%, e os trechos usados estão na parte lida.

## Tarefas

- [x] Verificações primeiro: as nove fontes na referência da Lead e cada conceito aplicado no harness (20 falhas vistas antes).
- [x] Base de conhecimento em `modelos/referencias/lead.md`, com as palavras do método e o link de cada fonte.
- [x] Harness da Lead: identidade de Tech Lead, portas de mão única e dupla na classificação, mudanças pequenas no plano, delegação e desbloqueio, padrão e velocidade da revisão, publicação e aprendizado (passo 7) e a tabela de desculpas comuns.
- [x] Auditoria das skills: as 27 classificadas em `modelos/referencias/lead.md` (15 entram, 11 ficam com outro papel, `using-agent-skills` não se pré-carrega), e o harness usa cada uma no passo certo (35 verificações vistas falhar antes).
- [ ] Próximos agentes, um por vez, pelo mesmo processo, na ordem que a pessoa escolher.

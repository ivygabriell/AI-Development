# 030 · O método é um plugin do Claude Code

**Data:** 2026-11-28
**Status:** aceita por pedido explícito da pessoa, sem caso real. A [decisão 035](035-project-showcase-no-metodo.md) acrescenta uma quinta skill e os hooks da documentação. Substitui a parte da [decisão 018](018-reduzir-skills-e-plugins.md) que encerrou o plugin.

## Contexto

Desde a decisão 018, quem usa o método clona este repositório, roda `scripts/novo-projeto.sh` e instala à parte as duas fontes de skills: o Agent Skills pelo marketplace do Addy e a `security-audit` pelo Skills CLI. São três instalações manuais, e nada garante que as fontes instaladas estejam no SHA que o método fixa em `fontes.json`. A pessoa pediu que o método seja um plugin, "porque assim fica mais automático".

## Decisão

Este repositório volta a ser um marketplace do Claude Code, `metodo-de-desenvolvimento`, com três plugins:

- **`metodo`**, a partir da raiz, com quatro skills curtas que só apontam para o que já existe:
  - `/metodo:novo-projeto` roda o gerador;
  - `/metodo:lead` abre a Lead pelo harness;
  - `/metodo:atualizar-projeto` compara a versão do projeto com a do plugin e propõe a atualização numa branch;
  - `metodo:consultar` dá às sessões o caminho da cópia do método instalada.
- **`agent-skills`** e **`security-audit`**, apontados para os repositórios oficiais no SHA de `fontes.json`.

O `metodo` declara os outros dois como dependências, então `/plugin install metodo@metodo-de-desenvolvimento` instala os três. As 28 skills antigas (`metodo:*`) não voltam: o plugin só tem as quatro, e o verificador confere isso. Os harnesses continuam sendo copiados para `processo/agentes/` de cada projeto (decisão 029), e os hooks continuam no `.claude/settings.json` do projeto (decisão 027), porque valem mesmo com o plugin desligado.

## Consequências

- **Fica mais simples:** uma instalação traz o método e as duas fontes nas versões que ele fixa. A rotina `atualizar-fontes` agora troca o SHA também no marketplace e sobe a versão do plugin junto com o `VERSION`.
- **Atualizar fica explícito:** o plugin fixa `version` igual ao `VERSION`, então cada versão nova do método chega com `/plugin marketplace update metodo-de-desenvolvimento`. Marketplaces de terceiros não se atualizam sozinhos no Claude Code. O `/plugin update` não instala as dependências novas, e reinstalar o `metodo` também não as resolve (testado no Claude Code 2.1.332): quem atualiza instala o `agent-skills` e a `security-audit` com `/plugin install`, como o README ensina.
- **Uma fonte de cada:** quem já tinha o Agent Skills instalado pelo marketplace do Addy precisa desinstalá-lo, para não ter dois plugins `agent-skills`.
- **Sem o plugin** o caminho manual continua: clonar e rodar `scripts/novo-projeto.sh`.
- **Testado** num diretório de configuração isolado: o `claude plugin validate .` passou, e a instalação trouxe os três plugins (`metodo` 18.0.0, `agent-skills` 0.6.18 com 26 skills, `security-audit` no SHA `c1c8a8c`). O gerador rodou a partir da cópia instalada.
- Arquivos: `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `skills/`, `scripts/atualizar-fontes.mjs`, `scripts/novo-projeto.sh`, `modelos/CLAUDE-projeto.md`, `modelos/prompt-lead.md`, `README.md`, `CLAUDE.md` e o verificador.

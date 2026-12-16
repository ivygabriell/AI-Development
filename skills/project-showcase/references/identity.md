# Identidade

O material deve parecer feito por quem fez o projeto. Esta skill não tem paleta nem estilo próprios.

## Onde procurar, nesta ordem

1. Guia de marca, design tokens, registro de telas ou arquivo de design citado no projeto.
2. Código da interface: variáveis CSS, tema do Tailwind, arquivo de tema, `manifest.json`, `theme-color`.
3. Logo, favicon, ícone do app, e as fontes que o projeto carrega.
4. A interface rodando: capture a tela e compare com o que o código diz.
5. README, textos da interface e mensagens de erro, para o tom.

**Sem identidade visual** (biblioteca, CLI, API): proponha uma a partir do tema. Pense no mundo em que o projeto vive (seus objetos, gráficos, materiais, vocabulário) e tire dali o motivo e as cores. Marque a origem como `proposta` e mostre o banner à pessoa antes de fazer o resto.

## O motivo

É a ideia visual que só este projeto teria: a curva da maré num app de marés, a fila andando num processador de tarefas. Ele aparece no banner, na capa e nos slides. Teste: se trocar o nome no banner e ele servir para outro projeto, o motivo está fraco. Gradiente roxo, brilhos, malha de pontos e ícones genéricos em cartões são sinal disso, a não ser que sejam do projeto.

## `docs/assets/src/identity.json`

```json
{
  "name": "Maré",
  "tagline": "A próxima maré da sua praia, sem tabela para decifrar.",
  "lang": "pt-BR",
  "tone": "calmo, direto, de quem conhece o mar",
  "motif": "a curva da maré ao longo do dia",
  "logo": "../logo.svg",
  "colors": { "bg": "#f2f7f5", "surface": "#e4eeeb", "ink": "#12343b", "muted": "#4b666b", "line": "#c5d8d3", "accent": "#c2410c", "onAccent": "#ffffff" },
  "dark": { "bg": "#0c2327", "surface": "#14343a", "ink": "#e8f2ef", "muted": "#a3bcbf", "line": "#2a4a50", "accent": "#fb923c", "onAccent": "#1c0d02" },
  "fonts": { "heading": "Georgia, serif", "body": "'Avenir Next', sans-serif", "mono": "Menlo, monospace", "files": [], "import": [] },
  "radius": "14px",
  "sources": { "colors": "web/index.html", "fonts": "web/index.html", "motif": "proposta" }
}
```

- `colors` é sempre o tema claro, porque também vai para o PDF. Projeto só escuro: ponha as cores dele em `dark`, use `--theme dark` nas mídias e derive um claro para impressão.
- `dark` e `logo` são opcionais. Cores extras (`"alta": "#0e7490"`) viram `--alta`. Os caminhos partem da pasta do arquivo.
- `fonts.files` recebe `{ "family", "weight", "path" }` das fontes do projeto. `fonts.import` recebe endereços que o projeto já usa.

```bash
node scripts/identity.mjs docs/assets/src/identity.json   # gera identity.css ao lado
```

O script recusa campo vazio, origem não declarada, arquivo que não existe e contraste baixo. Se a cor da marca não passar, mantenha-a em áreas grandes e use um tom mais escuro dela no texto. Toda página usa `<link rel="stylesheet" href="identity.css">` e só `var(--bg)`, `var(--surface)`, `var(--ink)`, `var(--muted)`, `var(--line)`, `var(--accent)`, `var(--on-accent)`, `var(--font-heading)`, `var(--font-body)`, `var(--font-mono)` e `var(--radius)`.

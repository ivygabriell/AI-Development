# Documentação que acompanha o projeto

O arquivo `docs/showcase.json` liga cada seção da documentação ao código que ela explica. Dois hooks do plugin `metodo` leem esse mapa com o `drift.mjs`. Projeto sem o mapa não é afetado.

| Momento | O que o hook faz |
|---|---|
| Início da sessão | Informa ao Claude as seções que ficaram para trás |
| `git push` e `gh pr create` | Recusa o comando enquanto uma seção ligada ao código publicado não for conferida |

## O mapa

```json
{
  "watch": ["src/**"],
  "ignore": ["**/*.test.ts", "**/__snapshots__/**"],
  "sections": [
    {
      "doc": "README.md#da-busca-ao-resultado",
      "covers": ["src/busca/**", "src/cache.ts"],
      "media": ["docs/assets/src/flow-busca.html", "docs/assets/src/busca.json"]
    }
  ]
}
```

- `watch`: o código que merece explicação. Arquivo novo aqui, fora de todo `covers`, é acusado como "sem seção que explique".
- `ignore`: testes, arquivos gerados e o que não muda nada para quem lê.
- `doc`: arquivo e âncora, iguais aos do GitHub. Sem âncora, vale o arquivo inteiro.
- `covers`: só os arquivos que provam o que a seção afirma. Um `src/**` em toda seção faz qualquer mudança parar tudo, e a conferência vira carimbo.
- `media`: as origens das imagens que dependem desse código.
- **Identidade:** inclua sempre um item com `"doc": "docs/assets/src/identity.json"` e, em `covers`, os arquivos de onde vieram as cores, as fontes e o logo (o campo `sources`). Se o visual do projeto mudar, o hook acusa. Identidade só `proposta` dispensa o item.

O script acrescenta `seen`, `text` e `note`. Não edite esses campos à mão. O mapa vai no commit, junto da documentação.

## Criar, no fim da primeira documentação

1. Monte o mapa a partir do inventário do passo 1 da skill, que já diz qual arquivo prova cada afirmação.
2. Rode `node scripts/drift.mjs seen --all` e depois `node scripts/drift.mjs status`.
3. Faça o commit do mapa com a documentação. A partir dele, os [hooks](#os-hooks) passam a conferir o projeto.

Em um projeto que já tem documentação, confira cada seção com o código antes de marcar. `seen --all` declara que tudo foi conferido.

## Atualizar (`sync`)

1. Rode `node scripts/drift.mjs status` e veja a mudança: `git log -p` dos arquivos apontados, desde o último commit que alterou a seção.
2. Para cada item, decida pelo que mudou **para quem lê**:
   - **Comportamento, fluxo, comando ou termo mudou:** reescreva o trecho afetado, com as regras de [writing.md](writing.md) e [style.md](style.md). O texto descreve o projeto como ele é agora. A história da mudança fica no changelog, se houver.
   - **A tela ou a ordem dos passos mudou:** atualize a origem em `media` e gere de novo. GIF e vídeo só quando a cena gravada ficou diferente.
   - **Arquivo novo sem seção:** se ele traz um fluxo ou termo novo, escreva a explicação. Se ajuda algo já explicado, inclua no `covers` dessa seção. Se não interessa a quem lê, ponha em `ignore`.
   - **O visual do projeto mudou:** atualize o `identity.json`, rode `identity.mjs` e gere de novo todas as imagens.
   - **Código removido:** tire o que o texto dizia dele, inclusive nos diagramas e nas outras seções.
   - **Nada mudou para quem lê:** marque com `--same` e o motivo concreto, como "renomeou variável interna".
3. Motivo técnico novo segue a mesma regra do README: precisa de prova ou de resposta da pessoa.
4. Releia o documento inteiro, do começo ao fim. O trecho novo usa os mesmos nomes, o mesmo exemplo e o mesmo tom do resto, e nenhuma outra seção o contradiz. Se o README já tinha um estilo próprio antes da skill, siga o dele. Reestruturar o documento é outra tarefa: proponha à pessoa, fora do push.
5. Marque cada seção conferida, rode `check.mjs` e `prose.mjs` e faça o commit na mesma branch do código.

```bash
node scripts/drift.mjs seen README.md#da-busca-ao-resultado
node scripts/drift.mjs seen README.md#instalacao --same "só mudou a formatação"
```

O `seen` recusa a seção cujo texto continua igual, a não ser com `--same`. PDF e slides não entram no hook: gere de novo quando a pessoa pedir ou em uma versão nova.

## Limites

- O hook só vê comandos dados pelo Claude Code. Um push feito em outro terminal passa, e a pendência aparece na sessão seguinte.
- Ele sabe que o código mudou, não se o texto está certo. Essa leitura é do passo 2.
- `SHOWCASE_SKIP=1 git push` publica sem conferir. Use só a pedido da pessoa.
- Duas branches que mexem na mesma seção podem dar conflito no mapa. Resolva o texto, rode `seen` de novo e siga.
- Mapa com defeito gera um aviso e não impede o push.

## Os hooks

Vêm no plugin `metodo`, em [`hooks.json`](../hooks.json), e valem em todo projeto enquanto o plugin está ligado. Nada precisa ser copiado para o projeto nem para o `~/.claude/settings.json`. O comando `/hooks` do Claude Code mostra os dois.

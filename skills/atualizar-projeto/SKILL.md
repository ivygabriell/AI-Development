---
description: Traz um projeto que já usa o método IvyAIDevelopment para a versão instalada pelo plugin, comparando os arquivos gerados e aplicando só o que a pessoa aprovar, numa branch.
disable-model-invocation: true
---

# Atualizar o projeto para a versão atual do método

1. Leia a linha `Versão do método:` do `CLAUDE.md` do projeto e compare com `${CLAUDE_PLUGIN_ROOT}/VERSION`. Se forem iguais, diga que está em dia e pare.
2. Leia em `${CLAUDE_PLUGIN_ROOT}/CHANGELOG.md` as entradas entre as duas versões e resuma o que muda para o projeto.
3. Gere os modelos numa pasta temporária vazia, iniciada com `git init`:

   ```bash
   "${CLAUDE_PLUGIN_ROOT}/scripts/novo-projeto.sh" "<pasta-temporária>"
   ```

4. Compare cada arquivo gerado com o do projeto e mostre o diff preparado à pessoa. Os ajustes locais do projeto (CI, caminhos de `processo/aprovacoes.json`, harnesses adaptados) se preservam.
5. Com a aprovação dela, aplique as mudanças numa branch nova, atualize a linha `Versão do método:` no `CLAUDE.md` e no `processo/DESENVOLVIMENTO.md` e abra um PR. Nunca sobrescreva sem aprovação nem trabalhe direto na `main`.

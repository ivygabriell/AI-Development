# Referência de Designer

Requisitos, identidade e telas aprovadas orientam a construção. O desenho mora no Penpot, e o registro em `processo/telas/` é a fonte que o Builder segue: mantém telas, estados e tokens rastreáveis.

## Penpot

O Designer trabalha no Penpot pelo [servidor MCP oficial](https://help.penpot.app/mcp/). O que importa saber:

- **Ferramentas do MCP:** `high_level_overview` (ler o arquivo), `execute_code` (criar e alterar pela API de plugins do Penpot), `penpot_api_info`, `export_shape` (exportar um board) e `import_image`. No modo remoto, sem servidor local, não há acesso ao disco: a exportação vai pelo navegador.
- **Conexão:** a aba do arquivo fica aberta e ativa, com o plugin conectado. Só uma aba controla o MCP por vez. Navegador baseado em Chromium pode bloquear o `localhost`; o Firefox contorna.
- **Tokens:** nativos, no formato da [W3C DTCG](https://help.penpot.app/user-guide/design-systems/design-tokens/). Exportam como JSON pela aba Tokens (Tools → Export) e viram o `processo/telas/tokens.json`.
- **Capturas:** boards exportam em PNG, SVG ou PDF. Use PNG em 1x ou 2x para o registro.
- **Cuidado:** comandos de escrita mudam o arquivo. Comece lendo, e mude só o que a tarefa pede.

## Agent Skills

| Quando | Agent Skills | O que registrar |
|---|---|---|
| Entender o que desenhar | [`source-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/source-driven-development/SKILL.md) | Confira requisitos, referências fornecidas, convenções e restrições antes do desenho. |
| Identidade e componentes | [`frontend-ui-engineering`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/frontend-ui-engineering/SKILL.md) | Defina tokens e estados no desenho. Identidade aprovada precede as telas. |
| Acessibilidade do desenho | [`accessibility-engineering`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/accessibility-engineering/SKILL.md) | Confira contraste, foco, rótulos, erros, tamanhos e estados. A verificação em execução entra na entrega do Builder. |

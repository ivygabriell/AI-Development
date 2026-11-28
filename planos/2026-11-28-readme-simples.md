# README simples, com imagens do fluxo

**Pedido da pessoa:** trocar o README pelo novo fluxo de desenvolvimento, de um jeito extremamente simples e fácil de entender, com imagens ilustrativas do fluxo.

**Alvo:** quem abre o repositório entende em poucos minutos como o trabalho anda, quem faz o quê, quanto cuidado cada tarefa recebe e quem aprova o quê, sem ler o núcleo.

## Tarefas

- [x] **Verificações antes.** O verificador exige as quatro imagens, com texto alternativo, título e descrição no SVG, leitura nos temas claro e escuro, nenhum recurso externo e os termos que mantêm cada figura fiel ao método. Também exige um README de até 120 linhas, sem Mermaid. Foram 37 falhas vistas antes da mudança.
- [x] **Imagens.** `imagens/fluxo.svg` (os oito passos e onde a pessoa aprova), `imagens/trilhas.svg` (Básico, Padrão e Profundo), `imagens/equipe.svg` (Lead, guias, sessões e personas) e `imagens/aprovacao.svg` (o que a Lead integra sozinha e o que pede `aprovo #N`). Conferidas no Chrome nos dois temas.
- [x] **README.** Cada seção tem uma imagem, uma ou duas frases e o link para o detalhe no núcleo. A adoção cai para cinco passos.

**Evidência:** `node scripts/verificar.mjs` verde.

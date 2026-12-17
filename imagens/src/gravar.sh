#!/usr/bin/env bash
# Grava imagens/demonstracao.gif de novo: cria um projeto em tmp/ com o gerador e executa nele os comandos de demonstracao.json.
# Precisa de Node 22+, Google Chrome e ffmpeg.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."
skill=skills/project-showcase/scripts
rm -rf tmp/demonstracao
mkdir -p tmp/demonstracao/barbearia
scripts/novo-projeto.sh tmp/demonstracao/barbearia > /dev/null
node "$skill/identity.mjs" imagens/src/identity.json
node "$skill/terminal.mjs" imagens/src/demonstracao.json imagens/src/terminal.html
node "$skill/record.mjs" imagens/src/gravacao.json imagens/demonstracao --only gif
# O quadro parado em 256 cores pesa menos, e nele só há texto
ffmpeg -v error -y -i imagens/demonstracao-poster.png -vf "scale=1280:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" tmp/demonstracao/poster.png
mv tmp/demonstracao/poster.png imagens/demonstracao-poster.png
rm -rf imagens/src/terminal.html tmp/demonstracao

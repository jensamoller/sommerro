#!/bin/sh
# Bygger og tjekker siden, gemmer ændringerne og sender dem til GitHub, som lægger siden online.
#   ./publish.sh "Hvad er ændret"
set -e
cd "$(dirname "$0")"
node build.mjs
git add -A
git diff --cached --quiet && { echo "Ingen ændringer"; exit 0; }
git commit -qm "${1:-Opdater siden}"
git push -q origin main
echo "Sendt. Siden er opdateret om et par minutter: https://jensamoller.github.io/sommerro/"

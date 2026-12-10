#!/usr/bin/env bash
# Monta a pasta .site que a Vercel publica (chamado pelo buildCommand do vercel.json).
set -euo pipefail
cd "$(dirname "$0")"
rm -rf .site
mkdir -p .site/horarios
cp index.html .site/
cp horarios/index.html .site/horarios/index.html
cp -r portfolio .site/portfolio
cp -r portfolio-video .site/portfolio-video
cp -r propostas .site/proposta
cp -r ecossistema/dist .site/ecossistema
bash analises-instagram/publicar-site.sh

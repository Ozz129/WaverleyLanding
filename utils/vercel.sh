#!/usr/bin/env bash
set -euo pipefail

# Uso:
# ./setup-vercel.sh projects/new-test preview
# ./setup-vercel.sh projects/new-test production

APP_DIR="${1:-}"
TARGET="${2:-preview}"

if [ -z "$APP_DIR" ]; then
  echo "Uso: ./setup-vercel.sh <app_dir> [preview|production]"
  exit 1
fi

if [ ! -d "$APP_DIR" ]; then
  echo "La carpeta '$APP_DIR' no existe"
  echo $APP_DIR
  exit 1
fi

if [ ! -f "$APP_DIR/package.json" ]; then
  echo "No encontré package.json en '$APP_DIR'"
  exit 1
fi

echo "==> Verificando Vercel CLI..."
if ! command -v vercel >/dev/null 2>&1; then
  echo "Vercel CLI no está instalado. Instálalo con:"
  echo "npm i -g vercel"
  exit 1
fi

echo "==> Versión:"
vercel --version

echo "==> Link del proyecto"
# Para proyectos ya enlazados, esto normalmente reutiliza la configuración existente.
# Si no está enlazado, te guiará.
vercel link

echo "==> Descargando configuración y variables del entorno"
if [ "$TARGET" = "production" ]; then
  vercel pull --yes --environment=production
else
  vercel pull --yes --environment=preview
fi

echo "==> Instalando dependencias"
cd "$APP_DIR"
npm install

echo "==> Desplegando desde $APP_DIR"
if [ "$TARGET" = "production" ]; then
  vercel deploy --prod --yes
else
  vercel deploy --yes
fi
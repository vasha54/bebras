#!/bin/bash
set -euo pipefail

# Configuración
DIR="${1:-.}"
QUALITY=80
AUTO_YES=false

# Opciones
while [[ $# -gt 0 ]]; do
  case "$1" in
    -y|--yes)      AUTO_YES=true; shift ;;
    -q|--quality)  QUALITY="$2"; shift 2 ;;
    -h|--help)
      cat <<EOF
Uso: $(basename "$0") [directorio] [opciones]

Opciones:
  -q, --quality N    Calidad (0-100, por defecto 80)
  -y, --yes          No pedir confirmación
  -h, --help         Mostrar esta ayuda

Pasos:
  1) mogrify -quality Q -strip *.jpg    (quita metadatos)
  2) cwebp -q Q archivo.jpg -o archivo.webp
  3) rm archivo.jpg (solo si el webp se creó correctamente)
EOF
      exit 0
      ;;
    *)
      [[ -d "$1" ]] && DIR="$1"
      shift
      ;;
  esac
done

# Verificar dependencias
for cmd in mogrify cwebp; do
  command -v "$cmd" >/dev/null 2>&1 || { echo "❌ Falta instalar: $cmd"; exit 1; }
done

cd "$DIR" || { echo "❌ No se puede acceder al directorio: $DIR"; exit 1; }

# Recoger archivos .jpg
shopt -s nullglob
jpgs=(*.jpg)
shopt -u nullglob

if [ ${#jpgs[@]} -eq 0 ]; then
  echo "ℹ️  No hay archivos .jpg en: $(pwd)"
  exit 0
fi

echo "📁 Directorio: $(pwd)"
echo "🖼️  Archivos .jpg encontrados: ${#jpgs[@]}"
echo "⚙️  Calidad: $QUALITY"

if [ "$AUTO_YES" != true ]; then
  read -rp "¿Continuar? (se borrarán los .jpg tras convertir) [s/N] " resp
  [[ "$resp" =~ ^[sS]$ ]] || { echo "Cancelado."; exit 0; }
fi

echo "→ 1/3 Limpiando metadatos..."
mogrify -quality "$QUALITY" -strip "${jpgs[@]}"

echo "→ 2/3 Convirtiendo a WebP..."
ok=0
fail=0
for i in "${jpgs[@]}"; do
  webp="${i%.jpg}.webp"
  if cwebp -quiet -q "$QUALITY" "$i" -o "$webp" && [ -s "$webp" ]; then
    echo "  ✔ $i → $webp"
    ok=$((ok+1))
  else
    echo "  ✘ Error con: $i (se conserva el .jpg)"
    fail=$((fail+1))
  fi
done

echo "→ 3/3 Eliminando .jpg originales..."
for i in "${jpgs[@]}"; do
  webp="${i%.jpg}.webp"
  if [ -s "$webp" ]; then
    rm -- "$i"
  fi
done

echo
echo "✅ Completado: $ok convertidas, $fail fallidas"
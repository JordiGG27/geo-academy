#!/bin/sh
# Genera el paquete publicable geo-academy.zip: contenido de dist/ + publicacion/README.md en la raíz.
# Uso (desde la raíz del repositorio, después de python3 src/build.py --strict): sh src/devtools/package.sh [salida]
set -e
OUT="${1:-geo-academy.zip}"
case "$OUT" in /*) ;; *) OUT="$(pwd)/$OUT" ;; esac
TMP="$(mktemp -d)"
cp -R dist/. "$TMP/"
cp publicacion/README.md "$TMP/README.md"
cp server/geo-config.ejemplo.php "$TMP/geo-config.ejemplo.php"   # modelo sin credenciales
rm -f "$OUT"
(cd "$TMP" && zip -qrX "$OUT" . -x '*.DS_Store')
rm -rf "$TMP"
echo "Paquete: $OUT"

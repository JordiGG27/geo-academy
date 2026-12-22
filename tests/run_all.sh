#!/bin/sh
# Ejecuta todas las pruebas de navegador del contenido en paralelo (4 procesos). Las de cuentas: tests/cuentas.sh Uso: sh tests/run_all.sh <url_base> <node_modules> <capturas> <dist>
D=$(mktemp -d)
PART=func node tests/browser_tests.mjs "$@" > "$D/func.log" 2>&1 & P="$!"
for i in 0 1 2; do PART=pages SHARD=$i/3 node tests/browser_tests.mjs "$@" > "$D/pages$i.log" 2>&1 & P="$P $!"; done
R=0; for p in $P; do wait "$p" || R=1; done
grep -h "FALLA\|Error\|superadas" "$D"/*.log
echo "Registros completos: $D"
exit $R

#!/bin/sh
# Pruebas de la API y de las cuentas en el navegador, con una base de datos local desechable.
# Requiere PHP 8.1+ con pdo_mysql y MySQL o MariaDB en marcha con acceso de root local.
# Uso (con dist/ generado): sh tests/cuentas.sh <node_modules>
set -e
D=$(mktemp -d); DB=geo_pruebas_$$; P=8790; C=$(head -c 18 /dev/urandom | base64 | tr -dc 'A-Za-z0-9')
fin() { kill "$S" 2>/dev/null || true; mysql -e "DROP DATABASE IF EXISTS $DB; DROP USER IF EXISTS '$DB'@'127.0.0.1'"; rm -rf "$D"; }
trap fin EXIT
mysql -e "CREATE DATABASE $DB CHARACTER SET utf8mb4; CREATE USER '$DB'@'127.0.0.1' IDENTIFIED BY '$C'; GRANT ALL ON $DB.* TO '$DB'@'127.0.0.1'"
cat > "$D/config.php" <<X
<?php return ['dsn' => 'mysql:host=127.0.0.1;dbname=$DB;charset=utf8mb4', 'usuario' => '$DB', 'clave' => '$C', 'secreto' => '$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n')', 'origen' => 'http://localhost:$P', 'correo' => 'pruebas@ejemplo.test', 'buzon_pruebas' => '$D/correos.jsonl'];
X
GEO_CONFIG="$D/config.php" PHP_CLI_SERVER_WORKERS=6 php -S localhost:$P -t dist >"$D/php.log" 2>&1 & S=$!
sleep 1
node tests/api_tests.mjs "http://localhost:$P" "$D/correos.jsonl"
mysql "$DB" -e "DELETE FROM limites"
node tests/account_tests.mjs "http://localhost:$P/" "$1" "$D/correos.jsonl"

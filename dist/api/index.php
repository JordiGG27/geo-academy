<?php
/* GEOmez Academy: API de cuentas y progreso (PHP 8.1+ y MySQL/MariaDB, sin dependencias).
   Una sola entrada: POST api/?a=<acción> con cuerpo JSON. Documentación en docs/ARQUITECTURA.md.
   Las credenciales están en geo-config.php, fuera de la carpeta pública. */
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header_remove('X-Powered-By');

const DIAS_SESION = 180;
const MESES_INACTIVA = 36;
const MIN_CLAVE = 10;
const COOKIE = '__Host-geo';
const TOPES = ['lecciones' => 1000, 'intentos' => 2500, 'evaluaciones' => 1000, 'ejercicios' => 1000, 'proyecto' => 100, 'marcadores' => 1000, 'ultima' => 1, 'ajustes' => 20];

final class Fallo extends Exception
{
    public function __construct(public int $http, public string $codigo, string $mensaje) { parent::__construct($mensaje); }
}

function responder(int $http, array $datos): never
{
    http_response_code($http);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/* ------------------------------------------------------------------ base de datos */
const ESQUEMA = [
    "CREATE TABLE IF NOT EXISTS usuarios (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        uid CHAR(22) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
        correo VARCHAR(254) NOT NULL UNIQUE,
        nombre VARCHAR(80) NOT NULL DEFAULT '',
        clave VARCHAR(255) NOT NULL,
        creado DATETIME NOT NULL,
        visto DATE NOT NULL,
        KEY visto (visto)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
    "CREATE TABLE IF NOT EXISTS sesiones (
        huella BINARY(32) NOT NULL PRIMARY KEY,
        usuario_id INT UNSIGNED NOT NULL,
        caduca DATETIME NOT NULL,
        KEY caduca (caduca),
        CONSTRAINT s_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
    "CREATE TABLE IF NOT EXISTS codigos (
        usuario_id INT UNSIGNED NOT NULL PRIMARY KEY,
        huella BINARY(32) NOT NULL,
        caduca DATETIME NOT NULL,
        intentos TINYINT UNSIGNED NOT NULL DEFAULT 0,
        CONSTRAINT c_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
    "CREATE TABLE IF NOT EXISTS progreso (
        usuario_id INT UNSIGNED NOT NULL,
        grupo VARCHAR(20) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
        clave VARCHAR(120) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
        valor VARCHAR(500) NOT NULL,
        PRIMARY KEY (usuario_id, grupo, clave),
        CONSTRAINT p_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
    "CREATE TABLE IF NOT EXISTS diplomas (
        usuario_id INT UNSIGNED NOT NULL,
        clave VARCHAR(20) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
        codigo CHAR(10) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
        nombre VARCHAR(80) NOT NULL,
        titulo VARCHAR(160) NOT NULL,
        horas SMALLINT UNSIGNED NOT NULL,
        nota TINYINT UNSIGNED NOT NULL,
        emitido DATETIME NOT NULL,
        finalizado DATETIME NULL,
        publico TINYINT(1) NOT NULL DEFAULT 0,
        correcciones TINYINT UNSIGNED NOT NULL DEFAULT 0,
        PRIMARY KEY (usuario_id, clave),
        CONSTRAINT d_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
    "CREATE TABLE IF NOT EXISTS limites (
        huella BINARY(32) NOT NULL PRIMARY KEY,
        n INT UNSIGNED NOT NULL,
        caduca DATETIME NOT NULL,
        KEY caduca (caduca)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4",
];

/* Columnas añadidas después de publicar la tabla. Se aplican solas la primera vez que hacen falta. */
const AMPLIACIONES = [
    'ALTER TABLE diplomas ADD COLUMN finalizado DATETIME NULL, ADD COLUMN publico TINYINT(1) NOT NULL DEFAULT 0, ADD COLUMN correcciones TINYINT UNSIGNED NOT NULL DEFAULT 0',
];

function bd(): PDO
{
    static $pdo = null;
    global $cfg;
    if ($pdo === null) {
        $pdo = new PDO($cfg['dsn'], $cfg['usuario'], $cfg['clave'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        $pdo->exec("SET time_zone = '+00:00', sql_mode = 'STRICT_ALL_TABLES'");
    }
    return $pdo;
}

function sql(string $q, array $p = []): PDOStatement
{
    $s = bd()->prepare($q);
    $s->execute($p);
    return $s;
}

/* ------------------------------------------------------------------ seguridad */
function firma(string $texto): string
{
    global $cfg;
    return hash_hmac('sha256', $texto, $cfg['secreto'], true);
}

/** Cuenta un uso y corta si se supera el tope. No guarda la IP ni el correo, solo su huella con clave. */
function limitar(string $que, string $quien, int $tope, int $segundos): void
{
    $h = firma("limite|$que|$quien");
    sql('INSERT INTO limites (huella, n, caduca) VALUES (?, 1, UTC_TIMESTAMP() + INTERVAL ? SECOND)
         ON DUPLICATE KEY UPDATE n = IF(caduca < UTC_TIMESTAMP(), 1, n + 1), caduca = IF(caduca < UTC_TIMESTAMP(), VALUES(caduca), caduca)', [$h, $segundos]);
    $n = (int) sql('SELECT n FROM limites WHERE huella = ?', [$h])->fetchColumn();
    if ($n > $tope) {
        throw new Fallo(429, 'demasiados', 'Demasiados intentos. Espera un rato y vuelve a probar.');
    }
}

function ip(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    // En IPv6 se agrupa por /64: un mismo abonado dispone de muchas direcciones
    $b = @inet_pton($ip);
    return $b !== false && strlen($b) === 16 ? bin2hex(substr($b, 0, 8)) : $ip;
}

function algoritmo(): array
{
    return defined('PASSWORD_ARGON2ID') ? [PASSWORD_ARGON2ID, ['memory_cost' => 19456, 'time_cost' => 2, 'threads' => 1]] : [PASSWORD_BCRYPT, ['cost' => 12]];
}

function cifrar(string $clave): string
{
    [$a, $o] = algoritmo();
    return password_hash($clave, $a, $o);
}

function validarCorreo(mixed $c): string
{
    $c = is_string($c) ? mb_strtolower(trim($c)) : '';
    if (strlen($c) > 254 || !filter_var($c, FILTER_VALIDATE_EMAIL)) {
        throw new Fallo(422, 'correo', 'Escribe un correo electrónico válido.');
    }
    return $c;
}

function validarNombre(mixed $n): string
{
    $n = is_string($n) && mb_check_encoding($n, 'UTF-8') ? trim(preg_replace('/[\p{C}\s]+/u', ' ', $n)) : '';
    if (mb_strlen($n) > 80) {
        throw new Fallo(422, 'nombre', 'El nombre puede tener 80 caracteres como máximo.');
    }
    return $n;
}

function validarClave(mixed $c, string $correo): string
{
    if (!is_string($c) || mb_strlen($c) < MIN_CLAVE) {
        throw new Fallo(422, 'clave', 'La contraseña debe tener al menos ' . MIN_CLAVE . ' caracteres.');
    }
    if (strlen($c) > 72) {
        throw new Fallo(422, 'clave', 'La contraseña es demasiado larga (72 bytes como máximo).');
    }
    $b = mb_strtolower($c);
    $facil = preg_match('/^(.)\1+$/u', $b) || preg_match('/^(0123456789|1234567890|12345678910|qwertyuiop|contrase[nñ]a\d*|password\d*|administrador\d*|geo(mez)?academy\d*)$/u', $b);
    if ($facil || $b === $correo || $b === strstr($correo, '@', true)) {
        throw new Fallo(422, 'clave', 'Esa contraseña es demasiado fácil de adivinar. Prueba con varias palabras seguidas.');
    }
    return $c;
}

/* ------------------------------------------------------------------ sesión */
function ponerCookie(string $valor, int $caduca): void
{
    setcookie(COOKIE, $valor, ['expires' => $caduca, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
}

function abrirSesion(int $id): void
{
    $token = bin2hex(random_bytes(32));
    sql('INSERT INTO sesiones (huella, usuario_id, caduca) VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL ? DAY)', [hash('sha256', $token, true), $id, DIAS_SESION]);
    ponerCookie($token, time() + DIAS_SESION * 86400);
}

function huellaSesion(): ?string
{
    $t = $_COOKIE[COOKIE] ?? '';
    return is_string($t) && preg_match('/^[0-9a-f]{64}$/', $t) ? hash('sha256', $t, true) : null;
}

function usuario(): array
{
    $h = huellaSesion();
    $u = $h ? sql('SELECT u.*, s.caduca < UTC_TIMESTAMP() + INTERVAL ? DAY AS renovar FROM sesiones s JOIN usuarios u ON u.id = s.usuario_id WHERE s.huella = ? AND s.caduca > UTC_TIMESTAMP()', [DIAS_SESION - 7, $h])->fetch() : false;
    if (!$u) {
        throw new Fallo(401, 'sesion', 'Tu sesión ha caducado. Vuelve a entrar.');
    }
    if ($u['renovar']) {
        sql('UPDATE sesiones SET caduca = UTC_TIMESTAMP() + INTERVAL ? DAY WHERE huella = ?', [DIAS_SESION, $h]);
        ponerCookie($_COOKIE[COOKIE], time() + DIAS_SESION * 86400);
    }
    if ($u['visto'] !== gmdate('Y-m-d')) {
        sql('UPDATE usuarios SET visto = UTC_DATE() WHERE id = ?', [$u['id']]);
    }
    return $u;
}

function ficha(array $u): array
{
    return ['uid' => $u['uid'], 'nombre' => $u['nombre'], 'correo' => $u['correo'], 'alta' => substr($u['creado'], 0, 10)];
}

/* Evita que una pestaña antigua escriba en la cuenta de otra persona que ha entrado después. */
function mismoUsuario(array $u, array $d): void
{
    if (($d['uid'] ?? '') !== $u['uid']) {
        throw new Fallo(409, 'sesion', 'La sesión de este navegador ha cambiado.');   // 409: no toca la cookie de la otra persona
    }
}

function comprobarClave(array $u, mixed $clave): void
{
    limitar('clave', (string) $u['id'], 10, 900);
    if (!is_string($clave) || !password_verify($clave, $u['clave'])) {
        throw new Fallo(403, 'clave_actual', 'La contraseña no es correcta.');
    }
}

/* ------------------------------------------------------------------ progreso */
function entero(mixed $v, int $min, int $max): bool { return is_int($v) && $v >= $min && $v <= $max; }
function clave(mixed $v, int $largo = 120): bool { return is_string($v) && strlen($v) <= $largo && preg_match('/^[A-Za-z0-9_#:.\-]+$/', $v) === 1; }
function claves(mixed $v, array $esperadas): bool { return is_array($v) && count($v) === count($esperadas) && !array_diff($esperadas, array_keys($v)); }

function valorValido(string $g, string $k, mixed $v): bool
{
    $T = 4102444800000;
    return match ($g) {
        'lecciones', 'marcadores' => claves($v, ['t']) && entero($v['t'], 0, $T),
        'intentos' => (claves($v, ['e', 'n', 'd', 't']) || (claves($v, ['e', 'n', 'd', 't', 'r']) && is_array($v['r']) && array_is_list($v['r']) && count($v['r']) <= 100)) && clave($v['e'], 40) && entero($v['d'], 1, 500) && entero($v['n'], 0, $v['d']) && entero($v['t'], 0, $T),
        'evaluaciones' => claves($v, ['m']) && entero($v['m'], 0, 100),
        'ejercicios', 'proyecto' => claves($v, ['s', 't']) && in_array($v['s'], ['curso', 'hecho'], true) && entero($v['t'], 0, $T),
        'ultima' => claves($v, ['l', 's', 't']) && clave($v['l'], 20) && ($v['s'] === '' || clave($v['s'], 90)) && entero($v['t'], 0, $T),
        'ajustes' => in_array($k, ['tema', 'letra', 'tam', 'atajos'], true) && (is_bool($v) || clave($v, 20)),
        default => false,
    };
}

function leerProgreso(int $id): array
{
    $d = ['v' => 1];
    foreach (sql('SELECT grupo, clave, valor FROM progreso WHERE usuario_id = ?', [$id]) as $f) {
        $v = json_decode($f['valor'], true);
        if ($f['grupo'] === 'ultima') { $d['ultima'] = $v; } else { $d[$f['grupo']][$f['clave']] = $v; }
    }
    foreach (sql('SELECT * FROM diplomas WHERE usuario_id = ?', [$id]) as $f) { $d['diplomas'][$f['clave']] = fichaDiploma($f); }
    return $d;
}

function guardarProgreso(int $id, mixed $ops): void
{
    if (!is_array($ops) || !array_is_list($ops) || count($ops) > 500) {
        throw new Fallo(422, 'formato', 'Los cambios no tienen el formato esperado.');
    }
    $grupos = [];
    bd()->beginTransaction();
    // Bloquea la fila del alumno: dos dispositivos que guardan a la vez se atienden de uno en uno
    sql('SELECT id FROM usuarios WHERE id = ? FOR UPDATE', [$id]);
    $leer = function (string $g, string $k) use ($id): ?array {
        $a = sql('SELECT valor FROM progreso WHERE usuario_id = ? AND grupo = ? AND clave = ?', [$id, $g, $k])->fetchColumn();
        return $a ? json_decode($a, true) : null;
    };
    $poner = fn(string $g, string $k, mixed $v) => sql('INSERT INTO progreso (usuario_id, grupo, clave, valor) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE valor = VALUES(valor)',
        [$id, $g, $k, json_encode($v, JSON_UNESCAPED_SLASHES)]);
    foreach ($ops as $o) {
        $p = is_array($o) ? ($o['p'] ?? null) : null;
        $g = is_array($p) ? ($p[0] ?? null) : null;
        $k = $g === 'ultima' ? '-' : (is_array($p) ? ($p[1] ?? null) : null);
        if (!is_string($g) || !isset(TOPES[$g]) || !clave($k)) {
            throw new Fallo(422, 'formato', 'Los cambios no tienen el formato esperado.');
        }
        if (!empty($o['x'])) {
            sql('DELETE FROM progreso WHERE usuario_id = ? AND grupo = ? AND clave = ?', [$id, $g, $k]);
            continue;
        }
        $v = $o['v'] ?? null;
        if (!valorValido($g, $k, $v)) {
            throw new Fallo(422, 'formato', 'Los cambios no tienen el formato esperado.');
        }
        if ($g === 'intentos' && isset($v['r'])) {        // con las respuestas, la nota la pone el servidor
            $nota = corregir($v['e'], $v['r']);
            unset($v['r']);                               // las respuestas no se guardan
            if ($nota) {
                [$v['n'], $v['d']] = $nota;
                $pct = (int) round($nota[0] / $nota[1] * 100);
                $a = $leer('evaluaciones', $v['e']) ?? ['m' => 0];
                $mejora = $pct > ($a['v'] ?? -1);
                $poner('evaluaciones', $v['e'], ['m' => max($a['m'], $pct), 'v' => $mejora ? $pct : $a['v'], 't' => $mejora ? time() * 1000 : $a['t']]);
            }
        }
        if ($g === 'evaluaciones') {                      // el navegador nunca baja la mejor nota ni toca la validada
            $a = $leer($g, $k);
            $v = ['m' => max($a['m'] ?? 0, $v['m'])] + ($a ?? []);
        } elseif ($g === 'ultima' && ($a = $leer($g, $k)) && $a['t'] > $v['t']) {
            continue;                                     // conserva la lectura más reciente
        }
        $poner($g, $k, $v);
        $grupos[$g] = true;
    }
    foreach (array_keys($grupos) as $g) {
        if ((int) sql('SELECT COUNT(*) FROM progreso WHERE usuario_id = ? AND grupo = ?', [$id, $g])->fetchColumn() > TOPES[$g]) {
            throw new Fallo(422, 'tope', 'Se ha alcanzado el máximo de elementos guardados.');
        }
    }
    bd()->commit();
}

/* ------------------------------------------------------------------ diplomas */
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   // sin caracteres que se confundan al copiarlos

const MAX_CORRECCIONES = 3;   // del nombre, para que un diploma no pase de una persona a otra

function requisitosDiplomas(): array { return require __DIR__ . '/diplomas.php'; }   // lo genera el build a partir de data/diplomas.json

function fichaDiploma(array $f): array
{
    return ['n' => $f['nombre'], 't' => $f['titulo'], 'h' => (int) $f['horas'], 'c' => 'GM-' . substr($f['codigo'], 0, 5) . '-' . substr($f['codigo'], 5),
        'f' => strtotime(($f['finalizado'] ?? $f['emitido']) . ' UTC') * 1000, 'p' => !empty($f['publico'])];
}

/** Emite el diploma si el progreso guardado cumple los requisitos. Si ya existe, corrige el nombre o la visibilidad. */
function emitirDiploma(array $u, array $d): array
{
    $id = (int) $u['id'];
    $req = requisitosDiplomas();
    $clave = $d['id'] ?? null;
    if (!is_string($clave) || !isset($req['diplomas'][$clave])) {
        throw new Fallo(404, 'diploma', 'Ese diploma no existe.');
    }
    $nombre = validarNombre($d['nombre'] ?? null);
    if (mb_strlen($nombre) < 2) {
        throw new Fallo(422, 'nombre', 'Escribe el nombre y los apellidos que quieres que aparezcan.');
    }
    $publico = ($d['publico'] ?? false) === true ? 1 : 0;   // sin consentimiento expreso, el nombre no se enseña al verificar
    $buscar = fn() => sql('SELECT * FROM diplomas WHERE usuario_id = ? AND clave = ?', [$id, $clave])->fetch();
    if ($f = $buscar()) {
        $cambia = $f['nombre'] !== $nombre ? 1 : 0;
        if ($cambia && ($f['correcciones'] ?? 0) >= MAX_CORRECCIONES) {
            throw new Fallo(409, 'correcciones', 'Ya has corregido el nombre ' . MAX_CORRECCIONES . ' veces. Si sigue mal, escribe a hola@jordigomez.es.');
        }
        sql('UPDATE diplomas SET nombre = ?, publico = ?, correcciones = correcciones + ? WHERE usuario_id = ? AND clave = ?', [$nombre, $publico, $cambia, $id, $clave]);
        return fichaDiploma($buscar());
    }
    $q = $req['diplomas'][$clave];
    $p = leerProgreso($id);
    $faltan = array_diff($q['lecciones'], array_keys($p['lecciones'] ?? []));
    $notas = array_map(fn($e) => $p['evaluaciones'][$e]['v'] ?? 0, $q['examenes']);   // v: nota calculada por este servidor
    $entregables = array_filter($q['proyecto'], fn($e) => ($p['proyecto'][$e]['s'] ?? '') !== 'hecho');
    if ($faltan || min($notas) < $req['minimo'] || $entregables) {
        throw new Fallo(409, 'requisitos', 'Todavía no cumples todos los requisitos de este diploma.');
    }
    // Finalizó con lo último que completó, nunca antes de crear la cuenta ni en el futuro
    $t = [strtotime($u['creado'] . ' UTC') * 1000];
    foreach (['lecciones' => $q['lecciones'], 'evaluaciones' => $q['examenes'], 'proyecto' => $q['proyecto']] as $g => $ks) {
        foreach ($ks as $k) { $t[] = $p[$g][$k]['t'] ?? 0; }
    }
    $fin = gmdate('Y-m-d H:i:s', min(time(), intdiv(max($t), 1000)));
    $codigo = '';
    for ($i = 0; $i < 10; $i++) { $codigo .= LETRAS[random_int(0, strlen(LETRAS) - 1)]; }
    // La clave primaria (alumno, diploma) impide duplicados aunque se pida a la vez desde dos dispositivos
    sql('INSERT IGNORE INTO diplomas (usuario_id, clave, codigo, nombre, titulo, horas, nota, emitido, finalizado, publico) VALUES (?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP(), ?, ?)',
        [$id, $clave, $codigo, $nombre, $q['titulo'], $q['horas'], (int) round(array_sum($notas) / count($notas)), $fin, $publico]);
    return fichaDiploma($buscar() ?: throw new Fallo(500, 'interno', 'No se ha podido emitir. Inténtalo de nuevo.'));
}

/* ------------------------------------------------------------------ corrección de exámenes */
/** Corrige las respuestas con las soluciones del build. Devuelve [aciertos, preguntas] o null si no es un examen conocido. */
function corregir(string $examen, array $r): ?array
{
    static $claves = null;
    $claves ??= require __DIR__ . '/examenes.php';
    if (!isset($claves[$examen])) { return null; }
    $n = $d = 0;
    foreach ($claves[$examen] as $i => $c) {
        if ($c === null) { continue; }          // pregunta abierta: no puntúa
        $d++;
        $x = $r[$i] ?? null;
        if (!is_array($x) || !array_is_list($x)) { continue; }
        if (is_int($c)) { $n += $x === range(0, $c - 1) ? 1 : 0; continue; }   // asociar y ordenar
        sort($x);
        $n += $x === $c ? 1 : 0;
    }
    return [$n, $d];
}

/* ------------------------------------------------------------------ correo */
function enviarCodigo(string $correo, string $codigo): bool
{
    global $cfg;
    $asunto = '=?UTF-8?B?' . base64_encode('Tu código para recuperar el acceso a GEOmez Academy') . '?=';
    $texto = "Hola:\r\n\r\nTu código para elegir una contraseña nueva en GEOmez Academy es:\r\n\r\n    $codigo\r\n\r\n"
        . "Escríbelo en {$cfg['origen']}/cuenta/#recuperar. Caduca en 30 minutos.\r\n\r\n"
        . "Si no lo has pedido tú, no hagas nada: tu contraseña no cambia.\r\n\r\nGEOmez Academy\r\n{$cfg['origen']}\r\n";
    $cab = "From: GEOmez Academy <{$cfg['correo']}>\r\nReply-To: {$cfg['correo']}\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\nAuto-Submitted: auto-generated";
    if (!empty($cfg['buzon_pruebas'])) {   // solo desarrollo: escribe el correo en un archivo
        return (bool) file_put_contents($cfg['buzon_pruebas'], json_encode(['para' => $correo, 'codigo' => $codigo, 'texto' => $texto]) . "\n", FILE_APPEND);
    }
    return mail($correo, $asunto, chunk_split(base64_encode($texto)), $cab, '-f' . $cfg['correo']);
}

function limpiar(): void
{
    sql('DELETE FROM limites WHERE caduca < UTC_TIMESTAMP()');
    sql('DELETE FROM sesiones WHERE caduca < UTC_TIMESTAMP()');
    sql('DELETE FROM codigos WHERE caduca < UTC_TIMESTAMP()');
    sql('DELETE FROM usuarios WHERE visto < UTC_DATE() - INTERVAL ' . MESES_INACTIVA . ' MONTH');
}

/* ------------------------------------------------------------------ acciones */
function atender(string $accion, array $d): array
{
    global $cfg;
    switch ($accion) {
        case 'registrar':
            limitar('registro', ip(), 10, 3600);
            limitar('registro-total', '', 300, 86400);
            $correo = validarCorreo($d['correo'] ?? null);
            $nombre = validarNombre($d['nombre'] ?? '');
            $clave = validarClave($d['clave'] ?? null, $correo);
            try {
                sql('INSERT INTO usuarios (uid, correo, nombre, clave, creado, visto) VALUES (?, ?, ?, ?, UTC_TIMESTAMP(), UTC_DATE())',
                    [rtrim(strtr(base64_encode(random_bytes(16)), '+/', '-_'), '='), $correo, $nombre, cifrar($clave)]);
            } catch (PDOException $e) {
                if (($e->errorInfo[1] ?? 0) === 1062) {
                    throw new Fallo(409, 'existe', 'Ya hay una cuenta con ese correo. Inicia sesión o recupera el acceso.');
                }
                throw $e;
            }
            $id = (int) bd()->lastInsertId();
            abrirSesion($id);
            return ['usuario' => ficha(sql('SELECT * FROM usuarios WHERE id = ?', [$id])->fetch())];

        case 'entrar':
            $correo = is_string($d['correo'] ?? null) ? mb_strtolower(trim($d['correo'])) : '';
            limitar('entrar-ip', ip(), 40, 900);
            limitar('entrar', $correo . '|' . ip(), 10, 900);
            limitar('entrar-correo', $correo, 60, 3600);   // intentos repartidos entre muchas IP
            $u = sql('SELECT * FROM usuarios WHERE correo = ?', [substr($correo, 0, 254)])->fetch();
            $clave = is_string($d['clave'] ?? null) ? substr($d['clave'], 0, 200) : '';
            // Sin cuenta se calcula igualmente un hash, para que el tiempo de respuesta no la delate
            $bien = $u ? password_verify($clave, $u['clave']) : (cifrar($clave) === '');
            if (!$bien) {
                throw new Fallo(403, 'credenciales', 'El correo o la contraseña no son correctos.');
            }
            [$a, $o] = algoritmo();
            if (password_needs_rehash($u['clave'], $a, $o)) {
                sql('UPDATE usuarios SET clave = ? WHERE id = ?', [cifrar($clave), $u['id']]);
            }
            sql('DELETE FROM limites WHERE huella = ?', [firma("limite|entrar|$correo|" . ip())]);
            abrirSesion((int) $u['id']);
            return ['usuario' => ficha($u)];

        case 'salir':
            if ($h = huellaSesion()) { sql('DELETE FROM sesiones WHERE huella = ?', [$h]); }
            ponerCookie('', 1);
            return [];

        case 'salir-todas':
            $u = usuario();
            sql('DELETE FROM sesiones WHERE usuario_id = ?', [$u['id']]);
            ponerCookie('', 1);
            return [];

        case 'pedir-codigo':
            limitar('codigo-ip', ip(), 8, 3600);
            $correo = validarCorreo($d['correo'] ?? null);
            limitar('codigo', $correo, 3, 3600);
            if ($id = sql('SELECT id FROM usuarios WHERE correo = ?', [$correo])->fetchColumn()) {
                limitar('codigo-total', '', 40, 86400);   // el hosting admite 100 correos al día entre todas las webs
                $codigo = str_pad((string) random_int(0, 99999999), 8, '0', STR_PAD_LEFT);
                sql('REPLACE INTO codigos (usuario_id, huella, caduca, intentos) VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL 30 MINUTE, 0)', [$id, firma("codigo|$id|$codigo")]);
                if (!enviarCodigo($correo, $codigo)) {
                    error_log('GEOmez Academy: mail() ha devuelto false');
                }
            }
            return [];   // la misma respuesta exista o no la cuenta

        case 'usar-codigo':
            limitar('usar-codigo', ip(), 20, 3600);
            $correo = validarCorreo($d['correo'] ?? null);
            $clave = validarClave($d['clave'] ?? null, $correo);
            $codigo = preg_replace('/\D/', '', is_string($d['codigo'] ?? null) ? $d['codigo'] : '');
            $c = sql('SELECT u.*, c.huella FROM codigos c JOIN usuarios u ON u.id = c.usuario_id WHERE u.correo = ? AND c.caduca > UTC_TIMESTAMP() AND c.intentos < 5', [$correo])->fetch();
            if ($c) { sql('UPDATE codigos SET intentos = intentos + 1 WHERE usuario_id = ?', [$c['id']]); }
            if (!$c || !hash_equals($c['huella'], firma("codigo|{$c['id']}|$codigo"))) {
                throw new Fallo(403, 'codigo', 'El código no es correcto o ha caducado. Pide uno nuevo si hace falta.');
            }
            sql('UPDATE usuarios SET clave = ? WHERE id = ?', [cifrar($clave), $c['id']]);
            sql('DELETE FROM codigos WHERE usuario_id = ?', [$c['id']]);
            sql('DELETE FROM sesiones WHERE usuario_id = ?', [$c['id']]);
            abrirSesion((int) $c['id']);
            return ['usuario' => ficha($c)];

        case 'yo':
            return ['usuario' => ficha(usuario())];

        case 'nombre':
            $u = usuario(); mismoUsuario($u, $d);
            $u['nombre'] = validarNombre($d['nombre'] ?? '');
            sql('UPDATE usuarios SET nombre = ? WHERE id = ?', [$u['nombre'], $u['id']]);
            return ['usuario' => ficha($u)];

        case 'cambiar-clave':
            $u = usuario(); mismoUsuario($u, $d);
            comprobarClave($u, $d['actual'] ?? null);
            $nueva = validarClave($d['clave'] ?? null, $u['correo']);
            sql('UPDATE usuarios SET clave = ? WHERE id = ?', [cifrar($nueva), $u['id']]);
            sql('DELETE FROM sesiones WHERE usuario_id = ? AND huella <> ?', [$u['id'], huellaSesion()]);
            return [];

        case 'eliminar':
            $u = usuario(); mismoUsuario($u, $d);
            comprobarClave($u, $d['actual'] ?? null);
            sql('DELETE FROM usuarios WHERE id = ?', [$u['id']]);   // el progreso, las sesiones y los códigos caen en cascada
            ponerCookie('', 1);
            return [];

        case 'leer':
            $u = usuario(); mismoUsuario($u, $d);
            return ['datos' => leerProgreso((int) $u['id'])];

        case 'guardar':
            $u = usuario(); mismoUsuario($u, $d);
            limitar('guardar', (string) $u['id'], 1200, 3600);
            guardarProgreso((int) $u['id'], $d['ops'] ?? null);
            return [];

        case 'diploma':
            $u = usuario(); mismoUsuario($u, $d);
            limitar('diploma', (string) $u['id'], 30, 3600);
            return ['diploma' => emitirDiploma($u, $d)];

        case 'verificar':   // pública: solo responde a quien ya tiene el código
            limitar('verificar', ip(), 60, 3600);
            $c = preg_replace(['/[^A-Z0-9]/', '/^GM(?=.{10}$)/'], '', strtoupper(is_string($d['codigo'] ?? null) ? substr($d['codigo'], 0, 40) : ''));
            $f = strlen($c) === 10 ? sql('SELECT * FROM diplomas WHERE codigo = ?', [$c])->fetch() : false;
            if (!$f) {
                throw new Fallo(404, 'codigo', 'No hay ningún diploma con ese identificador. Comprueba que lo has escrito igual que en el documento.');
            }
            $x = fichaDiploma($f);
            if (!$x['p']) { unset($x['n']); }   // el alumno no ha autorizado mostrar su nombre
            return ['diploma' => $x];
    }
    throw new Fallo(404, 'accion', 'Acción desconocida.');
}

/* ------------------------------------------------------------------ entrada */
$cfg = null;
foreach ([getenv('GEO_CONFIG') ?: '', dirname(__DIR__, 2) . '/geo-config.php'] as $r) {
    if ($r !== '' && is_file($r)) { $cfg = require $r; break; }
}
if (!is_array($cfg)) {
    responder(503, ['error' => 'configuracion', 'mensaje' => 'Las cuentas no están disponibles en este momento.']);
}
try {
    // Solo peticiones propias: método, cabecera que un formulario ajeno no puede enviar y origen exacto (CSRF)
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Allow: POST'); throw new Fallo(405, 'metodo', 'Método no permitido.'); }
    if (($_SERVER['HTTP_X_GEO'] ?? '') !== '1' || ($_SERVER['HTTP_ORIGIN'] ?? '') !== $cfg['origen']) { throw new Fallo(403, 'origen', 'Petición no permitida.'); }
    $cuerpo = file_get_contents('php://input', false, null, 0, 200001);
    if (strlen($cuerpo) > 200000) { throw new Fallo(413, 'tamano', 'La petición es demasiado grande.'); }
    $d = json_decode($cuerpo === '' ? '{}' : $cuerpo, true, 8);
    if (!is_array($d)) { throw new Fallo(400, 'formato', 'La petición no es válida.'); }
    $accion = is_string($_GET['a'] ?? null) ? $_GET['a'] : '';
    try {
        $r = atender($accion, $d);
    } catch (PDOException $e) {
        if (bd()->inTransaction()) { bd()->rollBack(); }
        if ($e->getCode() === '42S02') {                    // faltan las tablas: primera ejecución
            foreach (ESQUEMA as $q) { bd()->exec($q); }
        } elseif ($e->getCode() === '42S22') {              // falta una columna: versión anterior de las tablas
            foreach (AMPLIACIONES as $q) {
                try { bd()->exec($q); } catch (PDOException $x) { if ($x->getCode() !== '42S21') { throw $x; } }   // ya la añadió otra petición
            }
        } else { throw $e; }
        $r = atender($accion, $d);
    }
    if (random_int(1, 200) === 1) { limpiar(); }
    responder(200, ['ok' => true] + $r);
} catch (Fallo $e) {
    if ($e->http === 401) { ponerCookie('', 1); }
    responder($e->http, ['error' => $e->codigo, 'mensaje' => $e->getMessage()]);
} catch (Throwable $e) {
    error_log('GEOmez Academy: ' . get_class($e) . ' ' . $e->getCode() . ' en la línea ' . $e->getLine());   // sin datos personales
    responder(500, ['error' => 'interno', 'mensaje' => 'Algo ha fallado en el servidor. Inténtalo de nuevo en unos minutos.']);
}

# Arquitectura de GEOmez Academy 2.1

## Visión general

```
Navegador ── HTML, CSS y JS estáticos (dist/)            contenido abierto, funciona sin cuenta
    │
    └── POST api/?a=<acción> ── api/index.php ── MySQL    solo con cuenta: progreso, notas, marcadores, diplomas
                                     │
                                     └── geo-config.php   credenciales, fuera de public_html
```

Todo está en el alojamiento de Jordi (Hostinger Premium). No hay servicios externos, paquetes de PHP ni coste adicional. Se descartó Firebase porque exigía un alta manual y sacaba los datos a un tercero; el acceso con Google se dejó fuera por el mismo motivo y puede añadirse más adelante (columna nueva en `usuarios`, sin migrar el progreso).

El contenido no depende de la API: si el servidor de cuentas falla, el curso se sigue leyendo y los cambios esperan en el navegador.

## Archivos

| Archivo | Función |
|---|---|
| `server/api/index.php` | API completa y esquema SQL. El build la copia a `dist/api/` |
| `server/geo-config.ejemplo.php` | Modelo de `geo-config.php` |
| `static/assets/js/boot.js` | Preferencias de lectura y pista de sesión antes de pintar |
| `static/assets/js/cloud.js` | Único archivo que hace peticiones de red |
| `static/assets/js/progress.js` | Copia local, cola, sincronización y marcas de progreso en todas las páginas |
| `static/assets/js/panel.js`, `cuenta.js` | «Mi aprendizaje» y «Cuenta y ajustes» |
| `static/assets/js/diplomas.js` | Lista de diplomas, vista imprimible y verificación |
| `data/diplomas.json` | Requisitos de cada diploma. El build genera con él `dist/api/diplomas.php`, que es lo que comprueba el servidor |
| `data/ids.json` | Identificador estable de cada lección (`l001`…). **Nunca se reutiliza ni se cambia uno** |
| `data/project.json` | Entregables del proyecto (`e01`…`e17`), también estables |

## Base de datos

Las tablas se crean solas en la primera petición. Todas las que contienen datos del alumno cuelgan de `usuarios` con borrado en cascada.

| Tabla | Contenido |
|---|---|
| `usuarios` | uid público aleatorio, correo, nombre opcional, hash de la contraseña, alta y último día de uso |
| `sesiones` | SHA-256 del token de la cookie y caducidad (180 días, se renueva con el uso) |
| `codigos` | HMAC del código de recuperación, 30 minutos y 5 intentos |
| `progreso` | una fila por elemento: `(usuario_id, grupo, clave) → valor` JSON |
| `diplomas` | `(usuario_id, clave)`, código único, nombre, título, horas, nota y fecha |
| `limites` | contadores de uso con huella HMAC de IP o correo |

Grupos de `progreso`:

| Grupo | Clave | Valor |
|---|---|---|
| `lecciones` | `l001` | `{t}` completada en el instante t |
| `intentos` | id aleatorio | `{e, n, d, t}` evaluación, aciertos, preguntas, instante |
| `evaluaciones` | `modulo-01`, `l001`… | `{m}` mejor nota en % (el servidor nunca la baja) |
| `ejercicios` | `l001` | `{s: "curso"\|"hecho", t}` |
| `proyecto` | `e01` | igual que ejercicios |
| `marcadores` | `l001`, `l001#seccion`, `g:termino`, `s:fuente` | `{t}` |
| `ultima` | `-` | `{l, s, t}` lección y sección (el servidor conserva la más reciente) |
| `ajustes` | `tema`, `letra`, `tam`, `atajos` | valor simple |

Cálculo del progreso: el porcentaje del curso es la suma de minutos de las lecciones completadas entre el total de minutos de lecciones; el de cada módulo es el número de lecciones completadas. Se guardan los 10 últimos intentos de cada evaluación. Un intento se guarda solo cuando se han comprobado todas las preguntas autocorregibles.

## API

`POST api/?a=<acción>` con JSON, cabecera `X-Geo: 1` y `Origin` igual a `origen` en la configuración. Respuesta: `{"ok": true, …}` o `{"error": código, "mensaje": texto}`.

Acciones: `registrar`, `entrar`, `salir`, `salir-todas`, `pedir-codigo`, `usar-codigo`, `yo`, `nombre`, `cambiar-clave`, `eliminar`, `leer`, `guardar`, `diploma` y `verificar` (la única que lee datos sin sesión, y solo con el código exacto).

## Diplomas

| Diploma | Requisitos |
|---|---|
| Bloques 1 a 4 | Todas las lecciones del bloque y su evaluación acumulativa con un 7 o más |
| Bloque 5 | Todas sus lecciones y los exámenes de los módulos 18 y 19 con un 7 o más (el bloque no tiene evaluación propia) |
| Curso completo | Las 158 lecciones, el examen final con un 7 o más y los 17 entregables del proyecto marcados como hechos |

1. El alumno lo pide y escribe el nombre que debe figurar. El servidor comprueba los requisitos con el progreso guardado; el navegador no puede escribir diplomas.
2. Se guarda con código aleatorio de 10 caracteres (unos 49 bits), título, horas, nota y fecha. Pedirlo otra vez solo corrige el nombre.
3. Una vez emitido se conserva aunque el progreso cambie después. Se borra con la cuenta.
4. El PDF lo crea el navegador al imprimir `diplomas/ver/`. No hay librerías ni archivos en el servidor.
5. `diplomas/verificar/#CÓDIGO` muestra nombre, título, horas, nota y fecha. El código viaja en el fragmento y en el cuerpo de la petición, así que no queda en los registros del servidor. Límite: 60 consultas por hora e IP.

**Qué no garantiza.** Los exámenes se corrigen en el navegador y no hay supervisión: alguien con conocimientos técnicos puede enviar a su cuenta un progreso que no ha hecho. Por eso el diploma y la página de verificación dicen que no es oficial. Corregir en el servidor obligaría a quitar las soluciones de las páginas, que hoy funcionan sin cuenta.

**Cambiar los requisitos:** edita `data/diplomas.json` y vuelve a generar. Los ya emitidos no cambian. No cambies los `id`.

## Sincronización

1. Cada acción se aplica al momento en la copia local (`localStorage`) y entra en una cola.
2. La cola se envía como lista de cambios por elemento. Dos dispositivos que tocan cosas distintas no se pisan; si tocan lo mismo, gana el último que llega.
3. Sin conexión, la cola espera y se reenvía al recuperarla o en la siguiente visita. Las operaciones se pueden repetir sin efecto adicional.
4. Al abrir una página con datos de hace más de 10 segundos se vuelve a leer la cuenta.
5. Sin sesión, los cambios esperan en la pestaña (`sessionStorage`) y se añaden a la cuenta al entrar.

## Seguridad

- Contraseñas con `password_hash` (Argon2id; bcrypt si no está disponible). Mínimo 10 caracteres.
- Token de sesión aleatorio de 256 bits en cookie `__Host-geo`: `Secure`, `HttpOnly`, `SameSite=Strict`. En la base de datos solo está su hash.
- El alumno se determina siempre por la sesión. El `uid` que envía el navegador solo sirve para detectar que ha cambiado la persona; nunca elige de quién son los datos.
- Consultas preparadas, validación estricta del tipo y el tamaño de cada valor, topes por grupo y límites de uso.
- CSRF: `SameSite=Strict`, origen exacto y cabecera propia. XSS: CSP `script-src 'self'` sin excepciones y textos del alumno pintados con `textContent`.
- El acceso y la recuperación responden igual exista o no la cuenta. El registro sí avisa de que un correo ya existe: es una decisión de usabilidad, limitada a 10 intentos por hora e IP.
- El correo no se verifica al registrarse, para no depender del envío. Quien se equivoque al escribirlo no podrá recuperar el acceso; el formulario lo advierte.
- Cambiar o recuperar la contraseña cierra las demás sesiones.

## Límites conocidos

| Límite | Valor | Qué pasa al superarlo |
|---|---|---|
| Correos de `mail()` en Hostinger | 100 al día y 10 por minuto, compartidos con las demás webs de la cuenta | La API se limita a 40 códigos al día; pasado el tope pide esperar |
| Registros | 10 por hora e IP, 300 al día en total | Mensaje de espera |
| Entrada | 10 intentos cada 15 min por correo e IP; 60 por hora y correo | Mensaje de espera |
| Guardado | 1.200 peticiones por hora y cuenta | Los cambios esperan en el navegador |
| Cuentas sin uso | 36 meses | Se borran solas |

El progreso de un alumno que complete el curso ocupa unos cientos de kilobytes como mucho, así que el tamaño de la base de datos no es un límite práctico.

## Copia de seguridad y migración

- **Copia:** en hPanel, Bases de datos › phpMyAdmin › Exportar la base de GEOmez Academy, o las copias automáticas del plan. Guarda también `geo-config.php`.
- **Cambio de alojamiento:** importa el SQL en MySQL 5.7+ o MariaDB 10.3+, sube `dist/`, coloca `geo-config.php` con las credenciales nuevas y el mismo `secreto`. Las sesiones y contraseñas siguen valiendo.
- **Otro proveedor:** reescribe `static/assets/js/cloud.js` con la misma interfaz. Los hashes de contraseña son estándar (formato PHC).
- **Datos de un alumno:** cada uno puede descargar los suyos en JSON desde Cuenta y ajustes.

# GEOmez Academy

Plataforma educativa sobre Generative Engine Optimization. Destino: https://geo.jordigomez.es

Estado: versión 2.2.0. Contenido abierto y completo, con cuentas opcionales que guardan el progreso y emiten diplomas verificables. Un proyecto de [Jordi Gómez](https://jordigomez.es). Arquitectura en `docs/ARQUITECTURA.md` sistema de diseño en `docs/DISENO.md` y marca en `docs/MARCA.md`. Los 20 módulos (158 lecciones) están publicados, cada uno con su evaluación, más la evaluación inicial, las de los Bloques 1 a 4, el examen final, 36 simuladores, 17 plantillas descargables y el proyecto final con rúbrica interactiva. Detalle en `PROJECT_STATUS.md` y `CONTENT_STATUS.md`. Paquete publicable: `sh src/devtools/package.sh` (instrucciones en `publicacion/README.md`).

## Ver la plataforma en local
La carpeta `dist/` ya está generada en el repositorio.

- **Opción recomendada:** desde la carpeta `dist/`, ejecuta `python3 -m http.server 8000` y abre http://localhost:8000/.
- **Sin servidor:** abre `dist/index.html` con doble clic. Funcionan el menú, el buscador, los simuladores y las evaluaciones; las cuentas no, porque necesitan el servidor.
- **Con cuentas:** crea una base de datos local, copia `server/geo-config.ejemplo.php` a `/tmp/geo-config.php` con sus datos y `origen` `http://localhost:8000`, y ejecuta `GEO_CONFIG=/tmp/geo-config.php php -S localhost:8000 -t dist`.

## Publicar en el subdominio
1. Copia **todo el contenido** de `dist/` (incluido el archivo oculto `.htaccess`) al directorio público de `geo.jordigomez.es`, por FTP, SFTP o el gestor de archivos del hosting.
2. Para las cuentas, crea una base de datos MySQL y coloca `geo-config.php` junto a `public_html` (pasos en `publicacion/README.md`). Las tablas se crean solas. Sin ese archivo el curso funciona igual, pero no se puede entrar.
3. Cada lección tiene su propia URL (por ejemplo `/modulos/m03-recuperacion-informacion-rag/3-2-…/`). Las rutas son relativas, así que también funciona dentro de una subcarpeta.
4. Para actualizar, vuelve a copiar `dist/` completa (sobrescribiendo). Si se ha eliminado alguna página, borra antes el contenido anterior.

## Indexación (noindex)
Mientras `data/site.json` tenga `"noindex": true`:
- Todas las páginas HTML llevan `<meta name="robots" content="noindex, nofollow">`.
- `.htaccess` añade la cabecera `X-Robots-Tag: noindex, nofollow` a todos los archivos (CSV, JSON, Markdown descargables), si el servidor es Apache con `mod_headers`. En otros servidores se ignora sin causar errores.
- `robots.txt` **permite** el rastreo. Es intencionado: si se bloqueara, los buscadores no podrían leer la etiqueta noindex y podrían indexar la URL sin contenido.

**noindex no es privacidad.** Cualquiera con el enlace puede abrir la plataforma, y los buscadores pueden conocer las URL aunque no las muestren. Para restringir el acceso haría falta protección en el servidor (por ejemplo, contraseña HTTP), que queda fuera del alcance de este proyecto.

**Para permitir la indexación:** cambia `"noindex": true` por `"noindex": false` en `data/site.json`, ejecuta `python3 src/build.py` y vuelve a publicar `dist/`. El build quita la meta etiqueta y la cabecera `noindex` de `.htaccess`.

## Privacidad
El curso se puede seguir sin cuenta y sin que se guarde nada en el servidor. Con cuenta se guardan correo, nombre opcional, hash de la contraseña, progreso y diplomas solicitados, en el alojamiento de Jordi. Una sola cookie propia, la de sesión; la red de Hostinger puede añadir la suya, `hcdn`, al comprobar que la visita no es automática. Sin analítica, publicidad ni recursos de otros dominios (la política de seguridad de contenido lo impide). El detalle para los alumnos está en la página `privacidad/`.

## Desarrollo
Requisitos solo en el equipo de desarrollo: Python 3.10+ y `pip install -r requirements-dev.txt`.

```bash
python3 src/build.py                  # genera dist/
sh src/devtools/curriculum/regen.sh   # regenera el programa y las tablas de estado
python3 tests/check_links.py          # comprueba enlaces internos
node tests/sim_tests.cjs              # comprueba los cálculos de los simuladores
sh tests/cuentas.sh <node_modules>    # prueba la API y las cuentas (PHP y MySQL o MariaDB locales)
```

Añadir contenido no obliga a rehacer la plataforma: una lección nueva es un archivo Markdown en `src/content/lessons/`, sus preguntas un JSON en `src/quizzes/` y, después, se vuelve a ejecutar el build. Instrucciones completas en `CLAUDE.md`. Pruebas en `TESTING.md`.

## Licencias de terceros
- Outfit, Inter, Literata y JetBrains Mono: SIL Open Font License 1.1 (`assets/fonts/`).
- Lucide (iconos): ISC (`assets/icons/`).
- Chart.js 4.6.3: MIT (`assets/vendor/`).

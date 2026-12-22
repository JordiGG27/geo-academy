# CLAUDE.md: instrucciones permanentes de GEOmez Academy

Lee este archivo al empezar cada sesión. Después lee `PROJECT_STATUS.md` y `CONTENT_STATUS.md`.

## Proyecto
Plataforma educativa **GEOmez Academy** (https://geo.jordigomez.es): formación profesional avanzada en Generative Engine Optimization, 80–120 h (diseño actual ≈ 119 h), en castellano, para un profesional SEO de agencia. Repositorio: https://github.com/JordiGG27/geo-academy (rama `main`).

## Restricciones técnicas (obligatorias)
- El contenido (`dist/`) es HTML5, CSS, JavaScript, SVG y JSON locales, abierto y utilizable sin cuenta. Librerías libres incluidas en el proyecto con su licencia. Nada de CDN.
- **Fase 2 (Jordi, 2026-12-22):** se permiten autenticación, base de datos, guardado del progreso y diplomas, solo para eso. La única parte de servidor es `server/api/index.php` (PHP + MySQL en su Hostinger). Coste adicional: 0 €.
- Sigue prohibido: APIs de IA, SaaS de pago, servicios externos en tiempo de ejecución, publicidad, seguimiento, analítica externa y cookies que no sean la de sesión.
- Solo se recogen los datos imprescindibles. Contraseñas solo como hash; credenciales solo en `geo-config.php`, fuera de `public_html` y del repositorio; cada acceso a datos se filtra por el usuario de la sesión.
- El navegador solo guarda las claves `geo:*` (preferencias, copia local del progreso con sesión y cambios en espera).
- Debe funcionar copiando `dist/` al directorio público del subdominio, sin compilar en el servidor. Las cuentas necesitan además `geo-config.php` (ver `publicacion/README.md`).
- Las tablas Markdown con columnas alineadas se convierten a clases `ta-*` en el build (la CSP bloquea `style`).
- CSP en `<meta>`: `script-src 'self'`, `style-src 'self'`, `connect-src 'self'` (solo la API propia). No uses `style="…"` ni scripts en línea: los estilos dinámicos se aplican con CSSOM (`el.style.width = …`) o clases utilitarias de `main.css`.
- `noindex` en todo el HTML mientras `data/site.json` tenga `"noindex": true`. `robots.txt` permite el rastreo (si se bloquea, Google no puede leer el noindex).

## Arquitectura
- `src/build.py`: generador (Python, solo desarrollo). Lee `data/*.json`, `src/content/**`, `src/quizzes/*.json`, plantillas Jinja2 de `src/templates/` y copia `static/`. Escribe `dist/`.
- URLs por carpeta (`modulos/m03-…/3-2-…/index.html`) con rutas relativas calculadas por página. Funciona en subcarpeta y en `file://` (excepto las fuentes web, que el navegador bloquea en `file://`).
- **Cuentas y progreso:** `docs/ARQUITECTURA.md`. **Sistema de diseño:** `docs/DISENO.md`. **Marca:** `docs/MARCA.md` (el logotipo se genera con `src/devtools/marca.py`). Léelos antes de tocar esas partes.
- **`data/ids.json`: identificador estable de cada lección, del que cuelga el progreso de los alumnos.** Una lección nueva recibe un id nuevo; uno retirado pasa a `retired`; nunca se cambia ni se reutiliza. Lo mismo con los ids de `data/project.json`, los de examen y los `id` de las secciones.
- Datos incrustados en cada página como `<script type="application/json">` (términos del glosario, contexto de «Profundizar con IA», preguntas). El índice de búsqueda es `assets/js/search-index.js` (se carga al abrir el buscador).
- JS en `static/assets/js/`: `boot.js` (preferencias antes de pintar), `core.js` (tema, menú, modo lectura, copiar, índice lateral, buscador), `cloud.js` (cliente de la API), `progress.js` (progreso y sincronización), `panel.js`, `cuenta.js`, `diplomas.js`, `diploma-lienzo.js` (dibuja el diploma en SVG, PDF y PNG), `glossary-tips.js`, `filter.js`, `ai-prompt.js`, `quiz.js`, `sim/<id>.js` (un archivo por simulador). Un simulador puede declarar `deps` en `data/simulators.json` (p. ej. `["ir-core"]`, núcleo de recuperación compartido por los del M03); el build carga las dependencias antes. Cada simulador expone una API `window.Geo*` antes de comprobar si hay montajes, para probarlo en node y en las pruebas de navegador.
- Iconos: sprite Lucide en `static/assets/icons/sprite.svg`, incrustado en cada página. Para añadir iconos: `python3 src/devtools/make_sprite.py <carpeta lucide-static/icons> static/assets/icons/sprite.svg <nombres…>` (lista completa de nombres, sustituye el sprite).
- Los CSS y JS se enlazan con `?v=<huella>` para que una publicación nueva no se mezcle con archivos en caché.
- Fuentes Outfit, Inter, Literata y JetBrains Mono (OFL) y Chart.js 4.6.3 (MIT) en `static/assets/`.

## Comandos
```bash
pip install -r requirements-dev.txt          # una vez
python3 src/build.py                          # genera dist/ (--strict: los avisos son error)
sh src/devtools/curriculum/regen.sh           # regenera data/curriculum.json, GEO_CURRICULUM.md y la tabla de CONTENT_STATUS.md
python3 tests/check_links.py                  # enlaces y anclas internas, recursos externos
(cd dist && python3 -m http.server 8765 &)    # servidor local, sin cuentas
sh tests/cuentas.sh <node_modules>            # API y cuentas en el navegador (necesita PHP y MySQL o MariaDB locales)
node tests/sim_tests.cjs                      # cálculos de los simuladores, sin navegador
sh tests/run_all.sh http://127.0.0.1:8765/ <node_modules> <carpeta capturas> dist            # todas las pruebas de navegador en 4 procesos
node tests/browser_tests.mjs http://127.0.0.1:8765/ <node_modules> <carpeta capturas> dist   # 4.º argumento: prueba todas las lecciones y exámenes
```
Las pruebas de navegador necesitan `playwright-core` y `axe-core` en una carpeta `node_modules` (se instalan fuera del repo, p. ej. `/tmp/pw`) y Chrome en `/usr/bin/google-chrome`.

## Cómo añadir una lección
1. Crea `src/content/lessons/mXX/<código>.md` (ej. `m03/3.3.md`). Si el archivo existe, la lección pasa a estar disponible en el menú, el programa y la navegación anterior/siguiente.
2. Front matter YAML (ver `m03/3.2.md` como modelo): `code`, `revision`, `caducidad`, `entradilla`, `objetivos`, `previos_texto`, `previos`, `relacionadas`, `conceptos`, `quiz`, `fuentes` (ids de `data/sources.json`), `evidencia` (tabla afirmación/nivel/fuente).
3. El cuerpo debe tener estos `h2` con id (el build avisa si falta alguno): `introduccion`, `desarrollo-teorico`, `explicacion-tecnica-avanzada`, `diagramas-visualizaciones`, `ejemplos`, `aplicaciones-profesionales`, `ejemplos-implementacion`, `fragmentos-codigo`, `comparativas`, `errores-habituales`, `mitos-afirmaciones-demostradas`, `ejercicio-practico`, `resumen`. Las otras secciones de las 26 salen del front matter y de la plantilla.
4. El ejercicio lleva dos `::::pista` y antes hay un `### Preguntas frecuentes` con `:::faq` propio de la lección. Preguntas en `src/quizzes/<id>.json`: explicación de al menos 12 palabras, un motivo por opción y la opción correcta sin destacar por longitud (el build avisa). (tipos: single, multiple, truefalse, match, order, open con rúbrica; `kind` data/error/case para el rótulo).
5. Términos nuevos en `data/glossary.json`; fuentes nuevas en `data/sources.json` **y** en `SOURCES.md`.
6. Añade la lección a `data/ids.json` con un id nuevo.
7. Marca la lección en `STATUS` de `src/devtools/curriculum/curriculum_data.py`, ejecuta `regen.sh`, el build y las pruebas.

## Sintaxis de contenido (Markdown ampliado)
- Bloques: `:::tipo Título` … `:::`. Tipos de recuadro: concepto, ejemplo, advertencia, `evidencia A|B|C|D`, error, hipotesis, aplicacion, ejercicio, mito, sencillo, tecnico, analogia, simulacion, info. Desplegables: solucion, pista, alternativa, faq. Anidar con más dos puntos (`::::pista`).
- `:::pregunta` … `?>>` … `:::`: pregunta intercalada con respuesta razonada desplegable.
- `[[id-termino|texto]]`: enlace al glosario con definición emergente.
- Incrustaciones: `{{sim:id}}`, `{{svg:nombre}}` (de `src/content/diagrams/`), `{{ia}}`, `{{quiz}}`, `{{widget:id}}` (componente interactivo ligero definido en `src/content/widgets/<id>.json`; tipos `timeline`, `classifier`, `bars`, `compare` (2 columnas con `a`/`b` o N columnas con `cells` y `columnToggle`), `estimator`; lógica en `static/assets/js/widgets.js`).
- Diagramas SVG: se generan con `src/devtools/svgkit.py` (funciones `flow`, `stack`, `columns`) desde scripts por módulo (`src/devtools/diagrams_m01.py` … `diagrams_m13.py`; ejecútalos desde `src/devtools`).
- Etiquetas HTML dentro del texto (`<a href>`, `<table>`…) siempre entre comillas invertidas: el build avisa de cualquier etiqueta en bruto fuera de código salvo `div`, `sub` y `sup` (fórmulas). El build también interpreta `[[` dentro de bloques de código: escribe `[ [` en el código.
- Exámenes de módulo: `src/quizzes/exams/modulo-XX.json` (mismo formato que las preguntas de lección más `minutes` e `intro`); se publican en `evaluaciones/modulo-XX/` y se enlazan desde el módulo. También `inicial.json`, `bloque-XX.json` y `final.json` (`kind`: initial, block, final), enlazados desde Evaluaciones y la página del bloque.

## Contenido y rigor
- Fuente única del programa: `data/curriculum.json` (generado desde `src/devtools/curriculum/curriculum_data.py`).
- Cada lección tiene las 26 secciones de `GEO_CURRICULUM.md` §5.
- Niveles de evidencia A/B/C/D y clasificación SEO consolidado / GEO con investigación / hipótesis / especulación en toda afirmación relevante.
- No inventar fuentes, cifras, factores ni resultados. Solo se citan fuentes verificadas de `SOURCES.md`.
- Comprueba los cálculos de los ejemplos y ejercicios (fórmulas y fragmentos de código ejecutados) antes de publicarlos.
- No afirmar que una técnica garantiza aparecer en ningún motor generativo.
- Casos: etiquetar real / hipotético / simulación educativa. Presupuestos: «Ejemplo orientativo».
- Información sobre plataformas: siempre con fecha de consulta.
- Simuladores: siempre rotulados como simplificación educativa.

## Gestión
- No declarar terminado nada no implementado y probado (registrar en `TESTING.md`).
- No publicar módulos vacíos como completos; no crear botones sin función. Lo pendiente se muestra como «en preparación» sin enlace.
- Actualizar `CHANGELOG.md`, `PROJECT_STATUS.md` y `CONTENT_STATUS.md` en cada sesión con cambios.
- Commits con las líneas de atribución que indique la sesión.

## Estado de las decisiones
- Programa formativo y especificaciones visuales/funcionales: recibidos (2026-12-21).
- Tema claro por defecto; desde la 2.0.0 se recuerda la elección.
- Versión 2.2.0 (2026-12-22): logotipo «G de cinco piezas», rediseño y diplomas en PDF e imagen. Jordi pidió inspirarse solo en jordigomez.es, no en sus otros productos. Los exámenes de alumnos con cuenta los corrige el servidor (`api/examenes.php`, generado por el build) y los diplomas solo usan esa nota. El nombre se muestra al verificar solo con permiso del alumno. El diploma es un reconocimiento privado: sin firmas, sellos ni acreditaciones oficiales.
- Versión 2.1.0 (2026-12-22): Jordi cambió el nombre a GEOmez Academy, pidió la identidad de su marca personal (jordigomez.es) y diplomas en el perfil. Requisitos en `data/diplomas.json` (no cambies los `id`). El diploma dice siempre que no es oficial y no lleva firma simulada.
- Versión 2.0.0 (2026-12-22): cuentas en el Hostinger de Jordi (se descartó Firebase: pidió algo que se pudiera hacer sin él, sencillo y sin riesgo para su web), rediseño completo, «Sobre mí» y privacidad. Contacto público: hola@jordigomez.es. Acceso con Google pendiente de que lo pida.
- «Sobre mí» solo contiene datos publicados por Jordi en jordigomez.es o en su perfil de LinkedIn: no añadir cargos, años ni títulos que no estén ahí.
- Versión 1.1.0 (2026-12-22): auditoría independiente (`AUDITORIA.md`). Pendiente: 113 fuentes sin volver a comprobar y preguntas propias para el examen final.
- Versión 1.0.0 (2026-12-22): M01–M20 completos, evaluación inicial, de los Bloques 1–4 y examen final, 36 simuladores, 17 plantillas y proyecto final. `geo-academy.zip` generado con `src/devtools/package.sh`. Las fichas de plataformas del M04 y las lecciones 5.9 y 5.11 caducan pronto: revisarlas cada trimestre. Jordi pidió (2026-12-21) avanzar por fases sin esperar revisión: producir módulo a módulo y preguntar solo decisiones imprescindibles.

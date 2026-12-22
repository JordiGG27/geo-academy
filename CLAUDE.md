# CLAUDE.md: instrucciones permanentes de GEO Academy

Lee este archivo al empezar cada sesión. Después lee `PROJECT_STATUS.md` y `CONTENT_STATUS.md`.

## Proyecto
Plataforma educativa estática **GEO Academy** (https://geo.jordigomez.es): formación profesional avanzada en Generative Engine Optimization, 80–120 h (diseño actual ≈ 119 h), en castellano, para un profesional SEO de agencia. Repositorio: https://github.com/JordiGG27/geo-academy (rama `main`).

## Restricciones técnicas (obligatorias)
- La salida publicada (`dist/`) es solo HTML5, CSS, JavaScript, SVG y JSON locales. Librerías libres incluidas en el proyecto con su licencia. Nada de CDN.
- Prohibido: backend, PHP, bases de datos, autenticación, registro, paneles, APIs externas (incluidas las de IA), SaaS de pago, seguimiento, cookies de seguimiento, analítica externa.
- Prohibido usar localStorage, sessionStorage o cookies. El tema claro/oscuro tampoco se guarda.
- Debe funcionar copiando `dist/` al directorio público del subdominio, sin compilar en el servidor.
- Las tablas Markdown con columnas alineadas se convierten a clases `ta-*` en el build (la CSP bloquea `style`).
- CSP en `<meta>`: `script-src 'self'`, `style-src 'self'`, `connect-src 'none'`. No uses `style="…"` ni scripts en línea: los estilos dinámicos se aplican con CSSOM (`el.style.width = …`) o clases utilitarias de `main.css`.
- `noindex` en todo el HTML mientras `data/site.json` tenga `"noindex": true`. `robots.txt` permite el rastreo (si se bloquea, Google no puede leer el noindex).

## Arquitectura
- `src/build.py`: generador (Python, solo desarrollo). Lee `data/*.json`, `src/content/**`, `src/quizzes/*.json`, plantillas Jinja2 de `src/templates/` y copia `static/`. Escribe `dist/`.
- URLs por carpeta (`modulos/m03-…/3-2-…/index.html`) con rutas relativas calculadas por página. Funciona en subcarpeta y en `file://` (excepto las fuentes web, que el navegador bloquea en `file://`).
- Datos incrustados en cada página como `<script type="application/json">` (términos del glosario, contexto de «Profundizar con IA», preguntas). El índice de búsqueda es `assets/js/search-index.js` (se carga al abrir el buscador).
- JS en `static/assets/js/`: `core.js` (tema, menú, copiar, índice lateral, buscador), `glossary-tips.js`, `filter.js`, `ai-prompt.js`, `quiz.js`, `sim/<id>.js` (un archivo por simulador). Un simulador puede declarar `deps` en `data/simulators.json` (p. ej. `["ir-core"]`, núcleo de recuperación compartido por los del M03); el build carga las dependencias antes. Cada simulador expone una API `window.Geo*` antes de comprobar si hay montajes, para probarlo en node y en las pruebas de navegador.
- Iconos: sprite Lucide en `static/assets/icons/sprite.svg`, incrustado en cada página. Para añadir iconos: `python3 src/devtools/make_sprite.py <carpeta lucide-static/icons> static/assets/icons/sprite.svg <nombres…>` (lista completa de nombres, sustituye el sprite).
- Fuentes Inter y JetBrains Mono (OFL) y Chart.js 4.6.3 (MIT) en `static/assets/`.

## Comandos
```bash
pip install -r requirements-dev.txt          # una vez
python3 src/build.py                          # genera dist/ (--strict: los avisos son error)
sh src/devtools/curriculum/regen.sh           # regenera data/curriculum.json, GEO_CURRICULUM.md y la tabla de CONTENT_STATUS.md
python3 tests/check_links.py                  # enlaces y anclas internas, recursos externos
(cd dist && python3 -m http.server 8765 &)    # servidor local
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
6. Marca la lección en `STATUS` de `src/devtools/curriculum/curriculum_data.py`, ejecuta `regen.sh`, el build y las pruebas.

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
- Tema claro por defecto, conmutador a oscuro sin persistencia (decisión de Jordi).
- Versión 1.1.0 (2026-12-22): auditoría independiente (`AUDITORIA.md`). Pendiente: 113 fuentes sin volver a comprobar y preguntas propias para el examen final.
- Versión 1.0.0 (2026-12-22): M01–M20 completos, evaluación inicial, de los Bloques 1–4 y examen final, 36 simuladores, 17 plantillas y proyecto final. `geo-academy.zip` generado con `src/devtools/package.sh`. Las fichas de plataformas del M04 y las lecciones 5.9 y 5.11 caducan pronto: revisarlas cada trimestre. Jordi pidió (2026-12-21) avanzar por fases sin esperar revisión: producir módulo a módulo y preguntar solo decisiones imprescindibles.

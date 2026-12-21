# Propuesta de desarrollo — GEO Academy

> Fecha: 2026-12-21 · Estado: **pendiente de aprobación de Jordi**. No se ha escrito código de la plataforma.

## 1. Arquitectura

**Sitio estático pregenerado (static site generation).** El contenido se escribe en archivos fuente (Markdown + JSON) y un script de construcción, que solo se ejecuta en desarrollo, genera una página HTML completa por cada URL. Lo que se sube al servidor es únicamente la carpeta `dist/` con HTML, CSS, JS, SVG y JSON.

Por qué esta opción y no una SPA que cargue contenidos con JavaScript:

| Requisito | Cómo se cumple |
|---|---|
| URL propia por lección | Cada lección es `…/leccion/index.html`. Funciona en cualquier hosting estático sin reglas de reescritura |
| No cargar toda la formación a la vez | Cada página carga solo su contenido; el índice de búsqueda se carga al abrir el buscador |
| `noindex` detectable | La etiqueta `<meta name="robots">` está en el HTML servido, sin depender de JavaScript |
| Mantenimiento | Añadir una lección = añadir un archivo Markdown y una entrada en `data/curriculum.json` y reconstruir. No se rehace la plataforma |
| Accesibilidad y rendimiento | El texto se lee sin JavaScript; el JS solo añade interactividad |
| Sin backend ni dependencias en servidor | El servidor solo sirve archivos |

**Herramientas de desarrollo (no se publican):** Python 3 para el script de construcción y Chromium sin interfaz + axe-core + Lighthouse para las pruebas.

**JavaScript en el navegador:** vanilla JS en módulos ES pequeños, cargados solo donde se usan:
- `core.js`: menú lateral, tema claro/oscuro, índice lateral, botones de copiar, tooltips del glosario.
- `search.js`: buscador local con índice JSON precalculado en la construcción.
- `quiz.js`: motor de evaluaciones. Solo usa memoria; no hay ninguna escritura en almacenamiento.
- `sim-*.js`: un archivo por simulador.
- `ai-prompt.js`: «Profundizar con IA», que genera el prompt y lo copia, sin llamadas de red.

**Librerías de terceros, incluidas localmente en `assets/vendor/` con su licencia:**
- Chart.js (MIT), solo en páginas con gráficos.
- Mermaid no se cargará en el navegador porque pesa ~3 MB. Los diagramas se pregeneran como SVG en la construcción o se dibujan en SVG a mano, que es más ligero y accesible.
- El grafo de entidades será SVG propio, para no depender de librerías pesadas.

## 2. Estructura de archivos

```
geo-academy/
├── src/                          # fuentes (desarrollo)
│   ├── content/
│   │   ├── lessons/m01/1-1-que-es-geo.md
│   │   ├── modules/m01.md        # portada de módulo
│   │   └── pages/                # inicio, programa, proyecto final…
│   ├── quizzes/m01.json          # preguntas por módulo, bloque, inicial, final
│   ├── templates/                # plantillas HTML de página
│   └── build.py                  # generador
├── data/                         # curriculum.json, glossary.json, sources.json
├── dist/                         # ← LO QUE SE PUBLICA
│   ├── index.html
│   ├── programa/
│   ├── bloques/b1-fundamentos/
│   ├── modulos/m03-recuperacion-rag/
│   │   ├── index.html
│   │   └── 3-2-bm25/index.html   # una URL por lección
│   ├── evaluaciones/
│   ├── simuladores/rag/index.html …
│   ├── biblioteca/  glosario/  plantillas/  proyecto-final/
│   ├── assets/{css,js,images,vendor,fonts}/
│   ├── downloads/                # CSV, MD, JSON, HTML imprimible
│   ├── data/search-index.json
│   └── robots.txt
├── tests/
└── README.md · CLAUDE.md · GEO_CURRICULUM.md · PROJECT_STATUS.md · CONTENT_STATUS.md · SOURCES.md · TESTING.md · CHANGELOG.md
```

Las rutas internas serán relativas. El sitio funcionará en la raíz del subdominio, en una subcarpeta y abriendo los archivos en local.

## 3. Diseño propuesto

- **Estilo:** documentación técnica moderna (tipo Stripe Docs) con componentes educativos (tipo DataCamp). Fondo neutro, un color de acento y colores semánticos solo para los bloques didácticos. Sin degradados, sin imágenes de stock y sin animaciones decorativas. Se respeta `prefers-reduced-motion`.
- **Tipografía:** Inter para el texto y JetBrains Mono para el código, ambas con licencia OFL y alojadas en el propio sitio en woff2. Cuerpo de 18 px, interlineado 1,7 y líneas de unos 70 caracteres para facilitar sesiones largas.
- **Layout en tres columnas:** menú lateral, contenido e índice de la lección. En tablet se oculta el índice y en móvil el menú pasa a un cajón.
- **Bloques didácticos** con icono, color y etiqueta textual, para que no dependan solo del color: Concepto fundamental (azul), Ejemplo (verde), Advertencia (ámbar), Evidencia científica (violeta, con su nivel A/B/C/D), Error habitual (rojo), Hipótesis (gris con borde discontinuo), Aplicación profesional (azul petróleo), Ejercicio y Solución (desplegable).
- **Etiquetas fijas:** «Simulación educativa», «Caso hipotético», «Ejemplo orientativo» y un sello de evidencia A/B/C/D.
- **Modo claro y oscuro** con `prefers-color-scheme` y un selector manual. Ambos cumplirán contraste WCAG 2.2 AA.
- **Iconos:** un único conjunto SVG en línea (Lucide, licencia ISC) incluido en el sitio.

## 4. Plan de desarrollo

| Fase | Contenido | Resultado verificable |
|---|---|---|
| F0 — Base | Sistema de diseño, plantillas, generador, menú, buscador, tema, glosario emergente, `noindex`, motor de evaluaciones | Sitio navegable con los 20 módulos listados; los no desarrollados aparecen como «En preparación», sin enlace |
| F1 — Lección piloto | Lección 3.2 (BM25) completa con sus 26 secciones, simulador BM25 y preguntas | **Revisión por Jordi** antes de producir en serie |
| F2 — Simuladores | Los 17 simuladores especificados y el laboratorio GEO manual con exportación CSV | Cada simulador probado con casos de prueba documentados |
| F3–F7 — Contenidos | Bloques 1 a 5, en el orden de `CONTENT_STATUS.md`, cada uno con sus exámenes de módulo y su evaluación acumulativa | Bloque publicado solo cuando todas sus lecciones estén completas |
| F8 — Cierre | Evaluación inicial, examen final, biblioteca, plantillas descargables, proyecto final, pruebas globales y documentación de publicación | `TESTING.md` completo y `dist/` listo para subir |

Cada fase termina con una entrega en `dist/` que se puede subir y revisar.

## 5. Distribución de módulos y horas

Sin cambios respecto a `GEO_CURRICULUM.md`. Se añade la **evaluación inicial** (≈ 20 min), que no estaba en el programa:

| Bloque | Módulos | Horas |
|---|---|---:|
| B1. Fundamentos | M01–M04 | 25,9 |
| B2. Optimización técnica y semántica | M05–M09 | 31,9 |
| B3. Estrategia y aplicación sectorial | M10–M13 | 19,6 |
| B4. Medición e investigación | M14–M17 | 18,6 |
| B5. Aplicación profesional | M18–M20 | 18,9 |
| Evaluación inicial, evaluaciones acumulativas y examen final | — | 4,3 |
| **Total** | 20 módulos, 158 lecciones | **≈ 119** |

## 6. Indexación y privacidad

- `<meta name="robots" content="noindex, nofollow">` en todas las páginas HTML.
- `robots.txt` permite el rastreo, porque si lo bloqueara los buscadores no podrían ver el `noindex`.
- Archivo `.htaccess` **opcional** con `X-Robots-Tag: noindex` para las descargas (CSV, JSON, MD), que no admiten etiqueta meta. Solo funciona en Apache o LiteSpeed. Si el servidor no lo admite, se ignora sin romper nada.
- El README documentará cómo quitar el `noindex`, que consiste en cambiar un valor de configuración y reconstruir.
- `noindex` no hace privada la web: cualquiera con el enlace puede verla, y otros sistemas, incluidos crawlers de IA que no respeten la directiva, pueden acceder a ella.
- No habrá cookies, analítica, peticiones externas ni almacenamiento de resultados. Las fuentes tipográficas se alojan en el propio sitio, así que no se hacen peticiones a Google Fonts.

## 7. Limitaciones

1. **Volumen.** 158 lecciones con 26 secciones cada una suponen cientos de miles de palabras. Llevará muchas sesiones y se entregará por bloques. Hasta entonces, la plataforma mostrará claramente qué está en preparación.
2. **Simuladores.** Son modelos educativos: la tokenización es simplificada y los vectores semánticos son de ejemplo, no generados por un modelo real. Los sistemas comerciales no se pueden reproducir porque no son públicos.
3. **Buscador.** Es léxico, funciona en el navegador y tolera acentos, pero no es semántico.
4. **Preguntas abiertas.** No se corrigen automáticamente. Se acompañan de una solución orientativa y una rúbrica de autoevaluación.
5. **Información sobre plataformas.** Caduca rápido. Cada afirmación llevará fecha de consulta y hará falta revisarla periódicamente.
6. **Pruebas.** Se automatizarán con Chromium sin interfaz (navegación, enlaces, evaluaciones, simuladores, ausencia de peticiones externas y de escrituras en almacenamiento), axe-core y Lighthouse. No podré probar en dispositivos físicos ni en Safari o iOS reales, y lo documentaré.
7. **Persistencia del código.** Los archivos de mi entorno de trabajo se borran a los 30 días. Recomiendo guardar el proyecto en un repositorio privado de GitHub o, como mínimo, en la carpeta compartida del proyecto.

## 8. Decisiones que necesito de Jordi

1. **Repositorio:** ¿creo un repositorio privado de GitHub para versionar el proyecto? Es lo que recomiendo.
2. **Tema claro/oscuro:** ¿recordar la elección del visitante con localStorage? No es progreso ni dato personal. Lo que propongo por defecto es no guardarlo: se sigue el tema del sistema y el cambio manual dura hasta recargar la página.
3. **Lección piloto:** ¿la 3.2 (BM25), que pone a prueba teoría, simulador y evaluación a la vez, o prefieres empezar por la 1.1?

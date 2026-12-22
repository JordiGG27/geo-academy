# CHANGELOG.md

## [2.2.0] — 2026-12-22 — Marca, rediseño y diplomas en PDF
### Añadido
- Logotipo propio: una «G» de cinco piezas, una por bloque, con el cursor de Jordi Gómez. Versiones horizontal, compacta y símbolo, en claro, oscuro, negro y blanco (`assets/marca/`), favicon, icono para iPhone e imagen al compartir. Guía en `docs/MARCA.md`.
- Diploma de Finalización en Generative Engine Optimization (GEO) con sello propio, nombre y apellidos, fecha de finalización, duración, identificador y responsable. Descarga en PDF vectorial y en imagen para redes, y enlace para añadirlo a LinkedIn.
- Permiso expreso para mostrar el nombre al verificar un diploma, desactivado de entrada y modificable.
- Corrección de los exámenes en el servidor para quien tiene cuenta.
### Cambiado
- Portada, «Mi aprendizaje», programa, bloques, simuladores, diplomas y resultados de las evaluaciones. El símbolo indica el bloque y el progreso. Los resultados muestran la nota, los aciertos pregunta a pregunta y qué revisar.
- Descriptor «Formación avanzada en Generative Engine Optimization» y autoría «Creado por Jordi Gómez» en portada, pie y metadatos.
- Los diplomas solo cuentan notas corregidas por el servidor. Las anteriores siguen en el historial, pero hay que repetir ese examen. El nombre se puede corregir tres veces.
- El diploma y su verificación ya no muestran la nota.
### Sin cambios
- Lecciones, preguntas, glosario, biblioteca, direcciones e identificadores. Las cuentas y el progreso se conservan. Sigue `noindex`.

## [2.1.0] — 2026-12-22 — GEOmez Academy, marca propia y diplomas
### Añadido
- Diplomas por bloque y por el curso completo: requisitos con el estado de cada uno, emisión comprobada en el servidor, vista imprimible en A4 apaisado (PDF desde el navegador), corrección del nombre y página pública para verificarlos por código. Aparecen también en «Mi aprendizaje» y en la descarga de datos. Tabla `diplomas`, que se crea sola.
- `data/diplomas.json` y las pruebas correspondientes de la API y del navegador.
### Cambiado
- La plataforma se llama **GEOmez Academy** en todas las páginas, correos, plantillas y documentos vigentes. Las entradas anteriores de este historial y los informes ya cerrados conservan el nombre de su momento.
- Identidad alineada con jordigomez.es: azul marino y turquesa del logotipo, isotipo «G» con cursor, Outfit en titulares e Inter en la interfaz (sustituyen a Schibsted Grotesk), portada con líneas guía y modo oscuro azul marino.
- «Privacidad» explica qué guarda un diploma y qué ve quien tiene su código.
### Sin cambios
- Lecciones, preguntas, glosario, biblioteca e identificadores, salvo el nombre de la academia donde aparecía. Las cuentas y el progreso de la 2.0.0 se conservan. Sigue `noindex`.

## [2.0.0] — 2026-12-22 — Cuentas, progreso y rediseño
### Añadido
- Cuentas opcionales con correo y contraseña: crear, entrar, salir, recuperar el acceso por correo, cambiar la contraseña, cerrar sesión en todos los dispositivos, descargar los datos y eliminar la cuenta. API propia en PHP y MySQL (`server/api/index.php`), sin dependencias ni servicios externos.
- Progreso sincronizado entre dispositivos: lecciones completadas, última lección y sección, notas con historial, marcadores, estado de ejercicios y entregables, y preferencias de lectura. Funciona sin conexión y combina los cambios de varios dispositivos.
- «Mi aprendizaje», con el punto exacto para continuar, mapa del curso, historial de evaluaciones, marcadores, ejercicios y proyecto.
- «Sobre mí» (autor, trayectoria, cómo se ha hecho el curso y contacto, con datos estructurados `ProfilePage` y `Person`) y «Privacidad».
- Modo lectura, tipo y tamaño de letra, tema según el dispositivo y atajo de teclado desactivable.
- `data/ids.json`: identificadores estables de las 158 lecciones.
- Pruebas `tests/api_tests.mjs`, `tests/account_tests.mjs` y `tests/cuentas.sh`; `docs/ARQUITECTURA.md` y `docs/DISENO.md`.
### Cambiado
- Rediseño completo de todas las páginas: identidad, paleta, tipografías (Schibsted Grotesk y Literata sustituyen a Inter), menú con marcas de progreso, índice de lección también en móvil y tableta, evaluaciones, biblioteca, glosario y estados vacíos, de carga y de error.
- Los textos que decían que no se guarda nada describen ahora el funcionamiento real. El tema elegido se recuerda.
- `.htaccess` añade cabeceras de seguridad y evita que el navegador guarde páginas HTML antiguas. CSS y JS llevan huella de versión.
- El menú móvil oculto ya no recibe el foco del teclado.
### Sin cambios
- El cuerpo de las 158 lecciones, las preguntas de los 183 bancos, el glosario, la biblioteca y las plantillas son idénticos a los de la 1.1.0 (comparación automática). Sigue `noindex`.

## [1.1.0] — 2026-12-22 — Auditoría independiente
### Corregido
- Exámenes y bancos de preguntas: en 843 de 1.036 preguntas de opción única la respuesta correcta se distinguía por ser la más larga, y la mayoría de las explicaciones tenían cuatro palabras o menos. Reescritas 1.527 preguntas y ampliadas 82 explicaciones más.
- Examen del módulo 12: suma ponderada errónea en una explicación (52 → 62).
- Lección 1.4: cifras de SparkToro intercambiadas entre EE. UU. y la UE (S018); aviso sobre la cifra de Seer (S017).
- Simulador de robots.txt: otros campos, como `Sitemap`, separaban por error grupos de agentes consecutivos, y no se equiparaban las rutas con y sin codificación (`/café` y `/caf%C3%A9`).
- Lección 17.6 y diseñador de experimentos: la muestra calculada para dos proporciones (294) no basta para analizar con diferencia en diferencias (542 por grupo y periodo). El simulador muestra las dos cifras.
- Solución orientativa del proyecto final: las menciones por grupo de prompts (20.4) no cuadraban con la línea base (20.2). El experimento de 20.5 declara que 12 prompts por grupo son pocos.
- Vista móvil: 8 páginas se desbordaban a 360 px y 117 tenían diagramas con texto ilegible.
- Filas de evidencia de nivel A sin fuente retiradas de 7.9, 9.9, 11.6 y 13.9; fuentes citadas y no declaradas añadidas en 20 lecciones.
- `CONTENT_STATUS.md` mostraba el módulo 20 y varias plantillas como planificados.
### Añadido
- Dos pistas en el ejercicio de las 108 lecciones que no las tenían y una pregunta frecuente en las 158.
- Desarrollo técnico ampliado en 16.5, 17.6, 18.2, 18.5, 18.6, 19.3, 19.4 y 20.2–20.6; efecto de diseño por repeticiones en 15.3.
- Avisos del build sobre calidad de preguntas, evidencia A o B sin fuente, fuentes no declaradas y lecciones sin pistas.
- `tests/sim_tests.cjs` (46 cálculos de simuladores), prueba de desbordamiento a 360 px en todas las páginas y `tests/run_all.sh` (ejecución en paralelo).
- `AUDITORIA.md` y sección «Auditoría de fuentes» en `SOURCES.md`.

## [1.0.0] — 2026-12-22 — Versión completa
### Añadido
- Módulo 19 completo: lecciones 19.1–19.6 (definición y alcance del servicio GEO y su dependencia del SEO, tres modalidades, modelo de estimación de horas, equipo, RACI y procesos, propuesta comercial honesta y señales de cliente no adecuado, reporting y retorno con escenarios) con las 26 secciones, código ejecutado, 6 bancos de preguntas y examen del módulo. Simulador «Calculadora de estimación de horas». Seis diagramas (`diagrams_m19.py`).
- Módulo 20 completo: lecciones 20.1–20.7 (brief y reglas del proyecto final, cinco fases con sus 17 entregables, solución orientativa sobre la empresa ficticia «Climatización Ejemplo», rúbrica de nueve criterios) con las 26 secciones, código ejecutado y 7 bancos de preguntas. Simulador «Rúbrica interactiva de autoevaluación». Dos diagramas (`diagrams_m20.py`).
- Examen final: 42 preguntas (dos por módulo y dos casos integradores con rúbrica), 120 minutos.
- 17 plantillas descargables en `static/downloads/plantillas/` (CSV, Markdown y JSON) enlazadas desde Plantillas; página del proyecto final con fases, entregables y recursos.
### Cambiado
- Inicio, menú lateral y evaluación inicial dejan de mostrar textos «en preparación» cuando todo el programa está publicado.
- Registro de hallazgos: aviso de hipótesis solo con confianza 3; mensaje al exportar un registro vacío; columna I·C·E compacta.
- `publicacion/README.md` actualizado a la versión 1.0.0.
- Módulo 18 completo: lecciones 18.1–18.8 (fases y descubrimiento, línea base con intervalos, fase técnica con robots.txt por agente y registros, contenido, entidad y JSON-LD, autoridad, NAP y analítica, registro de hallazgos confirmados, oportunidades e hipótesis, priorización, roadmap 30/60/90 y KPIs, auditoría completa de una empresa ficticia) con las 26 secciones, fragmentos de código ejecutados y 8 bancos de preguntas; examen del módulo 18.
- Simulador «Registro de hallazgos de auditoría» (fichas con prioridad impacto × confianza / esfuerzo, avisos de incoherencia, exportación CSV y Markdown). Ocho diagramas (`diagrams_m18.py`) y 3 términos de glosario nuevos (187).
- Fuentes S235–S237 (guías de Google para contratar SEO y sobre servicios SEO/GEO de terceros, Operation AI Comply de la FTC).
- Módulo 16 completo: lecciones 16.1–16.7 (arquitectura de monitorización, APIs de modelos con búsqueda, APIs de Search Console con ámbito generativeAi, GA4, Ahrefs, Semrush y WordPress, MCP y agentes, pipeline de extracción y clasificación, almacenamiento, series y alertas con n8n y Make, seguridad, RGPD e inyección de instrucciones) con las 26 secciones, fragmentos de código ejecutados (sin llamadas externas) y 7 bancos de preguntas; examen del módulo 16.
- Simulador «Extractor de menciones y citas». Componentes interactivos «¿Automatizar, automatizar con revisión o mantener manual?» y «¿Qué riesgo tiene esta práctica?». Siete diagramas (`diagrams_m16.py`) y 9 términos de glosario nuevos (184).
- Evaluación acumulativa del Bloque 4 (M14–M17, 16 preguntas, 30 min).
- Módulo 17 completo: lecciones 17.1–17.6 (lectura crítica de la evidencia GEO, diseño de experimentos con grupo de control y asignación aleatoria estratificada, estadística aplicada: muestra, potencia, valor p y Bonferroni, correlación, causalidad, confusión y límites de los benchmarks, catálogo de experimentos y laboratorio) con las 26 secciones, fragmentos de código ejecutados y 6 bancos de preguntas; examen del módulo 17.
- Simulador «Diseñador de experimentos» (muestra por grupo con Bonferroni, duración según capacidad, ficha descargable en Markdown para preregistro y análisis por diferencia en diferencias con intervalo). Seis diagramas (`diagrams_m17.py`), 10 términos de glosario nuevos (175) y fuentes S219–S221 (pruebas de sitios web de Google, Bonferroni en NIST, contaminación de benchmarks).
- Fuentes S222–S234 para el módulo 16 (búsqueda web en la API de OpenAI, Search Console API con ámbito generativeAi, GA4 Data API, API Sonar de Perplexity, REST API de WordPress, seguridad en MCP, OWASP LLM01:2025, Greshake et al. 2023, RGPD, n8n, Make, APIs de Ahrefs y Semrush).
- Módulo 14 completo: lecciones 14.1–14.4 (competidores generativos frente a los de negocio y de SERP, menciones, co-menciones y recomendaciones, análisis de fuentes en cinco capas, matriz competitiva y priorización de oportunidades) con las 26 secciones, fragmentos de código ejecutados y 4 bancos de preguntas; examen del módulo 14. Simulador «Matriz competitiva GEO». Cuatro diagramas (`diagrams_m14.py`) y 3 términos de glosario.
- Módulo 15 completo: lecciones 15.1–15.8 (marco de métricas, desagregación con orden, sentimiento y precisión, intervalos de Wilson y tamaño de muestra, variables de contexto y sesgos, tráfico de asistentes en GA4 con grupos de canales y regex, Search Console, Bing y registros, herramientas de seguimiento, cuadros de mando en Looker Studio) con las 26 secciones, fragmentos de código ejecutados y 8 bancos de preguntas; examen del módulo 15.
- Simuladores «Calculadora de métricas GEO», «Calculadora de Share of Voice», «Laboratorio GEO manual», «Probador de regex de referentes» (nuevo) y «Maqueta de cuadro de mando GEO» (nuevo, primer uso de Chart.js). Las dependencias de simuladores admiten ahora librerías de `assets/vendor/` (`deps: ["vendor/chart.umd.min"]`).
- Siete diagramas SVG (`src/devtools/diagrams_m15.py`).
- Fuentes S211–S218 (metodología de Ahrefs Brand Radar, métricas de IA de Semrush, regex en Google Analytics, grupos de canales personalizados de GA4, sintaxis RE2, conector y muestreo de GA4 en Looker Studio, FAQ de OpenAI para editores con utm_source=chatgpt.com) y 13 términos de glosario nuevos (162).

## [0.14.0] — 2026-12-21
### Añadido
- Módulo 11 completo: lecciones 11.1–11.6 (SEO local y motores generativos, perfiles en Google, Bing y Apple, NAP, páginas de ubicación y LocalBusiness, reseñas y personalización, medición por zonas, cuatro casos hipotéticos) con las 26 secciones, fragmentos de código ejecutados y 6 bancos de preguntas; examen del módulo 11.
- Módulo 12 completo: lecciones 12.1–12.7 (compra conversacional y restricciones, identificadores y variantes, Merchant Center y feeds, reseñas y categorías, comercio agéntico con estado fechado de ACP, UCP y AP2, plataformas, medición de conversiones) con las 26 secciones, fragmentos de código ejecutados y 7 bancos de preguntas; examen del módulo 12.
- Evaluación acumulativa del Bloque 3 (M10–M13, 16 preguntas, 30 min).
- Componentes interactivos «¿Lo permiten las políticas de Google para perfiles y reseñas?» y «¿Disponible, limitado o no documentado?». Seis diagramas SVG (`diagrams_m11.py`, `diagrams_m12.py`).
- Fuentes S191–S210 (ranking local, directrices y rendimiento de Business Profile, reseñas, Bing Places, Apple Business Connect y Apple Business, Ask Maps, BrightLocal, Instant Checkout y ACP, descubrimiento de productos en ChatGPT, UCP, AP2, compras en AI Mode, variantes, identificadores, devoluciones, fichas gratuitas, Pfrommer et al. 2024) y 13 términos de glosario nuevos (149). Ampliadas S066 (ubicación en ChatGPT) y S162 (páginas puerta).

## [0.13.0] — 2026-12-21
### Añadido
- Módulo 13 completo: lecciones 13.1–13.9 (comité de compra y ciclo largo, documentación técnica, PDF y fichas, normas y certificaciones, páginas de aplicación y casos de uso, comparativas y alternativas, mercados internacionales, captación y atribución de leads, catálogos con miles de referencias, madurez y plan GEO B2B) con las 26 secciones, fragmentos de código ejecutados y 9 bancos de preguntas; examen del módulo 13 (16 preguntas, 30 min).
- Componente interactivo «¿Qué rol del comité pregunta esto?».
- Tres diagramas SVG (`src/devtools/diagrams_m13.py`).
- Fuentes S186–S190 (encuesta de G2 sobre compradores B2B y chat de IA, tipos de archivo que indexa Google, técnicas PDF de WCAG, UNE «La Normalización», agrupación de canales por defecto de GA4 con el canal AI Assistant) y 6 términos de glosario nuevos (136).

## [0.12.0] — 2026-12-21
### Añadido
- Módulo 10 completo: lecciones 10.1–10.8 (E-E-A-T según las directrices de evaluadores, métricas de autoridad de terceros y PageRank, enlaces y menciones, corroboración y earned media, reseñas y comunidades, Wikipedia y Wikidata en una estrategia de autoridad, consistencia y fuentes citadas de competidores, metodología off-page) con las 26 secciones, fragmentos de código ejecutados y 8 bancos de preguntas; examen del módulo 10 (16 preguntas, 30 min).
- Simulador «Plan off-page GEO» (priorización de fuentes externas por relevancia, hueco y viabilidad, acción legítima por tipo de fuente y descarga del plan en Markdown). Componente interactivo con las correlaciones del estudio de Ahrefs sobre AI Overviews; el componente de barras admite ahora una escala máxima fija (`max`).
- Tres diagramas SVG (`src/devtools/diagrams_m10.py`).
- Fuentes S172–S185 (directrices de evaluadores, guía de sistemas de clasificación, estudio de Ahrefs sobre 75.000 marcas, Domain Rating, Authority Score, cualificación de enlaces, política de reseñas de Google Maps, norma de la FTC, Directiva Ómnibus, acuerdos de Reddit con OpenAI y Google, LinkedIn, notabilidad en Wikipedia, Brin y Page 1998) y 8 términos de glosario nuevos (130). Ampliadas las fichas de S008 (resumen completo de Chen et al.), S162 (spam de enlaces) y S172 (YMYL).
- Pruebas de navegador funcionales del simulador nuevo.

## [0.11.0] — 2026-12-21
### Añadido
- Módulo 9 completo: lecciones 9.1–9.10 (fragmentos y respuesta al principio, claridad y formatos, datos y fuentes primarias, información original y estudios propios, cobertura y actualización, IA y contenido a escala, tipologías de página, contenidos multilingües, revisión antes y después, sobreoptimización y niveles de evidencia) con las 26 secciones, fragmentos de código ejecutados y 10 bancos de preguntas; examen del módulo 9 (16 preguntas, 30 min).
- Evaluación acumulativa del Bloque 2 (M05–M09, 16 preguntas, 30 min).
- Simulador «Analizador de fragmentos: antes y después» (heurísticas de redacción transparentes y BM25 por sección con el núcleo `ir-core`), con tres ejemplos sectoriales. Componente interactivo «¿Qué formato pide este contenido?».
- Tres diagramas SVG (`src/devtools/diagrams_m09.py`).
- Fuentes S161–S171 (contenido con IA y políticas de spam de Google, guía de 2023 sobre IA, Wan et al. 2024, C-SEO Bench, fechas de publicación, patente de information gain vía SEJ, ranking de pasajes 2020, sitios multilingües, reseñas de calidad, Kumar y Lakkaraju 2024) y 10 términos de glosario nuevos (122). Ampliada la ficha de S123 con las preguntas de autoevaluación usadas en el módulo.
- Pruebas de navegador funcionales del simulador nuevo.

## [0.10.0] — 2026-12-21
### Añadido
- Módulo 8 completo: lecciones 8.1–8.7 (de keywords a prompts, intención conversacional, journeys y JTBD, construcción de universos de prompts, priorización, muestreo y baterías, taller por sector) con las 26 secciones, fragmentos de código ejecutados y 7 bancos de preguntas; examen del módulo 8 (16 preguntas, 30 min).
- Dos simuladores: constructor de universos de prompts (6 plantillas sectoriales, deduplicación normalizada, tabla tema × intención, huecos de cobertura y exportación CSV) y matriz de priorización (grupos de prompts o acciones ponderadas por nivel de evidencia, con gráfico de dispersión). Clasificador de intenciones como componente interactivo.
- Tres diagramas SVG (`src/devtools/diagrams_m08.py`).
- Fuentes S154–S160 (AI Mode de Google, metodología de volumen de prompts de Ahrefs, longitud de consultas en Google Ads, JTBD, encuesta B2B de Gartner, Clio de Anthropic, glosario estadístico del NIST) y 7 términos de glosario nuevos (112).
- Pruebas de navegador funcionales de los dos simuladores nuevos.

## [0.9.0] — 2026-12-21
### Añadido
- Módulo 7 completo: lecciones 7.1–7.9 (schema.org y formatos, grafos con @id, tipos corporativos, tipos de contenido, tipos comerciales, validación en cuatro niveles, implementación en WordPress y comercio electrónico, relación real entre datos estructurados y GEO, laboratorio) con las 26 secciones, fragmentos de código ejecutados y 9 bancos de preguntas; examen del módulo 7 (16 preguntas, 30 min).
- Tres simuladores sobre un núcleo común `sim/jsonld-core.js` (análisis JSON con errores en castellano por línea y columna, extracción del grafo, vocabulario reducido de schema.org y requisitos documentados por Google): visor de grafo JSON-LD, validador local y generador de JSON-LD con cinco plantillas.
- Cinco diagramas SVG (`src/devtools/diagrams_m07.py`).
- Fuentes S134–S153 (registro de cambios y galería de Google, producto, fichas de comerciante, reseñas, LocalBusiness, BreadcrumbList, SoftwareApplication, nombres de sitio, prueba de resultados enriquecidos, Schema Markup Validator, informes de Search Console, Yoast, Rank Math, WooCommerce, Shopify, estudio de Ahrefs, declaración de Bing, ProfessionalService y LocalBusiness en schema.org) y 10 términos de glosario nuevos (105).
- Pruebas de navegador funcionales de los tres simuladores nuevos.

### Cambiado
- Los grafos dejan más margen lateral para que no se corten las etiquetas; la tabla de nodos ajusta los identificadores largos.


## [0.8.0] — 2026-12-21
### Añadido
- Módulo 6 completo: lecciones 6.1–6.8 (entidades frente a palabras clave, NER y entity linking, Knowledge Graphs y RDF, Wikidata y Wikipedia, identidad digital y Entity Home, autoría y E-E-A-T, topic clusters y prominencia, taller de mapa de entidades) con las 26 secciones, fragmentos de código ejecutados y 8 bancos de preguntas; examen del módulo 6 (16 preguntas, 30 min).
- Tres simuladores: desambiguación de entidades (popularidad, contexto, coherencia y NIL), editor y visualizador de Knowledge Graph (tripletas, consultas por patrón, N-Triples) y mapa de entidades con plan de arquitectura y enlazado. Núcleo compartido `sim/graph-core.js` (disposición determinista de grafos en SVG).
- Seis diagramas SVG (`src/devtools/diagrams_m06.py`).
- Fuentes S114–S133 (Knowledge Graph de Google y su API, RDF 1.1, JSON-LD 1.1, SPARQL 1.1, modelo de datos de schema.org, Wikidata, conflicto de interés de Wikipedia, marcado Organization, autor y ProfilePage, sameAs, contenido útil y E-E-A-T, directrices de datos estructurados, entity linking, NER, prominencia, Cloud Natural Language) y 12 términos de glosario nuevos (95).
- Pruebas de navegador funcionales de los tres simuladores nuevos.
- Paquete de publicación preparado (`publicacion/README.md`, `src/devtools/package.sh`); se generará con la versión final.

### Cambiado
- Contraste de las menciones resaltadas del simulador de desambiguación en tema oscuro.

## [0.7.0] — 2026-12-21
### Añadido
- Módulo 5 completo: lecciones 5.1–5.13 (arquitectura y rastreo, robots.txt y controles, indexación y códigos HTTP, facetas y paginación, renderizado JavaScript, HTML semántico, internacionalización, infraestructura y CDN, crawlers de IA, análisis de logs, llms.txt, feeds/API/MCP/rendimiento y checklist técnico) con las 26 secciones, fragmentos de código ejecutados y 13 bancos de preguntas; examen del módulo 5 (16 preguntas, 36 min).
- Evaluación inicial de diagnóstico (12 preguntas, 20 min) y evaluación acumulativa del Bloque 1 (16 preguntas, 30 min). El build reconoce exámenes `inicial`, `bloque-XX` y `final` y los enlaza desde Evaluaciones y desde la página del bloque.
- Cuatro simuladores: analizador y generador de robots.txt (RFC 9309 con las reglas de Google), comparador de HTML inicial y renderizado, analizador de registros de acceso con verificación de IP por rangos y checklist técnico GEO de 28 puntos con exportación a Markdown (sin guardar estado).
- Diez diagramas SVG (`src/devtools/diagrams_m05.py`).
- Fuentes S088–S113 (documentación de rastreo de Google, Apple, Bing y Cloudflare; Vercel/MERJ; llms.txt v2.1; Common Crawl sobre llms.txt; MCP 2026-07-28; Web Vitals; feeds de productos de OpenAI; W3C WAI) y 15 términos de glosario nuevos (83).
- Pruebas de navegador funcionales de los cuatro simuladores nuevos.

### Cambiado
- El build avisa de etiquetas HTML en bruto fuera de código (salvo `div`, `sub`, `sup`); corregidos textos de 5.1, 5.4, sus preguntas y el glosario que mostraban `<a href>` o `<span onclick>` como HTML real.
- Lección 4.5: precisión sobre el analizador de robots.txt de Python (las versiones recientes eligen la regla más larga).

## [0.6.0] — 2026-12-21
### Añadido
- Módulo 4 completo: lecciones 4.1–4.9 (marco de análisis de plataformas, ChatGPT, AI Overviews y AI Mode, Gemini, Claude, Perplexity, Copilot y Bing, Grok y otros, matriz comparativa y laboratorio de variabilidad) con las 26 secciones, fragmentos de código ejecutados y 9 bancos de preguntas; examen del módulo 4 (15 preguntas, 30 min).
- Matriz comparativa filtrable de seis plataformas: el componente `compare` admite ahora N columnas (`cells`) y casillas para ocultar columnas (`columnToggle`).
- Cinco diagramas SVG (`src/devtools/diagrams_m04.py`).
- Fuentes S066–S087 (documentación oficial de OpenAI, Google, Anthropic, Perplexity, Microsoft, xAI e IndexNow; Cloudflare y Perplexity sobre la controversia de rastreo; SparkToro sobre variabilidad; Wilson 1927; RFC 9309) y 5 términos de glosario nuevos (68).

### Cambiado
- La alineación de columnas de las tablas Markdown se convierte en clases (`ta-left`, `ta-right`, `ta-center`) para cumplir la CSP sin estilos en línea.

## [0.5.0] — 2026-12-21
### Añadido
- Módulo 3 completo: lecciones 3.1 y 3.3–3.10 (fundamentos de IR, búsqueda densa, híbrida, chunking, transformación de consultas, reranking, RAG, agentic RAG y citación) con las 26 secciones, fragmentos de código ejecutados y 9 bancos de preguntas; examen del módulo 3 (15 preguntas, 42 min).
- Núcleo compartido `sim/ir-core.js` (análisis de texto, BM25, coseno, RRF, fusión lineal, recall y nDCG, corpus de 9 documentos ficticios con vectores y juicios de relevancia).
- Seis simuladores: índice invertido con AND/OR y precisión/exhaustividad, búsqueda híbrida (BM25 + densa + RRF o lineal), chunking (fijo, frases, secciones, solapamiento y contexto), transformación de consultas (reescritura, descomposición, fan-out, HyDE), reranking en dos fases con frescura y diversidad, y pipeline RAG con presupuesto de contexto y respuesta citada.
- Campo `deps` en `data/simulators.json`: el build carga las dependencias de cada simulador antes de su script.
- Nueve diagramas SVG (`src/devtools/diagrams_m03.py`) y dos clasificadores interactivos.
- Fuentes S051–S065 y 13 términos de glosario nuevos (63).

### Cambiado
- `regen.sh` genera también la tabla «Resumen por módulo» y el estado de los exámenes de módulo de `CONTENT_STATUS.md`.

## [0.4.0] — 2026-12-21
### Añadido
- Módulo 2 completo: lecciones 2.1–2.9 (modelos de lenguaje, tokenización, embeddings, Transformer y atención, ciclo de vida, decodificación, contexto, conocimiento paramétrico frente a recuperado, entrenamiento frente a indexación) con las 26 secciones, fragmentos de código ejecutados y 9 bancos de preguntas.
- Examen del módulo 2 (15 preguntas, 36 min).
- Cuatro simuladores nuevos: tokenización BPE (algoritmo real sobre corpus editable), similitud semántica con proyección PCA, visualizador de atención (softmax(q·k/√d) con máscara causal) y muestreo con temperatura, top-k y top-p.
- Dos componentes interactivos: comparador de respuesta paramétrica frente a fundamentada y ejercicio de diagnóstico «¿paramétrico o recuperado?».
- Cuatro diagramas SVG (`src/devtools/diagrams_m02.py`).
- Fuentes S031–S050 (Vaswani, Sennrich, Petrov, Mikolov, Reimers, Bengio, Brown, Ouyang, Rafailov, Holtzman, Liu, Lewis, Mallen, Kandpal, Kalai y documentación de OpenAI, Google y Anthropic) y glosario ampliado a 50 términos.
- Pruebas de navegador de los cuatro simuladores con valores calculados de forma independiente.

### Cambiado
- `svgkit.columns` ajusta mejor el ancho de línea y no parte palabras por guiones.

## [0.3.0] — 2026-12-21
### Añadido
- Módulo 1 completo: lecciones 1.1–1.7 con las 26 secciones, 6 diagramas SVG nuevos, fragmentos de código ejecutados y 7 bancos de preguntas.
- Examen del módulo 1 (15 preguntas, 30 min) en `evaluaciones/modulo-01/`, enlazado desde el módulo y la página de evaluaciones.
- Componentes interactivos ligeros (`{{widget:id}}`): línea temporal filtrable, clasificador de afirmaciones por nivel de evidencia, gráfico de barras de resultados del estudio GEO, comparador SEO/GEO y estimador de impacto en clics.
- `src/devtools/svgkit.py` y `diagrams_m01.py` para generar diagramas accesibles.
- Fuentes S015–S030 (estudios de comportamiento y tráfico, documentación oficial de Google, OpenAI y Microsoft) y glosario ampliado a 34 términos.
- Pruebas: validación de las claves de respuesta de todas las evaluaciones y pruebas de los componentes interactivos.

### Cambiado
- Los bloques `<pre>` son enfocables con teclado (accesibilidad de regiones desplazables).

## [0.2.0] — 2026-12-21
### Añadido
- Generador estático `src/build.py` (Python, solo desarrollo) con plantillas Jinja2 y Markdown ampliado (recuadros, desplegables, preguntas intercaladas, enlaces al glosario, incrustaciones).
- Plataforma en `dist/`: inicio, programa, 5 páginas de bloque, 20 de módulo, simuladores, evaluaciones, biblioteca, glosario, plantillas, proyecto final y «acerca de».
- Menú lateral desplegable por bloques y módulos, migas de pan, índice lateral con resaltado de la sección activa.
- Buscador interno en el navegador (sin acentos, teclado, atajos `/` y Ctrl+K).
- Tema claro por defecto y oscuro opcional, sin guardar la preferencia.
- Motor de evaluaciones en memoria: elección única y múltiple, verdadero/falso, relacionar, ordenar, interpretación de datos, identificación de errores, casos y preguntas abiertas con rúbrica de autoevaluación. Retroalimentación por pregunta, resumen con nota sobre 10 y botón de repetir.
- «Profundizar con IA»: generador local de prompts con botón de copiar, sin llamadas a ninguna API.
- Simulador BM25 (documentos editables, k1, b, stopwords y stemming, tabla IDF y desglose por documento).
- Lección piloto 3.2 «Búsqueda léxica: TF-IDF y BM25» completa, con 2 diagramas SVG, ejemplo resuelto, ejercicio, fragmento de Python probado y 11 preguntas.
- Glosario de 18 términos y biblioteca de 14 fuentes verificadas (S010–S014 nuevas).
- `noindex` en todo el HTML, `robots.txt` que permite el rastreo, `.htaccess` con `X-Robots-Tag`.
- CSP estricta en cada página (`connect-src 'none'`, sin scripts ni estilos en línea).
- Pruebas: `tests/check_links.py` y `tests/browser_tests.mjs` (Playwright + axe-core).
- `requirements-dev.txt`.

### Cambiado
- El generador del programa pasa de `scripts/` a `src/devtools/curriculum/` (`regen.sh`).
- Se añade la evaluación inicial de diagnóstico (20 min) a las evaluaciones acumulativas: total ≈ 119,2 h.

## [0.1.0] — 2026-12-21
### Añadido
- Programa formativo completo en `GEO_CURRICULUM.md`: 5 bloques, 20 módulos, 158 lecciones, ≈ 119 h (teoría ≈ 53 h, práctica ≈ 52 h, evaluación ≈ 13 h).
- Planificación de lecciones y estados en `CONTENT_STATUS.md`.
- Fuente estructurada `data/curriculum.json` y generador del programa.
- `SOURCES.md` con 9 fuentes verificadas y 24 pendientes de verificación.
- Análisis crítico transversal de 15 afirmaciones con valoración inicial y diseño experimental.
- `CLAUDE.md`, `PROJECT_STATUS.md`, `README.md`, `TESTING.md` iniciales.

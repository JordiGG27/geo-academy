# TESTING.md: pruebas realizadas

## 2026-12-22: versión 2.2.0 (marca, rediseño y diplomas en PDF)

Mismo entorno local que las anteriores.

- `python3 src/build.py --strict`: 0 avisos. `tests/check_links.py`: 260 páginas y 77.245 enlaces internos correctos. `tests/sim_tests.cjs`: 46 de 46.
- `sh tests/run_all.sh`: **1.933 de 1.933**. Después solo se añadió la palabra «(muestra)» al ejemplo de imagen para redes; se repitieron build y cuentas.
- `sh tests/cuentas.sh`: API **106 de 106** y cuentas en el navegador **135 de 135**. Casos nuevos: nota escrita por el navegador, intento de marcarla como validada, respuestas con formato inesperado, corrección en el servidor, respuestas no guardadas, nota justo por encima y por debajo de 7, límite de tres correcciones, tres peticiones a la vez sin duplicado, nombre oculto sin permiso, mostrado con permiso y retirado, PDF descargado (una página A4, fuentes incluidas, tabla de referencias correcta), PNG de 2.400 × 1.254 y enlace de LinkedIn sin el nombre.
- Error encontrado y corregido: en el resultado de un examen los títulos saltaban de nivel (axe).
- PDF revisado con Poppler (`pdfinfo`, `pdffonts`, `pdftotext`) y visualmente: A4 apaisado, 54 KB, texto seleccionable.
- La tabla `diplomas` creada por la 2.1.0 se amplía sola: comprobado en una base local con el esquema anterior.
- Contenido comparado con la 1.1.0, sin contar el nombre de la academia: 158 lecciones y 25 exámenes sin diferencias; 187 términos, 237 fuentes y 17 plantillas.
- Revisión visual en claro, oscuro y 390 px de portada, panel, bloque, simuladores, examen, resultado, diplomas y verificación.
- **Publicación en https://geo.jordigomez.es** (por HTTP): 365 de 367 archivos idénticos a `dist/`; los otros dos son PNG que la red de Hostinger sirve recomprimidos, con los mismos píxeles. `geo-config.php`, `api/diplomas.php` y `api/examenes.php` no muestran nada. Con una cuenta de prueba ya eliminada: nota inventada rechazada, examen corregido, diploma emitido, verificado sin nombre y con nombre, y anulado al borrar la cuenta. La tabla se amplió sola. Copia de la 2.1.0 guardada antes de publicar.
- No probado: Safari, Firefox, iPhone o Android reales, impresión en papel, Adobe Acrobat ni lectores de pantalla.

## 2026-12-22: versión 2.1.0 (GEOmez Academy, marca y diplomas)

Mismo entorno local que la 2.0.0.

- `python3 src/build.py --strict`: 0 avisos, 158 lecciones, 679 entradas de búsqueda.
- `python3 tests/check_links.py`: 260 páginas y 76.980 enlaces internos correctos.
- `sh tests/run_all.sh`: **1.933 de 1.933** (axe en claro y oscuro con la paleta nueva, 360 px, claves de respuesta, simuladores y consola). Después solo cambió la altura mínima de los enlaces del índice lateral (25 px); se repitieron build, enlaces y cuentas.
- `sh tests/cuentas.sh`: API **92 de 92** y cuentas en el navegador **120 de 120**. Casos nuevos de diplomas: nota de 69 y 70 %, una lección pendiente, un entregable pendiente, los dos exámenes del bloque 5, nombre vacío o con HTML, corrección del nombre, conservación tras desmarcar una lección, intento de escribirlo desde el cliente, acceso desde otra cuenta, código con otro formato, falso o malicioso, límite de consultas, borrado con la cuenta, impresión en una sola página A4 y axe en las tres páginas nuevas y el diálogo.
- Error encontrado y corregido: un código pegado con un espacio delante no se reconocía.
- `node tests/sim_tests.cjs`: 46 de 46.
- Contenido comparado con la 1.1.0, sin contar el nombre de la academia: 158 lecciones, 25 exámenes, 187 términos, 237 fuentes y 17 plantillas sin diferencias.
- Revisión visual de portada, panel, lección, cuenta, «Sobre mí», diplomas y PDF, en claro, oscuro y 390 px.
- **Publicación en https://geo.jordigomez.es** (12 de 12 por HTTP): 349 archivos idénticos a `dist/`, `noindex` y cabeceras presentes, `geo-config.php` y `api/diplomas.php` no muestran nada, y con una cuenta de prueba ya eliminada: registro, diploma denegado sin requisitos, emitido al cumplirlos, verificado sin sesión, visible desde otra sesión y anulado al borrar la cuenta. Las cuentas anteriores no se han tocado. Copia de la 2.0.0 guardada antes de publicar.
- No probado: el diploma en un navegador real contra la web publicada, Safari, Firefox, dispositivos reales, impresión en papel ni lectores de pantalla.

## 2026-12-22: versión 2.0.0 (cuentas, progreso y rediseño)

Entorno local: PHP con servidor integrado, MariaDB, Chromium con Playwright y axe-core.

- `python3 src/build.py --strict`: 0 avisos, 158 lecciones, 677 entradas de búsqueda.
- `python3 tests/check_links.py`: 257 páginas y 75.495 enlaces internos correctos.
- `sh tests/run_all.sh` (todas las páginas): **1.933 de 1.933**. Incluye axe en claro y oscuro, 360 px, claves de respuesta de todos los bancos, simuladores y consola. Después de esta ejecución cambiaron las anclas de la página de cuenta, el número de versión y la ruta de `geo-config.php`; se repitieron el build, los enlaces y las pruebas de cuentas.
- `sh tests/cuentas.sh`: API **67 de 67** y cuentas en el navegador **80 de 80**. Cubre registro, entrada, salida, recuperación con código, cambio de contraseña, sincronización entre dos dispositivos, trabajo sin conexión, aislamiento entre dos cuentas, notas e historial, uso sin cuenta, descarga y eliminación de datos, límites de uso y rechazo de otros orígenes.
- `node tests/sim_tests.cjs`: 46 de 46.
- Contenido comparado con la 1.1.0: 158 lecciones sin diferencias en cuerpo, preguntas ni términos; 25 exámenes, 187 términos, 237 fuentes, 17 plantillas y descargas iguales.
- **Publicación en https://geo.jordigomez.es:** los 342 archivos estáticos servidos coinciden byte a byte con `dist/`; `geo-config.php` no es accesible desde internet; cabeceras de seguridad y `noindex` presentes; la API responde `no-store`.
- **Cuentas en la web publicada:** en el navegador se comprobaron registro, persistencia al recargar, nota de examen, marcador, segundo dispositivo, sincronización de vuelta, aislamiento de lectura y escritura entre dos cuentas, rechazo de otros orígenes, cierre y nueva entrada, y ausencia de peticiones externas. Por HTTP, 10 de 10: cookie segura, contraseña errónea, cierre de una sola sesión y eliminación de la cuenta.
- La red de Hostinger muestra a los navegadores automatizados una comprobación previa (403 y cookie `hcdn`) que hizo fallar tres comprobaciones del guion de navegador (primera carga, recuento de cookies y consola); no son errores de la aplicación. No se ha intentado evitar esa comprobación.
- Sin probar en la web publicada: la recepción real del correo de recuperación.
- No probado: Safari, Firefox, dispositivos móviles reales ni lectores de pantalla.

## 2026-12-22: versión 1.1.0 (auditoría independiente)

- `python3 src/build.py --strict`: 0 avisos, 158 lecciones.
- `python3 tests/check_links.py`: 253 páginas y 62.764 enlaces internos correctos; ningún recurso externo cargado.
- `sh tests/run_all.sh`, sobre el paquete descomprimido y servido como web estática: **1.908 de 1.908 comprobaciones superadas** (carga, `noindex`, accesibilidad en claro y oscuro, 360 px en todas las páginas, claves de respuesta de todos los bancos, simuladores, buscador, sin almacenamiento, sin peticiones externas y sin errores de consola).
- `node tests/sim_tests.cjs`: 46 de 46 cálculos coinciden con valores obtenidos por otra vía.
- 161 fragmentos de código ejecutados. El de 1.3 necesita un archivo del alumno (`consultas.csv`) y la transcripción interactiva de 2.2 no se contrastó.
- 11 CSV y 1 JSON descargables abiertos y con columnas coherentes.
- Privacidad: sin `localStorage`, `sessionStorage`, cookies, peticiones de red, formularios de envío ni archivos de servidor. La lección 3.2 pesa 195 KB (42 KB comprimida) y el índice de búsqueda, que se carga al abrir el buscador, 818 KB (254 KB comprimido).
- Informe completo en `AUDITORIA.md`. No probado: Safari, Firefox, dispositivos reales ni el servidor de destino.

## 2026-12-22: versión 1.0.0 (módulos 14 a 20, Bloque 4, examen final, plantillas y proyecto final)

- `python3 src/build.py --strict`: 0 avisos; 158 lecciones disponibles, 675 entradas de búsqueda.
- `python3 tests/check_links.py`: 253 páginas; enlaces internos y anclas correctos; ningún recurso externo cargado.
- `node tests/browser_tests.mjs … dist` (todas las lecciones y exámenes): **1409/1409** con el M17, **1483/1483** con el M16 y el Bloque 4, **1553/1553** con el M18, **1609/1609** con el M19 y **1672 de 1672 comprobaciones superadas** con el M20, el examen final, la rúbrica y las plantillas (axe claro/oscuro, claves de respuesta de todos los bancos, sin almacenamiento ni cookies, sin peticiones externas, consola sin errores). Tras la última ejecución solo cambió el número de versión en `data/site.json`; se recompiló con `--strict` y se repitió `check_links.py`.
- Pruebas funcionales nuevas: diseñador de experimentos (294 por grupo, Bonferroni, diferencia en diferencias), extractor de menciones, registro de hallazgos (prioridades 9, 6, 3, 2, 2, 1; avisos; alta y vaciado), calculadora de horas (74,3 h → 85,4 h → 5.978 €; 540 ejecuciones; ±7,3 puntos; 6 plataformas → 97,9 h; validación de entradas), rúbrica (75/100 notable; 68,3 con nivel 0 en presentación y aviso). Valores calculados antes en node con las mismas funciones y comprobados contra los fragmentos de Python.
- Fragmentos de código de 14.1–20.7 ejecutados (Python 3.13) e insertados con su salida real. Cálculos de lecciones y preguntas comprobados (intervalos de Wilson 22,8 % [17,3–29,4], 9,4 % [6,0–14,6] frente a 22,2 % [16,8–28,8], 18,1 % [12,6–25,1]; 385 ejecuciones para ±5 puntos; ±8 puntos con 144; 100 ejecuciones por grupo para 10 % → 25 %; horas anuales 85/252/606; ratios de retorno 1,10/3,06/6,86).
- Errores detectados y corregidos: tabla de reporting de 19.6 con intervalos que sí se solapaban (cambiada a 40/180); coste de 19.3 redondeado de forma distinta en Python y JS (5.981 → 5.978 €); margen del escenario básico de 19.3; referencias a lecciones (15.1 → 8.6 para el versionado de la batería, 15.6 → 15.5 para GA4, 16.6 → 16.7, 8.2 → 13.1, 8.5 → 9.5, 10.6 → 9.6); concepto inexistente en el glosario; columna I·C·E que se partía en vertical; etiquetas singulares de la calculadora; leyenda «en preparación» del menú y textos de estado de inicio y evaluación inicial, que se ocultan ya con el programa completo.
- Revisión visual de los diagramas de los módulos 18 a 20 y de los simuladores de hallazgos, estimación y rúbrica.
- No probado: Safari, Firefox y dispositivos móviles reales.

## 2026-12-21: versión 0.14.0 (módulos 11 y 12, Bloque 3)

- `python3 src/build.py --strict`: 0 avisos; 112 lecciones disponibles, 545 entradas de búsqueda.
- `python3 tests/check_links.py`: 188 páginas, 36.248 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **1148 de 1148** tras el M11 y **1213 de 1213 comprobaciones superadas** con el M12, su examen y la evaluación del Bloque 3 (axe claro/oscuro, claves de respuesta de todos los bancos, almacenamiento, peticiones externas y consola).
- Fragmentos de código de 11.1–11.6 y 12.1–12.7 ejecutados (Python 3.13) e insertados con su salida real (clasificación de intención local, auditoría de perfiles, normalización de NAP y grafo multisede, media bayesiana 4,39/4,66/4,37, Wilson por zonas, restricciones de compra, dígitos de control GTIN comprobados con el algoritmo EAN-13, coherencia feed–web 3 de 6, estado fechado de protocolos, conversión por canal con intervalos). Cálculos de preguntas comprobados (4,55; 4,12; 4,47; 37,5 %; 2,45–3,67 %).
- Errores detectados y corregidos: mensaje de rango por zonas («7 %» → mínimo real 10 %); GTIN de ejemplo con dígitos de control incorrectos; afirmaciones no respaldadas retiradas o matizadas (suspensión de perfiles, carga masiva en Google, integraciones oficiales por plataforma, propiedad `areaServed` comprobada como ausente en la documentación de Google, origen de datos del Shopping Graph). Instant Checkout de ChatGPT documentado como reorientado (S201, marzo de 2026) en lugar de disponible.
- Revisión visual de los 6 diagramas nuevos.

## 2026-12-21: versión 0.13.0 (módulo 13)

- `python3 src/build.py --strict`: 0 avisos; 99 lecciones disponibles, 496 entradas de búsqueda.
- `python3 tests/check_links.py`: 172 páginas, 30.774 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **1097 de 1097 comprobaciones superadas** con las 9 lecciones y el examen nuevos (axe claro/oscuro, claves de respuesta de todos los bancos, almacenamiento, peticiones externas y consola).
- Fragmentos de código de 13.1–13.9 ejecutados (Python 3.13) e insertados automáticamente con su salida real (16 prompts por rol y fase, auditoría de PDF, matriz norma × página con 16 de 20 celdas vacías, comparativas, puntuación de mercados 57,6/40/28,8/21,6/20, atribución de leads 2/7 y 3/7, reducción 14 → 3 = 78,6 %, madurez 2/12, 8/12 y 11/12).
- Errores detectados y corregidos: referencias a lecciones (3.5 → 3.6 en 13.1; 17.x → M17 en 13.2; prerrequisitos de 13.7); mito sobre contenido duplicado reescrito con S123/S162; afirmación sobre ccTLD matizada; descripción de la empresa B de 13.9 alineada con los datos del código; término relacionado inexistente en el glosario. No se citan por no verificarse: parámetro utm_source de OpenAI, página de Gartner sin datos y página principal de UNE (se usa el PDF oficial).
- Revisión visual de los 3 diagramas del M13 y del clasificador.

## 2026-12-21: versión 0.12.0 (módulo 10)

- `python3 src/build.py --strict`: 0 avisos; 90 lecciones disponibles, 475 entradas de búsqueda.
- `python3 tests/check_links.py`: 162 páginas, 27.446 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **1025 de 1025 comprobaciones superadas** con las 8 lecciones, el simulador y el examen nuevos (axe claro/oscuro, claves de respuesta de todos los bancos, almacenamiento, peticiones externas y consola).
- Prueba funcional nueva: plan off-page (ejemplo: puntuaciones 40, 30, 24, 24, 16, 12,5, 10, 6, 4,5 y 2; primera fuente el directorio industrial; 4 en prioridad alta; 3 errores de validación en entradas inválidas; cabecera del Markdown; 10 filas en la tabla). Valores calculados antes en node con las mismas funciones; también las puntuaciones de los ejercicios de 10.7 (30/24/12/5) y 10.8 (30/24/16/12,5/5) y las de las preguntas de cálculo.
- Fragmentos de código de 10.1–10.8 ejecutados (Python 3.13) e insertados automáticamente con su salida real (señales de confianza, PageRank de juguete, clasificación de menciones, matriz de corroboración, picos de reseñas, referencias de Wikidata, consistencia y fuentes citadas, intervalos de Wilson).
- Errores detectados y corregidos: referencia de conflicto de interés del simulador (S117 → S118); referencias a lecciones (2.4 → 2.8, 6.3 → 6.7, 18.3 → 18.5, 7.4 retirada); recuento de nodos del grafo de PageRank (7 → 8); concordancia de número en la salida de la matriz; las barras de correlación se escalaban al valor máximo y aparentaban correlación 1 (escala fija de 0 a 1). La documentación de Moz Domain Authority no se pudo consultar: la lección no describe su cálculo.
- Revisión visual de los 3 diagramas del M10, del simulador y del componente de barras.

## 2026-12-21: versión 0.11.0 (módulo 9 y Bloque 2)

- `python3 src/build.py --strict`: 0 avisos; 82 lecciones disponibles, 443 entradas de búsqueda.
- `python3 tests/check_links.py`: 152 páginas, 24.433 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **947 de 947 comprobaciones superadas** con las 10 lecciones, el simulador y el examen del módulo; repetidas tras añadir la evaluación del Bloque 2 y ajustar los estilos de la tabla del simulador: **954 de 954 superadas** (axe claro/oscuro, claves de respuesta de todos los bancos, almacenamiento, peticiones externas y consola).
- Prueba funcional nueva: analizador de fragmentos (ejemplo industrial: mejor BM25 0,74 → 1,98, respuesta al principio 0 → 4, expresiones promocionales 7 → 0, 3 secciones con fuente o fecha, «Nuestra gama» detectada por empezar con «esta»; SaaS: mejor BM25 3,91; división por párrafos sin encabezados; dos tablas en el DOM). Valores calculados antes en node con las mismas funciones.
- Fragmentos de código de 9.1–9.10 ejecutados (Python 3.13) e insertados automáticamente con su salida real; intervalo de Wilson del ejercicio 9.4 (42/150 → 21,4–35,7 %) y mejoras relativas del estudio GEO (+40,9 %, +30,6 %, −8,3 %, +28,0 %) comprobados.
- Errores detectados y corregidos: la regla de atribución del simulador contaba «según el caso» como fuente (se exige fuente, documento, norma o fecha explícitos); la primera frase del ejemplo industrial superaba el umbral de 35 palabras; referencia a la lección del estudio GEO (1.4 → 1.2); fechas de políticas de spam sin fuente verificada retiradas del glosario y de SOURCES.md; afirmación sobre investigación de manipulación sustituida por la fuente verificada S171; palabras cortadas en el diagrama de tipologías.
- Revisión visual de los 3 diagramas del M09 y del simulador.

## 2026-12-21: versión 0.10.0 (módulo 8)

- `python3 src/build.py --strict`: 0 avisos; 72 lecciones disponibles, 409 entradas de búsqueda.
- `python3 tests/check_links.py`: 139 páginas, 20.867 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **861 de 861 comprobaciones superadas** (axe claro/oscuro en las 7 lecciones, los 2 simuladores y el examen nuevos; claves de respuesta; almacenamiento; peticiones externas; consola).
- Pruebas funcionales nuevas: universo de prompts (plantilla industrial: 65 prompts, 15 con marca o competidor, 5 temas; duplicados normalizados, plantilla inválida y cabecera CSV) y priorización (puntuaciones 8 / 7,5 / 5,33 / 5 / 3 / 1,5, nivel Alta, primera acción «Desbloquear OAI-SearchBot en el WAF», última 0,2, validación de rangos y gráfico). Recuentos de las 6 plantillas sectoriales y cifras del ejercicio SaaS de la 8.5 comprobados en node.
- Fragmentos de código de 8.1–8.7 ejecutados (Python 3.13) e insertados automáticamente con su salida real.
- Errores detectados y corregidos: plantillas sectoriales del universo que generaban frases agramaticales («qué es una mantenimiento»); afirmación sobre Search Console en 8.1 atribuida a una fuente que no la respalda (el informe de IA generativa no muestra consultas: fuente S068); tabla de huecos de 8.7 alineada con la salida calculada; columna de nombres de la tabla de priorización demasiado estrecha y cortes a mitad de palabra en la lista del universo (clases `prio-table` y `uv-table`; revisado con captura).
- Revisión visual de los 3 diagramas del M08 y de los 2 simuladores.

## 2026-12-21: versión 0.9.0 (módulo 7)

- `python3 src/build.py --strict`: 0 avisos; 65 lecciones disponibles, 385 entradas de búsqueda.
- `python3 tests/check_links.py`: 129 páginas, 18.426 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **789 de 789 comprobaciones superadas** (axe claro/oscuro en las 9 lecciones, los 3 simuladores y el examen nuevos; claves de respuesta; almacenamiento; peticiones externas; consola).
- Pruebas funcionales nuevas: visor de grafo (6 nodos, 8 enlaces, 1 referencia sin definir; grafo descosido con 2 referencias rotas; error de sintaxis en línea 6), validador (ficha de producto con 2 avisos, 1 nota y 3 requisitos de Google; coma final en línea 6, columna 1) y generador (5 plantillas sin avisos; negocio local sin dirección con aviso de Google; bloque generado al cargar). Valores calculados antes en node con las mismas funciones.
- Fragmentos de código de 7.1–7.9 ejecutados (Python 3.13) e insertados automáticamente con su salida real. Afirmaciones de la lección 7.9 sobre el generador (avisos de imagen, autor con cargos, dirección y ProfessionalService) comprobadas en node.
- Errores detectados y corregidos: la etiqueta «Ruta del artículo» aparecía en todas las plantillas del generador; el validador mostraba el ejemplo «descosido» con el selector en otro ejemplo; etiquetas de nodos cortadas en el borde del grafo y tabla de nodos desbordada; la 7.9 describía la plantilla de negocio local como multisede y la página de empresa como AboutPage (corregido al comportamiento real); referencias a lecciones (9.6 → 9.5, 2.4 → 1.2, módulo 18 → 17); afirmaciones sin fuente retiradas de 7.4 (guía de fechas, FAQ en 2023) y de 7.6 (funciones de Screaming Frog).
- Revisión visual de los 5 diagramas del M07 y de los 3 simuladores.

## 2026-12-21: versión 0.8.0 (módulo 6)

- `python3 src/build.py --strict`: 0 avisos; 56 lecciones disponibles, 342 entradas de búsqueda.
- `python3 tests/check_links.py`: 116 páginas, 15.413 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **698 de 698 comprobaciones superadas** tras corregir 2 fallos de contraste (axe, tema oscuro) en las menciones resaltadas del simulador de desambiguación.
- Pruebas funcionales nuevas: desambiguación (Atlas → empresa 0,683 y Sabadell 0,728; «Atlas presenta su nuevo catálogo.» → NIL 0,15; con «fabricante de válvulas» → empresa 0,35; solo popularidad → cordillera), Knowledge Graph (5 tripletas, 3 errores, consulta por patrón, N-Triples) y mapa de entidades (centro, entidad suelta, destino no declarado, 8 enlaces, URL por tipo). Valores calculados antes en node con las mismas funciones.
- Fragmentos de código de 6.1–6.8 ejecutados (Python 3.13) con salidas idénticas al texto; la salida de 6.2 comprobada con varios PYTHONHASHSEED. Cifras del simulador citadas en 6.2, 6.3, 6.8 y en el examen comprobadas en node.
- Errores detectados y corregidos: el ejercicio de 6.2 suponía que bastaban dos palabras de contexto (hacen falta «fabricante de válvulas»: 0,24 → 0,35); afirmación no verificada sobre la guía de relevancia de organizaciones de Wikipedia retirada de 6.4; referencias cruzadas a lecciones (3.2 → 3.3, 3.3 → 3.5, 8.3 → 10.1, módulo 11 → 15).
- Revisión visual de los 6 diagramas del M06 y de los 3 simuladores (capturas sin errores de consola).

## 2026-12-21: versión 0.7.0 (módulo 5, evaluación inicial y Bloque 1)

- `python3 src/build.py --strict`: 0 avisos; 48 lecciones disponibles, 298 entradas de búsqueda. Nuevo aviso de etiquetas HTML en bruto: detectó 13 casos (5.1, 5.4, bancos l5-1, l5-4, l5-5 y glosario), corregidos.
- `python3 tests/check_links.py`: 104 páginas, 12.883 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **614 de 614 comprobaciones superadas** (axe claro/oscuro en las 13 lecciones nuevas, los 4 simuladores y los 3 exámenes nuevos; claves de respuesta de todos los bancos; almacenamiento; peticiones externas; consola sin errores ni avisos de CSP).
- Pruebas funcionales nuevas: robots.txt (regla más larga, grupo propio que sustituye al general, comodín `$`), renderizado (texto, enlace, meta robots y enlace falso que solo existen tras JS), logs (líneas válidas y erróneas, verificación por CIDR, suplantación) y checklist (28 puntos, informe con marcas).
- Errores detectados y corregidos durante la sesión: CSP bloqueaba los `onclick` del HTML analizado en el comparador de renderizado (se renombran antes de analizar); frases de elementos distintos se unían en el texto extraído; la 4.5 describía mal el analizador de Python 3.13; en 5.4 un patrón de robots.txt no coincidía con la URL del ejemplo; en 5.2 la solución del ejercicio no tenía en cuenta el grupo propio de Googlebot; afirmaciones no verificadas retiradas de 5.3 y 5.5; `es-LA` corregido en 5.7.
- Fragmentos de código de 5.1–5.13 ejecutados (Python 3.13) con salidas idénticas al texto. Cálculos del examen: combinaciones de facetas (6 × 9 × 4 − 1 = 215; × 20 = 4.300, comprobado por enumeración), decisiones de robots.txt comprobadas con el simulador en node, umbrales de CWV y p75 por rango más próximo (2900 / 180 / 0,09).
- Cálculos del examen del Bloque 1 recalculados (softmax T = 2 → 63 %; presupuesto de contexto 33 fragmentos; RRF; Wilson 18/60 → 20–43 % y 3/12 → 9–53 %; clics perdidos 360).
- Revisión visual de los 4 simuladores y los 10 diagramas del M05.

## 2026-12-21: versión 0.6.0 (módulo 4 completo)

- `python3 src/build.py --strict`: 0 avisos; 35 lecciones disponibles, 237 entradas de búsqueda.
- `python3 tests/check_links.py`: 84 páginas, 9176 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **474 de 474 comprobaciones superadas** (axe claro/oscuro en las 9 lecciones nuevas y el examen; claves de respuesta de los 10 bancos nuevos; matriz comparativa: 6 columnas, 11 dimensiones, ocultar una columna oculta cabecera y 11 celdas, filtro «Controles» deja 1 fila; almacenamiento; peticiones externas; consola).
- Error detectado y corregido: las tablas Markdown con columnas alineadas generaban `style="text-align"`, bloqueado por la CSP (aviso de consola en 4.7 y 4.9).
- Fragmentos de código de 4.1–4.9 ejecutados (Python 3.13) y salidas idénticas al texto. Comprobaciones: desplazamientos de las citas por tramos (4.4), orden de reglas para que el analizador de Python y RFC 9309 coincidan (4.5), puntuaciones ponderadas (4.8), intervalos de Wilson recalculados a mano (14/20 → 48–85 %) y tamaños de muestra (97 y 43 ejecuciones) (4.9), cuota de citas 15 % → 12 % (4.7).
- Revisión visual de los 5 diagramas y de la matriz; corregido el orden de las capas del diagrama del marco y el ancho de la matriz.

## 2026-12-21: versión 0.5.0 (módulo 3 completo)

- `python3 src/build.py --strict`: 0 avisos; 26 lecciones disponibles, 200 entradas de búsqueda.
- `python3 tests/check_links.py`: 74 páginas, 7183 enlaces internos y anclas correctos; ningún recurso externo. Detectado y corregido: la 3.8 citaba S063 sin incluirla en sus fuentes.
- `node tests/browser_tests.mjs … dist`: **399 de 399 comprobaciones superadas** (axe claro/oscuro en las 9 lecciones nuevas, el examen y los 6 simuladores; claves de respuesta de los 10 bancos nuevos; almacenamiento; peticiones externas; consola).
- Nuevas pruebas de los simuladores del M03 con valores calculados de forma independiente (node y Python): índice invertido (AND = [D2], OR = D1, D2, D3, D5, «reparación compresor» sin resultados), híbrida (nDCG@3 q1 0,479 / 0,947 / 0,812; q2 lineal 0,947; q4 RRF 0,579), chunking (con contexto: fijo 50 → 2/2, fijo 30 → 1/2, fijo 20 → 0/2, secciones → 2/2), consultas (1/3/2, 5/6/3, 7/7/4), reranking (q5: D9 primero sin frescura, nDCG 1 → 0,728; con frescura 0,2 y diversidad, contexto D7, D1, D2), RAG (q5 300 tokens → D7, D9, D1 con 227 tokens y conflicto; q4 150 tokens → sin información suficiente; 210 tokens → D3 + D5, 201 tokens).
- Todos los fragmentos de código de las lecciones 3.1 y 3.3–3.10 ejecutados; salidas idénticas al texto. Cálculos del examen recalculados (p. ej. RRF D5 0,03252 > D2 0,03227).
- Revisión visual de los simuladores (capturas) y de los 9 diagramas.

## 2026-12-21: versión 0.4.0 (módulo 2 completo)

- `python3 src/build.py --strict`: 0 avisos; 17 lecciones disponibles, 156 entradas de búsqueda.
- `python3 tests/check_links.py`: 58 páginas, 4901 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **278 de 278 comprobaciones superadas** (axe claro/oscuro en las 9 lecciones nuevas, el examen y los 4 simuladores; claves de respuesta de los 10 bancos nuevos; componentes; almacenamiento; peticiones externas; consola).
- Simuladores contrastados con implementaciones independientes en Python: BPE (10 tokens con corpus castellano y 34 con corpus inglés, 60 fusiones; mismas fusiones en el mismo orden), coseno y PCA (0,994; varianza conservada 87,2 %, igual que numpy), atención (81,5 % con √d, 98,0 % sin escalar, 78,3 % sin máscara), muestreo (37,7/25,3/17,0/10,3/6,9/2,8 % con T = 1; núcleo de 4 candidatos con top-p 0,9).
- Todos los fragmentos de código de las lecciones 2.1–2.9 ejecutados; salidas idénticas al texto. Cálculos de los ejercicios y del examen (softmax, tamaños de muestra, presupuestos de contexto, márgenes) recalculados.
- Revisión visual de los 4 diagramas y de los simuladores; corregidos el desbordamiento de texto en columnas y las etiquetas del gráfico de dispersión (ahora numeradas con leyenda).
- Corrección detectada en la revisión: la frase de ejemplo de la 2.2 tiene 7 palabras (no 6); tokens por palabra corregidos (1,43 y 4,86).

## 2026-12-21: versión 0.3.0 (módulo 1 completo)

- `python3 src/build.py --strict`: 0 avisos; 8 lecciones disponibles, 106 entradas en el índice de búsqueda.
- `python3 tests/check_links.py`: 44 páginas, 3087 enlaces internos y anclas correctos; ningún recurso externo.
- `node tests/browser_tests.mjs … dist`: **171 de 171 comprobaciones superadas.** Además de lo descrito en 0.2.0:
  - axe-core sin infracciones (claro y oscuro) en las 7 lecciones de M01 y el examen del módulo.
  - Claves de respuesta de todos los bancos (l1-1 … l1-7, 3.2 y examen M01): responder todo correcto da 10,0 y 100 %.
  - Componentes: el clasificador marca aciertos y errores; las barras cambian de vista; la línea temporal filtra; el comparador filtra filas; el estimador recalcula (escenarios 34,5 / 46,7 / 58 %).
- Comprobaciones manuales: fragmentos de Python de 1.1, 1.2 (PAWC 0.392/0.123/0.235), 1.3, 1.4 (diferencias en diferencias −47,2 / −10,9 / −36,3), 1.5, 1.6 y 1.7 ejecutados y salidas iguales al texto; intervalo de Wilson del ejercicio 1.5 recalculado (4–23 %); capturas de los 6 diagramas nuevos revisadas (sin recortes ni solapes).

## 2026-12-21: versión 0.2.0 (plataforma base + lección piloto 3.2)

Entorno: Chrome estable (headless) con playwright-core, axe-core 4.x, servidor `python3 -m http.server` sobre `dist/`. Ventana de escritorio 1366×900 y móvil 390×844.

### Resultado global
- `python3 src/build.py --strict`: 0 avisos (incluye la comprobación de los 13 `h2` obligatorios de la lección).
- `python3 tests/check_links.py`: 36 páginas, 1906 enlaces internos y anclas correctos. Los únicos dominios externos aparecen en enlaces `<a>` a fuentes (arXiv, Google, OpenAI, Anthropic, Lucene, Elastic, DOI…); ningún script, estilo, fuente ni imagen externa.
- `node tests/browser_tests.mjs`: **107 de 107 comprobaciones superadas.**

### Qué cubre `browser_tests.mjs`
| Área | Comprobaciones |
|---|---|
| Inicio y páginas principales | Las 13 páginas cargan (inicio, programa, bloque, módulo, lección, simuladores, simulador BM25, evaluaciones, biblioteca, glosario, plantillas, proyecto final, acerca de) |
| noindex | `<meta name="robots" content="noindex, nofollow">` en todas |
| Estructura | Un único `h1` por página |
| Menú | La página actual lleva `aria-current` en el menú lateral |
| Accesibilidad | axe-core sin infracciones en las 13 páginas, en tema claro y en tema oscuro |
| Tema | El conmutador cambia a oscuro y vuelve a claro; no se guarda nada |
| Buscador | Abre con atajo, encuentra resultados sin acentos y Enter navega al resultado |
| Lección | Migas de pan, objetivos, índice lateral con enlaces, botones de copiar código con confirmación, definiciones emergentes del glosario, desplegables de solución |
| Simulador BM25 | Valores por defecto (blog 3,004), k1 = 0 (empate 2,069) y b = 0 (catálogo 1,376), iguales a los calculados a mano en la lección |
| Profundizar con IA | El prompt incluye curso, módulo, lección, objetivos, conceptos y la pregunta escrita |
| Evaluación | Todo correcto da 10,0 y 100 %; todo incorrecto da 0,0 y recomienda repasar; retroalimentación en las 11 preguntas; explicación de alternativas incorrectas; rúbrica de la abierta; «Comprobar» sin responder pide respuesta; «Repetir» reinicia |
| Almacenamiento | Instrumentación de `localStorage`, `sessionStorage` y `document.cookie`: ninguna escritura durante toda la sesión de pruebas |
| Glosario y biblioteca | Los filtros reducen resultados (glosario: 2 visibles al buscar; biblioteca: 8 fuentes con evidencia A) |
| Responsive | Sin desbordamiento horizontal en lección e inicio a 390 px; el botón de menú abre el menú lateral |
| Peticiones | Ninguna petición a dominios externos |
| Consola | Sin errores ni avisos, incluidas infracciones de la CSP |

### Comprobaciones manuales
- Capturas revisadas a ojo de inicio, lección, simulador y evaluación con resumen.
- Diagramas SVG de la lección: etiquetas sin solapamientos ni recortes.
- Cálculos de la lección 3.2 recalculados con un script independiente (ejemplo resuelto, variaciones de k1 y b, ejercicio). El fragmento de Python de la lección se ha ejecutado y su salida coincide con el texto (D1 1.860, D3 0.503, D2 0.455).
- `file://`: menú, buscador, simulador y evaluación funcionan; las fuentes web se bloquean (limitación del navegador) y se usa la tipografía del sistema.

### Limitaciones de las pruebas
- Solo Chrome. No se ha probado en Safari, Firefox ni dispositivos iOS/Android reales; el móvil es emulado.
- axe-core detecta una parte de los problemas de accesibilidad; no sustituye una revisión con lector de pantalla.
- No hay mediciones de rendimiento con Lighthouse; solo tamaños de archivo (lección ≈ 196 KB sin comprimir).
- La cabecera `X-Robots-Tag` de `.htaccess` no se puede probar sin un servidor Apache; hay que verificarla tras publicar (`curl -I https://geo.jordigomez.es/robots.txt`).
- Las pruebas de evaluación cubren la lección 3.2; cada evaluación nueva necesitará su propia comprobación de respuestas correctas.

## 2026-12-21: programa formativo (v0.1.0)
| Prueba | Resultado |
|---|---|
| Suma de horas de `data/curriculum.json` dentro de 80–120 h | Correcto: 118,9 h (119,2 h tras añadir la evaluación inicial en 0.2.0) |
| 20 módulos en 5 bloques | Correcto |
| Cada lección del JSON aparece en `GEO_CURRICULUM.md` y `CONTENT_STATUS.md` | Correcto (158 lecciones; tablas generadas desde la misma fuente) |

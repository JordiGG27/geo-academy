# PROJECT_STATUS.md: estado técnico

**Última actualización:** 2026-12-21 · **Versión:** 0.13.0

## Estado general
Desarrollo por fases según la petición de Jordi (2026-12-21). Fases 1–5 (arquitectura, diseño, inicio/navegación/buscador, módulos y lecciones, ejercicios y evaluaciones) **hechas y probadas**. Fase 6 (primer módulo completo) **hecha y probada**: M01 con 7 lecciones y examen. **Fase 7 en curso**: M02–M10 y M13 terminados, más la evaluación inicial y las evaluaciones acumulativas de los Bloques 1 y 2 (v0.13.0). Siguiente: M11 (GEO local) y M12 (comercio electrónico), y la evaluación del Bloque 3. Jordi pidió (2026-12-21 20:30) no publicar una versión parcial: el `geo-academy.zip` final se generará con `src/devtools/package.sh` cuando estén los 20 módulos y todo lo pendiente.

| Fase | Estado |
|---|---|
| 1–5 Plataforma | Hechas y probadas |
| 6 Módulo 1 | Hecho y probado (7/7 lecciones, examen de 15 preguntas) |
| 7 Resto de módulos | En curso: M01–M10 y M13 completos (99 de 158 lecciones). Quedan 59 lecciones (M11, M12, M14–M20) |
| 8 Simuladores | 25 de 30 (los 24 anteriores + plan off-page) + 14 componentes interactivos ligeros |
| 9 Biblioteca, glosario, plantillas | Biblioteca 190 fuentes, glosario 136 términos; plantillas pendientes |
| 10 Proyecto final | Enunciado publicado; materiales pendientes |
| 11–13 Revisión, pruebas finales, paquete | Pendientes. Paquete preparado y probado (`src/devtools/package.sh` + `publicacion/README.md`); se generará al final |

| Área | Estado |
|---|---|
| Programa formativo | Registrado en `GEO_CURRICULUM.md` y `data/curriculum.json` |
| Generador estático (`src/build.py`) | Hecho y probado |
| Diseño, tema claro por defecto y oscuro sin persistencia | Hecho y probado |
| Inicio, Programa, páginas de bloque y módulo | Hechas y probadas |
| Menú lateral con bloques, módulos y lecciones; página actual marcada | Hecho y probado |
| Buscador interno (en el navegador) | Hecho y probado |
| Plantilla de lección (26 secciones, índice lateral, anterior/siguiente) | Hecha y probada con la 3.2 |
| Recuadros (concepto, ejemplo, advertencia, evidencia, error, hipótesis, aplicación, ejercicio, solución, mito, pista, FAQ…) | Hechos y probados |
| «Profundizar con IA» (generador local de prompts, sin API) | Hecho y probado |
| Motor de evaluaciones (8 tipos, nota sobre 10, repetir, sin guardar) | Hecho y probado en 99 lecciones (890 preguntas), 11 exámenes de módulo, la evaluación inicial y las de los Bloques 1 y 2 |
| Componentes interactivos (`{{widget:id}}`: línea temporal, clasificador, barras, comparador, estimador) | Hechos y probados |
| Glosario (136 términos) con búsqueda, filtro A–Z y definiciones emergentes | Hecho y probado |
| Biblioteca (190 fuentes) con búsqueda y filtros | Hecha y probada |
| Simuladores | 25 de 30 publicados (BM25, tokenización BPE, similitud/embeddings, atención, muestreo, índice invertido, búsqueda híbrida, chunking, transformación de consultas, reranking, pipeline RAG, robots.txt, renderizado, logs, checklist técnico, desambiguación, Knowledge Graph, mapa de entidades, visor de grafo JSON-LD, validador JSON-LD, generador JSON-LD, universo de prompts, priorización, analizador de fragmentos, plan off-page). Los 6 del M03 comparten `sim/ir-core.js` los de grafos `sim/graph-core.js` y los 3 del M07 `sim/jsonld-core.js`, declarados en `deps`. Los otros 5 se listan como «en preparación» |
| Exámenes de módulo | M01–M10 y M13 hechos y probados; resto pendiente con sus módulos |
| Evaluaciones inicial, acumulativas de bloque y final | Inicial (12 preguntas), Bloque 1 (16) y Bloque 2 (16) hechas y probadas; B3, B4 y final pendientes |
| Plantillas descargables | Página índice; archivos pendientes (F8) |
| Proyecto final | Página con el enunciado; materiales pendientes (F8) |
| noindex, robots.txt, `.htaccess` | Hecho y probado |
| Accesibilidad (axe-core, claro y oscuro) | Sin infracciones en las páginas probadas |

## Estructura
```
data/            site.json, curriculum.json, glossary.json, sources.json, simulators.json
src/build.py     generador
src/templates/   plantillas Jinja2
src/content/     lecciones (lessons/mXX/*.md) y diagramas SVG
src/quizzes/     preguntas por lección (JSON) y exams/ (exámenes de módulo)
src/content/widgets/  definiciones JSON de componentes interactivos
src/devtools/    regeneración del programa, sprite de iconos, generación de SVG
static/          CSS, JS, fuentes, iconos, librerías, .htaccess, descargas
tests/           check_links.py, browser_tests.mjs
dist/            sitio generado, listo para publicar
```

## Métricas de la salida
- 116 páginas HTML. Tamaño de `dist/` ≈ 15 MB en disco (sobre todo fuentes y Chart.js).
- Página de lección ≈ 196 KB sin comprimir, de los que ≈ 60 KB son el menú lateral con las 158 lecciones. Con gzip del servidor baja mucho; si hiciera falta, el menú se puede cargar como JS compartido.

## Limitaciones conocidas
- En `file://` las fuentes web se bloquean por CORS y se usa la tipografía del sistema.
- Chart.js está incluido, pero todavía no lo usa ninguna página (se usará en simuladores de métricas).
- No se ha probado en Safari ni en dispositivos iOS reales (solo Chrome de escritorio y emulación móvil).

## Próximos pasos
1. Fase 7: M10–M13 (Bloque 3) y su evaluación acumulativa. Revisar las fichas de plataformas del M04 y las lecciones 5.9 y 5.11 (caducidad alta) antes del 2027-03-21.
2. Seguir con B3–B5 módulo a módulo, cada uno con fuentes verificadas, diagramas, preguntas y examen.
3. Fase 8: 5 simuladores restantes a medida que los módulos los necesiten.
4. Fases 9–13: plantillas, proyecto final, evaluación final, revisión científica, pruebas finales y ZIP definitivo.

## Notas técnicas añadidas en 0.7.0
- El build avisa (y `--strict` falla) si un texto contiene etiquetas HTML en bruto fuera de código, salvo `div`, `sub` y `sup` (fórmulas). Escribe `<a href>` entre comillas invertidas.
- El build reconoce exámenes `inicial`, `bloque-XX` y `final` además de `modulo-XX`, y los enlaza desde Evaluaciones y desde la página de bloque.

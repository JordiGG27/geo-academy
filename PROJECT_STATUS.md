# PROJECT_STATUS.md: estado técnico

**Última actualización:** 2026-12-21 · **Versión:** 0.5.0

## Estado general
Desarrollo por fases según la petición de Jordi (2026-12-21). Fases 1–5 (arquitectura, diseño, inicio/navegación/buscador, módulos y lecciones, ejercicios y evaluaciones) **hechas y probadas**. Fase 6 (primer módulo completo) **hecha y probada**: M01 con 7 lecciones y examen. **Fase 7 en curso**: M02 y M03 terminados (M03: 10 lecciones, examen y 6 simuladores); siguiente: M04 y evaluación acumulativa de B1.

| Fase | Estado |
|---|---|
| 1–5 Plataforma | Hechas y probadas |
| 6 Módulo 1 | Hecho y probado (7/7 lecciones, examen de 15 preguntas) |
| 7 Resto de módulos | En curso: M02 y M03 completos. Quedan 132 lecciones (M04–M20) |
| 8 Simuladores | 11 de 21 (BM25, tokenización, similitud, atención, muestreo, índice invertido, búsqueda híbrida, chunking, transformación de consultas, reranking, pipeline RAG) + 9 componentes interactivos ligeros |
| 9 Biblioteca, glosario, plantillas | Biblioteca 65 fuentes, glosario 63 términos; plantillas pendientes |
| 10 Proyecto final | Enunciado publicado; materiales pendientes |
| 11–13 Revisión, pruebas finales, paquete | Pendientes (hay ZIP intermedio por versión) |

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
| Motor de evaluaciones (8 tipos, nota sobre 10, repetir, sin guardar) | Hecho y probado en 26 lecciones y 3 exámenes de módulo |
| Componentes interactivos (`{{widget:id}}`: línea temporal, clasificador, barras, comparador, estimador) | Hechos y probados |
| Glosario (63 términos) con búsqueda, filtro A–Z y definiciones emergentes | Hecho y probado |
| Biblioteca (65 fuentes) con búsqueda y filtros | Hecha y probada |
| Simuladores | 11 de 21 publicados (BM25, tokenización BPE, similitud/embeddings, atención, muestreo, índice invertido, búsqueda híbrida, chunking, transformación de consultas, reranking, pipeline RAG). Los 6 del M03 comparten `sim/ir-core.js` (análisis de texto, BM25, coseno, RRF, nDCG y corpus de ejemplo) declarado en `deps`. Los otros 10 se listan como «en preparación» |
| Exámenes de módulo | M01, M02 y M03 hechos y probados; resto pendiente con sus módulos |
| Evaluaciones inicial, acumulativas de bloque y final | Pendientes |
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
- 74 páginas HTML. Tamaño de `dist/` ≈ 9 MB en disco (sobre todo fuentes y Chart.js).
- Página de lección ≈ 196 KB sin comprimir, de los que ≈ 60 KB son el menú lateral con las 158 lecciones. Con gzip del servidor baja mucho; si hiciera falta, el menú se puede cargar como JS compartido.

## Limitaciones conocidas
- En `file://` las fuentes web se bloquean por CORS y se usa la tipografía del sistema.
- Chart.js está incluido, pero todavía no lo usa ninguna página (se usará en simuladores de métricas).
- No se ha probado en Safari ni en dispositivos iOS reales (solo Chrome de escritorio y emulación móvil).

## Próximos pasos
1. Fase 7: M04 (ecosistema de motores generativos, con fuentes oficiales fechadas) y evaluación acumulativa de B1.
2. Seguir con B2–B5 módulo a módulo, cada uno con fuentes verificadas, diagramas, preguntas y examen.
3. Fase 8: simuladores restantes a medida que los módulos los necesiten.
4. Fases 9–13: plantillas, proyecto final, revisión científica, pruebas finales y ZIP definitivo.

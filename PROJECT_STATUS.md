# PROJECT_STATUS.md: estado técnico

**Última actualización:** 2026-12-21 · **Versión:** 0.4.0

## Estado general
Desarrollo por fases según la petición de Jordi (2026-12-21). Fases 1–5 (arquitectura, diseño, inicio/navegación/buscador, módulos y lecciones, ejercicios y evaluaciones) **hechas y probadas**. Fase 6 (primer módulo completo) **hecha y probada**: M01 con 7 lecciones y examen. **Fase 7 en curso**: M02 terminado (9 lecciones, examen y 4 simuladores); siguiente: M03.

| Fase | Estado |
|---|---|
| 1–5 Plataforma | Hechas y probadas |
| 6 Módulo 1 | Hecho y probado (7/7 lecciones, examen de 15 preguntas) |
| 7 Resto de módulos | En curso: M02 completo; además 3.2. Quedan 141 lecciones (M03–M20 salvo 3.2) |
| 8 Simuladores | 5 de 19 (BM25, tokenización, similitud, atención, muestreo) + 7 componentes interactivos ligeros |
| 9 Biblioteca, glosario, plantillas | Biblioteca 50 fuentes, glosario 50 términos; plantillas pendientes |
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
| Motor de evaluaciones (8 tipos, nota sobre 10, repetir, sin guardar) | Hecho y probado en 17 lecciones y 2 exámenes de módulo |
| Componentes interactivos (`{{widget:id}}`: línea temporal, clasificador, barras, comparador, estimador) | Hechos y probados |
| Glosario (50 términos) con búsqueda, filtro A–Z y definiciones emergentes | Hecho y probado |
| Biblioteca (50 fuentes) con búsqueda y filtros | Hecha y probada |
| Simuladores | 5 de 19 publicados (BM25, tokenización BPE, similitud/embeddings, atención, muestreo). Los otros 14 se listan como «en preparación» |
| Exámenes de módulo | M01 y M02 hechos y probados; resto pendiente con sus módulos |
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
- 58 páginas HTML. Tamaño de `dist/` ≈ 3,8 MB (sobre todo fuentes y Chart.js).
- Página de lección ≈ 196 KB sin comprimir, de los que ≈ 60 KB son el menú lateral con las 158 lecciones. Con gzip del servidor baja mucho; si hiciera falta, el menú se puede cargar como JS compartido.

## Limitaciones conocidas
- En `file://` las fuentes web se bloquean por CORS y se usa la tipografía del sistema.
- Chart.js está incluido, pero todavía no lo usa ninguna página (se usará en simuladores de métricas).
- No se ha probado en Safari ni en dispositivos iOS reales (solo Chrome de escritorio y emulación móvil).

## Próximos pasos
1. Fase 7: M03 (resto de lecciones, con simuladores RAG, chunking, recuperación híbrida y reranking) y M04, cerrando B1 con su evaluación acumulativa.
2. Seguir con B2–B5 módulo a módulo, cada uno con fuentes verificadas, diagramas, preguntas y examen.
3. Fase 8: simuladores restantes a medida que los módulos los necesiten.
4. Fases 9–13: plantillas, proyecto final, revisión científica, pruebas finales y ZIP definitivo.

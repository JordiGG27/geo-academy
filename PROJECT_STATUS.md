# PROJECT_STATUS.md: estado técnico

**Última actualización:** 2026-12-21 · **Versión:** 0.2.0

## Estado general
Fase F0 (plataforma base) terminada y fase F1 (lección piloto) entregada. **Pendiente de revisión de Jordi antes de producir contenidos en serie.**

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
| Motor de evaluaciones (8 tipos, nota sobre 10, repetir, sin guardar) | Hecho y probado con la 3.2 |
| Glosario (18 términos) con búsqueda, filtro A–Z y definiciones emergentes | Hecho y probado |
| Biblioteca (14 fuentes) con búsqueda y filtros | Hecha y probada |
| Simuladores | 1 de 17 (BM25). Los otros 16 se listan como «en preparación» |
| Evaluaciones de módulo, bloque, acumulativas, final e inicial | Página índice; contenido pendiente (F8) |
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
src/quizzes/     preguntas por lección (JSON)
src/devtools/    regeneración del programa, sprite de iconos, generación de SVG
static/          CSS, JS, fuentes, iconos, librerías, .htaccess, descargas
tests/           check_links.py, browser_tests.mjs
dist/            sitio generado, listo para publicar
```

## Métricas de la salida
- 36 páginas HTML. Tamaño de `dist/` ≈ 3,8 MB (sobre todo fuentes y Chart.js).
- Página de lección ≈ 196 KB sin comprimir, de los que ≈ 60 KB son el menú lateral con las 158 lecciones. Con gzip del servidor baja mucho; si hiciera falta, el menú se puede cargar como JS compartido.

## Limitaciones conocidas
- En `file://` las fuentes web se bloquean por CORS y se usa la tipografía del sistema.
- Chart.js está incluido, pero todavía no lo usa ninguna página (se usará en simuladores de métricas).
- No se ha probado en Safari ni en dispositivos iOS reales (solo Chrome de escritorio y emulación móvil).

## Próximos pasos
1. Revisión de la lección 3.2 por Jordi y ajustes de formato o profundidad.
2. F2: los 16 simuladores restantes.
3. F3–F7: lecciones bloque a bloque, empezando por B1 (M01 → M04).
4. F8: evaluaciones inicial, de módulo, acumulativas y final; plantillas; materiales del proyecto final; ampliación de glosario y biblioteca.

# PROJECT_STATUS.md: estado técnico

**Última actualización:** 2026-12-22 · **Versión:** 2.2.0

## Estado general
**Versión 2.2.0:** logotipo propio, rediseño, diplomas en PDF e imagen, exámenes corregidos en el servidor y verificación con permiso del alumno.

**Versión 2.1.0:** nombre GEOmez Academy, identidad alineada con jordigomez.es y diplomas verificables.

**Versión 2.0.0:** cuentas opcionales con progreso sincronizado, rediseño completo y páginas «Sobre mí» y «Privacidad». El contenido es el de la 1.1.0, sin cambios.

| Fase 2 | Estado |
|---|---|
| API de cuentas y progreso (PHP y MySQL) | Hecha y probada |
| Cliente, copia local, cola sin conexión y sincronización | Hechos y probados |
| «Mi aprendizaje», «Cuenta y ajustes», «Sobre mí», «Privacidad» | Hechas y probadas |
| Sistema de diseño y rediseño de todas las plantillas | Hechos y probados |
| Diplomas: requisitos, emisión, PDF, imagen y verificación | Hechos y probados |
| Publicación en geo.jordigomez.es | Publicada y probada el 2026-12-22 (detalle en `TESTING.md`) |
| Acceso con Google | No incluido: necesita que Jordi cree una credencial en Google Cloud |

**Versión 1.1.0: contenido completo y auditado** (informe en `AUDITORIA.md`). Las 13 fases de desarrollo están hechas y probadas. Los 20 módulos (158 lecciones, ≈ 119 h) están publicados con sus evaluaciones, simuladores, plantillas y proyecto final. El paquete `geo-academy.zip` se genera con `src/devtools/package.sh` (contenido de `dist/` más `publicacion/README.md` en la raíz).

| Fase | Estado |
|---|---|
| 1–5 Plataforma | Hechas y probadas |
| 6 Módulo 1 | Hecho y probado |
| 7 Resto de módulos | Hecho y probado: M01–M20, 158 de 158 lecciones |
| 8 Simuladores | 36 de 36 publicados + 18 componentes interactivos ligeros |
| 9 Biblioteca, glosario, plantillas | Biblioteca 237 fuentes, glosario 187 términos, 17 plantillas descargables |
| 10 Proyecto final | Hecho: 7 lecciones, solución orientativa (empresa ficticia) y rúbrica interactiva |
| 11–13 Revisión, pruebas finales, paquete | Hechas: build estricto, enlaces, pruebas de navegador de todas las páginas; paquete generado |

| Área | Estado |
|---|---|
| Generador estático, diseño, tema claro/oscuro, menú, buscador | Hechos y probados |
| Plantilla de lección (26 secciones) y recuadros | Hechos y probados en 158 lecciones |
| «Profundizar con IA» (generador local de prompts, sin API) | Hecho y probado |
| Motor de evaluaciones (8 tipos, nota sobre 10, repetir, historial con cuenta) | Hecho y probado: bancos de las 158 lecciones, 19 exámenes de módulo, evaluación inicial, Bloques 1–4 y examen final (42 preguntas, 2 h) |
| Componentes interactivos (`{{widget:id}}`) | 18, hechos y probados |
| Glosario (187 términos) y biblioteca (237 fuentes) | Hechos y probados |
| Simuladores | 36 de 36 publicados, cada uno con prueba funcional en `tests/browser_tests.mjs` |
| Plantillas descargables | 17 archivos (CSV, Markdown, JSON) en `downloads/plantillas/` |
| noindex, robots.txt, `.htaccess` | Hecho y probado |
| Accesibilidad (axe-core, claro y oscuro) | Sin infracciones en las páginas probadas |

## Estructura
```
data/            site.json, curriculum.json, glossary.json, sources.json, simulators.json
data/ids.json    identificadores estables (no reutilizar)
server/          API de cuentas y modelo de configuración
docs/            arquitectura, marca y sistema de diseño
src/build.py     generador
src/templates/   plantillas Jinja2
src/content/     lecciones (lessons/mXX/*.md) y diagramas SVG
src/quizzes/     preguntas por lección (JSON) y exams/ (exámenes de módulo)
src/content/widgets/  definiciones JSON de componentes interactivos
src/devtools/    regeneración del programa, sprite de iconos, generación de SVG
static/          CSS, JS, fuentes, iconos, librerías, .htaccess, descargas
tests/           enlaces, simuladores, páginas (run_all.sh) y cuentas (cuentas.sh)
dist/            sitio generado, listo para publicar
```

## Métricas de la salida
- 260 páginas HTML y dos archivos PHP. Tamaño de `dist/` ≈ 33 MB en disco (fuentes, Chart.js, diagramas y el índice de búsqueda).
- El menú lateral con las 158 lecciones se incrusta en cada página; con gzip del servidor el peso baja mucho.

## Limitaciones conocidas
- En `file://` las fuentes web se bloquean por CORS y se usa la tipografía del sistema.
- Pruebas automáticas solo en Chrome (escritorio y emulación móvil). No probado en Safari, Firefox ni dispositivos reales.
- Las fichas de plataformas del M04 y las lecciones 5.9, 5.11 y 16.2 describen servicios que cambian: revisar cada trimestre (próxima revisión antes del 2027-03-22).
- La auditoría 1.1.0 volvió a comprobar 124 de las 237 fuentes; las 113 restantes están listadas en `SOURCES.md` («Auditoría de fuentes»).
- La recuperación de contraseña usa el correo del alojamiento (100 envíos al día entre todas las webs de la cuenta) y depende de que siga activo el buzón hola@jordigomez.es.
- El correo de las cuentas nuevas no se verifica.
- El examen final y los de bloque reutilizan preguntas de otros exámenes.
- Fuentes pendientes de verificación (P09, P14, P15, P16, P19, P20 en `SOURCES.md`): no se citan en el contenido.

## Próximos pasos (mantenimiento)
1. Comprobar de nuevo las 113 fuentes pendientes, empezando por las señaladas en `SOURCES.md`.
2. Escribir preguntas propias para el examen final y los de bloque.
3. Probar en Safari, Firefox y móviles reales.
4. Valorar el acceso con Google.
5. Revisión trimestral de las lecciones con caducidad alta y de las fechas de consulta de las fuentes de plataformas.
6. Retirar `noindex` cuando Jordi lo decida.

## Notas técnicas añadidas en 0.7.0
- El build avisa (y `--strict` falla) si un texto contiene etiquetas HTML en bruto fuera de código, salvo `div`, `sub` y `sup` (fórmulas). Escribe `<a href>` entre comillas invertidas.
- El build reconoce exámenes `inicial`, `bloque-XX` y `final` además de `modulo-XX`, y los enlaza desde Evaluaciones y desde la página de bloque.

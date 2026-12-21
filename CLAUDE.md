# CLAUDE.md — Instrucciones permanentes de GEO Academy

Lee este archivo al empezar cada sesión. Después lee `PROJECT_STATUS.md` y `CONTENT_STATUS.md`.

## Proyecto
Plataforma educativa estática **GEO Academy** (https://geo.jordigomez.es): formación profesional avanzada en Generative Engine Optimization, 80–120 h (diseño actual ≈ 119 h), en castellano, para un profesional SEO de agencia.

## Restricciones técnicas (obligatorias)
- Solo HTML5, CSS, JavaScript, SVG y JSON locales. Librerías libres incluidas en el proyecto (Mermaid, Chart.js si procede). Nada de CDN en producción.
- Prohibido: backend, PHP, bases de datos, autenticación, registro, paneles, APIs externas (incluidas las de IA), SaaS de pago, seguimiento, cookies de seguimiento, analítica externa.
- Prohibido usar localStorage, sessionStorage o cookies para progreso, respuestas o resultados.
- Debe funcionar copiando los archivos al directorio público del subdominio, sin compilar en el servidor.

## Contenido
- Fuente única del programa: `data/curriculum.json` (generado por `scripts/gen.py` desde `scripts/curriculum_data.py`). `GEO_CURRICULUM.md` y la planificación de `CONTENT_STATUS.md` se derivan de ahí.
- Cada lección tiene las 26 secciones de `GEO_CURRICULUM.md` §5.
- Niveles de evidencia A/B/C/D y clasificación SEO consolidado / GEO con investigación / hipótesis / especulación en toda afirmación relevante.
- No inventar fuentes, cifras, factores ni resultados. Solo se citan fuentes de la sección «Verificadas» de `SOURCES.md`.
- No afirmar que una técnica garantiza aparecer en ningún motor generativo.
- Casos: etiquetar real / hipotético / simulación educativa. Presupuestos: «Ejemplo orientativo».
- Información sobre plataformas: siempre con fecha de consulta.

## Gestión
- No declarar terminado nada no implementado y probado (registrar en `TESTING.md`).
- No publicar módulos vacíos como completos; no crear botones sin función.
- Actualizar `CHANGELOG.md`, `PROJECT_STATUS.md` y `CONTENT_STATUS.md` en cada sesión con cambios.

## Estado de las especificaciones
- Programa formativo: recibido y registrado (2026-12-21).
- Especificaciones visuales y funcionales: **pendientes**. No empezar a programar la plataforma hasta recibirlas.

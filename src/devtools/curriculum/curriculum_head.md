# GEO_CURRICULUM.md — Programa formativo de GEOmez Academy

> Documento maestro del programa. Las tablas de horas y lecciones se generan desde `data/curriculum.json` (fuente única); si cambias una lección, cambia el JSON y regenera este documento.
>
> **Versión:** 0.1 (diseño del programa, sin contenidos desarrollados)
> **Fecha:** 2026-12-21
> **Estado:** programa aprobado para desarrollo pendiente de las especificaciones visuales y funcionales.

---

## 1. Ficha general

| Campo | Valor |
|---|---|
| Nombre | GEOmez Academy — Formación profesional avanzada en Generative Engine Optimization |
| URL de publicación | https://geo.jordigomez.es |
| Público | Profesionales de agencia con experiencia SEO (GSC, GA4, GTM, Looker Studio, Ahrefs, Semrush, Screaming Frog, CMS y e-commerce, datos estructurados, APIs, MCP) |
| Nivel de entrada | Intermedio-avanzado en SEO. No se enseña marketing digital básico |
| Duración estimada | **≈ 119 h** (teoría ≈ 53 h · práctica ≈ 52 h · evaluación ≈ 13 h). Dentro del rango objetivo de 80–120 h |
| Estructura | 5 bloques · 20 módulos · 158 lecciones · 19 evaluaciones de módulo · 4 evaluaciones acumulativas · 1 examen final · 1 proyecto final |
| Idioma | Castellano. Términos técnicos en inglés cuando son habituales en el sector, siempre explicados |
| Formato | Contenido estático (HTML5, CSS, JavaScript, SVG, JSON locales), abierto y sin cuenta obligatoria. Cuenta opcional para guardar progreso, notas y diplomas (`docs/ARQUITECTURA.md`) |
| Diplomas | Uno por bloque y otro por el curso completo, al terminar las lecciones y superar sus evaluaciones con un 7 (requisitos en `data/diplomas.json`). No son títulos oficiales |
| Acceso | Abierto. Navegación libre entre módulos y evaluaciones repetibles sin límite |

### Cómo se calculan las horas

- **Teoría (T):** lectura, diagramas, explicaciones técnicas y preguntas intercaladas.
- **Práctica (P):** ejercicios, simuladores, laboratorios, casos y proyecto final.
- **Evaluación (E):** exámenes de módulo, evaluaciones acumulativas y examen final.
- Las duraciones son estimaciones para un perfil con experiencia SEO. Se revisarán en `CONTENT_STATUS.md` cuando cada lección esté redactada (recuento real de palabras a ~180 palabras/minuto para texto técnico + tiempo de ejercicios).

---

## 2. Objetivos de aprendizaje del programa

Al finalizar, el alumno será capaz de:

1. Explicar cómo funcionan los modelos de lenguaje y los sistemas de recuperación que alimentan los motores generativos (M02–M03).
2. Explicar cómo se recuperan, seleccionan y citan fuentes, y en qué se diferencia recuperar de citar (M03–M04).
3. Analizar cada plataforma generativa separando lo documentado de lo desconocido (M04).
4. Auditar y corregir la accesibilidad técnica de una web para buscadores y sistemas de IA (M05).
5. Modelar entidades y relaciones semánticas e implementarlas en arquitectura y datos estructurados (M06–M07).
6. Investigar consultas conversacionales y priorizarlas por valor comercial (M08).
7. Diseñar estrategias de contenidos GEO separando práctica SEO consolidada de hipótesis (M09).
8. Planificar autoridad y presencia externa legítima (M10).
9. Aplicar GEO a negocio local, comercio electrónico y B2B industrial (M11–M13).
10. Analizar competidores y fuentes sin confundir correlación con causalidad (M14).
11. Medir visibilidad en motores generativos con muestreo y métricas definidas (M15).
12. Diseñar automatizaciones de monitorización con APIs y MCP (M16).
13. Diseñar experimentos reproducibles y leer críticamente la investigación (M17).
14. Ejecutar auditorías GEO profesionales, comercializar servicios y construir roadmaps (M18–M20).

---

## 3. Principios pedagógicos

Cada concepto relevante debe responder a las once preguntas del proyecto:

| # | Pregunta | Dónde se resuelve dentro de la lección |
|---|---|---|
| 1 | ¿Qué es? | Desarrollo teórico (explicación sencilla) |
| 2 | ¿Cómo funciona? | Desarrollo teórico + explicación técnica avanzada |
| 3 | ¿Por qué es importante? | Introducción |
| 4 | ¿Qué relación tiene con el GEO? | Desarrollo teórico, bloque «Relación con GEO» |
| 5 | ¿Qué relación tiene con el SEO? | Desarrollo teórico, bloque «Relación con SEO» |
| 6 | ¿Cómo se aplica profesionalmente? | Aplicaciones profesionales |
| 7 | ¿Cómo se implementa técnicamente? | Ejemplos de implementación + código |
| 8 | ¿Cómo se puede medir? | Bloque «Cómo medirlo» dentro de aplicaciones profesionales |
| 9 | ¿Qué evidencias respaldan su utilidad? | Nivel de evidencia + fuentes |
| 10 | ¿Qué limitaciones tiene? | Mitos y afirmaciones no demostradas / limitaciones |
| 11 | ¿Qué errores debemos evitar? | Errores habituales |

Reglas didácticas:

- **Doble nivel:** primero explicación sencilla (con analogía), después explicación técnica avanzada, visualmente diferenciadas.
- **Preguntas intercaladas** cada 1–2 secciones de teoría, con respuesta razonada desplegable.
- **Soluciones razonadas**, no solo respuestas correctas: por qué es correcta y por qué cada alternativa es incorrecta.
- **Casos identificados:** todo ejemplo se etiqueta como *real* (con fuente y fecha), *hipotético* o *simulación educativa*. Ningún caso hipotético se presenta como real.
- **Simulaciones etiquetadas:** cada simulador indica qué parte reproduce un mecanismo documentado y qué parte es una simplificación educativa.

---

## 4. Rigor y niveles de evidencia

Toda afirmación importante lleva un nivel de evidencia:

| Nivel | Significado | Ejemplo de uso |
|---|---|---|
| **A** | Confirmado oficialmente por la plataforma o el estándar | «OAI-SearchBot controla la inclusión en ChatGPT search» (documentación de OpenAI) |
| **B** | Respaldado por evidencia empírica con metodología revisable | Resultados de GEO-bench (Aggarwal et al., 2024) dentro de su configuración experimental |
| **C** | Hipótesis razonable pendiente de validación | «Secciones autocontenidas facilitan la recuperación de pasajes» (coherente con cómo funciona el chunking, sin demostración específica en motores comerciales) |
| **D** | Especulación o evidencia insuficiente | «El Domain Rating es un factor directo de los LLMs» |

Además, cada recomendación se clasifica en una de cuatro categorías:

1. **Buena práctica SEO consolidada.**
2. **Técnica GEO respaldada por investigación** (indicando el alcance de esa investigación).
3. **Hipótesis profesional.**
4. **Especulación comercial.**

Reglas:

- No se afirma que ninguna técnica garantice aparecer en ChatGPT, Gemini, Claude, Perplexity, Copilot o Google AI Overviews / AI Mode.
- No se inventan fuentes, estadísticas, factores de posicionamiento ni resultados. Lo no verificable se marca como «No verificado».
- Los estudios de proveedores comerciales (herramientas SEO/GEO) se citan como tales, indicando conflicto de interés potencial y metodología.
- Las métricas propietarias (DR, Authority Score, «AI Visibility» de una herramienta) nunca se presentan como estándares.
- Cada lección muestra su **fecha de última revisión**. Las lecciones sobre plataformas (M04, M05.9, M12.5) se marcan como de **caducidad alta**.

---

## 5. Estructura obligatoria de cada lección

Cada lección incluye las 26 secciones siguientes. Si una sección no aplica (p. ej. código en una lección conceptual), se indica explícitamente «No aplica en esta lección» y el motivo; nunca se deja vacía.

| # | Sección | Notas de implementación |
|---|---|---|
| 1 | Título | |
| 2 | Introducción | Incluye «por qué importa» |
| 3 | Objetivos de aprendizaje | 3–6 objetivos con verbos observables |
| 4 | Duración estimada | Teoría / práctica |
| 5 | Nivel de dificultad | Intermedio · Avanzado · Experto |
| 6 | Conocimientos previos | Enlaces a lecciones previas |
| 7 | Desarrollo teórico detallado | Explicación sencilla + analogía + preguntas intercaladas |
| 8 | Explicación técnica avanzada | Bloque diferenciado visualmente |
| 9 | Diagramas y visualizaciones | SVG, Mermaid o componentes interactivos |
| 10 | Ejemplos reales o hipotéticos identificados | Etiqueta obligatoria: real / hipotético / simulación |
| 11 | Aplicaciones profesionales | Incluye cómo medirlo |
| 12 | Ejemplos de implementación | |
| 13 | Fragmentos de código | Cuando corresponda |
| 14 | Comparativas | Tablas |
| 15 | Errores habituales | |
| 16 | Mitos y afirmaciones no demostradas | Con nivel de evidencia |
| 17 | Ejercicio práctico | |
| 18 | Pistas | Desplegables, progresivas |
| 19 | Solución razonada | Desplegable |
| 20 | Preguntas de evaluación | 4–8 por lección |
| 21 | Explicación de respuestas correctas e incorrectas | Para cada opción |
| 22 | Resumen | |
| 23 | Conceptos fundamentales | Enlazados al glosario |
| 24 | Fuentes bibliográficas | Formato de `SOURCES.md` |
| 25 | Nivel de evidencia | Tabla de afirmaciones de la lección con A/B/C/D |
| 26 | Fecha de última revisión | |

---

## 6. Planificación horaria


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

| Bloque | Módulo | Lecciones | Teoría (h) | Práctica (h) | Evaluación (h) | Total (h) |
|---|---|---:|---:|---:|---:|---:|
| B1 | M01. Introducción al Generative Engine Optimization | 7 | 3,0 | 1,8 | 0,5 | 5,2 |
| B1 | M02. Funcionamiento de los modelos de lenguaje | 9 | 4,0 | 2,3 | 0,6 | 6,9 |
| B1 | M03. Recuperación de información y RAG | 10 | 4,7 | 3,1 | 0,7 | 8,4 |
| B1 | M04. Ecosistema de motores generativos | 9 | 2,8 | 1,9 | 0,5 | 5,2 |
| B2 | M05. SEO técnico aplicado al GEO | 13 | 4,8 | 3,4 | 0,6 | 8,8 |
| B2 | M06. Entidades y SEO semántico | 8 | 2,8 | 2,2 | 0,5 | 5,5 |
| B2 | M07. Datos estructurados | 9 | 3,0 | 2,6 | 0,5 | 6,1 |
| B2 | M08. Investigación de prompts | 7 | 2,3 | 2,2 | 0,5 | 5,0 |
| B2 | M09. Estrategia de contenidos GEO | 10 | 3,3 | 2,6 | 0,5 | 6,4 |
| B3 | M10. Autoridad y reputación digital | 8 | 2,6 | 1,9 | 0,5 | 5,0 |
| B3 | M11. GEO local | 6 | 1,8 | 1,8 | 0,4 | 4,0 |
| B3 | M12. GEO para comercio electrónico | 7 | 2,3 | 1,8 | 0,4 | 4,6 |
| B3 | M13. GEO para empresas B2B e industriales | 9 | 2,8 | 2,8 | 0,5 | 6,1 |
| B4 | M14. Análisis de competencia GEO | 4 | 1,3 | 1,4 | 0,4 | 3,1 |
| B4 | M15. Medición y analítica GEO | 8 | 3,0 | 2,3 | 0,5 | 5,8 |
| B4 | M16. Automatización, APIs y MCP | 7 | 2,4 | 1,9 | 0,4 | 4,7 |
| B4 | M17. Investigación científica y experimentación | 6 | 2,2 | 2,2 | 0,5 | 4,9 |
| B5 | M18. Auditoría GEO profesional | 8 | 2,0 | 3,0 | 0,5 | 5,5 |
| B5 | M19. Comercialización de servicios GEO | 6 | 1,6 | 1,5 | 0,3 | 3,4 |
| B5 | M20. Proyecto final | 7 | 0,4 | 9,6 | 0,0 | 10,0 |
| — | Evaluaciones acumulativas y examen final | — | — | — | 4,3 | 4,3 |
| **Total** | | **158** | **53,2** | **52,3** | **13,6** | **119,2** |

| Bloque | Horas |
|---|---:|
| B1. Fundamentos del GEO | 25,9 |
| B2. Optimización técnica y semántica | 31,9 |
| B3. Estrategia y aplicación sectorial | 19,6 |
| B4. Medición e investigación | 18,6 |
| B5. Aplicación profesional | 18,9 |

---

## 7. Programa detallado por bloques y módulos

## B1 — FUNDAMENTOS DEL GEO

### Módulo 1. Introducción al Generative Engine Optimization

**Objetivo del módulo:** Entender qué cambia realmente con los motores generativos, qué principios del SEO siguen vigentes y separar evidencia de promesa comercial.

**Carga:** 5,2 h (teoría 3,0 h · práctica 1,8 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 1.1 | Qué es el GEO: definición, origen y terminología | 35 min (T 25 / P 10) | Intermedio | Definición de GEO; origen académico del término; AEO, LLMO, AI Search Optimization y otras etiquetas; por qué la terminología no está estandarizada | — |
| 1.2 | La investigación original: GEO (Aggarwal et al., KDD 2024) | 1 h 00 min (T 40 / P 20) | Avanzado | Problema planteado; GEO-bench (10K consultas, 25 dominios); motor experimental (top-5 de Google + gpt-3.5-turbo); métricas Position-Adjusted Word Count y Subjective Impression; nueve métodos; resultados (Quotation Addition, Statistics Addition, Keyword Stuffing); prueba en Perplexity; limitaciones y validez externa | Lector guiado de la tabla de resultados |
| 1.3 | Evolución de los motores: buscadores, motores de respuesta y búsqueda conversacional | 35 min (T 25 / P 10) | Intermedio | Motores de búsqueda tradicionales; featured snippets y Knowledge Panels; motores de respuesta; búsqueda conversacional multi-turno; línea temporal documentada | Línea temporal interactiva |
| 1.4 | Búsquedas sin clic, comportamiento del consumidor e impacto en el tráfico orgánico | 45 min (T 25 / P 20) | Avanzado | Zero-click; evidencia disponible sobre CTR con AI Overviews y sus límites metodológicos; cómo leer estudios de terceros; impacto por tipo de consulta | Ejercicio de interpretación de datos |
| 1.5 | Descubrimiento de marcas y cambios en el funnel de adquisición | 35 min (T 20 / P 15) | Intermedio | Nuevos puntos de descubrimiento; consideración asistida; funnel comprimido frente a funnel no lineal; atribución difícil | — |
| 1.6 | SEO y GEO: qué cambia y qué sigue siendo válido | 40 min (T 25 / P 15) | Avanzado | Rastreo, indexación y calidad siguen siendo prerrequisito; diferencias en la unidad de resultado (respuesta frente a lista); citación frente a ranking; relación de dependencia SEO→GEO | Comparador SEO/GEO |
| 1.7 | Mercado, oportunidades, limitaciones y falsas promesas | 35 min (T 20 / P 15) | Intermedio | Situación del mercado de herramientas y servicios; oportunidades comerciales reales; límites de control; catálogo de afirmaciones no demostradas | Clasificador de afirmaciones A/B/C/D |

**Evaluación del módulo M01:** 30 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 2. Funcionamiento de los modelos de lenguaje

**Objetivo del módulo:** Comprender desde los fundamentos hasta el nivel técnico cómo un LLM aprende, genera texto y por qué eso condiciona el GEO.

**Carga:** 6,9 h (teoría 4,0 h · práctica 2,3 h · evaluación 0,6 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 2.1 | IA generativa y modelos de lenguaje | 35 min (T 25 / P 10) | Intermedio | Qué es un modelo de lenguaje; predicción del siguiente token; de n-gramas a redes neuronales; modelos base frente a asistentes | — |
| 2.2 | Tokens y tokenización | 45 min (T 25 / P 20) | Avanzado | Subword tokenization; BPE; impacto en idiomas distintos al inglés; coste y longitud de contexto | Simulador educativo de tokenización BPE |
| 2.3 | Embeddings, vectores y espacios semánticos | 50 min (T 30 / P 20) | Avanzado | Representación vectorial; similitud; espacios semánticos; limitaciones de la intuición geométrica | Visualizador 2D de embeddings precalculados |
| 2.4 | Arquitectura Transformer y mecanismo de atención | 50 min (T 35 / P 15) | Experto | Self-attention; query/key/value; multi-head; posición; decoder-only; explicación sencilla y explicación técnica | Diagrama interactivo de pesos de atención |
| 2.5 | Preentrenamiento, fine-tuning y postentrenamiento | 40 min (T 30 / P 10) | Avanzado | Datos de entrenamiento; fecha de corte; instruction tuning; RLHF y variantes; qué se sabe y qué no de los datos de los proveedores | Diagrama del ciclo de vida de un modelo |
| 2.6 | Inferencia: decodificación, temperatura y variabilidad | 45 min (T 25 / P 20) | Avanzado | Distribución de probabilidad; greedy, top-k, top-p; temperatura; por qué la misma pregunta da respuestas distintas | Simulador de muestreo con temperatura |
| 2.7 | Ventana de contexto, memoria y contexto conversacional | 30 min (T 20 / P 10) | Avanzado | Contexto como memoria de trabajo; memoria persistente de producto; efectos de posición en contextos largos | — |
| 2.8 | Conocimiento paramétrico, información recuperada y alucinaciones | 40 min (T 25 / P 15) | Avanzado | Conocimiento aprendido frente a recuperado; causas de alucinación; limitaciones temporales; grounding | Comparador de respuesta paramétrica frente a fundamentada |
| 2.9 | Entrenamiento frente a indexación: implicaciones para el GEO | 45 min (T 25 / P 20) | Experto | Por qué un LLM puede conocer una empresa sin consultar su web; por qué publicar no implica que un modelo aprenda; crawlers de entrenamiento frente a búsqueda; implicaciones estratégicas | Ejercicio de diagnóstico: ¿paramétrico o recuperado? |

**Evaluación del módulo M02:** 36 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 3. Recuperación de información y RAG

**Objetivo del módulo:** Dominar la cadena de recuperación (de la consulta a la cita) con profundidad técnica, distinguiendo mecanismos documentados de simulaciones educativas.

**Carga:** 8,4 h (teoría 4,7 h · práctica 3,1 h · evaluación 0,7 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 3.1 | Fundamentos de Information Retrieval: rastreo, indexación y recuperación | 45 min (T 30 / P 15) | Avanzado | Índice invertido; pipeline de un buscador; recuperación de documentos; precisión y exhaustividad | Constructor de índice invertido |
| 3.2 | Búsqueda léxica: TF-IDF y BM25 | 1 h 00 min (T 35 / P 25) | Experto | Frecuencia de término; IDF; saturación (k1) y normalización por longitud (b) en BM25; cálculo paso a paso | Calculadora BM25 sobre un corpus de ejemplo |
| 3.3 | Búsqueda semántica: dense retrieval, similitud coseno y vector databases | 55 min (T 35 / P 20) | Experto | Bi-encoders; similitud coseno; búsqueda aproximada (ANN, HNSW); bases de datos vectoriales; fallos típicos | Calculadora de similitud coseno |
| 3.4 | Sparse, dense y hybrid search | 45 min (T 25 / P 20) | Experto | Sparse retrieval aprendido; búsqueda híbrida; fusión de rankings (Reciprocal Rank Fusion) | Simulador de fusión híbrida |
| 3.5 | Chunking y passage retrieval | 45 min (T 25 / P 20) | Avanzado | Estrategias de fragmentación; tamaño y solapamiento; recuperación de pasajes; implicaciones para la redacción | Simulador de chunking |
| 3.6 | Transformación de consultas: rewriting, decomposition, fan-out y multi-query | 50 min (T 30 / P 20) | Experto | Query rewriting; descomposición; query fan-out (documentado por Google para AI Mode/AI Overviews); multi-query retrieval | Simulador de transformación de consultas |
| 3.7 | Selección de documentos y reranking | 40 min (T 25 / P 15) | Experto | Cross-encoders; reranking en dos fases; filtros de calidad y frescura; selección de fragmentos | Simulador de reranking |
| 3.8 | RAG: construcción del contexto, grounding y generación | 55 min (T 30 / P 25) | Experto | Arquitectura RAG (Lewis et al., 2020); ensamblado del contexto; context grounding; generación condicionada | Simulador de pipeline RAG completo (consulta→respuesta) |
| 3.9 | Agentic RAG y búsqueda multi-paso | 30 min (T 20 / P 10) | Experto | Agentes que planifican búsquedas; iteración; herramientas; deep research | Diagrama de flujo agéntico |
| 3.10 | Citación, atribución y límites de los sistemas comerciales | 40 min (T 25 / P 15) | Experto | Recuperar una fuente frente a citarla; atribución a nivel de frase; errores de citación; opacidad de sistemas comerciales | Ejercicio: rastrear una cita hasta su fragmento |

**Evaluación del módulo M03:** 42 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 4. Ecosistema de motores generativos

**Objetivo del módulo:** Analizar cada plataforma con un marco común que separe lo documentado de lo desconocido.

**Carga:** 5,2 h (teoría 2,8 h · práctica 1,9 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 4.1 | Marco de análisis de plataformas | 30 min (T 20 / P 10) | Avanzado | Dimensiones de análisis; búsqueda frente a conocimiento paramétrico; cómo verificar documentación; caducidad de la información | — |
| 4.2 | ChatGPT | 40 min (T 25 / P 15) | Avanzado | ChatGPT search; OAI-SearchBot, ChatGPT-User, GPTBot, OAI-AdsBot; citaciones; recomendaciones de productos y empresas; variabilidad; medición | — |
| 4.3 | Google AI Overviews y AI Mode | 45 min (T 30 / P 15) | Avanzado | Requisitos documentados (indexada y elegible con snippet); query fan-out; controles en Search Console; Google-Extended (no afecta a AI Overviews); informe de IA generativa | — |
| 4.4 | Gemini | 25 min (T 15 / P 10) | Avanzado | Grounding con Google Search; Google-Extended; diferencias con AI Mode; aspectos no documentados | — |
| 4.5 | Claude | 25 min (T 15 / P 10) | Avanzado | Búsqueda web; ClaudeBot, Claude-SearchBot, Claude-User; señal de preferencia de entrenamiento; aspectos no documentados | — |
| 4.6 | Perplexity | 30 min (T 20 / P 10) | Avanzado | PerplexityBot y Perplexity-User; citaciones visibles; controversias documentadas sobre rastreo; medición | — |
| 4.7 | Microsoft Copilot y Bing | 30 min (T 20 / P 10) | Avanzado | Índice de Bing; Bing Webmaster Tools; Copilot; IndexNow; aspectos no documentados | — |
| 4.8 | Grok y otros motores relevantes | 25 min (T 15 / P 10) | Avanzado | Grok; Meta AI; DeepSeek; Mistral Le Chat; motores verticales; criterios para decidir si monitorizar una plataforma | — |
| 4.9 | Matriz comparativa y laboratorio de variabilidad | 35 min (T 10 / P 25) | Experto | Matriz comparativa completa; protocolo manual para observar variabilidad entre plataformas | Matriz comparativa filtrable |

**Evaluación del módulo M04:** 30 min. Ver especificación común en la sección «Sistema de evaluación».


## B2 — OPTIMIZACIÓN TÉCNICA Y SEMÁNTICA

### Módulo 5. SEO técnico aplicado al GEO

**Objetivo del módulo:** Garantizar que los sistemas de búsqueda y de IA pueden acceder, interpretar y atribuir el contenido, con métodos de análisis, corrección y validación.

**Carga:** 8,8 h (teoría 4,8 h · práctica 3,4 h · evaluación 0,6 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 5.1 | Arquitectura web, rastreo, profundidad y enlazado interno | 40 min (T 25 / P 15) | Avanzado | Arquitectura; profundidad de rastreo; enlazado interno; presupuesto de rastreo | — |
| 5.2 | Control de acceso: robots.txt, meta robots, X-Robots-Tag y controles de snippet | 45 min (T 25 / P 20) | Avanzado | Sintaxis y precedencia en robots.txt (RFC 9309); meta robots; X-Robots-Tag; nosnippet, max-snippet, data-nosnippet y su efecto en funciones de IA de Google | Comprobador de robots.txt local |
| 5.3 | Sitemaps, canonicalización, redirecciones, códigos HTTP y duplicados | 40 min (T 25 / P 15) | Avanzado | Sitemaps XML; rel=canonical; 301/302/307/308; 4xx/5xx; soft 404; contenido duplicado | — |
| 5.4 | Paginación, navegación facetada y parámetros de URL | 35 min (T 20 / P 15) | Avanzado | Patrones de paginación; facetas indexables y no indexables; control de parámetros | — |
| 5.5 | Renderizado JavaScript: SSR, CSR y qué ven los crawlers | 40 min (T 25 / P 15) | Experto | SSR, CSR, SSG, hidratación; renderizado de Googlebot; crawlers que no ejecutan JavaScript; cómo comprobarlo | Comparador HTML inicial frente a DOM renderizado |
| 5.6 | HTML semántico, accesibilidad y jerarquía de encabezados | 35 min (T 20 / P 15) | Avanzado | Elementos semánticos; landmarks; encabezados; tablas accesibles; relación con extracción de pasajes | — |
| 5.7 | SEO internacional: hreflang y webs multilingües | 35 min (T 20 / P 15) | Avanzado | Hreflang; estructuras de URL; contenido multilingüe y motores generativos | — |
| 5.8 | Infraestructura: CDN, caché, firewalls, WAF y Cloudflare | 40 min (T 25 / P 15) | Experto | Bloqueos involuntarios de bots de IA; reglas de WAF; funciones de gestión de bots de IA en CDN; verificación por IP y rDNS | — |
| 5.9 | Crawlers de IA: entrenamiento, búsqueda y recuperación bajo demanda | 45 min (T 30 / P 15) | Experto | Tabla documentada por proveedor (Google, OpenAI, Anthropic, Perplexity, Microsoft, Apple y otros); qué controla cada token; consecuencias de bloquear cada uno | Generador de políticas robots.txt para bots de IA |
| 5.10 | Análisis de logs | 45 min (T 20 / P 25) | Experto | Formatos de log; identificación y verificación de crawlers; frecuencia; códigos devueltos; recuperación bajo demanda | Analizador de logs con datos de ejemplo |
| 5.11 | llms.txt y llms-full.txt: especificación y estado real de adopción | 30 min (T 20 / P 10) | Avanzado | Propuesta llmstxt.org; posicionamiento de Google (lo ignora); estudios de adopción y lectura; casos de uso legítimos (documentación técnica) | — |
| 5.12 | MCP, APIs públicas, feeds y rendimiento web | 35 min (T 25 / P 10) | Avanzado | Exposición de datos estructurados mediante APIs y feeds; MCP como canal para agentes (no como factor de visibilidad); Core Web Vitals | — |
| 5.13 | Checklist técnico GEO y validación | 30 min (T 10 / P 20) | Avanzado | Checklist completo; método de análisis, detección, solución y validación por elemento | Checklist interactivo (sin guardar estado) |

**Evaluación del módulo M05:** 36 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 6. Entidades y SEO semántico

**Objetivo del módulo:** Modelar una empresa como entidad y como red de relaciones, y trasladar ese modelo a la arquitectura web y a fuentes externas.

**Carga:** 5,5 h (teoría 2,8 h · práctica 2,2 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 6.1 | Qué es una entidad: entidades frente a palabras clave | 30 min (T 20 / P 10) | Intermedio | Entidad, atributo, relación; de strings a things; ejemplos por sector | — |
| 6.2 | NER, entity linking y desambiguación | 40 min (T 25 / P 15) | Avanzado | Named Entity Recognition; entity linking; desambiguación; ejemplos de errores con marcas homónimas | Demostración de NER y desambiguación |
| 6.3 | Knowledge Graphs: tripletas, RDF y ontologías | 45 min (T 30 / P 15) | Experto | Sujeto-predicado-objeto; RDF; ontologías; Google Knowledge Graph y Knowledge Graph Search API (solo lectura) | Editor de tripletas |
| 6.4 | Wikidata y Wikipedia | 35 min (T 20 / P 15) | Avanzado | Funcionamiento de Wikidata; criterios de relevancia; conflicto de interés; cuándo no intentarlo | — |
| 6.5 | Identidad digital: Entity Home, consolidación y desambiguación de marca | 40 min (T 25 / P 15) | Experto | Entity Home; consolidación de entidades corporativas; fuentes externas de corroboración; consistencia | — |
| 6.6 | Entidades de autor y de organización | 25 min (T 15 / P 10) | Avanzado | Autoría verificable; perfiles; relaciones Person-Organization | — |
| 6.7 | Topic clusters, autoridad temática y coocurrencia | 35 min (T 20 / P 15) | Avanzado | Clusters; cobertura; coocurrencia de entidades; límites del concepto de autoridad temática | — |
| 6.8 | Taller: mapa de entidades de una empresa y traslado a la arquitectura | 50 min (T 10 / P 40) | Experto | Metodología paso a paso; caso de fabricante industrial; de mapa a arquitectura, enlazado y datos estructurados | Visualizador interactivo de grafo de entidades |

**Evaluación del módulo M06:** 30 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 7. Datos estructurados

**Objetivo del módulo:** Implementar grafos de datos estructurados correctos y distinguir validez sintáctica, elegibilidad para resultados enriquecidos y posibles beneficios semánticos.

**Carga:** 6,1 h (teoría 3,0 h · práctica 2,6 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 7.1 | Schema.org y formatos: JSON-LD, Microdata y RDFa | 35 min (T 25 / P 10) | Avanzado | Vocabulario Schema.org; formatos; por qué JSON-LD es el recomendado por Google | — |
| 7.2 | Grafos de datos estructurados: @id, @graph, sameAs, mainEntity y mainEntityOfPage | 45 min (T 25 / P 20) | Experto | Nodos y referencias; consolidación de entidades en el grafo; errores de referencias | Visor de grafo JSON-LD |
| 7.3 | Tipos corporativos: Organization, LocalBusiness, ProfessionalService, Person, WebSite y WebPage | 40 min (T 20 / P 20) | Avanzado | Incluye AboutPage y ContactPage; propiedades recomendadas; ejemplos completos | — |
| 7.4 | Tipos de contenido: Article, BlogPosting, FAQPage, BreadcrumbList e ItemList | 35 min (T 20 / P 15) | Avanzado | Requisitos actuales de Google; cambios en la visibilidad de FAQ rich results; ejemplos | — |
| 7.5 | Tipos comerciales: Product, Offer, Service, Review, AggregateRating y SoftwareApplication | 45 min (T 25 / P 20) | Avanzado | Product snippets y merchant listings; reseñas autoatribuidas; ejemplos | — |
| 7.6 | Validación: válido, elegible y beneficioso no son lo mismo | 35 min (T 20 / P 15) | Avanzado | Schema Markup Validator frente a Rich Results Test; informes de Search Console; errores habituales | Validador sintáctico local de JSON-LD |
| 7.7 | Implementación en WordPress y comercio electrónico | 35 min (T 20 / P 15) | Avanzado | Plugins SEO (Yoast, Rank Math); WooCommerce; PrestaShop; Shopify; conflictos y duplicidades | — |
| 7.8 | Relación real entre datos estructurados y GEO | 30 min (T 20 / P 10) | Experto | Qué dice la documentación oficial; qué está demostrado; hipótesis razonables; cómo experimentar | — |
| 7.9 | Laboratorio: generador de JSON-LD | 35 min (T 5 / P 30) | Avanzado | Construcción guiada de grafos para organización, servicio, producto y artículo | Generador interactivo de JSON-LD (local) |

**Evaluación del módulo M07:** 30 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 8. Investigación de prompts

**Objetivo del módulo:** Construir universos de prompts representativos y priorizarlos por relevancia comercial, no por volúmenes supuestos.

**Carga:** 5,0 h (teoría 2,3 h · práctica 2,2 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 8.1 | Keyword research frente a prompt research | 30 min (T 20 / P 10) | Intermedio | Diferencias de longitud, intención y contexto; por qué no existe un volumen de prompts fiable y público | — |
| 8.2 | Tipología de intenciones conversacionales | 40 min (T 25 / P 15) | Avanzado | Descubrimiento, comparativa, recomendación, transaccional, validación, marca, local y consultas complejas | Clasificador de intenciones (ejercicio) |
| 8.3 | Jobs to Be Done y customer journey como generadores de prompts | 35 min (T 20 / P 15) | Avanzado | JTBD; etapas del journey; roles en compras B2B | — |
| 8.4 | Universos de prompts: construcción y agrupación temática | 45 min (T 20 / P 25) | Avanzado | Fuentes de entrada (GSC, ventas, soporte, foros); plantillas; agrupación por tema e intención | Constructor de universo de prompts |
| 8.5 | Priorización comercial y limitaciones de los datos de volumen | 40 min (T 20 / P 20) | Avanzado | Matriz valor comercial × probabilidad de influencia × esfuerzo; por qué los volúmenes estimados de herramientas son proxies | Matriz de priorización interactiva |
| 8.6 | Muestreo representativo y diseño de baterías de prompts | 45 min (T 25 / P 20) | Experto | Población y muestra; estratificación; formulaciones variantes; tamaño de batería | — |
| 8.7 | Universos de ejemplo por sector | 35 min (T 10 / P 25) | Avanzado | Industrial, e-commerce, clínica, despacho profesional, SaaS, negocio local | Biblioteca de universos de ejemplo |

**Evaluación del módulo M08:** 30 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 9. Estrategia de contenidos GEO

**Objetivo del módulo:** Diseñar y optimizar contenidos que sean recuperables, citables y útiles, separando prácticas SEO consolidadas de hipótesis GEO.

**Carga:** 6,4 h (teoría 3,3 h · práctica 2,6 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 9.1 | Cómo se recuperan fragmentos: answer-first y contenidos autocontenidos | 40 min (T 25 / P 15) | Avanzado | Implicaciones del passage retrieval para la redacción; respuestas directas; secciones autocontenidas | — |
| 9.2 | Claridad, precisión, jerarquía semántica y formatos | 35 min (T 20 / P 15) | Avanzado | Definiciones, listas, tablas y preguntas frecuentes; cuándo usarlos y cuándo no | — |
| 9.3 | Datos cuantitativos, estadísticas, citas y fuentes primarias | 40 min (T 25 / P 15) | Avanzado | Resultados del estudio GEO y su alcance; referencias; fuentes primarias; trazabilidad | — |
| 9.4 | Information gain, experiencia de primera mano y estudios propios | 35 min (T 20 / P 15) | Avanzado | Aportación original; estudios propios con metodología; experiencia demostrable | — |
| 9.5 | Cobertura temática, content gaps y actualización | 35 min (T 20 / P 15) | Avanzado | Análisis de gaps; mantenimiento; fechas visibles y cambios reales | — |
| 9.6 | Autoría, transparencia y contenidos generados con IA | 30 min (T 20 / P 10) | Avanzado | Políticas de Google sobre IA y scaled content abuse; supervisión editorial; riesgos | — |
| 9.7 | Tipologías: servicios, fichas de producto, categorías, comparativas, guías de compra y casos de éxito | 45 min (T 25 / P 20) | Avanzado | Estructuras recomendadas por tipología; elementos de evidencia | — |
| 9.8 | Contenidos multilingües | 25 min (T 15 / P 10) | Avanzado | Traducción frente a localización; coherencia de entidades entre idiomas | — |
| 9.9 | Optimización de contenidos existentes: antes y después | 40 min (T 10 / P 30) | Avanzado | Proceso de revisión; ejemplos completos antes/después con justificación por cambio | Comparador antes/después anotado |
| 9.10 | Sobreoptimización y nivel de evidencia de cada mejora | 30 min (T 20 / P 10) | Experto | Riesgos; tabla SEO consolidado / GEO con evidencia / hipótesis / especulación | — |

**Evaluación del módulo M09:** 30 min. Ver especificación común en la sección «Sistema de evaluación».


## B3 — ESTRATEGIA Y APLICACIÓN SECTORIAL

### Módulo 10. Autoridad y reputación digital

**Objetivo del módulo:** Construir autoridad demostrable y presencia editorial legítima en las fuentes que los motores consultan.

**Carga:** 5,0 h (teoría 2,6 h · práctica 1,9 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 10.1 | E-E-A-T: qué es y qué no es | 35 min (T 25 / P 10) | Avanzado | Search Quality Rater Guidelines; E-E-A-T no es un factor de ranking único; cómo se traduce en señales | — |
| 10.2 | Autoridad temática, autoridad de marca y métricas de terceros | 30 min (T 20 / P 10) | Avanzado | DR, DA, Authority Score como métricas propietarias; autoridad demostrable | — |
| 10.3 | Enlaces, brand mentions y menciones sin enlace | 35 min (T 25 / P 10) | Experto | Evidencia disponible sobre enlaces y menciones; hipótesis; cómo medirlo | — |
| 10.4 | Corroboración y fuentes externas: earned media, directorios, asociaciones y medios | 35 min (T 20 / P 15) | Avanzado | Evidencia empírica sobre preferencia por earned media (Chen et al., 2025); directorios generales y especializados; publicaciones sectoriales | — |
| 10.5 | Reseñas, foros, comunidades, Reddit, YouTube y LinkedIn | 35 min (T 20 / P 15) | Avanzado | Participación legítima; políticas de cada plataforma; riesgos de manipulación | — |
| 10.6 | Wikipedia y Wikidata en una estrategia de autoridad | 25 min (T 15 / P 10) | Avanzado | Límites éticos y normativos; conflicto de interés; alternativas | — |
| 10.7 | Consistencia corporativa y análisis de fuentes externas de competidores | 35 min (T 15 / P 20) | Avanzado | Auditoría de consistencia; análisis de dónde se menciona a la competencia | — |
| 10.8 | Metodología GEO off-page completa | 40 min (T 15 / P 25) | Experto | Identificación, priorización y obtención de presencia en fuentes externas; seguimiento | Plantilla de plan off-page |

**Evaluación del módulo M10:** 30 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 11. GEO local

**Objetivo del módulo:** Aplicar SEO local y gestión de entidades geográficas a las recomendaciones locales de los motores generativos.

**Carga:** 4,0 h (teoría 1,8 h · práctica 1,8 h · evaluación 0,4 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 11.1 | SEO local aplicado a motores generativos | 30 min (T 20 / P 10) | Avanzado | Relevancia, distancia y prominencia; consultas de proximidad en asistentes | — |
| 11.2 | Perfiles: Google Business Profile, Bing Places, Apple Business Connect y directorios | 40 min (T 25 / P 15) | Avanzado | Configuración; categorías; consistencia; fuentes de datos locales de cada plataforma cuando estén documentadas | — |
| 11.3 | NAP, entidades geográficas, LocalBusiness, páginas de ubicación y áreas de servicio | 45 min (T 25 / P 20) | Avanzado | Empresas con múltiples ubicaciones; service area businesses; marcado | — |
| 11.4 | Reseñas, reputación y personalización geográfica | 35 min (T 20 / P 15) | Avanzado | Gestión de reseñas conforme a políticas; personalización por ubicación | — |
| 11.5 | Medición de visibilidad local en motores generativos | 30 min (T 15 / P 15) | Experto | Control de ubicación en pruebas; muestreo por zona | — |
| 11.6 | Casos prácticos: clínica, despacho de abogados, restaurante y empresa de servicios | 35 min (T 5 / P 30) | Avanzado | Cuatro casos hipotéticos identificados como tales | — |

**Evaluación del módulo M11:** 24 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 12. GEO para comercio electrónico

**Objetivo del módulo:** Preparar catálogos y tiendas para el descubrimiento conversacional de productos y diferenciar lo disponible de lo experimental.

**Carga:** 4,6 h (teoría 2,3 h · práctica 1,8 h · evaluación 0,4 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 12.1 | Descubrimiento de productos y búsquedas transaccionales conversacionales | 30 min (T 20 / P 10) | Avanzado | Recomendaciones comerciales; comparativas de compra; experiencias de compra en asistentes | — |
| 12.2 | Datos de producto: Product, Offer, GTIN, MPN, SKU, atributos y variantes | 45 min (T 25 / P 20) | Avanzado | Identificadores; ProductGroup y variantes; calidad de atributos | — |
| 12.3 | Google Merchant Center, feeds, precios, disponibilidad y políticas | 40 min (T 25 / P 15) | Avanzado | Feeds; listados gratuitos; políticas de envío y devolución; consistencia feed–web | — |
| 12.4 | Reseñas, reputación del vendedor, guías de compra y categorías | 35 min (T 20 / P 15) | Avanzado | Señales de reputación; contenido de categoría útil | — |
| 12.5 | Agentic commerce: agentes de compra y protocolos emergentes | 35 min (T 25 / P 10) | Experto | Estado de los protocolos de comercio agéntico; clasificación disponible / experimental / futuro con fecha de verificación | — |
| 12.6 | Implementación en WooCommerce, PrestaShop y Shopify | 35 min (T 10 / P 25) | Avanzado | Configuraciones, plugins/apps y problemas típicos por plataforma | — |
| 12.7 | Medición de conversiones | 30 min (T 15 / P 15) | Avanzado | Atribución de tráfico IA; conversiones asistidas; límites | — |

**Evaluación del módulo M12:** 24 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 13. GEO para empresas B2B e industriales

**Objetivo del módulo:** Diseñar estrategias GEO para fabricantes, distribuidores y servicios industriales con ciclos de venta largos.

**Carga:** 6,1 h (teoría 2,8 h · práctica 2,8 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 13.1 | Particularidades B2B: ciclos largos, comité de compra y búsquedas técnicas | 35 min (T 25 / P 10) | Avanzado | Roles de compra; investigación técnica; consultas sobre proveedores | — |
| 13.2 | Consultas sobre fabricantes, proveedores y recomendaciones industriales | 40 min (T 20 / P 20) | Experto | Universo de prompts industrial; recomendación de proveedores; búsqueda de capacidades | — |
| 13.3 | Documentación técnica: fichas, especificaciones, certificaciones, normativas, capacidades y catálogos PDF | 50 min (T 30 / P 20) | Experto | Accesibilidad de PDFs; HTML frente a PDF; normativas (ISO, EN, UNE); capacidades productivas | — |
| 13.4 | Contenidos para ingenieros y para responsables de compras; sectores de aplicación y comparativas | 40 min (T 20 / P 20) | Avanzado | Arquitectura de contenidos por rol; páginas de aplicación; comparativas de soluciones | — |
| 13.5 | Casos de éxito y autoridad en nichos especializados | 30 min (T 15 / P 15) | Avanzado | Casos verificables; publicaciones sectoriales; ferias y asociaciones | — |
| 13.6 | Mercados internacionales y estrategias multilingües | 35 min (T 20 / P 15) | Avanzado | Priorización de mercados; idioma; entidades locales | — |
| 13.7 | Captación de leads y medición comercial | 35 min (T 20 / P 15) | Avanzado | Integración con CRM; preguntas de origen en formularios; atribución en ciclos largos | — |
| 13.8 | Estrategias para fabricantes, distribuidores y servicios industriales | 35 min (T 15 / P 20) | Experto | Diferencias estratégicas por modelo de negocio | — |
| 13.9 | Casos: empresas industriales españolas con distinta madurez digital | 35 min (T 5 / P 30) | Experto | Tres perfiles hipotéticos claramente identificados (madurez baja, media y alta) | — |

**Evaluación del módulo M13:** 30 min. Ver especificación común en la sección «Sistema de evaluación».


## B4 — MEDICIÓN E INVESTIGACIÓN

### Módulo 14. Análisis de competencia GEO

**Objetivo del módulo:** Identificar competidores y fuentes que ocupan las respuestas, y detectar oportunidades sin confundir correlación con causalidad.

**Carga:** 3,1 h (teoría 1,3 h · práctica 1,4 h · evaluación 0,4 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 14.1 | Competidores GEO frente a competidores SEO | 35 min (T 20 / P 15) | Avanzado | Competidores comerciales; fuentes informativas; intermediarios y agregadores | — |
| 14.2 | Análisis de menciones, citaciones y recomendaciones | 40 min (T 20 / P 20) | Avanzado | Codificación de respuestas; unidades de análisis; registro | — |
| 14.3 | Dominios y URLs citados, fuentes externas, cobertura temática, entidades y reputación | 40 min (T 20 / P 20) | Experto | Análisis de fuentes; patrones; tipos de fuente | — |
| 14.4 | Matrices competitivas, oportunidades y priorización | 50 min (T 20 / P 30) | Experto | Matrices; detección de oportunidades; correlación frente a causalidad | Matriz competitiva con datos de ejemplo |

**Evaluación del módulo M14:** 24 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 15. Medición y analítica GEO

**Objetivo del módulo:** Medir visibilidad y tráfico procedente de IA con métricas definidas, muestreo adecuado y honestidad sobre sus límites.

**Carga:** 5,8 h (teoría 3,0 h · práctica 2,3 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 15.1 | Marco de métricas: AI Visibility, Mention Rate, Citation Rate, Recommendation Rate y Share of Voice | 45 min (T 30 / P 15) | Experto | Definición, fórmula, fuente, limitaciones, frecuencia, interpretación y utilidad comercial de cada métrica | Calculadora de métricas GEO |
| 15.2 | Presencia por plataforma, intención y temática; orden, sentimiento y precisión | 40 min (T 25 / P 15) | Experto | Cobertura de prompts; orden de aparición; sentimiento; precisión de la información; dominios y URLs citados | — |
| 15.3 | Variabilidad y muestreo: repeticiones, tamaño de muestra e intervalos | 55 min (T 30 / P 25) | Experto | Proporciones e intervalos de confianza (Wilson); cuántas repeticiones; comparar periodos | Calculadora de tamaño de muestra e intervalos |
| 15.4 | Variables de contexto y sesgos | 35 min (T 25 / P 10) | Experto | Ubicación, idioma, personalización, sesiones nuevas, versiones de modelo, fecha, búsqueda web activada, diferencias API/interfaz | — |
| 15.5 | Tráfico procedente de IA en GA4 | 45 min (T 20 / P 25) | Avanzado | Referral; segmentos; agrupaciones de canales personalizadas; expresiones regulares; tráfico no atribuido | Probador de regex de referrers |
| 15.6 | Search Console y análisis de logs para medición | 35 min (T 20 / P 15) | Avanzado | Informes de IA generativa en Search Console; logs como señal de recuperación | — |
| 15.7 | Herramientas de seguimiento: Ahrefs Brand Radar y alternativas | 30 min (T 20 / P 10) | Avanzado | Metodologías de herramientas; métricas propietarias frente a estándares; criterios de selección | — |
| 15.8 | Dashboards en Looker Studio y reporting | 35 min (T 10 / P 25) | Avanzado | Diseño de dashboard; estructura de informe; comunicar incertidumbre | Maqueta de dashboard con Chart.js y datos de ejemplo |

**Evaluación del módulo M15:** 30 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 16. Automatización, APIs y MCP

**Objetivo del módulo:** Diseñar sistemas de automatización y monitorización GEO con código y arquitecturas reales, sin integrar servicios externos en la plataforma.

**Carga:** 4,7 h (teoría 2,4 h · práctica 1,9 h · evaluación 0,4 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 16.1 | Arquitecturas de automatización GEO | 35 min (T 25 / P 10) | Avanzado | Componentes: entrada, ejecución, extracción, clasificación, almacenamiento, informe | Diagrama de arquitectura |
| 16.2 | APIs de modelos de lenguaje y de búsqueda | 40 min (T 25 / P 15) | Experto | Funcionamiento; parámetros; herramientas de búsqueda web en APIs; costes y límites; diferencias con la interfaz pública | — |
| 16.3 | APIs de herramientas SEO y analítica | 35 min (T 20 / P 15) | Avanzado | Search Console API; GA4 Data API; Ahrefs; Semrush; WordPress REST API | — |
| 16.4 | Model Context Protocol y agentes | 40 min (T 25 / P 15) | Experto | Arquitectura cliente-servidor de MCP; herramientas y recursos; agentes; riesgos | — |
| 16.5 | Pipeline de monitorización: extracción de menciones y citaciones y clasificación | 45 min (T 15 / P 30) | Experto | Código Python con respuestas de ejemplo locales; extracción; clasificación; JSON | — |
| 16.6 | Almacenamiento, comparación histórica e informes; n8n y Make | 35 min (T 15 / P 20) | Avanzado | Esquemas de datos; series temporales; flujos en n8n y Make | — |
| 16.7 | Seguridad, protección de datos y prompt injection | 30 min (T 20 / P 10) | Experto | RGPD; claves de API; datos de clientes; inyección de instrucciones | — |

**Evaluación del módulo M16:** 24 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 17. Investigación científica y experimentación

**Objetivo del módulo:** Leer críticamente investigaciones y diseñar experimentos reproducibles que distingan resultados interesantes de resultados sólidos.

**Carga:** 4,9 h (teoría 2,2 h · práctica 2,2 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 17.1 | Lectura crítica de la investigación sobre GEO | 45 min (T 30 / P 15) | Experto | Estudio GEO original; estudios posteriores (p. ej. Chen et al., 2025); estudios de proveedores; cómo evaluar metodología | — |
| 17.2 | Diseño experimental: hipótesis, variables y grupos de control | 45 min (T 25 / P 20) | Experto | Hipótesis falsables; variables independientes y dependientes; control; aleatorización | — |
| 17.3 | Estadística aplicada: tamaño de muestra, significación y repetibilidad | 55 min (T 30 / P 25) | Experto | Pruebas de proporciones; p-valores e intervalos; potencia; comparaciones múltiples | Analizador de datos de ejemplo |
| 17.4 | Sesgos, factores de confusión, correlación y causalidad; límites de los benchmarks | 40 min (T 25 / P 15) | Experto | Confusión; sesgo de selección; estacionalidad; actualizaciones de modelos; validez externa | — |
| 17.5 | Catálogo de experimentos GEO | 45 min (T 15 / P 30) | Experto | Experimentos sobre contenidos, citas, estadísticas, Schema, menciones externas y recuperación | — |
| 17.6 | Laboratorio: diseñador de experimentos | 35 min (T 5 / P 30) | Experto | Diseño completo de un experimento y análisis con datos de ejemplo | Diseñador interactivo de experimentos |

**Evaluación del módulo M17:** 30 min. Ver especificación común en la sección «Sistema de evaluación».


## B5 — APLICACIÓN PROFESIONAL

### Módulo 18. Auditoría GEO profesional

**Objetivo del módulo:** Ejecutar una auditoría GEO completa y reutilizable con hallazgos trazables y priorizados.

**Carga:** 5,5 h (teoría 2,0 h · práctica 3,0 h · evaluación 0,5 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 18.1 | Metodología y fases; análisis del negocio, objetivos y público | 40 min (T 25 / P 15) | Avanzado | Fases de la auditoría; entrevista de descubrimiento; objetivos comerciales | — |
| 18.2 | Universo de prompts, visibilidad inicial y análisis de plataformas | 40 min (T 15 / P 25) | Experto | Línea base; protocolo de muestreo; competidores y fuentes citadas | — |
| 18.3 | SEO técnico y accesibilidad para crawlers | 40 min (T 15 / P 25) | Experto | Aplicación del checklist del módulo 5 | — |
| 18.4 | Contenidos, semántica, entidades y datos estructurados | 40 min (T 15 / P 25) | Experto | Aplicación de los módulos 6, 7 y 9 | — |
| 18.5 | Autoridad externa, reputación, presencia local y analítica | 35 min (T 15 / P 20) | Experto | Aplicación de los módulos 10, 11 y 15 | — |
| 18.6 | Registro de hallazgos: confirmados, oportunidades e hipótesis | 35 min (T 15 / P 20) | Experto | Ficha de hallazgo (problema, evidencia, URL, impacto SEO/GEO/comercial, confianza, solución, prioridad, esfuerzo, responsable, validación) | Plantilla de hallazgos |
| 18.7 | Priorización, roadmap, KPIs y validación | 35 min (T 15 / P 20) | Experto | Modelos de priorización; roadmap; KPIs; validación | — |
| 18.8 | Auditoría de ejemplo completa | 35 min (T 5 / P 30) | Experto | Auditoría de una empresa ficticia claramente identificada como tal | — |

**Evaluación del módulo M18:** 30 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 19. Comercialización de servicios GEO

**Objetivo del módulo:** Definir, presupuestar y vender servicios GEO con expectativas realistas.

**Carga:** 3,4 h (teoría 1,6 h · práctica 1,5 h · evaluación 0,3 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 19.1 | Definición del servicio, alcance e integración con SEO | 30 min (T 20 / P 10) | Avanzado | Qué incluye y qué no; dependencia del SEO | — |
| 19.2 | Tres modalidades: auditoría inicial, servicio recurrente y SEO+GEO avanzado | 35 min (T 20 / P 15) | Avanzado | Alcance, entregables y periodicidad de cada modalidad | — |
| 19.3 | Estimación de horas, costes y presupuestos orientativos | 35 min (T 15 / P 20) | Avanzado | Modelo de estimación; ejemplos orientativos identificados como ejemplos | Calculadora de estimación de horas |
| 19.4 | Equipo, procesos internos, documentación y entregables | 25 min (T 15 / P 10) | Avanzado | Roles; responsabilidades; plantillas | — |
| 19.5 | Propuesta comercial, argumentación, cliente adecuado y riesgos | 35 min (T 15 / P 20) | Avanzado | Argumentación honesta; gestión de expectativas; señales de cliente no adecuado; riesgos comerciales | — |
| 19.6 | Reporting y retorno | 25 min (T 10 / P 15) | Avanzado | Informes para dirección; retorno esperado y su incertidumbre | — |

**Evaluación del módulo M19:** 18 min. Ver especificación común en la sección «Sistema de evaluación».

### Módulo 20. Proyecto final

**Objetivo del módulo:** Aplicar la metodología completa a una empresa real y obtener una metodología reutilizable.

**Carga:** 10,0 h (teoría 0,4 h · práctica 9,6 h · evaluación 0,0 h)

| Lección | Título | Duración | Nivel | Contenidos clave | Componente interactivo |
|---|---|---|---|---|---|
| 20.1 | Brief del proyecto, elección de empresa y reglas de trabajo | 25 min (T 15 / P 10) | Experto | Criterios de elección; uso de datos públicos; ética | — |
| 20.2 | Fase 1: diagnóstico, investigación de prompts y benchmark competitivo | 2 h 00 min (T 0 / P 120) | Experto | — | — |
| 20.3 | Fase 2: auditoría técnica, análisis semántico, entidades y datos estructurados | 2 h 00 min (T 0 / P 120) | Experto | — | — |
| 20.4 | Fase 3: optimización de contenidos y estrategia de autoridad | 1 h 35 min (T 0 / P 95) | Experto | — | — |
| 20.5 | Fase 4: medición, dashboard, automatización y experimentos | 1 h 35 min (T 0 / P 95) | Experto | — | — |
| 20.6 | Fase 5: roadmap 30/60/90/180, recursos y presentación ejecutiva | 1 h 35 min (T 0 / P 95) | Experto | — | — |
| 20.7 | Rúbrica de evaluación y solución orientativa | 50 min (T 10 / P 40) | Experto | Autoevaluación con rúbrica detallada y comparación con solución orientativa | Rúbrica interactiva de autoevaluación |

---

## 8. Sistema de evaluación

### 8.1 Evaluaciones de módulo (M01–M19)

| Parámetro | Especificación |
|---|---|
| Número de preguntas | 12–20 por módulo |
| Tipos combinados | Respuesta única · respuesta múltiple · verdadero/falso justificado · asociación de conceptos · ordenación de procesos · interpretación de datos · identificación de errores (código, robots.txt, JSON-LD, informes) · casos prácticos · preguntas abiertas |
| Distribución mínima | ≥ 40 % de preguntas situacionales (cliente, auditoría, datos) · ≤ 20 % de preguntas de definición · ≥ 1 interpretación de datos · ≥ 1 identificación de errores · ≥ 1 pregunta abierta |
| Retroalimentación | Explicación detallada de la respuesta correcta y de por qué cada alternativa es incorrecta, con enlace a la lección |
| Preguntas abiertas | No se autocorrigen. Se muestra una respuesta modelo y una lista de comprobación para autoevaluarse. La plataforma no finge calificarlas |
| Repetición | Ilimitada. Orden de preguntas y opciones aleatorio en cada intento |
| Persistencia | Ninguna. El resultado se muestra al terminar y se pierde al recargar o salir |
| Umbral orientativo | 70 % en preguntas autocorregibles (solo informativo) |

### 8.2 Evaluaciones acumulativas

Una por bloque B1–B4 (≈ 30 min, 15–20 preguntas), con preguntas que integran varios módulos (p. ej. «un cliente industrial bloquea Claude-SearchBot en su WAF y pide más visibilidad en Claude: diagnostica»).

### 8.3 Examen final

≈ 2 h, 40–50 preguntas de todos los bloques y 2 casos integrados con datos (informe de visibilidad + logs + JSON-LD con errores).

### 8.4 Proyecto final (M20)

Sobre una **empresa real elegida por el alumno** (puede ser un cliente propio, usando solo información pública o con autorización). Evaluación mediante **rúbrica detallada de autoevaluación** (criterios por entregable, cuatro niveles de desempeño) y **solución orientativa** desarrollada sobre una empresa **ficticia claramente identificada como tal**, para no publicar una auditoría de una empresa real sin su consentimiento.

Entregables: diagnóstico inicial · investigación de prompts · benchmark competitivo · auditoría técnica · análisis semántico · estrategia de entidades · optimización de contenidos · estrategia de autoridad · propuesta de datos estructurados · sistema de medición · dashboard · plan de automatización · roadmap 30/60/90/180 días · presentación ejecutiva · estimación de recursos · diseño de experimentos · plan de seguimiento.

---

## 9. Análisis crítico transversal de afirmaciones

Cada afirmación se analiza en profundidad en la lección indicada y se recupera en las evaluaciones. La valoración inicial se basa en las fuentes verificadas en `SOURCES.md` y se revisará al redactar cada lección.

| # | Afirmación | Lección principal | Evidencia disponible (valoración inicial) | Nivel de la afirmación | Cómo comprobarla experimentalmente |
|---|---|---|---|---|---|
| 1 | «llms.txt mejora automáticamente la visibilidad» | 5.11 | Google documenta que Google Search no necesita ni usa llms.txt (A). Estudio de Ahrefs (jun. 2026, proveedor comercial): el 97 % de los llms.txt detectados no recibió ninguna petición en mayo de 2026 (B, con limitación de muestra sesgada a clientes de la herramienta) | D | Logs: peticiones de agentes de IA verificados a /llms.txt. Diseño con dominios de prueba y control, midiendo citaciones antes/después con muestreo repetido |
| 2 | «Schema garantiza aparecer en ChatGPT» | 7.8 | Google indica que no hace falta schema especial para sus funciones de IA (A). No hay documentación de OpenAI que vincule schema con la inclusión en ChatGPT search (verificar al redactar) | D | Pares de páginas equivalentes con y sin marcado; muestreo repetido de prompts; comparación de tasas de citación |
| 3 | «Las FAQs garantizan citaciones» | 9.2 | Ninguna garantía documentada. Formatos pregunta-respuesta coherentes con la recuperación de pasajes (C) | D (garantía) / C (posible ayuda) | Experimento A/B entre páginas con bloque FAQ y sin él, con contenido informativo equivalente |
| 4 | «Los backlinks ya no importan» | 10.3 | Las funciones de IA de Google requieren páginas indexadas y elegibles en Search (A), cuyos sistemas de ranking siguen usando enlaces (verificar cita exacta en documentación de Google). Sin evidencia de su desaparición | D | Análisis correlacional de perfiles de enlaces de dominios citados (sin inferir causalidad) + seguimiento longitudinal |
| 5 | «El SEO está muerto» | 1.6 | Requisito oficial: indexación y elegibilidad en Search para AI Overviews/AI Mode (A). Recuperación basada en índices de búsqueda en otras plataformas (A/B según plataforma) | D | Comparar visibilidad GEO de URLs indexadas frente a no indexadas |
| 6 | «Los LLMs prefieren siempre contenidos cortos» | 9.1 | No se ha localizado evidencia que lo respalde. El chunking opera sobre fragmentos independientemente de la longitud total del documento (C) | D | Variantes de longitud con la misma información; medir selección de pasajes en un pipeline RAG controlado y en motores comerciales |
| 7 | «Wikipedia garantiza recomendaciones» | 10.6 | Wikipedia figura en corpus de entrenamiento documentados de varios modelos (A para modelos concretos, verificar por modelo). No existe garantía de recomendación | D | Comparación de marcas con y sin artículo (estudio observacional, con control de tamaño de marca) |
| 8 | «Permitir todos los bots mejora el posicionamiento» | 5.9 | Los proveedores documentan funciones distintas por bot: entrenamiento (GPTBot, ClaudeBot), búsqueda (OAI-SearchBot, Claude-SearchBot, PerplexityBot) y peticiones de usuario (ChatGPT-User, Claude-User, Perplexity-User) (A). Permitir bots de entrenamiento no consta como requisito para aparecer en búsqueda | D | Bloqueo selectivo por tipo de bot en secciones de prueba y seguimiento de citaciones y logs |
| 9 | «Publicar muchos contenidos con IA genera autoridad» | 9.6 | Las políticas de spam de Google sancionan el scaled content abuse con independencia de cómo se genere (A). Google advierte contra crear páginas para variaciones de fan-out (A) | D | No se recomienda experimentar en webs de clientes. Revisión de casos documentados |
| 10 | «MCP mejora automáticamente el GEO» | 5.12 / 16.4 | MCP es un protocolo para conectar aplicaciones de IA con herramientas y datos (A). No hay documentación que lo vincule con la visibilidad en motores generativos | D | Distinguir canales: un servidor MCP solo se usa si un cliente lo conecta. Medición de uso real del servidor |
| 11 | «Las menciones sin enlace siempre tienen más valor» | 10.3 | Evidencia empírica de preferencia por earned media en algunos motores (Chen et al., 2025, B), sin comparación directa mención frente a enlace | D | Estudio observacional de fuentes citadas codificando presencia de enlace; imposible aislar causalidad sin control |
| 12 | «El Domain Rating es un factor directo de los LLMs» | 10.2 | DR es una métrica propietaria de Ahrefs (A: definición del proveedor). Ningún proveedor de LLM documenta su uso | D | Solo correlación: DR de dominios citados frente a no citados, controlando confusores |
| 13 | «Aparecer citado implica recibir tráfico» | 15.5 | Citación y clic son eventos distintos; Search Console ofrece datos de impresiones/clics en funciones de IA (A). El volumen de clics depende de interfaz e intención | D | Cruzar presencia en citaciones con referral en GA4 y datos de Search Console |
| 14 | «Una única consulta permite medir la visibilidad GEO» | 15.3 | La generación es estocástica (A, mecanismo documentado). El propio estudio GEO muestreó 5 respuestas por consulta con temperatura 0,7 (B) | D | Repetir la misma consulta N veces y calcular intervalos de confianza de la tasa de aparición |
| 15 | «Los resultados de una API representan exactamente la experiencia del usuario» | 15.4 / 16.2 | Las interfaces públicas añaden instrucciones de sistema, herramientas de búsqueda, personalización y ubicación que la API puede no replicar (A/B según proveedor; verificar documentación de cada API) | D | Ejecutar el mismo conjunto de prompts por API e interfaz en condiciones controladas y comparar menciones y fuentes |

---

## 10. Recursos educativos adicionales

| Recurso | Contenido | Módulos de origen | Formato |
|---|---|---|---|
| Glosario técnico | Todos los conceptos fundamentales con definición, lección de origen y nivel | Todos | Página con buscador local |
| Biblioteca de fuentes | `SOURCES.md` navegable con filtros por tipo, organización y nivel de evidencia | Todos | Página + JSON |
| Checklists descargables | Técnico GEO, entidades, datos estructurados, contenidos, off-page, local, e-commerce, B2B, medición | M05–M15 | Markdown / impresión desde navegador |
| Plantillas de auditoría | Ficha de hallazgo, informe, matriz de priorización | M18 | CSV / Markdown |
| Plantillas de prompt research | Universo de prompts, matriz de priorización, batería de muestreo | M08 | CSV |
| Plantillas de análisis competitivo | Registro de respuestas, matriz de fuentes citadas | M14 | CSV |
| Plantillas de reporting | Informe mensual, estructura de dashboard | M15 | Markdown / CSV |
| Ejemplos de robots.txt | Políticas por objetivo (permitir búsqueda y bloquear entrenamiento, etc.) | M05 | Texto |
| Ejemplos de JSON-LD | Organización, servicio, producto, artículo, local, grafo completo | M07 | JSON |
| Ejemplos de mapas de entidades | Fabricante industrial, clínica, e-commerce | M06 | JSON + visualizador |
| Ejemplos de estrategias de contenidos | Por tipología y sector | M09, M13 | Markdown |
| Casos prácticos | Todos los casos del programa, etiquetados real / hipotético | Todos | Página índice |
| Exámenes por módulo | 19 evaluaciones | M01–M19 | Interactivo |
| Evaluaciones acumulativas | 4 | B1–B4 | Interactivo |
| Examen final | 1 | Todos | Interactivo |
| Plantillas de propuestas comerciales | Tres modalidades de servicio, con presupuestos marcados como ejemplos | M19 | Markdown |
| Roadmaps de implementación | 30/60/90/180 días por tipo de cliente | M18–M20 | Markdown / tabla |

Las descargas se generan como archivos estáticos incluidos en el proyecto (sin servicios externos).

---

## 11. Componentes interactivos previstos

Todos funcionan en local con JavaScript, sin APIs externas ni IA en tiempo real, y sin guardar datos. Cada simulador muestra un aviso de **simulación educativa** que indica qué es mecanismo documentado y qué es simplificación.

| Componente | Lección | Tipo |
|---|---|---|
| Tokenizador BPE educativo | 2.2 | Simulación |
| Visualizador de embeddings (precalculados) | 2.3 | Visualización con datos estáticos |
| Diagrama de atención | 2.4 | Visualización |
| Simulador de temperatura y muestreo | 2.6 | Simulación |
| Constructor de índice invertido | 3.1 | Simulación |
| Calculadora BM25 | 3.2 | Cálculo real de la fórmula sobre corpus de ejemplo |
| Calculadora de similitud coseno | 3.3 | Cálculo real |
| Fusión híbrida (RRF) | 3.4 | Cálculo real |
| Simulador de chunking | 3.5 | Simulación |
| Transformación de consultas (fan-out) | 3.6 | Simulación basada en reglas |
| Reranking | 3.7 | Simulación |
| Pipeline RAG completo | 3.8 | Simulación de extremo a extremo (respuesta generada por plantillas, no por un LLM) |
| Matriz comparativa de plataformas | 4.9 | Tabla filtrable |
| Comprobador de robots.txt | 5.2 | Implementación del algoritmo de coincidencia (RFC 9309) |
| Generador de políticas para bots de IA | 5.9 | Generador |
| Analizador de logs | 5.10 | Análisis de archivo de ejemplo o pegado por el alumno (en el navegador) |
| Visualizador de grafo de entidades | 6.8 | Visualización editable |
| Generador y validador de JSON-LD | 7.6, 7.9 | Generador + validación sintáctica |
| Constructor de universo de prompts y matriz de priorización | 8.4, 8.5 | Herramienta |
| Calculadora de métricas GEO | 15.1 | Cálculo |
| Calculadora de muestra e intervalos (Wilson) | 15.3 | Cálculo estadístico real |
| Probador de regex para referrers de IA | 15.5 | Herramienta |
| Maqueta de dashboard (Chart.js) | 15.8 | Visualización con datos de ejemplo |
| Diseñador de experimentos y analizador | 17.3, 17.6 | Herramienta + cálculo |
| Calculadora de estimación de horas | 19.3 | Herramienta |
| Rúbrica de autoevaluación | 20.7 | Herramienta |

---

## 12. Convenciones de contenido

- **Casos reales:** solo con fuente pública verificable y fecha. Sin datos internos de clientes.
- **Casos hipotéticos:** nombres ficticios evidentes y etiqueta «Caso hipotético».
- **Presupuestos:** siempre etiquetados como «Ejemplo orientativo», con supuestos explícitos.
- **Plataformas:** cada afirmación sobre una plataforma lleva fuente y fecha de consulta; las funciones se clasifican como *disponible*, *experimental* o *anunciada/futura*.
- **Datos de ejemplo:** todo conjunto de datos de ejercicios se etiqueta como «Datos sintéticos para fines educativos».

---

## 13. Decisiones abiertas

| Tema | Propuesta actual | Pendiente de |
|---|---|---|
| Especificaciones visuales y funcionales | — | Jordi (siguiente entrega) |
| Proyecto final | Empresa real elegida por el alumno; solución orientativa sobre empresa ficticia | Confirmación de Jordi |
| Orden de desarrollo | Empezar por B1 (M01–M03) por ser base del resto | Confirmación de Jordi |
| Lecciones de caducidad alta | Revisión trimestral de M04, 5.9, 5.11, 12.5, 15.7 | Confirmación de Jordi |

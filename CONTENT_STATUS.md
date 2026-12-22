# CONTENT_STATUS.md — Estado de los contenidos

> Planificación de módulos y lecciones de GEOmez Academy y seguimiento de su desarrollo.
> **Última actualización:** 2026-12-22
> **Versión 2.2.0:** el contenido no cambia.
> **Versión 2.1.0:** el contenido no cambia, salvo el nombre de la academia donde aparecía.
> **Versión 2.0.0:** el contenido no cambia respecto a la 1.1.0; se añaden «Sobre mí», «Privacidad» y los identificadores estables de `data/ids.json`.
> **Resumen:** 20 módulos y 158 lecciones. **158 lecciones completas (v1.1.0): los 20 módulos enteros, con examen en los módulos 1 a 19 y rúbrica del proyecto final en el 20.** Evaluaciones globales publicadas: inicial (12 preguntas), acumulativas de los Bloques 1 a 4 (16 preguntas cada una) y examen final (42 preguntas, 2 h). La 3.2 (piloto) sigue pendiente de revisión de Jordi. Las fichas de plataformas del M04 y las lecciones 5.9, 5.11 y 16.2 tienen caducidad alta (revisión trimestral). Las tablas de este archivo se regeneran con `regen.sh`.

## Leyenda de estados

| Estado | Significado |
|---|---|
| Planificada | Definida en `GEO_CURRICULUM.md`; sin contenido |
| En investigación | Fuentes en verificación |
| En redacción | Contenido parcial; no publicable |
| Revisión | Las 26 secciones existen; pendiente de comprobación de fuentes, enlaces y componentes |
| Completa | 26/26 secciones, fuentes verificadas con fecha, componentes probados (ver `TESTING.md`) |

Columnas:
- **Fuentes verificadas:** «Sí» cuando todas las fuentes de la lección tienen URL y fecha de consulta en `SOURCES.md`. La auditoría 1.1.0 volvió a comprobar de forma independiente 124 de las 237; el resto conserva la comprobación hecha al redactar.
- **26 secciones:** número de secciones obligatorias presentes (ver `GEO_CURRICULUM.md` §5).
- **Revisión:** fecha de última revisión del contenido.

Regla: una lección no se marca como «Completa» ni se publica en la navegación como disponible hasta cumplir todos los criterios.

## Orden de desarrollo propuesto

1. Infraestructura de la plataforma + plantilla de lección (tras recibir especificaciones visuales y funcionales).
2. B1: M01 → M02 → M03 → M04 (base conceptual del resto).
3. B2: M05 → M06 → M07 → M08 → M09.
4. B3: M10 → M13 → M11 → M12 (prioridad B2B/industrial por perfil de clientes de la agencia).
5. B4: M15 → M14 → M17 → M16.
6. B5: M18 → M19 → M20.
7. Evaluaciones acumulativas, examen final, glosario y biblioteca de recursos (en paralelo, al cerrar cada bloque).

## Resumen por módulo

| Módulo | Lecciones | Completas | Evaluación | Estado |
|---|---:|---:|---|---|
| M01. Introducción al Generative Engine Optimization | 7 | 7 | Publicada | Completo |
| M02. Funcionamiento de los modelos de lenguaje | 9 | 9 | Publicada | Completo |
| M03. Recuperación de información y RAG | 10 | 10 | Publicada | Completo |
| M04. Ecosistema de motores generativos | 9 | 9 | Publicada | Completo |
| M05. SEO técnico aplicado al GEO | 13 | 13 | Publicada | Completo |
| M06. Entidades y SEO semántico | 8 | 8 | Publicada | Completo |
| M07. Datos estructurados | 9 | 9 | Publicada | Completo |
| M08. Investigación de prompts | 7 | 7 | Publicada | Completo |
| M09. Estrategia de contenidos GEO | 10 | 10 | Publicada | Completo |
| M10. Autoridad y reputación digital | 8 | 8 | Publicada | Completo |
| M11. GEO local | 6 | 6 | Publicada | Completo |
| M12. GEO para comercio electrónico | 7 | 7 | Publicada | Completo |
| M13. GEO para empresas B2B e industriales | 9 | 9 | Publicada | Completo |
| M14. Análisis de competencia GEO | 4 | 4 | Publicada | Completo |
| M15. Medición y analítica GEO | 8 | 8 | Publicada | Completo |
| M16. Automatización, APIs y MCP | 7 | 7 | Publicada | Completo |
| M17. Investigación científica y experimentación | 6 | 6 | Publicada | Completo |
| M18. Auditoría GEO profesional | 8 | 8 | Publicada | Completo |
| M19. Comercialización de servicios GEO | 6 | 6 | Publicada | Completo |
| M20. Proyecto final | 7 | 7 | Rúbrica | Completo |

## Planificación detallada de lecciones

| Código | Lección | Duración | Interactivo | Estado | Fuentes verificadas | 26 secciones | Revisión |
|---|---|---|---|---|---|---|---|
| **M01** | **Introducción al Generative Engine Optimization** | | | | | | |
| 1.1 | Qué es el GEO: definición, origen y terminología | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 1.2 | La investigación original: GEO (Aggarwal et al., KDD 2024) | 1 h 00 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 1.3 | Evolución de los motores: buscadores, motores de respuesta y búsqueda conversacional | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 1.4 | Búsquedas sin clic, comportamiento del consumidor e impacto en el tráfico orgánico | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 1.5 | Descubrimiento de marcas y cambios en el funnel de adquisición | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 1.6 | SEO y GEO: qué cambia y qué sigue siendo válido | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 1.7 | Mercado, oportunidades, limitaciones y falsas promesas | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M01-EV | Evaluación del módulo 1 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M02** | **Funcionamiento de los modelos de lenguaje** | | | | | | |
| 2.1 | IA generativa y modelos de lenguaje | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 2.2 | Tokens y tokenización | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 2.3 | Embeddings, vectores y espacios semánticos | 50 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 2.4 | Arquitectura Transformer y mecanismo de atención | 50 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 2.5 | Preentrenamiento, fine-tuning y postentrenamiento | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 2.6 | Inferencia: decodificación, temperatura y variabilidad | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 2.7 | Ventana de contexto, memoria y contexto conversacional | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 2.8 | Conocimiento paramétrico, información recuperada y alucinaciones | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 2.9 | Entrenamiento frente a indexación: implicaciones para el GEO | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M02-EV | Evaluación del módulo 2 | 36 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M03** | **Recuperación de información y RAG** | | | | | | |
| 3.1 | Fundamentos de Information Retrieval: rastreo, indexación y recuperación | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 3.2 | Búsqueda léxica: TF-IDF y BM25 | 1 h 00 min | Sí | Completa (piloto, pendiente de revisión de Jordi) | Sí | 26/26 | 2026-12-21 |
| 3.3 | Búsqueda semántica: dense retrieval, similitud coseno y vector databases | 55 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 3.4 | Sparse, dense y hybrid search | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 3.5 | Chunking y passage retrieval | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 3.6 | Transformación de consultas: rewriting, decomposition, fan-out y multi-query | 50 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 3.7 | Selección de documentos y reranking | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 3.8 | RAG: construcción del contexto, grounding y generación | 55 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 3.9 | Agentic RAG y búsqueda multi-paso | 30 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 3.10 | Citación, atribución y límites de los sistemas comerciales | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M03-EV | Evaluación del módulo 3 | 42 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M04** | **Ecosistema de motores generativos** | | | | | | |
| 4.1 | Marco de análisis de plataformas | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 4.2 | ChatGPT | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 4.3 | Google AI Overviews y AI Mode | 45 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 4.4 | Gemini | 25 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 4.5 | Claude | 25 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 4.6 | Perplexity | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 4.7 | Microsoft Copilot y Bing | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 4.8 | Grok y otros motores relevantes | 25 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 4.9 | Matriz comparativa y laboratorio de variabilidad | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M04-EV | Evaluación del módulo 4 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M05** | **SEO técnico aplicado al GEO** | | | | | | |
| 5.1 | Arquitectura web, rastreo, profundidad y enlazado interno | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 5.2 | Control de acceso: robots.txt, meta robots, X-Robots-Tag y controles de snippet | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 5.3 | Sitemaps, canonicalización, redirecciones, códigos HTTP y duplicados | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 5.4 | Paginación, navegación facetada y parámetros de URL | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 5.5 | Renderizado JavaScript: SSR, CSR y qué ven los crawlers | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 5.6 | HTML semántico, accesibilidad y jerarquía de encabezados | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 5.7 | SEO internacional: hreflang y webs multilingües | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 5.8 | Infraestructura: CDN, caché, firewalls, WAF y Cloudflare | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 5.9 | Crawlers de IA: entrenamiento, búsqueda y recuperación bajo demanda | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 5.10 | Análisis de logs | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 5.11 | llms.txt y llms-full.txt: especificación y estado real de adopción | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 5.12 | MCP, APIs públicas, feeds y rendimiento web | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 5.13 | Checklist técnico GEO y validación | 30 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M05-EV | Evaluación del módulo 5 | 36 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M06** | **Entidades y SEO semántico** | | | | | | |
| 6.1 | Qué es una entidad: entidades frente a palabras clave | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 6.2 | NER, entity linking y desambiguación | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 6.3 | Knowledge Graphs: tripletas, RDF y ontologías | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 6.4 | Wikidata y Wikipedia | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 6.5 | Identidad digital: Entity Home, consolidación y desambiguación de marca | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 6.6 | Entidades de autor y de organización | 25 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 6.7 | Topic clusters, autoridad temática y coocurrencia | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 6.8 | Taller: mapa de entidades de una empresa y traslado a la arquitectura | 50 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M06-EV | Evaluación del módulo 6 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M07** | **Datos estructurados** | | | | | | |
| 7.1 | Schema.org y formatos: JSON-LD, Microdata y RDFa | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 7.2 | Grafos de datos estructurados: @id, @graph, sameAs, mainEntity y mainEntityOfPage | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 7.3 | Tipos corporativos: Organization, LocalBusiness, ProfessionalService, Person, WebSite y WebPage | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 7.4 | Tipos de contenido: Article, BlogPosting, FAQPage, BreadcrumbList e ItemList | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 7.5 | Tipos comerciales: Product, Offer, Service, Review, AggregateRating y SoftwareApplication | 45 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 7.6 | Validación: válido, elegible y beneficioso no son lo mismo | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 7.7 | Implementación en WordPress y comercio electrónico | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 7.8 | Relación real entre datos estructurados y GEO | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 7.9 | Laboratorio: generador de JSON-LD | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M07-EV | Evaluación del módulo 7 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M08** | **Investigación de prompts** | | | | | | |
| 8.1 | Keyword research frente a prompt research | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 8.2 | Tipología de intenciones conversacionales | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 8.3 | Jobs to Be Done y customer journey como generadores de prompts | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 8.4 | Universos de prompts: construcción y agrupación temática | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 8.5 | Priorización comercial y limitaciones de los datos de volumen | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 8.6 | Muestreo representativo y diseño de baterías de prompts | 45 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 8.7 | Universos de ejemplo por sector | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M08-EV | Evaluación del módulo 8 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M09** | **Estrategia de contenidos GEO** | | | | | | |
| 9.1 | Cómo se recuperan fragmentos: answer-first y contenidos autocontenidos | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 9.2 | Claridad, precisión, jerarquía semántica y formatos | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 9.3 | Datos cuantitativos, estadísticas, citas y fuentes primarias | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 9.4 | Information gain, experiencia de primera mano y estudios propios | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 9.5 | Cobertura temática, content gaps y actualización | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 9.6 | Autoría, transparencia y contenidos generados con IA | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 9.7 | Tipologías: servicios, fichas de producto, categorías, comparativas, guías de compra y casos de éxito | 45 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 9.8 | Contenidos multilingües | 25 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 9.9 | Optimización de contenidos existentes: antes y después | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 9.10 | Sobreoptimización y nivel de evidencia de cada mejora | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| M09-EV | Evaluación del módulo 9 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M10** | **Autoridad y reputación digital** | | | | | | |
| 10.1 | E-E-A-T: qué es y qué no es | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 10.2 | Autoridad temática, autoridad de marca y métricas de terceros | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 10.3 | Enlaces, brand mentions y menciones sin enlace | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 10.4 | Corroboración y fuentes externas: earned media, directorios, asociaciones y medios | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 10.5 | Reseñas, foros, comunidades, Reddit, YouTube y LinkedIn | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 10.6 | Wikipedia y Wikidata en una estrategia de autoridad | 25 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 10.7 | Consistencia corporativa y análisis de fuentes externas de competidores | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 10.8 | Metodología GEO off-page completa | 40 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M10-EV | Evaluación del módulo 10 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M11** | **GEO local** | | | | | | |
| 11.1 | SEO local aplicado a motores generativos | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 11.2 | Perfiles: Google Business Profile, Bing Places, Apple Business Connect y directorios | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 11.3 | NAP, entidades geográficas, LocalBusiness, páginas de ubicación y áreas de servicio | 45 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 11.4 | Reseñas, reputación y personalización geográfica | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 11.5 | Medición de visibilidad local en motores generativos | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 11.6 | Casos prácticos: clínica, despacho de abogados, restaurante y empresa de servicios | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| M11-EV | Evaluación del módulo 11 | 24 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M12** | **GEO para comercio electrónico** | | | | | | |
| 12.1 | Descubrimiento de productos y búsquedas transaccionales conversacionales | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 12.2 | Datos de producto: Product, Offer, GTIN, MPN, SKU, atributos y variantes | 45 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 12.3 | Google Merchant Center, feeds, precios, disponibilidad y políticas | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 12.4 | Reseñas, reputación del vendedor, guías de compra y categorías | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 12.5 | Agentic commerce: agentes de compra y protocolos emergentes | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 12.6 | Implementación en WooCommerce, PrestaShop y Shopify | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 12.7 | Medición de conversiones | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| M12-EV | Evaluación del módulo 12 | 24 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M13** | **GEO para empresas B2B e industriales** | | | | | | |
| 13.1 | Particularidades B2B: ciclos largos, comité de compra y búsquedas técnicas | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 13.2 | Consultas sobre fabricantes, proveedores y recomendaciones industriales | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 13.3 | Documentación técnica: fichas, especificaciones, certificaciones, normativas, capacidades y catálogos PDF | 50 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 13.4 | Contenidos para ingenieros y para responsables de compras; sectores de aplicación y comparativas | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 13.5 | Casos de éxito y autoridad en nichos especializados | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 13.6 | Mercados internacionales y estrategias multilingües | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 13.7 | Captación de leads y medición comercial | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 13.8 | Estrategias para fabricantes, distribuidores y servicios industriales | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 13.9 | Casos: empresas industriales españolas con distinta madurez digital | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| M13-EV | Evaluación del módulo 13 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M14** | **Análisis de competencia GEO** | | | | | | |
| 14.1 | Competidores GEO frente a competidores SEO | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 14.2 | Análisis de menciones, citaciones y recomendaciones | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 14.3 | Dominios y URLs citados, fuentes externas, cobertura temática, entidades y reputación | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 14.4 | Matrices competitivas, oportunidades y priorización | 50 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M14-EV | Evaluación del módulo 14 | 24 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M15** | **Medición y analítica GEO** | | | | | | |
| 15.1 | Marco de métricas: AI Visibility, Mention Rate, Citation Rate, Recommendation Rate y Share of Voice | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 15.2 | Presencia por plataforma, intención y temática; orden, sentimiento y precisión | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 15.3 | Variabilidad y muestreo: repeticiones, tamaño de muestra e intervalos | 55 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 15.4 | Variables de contexto y sesgos | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 15.5 | Tráfico procedente de IA en GA4 | 45 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 15.6 | Search Console y análisis de logs para medición | 35 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 15.7 | Herramientas de seguimiento: Ahrefs Brand Radar y alternativas | 30 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 15.8 | Dashboards en Looker Studio y reporting | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M15-EV | Evaluación del módulo 15 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M16** | **Automatización, APIs y MCP** | | | | | | |
| 16.1 | Arquitecturas de automatización GEO | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-22 |
| 16.2 | APIs de modelos de lenguaje y de búsqueda | 40 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 16.3 | APIs de herramientas SEO y analítica | 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 16.4 | Model Context Protocol y agentes | 40 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 16.5 | Pipeline de monitorización: extracción de menciones y citaciones y clasificación | 45 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 16.6 | Almacenamiento, comparación histórica e informes; n8n y Make | 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 16.7 | Seguridad, protección de datos y prompt injection | 30 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| M16-EV | Evaluación del módulo 16 | 24 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M17** | **Investigación científica y experimentación** | | | | | | |
| 17.1 | Lectura crítica de la investigación sobre GEO | 45 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 17.2 | Diseño experimental: hipótesis, variables y grupos de control | 45 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 17.3 | Estadística aplicada: tamaño de muestra, significación y repetibilidad | 55 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| 17.4 | Sesgos, factores de confusión, correlación y causalidad; límites de los benchmarks | 40 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 17.5 | Catálogo de experimentos GEO | 45 min | — | Completa | Sí | 26/26 | 2026-12-21 |
| 17.6 | Laboratorio: diseñador de experimentos | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-21 |
| M17-EV | Evaluación del módulo 17 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M18** | **Auditoría GEO profesional** | | | | | | |
| 18.1 | Metodología y fases; análisis del negocio, objetivos y público | 40 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 18.2 | Universo de prompts, visibilidad inicial y análisis de plataformas | 40 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 18.3 | SEO técnico y accesibilidad para crawlers | 40 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 18.4 | Contenidos, semántica, entidades y datos estructurados | 40 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 18.5 | Autoridad externa, reputación, presencia local y analítica | 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 18.6 | Registro de hallazgos: confirmados, oportunidades e hipótesis | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-22 |
| 18.7 | Priorización, roadmap, KPIs y validación | 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 18.8 | Auditoría de ejemplo completa | 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| M18-EV | Evaluación del módulo 18 | 30 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M19** | **Comercialización de servicios GEO** | | | | | | |
| 19.1 | Definición del servicio, alcance e integración con SEO | 30 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 19.2 | Tres modalidades: auditoría inicial, servicio recurrente y SEO+GEO avanzado | 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 19.3 | Estimación de horas, costes y presupuestos orientativos | 35 min | Sí | Completa | Sí | 26/26 | 2026-12-22 |
| 19.4 | Equipo, procesos internos, documentación y entregables | 25 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 19.5 | Propuesta comercial, argumentación, cliente adecuado y riesgos | 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 19.6 | Reporting y retorno | 25 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| M19-EV | Evaluación del módulo 19 | 18 min | Sí | Completa | Sí | — | 2026-12-21 |
| **M20** | **Proyecto final** | | | | | | |
| 20.1 | Brief del proyecto, elección de empresa y reglas de trabajo | 25 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 20.2 | Fase 1: diagnóstico, investigación de prompts y benchmark competitivo | 2 h 00 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 20.3 | Fase 2: auditoría técnica, análisis semántico, entidades y datos estructurados | 2 h 00 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 20.4 | Fase 3: optimización de contenidos y estrategia de autoridad | 1 h 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 20.5 | Fase 4: medición, dashboard, automatización y experimentos | 1 h 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 20.6 | Fase 5: roadmap 30/60/90/180, recursos y presentación ejecutiva | 1 h 35 min | — | Completa | Sí | 26/26 | 2026-12-22 |
| 20.7 | Rúbrica de evaluación y solución orientativa | 50 min | Sí | Completa | Sí | 26/26 | 2026-12-22 |

## Evaluaciones acumulativas y examen final

| Código | Evaluación | Duración | Estado |
|---|---|---|---|
| EI | Evaluación inicial (diagnóstico) | 20 min | Completa (12 preguntas; `evaluaciones/inicial/`) |
| EA-B1 | Evaluación acumulativa Bloque 1 | 30 min | Completa (16 preguntas; `evaluaciones/bloque-01/`) |
| EA-B2 | Evaluación acumulativa Bloque 2 | 30 min | Completa (16 preguntas; `evaluaciones/bloque-02/`) |
| EA-B3 | Evaluación acumulativa Bloque 3 | 30 min | Planificada |
| EA-B4 | Evaluación acumulativa Bloque 4 | 30 min | Planificada |
| EF | Examen final | 2 h | Planificado |

## Recursos adicionales

| Recurso | Estado |
|---|---|
| Glosario técnico | Publicado (187 términos) |
| Biblioteca de fuentes | Publicada (237 fuentes; revisión de la auditoría en `SOURCES.md`, «Auditoría de fuentes») |
| Plantillas descargables | 17 publicadas en `downloads/plantillas/`: auditorías, prompt research, análisis competitivo, medición, reporting, propuesta comercial, roadmap, RACI, estimación, experimento, JSON-LD y brief |
| Checklist técnico | Publicado como simulador, con exportación a Markdown (5.13) |
| Ejemplos de robots.txt | Publicados: generador y analizador (5.2 y 5.9) |
| Mapas de entidades | Publicados: simulador con ejemplo de fabricante (6.8) y editor de tripletas (6.3) |
| Casos prácticos | Publicados dentro de las lecciones y en el proyecto final (empresas ficticias, etiquetadas) |

## Ampliación de contenidos en la auditoría 1.1.0

- Todas las lecciones: dos pistas en el ejercicio y una pregunta frecuente con respuesta propia de la lección.
- Desarrollo técnico ampliado en las lecciones más breves: 16.5, 17.6, 18.2, 18.5, 18.6, 19.3, 19.4 y 20.2–20.6; efecto de diseño por repeticiones en 15.3.
- Lecciones que siguen siendo las más concisas (1.100–1.300 palabras sin contar código): 18.3, 18.4, 18.7, 18.8, 19.2, 19.5, 19.6, 17.3, 8.4–8.7 y 20.1. Tienen las 26 secciones; ampliarlas con más casos es una mejora, no una carencia.

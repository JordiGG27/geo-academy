# SOURCES.md — Fuentes utilizadas

> Registro de fuentes de GEO Academy. Cada fuente indica título, autor, organización, fecha, URL, afirmación que respalda, limitaciones y fecha de consulta.
> Los datos estructurados de las fuentes que usa la plataforma están en `data/sources.json` (la biblioteca se genera desde ahí).
> **Regla:** una fuente solo se usa en una lección publicada si aparece en la sección «Verificadas».

## Verificadas

Consultadas el 2026-12-21 durante el diseño del programa (en algunos casos mediante copia almacenada del rastreador web; se indica la fecha de esa copia).

### S001 — GEO: Generative Engine Optimization
- **Autores:** Pranjal Aggarwal, Vishvak Murahari, Tanmay Rajpurohit, Ashwin Kalyan, Karthik Narasimhan, Ameet Deshpande
- **Organización:** Publicado en KDD 2024 (ACM SIGKDD). Preprint en arXiv (cs.LG, cs.IR)
- **Fecha:** v1 16-11-2023 · v3 28-06-2024
- **URL:** https://arxiv.org/abs/2311.09735 (HTML: https://arxiv.org/html/2311.09735v3)
- **Respalda:** Definición académica de GEO; GEO-bench (10K consultas, 25 dominios; 80 % informacionales); métricas Position-Adjusted Word Count y Subjective Impression (evaluada con GPT-3.5); nueve métodos; mejores resultados para Quotation Addition y Statistics Addition, Keyword Stuffing por debajo de la línea base; mejora de visibilidad de hasta ~40 % en su motor experimental y hasta 37 % en Perplexity.ai.
- **Limitaciones:** Motor experimental simplificado (top-5 resultados de Google + gpt-3.5-turbo, 5 respuestas por consulta a temperatura 0,7); métricas definidas por los autores; consultas mayoritariamente informacionales; modelos de 2023–2024 ya superados; el contenido optimizado se modifica en un entorno controlado, sin competencia real ni efectos de ranking. La sección de limitaciones de los autores no se ha leído completa: **pendiente de lectura antes de redactar 1.2**.
- **Nivel:** B (dentro de su configuración experimental).
- **Consulta:** 2026-12-21 (copia almacenada del 2026-12-04 para la versión HTML).

### S002 — Overview of OpenAI Crawlers
- **Autor / organización:** OpenAI
- **Fecha:** Sin fecha visible en la página
- **URL:** https://developers.openai.com/api/docs/bots
- **Respalda:** Funciones de OAI-SearchBot (inclusión en ChatGPT search, cambios en robots.txt tardan ~24 h), GPTBot (entrenamiento), ChatGPT-User (acciones iniciadas por usuario; robots.txt puede no aplicarse; no determina inclusión en Search) y OAI-AdsBot (revisión de landing pages de anuncios).
- **Limitaciones:** Documentación cambiante; no detalla criterios de selección de fuentes.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S003 — Robots.txt controls / crawlers de Anthropic
- **Autor / organización:** Anthropic (Centro de ayuda de Claude)
- **Fecha:** Actualizado el 04-11-2026
- **URL:** https://support.claude.com/en/articles/8896518
- **Respalda:** ClaudeBot (entrenamiento; respeta Disallow y Crawl-delay), Claude-User (acceso a petición del usuario), Claude-SearchBot (indexación para resultados de búsqueda); reglas por subdominio; desde el 30-10-2026 respeta una señal de preferencia de entrenamiento basada en un borrador IETF, subordinada a reglas específicas para ClaudeBot.
- **Limitaciones:** No describe criterios de citación.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S004 — Optimizing your website for generative AI features on Google Search
- **Autor / organización:** Google Search Central
- **Fecha:** Actualizado el 02-12-2026
- **URL:** https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- **Respalda:** Elegibilidad para funciones de IA (indexada y apta para mostrarse con snippet; requisitos técnicos de Search); no se necesitan llms.txt, marcado especial ni Markdown y Google Search los ignora; no es necesario reescribir ni fragmentar contenidos para IA; definición de query fan-out; crear páginas para variaciones de fan-out infringe la política de scaled content abuse; informes de IA generativa e Insights en Search Console.
- **Limitaciones:** Solo aplica a Google Search (AI Overviews, AI Mode).
- **Nivel:** A. **Consulta:** 2026-12-21 (copia almacenada del mismo día).

### S005 — Overview of the Google-Extended token
- **Autor / organización:** Google
- **Fecha:** Actualizado el 24-11-2026
- **URL:** https://developers.google.com/crawling/docs/google-extended
- **Respalda:** Google-Extended controla el uso para entrenamiento y grounding en productos de IA generativa de Google fuera de Search; no afecta a la inclusión ni al ranking en Search; AI Overviews y AI Mode se gestionan con el control de IA generativa de Search Console; los modelos pueden seguir mencionando un dominio si otros sitios lo mencionan.
- **Limitaciones:** No nombra explícitamente cada producto (p. ej. la app de Gemini); la cobertura exacta es inferencia.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S006 — Perplexity Crawlers
- **Autor / organización:** Perplexity
- **Fecha:** Sin fecha visible
- **URL:** https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md
- **Respalda:** PerplexityBot (muestra y enlaza webs en resultados; no se usa para entrenar modelos fundacionales; robots.txt; cambios hasta 24 h); Perplexity-User (peticiones de usuario; generalmente ignora robots.txt); listas de IP publicadas.
- **Limitaciones:** Existe controversia pública sobre rastreo no declarado (ver P17, pendiente). Fecha de la copia desconocida.
- **Nivel:** A (lo que la empresa declara). **Consulta:** 2026-12-21.

### S007 — We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read
- **Autora:** Louise Linehan (colaboración de Xibeijia Guan)
- **Organización:** Ahrefs (proveedor comercial de herramientas SEO)
- **Fecha:** 15-06-2026
- **URL:** https://ahrefs.com/blog/llmstxt-study/
- **Respalda:** ~28 % de 137.210 dominios publicaban llms.txt; el 97 % de esos archivos no recibió ninguna petición en mayo de 2026; el 96 % de las peticiones procedía de bots, la mayoría no de IA; los bots de IA supusieron el 19,5 % de las peticiones.
- **Limitaciones:** Muestra sesgada (clientes de Ahrefs, perfil técnico); un mes de observación; proveedor comercial; no mide efectos sobre citaciones.
- **Nivel:** B. **Consulta:** 2026-12-21 (copia del 2026-12-20).

### S008 — Generative Engine Optimization: How to Dominate AI Search
- **Autores:** Mahe Chen, Xiaoxuan Wang, Kaiwen Chen, Nick Koudas (Universidad de Toronto)
- **Fecha:** 10-09-2025 (arXiv:2509.08919, cs.IR)
- **URL:** https://arxiv.org/abs/2509.08919
- **Respalda:** Los motores de búsqueda con IA analizados favorecen las fuentes earned media frente a contenidos propios de marca y sociales; Google muestra un reparto más equilibrado; diferencias entre motores en diversidad, frescura, estabilidad entre idiomas y sensibilidad a la formulación.
- **Limitaciones:** Preprint (revisión por pares no verificada); sectores y fechas de muestreo concretos; pendiente lectura completa de metodología.
- **Nivel:** B. **Consulta:** 2026-12-21 (copia del 2026-11-27).

### S009 — Navigating the Shift: A Comparative Analysis of Web Search and Generative AI Response Generation
- **Autores:** Mahe Chen, Xiaoxuan Wang, Kaiwen Chen, Nick Koudas (Universidad de Toronto)
- **Organización:** Workshop de EDBT/ICDT 2026 (Tampere, 24–27 de marzo de 2026)
- **URL:** https://arxiv.org/pdf/2601.16858
- **Respalda:** Bajo solapamiento de dominios entre respuestas de IA y el top-10 de Google (media entre 4,0 % y 15,2 % según motor); preferencia por earned media; fuentes citadas más recientes; para entidades populares predomina el conocimiento preentrenado y para entidades de nicho la recuperación determina la respuesta.
- **Limitaciones:** Workshop; modelos y fechas concretos; sectores limitados.
- **Nivel:** B. **Consulta:** 2026-12-21 (copia del 2026-10-08; fecha de publicación en arXiv a confirmar).


### Añadidas para la lección piloto 3.2 (BM25)

### S010 — The Probabilistic Relevance Framework: BM25 and Beyond
- **Autores:** Stephen Robertson, Hugo Zaragoza
- **Organización:** Foundations and Trends in Information Retrieval 3(4), 333-389 · DOI 10.1561/1500000019
- **Fecha:** 2009-12-17
- **URL:** https://nowpublishers.com/article/Details/INR-019
- **Respalda:** Fundamentos teóricos de BM25: saturación de la frecuencia de término, normalización por longitud y ponderación IDF; extensión BM25F para documentos con campos.
- **Limitaciones:** Texto teórico; no describe implementaciones comerciales actuales.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S011 — A Statistical Interpretation of Term Specificity and Its Application in Retrieval
- **Autores:** Karen Spärck Jones
- **Organización:** Journal of Documentation 28(1), 11-21 · DOI 10.1108/eb026526
- **Fecha:** 1972-01
- **URL:** https://www.doi.org/10.1108/EB026526
- **Respalda:** Los términos que aparecen en menos documentos de la colección son más discriminantes y deben pesar más en la recuperación.
- **Limitaciones:** Experimentos con colecciones de prueba de la época; texto completo de pago.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S012 — Class BM25Similarity (Apache Lucene 10.4.0)
- **Autores:** Apache Software Foundation
- **Organización:** Apache Lucene
- **Fecha:** Versión 10.4.0
- **URL:** https://lucene.apache.org/core/10_4_0/core/org/apache/lucene/search/similarities/BM25Similarity.html
- **Respalda:** IDF implementado como log(1 + (N − n + 0,5) / (n + 0,5)); valores por defecto k1 = 1,2 y b = 0,75.
- **Limitaciones:** Documenta una implementación concreta; otras variantes de BM25 usan fórmulas de IDF distintas.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S013 — Similarity settings (Elasticsearch Reference)
- **Autores:** Elastic
- **Organización:** Elastic
- **Fecha:** Documentación vigente
- **URL:** https://elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html
- **Respalda:** BM25 es la similitud por defecto; k1 controla la saturación no lineal de la frecuencia de término (1,2 por defecto) y b el grado de normalización por longitud (0,75 por defecto).
- **Limitaciones:** Documenta un producto concreto.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S014 — BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models
- **Autores:** Nandan Thakur, Nils Reimers, Andreas Rücklé, Abhishek Srivastava, Iryna Gurevych
- **Organización:** NeurIPS 2021 (Datasets and Benchmarks) · arXiv
- **Fecha:** 2021-04-17 (v1) · 2021-10-21 (v4)
- **URL:** https://arxiv.org/abs/2104.08663
- **Respalda:** BM25 es una línea base robusta; los modelos densos y dispersos aprendidos a menudo no la superan fuera de su dominio; reranking y late interaction obtienen mejores resultados a mayor coste.
- **Limitaciones:** Resultados de 2021; los modelos de embeddings han mejorado desde entonces.
- **Nivel:** B. **Consulta:** 2026-12-21.

## Pendientes de verificación (no usar hasta verificar)

Fuentes previstas para el desarrollo. Se conocen, pero no se han comprobado URL, fecha y contenido en esta sesión.

| ID | Fuente prevista | Uso previsto |
|---|---|---|
| P01 | Vaswani et al., «Attention Is All You Need» (NeurIPS 2017, arXiv:1706.03762) | M02 Transformer |
| P02 | Lewis et al., «Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks» (NeurIPS 2020, arXiv:2005.11401) | M03 RAG |
| P03 | ~~Robertson y Zaragoza (2009)~~ → verificada como S010 | M03 BM25 |
| P04 | Karpukhin et al., «Dense Passage Retrieval for Open-Domain Question Answering» (EMNLP 2020) | M03 dense retrieval |
| P05 | Cormack et al., «Reciprocal Rank Fusion…» (SIGIR 2009) | M03 hybrid search |
| P06 | Sennrich et al., BPE para traducción neuronal (ACL 2016) | M02 tokenización |
| P07 | Liu et al., «Lost in the Middle» (TACL 2024) | M02 contexto largo |
| P08 | Ouyang et al., InstructGPT / RLHF (2022) | M02 postentrenamiento |
| P09 | Google Search Central: «Top ways to ensure your content performs well in Google's AI experiences on Search» (blog, mayo 2025) | M01, M09 |
| P10 | Google: lista de crawlers comunes y fetchers | M05 |
| P11 | RFC 9309 Robots Exclusion Protocol (IETF, 2022) | M05 |
| P12 | Propuesta llms.txt (llmstxt.org, Jeremy Howard, 2024) | M05 |
| P13 | Especificación de Model Context Protocol (modelcontextprotocol.io) | M05, M16 |
| P14 | Schema.org y documentación de datos estructurados de Google | M07 |
| P15 | Políticas de spam de Google (scaled content abuse) | M09 |
| P16 | Search Quality Rater Guidelines (Google) | M10 |
| P17 | Cloudflare: documentación de AI Crawl Control y entrada de blog sobre Perplexity (2025) | M05 |
| P18 | Documentación de Bing Webmaster Tools / Copilot | M04 |
| P19 | Documentación de Google Merchant Center | M12 |
| P20 | Protocolos de agentic commerce vigentes (verificar estado a fecha de redacción) | M12 |
| P21 | Wikidata: políticas de notabilidad; Wikipedia: conflicto de interés | M06, M10 |
| P22 | Ahrefs Brand Radar: documentación de metodología | M15 |
| P23 | Search Console: documentación del informe de IA generativa | M15 |
| P24 | Wilson (1927) intervalo de puntuación para proporciones | M15, M17 |

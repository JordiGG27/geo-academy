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


### Añadidas para el módulo 1

### S015 — Google users are less likely to click on links when an AI summary appears in the results
- **Autores:** Pew Research Center
- **Organización:** Pew Research Center (Short Reads)
- **Fecha:** 2025-07-22
- **URL:** https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/
- **Respalda:** Los usuarios hicieron clic en un resultado tradicional en el 8 % de las visitas con resumen de IA frente al 15 % sin él; solo el 1 % pulsó un enlace dentro del resumen; el 18 % de las búsquedas mostró resumen; las consultas largas o en forma de pregunta lo muestran con más frecuencia.
- **Limitaciones:** Un mes de datos, solo EE. UU., panel de 900 personas que aceptaron compartir su navegación. No distingue sectores ni tipo de resultado. Fuente secundaria (short read) del informe completo.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S016 — Update: AI Overviews Reduce Clicks by 58%
- **Autores:** Ryan Law, Xibeijia Guan
- **Organización:** Ahrefs (blog)
- **Fecha:** 2026-02-04
- **URL:** https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/
- **Respalda:** El CTR medio de la posición 1 en palabras clave con AI Overview fue un 58 % inferior al previsto sin AI Overview. Un estudio anterior (abril de 2025, mismo método, un año de diferencia) estimó un 34,5 %.
- **Limitaciones:** Empresa que vende herramientas SEO. Solo escritorio. El contrafactual supone que las palabras clave con AIO habrían seguido la tendencia de las que no lo tienen. Metodología no revisada por pares.
- **Nivel:** B (fuente con interés comercial). **Consulta:** 2026-12-21.

### S017 — AIO Impact on Google CTR: September 2025 Update
- **Autores:** Tracy McDonald
- **Organización:** Seer Interactive
- **Fecha:** 2025-11-04
- **URL:** https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update
- **Respalda:** En consultas con AI Overview el CTR orgánico cayó un 61 % (1,76 % → 0,61 %) y el de pago un 68 %. En el tercer trimestre de 2025 las marcas citadas en el AIO tuvieron un CTR orgánico mayor que las no citadas (0,70 % frente a 0,52 %).
- **Limitaciones:** Agencia; muestra de sus clientes. Solo consultas informacionales. Los propios autores advierten que la citación no prueba causalidad. El artículo contiene alguna cifra inconsistente entre secciones.
- **Nivel:** B (fuente con interés comercial). **Consulta:** 2026-12-21.

### S018 — 2024 Zero-Click Search Study: For every 1,000 US Google Searches, only 374 clicks go to the Open Web. In the EU, it's 360.
- **Autores:** Rand Fishkin
- **Organización:** SparkToro, con datos de panel de Datos (Semrush)
- **Fecha:** 2024-07-01
- **URL:** https://sparktoro.com/blog/2024-zero-click-search-study-for-every-1000-us-google-searches-only-374-clicks-go-to-the-open-web-in-the-eu-its-360/
- **Respalda:** El 58,5 % de las búsquedas en EE. UU. y el 59,7 % en la UE terminaron sin clic (2024). Por cada 1.000 búsquedas, 374 clics van a la web abierta en EE. UU. y 360 en la UE.
- **Limitaciones:** Panel que no representa perfectamente a la población; cobertura mínima de iOS; datos móviles solo de enero a mayo de 2024; anterior a la generalización de AI Overviews en Europa.
- **Nivel:** B (fuente con interés comercial). **Consulta:** 2026-12-21.

### S019 — Generative AI in Search: Let Google do the searching for you
- **Autores:** Elizabeth Reid (VP, Search)
- **Organización:** Google (blog oficial)
- **Fecha:** 2024-05-14
- **URL:** https://blog.google/products/search/generative-ai-google-search-may-2024/
- **Respalda:** Fecha y alcance del lanzamiento de AI Overviews; uso de un modelo Gemini personalizado para Search. Google afirma que los enlaces incluidos en AI Overviews reciben más clics que si la página apareciera como resultado tradicional.
- **Limitaciones:** Comunicado corporativo: las afirmaciones sobre clics y satisfacción no van acompañadas de datos verificables (esas afirmaciones son nivel D hasta que se publiquen datos).
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### S020 — Supercharging Search with generative AI
- **Autores:** Elizabeth Reid
- **Organización:** Google (blog oficial)
- **Fecha:** 2023-05-10
- **URL:** https://blog.google/products/search/generative-ai-search/
- **Respalda:** SGE se lanzó como experimento de Search Labs en EE. UU., en inglés, con resúmenes generados, enlaces para profundizar y un modo conversacional.
- **Limitaciones:** Comunicado corporativo; describe un experimento que luego evolucionó a AI Overviews.
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### S021 — AI in Search: Going beyond information to intelligence
- **Autores:** Elizabeth Reid
- **Organización:** Google (blog oficial)
- **Fecha:** 2025-05-20
- **URL:** https://blog.google/products/search/google-search-ai-mode-update/
- **Respalda:** AI Mode se despliega en EE. UU. sin necesidad de Labs; query fan-out consiste en dividir la pregunta en subtemas y lanzar muchas consultas simultáneas; Deep Search puede lanzar cientos de búsquedas.
- **Limitaciones:** Comunicado corporativo; no detalla cómo se seleccionan las fuentes.
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### S022 — Introducing ChatGPT search
- **Autores:** OpenAI
- **Organización:** OpenAI
- **Fecha:** 2024-10-31
- **URL:** https://openai.com/index/introducing-chatgpt-search/
- **Respalda:** ChatGPT search responde con enlaces a fuentes web; usa un GPT-4o ajustado; se apoya en proveedores de búsqueda de terceros y en contenido de socios editoriales; cualquier web puede aparecer si permite el acceso de su rastreador.
- **Limitaciones:** Describe el lanzamiento de 2024; el producto ha cambiado después (OpenAI remite a su centro de ayuda). No explica cómo se eligen las fuentes.
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### S023 — Introducing ChatGPT
- **Autores:** OpenAI
- **Organización:** OpenAI
- **Fecha:** 2022-11-30
- **URL:** https://openai.com/index/chatgpt/
- **Respalda:** Fecha de lanzamiento de ChatGPT; OpenAI reconoce que a veces produce respuestas plausibles pero incorrectas.
- **Limitaciones:** Describe la versión de 2022.
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### S024 — Reinventing search with a new AI-powered Microsoft Bing and Edge, your copilot for the web
- **Autores:** Yusuf Mehdi
- **Organización:** Microsoft (blog oficial)
- **Fecha:** 2023-02-07
- **URL:** https://blogs.microsoft.com/blog/2023/02/07/reinventing-search-with-a-new-ai-powered-microsoft-bing-and-edge-your-copilot-for-the-web/
- **Respalda:** El nuevo Bing combina búsqueda y chat con un modelo de OpenAI personalizado (modelo Prometheus) y cita sus fuentes.
- **Limitaciones:** Comunicado corporativo; la estimación de que «la mitad de las consultas quedan sin respuesta» es de Microsoft y no está verificada.
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### S025 — Introducing the Knowledge Graph: things, not strings
- **Autores:** Amit Singhal
- **Organización:** Google (blog oficial)
- **Fecha:** 2012-05-16
- **URL:** https://blog.google/products/search/introducing-knowledge-graph-things-not/
- **Respalda:** El Knowledge Graph modela entidades del mundo real y sus relaciones («things, not strings»); en su lanzamiento tenía más de 500 millones de objetos y más de 3.500 millones de hechos.
- **Limitaciones:** Cifras de 2012.
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### S026 — A reintroduction to Google’s featured snippets
- **Autores:** Danny Sullivan
- **Organización:** Google (blog oficial)
- **Fecha:** 2018-01-30
- **URL:** https://blog.google/products/search/reintroduction-googles-featured-snippets/
- **Respalda:** Los featured snippets se introdujeron en enero de 2014; Google reconoce errores por no ponderar suficientemente la autoridad de las fuentes y que «nunca serán absolutamente perfectos».
- **Limitaciones:** Texto de 2018.
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### S027 — Q2 earnings call: CEO’s remarks
- **Autores:** Sundar Pichai
- **Organización:** Alphabet / Google (blog oficial)
- **Fecha:** 2025-07-23
- **URL:** https://blog.google/inside-google/message-ceo/alphabet-earnings-q2-2025/
- **Respalda:** AI Overviews supera los 2.000 millones de usuarios mensuales en más de 200 países y territorios y 40 idiomas; AI Mode supera los 100 millones de usuarios activos mensuales en EE. UU. e India; AI Overviews impulsa más de un 10 % de consultas en los tipos de consulta que lo muestran.
- **Limitaciones:** Cifras declaradas por la empresa, sin metodología pública (A como declaración oficial, no como medición independiente).
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### S028 — How People Use ChatGPT
- **Autores:** Aaron Chatterji, Thomas Cunningham, David J. Deming, Zoe Hitzig, Christopher Ong, Carl Yan Shan, Kevin Wadman
- **Organización:** NBER Working Paper 34255
- **Fecha:** 2025-09
- **URL:** https://www.nber.org/papers/w34255
- **Respalda:** Alrededor del 70 % del uso no está relacionado con el trabajo; guía práctica, búsqueda de información y escritura suman cerca del 80 % de las conversaciones; «preguntar» representa cerca del 49 % de los mensajes.
- **Limitaciones:** Working paper (no revisado por pares en el momento de la consulta) con autores de OpenAI; solo planes de consumo; clasificaciones automáticas.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S029 — Perplexity AI
- **Autores:** Colaboradores de Wikipedia
- **Organización:** Wikipedia (fuente secundaria)
- **Fecha:** Consulta 2026-12-21
- **URL:** https://en.wikipedia.org/wiki/Perplexity_AI
- **Respalda:** Perplexity se fundó en agosto de 2022 y lanzó su motor de respuestas el 7 de diciembre de 2022 (según artículos de TechCrunch citados).
- **Limitaciones:** Fuente secundaria editable. Solo se usa para la fecha de lanzamiento; no se ha consultado la fuente primaria.
- **Nivel:** C. **Consulta:** 2026-12-21.

### S030 — Search generative AI control (Search Console Help)
- **Autores:** Google
- **Organización:** Google Search Console (ayuda oficial)
- **Fecha:** Desplegado a todos los sitios el 2026-08-31
- **URL:** https://support.google.com/webmasters/answer/16908024
- **Respalda:** Con «Excluir», los enlaces y el contenido del sitio no aparecen en AI Overviews, AI Mode ni en las funciones generativas de Discover y no se usan para generar respuestas; no afecta al ranking ni a la inclusión en el resto de Search. No afecta al entrenamiento: para eso está Google-Extended.
- **Limitaciones:** Control específico de Google; no afecta a otros motores. Documentación cambiante.
- **Nivel:** A (fuente con interés comercial). **Consulta:** 2026-12-21.

### Añadidas para el módulo 2

### S031 — Attention Is All You Need
- **Autores:** Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin
- **Organización:** Google Brain / Google Research (NeurIPS 2017)
- **Fecha:** 2017-06-12 (v1) · 2023-08-02 (v7)
- **URL:** https://arxiv.org/abs/1706.03762
- **Respalda:** Atención por producto escalar escalado, atención multi-cabeza y codificación posicional; 28,4 BLEU en WMT 2014 inglés-alemán y 41,8 en inglés-francés tras 3,5 días de entrenamiento en 8 GPU.
- **Limitaciones:** Evaluado en traducción automática, no en modelos generativos de propósito general; la arquitectura original es codificador-decodificador.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S032 — Neural Machine Translation of Rare Words with Subword Units
- **Autores:** Rico Sennrich, Barry Haddow, Alexandra Birch
- **Organización:** University of Edinburgh (ACL 2016)
- **Fecha:** 2015-08-31 (v1) · ACL 2016
- **URL:** https://arxiv.org/abs/1508.07909
- **Respalda:** Un vocabulario de subpalabras permite representar palabras raras y desconocidas como secuencias de unidades conocidas.
- **Limitaciones:** Probado en traducción automática; los tokenizadores actuales usan variantes (BPE a nivel de byte, SentencePiece, etc.).
- **Nivel:** B. **Consulta:** 2026-12-21.

### S033 — Language Model Tokenizers Introduce Unfairness Between Languages
- **Autores:** Aleksandar Petrov, Emanuele La Malfa, Philip H. S. Torr, Adel Bibi
- **Organización:** University of Oxford (NeurIPS 2023)
- **Fecha:** 2023-05-17 (v1) · 2023-10-20 (v2)
- **URL:** https://arxiv.org/abs/2305.15425
- **Respalda:** La longitud tokenizada del mismo contenido puede variar hasta 15 veces según el idioma; los modelos a nivel de carácter o byte también muestran diferencias de más de 4 veces.
- **Limitaciones:** Mide tokenizadores concretos en 2023; no mide calidad de respuesta ni efectos sobre la selección de fuentes.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S034 — What are tokens and how to count them?
- **Autores:** OpenAI
- **Organización:** OpenAI Help Center
- **Fecha:** Sin fecha visible
- **URL:** https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them
- **Respalda:** Regla práctica para inglés: 1 token ≈ 4 caracteres ≈ ¾ de palabra; la división depende del idioma (ejemplo: «Cómo estás» = 5 tokens para 10 caracteres) y eso encarece el uso en otros idiomas.
- **Limitaciones:** Regla aproximada para tokenizadores de OpenAI; no se aplica igual a otros proveedores ni a todos los modelos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S035 — Efficient Estimation of Word Representations in Vector Space
- **Autores:** Tomas Mikolov, Kai Chen, Greg Corrado, Jeffrey Dean
- **Organización:** Google
- **Fecha:** 2013-01-16 (v1) · 2013-09-07 (v3)
- **URL:** https://arxiv.org/abs/1301.3781
- **Respalda:** Vectores de palabras de calidad aprendidos en menos de un día con 1.600 millones de palabras; capturan similitudes sintácticas y semánticas.
- **Limitaciones:** Vectores estáticos (una representación por palabra, sin contexto), superados por representaciones contextuales.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S036 — Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks
- **Autores:** Nils Reimers, Iryna Gurevych
- **Organización:** UKP Lab, TU Darmstadt (EMNLP-IJCNLP 2019)
- **Fecha:** 2019-08-27
- **URL:** https://arxiv.org/abs/1908.10084
- **Respalda:** Encontrar el par más similar entre 10.000 frases pasa de unas 65 horas con BERT a unos 5 segundos con SBERT, manteniendo la precisión.
- **Limitaciones:** Resultados en tareas de similitud textual de 2019; los modelos de embeddings actuales son distintos.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S037 — A Neural Probabilistic Language Model
- **Autores:** Yoshua Bengio, Réjean Ducharme, Pascal Vincent, Christian Jauvin
- **Organización:** Journal of Machine Learning Research, 3, 1137–1155
- **Fecha:** 2003-02
- **URL:** https://www.jmlr.org/papers/v3/bengio03a.html
- **Respalda:** Las representaciones distribuidas permiten asignar probabilidad alta a secuencias no vistas formadas por palabras similares; supera a los n-gramas en dos corpus.
- **Limitaciones:** Modelo pequeño y de contexto fijo; interés histórico y conceptual.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S038 — Language Models are Few-Shot Learners
- **Autores:** Tom B. Brown, Benjamin Mann, Nick Ryder et al. (37 autores)
- **Organización:** OpenAI (NeurIPS 2020)
- **Fecha:** 2020-05-28 (v1) · 2020-07-22 (v4)
- **URL:** https://arxiv.org/abs/2005.14165
- **Respalda:** Un modelo base grande puede realizar tareas nuevas a partir de instrucciones y ejemplos en el texto de entrada, sin actualizar sus parámetros.
- **Limitaciones:** Modelo base sin postentrenamiento para seguir instrucciones; los autores señalan problemas metodológicos por entrenar con corpus web.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S039 — Training language models to follow instructions with human feedback
- **Autores:** Long Ouyang, Jeff Wu, Xu Jiang, Diogo Almeida et al. (20 autores)
- **Organización:** OpenAI (NeurIPS 2022)
- **Fecha:** 2022-03-04
- **URL:** https://arxiv.org/abs/2203.02155
- **Respalda:** En evaluaciones humanas, InstructGPT de 1.300 millones de parámetros se prefirió a GPT-3 de 175.000 millones; mejora la veracidad y reduce la toxicidad.
- **Limitaciones:** Proceso de 2022; los proveedores no publican con detalle sus procesos actuales.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S040 — Direct Preference Optimization: Your Language Model is Secretly a Reward Model
- **Autores:** Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, Chelsea Finn
- **Organización:** Stanford University (NeurIPS 2023)
- **Fecha:** 2023-05-29 (v1) · 2024-07-29 (v3)
- **URL:** https://arxiv.org/abs/2305.18290
- **Respalda:** DPO alinea modelos con preferencias tan bien o mejor que los métodos basados en PPO en las tareas probadas.
- **Limitaciones:** Experimentos con modelos y tareas concretos; no indica qué método usa cada proveedor comercial.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S041 — The Curious Case of Neural Text Degeneration
- **Autores:** Ari Holtzman, Jan Buys, Li Du, Maxwell Forbes, Yejin Choi
- **Organización:** University of Washington / Allen Institute for AI (ICLR 2020)
- **Fecha:** 2019-04-22 (v1) · 2020-02-14 (v2)
- **URL:** https://arxiv.org/abs/1904.09751
- **Respalda:** La estrategia de decodificación cambia mucho la calidad del texto con el mismo modelo; el muestreo top-p da más diversidad sin perder fluidez.
- **Limitaciones:** Experimentos con GPT-2; los productos actuales no publican sus parámetros de decodificación.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S042 — Experiment with parameter values
- **Autores:** Google Cloud
- **Organización:** Google Cloud Documentation (Gemini)
- **Fecha:** Consulta 2026-12-21
- **URL:** https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/adjust-parameter-values
- **Respalda:** La temperatura controla la aleatoriedad de la selección de tokens; con temperatura 0 las respuestas son «mayoritariamente deterministas», pero aún puede haber algo de variación.
- **Limitaciones:** Se refiere a la API; no documenta los parámetros que usan los productos de consumo (Gemini app, AI Overviews).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S043 — Lost in the Middle: How Language Models Use Long Contexts
- **Autores:** Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni, Percy Liang
- **Organización:** Stanford University et al. (TACL, 2024)
- **Fecha:** 2023-07-06 (v1) · 2023-11-20 (v3)
- **URL:** https://arxiv.org/abs/2307.03172
- **Respalda:** El rendimiento suele ser mayor cuando la información relevante está al principio o al final del contexto y cae cuando está en medio, incluso en modelos de contexto largo.
- **Limitaciones:** Modelos de 2023; los modelos posteriores pueden mostrar efectos distintos. No mide motores generativos comerciales.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S044 — Context windows
- **Autores:** Anthropic
- **Organización:** Claude Platform Docs
- **Fecha:** Consulta 2026-12-21
- **URL:** https://platform.claude.com/docs/en/build-with-claude/context-windows
- **Respalda:** La ventana de contexto es la «memoria de trabajo» del modelo, distinta del corpus de entrenamiento; los turnos se acumulan; la precisión y la recuperación empeoran al crecer el número de tokens («context rot»); la mayoría de modelos tienen 1M de tokens.
- **Limitaciones:** Específico de Claude y de su API; las cifras cambian con cada modelo.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S045 — Anthropic Transparency Hub: Model Report
- **Autores:** Anthropic
- **Organización:** Anthropic
- **Fecha:** Consulta 2026-12-21
- **URL:** https://www.anthropic.com/transparency
- **Respalda:** Cada modelo tiene una fecha de corte de conocimiento hasta la que su conocimiento es más amplio y fiable; los datos de entrenamiento combinan información pública de Internet, conjuntos de datos públicos y privados, y datos sintéticos.
- **Limitaciones:** Descripción general: no permite saber si una web concreta está en los datos de entrenamiento.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S046 — Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks
- **Autores:** Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin et al.
- **Organización:** Facebook AI Research / UCL / NYU (NeurIPS 2020)
- **Fecha:** 2020-05-22 (v1) · 2021-04-12 (v4)
- **URL:** https://arxiv.org/abs/2005.11401
- **Respalda:** Acceder a conocimiento recuperado mejora la exactitud en preguntas de dominio abierto, permite dar procedencia y facilita actualizar el conocimiento sin reentrenar.
- **Limitaciones:** Arquitectura de investigación de 2020; los motores comerciales usan sistemas propios no documentados.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S047 — When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories
- **Autores:** Alex Mallen, Akari Asai, Victor Zhong, Rajarshi Das, Daniel Khashabi, Hannaneh Hajishirzi
- **Organización:** University of Washington et al. (ACL 2023)
- **Fecha:** 2022-12-20 (v1) · 2023-07-02 (v4)
- **URL:** https://arxiv.org/abs/2212.10511
- **Respalda:** Los modelos fallan más con entidades poco populares; escalar no mejora mucho la memorización de la cola larga; la recuperación ayuda sobre todo en entidades poco populares, y los modelos sin ayuda siguen siendo competitivos en las muy populares.
- **Limitaciones:** Popularidad medida con visitas a Wikipedia; preguntas factuales simples; modelos de 2022–2023.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S048 — Large Language Models Struggle to Learn Long-Tail Knowledge
- **Autores:** Nikhil Kandpal, Haikang Deng, Adam Roberts, Eric Wallace, Colin Raffel
- **Organización:** UNC Chapel Hill et al. (ICML 2023)
- **Fecha:** 2022-11-15 (v1) · 2023-07-27 (v2)
- **URL:** https://arxiv.org/abs/2211.08411
- **Respalda:** Relación fuerte, correlacional y causal, entre exactitud y número de documentos relevantes vistos; la recuperación reduce esa dependencia.
- **Limitaciones:** Corpus abiertos (p. ej., ROOTS) y modelos de investigación; no se puede comprobar en modelos comerciales con datos no públicos.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S049 — Why Language Models Hallucinate
- **Autores:** Adam Tauman Kalai, Ofir Nachum, Santosh S. Vempala, Edwin Zhang
- **Organización:** OpenAI / Georgia Tech
- **Fecha:** 2025-09-04
- **URL:** https://arxiv.org/abs/2509.04664
- **Respalda:** Los modelos adivinan cuando no saben porque el entrenamiento y la mayoría de evaluaciones premian adivinar frente a reconocer incertidumbre.
- **Limitaciones:** Análisis principalmente teórico con autores de OpenAI; no cuantifica tasas de alucinación de productos concretos.
- **Nivel:** B. **Consulta:** 2026-12-21.


### S050 — Use Claude's chat search and memory to build on previous context
- **Autores:** Anthropic
- **Organización:** Claude Help Center
- **Fecha:** Consulta 2026-12-21 (página «actualizada esta semana»)
- **URL:** https://support.claude.com/en/articles/11817273-use-claudes-chat-search-and-memory-to-build-on-previous-context
- **Respalda:** Claude puede buscar en conversaciones anteriores y guardar memoria como temas individuales; ambas funciones son opcionales y controlables por el usuario; las conversaciones en modo incógnito no se usan para la búsqueda ni para la memoria.
- **Limitaciones:** Específico de un producto y de sus planes; las funciones cambian con frecuencia.
- **Nivel:** A. **Consulta:** 2026-12-21.

### Añadidas para el módulo 3

### S051 — Introduction to Information Retrieval
- **Autores:** Christopher D. Manning, Prabhakar Raghavan, Hinrich Schütze
- **Organización:** Cambridge University Press (edición en línea en nlp.stanford.edu)
- **Fecha:** 2008
- **URL:** https://nlp.stanford.edu/IR-book/
- **Respalda:** Definiciones de índice invertido, listas de postings, consultas booleanas, precisión, exhaustividad y evaluación de sistemas de recuperación.
- **Limitaciones:** Anterior a la recuperación neuronal y a los LLM; no cubre búsqueda densa ni RAG.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S052 — Dense Passage Retrieval for Open-Domain Question Answering
- **Autores:** Vladimir Karpukhin, Barlas Oğuz, Sewon Min, Patrick Lewis, Ledell Wu, Sergey Edunov, Danqi Chen, Wen-tau Yih
- **Organización:** Facebook AI, University of Washington, Princeton University (EMNLP 2020)
- **Fecha:** 2020-04-10 (v1) · 2020-05-02 (v2)
- **URL:** https://arxiv.org/abs/2004.04906
- **Respalda:** Un recuperador denso entrenado con pocos pares pregunta-pasaje supera a un sistema Lucene-BM25 fuerte en un 9–19 % absoluto de exactitud de recuperación top-20 en varios conjuntos de preguntas de dominio abierto.
- **Limitaciones:** Evaluado en preguntas de dominio abierto sobre Wikipedia; BEIR (S014) mostró después que los modelos densos generalizan peor fuera de su dominio.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S053 — Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs
- **Autores:** Yu. A. Malkov, D. A. Yashunin
- **Organización:** arXiv (versión de revista en IEEE, no consultada)
- **Fecha:** 2016-03-30 (v1)
- **URL:** https://arxiv.org/abs/1603.09320
- **Respalda:** HNSW organiza los vectores en capas de grafos de proximidad y busca desde la capa superior, con un coste que escala de forma logarítmica; supera a métodos abiertos anteriores.
- **Limitaciones:** Resultados de rendimiento de la época; las bases de datos vectoriales actuales combinan HNSW con otras técnicas (cuantización, filtros).
- **Nivel:** B. **Consulta:** 2026-12-21.

### S054 — SPLADE: Sparse Lexical and Expansion Model for First Stage Ranking
- **Autores:** Thibault Formal, Benjamin Piwowarski, Stéphane Clinchant
- **Organización:** Naver Labs Europe, Sorbonne Université (SIGIR 2021, artículo corto)
- **Fecha:** 2021-07-12
- **URL:** https://arxiv.org/abs/2107.05720
- **Respalda:** Un modelo puede aprender representaciones dispersas (pesos por término, con expansión) competitivas con los métodos densos y dispersos del estado del arte, manteniendo un índice invertido.
- **Limitaciones:** Artículo corto; resultados sobre MS MARCO y TREC de la época.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S055 — Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods
- **Autores:** Gordon V. Cormack, Charles L. A. Clarke, Stefan Büttcher
- **Organización:** University of Waterloo, Google (SIGIR 2009)
- **Fecha:** 2009-07
- **URL:** https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf
- **Respalda:** RRF puntúa cada documento con la suma de 1/(k + posición) en cada lista; k = 60 se fijó en un estudio piloto («no era crítico»); la fusión supera a cada sistema individual y a Condorcet en las colecciones TREC evaluadas.
- **Limitaciones:** Evaluado con sistemas TREC y LETOR 3 de 2009; la mejora no está garantizada si una de las listas es de mala calidad.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S056 — Passage Re-ranking with BERT
- **Autores:** Rodrigo Nogueira, Kyunghyun Cho
- **Organización:** New York University (arXiv)
- **Fecha:** 2019-01-13 (v1) · 2020-04-14 (v5)
- **URL:** https://arxiv.org/abs/1901.04085
- **Respalda:** Un BERT que lee consulta y pasaje juntos para reordenar candidatos mejoró el estado del arte en MS MARCO un 27 % relativo en MRR@10 y obtuvo el mejor resultado en TREC-CAR.
- **Limitaciones:** Preprint; el coste computacional de un cross-encoder impide aplicarlo a toda la colección, solo a candidatos.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S057 — Introducing Contextual Retrieval
- **Autores:** Anthropic
- **Organización:** Anthropic (blog de ingeniería)
- **Fecha:** 2024-09-19
- **URL:** https://www.anthropic.com/engineering/contextual-retrieval
- **Respalda:** En sus pruebas, añadir 50–100 tokens de contexto a cada fragmento redujo la tasa de fallos de recuperación top-20 un 35 % (embeddings), un 49 % (con BM25 contextual) y un 67 % (con reranking); con bases de conocimiento menores de unos 200.000 tokens puede bastar con incluir todo en el prompt.
- **Limitaciones:** Resultados del propio proveedor sobre sus conjuntos de datos; no revisado por pares; describe un sistema RAG propio, no cómo recupera Claude en la web.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S058 — Dense X Retrieval: What Retrieval Granularity Should We Use?
- **Autores:** Tong Chen, Hongwei Wang, Sihao Chen, Wenhao Yu, Kaixin Ma, Xinran Zhao, Hongming Zhang, Dong Yu
- **Organización:** University of Washington, Tencent AI Lab, University of Pennsylvania (arXiv)
- **Fecha:** 2023-12-11 (v1) · 2024-10-04 (v3)
- **URL:** https://arxiv.org/abs/2312.06648
- **Respalda:** La unidad de recuperación influye en el rendimiento; indexar proposiciones (enunciados atómicos y autocontenidos) supera al índice por pasajes y mejora la respuesta con presupuesto de cómputo fijo.
- **Limitaciones:** Evaluado en preguntas de dominio abierto; la segmentación en proposiciones requiere un modelo adicional.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S059 — Precise Zero-Shot Dense Retrieval without Relevance Labels
- **Autores:** Luyu Gao, Xueguang Ma, Jimmy Lin, Jamie Callan
- **Organización:** Carnegie Mellon University, University of Waterloo (arXiv)
- **Fecha:** 2022-12-20
- **URL:** https://arxiv.org/abs/2212.10496
- **Respalda:** Un modelo genera un documento hipotético para la consulta (puede contener errores) y su embedding recupera documentos reales parecidos; supera a Contriever sin supervisión y se acerca a recuperadores ajustados.
- **Limitaciones:** Preprint; depende de que el modelo generador conozca el dominio.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S060 — Query Rewriting for Retrieval-Augmented Large Language Models
- **Autores:** Xinbei Ma, Yeyun Gong, Pengcheng He, Hai Zhao, Nan Duan
- **Organización:** Shanghai Jiao Tong University, Microsoft (arXiv)
- **Fecha:** 2023-05-23 (v1) · 2023-10-23 (v3)
- **URL:** https://arxiv.org/abs/2305.14283
- **Respalda:** Un paso de reescritura de la consulta (rewrite-retrieve-read), incluso con un modelo pequeño entrenado con refuerzo, mejora de forma consistente la respuesta en QA de dominio abierto y de opción múltiple usando un buscador web.
- **Limitaciones:** Preprint; no describe la reescritura de ningún producto comercial.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S061 — ReAct: Synergizing Reasoning and Acting in Language Models
- **Autores:** Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, Yuan Cao
- **Organización:** Princeton University, Google Research (ICLR 2023)
- **Fecha:** 2022-10-06 (v1) · 2023-03-10 (v3)
- **URL:** https://arxiv.org/abs/2210.03629
- **Respalda:** Alternar pasos de razonamiento con acciones sobre una herramienta externa (una API de Wikipedia) reduce alucinaciones y propagación de errores en HotpotQA y FEVER frente al razonamiento sin acciones.
- **Limitaciones:** Herramientas y tareas de investigación; los agentes comerciales usan variantes no publicadas.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S062 — Introducing deep research
- **Autores:** OpenAI
- **Organización:** OpenAI
- **Fecha:** 2025-02-02 (con actualizaciones posteriores)
- **URL:** https://openai.com/index/introducing-deep-research/
- **Respalda:** Deep research es un agente que investiga en varios pasos, consulta cientos de fuentes, tarda entre 5 y 30 minutos y devuelve un informe con citas; OpenAI reconoce que puede alucinar, que le cuesta distinguir información autorizada de rumores y que calibra mal su confianza.
- **Limitaciones:** Comunicación del propio proveedor; las cifras de rendimiento son evaluaciones internas; el producto cambia.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S063 — Evaluating Verifiability in Generative Search Engines
- **Autores:** Nelson F. Liu, Tianyi Zhang, Percy Liang
- **Organización:** Stanford University (Findings of EMNLP 2023)
- **Fecha:** 2023-04-19 (v1) · 2023-10-23 (v2)
- **URL:** https://arxiv.org/abs/2304.09848
- **Respalda:** En Bing Chat, NeevaAI, perplexity.ai y YouChat, solo el 51,5 % de las frases generadas estaban plenamente respaldadas por sus citas, y solo el 74,5 % de las citas respaldaban la frase asociada.
- **Limitaciones:** Sistemas de 2023, varios ya desaparecidos o muy cambiados; las cifras no describen los productos actuales.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S064 — Enabling Large Language Models to Generate Text with Citations
- **Autores:** Tianyu Gao, Howard Yen, Jiatong Yu, Danqi Chen
- **Organización:** Princeton University (EMNLP 2023)
- **Fecha:** 2023-05-24 (v1) · 2023-10-31 (v2)
- **URL:** https://arxiv.org/abs/2305.14627
- **Respalda:** Propone métricas automáticas de fluidez, corrección y calidad de las citas; en ELI5, incluso los mejores modelos carecen de respaldo completo en sus citas la mitad de las veces.
- **Limitaciones:** Modelos de 2023; métricas automáticas basadas en un modelo de inferencia (NLI).
- **Nivel:** B. **Consulta:** 2026-12-21.

### S065 — AI Search Has a Citation Problem
- **Autores:** Klaudia Jaźwińska, Aisvarya Chandrasekar
- **Organización:** Tow Center for Digital Journalism, Columbia Journalism Review
- **Fecha:** 2025-03-06
- **URL:** https://www.cjr.org/tow_center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php
- **Respalda:** Con 1.600 consultas (extractos de 10 artículos de 20 editores), los 8 buscadores con IA atribuyeron mal la noticia en más del 60 % de los casos en conjunto (Perplexity 37 %, Grok 3 94 %); más de la mitad de las respuestas de Gemini y Grok 3 citaron URL inventadas o rotas.
- **Limitaciones:** Tarea concreta (identificar el artículo original de un extracto), no búsquedas generales; productos de marzo de 2025.
- **Nivel:** B. **Consulta:** 2026-12-21.

## Pendientes de verificación (no usar hasta verificar)

Fuentes previstas para el desarrollo. Se conocen, pero no se han comprobado URL, fecha y contenido en esta sesión.

| ID | Fuente prevista | Uso previsto |
|---|---|---|
| P01 | ~~Vaswani et al., «Attention Is All You Need» (NeurIPS 2017, arXiv:1706.03762)~~ → verificada como S031 | M02 Transformer |
| P02 | ~~Lewis et al., «Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks» (NeurIPS 2020, arXiv:2005.11401)~~ → verificada como S046 | M03 RAG |
| P03 | ~~Robertson y Zaragoza (2009)~~ → verificada como S010 | M03 BM25 |
| P04 | ~~Karpukhin et al., «Dense Passage Retrieval…» (EMNLP 2020)~~ → verificada como S052 | M03 dense retrieval |
| P05 | ~~Cormack et al., «Reciprocal Rank Fusion…» (SIGIR 2009)~~ → verificada como S055 | M03 hybrid search |
| P06 | ~~Sennrich et al., BPE para traducción neuronal (ACL 2016)~~ → verificada como S032 | M02 tokenización |
| P07 | ~~Liu et al., «Lost in the Middle» (TACL 2024)~~ → verificada como S043 | M02 contexto largo |
| P08 | ~~Ouyang et al., InstructGPT / RLHF (2022)~~ → verificada como S039 | M02 postentrenamiento |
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

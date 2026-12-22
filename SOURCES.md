# SOURCES.md — Fuentes utilizadas

> Registro de fuentes de GEOmez Academy. Cada fuente indica título, autor, organización, fecha, URL, afirmación que respalda, limitaciones y fecha de consulta.
> Los datos estructurados de las fuentes que usa la plataforma están en `data/sources.json` (la biblioteca se genera desde ahí).
> **Regla:** una fuente solo se usa en una lección publicada si aparece en la sección «Verificadas».

## Datos del autor (página «Sobre mí»)

Consultados el 2026-12-22: web personal del autor (https://jordigomez.es) y captura de su perfil de LinkedIn facilitada por él. No son fuentes del curso ni respaldan afirmaciones sobre GEO. Solo se publica lo que aparece en ellas.

## Verificadas

Consultadas el 2026-12-21 durante el diseño del programa (en algunos casos mediante copia almacenada del rastreador web; se indica la fecha de esa copia).

### S001 — GEO: Generative Engine Optimization
- **Autores:** Pranjal Aggarwal, Vishvak Murahari, Tanmay Rajpurohit, Ashwin Kalyan, Karthik Narasimhan, Ameet Deshpande
- **Organización:** Publicado en KDD 2024 (ACM SIGKDD). Preprint en arXiv (cs.LG, cs.IR)
- **Fecha:** v1 16-11-2023 · v3 28-06-2024
- **URL:** https://arxiv.org/abs/2311.09735 (HTML: https://arxiv.org/html/2311.09735v3)
- **Respalda:** Definición académica de GEO; GEO-bench (10K consultas, 25 dominios; 80 % informacionales); métricas Position-Adjusted Word Count y Subjective Impression (evaluada con GPT-3.5); nueve métodos; mejores resultados para Quotation Addition y Statistics Addition, Keyword Stuffing por debajo de la línea base; mejora de visibilidad de hasta ~40 % en su motor experimental y hasta 37 % en Perplexity.ai.
- **Limitaciones:** Motor experimental simplificado (top-5 resultados de Google + gpt-3.5-turbo, 5 respuestas por consulta a temperatura 0,7); métricas definidas por los autores; consultas mayoritariamente informacionales; modelos de 2023–2024 ya superados; el contenido optimizado se modifica en un entorno controlado, sin competencia real ni efectos de ranking. La sección de limitaciones de los autores no se ha leído completa (**pendiente**).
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
- **Respalda:** Para ser elegible basta con estar indexado y apto para mostrarse con snippet; llms.txt y marcado especial no son necesarios; define el query fan-out; advierte contra crear páginas para variaciones de fan-out. Sobre datos estructurados: no son necesarios para la búsqueda generativa y no hay marcado schema.org especial que añadir; conviene seguir usándolos dentro de la estrategia SEO y ayudan a ser elegible para resultados enriquecidos.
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
- **Limitaciones:** Existe controversia pública sobre rastreo no declarado (ver S071 y S072). Fecha de la copia desconocida.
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
- **Respalda:** Compara la búsqueda con IA (motores como ChatGPT, Perplexity y Gemini) con la búsqueda web de Google: los motores con IA favorecen de forma sistemática fuentes earned media (terceros con autoridad) frente a contenidos propios de marca y sociales, mientras Google está más equilibrado; los motores difieren entre sí en diversidad de dominios, frescura, estabilidad entre idiomas y sensibilidad a la formulación. Recomiendan contenido fácil de procesar y que justifique sus afirmaciones, presencia en earned media, estrategias por motor e idioma, y señalan un sesgo hacia las grandes marcas que perjudica a los nichos.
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
- **Limitaciones:** Agencia; muestra de sus clientes. Solo consultas informacionales. Los propios autores advierten que la citación no prueba causalidad. El artículo contiene alguna cifra inconsistente entre secciones. La caída del 61 % no coincide con el cálculo sobre los porcentajes redondeados que publica (1,76 % → 0,61 % equivale a −65 %).
- **Nivel:** B (fuente con interés comercial). **Consulta:** 2026-12-21.

### S018 — 2024 Zero-Click Search Study: For every 1,000 EU Google Searches, only 374 clicks go to the Open Web. In the US, it's 360.
- **Autores:** Rand Fishkin
- **Organización:** SparkToro, con datos de panel de Datos (Semrush)
- **Fecha:** 2024-07-01
- **URL:** https://sparktoro.com/blog/2024-zero-click-search-study-for-every-1000-us-google-searches-only-374-clicks-go-to-the-open-web-in-the-eu-its-360/
- **Respalda:** El 58,5 % de las búsquedas en EE. UU. y el 59,7 % en la UE terminaron sin clic (2024). Por cada 1.000 búsquedas, 360 clics van a la web abierta en EE. UU. y 374 en la UE.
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

### Añadidas para el módulo 4

### S066 — ChatGPT search (Searching the web with ChatGPT)
- **Autores:** OpenAI
- **Organización:** OpenAI Help Center
- **Fecha:** Sin fecha visible (actualizado en diciembre de 2026)
- **URL:** https://help.openai.com/en/articles/9237897-chatgpt-search
- **Respalda:** ChatGPT busca automáticamente cuando la pregunta puede beneficiarse de información web (o cuando el usuario lo pide); las respuestas con búsqueda incluyen citas en línea y un botón «Sources»; las consultas se comparten de forma desasociada con proveedores de búsqueda externos como Bing. Ubicación: puede usar una ubicación aproximada derivada de la IP para resultados locales (restaurantes, sanidad, noticias, tiempo); compartir la ubicación del dispositivo es opcional y está desactivado por defecto; la VPN y la memoria guardada pueden influir; recomienda incluir ciudad, barrio o código postal en la pregunta; puede compartir la ubicación con proveedores externos de información local.
- **Limitaciones:** Documentación de producto sin fecha exacta; no explica cómo se reescriben las consultas ni cómo se eligen las fuentes.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S067 — Shopping with ChatGPT Search (Improved shopping results from ChatGPT search)
- **Autores:** OpenAI
- **Organización:** OpenAI Help Center
- **Fecha:** Sin fecha absoluta visible
- **URL:** https://help.openai.com/en/articles/11128490
- **Respalda:** Los productos se muestran cuando ChatGPT los considera relevantes para la intención; se usan metadatos estructurados de terceros (precio, descripción), respuestas previas del modelo y políticas de OpenAI; los resultados de producto no son anuncios; los comerciantes se ordenan por disponibilidad, precio, calidad y si son fabricante o vendedor principal; las reseñas son resúmenes generados no verificados por OpenAI; los comercios pueden solicitar acceso de feed de producto directo (Shopify mediante Shopify Catalog).
- **Limitaciones:** No detalla pesos ni proveedores; el producto cambia con frecuencia y el título del artículo ha variado.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S068 — Generative AI performance report (Search)
- **Autores:** Google
- **Organización:** Google Search Console Help
- **Fecha:** Consulta 2026-12-21 (informe presentado en junio de 2026)
- **URL:** https://support.google.com/webmasters/answer/16984139
- **Respalda:** El informe cubre AI Overviews y AI Mode en la Búsqueda de Google (no Search Labs ni la app de Gemini); métricas de clics, impresiones y CTR; dimensiones páginas, países, fechas y dispositivos; dos resultados del mismo sitio en una función de IA cuentan como una sola impresión; puede no mostrarse si hay pocas impresiones.
- **Limitaciones:** No ofrece posición dentro de la respuesta ni texto de la respuesta; límite de 1.000 filas; los datos recientes son provisionales.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S069 — Grounding with Google Search
- **Autores:** Google
- **Organización:** Google AI for Developers (Gemini API)
- **Fecha:** 2026-10-28 (última actualización)
- **URL:** https://ai.google.dev/gemini-api/docs/google-search
- **Respalda:** Con la herramienta activada, el modelo decide si una búsqueda mejoraría la respuesta, genera y ejecuta una o varias consultas, sintetiza los resultados y devuelve una respuesta con citas en línea y las consultas ejecutadas; en Gemini 3 y posteriores se factura por consulta ejecutada (5.000 gratuitas al mes y después 14 $ por 1.000).
- **Limitaciones:** Describe la API, no la app de consumo de Gemini; los nombres de campos y precios cambian entre versiones.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S070 — Enable and use web search
- **Autores:** Anthropic
- **Organización:** Claude Help Center
- **Fecha:** Sin fecha absoluta («Updated this week»)
- **URL:** https://support.claude.com/en/articles/10684626-enable-and-use-web-search
- **Respalda:** Claude invoca una herramienta de búsqueda para fundamentar sus respuestas con contenido de la web en directo; cada respuesta con búsqueda incluye citas; web fetch recupera páginas completas cuando el usuario da una URL; la disponibilidad depende del plan y de la configuración de la organización.
- **Limitaciones:** No indica el proveedor del índice de búsqueda web (solo que las imágenes las proporciona Bing) ni cómo se eligen las fuentes.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S071 — Perplexity is using stealth, undeclared crawlers to evade website no-crawl directives
- **Autores:** Gabriel Corral, Vaibhav Singhal, Brian Mitchell, Reid Tatoris
- **Organización:** Cloudflare
- **Fecha:** 2025-08-04
- **URL:** https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/
- **Respalda:** Cloudflare afirma haber observado que, cuando se bloqueaba su rastreador declarado, Perplexity accedía con un agente de usuario genérico de Chrome en macOS desde IP no publicadas (3–6 millones de peticiones diarias frente a 20–25 millones del agente declarado) y que respondió con detalle sobre dominios nuevos con robots.txt que prohibía todo; Cloudflare retiró a Perplexity de su lista de bots verificados.
- **Limitaciones:** Parte interesada (Cloudflare vende control de bots); Perplexity rechazó la atribución (S072); no hay verificación independiente publicada.
- **Nivel:** C (fuente comercial o parte interesada). **Consulta:** 2026-12-21.

### S072 — Agents or Bots? Making Sense of AI on the Open Web
- **Autores:** Perplexity Team
- **Organización:** Perplexity
- **Fecha:** 2025-08-04
- **URL:** https://www.perplexity.ai/hub/blog/agents-or-bots-making-sense-of-ai-on-the-open-web
- **Respalda:** Perplexity sostiene que los agentes que actúan a petición de un usuario no son rastreadores, los compara con los fetchers activados por usuarios de Google y atribuye el tráfico de 3–6 millones de peticiones diarias a un servicio de navegador en la nube de terceros (BrowserBase), que dice usar para menos de 45.000 peticiones diarias.
- **Limitaciones:** Parte interesada; sin verificación independiente; URL del espacio de blog de Perplexity tal como se consultó.
- **Nivel:** C (fuente comercial o parte interesada). **Consulta:** 2026-12-21.

### S073 — Introducing AI Performance in Bing Webmaster Tools Public Preview
- **Autores:** Krishna Madhavan, Meenaz Merchant, Fabrice Canel, Saral Nigam
- **Organización:** Microsoft Bing (Bing Webmaster Blog)
- **Fecha:** 2026-02-10
- **URL:** https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- **Respalda:** El informe muestra citas en Microsoft Copilot, resúmenes generados por IA en Bing e integraciones de socios seleccionados: total de citas, media de páginas citadas por día, consultas de grounding (muestra), actividad por URL y tendencias; no indica posición ni papel de la página en la respuesta.
- **Limitaciones:** Vista previa pública; los datos de consultas de grounding son una muestra; métricas en evolución (se añadieron intenciones, temas y cuota de citas en junio de 2026).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S074 — Bing Adds GEO To Official Guidelines, Expands AI Abuse Definitions
- **Autores:** Matt G. Southern
- **Organización:** Search Engine Journal
- **Fecha:** 2026-02-27 (modificado 2026-03-02)
- **URL:** https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/
- **Respalda:** Las directrices de Bing mencionan el GEO y dicen que no garantiza citas; describen el efecto de NOARCHIVE (excluye de respuestas de Copilot y grounding), NOCACHE (limita a URL, título y fragmento) y nosnippet/data-nosnippet; recomiendan hechos directos, nombres de entidades coherentes y una URL por tema; añaden «Prompt Injection and AI Manipulation» como abuso.
- **Limitaciones:** Fuente secundaria: la página oficial (bing.com/webmasters/help/webmaster-guidelines-30fba23a) requiere JavaScript y no se pudo leer directamente; los controles NOARCHIVE/NOCACHE están en transición (ver S075).
- **Nivel:** B. **Consulta:** 2026-12-21.

### S075 — Bing Webmaster Tools Rolls Out Temporary AI Preferences
- **Autores:** Barry Schwartz
- **Organización:** Search Engine Roundtable
- **Fecha:** 2026-12-15
- **URL:** https://www.seroundtable.com/bing-webmaster-tools-temporary-ai-preferences-42774.html
- **Respalda:** Bing sustituye progresivamente NOARCHIVE y NOCACHE por controles separados de «AI Training» (robots.txt o etiquetas) y «AI Grounding» (meta etiquetas o cabeceras HTTP); preferencia temporal de grounding en Bing Webmaster Tools desde el 15 de diciembre de 2026, fechas clave 1 de febrero y 1 de marzo de 2027; no afecta a la elegibilidad en la búsqueda tradicional.
- **Limitaciones:** Fuente secundaria basada en una publicación de un responsable de Microsoft en LinkedIn; no se ha podido consultar documentación oficial de la sintaxis; información muy reciente y sujeta a cambios.
- **Nivel:** C. **Consulta:** 2026-12-21.

### S076 — IndexNow — FAQ
- **Autores:** IndexNow
- **Organización:** indexnow.org (iniciativa de Microsoft Bing y otros buscadores)
- **Fecha:** Consulta 2026-12-21
- **URL:** https://www.indexnow.org/faq
- **Respalda:** IndexNow permite notificar URL añadidas, actualizadas o eliminadas; los buscadores participantes listados son Amazon, Bing, Naver, Seznam.cz, Yandex y Yep; las URL enviadas se comparten entre todos; enviar una URL no garantiza su indexación inmediata. La documentación del protocolo (https://www.indexnow.org/documentation) fija el envío por lotes en JSON con los campos host, key, keyLocation y urlList, hasta 10.000 URL por envío, claves de 8 a 128 caracteres y respuestas 200, 202, 400, 403, 422 y 429.
- **Limitaciones:** Google no figura como participante; no dice nada sobre motores generativos que no sean buscadores participantes.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S077 — Web Search (xAI API tools)
- **Autores:** xAI
- **Organización:** xAI Docs
- **Fecha:** 2026-12-16 (última actualización)
- **URL:** https://docs.grok.com/developers/tools/web-search
- **Respalda:** Grok puede buscar en la web en tiempo real y navegar por páginas como herramienta ejecutada en el servidor de xAI; admite restringir o excluir hasta 5 dominios, localizar por ubicación y devuelve citas con URL.
- **Limitaciones:** Describe el API, no la app de consumo ni X; no documenta rastreadores ni criterios de selección de fuentes.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S078 — Purr-fectly informed (acuerdo de Mistral AI con AFP)
- **Autores:** Mistral team
- **Organización:** Mistral AI
- **Fecha:** 2025-01-16
- **URL:** https://mistral.ai/news/mistral-afp/
- **Respalda:** Le Chat tendrá acceso a los despachos de AFP (unos 2.300 al día en seis idiomas, incluido el español) para respuestas basadas en información periodística.
- **Limitaciones:** Anuncio comercial; no describe la búsqueda web de Le Chat ni cómo se combinan las fuentes.
- **Nivel:** A (fuente comercial o parte interesada). **Consulta:** 2026-12-21.

### S079 — Meta AI adds Google Search results
- **Autores:** Danny Goodwin
- **Organización:** Search Engine Land
- **Fecha:** 2024 (sin fecha visible en la copia consultada)
- **URL:** https://searchengineland.com/meta-ai-google-search-results-439825
- **Respalda:** Meta AI incorpora resultados de Google además de Bing para consultas que necesitan información actual, mostrando enlaces en «Sources».
- **Limitaciones:** Fuente secundaria de 2024; los acuerdos de Meta con proveedores de búsqueda pueden haber cambiado; no hay documentación oficial para editores.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S080 — New Research: AIs are highly inconsistent when recommending brands or products; marketers should take care when tracking AI visibility
- **Autores:** Rand Fishkin; Patrick O'Donnell (Gumshoe.ai)
- **Organización:** SparkToro
- **Fecha:** 2026-01-27
- **URL:** https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/
- **Respalda:** 600 voluntarios ejecutaron 12 prompts (2.961 ejecuciones, 60–100 por herramienta); la probabilidad de obtener dos veces la misma lista fue inferior a 1 entre 100 y la de obtener la misma lista en el mismo orden, del orden de 1 entre 1.000; el porcentaje de apariciones de una marca fue más estable que su posición.
- **Limitaciones:** Sin revisión por pares; configuración, ubicación e historial no controlados; datos de noviembre y diciembre de 2025; posible conflicto de interés de Gumshoe (proveedor de medición) reconocido por los autores.
- **Nivel:** B (fuente comercial o parte interesada). **Consulta:** 2026-12-21.

### S081 — Elevating the Role of Grounding on the AI Web
- **Autores:** Jordi Ribas
- **Organización:** Microsoft Bing (Bing Search Blog)
- **Fecha:** 2026-02-12
- **URL:** https://blogs.bing.com/search/February-2026/Elevating-the-Role-of-Grounding-on-the-AI-Web
- **Respalda:** Microsoft define el grounding como el sistema que conecta la IA con información actual y fiable, afirma que su grounding da servicio a casi todos los grandes asistentes del mercado y presenta el GEO y la nueva visibilidad en Bing Webmaster Tools.
- **Limitaciones:** Afirmación corporativa sin datos verificables sobre qué asistentes usan Bing; no describe cómo se seleccionan las fuentes.
- **Nivel:** C (fuente comercial o parte interesada). **Consulta:** 2026-12-21.

### S082 — Probable Inference, the Law of Succession, and Statistical Inference
- **Autores:** Edwin B. Wilson
- **Organización:** Journal of the American Statistical Association
- **Fecha:** 1927-06
- **URL:** https://doi.org/10.1080/01621459.1927.10502953
- **Respalda:** Fórmula del intervalo de confianza de Wilson para una proporción binomial, que se comporta mejor que el intervalo normal simple con muestras pequeñas o proporciones cercanas a 0 o 1.
- **Limitaciones:** Supone ejecuciones independientes con la misma probabilidad; en motores generativos las ejecuciones pueden no ser independientes (caché, personalización).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S083 — Robots meta tag, data-nosnippet, and X-Robots-Tag specifications
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-03-24 (última actualización)
- **URL:** https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- **Respalda:** nosnippet se aplica a todas las formas de resultados (búsqueda web, Imágenes, Discover, AI Overviews, AI Mode) e impide que el contenido se use como entrada directa de AI Overviews y AI Mode; max-snippet limita también cuánto contenido puede usarse como entrada directa de esas funciones; data-nosnippet excluye partes de la página como fragmento.
- **Limitaciones:** Limitar fragmentos también reduce la presentación en resultados clásicos; no es un control específico solo para IA.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S084 — Our approach to website controls for Search AI features
- **Autores:** Ron Eden
- **Organización:** Google (The Keyword)
- **Fecha:** 2026-01-28
- **URL:** https://blog.google/products-and-platforms/products/search/search-ai-features-controls/
- **Respalda:** Google explica que los controles de fragmentos destacados y vistas previas también se aplican a AI Overviews, que Google-Extended gestiona el uso para entrenar Gemini y que estudiaba un control específico de exclusión de las funciones de IA generativa de la Búsqueda, en el contexto de una consulta de la CMA del Reino Unido.
- **Limitaciones:** Anterior al despliegue del control de Search Console (S030, completo el 31 de agosto de 2026); posición corporativa.
- **Nivel:** A (fuente corporativa). **Consulta:** 2026-12-21.

### S085 — Web search tool
- **Autores:** Anthropic
- **Organización:** Claude Platform Docs
- **Fecha:** Sin fecha visible
- **URL:** https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool
- **Respalda:** Claude decide cuándo buscar según el prompt; la API ejecuta las búsquedas y el proceso puede repetirse varias veces en una misma petición; la respuesta final incluye fuentes citadas y las citas están siempre activadas (URL, título y texto citado); max_uses limita las búsquedas; allowed_domains o blocked_domains; localización aproximada; 10 $ por 1.000 búsquedas más tokens.
- **Limitaciones:** Describe la API, no la app de consumo; no nombra el proveedor del índice de búsqueda.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S086 — RFC 9309: Robots Exclusion Protocol
- **Autores:** M. Koster, G. Illyes, H. Zeller, L. Sassman
- **Organización:** IETF (Standards Track)
- **Fecha:** 2022-09
- **URL:** https://www.rfc-editor.org/rfc/rfc9309.html
- **Respalda:** Los rastreadores deben seguir el grupo cuyo user-agent coincide con su token de producto (sin distinguir mayúsculas) y, si no hay ninguno, el grupo «*»; prevalece la coincidencia más específica (la de más octetos); ante reglas allow y disallow equivalentes debería usarse allow; no deberían usar la copia en caché más de 24 horas salvo que robots.txt sea inaccesible.
- **Limitaciones:** Es un protocolo voluntario: no impide técnicamente el acceso; las extensiones (Crawl-delay, señales de IA) quedan fuera del estándar.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S087 — New AI Visibility Insights in Bing Webmaster Tools: Intents, Topics, Citation Share, Compare
- **Autores:** Krishna Madhavan, Meenaz Merchant, Saral Nigam, Trishna Shah
- **Organización:** Microsoft Bing (Bing Search Blog)
- **Fecha:** 2026-06-16
- **URL:** https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare
- **Respalda:** Bing añade intenciones (informacional, comercial, navegacional) y temas para las consultas de grounding, comparación con un periodo anterior y la cuota de citas: porcentaje de citas atribuidas al sitio sobre todas las citas mostradas para la misma consulta de grounding; Microsoft la describe como métrica observacional, no un ranking.
- **Limitaciones:** Vista previa; no muestra dominios competidores, cuota de tráfico ni puntuaciones de calidad; etiquetas de tema amplias en nichos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### Añadidas para el módulo 5

### S088 — Overview of Google crawlers and fetchers (user agents)
- **Autores:** Google
- **Organización:** Google for Developers (Crawling infrastructure)
- **Fecha:** 2026-06-12
- **URL:** https://developers.google.com/crawling/docs/crawlers-fetchers/overview
- **Respalda:** Google clasifica sus agentes en rastreadores comunes (respetan siempre robots.txt en rastreos automáticos), rastreadores de casos especiales y fetchers activados por el usuario; se identifican por user-agent, IP y DNS inverso; admiten HTTP/1.1 y HTTP/2, gzip, deflate y Brotli; por defecto procesan los primeros 15 MB de un archivo (Googlebot puede usar un límite menor); admiten ETag y Last-Modified para caché.
- **Limitaciones:** Fecha de «última actualización» de la página; los límites pueden variar por producto y tipo de archivo.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S089 — Google's common crawlers and user agents
- **Autores:** Google
- **Organización:** Google for Developers (Crawling infrastructure)
- **Fecha:** 2026-12-04
- **URL:** https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
- **Respalda:** Lista los tokens Googlebot, Googlebot-Image, Googlebot-Video, Googlebot-News, Google-InspectionTool, GoogleOther, Google-CloudVertexBot y Google-Extended, con los productos a los que afecta cada uno; Google-Extended es solo un token de control en robots.txt (el rastreo se hace con los agentes habituales); Google indica su intención de admitir una señal común de entrenamiento de IA (user-agent: __usage_ai-training) a principios de 2027.
- **Limitaciones:** La señal común de entrenamiento es un anuncio de intención, no una función disponible a la fecha de consulta.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S090 — Google User-Triggered Fetchers
- **Autores:** Google
- **Organización:** Google for Developers (Crawling infrastructure)
- **Fecha:** 2026-11-27
- **URL:** https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent
- **Respalda:** Los fetchers activados por el usuario (Google-Agent, Google-GeminiNotebook, Google-Read-Aloud, FeedFetcher-Google, Google-Site-Verification, Chrome-Lighthouse, entre otros) «generalmente ignoran» robots.txt porque la petición la origina un usuario; Google-Agent lo usan agentes en la infraestructura de Google para navegar y actuar a petición del usuario.
- **Limitaciones:** La lista no es exhaustiva y cambia con frecuencia (Google-NotebookLM se sustituye por Google-GeminiNotebook).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S091 — Verify requests from Google crawlers and fetchers
- **Autores:** Google
- **Organización:** Google for Developers (Crawling infrastructure)
- **Fecha:** 2026-11-23
- **URL:** https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests
- **Respalda:** Dos métodos: DNS inverso de la IP (googlebot.com, geo.googlebot.com, google.com o googleusercontent.com según el tipo) seguido de DNS directo que devuelva la misma IP, o comparación automática con los archivos JSON de rangos (common-crawlers.json, special-crawlers.json, user-triggered-fetchers.json, user-triggered-fetchers-google.json, user-triggered-agents.json).
- **Limitaciones:** Los rangos cambian: hay que descargarlos periódicamente.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S092 — How Google interprets the robots.txt specification
- **Autores:** Google
- **Organización:** Google for Developers (Crawling infrastructure)
- **Fecha:** 2026-12-04
- **URL:** https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec
- **Respalda:** robots.txt se aplica al host, protocolo y puerto donde está; Google sigue hasta 5 redirecciones; 4xx (salvo 429) equivale a sin restricciones; 5xx o 429 detienen el rastreo 12 horas y después se usa la última copia válida hasta 30 días; caché de hasta 24 horas; límite de 500 KiB; campos admitidos user-agent, allow, disallow y sitemap (crawl-delay no); comodines * y $; gana la regla más específica por longitud de ruta y, en empate, la menos restrictiva.
- **Limitaciones:** Describe el comportamiento de Google; otros rastreadores pueden diferir.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S093 — How HTTP status codes affect Google's crawlers
- **Autores:** Google
- **Organización:** Google for Developers (Crawling infrastructure)
- **Fecha:** 2026-02-04
- **URL:** https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
- **Respalda:** Un 2xx no garantiza la indexación; 301/308 son señal fuerte y 302/307 débil de que el destino debe ser canónico; se siguen hasta 10 saltos de redirección; las URL con 4xx (salvo 429) se eliminan del índice con el tiempo; 5xx y 429 reducen temporalmente el rastreo; un soft 404 es un 2xx cuyo contenido indica error.
- **Limitaciones:** Comportamiento de Google; los rastreadores de IA pueden tratar los códigos de otra forma.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S094 — How to specify a canonical URL with rel="canonical" and other methods
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-07-10
- **URL:** https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- **Respalda:** Redirecciones y rel=canonical son señales fuertes y la inclusión en el sitemap es débil; no usar robots.txt ni noindex para canonicalizar; enlazar internamente a la URL canónica; usar URL absolutas; con hreflang, la canónica debe estar en el mismo idioma.
- **Limitaciones:** Google decide la canónica final; las señales son indicaciones, no órdenes.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S095 — Build and submit a sitemap
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-12-07
- **URL:** https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- **Respalda:** Límite de 50 MB sin comprimir o 50.000 URL por sitemap; índice de sitemaps; URL absolutas y canónicas; UTF-8; Google usa lastmod solo si es coherente y verificablemente preciso e ignora priority y changefreq; envío por Search Console, API o línea Sitemap en robots.txt; enviar un sitemap es solo una indicación.
- **Limitaciones:** Específico de Google.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S096 — Optimize your crawl budget
- **Autores:** Google
- **Organización:** Google for Developers (Crawling infrastructure)
- **Fecha:** 2026-07-22
- **URL:** https://developers.google.com/crawling/docs/crawl-budget
- **Respalda:** La guía es para sitios grandes (aprox. 1 millón de páginas que cambian semanalmente o 10.000 que cambian a diario, o muchas URL «Descubierta: actualmente sin indexar»); define límite de capacidad de rastreo y demanda de rastreo; recomienda consolidar duplicados, bloquear URL sin importancia, devolver 404/410, eliminar soft 404, mantener sitemaps con lastmod, evitar cadenas de redirecciones y admitir 304.
- **Limitaciones:** Las cifras son estimaciones orientativas de Google, no umbrales.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S097 — Managing crawling of faceted navigation URLs
- **Autores:** Google
- **Organización:** Google for Developers (Crawling infrastructure)
- **Fecha:** 2025-12-18
- **URL:** https://developers.google.com/crawling/docs/faceted-navigation
- **Respalda:** Si las URL de facetas no deben aparecer en la Búsqueda, bloquearlas en robots.txt o usar fragmentos (#); si deben indexarse, usar el separador &, orden coherente de filtros y 404 para combinaciones sin resultados; rel=canonical y nofollow son menos eficaces para reducir el rastreo.
- **Limitaciones:** Orientado a Google; el efecto en otros rastreadores no está documentado.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S098 — Pagination, incremental page loading, and their impact on Google Search
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2025-12-10
- **URL:** https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
- **Respalda:** Google rastrea enlaces <a href> y no hace clic en botones; recomienda enlazar las páginas de forma secuencial, una URL única por página, no usar la primera página como canónica de toda la serie ni fragmentos para el número de página; ya no usa rel=next/prev; las variantes de orden o filtro pueden excluirse con noindex o robots.txt.
- **Limitaciones:** Específico de Google.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S099 — Understand the JavaScript SEO basics
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-03-04
- **URL:** https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- **Respalda:** Google procesa JavaScript en tres fases (rastreo, renderizado e indexación) con un Chromium actualizado; recomienda el renderizado en servidor o el prerenderizado porque «no todos los bots pueden ejecutar JavaScript»; solo descubre enlaces <a href>; un noindex en el HTML inicial puede impedir el renderizado; en SPA hay que evitar soft 404.
- **Limitaciones:** Describe Googlebot; no documenta otros rastreadores.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S100 — The rise of the AI crawler
- **Autores:** Giacomo Zecchini, Alice Alexandra Moore, Malte Ubl, Ryan Siddle
- **Organización:** Vercel (con datos de MERJ)
- **Fecha:** 2024-12-17
- **URL:** https://vercel.com/blog/the-rise-of-the-ai-crawler
- **Respalda:** En la red de Vercel, ninguno de los grandes rastreadores de IA analizados (OpenAI, ClaudeBot, Meta-ExternalAgent, Bytespider, PerplexityBot) renderizaba JavaScript; Gemini (infraestructura de Googlebot) y AppleBot sí; ChatGPT y Claude descargaban archivos JS (11,50 % y 23,84 % de peticiones) sin ejecutarlos; tasas de 404 del 34,82 % (ChatGPT) y 34,16 % (Claude) frente al 8,22 % de Googlebot.
- **Limitaciones:** Datos de un proveedor de alojamiento con interés comercial, de unos meses de 2024 y de su red; el comportamiento de los rastreadores puede haber cambiado.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S101 — Tell Google about localized versions of your page
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-09-21
- **URL:** https://developers.google.com/search/docs/specialty/international/localized-versions
- **Respalda:** Tres métodos equivalentes (enlaces HTML, cabecera HTTP Link y sitemap); cada versión debe enumerarse a sí misma y a todas las demás o las anotaciones se ignoran; códigos ISO 639-1 e ISO 3166-1 alfa-2; x-default para la página de reserva; Google no usa hreflang ni el atributo lang para detectar el idioma.
- **Limitaciones:** Documenta Google; no hay documentación equivalente de los motores generativos sobre hreflang.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S102 — AI Crawl Control (documentación)
- **Autores:** Cloudflare
- **Organización:** Cloudflare Docs
- **Fecha:** 2026-08-14
- **URL:** https://developers.cloudflare.com/ai-crawl-control/
- **Respalda:** AI Crawl Control (antes AI Audit) muestra la actividad de rastreadores de IA, permite reglas de permitir o bloquear por rastreador, registra el estado de robots.txt e identifica rastreadores que incumplen sus directivas; pay per crawl está en beta privada; disponible en todos los planes.
- **Limitaciones:** Documentación de un proveedor sobre su propio producto; la identificación depende de su clasificación de bots.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S103 — Managed robots.txt
- **Autores:** Cloudflare
- **Organización:** Cloudflare Docs
- **Fecha:** 2026-11-02
- **URL:** https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/
- **Respalda:** Al activarlo, Cloudflare antepone al robots.txt del origen la política Content Signals (por ejemplo «Content-signal: search=yes, ai-train=no») y bloques Disallow para Amazonbot, Applebot-Extended, Bytespider, CCBot, ClaudeBot, Google-Extended, GPTBot y meta-externalagent; si no existe robots.txt, lo crea; Search Console puede marcar esas directivas como no reconocidas.
- **Limitaciones:** Las Content Signals son una propuesta de Cloudflare sin adopción documentada por los proveedores de IA; robots.txt es voluntario.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S104 — Content Independence Day: no AI crawl without compensation!
- **Autores:** Matthew Prince
- **Organización:** Cloudflare (blog)
- **Fecha:** 2025-07-01
- **URL:** https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/
- **Respalda:** Cloudflare anuncia que cambia el valor por defecto para bloquear los rastreadores de IA salvo que paguen a los creadores.
- **Limitaciones:** Texto de posicionamiento del CEO; el alcance exacto del valor por defecto (dominios nuevos, planes) debe comprobarse en la configuración de cada cuenta.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S105 — About Applebot
- **Autores:** Apple
- **Organización:** Apple Support
- **Fecha:** 2026-09-04
- **URL:** https://support.apple.com/en-us/119829
- **Respalda:** Applebot alimenta la búsqueda de Spotlight, Siri y Safari y sus datos pueden usarse para entrenar modelos de Apple; Applebot-Extended no rastrea: controla el uso para entrenamiento y bloquearlo no saca de los resultados; si robots.txt no menciona Applebot pero sí Googlebot, Applebot sigue las reglas de Googlebot; verificación por DNS inverso (*.applebot.apple.com) o applebot.json; puede renderizar páginas.
- **Limitaciones:** Documentación del proveedor.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S106 — How to Verify that Bingbot is Bingbot
- **Autores:** Vincent Wehren
- **Organización:** Bing Webmaster Blog
- **Fecha:** 2012-08-31
- **URL:** https://blogs.bing.com/webmaster/2012/08/31/how-to-verify-that-bingbot-is-bingbot
- **Respalda:** Verificar Bingbot con DNS inverso (el nombre debe terminar en search.msn.com) y DNS directo que devuelva la misma IP; no fijar listas de IP en el código.
- **Limitaciones:** Antigua; Microsoft publicó después un archivo de IP de Bingbot (no verificado en esta revisión), por lo que el método DNS sigue siendo la referencia citada.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S107 — The /llms.txt file (v2.1)
- **Autores:** Jeremy Howard
- **Organización:** Answer.AI (llmstxt.org)
- **Fecha:** 2024-09-03
- **URL:** https://llmstxt.org/
- **Respalda:** Propuesta para publicar un archivo Markdown /llms.txt con un H1 obligatorio, un resumen en cita y secciones H2 con listas de enlaces a documentos Markdown; puede ubicarse en subrutas; la versión 2.1 añade la versión Markdown de cada página (.md) y su descubrimiento con rel="alternate" type="text/markdown" y rel="describedby".
- **Limitaciones:** Es una propuesta, no un estándar; no documenta qué sistemas la usan. Fecha de la v2.1 no indicada en la página.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S108 — Model Context Protocol Specification (versión 2026-07-28)
- **Autores:** Model Context Protocol (proyecto abierto)
- **Organización:** modelcontextprotocol.io
- **Fecha:** 2026-07-28
- **URL:** https://modelcontextprotocol.io/specification/2026-07-28
- **Respalda:** MCP es un protocolo abierto basado en JSON-RPC 2.0 entre hosts (aplicaciones de IA), clientes y servidores; los servidores ofrecen recursos, prompts y herramientas; exige consentimiento explícito del usuario para acceder a datos e invocar herramientas, y las descripciones de herramientas se consideran no fiables salvo que procedan de un servidor de confianza.
- **Limitaciones:** Define un canal de integración, no un mecanismo de visibilidad en motores de búsqueda.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S109 — Web Vitals
- **Autores:** Philip Walton
- **Organización:** Google (web.dev)
- **Fecha:** 2024-10-31
- **URL:** https://web.dev/articles/vitals
- **Respalda:** Umbrales «buenos»: LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1, medidos en el percentil 75 de cargas, separando móvil y escritorio; INP pasó a ser Core Web Vital estable en 2024 en sustitución de FID.
- **Limitaciones:** Métricas de experiencia de usuario; no miden la visibilidad en motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S110 — Understanding page experience in Google Search results
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-09-22
- **URL:** https://developers.google.com/search/docs/appearance/page-experience
- **Respalda:** Google indica que sus sistemas de clasificación usan las Core Web Vitals, que unas buenas cifras no garantizan posiciones altas y que la Búsqueda intenta mostrar el contenido más relevante aunque la experiencia de página sea mejorable.
- **Limitaciones:** No indica el peso de estas señales.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S111 — Page Structure Tutorial
- **Autores:** Eric Eggert, Shadi Abou-Zahra (editores); Brian Elton (actualización)
- **Organización:** W3C Web Accessibility Initiative
- **Fecha:** 2026-04-08
- **URL:** https://www.w3.org/WAI/tutorials/page-structure/
- **Respalda:** Recomienda marcar regiones con HTML5 y roles WAI-ARIA, encabezados anidados de forma lógica y elementos con significado para que la navegación y el procesamiento sean más eficientes; relaciona estas técnicas con WCAG 1.3.1, 2.4.1, 2.4.6 y 2.4.10.
- **Limitaciones:** Trata accesibilidad, no motores de búsqueda: la relación con la extracción de pasajes es una inferencia (nivel C).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S112 — A Content Analysis of llms.txt Files from the July 2026 Crawl Archive
- **Autores:** Malte Ostendorff
- **Organización:** Common Crawl Foundation (sin ánimo de lucro)
- **Fecha:** 2026-08-31
- **URL:** https://commoncrawl.org/blog/a-content-analysis-of-llms-txt-files-from-the-july-2026-crawl-archive
- **Respalda:** De 6.563.125 URL de llms.txt o llms-full.txt intentadas, el 69,8 % devolvió 404 y el 19,61 % 200 (de ellas, el 40,36 % era HTML); el 68,27 % de los archivos procede de plantillas (Wix, 41,34 % del corpus); el 49,90 % tiene la forma completa de la propuesta (H1, resumen en cita y secciones de enlaces) y el 22,56 % no contiene enlaces; el 6,59 % incluye lenguaje de políticas que la especificación no contempla; se detectaron casos de instrucciones dirigidas a modelos (inyección), con 4 casos graves confirmados.
- **Limitaciones:** Un único rastreo (sin tendencia); solo respuestas 200 con texto; muestra aleatoria dentro de los hosts que Common Crawl puede rastrear; los recuentos de abuso son cotas inferiores; no mide si los sistemas de IA leen o usan los archivos.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S113 — Submit product feeds (OpenAI Commerce)
- **Autor / organización:** OpenAI for Developers
- **Fecha:** Sin fecha visible
- **URL:** https://developers.openai.com/commerce/guides/submit-product-feeds
- **Respalda:** Las empresas pueden enviar, tras verificar su identidad, un feed de productos que sigue el esquema de OpenAI (campos obligatorios, item_id estable) por carga manual, URL HTTPS o SFTP; el feed aporta datos estructurados de catálogo para el descubrimiento de productos y la web o el plugin del comercio comprueba la oferta vigente cuando el cliente actúa.
- **Limitaciones:** No indica frecuencia de actualización ni criterios de ordenación; no afirma que el envío garantice aparecer. Documentación cambiante.
- **Nivel:** A. **Consulta:** 2026-12-21 (copia almacenada del 2026-12-20).

### Añadidas para el módulo 6

### S114 — Google Knowledge Graph Search API
- **Autores:** Google
- **Organización:** Google for Developers
- **Fecha:** 2024-04-26 (última actualización)
- **URL:** https://developers.google.com/knowledge-graph
- **Respalda:** La API permite buscar entidades del Knowledge Graph de Google con tipos de schema.org en JSON-LD; es de solo lectura, no apta como servicio crítico, devuelve entidades individuales y no grafos de entidades interconectadas (para datos de grafo remite a los volcados de Wikidata); se está migrando a Cloud Enterprise Knowledge Graph.
- **Limitaciones:** No informa de cómo se construye el Knowledge Graph ni de su uso en la Búsqueda o en funciones de IA.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S115 — How Google's Knowledge Graph works
- **Autores:** Google
- **Organización:** Knowledge Panel Help
- **Fecha:** Sin fecha visible
- **URL:** https://support.google.com/knowledgepanel/answer/9787176
- **Respalda:** Los hechos del Knowledge Graph proceden de fuentes que recopilan información factual, incluidas fuentes públicas, datos con licencia e información de los propietarios de contenido; las actualizaciones son mayoritariamente automáticas; los paneles aparecen automáticamente cuando hay suficiente información en la web abierta; los representantes oficiales pueden reclamar un panel y sugerir cambios; cualquiera puede enviar comentarios.
- **Limitaciones:** No detalla qué fuentes ni con qué peso; no trata los motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S116 — RDF 1.1 Concepts and Abstract Syntax
- **Autores:** Richard Cyganiak, David Wood, Markus Lanthaler (eds.)
- **Organización:** W3C
- **Fecha:** 2014-02-25 (Recomendación W3C)
- **URL:** https://www.w3.org/TR/rdf11-concepts/
- **Respalda:** Un grafo RDF es un conjunto de tripletas; cada tripleta tiene sujeto (IRI o nodo en blanco), predicado (IRI) y objeto (IRI, literal o nodo en blanco); los literales tienen forma léxica y tipo de dato (y etiqueta de idioma si son cadenas con idioma).
- **Limitaciones:** Especificación del modelo de datos, sin relación directa con buscadores. La página consultada no menciona RDF 1.2.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S117 — Wikidata:Notability
- **Autores:** Comunidad de Wikidata
- **Organización:** Wikidata (Wikimedia Foundation)
- **Fecha:** Sin fecha visible (página de política viva)
- **URL:** https://www.wikidata.org/wiki/Wikidata:Notability
- **Respalda:** Un elemento es aceptable si cumple al menos uno de tres criterios: tiene un enlace válido a una página de un proyecto Wikimedia (Wikipedia, Wikivoyage, Wikisource…); se refiere a una entidad claramente identificable que puede describirse con referencias serias y públicamente disponibles; o cubre una necesidad estructural.
- **Limitaciones:** Política comunitaria que puede cambiar; su aplicación depende de los editores. Consultada en copia almacenada.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S118 — Wikipedia:Conflict of interest
- **Autores:** Comunidad de Wikipedia en inglés
- **Organización:** Wikipedia (Wikimedia Foundation)
- **Fecha:** Sin fecha visible (guía viva)
- **URL:** https://en.wikipedia.org/wiki/Wikipedia:Conflict_of_interest
- **Respalda:** Editar sobre uno mismo, la empresa, clientes o empleadores es conflicto de interés y se desaconseja con fuerza; a los editores remunerados se les desaconseja muy firmemente editar artículos directamente; los Términos de Uso de Wikimedia obligan a declarar empleador, cliente y afiliación en contribuciones remuneradas; la alternativa es proponer cambios en la página de discusión con la plantilla de solicitud de edición.
- **Limitaciones:** Guía de la Wikipedia en inglés; otras ediciones lingüísticas tienen sus propias normas. Sin fecha de última edición en la copia consultada.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S119 — Organization structured data
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2026-09-08 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/organization
- **Respalda:** El marcado Organization ayuda a Google a desambiguar la organización; algunas propiedades (iso6523Code, naics) actúan internamente y otras (logo) en elementos visuales como el panel de conocimiento; no hay propiedades obligatorias; recomendadas: address, alternateName, contactPoint, description, duns, email, foundingDate, globalLocationNumber, iso6523Code, legalName, leiCode, logo, naics, name, numberOfEmployees, sameAs, taxID, telephone, url, vatID, entre otras; se coloca en la página de inicio o en una página que describa la organización; Google no garantiza que se muestren funciones basadas en datos estructurados.
- **Limitaciones:** Documenta la Búsqueda de Google; no el uso por otros motores ni por funciones generativas.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S120 — Article structured data (author markup best practices)
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2026-09-08 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/article
- **Respalda:** Incluir en el marcado a todos los autores que aparecen en la página, cada uno en su propio campo author; author.name solo con el nombre; author.url hacia una página que identifique al autor de forma única, o sameAs como alternativa; Person para personas y Organization para organizaciones. Article (también NewsArticle y BlogPosting) no tiene propiedades obligatorias; recomendadas: author, dateModified, datePublished, headline, image.
- **Limitaciones:** Buenas prácticas para la Búsqueda de Google; no indica efecto en clasificación ni en motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S121 — Profile page (ProfilePage) structured data
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** Sin fecha visible en la copia consultada
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/profile-page
- **Respalda:** ProfilePage se diseña para sitios en los que creadores (personas u organizaciones) comparten perspectivas de primera mano; mainEntity (Person u Organization) y name son obligatorios; alternateName, identifier, sameAs (perfiles externos) y agentInteractionStatistic son opcionales; dateCreated y dateModified, recomendadas.
- **Limitaciones:** Orientado a foros, redes y perspectivas; Google no documenta su efecto en motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S122 — sameAs (Schema.org property)
- **Autores:** Schema.org
- **Organización:** Schema.org
- **Fecha:** V30.1 (2026-09-16)
- **URL:** https://schema.org/sameAs
- **Respalda:** sameAs: URL de una página web de referencia que indica sin ambigüedad la identidad del elemento; tipo esperado URL; aplicable a Thing.
- **Limitaciones:** Vocabulario; no dice cómo lo usan los buscadores.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S123 — Creating helpful, reliable, people-first content
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2026-10-05 (última actualización)
- **URL:** https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- **Respalda:** E-E-A-T no es un factor de clasificación específico, aunque Google usa una mezcla de factores para identificar contenido con buen E-E-A-T; la confianza es el aspecto más importante; recomienda indicar con precisión la autoría (firmas) donde el lector la espere, enlazar a información sobre los autores y evitar información de autoría engañosa; propone las preguntas Quién, Cómo y Por qué. Entre sus preguntas de autoevaluación: si el contenido aporta información, reportajes, investigación o análisis originales; si aporta valor sustancial frente a otras páginas de los resultados; si demuestra experiencia de primera mano; si se produce mucho contenido sobre muchos temas o con mucha automatización; si se cambian fechas para parecer reciente sin cambios sustanciales; y si se escribe para un número de palabras (Google no tiene uno preferido). Pregunta también si la información se presenta de forma que inspire confianza (fuentes claras, pruebas de la pericia, información sobre el autor o el sitio) y, en el apartado «Cómo», si el uso de automatización o IA queda claro para los visitantes mediante avisos y explicaciones de cómo y por qué se usó.
- **Limitaciones:** Orientación general de Google Search; no cuantifica efectos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S124 — Entity Linking with a Knowledge Base: Issues, Techniques, and Solutions
- **Autores:** Wei Shen, Jianyong Wang, Jiawei Han
- **Organización:** IEEE Transactions on Knowledge and Data Engineering
- **Fecha:** 2015
- **URL:** https://ieeexplore.ieee.org/document/6823700
- **Respalda:** Revisión del entity linking (también llamado desambiguación de entidades con nombre): generación de candidatos (diccionario de nombres a partir de títulos, redirecciones, páginas de desambiguación y textos de enlace), ordenación de candidatos (popularidad o probabilidad previa, similitud de contexto y coherencia entre entidades del documento) y predicción de menciones sin entidad (NIL).
- **Limitaciones:** Revisión anterior a los modelos de lenguaje grandes; volumen y páginas no verificados en esta revisión (texto consultado en la copia del autor).
- **Nivel:** B. **Consulta:** 2026-12-21.

### S125 — Neural Architectures for Named Entity Recognition
- **Autores:** Guillaume Lample, Miguel Ballesteros, Sandeep Subramanian, Kazuya Kawakami, Chris Dyer
- **Organización:** arXiv (NAACL 2016)
- **Fecha:** 2016-03-04 (v1) · 2016-04-07 (v3)
- **URL:** https://arxiv.org/abs/1603.01360
- **Respalda:** Dos arquitecturas neuronales (BiLSTM con CRF y un modelo por transiciones) con representaciones de palabras basadas en caracteres alcanzan resultados de estado del arte en NER en cuatro idiomas sin rasgos diseñados a mano ni gacetillas.
- **Limitaciones:** Resultados de 2016 en corpus de referencia; los sistemas actuales usan otros modelos. La página de arXiv no indica el congreso.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S126 — A New Entity Salience Task with Millions of Training Examples
- **Autores:** Jesse Dunietz, Daniel Gillick
- **Organización:** EACL 2014 (Association for Computational Linguistics), pp. 205–209
- **Fecha:** 2014-04
- **URL:** https://aclanthology.org/E14-4040/
- **Respalda:** Define la prominencia (salience) de una entidad en un documento y genera etiquetas automáticamente: una entidad es prominente si aparece en el resumen del artículo (110.639 documentos del NYT, 2,2 millones de entidades, ≈14 % prominentes); la línea base «aparece en la primera frase» obtiene F1 = 46,2 y el modelo con número de menciones, posición de la primera mención y otros rasgos alcanza F1 = 62,0.
- **Limitaciones:** Noticias en inglés de un periódico; investigación de Google que no documenta su uso en productos.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S127 — Analyzing Entities (Cloud Natural Language API)
- **Autores:** Google Cloud
- **Organización:** Google Cloud Documentation
- **Fecha:** 2026-12-10 (última actualización)
- **URL:** https://docs.cloud.google.com/natural-language/docs/analyzing-entities
- **Respalda:** El análisis de entidades devuelve, por entidad, nombre, tipo (PERSON, LOCATION, ORGANIZATION…), menciones con desplazamiento y tipo (PROPER, COMMON), metadatos que pueden incluir mid y wikipedia_url, y una puntuación de prominencia (salience) en la versión v1.
- **Limitaciones:** Es un producto de Google Cloud, no el sistema de la Búsqueda; la v2 no devuelve salience y los metadatos no están garantizados. De pago por uso: solo como herramienta opcional de análisis.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S128 — Wikidata: A Free Collaborative Knowledgebase
- **Autores:** Denny Vrandečić, Markus Krötzsch
- **Organización:** Communications of the ACM, 57, pp. 78–85
- **Fecha:** 2014
- **URL:** https://research.google/pubs/wikidata-a-free-collaborative-knowledge-base/
- **Respalda:** Presenta Wikidata como base de conocimiento colaborativa y multilingüe («una Wikipedia para datos») que gestiona la información factual de Wikipedia, y describe sus decisiones de diseño y su modelo de datos.
- **Limitaciones:** Descripción de 2014; el proyecto y sus políticas han evolucionado. Consultado el resumen.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S129 — JSON-LD 1.1
- **Autores:** Gregg Kellogg, Pierre-Antoine Champin, Dave Longley (eds.)
- **Organización:** W3C
- **Fecha:** 2020-07-16 (Recomendación W3C)
- **URL:** https://www.w3.org/TR/2020/REC-json-ld11-20200716/
- **Respalda:** JSON-LD 1.1 es un formato basado en JSON para serializar Linked Data; @context define los nombres abreviados, @id identifica nodos con IRI o nodos en blanco, @type fija el tipo de un nodo o el tipo de dato de un valor y @graph expresa un grafo.
- **Limitaciones:** Especificación de formato; no dice qué propiedades usan los buscadores ni con qué efecto.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S130 — SPARQL 1.1 Query Language
- **Autores:** Steve Harris, Andy Seaborne (eds.)
- **Organización:** W3C
- **Fecha:** 2013-03-21 (Recomendación W3C)
- **URL:** https://www.w3.org/TR/sparql11-query/
- **Respalda:** RDF es un formato de grafo dirigido y etiquetado; la mayoría de las consultas SPARQL contienen un conjunto de patrones de tripleta (basic graph pattern), que son como tripletas RDF en las que sujeto, predicado u objeto pueden ser variables.
- **Limitaciones:** Lenguaje de consulta; no describe cómo consultan sus grafos los buscadores ni los motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S131 — Data model (Schema.org)
- **Autores:** Schema.org
- **Organización:** Schema.org
- **Fecha:** V30.1 (2026-09-16)
- **URL:** https://schema.org/docs/datamodel.html
- **Respalda:** Los tipos de schema.org forman una jerarquía con herencia múltiple; cada propiedad tiene uno o más tipos como dominio y como rango (domainIncludes, rangeIncludes); el modelo deriva de RDF Schema y la representación canónica está en RDF/Turtle.
- **Limitaciones:** Describe el vocabulario, no su uso por buscadores; la página indica que es la versión de desarrollo.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S132 — Intro to How Structured Data Markup Works
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2025-12-10 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- **Respalda:** Google admite JSON-LD, Microdata y RDFa y, en general, recomienda JSON-LD si la configuración del sitio lo permite; recomienda comprobar el marcado con la prueba de resultados enriquecidos durante el desarrollo.
- **Limitaciones:** Trata de resultados enriquecidos en la Búsqueda; no describe el uso del marcado en funciones de IA.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S133 — General Structured Data Guidelines
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-07-10 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- **Respalda:** No marcar contenido invisible, irrelevante o engañoso; el marcado debe representar fielmente el contenido de la página; incluir las propiedades obligatorias; Google no garantiza que el marcado se muestre; un problema de datos estructurados puede causar una acción manual que retira la elegibilidad para resultados enriquecidos sin afectar a la clasificación en la búsqueda web.
- **Limitaciones:** Directrices para resultados enriquecidos de Google; no cubre otros motores.
- **Nivel:** A. **Consulta:** 2026-12-21.

### Añadidas para el módulo 7

### S134 — Latest Google Search documentation updates
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** Registro continuo; última entrada consultada 2026-12-11
- **URL:** https://developers.google.com/search/updates
- **Respalda:** Registro oficial de cambios: el resultado enriquecido de FAQ dejó de mostrarse el 2026-05-07 (aviso añadido el 2026-05-08; documentación retirada el 2026-06-15); en 2025 se retiraron course info, estimated salary, learning video, special announcement, vehicle listing y, en noviembre, practice problems; el 2025-01-22 se indicó que las rutas de navegación (breadcrumb) solo se muestran en ordenador.
- **Limitaciones:** Registro de cambios; no explica los motivos ni el efecto en clasificación.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S135 — Structured data markup that Google Search supports (Search gallery)
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-10-16 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- **Respalda:** Lista de 25 funciones con datos estructurados admitidas en la Búsqueda (entre ellas Article, Breadcrumb, Local business, Organization, Product, Profile page, Review snippet, Software app); FAQ y HowTo ya no figuran.
- **Limitaciones:** Cambia con frecuencia; revisar antes de cada auditoría.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S136 — Intro to Product Structured Data on Google
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2025-12-10 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/product
- **Respalda:** Distingue fragmentos de producto (páginas donde no se puede comprar directamente; más opciones de reseña, como pros y contras) y fichas de comerciante (páginas donde se compra; más detalle de producto, envío y devoluciones); recomienda combinar marcado en la página y feeds de Merchant Center para maximizar la elegibilidad y ayudar a verificar los datos.
- **Limitaciones:** Documenta funciones de Google Shopping y Búsqueda, no motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S137 — Merchant listing (Product, Offer) structured data
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** Sin fecha visible en la parte consultada
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
- **Respalda:** Propiedades obligatorias para fichas de comerciante: name, image, offers (Offer, no AggregateOffer) con precio mayor que cero y priceCurrency ISO 4217; recomendadas, entre otras, gtin, brand, aggregateRating, review, sku, availability, shippingDetails y hasMerchantReturnPolicy.
- **Limitaciones:** La página es larga y solo se leyó en parte; la fecha de actualización no se pudo ver.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S138 — Review Snippet (Review, AggregateRating) Structured Data
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-09-08 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/review-snippet
- **Respalda:** Las páginas con marcado LocalBusiness u Organization son inelegibles para estrellas cuando la entidad controla las reseñas sobre sí misma (reseñas autoatribuidas); lista de tipos admitidos (incluye Product, SoftwareApplication, LocalBusiness y Organization solo para sitios que reseñan a terceros); prohíbe reseñas falsas o incentivadas sin indicarlo de forma clara.
- **Limitaciones:** Se refiere a estrellas en la Búsqueda.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S139 — Local Business (LocalBusiness) Structured Data
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-09-08 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/local-business
- **Respalda:** Obligatorias: name y address; recomendadas: geo (5 decimales), openingHoursSpecification, telephone, url, priceRange, department, y aggregateRating/review solo para sitios que reseñan otros negocios; usar el subtipo más específico; una entrada LocalBusiness por ubicación; departamentos con department.
- **Limitaciones:** Documenta funciones de la Búsqueda.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S140 — How To Add Breadcrumb (BreadcrumbList) Markup
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-09-08 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
- **Respalda:** BreadcrumbList requiere itemListElement con al menos dos ListItem; cada ListItem lleva position, name e item (URL; puede omitirse en el último); la función se ofrece en ordenador.
- **Limitaciones:** Documenta la Búsqueda.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S141 — Software App (SoftwareApplication) Structured Data
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2026-09-08 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/software-app
- **Respalda:** Obligatorias: name, offers.price (0 si es gratuita) y aggregateRating o review; recomendadas: applicationCategory (de una lista admitida) y operatingSystem.
- **Limitaciones:** Documenta la Búsqueda.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S142 — Provide a site name to Google Search
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** Sin fecha anotada
- **URL:** https://developers.google.com/search/docs/appearance/site-names
- **Respalda:** Google genera el nombre del sitio automáticamente; el marcado WebSite (name y url obligatorios, alternateName opcional) en la página de inicio es la principal forma de indicar la preferencia; no se admite a nivel de subdirectorio.
- **Limitaciones:** Solo trata el nombre del sitio en resultados.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S143 — Rich Results Test (Search Console Help)
- **Autores:** Google
- **Organización:** Google Search Console Help
- **Fecha:** Sin fecha visible
- **URL:** https://support.google.com/webmasters/answer/7445569
- **Respalda:** Prueba una URL o un fragmento en JSON-LD, RDFa o Microdata y muestra qué tipos de resultado enriquecido encuentra, con errores y sugerencias; Google no garantiza que la página aparezca como en la vista previa; las páginas deben ser accesibles de forma anónima.
- **Limitaciones:** Solo valida los tipos admitidos por Google.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S144 — Announcing Schema Markup Validator: validator.schema.org (beta)
- **Autores:** Schema.org
- **Organización:** Schema.org
- **Fecha:** 2021-05-21
- **URL:** https://blog.schema.org/2021/05/21/announcing-schema-markup-validator-validator-schema-org-beta/
- **Respalda:** El validador comprueba que JSON-LD, RDFa y Microdata se usan de forma comprensible y avisa de combinaciones inusuales de tipos y propiedades; no comprueba los requisitos de servicios concretos (como la prueba de resultados enriquecidos de Google); sustituye al Structured Data Testing Tool de Google como validador general.
- **Limitaciones:** Anuncio de 2021 (beta); la herramienta puede haber cambiado.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S145 — Rich result report overview (Search Console Help)
- **Autores:** Google
- **Organización:** Google Search Console Help
- **Fecha:** Sin fecha visible
- **URL:** https://support.google.com/webmasters/answer/7552505
- **Respalda:** Cada informe cubre un tipo de datos estructurados; un elemento no válido tiene al menos un problema crítico que impide el resultado enriquecido; uno válido no tiene problemas críticos y puede tener problemas no críticos («mejorar el aspecto»); los informes muestran una muestra, no todos los elementos.
- **Limitaciones:** Solo para tipos con informe en Search Console.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S146 — Schema - Specification (Yoast developer portal)
- **Autores:** Yoast
- **Organización:** Yoast BV
- **Fecha:** Sin fecha (consultado 2026-12-21)
- **URL:** https://developer.yoast.com/features/schema/functional-specification/
- **Respalda:** Yoast genera un @graph en JSON-LD con nodos separados (WebSite, WebPage, Organization o Person, Article, BreadcrumbList…) enlazados por @id; recomienda que las integraciones usen su API para evitar grafos descosidos, propiedades duplicadas o @id compartidos, y desaconseja inyectar marcado con gestores de etiquetas.
- **Limitaciones:** Documentación de un proveedor sobre su propio producto.
- **Nivel:** A (fuente comercial). **Consulta:** 2026-12-21.

### S147 — Configuring “Schema Markup” in Rank Math for Rich Snippets
- **Autores:** Rank Math
- **Organización:** Rank Math
- **Fecha:** 2026-11-18 (modificación)
- **URL:** https://rankmath.com/kb/rich-snippets/
- **Respalda:** Rank Math asigna un tipo de schema por defecto a cada tipo de contenido (Article para entradas), añade automáticamente WebPage, WebSite, CollectionPage y ProfilePage, genera el de WooCommerce a partir de los datos del producto y solo permite varios tipos de schema por página en la versión PRO.
- **Limitaciones:** Documentación de un proveedor sobre su propio producto; cambia con las versiones.
- **Nivel:** A (fuente comercial). **Consulta:** 2026-12-21.

### S148 — WC_Structured_Data (WooCommerce code reference)
- **Autores:** WooCommerce
- **Organización:** WooCommerce / Automattic
- **Fecha:** Clase desde 3.0.0; métodos modificados en 11.2.0 y 11.3.0
- **URL:** https://woocommerce.github.io/code-reference/files/woocommerce-includes-class-wc-structured-data.html
- **Respalda:** WooCommerce genera JSON-LD propio: Product (ofertas, imágenes, SKU, GTIN/MPN, valoración), Review, BreadcrumbList, WebSite con SearchAction, Order en correos y OnlineStore con política de devoluciones.
- **Limitaciones:** Referencia de código; el resultado depende de la versión y del tema o plugins que lo modifiquen.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S149 — structured_data (Liquid filter)
- **Autores:** Shopify
- **Organización:** Shopify
- **Fecha:** Sin fecha visible
- **URL:** https://shopify.dev/docs/api/liquid/filters/structured_data
- **Respalda:** El filtro structured_data de Liquid convierte los objetos product y article en schema.org: Product (sin variantes), ProductGroup (con variantes) y Article.
- **Limitaciones:** El marcado real depende de que el tema lo use.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S150 — We Tracked 1,885 Pages Adding Schema. AI Citations Barely Moved.
- **Autores:** Louise Linehan, Xibeijia Guan
- **Organización:** Ahrefs
- **Fecha:** 2026-05-11 (modificado 2026-11-18)
- **URL:** https://ahrefs.com/blog/schema-ai-citations/
- **Respalda:** 1.885 páginas que añadieron JSON-LD (ago. 2025–mar. 2026) frente a unas 4.000 de control emparejadas; diferencias en diferencias con 30 días antes y después: AI Overviews −4,6 % (significativo), AI Mode +2,4 % y ChatGPT +2,2 % (no distinguibles de cero).
- **Limitaciones:** Solo páginas ya muy citadas; todos los tipos agrupados; ventana de 30 días; solo JSON-LD en el HTML; posibles cambios simultáneos en las páginas; estudio de una empresa con producto propio de medición.
- **Nivel:** B (fuente comercial). **Consulta:** 2026-12-21.

### S151 — Microsoft Bing/Copilot use schema for its LLMs
- **Autores:** Barry Schwartz
- **Organización:** Search Engine Land
- **Fecha:** 2025-03-20
- **URL:** https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455
- **Respalda:** Recoge que Fabrice Canel (Microsoft Bing) indicó en SMX Munich 2025 que el marcado schema ayuda a los LLM de Microsoft a entender el contenido (afirmación difundida por David Mihm y confirmada por Canel en comentarios).
- **Limitaciones:** Declaración informal recogida por prensa, sin documentación oficial de Microsoft ni detalle del mecanismo.
- **Nivel:** C. **Consulta:** 2026-12-21.

### S152 — ProfessionalService (Schema.org type)
- **Autores:** Schema.org
- **Organización:** Schema.org
- **Fecha:** Versión de desarrollo consultada 2026-12-21
- **URL:** https://schema.org/ProfessionalService
- **Respalda:** ProfessionalService (subtipo de LocalBusiness) está marcado como obsoleto por la confusión con Service; incluía tipos como Dentist, AccountingService, Attorney y Notary; LegalService se introdujo como supertipo más amplio de Attorney.
- **Limitaciones:** Vocabulario; no indica cómo lo tratan los buscadores.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S153 — LocalBusiness (Schema.org type)
- **Autores:** Schema.org
- **Organización:** Schema.org
- **Fecha:** Versión de desarrollo consultada 2026-12-21
- **URL:** https://schema.org/LocalBusiness
- **Respalda:** LocalBusiness es «un negocio físico concreto o una sucursal de una organización»; hereda de Organization y de Place; tiene subtipos como Dentist, LegalService, MedicalBusiness, FinancialService, Store o FoodEstablishment.
- **Limitaciones:** Vocabulario; la página se leyó en parte.
- **Nivel:** A. **Consulta:** 2026-12-21.

### Añadidas para el módulo 8

### S154 — How AI Mode is changing the way people search in the U.S.
- **Autores:** Shivani Mohan
- **Organización:** Google (The Keyword)
- **Fecha:** 2026-05-19
- **URL:** https://blog.google/products-and-platforms/products/search/ai-mode-us-insights/
- **Respalda:** AI Mode supera los mil millones de usuarios activos mensuales; la búsqueda media en AI Mode triplica la longitud de una consulta tradicional; más de una de cada seis búsquedas en EE. UU. usa voz o imagen; las consultas de planificación crecieron un 80 % más rápido que el total de AI Mode en seis meses y las de lluvia de ideas un 30 % más rápido desde el lanzamiento.
- **Limitaciones:** Datos agregados de Google sobre EE. UU., sin metodología detallada; no publica volúmenes por consulta.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S155 — AI adjusted volume: How Ahrefs approaches the challenge of estimating AI Search demand
- **Autores:** Constance Tan
- **Organización:** Ahrefs
- **Fecha:** 2026-08-17
- **URL:** https://ahrefs.com/blog/how-ahrefs-estimates-ai-search-demand/
- **Respalda:** Ahrefs estima la demanda de un prompt tomando el volumen de Google de la palabra clave principal con más volumen y aplicando una ratio por plataforma derivada de su tráfico de referencia agregado; reconoce que ninguna gran plataforma de IA salvo Microsoft Copilot comparte datos de consultas, que nadie tiene datos precisos de volumen de prompts, que los prompts reales son largos, personalizados y conversacionales, y que algunos «volúmenes de prompts» de herramientas están muy sobreestimados.
- **Limitaciones:** Documentación de un proveedor sobre su propia métrica; la ratio es un proxy direccional, no una medición de consultas reales.
- **Nivel:** A (fuente comercial). **Consulta:** 2026-12-21.

### S156 — Google Ads data shows query length shift post-AI Mode
- **Autores:** Jason Tabeling
- **Organización:** Search Engine Land
- **Fecha:** 2026-09-11
- **URL:** https://searchengineland.com/google-ads-data-shows-query-length-shift-post-ai-mode-458162
- **Respalda:** En datos de términos de búsqueda de Google Ads de una agencia, la cuota de impresiones de consultas de 1–2 palabras bajó del 42 % al 24 % y la de 3–4 palabras subió del 33 % al 48 % entre enero de 2025 y agosto de 2026.
- **Limitaciones:** Datos de cuentas de una agencia sin tamaño de muestra ni método de recogida; algunas cifras de conversiones del artículo son incoherentes entre sí.
- **Nivel:** C. **Consulta:** 2026-12-21.

### S157 — The «Jobs to Be Done» Theory of Innovation
- **Autores:** Theodore Kinni
- **Organización:** strategy+business
- **Fecha:** 2016-08-31
- **URL:** https://strategy-business.com/article/The-Jobs-to-Be-Done-Theory-of-Innovation
- **Respalda:** Resume la teoría de Christensen (Competing Against Luck, 2016): para diseñar un producto hay que entender para qué trabajo lo «contrata» el cliente («What job did you hire that product to do?»), traducirlo en una especificación y organizar la empresa para hacer bien ese trabajo; los ejemplos muestran que el trabajo depende de las circunstancias del cliente.
- **Limitaciones:** Reseña secundaria de un libro de gestión; la teoría no está validada empíricamente para el GEO. El artículo de HBR «Know Your Customers’ Jobs to Be Done» (Christensen, Hall, Dillon y Duncan) no se pudo consultar completo.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S158 — Gartner Sales Survey Finds 61% of B2B Buyers Prefer a Rep-Free Buying Experience
- **Autores:** Gartner
- **Organización:** Gartner
- **Fecha:** 2025-06-25
- **URL:** https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience
- **Respalda:** Encuesta a 632 compradores B2B (agosto–septiembre de 2024): el 61 % prefiere una experiencia de compra sin comercial; el 73 % evita a proveedores con comunicaciones irrelevantes; el 69 % encuentra incoherencias entre la web del proveedor y lo que dicen sus comerciales.
- **Limitaciones:** Nota de prensa de una consultora; el informe completo es de pago; no trata el uso de asistentes de IA.
- **Nivel:** B (fuente comercial). **Consulta:** 2026-12-21.

### S159 — Clio: Privacy-Preserving Insights into Real-World AI Use
- **Autores:** Alex Tamkin, Miles McCain, Kunal Handa, Esin Durmus, Liane Lovitt et al.
- **Organización:** Anthropic (arXiv:2412.13678)
- **Fecha:** 2024-12-18
- **URL:** https://arxiv.org/abs/2412.13678
- **Respalda:** Método para analizar de forma agregada y con protección de la privacidad un millón de conversaciones de Claude.ai; los usos más frecuentes fueron desarrollo de aplicaciones web y móviles (más del 10 %), educación (más del 7 %) y estrategia y operaciones empresariales (casi el 6 %); el uso varía por idioma.
- **Limitaciones:** Solo Claude.ai (Free y Pro) en un periodo concreto; no ofrece volúmenes de consultas por tema ni datos públicos de prompts.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S160 — NIST/SEMATECH e-Handbook of Statistical Methods: Glossary
- **Autores:** NIST
- **Organización:** National Institute of Standards and Technology
- **Fecha:** Sin fecha visible
- **URL:** https://itl.nist.gov/div898/handbook/glossary.htm
- **Respalda:** Define población («el conjunto completo de observaciones potenciales sobre cuyas propiedades queremos aprender»), muestra («el conjunto de unidades observadas») y estratos («los subgrupos que definen la población de interés», con planes de muestreo que a menudo se adaptan por estrato).
- **Limitaciones:** Glosario general; no trata el muestreo de prompts.
- **Nivel:** A. **Consulta:** 2026-12-21.

### Añadidas para el módulo 9

### S161 — Google Search's guidance on using generative AI content on your website
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2026-10-01 (última actualización)
- **URL:** https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- **Respalda:** Recomienda verificar a mano y revisar todo el contenido generado con IA antes de publicarlo, aplicar la misma revisión a títulos, metadescripciones, datos estructurados y textos alternativos, y valorar explicar a los lectores cómo se ha creado; generar muchas páginas sin aportar valor puede infringir la política de abuso de contenido a escala; Merchant Center exige marcar los datos de producto generados con IA; las imágenes generadas con IA deben llevar metadatos IPTC DigitalSourceType (TrainedAlgorithmicMedia).
- **Limitaciones:** Orientación de Google Search; no cuantifica efectos ni se aplica a otros motores.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S162 — Spam policies for Google web search
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2026-11-23 (última actualización)
- **URL:** https://developers.google.com/search/docs/essentials/spam-policies
- **Respalda:** Define el abuso de contenido a escala (muchas páginas generadas con el fin principal de manipular el ranking y sin ayudar a los usuarios, sea con IA, scraping, combinación de contenidos o varios sitios), la política de reputación del sitio (contenido de terceros alojado para aprovechar las señales del sitio anfitrión), el abuso de dominios caducados y el relleno de palabras clave. Define el spam de enlaces (crear enlaces con el fin principal de manipular el ranking): compraventa de enlaces, intercambios excesivos, programas automáticos, publirreportajes, artículos de invitados o notas de prensa con anclas optimizadas, directorios de baja calidad y comentarios en foros con enlaces optimizados; los enlaces pagados con rel="nofollow" o "sponsored" no infringen la política. Define el abuso de páginas puerta (doorway abuse): sitios o páginas creados para posicionar en consultas específicas y similares que llevan a páginas intermedias menos útiles que el destino final; entre los ejemplos, varios dominios o páginas dirigidos a regiones o ciudades concretas que canalizan a los usuarios hacia una sola página.
- **Limitaciones:** Políticas de Google Search; otros motores tienen directrices propias.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S163 — Google Search's guidance about AI-generated content
- **Autores:** Danny Sullivan y Chris Nelson
- **Organización:** Google Search Central Blog
- **Fecha:** 2023-02-08
- **URL:** https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
- **Respalda:** Google se centra en la calidad del contenido y no en cómo se produce; usar automatización o IA con el fin principal de manipular el ranking infringe sus políticas de spam; propone evaluar el contenido con las preguntas Quién, Cómo y Por qué; firmar como autor a la IA «probablemente no es la mejor forma» de explicar su papel.
- **Limitaciones:** El texto del artículo no se pudo extraer con la herramienta de consulta; los puntos se verificaron con la cobertura de Search Engine Land (2023-02-08) y con la guía vigente S161. Anterior a la versión vigente de las políticas de spam (S162).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S164 — What Evidence Do Language Models Find Convincing?
- **Autores:** Alexander Wan, Eric Wallace, Dan Klein
- **Organización:** UC Berkeley · ACL 2024 (2024.acl-long.403) · arXiv:2402.11782
- **Fecha:** 2024-02-19 (v1) · 2024-08-09 (v2)
- **URL:** https://arxiv.org/abs/2402.11782
- **Respalda:** Con el conjunto ConflictingQA (preguntas controvertidas con documentos reales a favor y en contra), los modelos se apoyan sobre todo en la relevancia del sitio para la consulta e ignoran en gran medida rasgos de estilo que las personas valoran, como incluir referencias científicas o un tono neutral.
- **Limitaciones:** Preguntas controvertidas de sí o no; modelos de 2023-2024 en un entorno controlado, no motores comerciales.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S165 — C-SEO Bench: Does Conversational SEO Work?
- **Autores:** Haritz Puerto, Martin Gubri, Tommaso Green, Seong Joon Oh, Sangdoo Yun
- **Organización:** NeurIPS 2025 (Datasets and Benchmarks) · arXiv:2506.11097
- **Fecha:** 2025-06-06 (v1) · 2025-10-20 (v3)
- **URL:** https://arxiv.org/abs/2506.11097
- **Respalda:** Banco de pruebas de métodos de «SEO conversacional» en varias tareas y dominios: la mayoría de los métodos actuales son en gran medida ineficaces y a menudo empeoran la posición del documento, mientras que mejorar el ranking de la fuente en el contexto (SEO tradicional) es bastante más eficaz; cuantos más actores aplican estas técnicas, menores son las ganancias (problema congestionado y de suma cero).
- **Limitaciones:** Entorno de laboratorio con modelos y recuperación controlados; no mide motores comerciales en producción.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S166 — Influence your byline dates in Google Search
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2025-12-10 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/publication-dates
- **Respalda:** Recomienda mostrar una fecha visible y etiquetada, hacer coincidir la fecha visible con la de los datos estructurados (datePublished, dateModified), indicar zona horaria si se da la hora, no usar fechas futuras ni fechas de los hechos descritos y, si Google elige mal, reducir otras fechas visibles en la página.
- **Limitaciones:** Trata cómo Google muestra la fecha; no afirma que actualizar la fecha mejore la posición.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S167 — Google's Information Gain Patent
- **Autores:** Roger Montti
- **Organización:** Search Engine Journal
- **Fecha:** 2024-08-15 (actualizado 2026-11-30)
- **URL:** https://www.searchenginejournal.com/googles-information-gain-patent-for-ranking-web-pages/524464/
- **Respalda:** Describe la patente US12013887B2 «Contextual estimation of link information gain» (presentada en 2018, concedida en junio de 2024): una puntuación de la información nueva que aporta un documento respecto a lo que el usuario ya ha visto, planteada en el contexto de asistentes automatizados.
- **Limitaciones:** Fuente secundaria; la patente no se consultó directamente. Una patente no demuestra que Google use el método ni cómo.
- **Nivel:** C. **Consulta:** 2026-12-21.

### S168 — How AI is powering a more helpful Google
- **Autores:** Prabhakar Raghavan
- **Organización:** Google (The Keyword)
- **Fecha:** 2020-10-15
- **URL:** https://blog.google/products/search/search-on/
- **Respalda:** Google anunció que puede valorar la relevancia de pasajes concretos y no solo de páginas enteras, de modo que una frase de respuesta enterrada en una página larga puede salir a la luz; estimó que mejoraría el 7 % de las consultas en todos los idiomas al desplegarse.
- **Limitaciones:** Anuncio de 2020 sobre la búsqueda clásica; no describe la selección de fuentes de AI Overviews ni de otros motores.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S169 — Managing multi-regional and multilingual sites
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2025-12-10 (última actualización)
- **URL:** https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- **Respalda:** Recomienda URL distintas por idioma enlazadas con hreflang, no redirigir automáticamente por idioma supuesto sino ofrecer enlaces visibles, usar un solo idioma para contenido y navegación en cada página y evitar traducir solo la plantilla; enumera señales de segmentación por país (ccTLD, hreflang, direcciones y teléfonos locales, moneda, enlaces locales, perfil de empresa) e indica que Google ignora las metaetiquetas geo.
- **Limitaciones:** Documentación de Google Search; no trata la traducción automática ni los motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S170 — Write high quality reviews
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2025-12-10 (última actualización)
- **URL:** https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews
- **Respalda:** Recomienda que las reseñas muestren pericia, aporten evidencias propias (fotos, audio, enlaces), incluyan mediciones cuantitativas, expliquen qué diferencia al producto, comparen con alternativas indicando para quién es mejor cada una, recojan ventajas e inconvenientes según investigación propia, justifiquen con evidencia de primera mano cualquier «mejor» y que las listas ordenadas se sostengan por sí mismas.
- **Limitaciones:** Orientación para Google Search; no cuantifica efectos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S171 — Manipulating Large Language Models to Increase Product Visibility
- **Autores:** Aounon Kumar, Himabindu Lakkaraju
- **Organización:** Harvard University · arXiv:2404.07981
- **Fecha:** 2024-04-11 (v1) · 2024-09-02 (v2)
- **URL:** https://arxiv.org/abs/2404.07981
- **Respalda:** Añadir una secuencia de texto optimizada (strategic text sequence) a la página de información de un producto puede aumentar mucho la probabilidad de que un modelo de lenguaje lo recomiende en primer lugar, en un catálogo ficticio de cafeteras.
- **Limitaciones:** Entorno experimental con catálogo ficticio; técnica adversaria que los proveedores tratan como manipulación y que puede dejar de funcionar; no se recomienda como estrategia.
- **Nivel:** B. **Consulta:** 2026-12-21.

### Añadidas para el módulo 10

### S172 — Search Quality Rater Guidelines
- **Autores:** Google
- **Organización:** Google Search
- **Fecha:** Diciembre de 2026 (portada)
- **URL:** https://services.google.com/fh/files/misc/hsw-sqrg.pdf
- **Respalda:** Manual con el que evaluadores externos valoran resultados; ninguna valoración ni evaluador influye directamente en la posición de una página; define Experience, Expertise, Authoritativeness y Trust, con la confianza como exactitud, honestidad, seguridad y fiabilidad; pide investigar la reputación del sitio y del creador, basada en la experiencia de usuarios reales y la opinión de expertos; aplica exigencias de calidad más altas a los temas YMYL (Your Money or Your Life: salud, economía, seguridad o bienestar).
- **Limitaciones:** Es un manual para evaluadores, no una descripción del algoritmo; no se aplica a motores de otras empresas.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S173 — A guide to Google Search ranking systems
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2026-12-01 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/ranking-systems-guide
- **Respalda:** Google tiene sistemas que analizan cómo se enlazan las páginas para entender de qué tratan y cuáles son más útiles; PageRank sigue formando parte de sus sistemas principales; los sistemas de información fiable elevan páginas con autoridad y degradan contenido de baja calidad; el sistema de reseñas premia análisis perspicaces e investigación original de expertos o entusiastas.
- **Limitaciones:** Descripción general sin pesos ni detalles; solo Google Search.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S174 — An Analysis of AI Overview Brand Visibility Factors (75K Brands Studied)
- **Autores:** Louise Linehan, Xibeijia Guan
- **Organización:** Ahrefs
- **Fecha:** 2025-05-26 (modificado 2026-04-27)
- **URL:** https://ahrefs.com/blog/ai-overview-brand-correlation/
- **Respalda:** Correlación de Spearman entre factores de 75.000 marcas y sus menciones en AI Overviews: menciones de marca en la web 0,664; anclas con marca 0,527; volumen de búsqueda de marca 0,392; Domain Rating 0,326; dominios de referencia 0,295; backlinks 0,218; número de páginas 0,17. El cuartil superior en menciones web promedió 169 menciones en AI Overviews frente a 14 del siguiente.
- **Limitaciones:** Correlación, no causalidad (lo advierte la propia autora); solo AI Overviews; datos y métricas del propio proveedor; marcas con DR > 40 y palabra clave de al menos 800 búsquedas; un 26 % sin menciones excluido.
- **Nivel:** C (fuente comercial). **Consulta:** 2026-12-21.

### S175 — What is Ahrefs Domain Rating and how is it calculated?
- **Autores:** Ahrefs
- **Organización:** Ahrefs Help Center
- **Fecha:** Sin fecha visible
- **URL:** https://help.ahrefs.com/ahrefs-terminology/site-explorer/what-is-ahrefs-domain-rating-and-how-is-it-calculated
- **Respalda:** DR es una puntuación de 0 a 100 de la fuerza del perfil de enlaces de un sitio en relación con los demás de la base de datos de Ahrefs, calculada de forma iterativa a partir de la cantidad y calidad de los dominios que enlazan y de cuántos sitios enlaza cada uno; es relativa, de modo que un valor concreto no tiene significado fijo.
- **Limitaciones:** Documentación del proveedor sobre su métrica propietaria; no es una métrica de Google.
- **Nivel:** A (fuente comercial). **Consulta:** 2026-12-21.

### S176 — Qualify your outbound links to Google
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2025-12-10 (última actualización)
- **URL:** https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
- **Respalda:** Define rel="sponsored" para enlaces de anuncios o pagados, rel="ugc" para contenido generado por usuarios y rel="nofollow" para otros casos; los enlaces con estos atributos generalmente no se siguen.
- **Limitaciones:** Solo Google Search.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S177 — Prohibited & restricted content (Maps user-contributed content policy)
- **Autores:** Google
- **Organización:** Ayuda de Google Maps
- **Fecha:** Sin fecha visible
- **URL:** https://support.google.com/contributionpolicy/answer/7400114
- **Respalda:** Prohíbe reseñas pagadas o incentivadas (dinero, descuentos, productos) también para eliminar o cambiar reseñas negativas, desalentar reseñas negativas o pedir solo las positivas, exigir al personal un número de reseñas, el contenido basado en conflictos de interés (empleo, relación contractual o personal), las cuentas múltiples y los patrones anómalos de reseñas.
- **Limitaciones:** Política de Google Maps; otras plataformas tienen las suyas.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S178 — Federal Trade Commission Announces Final Rule Banning Fake Reviews and Testimonials
- **Autores:** Federal Trade Commission
- **Organización:** FTC (Estados Unidos)
- **Fecha:** 2024-08-14
- **URL:** https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials
- **Respalda:** Prohíbe reseñas y testimonios falsos (incluidos los generados con IA), comprar reseñas condicionadas a su sentido, reseñas de directivos o empleados sin revelar la relación, presentar como independientes webs de reseñas controladas por la empresa, suprimir reseñas negativas con amenazas y comprar o vender indicadores falsos de redes sociales; permite multas civiles a infractores conscientes. Entra en vigor 60 días después de su publicación en el Federal Register.
- **Limitaciones:** Normativa de Estados Unidos; para la UE véase S179.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S179 — Directive (EU) 2019/2161, Article 3 (amendments to Directive 2005/29/EC)
- **Autores:** Parlamento Europeo y Consejo de la UE
- **Organización:** Unión Europea (texto consultado en la copia de legislation.gov.uk)
- **Fecha:** 2019-11-27
- **URL:** https://www.legislation.gov.uk/eudr/2019/2161/article/3
- **Respalda:** Si un comerciante muestra reseñas, es información sustancial indicar si y cómo garantiza que proceden de consumidores que han usado o comprado el producto (art. 7.6); es práctica desleal afirmar que las reseñas son de usuarios reales sin tomar medidas razonables para comprobarlo (anexo I, punto 23 ter) y enviar o encargar reseñas falsas o tergiversar reseñas reales (punto 23 quater).
- **Limitaciones:** Se consultó la copia del texto en legislation.gov.uk porque EUR-Lex no respondió; la transposición española no se ha revisado en esta formación.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S180 — OpenAI and Reddit Partnership
- **Autores:** OpenAI
- **Organización:** OpenAI
- **Fecha:** 2024-05-16
- **URL:** https://openai.com/index/openai-and-reddit-partnership/
- **Respalda:** OpenAI accede a la Data API de Reddit (contenido estructurado en tiempo real) para mostrar contenido de Reddit en ChatGPT y nuevos productos; Reddit usará modelos de OpenAI y OpenAI pasa a ser anunciante.
- **Limitaciones:** No detalla cómo pesa Reddit en las respuestas.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S181 — An expanded partnership with Reddit
- **Autores:** Rajan Patel
- **Organización:** Google (The Keyword)
- **Fecha:** 2024-02-22
- **URL:** https://blog.google/inside-google/company-announcements/expanded-reddit-partnership/
- **Respalda:** Google accede a la Data API de Reddit para entender mejor su contenido y mostrarlo, entrenar con él y usarlo en sus productos, y prevé mostrar información de Reddit de forma más destacada; el acuerdo no cambia el uso de contenido público rastreable.
- **Limitaciones:** No detalla efectos en AI Overviews ni pesos de clasificación.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S182 — What We’re Doing to Support Authentic Content and Conversations on LinkedIn
- **Autores:** LinkedIn Corporate Communications
- **Organización:** LinkedIn
- **Fecha:** 2026-03-13
- **URL:** https://news.linkedin.com/2026/authentic-content-and-conversations
- **Respalda:** LinkedIn no permite los grupos de interacción coordinada (engagement pods) ni los comentarios publicados con extensiones, scripts o herramientas de terceros; puede reducir su visibilidad y restringir cuentas; más de 100 millones de miembros tienen alguna verificación.
- **Limitaciones:** Comunicado de la plataforma; no publica métricas de aplicación.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S183 — Notability in the English Wikipedia
- **Autores:** Editores de Wikipedia
- **Organización:** Wikipedia
- **Fecha:** Página viva (consulta 2026-12-21)
- **URL:** https://en.wikipedia.org/wiki/Notability_in_the_English_Wikipedia
- **Respalda:** La notabilidad exige cobertura significativa en fuentes secundarias fiables e independientes del tema; las fuentes autopublicadas no cuentan; sintetizar material propio se considera investigación original, prohibida.
- **Limitaciones:** Artículo descriptivo, no la guía oficial; la guía específica para empresas (NCORP) no se pudo consultar.
- **Nivel:** C. **Consulta:** 2026-12-21.

### S184 — The Anatomy of a Large-Scale Hypertextual Web Search Engine
- **Autores:** Sergey Brin, Lawrence Page
- **Organización:** Stanford University · Computer Networks 30
- **Fecha:** 1998
- **URL:** https://research.google/pubs/the-anatomy-of-a-large-scale-hypertextual-web-search-engine/
- **Respalda:** Presenta el prototipo de Google y PageRank: la importancia de una página se calcula a partir de las páginas que la enlazan, ponderadas por su propio PageRank y divididas por su número de enlaces salientes; modelo del «navegante aleatorio» con factor de amortiguación d (habitualmente 0,85).
- **Limitaciones:** Describe el sistema de 1998; Google ha cambiado mucho desde entonces y no publica la versión actual (ver S173). Fórmula consultada en una copia PDF del artículo.
- **Nivel:** B. **Consulta:** 2026-12-21.

### S185 — What is Authority Score?
- **Autores:** Semrush
- **Organización:** Semrush Knowledge Base
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://www.semrush.com/kb/747-authority-score-backlink-scores
- **Respalda:** Authority Score es una métrica compuesta de 1 a 100 pensada para comparar dominios; combina la fuerza de los enlaces (número y autoridad de dominios de referencia follow), el tráfico orgánico estimado por la propia herramienta e indicadores de perfil no natural (spam); se recalcula cada dos semanas.
- **Limitaciones:** Documentación del proveedor sobre su métrica propietaria; no es una métrica de Google. La documentación equivalente de Moz (Domain Authority) no se pudo consultar (acceso bloqueado).
- **Nivel:** A (fuente comercial). **Consulta:** 2026-12-21.

### Añadidas para el módulo 13

### S186 — How AI Chat is Rewriting B2B Software Buying [Insights From 1,000+ Decision Makers]
- **Autores:** Tim Sanders
- **Organización:** G2
- **Fecha:** 2025-10-06
- **URL:** https://learn.g2.com/ai-search-surging-for-b2b-buyers
- **Respalda:** Encuesta de G2 (agosto de 2025) a más de 1.000 compradores de software B2B: el 87 % dice que los chatbots de IA están cambiando cómo investigan; la mitad empieza el proceso de compra en un chatbot en lugar de en Google; el chat de IA es la primera fuente para elaborar la lista corta de proveedores, por delante de las webs de reseñas y de las webs de los proveedores.
- **Limitaciones:** Fuente comercial de una plataforma de reseñas con interés en el tema; solo compradores de software; no publica el cuestionario ni el detalle de la muestra; no extrapolable a compras industriales.
- **Nivel:** C (fuente comercial). **Consulta:** 2026-12-21.

### S187 — File types indexable by Google
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2026-02-03 (última actualización)
- **URL:** https://developers.google.com/search/docs/crawling-indexing/indexable-file-types
- **Respalda:** Google puede indexar el contenido textual de numerosos tipos de archivo, entre ellos PDF (Adobe Portable Document Format), que figura entre los formatos codificados que requieren un analizador específico para extraer el texto.
- **Limitaciones:** Solo Google Search; no describe cómo tratan los PDF otros motores ni los sistemas de recuperación de los motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S188 — Techniques for WCAG 2.0: PDF Techniques
- **Autores:** W3C Web Accessibility Initiative
- **Organización:** W3C
- **Fecha:** Nota del W3C (versión vigente consultada)
- **URL:** https://www.w3.org/TR/WCAG20-TECHS/pdf
- **Respalda:** Técnicas de accesibilidad para PDF: texto alternativo en imágenes (PDF1), orden de lectura (PDF3), etiquetas de tabla (PDF6), OCR de documentos escaneados para tener texto real (PDF7), encabezados etiquetados (PDF9), idioma del documento (PDF16), título del documento (PDF18) y listas etiquetadas (PDF21), entre otras.
- **Limitaciones:** Técnicas de accesibilidad, no de posicionamiento; que un PDF etiquetado se recupere mejor en motores generativos es una inferencia.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S189 — La Normalización (Informes de Normalización)
- **Autores:** UNE Asociación Española de Normalización
- **Organización:** UNE
- **Fecha:** Sin fecha visible
- **URL:** https://www.une.org/normalizacion_documentos/normalizacion_une.pdf
- **Respalda:** Una norma es un documento de aplicación voluntaria que contiene especificaciones técnicas, elaborado por consenso y aprobado por un organismo reconocido (art. 8 de la Ley 21/1992); UNE es el único organismo de normalización en España y representa a España en CEN e ISO; más del 90 % de las normas tienen alcance internacional.
- **Limitaciones:** Documento divulgativo de la propia UNE; la página principal sobre qué es una norma no respondió y se consultó este PDF.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S190 — [GA4] Default channel group
- **Autores:** Google
- **Organización:** Ayuda de Google Analytics
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/analytics/answer/9756891
- **Respalda:** La agrupación de canales predeterminada de GA4 incluye el canal AI Assistant para usuarios que llegan desde fuentes como ChatGPT, Gemini, Deepseek, Copilot o Grok; excluye AI Overviews y AI Mode de Google; la regla es que el medio coincida con «ai-assistant», asignado cuando el referente está en la lista de asistentes de Google.
- **Limitaciones:** La lista completa de fuentes está en una hoja descargable que no se pudo abrir; no indica desde cuándo existe el canal; no recoge el tráfico sin referente.
- **Nivel:** A. **Consulta:** 2026-12-21.

### Añadidas para el módulo 11

### S191 — Tips to improve your local ranking on Google
- **Autores:** Google
- **Organización:** Ayuda de Google Business Profile
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/business/answer/7091
- **Respalda:** Los resultados locales se basan sobre todo en relevancia (cuánto encaja el perfil con lo que se busca), distancia (lo lejos que está el negocio de quien busca; si no comparte su ubicación, Google usa lo que sabe de ella) y prominencia (lo conocido que es el negocio, también por enlaces, artículos y directorios). «More reviews and positive ratings can help your business's local ranking». «There's no way to request or pay for a better local ranking on Google». Consejos: verificar, mantener la información al día, responder reseñas, añadir fotos y vídeos, añadir productos.
- **Limitaciones:** Descripción general sin pesos ni detalle de señales; solo Google Search y Maps, no otros motores ni asistentes.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S192 — Guidelines for representing your business on Google
- **Autores:** Google
- **Organización:** Ayuda de Google Business Profile
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/business/answer/3038177
- **Respalda:** Nombre del mundo real sin información innecesaria (eslóganes, horarios, teléfonos, URL); dirección precisa, sin apartados de correo ni oficinas virtuales; los negocios con área de servicio ocultan la dirección y su área no debería superar unas 2 horas en coche desde la base; usar las menos categorías posibles para describir el negocio principal; un solo perfil por ubicación; departamentos de cara al público con nombre y categoría propios; profesionales individuales sin varios perfiles por especialidad; teléfono local bajo control directo del negocio en lugar de una centralita; la web debe representar esa ubicación.
- **Limitaciones:** Normas de elegibilidad, no factores de posicionamiento; se actualizan sin fecha visible.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S193 — Tips to get more Google reviews
- **Autores:** Google
- **Organización:** Ayuda de Google Business Profile
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/business/answer/7035772
- **Respalda:** Se puede pedir reseñas con un enlace o un código QR; ofrecer incentivos (bienes o servicios gratis o con descuento) a cambio de reseñas, de cambiarlas o de retirar reseñas negativas está prohibido y se considera contenido falso; las respuestas deben ser profesionales, breves y pertinentes, sin promociones ni datos privados, reconociendo errores en las negativas.
- **Limitaciones:** No menciona la solicitud selectiva (review gating), que sí prohíbe la política de contenido de Maps (S177).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S194 — Understand your Business Profile performance & insights
- **Autores:** Google
- **Organización:** Ayuda de Google Business Profile
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/business/answer/9918094
- **Respalda:** Métricas disponibles solo para perfiles verificados: interacciones, búsquedas (términos usados para encontrar el negocio, actualizados al inicio de cada mes con hasta 5 días de retraso), visualizaciones en Search y Maps (usuarios únicos, una vez por persona y día), solicitudes de cómo llegar, llamadas, clics en el sitio web, conversaciones por mensajes, reservas, productos, menús y ofertas; incluyen resultados orgánicos y de Google Ads.
- **Limitaciones:** No distingue AI Overviews ni AI Mode; no hay desglose por dispositivo; puede no estar disponible para todos los perfiles.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S195 — Introducing the New Bing Places for Business: Built for Business Owners, Powered by Research
- **Autores:** Microsoft Bing (sin autor visible)
- **Organización:** Microsoft
- **Fecha:** 2025-10-03
- **URL:** https://blogs.bing.com/search/October-2025/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research
- **Respalda:** La gestión de fichas pasa de bingplaces.com a bing.com/forbusiness con migración automática; importación mejorada desde Google Business Profile que conserva nombre, horario y contacto; edición masiva y estado en tiempo real; herramienta de recomendaciones (fotos, web, horario, redes y enlaces propios de cada categoría); las fichas aparecen en los resultados de Bing y en Bing Maps; integración más profunda con Bing Maps y Copilot anunciada como plan futuro.
- **Limitaciones:** Anuncio de producto; no describe métodos de verificación ni si los datos de Bing Places alimentan las respuestas de Copilot.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S196 — Introducing Apple Business Connect
- **Autores:** Apple Newsroom
- **Organización:** Apple
- **Fecha:** 2023-01-11
- **URL:** https://apple.com/newsroom/2023/01/introducing-apple-business-connect
- **Respalda:** Herramienta gratuita para que los negocios personalicen sus fichas de lugar (place cards) en Apple Maps, Messages, Wallet, Siri y otras apps: fotos, logotipo, Showcases con ofertas y acciones (pedir, reservar); Apple verifica el negocio antes de reclamar ubicaciones; las empresas con muchas ubicaciones pueden usar la API mediante agencias de gestión de fichas.
- **Limitaciones:** Anuncio de 2023: el producto se integró en Apple Business en 2026 (S197).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S197 — Introducing Apple Business: a new all-in-one platform for businesses of all sizes
- **Autores:** Apple Newsroom
- **Organización:** Apple
- **Fecha:** 2026-03-24
- **URL:** https://apple.com/ca/newsroom/2026/03/introducing-apple-business-a-new-all-in-one-platform-for-businesses-of-all-sizes
- **Respalda:** Desde el 14 de abril de 2026 Apple Business sustituye a Apple Business Connect, Business Essentials y Business Manager (los datos de Business Connect se migran); es gratuito en más de 200 países y regiones; las fichas enriquecidas con fotos, ubicación y horario aparecen en Maps, Safari y Spotlight; Showcases, acciones personalizadas e información sobre cómo encuentran los clientes el negocio en Maps; anuncios en Maps (Estados Unidos y Canadá) a partir del verano de 2026, marcados como tales.
- **Limitaciones:** Nota de prensa de la propia Apple; algunas funciones varían por país; no explica cómo Siri o Apple Intelligence usan los datos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S198 — How we're reimagining Maps with Gemini
- **Autores:** Miriam Daniel (VP y GM de Google Maps)
- **Organización:** Google
- **Fecha:** 2026-03-12
- **URL:** https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/
- **Respalda:** Ask Maps responde en conversación a preguntas complejas sobre lugares con un mapa personalizado; analiza información de más de 300 millones de lugares y consejos de más de 500 millones de colaboradores; adapta los resultados a los lugares que el usuario ha buscado o guardado; permite reservar, guardar, compartir y obtener indicaciones; despliegue inicial en Estados Unidos e India (Android e iOS).
- **Limitaciones:** Anuncio de producto: no explica cómo se seleccionan los lugares ni qué peso tienen las reseñas; disponibilidad limitada en la fecha de consulta.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S199 — Uncovering ChatGPT Search Sources
- **Autores:** Sammy Paget
- **Organización:** BrightLocal
- **Fecha:** 2024-12-12 (modificado 2025-11-14)
- **URL:** https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/
- **Respalda:** 800 búsquedas locales manuales en ChatGPT (noviembre de 2024; 20 sectores, 20 ciudades de EE. UU., una consulta transaccional y otra informativa por sector), registrando las 10 primeras fuentes: webs de negocios 58 %, menciones de negocios 27 % (Wikipedia, el 39 % de ellas), directorios 15 %; en consultas transaccionales las webs de negocios suben al 72 %; Yelp, Facebook y Google Maps no aparecieron como fuentes de directorio.
- **Limitaciones:** Empresa de software local con interés comercial; instantánea de noviembre de 2024 solo en EE. UU.; no indica el modelo; analiza tipos de fuente, no qué negocios se recomiendan ni con qué exactitud; los propios autores señalan patrones que no saben explicar.
- **Nivel:** C (fuente comercial). **Consulta:** 2026-12-21.

### Añadidas para el módulo 12

### S200 — Buy it in ChatGPT: Instant Checkout and the Agentic Commerce Protocol
- **Autores:** OpenAI
- **Organización:** OpenAI
- **Fecha:** 2025-09-29
- **URL:** https://openai.com/index/buy-it-in-chatgpt/
- **Respalda:** Presenta Instant Checkout (compra sin salir de ChatGPT, primero con vendedores de Etsy en EE. UU. y una sola unidad por pedido) y publica como estándar abierto el Agentic Commerce Protocol, desarrollado con Stripe. Afirma que los resultados de producto son orgánicos y no patrocinados, ordenados por relevancia, y que los artículos con Instant Checkout no tienen preferencia; cuando varios comercios venden el mismo producto, ChatGPT considera disponibilidad, precio, calidad y si el comercio tiene Instant Checkout. El comercio paga una comisión por compra completada.
- **Limitaciones:** Anuncio de producto: no detalla el algoritmo; en marzo de 2026 OpenAI cambió el enfoque de Instant Checkout (S201).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S201 — Powering product discovery in ChatGPT
- **Autores:** OpenAI
- **Organización:** OpenAI
- **Fecha:** 2026-03-24
- **URL:** https://openai.com/index/powering-product-discovery-in-chatgpt/
- **Respalda:** OpenAI reconoce que la versión inicial de Instant Checkout no ofrecía la flexibilidad deseada, permite a los comercios usar su propio proceso de pago y se centra en el descubrimiento de productos; amplía el Agentic Commerce Protocol como capa entre comercios y usuarios durante el descubrimiento: los comercios comparten feeds de productos y promociones mediante varias vías (incluidos Salesforce y Stripe); los comercios de Shopify no necesitan trabajo adicional y la compra se completa en la tienda del comercio dentro de un navegador integrado.
- **Limitaciones:** No explica cómo se ordenan los productos ni si hay resultados patrocinados; producto en evolución rápida.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S202 — New tech and tools for retailers to succeed in an agentic shopping era
- **Autores:** Vidhya Srinivasan (VP/GM Ads and Commerce)
- **Organización:** Google
- **Fecha:** 2026-01-11
- **URL:** https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms
- **Respalda:** Google lanza el Universal Commerce Protocol (UCP), estándar abierto de comercio agéntico para todo el recorrido de compra (descubrimiento, compra y posventa), compatible con A2A, AP2 y MCP y desarrollado con Shopify, Etsy, Wayfair, Target y Walmart; UCP impulsará el pago en fichas de producto elegibles de AI Mode y la app Gemini para comercios de EE. UU., con el comercio como vendedor; presenta Business Agent y docenas de atributos nuevos de Merchant Center para superficies conversacionales (preguntas frecuentes, accesorios compatibles, sustitutos), primero para un grupo reducido de comercios.
- **Limitaciones:** Anuncio de la propia Google; disponibilidad limitada a EE. UU. y a comercios seleccionados en la fecha del anuncio.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S203 — About the Universal Commerce Protocol (UCP) and UCP-powered checkout feature on Google
- **Autores:** Google
- **Organización:** Ayuda de Google Merchant Center
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/merchants/answer/16837055
- **Respalda:** El pago con UCP añade un botón «Comprar» a fichas elegibles en AI Mode, Gemini y formatos de YouTube (EE. UU.); el cliente paga con Google Pay y el comercio sigue siendo el vendedor; requisitos: formulario de interés, implementación técnica, cuenta en Google Pay & Wallet Console y el atributo de producto native_commerce; despliegue gradual en EE. UU., con Canadá y Australia después; limitado a comercios seleccionados.
- **Limitaciones:** Página de ayuda sin fecha; condiciones y países cambiantes.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S204 — Announcing Agent Payments Protocol (AP2)
- **Autores:** Stavan Parikh y Rao Surapaneni
- **Organización:** Google Cloud
- **Fecha:** 2025-09-16
- **URL:** https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol
- **Respalda:** AP2 es un protocolo abierto para iniciar y completar pagos dirigidos por agentes; usa mandatos firmados criptográficamente como prueba verificable de las instrucciones del usuario: un Intent Mandate con las reglas (límite de precio, plazos, condiciones) y un Cart Mandate que registra los artículos y el precio exactos aprobados; funciona como extensión de A2A y MCP; más de 60 organizaciones colaboran (Adyen, American Express, Mastercard, PayPal, Etsy, entre otras); especificación pública en GitHub.
- **Limitaciones:** Anuncio del promotor; no indica licencia ni adopción real en comercios.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S205 — Shop with AI Mode, use AI to buy and try clothes on yourself virtually
- **Autores:** Lilian Rincon (VP de Producto)
- **Organización:** Google
- **Fecha:** 2025-05-20
- **URL:** https://blog.google/products-and-platforms/products/shopping/google-shopping-ai-mode-virtual-try-on-update/
- **Respalda:** El Shopping Graph tiene más de 50.000 millones de fichas de producto, con reseñas, precios, colores y disponibilidad, y más de 2.000 millones se actualizan cada hora; en compras, AI Mode lanza un query fan-out con varias búsquedas simultáneas; presenta el pago agéntico (seguimiento de precio y «buy for me» con Google Pay) y la prueba virtual de ropa, primero en EE. UU.
- **Limitaciones:** Anuncio de producto; no explica cómo se eligen los productos; despliegue limitado a EE. UU. en su fecha.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S206 — Product variant structured data (ProductGroup, Product)
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2026-09-08 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/product-variants
- **Respalda:** ProductGroup agrupa variantes (color, talla, edad o género sugeridos, material, patrón) con hasVariant, variesBy y productGroupID (SKU padre); cada variante necesita un identificador único y el sitio debe poder preseleccionar cada variante con una URL distinta; dos enfoques: una sola página (recomendado, con una URL canónica para el grupo) o varias páginas autocontenidas; obligatorio name en el grupo.
- **Limitaciones:** Documenta la elegibilidad para fichas de comerciante de Google, no el uso por motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S207 — About unique product identifiers
- **Autores:** Google
- **Organización:** Ayuda de Google Merchant Center
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/merchants/answer/160161
- **Respalda:** Los identificadores únicos (GTIN, MPN y marca) distinguen los productos y ayudan a relacionar las búsquedas con ellos; se recomienda un GTIN válido por producto y es muy recomendable si el producto se fabrica ampliamente y lo tiene; si no tiene GTIN no hay que enviarlo; no inventar, adivinar ni copiar valores de productos similares: los identificadores incorrectos pueden provocar la desaprobación.
- **Limitaciones:** La página contiene indicaciones algo contradictorias para productos sin identificadores; documenta Merchant Center, no motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S208 — Merchant return policy (MerchantReturnPolicy) structured data
- **Autores:** Google Search Central
- **Organización:** Google for Developers
- **Fecha:** 2026-09-08 (última actualización)
- **URL:** https://developers.google.com/search/docs/appearance/structured-data/return-policy
- **Respalda:** La política estándar se marca en Organization con hasMerchantReturnPolicy y las excepciones por producto en Offer; requisitos: applicableCountry y returnPolicyCategory (con merchantReturnDays si el plazo es finito) o bien merchantReturnLink; orden de prioridad de mayor a menor: Content API, configuración de Merchant Center o Search Console, marcado de producto y marcado de organización; si hay marcado y configuración en Search Console, Google usa solo la de Search Console.
- **Limitaciones:** Documenta Google; otros sistemas pueden leer la política de otra forma.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S209 — Free listings for products
- **Autores:** Google
- **Organización:** Ayuda de Google Merchant Center
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/merchants/answer/13889434
- **Respalda:** Los productos pueden aparecer gratis en Google Search, la pestaña Shopping, Images, Lens, Maps, YouTube y Gemini; requisitos: cumplir las políticas, añadir la política de devoluciones, configurar el envío (obligatorio en muchos países, incluida España) y enviar los atributos obligatorios (id, título, enlace, imagen, precio, descripción, disponibilidad) y los que dependen del producto (GTIN o MPN, marca, color y talla en moda).
- **Limitaciones:** No menciona AI Overviews ni AI Mode por separado.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S210 — Ranking Manipulation for Conversational Search Engines
- **Autores:** Samuel Pfrommer, Yatong Bai, Tanmay Gautam y Somayeh Sojoudi
- **Organización:** UC Berkeley (EMNLP 2024)
- **Fecha:** 2024-06-05 (v1) · 2024-09-25 (v3)
- **URL:** https://arxiv.org/abs/2406.03589
- **Respalda:** Con un conjunto de webs reales de productos de consumo, muestran que, sin manipulación, distintos modelos ponderan de forma muy diferente el nombre del producto, el contenido del documento y su posición en el contexto; un ataque basado en jailbreak (tree of attacks) inyectado en la página promueve de forma fiable productos mal clasificados y se transfiere a buscadores conversacionales como Perplexity.
- **Limitaciones:** Técnica adversaria, no una práctica legítima; entorno experimental con modelos de 2024; los proveedores trabajan para neutralizar estas inyecciones.
- **Nivel:** B. **Consulta:** 2026-12-21.

### Añadidas para el módulo 15

### S211 — Ahrefs Brand Radar Methodology: How we collect and model AI visibility data
- **Autores:** Rebekah Bek
- **Organización:** Ahrefs
- **Fecha:** 2025-10-29 (actualizado 2026-02-26)
- **URL:** https://ahrefs.com/blog/brand-radar-methodology/
- **Respalda:** Los prompts proceden del corpus de People Also Ask de Google y de la base de palabras clave de Ahrefs, ampliados con un sistema de expansión semántica; se ejecutan en las interfaces web gratuitas de ChatGPT, Perplexity, Gemini, Copilot, AI Overviews y AI Mode (también Grok); actualización mensual con ventana de 90 días en los chatbots y continua en AI Overviews y AI Mode; la distribución por país e idioma sigue la de su base de palabras clave; las impresiones estimadas ponderan menciones por volumen de búsqueda de Google, «una decisión de modelado, no una relación medida»; el Share of Voice se basa en la frecuencia de menciones o citas.
- **Limitaciones:** Metodología de un proveedor comercial; cobertura mayor en inglés; no refleja la personalización ni la cola larga; no filtra enlaces alucinados; según la propia Ahrefs, no sustituye a la medición de audiencias ni a la analítica.
- **Nivel:** C (fuente comercial). **Consulta:** 2026-12-21.

### S212 — AI SEO metrics
- **Autores:** Semrush
- **Organización:** Semrush
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://www.semrush.com/kb/1594-ai-seo-metrics
- **Respalda:** Define AI Visibility (0–100, presencia de la marca frente a competidores), Mentions (número de prompts con la marca), Cited pages, Share of voice (porcentaje de menciones frente a los competidores), Average position (posición típica de la cita del dominio) y Sentiment; el seguimiento de prompts es diario en ChatGPT y AI Mode y su visibilidad es la cuota del dominio en las primeras citas de los prompts de la campaña.
- **Limitaciones:** Métricas propietarias con fórmulas no publicadas en detalle; documentación sin fecha; plataformas y métodos cambiantes.
- **Nivel:** C (fuente comercial). **Consulta:** 2026-12-21.

### S213 — About regular expressions (regex)
- **Autores:** Google
- **Organización:** Ayuda de Google Analytics
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/analytics/answer/1034324
- **Respalda:** Por defecto, las expresiones regulares de Google Analytics son de coincidencia completa y distinguen mayúsculas y minúsculas: sin metacaracteres solo devuelven valores idénticos; para coincidencias parciales hacen falta comodines como .*; enlaza a la sintaxis RE2 de Google.
- **Limitaciones:** No detalla el motor de expresiones ni sus límites; la sintaxis RE2 enlazada no admite lookahead, lookbehind ni referencias hacia atrás (S215); el comportamiento puede variar entre informes, audiencias y grupos de canales.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S214 — [GA4] Traffic-source dimensions / Custom channel groups
- **Autores:** Google
- **Organización:** Ayuda de Google Analytics
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://support.google.com/analytics/answer/13051316
- **Respalda:** Los grupos de canales personalizados se crean copiando uno existente; las propiedades estándar admiten 2 grupos personalizados (5 en 360), con hasta 50 canales cada uno; se aplican a los informes de forma retroactiva; el tráfico se asigna al primer canal cuya definición cumple según el orden del grupo; las condiciones admiten «matches regex» y coincidencia exacta y no distinguen mayúsculas y minúsculas.
- **Limitaciones:** Las cifras de límites pueden cambiar; no lista los referentes de asistentes (para eso, S190).
- **Nivel:** A. **Consulta:** 2026-12-21.

### S215 — RE2 Syntax
- **Autores:** Google (proyecto RE2)
- **Organización:** Google / GitHub
- **Fecha:** Wiki vigente (consulta 2026-12-21)
- **URL:** https://github.com/google/re2/wiki/Syntax
- **Respalda:** Referencia de la sintaxis de RE2: lookahead (?=re) y (?!re), lookbehind (?<=re) y (?<!re) y referencias hacia atrás (\1) aparecen como NOT SUPPORTED.
- **Limitaciones:** Documenta RE2, no la implementación concreta de cada informe de Google Analytics.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S216 — Connect to Google Analytics (Looker Studio)
- **Autores:** Google
- **Organización:** Documentación de Looker Studio (Google Cloud)
- **Fecha:** 2026-11-11 (última actualización)
- **URL:** https://docs.cloud.google.com/looker/docs/studio/connect-to-google-analytics
- **Respalda:** Para conectar una propiedad de GA4 hace falta al menos el permiso de lectura y análisis; la fuente de datos se crea con el conector de Google Analytics; los informes que superan las cuotas de la API de datos de GA4 pueden mostrar errores; los segmentos y comparaciones de GA4 no están disponibles en el conector; Looker Studio coincide con los informes de GA4, no con las exploraciones; las tablas filtradas por campos calculados o grupos personalizados pueden no mostrar totales.
- **Limitaciones:** No detalla las cifras de cuota (remite a la documentación de la API de datos); comportamiento sujeto a cambios.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S217 — Google Analytics 4 sampling (Looker Studio)
- **Autores:** Google
- **Organización:** Documentación de Looker Studio (Google Cloud)
- **Fecha:** 2026-12-11 (última actualización)
- **URL:** https://docs.cloud.google.com/looker/docs/studio/google-analytics-4-sampling
- **Respalda:** Looker Studio aplica las mismas reglas de muestreo que Google Analytics; el nivel de muestreo lo decide GA en cada solicitud y no se puede cambiar desde Looker Studio; Looker Studio no indica si los datos están muestreados; excluir el día actual del intervalo y comparar exactamente el mismo intervalo ayudan a explicar diferencias; GA4 360 tiene umbrales más altos.
- **Limitaciones:** No da umbrales numéricos de muestreo.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S218 — Publishers and Developers - FAQ
- **Autores:** OpenAI
- **Organización:** Centro de ayuda de OpenAI
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://help.openai.com/en/articles/12627856-publishers-and-developers-faq
- **Respalda:** ChatGPT incluye automáticamente el parámetro utm_source=chatgpt.com en las URL de referencia, lo que permite seguir ese tráfico en herramientas como Google Analytics; para aparecer en resúmenes y fragmentos de ChatGPT conviene no bloquear OAI-SearchBot.
- **Limitaciones:** No indica si el parámetro se añade en todos los clientes (apps, escritorio, integraciones) ni cómo se trata el tráfico sin referente; documentación cambiante.
- **Nivel:** A. **Consulta:** 2026-12-21.

### Añadidas para el módulo 17

### S219 — Minimize A/B testing impact in Google Search
- **Autores:** Google
- **Organización:** Google Search Central
- **Fecha:** 2025-12-10 (última actualización)
- **URL:** https://developers.google.com/search/docs/crawling-indexing/website-testing
- **Respalda:** En pruebas A/B o multivariantes: no mostrar a Googlebot contenido distinto del que ven los usuarios (cloaking, contrario a las políticas de spam); en URL alternativas, rel="canonical" hacia la original (preferible a noindex); redirecciones de prueba temporales (302) o con JavaScript; mantener la prueba solo el tiempo necesario y retirar después sus elementos.
- **Limitaciones:** Orientado a la Búsqueda de Google; no trata pruebas en motores generativos ni su medición.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S220 — 7.4.7.3. Bonferroni's method (e-Handbook of Statistical Methods)
- **Autores:** NIST/SEMATECH
- **Organización:** National Institute of Standards and Technology
- **Fecha:** Sin fecha visible (consulta 2026-12-21)
- **URL:** https://itl.nist.gov/div898/handbook/prc/section4/prc473.htm
- **Respalda:** Método sencillo para hacer muchas comparaciones manteniendo un nivel de confianza global: cada intervalo se construye con coeficiente 1 − α/g, siendo g el número de comparaciones, lo que asegura que el coeficiente de confianza conjunto sea al menos 1 − α.
- **Limitaciones:** Manual general de estadística; no trata experimentos con motores generativos.
- **Nivel:** A. **Consulta:** 2026-12-21.

### S221 — NLP Evaluation in trouble: On the Need to Measure LLM Data Contamination for each Benchmark
- **Autores:** Oscar Sainz, Jon Campos, Iker García-Ferrero, Julen Etxaniz, Oier Lopez de Lacalle, Eneko Agirre
- **Organización:** University of the Basque Country (HiTZ)
- **Fecha:** 2023-12 (Findings of EMNLP 2023, pp. 10776–10787)
- **URL:** https://aclanthology.org/2023.findings-emnlp.722
- **Respalda:** Artículo de posición: cuando un modelo se ha entrenado con la partición de prueba de un benchmark y se evalúa en él, su rendimiento se infla frente a modelos no contaminados, lo que puede llevar a conclusiones científicas erróneas; el alcance del problema es desconocido porque es difícil de medir; proponen niveles de contaminación, métodos de detección y señalar los trabajos afectados.
- **Limitaciones:** Artículo de posición, no un experimento cuantitativo amplio; trata benchmarks de PLN en general, no de GEO.
- **Nivel:** B. **Consulta:** 2026-12-21.

### Añadidas para el módulo 16

### S222 — Web search
- **Autores:** OpenAI
- **Organización:** OpenAI API Docs
- **Fecha:** Sin fecha visible (consulta 2026-12-22)
- **URL:** https://developers.openai.com/api/docs/guides/tools-web-search
- **Respalda:** En la Responses API la búsqueda se activa con una herramienta de tipo web_search y el modelo decide si buscar (tool_choice «required» la fuerza); la respuesta incluye un elemento web_search_call (acciones search, open_page, find_in_page) y un mensaje con anotaciones url_citation (URL, título y posición); el campo action.sources devuelve todas las URL consultadas, a menudo más que las citadas; filtros de hasta 100 dominios permitidos o bloqueados; localización aproximada; si la interfaz muestra resultados web, las citas en línea deben mostrarse como enlaces visibles y pulsables; las búsquedas tienen un coste por llamada además de los tokens.
- **Limitaciones:** Describe la API, no la app ChatGPT; la documentación cambia con frecuencia y nombra modelos concretos que se sustituyen.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S223 — Search Analytics: query
- **Autores:** Google
- **Organización:** Google for Developers
- **Fecha:** 2026-12-09 (última actualización)
- **URL:** https://developers.google.com/webmaster-tools/v1/searchanalytics/query
- **Respalda:** POST a sites/{siteUrl}/searchAnalytics/query con startDate y endDate obligatorios (hora del Pacífico), dimensiones (query, page, country, device, date, hour, searchAppearance), tipo (web, image, video, news, googleNews, discover, webMultimodal), filtros por dimensión (incluidas expresiones regulares), rowLimit de 1 a 25.000 (1.000 por defecto) y startRow para paginar; scope «generativeAi» para web, webMultimodal y discover con datos desde el 18 de mayo de 2026, sin posición media; la API no garantiza devolver todas las filas, solo las principales.
- **Limitaciones:** Datos limitados por los umbrales internos de Search Console; no es un registro completo de consultas.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S224 — Create a report (Google Analytics Data API v1)
- **Autores:** Google
- **Organización:** Google for Developers
- **Fecha:** Sin fecha visible (consulta 2026-12-22)
- **URL:** https://developers.google.com/analytics/devguides/reporting/data/v1/basics
- **Respalda:** runReport es el método recomendado: POST a properties/{id}:runReport con dateRanges, al menos una dimensión (hasta nueve) y una métrica, dimensionFilter opcional con expresiones de filtro (and, or, not) y paginación con limit y offset (10.000 filas por defecto).
- **Limitaciones:** Sujeto a cuotas por propiedad; los datos pueden tener umbrales y no incluir el tráfico sin referente identificable.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S225 — Sonar features
- **Autores:** Perplexity
- **Organización:** Perplexity API Docs
- **Fecha:** Sin fecha visible (consulta 2026-12-22)
- **URL:** https://docs.perplexity.ai/docs/sonar/features
- **Respalda:** Las respuestas de Sonar incluyen citations (URL de las fuentes) y search_results (título, URL, fecha, fecha de actualización y fragmento); la página indica que el soporte de Sonar Chat Completions terminó el 27 de septiembre de 2026 y que las peticiones se reformulan como peticiones de la Agent API.
- **Limitaciones:** Documentación en transición; describe la API, no la app de consumo.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S226 — Authentication (REST API Handbook)
- **Autores:** WordPress.org
- **Organización:** WordPress Developer Resources
- **Fecha:** Sin fecha visible (consulta 2026-12-22)
- **URL:** https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/
- **Respalda:** La autenticación por cookie con nonce (wp_rest) es la estándar para peticiones desde el propio WordPress; para integraciones externas, las contraseñas de aplicación (desde WordPress 5.6) se generan en el perfil del usuario y se envían con autenticación básica sobre HTTPS; el plugin Basic Authentication solo es para desarrollo.
- **Limitaciones:** No cubre permisos por rol ni plugins de autenticación de terceros en detalle.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S227 — Security Best Practices (Model Context Protocol, versión 2026-07-28)
- **Autores:** Model Context Protocol (proyecto abierto)
- **Organización:** modelcontextprotocol.io
- **Fecha:** 2026-07-28 (versión de la especificación)
- **URL:** https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices
- **Respalda:** Describe ataques y mitigaciones: confused deputy en servidores proxy (consentimiento por cliente obligatorio), token passthrough (los servidores no deben aceptar tokens no emitidos para ellos), SSRF, secuestro de identificadores de estado, compromiso de servidores MCP locales (mostrar el comando completo y pedir aprobación explícita antes de ejecutarlo; sandbox con privilegios mínimos) y minimización de permisos (scopes mínimos y elevación progresiva).
- **Limitaciones:** Centrado en autorización e implementación; no resuelve la inyección de instrucciones en el contenido que procesan las herramientas.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S228 — LLM01:2025 Prompt Injection
- **Autores:** OWASP Gen AI Security Project
- **Organización:** OWASP
- **Fecha:** 2025 (página modificada el 2025-04-17)
- **URL:** https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- **Respalda:** Distingue la inyección directa (la entrada del usuario altera el comportamiento) de la indirecta (contenido externo, como webs o archivos, contiene datos que alteran el comportamiento al interpretarse); propone limitar el comportamiento del modelo, validar formatos de salida con código determinista, filtrar entradas y salidas, privilegios mínimos, aprobación humana para acciones de alto riesgo, separar y marcar el contenido no fiable y pruebas adversarias; advierte que no está claro que existan métodos de prevención infalibles.
- **Limitaciones:** Guía de buenas prácticas, no un estándar normativo; las mitigaciones reducen el riesgo sin eliminarlo.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S229 — Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection
- **Autores:** Kai Greshake, Sahar Abdelnabi, Shailesh Mishra, Christoph Endres, Thorsten Holz, Mario Fritz
- **Organización:** CISPA Helmholtz Center y otros · arXiv:2302.12173
- **Fecha:** 2023-02-23 (v1) · 2023-05-05 (v2)
- **URL:** https://arxiv.org/abs/2302.12173
- **Respalda:** Las aplicaciones que integran LLM difuminan la frontera entre datos e instrucciones: un atacante puede colocar instrucciones en datos que la aplicación probablemente recuperará, sin acceso directo al modelo; demuestran ataques contra Bing Chat basado en GPT-4 y otras aplicaciones (robo de datos, manipulación de la funcionalidad, contaminación del ecosistema de información) y señalan que faltan mitigaciones eficaces.
- **Limitaciones:** Demostraciones de 2023 sobre sistemas que han cambiado; no mide la frecuencia real de ataques.
- **Nivel:** B. **Consulta:** 2026-12-22.

### S230 — Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016 (Reglamento general de protección de datos)
- **Autores:** Parlamento Europeo y Consejo de la UE
- **Organización:** Agencia Española de Protección de Datos (versión consolidada no oficial)
- **Fecha:** 2016-04-27
- **URL:** https://www.aepd.es/documento/reglamento-ue-2016-679-consolidado.pdf
- **Respalda:** Los datos personales deben ser adecuados, pertinentes y limitados a lo necesario para sus fines (considerando 39, minimización); protección de datos desde el diseño y por defecto (considerando 78); el tratamiento por un encargado debe regirse por un contrato u otro acto jurídico (considerando 81); medidas de seguridad como el cifrado (considerando 83).
- **Limitaciones:** Versión consolidada no oficial; la referencia jurídica es el texto publicado en el DOUE; este curso no ofrece asesoramiento jurídico.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S231 — Schedule Trigger node documentation
- **Autores:** n8n
- **Organización:** n8n Docs
- **Fecha:** Sin fecha visible (consulta 2026-12-22)
- **URL:** https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/
- **Respalda:** El nodo inicia flujos a intervalos fijos (segundos a meses) o con expresiones cron; el flujo debe guardarse y publicarse para ejecutarse; usa la zona horaria del flujo o de la instancia; la versión 1.4 permite decidir qué hacer con las ejecuciones perdidas durante caídas.
- **Limitaciones:** Documentación de producto; las opciones varían según la versión de n8n.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S232 — Data stores
- **Autores:** Make
- **Organización:** Make Help Center
- **Fecha:** Sin fecha visible (consulta 2026-12-22)
- **URL:** https://help.make.com/l6du-data-stores
- **Respalda:** Los data stores guardan datos de un escenario o los pasan entre escenarios y ejecuciones, «similar a una base de datos sencilla»; se definen con una estructura de datos; el espacio depende de las operaciones del plan (1 MB por cada 1.000 operaciones, 1 MB en el plan gratuito); renombrar un campo deja inaccesibles sus datos y los registros borrados no se pueden recuperar.
- **Limitaciones:** Documentación de producto; límites sujetos a cambios de plan.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S233 — Brand Radar: AI responses (API v3) · Limits and consumption
- **Autores:** Ahrefs
- **Organización:** Ahrefs API Docs
- **Fecha:** Sin fecha visible (consulta 2026-12-22)
- **URL:** https://docs.ahrefs.com/api/reference/brand-radar/get-ai-responses
- **Respalda:** El endpoint devuelve prompts y respuestas de IA que mencionan una marca o sus competidores, con fuentes citadas, para fuentes de datos como chatgpt, google_ai_overviews, google_ai_mode, gemini, perplexity, copilot, claude, meta o grok; con prompts propios no consume unidades, pero requiere complementos de pago; cada petición facturable cuesta como mínimo 50 unidades (docs.ahrefs.com/api/docs/limits-consumption).
- **Limitaciones:** Documentación de un proveedor comercial; la versión GET está marcada como obsoleta en favor de POST; la metodología de su índice de prompts se describe en S211.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S234 — Semrush API: introduction
- **Autores:** Semrush
- **Organización:** Semrush Developer
- **Fecha:** 2026-11-20 (última actualización)
- **URL:** https://developer.semrush.com/api/basics/introduction/
- **Respalda:** La API estándar (SEO y Projects) es un complemento de la suscripción Business con unidades de API compradas aparte; cada petición consume unidades según el endpoint; se autentica con clave de API; existen versiones v3 y v4 según el producto.
- **Limitaciones:** Documentación de un proveedor comercial; precios y límites cambian.
- **Nivel:** A. **Consulta:** 2026-12-22.

### Añadidas para el módulo 19

### S235 — Do you need an SEO?
- **Autores:** Google Search Central
- **Organización:** Google
- **Fecha:** 2026-06-05 (última actualización)
- **URL:** https://developers.google.com/search/docs/fundamentals/do-i-need-seo
- **Respalda:** «Nadie puede garantizar un primer puesto en Google»; si un proveedor garantiza el primer puesto, hay que buscar a otro; recomienda preguntar por ejemplos de trabajo previo, qué resultados espera y en qué plazo y cómo mide el éxito; desconfiar de quien no explica lo que hará, de herramientas que dicen estar aprobadas por Google y comprobar que los consejos sobre experiencias de IA coinciden con la guía oficial de Google.
- **Limitaciones:** Guía de Google para contratar SEO; no trata de precios ni de otros motores.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S236 — Google Search's guidance on using third-party SEO tools, services, and advice
- **Autores:** Google Search Central
- **Organización:** Google
- **Fecha:** Sin fecha visible (consulta 2026-12-22)
- **URL:** https://developers.google.com/search/docs/fundamentals/third-party-seo
- **Respalda:** Usar un servicio o herramienta no garantiza el éxito en el ranking y no pueden garantizar el rendimiento; menciona expresamente servicios que prometen mejoras en experiencias de IA (también llamados herramientas «AEO» o «GEO»); algunos consejos malinterpretan o atribuyen a Google afirmaciones sobre cómo funcionan sus sistemas; Google no evalúa servicios de terceros, por lo que hay que desconfiar de quien diga estar «aprobado» por Google Search.
- **Limitaciones:** Guía general; no evalúa proveedores concretos.
- **Nivel:** A. **Consulta:** 2026-12-22.

### S237 — FTC Announces Crackdown on Deceptive AI Claims and Schemes
- **Autores:** Federal Trade Commission
- **Organización:** FTC (EE. UU.)
- **Fecha:** 2024-09-25
- **URL:** https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes
- **Respalda:** La FTC anunció cinco actuaciones contra afirmaciones engañosas relacionadas con IA; su presidenta declaró que «no hay exención por IA» en las leyes vigentes; entre los casos, un servicio que se anunciaba como «abogado robot» sin pruebas que lo respaldaran y esquemas que prometían ingresos con herramientas de IA.
- **Limitaciones:** Jurisdicción de EE. UU.; ilustra el riesgo de las promesas sin respaldo, no es normativa española.
- **Nivel:** A. **Consulta:** 2026-12-22.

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
| P10 | ~~Google: lista de crawlers comunes y fetchers~~ → verificada como S088–S091 | M05 |
| P11 | ~~RFC 9309 Robots Exclusion Protocol (IETF, 2022)~~ → verificada como S086 | M05 |
| P12 | ~~Propuesta llms.txt~~ → verificada como S107 | M05 |
| P13 | ~~Especificación de Model Context Protocol~~ → verificada como S108 | M05, M16 |
| P14 | Schema.org y documentación de datos estructurados de Google | M07 |
| P15 | Políticas de spam de Google (scaled content abuse) | M09 |
| P16 | Search Quality Rater Guidelines (Google) | M10 |
| P17 | ~~Cloudflare: AI Crawl Control~~ → verificada como S102–S104 (y S071) | M05 |
| P18 | ~~Documentación de Bing Webmaster Tools / Copilot~~ → verificada como S073 (y S074, S075 secundarias) | M04 |
| P19 | Documentación de Google Merchant Center | M12 |
| P20 | Protocolos de agentic commerce vigentes (verificar estado a fecha de redacción) | M12 |
| P21 | ~~Wikidata: políticas de notabilidad; Wikipedia: conflicto de interés~~ → verificadas como S117 y S118 (la guía de notabilidad de organizaciones de Wikipedia no se pudo consultar) | M06, M10 |
| P22 | ~~Ahrefs Brand Radar: documentación de metodología~~ → verificada como S211 | M15 |
| P23 | ~~Search Console: documentación del informe de IA generativa~~ → verificada como S068 | M15 |
| P24 | ~~Wilson (1927) intervalo de puntuación para proporciones~~ → verificada como S082 | M15, M17 |

## Auditoría de fuentes (2026-12-22, versión 1.1.0)

Se volvieron a abrir las fuentes y se comparó lo que dicen con la afirmación que respaldan en el curso. En los artículos académicos sin cifra citada se comprobó título y autoría.

**Comprobadas de nuevo (124):** S001, S002, S003, S004, S005, S006, S007, S008, S009, S014, S015, S016, S017, S018, S019, S025, S027, S028, S030, S031, S032, S033, S034, S036, S038, S039, S040, S041, S042, S043, S044, S046, S047, S048, S049, S052, S053, S054, S055, S056, S057, S058, S059, S060, S061, S062, S063, S064, S065, S066, S067, S068, S069, S072, S073, S075, S076, S077, S078, S080, S081, S084, S085, S086, S087, S088, S092, S093, S094, S096, S097, S100, S103, S105, S107, S108, S109, S112, S113, S118, S119, S120, S123, S134, S137, S139, S150, S151, S154, S156, S158, S159, S161, S162, S164, S165, S171, S173, S174, S177, S178, S179, S180, S182, S186, S190, S191, S192, S199, S201, S203, S204, S206, S210, S211, S218, S219, S221, S222, S223, S224, S228, S229, S237.

**Correcciones derivadas:**
- S018 (SparkToro): las cifras de EE. UU. y la UE estaban intercambiadas; ahora 360 clics por 1.000 búsquedas en EE. UU. y 374 en la UE.
- S017 (Seer): la caída del 61 % publicada no cuadra con sus porcentajes redondeados (−65 %); se advierte en la lección 1.4.
- S072: URL actualizada.

**No comprobadas de nuevo (113).** Conservan la fecha de consulta original, pero esta auditoría no las ha confirmado (se agotó la cuota de consultas web de la sesión): S010, S011, S012, S013, S020, S021, S022, S023, S024, S026, S029, S035, S037, S045, S050, S051, S070, S071, S074, S079, S082, S083, S089, S090, S091, S095, S098, S099, S101, S102, S104, S106, S110, S111, S114, S115, S116, S117, S121, S122, S124, S125, S126, S127, S128, S129, S130, S131, S132, S133, S135, S136, S138, S140, S141, S142, S143, S144, S145, S146, S147, S148, S149, S152, S153, S155, S157, S160, S163, S166, S167, S168, S169, S170, S172, S175, S176, S181, S183, S184, S185, S187, S188, S189, S193, S194, S195, S196, S197, S198, S200, S202, S205, S207, S208, S209, S212, S213, S214, S215, S216, S217, S220, S225, S226, S227, S230, S231, S232, S233, S234, S235, S236.

Revisar antes que las demás:
- S117 (Wikidata, notabilidad): la página no se pudo abrir.
- S225 (Perplexity, Sonar): la página está cambiando a la Agent API; la copia abierta ya no muestra los campos `citations` y `search_results` que citan 16.2 y 16.5.
- S126 (prominencia de entidades): las cifras solo están en el PDF, que no se abrió.
- S033: el número de tokenizadores que se cita no aparece en el resumen del artículo.
- Productos con cambios frecuentes: S200, S202, S205 (compras con asistentes), S089, S090 (agentes de Google), S102 (Cloudflare), S197 (Apple Business) y S233, S234 (APIs de Ahrefs y Semrush).


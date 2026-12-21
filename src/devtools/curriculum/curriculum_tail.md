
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

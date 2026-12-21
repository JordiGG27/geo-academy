"""Diagramas del módulo 3. Uso: cd src/devtools && python3 diagrams_m03.py"""
from svgkit import columns, flow, save, stack

save("m03-pipeline-buscador", flow(
    "m03a", "Del rastreo al resultado: el pipeline de un buscador",
    "Seis etapas: rastreo de URL, análisis del documento, construcción del índice invertido, recuperación de candidatos para la consulta, ordenación (ranking) y presentación de resultados. Las tres primeras ocurren antes de la consulta; las tres últimas, cuando el usuario pregunta.",
    [("Rastreo", "descargar URL respetando robots.txt"),
     ("Análisis", "extraer texto, enlaces, idioma, metadatos"),
     ("Indexación", "índice invertido: término → documentos"),
     ("Recuperación", "candidatos que encajan con la consulta"),
     ("Ranking", "ordenar candidatos con muchas señales"),
     ("Presentación", "resultados, fragmentos o una respuesta")],
    hl=(2, 3), per_row=3))

save("m03-bi-cross", columns(
    "m03b", "Bi-encoder frente a cross-encoder",
    "Comparación en dos columnas. Bi-encoder: codifica consulta y documento por separado, los vectores de los documentos se calculan una vez y se indexan, es rápido sobre millones de documentos y se usa en la primera fase. Cross-encoder: lee consulta y documento juntos, no permite precalcular, es mucho más costoso y preciso y se usa para reordenar unos pocos candidatos.",
    [("Bi-encoder (recuperación densa)", ["Consulta y pasaje por separado", "Vectores de pasajes precalculados", "Búsqueda ANN (por ejemplo, HNSW)", "Rápido con millones de pasajes", "Primera fase"]),
     ("Cross-encoder (reranking)", ["Consulta y pasaje juntos", "Nada se puede precalcular", "Una inferencia por par", "Más preciso y mucho más caro", "Segunda fase: decenas o cientos"])],
    hl=(1,)))

save("m03-hibrida", flow(
    "m03c", "Búsqueda híbrida con fusión de rankings",
    "Cuatro pasos: la consulta se envía en paralelo a un índice léxico (BM25 o dispersa aprendida) y a un índice vectorial denso; cada uno devuelve su lista; las listas se fusionan, por ejemplo con Reciprocal Rank Fusion, y el resultado pasa a la fase de reranking o al modelo.",
    [("Consulta", "texto del usuario o subconsulta"),
     ("Léxica", "BM25 o SPLADE: coincidencia de términos"),
     ("Densa", "embeddings + vecinos más cercanos"),
     ("Fusión", "RRF: suma de 1/(k + posición)"),
     ("Candidatos", "hacia reranking o contexto")],
    hl=(3,)))

save("m03-chunking", columns(
    "m03d", "Tres estrategias de fragmentación",
    "Comparación en tres columnas. Tamaño fijo: simple, corta frases e ideas, el solapamiento mitiga el corte. Por frases o párrafos: respeta unidades de sentido, fragmentos de tamaño irregular. Por estructura (encabezados): cada sección es una unidad, depende de que el HTML tenga una jerarquía clara.",
    [("Tamaño fijo", ["N tokens por fragmento", "Solapamiento opcional", "Corta frases e ideas", "Fácil de implementar"]),
     ("Frases o párrafos", ["Agrupa unidades de sentido", "Tamaño irregular", "Respeta la sintaxis", "Requiere segmentar bien"]),
     ("Por estructura", ["Una sección por fragmento", "Usa encabezados h2/h3", "Depende del marcado", "Secciones largas: subdividir"])],
    hl=(2,)))

save("m03-fanout", flow(
    "m03e", "Transformación de una pregunta conversacional",
    "Cinco pasos: la pregunta conversacional se reescribe, se descompone en subpreguntas, se amplía con aspectos relacionados (fan-out), cada consulta se ejecuta contra el índice y los resultados se agrupan antes de generar la respuesta.",
    [("Pregunta", "larga, conversacional, con contexto"),
     ("Reescritura", "consulta clara y autocontenida"),
     ("Descomposición", "subpreguntas que cubren cada parte"),
     ("Fan-out", "aspectos relacionados no preguntados"),
     ("Recuperar y unir", "una búsqueda por consulta, resultados agrupados")],
    hl=(2, 3)))

save("m03-dos-fases", stack(
    "m03f", "Embudo de recuperación en varias fases",
    "Capas de abajo arriba, de más a menos documentos: el índice completo (millones de pasajes), la primera fase de recuperación barata (cientos de candidatos), el reranking con un modelo más costoso (decenas), los filtros de calidad, frescura y diversidad, y el contexto del modelo (unos pocos pasajes). Los números son un ejemplo orientativo.",
    [("Índice completo", "millones de pasajes (ejemplo orientativo)"),
     ("Primera fase", "léxica + densa: cientos de candidatos"),
     ("Reranking", "cross-encoder: decenas de candidatos"),
     ("Filtros", "calidad, frescura, diversidad, duplicados"),
     ("Contexto del modelo", "unos pocos pasajes que se pueden citar")],
    hl=(2, 4), side_top="Pocos y caros", side_bottom="Muchos y baratos"))

save("m03-rag", flow(
    "m03g", "Arquitectura de un sistema RAG",
    "Cinco pasos: la pregunta se transforma en consultas, se recuperan y reordenan pasajes, se ensambla el contexto con instrucciones y pasajes numerados dentro de un presupuesto de tokens, el modelo genera una respuesta condicionada al contexto y se añaden las citas a los pasajes usados.",
    [("Consulta", "reescritura, fan-out"),
     ("Recuperación", "híbrida + reranking"),
     ("Contexto", "instrucciones + pasajes numerados"),
     ("Generación", "respuesta condicionada al contexto"),
     ("Citas", "enlace de cada afirmación a su pasaje")],
    hl=(1, 2)))

save("m03-agentico", flow(
    "m03h", "Bucle de un sistema de búsqueda agéntico",
    "Seis pasos en bucle: planificar qué buscar, lanzar una búsqueda o usar una herramienta, leer los resultados o abrir páginas, evaluar si la información basta, volver a planificar si falta algo y, cuando basta, redactar la respuesta o el informe con citas.",
    [("Planificar", "dividir la tarea, decidir la siguiente búsqueda"),
     ("Actuar", "buscar, abrir una URL, usar una herramienta"),
     ("Observar", "leer resultados y páginas"),
     ("Evaluar", "¿basta? ¿hay contradicciones?"),
     ("Iterar", "si falta algo, volver a planificar"),
     ("Redactar", "respuesta o informe con citas")],
    hl=(3, 4), per_row=3))

save("m03-cita", stack(
    "m03i", "De la recuperación a la cita correcta",
    "Capas de abajo arriba: la página está en el índice; se recupera como candidata; entra en el contexto del modelo; el modelo la usa para alguna afirmación; aparece como cita visible; y la cita respalda realmente la frase a la que acompaña. Cada nivel es un subconjunto del anterior.",
    [("Indexada", "en el índice que usa el motor"),
     ("Recuperada", "candidata para alguna consulta o subconsulta"),
     ("En el contexto", "superó reranking, filtros y presupuesto"),
     ("Usada", "el modelo toma información de ella"),
     ("Citada", "aparece como enlace o referencia"),
     ("Bien atribuida", "la cita respalda la frase que acompaña")],
    hl=(4, 5), side_top="Lo que ve el usuario", side_bottom="Lo que no ve"))

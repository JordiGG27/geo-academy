"""Diagramas del módulo 1. Uso: python3 src/devtools/diagrams_m01.py"""
from svgkit import columns, flow, save, stack

save("m01-donde-actua-geo", flow(
    "m01a", "Dónde puede actuar el GEO en un motor generativo",
    "Cinco pasos: la consulta del usuario, la reformulación en subconsultas, la recuperación de documentos candidatos, la generación de la respuesta por el modelo de lenguaje y la respuesta con citas. El GEO solo influye de forma directa en que los documentos sean accesibles, recuperables y útiles (pasos 3 y 4); la consulta y el modelo no los controlamos.",
    [("Consulta", "la escribe el usuario; no la controlamos"),
     ("Reformulación", "el motor puede dividirla en subconsultas (query fan-out)"),
     ("Recuperación", "índice web o propio; aquí cuentan acceso, indexación y relevancia"),
     ("Generación", "el modelo resume y elige qué fuentes usar y citar"),
     ("Respuesta", "texto con o sin citas; menciones de marca")],
    hl=(2, 3), caption_top="Zona de influencia del GEO: pasos 3 y 4 (resaltados)"))

save("m01-estudio-geo", flow(
    "m01b", "Diseño experimental del estudio GEO (Aggarwal et al., 2024)",
    "Seis pasos del experimento: se toma una consulta de GEO-bench, se recuperan las cinco primeras fuentes de Google, se modifica una de ellas con un método de optimización, gpt-3.5-turbo genera cinco respuestas a temperatura 0,7, se mide la visibilidad de la fuente con dos métricas y se compara con la versión sin modificar.",
    [("Consulta", "una de las 10.000 de GEO-bench"),
     ("Fuentes", "texto de los 5 primeros resultados de Google"),
     ("Optimizar", "se reescribe UNA fuente con uno de 9 métodos"),
     ("Generar", "gpt-3.5-turbo, 5 respuestas, temperatura 0,7"),
     ("Medir", "Position-Adjusted Word Count y Subjective Impression"),
     ("Comparar", "mejora relativa frente a la fuente sin optimizar")],
    hl=(2,), per_row=3))

save("m01-evolucion", flow(
    "m01c", "Evolución de la unidad de resultado en la búsqueda",
    "Cinco etapas: lista de diez enlaces, fragmentos destacados con respuesta extraída de una página, paneles de conocimiento basados en entidades, resúmenes generados con varias fuentes y conversación multi-turno con subconsultas.",
    [("Diez enlaces", "el usuario lee y compara"),
     ("Fragmento destacado", "una página responde (2014)"),
     ("Panel de entidad", "Knowledge Graph (2012)"),
     ("Resumen generativo", "varias fuentes sintetizadas (2023-2024)"),
     ("Conversación", "multi-turno, subconsultas (2025)")],
    hl=(3, 4)))

save("m01-dependencia", stack(
    "m01d", "Dependencia entre SEO y GEO",
    "Capas apiladas de abajo arriba: accesibilidad y rastreo; indexación; calidad y relevancia; recuperación para la consulta concreta; selección y cita en la respuesta. Cada capa depende de las inferiores. Las tres primeras son SEO consolidado; las dos superiores son el terreno específico del GEO.",
    [("Acceso y rastreo", "robots.txt, servidor, rastreadores de cada motor"),
     ("Indexación", "la página está en el índice que usa el motor"),
     ("Calidad y relevancia", "contenido útil, fiable y bien estructurado"),
     ("Recuperación", "la página es candidata para esa consulta o subconsulta"),
     ("Selección y cita", "el modelo la usa y la cita en la respuesta")],
    hl=(3, 4), side_top="Terreno específico GEO", side_bottom="Base SEO consolidada"))

save("m01-funnel", columns(
    "m01e", "Funnel lineal frente a recorrido no lineal con asistentes",
    "Dos columnas. Funnel clásico: descubrimiento en buscador, visita a varias webs, comparación propia, contacto. Recorrido con asistentes: la consulta conversacional devuelve una lista corta de opciones, el usuario pregunta por comparativas y objeciones sin visitar webs, valida en la web o en reseñas solo las finalistas y contacta; parte del recorrido no deja rastro en la analítica.",
    [("Funnel clásico (simplificado)", ["Búsqueda genérica en Google", "Visita a varias webs", "Comparación propia (pestañas, hojas de cálculo)", "Contacto o compra", "La analítica ve la mayoría de pasos"]),
     ("Recorrido con asistentes (observado y en estudio)", ["Pregunta conversacional con contexto", "El asistente propone una lista corta", "Preguntas de seguimiento sin visitar webs", "Validación solo de finalistas (web, reseñas)", "Contacto: la analítica solo ve el final"])],
    hl=(1,)))

save("m01-triaje", flow(
    "m01f", "Triaje de una afirmación sobre GEO",
    "Cinco preguntas en secuencia para clasificar una afirmación: si la confirma documentación oficial del motor (A); si la respalda un estudio con metodología pública y reproducible (B); si es coherente con mecanismos conocidos pero no se ha probado (C); si no cumple nada de lo anterior es especulación (D). Por último, se anota la fecha y el motor al que se refiere.",
    [("¿Oficial?", "documentación del propio motor: nivel A"),
     ("¿Estudio?", "metodología pública y datos: nivel B"),
     ("¿Mecanismo?", "coherente con lo conocido, sin probar: C"),
     ("¿Nada?", "anécdota, venta o extrapolación: nivel D"),
     ("Contexto", "anota motor, fecha y alcance")],
    hl=()))

"""Diagramas del módulo 2. Uso: cd src/devtools && python3 diagrams_m02.py"""
from svgkit import columns, flow, save, stack

save("m02-prediccion", flow(
    "m02a", "Generación autorregresiva: un token cada vez",
    "Cinco pasos que se repiten: el texto de entrada se tokeniza, cada token se convierte en un vector, las capas Transformer calculan una distribución de probabilidad sobre el vocabulario, se elige un token mediante una estrategia de decodificación y ese token se añade a la entrada para calcular el siguiente.",
    [("Texto de entrada", "instrucciones, conversación, documentos"),
     ("Tokens", "el texto se divide en unidades del vocabulario"),
     ("Vectores y capas", "embeddings y atención en decenas de capas"),
     ("Probabilidades", "una puntuación para cada token posible"),
     ("Elegir y añadir", "se elige un token y vuelve a la entrada")],
    hl=(3, 4)))

save("m02-ciclo-vida", flow(
    "m02b", "Ciclo de vida de un modelo de lenguaje",
    "Seis etapas: recopilación y filtrado de datos; preentrenamiento hasta una fecha de corte; ajuste con instrucciones; optimización de preferencias (RLHF, DPO o variantes); despliegue en un producto con búsqueda y herramientas; y nuevas versiones que repiten el ciclo. El conocimiento paramétrico se fija en el preentrenamiento; lo posterior solo llega por recuperación.",
    [("Datos", "web pública, conjuntos de datos, datos sintéticos; filtrado"),
     ("Preentrenamiento", "predecir el siguiente token; fecha de corte"),
     ("Ajuste con instrucciones", "demostraciones de respuestas"),
     ("Preferencias", "RLHF, DPO y variantes"),
     ("Producto", "búsqueda, herramientas, memoria"),
     ("Nueva versión", "nuevos datos y nueva fecha de corte")],
    hl=(1, 4), per_row=3))

save("m02-dos-memorias", columns(
    "m02c", "Dos fuentes de conocimiento en una respuesta",
    "Comparación en dos columnas. Conocimiento paramétrico: aprendido en el entrenamiento, con fecha de corte, sin citas verificables, mejor para entidades frecuentes y no actualizable desde fuera. Conocimiento recuperado: obtenido al responder mediante búsqueda o RAG, actualizado, con posibles citas, depende de que la página sea accesible y recuperable, y es donde el GEO actúa a corto plazo.",
    [("Paramétrico (memoria del modelo)", ["Se fija en el entrenamiento", "Tiene fecha de corte", "No aporta enlaces verificables", "Mejor con entidades frecuentes", "No se cambia publicando hoy"]),
     ("Recuperado (búsqueda o RAG)", ["Se obtiene al responder", "Puede estar actualizado", "Puede citar fuentes", "Exige acceso e indexación", "Zona de influencia del GEO"])],
    hl=(1,)))

save("m02-entrenamiento-indexacion", columns(
    "m02d", "Entrenamiento frente a indexación para búsqueda",
    "Comparación en tres columnas de las vías por las que una web puede influir en un asistente. Entrenamiento: rastreadores de entrenamiento, efecto en futuras versiones, sin plazo ni garantía. Índice de búsqueda: rastreadores de búsqueda, efecto en respuestas con búsqueda, plazos de días o semanas. Consulta en tiempo real: agentes que visitan la página a petición del usuario, efecto inmediato en esa conversación.",
    [("Entrenamiento", ["GPTBot, ClaudeBot, token Google-Extended", "Afecta a futuras versiones", "Sin plazo conocido", "Sin garantía de aprendizaje"]),
     ("Índice de búsqueda", ["OAI-SearchBot, Claude-SearchBot, Googlebot", "Afecta a respuestas con búsqueda", "Depende de rastreo e indexación", "Zona principal del GEO"]),
     ("Consulta en tiempo real", ["ChatGPT-User, Claude-User", "Visita a petición del usuario", "Afecta a esa conversación", "No implica indexación"])],
    hl=(1,)))

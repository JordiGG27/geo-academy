"""Diagramas del módulo 4. Uso: cd src/devtools && python3 diagrams_m04.py"""
from svgkit import columns, flow, save, stack

save("m04-marco", stack(
    "m04a", "Marco de análisis de una plataforma generativa",
    "Seis capas de análisis, de abajo arriba: acceso (qué rastreadores y fetchers usa y cómo se controlan), fuente de información (índice propio, índice de terceros o solo conocimiento paramétrico), activación de la búsqueda (siempre, a criterio del modelo o a petición), presentación (citas, enlaces, productos), medición disponible (informes oficiales, referencias en analítica) y documentación y caducidad (qué está publicado oficialmente y con qué fecha).",
    [("Acceso", "rastreadores de búsqueda, de entrenamiento y fetchers"),
     ("Fuente de información", "índice propio, índice de terceros o paramétrico"),
     ("Activación de la búsqueda", "siempre, a criterio del modelo o a petición"),
     ("Presentación", "citas en línea, lista de fuentes, fichas de producto"),
     ("Medición disponible", "informes oficiales, referencias, utm_source"),
     ("Documentación y caducidad", "¿qué está publicado oficialmente y con qué fecha?")],
    hl=(0, 1)))

save("m04-agentes", columns(
    "m04b", "Tres tipos de agentes de usuario de las plataformas de IA",
    "Comparación en tres columnas. Rastreador de búsqueda: indexa para mostrar y enlazar páginas en respuestas (OAI-SearchBot, Claude-SearchBot, PerplexityBot); bloquearlo reduce o elimina la visibilidad. Rastreador de entrenamiento: recoge contenido que puede usarse para entrenar modelos (GPTBot, ClaudeBot) o token de control (Google-Extended); bloquearlo no afecta a la búsqueda según la documentación. Fetcher activado por el usuario: visita una página porque un usuario lo pide (ChatGPT-User, Claude-User, Perplexity-User); puede no respetar robots.txt.",
    [("Búsqueda", ["OAI-SearchBot · Claude-SearchBot", "PerplexityBot · Bingbot", "Indexa para citar y enlazar", "Bloquearlo: menos visibilidad"]),
     ("Entrenamiento", ["GPTBot · ClaudeBot", "Google-Extended (token)", "Datos para entrenar modelos", "No decide la búsqueda (según docs)"]),
     ("A petición del usuario", ["ChatGPT-User · Claude-User", "Perplexity-User", "Visita al responder", "Puede no seguir robots.txt"])],
    hl=(0,)))

save("m04-google", flow(
    "m04c", "Cómo llega una página a AI Overviews o AI Mode según la documentación de Google",
    "Cinco pasos documentados: la página es rastreable e indexada; es apta para mostrarse con fragmento; el sitio está incluido en el control de IA generativa de Search Console (incluido por defecto); el sistema genera consultas relacionadas en paralelo (query fan-out) y selecciona páginas de apoyo; el informe de rendimiento de IA generativa mide impresiones y clics. Ninguno de los pasos garantiza aparecer.",
    [("Indexada", "rastreable y en el índice de Google"),
     ("Apta con fragmento", "sin nosnippet que lo impida"),
     ("Control de SC", "incluida en IA generativa (por defecto)"),
     ("Fan-out y selección", "consultas relacionadas y enlaces de apoyo"),
     ("Medición", "informe de IA generativa: clics e impresiones")],
    hl=(3,)))

save("m04-bing", flow(
    "m04d", "El índice de Bing como capa de grounding",
    "Cuatro pasos: la página se rastrea e indexa en Bing (IndexNow permite notificar cambios); el índice da servicio a Bing y a Copilot y, según Microsoft, a otros asistentes mediante grounding; la página puede citarse en una respuesta; Bing Webmaster Tools informa de citas y consultas de grounding de muestra.",
    [("Rastreo e índice", "Bingbot; IndexNow para avisar cambios"),
     ("Grounding", "Bing, Copilot y socios seleccionados"),
     ("Cita", "la página aparece como fuente"),
     ("Medición", "Bing Webmaster Tools: AI Performance")],
    hl=(1,)))

save("m04-protocolo", flow(
    "m04e", "Protocolo manual de observación de variabilidad",
    "Seis pasos: definir intenciones y prompts fijos; fijar condiciones (cuenta, idioma, ubicación, modo de búsqueda); repetir cada prompt varias veces por plataforma; registrar en una hoja cada respuesta con marcas y fuentes citadas; calcular tasa de aparición con su intervalo; comparar plataformas sin extrapolar a usuarios reales.",
    [("Prompts", "intenciones fijas, redacción fija"),
     ("Condiciones", "cuenta, idioma, ubicación, modo"),
     ("Repeticiones", "N ejecuciones por plataforma"),
     ("Registro", "marcas, orden y fuentes citadas"),
     ("Cálculo", "tasa de aparición e intervalo"),
     ("Lectura", "comparar sin extrapolar")],
    hl=(4,), per_row=3))

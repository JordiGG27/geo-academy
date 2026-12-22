"""Diagramas del módulo 15. Uso: cd src/devtools && python3 diagrams_m15.py"""
from svgkit import columns, flow, save, stack

save("m15-marco", flow(
    "m15a", "Del prompt a la métrica: flujo de medición de visibilidad GEO",
    "Cinco pasos: batería fija de prompts estratificada; ejecuciones repetidas en cada plataforma con el contexto controlado; codificación de cada respuesta con una ficha fija; cálculo de métricas con su intervalo de confianza; e informe con interpretación y acciones.",
    [("Batería fija", "prompts estratificados"),
     ("Ejecuciones", "plataformas × repeticiones"),
     ("Codificación", "ficha fija por respuesta"),
     ("Métricas", "tasas con intervalo"),
     ("Informe", "interpretación y acciones")],
    hl=(2,)))

save("m15-ficha", columns(
    "m15b", "Qué se codifica en cada respuesta",
    "Cuatro columnas. Presencia: si aparece la marca, en qué posición y si se recomienda. Fuentes: dominios citados y si se cita el propio. Tono: sentimiento positivo, neutro o negativo. Precisión: afirmaciones correctas, incorrectas, desactualizadas o no verificables frente a la ficha de hechos.",
    [("Presencia", ["Aparece (alias)", "Posición", "Recomendada"]),
     ("Fuentes", ["Dominios citados", "Cita propia", "Terceros"]),
     ("Tono", ["Positivo", "Neutro", "Negativo"]),
     ("Precisión", ["Correcta", "Incorrecta o desactualizada", "No verificable"])],
    hl=(3,)))

save("m15-muestra", flow(
    "m15c", "Cómo decidir el número de ejecuciones",
    "Cuatro pasos: fijar la decisión que se quiere tomar y la diferencia mínima que importa; elegir el margen de error; calcular las ejecuciones con n aproximadamente igual a z al cuadrado por p por uno menos p entre el margen al cuadrado; y repartirlas entre prompts y repeticiones.",
    [("Decisión", "qué cambio importa"),
     ("Margen", "p. ej. ±10 puntos"),
     ("Ejecuciones", "n ≈ z²·p(1−p)/E²"),
     ("Reparto", "prompts × repeticiones")],
    hl=(2,)))

save("m15-contexto", stack(
    "m15d", "Variables de contexto que hay que fijar o registrar",
    "Cinco capas de abajo arriba: plataforma y modo; sesión y cuenta; ubicación e idioma; formulación exacta y conversación nueva; y fecha y ventana de ejecución.",
    [("Plataforma y modo", "con o sin búsqueda, modelo"),
     ("Sesión y cuenta", "sin memoria ni historial"),
     ("Ubicación e idioma", "fijos y anotados"),
     ("Formulación", "texto exacto, conversación nueva"),
     ("Fecha", "ventana corta y fechada")],
    hl=(1,)))

save("m15-trafico", flow(
    "m15e", "Del clic en un asistente al canal de GA4",
    "Cuatro pasos: el usuario hace clic en un enlace de la respuesta; el navegador envía el referente y la URL puede llevar parámetros UTM; GA4 asigna fuente y medio; y el grupo de canales clasifica la sesión en el primer canal cuya regla cumple. Las visitas sin referente y las de AI Overviews y AI Mode no llegan a este canal.",
    [("Clic", "enlace en la respuesta"),
     ("Referente y UTM", "si se envían"),
     ("Fuente y medio", "asignados por GA4"),
     ("Canal", "primer canal que cumple")],
    hl=(3,)))

save("m15-fuentes", columns(
    "m15f", "Cinco fuentes de medición que no se suman",
    "Cinco columnas. Search Console: impresiones y clics en AI Overviews y AI Mode. Bing Webmaster Tools: citas y cuota de citas. Registros: peticiones de agentes que actúan para usuarios. GA4: visitas con origen identificable. Batería: presencia, cita y recomendación en contexto controlado.",
    [("Search Console", ["Impresiones IA", "Clics y CTR"]),
     ("Bing", ["Citas", "Cuota de citas"]),
     ("Registros", ["Fetchers de usuario", "Rastreadores"]),
     ("GA4", ["Sesiones", "Eventos clave"]),
     ("Batería", ["Mención y cita", "Recomendación"])]))

save("m15-herramientas", columns(
    "m15g", "Tres familias de fuentes de medición",
    "Tres columnas. Herramientas de seguimiento: escala, competidores y tendencias, con prompts y métricas del proveedor. Datos de plataforma: uso real en Google y Bing, sin posición ni texto. Laboratorio propio: control total de prompts y contexto, con coste en horas.",
    [("Herramientas", ["Escala y competidores", "Prompts del proveedor", "Métricas propias"]),
     ("Plataformas", ["Uso real", "Google y Bing", "Sin posición ni texto"]),
     ("Laboratorio", ["Control total", "Batería del cliente", "Coste en horas"])],
    hl=(2,)))

"""Diagramas del módulo 16. Uso: cd src/devtools && python3 diagrams_m16.py"""
from svgkit import columns, flow, save, stack

save("m16-arquitectura", flow(
    "m16a", "Arquitectura de un sistema de monitorización GEO",
    "Seis componentes en cadena: entrada con la batería versionada; ejecución en APIs con reintentos; extracción de texto, marcas y URL; clasificación de menciones, recomendaciones y fuentes; almacenamiento de respuestas brutas y registros codificados; e informe con tasas, intervalos y alertas.",
    [("Entrada", "batería versionada"),
     ("Ejecución", "APIs y reintentos"),
     ("Extracción", "marcas y URL"),
     ("Clasificación", "validada a mano"),
     ("Almacén", "bruto y codificado"),
     ("Informe", "tasas e intervalos")],
    hl=(3,)))

save("m16-api", flow(
    "m16b", "Qué ocurre en una petición a una API con búsqueda",
    "Cinco pasos: la aplicación envía el prompt con la herramienta de búsqueda; el modelo decide buscar y genera consultas; se consultan fuentes; el modelo selecciona y redacta; y la respuesta devuelve el texto, las citas y, según el proveedor, las fuentes consultadas.",
    [("Petición", "prompt + herramienta"),
     ("Consultas", "el modelo decide"),
     ("Fuentes consultadas", "recuperación"),
     ("Selección", "redacción con citas"),
     ("Respuesta", "texto, citas, fuentes")],
    hl=(3,)))

save("m16-datos", columns(
    "m16c", "Qué aporta cada API al informe GEO",
    "Cuatro columnas. Search Console: impresiones y clics, ámbito de IA generativa, filas principales. GA4: sesiones desde asistentes, páginas de destino, eventos clave. Herramientas SEO: contexto competitivo y datos de IA de su índice, con coste en unidades. WordPress: contenido, fechas y metadatos, con permisos mínimos.",
    [("Search Console", ["Impresiones y clics", "Ámbito generativeAi", "Solo filas principales"]),
     ("GA4 Data API", ["Sesiones desde asistentes", "Páginas de destino", "Eventos clave"]),
     ("Ahrefs y Semrush", ["Contexto competitivo", "Datos de IA de su índice", "Coste en unidades"]),
     ("WordPress REST", ["Contenido y fechas", "Metadatos SEO", "Permisos mínimos"])],
    hl=(0,)))

save("m16-mcp", columns(
    "m16d", "Arquitectura de MCP en una agencia",
    "Tres columnas. Host: la aplicación de IA que usa el analista, con un cliente por servidor y el consentimiento del usuario. Servidores: Search Console de solo lectura, batería de prompts de solo lectura y WordPress con escritura limitada y aprobación. Primitivas: herramientas, recursos y prompts, intercambiados con JSON-RPC 2.0.",
    [("Host y clientes", ["Aplicación de IA", "Un cliente por servidor", "Consentimiento del usuario"]),
     ("Servidores", ["Search Console (lectura)", "Batería (lectura)", "WordPress (escritura aprobada)"]),
     ("Primitivas", ["Herramientas", "Recursos", "Prompts (JSON-RPC 2.0)"])],
    hl=(1,)))

save("m16-pipeline", flow(
    "m16e", "Pipeline de extracción y clasificación",
    "Seis pasos: normalizar el texto; detectar menciones con alias; detectar la recomendación por frase; clasificar los dominios citados; marcar casos para revisión manual; y escribir registros en JSON y filas codificadas.",
    [("Normalizar", "minúsculas, sin tildes"),
     ("Menciones", "alias con límites"),
     ("Recomendada", "regla por frase"),
     ("Fuentes", "propia, competidor, tercero"),
     ("Revisión", "casos dudosos"),
     ("Salida", "JSON y filas")],
    hl=(4,)))

save("m16-almacen", stack(
    "m16f", "Tres capas de datos de la monitorización",
    "Tres capas de abajo arriba: datos brutos con la petición sin claves, la respuesta completa y las versiones; registros codificados, uno por ejecución, con la versión de reglas; y datos agregados con tasas e intervalos por periodo, que se recalculan desde la capa codificada.",
    [("Bruta", "petición, respuesta, versiones"),
     ("Codificada", "un registro por ejecución"),
     ("Agregada", "tasas e intervalos, recalculables")],
    hl=(0,)))

save("m16-seguridad", stack(
    "m16g", "Controles por capas frente a la inyección de instrucciones",
    "Cinco capas de abajo arriba: separar y marcar el contenido externo como no fiable; validar la salida con código; privilegios mínimos para los componentes que leen contenido externo; aprobación humana de escrituras y envíos; y pruebas adversarias periódicas. Ninguna es infalible por sí sola.",
    [("Contenido marcado", "dato no fiable, nunca orden"),
     ("Salida validada", "esquema con código"),
     ("Privilegio mínimo", "lectura sin salida"),
     ("Aprobación humana", "escrituras y envíos"),
     ("Pruebas adversarias", "instrucciones incrustadas")],
    hl=(2,)))

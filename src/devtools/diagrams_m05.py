"""Diagramas del módulo 5. Uso: cd src/devtools && python3 diagrams_m05.py"""
from svgkit import columns, flow, save, stack

save("m05-capas", stack(
    "m05a", "Pila técnica del GEO: de la infraestructura a los canales",
    "Siete capas, de abajo arriba: infraestructura (CDN, caché, WAF), acceso (robots.txt y controles), descubrimiento (arquitectura, enlaces internos, sitemaps), indexación (códigos HTTP, canonical, duplicados), renderizado (HTML inicial frente a JavaScript), estructura (HTML semántico, encabezados, tablas) y canales adicionales (feeds, API, MCP). Un fallo en una capa inferior anula el trabajo de las superiores.",
    [("Infraestructura", "CDN, caché, WAF, gestión de bots"),
     ("Acceso", "robots.txt, agentes, verificación"),
     ("Descubrimiento", "arquitectura, enlaces internos, sitemaps"),
     ("Indexación", "códigos HTTP, canonical, duplicados"),
     ("Renderizado", "HTML inicial frente a JavaScript"),
     ("Estructura", "HTML semántico, encabezados, tablas"),
     ("Canales", "feeds, API, MCP, llms.txt (opcional)")],
    hl=(0, 1)))

save("m05-precedencia", flow(
    "m05b", "Cómo decide un rastreador si puede pedir una URL según robots.txt",
    "Cinco pasos según RFC 9309 y la interpretación de Google: obtener robots.txt del mismo host, protocolo y puerto; elegir el grupo del agente (o el de reserva documentado, o el grupo asterisco); reunir las reglas que coinciden con la ruta; quedarse con la de ruta más larga; en empate, Allow. Si ninguna coincide, la URL está permitida.",
    [("robots.txt del host", "mismo protocolo, host y puerto"),
     ("Grupo del agente", "propio, de reserva o «*»"),
     ("Reglas que coinciden", "prefijo, * y $"),
     ("La más larga gana", "más caracteres en la ruta"),
     ("Empate", "Allow; sin coincidencias: permitido")],
    hl=(1, 3)))

save("m05-controles", columns(
    "m05c", "Tres niveles de control: rastreo, indexación y uso del fragmento",
    "Tres columnas. robots.txt controla el rastreo: una URL bloqueada puede indexarse sin contenido si recibe enlaces. meta robots y X-Robots-Tag controlan la indexación (noindex) y exigen que la URL se pueda rastrear para leerlos. nosnippet, max-snippet y data-nosnippet controlan qué texto puede mostrarse y, según Google, usarse como entrada directa de AI Overviews y AI Mode.",
    [("robots.txt", ["Controla el rastreo", "Por agente y ruta", "Bloquear ≠ desindexar", "Voluntario: no es seguridad"]),
     ("meta robots / X-Robots-Tag", ["Controla la indexación", "noindex, none, unavailable_after", "Requiere rastreo para leerse", "X-Robots-Tag para PDF"]),
     ("Controles de fragmento", ["nosnippet · max-snippet", "data-nosnippet en bloques", "Limitan el texto mostrado", "Y su uso en funciones de IA"])],
    hl=(2,)))

save("m05-canonical", columns(
    "m05d", "Señales de canonicalización según Google",
    "Tres columnas. Señales fuertes: redirecciones 301 o 308 y rel=canonical. Señales débiles: inclusión en el sitemap y redirecciones 302 o 307. A evitar para canonicalizar: robots.txt (puede indexarse la URL sin contenido) y noindex (saca la página por completo). Las señales deben ser coherentes con los enlaces internos.",
    [("Fuertes", ["301 / 308", "rel=\"canonical\"", "Enlaces internos coherentes"]),
     ("Débiles", ["Inclusión en el sitemap", "302 / 307", "Google decide la canónica"]),
     ("No usar para canonicalizar", ["robots.txt", "noindex", "Canonical a otra lengua"])],
    hl=(0,)))

save("m05-facetas", flow(
    "m05e", "Decisión sobre URL de facetas y parámetros",
    "Cinco pasos: inventariar combinaciones de filtros y su demanda real; decidir qué combinaciones merecen página indexable; para las demás, bloquear el rastreo en robots.txt o usar fragmentos; para las indexables, URL estables con orden fijo y separador &, y 404 en combinaciones vacías; validar con registros y Search Console.",
    [("Inventario", "filtros, combinaciones, demanda"),
     ("Decisión", "¿merece página propia?"),
     ("No indexables", "robots.txt o fragmento #"),
     ("Indexables", "orden fijo, &, 404 si vacía"),
     ("Validación", "registros y Search Console")],
    hl=(1,)))

save("m05-render", flow(
    "m05f", "Qué ve cada tipo de rastreador en una página con JavaScript",
    "Cinco pasos: el servidor devuelve el HTML inicial; un rastreador que no ejecuta JavaScript se queda con ese HTML; Googlebot pone la página en cola de renderizado si devuelve 200; un Chromium actualizado ejecuta el JavaScript y produce el DOM; Google indexa el DOM renderizado. Según un análisis de 2024, varios rastreadores de IA no renderizaban.",
    [("HTML del servidor", "lo que devuelve la petición"),
     ("Sin JavaScript", "muchos bots de IA (S100, 2024)"),
     ("Cola de render", "Googlebot, si responde 200"),
     ("Chromium", "ejecuta JS y construye el DOM"),
     ("Indexación", "Google usa el DOM renderizado")],
    hl=(1,)))

save("m05-verificacion", flow(
    "m05g", "Verificar que una visita procede del rastreador que dice ser",
    "Cinco pasos: leer el token del user-agent; tomar la IP de la petición; comprobarla contra los rangos JSON publicados por el proveedor o hacer DNS inverso; si se usa DNS, hacer DNS directo del nombre obtenido y comprobar que devuelve la misma IP; solo entonces contar la visita como auténtica.",
    [("User-agent", "token declarado (falsificable)"),
     ("IP", "dirección de la petición"),
     ("Rangos o DNS inverso", "JSON publicado o PTR"),
     ("DNS directo", "el nombre vuelve a la misma IP"),
     ("Verificada", "solo entonces se cuenta")],
    hl=(2, 3)))

save("m05-infra", flow(
    "m05h", "Dónde puede bloquearse un rastreador antes de llegar al contenido",
    "Cinco puntos: DNS y CDN; reglas de gestión de bots o WAF del proveedor (pueden bloquear por defecto); robots.txt, que el rastreador consulta voluntariamente; el servidor de origen, que puede responder 403, 429 o 5xx; y la respuesta final, que solo cuenta si es 200 con contenido.",
    [("DNS y CDN", "primer salto de la petición"),
     ("WAF y bots", "reglas, desafíos, bloqueos por defecto"),
     ("robots.txt", "consulta voluntaria del bot"),
     ("Origen", "403, 429, 5xx, límites de ritmo"),
     ("Respuesta", "200 con contenido completo")],
    hl=(1,)))

save("m05-archivos", columns(
    "m05i", "robots.txt, sitemap y llms.txt: qué hace cada archivo",
    "Tres columnas. robots.txt: estándar RFC 9309, controla el rastreo y lo leen los rastreadores principales. Sitemap: protocolo consolidado, ayuda a descubrir URL canónicas y Google lo trata como indicación. llms.txt: propuesta de 2024 para resumir un sitio en Markdown para agentes; Google dice que no hace falta para sus funciones de IA y los estudios observan muy pocas peticiones.",
    [("robots.txt", ["Estándar RFC 9309", "Controla el rastreo", "Lo leen los grandes bots"]),
     ("Sitemap XML", ["Protocolo consolidado", "Descubrimiento de URL", "Indicación, no orden"]),
     ("llms.txt", ["Propuesta (2024, v2.1)", "Resumen en Markdown", "Uso no documentado por los motores"])],
    hl=(2,)))

save("m05-canales", columns(
    "m05j", "Tres formas de exponer información a sistemas automáticos",
    "Tres columnas. La web HTML indexable es el canal que usan los motores de búsqueda y de respuesta. Los feeds y API (Merchant Center, RSS, API públicas) sirven datos estructurados a plataformas que los admiten. MCP es un protocolo para conectar aplicaciones de IA con herramientas y datos con consentimiento del usuario; no es un factor de visibilidad en buscadores.",
    [("Web HTML", ["Canal principal de los motores", "Rastreo e indexación", "Base de todo lo demás"]),
     ("Feeds y API", ["Merchant Center, RSS, API", "Datos estructurados al día", "Donde la plataforma los acepta"]),
     ("MCP", ["Protocolo de integración", "Herramientas y datos para agentes", "No es factor de visibilidad"])],
    hl=(0,)))

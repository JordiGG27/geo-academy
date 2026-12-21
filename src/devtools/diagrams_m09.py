"""Diagramas del módulo 9. Uso: cd src/devtools && python3 diagrams_m09.py"""
from svgkit import columns, flow, save, stack

save("m09-pasaje", flow(
    "m09a", "De la página al fragmento citado",
    "Cinco pasos: la página se divide en secciones; el sistema crea fragmentos o chunks; la recuperación elige los fragmentos más relevantes para la consulta, de esta página y de otras; esos fragmentos entran en el contexto del modelo sin el resto de la página; y la respuesta cita la fuente del fragmento usado. Cada fragmento compite solo, sin su contexto original.",
    [("Página", "secciones con encabezados"),
     ("Fragmentos", "chunks o pasajes"),
     ("Recuperación", "compite con fragmentos de otras webs"),
     ("Contexto", "el fragmento llega sin el resto"),
     ("Respuesta", "cita la fuente del fragmento")],
    hl=(2, 3)))

save("m09-tipologias", columns(
    "m09b", "Elementos de evidencia por tipología de contenido",
    "Cinco columnas. Servicio: alcance, proceso, plazos, precio orientativo y quién lo presta. Ficha de producto: especificaciones, compatibilidades, precio y disponibilidad, documentación. Categoría: criterios de elección, tabla comparativa de la gama, enlaces a fichas. Comparativa o guía de compra: criterios explícitos, mediciones propias, para quién es cada opción. Caso de éxito: situación inicial, intervención, resultados con fecha y método.",
    [("Servicio", ["Alcance y exclusiones", "Proceso y plazos", "Precio orientativo", "Quién lo presta"]),
     ("Ficha de producto", ["Datos técnicos", "Usos compatibles", "Precio y stock", "Documentación"]),
     ("Categoría", ["Criterios de elección", "Tabla de la gama", "Enlaces a fichas"]),
     ("Comparativa", ["Criterios explícitos", "Mediciones propias", "Para quién es cada una"]),
     ("Caso de éxito", ["Situación inicial", "Intervención", "Resultado con fecha y método"])]))

save("m09-evidencia", stack(
    "m09c", "Cuatro niveles para clasificar cada mejora de contenido",
    "Cuatro niveles de abajo arriba: buenas prácticas SEO consolidadas y documentadas por los buscadores; técnicas GEO con investigación publicada y sus limitaciones; hipótesis profesionales razonables pendientes de validar; y especulación comercial sin evidencia suficiente. Cuanto más arriba, menos peso debe tener en el plan.",
    [("SEO consolidado", "documentado por los buscadores"),
     ("GEO con investigación", "estudios publicados, con limitaciones"),
     ("Hipótesis profesional", "razonable, pendiente de validar"),
     ("Especulación comercial", "sin evidencia suficiente")],
    hl=(0,)))

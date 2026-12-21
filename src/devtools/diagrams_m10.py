"""Diagramas del módulo 10. Uso: cd src/devtools && python3 diagrams_m10.py"""
from svgkit import columns, flow, save, stack

save("m10-senales", columns(
    "m10a", "Qué se puede observar de la autoridad de una marca",
    "Cuatro columnas. Enlaces: dominios que enlazan, contexto y texto ancla, enlaces marcados como patrocinados o nofollow. Menciones: citas de la marca con y sin enlace, en medios, foros y documentos. Reputación: reseñas, premios, certificaciones, noticias y opiniones de expertos independientes. Consistencia: mismos datos corporativos en la web, perfiles, directorios y bases de conocimiento. Ninguna se convierte en una puntuación única que usen los motores.",
    [("Enlaces", ["Dominios que enlazan", "Contexto y ancla", "Patrocinado o nofollow"]),
     ("Menciones", ["Con y sin enlace", "Medios y foros", "Documentos técnicos"]),
     ("Reputación", ["Reseñas", "Premios y certificados", "Expertos independientes"]),
     ("Consistencia", ["Datos corporativos", "Perfiles y directorios", "Bases de conocimiento"])]))

save("m10-corroboracion", flow(
    "m10b", "Corroboración: la marca vista desde fuera",
    "Cinco pasos: la marca afirma algo en su web; fuentes independientes repiten o confirman el dato (medios, asociaciones, registros, reseñas); los buscadores y los sistemas de recuperación encuentran el dato en varias fuentes; el motor generativo puede recuperar esas fuentes al responder; y la respuesta puede citar a la marca o a la fuente independiente. Las fuentes externas pueden ser citadas en lugar de la web de la marca.",
    [("Web de la marca", "afirma un dato"),
     ("Fuentes independientes", "lo confirman o lo matizan"),
     ("Índices", "el dato aparece en varias webs"),
     ("Recuperación", "el motor elige fuentes"),
     ("Respuesta", "cita a la marca o a un tercero")],
    hl=(1,)))

save("m10-metodo", flow(
    "m10c", "Metodología off-page en seis pasos",
    "Seis pasos: inventario de la presencia actual de la marca; análisis de las fuentes que citan los motores en la batería de prompts, incluidas las de competidores; priorización por relevancia, hueco y viabilidad; acciones legítimas según el tipo de fuente; corrección de datos inconsistentes; y seguimiento periódico con la misma batería.",
    [("Inventario", "presencia actual"),
     ("Fuentes citadas", "marca y competidores"),
     ("Priorización", "relevancia, hueco, viabilidad"),
     ("Acciones legítimas", "según el tipo de fuente"),
     ("Consistencia", "corregir datos"),
     ("Seguimiento", "misma batería, mismas fechas")],
    hl=(2,), per_row=3))

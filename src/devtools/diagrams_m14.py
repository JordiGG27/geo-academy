"""Diagramas del módulo 14. Uso: cd src/devtools && python3 diagrams_m14.py"""
from svgkit import columns, flow, save, stack

save("m14-conjuntos", columns(
    "m14a", "Tres conjuntos de competidores que solo se solapan en parte",
    "Tres columnas. De negocio: la lista comercial del cliente. De SERP: dominios en los resultados orgánicos, incluidos comparadores, tiendas y enciclopedias. Generativos: marcas mencionadas y dominios citados en las respuestas, incluidas marcas no consideradas y fuentes de terceros.",
    [("De negocio", ["Lista del cliente", "Competidores directos"]),
     ("De SERP", ["Top orgánico", "Comparadores y tiendas", "Enciclopedias"]),
     ("Generativos", ["Marcas mencionadas", "Dominios citados", "Medios, foros, asociaciones"])],
    hl=(2,)))

save("m14-lectura", flow(
    "m14b", "De la presencia a la hipótesis: lectura de las respuestas de un competidor",
    "Cuatro pasos: medir tasas con el mismo protocolo; ver con quién aparece en co-menciones; anotar para qué casos de uso lo recomiendan y con qué atributos; y formular hipótesis que se verifican en sus fuentes.",
    [("Tasas", "mismo protocolo"),
     ("Co-menciones", "con quién aparece"),
     ("Casos y atributos", "para qué y cómo"),
     ("Hipótesis", "verificar en fuentes")],
    hl=(3,)))

save("m14-capas", stack(
    "m14c", "Cinco capas del análisis de fuentes de un competidor",
    "Cinco capas de abajo arriba: dominios y URL citados; fuentes externas donde se le menciona; cobertura temática de su web; solidez de su entidad; y reputación en reseñas y comunidades.",
    [("Citas", "dominios y URL citados"),
     ("Fuentes externas", "medios, asociaciones, directorios"),
     ("Cobertura temática", "temas con página específica"),
     ("Entidad", "Wikidata, panel, marcado"),
     ("Reputación", "reseñas y comunidades")],
    hl=(0,)))

save("m14-priorizacion", flow(
    "m14d", "De la matriz competitiva al plan",
    "Cuatro pasos: matriz de marcas por dimensiones con el mismo protocolo; distancias al mejor competidor por dimensión; puntuación de oportunidades por grupo de prompts como valor por hueco por viabilidad; y plan con acciones legítimas, responsables y métricas, con lectura atacar, defender o vigilar.",
    [("Matriz", "marcas × dimensiones"),
     ("Distancias", "frente al mejor"),
     ("Oportunidades", "valor × hueco × viabilidad"),
     ("Plan", "atacar, defender, vigilar")],
    hl=(2,)))

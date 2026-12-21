"""Diagramas del módulo 6. Uso: cd src/devtools && python3 diagrams_m06.py"""
from svgkit import columns, flow, save, stack

save("m06-strings-things", columns(
    "m06a", "De cadenas de texto a entidades",
    "Tres columnas. Palabra clave: una cadena de caracteres que se compara con el texto. Entidad: una cosa identificable con tipo, atributos y relaciones, independiente de cómo se nombre. Grafo: el conjunto de entidades conectadas, que permite responder preguntas que relacionan varias de ellas.",
    [("Palabra clave", ["«válvula de bola»", "Coincidencia de cadenas", "Sinónimos y variantes aparte", "Ambigua sin contexto"]),
     ("Entidad", ["Válvula de bola DN50", "Tipo: Product", "Atributos: material, presión", "Un identificador, muchos nombres"]),
     ("Grafo", ["Fabricante → producto → norma", "Relaciones tipadas", "Preguntas compuestas", "Desambiguación por vecinos"])],
    hl=(1,)))

save("m06-entity-linking", flow(
    "m06b", "Fases del reconocimiento y la desambiguación de entidades",
    "Cinco pasos: reconocer menciones en el texto (NER); generar candidatos desde un diccionario de nombres; ordenar candidatos por popularidad previa, contexto y coherencia; decidir si la mejor opción supera un umbral o la mención queda sin enlazar (NIL); y asociar la mención al identificador de la entidad en la base de conocimiento.",
    [("Reconocer menciones", "NER: «Atlas», «Sabadell»"),
     ("Generar candidatos", "diccionario de nombres"),
     ("Ordenar", "popularidad, contexto, coherencia"),
     ("Umbral o NIL", "si nada convence, sin enlace"),
     ("Enlazar", "identificador en la base")],
    hl=(2, 3)))

save("m06-tripleta", flow(
    "m06c", "Una tripleta: sujeto, predicado y objeto",
    "Tres elementos en fila: el sujeto (una entidad, identificada con un IRI), el predicado (la relación, también un IRI) y el objeto (otra entidad o un valor literal como una fecha o un texto). Un grafo RDF es un conjunto de tripletas.",
    [("Sujeto", "Válvulas Ejemplo (IRI)"),
     ("Predicado", "fabrica (IRI)"),
     ("Objeto", "Válvula de bola DN50 (IRI o literal)")],
    hl=(1,)))

save("m06-identidad", stack(
    "m06d", "Capas de la identidad digital de una entidad",
    "Cinco capas, de abajo arriba: la página principal de la entidad en el sitio propio (Entity Home); los datos estructurados que la describen y enlazan con sameAs; los perfiles oficiales en plataformas (redes, directorios profesionales, registros); las bases de conocimiento abiertas cuando la entidad cumple sus criterios (Wikidata, Wikipedia); y la cobertura independiente en medios y fuentes de terceros. Las capas deben ser coherentes entre sí.",
    [("Entity Home", "página propia que define la entidad"),
     ("Datos estructurados", "Organization / Person + sameAs"),
     ("Perfiles oficiales", "redes, registros, directorios"),
     ("Bases abiertas", "Wikidata, Wikipedia (si procede)"),
     ("Fuentes independientes", "medios, asociaciones, clientes")],
    hl=(0, 4)))

save("m06-autoria", columns(
    "m06e", "Señales de autoría verificable",
    "Tres columnas. En la página: firma visible, fecha y enlace a la ficha del autor. En la ficha del autor: biografía, experiencia, credenciales comprobables y perfiles externos. En el marcado: Article con author de tipo Person, url o sameAs y ProfilePage en la ficha.",
    [("En el artículo", ["Firma visible", "Fecha y revisión", "Enlace a la ficha"]),
     ("En la ficha del autor", ["Biografía y experiencia", "Credenciales comprobables", "Perfiles externos"]),
     ("En el marcado", ["author: Person", "url o sameAs", "ProfilePage en la ficha"])],
    hl=(1,)))

save("m06-taller", flow(
    "m06f", "Del mapa de entidades a la arquitectura",
    "Seis pasos: inventariar entidades del negocio; tiparlas; relacionarlas; detectar centros y huecos; asignar a cada entidad relevante una página principal; y derivar enlazado interno, datos estructurados y fuentes externas a reforzar.",
    [("Inventario", "empresa, oferta, personas, lugares"),
     ("Tipos", "Organization, Product, Service…"),
     ("Relaciones", "fabrica, ofrece, trabaja para"),
     ("Centros y huecos", "pilares y entidades sueltas"),
     ("Páginas principales", "una URL por entidad relevante"),
     ("Enlaces y marcado", "internos, schema.org, sameAs")],
    hl=(3, 4), per_row=3))

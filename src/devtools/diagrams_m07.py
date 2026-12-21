"""Diagramas del módulo 7. Uso: cd src/devtools && python3 diagrams_m07.py"""
from svgkit import columns, flow, save, stack

save("m07-formatos", columns(
    "m07a", "Tres formas de escribir datos estructurados",
    "Tres columnas. JSON-LD: bloque separado dentro de una etiqueta script, recomendado en general por Google. Microdata: atributos itemscope, itemtype e itemprop dentro del HTML visible. RDFa: atributos vocab, typeof y property dentro del HTML visible. Los tres pueden expresar el mismo vocabulario schema.org.",
    [("JSON-LD", ["Bloque script aparte", "Recomendado por Google", "Fácil de mantener", "Grafo con @id"]),
     ("Microdata", ["Atributos en el HTML", "itemscope, itemprop", "Ligado a la plantilla", "Habitual en temas antiguos"]),
     ("RDFa", ["Atributos en el HTML", "vocab, typeof, property", "Poco habitual en webs corporativas", "Admitido por Google"])],
    hl=(0,)))

save("m07-grafo", flow(
    "m07b", "Un grafo JSON-LD conectado por @id",
    "Cinco nodos encadenados por referencias @id: el sitio (WebSite) lo publica la organización; la página (WebPage) es parte del sitio; la entidad principal de la página es el artículo; el artículo tiene como autora a una persona; y la persona trabaja para la organización, que es el mismo nodo que publica el sitio.",
    [("WebSite", "publisher → #organizacion"),
     ("WebPage", "isPartOf → #sitio"),
     ("Article", "mainEntity de la página"),
     ("Person", "author del artículo"),
     ("Organization", "worksFor → #organizacion")],
    hl=(4,)))

save("m07-validacion", stack(
    "m07c", "Válido, elegible y beneficioso no son lo mismo",
    "Cinco niveles de abajo arriba: JSON sintácticamente correcto; uso correcto del vocabulario schema.org; elegible para una función de Google porque cumple sus requisitos y directrices; mostrado de hecho, algo que Google no garantiza; y beneficioso, es decir, con efecto medible en el negocio o en la visibilidad, que hay que comprobar con datos.",
    [("JSON correcto", "sin comas finales ni comentarios"),
     ("schema.org correcto", "tipos y propiedades existentes"),
     ("Elegible en Google", "requisitos y directrices de cada función"),
     ("Mostrado", "Google no lo garantiza"),
     ("Beneficioso", "efecto medido, no supuesto")],
    hl=(2, 4)))

save("m07-cms", columns(
    "m07d", "Quién genera el marcado en cada plataforma",
    "Cuatro columnas. WordPress: el plugin SEO (Yoast, Rank Math) genera un grafo y el tema puede añadir otro. WooCommerce: genera su propio JSON-LD de producto, que los plugins SEO pueden sustituir o duplicar. Shopify: el tema usa el filtro structured_data o marcado propio, y las aplicaciones pueden añadir más. PrestaShop: depende del tema y de módulos; hay que revisar el HTML.",
    [("WordPress", ["Plugin SEO: grafo @graph", "El tema puede añadir otro", "Riesgo: organizaciones duplicadas"]),
     ("WooCommerce", ["JSON-LD propio de producto", "Plugins SEO lo amplían", "Riesgo: dos Product por ficha"]),
     ("Shopify", ["Filtro structured_data del tema", "Product o ProductGroup", "Riesgo: apps que repiten"]),
     ("PrestaShop", ["Según tema y módulos", "Microdata o JSON-LD", "Revisar el HTML generado"])],
    hl=()))

save("m07-evidencia", columns(
    "m07e", "Datos estructurados y motores generativos: qué sabemos",
    "Tres columnas. Documentado: Google dice que no hacen falta para la búsqueda generativa, que no hay marcado especial y que conviene seguir usándolos en la estrategia SEO; el marcado debe reflejar el contenido visible. Medido: un estudio de Ahrefs con 1.885 páginas no encontró aumento de citas en AI Mode ni ChatGPT a 30 días. Hipótesis: el marcado puede ayudar a desambiguar entidades y a que los datos coincidan entre fuentes.",
    [("Documentado (A)", ["No es requisito para IA en Google", "Sin marcado especial", "Debe reflejar lo visible"]),
     ("Medido (B)", ["1.885 páginas con JSON-LD nuevo", "Sin aumento de citas a 30 días", "Estudio comercial con límites"]),
     ("Hipótesis (C)", ["Ayuda a desambiguar entidades", "Datos coherentes entre fuentes", "Pendiente de medición"])],
    hl=(1,)))

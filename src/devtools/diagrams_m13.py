"""Diagramas del módulo 13. Uso: cd src/devtools && python3 diagrams_m13.py"""
from svgkit import columns, flow, save, stack

save("m13-comite", columns(
    "m13a", "Quién pregunta en una compra industrial",
    "Cuatro columnas con los roles habituales del comité de compra y sus consultas típicas. Ingeniería: qué solución técnica usar, especificaciones y comparativas. Mantenimiento: fiabilidad, repuestos y sustitución. Compras: proveedores, plazos, precio y condiciones. Calidad y prevención: normas, certificaciones y documentación.",
    [("Ingeniería", ["Qué solución usar", "Especificaciones", "Comparativas"]),
     ("Mantenimiento", ["Fiabilidad", "Repuestos", "Sustitución"]),
     ("Compras", ["Proveedores", "Plazos y precio", "Condiciones"]),
     ("Calidad y PRL", ["Normas", "Certificaciones", "Documentación"])]))

save("m13-documentacion", flow(
    "m13b", "De la documentación técnica a la información citable",
    "Cinco pasos: inventario de fichas, catálogos y certificados; datos clave en páginas HTML por producto o familia; PDF descargables con texto real, etiquetas, título e idioma; datos estructurados coherentes con lo visible; y confirmación externa en certificadores, asociaciones y distribuidores.",
    [("Inventario", "fichas, catálogos, certificados"),
     ("HTML", "datos clave por producto"),
     ("PDF accesible", "texto real, etiquetas, título"),
     ("Datos estructurados", "coherentes con lo visible"),
     ("Confirmación externa", "certificador, asociación")],
    hl=(1,)))

save("m13-madurez", stack(
    "m13c", "Niveles de madurez GEO de una empresa industrial",
    "Cuatro niveles de abajo arriba: base técnica (web rastreable, fichas en HTML, rastreadores permitidos); contenido técnico citable (aplicaciones, normas, casos verificables); autoridad sectorial (asociaciones, medios técnicos, datos coherentes en directorios); y medición comercial (batería de prompts, pregunta de origen en formularios, CRM con origen del lead).",
    [("Base técnica", "rastreable, fichas en HTML"),
     ("Contenido citable", "aplicaciones, normas, casos"),
     ("Autoridad sectorial", "asociaciones, medios, directorios"),
     ("Medición comercial", "batería, formularios, CRM")],
    hl=(0,)))

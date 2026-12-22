"""Diagramas del módulo 18. Uso: cd src/devtools && python3 diagrams_m18.py"""
from svgkit import columns, flow, save, stack

save("m18-fases", flow(
    "m18a", "Fases de una auditoría GEO",
    "Siete fases: descubrimiento y alcance; línea base de visibilidad; fase técnica; contenido, entidad y datos estructurados; autoridad, local y analítica; registro de hallazgos; y priorización, roadmap y KPIs.",
    [("Descubrimiento", "negocio y alcance"),
     ("Línea base", "batería y protocolo"),
     ("Técnica", "acceso y renderizado"),
     ("Contenido", "entidad y datos"),
     ("Externa", "autoridad, local, analítica"),
     ("Hallazgos", "fichas con evidencia"),
     ("Roadmap", "KPIs y validación")],
    hl=(5,)))

save("m18-linea-base", flow(
    "m18b", "De universo de prompts a línea base",
    "Cinco pasos: universo de prompts de los temas del alcance; batería estratificada y congelada; protocolo con plataformas, modos, repeticiones y contexto; medición y codificación; y tasas con intervalo, competidores, fuentes y precisión.",
    [("Universo", "temas del alcance"),
     ("Batería", "estratificada, versión fija"),
     ("Protocolo", "plataformas y contexto"),
     ("Medición", "ejecuciones codificadas"),
     ("Resultados", "tasas con intervalo")],
    hl=(4,)))

save("m18-tecnica", columns(
    "m18c", "Barreras técnicas: configuración y comportamiento",
    "Tres columnas. Configuración: robots.txt por agente, reglas del cortafuegos y CDN, etiquetas de indexación. Comportamiento: peticiones verificadas en registros, códigos de respuesta, HTML inicial frente a renderizado. Conclusión: confirmado si configuración y comportamiento coinciden; riesgo si solo hay indicios; recomendación si no hay evidencia de efecto.",
    [("Configuración", ["robots.txt por agente", "Cortafuegos y CDN", "Indexación y canónicas"]),
     ("Comportamiento", ["Peticiones en registros", "Códigos de respuesta", "HTML inicial y renderizado"]),
     ("Conclusión", ["Confirmado: ambas coinciden", "Riesgo: solo indicios", "Recomendación: sin efecto probado"])],
    hl=(2,)))

save("m18-contenido", columns(
    "m18d", "Fase de contenido, entidad y datos estructurados",
    "Tres columnas. Contenido frente a la batería: cobertura, respuesta directa, datos y fuentes, actualización. Entidad: Entity Home, coherencia, sameAs, precisión de lo que dicen los asistentes. Datos estructurados: válidos, elegibles, coherentes con el contenido visible.",
    [("Contenido", ["Cobertura por grupo", "Respuesta directa", "Datos y fuentes", "Actualización"]),
     ("Entidad", ["Entity Home", "Coherencia", "sameAs", "Precisión en asistentes"]),
     ("Datos estructurados", ["Válidos", "Elegibles", "Coherentes con lo visible"])],
    hl=(1,)))

save("m18-externa", columns(
    "m18e", "Fase externa: autoridad, local y analítica",
    "Cuatro columnas. Autoridad: fuentes citadas por tipo y presencia de la marca. Reputación y coherencia: reseñas, foros y NAP normalizado. Local: perfiles completos, páginas de ubicación y medición por zona. Analítica: grupo de canales para asistentes, eventos clave y Search Console.",
    [("Autoridad", ["Fuentes citadas", "Presencia de la marca", "Entrada legítima"]),
     ("Reputación", ["Reseñas", "Comunidades", "NAP normalizado"]),
     ("Local", ["Perfiles completos", "Páginas de ubicación", "Medición por zona"]),
     ("Analítica", ["Canal de asistentes", "Eventos clave", "Search Console"])],
    hl=(3,)))

save("m18-hallazgo", stack(
    "m18f", "Tres tipos de hallazgo según su evidencia",
    "Tres niveles de abajo arriba: hipótesis, idea con poca evidencia que se prueba con un experimento; oportunidad, carencia observada con efecto plausible que se implanta y se mide; y confirmado, problema verificado con evidencia directa que se corrige.",
    [("Hipótesis", "se prueba con un experimento"),
     ("Oportunidad", "se implanta y se mide"),
     ("Confirmado", "se corrige y se verifica")],
    hl=(2,)))

save("m18-roadmap", flow(
    "m18g", "Roadmap por periodos",
    "Cuatro periodos: de 0 a 30 días, hallazgos confirmados y analítica; de 31 a 60, oportunidades de contenido y experimentos; de 61 a 90, autoridad y contenidos de mayor esfuerzo; de 90 a 180, extensión de lo validado y segunda medición completa.",
    [("0–30 días", "confirmados y analítica"),
     ("31–60 días", "contenido y experimentos"),
     ("61–90 días", "autoridad"),
     ("90–180 días", "extender y volver a medir")],
    hl=(0,)))

save("m18-informe", stack(
    "m18h", "Estructura del informe de auditoría",
    "Seis bloques de abajo arriba: anexos de método y evidencias; limitaciones; roadmap, KPIs y validación; hallazgos por área; línea base por tema y plataforma; y resumen ejecutivo de una página.",
    [("Anexos", "batería, protocolo, evidencias"),
     ("Limitaciones", "declaradas"),
     ("Roadmap y KPIs", "con validación"),
     ("Hallazgos", "fichas por área"),
     ("Línea base", "tema y plataforma"),
     ("Resumen ejecutivo", "una página")],
    hl=(5,)))

"""Diagramas del módulo 19. Uso: cd src/devtools && python3 diagrams_m19.py"""
from svgkit import columns, flow, save, stack

save("m19-alcance", stack(
    "m19a", "El servicio GEO se apoya en el SEO",
    "Tres niveles de abajo arriba: base SEO con indexación y rastreo, requisitos bloqueantes; requisitos paralelos como analítica y coherencia de entidad; y el servicio GEO con medición en asistentes, contenido, entidad, autoridad y experimentos.",
    [("Base SEO", "indexación y rastreo: bloqueantes"),
     ("Requisitos paralelos", "analítica y entidad"),
     ("Servicio GEO", "medición, contenido, autoridad, experimentos")],
    hl=(2,)))

save("m19-modalidades", flow(
    "m19b", "Tres modalidades que se encadenan",
    "Tres pasos: auditoría inicial cerrada con línea base y roadmap; servicio recurrente GEO con operación mensual y medición trimestral; y servicio integrado SEO más GEO cuando el SEO también necesita trabajo.",
    [("Auditoría", "línea base y roadmap"),
     ("Recurrente", "operación y medición"),
     ("SEO + GEO", "búsqueda orgánica completa")],
    hl=(1,)))

save("m19-estimacion", flow(
    "m19c", "Modelo de estimación de horas",
    "Cuatro pasos: tareas con horas base; unidades de tamaño como prompts, ejecuciones, plantillas, temas y sedes; contingencia; y tarifa propia para obtener un presupuesto orientativo.",
    [("Tareas", "horas base"),
     ("Unidades", "horas por unidad"),
     ("Contingencia", "imprevistos"),
     ("Tarifa", "presupuesto orientativo")],
    hl=(1,)))

save("m19-equipo", columns(
    "m19d", "Roles, RACI y procesos",
    "Tres columnas. Roles: consultor, analista, técnico, redacción, relaciones. RACI: un único responsable final por tarea y al menos una persona que la ejecuta. Procesos: medición ligera mensual, completa trimestral, revisión de plataformas y del roadmap.",
    [("Roles", ["Consultor GEO", "Analista", "Técnico", "Redacción", "Relaciones"]),
     ("RACI", ["Un solo A por tarea", "Al menos un R", "C y I explícitos"]),
     ("Procesos", ["Medición mensual ligera", "Medición trimestral", "Revisión de plataformas", "Revisión del roadmap"])],
    hl=(1,)))

save("m19-propuesta", columns(
    "m19e", "Qué se compromete y qué no",
    "Dos columnas. Se compromete: método, entregables, calendario, medición con margen y criterio de cambio. No se compromete: aparición o posición en asistentes, cifras de mejora, acuerdos con plataformas.",
    [("Se compromete", ["Método y entregables", "Calendario", "Medición con margen", "Criterio de cambio"]),
     ("No se compromete", ["Aparición o posición", "Cifras de mejora", "Acuerdos con plataformas"])],
    hl=(0,)))

save("m19-reporting", stack(
    "m19f", "Tres capas del reporting",
    "Tres niveles de abajo arriba: actividad, lo hecho frente al roadmap; salud, acceso de bots y marcado válido; y resultado, tasas con intervalo y tráfico desde asistentes con atribución parcial.",
    [("Actividad", "lo hecho frente al roadmap"),
     ("Salud", "bots, marcado, perfiles"),
     ("Resultado", "tasas con intervalo, tráfico")],
    hl=(2,)))

"""Diagramas del módulo 20. Uso: cd src/devtools && python3 diagrams_m20.py"""
from svgkit import flow, save, stack

save("m20-fases", flow(
    "m20a", "Cinco fases del proyecto final",
    "Cinco fases: diagnóstico, prompts y benchmark; auditoría técnica, semántica, entidades y datos estructurados; contenidos y autoridad; medición, dashboard, automatización y experimentos; y roadmap, recursos, seguimiento y presentación.",
    [("Fase 1", "diagnóstico y prompts"),
     ("Fase 2", "técnica y entidades"),
     ("Fase 3", "contenidos y autoridad"),
     ("Fase 4", "medición y experimentos"),
     ("Fase 5", "roadmap y presentación")],
    hl=(4,)))

save("m20-rubrica", stack(
    "m20b", "Niveles de la rúbrica",
    "Cuatro niveles de abajo arriba: 0, ausente o contrario al método; 1, parcial o con errores de método; 2, adecuado con carencias menores; 3, excelente, completo, trazable y reutilizable.",
    [("0 · Ausente", "o contrario al método"),
     ("1 · Parcial", "errores de método"),
     ("2 · Adecuado", "carencias menores"),
     ("3 · Excelente", "trazable y reutilizable")],
    hl=(3,)))

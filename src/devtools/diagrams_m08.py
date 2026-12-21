"""Diagramas del módulo 8. Uso: cd src/devtools && python3 diagrams_m08.py"""
from svgkit import columns, flow, save, stack

save("m08-keyword-prompt", columns(
    "m08a", "Keyword research frente a prompt research",
    "Dos columnas. Keyword research: consultas cortas, volumen estimado por herramientas a partir de datos de buscadores, intención inferida y una consulta por búsqueda. Prompt research: preguntas largas y con contexto, sin volumen público fiable, intención explícita y conversaciones con varias preguntas encadenadas; se prioriza por valor comercial.",
    [("Keyword research", ["Consultas cortas", "Volumen estimado disponible", "Intención inferida", "Una consulta, una lista"]),
     ("Prompt research", ["Preguntas largas con contexto", "Sin volumen público fiable", "Intención y restricciones explícitas", "Conversación con seguimiento"])],
    hl=(1,)))

save("m08-journey", flow(
    "m08b", "Del trabajo del cliente a los prompts",
    "Cinco pasos: el trabajo que el cliente quiere resolver en una circunstancia concreta; las etapas del proceso de compra (conocimiento, consideración, decisión, postcompra); los roles que intervienen; las preguntas que cada rol hace en cada etapa; y los prompts agrupados por tema e intención que forman el universo.",
    [("Trabajo (JTBD)", "qué quiere resolver y en qué circunstancia"),
     ("Etapas", "conocimiento → decisión → postcompra"),
     ("Roles", "quién pregunta en cada etapa"),
     ("Preguntas", "lo que cada rol necesita saber"),
     ("Universo", "prompts por tema e intención")],
    hl=(4,)))

save("m08-muestreo", stack(
    "m08c", "Del universo a la batería de medición",
    "Cuatro niveles de abajo arriba: el universo de prompts como población; los estratos por tema, intención y etapa; la muestra con un número de prompts por estrato y formulaciones variantes; y la batería fija que se ejecuta con repeticiones en cada medición.",
    [("Universo", "población: todos los prompts relevantes"),
     ("Estratos", "tema × intención × etapa"),
     ("Muestra", "n por estrato + variantes de formulación"),
     ("Batería fija", "se repite igual en cada medición")],
    hl=(3,)))

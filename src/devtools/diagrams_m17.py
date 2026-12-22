"""Diagramas del módulo 17. Uso: cd src/devtools && python3 diagrams_m17.py"""
from svgkit import columns, flow, save, stack

save("m17-lectura", stack(
    "m17a", "Jerarquía de la evidencia en GEO",
    "Cinco niveles de abajo arriba, de menor a mayor fuerza: casos y anécdotas de agencia sin control; correlaciones de proveedores entre marcas o URL; experimentos de terceros con metodología publicada sin revisión; experimentos revisados en entornos simplificados; y documentación oficial de las plataformas sobre su propio funcionamiento.",
    [("Casos y anécdotas", "sin control ni muestra (D)"),
     ("Correlaciones de proveedores", "no demuestran causa (C)"),
     ("Experimentos de terceros", "metodología publicada (B–C)"),
     ("Experimentos revisados", "entorno simplificado (B)"),
     ("Documentación oficial", "sobre su propio sistema (A)")],
    hl=(3,)))

save("m17-diseno", columns(
    "m17b", "Diseño de un experimento con grupo de control",
    "Dos columnas. Grupo de tratamiento: páginas asignadas al azar que reciben el cambio, medidas en el periodo base y en el de prueba. Grupo de control: páginas asignadas al azar sin cambio, medidas con el mismo protocolo en los mismos periodos. El efecto es la diferencia entre las variaciones de ambos grupos.",
    [("Tratamiento", ["Asignación aleatoria", "Medición base", "Recibe el cambio", "Medición de prueba"]),
     ("Control", ["Asignación aleatoria", "Medición base", "Sin cambio", "Medición de prueba"]),
     ("Resultado", ["Variación tratamiento", "menos variación control", "= efecto estimado", "con su intervalo"])],
    hl=(2,)))

save("m17-estadistica", flow(
    "m17c", "Del plan a la conclusión estadística",
    "Cinco pasos: fijar la métrica principal y el efecto mínimo; calcular la muestra con significación y potencia; corregir por comparaciones múltiples si hay varias; medir y calcular el efecto con su intervalo; y concluir según la regla fijada de antemano.",
    [("Métrica y efecto", "fijados antes de medir"),
     ("Muestra", "significación y potencia"),
     ("Corrección", "Bonferroni α/g"),
     ("Efecto", "con intervalo"),
     ("Conclusión", "según la regla previa")],
    hl=(2,)))

save("m17-confusion", columns(
    "m17d", "Un factor de confusión crea una correlación engañosa",
    "Tres columnas. Causa común: la notoriedad de la marca influye a la vez en la longitud de sus páginas y en su presencia en las respuestas. Lo que se observa: páginas más largas y más presencia aparecen juntas, con correlación alta. Lo que no se sigue: alargar las páginas no aumenta la presencia; dentro de cada grupo de notoriedad la relación desaparece o se invierte.",
    [("Causa común", ["Notoriedad de la marca", "Alarga las páginas", "Aumenta la presencia", "No figura en el análisis"]),
     ("Lo que se observa", ["Páginas largas", "Más presencia", "Correlación alta", "En el conjunto de marcas"]),
     ("Lo que no se sigue", ["Alargar no causa presencia", "Por grupos de notoriedad", "la relación desaparece", "o se invierte"])],
    hl=(0,)))

save("m17-catalogo", columns(
    "m17e", "Tipos de experimento GEO",
    "Tres columnas. Contenido: respuesta al principio, tablas, estadísticas propias, citas y FAQ, con asignación aleatoria de páginas. Técnicos: rastreo de bots, llms.txt y datos estructurados, con antes y después y control. Autoridad: presencia en terceros, como cuasiexperimento sin asignación aleatoria.",
    [("Contenido", ["Respuesta al principio", "Tablas y estadísticas", "Citas y FAQ", "Asignación aleatoria"]),
     ("Técnicos", ["Rastreo de bots", "llms.txt", "Datos estructurados", "Antes y después con control"]),
     ("Autoridad", ["Presencia en terceros", "Menciones por tema", "Sin asignación aleatoria", "Cuasiexperimento"])],
    hl=(0,)))

save("m17-flujo", flow(
    "m17f", "Flujo completo de un experimento GEO",
    "Seis pasos: hipótesis; diseño y muestra; preregistro de la ficha; periodo base, cambio y comprobación de rastreo; análisis por diferencia en diferencias con intervalo; y decisión documentada.",
    [("Hipótesis", "cambio, métrica, plazo"),
     ("Diseño y muestra", "grupos y potencia"),
     ("Preregistro", "ficha fechada"),
     ("Base y cambio", "rastreo comprobado"),
     ("Análisis", "diferencia en diferencias"),
     ("Decisión", "extender, descartar, repetir")],
    hl=(2,)))

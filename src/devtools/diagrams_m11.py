"""Diagramas del módulo 11. Uso: cd src/devtools && python3 diagrams_m11.py"""
from svgkit import columns, flow, save, stack

save("m11-senales", columns(
    "m11a", "Las tres familias de señales del ranking local de Google",
    "Tres columnas según la ayuda de Google Business Profile. Relevancia: cuánto encaja el perfil con la búsqueda, con categorías, servicios y descripción. Distancia: lo lejos que está el negocio de quien busca, a partir de la ubicación indicada o estimada. Prominencia: lo conocido que es el negocio, con reseñas, enlaces, menciones y directorios.",
    [("Relevancia", ["Categorías", "Servicios y atributos", "Contenido del perfil y la web"]),
     ("Distancia", ["Ubicación en la consulta", "Ubicación estimada", "Área de servicio"]),
     ("Prominencia", ["Reseñas y valoración", "Enlaces y menciones", "Directorios y prensa"])]))

save("m11-fuentes", flow(
    "m11b", "De los datos del negocio a la respuesta local",
    "Cinco pasos: la empresa mantiene una ficha de referencia con nombre, dirección, teléfono, horario y categorías; la publica en los perfiles de Google, Bing y Apple y en los directorios; la web propia repite los mismos datos con páginas de ubicación y LocalBusiness; terceros añaden reseñas y menciones; y mapas, buscadores y asistentes combinan esas fuentes con la ubicación del usuario.",
    [("Ficha de referencia", "NAP, horario, categorías"),
     ("Perfiles", "Google, Bing, Apple, directorios"),
     ("Web propia", "páginas de ubicación, LocalBusiness"),
     ("Terceros", "reseñas, menciones, prensa"),
     ("Respuesta local", "mapas, buscadores, asistentes")],
    hl=(0,)))

save("m11-medicion", stack(
    "m11c", "Capas de la medición local en motores generativos",
    "Cuatro capas de abajo arriba: control de la ubicación (ciudad en la consulta, ubicación del dispositivo, VPN o red registradas); muestreo por zonas con una cuadrícula o lista de barrios; registro de cada respuesta con negocios citados, fuentes y posición; y comparación con los datos propios de Business Profile, analítica y llamadas.",
    [("Control de ubicación", "ciudad en la consulta, red, dispositivo"),
     ("Muestreo por zonas", "barrios o cuadrícula"),
     ("Registro", "negocios, fuentes, posición"),
     ("Contraste", "Business Profile, analítica, llamadas")],
    hl=(0,)))

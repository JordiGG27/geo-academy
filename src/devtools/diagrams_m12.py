"""Diagramas del módulo 12. Uso: cd src/devtools && python3 diagrams_m12.py"""
from svgkit import columns, flow, save, stack

save("m12-recorrido", flow(
    "m12a", "Recorrido de compra conversacional y datos que necesita cada paso",
    "Cinco pasos: descubrimiento, donde el sistema interpreta necesidades y restricciones; comparación, con atributos, precios y reseñas; decisión, con disponibilidad, envío y devoluciones; compra, en la tienda del comercio o con un protocolo de pago agéntico donde exista; y posventa, con seguimiento, devoluciones y reseñas.",
    [("Descubrimiento", "necesidad y restricciones"),
     ("Comparación", "atributos, precio, reseñas"),
     ("Decisión", "stock, envío, devoluciones"),
     ("Compra", "tienda o protocolo agéntico"),
     ("Posventa", "seguimiento, reseñas")],
    hl=(1,)))

save("m12-fuentes", columns(
    "m12b", "Vías por las que los datos de producto llegan a los sistemas",
    "Cuatro columnas. Web: página de producto con texto, marcado Product y ProductGroup y políticas. Feeds: Merchant Center y el feed del Agentic Commerce Protocol para ChatGPT. Terceros: reseñas, comparadores y medios. Protocolos: UCP, ACP y AP2 para el pago agéntico, con disponibilidad limitada.",
    [("Web", ["Página de producto", "Product y ProductGroup", "Envío y devoluciones"]),
     ("Feeds", ["Merchant Center", "Feed para ChatGPT (ACP)", "Misma fuente que la web"]),
     ("Terceros", ["Reseñas", "Comparadores", "Medios y guías"]),
     ("Protocolos", ["UCP (Google)", "ACP (OpenAI y Stripe)", "AP2 (pagos)"])]))

save("m12-coherencia", stack(
    "m12c", "Capas de un catálogo preparado para el descubrimiento conversacional",
    "Cuatro capas de abajo arriba: datos maestros correctos (identificadores, atributos, variantes); coherencia entre web, marcado y feeds; contenido útil de categoría, guías y reseñas; y medición de visibilidad y conversiones por canal.",
    [("Datos maestros", "GTIN, atributos, variantes"),
     ("Coherencia", "web = marcado = feed"),
     ("Contenido útil", "categorías, guías, reseñas"),
     ("Medición", "visibilidad y conversiones")],
    hl=(0,)))

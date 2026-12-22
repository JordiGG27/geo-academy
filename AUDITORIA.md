# Auditoría de GEO Academy, versión 1.1.0

Fecha: 2026-12-22. Alcance: la versión 1.0.0 completa (20 módulos, 158 lecciones, 25 exámenes y evaluaciones, 36 simuladores, 17 plantillas y paquete publicable). Las afirmaciones de la documentación anterior se trataron como no comprobadas.

## Conclusión

Los problemas críticos encontrados están corregidos y probados: la versión 1.1.0 se puede publicar con `noindex`. Antes de retirar `noindex` conviene comprobar las 113 fuentes que esta auditoría no pudo volver a abrir y probar la web en Safari, Firefox y un móvil real.

## Problemas críticos (corregidos)

| Problema | Alcance | Corrección |
|---|---|---|
| La respuesta correcta se adivinaba por ser la más larga | 843 de 1.036 preguntas de opción única | 1.527 preguntas reescritas; el generador avisa si vuelve a ocurrir |
| Exámenes casi sin explicación | 1.406 de 1.839 explicaciones generales con cuatro palabras o menos | Explicaciones de 12 palabras como mínimo y motivo en cada opción |
| Cifras intercambiadas entre EE. UU. y la UE (SparkToro) | Lección 1.4 | Corregidas con la fuente original |
| Muestra insuficiente en los experimentos | Lecciones 17.6 y 20.5, y diseñador | Con diferencia en diferencias hacen falta 542 ejecuciones por grupo y periodo, no 294; se explican y calculan las dos |

## Problemas importantes (corregidos)

- **Simulador de robots.txt:** dos errores daban decisiones equivocadas, con campos como `Sitemap` entre agentes y con rutas acentuadas.
- **Examen del módulo 12:** una explicación sumaba mal (52 en lugar de 62).
- **Proyecto final:** los datos de la empresa ficticia no cuadraban entre las lecciones 20.2 y 20.4.
- **Márgenes de error:** el curso trataba las repeticiones de un mismo prompt como independientes. La lección 15.3 explica ahora el efecto de diseño y las del módulo 18 y 20 lo aplican.
- **Móvil:** 8 páginas se desbordaban a 360 px y 117 tenían diagramas con texto ilegible.
- **Evidencia:** cuatro lecciones tenían filas de nivel A sin fuente y 20 citaban fuentes que no declaraban.
- **Ejercicios:** 108 lecciones no tenían pistas y faltaban preguntas frecuentes en las 158.
- **Documentación:** el módulo 20 y varias plantillas figuraban como planificados.

## Mejoras recomendadas

1. Escribir preguntas propias para el examen final: sus 42 preguntas proceden de otros exámenes. Los de bloque también reutilizan algunas.
2. Añadir un segundo caso resuelto en las lecciones más concisas (ver «Contenidos insuficientes»).
3. Revisar cada trimestre el módulo 4 y las lecciones 5.9, 5.11, 12.3 a 12.6 y 16.2: describen productos que cambian.
4. Hacer una revisión con lector de pantalla: las pruebas automáticas de accesibilidad detectan solo una parte de los problemas.

## Funcionalidades pendientes

No queda ninguna sección vacía, ningún botón sin función ni ningún módulo sin publicar. El módulo 20 no tiene examen a propósito: se evalúa con la rúbrica.

## Contenidos insuficientes

No hay módulos incompletos. Los módulos 18, 19 y 20 son los más concisos. En esta versión se ha ampliado el desarrollo técnico de 12 lecciones (16.5, 17.6, 18.2, 18.5, 18.6, 19.3, 19.4 y 20.2 a 20.6). Siguen siendo breves, aunque completas, 18.3, 18.4, 18.7, 18.8, 19.2, 19.5, 19.6, 17.3, 8.4 a 8.7 y 20.1.

La duración declarada (119 horas) es una estimación: unas 290.000 palabras, los ejercicios, los simuladores y el proyecto. No se ha medido con alumnos. Es optimista para quien no haga los ejercicios.

## Fuentes pendientes de verificar

Se volvieron a abrir 124 de las 237 fuentes y se compararon con lo que respaldan en el curso. Quedan 113 sin confirmar de nuevo, porque se agotó la cuota de consultas web. La lista completa está en `SOURCES.md`, «Auditoría de fuentes». Las prioritarias son:

- **S117 (Wikidata):** la página no se pudo abrir.
- **S225 (Perplexity):** la documentación está cambiando y la copia abierta ya no muestra los campos que citan 16.2 y 16.5.
- **S126 y S033:** hay una cifra que solo está en el texto completo del artículo, que no se abrió.
- **Productos cambiantes:** S089, S090, S102, S197, S200, S202, S205, S233 y S234.
- **S001 (estudio GEO original):** falta leer entera la sección de limitaciones de los autores.

Las seis fuentes P09, P14, P15, P16, P19 y P20 siguen sin verificar y no se citan.

## Pruebas ejecutadas

- `python3 src/build.py --strict`: 0 avisos, 158 lecciones.
- `python3 tests/check_links.py`: 253 páginas y 62.764 enlaces internos correctos; ningún recurso externo cargado.
- `sh tests/run_all.sh`, sobre el paquete descomprimido y servido como web estática: **1.908 de 1.908 comprobaciones superadas** (carga, `noindex`, accesibilidad en claro y oscuro, 360 px en todas las páginas, claves de respuesta de todos los bancos, simuladores, buscador, sin almacenamiento, sin peticiones externas y sin errores de consola).
- `node tests/sim_tests.cjs`: 46 de 46 cálculos coinciden con valores obtenidos por otra vía.
- 161 fragmentos de código ejecutados. El de 1.3 necesita un archivo del alumno (`consultas.csv`) y la transcripción interactiva de 2.2 no se contrastó.
- 11 CSV y 1 JSON descargables abiertos y con columnas coherentes.
- Privacidad: sin `localStorage`, `sessionStorage`, cookies, peticiones de red, formularios de envío ni archivos de servidor. La lección 3.2 pesa 195 KB (42 KB comprimida) y el índice de búsqueda, que se carga al abrir el buscador, 818 KB (254 KB comprimido).

## Limitaciones detectadas

- Pruebas solo en Chromium, con móvil emulado. No se ha probado en Safari, Firefox ni en dispositivos reales.
- La web no se ha probado en el servidor de destino, solo en un servidor estático local con el paquete descomprimido.
- Las 46 comprobaciones de cálculo cubren los simuladores numéricos. Los demás se comprobaron con las pruebas funcionales, no con una segunda implementación.
- Las reescrituras de preguntas las hizo la misma auditoría. Una revisión humana por muestreo de cada módulo aportaría una comprobación que aquí no existe.
- Las respuestas abiertas no se corrigen solas: se comparan con un modelo y una rúbrica.
- La cabecera `noindex` de los archivos descargables necesita Apache con `mod_headers`; las páginas HTML llevan su propia etiqueta en cualquier servidor.

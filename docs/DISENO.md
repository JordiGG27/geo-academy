# Sistema de diseño de GEOmez Academy

Idea: la academia es parte de la marca personal de Jordi Gómez, así que usa la identidad de [jordigomez.es](https://jordigomez.es) (consultada el 2026-12-22): fondo blanco, azul marino y turquesa de su logotipo, titulares en Outfit y las líneas verticales finas de su portada. El símbolo parte de la «G» con cursor de ese logotipo, en cinco piezas que representan los cinco bloques (`docs/MARCA.md`). El turquesa se reserva para «aquí estás» y «lo has guardado».

## Color
Definido como variables en `static/assets/css/main.css` (claro y oscuro).

| Variable | Claro | Oscuro | Uso |
|---|---|---|---|
| `--accent` | `#002144` | `#a9cbf0` | Acciones y progreso |
| `--marca` | `#0a9aa0` | `#1fcfcd` | Posición y marcadores; nunca para texto en claro |
| `--enlace` | `#005c75` | `#7fdedd` | Enlaces y aplicación práctica |
| `--text` | `#252525` | `#e8eef5` | Texto |
| `--azul`, `--ev-B` | `#1f5aa6` | `#9cc2f3` | Evidencia |

Ámbar y rojo solo para advertencias y errores. El coral de los enlaces de jordigomez.es no se usa porque aquí se confundiría con los errores. El color nunca es la única señal: siempre hay texto, icono o forma.

## Tipografía
- **Outfit** (peso 500; 400 y 700 en el nombre): marca, títulos, botones y cifras.
- **Inter**: interfaz y tablas.
- **Literata**: texto de las lecciones. El alumno puede cambiarla por Inter y ajustar el tamaño.
- **JetBrains Mono**: código y fórmulas.

## Estructura
Menú lateral con el árbol del curso, barra superior fina, columna de lectura de 44 rem e índice de la lección a la derecha. Por debajo de 1.240 px el índice pasa a un desplegable; por debajo de 960 px el menú se oculta. El modo lectura deja solo el texto.

## Componentes
| Componente | Clase o macro |
|---|---|
| Mapa del curso: un tramo por lección, proporcional a su duración | `u.mapa(blocks, modules)` |
| Botones | `.btn` con `-primary`, `-secondary`, `-peligro`, `-small`; `.icon-btn` |
| Selector segmentado | `.segmentado` |
| Marcador | `u.marcador(clave, nombre, texto)` |
| Avisos breves | `GeoProgreso.aviso(texto, opciones)` |
| Recuadros didácticos | `.callout-*` |
| Barra de progreso, notas y recuentos | atributos `data-barra`, `data-e`, `data-ls`, `data-l` |
| Diploma: una sola descripción para pantalla (SVG), PDF e imagen | `diploma-lienzo.js`, `.dip-hoja` |
| Pieza de un bloque y símbolo como indicador de progreso | `u.pieza(n)`, `u.medidor(blocks, enlaces)`, `.con-pieza` |
| Resultado de una evaluación: nota, tira de aciertos y qué revisar | `.q-nota`, `.q-tira`, `.q-repaso` |
| Lista de diplomas y requisitos | `.dips`, `.dip-falta` |
| Diálogo | `<dialog class="dialogo">` |
| Solo con o sin sesión | `.solo-sesion`, `.solo-invitado` |

## Reglas
- Listas con líneas finas antes que tarjetas; un recuadro de color por pantalla como mucho, aparte de los didácticos.
- Radio de 4 o 6 px. Sombra solo en lo que flota (menús, buscador, avisos).
- Lo más llamativo de cada página es una sola cosa: el símbolo en la portada, el panel azul marino en «Mi aprendizaje», la nota en un resultado, el sello en el diploma.
- Sin degradados, mayúsculas sostenidas, animación decorativa ni emojis. Las transiciones solo acompañan a una acción y se anulan con `prefers-reduced-motion`.
- Todo control mide al menos 24 px, tiene foco visible y funciona con teclado. Contraste mínimo 4,5:1.
- Textos: verbos concretos, el mismo nombre para la misma acción y errores que digan qué hacer.

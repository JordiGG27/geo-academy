# Sistema de diseño de GEO Academy

Idea: la plataforma enseña a ser citado. La marca son unos corchetes de cita con un pasaje subrayado en amarillo, y el amarillo se reserva para «aquí estás» y «lo has guardado».

## Color
Definido como variables en `static/assets/css/main.css` (claro y oscuro). Verde pino (`--accent`) para acciones y progreso; amarillo rotulador (`--marca`) para posición y marcadores; azul (`--azul`, `--ev-B`) para evidencia y ejemplos; ámbar y rojo solo para advertencias y errores. El color nunca es la única señal: siempre hay texto, icono o forma.

## Tipografía
- **Schibsted Grotesk**: interfaz, títulos y tablas.
- **Literata**: texto de las lecciones. El alumno puede cambiarla por la de palo seco y ajustar el tamaño.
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
| Solo con o sin sesión | `.solo-sesion`, `.solo-invitado` |

## Reglas
- Listas con líneas finas antes que tarjetas; un recuadro de color por pantalla como mucho, aparte de los didácticos.
- Radio de 4 o 6 px. Sombra solo en lo que flota (menús, buscador, avisos).
- Sin degradados, mayúsculas sostenidas, animación decorativa ni emojis. Las transiciones solo acompañan a una acción y se anulan con `prefers-reduced-motion`.
- Todo control mide al menos 24 px, tiene foco visible y funciona con teclado. Contraste mínimo 4,5:1.
- Textos: verbos concretos, el mismo nombre para la misma acción y errores que digan qué hacer.

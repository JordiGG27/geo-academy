# Marca GEOmez Academy

| | |
|---|---|
| Marca | GEOmez Academy |
| Descriptor | Formación avanzada en Generative Engine Optimization |
| Autoría | Creado por Jordi Gómez |
| Web | https://geo.jordigomez.es |
| Marca matriz | https://jordigomez.es (siempre así, sin parámetros de seguimiento) |

## La idea
El símbolo es la «G» con cursor del logotipo de Jordi Gómez, reconstruida con **cinco piezas: una por bloque del programa**. Cuatro forman el anillo. La quinta, la aplicación profesional, es el cursor, y su borde superior es el travesaño de la letra.

No es solo una firma, también se usa:
- **Orientación:** junto al título de un bloque se destaca su pieza (`u.pieza(n)`).
- **Progreso:** en la portada y en «Mi aprendizaje» cada pieza se rellena con las lecciones completadas (`u.medidor(blocks)`).
- **Sello de los diplomas:** alrededor del símbolo hay un trazo por lección, tan largo como su duración y agrupado por bloques. En el diploma de un bloque se destaca su grupo.

En el nombre, **GEO** va en negrita y «mez Academy» en peso normal: se lee la disciplina y el apellido.

## Archivos
`static/assets/marca/` (publicados en `assets/marca/`), todos en SVG con el texto convertido en trazados:

| Versión | Uso |
|---|---|
| `geomez-academy-horizontal` | Principal |
| `geomez-academy-compacto` | Espacios estrechos o cuadrados |
| `geomez-academy-isotipo` | Símbolo solo: avatar, icono, sello |

Cada una existe en color para fondo claro, `-oscuro` (para fondo oscuro), `-negro` y `-blanco`. El favicon es `assets/images/favicon.svg`; el icono para iPhone, `icono-180.png`; la imagen al compartir la web, `geomez-academy-social.png`.

## Color
| Nombre | Valor | Uso en la marca |
|---|---|---|
| Azul marino | `#002144` | Anillo, texto y fondos |
| Turquesa | `#12b5b5` | Cursor sobre claro |
| Turquesa claro | `#1fcfcd` | Cursor sobre oscuro |

## Normas
- Margen libre alrededor: el grosor del anillo como mínimo. Tamaño mínimo: 16 px el símbolo, 110 px de ancho la versión horizontal.
- El cursor es la única pieza turquesa. No girar, no rellenar el anillo, no añadir degradados, sombras ni contornos.
- Escribir siempre «GEOmez Academy», con GEO en mayúsculas. En texto corrido, sin negrita.

## Regenerar
```bash
python3 src/devtools/marca.py                                    # SVG, favicon, símbolo de las plantillas y datos del diploma
node src/devtools/imagenes_marca.mjs <node_modules> [carpeta]    # PNG; con carpeta, exporta también todos los logotipos
```
La fuente Outfit (OFL) está en `src/devtools/fuentes/`.

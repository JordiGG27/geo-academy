# GEOmez Academy: instrucciones de publicación

Versión del paquete: **2.2.0** (2026-12-22).

El curso son archivos estáticos que se copian al directorio público del subdominio. Las cuentas de alumno usan un archivo PHP incluido (`api/index.php`) y una base de datos MySQL del mismo alojamiento. No hay servicios externos ni nada que pagar aparte.

## Estado del contenido

- Publicado y completo: los 20 módulos (158 lecciones, unas 119 horas), cada lección con sus 26 secciones, ejercicios y preguntas de evaluación; examen de cada uno de los módulos 1 a 19 (el 20 se evalúa con la rúbrica del proyecto final); evaluación inicial; evaluaciones acumulativas de los Bloques 1 a 4; examen final (42 preguntas, 2 horas); 36 simuladores; 18 componentes interactivos; glosario (187 términos); biblioteca (237 fuentes con fecha de consulta); 17 plantillas descargables (CSV, Markdown y JSON); proyecto final con solución orientativa y rúbrica interactiva.
- No queda ninguna sección «en preparación».
- La web lleva `noindex`: los buscadores no la mostrarán hasta que lo quites (paso 11).
- Las fichas de plataformas del módulo 4 y las lecciones 5.9 y 5.11 describen servicios que cambian a menudo: llevan fecha de consulta y conviene revisarlas cada trimestre.

## Contenido del paquete

```
index.html        página de inicio (debe quedar en la raíz del subdominio)
.htaccess         cabecera noindex para archivos no HTML (solo servidores Apache)
robots.txt        permite el rastreo (necesario para que los buscadores lean el noindex)
assets/           CSS, JavaScript, fuentes, iconos, diagramas y Chart.js (licencias incluidas)
modulos/          módulos y lecciones
evaluaciones/     exámenes
simuladores/      simuladores interactivos
downloads/        plantillas descargables (CSV, Markdown, JSON)
api/              cuentas y progreso (PHP 8.1 o superior con pdo_mysql)
mi-aprendizaje/, diplomas/, cuenta/, sobre-mi/, privacidad/
bloques/, programa/, glosario/, biblioteca/, plantillas/, proyecto-final/, acerca/
README.md         este archivo
```

Ningún archivo carga recursos de otros dominios. No hay analítica ni publicidad. La única cookie propia es la de sesión; la red de Hostinger puede añadir `hcdn`, técnica y de sesión, cuando comprueba que la visita no es automática.

## 1. Crear el subdominio geo.jordigomez.es

En el panel de tu alojamiento (hPanel, cPanel, Plesk u otro), entra en **Dominios › Subdominios** y crea `geo` para `jordigomez.es`. El panel asigna un directorio, normalmente `public_html/geo` o `domains/jordigomez.es/public_html/geo`. Anota cuál es.

Si el DNS de jordigomez.es no lo gestiona el alojamiento, crea en tu proveedor de DNS un registro `A` (o `CNAME`) para `geo` que apunte al servidor del alojamiento. La propagación puede tardar desde minutos hasta unas horas.

## 2. Configurar el certificado HTTPS

En el panel, busca **SSL** o **Seguridad › SSL** y activa el certificado gratuito (Let's Encrypt) para `geo.jordigomez.es`. Activa también la redirección forzada de HTTP a HTTPS si el panel lo ofrece. El certificado puede tardar unos minutos en emitirse después de que el subdominio resuelva.

## 3. Acceder al directorio público del subdominio

Abre el **Administrador de archivos** del panel (o conéctate por SFTP) y entra en el directorio del paso 1. Si contiene un `index.html` o `default.php` de ejemplo del alojamiento, bórralo.

## 4. Subir el archivo ZIP

Sube `geo-academy.zip` a ese directorio con el botón **Subir** del administrador de archivos.

## 5. Descomprimirlo

Selecciona `geo-academy.zip` y elige **Extraer** o **Descomprimir** en ese mismo directorio. Después borra el ZIP del servidor.

Si tu administrador de archivos no descomprime, descomprime el ZIP en tu ordenador y sube el contenido por SFTP (FileZilla, por ejemplo). Asegúrate de subir también `.htaccess`, que es un archivo oculto.

## 6. Comprobar que index.html está en la raíz

Dentro del directorio del subdominio deben verse directamente `index.html`, `assets/`, `modulos/` y el resto de carpetas. Si ves una carpeta intermedia (por ejemplo `geo-academy/index.html`), mueve su contenido un nivel arriba y borra la carpeta vacía.

## 6 bis. Activar las cuentas (solo la primera vez)

1. En hPanel, **Bases de datos › Gestión**, crea una base de datos nueva para `geo.jordigomez.es` con su usuario y una contraseña larga. No uses la de ninguna otra web.
2. Copia `geo-config.ejemplo.php` (incluido en este paquete) como `geo-config.php`, rellena los datos y pon en `secreto` 64 caracteres aleatorios.
3. Súbelo a `domains/geo.jordigomez.es/geo-config.php`: **la carpeta que contiene `public_html`, no dentro**.
4. Abre la web y crea una cuenta: las tablas se crean solas.

Si falta el archivo, el curso funciona igual y la página de cuenta avisa de que no está disponible.

## 7. Acceder a la plataforma

Abre https://geo.jordigomez.es en el navegador. Si ves una versión antigua, recarga sin caché (Ctrl+F5 o Cmd+Shift+R).

## 8. Comprobar las funcionalidades principales

- **Inicio y menú**: el menú lateral muestra los 5 bloques, los 20 módulos y sus lecciones.
- **Tema**: el botón de tema cambia entre claro y oscuro y se recuerda.
- **Buscador**: busca «BM25» y abre un resultado.
- **Lección**: abre la 5.2; comprueba el índice lateral, el glosario emergente al pasar el ratón por un término, el botón «Copiar» de un bloque de código y el simulador de robots.txt.
- **Evaluación**: responde un examen (por ejemplo, Evaluaciones › Módulo 5), pulsa «Ver resultado» y luego «Repetir».
- **Profundizar con IA**: genera un prompt y cópialo (no llama a ninguna API).
- **Glosario y Biblioteca**: filtra por texto.
- **Plantillas**: descarga un CSV desde Plantillas y ábrelo en una hoja de cálculo (separador «;»).
- **Proyecto final**: abre la lección 20.7 y prueba la rúbrica interactiva («Cargar ejemplo» debe dar 75/100).
- **Examen final**: Evaluaciones › Examen final.
- **Móvil**: abre la web en el teléfono y comprueba el menú.
- **Cuenta**: crea una, marca una lección como completada, entra desde otro dispositivo y comprueba que aparece en «Mi aprendizaje». Prueba «He olvidado mi contraseña».
- **Diplomas**: con sesión iniciada, la página muestra los requisitos de cada uno. En Diplomas › Verificar, un identificador inventado debe dar error. Las notas de exámenes anteriores a la 2.2.0 no cuentan para un diploma: hay que repetir ese examen.
- **Consola del navegador** (F12): no debe haber errores.

## 9. Actualizar los contenidos posteriormente

Cada versión nueva se entrega como un ZIP completo. Para actualizar:

1. Haz una copia de seguridad (paso 10).
2. Sobrescribe el contenido del directorio del subdominio. No toques `geo-config.php` ni la base de datos: ahí está el progreso de los alumnos.
3. Sube y descomprime el ZIP nuevo como en los pasos 4 a 6.

Los archivos son generados: no los edites a mano en el servidor, porque la siguiente versión los sobrescribirá. Los cambios de contenido se hacen en el repositorio del proyecto (`src/content/`, `data/`) y se regenera el paquete.

## 10. Copia de seguridad

En el administrador de archivos, selecciona todo el contenido del directorio del subdominio y elige **Comprimir** para crear un ZIP con la fecha en el nombre; descárgalo. Guarda también cada `geo-academy.zip` recibido. Exporta también la base de datos desde phpMyAdmin y guarda una copia de `geo-config.php`: contienen las cuentas y el progreso.

## 11. Eliminar la directiva noindex

Mantén `noindex` hasta que hayas revisado la web publicada. Cuando quieras que aparezca en buscadores, hay dos formas:

**Recomendada:** cambia `"noindex": true` por `"noindex": false` en `data/site.json` del repositorio, regenera el paquete (`python3 src/build.py`) y súbelo. El generador quita la etiqueta de todas las páginas y la cabecera `noindex` del `.htaccess`.

**Manual, sobre los archivos publicados:**

1. En `.htaccess`, borra la línea `Header set X-Robots-Tag`.
2. En las 260 páginas `.html`, elimina esta línea exacta con una herramienta de «buscar y reemplazar en archivos» (VS Code, Notepad++ o similar) antes de subirlas:
   ```html
   <meta name="robots" content="noindex, nofollow">
   ```
3. Deja `robots.txt` como está (permite el rastreo).
4. Comprueba en https://geo.jordigomez.es que el código fuente de la página ya no contiene `noindex` y, si quieres, da de alta la propiedad en Google Search Console y Bing Webmaster Tools.

Ten en cuenta que la siguiente versión generada con `"noindex": true` volverá a incluir la etiqueta.

## Limitaciones conocidas

- Las cuentas no funcionan abriendo los archivos en local ni en un alojamiento sin PHP y MySQL.
- El alojamiento permite enviar 100 correos al día entre todas las webs de la cuenta; la recuperación de contraseñas se limita a 40.
- Abierta en local con doble clic (`file://`), la web funciona, pero el navegador bloquea las fuentes web y usa la tipografía del sistema. En el servidor se ven bien.
- Probada con pruebas automáticas en Chrome (escritorio y emulación móvil, accesibilidad con axe-core). No se ha probado en Safari, Firefox ni en dispositivos iOS o Android reales.
- Las descargas de los simuladores (CSV, Markdown) se generan en el navegador; algunos navegadores móviles antiguos pueden no admitirlas.
- El tamaño del paquete descomprimido es de unos 33 MB.
- Las respuestas de los exámenes abiertos no se corrigen automáticamente: se comparan con la respuesta modelo y la rúbrica.
- El PDF del diploma se crea en el navegador. Si el nombre usa letras que la tipografía no incluye (por ejemplo, cirílico), se ofrece la impresión del navegador.
- La cabecera noindex de `.htaccess` solo funciona en Apache con `mod_headers`. En Nginx o LiteSpeed sin soporte de `.htaccess`, las páginas HTML siguen teniendo su etiqueta `noindex`; solo los archivos no HTML quedan sin cabecera.

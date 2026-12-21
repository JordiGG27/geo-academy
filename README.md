# GEO Academy

Plataforma educativa estática sobre Generative Engine Optimization. Destino: https://geo.jordigomez.es

## Estado
En diseño. La plataforma todavía no está desarrollada; este directorio contiene la documentación del proyecto y el programa formativo.

## Publicación (previsto)
La versión final será un conjunto de archivos estáticos que se copian al directorio público del subdominio. No requerirá instalar dependencias ni ejecutar comandos en el servidor. Las instrucciones detalladas se añadirán cuando exista la primera versión funcional.

## Regenerar la documentación del programa
Requiere Python 3 solo en el entorno de desarrollo:

```bash
python3 scripts/gen.py .   # genera data/curriculum.json y tablas auxiliares _gen_*.md
```

Después se ensamblan `GEO_CURRICULUM.md` (cabecera + tablas + detalle + cola) y la tabla de `CONTENT_STATUS.md`. Edita `scripts/curriculum_data.py` para cambiar lecciones u horas.

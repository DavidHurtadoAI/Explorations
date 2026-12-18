# Añadir una obra a Explorations

El museo y el README usan el mismo inventario, [coleccion.json](./coleccion.json). El museo lo lee directamente. El README se genera con [actualizar.cjs](./actualizar.cjs).

## Prompt corto

> Incorpora **[archivo o página]** al museo de DavidHurtadoAI/Explorations siguiendo `catalogo/ACTUALIZAR.md`. Actualiza la ficha, las fechas, la miniatura y el README. Comprueba el museo en escritorio y móvil. Publica los cambios en GitHub y pásame los enlaces verificados.

## Prompt completo para copiar

```text
Actualiza https://github.com/DavidHurtadoAI/Explorations con [ARCHIVOS O URL DE LAS OBRAS]. Sigue catalogo/ACTUALIZAR.md y revisa primero la versión más reciente de main. Conserva las URL públicas, las obras existentes y los cambios ajenos.

1. Abre cada página y prueba su interacción principal. Distingue las obras nuevas, las revisiones y los archivos auxiliares. Si hay una edición HTML y el Markdown que la acompaña, crea una sola ficha y enlaza la fuente. Usa únicamente contenido destinado a publicación.

2. En catalogo/coleccion.json, reutiliza el identificador de cada obra existente. Para una nueva, elige el siguiente pNN libre y permanente. Escribe en español un título reconocible, una frase concreta sobre lo que se puede hacer y palabras clave útiles para buscarla. Elige un tema y un formato existentes si encajan. Mantén la selección editorial salvo indicación expresa.

3. Consulta el historial completo del archivo, incluidos cambios de nombre. Usa fechas de Madrid en formato AAAA-MM-DD. Guarda la primera publicación en alta y el último cambio de la obra en revision. Para un estreno, ambas coinciden con la publicación. Nunca actualices alta por una corrección. No cambies revision por retoques del catálogo. Si no puedes verificar una fecha histórica, dilo y evita inventarla.

4. Genera solo las miniaturas nuevas o que necesiten renovación. Captura la página real en un estado representativo, con su contenido cargado. Comprueba visualmente el WebP y la ausencia de datos privados, avisos, pantallas vacías o errores. Ajusta la interacción o la espera si hace falta.

5. Ejecuta node catalogo/actualizar.cjs y node catalogo/actualizar.cjs --check. Verifica los enlaces, las fechas y los recuentos en el README. Prueba en el museo Novedades, Por temática, Por formato, búsqueda, filtros, vista previa y apertura de la obra en móvil y escritorio. Respeta las preferencias de movimiento reducido.

6. Revisa los cambios, publica únicamente lo necesario en el repositorio y comprueba el despliegue de GitHub Pages. Verifica el README, la ficha y la URL pública final. Devuelve los enlaces, qué se ha añadido o revisado, la fecha de cada obra y cualquier comprobación que haya quedado pendiente.
```

## Actualización local

Usa Node.js 20 o posterior desde la raíz del repositorio. El índice y su validación solo necesitan Node.js.

```sh
node catalogo/actualizar.cjs
node catalogo/actualizar.cjs --check
```

Para capturar miniaturas se necesitan Playwright, Chromium y Sharp. Si faltan, instálalos en el entorno de trabajo, sin subir las dependencias al repositorio.

```sh
npm install --no-save --package-lock=false playwright sharp
npx playwright install chromium
node catalogo/actualizar.cjs --capturar pendientes
node catalogo/actualizar.cjs --check
```

Usa `--capturar p46,p27` para renovar solo esos identificadores. Si prefieres usar Chrome instalado, define la variable de entorno `CANAL` con el valor `chrome`. Para probar el museo, sirve la raíz por HTTP, por ejemplo con `python -m http.server 8000 --bind 127.0.0.1`, y abre [el sitio local](http://127.0.0.1:8000/). La portada necesita cargar el JSON por HTTP.

## Criterios de edición

- Cada obra tiene `id`, `archivo`, `titulo`, `descripcion`, `tema`, `formato`, `alta`, `revision` y `claves`. El archivo debe existir en la raíz y conservar sus mayúsculas y tildes. El campo opcional `fuente` enlaza el original en Markdown.
- Consulta el historial con `git log --follow --format=%aI -- "archivo.html"` y comprueba la primera incorporación al repositorio. En caso de importaciones o cambios de nombre, contrasta las fechas con el historial de GitHub. Si varias altas coinciden en el día, su orden en el JSON decide el desempate.
- Cada miniatura se guarda en `catalogo/<id>.webp` a 960 × 540. La captura admite `ancho` en píxeles, `pulsar` como selector CSS, `tecla`, `clics` como pares de coordenadas y `espera` en milisegundos. Puedes aportar una captura manual equivalente si la obra necesita un entorno especial. Las páginas Markdown se capturan desde su HTML publicado en Pages.
- Guarda los archivos de apoyo en subcarpetas. Los HTML de la raíz, salvo `index.html`, deben tener ficha. Los ZIP y otros recursos adjuntos se mantienen fuera del recuento.
- Los enlaces de las fichas y los favoritos locales dependen de los identificadores. Evita reutilizarlos. Para añadir un tema o formato, comprueba los grupos en pantallas estrechas.

[Volver al repositorio](../README.md) · [Abrir el museo](https://davidhurtadoai.github.io/Explorations/)

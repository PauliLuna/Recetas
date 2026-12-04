# La mesa — recetario personal

MVP estático hecho con HTML, CSS y JavaScript vanilla. No necesita instalar dependencias ni ejecutar un servidor.

## Archivos

- `index.html`: estructura, pantallas y formulario.
- `css/styles.css`: estilos responsive y accesibilidad visual.
- `js/recipes-data.js`: recetas de ejemplo para editar o ampliar.
- `js/app.js`: renderizado, detalle, formulario y persistencia.

## Probar en tu computadora

Abrí `index.html` en el navegador. Las recetas nuevas se guardan en el `localStorage` de ese navegador.

## Publicar con GitHub Pages

1. Creá un repositorio en GitHub y subí estos archivos respetando las carpetas.
2. En el repositorio, entrá a **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**.
4. Seleccioná la rama `main` y la carpeta `/ (root)`, y guardá.
5. GitHub mostrará la dirección pública del sitio en esa misma sección. Puede tardar unos minutos en activarse.

Pages publica la misma app en cualquier dispositivo, pero `localStorage` es propio de cada navegador y dispositivo. Las recetas que agregues no se sincronizan entre ellos; para eso, más adelante habría que sumar una API o base de datos. Las recetas de ejemplo sí aparecen para todos.

## Extensiones previstas

En `js/app.js` hay comentarios donde sumar el escalado de ingredientes y el filtrado/búsqueda. La lectura y escritura de `localStorage` está aislada para facilitar el reemplazo por un backend cuando haga falta.

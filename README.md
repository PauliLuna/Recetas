# La mesa — recetario personal

MVP estático hecho con HTML, CSS y JavaScript vanilla. No necesita instalar dependencias; requiere conexión a internet para cargar Supabase.

## Archivos

- `index.html`: estructura, pantallas y formulario.
- `css/styles.css`: estilos responsive y accesibilidad visual.
- `js/recipes-data.js`: recetas de ejemplo para editar o ampliar.
- `js/app.js`: inicio de sesión, consulta/guardado en Supabase, renderizado, detalle y formulario.
- `js/supabase-client.js`: conexión con el proyecto Supabase.

## Probar en tu computadora

La app consulta y guarda las recetas en Supabase. Necesitás crear la tabla `recipes` con el esquema y las políticas RLS de la guía anterior, además de tener un usuario creado en Authentication. Para probarla, serví esta carpeta desde una URL local (por ejemplo, con la extensión Live Server de VS Code) y agregá esa dirección en **Authentication → URL Configuration**.

Las recetas que se habían guardado anteriormente en `localStorage` no se importan automáticamente a Supabase.

## Publicar con GitHub Pages

1. Creá un repositorio en GitHub y subí estos archivos respetando las carpetas.
2. En el repositorio, entrá a **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**.
4. Seleccioná la rama `main` y la carpeta `/ (root)`, y guardá.
5. GitHub mostrará la dirección pública del sitio en esa misma sección. Puede tardar unos minutos en activarse.

Pages publica la app en cualquier dispositivo. Las recetas guardadas en Supabase se sincronizan cuando iniciás sesión; las recetas de ejemplo de `js/recipes-data.js` aparecen para todas las personas.

## Extensiones previstas

En `js/app.js` hay comentarios donde sumar el escalado de ingredientes y el filtrado/búsqueda. La conexión de Supabase está en `js/supabase-client.js`.

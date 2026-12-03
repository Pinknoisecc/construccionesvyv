# Formato del código

Los archivos propios del proyecto están formateados con una indentación de 2 espacios y un ancho recomendado de 100 caracteres.

## Archivos formateados

- Todos los archivos HTML del sitio.
- `assets/css/style.css`.
- `assets/js/script.js`.

Los archivos minificados de terceros ubicados en `assets/vendor/` se mantienen sin cambios.

## Formatear nuevamente desde la terminal

Desde la carpeta raíz del proyecto puedes ejecutar:

```bash
npx prettier --write "*.html" "assets/css/style.css" "assets/js/script.js"
```

Prettier utilizará automáticamente `.prettierrc.json` y respetará `.prettierignore`.

## Visual Studio Code

Puedes instalar la extensión **Prettier - Code formatter** y activar **Format on Save**. El archivo `.editorconfig` también ayuda a mantener la indentación y los saltos de línea consistentes.

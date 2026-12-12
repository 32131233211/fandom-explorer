# Fandom Explorer

Prototipo académico independiente para Diseño de Interfaces — UNIMINUTO, semana 8. Inspirado en problemas de exploración y navegación identificados en la evaluación heurística de Fandom. No afiliado a Fandom; las 12 publicaciones son ficticias y no hay integración con sus servidores.

## Ejecutar

Abre `public/index.html` en Chrome o Edge. No requiere npm ni dependencias externas. Para un origen HTTP local, desde la raíz ejecuta `python -m http.server 8000 --directory public` y visita `http://localhost:8000` (requiere Python). Se recomienda HTTP para comprobar persistencia de datos.

## Estructura

- `public/index.html`: estructura semántica, controles y vistas.
- `public/css/styles.css`: diseño visual, adaptación a pantalla y temas.
- `public/js/data.js`: catálogo de demostración.
- `public/js/app.js`: filtros, ordenamiento, eventos, detalle, guardados, menú, ayuda y tema.
- `docs/`: prototipo editable, imagen, código PlantUML, matriz heurística y pruebas.
- `netlify.toml`: publicación de `public/` sin compilación.

## Despliegue

Crea un repositorio vacío en GitHub, sube el contenido de esta carpeta y conecta el repositorio a Netlify. Selecciona rama `main`, deja el comando de compilación vacío y usa `public` como directorio de publicación. El archivo netlify.toml fija el directorio. Comprueba el enlace público desde otro navegador.

## Alcance y verificación

Ver `docs/heuristicas.md` y `docs/pruebas.md`. Las pruebas automatizadas verifican comportamiento, no satisfacción real ni conformidad integral con WCAG. Los favoritos y el tema usan localStorage si está disponible; de lo contrario, funcionan durante la sesión. La persistencia entre recargas debe verificarse en el sitio desplegado.

## Referencias

- Nielsen, J. (1994). *10 usability heuristics for user interface design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/
- International Organization for Standardization. (2018). *ISO 9241-11:2018*. https://www.iso.org/standard/63500.html
- World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/2023/REC-WCAG22-20231005/

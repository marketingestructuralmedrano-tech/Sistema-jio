ESTRUCTURAL V25 — PAQUETE INICIAL PARA GITHUB + NETLIFY

CONTENIDO QUE DEBES SUBIR AL REPOSITORIO (la carpeta completa por dentro):
- public/index.html
- netlify/functions/pagos.mjs
- netlify.toml
- README_DEPLOY_NETLIFY.txt

CONSERVACIÓN DEL SISTEMA
- public/index.html es una copia byte por byte del HTML original recibido.
- No se cambiaron formatos, campos, colores, cálculos, botones ni textos del HTML.
- No se conectó Google Drive.
- No se modificaron los archivos de Google Apps Script ni Google Sheets.
- El servidor Python original no se incluye en el despliegue web.

FUNCIONES Y LÍMITES
- Se configura /api/pagos mediante una Netlify Function que consulta el Apps Script de pagos existente.
- El HTML incluye modo de trabajo con selector de carpetas del navegador (showDirectoryPicker) cuando no está disponible el servidor local.
  Cada computadora/navegador deberá autorizar sus carpetas. Los archivos permanecen en esa computadora.
- Las rutas del servidor local /api/save, /api/list, /api/file, /api/folder, /api/folders,
  /api/buscar, /api/abrircarpeta, /api/apagar, /api/cerrar y /api/ping no se han migrado como funciones de Netlify.
  El modo navegador puede guardar y buscar dentro de carpetas autorizadas, pero no equivale a un servidor central compartido.
- Por lo anterior, este paquete no debe considerarse una migración completa del servidor Python.

SUBIR A GITHUB
1. Crea un repositorio privado llamado ESTRUCTURAL_V25_PILOTO.
2. Descomprime este ZIP en tu computadora.
3. Abre la carpeta ESTRUCTURAL_V25_NETLIFY.
4. En GitHub, dentro del repositorio, pulsa Add file > Upload files.
5. Arrastra los elementos que están DENTRO de ESTRUCTURAL_V25_NETLIFY:
   public, netlify, netlify.toml y README_DEPLOY_NETLIFY.txt.
   No subas el ZIP como un único archivo.
6. Pulsa Commit changes.

CONECTAR CON NETLIFY
Después de que los archivos estén en GitHub, en Netlify selecciona Add new site > Import an existing project,
elige GitHub y selecciona ESTRUCTURAL_V25_PILOTO. Netlify detecta netlify.toml.
No establezcas un comando de build; el directorio publicado es public.

PRUEBAS OBLIGATORIAS ANTES DE USAR CON INFORMACIÓN REAL
- Abrir la página publicada.
- Probar una consulta de pagos con una COT de prueba.
- Autorizar una carpeta de prueba en Chrome o Edge.
- Guardar y localizar un archivo de prueba.
Este paquete fue revisado estáticamente; todavía no se ha publicado ni se han ejecutado pruebas reales en Netlify.

CORRECCIÓN V25.1 — CONSULTA PAGOS
- Si /api/pagos no responde JSON (función no desplegada, tiempo agotado de Netlify o servidor local),
  el HTML consulta directamente el Apps Script de pagos (JSONP) como respaldo.
- Solo se modificó la función cpJsonp en public/index.html.

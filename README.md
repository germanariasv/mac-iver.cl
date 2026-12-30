# mac-iver.cl

Sitio web de Mac-Iver SpA. Es una sola página estática: HTML, CSS y JavaScript, sin dependencias ni paso de compilación.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Textos, datos de contacto y formulario |
| `css/estilos.css` | Diseño; los colores están en `:root` |
| `js/sitio.js` | Menú móvil, reproducción de videos y acceso a emergencias |
| `assets/video/` | Animaciones 3D originales en bucle (H.264, sin audio) |
| `assets/img/` | Primer cuadro de cada video, ícono e imagen para compartir |
| `assets/fonts/` | Tipografía Geist (licencia OFL) |

## Ver el sitio en tu equipo

```bash
python -m http.server 8000
```

Luego abre <http://localhost:8000>.

## Publicar

Sube `index.html`, `css/`, `js/` y `assets/` a la carpeta pública del hosting. Respalda antes los archivos actuales.

## Formulario

Los mensajes se envían con [FormSubmit](https://formsubmit.co) a `contacto@mac-iver.cl`. Después de publicar, envía una consulta de prueba y confirma que llega.

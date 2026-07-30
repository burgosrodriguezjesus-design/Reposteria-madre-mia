# Panel de administración (preparado para más adelante)

La primera versión de la web no incluye panel: el contenido se edita en los
archivos JSON de `content/`. La arquitectura está pensada para que añadirlo
después **no obligue a rehacer nada**.

## Por qué ya está preparado

1. **El contenido está separado del diseño.** Nada de lo que la tienda necesita
   cambiar (productos, precios, fotos, horarios, teléfono, dirección, textos,
   reseñas, FAQ) está escrito dentro del HTML: todo vive en `content/*.json`.
2. **Un único punto de entrada.** `build.js` lee esos JSON y genera `dist/`.
   Cualquier proceso que modifique un JSON y vuelva a ejecutar el build
   actualiza la web entera.
3. **Las imágenes se resuelven solas.** `src/lib/images.js` busca el archivo en
   `src/assets/img/`; si no existe genera una imagen provisional. Un panel que
   suba fotos solo tiene que dejar el archivo en la carpeta correcta.
4. **El formulario ya viaja como JSON.** Los campos del encargo tienen nombres
   estables (`nombre`, `telefono`, `fecha`, `celebracion`, `personas`,
   `tipoTarta`, `sabor`, `relleno`, `diseno`, `textoTarta`, `presupuesto`,
   `adicional`, `referencia`), listos para guardarse en una base de datos.

## Qué debería permitir el panel

| Función | Archivo que toca |
| --- | --- |
| Añadir / editar / eliminar productos | `content/productos.json` → `productos[]` |
| Cambiar precios | `productos[].precio` (`null` = «Precio bajo consulta») |
| Ocultar un producto sin borrarlo | `productos[].visible` |
| Subir fotografías | `src/assets/img/**` + la ruta en el JSON |
| Modificar horario | `content/site.json` → `horario` |
| Modificar teléfono / WhatsApp / email | `content/site.json` → `contacto` |
| Modificar dirección y mapa | `content/site.json` → `contacto` y `mapa` |
| Editar textos, FAQ y reseñas | `content/faq.json`, `content/resenas.json`, ... |
| Gestionar solicitudes de tarta | nueva tabla/colección (ver más abajo) |

## Tres caminos posibles

### A. CMS de archivos (el más rápido y sin servidor)

Añadir [Decap CMS](https://decapcms.org) (antes Netlify CMS), Sveltia CMS o
Pages CMS. Son paneles que editan los JSON del repositorio a través de Git:

- La tienda entra en `/admin`, edita productos y sube fotos desde el navegador.
- Al guardar, se hace un commit y el hosting (Netlify, Vercel, Cloudflare Pages)
  ejecuta `npm run build` y publica.
- Coste: 0 €. No hay servidor ni base de datos que mantener.
- Configuración: un `admin/config.yml` describiendo los campos de `content/*.json`,
  que ya tienen exactamente la forma que necesita el CMS.

**Es la opción recomendada** para una pastelería: sin mantenimiento y sin
riesgo de que se caiga nada.

### B. Panel propio con API

Si se quiere gestionar también las solicitudes de tarta desde el mismo sitio:

```
/api/productos      GET, POST, PUT, DELETE   -> content/productos.json o BD
/api/site           GET, PUT                 -> content/site.json
/api/imagenes       POST                     -> src/assets/img/
/api/solicitudes    GET, PATCH               -> solicitudes de encargo
POST /api/build                              -> ejecuta build.js
```

Con Node + SQLite (o Supabase / Firebase) es suficiente. El front de la web
no cambia: sigue siendo estático y rápido.

### C. Solo para los encargos

Si la tienda solo necesita ver las solicitudes ordenadas, basta con configurar
`formularioEncargo.endpoint` con un servicio de formularios (Formspree,
Web3Forms) o un webhook propio, y dejar el contenido en los JSON.

## Gestión de solicitudes de tarta

Estructura sugerida para cada solicitud:

```json
{
  "id": "2026-0187",
  "recibida": "2026-07-30T10:12:00Z",
  "estado": "pendiente",
  "cliente": { "nombre": "", "telefono": "", "email": "" },
  "encargo": {
    "fecha": "", "celebracion": "", "personas": 0,
    "tipoTarta": "", "sabor": "", "relleno": "",
    "diseno": "", "textoTarta": "", "presupuesto": "", "adicional": ""
  },
  "referencia": "url-de-la-imagen",
  "presupuestoConfirmado": null,
  "notas": ""
}
```

Estados propuestos: `pendiente` → `presupuestada` → `confirmada` → `entregada`
(o `descartada`). Importante mantener la promesa de la web: **una solicitud no
es una reserva** hasta que la tienda la confirma.

## Reglas a respetar si se añade el panel

- No mover el contenido dentro del HTML: rompería el panel y el SEO.
- Mantener los nombres de las claves de los JSON (las plantillas los usan).
- Toda imagen subida debe redimensionarse (máx. 1600 px) y comprimirse.
- El panel debe estar protegido con contraseña y sobre HTTPS.
- Si se añade analítica o cualquier cookie nueva, actualizar
  `src/templates/legales.js` y el aviso de cookies.

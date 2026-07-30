# Web de la pastelería

Web profesional para una **pastelería física**: catálogo de productos, tartas
personalizadas, formulario de encargo, contacto rápido, ubicación y galería.

No es una tienda online: no hay carrito ni pagos. Todo está orientado a que el
cliente **encuentre la tienda, vea lo que hacéis y encargue su tarta** en menos
de 30 segundos.

---

## 1. Lo primero: poner los datos que faltan

Ya están cargados los datos **reales** que aparecen en el Instagram
[@reposteriamadremia](https://www.instagram.com/reposteriamadremia): nombre
(*Repostería Madre Mía*), eslogan (*El detalle convertido en dulce*),
ubicación (Mercado de Bailén, Plaza de Bailén 8, Málaga) y horario (martes a
sábado, 10:00–16:00). También se han incorporado como productos destacados
los que se ven en sus publicaciones: los brioches de chocolate y vainilla, el
croissant relleno de chocolate y almendra, y la Carrot Cake.

Lo que Instagram **no muestra** y sigue en `content/site.json` como
marcador de posición (`[CORCHETES]`) es:

| Dato | Dónde | Ejemplo |
| --- | --- | --- |
| Teléfono visible | `contacto.telefono` | `955 12 34 56` |
| Teléfono para llamar | `contacto.telefonoLink` | `+34955123456` |
| WhatsApp visible | `contacto.whatsapp` | `600 12 34 56` |
| WhatsApp para el enlace | `contacto.whatsappLink` | `34600123456` (sin `+` ni espacios) |
| Email | `contacto.email` | `hola@reposteriamadremia.com` |
| Dominio | `seo.dominio` | `https://www.reposteriamadremia.com` |
| Datos fiscales | `legal.*` | necesarios para el aviso legal |
| Año de fundación | `negocio.anioFundacion` | opcional, para "Sobre nosotros" |

> ⚠️ Los precios, las reseñas y el resto del catálogo (tartas de boda,
> cumpleaños, cupcakes, galletas...) son **ejemplos de catálogo** para que
> tengas la estructura lista: no se han encontrado en el Instagram, así que
> edítalos, complétalos o bórralos con los productos y precios reales.

Después de editar, ejecuta `npm run build` y la web se regenera con los datos nuevos.

### Comprobación rápida

Al compilar, el propio script te avisa de lo que falta:

```
⚠️  Datos pendientes de rellenar en content/site.json: teléfono, whatsapp, ...
📷  37 imágenes provisionales (añade las fotos reales en src/assets/img/)
```

---

## 2. Poner en marcha el proyecto

Requisitos: **Node.js 18 o superior**. No hay dependencias que instalar.

```bash
npm run dev     # servidor local en http://localhost:4321 (se regenera al guardar)
npm run build   # genera la carpeta dist/ lista para publicar
```

La carpeta `dist/` es una web estática: se puede subir tal cual a Netlify,
Vercel, GitHub Pages, Cloudflare Pages o a un hosting clásico por FTP.

---

## 3. Las fotografías

Las fotos van en `src/assets/img/`, organizadas por carpetas:

```
src/assets/img/
├── hero/            tarta-principal.jpg, detalle.jpg   (portada)
├── productos/       una foto por producto
├── personalizadas/  una por tipo de celebración
├── galeria/         las fotos de la galería
└── tienda/          obrador.jpg, equipo.jpg
```

**Mientras no haya foto real, la web muestra una imagen provisional elegante**
generada automáticamente (nunca aparece un hueco roto). En cuanto colocas el
archivo con el nombre indicado en el JSON, se usa la foto de verdad.

Consejos:

- Formato **`.webp`** o `.jpg`; el generador acepta ambos con el mismo nombre.
- Foto cuadrada o vertical, mínimo 1200 px de ancho, menos de 300 KB.
- Luz natural, fondo limpio y el producto centrado.
- Para compartir en redes: `src/assets/img/og-imagen.jpg` (1200 × 630 px).

Consulta `src/assets/img/LEEME.md` para el listado completo de nombres.

---

## 4. Editar el contenido

Todo el contenido está en `content/`, en archivos JSON con instrucciones dentro:

| Archivo | Qué controla |
| --- | --- |
| `site.json` | Datos del negocio, contacto, horario, redes, SEO y legal |
| `productos.json` | Categorías y fichas de producto |
| `personalizadas.json` | Sección de tartas personalizadas y pasos del encargo |
| `formulario.json` | Textos del formulario y opciones de los desplegables |
| `sobre-nosotros.json` | Historia, filosofía y datos de la tienda |
| `galeria.json` | Fotos de la galería |
| `resenas.json` | Opiniones de clientes |
| `faq.json` | Preguntas frecuentes |

### Añadir un producto

Copia un bloque dentro de `productos.json` y ajústalo:

```json
{
  "id": "tarta-limon",
  "nombre": "Tarta de limón",
  "categoria": "tartas",
  "descripcion": "Merengue tostado y crema de limón.",
  "precio": 24.5,
  "unidad": "",
  "imagen": "productos/tarta-limon.jpg",
  "destacado": false,
  "visible": true,
  "porEncargo": false,
  "alergenos": ["Lácteos", "Huevo", "Gluten"]
}
```

- `precio: 24.5` → se muestra **24,50 €**. `precio: null` → **Precio bajo consulta**.
- `visible: false` → el producto desaparece de la web sin borrarlo.
- `categoria` debe coincidir con un `id` de la lista `categorias` (los filtros se
  generan solos y las categorías vacías no aparecen).

### Reseñas

Los textos incluidos son **plantillas vacías**, no reseñas reales. Sustitúyelos
por opiniones reales de clientes (por ejemplo, copiando las de Google) o pon
`"visible": false` en todas para ocultar la sección hasta tenerlas.

---

## 5. El formulario de encargo

El formulario deja claro al cliente que **la tarta no queda reservada**: es una
solicitud de presupuesto, y tras enviarla aparece un mensaje explicando que la
tienda revisará la disponibilidad y contactará para confirmar.

Tiene dos modos, según `formularioEncargo` en `site.json`:

**a) Sin servidor (por defecto)**
El formulario redacta la solicitud y abre WhatsApp (o el correo) con todos los
datos ya escritos; el cliente solo pulsa enviar. No requiere contratar nada.
La imagen de referencia no viaja por este canal: se le pide al cliente que la
adjunte en la conversación.

**b) Con endpoint** (recomendado si quieres recibirlo todo por email, imagen incluida)
Crea un formulario gratuito en [Formspree](https://formspree.io),
[Web3Forms](https://web3forms.com) o [Getform](https://getform.io) y pega la URL:

```json
"formularioEncargo": { "endpoint": "https://formspree.io/f/xxxxxxx" }
```

El envío pasa a hacerse por POST en segundo plano, sin salir de la web.

---

## 6. SEO y rendimiento

Ya está preparado:

- HTML generado en el servidor: el contenido es visible para Google sin ejecutar JavaScript.
- `title`, `meta description`, Open Graph y Twitter Card.
- Datos estructurados **`Bakery`** (negocio local), **`FAQPage`** y migas de pan.
- `sitemap.xml`, `robots.txt`, URLs limpias y `canonical`.
- Cero dependencias, CSS y JS propios (unos 40 KB en total) e imágenes con `loading="lazy"`.

Para posicionar en búsquedas como *pastelería en [CIUDAD]* o *tartas
personalizadas en [CIUDAD]*, además de rellenar `seo` en `site.json`:

1. Da de alta la **ficha de Google Business** con el mismo nombre, dirección y teléfono.
2. Sube fotos reales (Google valora mucho las imágenes propias).
3. Pide reseñas a tus clientes y publícalas también en la web.

---

## 7. Cómo está hecho por dentro

```
content/            El contenido editable (JSON)
src/
├── lib/            Utilidades: imágenes, iconos, formatos
├── templates/      Plantillas HTML (layout, secciones, páginas legales)
└── assets/         CSS, JavaScript e imágenes
build.js            Generador: contenido + plantillas -> dist/
scripts/servidor.js Servidor de desarrollo
dist/               Resultado listo para publicar (se regenera, no se edita)
```

El contenido está separado de la presentación a propósito: eso permite añadir
más adelante un **panel de administración** que edite esos mismos JSON.
Consulta [`docs/PANEL-ADMIN.md`](docs/PANEL-ADMIN.md).

---

## 8. Antes de publicar

- [ ] Datos reales en `content/site.json` (el build avisa de lo que falta).
- [ ] Fotografías reales en `src/assets/img/`.
- [ ] Reseñas reales o sección oculta.
- [ ] Revisar los textos legales con tu asesoría y completar los datos fiscales.
- [ ] Comprobar en el móvil: llamar, WhatsApp, cómo llegar y enviar el formulario.

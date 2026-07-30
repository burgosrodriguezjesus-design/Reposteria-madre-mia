'use strict';

const { esc, phoneDigits } = require('../lib/utils');
const { icon } = require('../lib/icons');

/** Enlaces principales de navegación (compartidos por header y footer). */
const NAV = [
  { href: '/#inicio', texto: 'Inicio' },
  { href: '/#productos', texto: 'Productos' },
  { href: '/#personalizadas', texto: 'Tartas personalizadas' },
  { href: '/#sobre-nosotros', texto: 'Sobre nosotros' },
  { href: '/#contacto', texto: 'Contacto' }
];

function urlWhatsapp(site, mensaje) {
  const numero = phoneDigits(site.contacto.whatsappLink || site.contacto.whatsapp).replace('+', '');
  const texto = encodeURIComponent(mensaje || site.contacto.whatsappMensaje || '');
  return `https://wa.me/${numero}?text=${texto}`;
}

function urlTelefono(site) {
  return `tel:${phoneDigits(site.contacto.telefonoLink || site.contacto.telefono)}`;
}

function urlMapa(site) {
  const consulta = encodeURIComponent(site.mapa.consultaGoogleMaps || site.contacto.direccionCompleta || '');
  return site.mapa.urlPersonalizada || `https://www.google.com/maps/dir/?api=1&destination=${consulta}`;
}

function urlMapaEmbed(site) {
  const consulta = encodeURIComponent(site.mapa.consultaGoogleMaps || site.contacto.direccionCompleta || '');
  return `https://www.google.com/maps?q=${consulta}&hl=es&z=16&output=embed`;
}

function logo(site, { className = '', enlace = '/' } = {}) {
  const etiqueta = `${esc(site.negocio.nombre)} — Inicio`;
  return `<a class="logo ${className}" href="${enlace}" aria-label="${etiqueta}">
      <img class="logo__marca" src="/assets/img/marca/logo.webp" alt="" width="88" height="88">
      <span class="logo__texto">
        <span class="logo__nombre">${esc(site.negocio.nombre)}</span>
        <span class="logo__reclamo">${esc(site.negocio.reclamo)}</span>
      </span>
    </a>`;
}

function header(site, { paginaActual = 'home' } = {}) {
  const enlaces = NAV.map((n) => {
    const activo = paginaActual === 'home' && n.href === '/#inicio' ? ' aria-current="page"' : '';
    return `<li><a href="${n.href}"${activo}>${esc(n.texto)}</a></li>`;
  }).join('\n          ');

  return `<a class="salto-contenido" href="#contenido">Saltar al contenido</a>
<header class="cabecera" id="cabecera" data-cabecera>
  <div class="cabecera__interior contenedor">
    ${logo(site)}
    <nav class="nav" id="nav-principal" aria-label="Navegación principal">
      <ul class="nav__lista">
          ${enlaces}
      </ul>
      <div class="nav__acciones">
        <a class="nav__tel" href="${urlTelefono(site)}" aria-label="Llamar al ${esc(site.contacto.telefono)}">
          ${icon('telefono', { size: 18 })}<span>${esc(site.contacto.telefono)}</span>
        </a>
        <a class="boton boton--principal boton--sm" href="/#encargar">${icon('tarta', { size: 18 })} Encargar una tarta</a>
      </div>
    </nav>
    <button class="hamburguesa" type="button" aria-expanded="false" aria-controls="nav-principal" aria-label="Abrir menú" data-menu>
      <span class="hamburguesa__icono" aria-hidden="true"><span></span><span></span><span></span></span>
    </button>
  </div>
</header>
<div class="velo" data-velo hidden></div>`;
}

function footer(site) {
  const redes = (site.redes || [])
    .filter((r) => r.url)
    .map(
      (r) => `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(r.nombre)}">${icon(r.icono, { size: 20 })}</a>`
    )
    .join('\n            ');

  const horarios = (site.horario.detalle || [])
    .map((h) => `<li><span>${esc(h.dias)}</span><span>${esc(h.horas)}</span></li>`)
    .join('\n            ');

  return `<footer class="pie" id="pie">
  <div class="contenedor pie__interior">
    <div class="pie__col pie__col--marca">
      ${logo(site, { className: 'logo--pie' })}
      <p class="pie__texto">${esc(site.negocio.descripcionBreve)}</p>
      ${redes ? `<div class="pie__redes">\n            ${redes}\n          </div>` : ''}
    </div>

    <div class="pie__col">
      <h2 class="pie__titulo">La tienda</h2>
      <ul class="pie__lista">
        <li>${icon('ubicacion', { size: 18 })} <span>${esc(site.contacto.direccionCompleta)}</span></li>
        <li>${icon('telefono', { size: 18 })} <a href="${urlTelefono(site)}">${esc(site.contacto.telefono)}</a></li>
        <li>${icon('email', { size: 18 })} <a href="mailto:${esc(site.contacto.email)}">${esc(site.contacto.email)}</a></li>
        <li>${icon('mapa', { size: 18 })} <a href="${urlMapa(site)}" target="_blank" rel="noopener noreferrer">Ver en Google Maps</a></li>
      </ul>
    </div>

    <div class="pie__col">
      <h2 class="pie__titulo">Horario</h2>
      <ul class="pie__horario">
            ${horarios}
      </ul>
    </div>

    <div class="pie__col">
      <h2 class="pie__titulo">Navegación</h2>
      <ul class="pie__lista pie__lista--enlaces">
        ${NAV.map((n) => `<li><a href="${n.href}">${esc(n.texto)}</a></li>`).join('\n        ')}
        <li><a href="/#galeria">Galería</a></li>
        <li><a href="/#faq">Preguntas frecuentes</a></li>
      </ul>
    </div>
  </div>

  <div class="pie__legal">
    <div class="contenedor pie__legal-interior">
      <p>© ${new Date().getFullYear()} ${esc(site.negocio.nombre)}. Todos los derechos reservados.</p>
      <ul>
        <li><a href="/politica-de-privacidad/">Política de privacidad</a></li>
        <li><a href="/politica-de-cookies/">Política de cookies</a></li>
        <li><a href="/aviso-legal/">Aviso legal</a></li>
      </ul>
    </div>
  </div>
</footer>`;
}

function flotantes(site) {
  return `<nav class="acciones-flotantes" aria-label="Contacto rápido por WhatsApp">
  <a class="wa-flotante" href="${urlWhatsapp(site)}" target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
    ${icon('whatsapp', { size: 30, relleno: true })}
    <span class="wa-flotante__texto">WhatsApp</span>
  </a>
</nav>

<nav class="barra-movil" aria-label="Acciones rápidas">
  <a href="${urlTelefono(site)}">${icon('telefono', { size: 20 })}<span>Llamar</span></a>
  <a href="${urlWhatsapp(site)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', { size: 20, relleno: true })}<span>WhatsApp</span></a>
  <a href="/#encargar" class="barra-movil__destacado">${icon('tarta', { size: 20 })}<span>Encargar</span></a>
</nav>`;
}

function bannerCookies() {
  return `<div class="cookies" data-cookies hidden role="dialog" aria-live="polite" aria-label="Aviso de cookies">
  <div class="cookies__texto">
    <p><strong>Usamos solo lo imprescindible.</strong> Esta web no utiliza cookies de publicidad. Si aceptas, podremos cargar el mapa de Google Maps, que sí instala sus propias cookies. <a href="/politica-de-cookies/">Más información</a>.</p>
  </div>
  <div class="cookies__acciones">
    <button type="button" class="boton boton--suave boton--sm" data-cookies-rechazar>Solo esenciales</button>
    <button type="button" class="boton boton--principal boton--sm" data-cookies-aceptar>Aceptar</button>
  </div>
</div>`;
}

/** Datos estructurados de negocio local. */
function schemaNegocio(site) {
  const horas = (site.horario._schemaOpeningHours || []).map((linea) => {
    const [dias, rango] = linea.split(' ');
    const [abre, cierra] = (rango || '').split('-');
    const mapa = { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' };
    const orden = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    let listaDias = [];
    if (dias.includes('-')) {
      const [ini, fin] = dias.split('-');
      const i = orden.indexOf(ini);
      const f = orden.indexOf(fin);
      if (i >= 0 && f >= i) listaDias = orden.slice(i, f + 1).map((d) => mapa[d]);
    } else {
      listaDias = dias.split(',').map((d) => mapa[d]).filter(Boolean);
    }
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: listaDias, opens: abre, closes: cierra };
  });

  const datos = {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    '@id': `${site.seo.dominio}/#negocio`,
    name: site.negocio.nombre,
    description: site.seo.metaDescription,
    url: site.seo.dominio,
    telephone: site.contacto.telefonoLink || site.contacto.telefono,
    email: site.contacto.email,
    priceRange: site.seo.rangoPrecios,
    image: `${site.seo.dominio}/assets/img/${site.seo.imagenCompartir}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contacto.direccion,
      addressLocality: site.negocio.ciudad,
      addressRegion: site.negocio.provincia,
      postalCode: site.negocio.codigoPostal,
      addressCountry: 'ES'
    },
    servesCuisine: 'Repostería artesanal',
    makesOffer: {
      '@type': 'Offer',
      itemOffered: { '@type': 'Product', name: `Tartas personalizadas en ${site.negocio.ciudad}` }
    },
    hasMap: urlMapa(site),
    sameAs: (site.redes || []).filter((r) => r.url).map((r) => r.url)
  };

  if (horas.length) datos.openingHoursSpecification = horas;
  if (site.mapa.latitud && site.mapa.longitud) {
    datos.geo = { '@type': 'GeoCoordinates', latitude: site.mapa.latitud, longitude: site.mapa.longitud };
  }
  return datos;
}

/**
 * Envoltorio HTML común a todas las páginas.
 */
function layout({ site, titulo, descripcion, ruta = '/', contenido, schemas = [], clase = '', paginaActual = 'home' }) {
  const canonical = `${site.seo.dominio}${ruta}`;
  const ogImagen = `${site.seo.dominio}/assets/img/${site.seo.imagenCompartir}`;
  const jsonLd = [schemaNegocio(site), ...schemas]
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(descripcion)}">
  <link rel="canonical" href="${esc(canonical)}">
  <meta name="theme-color" content="#FDF9F4">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="author" content="${esc(site.negocio.nombre)}">
  <meta name="geo.placename" content="${esc(site.negocio.ciudad)}">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(site.negocio.nombre)}">
  <meta property="og:title" content="${esc(titulo)}">
  <meta property="og:description" content="${esc(descripcion)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(ogImagen)}">
  <meta property="og:locale" content="es_ES">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(titulo)}">
  <meta name="twitter:description" content="${esc(descripcion)}">
  <meta name="twitter:image" content="${esc(ogImagen)}">

  <link rel="icon" href="/favicon.png" type="image/png" sizes="180x180">
  <link rel="apple-touch-icon" href="/favicon.png">
  <link rel="manifest" href="/site.webmanifest">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap"></noscript>
  <link rel="stylesheet" href="/assets/css/estilos.css">

  ${jsonLd}
</head>
<body class="${esc(clase)}">
${header(site, { paginaActual })}
<main id="contenido">
${contenido}
</main>
${footer(site)}
${flotantes(site)}
${bannerCookies()}
<script src="/assets/js/principal.js" defer></script>
</body>
</html>`;
}

module.exports = { layout, NAV, urlWhatsapp, urlTelefono, urlMapa, urlMapaEmbed, logo };

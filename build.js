#!/usr/bin/env node
'use strict';

/**
 * Generador estático de la web.
 *
 *   node build.js         -> genera la carpeta dist/ lista para subir al hosting
 *
 * Toma el contenido de content/*.json + las plantillas de src/ y produce HTML
 * plano: sin frameworks, sin dependencias y sin JavaScript necesario para ver
 * el contenido (bueno para SEO y para la velocidad en móvil).
 */

const fs = require('fs');
const path = require('path');

const { stripDocs, isPlaceholder } = require('./src/lib/utils');
const { crearGestorImagenes } = require('./src/lib/images');
const { layout } = require('./src/templates/layout');
const S = require('./src/templates/secciones');
const legales = require('./src/templates/legales');

const RAIZ = __dirname;
const DIR_CONTENIDO = path.join(RAIZ, 'content');
const DIR_ASSETS = path.join(RAIZ, 'src', 'assets');
const DIR_SALIDA = path.join(RAIZ, 'dist');

/* -------------------------------------------------- utilidades de ficheros */

function leerJSON(nombre) {
  const ruta = path.join(DIR_CONTENIDO, nombre);
  try {
    return stripDocs(JSON.parse(fs.readFileSync(ruta, 'utf8')));
  } catch (err) {
    console.error(`\n✖ Error leyendo content/${nombre}: ${err.message}\n`);
    process.exit(1);
  }
}

function leerJSONCrudo(nombre) {
  return JSON.parse(fs.readFileSync(path.join(DIR_CONTENIDO, nombre), 'utf8'));
}

function copiarDir(origen, destino) {
  if (!fs.existsSync(origen)) return;
  fs.mkdirSync(destino, { recursive: true });
  for (const entrada of fs.readdirSync(origen, { withFileTypes: true })) {
    const o = path.join(origen, entrada.name);
    const d = path.join(destino, entrada.name);
    if (entrada.isDirectory()) copiarDir(o, d);
    else if (entrada.name !== '.gitkeep' && !entrada.name.endsWith('.md')) fs.copyFileSync(o, d);
  }
}

function escribirPagina(rutaRelativa, html) {
  const destino = rutaRelativa === '/'
    ? path.join(DIR_SALIDA, 'index.html')
    : path.join(DIR_SALIDA, rutaRelativa, 'index.html');
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, html, 'utf8');
  return destino;
}

/* ------------------------------------------------------------ compilación */

function compilar() {
  const inicio = Date.now();

  const contenido = {
    site: leerJSON('site.json'),
    productos: leerJSON('productos.json'),
    personalizadas: leerJSON('personalizadas.json'),
    sobre: leerJSON('sobre-nosotros.json'),
    galeria: leerJSON('galeria.json'),
    resenas: leerJSON('resenas.json'),
    faq: leerJSON('faq.json'),
    formulario: leerJSON('formulario.json')
  };
  // El horario necesita la clave _schemaOpeningHours para los datos estructurados.
  contenido.site.horario._schemaOpeningHours = (leerJSONCrudo('site.json').horario || {})._schemaOpeningHours || [];

  const { site } = contenido;

  // Salida limpia.
  fs.rmSync(DIR_SALIDA, { recursive: true, force: true });
  fs.mkdirSync(DIR_SALIDA, { recursive: true });

  const { img, faltantes } = crearGestorImagenes(DIR_SALIDA);

  /* ---------------------------------------------------------- portada */
  const secciones = [
    S.hero(contenido, img),
    S.tiraConfianza(),
    S.productos(contenido, img),
    S.personalizadas(contenido, img),
    S.formulario(contenido),
    S.contacto(contenido),
    S.ubicacion(contenido),
    S.sobreNosotros(contenido, img),
    S.galeria(contenido, img),
    S.resenas(contenido),
    S.faq(contenido),
    S.ctaFinal(contenido)
  ].join('\n\n');

  const schemaFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: contenido.faq.preguntas.map((p) => ({
      '@type': 'Question',
      name: p.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: p.respuesta }
    }))
  };

  const schemaMigas = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${site.seo.dominio}/` },
      { '@type': 'ListItem', position: 2, name: 'Productos', item: `${site.seo.dominio}/#productos` },
      { '@type': 'ListItem', position: 3, name: 'Tartas personalizadas', item: `${site.seo.dominio}/#personalizadas` }
    ]
  };

  escribirPagina(
    '/',
    layout({
      site,
      titulo: site.seo.title,
      descripcion: site.seo.metaDescription,
      ruta: '/',
      contenido: secciones,
      schemas: [schemaFaq, schemaMigas],
      clase: 'pagina-inicio'
    })
  );

  /* ----------------------------------------------------- páginas legales */
  const paginas = [
    { ruta: '/politica-de-privacidad', titulo: `Política de privacidad | ${site.negocio.nombre}`, html: legales.privacidad(site) },
    { ruta: '/politica-de-cookies', titulo: `Política de cookies | ${site.negocio.nombre}`, html: legales.cookies(site) },
    { ruta: '/aviso-legal', titulo: `Aviso legal | ${site.negocio.nombre}`, html: legales.avisoLegal(site) }
  ];

  for (const p of paginas) {
    escribirPagina(
      p.ruta,
      layout({
        site,
        titulo: p.titulo,
        descripcion: `Información legal de ${site.negocio.nombre}, pastelería artesanal en ${site.negocio.ciudad}.`,
        ruta: `${p.ruta}/`,
        contenido: p.html,
        clase: 'pagina-legal-body',
        paginaActual: 'legal'
      })
    );
  }

  /* --------------------------------------------------------- página 404 */
  const html404 = layout({
    site,
    titulo: `Página no encontrada | ${site.negocio.nombre}`,
    descripcion: 'La página que buscas no existe.',
    ruta: '/404',
    clase: 'pagina-legal-body',
    paginaActual: 'legal',
    contenido: `<section class="pagina-legal">
  <div class="contenedor contenedor--estrecho" style="text-align:center">
    <p class="seccion__entradilla">Error 404</p>
    <h1 class="pagina-legal__titulo">Esta página se nos ha quemado en el horno</h1>
    <p>No hemos encontrado lo que buscabas, pero seguro que algo dulce te espera en la portada.</p>
    <p class="pagina-legal__volver"><a class="boton boton--principal" href="/">Volver al inicio</a></p>
  </div>
</section>`
  });
  fs.writeFileSync(path.join(DIR_SALIDA, '404.html'), html404, 'utf8');

  /* ------------------------------------------------------------- assets */
  copiarDir(DIR_ASSETS, path.join(DIR_SALIDA, 'assets'));

  // Favicon: mismo espíritu que el sello de la marca (anillo + varillas de batir).
  fs.writeFileSync(
    path.join(DIR_SALIDA, 'favicon.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#FDF9F4" stroke="#C08552" stroke-width="2.5"/><g fill="none" stroke="#8C5A2B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 16v9"/><path d="M32 25c-6 5-6 13 0 18"/><path d="M32 25c0 6 0 12 0 18"/><path d="M32 25c6 5 6 13 0 18"/></g><circle cx="32" cy="49" r="2.2" fill="#E9B8B4"/></svg>`,
    'utf8'
  );

  // Manifiesto (para "añadir a pantalla de inicio" en móvil).
  fs.writeFileSync(
    path.join(DIR_SALIDA, 'site.webmanifest'),
    JSON.stringify(
      {
        name: site.negocio.nombre,
        short_name: site.negocio.nombreCorto,
        description: site.seo.metaDescription,
        start_url: '/',
        display: 'standalone',
        background_color: '#FDF9F4',
        theme_color: '#FDF9F4',
        icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }]
      },
      null,
      2
    ),
    'utf8'
  );

  /* --------------------------------------------------------- SEO básico */
  const rutas = ['/', '/politica-de-privacidad/', '/politica-de-cookies/', '/aviso-legal/'];
  const hoy = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(
    path.join(DIR_SALIDA, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas
  .map(
    (r) => `  <url>
    <loc>${site.seo.dominio}${r}</loc>
    <lastmod>${hoy}</lastmod>
    <changefreq>${r === '/' ? 'weekly' : 'yearly'}</changefreq>
    <priority>${r === '/' ? '1.0' : '0.3'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`,
    'utf8'
  );

  fs.writeFileSync(
    path.join(DIR_SALIDA, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${site.seo.dominio}/sitemap.xml\n`,
    'utf8'
  );

  // Redirecciones/limpieza de URLs para Netlify (inofensivo en otros hostings).
  fs.writeFileSync(
    path.join(DIR_SALIDA, '_redirects'),
    '/politica-privacidad  /politica-de-privacidad/  301\n/cookies              /politica-de-cookies/     301\n/*                    /404.html                 404\n',
    'utf8'
  );

  /* ------------------------------------------------------------- avisos */
  const segundos = ((Date.now() - inicio) / 1000).toFixed(2);
  console.log(`\n🧁  Web generada en dist/  (${segundos}s)`);

  const sinFoto = faltantes();
  if (sinFoto.length) {
    console.log(`\n📷  ${sinFoto.length} imágenes provisionales (añade las fotos reales en src/assets/img/):`);
    sinFoto.slice(0, 8).forEach((f) => console.log(`      · src/assets/img/${f}`));
    if (sinFoto.length > 8) console.log(`      · ...y ${sinFoto.length - 8} más`);
  }

  const pendientes = [];
  const revisar = {
    'nombre de la tienda': site.negocio.nombre,
    ciudad: site.negocio.ciudad,
    dirección: site.contacto.direccion,
    teléfono: site.contacto.telefono,
    'teléfono para llamadas': site.contacto.telefonoLink,
    whatsapp: site.contacto.whatsapp,
    email: site.contacto.email,
    horario: site.horario.resumen,
    dominio: site.seo.dominio
  };
  for (const [etiqueta, valor] of Object.entries(revisar)) {
    if (isPlaceholder(valor) || String(valor).includes('000000000')) pendientes.push(etiqueta);
  }
  if (pendientes.length) {
    console.log(`\n⚠️   Datos pendientes de rellenar en content/site.json: ${pendientes.join(', ')}`);
  }
  console.log('');
}

compilar();

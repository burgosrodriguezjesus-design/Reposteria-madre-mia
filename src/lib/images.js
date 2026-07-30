'use strict';

const fs = require('fs');
const path = require('path');
const { esc, slug } = require('./utils');

const SRC_IMG_DIR = path.join(__dirname, '..', 'assets', 'img');
const PLACEHOLDER_DIR = path.join('assets', 'img', '_provisionales');

// Extensiones que se buscan si el archivo indicado no existe (permite
// sustituir una .jpg por .webp sin tocar el JSON de contenido).
const EXTENSIONES = ['.webp', '.jpg', '.jpeg', '.png', '.avif'];

// Paletas cálidas de repostería para las imágenes provisionales.
const PALETAS = [
  ['#F6E3DA', '#E9C3B4', '#C88E72'],
  ['#F7E9DC', '#E7CDAE', '#C2A177'],
  ['#FAE7E7', '#EFC9CB', '#CE9AA0'],
  ['#F3EDE3', '#DCCFBC', '#B7A288'],
  ['#F6E6E9', '#E3C6D2', '#B98FA3'],
  ['#F5EDE1', '#E2D2B9', '#BFA57C']
];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** SVG provisional: degradado cálido + silueta de tarta + etiqueta. */
function placeholderSVG(rel, etiqueta) {
  const p = PALETAS[hash(rel) % PALETAS.length];
  const id = slug(rel) || 'ph';
  let texto = (etiqueta || 'Foto pendiente').trim();
  if (texto.length > 28) texto = `${texto.slice(0, 27).trimEnd()}…`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800" role="img" aria-label="${esc(texto)}">
  <defs>
    <linearGradient id="g-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p[0]}"/>
      <stop offset="100%" stop-color="${p[1]}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#g-${id})"/>
  <circle cx="640" cy="170" r="150" fill="#ffffff" opacity=".22"/>
  <circle cx="150" cy="660" r="190" fill="${p[2]}" opacity=".14"/>
  <g transform="translate(400 372)" fill="none" stroke="${p[2]}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" opacity=".75">
    <path d="M-118 92h236v-96a54 54 0 0 0-54-54h-128a54 54 0 0 0-54 54z"/>
    <path d="M-118 4c22 18 36 18 58 0s36-18 58 0 36 18 58 0 36-18 58 0"/>
    <path d="M0-86v-34"/>
    <circle cx="0" cy="-136" r="17"/>
  </g>
  <text x="400" y="612" font-family="Georgia, 'Times New Roman', serif" font-size="30" fill="${p[2]}" text-anchor="middle" opacity=".9">${esc(texto)}</text>
  <text x="400" y="656" font-family="Helvetica, Arial, sans-serif" font-size="21" fill="${p[2]}" text-anchor="middle" opacity=".65">Imagen provisional</text>
</svg>`;
}

/**
 * Crea el gestor de imágenes para una compilación concreta.
 * Si la foto real existe en src/assets/img se usa; si no, se genera un SVG
 * provisional para que la web nunca aparezca rota.
 */
function crearGestorImagenes(outDir) {
  const generadas = new Set();
  const faltantes = [];

  function resolver(rel, etiqueta) {
    if (!rel) rel = 'sin-imagen.jpg';
    const limpio = String(rel).replace(/^\/+/, '');
    const absoluto = path.join(SRC_IMG_DIR, limpio);

    if (fs.existsSync(absoluto)) {
      return { url: `/assets/img/${limpio}`, provisional: false };
    }
    // Busca el mismo nombre con otra extensión.
    const sinExt = limpio.replace(/\.[a-z0-9]+$/i, '');
    for (const ext of EXTENSIONES) {
      if (fs.existsSync(path.join(SRC_IMG_DIR, sinExt + ext))) {
        return { url: `/assets/img/${sinExt}${ext}`, provisional: false };
      }
    }

    const nombre = `${slug(sinExt)}.svg`;
    if (!generadas.has(nombre)) {
      const destino = path.join(outDir, PLACEHOLDER_DIR);
      fs.mkdirSync(destino, { recursive: true });
      fs.writeFileSync(path.join(destino, nombre), placeholderSVG(limpio, etiqueta), 'utf8');
      generadas.add(nombre);
      faltantes.push(limpio);
    }
    return { url: `/${PLACEHOLDER_DIR.split(path.sep).join('/')}/${nombre}`, provisional: true };
  }

  /**
   * Etiqueta <img> lista para usar.
   * @param {string} rel ruta relativa dentro de src/assets/img
   * @param {object} opts { alt, className, ratio, priority, sizes, width, height }
   */
  function img(rel, opts = {}) {
    const { url, provisional } = resolver(rel, opts.alt);
    const alt = opts.alt === '' ? '' : esc(opts.alt || '');
    const cls = opts.className ? ` class="${opts.className}"` : '';
    const carga = opts.priority
      ? ' loading="eager" fetchpriority="high" decoding="async"'
      : ' loading="lazy" decoding="async"';
    const w = opts.width || 800;
    const h = opts.height || 800;
    const sizes = opts.sizes ? ` sizes="${esc(opts.sizes)}"` : '';
    const marca = provisional ? ' data-provisional="true"' : '';
    return `<img src="${url}" alt="${alt}"${cls}${carga} width="${w}" height="${h}"${sizes}${marca}>`;
  }

  function urlDe(rel, etiqueta) {
    return resolver(rel, etiqueta).url;
  }

  return { img, urlDe, faltantes: () => faltantes };
}

module.exports = { crearGestorImagenes, SRC_IMG_DIR };

'use strict';

// Iconos SVG en línea (sin librerías externas: cero peticiones y cero JS).
const PATHS = {
  telefono: '<path d="M6.6 3h3l1.5 4.5-2 1.4a12.5 12.5 0 0 0 6 6l1.4-2L21 14.4v3A2.6 2.6 0 0 1 18.4 20 15.4 15.4 0 0 1 4 5.6 2.6 2.6 0 0 1 6.6 3Z"/>',
  whatsapp: '<path d="M12.04 3a8.94 8.94 0 0 0-7.6 13.66L3.2 21l4.46-1.18A8.94 8.94 0 1 0 12.04 3Zm0 1.9a7.04 7.04 0 1 1-3.6 13.09l-.3-.18-2.64.7.71-2.57-.19-.31A7.04 7.04 0 0 1 12.04 4.9Zm-3.2 3.4c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02s.87 2.34.99 2.5c.12.16 1.7 2.7 4.2 3.68 2.08.82 2.5.66 2.95.62.45-.04 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.45-1.35-1.69-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.33-.75-1.82-.19-.46-.39-.4-.54-.41h-.47Z"/>',
  email: '<path d="M3.5 5.5h17v13h-17z"/><path d="m3.9 6.4 8.1 6 8.1-6"/>',
  ubicacion: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
  tarta: '<path d="M5 20h14v-6a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3v6Z"/><path d="M5 15.5c1.2 1 2 1 3.2 0s2-1 3.2 0 2 1 3.2 0 2-1 3.2 0"/><path d="M12 8.2V6"/><circle cx="12" cy="4.6" r="1.2"/>',
  estrella: '<path d="m12 4 2.35 4.9 5.15.7-3.75 3.7.9 5.3L12 16.1 7.35 18.6l.9-5.3L4.5 9.6l5.15-.7L12 4Z"/>',
  flecha: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  cerrar: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  camara: '<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  corazon: '<path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8.6a3.8 3.8 0 0 1 7 2.2C19 15.6 12 20 12 20Z"/>',
  hoja: '<path d="M20 4S8 4 6 10s2 10 2 10 8-1 10-6"/><path d="M8 20c0-6 4-9 8-11"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r=".9" fill="currentColor" stroke="none"/>',
  facebook: '<path d="M14.5 8.5h2.2V5.6h-2.4c-2.2 0-3.6 1.4-3.6 3.7v1.8H8.5v2.9h2.2V20h3v-6h2.3l.4-2.9h-2.7V9.7c0-.8.3-1.2.8-1.2Z"/>',
  tiktok: '<path d="M14.2 4h2.6a4.7 4.7 0 0 0 3.7 3.7v2.6a7.2 7.2 0 0 1-3.7-1.2v5.6a5.3 5.3 0 1 1-5.3-5.3c.3 0 .5 0 .8.06v2.7a2.6 2.6 0 1 0 1.9 2.5V4Z"/>',
  encargar: '<path d="M4 8h16l-1.2 11H5.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  regalo: '<path d="M4 11h16v9H4z"/><path d="M3 7.5h18V11H3z"/><path d="M12 7.5V20"/><path d="M12 7.5S10.5 4 8.7 4a2 2 0 0 0 0 3.5Z"/><path d="M12 7.5S13.5 4 15.3 4a2 2 0 0 1 0 3.5Z"/>',
  mapa: '<path d="m3 6.5 6-2 6 2 6-2v13l-6 2-6-2-6 2z"/><path d="M9 4.5v13M15 6.5v13"/>'
};

/**
 * Devuelve un icono SVG en línea.
 * @param {string} nombre clave de PATHS
 * @param {object} [opts] { size, className, relleno }
 */
function icon(nombre, opts = {}) {
  const d = PATHS[nombre];
  if (!d) return '';
  const size = opts.size || 24;
  const cls = opts.className ? ` class="${opts.className}"` : '';
  const relleno = opts.relleno ? 'currentColor' : 'none';
  const stroke = opts.relleno ? 'none' : 'currentColor';
  return `<svg${cls} width="${size}" height="${size}" viewBox="0 0 24 24" fill="${relleno}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
}

/**
 * Sello circular inspirado en el logotipo real de la tienda: texto arqueado
 * "REPOSTERÍA", varillas de batir y el nombre "MADRE MÍA". Se usa como
 * insignia decorativa (p. ej. superpuesta a la foto del hero).
 */
function logoBadge({ size = 108, className = '' } = {}) {
  const cls = className ? ` class="${className}"` : '';
  return `<svg${cls} width="${size}" height="${size}" viewBox="0 0 220 220" role="img" aria-hidden="true" focusable="false">
  <circle cx="110" cy="110" r="100" fill="#fdf9f4" stroke="currentColor" stroke-width="2"/>
  <circle cx="110" cy="110" r="92" fill="none" stroke="currentColor" stroke-width="0.75" opacity=".55"/>
  <path id="arcoInsigniaMM" d="M 42.4,71 A 78,78 0 0 1 177.6,71" fill="none"/>
  <text font-family="Inter, Helvetica, Arial, sans-serif" font-size="13" font-weight="600" letter-spacing="2.5" fill="currentColor">
    <textPath href="#arcoInsigniaMM" startOffset="50%" text-anchor="middle">&#183; REPOSTER&#205;A &#183;</textPath>
  </text>
  <g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M110,62 L110,90"/>
    <path d="M110,90 C92,105 92,127 110,142"/>
    <path d="M110,90 C110,109 110,123 110,142"/>
    <path d="M110,90 C128,105 128,127 110,142"/>
  </g>
  <text x="110" y="172" font-family="Fraunces, Georgia, serif" font-size="23" font-weight="700" letter-spacing=".5" fill="currentColor" text-anchor="middle">MADRE M&#205;A</text>
  <line x1="56" y1="187" x2="93" y2="187" stroke="currentColor" stroke-width="1.4"/>
  <text x="110" y="193" font-size="15" fill="currentColor" text-anchor="middle">&#9825;</text>
  <line x1="127" y1="187" x2="164" y2="187" stroke="currentColor" stroke-width="1.4"/>
</svg>`;
}

module.exports = { icon, PATHS, logoBadge };

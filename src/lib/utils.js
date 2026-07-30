'use strict';

/** Escapa texto para insertarlo en HTML. */
function esc(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Escapa para atributos de URL. */
function escAttr(value) {
  return esc(value).replace(/\s/g, '%20');
}

/** Convierte un texto en un identificador apto para URLs/anclas. */
function slug(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Precio numérico -> "24,50 €". Si no hay precio devuelve null. */
function formatPrice(precio) {
  if (precio === null || precio === undefined || precio === '') return null;
  const n = Number(precio);
  if (Number.isNaN(n)) return String(precio);
  return n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}

/** Deja solo dígitos y el + inicial (para tel: y wa.me). */
function phoneDigits(value) {
  const raw = String(value || '');
  const plus = raw.trim().startsWith('+');
  const digits = raw.replace(/[^0-9]/g, '');
  return (plus ? '+' : '') + digits;
}

/** true si el valor sigue siendo un placeholder tipo [ALGO] o está vacío. */
function isPlaceholder(value) {
  const v = String(value || '').trim();
  return v === '' || /\[[^\]]+\]/.test(v);
}

/** Elimina las claves de documentación (_instrucciones, _nota...) de un objeto. */
function stripDocs(obj) {
  if (Array.isArray(obj)) return obj.map(stripDocs);
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      if (k.startsWith('_')) continue;
      out[k] = stripDocs(v);
    }
    return out;
  }
  return obj;
}

/** Une clases ignorando valores vacíos. */
function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}

module.exports = { esc, escAttr, slug, formatPrice, phoneDigits, isPlaceholder, stripDocs, cx };

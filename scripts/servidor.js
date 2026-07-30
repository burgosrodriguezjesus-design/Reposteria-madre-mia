#!/usr/bin/env node
'use strict';

/**
 * Servidor de desarrollo (sin dependencias).
 *
 *   npm run dev   ->  http://localhost:4321
 *
 * Recompila la web automáticamente cuando cambias el contenido o las
 * plantillas, para que puedas ver los cambios recargando el navegador.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const RAIZ = path.join(__dirname, '..');
const DIST = path.join(RAIZ, 'dist');
const PUERTO = Number(process.env.PORT) || 4321;

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2'
};

function compilar() {
  try {
    execFileSync(process.execPath, [path.join(RAIZ, 'build.js')], { stdio: 'inherit' });
  } catch (err) {
    console.error('✖ Error al generar la web.');
  }
}

compilar();

const servidor = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let archivo = path.join(DIST, url);

  if (url.endsWith('/')) archivo = path.join(archivo, 'index.html');
  if (!path.extname(archivo)) {
    const conIndice = path.join(archivo, 'index.html');
    if (fs.existsSync(conIndice)) archivo = conIndice;
    else archivo += '.html';
  }

  // Nunca se sale de dist/
  if (!path.resolve(archivo).startsWith(path.resolve(DIST))) {
    res.writeHead(403).end('Prohibido');
    return;
  }

  fs.readFile(archivo, (err, datos) => {
    if (err) {
      const pagina404 = path.join(DIST, '404.html');
      if (fs.existsSync(pagina404)) {
        res.writeHead(404, { 'Content-Type': TIPOS['.html'] }).end(fs.readFileSync(pagina404));
      } else {
        res.writeHead(404, { 'Content-Type': TIPOS['.html'] }).end('<h1>404</h1>');
      }
      return;
    }
    res.writeHead(200, {
      'Content-Type': TIPOS[path.extname(archivo)] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(datos);
  });
});

servidor.listen(PUERTO, () => {
  console.log(`\n🍰  Web disponible en http://localhost:${PUERTO}\n    (Ctrl+C para parar)\n`);
});

// Recompila al detectar cambios.
let temporizador = null;
for (const carpeta of ['content', 'src']) {
  fs.watch(path.join(RAIZ, carpeta), { recursive: true }, () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      console.log('↻ Cambios detectados, regenerando...');
      compilar();
    }, 150);
  });
}

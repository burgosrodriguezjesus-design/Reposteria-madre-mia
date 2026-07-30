'use strict';

const { esc, formatPrice } = require('../lib/utils');
const { icon } = require('../lib/icons');
const { urlWhatsapp, urlTelefono, urlMapa, urlMapaEmbed } = require('./layout');

/* ------------------------------------------------------------------ *
 * 2. HERO
 * ------------------------------------------------------------------ */
function hero(c, img) {
  const { site } = c;
  return `<section class="hero" id="inicio">
  <div class="hero__fondo" aria-hidden="true"></div>
  <div class="contenedor hero__interior">
    <div class="hero__texto">
      <p class="hero__sobretitulo">${icon('hoja', { size: 16 })} ${esc(site.negocio.categoria)} en ${esc(site.negocio.ciudad)}</p>
      <h1 class="hero__titulo">Momentos especiales,<br><em>hechos más dulces.</em></h1>
      <p class="hero__subtitulo">${esc(site.negocio.descripcionBreve)}</p>
      <div class="hero__acciones">
        <a class="boton boton--principal boton--lg" href="#productos">${icon('tarta', { size: 20 })} Ver productos</a>
        <a class="boton boton--contorno boton--lg" href="#encargar">${icon('encargar', { size: 20 })} Encargar una tarta</a>
      </div>
      <ul class="hero__datos">
        <li>
          <span class="hero__dato-icono" aria-hidden="true">${icon('ubicacion', { size: 20 })}</span>
          <span class="hero__dato-texto"><strong>Dónde estamos</strong><span>${esc(site.contacto.direccion)}</span></span>
        </li>
        <li>
          <a href="${urlTelefono(site)}">
            <span class="hero__dato-icono" aria-hidden="true">${icon('telefono', { size: 20 })}</span>
            <span class="hero__dato-texto"><strong>Teléfono</strong><span>${esc(site.contacto.telefono)}</span></span>
          </a>
        </li>
        <li>
          <span class="hero__dato-icono" aria-hidden="true">${icon('reloj', { size: 20 })}</span>
          <span class="hero__dato-texto"><strong>Horario</strong><span>${esc(site.horario.resumen)}</span></span>
        </li>
      </ul>
    </div>

    <div class="hero__media">
      <figure class="hero__foto hero__foto--principal">
        ${img('hero/tarta-principal.jpg', {
          alt: `Tarta artesanal elaborada en ${site.negocio.nombre}`,
          priority: true,
          width: 900,
          height: 1100,
          sizes: '(max-width: 900px) 92vw, 44vw'
        })}
      </figure>
      <figure class="hero__foto hero__foto--secundaria">
        ${img('hero/detalle.jpg', { alt: 'Detalle de repostería artesanal', width: 500, height: 500, sizes: '(max-width: 900px) 40vw, 18vw' })}
      </figure>
      <div class="hero__sello">
        <span>${icon('corazon', { size: 18, relleno: true })}</span>
        <p><strong>Hecho a mano</strong>cada día en el obrador</p>
      </div>
      <div class="hero__insignia" aria-hidden="true">
        <img src="/assets/img/marca/logo.webp" alt="" width="130" height="130">
      </div>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * Tira de confianza (bajo el hero)
 * ------------------------------------------------------------------ */
function tiraConfianza() {
  const items = [
    { icono: 'tarta', titulo: 'Obrador propio', texto: 'Elaboración diaria en tienda' },
    { icono: 'regalo', titulo: 'Tartas personalizadas', texto: 'Diseñadas para tu celebración' },
    { icono: 'whatsapp', titulo: 'Encargo fácil', texto: 'Por WhatsApp, teléfono o web' },
    { icono: 'ubicacion', titulo: 'Recogida en tienda', texto: 'Te avisamos cuando esté lista' }
  ];
  return `<section class="tira" aria-label="Por qué elegirnos">
  <div class="contenedor tira__interior">
    ${items
      .map(
        (i) => `<div class="tira__item">
      <span class="tira__icono" aria-hidden="true">${icon(i.icono, { size: 22 })}</span>
      <p><strong>${esc(i.titulo)}</strong>${esc(i.texto)}</p>
    </div>`
      )
      .join('\n    ')}
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 3. PRODUCTOS
 * ------------------------------------------------------------------ */
function tarjetaProducto(p, categorias, site, img) {
  const cat = categorias.find((c) => c.id === p.categoria);
  const precio = formatPrice(p.precio);
  const unidad = precio && p.unidad ? ` <span class="tarjeta__unidad">/ ${esc(p.unidad)}</span>` : '';
  const mensaje = `¡Hola! Me interesa "${p.nombre}". ¿Me podéis dar más información?`;
  return `<article class="tarjeta" data-categoria="${esc(p.categoria)}" data-nombre="${esc(p.nombre.toLowerCase())}">
  <div class="tarjeta__media">
    ${img(p.imagen, { alt: p.nombre, className: 'tarjeta__img', width: 600, height: 600, sizes: '(max-width: 640px) 90vw, (max-width: 1100px) 44vw, 25vw' })}
    <span class="tarjeta__categoria">${esc(cat ? cat.nombre : p.categoria)}</span>
    ${p.porEncargo ? '<span class="tarjeta__etiqueta">Por encargo</span>' : ''}
  </div>
  <div class="tarjeta__cuerpo">
    <h3 class="tarjeta__titulo">${esc(p.nombre)}</h3>
    <p class="tarjeta__desc">${esc(p.descripcion)}</p>
    ${p.alergenos && p.alergenos.length ? `<p class="tarjeta__alergenos"><span class="visualmente-oculto">Alérgenos: </span>${p.alergenos.map((a) => `<span>${esc(a)}</span>`).join('')}</p>` : ''}
    <div class="tarjeta__pie">
      <p class="tarjeta__precio">${precio ? `${esc(precio)}${unidad}` : '<span class="tarjeta__consultar">Precio bajo consulta</span>'}</p>
      <a class="boton boton--suave boton--sm" href="${urlWhatsapp(site, mensaje)}" target="_blank" rel="noopener noreferrer">
        ${p.porEncargo ? 'Encargar' : 'Ver más'} ${icon('flecha', { size: 16 })}
      </a>
    </div>
  </div>
</article>`;
}

function productos(c, img) {
  const { productos: data, site } = c;
  const categorias = data.categorias;
  const visibles = data.productos.filter((p) => p.visible !== false);
  const usadas = categorias.filter((cat) => visibles.some((p) => p.categoria === cat.id));

  const filtros = [{ id: 'todos', nombre: 'Todos' }, ...usadas]
    .map(
      (cat, i) =>
        `<button type="button" class="filtro${i === 0 ? ' is-activo' : ''}" data-filtro="${esc(cat.id)}" aria-pressed="${i === 0}">${esc(cat.nombre)}</button>`
    )
    .join('\n        ');

  return `<section class="seccion seccion--productos" id="productos">
  <div class="contenedor">
    <header class="seccion__cabecera">
      <p class="seccion__entradilla">Nuestra vitrina</p>
      <h2 class="seccion__titulo">Nuestros productos</h2>
      <p class="seccion__texto">Tartas, pasteles, cupcakes y dulces elaborados en nuestro obrador. Algunos los encuentras cada día en la tienda; otros se preparan por encargo.</p>
    </header>

    <div class="filtros" role="group" aria-label="Filtrar productos por categoría">
        ${filtros}
    </div>

    <div class="rejilla rejilla--productos" id="lista-productos">
      ${visibles.map((p) => tarjetaProducto(p, categorias, site, img)).join('\n      ')}
    </div>

    <p class="rejilla__vacia" data-vacio hidden>No hay productos en esta categoría todavía.</p>

    <div class="seccion__nota">
      <p>${icon('hoja', { size: 18 })} ¿Buscas algo que no ves aquí? Lo preparamos por encargo. <a href="#encargar">Cuéntanos qué necesitas</a>.</p>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 4. TARTAS PERSONALIZADAS
 * ------------------------------------------------------------------ */
function personalizadas(c, img) {
  const { personalizadas: data } = c;
  const ocasiones = data.ocasiones
    .map(
      (o) => `<article class="ocasion">
      <div class="ocasion__media">
        ${img(o.imagen, { alt: `Tarta de ${o.nombre.toLowerCase()}`, className: 'ocasion__img', width: 600, height: 700, sizes: '(max-width: 640px) 45vw, 22vw' })}
      </div>
      <div class="ocasion__texto">
        <h3>${esc(o.nombre)}</h3>
        <p>${esc(o.descripcion)}</p>
      </div>
    </article>`
    )
    .join('\n      ');

  const pasos = data.pasos
    .map(
      (p) => `<li class="paso">
        <span class="paso__numero" aria-hidden="true">${esc(p.numero)}</span>
        <h3 class="paso__titulo">${esc(p.titulo)}</h3>
        <p>${esc(p.texto)}</p>
      </li>`
    )
    .join('\n      ');

  return `<section class="seccion seccion--personalizadas" id="personalizadas">
  <div class="contenedor">
    <header class="seccion__cabecera">
      <p class="seccion__entradilla">${esc(data.entradilla)}</p>
      <h2 class="seccion__titulo">${esc(data.titulo)}</h2>
      <p class="seccion__texto">${esc(data.texto)}</p>
    </header>

    <div class="rejilla rejilla--ocasiones">
      ${ocasiones}
    </div>

    <ol class="pasos">
      ${pasos}
    </ol>

    <div class="personalizadas__cta">
      <a class="boton boton--principal boton--lg" href="#encargar">${icon('tarta', { size: 20 })} Quiero encargar una tarta</a>
      <p class="personalizadas__nota">También puedes escribirnos por WhatsApp y enviarnos una foto de referencia.</p>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 5. FORMULARIO DE ENCARGO
 * ------------------------------------------------------------------ */
function opciones(lista, placeholder) {
  return [`<option value="">${esc(placeholder)}</option>`]
    .concat(lista.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`))
    .join('\n            ');
}

function formulario(c) {
  const { formulario: f, site } = c;
  const cfg = site.formularioEncargo || {};
  return `<section class="seccion seccion--encargo" id="encargar">
  <div class="contenedor encargo__interior">
    <div class="encargo__intro">
      <p class="seccion__entradilla">${esc(f.entradilla)}</p>
      <h2 class="seccion__titulo">${esc(f.titulo)}</h2>
      <p class="seccion__texto">${esc(f.texto)}</p>

      <div class="aviso aviso--info">
        ${icon('hoja', { size: 20 })}
        <p>${f.aviso}</p>
      </div>

      <div class="encargo__contacto-alt">
        <p>¿Prefieres hablarlo directamente?</p>
        <div class="encargo__botones-alt">
          <a class="boton boton--suave boton--sm" href="${urlTelefono(site)}">${icon('telefono', { size: 18 })} ${esc(site.contacto.telefono)}</a>
          <a class="boton boton--wa boton--sm" href="${urlWhatsapp(site)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', { size: 18, relleno: true })} WhatsApp</a>
        </div>
      </div>
    </div>

    <div class="encargo__formulario">
      <form class="formulario" id="form-encargo" novalidate
            data-endpoint="${esc(cfg.endpoint || '')}"
            data-metodo="${esc(cfg.metodoSinEndpoint || 'whatsapp')}"
            data-whatsapp="${esc(String(site.contacto.whatsappLink || site.contacto.whatsapp).replace(/[^0-9]/g, ''))}"
            data-email="${esc(site.contacto.email)}">

        <p class="formulario__leyenda">Los campos marcados con <span aria-hidden="true">*</span> son obligatorios.</p>

        <fieldset class="campos">
          <legend>Tus datos</legend>
          <div class="campo">
            <label for="nombre">Nombre y apellidos <span class="req" aria-hidden="true">*</span></label>
            <input type="text" id="nombre" name="nombre" autocomplete="name" required>
            <p class="campo__error" data-error-de="nombre" hidden>Dinos cómo te llamas.</p>
          </div>
          <div class="campo">
            <label for="telefono">Teléfono <span class="req" aria-hidden="true">*</span></label>
            <input type="tel" id="telefono" name="telefono" autocomplete="tel" inputmode="tel" required>
            <p class="campo__error" data-error-de="telefono" hidden>Necesitamos un teléfono para confirmarte el encargo.</p>
          </div>
          <div class="campo">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" autocomplete="email" inputmode="email">
            <p class="campo__error" data-error-de="email" hidden>Revisa el formato del email.</p>
          </div>
        </fieldset>

        <fieldset class="campos">
          <legend>Tu tarta</legend>
          <div class="campo">
            <label for="fecha">Fecha para recoger la tarta <span class="req" aria-hidden="true">*</span></label>
            <input type="date" id="fecha" name="fecha" required>
            <p class="campo__ayuda">Recuerda avisarnos con antelación.</p>
            <p class="campo__error" data-error-de="fecha" hidden>Indica el día en el que quieres recogerla.</p>
          </div>
          <div class="campo">
            <label for="celebracion">Tipo de celebración</label>
            <select id="celebracion" name="celebracion">
            ${opciones(f.tiposCelebracion, 'Selecciona una opción')}
            </select>
          </div>
          <div class="campo">
            <label for="personas">Número de personas</label>
            <input type="number" id="personas" name="personas" min="1" max="1000" inputmode="numeric" placeholder="Ej.: 10">
          </div>
          <div class="campo">
            <label for="tipoTarta">Tipo de tarta</label>
            <select id="tipoTarta" name="tipoTarta">
            ${opciones(f.tiposTarta, 'Selecciona una opción')}
            </select>
          </div>
          <div class="campo">
            <label for="sabor">Sabor</label>
            <select id="sabor" name="sabor">
            ${opciones(f.sabores, 'Selecciona un sabor')}
            </select>
          </div>
          <div class="campo">
            <label for="relleno">Relleno</label>
            <select id="relleno" name="relleno">
            ${opciones(f.rellenos, 'Selecciona un relleno')}
            </select>
          </div>
          <div class="campo campo--ancho">
            <label for="diseno">Diseño o temática</label>
            <input type="text" id="diseno" name="diseno" placeholder="Ej.: tonos pastel con flores, temática de fútbol...">
          </div>
          <div class="campo campo--ancho">
            <label for="textoTarta">Texto que debe aparecer en la tarta</label>
            <input type="text" id="textoTarta" name="textoTarta" maxlength="120" placeholder="Ej.: ¡Felices 40, Marta!">
          </div>
          <div class="campo">
            <label for="presupuesto">Presupuesto aproximado</label>
            <select id="presupuesto" name="presupuesto">
            ${opciones(f.presupuestos, 'Selecciona una opción')}
            </select>
          </div>
          <div class="campo campo--ancho">
            <label for="adicional">Información adicional</label>
            <textarea id="adicional" name="adicional" rows="4" placeholder="Alergias o intolerancias, hora de recogida, cualquier detalle que debamos saber..."></textarea>
          </div>
          <div class="campo campo--ancho">
            <label for="referencia" class="campo__archivo-label">Imagen de referencia (opcional)</label>
            <div class="campo__archivo">
              <input type="file" id="referencia" name="referencia" accept="image/*" data-archivo>
              <label for="referencia" class="campo__archivo-boton">${icon('camara', { size: 20 })} <span data-nombre-archivo>Adjuntar una foto</span></label>
            </div>
            <p class="campo__ayuda" data-ayuda-archivo>Si tienes una foto de la tarta que te gusta, adjúntala aquí.</p>
            <p class="campo__error" data-error-de="referencia" hidden>La imagen es demasiado grande (máximo 5 MB).</p>
          </div>
        </fieldset>

        <div class="campo campo--checkbox">
          <input type="checkbox" id="privacidad" name="privacidad" required>
          <label for="privacidad">He leído y acepto la <a href="/politica-de-privacidad/" target="_blank" rel="noopener">política de privacidad</a>. <span class="req" aria-hidden="true">*</span></label>
          <p class="campo__error" data-error-de="privacidad" hidden>Necesitamos tu consentimiento para poder contactarte.</p>
        </div>

        <div class="campo-trampa" aria-hidden="true">
          <label for="empresa">No rellenar</label>
          <input type="text" id="empresa" name="empresa" tabindex="-1" autocomplete="off">
        </div>

        <button type="submit" class="boton boton--principal boton--lg boton--bloque">
          ${icon('encargar', { size: 20 })} Solicitar presupuesto
        </button>
        <p class="formulario__pie">No se realiza ningún pago desde la web. Te contactaremos para confirmar disponibilidad y precio.</p>
        <p class="formulario__estado" data-estado role="status" aria-live="polite" hidden></p>
      </form>

      <div class="exito" id="form-exito" hidden tabindex="-1">
        <span class="exito__icono" aria-hidden="true">${icon('check', { size: 34 })}</span>
        <h3>${esc(f.mensajeExito.titulo)}</h3>
        <p>${f.mensajeExito.texto}</p>
        <p class="exito__nota">${esc(f.mensajeExito.nota)}</p>
        <div class="exito__acciones">
          <a class="boton boton--wa" href="${urlWhatsapp(site)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', { size: 18, relleno: true })} Escribirnos por WhatsApp</a>
          <button type="button" class="boton boton--suave" data-nueva-solicitud>Hacer otra solicitud</button>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 6. CONTACTO RÁPIDO
 * ------------------------------------------------------------------ */
function contacto(c) {
  const { site } = c;
  const horarios = (site.horario.detalle || [])
    .map((h) => `<li><span>${esc(h.dias)}</span><span>${esc(h.horas)}</span></li>`)
    .join('\n            ');

  return `<section class="seccion seccion--contacto" id="contacto">
  <div class="contenedor">
    <header class="seccion__cabecera">
      <p class="seccion__entradilla">Contacto</p>
      <h2 class="seccion__titulo">Hablemos de tu tarta</h2>
      <p class="seccion__texto">Estamos al otro lado del teléfono. Escríbenos, llámanos o pásate por la tienda.</p>
    </header>

    <div class="contacto__rejilla">
      <a class="contacto__tarjeta contacto__tarjeta--tel" href="${urlTelefono(site)}">
        <span class="contacto__icono" aria-hidden="true">${icon('telefono', { size: 24 })}</span>
        <span class="contacto__etiqueta">Teléfono</span>
        <span class="contacto__valor">${esc(site.contacto.telefono)}</span>
        <span class="contacto__accion">Llamar ahora ${icon('flecha', { size: 16 })}</span>
      </a>

      <a class="contacto__tarjeta contacto__tarjeta--wa" href="${urlWhatsapp(site)}" target="_blank" rel="noopener noreferrer">
        <span class="contacto__icono" aria-hidden="true">${icon('whatsapp', { size: 24, relleno: true })}</span>
        <span class="contacto__etiqueta">WhatsApp</span>
        <span class="contacto__valor">${esc(site.contacto.whatsapp)}</span>
        <span class="contacto__accion">Abrir conversación ${icon('flecha', { size: 16 })}</span>
      </a>

      <a class="contacto__tarjeta" href="mailto:${esc(site.contacto.email)}">
        <span class="contacto__icono" aria-hidden="true">${icon('email', { size: 24 })}</span>
        <span class="contacto__etiqueta">Email</span>
        <span class="contacto__valor">${esc(site.contacto.email)}</span>
        <span class="contacto__accion">Escribir ${icon('flecha', { size: 16 })}</span>
      </a>

      <a class="contacto__tarjeta" href="${urlMapa(site)}" target="_blank" rel="noopener noreferrer">
        <span class="contacto__icono" aria-hidden="true">${icon('ubicacion', { size: 24 })}</span>
        <span class="contacto__etiqueta">Dirección</span>
        <span class="contacto__valor">${esc(site.contacto.direccion)}</span>
        <span class="contacto__accion">Cómo llegar ${icon('flecha', { size: 16 })}</span>
      </a>

      <div class="contacto__tarjeta contacto__tarjeta--horario">
        <span class="contacto__icono" aria-hidden="true">${icon('reloj', { size: 24 })}</span>
        <span class="contacto__etiqueta">Horario</span>
        <ul class="contacto__horario">
            ${horarios}
        </ul>
        <p class="contacto__nota">${esc(site.horario.nota)}</p>
      </div>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 7. UBICACIÓN
 * ------------------------------------------------------------------ */
function ubicacion(c) {
  const { site } = c;
  return `<section class="seccion seccion--ubicacion" id="ubicacion">
  <div class="contenedor">
    <header class="seccion__cabecera">
      <p class="seccion__entradilla">La tienda</p>
      <h2 class="seccion__titulo">Ven a visitarnos</h2>
      <p class="seccion__texto">Nos encontrarás en pleno ${esc(site.negocio.ciudad)}. Aquí preparamos, horneamos y entregamos todos los encargos.</p>
    </header>

    <div class="ubicacion__caja">
      <div class="mapa" data-mapa data-src="${esc(urlMapaEmbed(site))}">
        <div class="mapa__aviso" data-mapa-aviso>
          <span class="mapa__icono" aria-hidden="true">${icon('mapa', { size: 28 })}</span>
          <p><strong>Mapa de Google Maps</strong>Al cargarlo aceptas las cookies de Google.</p>
          <button type="button" class="boton boton--suave boton--sm" data-cargar-mapa>Ver el mapa</button>
        </div>
      </div>

      <div class="ubicacion__datos">
        <h3>${esc(site.negocio.nombre)}</h3>
        <p class="ubicacion__direccion">${icon('ubicacion', { size: 20 })} ${esc(site.contacto.direccionCompleta)}</p>
        <p class="ubicacion__linea">${icon('reloj', { size: 20 })} ${esc(site.horario.resumen)}</p>
        <p class="ubicacion__linea">${icon('telefono', { size: 20 })} <a href="${urlTelefono(site)}">${esc(site.contacto.telefono)}</a></p>
        <a class="boton boton--principal" href="${urlMapa(site)}" target="_blank" rel="noopener noreferrer">${icon('mapa', { size: 20 })} Cómo llegar</a>
      </div>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 8. SOBRE NOSOTROS
 * ------------------------------------------------------------------ */
function sobreNosotros(c, img) {
  const { sobre } = c;
  return `<section class="seccion seccion--sobre" id="sobre-nosotros">
  <div class="contenedor sobre__interior">
    <div class="sobre__media">
      <figure class="sobre__foto sobre__foto--grande">
        ${img(sobre.imagenPrincipal, { alt: 'Interior del obrador', width: 800, height: 900, sizes: '(max-width: 900px) 90vw, 40vw' })}
      </figure>
      <figure class="sobre__foto sobre__foto--peque">
        ${img(sobre.imagenSecundaria, { alt: 'Equipo de la pastelería', width: 500, height: 500, sizes: '(max-width: 900px) 45vw, 20vw' })}
        <figcaption>${esc(sobre.pieImagen)}</figcaption>
      </figure>
    </div>

    <div class="sobre__texto">
      <p class="seccion__entradilla">${esc(sobre.entradilla)}</p>
      <h2 class="seccion__titulo">${esc(sobre.titulo)}</h2>
      ${sobre.parrafos.map((p) => `<p>${esc(p)}</p>`).join('\n      ')}

      <ul class="sobre__datos">
        ${sobre.datos.map((d) => `<li><strong>${esc(d.valor)}</strong><span>${esc(d.etiqueta)}</span></li>`).join('\n        ')}
      </ul>

      <ul class="sobre__valores">
        ${sobre.valores
          .map(
            (v) => `<li>
          <span aria-hidden="true">${icon('check', { size: 18 })}</span>
          <p><strong>${esc(v.titulo)}</strong>${esc(v.texto)}</p>
        </li>`
          )
          .join('\n        ')}
      </ul>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 9. GALERÍA
 * ------------------------------------------------------------------ */
function galeria(c, img) {
  const { galeria: data } = c;
  const items = data.imagenes
    .map(
      (g, i) => `<button type="button" class="galeria__item" data-galeria="${i}" aria-label="Ampliar foto: ${esc(g.alt)}">
        ${img(g.imagen, { alt: g.alt, width: 700, height: 700, sizes: '(max-width: 640px) 45vw, 30vw' })}
        <span class="galeria__grupo">${esc(g.grupo)}</span>
      </button>`
    )
    .join('\n      ');

  return `<section class="seccion seccion--galeria" id="galeria">
  <div class="contenedor">
    <header class="seccion__cabecera">
      <p class="seccion__entradilla">${esc(data.entradilla)}</p>
      <h2 class="seccion__titulo">${esc(data.titulo)}</h2>
      <p class="seccion__texto">${esc(data.texto)}</p>
    </header>

    <div class="galeria">
      ${items}
    </div>
  </div>

  <dialog class="visor" data-visor aria-label="Visor de imágenes">
    <button type="button" class="visor__cerrar" data-visor-cerrar aria-label="Cerrar">${icon('cerrar', { size: 22 })}</button>
    <button type="button" class="visor__nav visor__nav--prev" data-visor-prev aria-label="Foto anterior">${icon('chevron', { size: 24 })}</button>
    <figure class="visor__figura">
      <img src="" alt="" data-visor-img>
      <figcaption data-visor-pie></figcaption>
    </figure>
    <button type="button" class="visor__nav visor__nav--next" data-visor-next aria-label="Foto siguiente">${icon('chevron', { size: 24 })}</button>
  </dialog>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 10. RESEÑAS
 * ------------------------------------------------------------------ */
function estrellas(n) {
  const total = 5;
  const llenas = Math.max(0, Math.min(total, Number(n) || 0));
  let html = `<span class="estrellas" role="img" aria-label="${llenas} de ${total} estrellas">`;
  for (let i = 0; i < total; i += 1) {
    html += `<span class="${i < llenas ? 'estrella is-llena' : 'estrella'}" aria-hidden="true">${icon('estrella', { size: 18, relleno: i < llenas })}</span>`;
  }
  return `${html}</span>`;
}

function resenas(c) {
  const { resenas: data } = c;
  const visibles = (data.resenas || []).filter((r) => r.visible !== false);
  if (!visibles.length) return '';

  const tarjetas = visibles
    .map(
      (r) => `<article class="resena">
        ${estrellas(r.estrellas)}
        <blockquote><p>${esc(r.texto)}</p></blockquote>
        <footer>
          <span class="resena__avatar" aria-hidden="true">${esc((r.nombre || '?').replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '').charAt(0).toUpperCase() || '·')}</span>
          <span class="resena__autor">
            <strong>${esc(r.nombre)}</strong>
            <span>${esc([r.ocasion, r.fecha].filter(Boolean).join(' · '))}</span>
          </span>
        </footer>
      </article>`
    )
    .join('\n      ');

  return `<section class="seccion seccion--resenas" id="resenas">
  <div class="contenedor">
    <header class="seccion__cabecera">
      <p class="seccion__entradilla">${esc(data.entradilla)}</p>
      <h2 class="seccion__titulo">${esc(data.titulo)}</h2>
      <p class="seccion__texto">${esc(data.textoBajoTitulo)}</p>
    </header>

    <div class="rejilla rejilla--resenas">
      ${tarjetas}
    </div>

    ${
      data.enlaceMasResenas
        ? `<div class="seccion__acciones"><a class="boton boton--suave" href="${esc(data.enlaceMasResenas)}" target="_blank" rel="noopener noreferrer">Ver todas las reseñas ${icon('flecha', { size: 16 })}</a></div>`
        : ''
    }
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 11. FAQ
 * ------------------------------------------------------------------ */
function faq(c) {
  const { faq: data } = c;
  const items = data.preguntas
    .map(
      (p, i) => `<div class="faq__item">
        <h3>
          <button type="button" class="faq__pregunta" aria-expanded="false" aria-controls="faq-r-${i}" id="faq-p-${i}">
            <span>${esc(p.pregunta)}</span>
            <span class="faq__chevron" aria-hidden="true">${icon('chevron', { size: 20 })}</span>
          </button>
        </h3>
        <div class="faq__respuesta" id="faq-r-${i}" role="region" aria-labelledby="faq-p-${i}" hidden>
          <p>${esc(p.respuesta)}</p>
        </div>
      </div>`
    )
    .join('\n      ');

  return `<section class="seccion seccion--faq" id="faq">
  <div class="contenedor contenedor--estrecho">
    <header class="seccion__cabecera">
      <p class="seccion__entradilla">${esc(data.entradilla)}</p>
      <h2 class="seccion__titulo">${esc(data.titulo)}</h2>
    </header>

    <div class="faq">
      ${items}
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ *
 * 12. CTA FINAL
 * ------------------------------------------------------------------ */
function ctaFinal(c) {
  const { site } = c;
  return `<section class="cta-final" aria-labelledby="cta-titulo">
  <div class="contenedor cta-final__interior">
    <p class="cta-final__entradilla">${icon('regalo', { size: 18 })} Encargos abiertos</p>
    <h2 class="cta-final__titulo" id="cta-titulo">¿Tienes una celebración?</h2>
    <p class="cta-final__texto">Cuéntanos qué necesitas y prepararemos algo especial para ti.</p>
    <div class="cta-final__acciones">
      <a class="boton boton--principal boton--lg" href="#encargar">${icon('tarta', { size: 20 })} Encargar una tarta</a>
      <a class="boton boton--claro boton--lg" href="#contacto">${icon('telefono', { size: 20 })} Contactar</a>
    </div>
    <p class="cta-final__pie">${icon('ubicacion', { size: 16 })} ${esc(site.contacto.direccionCompleta)} · ${icon('reloj', { size: 16 })} ${esc(site.horario.resumen)}</p>
  </div>
</section>`;
}

module.exports = {
  hero,
  tiraConfianza,
  productos,
  personalizadas,
  formulario,
  contacto,
  ubicacion,
  sobreNosotros,
  galeria,
  resenas,
  faq,
  ctaFinal
};

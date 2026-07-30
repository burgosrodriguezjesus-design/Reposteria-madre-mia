/* =============================================================
   Pastelería — JavaScript de la web
   Sin librerías. Todo el contenido funciona también sin JS:
   aquí solo se añaden mejoras (menú, filtros, galería, formulario).
   ============================================================= */
(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  const menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------ 1. Cabecera y menú */
  const cabecera = $('[data-cabecera]');
  const botonMenu = $('[data-menu]');
  const nav = $('#nav-principal');
  const velo = $('[data-velo]');

  if (cabecera) {
    const alHacerScroll = () => cabecera.classList.toggle('is-fijada', window.scrollY > 8);
    alHacerScroll();
    window.addEventListener('scroll', alHacerScroll, { passive: true });
  }

  function cerrarMenu() {
    if (!nav) return;
    nav.classList.remove('is-abierto');
    botonMenu.setAttribute('aria-expanded', 'false');
    botonMenu.setAttribute('aria-label', 'Abrir menú');
    document.body.classList.remove('menu-abierto');
    if (velo) velo.hidden = true;
  }

  function abrirMenu() {
    nav.classList.add('is-abierto');
    botonMenu.setAttribute('aria-expanded', 'true');
    botonMenu.setAttribute('aria-label', 'Cerrar menú');
    document.body.classList.add('menu-abierto');
    if (velo) velo.hidden = false;
    const primer = $('a', nav);
    if (primer) primer.focus({ preventScroll: true });
  }

  if (botonMenu && nav) {
    botonMenu.addEventListener('click', () => {
      const abierto = botonMenu.getAttribute('aria-expanded') === 'true';
      if (abierto) { cerrarMenu(); botonMenu.focus(); } else { abrirMenu(); }
    });
    if (velo) velo.addEventListener('click', cerrarMenu);
    $$('a', nav).forEach((a) => a.addEventListener('click', cerrarMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-abierto')) { cerrarMenu(); botonMenu.focus(); }
    });
    // El menú lateral solo existe en móvil: al volver a escritorio se restablece.
    window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => { if (e.matches) cerrarMenu(); });

    // Retiene el foco dentro del menú abierto.
    nav.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !nav.classList.contains('is-abierto')) return;
      const focos = $$('a, button', nav).filter((el) => el.offsetParent !== null);
      if (!focos.length) return;
      const primero = focos[0];
      const ultimo = focos[focos.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    });
  }

  /* ------------------------------- 2. Enlace activo según la sección */
  const enlacesNav = $$('.nav__lista a[href^="/#"], .nav__lista a[href^="#"]');
  const secciones = enlacesNav
    .map((a) => document.getElementById(a.getAttribute('href').split('#')[1]))
    .filter(Boolean);

  if (secciones.length && 'IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          enlacesNav.forEach((a) => {
            const activo = a.getAttribute('href').endsWith('#' + entrada.target.id);
            a.classList.toggle('is-activo', activo);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    secciones.forEach((s) => observador.observe(s));
  }

  /* ------------------------------------------ 3. Filtros de productos */
  const filtros = $$('.filtro');
  const productos = $$('#lista-productos .tarjeta');
  const avisoVacio = $('[data-vacio]');

  if (filtros.length && productos.length) {
    filtros.forEach((boton) => {
      boton.addEventListener('click', () => {
        const categoria = boton.dataset.filtro;
        filtros.forEach((b) => {
          const activo = b === boton;
          b.classList.toggle('is-activo', activo);
          b.setAttribute('aria-pressed', String(activo));
        });
        let visibles = 0;
        productos.forEach((p) => {
          const mostrar = categoria === 'todos' || p.dataset.categoria === categoria;
          p.hidden = !mostrar;
          if (mostrar) visibles += 1;
        });
        if (avisoVacio) avisoVacio.hidden = visibles !== 0;
      });
    });
  }

  /* --------------------------------------------------------- 4. FAQ */
  $$('.faq__pregunta').forEach((boton) => {
    boton.addEventListener('click', () => {
      const abierto = boton.getAttribute('aria-expanded') === 'true';
      const respuesta = document.getElementById(boton.getAttribute('aria-controls'));
      boton.setAttribute('aria-expanded', String(!abierto));
      if (respuesta) respuesta.hidden = abierto;
    });
  });

  /* ------------------------------------------- 5. Galería con visor */
  const visor = $('[data-visor]');
  const items = $$('.galeria__item');

  if (visor && items.length && typeof visor.showModal === 'function') {
    const imgVisor = $('[data-visor-img]', visor);
    const pieVisor = $('[data-visor-pie]', visor);
    let indice = 0;

    const fuentes = items.map((item) => {
      const img = $('img', item);
      return { src: img.getAttribute('src'), alt: img.getAttribute('alt') || '' };
    });

    function mostrar(i) {
      indice = (i + fuentes.length) % fuentes.length;
      imgVisor.setAttribute('src', fuentes[indice].src);
      imgVisor.setAttribute('alt', fuentes[indice].alt);
      pieVisor.textContent = `${fuentes[indice].alt} · ${indice + 1} de ${fuentes.length}`;
    }

    items.forEach((item, i) => {
      item.addEventListener('click', () => { mostrar(i); visor.showModal(); });
    });

    $('[data-visor-cerrar]', visor).addEventListener('click', () => visor.close());
    $('[data-visor-prev]', visor).addEventListener('click', () => mostrar(indice - 1));
    $('[data-visor-next]', visor).addEventListener('click', () => mostrar(indice + 1));

    visor.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); mostrar(indice - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); mostrar(indice + 1); }
    });

    // Cerrar pulsando fuera de la imagen.
    visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });

    // Devuelve el foco a la miniatura al cerrar.
    visor.addEventListener('close', () => { if (items[indice]) items[indice].focus({ preventScroll: true }); });

    // Deslizar en móvil.
    let inicioX = null;
    visor.addEventListener('touchstart', (e) => { inicioX = e.changedTouches[0].clientX; }, { passive: true });
    visor.addEventListener('touchend', (e) => {
      if (inicioX === null) return;
      const dif = e.changedTouches[0].clientX - inicioX;
      if (Math.abs(dif) > 55) mostrar(indice + (dif < 0 ? 1 : -1));
      inicioX = null;
    }, { passive: true });
  }

  /* ------------------------------------------ 6. Cookies y mapa */
  const CLAVE_COOKIES = 'pasteleria:cookies';
  const banner = $('[data-cookies]');
  const mapa = $('[data-mapa]');

  function cargarMapa() {
    if (!mapa || mapa.dataset.cargado === 'true') return;
    const iframe = document.createElement('iframe');
    iframe.src = mapa.dataset.src;
    iframe.title = 'Mapa con la ubicación de la tienda';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.setAttribute('allowfullscreen', '');
    mapa.appendChild(iframe);
    mapa.dataset.cargado = 'true';
    const aviso = $('[data-mapa-aviso]', mapa);
    if (aviso) aviso.remove();
  }

  let consentimiento = null;
  try { consentimiento = localStorage.getItem(CLAVE_COOKIES); } catch (e) { /* modo privado */ }

  if (consentimiento === 'aceptadas') {
    cargarMapa();
  } else if (banner && consentimiento !== 'esenciales') {
    // Se muestra sin bloquear la lectura del contenido.
    window.setTimeout(() => { banner.hidden = false; }, 1200);
  }

  function guardar(valor) {
    try { localStorage.setItem(CLAVE_COOKIES, valor); } catch (e) { /* ignorar */ }
    if (banner) banner.hidden = true;
  }

  const btnAceptar = $('[data-cookies-aceptar]');
  const btnRechazar = $('[data-cookies-rechazar]');
  if (btnAceptar) btnAceptar.addEventListener('click', () => { guardar('aceptadas'); cargarMapa(); });
  if (btnRechazar) btnRechazar.addEventListener('click', () => guardar('esenciales'));

  const btnMapa = $('[data-cargar-mapa]');
  if (btnMapa) btnMapa.addEventListener('click', cargarMapa);

  /* ------------------------------------------- 7. Formulario de encargo */
  const form = $('#form-encargo');

  if (form) {
    const estado = $('[data-estado]', form);
    const exito = $('#form-exito');
    const inputFecha = $('#fecha', form);
    const inputArchivo = $('[data-archivo]', form);
    const nombreArchivo = $('[data-nombre-archivo]', form);
    const MAX_ARCHIVO = 5 * 1024 * 1024;

    // No se pueden pedir tartas para ayer.
    if (inputFecha) {
      const hoy = new Date();
      hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
      inputFecha.min = hoy.toISOString().slice(0, 10);
    }

    if (inputArchivo && nombreArchivo) {
      inputArchivo.addEventListener('change', () => {
        const archivo = inputArchivo.files && inputArchivo.files[0];
        nombreArchivo.textContent = archivo ? archivo.name : 'Adjuntar una foto';
        marcarError('referencia', !!(archivo && archivo.size > MAX_ARCHIVO));
      });
    }

    function marcarError(nombre, hayError) {
      const campo = form.elements[nombre];
      const mensaje = $(`[data-error-de="${nombre}"]`, form);
      if (campo) campo.setAttribute('aria-invalid', hayError ? 'true' : 'false');
      if (mensaje) mensaje.hidden = !hayError;
    }

    function validar() {
      const errores = [];
      const obligatorios = ['nombre', 'telefono', 'fecha'];

      obligatorios.forEach((nombre) => {
        const campo = form.elements[nombre];
        const vacio = !campo.value.trim();
        marcarError(nombre, vacio);
        if (vacio) errores.push(campo);
      });

      const email = form.elements.email;
      const emailMal = email.value.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
      marcarError('email', emailMal);
      if (emailMal) errores.push(email);

      const tel = form.elements.telefono;
      const digitos = tel.value.replace(/[^0-9]/g, '');
      if (tel.value.trim() && digitos.length < 9) { marcarError('telefono', true); errores.push(tel); }

      const privacidad = form.elements.privacidad;
      marcarError('privacidad', !privacidad.checked);
      if (!privacidad.checked) errores.push(privacidad);

      const archivo = inputArchivo && inputArchivo.files && inputArchivo.files[0];
      if (archivo && archivo.size > MAX_ARCHIVO) { marcarError('referencia', true); errores.push(inputArchivo); }

      return errores;
    }

    function resumen(datos) {
      const etiquetas = {
        nombre: 'Nombre',
        telefono: 'Teléfono',
        email: 'Email',
        fecha: 'Fecha de recogida',
        celebracion: 'Celebración',
        personas: 'Nº de personas',
        tipoTarta: 'Tipo de tarta',
        sabor: 'Sabor',
        relleno: 'Relleno',
        diseno: 'Diseño / temática',
        textoTarta: 'Texto en la tarta',
        presupuesto: 'Presupuesto aproximado',
        adicional: 'Información adicional'
      };
      const lineas = ['*Solicitud de presupuesto desde la web*', ''];
      Object.keys(etiquetas).forEach((clave) => {
        let valor = (datos.get(clave) || '').toString().trim();
        // La fecha se envía como aaaa-mm-dd: se muestra como dd/mm/aaaa.
        if (clave === 'fecha' && /^\d{4}-\d{2}-\d{2}$/.test(valor)) {
          const [a, m, d] = valor.split('-');
          valor = `${d}/${m}/${a}`;
        }
        if (valor) lineas.push(`${etiquetas[clave]}: ${valor}`);
      });
      if (inputArchivo && inputArchivo.files && inputArchivo.files[0]) {
        lineas.push('', '(Te envío también una foto de referencia)');
      }
      return lineas.join('\n');
    }

    function mostrarExito() {
      if (!exito) return;
      form.hidden = true;
      exito.hidden = false;
      exito.focus();
      exito.scrollIntoView({ behavior: menosMovimiento ? 'auto' : 'smooth', block: 'center' });
    }

    const botonNueva = $('[data-nueva-solicitud]');
    if (botonNueva) {
      botonNueva.addEventListener('click', () => {
        form.reset();
        if (nombreArchivo) nombreArchivo.textContent = 'Adjuntar una foto';
        if (estado) { estado.hidden = true; estado.textContent = ''; }
        exito.hidden = true;
        form.hidden = false;
        form.elements.nombre.focus();
        form.scrollIntoView({ behavior: menosMovimiento ? 'auto' : 'smooth', block: 'start' });
      });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Trampa antispam: si está rellena, no hacemos nada.
      if (form.elements.empresa && form.elements.empresa.value) return;

      const errores = validar();
      if (errores.length) {
        if (estado) {
          estado.hidden = false;
          estado.dataset.tipo = 'error';
          estado.textContent = 'Revisa los campos marcados para poder enviar la solicitud.';
        }
        errores[0].focus();
        errores[0].scrollIntoView({ behavior: menosMovimiento ? 'auto' : 'smooth', block: 'center' });
        return;
      }

      const boton = $('button[type="submit"]', form);
      const datos = new FormData(form);
      datos.delete('empresa');
      const endpoint = form.dataset.endpoint;

      if (endpoint) {
        boton.disabled = true;
        if (estado) { estado.hidden = false; estado.dataset.tipo = 'info'; estado.textContent = 'Enviando tu solicitud...'; }
        try {
          const respuesta = await fetch(endpoint, { method: 'POST', body: datos, headers: { Accept: 'application/json' } });
          if (!respuesta.ok) throw new Error('Respuesta no válida');
          mostrarExito();
        } catch (err) {
          if (estado) {
            estado.hidden = false;
            estado.dataset.tipo = 'error';
            estado.textContent = 'No hemos podido enviar la solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.';
          }
        } finally {
          boton.disabled = false;
        }
        return;
      }

      // Sin servidor: se abre WhatsApp o el correo con la solicitud redactada.
      const texto = resumen(datos);
      const metodo = form.dataset.metodo === 'email' ? 'email' : 'whatsapp';
      let destino;
      if (metodo === 'email') {
        destino = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Solicitud de presupuesto de tarta')}&body=${encodeURIComponent(texto)}`;
      } else {
        destino = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(texto)}`;
      }
      window.open(destino, metodo === 'email' ? '_self' : '_blank', 'noopener');
      mostrarExito();
    });
  }

  /* ------------------------------------------- 8. Animaciones sutiles */
  if (!menosMovimiento) {
    // Los elementos aparecen suavemente al llegar a ellos. Se recorren en
    // orden del documento y se corta en el primero que aún no toca, así el
    // cálculo es mínimo aunque se haga scroll muy rápido o se salte con un
    // enlace ancla (nunca se queda contenido invisible).
    const animables = $$(
      '.seccion__cabecera, .tarjeta, .ocasion, .paso, .contacto__tarjeta, .resena, .faq__item, .sobre__texto, .sobre__media, .encargo__intro, .formulario, .ubicacion__caja, .galeria__item, .tira__item'
    );
    animables.forEach((el) => el.classList.add('revelar'));

    let pendientes = animables;
    let programado = false;

    function revelar() {
      programado = false;
      const limite = window.innerHeight * 0.92;
      pendientes = pendientes.filter((el) => {
        if (el.getBoundingClientRect().top >= limite) return true;
        el.classList.add('is-visible');
        return false;
      });
      if (!pendientes.length) {
        window.removeEventListener('scroll', alDesplazar);
        window.removeEventListener('resize', alDesplazar);
      }
    }

    function alDesplazar() {
      if (programado) return;
      programado = true;
      window.requestAnimationFrame(revelar);
    }

    window.addEventListener('scroll', alDesplazar, { passive: true });
    window.addEventListener('resize', alDesplazar);
    window.addEventListener('load', alDesplazar);
    revelar();
  }

  /* --------------------------------- 9. Año en curso en textos legales */
  $$('[data-anio]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();

'use strict';

const { esc } = require('../lib/utils');

/**
 * Textos legales base para una tienda física en España (LSSI-CE + RGPD).
 * IMPORTANTE: son plantillas de partida. Revísalas y complétalas con los
 * datos reales del titular antes de publicar la web.
 */

function envoltorio(titulo, actualizado, cuerpo) {
  return `<section class="pagina-legal">
  <div class="contenedor contenedor--estrecho">
    <p class="seccion__entradilla">Información legal</p>
    <h1 class="pagina-legal__titulo">${esc(titulo)}</h1>
    <p class="pagina-legal__fecha">Última actualización: ${esc(actualizado)}</p>
    <div class="prosa">
      ${cuerpo}
    </div>
    <p class="pagina-legal__volver"><a href="/">&larr; Volver al inicio</a></p>
  </div>
</section>`;
}

function privacidad(site) {
  const l = site.legal;
  return envoltorio(
    'Política de privacidad',
    l.actualizado,
    `<h2>Responsable del tratamiento</h2>
      <ul>
        <li><strong>Titular:</strong> ${esc(l.titular)}</li>
        <li><strong>NIF/CIF:</strong> ${esc(l.nif)}</li>
        <li><strong>Domicilio:</strong> ${esc(l.domicilioFiscal)}</li>
        <li><strong>Email:</strong> ${esc(l.emailLegal)}</li>
        <li><strong>Teléfono:</strong> ${esc(site.contacto.telefono)}</li>
      </ul>

      <h2>¿Qué datos tratamos y con qué finalidad?</h2>
      <p>Tratamos los datos que nos facilitas a través del formulario de solicitud de presupuesto (nombre, teléfono, email, fecha e información sobre el encargo, así como la imagen de referencia que adjuntes voluntariamente) con la única finalidad de <strong>atender tu solicitud, elaborar el presupuesto y gestionar el encargo</strong> si finalmente lo confirmas.</p>
      <p>Si nos escribes por WhatsApp, teléfono o email, tratamos los datos necesarios para responderte.</p>

      <h2>Legitimación</h2>
      <p>La base legal es tu <strong>consentimiento</strong>, que otorgas al marcar la casilla de aceptación del formulario, y la <strong>aplicación de medidas precontractuales</strong> a petición tuya (la elaboración del presupuesto).</p>

      <h2>Conservación</h2>
      <p>Conservamos los datos el tiempo necesario para gestionar tu solicitud y, si se convierte en un pedido, durante los plazos legales aplicables en materia fiscal y contable. Después se suprimen.</p>

      <h2>Destinatarios</h2>
      <p>No cedemos tus datos a terceros, salvo obligación legal. Los datos pueden estar alojados en los proveedores tecnológicos que dan soporte a esta web y al correo electrónico, que actúan como encargados del tratamiento.</p>

      <h2>Tus derechos</h2>
      <p>Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a <a href="mailto:${esc(l.emailLegal)}">${esc(l.emailLegal)}</a>, indicando qué derecho quieres ejercer. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>).</p>

      <h2>Menores de edad</h2>
      <p>El formulario está dirigido a personas mayores de 14 años. Si eres menor, pide a tu padre, madre o tutor que realice la solicitud.</p>

      <div class="aviso aviso--legal"><p><strong>Nota para el titular de la web:</strong> revisa este texto con tu asesoría antes de publicarlo y completa los datos entre corchetes. Si en el futuro añades analítica, publicidad o formularios adicionales, deberás actualizarlo.</p></div>`
  );
}

function cookies(site) {
  const l = site.legal;
  return envoltorio(
    'Política de cookies',
    l.actualizado,
    `<h2>¿Qué son las cookies?</h2>
      <p>Las cookies son pequeños archivos que un sitio web guarda en tu dispositivo cuando lo visitas. Sirven, entre otras cosas, para recordar tus preferencias.</p>

      <h2>Cookies que utiliza esta web</h2>
      <p>Esta web <strong>no utiliza cookies de analítica ni de publicidad</strong>. Únicamente guardamos en tu navegador tu decisión sobre el aviso de cookies, mediante almacenamiento local técnico, para no volver a mostrártelo.</p>

      <h3>Cookies de terceros</h3>
      <table class="tabla">
        <thead><tr><th>Servicio</th><th>Finalidad</th><th>Más información</th></tr></thead>
        <tbody>
          <tr>
            <td>Google Maps</td>
            <td>Mostrar el mapa con la ubicación de la tienda. Solo se carga si pulsas «Ver el mapa» o aceptas el aviso de cookies.</td>
            <td><a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">Política de Google</a></td>
          </tr>
          <tr>
            <td>Google Fonts</td>
            <td>Carga de las tipografías de la web.</td>
            <td><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Política de Google</a></td>
          </tr>
        </tbody>
      </table>

      <h2>Cómo gestionar las cookies</h2>
      <p>Puedes bloquear o eliminar las cookies desde la configuración de tu navegador. Si rechazas el aviso, el mapa no se cargará automáticamente y podrás seguir consultando la dirección y el enlace directo a Google Maps.</p>

      <div class="aviso aviso--legal"><p><strong>Nota para el titular de la web:</strong> si más adelante instalas Google Analytics, el píxel de Meta u otras herramientas de seguimiento, deberás actualizar esta página y el aviso de cookies.</p></div>`
  );
}

function avisoLegal(site) {
  const l = site.legal;
  return envoltorio(
    'Aviso legal',
    l.actualizado,
    `<h2>Datos identificativos</h2>
      <p>En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se informa de los siguientes datos:</p>
      <ul>
        <li><strong>Titular:</strong> ${esc(l.titular)}</li>
        <li><strong>NIF/CIF:</strong> ${esc(l.nif)}</li>
        <li><strong>Domicilio:</strong> ${esc(l.domicilioFiscal)}</li>
        <li><strong>Establecimiento:</strong> ${esc(site.contacto.direccionCompleta)}</li>
        <li><strong>Email:</strong> ${esc(l.emailLegal)}</li>
        <li><strong>Teléfono:</strong> ${esc(site.contacto.telefono)}</li>
      </ul>

      <h2>Objeto de la web</h2>
      <p>Esta web es un sitio informativo de la pastelería ${esc(site.negocio.nombre)}. <strong>No es una tienda online</strong>: desde aquí no se realizan pagos ni se formalizan compras. El formulario de encargo es una solicitud de presupuesto sin coste ni compromiso; el pedido solo queda confirmado cuando la tienda contacta con el cliente y ambas partes acuerdan producto, precio y fecha.</p>

      <h2>Precios y disponibilidad</h2>
      <p>Los precios y productos mostrados son orientativos y pueden variar en función del tamaño, el diseño y la disponibilidad de materia prima. La información sobre alérgenos mostrada en la web es orientativa: consúltanos siempre en tienda antes de realizar el pedido si existe alguna alergia o intolerancia.</p>

      <h2>Propiedad intelectual</h2>
      <p>Los textos, fotografías, logotipos y demás contenidos de esta web pertenecen a su titular o se utilizan con autorización. No está permitida su reproducción sin consentimiento previo.</p>

      <h2>Responsabilidad</h2>
      <p>El titular no se responsabiliza del uso que los usuarios hagan de la información contenida en la web ni de los daños derivados de un uso indebido, ni del contenido de las webs de terceros enlazadas.</p>

      <h2>Legislación aplicable</h2>
      <p>Esta web se rige por la legislación española.</p>

      <div class="aviso aviso--legal"><p><strong>Nota para el titular de la web:</strong> completa los datos entre corchetes y revisa el texto con tu asesoría antes de publicarlo.</p></div>`
  );
}

module.exports = { privacidad, cookies, avisoLegal };

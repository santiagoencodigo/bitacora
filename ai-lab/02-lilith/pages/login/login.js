// ============================================================
// LILITH STREETWEAR — pages/login/login.js · Fase 7
// ------------------------------------------------------------
// Login simulado: acepta cualquier nombre no vacío, guarda la
// sesión en sessionStorage y vuelve a la página anterior.
// La contraseña es decorativa y no se guarda.
// ============================================================

(function () {
  const wrapForm = document.querySelector('[data-lil-login-form-wrap]');
  const wrapSession = document.querySelector('[data-lil-login-session]');
  const sessionName = document.querySelector('[data-lil-login-session-name]');
  const btnLogout = document.querySelector('[data-lil-login-logout]');
  const form = document.querySelector('[data-lil-login-form]');
  const inputNombre = document.querySelector('[data-lil-login-nombre]');
  const inputPassword = document.querySelector('[data-lil-login-password]');

  // ----------------------------------------------------------
  // Calcular destino tras iniciar sesión
  // ----------------------------------------------------------
  function obtenerDestino() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('redirect');

    if (raw) {
      try {
        const url = new URL(raw, window.location.href);
        if (
          url.origin === window.location.origin &&
          !url.pathname.endsWith('/pages/login/index.html')
        ) {
          return url.href;
        }
      } catch (e) { /* ignorar */ }
    }

    if (document.referrer) {
      try {
        const ref = new URL(document.referrer);
        if (
          ref.origin === window.location.origin &&
          !ref.pathname.endsWith('/pages/login/index.html')
        ) {
          return ref.href;
        }
      } catch (e) { /* ignorar */ }
    }

    return LIL_URLS.INICIO;
  }

  // ----------------------------------------------------------
  // Pintar estado según sesión
  // ----------------------------------------------------------
  function renderEstado() {
    const sesion = Services.getSesion();

    if (sesion) {
      if (wrapForm) wrapForm.hidden = true;
      if (wrapSession) wrapSession.hidden = false;
      if (sessionName) sessionName.textContent = sesion.nombre;
    } else {
      if (wrapForm) wrapForm.hidden = false;
      if (wrapSession) wrapSession.hidden = true;
      if (inputNombre) {
        setTimeout(() => inputNombre.focus(), 50);
      }
    }
  }

  // ----------------------------------------------------------
  // Enviar formulario
  // ----------------------------------------------------------
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = (inputNombre ? inputNombre.value : '').trim();

      if (!nombre) {
        lilToast('Escribe tu nombre para continuar.', 'warn');
        if (inputNombre) inputNombre.focus();
        return;
      }

      const sesion = Services.iniciarSesion(nombre);
      if (!sesion) {
        lilToast('No se pudo iniciar la sesión.', 'warn');
        return;
      }

      // La contraseña se ignora a propósito (decorativa)
      if (inputPassword) inputPassword.value = '';

      lilToast(`Bienvenido, ${sesion.nombre}.`, 'ok');

      const destino = obtenerDestino();
      setTimeout(() => {
        window.location.href = destino;
      }, 350);
    });
  }

  // ----------------------------------------------------------
  // Cerrar sesión desde este estado
  // ----------------------------------------------------------
  if (btnLogout) {
    btnLogout.addEventListener('click', () => {
      Services.cerrarSesion();
      lilToast('Sesión cerrada.', 'ok');
      renderEstado();
    });
  }

  // ----------------------------------------------------------
  // Arranque
  // ----------------------------------------------------------
  function init() {
    renderEstado();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
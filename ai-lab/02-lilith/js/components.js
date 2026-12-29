// ============================================================
// LILITH STREETWEAR — js/components.js · Fase 3
// ------------------------------------------------------------
// Header (topbar + navbar + buscador), footer, modales, toasts
// y utilidades de UI reutilizables. Depende de data.js y services.js.
// ============================================================

// ------------------------------------------------------------
// 1. Constantes de URL (fáciles de editar)
// ------------------------------------------------------------
const LIL_URLS = Object.freeze({
  INICIO:       BASE + 'index.html',
  CATALOGO:     BASE + 'pages/catalogo/index.html',
  PRODUCTO:     BASE + 'pages/producto/index.html',
  CARRITO:      BASE + 'pages/carrito/index.html',
  LOGIN:        BASE + 'pages/login/index.html',
  BITACORA:     'https://santiagoencodigo.github.io/bitacora/',
  ANALISIS:     'https://santiagoencodigo.github.io/analisis-y-desarrollo-de-software/',
  GITHUB:       'https://github.com/santiagoencodigo',
  LINKEDIN:     'https://www.linkedin.com/in/santiago-mu%C3%B1eton-hernandez/',
  GOOGLE_CLONE: 'https://santiagoencodigo.github.io/bitacora/projects/03-google-clone/components/results.html?q=',
});

// ------------------------------------------------------------
// 2. Placeholders SVG (fallback si falta una imagen)
// ------------------------------------------------------------
function crearPlaceholderPrenda(categoria) {
  const etiqueta = (ETIQUETAS_CATEGORIA && ETIQUETAS_CATEGORIA[categoria]) || 'Lilith';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">
      <rect width="300" height="400" fill="#141414"/>
      <rect x="12" y="12" width="276" height="376" rx="12" fill="none" stroke="#333" stroke-dasharray="6 6"/>
      <circle cx="150" cy="150" r="46" fill="none" stroke="#B3001B" stroke-width="2"/>
      <path d="M104 150 A46 46 0 1 0 196 150 A36 36 0 1 1 104 150 Z" fill="#F2EFE9" opacity="0.85"/>
      <text x="150" y="270" text-anchor="middle" fill="#F2EFE9" opacity="0.65"
            font-family="Space Grotesk, sans-serif" font-size="14" letter-spacing="3">${etiqueta.toUpperCase()}</text>
    </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function crearPlaceholderModelo() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">
      <rect width="600" height="800" fill="#151515"/>
      <circle cx="300" cy="230" r="86" fill="#242424"/>
      <path d="M180 620 C190 420 410 420 420 620 Z" fill="#1f1f1f"/>
      <text x="300" y="710" text-anchor="middle" fill="#F2EFE9" opacity="0.55"
            font-family="Pirata One, serif" font-size="34" letter-spacing="4">LILITH</text>
    </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function crearPlaceholderLogo() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="12" fill="#0A0A0A"/>
      <path d="M32 10 A22 22 0 1 0 54 32 A16 16 0 1 1 32 10 Z" fill="#F2EFE9"/>
      <path d="M14 34 L28 40 L14 46 Z M50 34 L36 40 L50 46 Z" fill="#B3001B"/>
    </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// Asigna un placeholder a una <img> si la imagen real falla.
function aplicarFallbackImagen(img, tipo = 'prenda', categoria = 'jeans') {
  if (!img) return;
  img.addEventListener('error', function manejarError() {
    img.removeEventListener('error', manejarError);
    if (tipo === 'modelo') img.src = crearPlaceholderModelo();
    else if (tipo === 'logo') img.src = crearPlaceholderLogo();
    else img.src = crearPlaceholderPrenda(categoria);
  }, { once: true });
}

// ------------------------------------------------------------
// 3. Toasts (reemplazo de alert)
// ------------------------------------------------------------
function obtenerContenedorToasts() {
  let cont = document.querySelector('.lil-toast-container');
  if (!cont) {
    cont = document.createElement('div');
    cont.className = 'lil-toast-container';
    cont.setAttribute('aria-live', 'polite');
    document.body.appendChild(cont);
  }
  return cont;
}

function lilToast(mensaje, tipo = 'ok', duracion = 3200) {
  const cont = obtenerContenedorToasts();
  const toast = document.createElement('div');
  toast.className = `lil-toast ${tipo === 'warn' ? 'lil-toast--warn' : 'lil-toast--ok'}`;
  toast.setAttribute('role', 'status');

  const icono = document.createElement('i');
  icono.className = tipo === 'warn' ? 'bi bi-exclamation-circle' : 'bi bi-check-circle';
  icono.setAttribute('aria-hidden', 'true');

  const texto = document.createElement('span');
  texto.textContent = mensaje;

  toast.append(icono, texto);
  cont.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('is-closing');
    setTimeout(() => toast.remove(), 200);
  }, duracion);
}

// ------------------------------------------------------------
// 4. Modal reutilizable (sin alert, compatible Bootstrap 5)
// ------------------------------------------------------------
function lilModal({ titulo = 'Lilith', cuerpoHtml = '', botonTexto = 'Entendido', onCerrar = null }) {
  let modalEl = document.getElementById('lil-modal-global');

  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'lil-modal-global';
    modalEl.className = 'modal fade lil-modal';
    modalEl.tabIndex = -1;
    modalEl.setAttribute('aria-hidden', 'true');
    modalEl.innerHTML = `
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content position-relative">
          <button type="button" class="lil-modal__close" data-bs-dismiss="modal" aria-label="Cerrar">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
          <div class="modal-header">
            <h2 class="modal-title" data-lil-modal-title></h2>
          </div>
          <div class="modal-body" data-lil-modal-body></div>
          <div class="modal-footer">
            <button type="button" class="lil-btn lil-btn--primary lil-btn--sm" data-bs-dismiss="modal" data-lil-modal-ok>
              Entendido
            </button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modalEl);
  }

  modalEl.querySelector('[data-lil-modal-title]').textContent = titulo;
  modalEl.querySelector('[data-lil-modal-body]').innerHTML = cuerpoHtml;
  const btnOk = modalEl.querySelector('[data-lil-modal-ok]');
  btnOk.textContent = botonTexto;

  if (window.bootstrap && window.bootstrap.Modal) {
    const instancia = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    if (onCerrar) {
      modalEl.addEventListener('hidden.bs.modal', function unaVez() {
        modalEl.removeEventListener('hidden.bs.modal', unaVez);
        onCerrar();
      });
    }
    instancia.show();
  } else {
    // Fallback mínimo si Bootstrap JS no está cargado
    modalEl.classList.add('show');
    modalEl.style.display = 'block';
    modalEl.style.backgroundColor = 'rgba(0,0,0,.65)';
    const cerrar = () => {
      modalEl.classList.remove('show');
      modalEl.style.display = 'none';
      if (onCerrar) onCerrar();
    };
    modalEl.querySelectorAll('[data-bs-dismiss="modal"]').forEach((b) => {
      b.onclick = cerrar;
    });
  }
}

// ------------------------------------------------------------
// 5. Mini carrusel superior (topbar)
// ------------------------------------------------------------
function initTopbar() {
  const topbar = document.querySelector('[data-lil-topbar]');
  if (!topbar) return;

  const slides = Array.from(topbar.querySelectorAll('.lil-topbar__slide'));
  const dots = Array.from(topbar.querySelectorAll('.lil-topbar__dot'));
  const btnPrev = topbar.querySelector('.lil-topbar__arrow--prev');
  const btnNext = topbar.querySelector('.lil-topbar__arrow--next');
  if (slides.length < 2) return;

  let actual = 0;
  let timer = null;
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function mostrar(indice) {
    actual = (indice + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === actual));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === actual));
  }

  function iniciarAuto() {
    if (reducido) return;
    detenerAuto();
    timer = setInterval(() => mostrar(actual + 1), 4500);
  }

  function detenerAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  if (btnPrev) btnPrev.addEventListener('click', () => { mostrar(actual - 1); iniciarAuto(); });
  if (btnNext) btnNext.addEventListener('click', () => { mostrar(actual + 1); iniciarAuto(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { mostrar(i); iniciarAuto(); }));

  // Swipe táctil / mouse
  let xInicio = null;
  topbar.addEventListener('pointerdown', (e) => { xInicio = e.clientX; });
  topbar.addEventListener('pointerup', (e) => {
    if (xInicio === null) return;
    const delta = e.clientX - xInicio;
    xInicio = null;
    if (Math.abs(delta) > 35) {
      mostrar(delta < 0 ? actual + 1 : actual - 1);
      iniciarAuto();
    }
  });

  topbar.addEventListener('mouseenter', detenerAuto);
  topbar.addEventListener('mouseleave', iniciarAuto);
  mostrar(0);
  iniciarAuto();
}

// ------------------------------------------------------------
// 6. Header + buscador en vivo + sesión + carrito
// ------------------------------------------------------------
function construirHeaderHtml() {
  const logoFallback = crearPlaceholderLogo();
  const logoSrc = rutaImg('logo/logo-lilith.png');

  return `
    <header class="lil-header" id="lil-header-interno">
      <!-- 6.1 Mini carrusel superior -->
      <div class="lil-topbar" data-lil-topbar aria-label="Enlaces destacados">
        <button type="button" class="lil-topbar__arrow lil-topbar__arrow--prev" aria-label="Anterior">
          <i class="bi bi-chevron-left" aria-hidden="true"></i>
        </button>

        <a class="lil-topbar__slide is-active" href="${LIL_URLS.CATALOGO}">LILITH</a>
        <a class="lil-topbar__slide" href="${LIL_URLS.BITACORA}" target="_blank" rel="noopener">BITÁCORA</a>
        <a class="lil-topbar__slide" href="${LIL_URLS.ANALISIS}" target="_blank" rel="noopener">ANÁLISIS Y DESARROLLO DE SOFTWARE</a>

        <button type="button" class="lil-topbar__arrow lil-topbar__arrow--next" aria-label="Siguiente">
          <i class="bi bi-chevron-right" aria-hidden="true"></i>
        </button>

        <div class="lil-topbar__dots" aria-hidden="true">
          <span class="lil-topbar__dot is-active"></span>
          <span class="lil-topbar__dot"></span>
          <span class="lil-topbar__dot"></span>
        </div>
      </div>

      <!-- 6.2 Navbar principal -->
      <nav class="lil-nav" aria-label="Navegación principal">
        <a class="lil-nav__brand" href="${LIL_URLS.INICIO}" aria-label="Lilith Streetwear · Inicio">
          <img src="${logoSrc}" alt="Logo de Lilith Streetwear" data-lil-logo>
          <span>LILITH</span>
        </a>

        <div class="lil-nav__search">
          <form class="lil-search" role="search" data-lil-search-form>
            <i class="bi bi-search lil-search__icon" aria-hidden="true"></i>
            <input
              type="search"
              class="lil-search__input"
              placeholder="Buscar prendas…"
              aria-label="Buscar prendas"
              autocomplete="off"
              data-lil-search-input>
          </form>
          <div class="lil-search__results" data-lil-search-results hidden></div>
        </div>

        <div class="lil-nav__actions">
          <button type="button" class="lil-icon-btn" data-lil-login-btn title="Iniciar sesión" aria-label="Iniciar sesión">
            <i class="bi bi-person" aria-hidden="true"></i>
            <span class="lil-icon-btn__text" data-lil-login-name hidden></span>
          </button>

          <a class="lil-icon-btn" href="${LIL_URLS.CARRITO}" title="Carrito" aria-label="Ir al carrito">
            <i class="bi bi-bag" aria-hidden="true"></i>
            <span class="lil-cart-count" data-lil-cart-count hidden>0</span>
          </a>
        </div>
      </nav>
    </header>`;
}

function initHeader() {
  let contenedor = document.getElementById('lil-header');
  if (!contenedor) {
    contenedor = document.createElement('div');
    contenedor.id = 'lil-header';
    document.body.prepend(contenedor);
  }
  contenedor.innerHTML = construirHeaderHtml();

  const logoImg = contenedor.querySelector('[data-lil-logo]');
  aplicarFallbackImagen(logoImg, 'logo');

  initTopbar();
  initBuscador(contenedor);
  initLoginBtn(contenedor);
  actualizarContadorCarrito(contenedor);

  // Escuchar cambios de carrito y sesión para actualizar la navbar
  window.addEventListener(Services.EVENTOS.CARRITO, (e) => {
    actualizarContadorCarrito(contenedor, e.detail && e.detail.contador, true);
  });
  window.addEventListener(Services.EVENTOS.SESION, () => {
    actualizarLoginBtn(contenedor);
  });
}

// --- Buscador en vivo ---
function initBuscador(raiz) {
  const form = raiz.querySelector('[data-lil-search-form]');
  const input = raiz.querySelector('[data-lil-search-input]');
  const panel = raiz.querySelector('[data-lil-search-results]');
  if (!input || !panel || !form) return;

  let ultimoQuery = '';

  function cerrarPanel() {
    panel.hidden = true;
    panel.innerHTML = '';
  }

  function renderResultados(query) {
    const terminos = query.trim();
    if (!terminos) { cerrarPanel(); return; }

    const encontrados = Services.buscar(terminos, 6);
    panel.innerHTML = '';

    if (!encontrados.length) {
      const vacio = document.createElement('div');
      vacio.className = 'lil-search__empty';
      vacio.textContent = 'Sin resultados para "' + terminos + '"';
      panel.appendChild(vacio);
      panel.hidden = false;
      return;
    }

    encontrados.forEach((prenda) => {
      const a = document.createElement('a');
      a.className = 'lil-search__item';
      a.href = `${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(prenda.id)}`;

      const img = document.createElement('img');
      img.className = 'lil-search__thumb';
      img.alt = prenda.nombre;
      img.loading = 'lazy';
      img.src = rutaImg(prenda.imagenPrenda);
      aplicarFallbackImagen(img, 'prenda', prenda.categoria);

      const info = document.createElement('span');
      info.className = 'lil-search__info';

      const nombre = document.createElement('span');
      nombre.className = 'lil-search__name';
      nombre.textContent = prenda.nombre;

      const precio = document.createElement('span');
      precio.className = 'lil-search__price';
      precio.textContent = prenda.precioFormateado;

      info.append(nombre, precio);
      a.append(img, info);
      panel.appendChild(a);
    });

    panel.hidden = false;
  }

  input.addEventListener('input', () => {
    const q = input.value;
    if (q === ultimoQuery) return;
    ultimoQuery = q;
    renderResultados(q);
  });

  input.addEventListener('focus', () => {
    if (input.value.trim()) renderResultados(input.value);
  });

  // Enter lleva al catálogo con ?q=
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    window.location.href = `${LIL_URLS.CATALOGO}?q=${encodeURIComponent(q)}`;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarPanel();
  });

  document.addEventListener('click', (e) => {
    if (!raiz.contains(e.target)) cerrarPanel();
  });
}

// --- Botón de login / logout ---
function actualizarLoginBtn(raiz) {
  const btn = raiz.querySelector('[data-lil-login-btn]');
  const texto = raiz.querySelector('[data-lil-login-name]');
  if (!btn || !texto) return;

  const sesion = Services.getSesion();
  btn.innerHTML = '';

  const icono = document.createElement('i');
  icono.setAttribute('aria-hidden', 'true');

  if (sesion) {
    icono.className = 'bi bi-person-check';
    btn.title = `Sesión de ${sesion.nombre} · Clic para cerrar sesión`;
    btn.setAttribute('aria-label', `Sesión de ${sesion.nombre}. Cerrar sesión`);

    const span = document.createElement('span');
    span.className = 'lil-icon-btn__text';
    span.textContent = sesion.nombre;

    btn.append(icono, span);
  } else {
    icono.className = 'bi bi-person';
    btn.title = 'Iniciar sesión';
    btn.setAttribute('aria-label', 'Iniciar sesión');
    btn.append(icono);

    const span = document.createElement('span');
    span.className = 'lil-icon-btn__text';
    span.hidden = true;
    btn.append(span);
  }
}

function initLoginBtn(raiz) {
  const btn = raiz.querySelector('[data-lil-login-btn]');
  if (!btn) return;

  actualizarLoginBtn(raiz);

  btn.addEventListener('click', () => {
    const sesion = Services.getSesion();
    if (sesion) {
      Services.cerrarSesion();
      lilToast('Sesión cerrada. ¡Hasta pronto!', 'ok');
    
    } else {
      // Guardar la página actual para volver después de iniciar sesión
      const actual = window.location.href;
      const esLogin = actual.includes('/pages/login/');
      window.location.href = esLogin
        ? LIL_URLS.LOGIN
        : LIL_URLS.LOGIN + '?redirect=' + encodeURIComponent(actual);
    }
  });
}

// --- Contador del carrito ---
function actualizarContadorCarrito(raiz, valor, animar = false) {
  const badge = raiz.querySelector('[data-lil-cart-count]');
  if (!badge) return;

  const contador = (typeof valor === 'number')
    ? valor
    : Services.getContadorCarrito();

  badge.textContent = String(contador);
  badge.hidden = contador <= 0;

  if (animar && contador > 0) {
    badge.classList.remove('is-pulsing');
    void badge.offsetWidth; // reinicia animación
    badge.classList.add('is-pulsing');
  }
}

// ------------------------------------------------------------
// 7. Footer
// ------------------------------------------------------------
function construirFooterHtml() {
  const logoSrc = rutaImg('logo/logo-lilith.png');

  return `
    <footer class="lil-footer">
      <div class="lil-container">
        <div class="lil-footer__top">
          <button type="button" class="lil-btn-top" data-lil-volver-arriba>
            Volver arriba <i class="bi bi-arrow-up" aria-hidden="true"></i>
          </button>
        </div>

        <div class="lil-footer__grid">
          <!-- Columna 1 -->
          <div class="lil-footer__col">
            <h3>
              <img src="${logoSrc}" alt="" data-lil-logo-footer>
              Lilith
            </h3>
            <p>
              Esta es una página web que muestra frontend y backend simulado en JavaScript.
              Atentamente, santiagoencodigo.
            </p>
          </div>

          <!-- Columna 2 -->
          <div class="lil-footer__col">
            <h3>santiagoencodigo</h3>
            <ul class="lil-footer__list">
              <li>
                <a href="${LIL_URLS.GITHUB}" target="_blank" rel="noopener">
                  <i class="bi bi-github" aria-hidden="true"></i> GitHub
                </a>
              </li>
              <li>
                <a href="${LIL_URLS.LINKEDIN}" target="_blank" rel="noopener">
                  <i class="bi bi-linkedin" aria-hidden="true"></i> LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <!-- Columna 3 -->
          <div class="lil-footer__col">
            <h3>Proyectos</h3>
            <ul class="lil-footer__list">
              <li>
                <a href="${LIL_URLS.BITACORA}" target="_blank" rel="noopener">
                  <i class="bi bi-journal-text" aria-hidden="true"></i> Bitácora
                </a>
              </li>
              <li>
                <a href="${LIL_URLS.ANALISIS}" target="_blank" rel="noopener">
                  <i class="bi bi-code-slash" aria-hidden="true"></i> Análisis y Desarrollo de Software
                </a>
              </li>
              <li>
                <a href="${LIL_URLS.GOOGLE_CLONE}" target="_blank" rel="noopener">
                  <i class="bi bi-google" aria-hidden="true"></i> Google Clone
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="lil-footer__bottom">
          <span>© ${new Date().getFullYear()} Lilith Streetwear · Bogotá</span>
          <span>Proyecto de portafolio · santiagoencodigo</span>
        </div>
      </div>
    </footer>`;
}

function initFooter() {
  let contenedor = document.getElementById('lil-footer');
  if (!contenedor) {
    contenedor = document.createElement('div');
    contenedor.id = 'lil-footer';
    document.body.appendChild(contenedor);
  }
  contenedor.innerHTML = construirFooterHtml();

  aplicarFallbackImagen(contenedor.querySelector('[data-lil-logo-footer]'), 'logo');

  const btnTop = contenedor.querySelector('[data-lil-volver-arriba]');
  if (btnTop) {
    btnTop.addEventListener('click', () => {
      const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reducido ? 'auto' : 'smooth' });
    });
  }
}

// ------------------------------------------------------------
// 8. Revelado al hacer scroll
// ------------------------------------------------------------
function initReveal() {
  const elementos = document.querySelectorAll('.lil-reveal');
  if (!elementos.length) return;

  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elementos.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('is-visible');
        obs.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elementos.forEach((el) => observador.observe(el));
}

// ------------------------------------------------------------
// 9. Inicialización automática
// ------------------------------------------------------------
function initComponentesGlobales() {
  initHeader();
  initFooter();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initComponentesGlobales);
} else {
  initComponentesGlobales();
}
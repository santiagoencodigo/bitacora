// ============================================================
// LILITH STREETWEAR — js/main.js · Fase 4
// ------------------------------------------------------------
// Lógica de la página de inicio:
// - Fallback del hero
// - Carrusel de modelos con filtro por categoría (sin salir del inicio)
// - Tarjetas de categorías dinámicas (iterables desde data.js)
// - Frase rotativa + modal "Cómo llegar" en Tiendas físicas
// ============================================================

// ------------------------------------------------------------
// 1. Hero: fallback si falta la imagen
// ------------------------------------------------------------
function initHero() {
  const img = document.querySelector('[data-lil-hero-img]');
  if (!img) return;

  img.addEventListener('error', function manejarError() {
    img.removeEventListener('error', manejarError);
    // Placeholder SVG horizontal elegante
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0A0A0A"/>
            <stop offset="60%" stop-color="#1a0710"/>
            <stop offset="100%" stop-color="#1e0b2a"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#g)"/>
        <circle cx="1180" cy="330" r="190" fill="none" stroke="#B3001B" stroke-width="3" opacity="0.55"/>
        <circle cx="1180" cy="330" r="130" fill="#6B2D8C" opacity="0.25"/>
      </svg>`;
    img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }, { once: true });
}

// ------------------------------------------------------------
// 2. Carrusel de modelos
// ------------------------------------------------------------
function initCarruselModelos() {
  const track = document.querySelector('[data-lil-modelos-track]');
  const dotsCont = document.querySelector('[data-lil-modelos-dots]');
  const btnPrev = document.querySelector('[data-lil-modelos-prev]');
  const btnNext = document.querySelector('[data-lil-modelos-next]');
  const select = document.querySelector('[data-lil-filtro-modelos]');
  const viewport = document.querySelector('[data-lil-modelos-viewport]');
  if (!track) return;

  let slides = [];
  let actual = 0;
  let modeloActualId = null;

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderDots() {
    if (!dotsCont) return;
    dotsCont.innerHTML = '';
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lil-modelos__dot' + (i === actual ? ' is-active' : '');
      b.setAttribute('aria-label', `Ir al modelo ${i + 1}`);
      b.addEventListener('click', () => irA(i));
      dotsCont.appendChild(b);
    });
  }

  function actualizarPosicion() {
    const ancho = viewport ? viewport.clientWidth : track.clientWidth;
    track.style.transform = `translateX(-${actual * ancho}px)`;
    if (dotsCont) {
      Array.from(dotsCont.children).forEach((d, i) => {
        d.classList.toggle('is-active', i === actual);
      });
    }
  }

  function irA(indice) {
    if (!slides.length) return;
    actual = (indice + slides.length) % slides.length;
    actualizarPosicion();
  }

  function crearSlide(modelo, categoriaFiltro) {
    const slide = document.createElement('article');
    slide.className = 'lil-modelo-slide';

    // Media (imagen del modelo)
    const media = document.createElement('div');
    media.className = 'lil-modelo-slide__media';

    const img = document.createElement('img');
    img.src = rutaImg(modelo.imagen);
    img.alt = `${modelo.nombre}, modelo de Lilith Streetwear`;
    img.loading = 'lazy';
    aplicarFallbackImagen(img, 'modelo');
    media.appendChild(img);

    // Info
    const info = document.createElement('div');
    info.className = 'lil-modelo-slide__info';

    const name = document.createElement('h3');
    name.className = 'lil-modelo-slide__name';
    name.textContent = modelo.nombre;

    const desc = document.createElement('p');
    desc.className = 'lil-modelo-slide__desc';
    desc.textContent = modelo.descripcion;

    info.append(name, desc);

    // Prendas del modelo (filtradas si aplica)
    const prendas = Services.getProductosPorModelo(modelo.id)
      .filter((p) => categoriaFiltro === 'todo' || p.categoria === categoriaFiltro);

    if (prendas.length) {
      const contTags = document.createElement('div');
      contTags.className = 'lil-modelo-slide__prendas';

      prendas.slice(0, 3).forEach((p) => {
        const a = document.createElement('a');
        a.className = 'lil-modelo-slide__tag';
        a.href = `${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(p.id)}`;
        a.innerHTML = `
          <i class="bi bi-tag" aria-hidden="true"></i>
          <span>${p.nombre} · ${p.precioFormateado}</span>
        `;
        contTags.appendChild(a);
      });

      info.appendChild(contTags);
    }

    slide.append(media, info);
    return slide;
  }

  function render(categoria) {
    const modelos = Services.getModelosPorCategoria(categoria);
    track.innerHTML = '';
    slides = [];
    actual = 0;

    if (!modelos.length) {
      const vacio = document.createElement('div');
      vacio.className = 'lil-modelo-slide';
      vacio.innerHTML = `
        <div class="lil-modelo-slide__info">
          <h3 class="lil-modelo-slide__name">Sin modelos</h3>
          <p class="lil-modelo-slide__desc">
            Todavía no hay personajes con prendas en esta categoría.
          </p>
        </div>`;
      track.appendChild(vacio);
      if (dotsCont) dotsCont.innerHTML = '';
      actualizarPosicion();
      return;
    }

    modelos.forEach((m) => {
      const s = crearSlide(m, categoria);
      slides.push(s);
      track.appendChild(s);
    });

    if (modelos.length && !modeloActualId) {
      modeloActualId = modelos[0].id;
    }

    renderDots();
    actualizarPosicion();
  }

  // Controles
  if (btnPrev) btnPrev.addEventListener('click', () => irA(actual - 1));
  if (btnNext) btnNext.addEventListener('click', () => irA(actual + 1));

  if (select) {
    select.addEventListener('change', () => {
      render(select.value);
    });
  }

  // Swipe táctil/mouse dentro del viewport
  if (viewport) {
    let xInicio = null;
    let xUltimo = null;

    viewport.addEventListener('pointerdown', (e) => {
      xInicio = e.clientX;
      xUltimo = e.clientX;
    });

    viewport.addEventListener('pointermove', (e) => {
      if (xInicio === null) return;
      xUltimo = e.clientX;
    });

    viewport.addEventListener('pointerup', () => {
      if (xInicio === null) return;
      const delta = xUltimo - xInicio;
      xInicio = null;
      xUltimo = null;
      if (Math.abs(delta) > 40) {
        irA(delta < 0 ? actual + 1 : actual - 1);
      }
    });

    viewport.addEventListener('pointercancel', () => {
      xInicio = null;
      xUltimo = null;
    });
  }

  // Reajustar al redimensionar
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(actualizarPosicion, 120);
  });

  // Reducir movimiento: desactivar transición CSS del track
  if (reducido) {
    track.style.transition = 'none';
  }

  // Primer render
  render(select ? select.value : 'todo');
}

// ------------------------------------------------------------
// 3. Categorías dinámicas
// ------------------------------------------------------------
function initCategorias() {
  const cont = document.querySelector('[data-lil-categorias]');
  if (!cont) return;

  const definicion = [
    { id: 'jeans',     etiqueta: 'Jeans' },
    { id: 'hoodies',   etiqueta: 'Hoodies' },
    { id: 'shorts',    etiqueta: 'Shorts' },
    { id: 'camisetas', etiqueta: 'Camisetas' },
  ];

  cont.innerHTML = '';

  definicion.forEach((cat) => {
    const productos = Services.getProductos({ categoria: cat.id });
    let imagenRuta = '';
    if (productos.length) {
      // Usamos la imagen del modelo que viste la primera prenda de la categoría
      const modelo = Services.getModelo(productos[0].modeloId);
      imagenRuta = modelo ? modelo.imagen : productos[0].imagenPrenda;
    }

    const a = document.createElement('a');
    a.className = 'lil-categoria-card';
    a.href = `${LIL_URLS.CATALOGO}?categoria=${encodeURIComponent(cat.id)}`;

    const img = document.createElement('img');
    img.alt = `Categoría ${cat.etiqueta} de Lilith Streetwear`;
    img.loading = 'lazy';
    img.src = imagenRuta
      ? rutaImg(imagenRuta)
      : crearPlaceholderPrenda(cat.id);
    aplicarFallbackImagen(img, 'modelo');

    const label = document.createElement('span');
    label.className = 'lil-categoria-card__label';
    label.innerHTML = `
      <span>${cat.etiqueta}</span>
      <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
    `;

    a.append(img, label);
    cont.appendChild(a);
  });
}

// ------------------------------------------------------------
// 4. Tiendas físicas: frase rotativa + modal "Cómo llegar"
// ------------------------------------------------------------
function initTiendas() {
  // 4.1 Frase rotativa
  const el = document.querySelector('[data-lil-frase-rotativa]');
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (el && !reducido) {
    const frases = [
      'Ven y mídete tu próximo pantalón o tu próximo short',
      'Ven y siente el denim que dura toda la noche.',
      'Ven y encuentra tu silueta en Lilith.',
    ];
    let idx = 0;

    setInterval(() => {
      el.classList.add('is-cambiando');
      setTimeout(() => {
        idx = (idx + 1) % frases.length;
        el.textContent = frases[idx];
        el.classList.remove('is-cambiando');
      }, 280);
    }, 4200);
  }

  // 4.2 Botones "Cómo llegar" → modal
  const botones = document.querySelectorAll('[data-lil-como-llegar]');
  botones.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sede = btn.getAttribute('data-lil-como-llegar') || 'Lilith';
      lilModal({
        titulo: sede,
        cuerpoHtml: `
          <p>
            Por ahora no hay un punto físico disponible. Aun así, me alegra mucho
            el diseño que se logró desarrollar en este proyecto.
          </p>
        `,
        botonTexto: 'Cerrar',
      });
    });
  });
}

// ------------------------------------------------------------
// 5. Arranque de la página de inicio
// ------------------------------------------------------------
function initInicio() {
  initHero();
  initCarruselModelos();
  initCategorias();
  initTiendas();

  // Vuelve a observar elementos .lil-reveal generados dinámicamente
  if (typeof initReveal === 'function') {
    initReveal();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initInicio);
} else {
  initInicio();
}
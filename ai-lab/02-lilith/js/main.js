// ============================================================
// LILITH STREETWEAR — js/main.js · Fase 6
// ------------------------------------------------------------
// Lógica de la página de inicio:
// 1. Hero: fallback si falta la imagen
// 2. Carrusel de modelos con filtro por categoría
// 3. Categorías dinámicas (iterables desde data.js)
// 4. Tiendas físicas: frase rotativa + modal "Cómo llegar"
// 5. Perchero interactivo: arrastre con inercia, balanceo,
//    filtros por categoría, selección y detalle
// 6. Arranque
// ============================================================

// ------------------------------------------------------------
// 1. Hero: fallback si falta la imagen
// ------------------------------------------------------------
function initHero() {
  const img = document.querySelector('[data-lil-hero-img]');
  if (!img) return;

  img.addEventListener('error', function manejarError() {
    img.removeEventListener('error', manejarError);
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

    const media = document.createElement('div');
    media.className = 'lil-modelo-slide__media';

    const img = document.createElement('img');
    img.src = rutaImg(modelo.imagen);
    img.alt = `${modelo.nombre}, modelo de Lilith Streetwear`;
    img.loading = 'lazy';
    aplicarFallbackImagen(img, 'modelo');
    media.appendChild(img);

    const info = document.createElement('div');
    info.className = 'lil-modelo-slide__info';

    const name = document.createElement('h3');
    name.className = 'lil-modelo-slide__name';
    name.textContent = modelo.nombre;

    const desc = document.createElement('p');
    desc.className = 'lil-modelo-slide__desc';
    desc.textContent = modelo.descripcion;

    info.append(name, desc);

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

  if (btnPrev) btnPrev.addEventListener('click', () => irA(actual - 1));
  if (btnNext) btnNext.addEventListener('click', () => irA(actual + 1));

  if (select) {
    select.addEventListener('change', () => {
      render(select.value);
    });
  }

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

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(actualizarPosicion, 120);
  });

  if (reducido) {
    track.style.transition = 'none';
  }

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
      const modelo = Services.getModelo(productos[0].modeloId);
      imagenRuta = modelo ? modelo.imagen : productos[0].imagenPrenda;
    }

    const a = document.createElement('a');
    a.className = 'lil-categoria-card';
    a.href = `${LIL_URLS.CATALOGO}?categoria=${encodeURIComponent(cat.id)}`;

    const img = document.createElement('img');
    img.alt = `Categoría ${cat.etiqueta} de Lilith Streetwear`;
    img.loading = 'lazy';
    img.src = imagenRuta ? rutaImg(imagenRuta) : crearPlaceholderPrenda(cat.id);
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
// 5. Perchero interactivo
// ------------------------------------------------------------
const PERCHERO_FILTROS = [
  { id: 'todo',     etiqueta: 'Todo' },
  { id: 'shorts',   etiqueta: 'Shorts' },
  { id: 'camisetas', etiqueta: 'Camisetas' },
  { id: 'jeans',    etiqueta: 'Pantalones' },
  { id: 'hoodies',  etiqueta: 'Hoodies' },
];

const percheroEstado = {
  categoria: 'todo',
  seleccionada: null,
  posX: 0,
  minX: 0,
  maxX: 0,
  velocidad: 0,
  balanceo: 0,
  drag: {
    activo: false,
    pointerId: null,
    startX: 0,
    startPosX: 0,
    ultimoX: 0,
    movido: false,
  },
  justDragged: false,
  rafId: null,
  elementos: [],
  refs: {},
};

function movimientoReducido() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function limitar(valor, min, max) {
  return Math.min(max, Math.max(min, valor));
}

function crearGanchoSvg() {
  const plantilla = document.createElement('template');
  plantilla.innerHTML = `
    <svg class="lil-garment__hanger" viewBox="0 0 32 28" fill="none"
         stroke="currentColor" stroke-width="2" stroke-linecap="round"
         stroke-linejoin="round" aria-hidden="true">
      <path d="M16 27 V15"/>
      <path d="M16 15 C16 10 21 9 21 5 C21 2.2 19 1 16 1 C13.6 1 12 2.4 12 4.4"/>
      <path d="M7 21 L16 15 L25 21" opacity="0.45"/>
    </svg>`;
  return plantilla.content.firstElementChild;
}

function crearPrendaPerchero(prenda, indice) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'lil-garment';
  boton.dataset.id = prenda.id;
  boton.setAttribute('aria-label', `Ver detalle de ${prenda.nombre}`);
  boton.setAttribute('aria-pressed', 'false');

  // Ligera variación de balanceo por prenda
  const factor = (0.82 + (indice % 5) * 0.09).toFixed(2);
  boton.style.setProperty('--k', factor);

  boton.appendChild(crearGanchoSvg());

  const media = document.createElement('div');
  media.className = 'lil-garment__media';

  const img = document.createElement('img');
  img.src = rutaImg(prenda.imagenPerchero);
  img.alt = `${prenda.nombre} colgada en el perchero`;
  img.loading = 'lazy';
  img.draggable = false;

  // Fallback en cadena: perchero → prenda → placeholder SVG
  img.addEventListener('error', function primerError() {
    img.removeEventListener('error', primerError);
    media.classList.add('is-fallback');
    img.src = rutaImg(prenda.imagenPrenda);
    img.addEventListener('error', function segundoError() {
      img.removeEventListener('error', segundoError);
      img.src = crearPlaceholderPrenda(prenda.categoria);
    }, { once: true });
  }, { once: true });

  media.appendChild(img);

  const nombre = document.createElement('span');
  nombre.className = 'lil-garment__name';
  nombre.textContent = prenda.nombre;

  boton.append(media, nombre);

  boton.addEventListener('click', () => {
    if (percheroEstado.justDragged) return;
    seleccionarPrendaPerchero(prenda, boton);
  });

  return boton;
}

function actualizarDetallePerchero(prenda) {
  const detail = percheroEstado.refs.detail;
  if (!detail) return;

  detail.innerHTML = '';

  if (!prenda) {
    detail.classList.remove('is-active');
    const hint = document.createElement('span');
    hint.className = 'lil-rack__detail-hint';
    hint.textContent = 'Toca una prenda colgada para ver su nombre, precio y abrir su ficha.';
    detail.appendChild(hint);
    return;
  }

  detail.classList.add('is-active');

  const info = document.createElement('div');
  info.className = 'lil-rack__detail-info';

  const nombre = document.createElement('span');
  nombre.className = 'lil-rack__detail-name';
  nombre.textContent = prenda.nombre;

  const precio = document.createElement('span');
  precio.className = 'lil-rack__detail-price';
  precio.textContent = prenda.precioFormateado;

  info.append(nombre, precio);

  const enlace = document.createElement('a');
  enlace.className = 'lil-btn lil-btn--primary lil-btn--sm';
  enlace.href = `${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(prenda.id)}`;
  enlace.innerHTML = '<i class="bi bi-arrow-up-right" aria-hidden="true"></i> Ver prenda';

  detail.append(info, enlace);
}

function seleccionarPrendaPerchero(prenda, boton) {
  percheroEstado.seleccionada = prenda;
  percheroEstado.elementos.forEach((el) => {
    const activo = el === boton;
    el.classList.toggle('is-selected', activo);
    el.setAttribute('aria-pressed', activo ? 'true' : 'false');
  });
  actualizarDetallePerchero(prenda);
}

function medirLimitesPerchero() {
  const { rack, track } = percheroEstado.refs;
  if (!rack || !track) return;
  const anchoVisible = rack.clientWidth;
  const anchoContenido = track.scrollWidth;
  percheroEstado.minX = Math.min(0, anchoVisible - anchoContenido);
  percheroEstado.maxX = 0;
}

function aplicarPosicionPerchero() {
  const { track } = percheroEstado.refs;
  if (!track) return;
  track.style.transform = `translate3d(${percheroEstado.posX}px, 0, 0)`;
  track.style.setProperty('--swing', percheroEstado.balanceo.toFixed(2));
}

function posicionConRebote(nueva) {
  const { minX, maxX } = percheroEstado;
  if (nueva > maxX) return maxX + (nueva - maxX) * 0.25;
  if (nueva < minX) return minX + (nueva - minX) * 0.25;
  return nueva;
}

function iniciarLoopPerchero() {
  if (percheroEstado.rafId) return;

  if (movimientoReducido()) {
    percheroEstado.posX = limitar(percheroEstado.posX, percheroEstado.minX, percheroEstado.maxX);
    percheroEstado.velocidad = 0;
    percheroEstado.balanceo = 0;
    aplicarPosicionPerchero();
    return;
  }

  let ultimoTiempo = performance.now();

  function paso(ahora) {
    const dt = limitar(ahora - ultimoTiempo, 0, 34);
    ultimoTiempo = ahora;
    const factorTiempo = dt / 16.67;

    let activo = false;

    // Inercia horizontal
    if (!percheroEstado.drag.activo && Math.abs(percheroEstado.velocidad) > 0.04) {
      percheroEstado.posX += percheroEstado.velocidad * factorTiempo;
      percheroEstado.velocidad *= Math.pow(0.93, factorTiempo);

      if (percheroEstado.posX > percheroEstado.maxX) {
        percheroEstado.posX = percheroEstado.maxX;
        percheroEstado.velocidad *= -0.3;
      } else if (percheroEstado.posX < percheroEstado.minX) {
        percheroEstado.posX = percheroEstado.minX;
        percheroEstado.velocidad *= -0.3;
      }

      if (Math.abs(percheroEstado.velocidad) < 0.05) {
        percheroEstado.velocidad = 0;
      }
      activo = true;
    }

    // Balanceo con muelle amortiguado
    if (percheroEstado.drag.activo) {
      activo = activo || Math.abs(percheroEstado.balanceo) > 0.05;
    } else {
      const objetivo = limitar(percheroEstado.velocidad * 1.4, -7, 7);
      percheroEstado.balanceo += (objetivo - percheroEstado.balanceo) * 0.16;

      if (Math.abs(percheroEstado.balanceo) < 0.05) {
        percheroEstado.balanceo = 0;
      } else {
        activo = true;
      }
    }

    aplicarPosicionPerchero();

    if (activo) {
      percheroEstado.rafId = requestAnimationFrame(paso);
    } else {
      percheroEstado.rafId = null;
      percheroEstado.velocidad = 0;
      percheroEstado.balanceo = 0;
      percheroEstado.posX = limitar(percheroEstado.posX, percheroEstado.minX, percheroEstado.maxX);
      aplicarPosicionPerchero();
    }
  }

  percheroEstado.rafId = requestAnimationFrame(paso);
}

function desplazarPerchero(direccion) {
  medirLimitesPerchero();
  const paso = 168;
  percheroEstado.posX = limitar(
    percheroEstado.posX - direccion * paso,
    percheroEstado.minX,
    percheroEstado.maxX
  );
  percheroEstado.velocidad = -direccion * 9;
  percheroEstado.balanceo = direccion * 4;
  aplicarPosicionPerchero();
  iniciarLoopPerchero();
}

function renderPerchero() {
  const { track } = percheroEstado.refs;
  if (!track) return;

  let seleccion = Services.getRackSelection(percheroEstado.categoria, 8);
  if (percheroEstado.categoria !== 'todo') {
    seleccion = seleccion.filter((p) => p.categoria === percheroEstado.categoria);
  }

  track.innerHTML = '';
  percheroEstado.elementos = [];
  percheroEstado.seleccionada = null;
  percheroEstado.posX = 0;
  percheroEstado.velocidad = 0;
  percheroEstado.balanceo = 0;

  if (!seleccion.length) {
    const vacio = document.createElement('div');
    vacio.className = 'lil-rack__empty';
    vacio.textContent = 'Aún no hay prendas en esta categoría.';
    track.appendChild(vacio);
    actualizarDetallePerchero(null);
    aplicarPosicionPerchero();
    return;
  }

  seleccion.forEach((prenda, i) => {
    const el = crearPrendaPerchero(prenda, i);
    track.appendChild(el);
    percheroEstado.elementos.push(el);
  });

  actualizarDetallePerchero(null);

  requestAnimationFrame(() => {
    medirLimitesPerchero();
    aplicarPosicionPerchero();
  });
}

function enlazarFisicaPerchero(rack, track) {
  if (!rack || !track) return;

  rack.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    percheroEstado.drag.activo = true;
    percheroEstado.drag.pointerId = e.pointerId;
    percheroEstado.drag.startX = e.clientX;
    percheroEstado.drag.startPosX = percheroEstado.posX;
    percheroEstado.drag.ultimoX = e.clientX;
    percheroEstado.drag.movido = false;
    percheroEstado.velocidad = 0;
    rack.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!percheroEstado.drag.activo) return;
    if (e.pointerId !== percheroEstado.drag.pointerId) return;

    const deltaTotal = e.clientX - percheroEstado.drag.startX;
    if (!percheroEstado.drag.movido && Math.abs(deltaTotal) > 6) {
      percheroEstado.drag.movido = true;
    }
    if (!percheroEstado.drag.movido) return;

    const nueva = percheroEstado.drag.startPosX + deltaTotal;
    const dx = e.clientX - percheroEstado.drag.ultimoX;
    percheroEstado.drag.ultimoX = e.clientX;

    percheroEstado.posX = posicionConRebote(nueva);
    percheroEstado.velocidad = limitar(dx, -28, 28);

    if (!movimientoReducido()) {
      percheroEstado.balanceo = limitar(dx * 0.7, -8, 8);
    }

    aplicarPosicionPerchero();
  });

  function finalizarDrag(e) {
    if (!percheroEstado.drag.activo) return;
    if (e && e.pointerId !== undefined && e.pointerId !== percheroEstado.drag.pointerId) return;

    const movido = percheroEstado.drag.movido;
    percheroEstado.drag.activo = false;
    percheroEstado.drag.pointerId = null;
    rack.classList.remove('is-dragging');

    if (movido) {
      percheroEstado.justDragged = true;
      setTimeout(() => { percheroEstado.justDragged = false; }, 80);

      if (!movimientoReducido()) {
        iniciarLoopPerchero();
      } else {
        percheroEstado.velocidad = 0;
        percheroEstado.balanceo = 0;
        percheroEstado.posX = limitar(percheroEstado.posX, percheroEstado.minX, percheroEstado.maxX);
        aplicarPosicionPerchero();
      }
    } else {
      percheroEstado.velocidad = 0;
      percheroEstado.balanceo = 0;
      aplicarPosicionPerchero();
    }
  }

  window.addEventListener('pointerup', finalizarDrag);
  window.addEventListener('pointercancel', finalizarDrag);

  rack.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();

    medirLimitesPerchero();
    percheroEstado.posX = limitar(
      percheroEstado.posX - e.deltaX,
      percheroEstado.minX,
      percheroEstado.maxX
    );
    percheroEstado.velocidad = limitar(-e.deltaX * 0.4, -20, 20);

    if (!movimientoReducido()) {
      iniciarLoopPerchero();
    } else {
      aplicarPosicionPerchero();
    }
  }, { passive: false });
}

function initPerchero() {
  const mount = document.querySelector('[data-lil-perchero-mount]');
  if (!mount) return;

  mount.innerHTML = `
    <div class="lil-perchero__panel lil-glass">
      <div class="lil-perchero__toolbar">
        <div class="lil-perchero__chips" data-lil-perchero-chips></div>
        <div class="lil-perchero__actions">
          <button type="button" class="lil-rack__nav" data-lil-rack-prev aria-label="Desplazar perchero a la izquierda">
            <i class="bi bi-chevron-left" aria-hidden="true"></i>
          </button>
          <button type="button" class="lil-rack__nav" data-lil-rack-next aria-label="Desplazar perchero a la derecha">
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <p class="lil-perchero__hint">Arrastra el perchero · Toca una prenda para ver su detalle</p>

      <div class="lil-rack" data-lil-rack>
        <div class="lil-rack__rail" aria-hidden="true"></div>
        <div class="lil-rack__track" data-lil-rack-track></div>
      </div>

      <div class="lil-rack__detail" data-lil-rack-detail></div>
    </div>`;

  const chipsCont = mount.querySelector('[data-lil-perchero-chips]');
  const rack = mount.querySelector('[data-lil-rack]');
  const track = mount.querySelector('[data-lil-rack-track]');
  const detail = mount.querySelector('[data-lil-rack-detail]');
  const btnPrev = mount.querySelector('[data-lil-rack-prev]');
  const btnNext = mount.querySelector('[data-lil-rack-next]');

  percheroEstado.refs = { mount, chipsCont, rack, track, detail };

  PERCHERO_FILTROS.forEach((f) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'lil-chip' + (percheroEstado.categoria === f.id ? ' is-active' : '');
    chip.textContent = f.etiqueta;
    chip.dataset.categoria = f.id;
    chip.setAttribute('aria-pressed', percheroEstado.categoria === f.id ? 'true' : 'false');

    chip.addEventListener('click', () => {
      if (percheroEstado.categoria === f.id) return;
      percheroEstado.categoria = f.id;

      Array.from(chipsCont.children).forEach((c) => {
        const activo = c === chip;
        c.classList.toggle('is-active', activo);
        c.setAttribute('aria-pressed', activo ? 'true' : 'false');
      });

      renderPerchero();
    });

    chipsCont.appendChild(chip);
  });

  if (btnPrev) btnPrev.addEventListener('click', () => desplazarPerchero(-1));
  if (btnNext) btnNext.addEventListener('click', () => desplazarPerchero(1));

  enlazarFisicaPerchero(rack, track);
  renderPerchero();

  window.addEventListener('resize', () => {
    medirLimitesPerchero();
    percheroEstado.posX = limitar(percheroEstado.posX, percheroEstado.minX, percheroEstado.maxX);
    aplicarPosicionPerchero();
  });
}

// ------------------------------------------------------------
// 6. Arranque de la página de inicio
// ------------------------------------------------------------
function initInicio() {
  initHero();
  initCarruselModelos();
  initCategorias();
  initTiendas();
  initPerchero();

  if (typeof initReveal === 'function') {
    initReveal();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initInicio);
} else {
  initInicio();
}
// ============================================================
// LILITH STREETWEAR — js/main.js · R2 + R3 + R5
// ------------------------------------------------------------
// 1. Hero con detección de versión panorámica y sin cortar cara
// 2. Personajes como probador de looks (con recorte 3:4 exacto)
// 3. Categorías dinámicas
// 4. Tiendas físicas
// 5. Perchero R5: todas las prendas, bucle infinito, auto-scroll
//    pausable, contorno rojo en silueta y panel siempre lleno
// 6. Modal de tallas compartido
// ============================================================

// ------------------------------------------------------------
// Modal de tallas compartido (personajes, perchero)
// ------------------------------------------------------------
let _abrirModalTallasGlobal = null;

function abrirModalTallas(items, titulo) {
  if (typeof _abrirModalTallasGlobal === 'function') {
    _abrirModalTallasGlobal(items, titulo);
  }
}

function initModalTallas() {
  const modalEl = document.getElementById('modal-look-tallas');
  const modalTitulo = document.getElementById('modal-look-titulo');
  const modalLista = document.getElementById('modal-look-lista');
  const modalConfirmar = document.getElementById('modal-look-confirmar');
  if (!modalEl || !modalLista) return;

  let pendientes = [];
  let seleccionTallas = [];

  function obtenerInstancia() {
    if (window.bootstrap && window.bootstrap.Modal) {
      return window.bootstrap.Modal.getOrCreateInstance(modalEl);
    }
    return null;
  }

  function cerrar() {
    const inst = obtenerInstancia();
    if (inst) inst.hide();
    else {
      modalEl.classList.remove('show');
      modalEl.style.display = 'none';
    }
  }

  _abrirModalTallasGlobal = (items, titulo) => {
    pendientes = items;
    seleccionTallas = items.map(() => null);

    if (modalTitulo) modalTitulo.textContent = titulo || 'Elige las tallas';
    modalLista.innerHTML = '';

    items.forEach((item, idx) => {
      const prenda = item.prenda;
      const box = document.createElement('div');
      box.className = 'lil-look-modal-item';

      const head = document.createElement('div');
      head.className = 'lil-look-modal-item__head';
      head.innerHTML = `
        <span class="lil-look-modal-item__name">${prenda.nombre}</span>
        <span class="lil-look-modal-item__price">${prenda.precioFormateado}</span>
      `;

      const contTallas = document.createElement('div');
      contTallas.className = 'lil-tallas';

      prenda.tallas.forEach((talla) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lil-talla-btn';
        btn.textContent = talla;
        btn.addEventListener('click', () => {
          seleccionTallas[idx] = talla;
          Array.from(contTallas.children).forEach((b) => {
            b.classList.toggle('is-active', b === btn);
          });
        });
        contTallas.appendChild(btn);
      });

      box.append(head, contTallas);
      modalLista.appendChild(box);
    });

    const inst = obtenerInstancia();
    if (inst) inst.show();
    else {
      modalEl.style.display = 'block';
      modalEl.classList.add('show');
      modalEl.style.backgroundColor = 'rgba(0,0,0,.65)';
    }
  };

  if (modalConfirmar) {
    modalConfirmar.addEventListener('click', () => {
      if (seleccionTallas.some((t) => !t)) {
        lilToast('Elige una talla para cada prenda.', 'warn');
        return;
      }

      let agregadas = 0;
      pendientes.forEach((item, idx) => {
        const res = Services.agregarAlCarrito(item.prenda.id, seleccionTallas[idx], item.cantidad || 1);
        if (res.ok) agregadas++;
      });

      if (agregadas === pendientes.length) {
        lilToast(
          pendientes.length === 1
            ? `${pendientes[0].prenda.nombre} añadido al carrito.`
            : 'Look completo añadido al carrito.',
          'ok'
        );
        cerrar();
      } else {
        lilToast('Algunas prendas no se pudieron añadir.', 'warn');
      }
    });
  }
}

// ------------------------------------------------------------
// 1. Hero
// ------------------------------------------------------------
function initHero() {
  const hero = document.querySelector('[data-lil-hero]');
  const img = document.querySelector('[data-lil-hero-img]');
  const bg = document.querySelector('[data-lil-hero-bg]');
  if (!hero || !img) return;

  if (bg) {
    bg.style.backgroundImage = `url("${rutaImg('hero/hero-lilith.webp')}")`;
  }

  img.addEventListener('error', function manejarError() {
    img.removeEventListener('error', manejarError);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0A0A0A"/>
            <stop offset="60%" stop-color="#1a0710"/>
            <stop offset="100%" stop-color="#1e0b2a"/>
          </linearGradient>
        </defs>
        <rect width="900" height="1200" fill="url(#g)"/>
        <circle cx="450" cy="420" r="160" fill="#6B2D8C" opacity="0.28"/>
        <circle cx="450" cy="420" r="220" fill="none" stroke="#B3001B" stroke-width="3" opacity="0.55"/>
      </svg>`;
    img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }, { once: true });

  // Detectar hero-lilith-ancho.webp
  const sonda = new Image();
  sonda.onload = () => hero.classList.add('has-ancho');
  sonda.onerror = () => hero.classList.remove('has-ancho');
  sonda.src = rutaImg('hero/hero-lilith-ancho.webp');
}

// ------------------------------------------------------------
// 2. Personajes: probador de looks
// ------------------------------------------------------------
function initCarruselModelos() {
  const track = document.querySelector('[data-lil-modelos-track]');
  const thumbsCont = document.querySelector('[data-lil-modelos-thumbs]');
  const select = document.querySelector('[data-lil-filtro-modelos]');
  const viewport = document.querySelector('[data-lil-modelos-viewport]');
  if (!track) return;

  let slides = [];
  let modelosActuales = [];
  let actual = 0;

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fraseCorta(descripcion) {
    const limpia = String(descripcion || '').trim();
    if (!limpia) return '';
    return limpia.split('.')[0].trim() + '.';
  }

  function crearSlide(modelo, categoriaFiltro) {
    const slide = document.createElement('article');
    slide.className = 'lil-modelo-slide';

    const stage = document.createElement('div');
    stage.className = 'lil-modelo-slide__stage';

    const media = document.createElement('div');
    media.className = 'lil-modelo-slide__media';

    const img = document.createElement('img');
    img.src = rutaImg(modelo.imagen);
    img.alt = `${modelo.nombre}, modelo de Lilith Streetwear`;
    img.loading = 'lazy';
    aplicarFallbackImagen(img, 'modelo');
    media.appendChild(img);

    const btnPrev = document.createElement('button');
    btnPrev.type = 'button';
    btnPrev.className = 'lil-modelo-slide__arrow lil-modelo-slide__arrow--prev';
    btnPrev.setAttribute('aria-label', 'Personaje anterior');
    btnPrev.innerHTML = '<i class="bi bi-chevron-left" aria-hidden="true"></i>';
    btnPrev.addEventListener('click', () => irA(actual - 1));

    const btnNext = document.createElement('button');
    btnNext.type = 'button';
    btnNext.className = 'lil-modelo-slide__arrow lil-modelo-slide__arrow--next';
    btnNext.setAttribute('aria-label', 'Siguiente personaje');
    btnNext.innerHTML = '<i class="bi bi-chevron-right" aria-hidden="true"></i>';
    btnNext.addEventListener('click', () => irA(actual + 1));

    stage.append(media, btnPrev, btnNext);

    const info = document.createElement('div');
    info.className = 'lil-modelo-slide__info';

    const name = document.createElement('h3');
    name.className = 'lil-modelo-slide__name';
    name.textContent = modelo.nombre;

    const frase = document.createElement('p');
    frase.className = 'lil-modelo-slide__frase';
    frase.textContent = fraseCorta(modelo.descripcion);

    info.append(name, frase);

    const prendas = Services.getProductosPorModelo(modelo.id)
      .filter((p) => categoriaFiltro === 'todo' || p.categoria === categoriaFiltro);

    if (prendas.length) {
      const lista = document.createElement('div');
      lista.className = 'lil-look-list';
      let total = 0;

      prendas.forEach((p) => {
        total += p.precio;

        const item = document.createElement('div');
        item.className = 'lil-look-item';

        const thumb = document.createElement('a');
        thumb.className = 'lil-look-item__thumb';
        thumb.href = `${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(p.id)}`;
        thumb.setAttribute('aria-label', `Ver ${p.nombre}`);

        const tImg = document.createElement('img');
        tImg.src = rutaImg(p.imagenPrenda);
        tImg.alt = p.nombre;
        tImg.loading = 'lazy';
        aplicarFallbackImagen(tImg, 'prenda', p.categoria);
        thumb.appendChild(tImg);

        const meta = document.createElement('div');
        meta.className = 'lil-look-item__info';
        meta.innerHTML = `
          <a class="lil-look-item__name" href="${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(p.id)}">${p.nombre}</a>
          <span class="lil-look-item__price">${p.precioFormateado}</span>
        `;

        const btnAdd = document.createElement('button');
        btnAdd.type = 'button';
        btnAdd.className = 'lil-look-item__add';
        btnAdd.setAttribute('aria-label', `Agregar ${p.nombre} al carrito`);
        btnAdd.innerHTML = '<i class="bi bi-bag-plus" aria-hidden="true"></i>';
        btnAdd.addEventListener('click', () => {
          abrirModalTallas([{ prenda: p, cantidad: 1 }], `Talla · ${p.nombre}`);
        });

        item.append(thumb, meta, btnAdd);
        lista.appendChild(item);
      });

      info.appendChild(lista);

      const acciones = document.createElement('div');
      acciones.className = 'lil-look-actions';

      const totalBox = document.createElement('div');
      totalBox.className = 'lil-look-total';
      totalBox.innerHTML = `
        <span class="lil-look-total__label">Total del look</span>
        <span class="lil-look-total__value">${formatearPrecio(total)}</span>
      `;

      const btnLook = document.createElement('button');
      btnLook.type = 'button';
      btnLook.className = 'lil-btn lil-btn--primary lil-btn--sm';
      btnLook.innerHTML = '<i class="bi bi-bag-plus" aria-hidden="true"></i> Agregar look completo';
      btnLook.addEventListener('click', () => {
        abrirModalTallas(
          prendas.map((p) => ({ prenda: p, cantidad: 1 })),
          `Tallas del look · ${modelo.nombre}`
        );
      });

      acciones.append(totalBox, btnLook);
      info.appendChild(acciones);
    }

    slide.append(stage, info);
    return slide;
  }

  function actualizarPosicion() {
    const ancho = viewport ? viewport.clientWidth : track.clientWidth;
    track.style.transform = `translateX(-${actual * ancho}px)`;
    if (thumbsCont) {
      Array.from(thumbsCont.children).forEach((th, i) => {
        const activo = i === actual;
        th.classList.toggle('is-active', activo);
        th.setAttribute('aria-selected', activo ? 'true' : 'false');
      });
    }
  }

  function irA(indice) {
    if (!slides.length) return;
    actual = (indice + slides.length) % slides.length;
    actualizarPosicion();
  }

  function renderThumbs() {
    if (!thumbsCont) return;
    thumbsCont.innerHTML = '';
    modelosActuales.forEach((modelo, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lil-modelo-thumb' + (i === actual ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === actual ? 'true' : 'false');

      const face = document.createElement('span');
      face.className = 'lil-modelo-thumb__face';
      const img = document.createElement('img');
      img.src = rutaImg(modelo.imagen);
      img.alt = '';
      img.loading = 'lazy';
      aplicarFallbackImagen(img, 'modelo');
      face.appendChild(img);

      const nombre = document.createElement('span');
      nombre.className = 'lil-modelo-thumb__name';
      nombre.textContent = modelo.nombre;

      btn.append(face, nombre);
      btn.addEventListener('click', () => irA(i));
      thumbsCont.appendChild(btn);
    });
  }

  function render(categoria) {
    modelosActuales = Services.getModelosPorCategoria(categoria);
    track.innerHTML = '';
    slides = [];
    actual = 0;

    if (!modelosActuales.length) {
      track.innerHTML = `
        <div class="lil-modelo-slide">
          <div class="lil-modelo-slide__info">
            <h3 class="lil-modelo-slide__name">Sin personajes</h3>
            <p class="lil-modelo-slide__frase">Todavía no hay personajes con prendas en esta categoría.</p>
          </div>
        </div>`;
      if (thumbsCont) thumbsCont.innerHTML = '';
      return;
    }

    modelosActuales.forEach((m) => {
      const s = crearSlide(m, categoria);
      slides.push(s);
      track.appendChild(s);
    });

    renderThumbs();
    actualizarPosicion();
  }

  if (select) {
    select.addEventListener('change', () => render(select.value));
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
      if (Math.abs(delta) > 40) irA(delta < 0 ? actual + 1 : actual - 1);
    });

    viewport.addEventListener('pointercancel', () => {
      xInicio = null;
      xUltimo = null;
    });

    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); irA(actual - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); irA(actual + 1); }
    });
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(actualizarPosicion, 120);
  });

  if (reducido) track.style.transition = 'none';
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
// 4. Tiendas físicas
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

  document.querySelectorAll('[data-lil-como-llegar]').forEach((btn) => {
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
// 5. Perchero interactivo (R5 · pulido)
// ------------------------------------------------------------
const PERCHERO_FILTROS = [
  { id: 'todo',      etiqueta: 'Todo' },
  { id: 'shorts',    etiqueta: 'Shorts' },
  { id: 'camisetas', etiqueta: 'Camisetas' },
  { id: 'jeans',     etiqueta: 'Pantalones' },
  { id: 'hoodies',   etiqueta: 'Hoodies' },
];

const percheroEstado = {
  categoria: 'todo',
  seleccionada: null,
  prendasBase: [],
  prendasSet: 0,
  copias: 1,
  posX: 0,
  setAncho: 1,
  velocidad: 0,
  balanceo: 0,
  pausado: false,
  pausaHasta: 0,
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

function pausarPerchero(ms = 2500) {
  percheroEstado.pausaHasta = performance.now() + ms;
  iniciarLoopPerchero();
}

function crearPrendaPerchero(prenda, indice) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'lil-garment';
  boton.dataset.id = prenda.id;
  boton.setAttribute('aria-label', `Seleccionar ${prenda.nombre}`);
  boton.setAttribute('aria-pressed', 'false');

  const factor = (0.85 + (indice % 5) * 0.08).toFixed(2);
  boton.style.setProperty('--k', factor);

  const media = document.createElement('div');
  media.className = 'lil-garment__media';

  const img = document.createElement('img');
  img.src = rutaImg(prenda.imagenPerchero);
  img.alt = `${prenda.nombre} en el perchero`;
  img.loading = 'lazy';
  img.draggable = false;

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

  boton.addEventListener('pointerenter', () => {
    if (!percheroEstado.drag.activo) pausarPerchero(1200);
  });

  boton.addEventListener('focus', () => {
    pausarPerchero(3000);
  });

  return boton;
}

function actualizarDetallePerchero(prenda) {
  const detail = percheroEstado.refs.detail;
  if (!detail) return;

  if (!prenda) {
    detail.classList.remove('is-active');
    detail.innerHTML = '<span class="lil-rack__detail-hint">Toca una prenda colgada para ver su detalle.</span>';
    return;
  }

  detail.classList.add('is-active');

  const thumb = document.createElement('div');
  thumb.className = 'lil-rack__detail-thumb';

  const img = document.createElement('img');
  img.src = rutaImg(prenda.imagenPerchero);
  img.alt = prenda.nombre;
  img.addEventListener('error', function err1() {
    img.removeEventListener('error', err1);
    img.src = rutaImg(prenda.imagenPrenda);
    img.addEventListener('error', function err2() {
      img.removeEventListener('error', err2);
      img.src = crearPlaceholderPrenda(prenda.categoria);
    }, { once: true });
  }, { once: true });
  thumb.appendChild(img);

  const info = document.createElement('div');
  info.className = 'lil-rack__detail-info';
  info.innerHTML = `
    <span class="lil-rack__detail-cat">${prenda.etiquetaCategoria}</span>
    <span class="lil-rack__detail-name" title="${prenda.nombre}">${prenda.nombre}</span>
    <span class="lil-rack__detail-price">${prenda.precioFormateado}</span>
  `;

  const acciones = document.createElement('div');
  acciones.className = 'lil-rack__detail-actions';

  const enlace = document.createElement('a');
  enlace.className = 'lil-btn lil-btn--ghost lil-btn--sm';
  enlace.href = `${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(prenda.id)}`;
  enlace.innerHTML = '<i class="bi bi-arrow-up-right" aria-hidden="true"></i> Ver prenda';

  const btnAdd = document.createElement('button');
  btnAdd.type = 'button';
  btnAdd.className = 'lil-btn lil-btn--primary lil-btn--sm';
  btnAdd.innerHTML = '<i class="bi bi-bag-plus" aria-hidden="true"></i> Agregar';
  btnAdd.addEventListener('click', () => {
    abrirModalTallas([{ prenda, cantidad: 1 }], `Talla · ${prenda.nombre}`);
  });

  acciones.append(enlace, btnAdd);

  detail.innerHTML = '';
  detail.append(thumb, info, acciones);
}

function seleccionarPrendaPerchero(prenda, origenEl = null) {
  percheroEstado.seleccionada = prenda;
  pausarPerchero(3000);

  const { track, rack } = percheroEstado.refs;

  if (track) {
    const coincidencias = Array.from(track.querySelectorAll('.lil-garment'))
      .filter((el) => el.dataset.id === prenda.id);

    let elegido = null;

    // 1) Si el clic vino de una copia concreta, resaltar esa
    if (origenEl && coincidencias.includes(origenEl)) {
      elegido = origenEl;
    }

    // 2) Si no, resaltar la copia más cercana al centro visible del perchero
    if (!elegido && coincidencias.length) {
      const rectRack = rack ? rack.getBoundingClientRect() : null;
      const centro = rectRack ? rectRack.left + rectRack.width / 2 : 0;

      let mejor = null;
      let mejorDist = Infinity;
      coincidencias.forEach((el) => {
        const r = el.getBoundingClientRect();
        const dist = Math.abs((r.left + r.width / 2) - centro);
        if (dist < mejorDist) {
          mejorDist = dist;
          mejor = el;
        }
      });
      elegido = mejor || coincidencias[0];
    }

    track.querySelectorAll('.lil-garment').forEach((el) => {
      const activo = el === elegido;
      el.classList.toggle('is-selected', activo);
      el.setAttribute('aria-pressed', activo ? 'true' : 'false');
    });
  }

  actualizarDetallePerchero(prenda);
}

function alinearRiel() {
  const { rack, rail, track } = percheroEstado.refs;
  if (!rack || !rail || !track) return;

  const img = track.querySelector('.lil-garment__media img');
  if (!img) return;

  const posicionar = () => {
    const rackRect = rack.getBoundingClientRect();
    const imgRect = img.getBoundingClientRect();
    // Los PNG del perchero tienen 12 px transparentes arriba (pad del script)
    const offsetGancho = 12;
    const top = (imgRect.top - rackRect.top) + offsetGancho - 2.5;
    rail.style.top = Math.max(6, Math.round(top)) + 'px';
  };

  if (img.complete && img.naturalWidth > 0) posicionar();
  else img.addEventListener('load', posicionar, { once: true });
  posicionar();
}

function asegurarCopias() {
  const { track, rack } = percheroEstado.refs;
  const prendas = percheroEstado.prendasBase;
  if (!track || !rack || !prendas.length) return;

  const rackAncho = rack.clientWidth || 1000;
  const setAncho = percheroEstado.setAncho || 1;
  const necesarias = Math.max(2, Math.ceil((rackAncho + setAncho) / setAncho));

  let setsActuales = Math.max(1, Math.round(track.children.length / prendas.length));

  while (setsActuales < necesarias) {
    prendas.forEach((prenda, i) => {
      const el = crearPrendaPerchero(prenda, i);
      track.appendChild(el);
    });
    setsActuales++;
  }

  percheroEstado.copias = setsActuales;
}

function medirPerchero() {
  const { track } = percheroEstado.refs;
  if (!track) return;

  const n = percheroEstado.prendasSet || 0;
  if (n > 0 && track.children.length > n) {
    const medido = track.children[n].offsetLeft - track.children[0].offsetLeft;
    if (medido > 10) percheroEstado.setAncho = medido;
  }

  asegurarCopias();
  alinearRiel();
}

function aplicarPosicionPerchero() {
  const { track } = percheroEstado.refs;
  if (!track) return;

  const setAncho = percheroEstado.setAncho || 1;
  if (percheroEstado.posX <= -setAncho) percheroEstado.posX += setAncho;
  if (percheroEstado.posX > 0) percheroEstado.posX -= setAncho;

  track.style.transform = `translate3d(${percheroEstado.posX}px, 0, 0)`;
  track.style.setProperty('--swing', percheroEstado.balanceo.toFixed(2));
}

function iniciarLoopPerchero() {
  if (percheroEstado.rafId) return;

  let ultimoTiempo = performance.now();

  function paso(ahora) {
    const dt = limitar(ahora - ultimoTiempo, 0, 34);
    ultimoTiempo = ahora;
    const factorTiempo = dt / 16.67;

    const ahoraMs = performance.now();
    const enPausa = percheroEstado.pausado || ahoraMs < percheroEstado.pausaHasta;
    const reducido = movimientoReducido();

    let activo = false;

    if (!percheroEstado.drag.activo && !enPausa && !reducido) {
      percheroEstado.posX -= 0.55 * factorTiempo;
      activo = true;
    }

    if (!percheroEstado.drag.activo && Math.abs(percheroEstado.velocidad) > 0.04) {
      percheroEstado.posX += percheroEstado.velocidad * factorTiempo;
      percheroEstado.velocidad *= Math.pow(0.93, factorTiempo);
      if (Math.abs(percheroEstado.velocidad) < 0.05) percheroEstado.velocidad = 0;
      activo = true;
    }

    if (!reducido && !percheroEstado.drag.activo) {
      const objetivo = limitar(percheroEstado.velocidad * 1.3, -6.5, 6.5);
      percheroEstado.balanceo += (objetivo - percheroEstado.balanceo) * 0.14;
      if (Math.abs(percheroEstado.balanceo) < 0.05) percheroEstado.balanceo = 0;
      else activo = true;
    }

    aplicarPosicionPerchero();

    if (activo) {
      percheroEstado.rafId = requestAnimationFrame(paso);
    } else {
      percheroEstado.rafId = null;
      setTimeout(() => {
        if (!percheroEstado.rafId) {
          percheroEstado.rafId = requestAnimationFrame(paso);
        }
      }, 180);
    }
  }

  percheroEstado.rafId = requestAnimationFrame(paso);
}

function desplazarPerchero(direccion) {
  pausarPerchero(3500);

  const lista = percheroEstado.prendasBase;
  if (lista.length) {
    const actualIdx = lista.findIndex(
      (p) => percheroEstado.seleccionada && p.id === percheroEstado.seleccionada.id
    );
    const nextIdx = (actualIdx + direccion + lista.length) % lista.length;
    seleccionarPrendaPerchero(lista[nextIdx]);
  }

  percheroEstado.posX -= direccion * 190;
  percheroEstado.velocidad = -direccion * 7;
  percheroEstado.balanceo = direccion * 4;
  aplicarPosicionPerchero();
  iniciarLoopPerchero();
}

function renderPerchero() {
  const { track, detail } = percheroEstado.refs;
  if (!track) return;

  track.classList.add('is-swapping');

  setTimeout(() => {
    const prendas = Services.getProductos({ categoria: percheroEstado.categoria });
    percheroEstado.prendasBase = prendas;
    percheroEstado.prendasSet = prendas.length;
    percheroEstado.elementos = [];
    track.innerHTML = '';

    if (!prendas.length) {
      track.innerHTML = '<div class="lil-rack__empty">Aún no hay prendas en esta categoría.</div>';
      if (detail) {
        detail.classList.remove('is-active');
        detail.innerHTML = '<span class="lil-rack__detail-hint">Sin prendas disponibles.</span>';
      }
      track.classList.remove('is-swapping');
      return;
    }

    // Primer set
    prendas.forEach((prenda, i) => {
      const el = crearPrendaPerchero(prenda, i);
      track.appendChild(el);
      percheroEstado.elementos.push(el);
    });

    // Medir ancho del set con un clon temporal
    const primero = track.firstElementChild;
    let setAncho = primero ? primero.offsetWidth : 176;

    if (prendas.length > 1) {
      const clon = crearPrendaPerchero(prendas[0], 0);
      track.appendChild(clon);
      setAncho = clon.offsetLeft - primero.offsetLeft;
      clon.remove();
    }

    percheroEstado.setAncho = Math.max(1, setAncho);
    percheroEstado.posX = 0;
    percheroEstado.velocidad = 0;
    percheroEstado.balanceo = 0;

    asegurarCopias();

    requestAnimationFrame(() => {
      medirPerchero();
      aplicarPosicionPerchero();
      seleccionarPrendaPerchero(prendas[0]);
      track.classList.remove('is-swapping');
      iniciarLoopPerchero();
    });
  }, 170);
}

function enlazarFisicaPerchero(rack) {
  if (!rack) return;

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
    pausarPerchero(3000);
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

    percheroEstado.posX = nueva;
    percheroEstado.velocidad = limitar(dx, -26, 26);

    if (!movimientoReducido()) {
      percheroEstado.balanceo = limitar(dx * 0.65, -7.5, 7.5);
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
      setTimeout(() => { percheroEstado.justDragged = false; }, 90);
      pausarPerchero(2500);
      iniciarLoopPerchero();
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
    percheroEstado.posX -= e.deltaX;
    percheroEstado.velocidad = limitar(-e.deltaX * 0.35, -18, 18);
    pausarPerchero(2000);
    aplicarPosicionPerchero();
    iniciarLoopPerchero();
  }, { passive: false });

  rack.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      desplazarPerchero(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      desplazarPerchero(1);
    }
  });
}

function initPerchero() {
  const mount = document.querySelector('[data-lil-perchero-mount]');
  if (!mount) return;

  mount.innerHTML = `
    <div class="lil-perchero__panel lil-glass">
      <div class="lil-perchero__toolbar">
        <div class="lil-perchero__chips" data-lil-perchero-chips></div>
        <div class="lil-perchero__actions">
          <button type="button" class="lil-rack__nav" data-lil-rack-prev aria-label="Prenda anterior">
            <i class="bi bi-chevron-left" aria-hidden="true"></i>
          </button>
          <button type="button" class="lil-rack__nav" data-lil-rack-next aria-label="Siguiente prenda">
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <p class="lil-perchero__hint">Arrastra el perchero · Pasa el cursor o toca una prenda para seleccionarla</p>

      <div class="lil-rack" data-lil-rack>
        <div class="lil-rack__rail" data-lil-rack-rail aria-hidden="true"></div>
        <div class="lil-rack__track" data-lil-rack-track></div>
      </div>

      <div class="lil-rack__detail" data-lil-rack-detail aria-live="polite"></div>
    </div>`;

  const chipsCont = mount.querySelector('[data-lil-perchero-chips]');
  const rack = mount.querySelector('[data-lil-rack]');
  const rail = mount.querySelector('[data-lil-rack-rail]');
  const track = mount.querySelector('[data-lil-rack-track]');
  const detail = mount.querySelector('[data-lil-rack-detail]');
  const btnPrev = mount.querySelector('[data-lil-rack-prev]');
  const btnNext = mount.querySelector('[data-lil-rack-next]');

  percheroEstado.refs = { mount, chipsCont, rack, rail, track, detail };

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

  rack.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') percheroEstado.pausado = true;
  });

  rack.addEventListener('pointerleave', () => {
    percheroEstado.pausado = false;
    percheroEstado.pausaHasta = 0;
  });

  rack.addEventListener('focusin', () => {
    percheroEstado.pausado = true;
  });

  rack.addEventListener('focusout', (e) => {
    if (!rack.contains(e.relatedTarget)) {
      percheroEstado.pausado = false;
      percheroEstado.pausaHasta = 0;
    }
  });

  enlazarFisicaPerchero(rack);
  renderPerchero();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      medirPerchero();
      aplicarPosicionPerchero();
    }, 120);
  });
}

// ------------------------------------------------------------
// 6. Arranque
// ------------------------------------------------------------
function initInicio() {
  initModalTallas();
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
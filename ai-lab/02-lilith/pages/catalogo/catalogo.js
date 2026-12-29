// ============================================================
// LILITH STREETWEAR — pages/catalogo/catalogo.js · Fase 5
// ------------------------------------------------------------
// Grilla, filtros (categoría, precio, orden), lectura de ?q= y
// ?categoria=, contador de visibles, estado vacío y modal de talla.
// ============================================================

(function () {
  // Estado actual del catálogo
  const estado = {
    categoria: 'todo',
    q: '',
    precioMin: '',
    precioMax: '',
    orden: 'relevantes',
  };

  // Referencias DOM
  const grid = document.querySelector('[data-lil-grid-catalogo]');
  const vacio = document.querySelector('[data-lil-vacio]');
  const contador = document.querySelector('[data-lil-contador]');
  const resumenBusqueda = document.querySelector('[data-lil-resumen-busqueda]');
  const chipsCat = document.querySelector('[data-lil-chips-categoria]');
  const inputMin = document.querySelector('[data-lil-precio-min]');
  const inputMax = document.querySelector('[data-lil-precio-max]');
  const selectOrden = document.querySelector('[data-lil-orden]');
  const btnLimpiar = document.querySelector('[data-lil-limpiar-filtros]');

  // Modal de talla
  const modalTallaEl = document.getElementById('modal-talla');
  const modalTallaTitulo = document.getElementById('modal-talla-titulo');
  const modalTallaOpciones = document.getElementById('modal-talla-opciones');
  const modalTallaConfirmar = document.getElementById('modal-talla-confirmar');

  let prendaPendiente = null;
  let tallaSeleccionadaModal = null;

  // ----------------------------------------------------------
  // Utilidades de URL
  // ----------------------------------------------------------
  function leerParametrosUrl() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('categoria');
    const q = params.get('q');

    if (cat && CATEGORIAS.includes(cat.toLowerCase())) {
      estado.categoria = cat.toLowerCase();
    }
    if (q) {
      estado.q = q;
    }
  }

  // ----------------------------------------------------------
  // Chips de categoría
  // ----------------------------------------------------------
  function renderChipsCategoria() {
    if (!chipsCat) return;
    chipsCat.innerHTML = '';

    const categorias = Services.getCategoriasConConteo();
    const opciones = [
      { id: 'todo', etiqueta: 'Todo', total: PRODUCTOS.length },
      ...categorias,
    ];

    opciones.forEach((op) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lil-chip' + (estado.categoria === op.id ? ' is-active' : '');
      btn.textContent = `${op.etiqueta} (${op.total})`;
      btn.setAttribute('aria-pressed', estado.categoria === op.id ? 'true' : 'false');

      btn.addEventListener('click', () => {
        estado.categoria = op.id;
        renderChipsCategoria();
        renderCatalogo();
      });

      chipsCat.appendChild(btn);
    });
  }

  // ----------------------------------------------------------
  // Render de la grilla
  // ----------------------------------------------------------
  function crearTarjeta(prenda) {
    const card = document.createElement('article');
    card.className = 'lil-card';

    // Media con alternancia prenda/modelo
    const media = document.createElement('div');
    media.className = 'lil-card__media';

    const enlaceProducto = `${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(prenda.id)}`;

    const linkMedia = document.createElement('a');
    linkMedia.href = enlaceProducto;
    linkMedia.setAttribute('aria-label', `Ver ${prenda.nombre}`);

    const imgBase = document.createElement('img');
    imgBase.className = 'lil-card__img--base';
    imgBase.src = rutaImg(prenda.imagenPrenda);
    imgBase.alt = prenda.nombre;
    imgBase.loading = 'lazy';
    aplicarFallbackImagen(imgBase, 'prenda', prenda.categoria);

    const imgAlt = document.createElement('img');
    imgAlt.className = 'lil-card__img--alt';
    imgAlt.src = rutaImg(prenda.imagenModelo);
    imgAlt.alt = `${prenda.nombre} en modelo`;
    imgAlt.loading = 'lazy';
    aplicarFallbackImagen(imgAlt, 'modelo');

    linkMedia.append(imgBase, imgAlt);
    media.appendChild(linkMedia);

    // Alternancia por hover y foco (accesibilidad teclado)
    const activarSwap = () => media.classList.add('is-swap');
    const desactivarSwap = () => media.classList.remove('is-swap');
    card.addEventListener('mouseenter', activarSwap);
    card.addEventListener('mouseleave', desactivarSwap);
    card.addEventListener('focusin', activarSwap);
    card.addEventListener('focusout', desactivarSwap);

    // Body
    const body = document.createElement('div');
    body.className = 'lil-card__body';

    const cat = document.createElement('span');
    cat.className = 'lil-card__cat';
    cat.textContent = prenda.etiquetaCategoria;

    const title = document.createElement('h3');
    title.className = 'lil-card__title';
    const linkTitle = document.createElement('a');
    linkTitle.href = enlaceProducto;
    linkTitle.textContent = prenda.nombre;
    title.appendChild(linkTitle);

    const price = document.createElement('span');
    price.className = 'lil-card__price';
    price.textContent = prenda.precioFormateado;

    const actions = document.createElement('div');
    actions.className = 'lil-card__actions';

    const btnAgregar = document.createElement('button');
    btnAgregar.type = 'button';
    btnAgregar.className = 'lil-btn lil-btn--primary lil-btn--sm lil-btn--block';
    btnAgregar.innerHTML = `<i class="bi bi-bag-plus" aria-hidden="true"></i> Agregar`;
    btnAgregar.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      abrirModalTalla(prenda);
    });

    actions.appendChild(btnAgregar);
    body.append(cat, title, price, actions);

    card.append(media, body);
    return card;
  }

  function renderCatalogo() {
    if (!grid) return;

    const resultados = Services.getProductos({
      categoria: estado.categoria,
      q: estado.q,
      precioMin: estado.precioMin === '' ? null : estado.precioMin,
      precioMax: estado.precioMax === '' ? null : estado.precioMax,
      orden: estado.orden,
    });

    grid.innerHTML = '';

    // Contador visible
    if (contador) {
      const n = resultados.length;
      contador.textContent = `${n} ${n === 1 ? 'prenda visible' : 'prendas visibles'}`;
    }

    // Resumen de búsqueda si hay q
    if (resumenBusqueda) {
      if (estado.q) {
        resumenBusqueda.hidden = false;
        resumenBusqueda.textContent = `Resultados para "${estado.q}"`;
      } else {
        resumenBusqueda.hidden = true;
        resumenBusqueda.textContent = '';
      }
    }

    if (!resultados.length) {
      if (vacio) vacio.hidden = false;
      return;
    }
    if (vacio) vacio.hidden = true;

    const fragmento = document.createDocumentFragment();
    resultados.forEach((p) => fragmento.appendChild(crearTarjeta(p)));
    grid.appendChild(fragmento);
  }

  // ----------------------------------------------------------
  // Modal de talla
  // ----------------------------------------------------------
  function obtenerInstanciaModal() {
    if (!modalTallaEl) return null;
    if (window.bootstrap && window.bootstrap.Modal) {
      return window.bootstrap.Modal.getOrCreateInstance(modalTallaEl);
    }
    return null;
  }

  function abrirModalTalla(prenda) {
    prendaPendiente = prenda;
    tallaSeleccionadaModal = null;

    if (!modalTallaEl || !modalTallaOpciones) return;

    if (modalTallaTitulo) {
      modalTallaTitulo.textContent = `Elige tu talla · ${prenda.nombre}`;
    }

    modalTallaOpciones.innerHTML = '';
    prenda.tallas.forEach((talla) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lil-talla-btn';
      btn.textContent = talla;
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', () => {
        tallaSeleccionadaModal = talla;
        Array.from(modalTallaOpciones.children).forEach((b) => {
          const activa = b === btn;
          b.classList.toggle('is-active', activa);
          b.setAttribute('aria-pressed', activa ? 'true' : 'false');
        });
      });
      modalTallaOpciones.appendChild(btn);
    });

    const inst = obtenerInstanciaModal();
    if (inst) {
      inst.show();
    } else {
      // Fallback básico si Bootstrap JS no está disponible
      modalTallaEl.style.display = 'block';
      modalTallaEl.classList.add('show');
      modalTallaEl.style.backgroundColor = 'rgba(0,0,0,.65)';
    }
  }

  function cerrarModalTalla() {
    const inst = obtenerInstanciaModal();
    if (inst) {
      inst.hide();
    } else if (modalTallaEl) {
      modalTallaEl.classList.remove('show');
      modalTallaEl.style.display = 'none';
    }
  }

  if (modalTallaConfirmar) {
    modalTallaConfirmar.addEventListener('click', () => {
      if (!prendaPendiente) return;
      if (!tallaSeleccionadaModal) {
        lilToast('Elige una talla antes de continuar.', 'warn');
        return;
      }
      const res = Services.agregarAlCarrito(prendaPendiente.id, tallaSeleccionadaModal, 1);
      if (res.ok) {
        lilToast(`${prendaPendiente.nombre} (${tallaSeleccionadaModal}) añadido al carrito.`, 'ok');
        cerrarModalTalla();
      } else {
        lilToast('No se pudo agregar la prenda.', 'warn');
      }
    });
  }

  // ----------------------------------------------------------
  // Eventos de filtros
  // ----------------------------------------------------------
  function enlazarEventos() {
    if (inputMin) {
      inputMin.addEventListener('input', () => {
        estado.precioMin = inputMin.value.trim();
        renderCatalogo();
      });
    }
    if (inputMax) {
      inputMax.addEventListener('input', () => {
        estado.precioMax = inputMax.value.trim();
        renderCatalogo();
      });
    }
    if (selectOrden) {
      selectOrden.addEventListener('change', () => {
        estado.orden = selectOrden.value;
        renderCatalogo();
      });
    }
    if (btnLimpiar) {
      btnLimpiar.addEventListener('click', () => {
        estado.categoria = 'todo';
        estado.q = '';
        estado.precioMin = '';
        estado.precioMax = '';
        estado.orden = 'relevantes';

        if (inputMin) inputMin.value = '';
        if (inputMax) inputMax.value = '';
        if (selectOrden) selectOrden.value = 'relevantes';

        // Limpiar URL
        const url = new URL(window.location.href);
        url.searchParams.delete('categoria');
        url.searchParams.delete('q');
        window.history.replaceState({}, '', url.toString());

        renderChipsCategoria();
        renderCatalogo();
      });
    }
  }

  // ----------------------------------------------------------
  // Arranque
  // ----------------------------------------------------------
  function init() {
    leerParametrosUrl();
    renderChipsCategoria();
    enlazarEventos();
    renderCatalogo();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
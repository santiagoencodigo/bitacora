// ============================================================
// LILITH STREETWEAR — pages/producto/producto.js · Fase 5
// ------------------------------------------------------------
// Detalle de producto: imagen con alternancia prenda/modelo,
// tallas, cantidad, agregar al carrito y relacionados.
// ============================================================

(function () {
  const contDetalle = document.querySelector('[data-lil-producto-detalle]');
  const contVacio = document.querySelector('[data-lil-producto-vacio]');
  const bloqueRelacionados = document.querySelector('[data-lil-relacionados]');
  const gridRelacionados = document.querySelector('[data-lil-relacionados-grid]');

  let prenda = null;
  let tallaSeleccionada = null;
  let cantidad = 1;

  // ----------------------------------------------------------
  // Leer ?id=
  // ----------------------------------------------------------
  function obtenerIdUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
  }

  // ----------------------------------------------------------
  // Render del detalle
  // ----------------------------------------------------------
  function renderDetalle(p) {
    contDetalle.innerHTML = '';

    const grid = document.createElement('div');
    grid.className = 'lil-producto__grid';

    // -------- Media --------
    const media = document.createElement('div');
    media.className = 'lil-producto__media';

    const imgBase = document.createElement('img');
    imgBase.className = 'lil-producto__img--base';
    imgBase.src = rutaImg(p.imagenPrenda);
    imgBase.alt = p.nombre;
    aplicarFallbackImagen(imgBase, 'prenda', p.categoria);

    const imgAlt = document.createElement('img');
    imgAlt.className = 'lil-producto__img--alt';
    imgAlt.src = rutaImg(p.imagenModelo);
    imgAlt.alt = `${p.nombre} en modelo`;
    aplicarFallbackImagen(imgAlt, 'modelo');

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'lil-producto__toggle';
    toggle.innerHTML = `<i class="bi bi-arrow-repeat" aria-hidden="true"></i> Ver en modelo`;
    toggle.setAttribute('aria-label', 'Alternar entre prenda y modelo');

    toggle.addEventListener('click', () => {
      const activo = media.classList.toggle('is-swap');
      toggle.innerHTML = activo
        ? `<i class="bi bi-arrow-repeat" aria-hidden="true"></i> Ver prenda`
        : `<i class="bi bi-arrow-repeat" aria-hidden="true"></i> Ver en modelo`;
    });

    media.append(imgBase, imgAlt, toggle);

    // -------- Info --------
    const info = document.createElement('div');
    info.className = 'lil-producto__info';

    const cat = document.createElement('span');
    cat.className = 'lil-producto__cat';
    cat.textContent = p.etiquetaCategoria;

    const titulo = document.createElement('h1');
    titulo.className = 'lil-producto__titulo';
    titulo.textContent = p.nombre;

    const precio = document.createElement('div');
    precio.className = 'lil-producto__precio';
    precio.textContent = p.precioFormateado;

    const desc = document.createElement('p');
    desc.className = 'lil-producto__desc';
    desc.textContent = p.descripcion;

    // Meta: modelo y colores
    const meta = document.createElement('div');
    meta.className = 'lil-producto__meta';

    const modelo = Services.getModelo(p.modeloId);
    if (modelo) {
      const spanModelo = document.createElement('span');
      spanModelo.innerHTML = `<i class="bi bi-person" aria-hidden="true"></i> Modelo: ${modelo.nombre}`;
      meta.appendChild(spanModelo);
    }

    p.colores.forEach((color) => {
      const spanColor = document.createElement('span');
      spanColor.innerHTML = `<i class="bi bi-palette" aria-hidden="true"></i> ${color}`;
      meta.appendChild(spanColor);
    });

    // Tallas
    const labelTalla = document.createElement('span');
    labelTalla.className = 'lil-label';
    labelTalla.textContent = 'Talla';

    const contTallas = document.createElement('div');
    contTallas.className = 'lil-tallas';

    p.tallas.forEach((talla) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lil-talla-btn';
      btn.textContent = talla;
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', () => {
        tallaSeleccionada = talla;
        Array.from(contTallas.children).forEach((b) => {
          const activa = b === btn;
          b.classList.toggle('is-active', activa);
          b.setAttribute('aria-pressed', activa ? 'true' : 'false');
        });
      });
      contTallas.appendChild(btn);
    });

    // Cantidad + botón
    const acciones = document.createElement('div');
    acciones.className = 'lil-producto__acciones';

    const labelCant = document.createElement('span');
    labelCant.className = 'lil-label';
    labelCant.textContent = 'Cantidad';
    labelCant.style.marginBottom = '0';

    const contCant = document.createElement('div');
    contCant.className = 'lil-cantidad';

    const btnMenos = document.createElement('button');
    btnMenos.type = 'button';
    btnMenos.className = 'lil-cantidad__btn';
    btnMenos.innerHTML = '<i class="bi bi-dash" aria-hidden="true"></i>';
    btnMenos.setAttribute('aria-label', 'Disminuir cantidad');

    const inputCant = document.createElement('input');
    inputCant.type = 'number';
    inputCant.className = 'lil-cantidad__input';
    inputCant.min = '1';
    inputCant.max = '99';
    inputCant.value = '1';
    inputCant.setAttribute('aria-label', 'Cantidad');

    const btnMas = document.createElement('button');
    btnMas.type = 'button';
    btnMas.className = 'lil-cantidad__btn';
    btnMas.innerHTML = '<i class="bi bi-plus" aria-hidden="true"></i>';
    btnMas.setAttribute('aria-label', 'Aumentar cantidad');

    cantidad = 1;

    btnMenos.addEventListener('click', () => {
      cantidad = Math.max(1, cantidad - 1);
      inputCant.value = String(cantidad);
    });

    btnMas.addEventListener('click', () => {
      cantidad = Math.min(99, cantidad + 1);
      inputCant.value = String(cantidad);
    });

    inputCant.addEventListener('change', () => {
      const val = Math.floor(Number(inputCant.value) || 1);
      cantidad = Math.min(99, Math.max(1, val));
      inputCant.value = String(cantidad);
    });

    contCant.append(btnMenos, inputCant, btnMas);

    const btnAgregar = document.createElement('button');
    btnAgregar.type = 'button';
    btnAgregar.className = 'lil-btn lil-btn--primary';
    btnAgregar.innerHTML = `<i class="bi bi-bag-plus" aria-hidden="true"></i> Agregar al carrito`;
    btnAgregar.addEventListener('click', () => {
      if (!tallaSeleccionada) {
        lilToast('Elige una talla antes de continuar.', 'warn');
        return;
      }
      const res = Services.agregarAlCarrito(p.id, tallaSeleccionada, cantidad);
      if (res.ok) {
        lilToast(`${p.nombre} (${tallaSeleccionada}) × ${cantidad} añadido al carrito.`, 'ok');
      } else {
        lilToast('No se pudo agregar la prenda.', 'warn');
      }
    });

    acciones.append(labelCant, contCant, btnAgregar);

    info.append(cat, titulo, precio, desc, meta, labelTalla, contTallas, acciones);
    grid.append(media, info);
    contDetalle.appendChild(grid);
  }

  // ----------------------------------------------------------
  // Relacionados
  // ----------------------------------------------------------
  function crearTarjetaRelacionado(p) {
    const card = document.createElement('article');
    card.className = 'lil-card';

    const enlace = `${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(p.id)}`;

    const media = document.createElement('a');
    media.className = 'lil-card__media';
    media.href = enlace;
    media.style.display = 'block';

    const img = document.createElement('img');
    img.src = rutaImg(p.imagenPrenda);
    img.alt = p.nombre;
    img.loading = 'lazy';
    aplicarFallbackImagen(img, 'prenda', p.categoria);

    const imgAlt = document.createElement('img');
    imgAlt.className = 'lil-card__img--alt';
    imgAlt.src = rutaImg(p.imagenModelo);
    imgAlt.alt = `${p.nombre} en modelo`;
    imgAlt.loading = 'lazy';
    aplicarFallbackImagen(imgAlt, 'modelo');

    media.append(img, imgAlt);

    card.addEventListener('mouseenter', () => media.classList.add('is-swap'));
    card.addEventListener('mouseleave', () => media.classList.remove('is-swap'));

    const body = document.createElement('div');
    body.className = 'lil-card__body';

    const title = document.createElement('h3');
    title.className = 'lil-card__title';
    const a = document.createElement('a');
    a.href = enlace;
    a.textContent = p.nombre;
    title.appendChild(a);

    const price = document.createElement('span');
    price.className = 'lil-card__price';
    price.textContent = p.precioFormateado;

    body.append(title, price);
    card.append(media, body);
    return card;
  }

  function renderRelacionados(lista) {
    if (!bloqueRelacionados || !gridRelacionados) return;
    if (!lista.length) {
      bloqueRelacionados.hidden = true;
      return;
    }
    bloqueRelacionados.hidden = false;
    gridRelacionados.innerHTML = '';
    lista.forEach((p) => gridRelacionados.appendChild(crearTarjetaRelacionado(p)));
  }

  // ----------------------------------------------------------
  // Arranque
  // ----------------------------------------------------------
  function init() {
    const id = obtenerIdUrl();
    prenda = id ? Services.getProducto(id) : null;

    if (!prenda) {
      if (contDetalle) contDetalle.hidden = true;
      if (contVacio) contVacio.hidden = false;
      if (bloqueRelacionados) bloqueRelacionados.hidden = true;
      document.title = 'Prenda no encontrada · Lilith Streetwear';
      return;
    }

    document.title = `${prenda.nombre} · Lilith Streetwear`;
    if (contVacio) contVacio.hidden = true;
    renderDetalle(prenda);
    renderRelacionados(Services.getRelacionados(prenda.id, 4));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
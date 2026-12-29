// ============================================================
// LILITH STREETWEAR — pages/carrito/carrito.js · Fase 7
// ------------------------------------------------------------
// Carrito: cambiar cantidad, eliminar, subtotal, envío y total;
// botón "Finalizar compra" con modal de compra simulada.
// ============================================================

(function () {
  const contVacio = document.querySelector('[data-lil-carrito-vacio]');
  const contContenido = document.querySelector('[data-lil-carrito-contenido]');
  const contItems = document.querySelector('[data-lil-carrito-items]');
  const contador = document.querySelector('[data-lil-carrito-contador]');

  const elSubtotal = document.querySelector('[data-lil-subtotal]');
  const elEnvio = document.querySelector('[data-lil-envio]');
  const elTotal = document.querySelector('[data-lil-total]');
  const elNotaEnvio = document.querySelector('[data-lil-nota-envio]');

  const btnFinalizar = document.querySelector('[data-lil-finalizar]');
  const btnVaciar = document.querySelector('[data-lil-vaciar-carrito]');

  // ----------------------------------------------------------
  // Crear nodo de ítem
  // ----------------------------------------------------------
  function crearItemCarrito(item) {
    const prenda = item.prenda;

    const article = document.createElement('article');
    article.className = 'lil-carrito__item';
    article.dataset.id = item.id;
    article.dataset.talla = item.talla;

    // Miniatura con enlace al producto
    const enlaceThumb = document.createElement('a');
    enlaceThumb.className = 'lil-carrito__thumb';
    enlaceThumb.href = `${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(item.id)}`;
    enlaceThumb.setAttribute('aria-label', `Ver ${prenda.nombre}`);

    const img = document.createElement('img');
    img.src = rutaImg(prenda.imagenPrenda);
    img.alt = prenda.nombre;
    img.loading = 'lazy';
    aplicarFallbackImagen(img, 'prenda', prenda.categoria);
    enlaceThumb.appendChild(img);

    // Info
    const info = document.createElement('div');
    info.className = 'lil-carrito__item-info';

    const top = document.createElement('div');
    top.className = 'lil-carrito__item-top';

    const nombre = document.createElement('h2');
    nombre.className = 'lil-carrito__item-name';
    const enlaceNombre = document.createElement('a');
    enlaceNombre.href = `${LIL_URLS.PRODUCTO}?id=${encodeURIComponent(item.id)}`;
    enlaceNombre.textContent = prenda.nombre;
    nombre.appendChild(enlaceNombre);

    const btnRemove = document.createElement('button');
    btnRemove.type = 'button';
    btnRemove.className = 'lil-carrito__remove';
    btnRemove.setAttribute('aria-label', `Eliminar ${prenda.nombre} del carrito`);
    btnRemove.innerHTML = '<i class="bi bi-trash3" aria-hidden="true"></i>';
    btnRemove.addEventListener('click', () => {
      Services.eliminarDelCarrito(item.id, item.talla);
      lilToast(`${prenda.nombre} eliminado del carrito.`, 'ok');
    });

    top.append(nombre, btnRemove);

    const meta = document.createElement('div');
    meta.className = 'lil-carrito__item-meta';
    meta.innerHTML = `
      <span>${prenda.etiquetaCategoria}</span>
      <span>Talla: ${item.talla}</span>
    `;

    // Fila inferior: cantidad, precio unitario, subtotal
    const bottom = document.createElement('div');
    bottom.className = 'lil-carrito__item-bottom';

    const qty = document.createElement('div');
    qty.className = 'lil-carrito__qty';

    const btnMenos = document.createElement('button');
    btnMenos.type = 'button';
    btnMenos.className = 'lil-carrito__qty-btn';
    btnMenos.innerHTML = '<i class="bi bi-dash" aria-hidden="true"></i>';
    btnMenos.setAttribute('aria-label', `Disminuir cantidad de ${prenda.nombre}`);
    if (item.cantidad <= 1) btnMenos.disabled = true;

    const valor = document.createElement('span');
    valor.className = 'lil-carrito__qty-value';
    valor.textContent = String(item.cantidad);
    valor.setAttribute('aria-label', `Cantidad: ${item.cantidad}`);

    const btnMas = document.createElement('button');
    btnMas.type = 'button';
    btnMas.className = 'lil-carrito__qty-btn';
    btnMas.innerHTML = '<i class="bi bi-plus" aria-hidden="true"></i>';
    btnMas.setAttribute('aria-label', `Aumentar cantidad de ${prenda.nombre}`);

    btnMenos.addEventListener('click', () => {
      if (item.cantidad <= 1) return;
      const res = Services.actualizarCantidad(item.id, item.talla, item.cantidad - 1);
      if (!res.ok) lilToast('No se pudo actualizar la cantidad.', 'warn');
    });

    btnMas.addEventListener('click', () => {
      const res = Services.actualizarCantidad(item.id, item.talla, item.cantidad + 1);
      if (!res.ok) lilToast('No se pudo actualizar la cantidad.', 'warn');
    });

    qty.append(btnMenos, valor, btnMas);

    const unit = document.createElement('span');
    unit.className = 'lil-carrito__unit';
    unit.textContent = `${item.precioUnitarioFormateado} c/u`;

    const subtotal = document.createElement('span');
    subtotal.className = 'lil-carrito__subtotal';
    subtotal.textContent = item.subtotalFormateado;

    bottom.append(qty, unit, subtotal);
    info.append(top, meta, bottom);

    article.append(enlaceThumb, info);
    return article;
  }

  // ----------------------------------------------------------
  // Render completo
  // ----------------------------------------------------------
  function render() {
    const resumen = Services.getResumenCarrito();

    if (contador) {
      const n = resumen.cantidadTotal;
      contador.textContent = `${n} ${n === 1 ? 'unidad' : 'unidades'}`;
    }

    if (resumen.vacio) {
      if (contContenido) contContenido.hidden = true;
      if (contVacio) contVacio.hidden = false;
      return;
    }

    if (contVacio) contVacio.hidden = true;
    if (contContenido) contContenido.hidden = false;

    // Lista de ítems
    if (contItems) {
      contItems.innerHTML = '';
      const frag = document.createDocumentFragment();
      resumen.items.forEach((item) => frag.appendChild(crearItemCarrito(item)));
      contItems.appendChild(frag);
    }

    // Totales
    if (elSubtotal) elSubtotal.textContent = resumen.subtotalFormateado;

    if (elEnvio) {
      if (resumen.envio === 0 && resumen.subtotal > 0) {
        elEnvio.textContent = 'Gratis';
      } else {
        elEnvio.textContent = resumen.envioFormateado;
      }
    }

    if (elNotaEnvio) {
      if (resumen.faltaParaEnvioGratis > 0) {
        elNotaEnvio.hidden = false;
        elNotaEnvio.textContent =
          `Te faltan ${resumen.faltaParaEnvioGratisFormateado} para envío gratis ` +
          `(desde ${resumen.envioGratisDesdeFormateado}).`;
      } else if (resumen.envioGratis) {
        elNotaEnvio.hidden = false;
        elNotaEnvio.textContent = '¡Tu pedido tiene envío gratis!';
      } else {
        elNotaEnvio.hidden = true;
        elNotaEnvio.textContent = '';
      }
    }

    if (elTotal) elTotal.textContent = resumen.totalFormateado;
  }

  // ----------------------------------------------------------
  // Finalizar compra (modal simulación)
  // ----------------------------------------------------------
  if (btnFinalizar) {
    btnFinalizar.addEventListener('click', () => {
      const resumen = Services.getResumenCarrito();
      if (resumen.vacio) {
        lilToast('Tu carrito está vacío.', 'warn');
        return;
      }

      lilModal({
        titulo: 'Compra simulada',
        cuerpoHtml: `
          <p>
            Esta tienda es un proyecto de portafolio con frontend y JavaScript simulado:
            <strong>no se procesan pagos reales</strong> ni se envían datos a ningún servidor.
          </p>
          <p class="mb-0">
            Tu pedido simulado tiene un total de
            <strong>${resumen.totalFormateado}</strong>
            (${resumen.cantidadTotal} ${resumen.cantidadTotal === 1 ? 'unidad' : 'unidades'}).
          </p>
        `,
        botonTexto: 'Entendido',
      });
    });
  }

  // ----------------------------------------------------------
  // Vaciar carrito
  // ----------------------------------------------------------
  if (btnVaciar) {
    btnVaciar.addEventListener('click', () => {
      const resumen = Services.getResumenCarrito();
      if (resumen.vacio) return;
      Services.vaciarCarrito();
      lilToast('Carrito vaciado.', 'ok');
    });
  }

  // ----------------------------------------------------------
  // Escuchar cambios del carrito (incluye cambios desde navbar)
  // ----------------------------------------------------------
  window.addEventListener(Services.EVENTOS.CARRITO, () => {
    render();
  });

  // ----------------------------------------------------------
  // Arranque
  // ----------------------------------------------------------
  function init() {
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
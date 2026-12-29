// ============================================================
// LILITH STREETWEAR — js/services.js · Fase 2
// ------------------------------------------------------------
// Backend simulado: productos, modelos, sesión y carrito.
// Depende de data.js (debe cargarse después de él).
// ============================================================

// ------------------------------------------------------------
// Constantes de negocio y almacenamiento
// ------------------------------------------------------------
const ENVIO_COSTO = 12000;          // COP
const ENVIO_GRATIS_DESDE = 250000;  // COP

const CLAVES_STORAGE = Object.freeze({
  sesion: 'lilith_sesion',
  carrito: 'lilith_carrito',
});

const EVENTOS = Object.freeze({
  CARRITO: 'lilith:carrito-actualizado',
  SESION: 'lilith:sesion-actualizada',
});

const ORDENES = Object.freeze({
  RELEVANTES: 'relevantes',
  BARATOS: 'baratos',
  CAROS: 'caros',
  CALIDAD_PRECIO: 'calidad-precio',
});

// ------------------------------------------------------------
// Almacenamiento seguro: sessionStorage con respaldo en memoria.
// Si el navegador bloquea sessionStorage (file://, modo privado),
// la app sigue funcionando sin romperse.
// ------------------------------------------------------------
const almacenamiento = (() => {
  const memoria = new Map();
  let usaSession = false;
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const k = '__lilith_probe__';
      window.sessionStorage.setItem(k, '1');
      window.sessionStorage.removeItem(k);
      usaSession = true;
    }
  } catch (e) {
    usaSession = false;
  }
  return {
    get(clave) {
      if (usaSession) {
        try {
          return window.sessionStorage.getItem(clave);
        } catch (e) { /* cae a memoria */ }
      }
      return memoria.has(clave) ? memoria.get(clave) : null;
    },
    set(clave, valor) {
      if (usaSession) {
        try {
          window.sessionStorage.setItem(clave, valor);
          return;
        } catch (e) { /* cae a memoria */ }
      }
      memoria.set(clave, valor);
    },
    remove(clave) {
      if (usaSession) {
        try {
          window.sessionStorage.removeItem(clave);
          return;
        } catch (e) { /* cae a memoria */ }
      }
      memoria.delete(clave);
    },
  };
})();

// Emite un CustomEvent en window si el entorno lo permite.
function emitirEvento(nombre, detalle) {
  if (
    typeof window !== 'undefined' &&
    typeof window.dispatchEvent === 'function' &&
    typeof CustomEvent === 'function'
  ) {
    window.dispatchEvent(new CustomEvent(nombre, { detail: detalle }));
  }
}

// ------------------------------------------------------------
// Utilidades de texto y orden
// ------------------------------------------------------------
function normalizarTexto(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function dividirTerminos(q) {
  const norm = normalizarTexto(q);
  return norm ? norm.split(/\s+/).filter(Boolean) : [];
}

function coincideConTerminos(prenda, terminos) {
  if (!terminos.length) return true;
  const textoPrenda = normalizarTexto(prenda.textoBusqueda);
  return terminos.every((t) => textoPrenda.includes(t));
}

function compararRelevancia(a, b) {
  return (
    b.relevancia - a.relevancia ||
    b.calidad - a.calidad ||
    a.nombre.localeCompare(b.nombre, 'es')
  );
}

// Fisher–Yates: mezcla aleatoria sin mutar el original.
function mezclar(lista) {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// ------------------------------------------------------------
// Consultas de catálogo
// ------------------------------------------------------------

// Filtra por categoría, texto, rango de precio y ordena.
// - categoria: 'todo' | 'jeans' | 'camisetas' | 'hoodies' | 'shorts'
// - q: texto libre (AND de términos, sin tildes ni mayúsculas)
// - precioMin / precioMax: número o null
// - orden: ver ORDENES
function obtenerProductos({
  categoria = 'todo',
  q = '',
  precioMin = null,
  precioMax = null,
  orden = ORDENES.RELEVANTES,
} = {}) {
  const cat = normalizarTexto(categoria);
  const filtrarCat = cat && cat !== 'todo' && cat !== 'todos';
  const terminos = dividirTerminos(q);

  const min = (precioMin !== null && precioMin !== undefined && String(precioMin).trim() !== '')
    ? Number(precioMin)
    : null;
  const max = (precioMax !== null && precioMax !== undefined && String(precioMax).trim() !== '')
    ? Number(precioMax)
    : null;

  const resultado = PRODUCTOS.filter((p) => {
    if (filtrarCat && p.categoria !== cat) return false;
    if (!coincideConTerminos(p, terminos)) return false;
    if (min !== null && !Number.isNaN(min) && p.precio < min) return false;
    if (max !== null && !Number.isNaN(max) && p.precio > max) return false;
    return true;
  });

  switch (orden) {
    case ORDENES.BARATOS:
      resultado.sort((a, b) => a.precio - b.precio || compararRelevancia(a, b));
      break;
    case ORDENES.CAROS:
      resultado.sort((a, b) => b.precio - a.precio || compararRelevancia(a, b));
      break;
    case ORDENES.CALIDAD_PRECIO:
      resultado.sort((a, b) => b.indiceCalidadPrecio - a.indiceCalidadPrecio || compararRelevancia(a, b));
      break;
    case ORDENES.RELEVANTES:
    default:
      resultado.sort(compararRelevancia);
      break;
  }
  return resultado;
}

function getProducto(id) {
  return INDICE_PRENDAS.get(id) || null;
}

// Búsqueda en vivo para la navbar. Devuelve hasta `limite` prendas.
function buscarProductos(texto, limite = 6) {
  const terminos = dividirTerminos(texto);
  if (!terminos.length) return [];
  const res = PRODUCTOS
    .filter((p) => coincideConTerminos(p, terminos))
    .sort(compararRelevancia);
  return typeof limite === 'number' && limite > 0 ? res.slice(0, limite) : res;
}

// Productos relacionados: misma categoría primero, luego mismo modelo,
// luego aleatorio para no repetir patrones.
function getRelacionados(id, limite = 4) {
  const actual = getProducto(id);
  if (!actual) return [];

  const otros = PRODUCTOS.filter((p) => p.id !== id);
  const mismaCategoria = otros
    .filter((p) => p.categoria === actual.categoria)
    .sort(compararRelevancia);
  const mismoModelo = otros
    .filter((p) => p.categoria !== actual.categoria && p.modeloId === actual.modeloId)
    .sort(compararRelevancia);
  const resto = mezclar(
    otros.filter((p) => p.categoria !== actual.categoria && p.modeloId !== actual.modeloId)
  );

  const vistos = new Set();
  const resultado = [];
  for (const p of [...mismaCategoria, ...mismoModelo, ...resto]) {
    if (!vistos.has(p.id)) {
      vistos.add(p.id);
      resultado.push(p);
    }
    if (resultado.length >= limite) break;
  }
  return resultado;
}

// Categorías con su conteo actual. Alimenta chips y contadores.
function getCategoriasConConteo() {
  return CATEGORIAS.map((id) => ({
    id,
    etiqueta: ETIQUETAS_CATEGORIA[id] || id,
    total: PRODUCTOS.filter((p) => p.categoria === id).length,
  }));
}

// Selección aleatoria para el perchero.
// - Si categoria es 'todo' o vacía: mezcla todo el catálogo.
// - Si es una categoría: prioriza esa categoría y, si no alcanza
//   para `cantidad`, completa con otras categorías.
// Refrescar la página → nueva combinación. Añadir prendas a
// PRODUCTOS → entran al sorteo automáticamente.
function getRackSelection(categoria = 'todo', cantidad = 8) {
  const cat = normalizarTexto(categoria);
  const cuantos = Math.max(1, Math.floor(Number(cantidad) || 8));

  if (!cat || cat === 'todo' || cat === 'todos') {
    return mezclar(PRODUCTOS).slice(0, cuantos);
  }

  const deCategoria = mezclar(PRODUCTOS.filter((p) => p.categoria === cat));
  if (deCategoria.length >= cuantos) return deCategoria.slice(0, cuantos);

  const relleno = mezclar(PRODUCTOS.filter((p) => p.categoria !== cat));
  return [...deCategoria, ...relleno].slice(0, cuantos);
}

// ------------------------------------------------------------
// Modelos
// ------------------------------------------------------------
function getModelos() {
  return [...MODELOS];
}

function getModelo(id) {
  return INDICE_MODELOS.get(id) || null;
}

function getProductosPorModelo(modeloId) {
  return PRODUCTOS
    .filter((p) => p.modeloId === modeloId)
    .sort(compararRelevancia);
}

// Modelos que tienen al menos una prenda en la categoría dada.
// Alimenta el dropdown del carrusel de modelos del inicio.
function getModelosPorCategoria(categoria = 'todo') {
  const cat = normalizarTexto(categoria);
  if (!cat || cat === 'todo' || cat === 'todos') {
    const idsConPrenda = new Set(PRODUCTOS.map((p) => p.modeloId));
    return MODELOS.filter((m) => idsConPrenda.has(m.id));
  }
  const ids = new Set(
    PRODUCTOS.filter((p) => p.categoria === cat).map((p) => p.modeloId)
  );
  return MODELOS.filter((m) => ids.has(m.id));
}

// ------------------------------------------------------------
// Sesión
// ------------------------------------------------------------
function getSesion() {
  const raw = almacenamiento.get(CLAVES_STORAGE.sesion);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (data && typeof data.nombre === 'string' && data.nombre.trim()) {
      return { nombre: data.nombre.trim(), iniciadoEn: data.iniciadoEn || null };
    }
    return null;
  } catch (e) {
    return null;
  }
}

function iniciarSesion(nombre) {
  const limpio = String(nombre ?? '').trim();
  if (!limpio) return null;
  const sesion = { nombre: limpio, iniciadoEn: new Date().toISOString() };
  almacenamiento.set(CLAVES_STORAGE.sesion, JSON.stringify(sesion));
  emitirEvento(EVENTOS.SESION, { sesion });
  return sesion;
}

function cerrarSesion() {
  almacenamiento.remove(CLAVES_STORAGE.sesion);
  emitirEvento(EVENTOS.SESION, { sesion: null });
}

function estaLogueado() {
  return getSesion() !== null;
}

// ------------------------------------------------------------
// Carrito
// ------------------------------------------------------------
function contarUnidades(items) {
  return items.reduce((total, it) => total + (Number(it.cantidad) || 0), 0);
}

// Lee y sanea el carrito crudo de sessionStorage.
// Descarta ítems con producto inexistente o estructura inválida.
function leerCarritoCrudo() {
  const raw = almacenamiento.get(CLAVES_STORAGE.carrito);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (it) =>
          it &&
          typeof it.id === 'string' &&
          typeof it.talla === 'string' &&
          Number.isFinite(Number(it.cantidad)) &&
          Number(it.cantidad) > 0 &&
          INDICE_PRENDAS.has(it.id)
      )
      .map((it) => ({
        id: it.id,
        talla: it.talla,
        cantidad: Math.max(1, Math.floor(Number(it.cantidad))),
      }));
  } catch (e) {
    return [];
  }
}

function guardarCarrito(items) {
  almacenamiento.set(CLAVES_STORAGE.carrito, JSON.stringify(items));
  emitirEvento(EVENTOS.CARRITO, {
    items,
    contador: contarUnidades(items),
  });
}

// Carrito enriquecido con la prenda completa y subtotales.
function getCarritoDetallado() {
  return leerCarritoCrudo()
    .map((item) => {
      const prenda = INDICE_PRENDAS.get(item.id);
      if (!prenda) return null;
      const subtotal = prenda.precio * item.cantidad;
      return {
        ...item,
        prenda,
        precioUnitario: prenda.precio,
        precioUnitarioFormateado: prenda.precioFormateado,
        subtotal,
        subtotalFormateado: formatearPrecio(subtotal),
      };
    })
    .filter(Boolean);
}

// Resumen completo para la página del carrito y la navbar.
function getResumenCarrito() {
  const items = getCarritoDetallado();
  const cantidadTotal = items.reduce((s, i) => s + i.cantidad, 0);
  const subtotal = items.reduce((s, i) => s + i.subtotal, 0);
  const envio = (subtotal === 0 || subtotal >= ENVIO_GRATIS_DESDE) ? 0 : ENVIO_COSTO;
  const total = subtotal + envio;
  const faltaParaEnvioGratis = (subtotal > 0 && subtotal < ENVIO_GRATIS_DESDE)
    ? ENVIO_GRATIS_DESDE - subtotal
    : 0;

  return {
    items,
    cantidadTotal,
    subtotal,
    subtotalFormateado: formatearPrecio(subtotal),
    envio,
    envioFormateado: formatearPrecio(envio),
    envioGratis: envio === 0 && subtotal > 0,
    envioGratisDesde: ENVIO_GRATIS_DESDE,
    envioGratisDesdeFormateado: formatearPrecio(ENVIO_GRATIS_DESDE),
    faltaParaEnvioGratis,
    faltaParaEnvioGratisFormateado: formatearPrecio(faltaParaEnvioGratis),
    total,
    totalFormateado: formatearPrecio(total),
    vacio: items.length === 0,
  };
}

// Agrega una prenda. Devuelve { ok, motivo?, item?, items, contador }.
// Valida que el producto exista y que la talla pertenezca a la prenda.
function agregarAlCarrito(id, talla, cantidad = 1) {
  const prenda = INDICE_PRENDAS.get(id);
  if (!prenda) return { ok: false, motivo: 'producto-inexistente' };

  const tallaNorm = String(talla ?? '').trim().toUpperCase();
  const tallaOriginal = prenda.tallas.find(
    (t) => String(t).toUpperCase() === tallaNorm
  );
  if (!tallaOriginal) return { ok: false, motivo: 'talla-invalida' };

  const cant = Math.max(1, Math.floor(Number(cantidad) || 1));
  const items = leerCarritoCrudo();
  const existente = items.find((it) => it.id === id && it.talla === tallaOriginal);

  if (existente) {
    existente.cantidad += cant;
  } else {
    items.push({ id, talla: tallaOriginal, cantidad: cant });
  }

  guardarCarrito(items);
  return {
    ok: true,
    item: { id, talla: tallaOriginal, cantidad: cant },
    items,
    contador: contarUnidades(items),
  };
}

// Cambia la cantidad de una línea. Si cantidad <= 0, la elimina.
function actualizarCantidad(id, talla, cantidad) {
  const cant = Math.floor(Number(cantidad));
  const items = leerCarritoCrudo();
  const idx = items.findIndex((it) => it.id === id && it.talla === talla);
  if (idx === -1) return { ok: false, motivo: 'no-encontrado', items };

  if (!Number.isFinite(cant) || cant <= 0) {
    items.splice(idx, 1);
  } else {
    items[idx].cantidad = cant;
  }

  guardarCarrito(items);
  return { ok: true, items, contador: contarUnidades(items) };
}

function eliminarDelCarrito(id, talla) {
  const items = leerCarritoCrudo().filter(
    (it) => !(it.id === id && it.talla === talla)
  );
  guardarCarrito(items);
  return { ok: true, items, contador: contarUnidades(items) };
}

function vaciarCarrito() {
  guardarCarrito([]);
  return { ok: true, items: [], contador: 0 };
}

function getContadorCarrito() {
  return contarUnidades(leerCarritoCrudo());
}

// ------------------------------------------------------------
// Fachada única: Services
// ------------------------------------------------------------
const Services = Object.freeze({
  ENVIO_COSTO,
  ENVIO_GRATIS_DESDE,
  CLAVES_STORAGE,
  EVENTOS,
  ORDENES,

  normalizarTexto,

  getProductos: obtenerProductos,
  getProducto,
  buscar: buscarProductos,
  getRelacionados,
  getCategoriasConConteo,
  getRackSelection,

  getModelos,
  getModelo,
  getProductosPorModelo,
  getModelosPorCategoria,

  getSesion,
  iniciarSesion,
  cerrarSesion,
  estaLogueado,

  getCarrito: leerCarritoCrudo,
  getCarritoDetallado,
  getResumenCarrito,
  agregarAlCarrito,
  actualizarCantidad,
  eliminarDelCarrito,
  vaciarCarrito,
  getContadorCarrito,
});
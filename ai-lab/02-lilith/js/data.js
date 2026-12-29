// ============================================================
// LILITH STREETWEAR — js/data.js
// ------------------------------------------------------------
// Modelo de datos completo: constantes, clases, MODELOS y PRODUCTOS.
// Sin lógica de interfaz. Añadir una prenda o un modelo nuevo se
// hace AQUÍ y en ningún otro archivo.
// ============================================================

// ------------------------------------------------------------
// Constantes de dominio
// ------------------------------------------------------------

// Categorías que reconoce toda la app. Añadir una aquí + sus productos
// en PRODUCTOS la habilita sola en chips, buscador y contadores.
const CATEGORIAS = Object.freeze(['jeans', 'camisetas', 'hoodies', 'shorts']);

// Etiqueta legible para chips, títulos y perchero.
const ETIQUETAS_CATEGORIA = Object.freeze({
  jeans:     'Pantalones',
  camisetas: 'Camisetas',
  hoodies:   'Hoodies',
  shorts:    'Shorts',
});

// Formateador de números es-CO ("189.000"). No usamos style:'currency'
// porque algunos navegadores meten un espacio entre "$" y el número;
// anteponemos el "$" a mano para tener control total del resultado.
const FORMATEADOR_PRECIO = new Intl.NumberFormat('es-CO', {
  maximumFractionDigits: 0,
});

function formatearPrecio(valor) {
  return '$' + FORMATEADOR_PRECIO.format(valor);
}

// Prefijo de ruta base. Cada página lo declara ANTES de cargar los scripts:
//   - index.html (raíz)        →  <script>window.LIL_BASE = '';</script>
//   - pages/*/index.html       →  <script>window.LIL_BASE = '../../';</script>
// data.js guarda rutas relativas limpias ("prendas/x.webp") y las
// resuelve con rutaImg(); el renderizado no piensa en la profundidad.
const BASE = (typeof window !== 'undefined' && window.LIL_BASE) || '';

function rutaImg(rutaRelativa) {
  return BASE + 'assets/img/' + rutaRelativa;
}

// ------------------------------------------------------------
// Clase base: Prenda
// ------------------------------------------------------------
class Prenda {
  constructor(datos) {
    const {
      id, nombre, categoria, descripcion, precio, tallas, colores,
      palabrasClave, relevancia, calidad,
      imagenPrenda, imagenModelo, imagenPerchero, modeloId,
    } = datos;

    this.id             = id;
    this.nombre         = nombre;
    this.categoria      = categoria;
    this.descripcion    = descripcion;
    this.precio         = precio;               // entero en COP
    this.tallas         = [...tallas];
    this.colores        = [...colores];
    this.palabrasClave  = [...palabrasClave];   // minúsculas, sin tildes
    this.relevancia     = relevancia;           // 1–5 · orden "Más relevantes"
    this.calidad        = calidad;              // 1–5 · orden "Mejor calidad-precio"
    this.imagenPrenda   = imagenPrenda;         // "prendas/{id}.webp"
    this.imagenModelo   = imagenModelo;         // "modelos/{modeloId}.webp"
    this.imagenPerchero = imagenPerchero;       // "perchero/{id}.png"
    this.modeloId       = modeloId;
  }

  get precioFormateado() {
    return formatearPrecio(this.precio);
  }

  // calidad ÷ precio (cuanto más alto, mejor relación).
  get indiceCalidadPrecio() {
    return this.calidad / this.precio;
  }

  get textoBusqueda() {
    return [this.nombre, this.descripcion, ...this.palabrasClave].join(' ');
  }

  get etiquetaCategoria() {
    return ETIQUETAS_CATEGORIA[this.categoria] || this.categoria;
  }
}

// ------------------------------------------------------------
// Subclases: fijan la categoría y añaden un campo propio del tipo.
// ------------------------------------------------------------

class Jean extends Prenda {
  constructor(datos) {
    super({ ...datos, categoria: 'jeans' });
    this.calce = datos.calce || 'baggy'; // 'baggy' | 'ultra-baggy' | 'jort'
  }
}

class Camiseta extends Prenda {
  constructor(datos) {
    super({ ...datos, categoria: 'camisetas' });
    this.manga = datos.manga || 'corta'; // 'corta' | 'larga'
  }
}

class Hoodie extends Prenda {
  constructor(datos) {
    super({ ...datos, categoria: 'hoodies' });
    this.tipo = datos.tipo || 'clasico'; // 'clasico' | 'canguro' | 'zip'
  }
}

class Short extends Prenda {
  constructor(datos) {
    super({ ...datos, categoria: 'shorts' });
    this.largo = datos.largo || 'medio'; // 'corto' | 'medio' | 'jort'
  }
}

// ------------------------------------------------------------
// Clase Modelo
// ------------------------------------------------------------
class Modelo {
  constructor({ id, nombre, descripcion, imagen }) {
    this.id          = id;
    this.nombre      = nombre;
    this.descripcion = descripcion;
    this.imagen      = imagen; // "modelos/{id}.webp"
  }
}

// ============================================================
// MODELOS — personajes originales de Lilith
// ============================================================
// La descripción se reutiliza literalmente en los prompts de imagen
// (Fase 2) para mantener consistencia entre prendas y personajes.
// ============================================================

const MODELOS = [
  new Modelo({
    id: 'nyx',
    nombre: 'Nyx',
    descripcion: 'Cabello negro largo con mechas rojas, mirada serena. Se mueve como si la noche le perteneciera y viste siempre prendas oscuras de caída ancha.',
    imagen: 'modelos/nyx.webp',
  }),
  new Modelo({
    id: 'kael',
    nombre: 'Kael',
    descripcion: 'Cabello blanco corto, cicatriz en la ceja, complexión atlética. Postura relajada y una media sonrisa que nunca termina de mostrarse.',
    imagen: 'modelos/kael.webp',
  }),
  new Modelo({
    id: 'vera',
    nombre: 'Vera',
    descripcion: 'Bob violeta, gafas pequeñas, actitud irónica. Mira de frente y no se disculpa por nada.',
    imagen: 'modelos/vera.webp',
  }),
  new Modelo({
    id: 'dante-rui',
    nombre: 'Dante Rui',
    descripcion: 'Piel morena, rastas cortas, audífonos grandes. Camina con calma y escucha música que nadie más oye.',
    imagen: 'modelos/dante-rui.webp',
  }),
  new Modelo({
    id: 'mika',
    nombre: 'Mika',
    descripcion: 'Dos moños rosados, energética, parches en la cara. Salta, corre, se ríe; nunca se queda quieta.',
    imagen: 'modelos/mika.webp',
  }),
  new Modelo({
    id: 'oren',
    nombre: 'Oren',
    descripcion: 'Alto, cabello verde oscuro recogido, expresión calmada. Observa antes de hablar y viste siluetas amplias.',
    imagen: 'modelos/oren.webp',
  }),
  new Modelo({
    id: 'sable',
    nombre: 'Sable',
    descripcion: 'Cabello plateado rapado a un lado, piercings, estilo gótico. Elegante, nocturno, con una calma que intimida.',
    imagen: 'modelos/sable.webp',
  }),
  new Modelo({
    id: 'juno',
    nombre: 'Juno',
    descripcion: 'Rizos cobrizos, pecas, skater. Andar relajado y siempre una tabla o una gorra a mano.',
    imagen: 'modelos/juno.webp',
  }),
];

// ============================================================
// PRODUCTOS — 18 prendas (5 jeans, 5 camisetas, 4 hoodies, 4 shorts)
// ============================================================
// Los 4 jeans obligatorios del brief son:
//   1) jean-baggy-clasico   2) jean-flores   3) jean-donas   4) jean-militar-letras
// ============================================================

const PRODUCTOS = [
  // ----------------------------------------------------------
  // JEANS Y PANTALONES ($160.000 – $240.000)
  // ----------------------------------------------------------
  new Jean({
    id: 'jean-baggy-clasico',
    nombre: 'Jean Baggy Lavado Clásico',
    descripcion: 'Jean baggy de denim rígido con lavado medio y caída ancha. Silueta relajada que cae sobre la zapatilla, costuras reforzadas y bolsillos profundos. Un clásico de la noche bogotana.',
    precio: 189000,
    tallas: ['28', '30', '32', '34', '36'],
    colores: ['negro', 'azul oscuro', 'gris piedra'],
    palabrasClave: ['jean', 'jeans', 'pantalon', 'baggy', 'clasico', 'lavado', 'denim', 'ancho', 'oversize'],
    relevancia: 5,
    calidad: 4,
    imagenPrenda: 'prendas/jean-baggy-clasico.webp',
    imagenModelo: 'modelos/kael.webp',
    imagenPerchero: 'perchero/jean-baggy-clasico.png',
    modeloId: 'kael',
    calce: 'baggy',
  }),
  new Jean({
    id: 'jean-flores',
    nombre: 'Jean Floral Nocturno',
    descripcion: 'Jean de pierna ancha con estampado de flores nocturnas en tonos hueso y violeta sobre denim oscuro. Las flores trepan desde el tobillo hasta la cadera y cambian de tamaño como si nacieran del tejido.',
    precio: 210000,
    tallas: ['28', '30', '32', '34', '36'],
    colores: ['negro', 'azul noche'],
    palabrasClave: ['jean', 'jeans', 'pantalon', 'flores', 'floral', 'estampado', 'nocturno', 'denim', 'baggy'],
    relevancia: 4,
    calidad: 4,
    imagenPrenda: 'prendas/jean-flores.webp',
    imagenModelo: 'modelos/nyx.webp',
    imagenPerchero: 'perchero/jean-flores.png',
    modeloId: 'nyx',
    calce: 'baggy',
  }),
  new Jean({
    id: 'jean-donas',
    nombre: 'Jean Donut Verde',
    descripcion: 'Jean verde militar cubierto de círculos negros tipo dona, estampados a mano sobre el denim. Un patrón hipnótico que se repite hasta desaparecer en las costuras.',
    precio: 225000,
    tallas: ['28', '30', '32', '34', '36'],
    colores: ['verde militar'],
    palabrasClave: ['jean', 'jeans', 'pantalon', 'verde', 'circulos', 'dona', 'donas', 'lunares', 'estampado', 'militar', 'denim'],
    relevancia: 5,
    calidad: 5,
    imagenPrenda: 'prendas/jean-donas.webp',
    imagenModelo: 'modelos/juno.webp',
    imagenPerchero: 'perchero/jean-donas.png',
    modeloId: 'juno',
    calce: 'baggy',
  }),
  new Jean({
    id: 'jean-militar-letras',
    nombre: 'Jean Militar Garabato',
    descripcion: 'Jean negro de corte militar con bolsillos cargo y detalles en negro sobre negro: letras al azar bordadas y serigrafiadas por todas partes, como un manifiesto ilegible.',
    precio: 240000,
    tallas: ['28', '30', '32', '34', '36'],
    colores: ['negro'],
    palabrasClave: ['jean', 'jeans', 'pantalon', 'militar', 'negro', 'letras', 'garabato', 'tipografia', 'cargo', 'bolsillos', 'denim'],
    relevancia: 5,
    calidad: 5,
    imagenPrenda: 'prendas/jean-militar-letras.webp',
    imagenModelo: 'modelos/sable.webp',
    imagenPerchero: 'perchero/jean-militar-letras.png',
    modeloId: 'sable',
    calce: 'baggy',
  }),
  new Jean({
    id: 'jort-piedra',
    nombre: 'Jort Piedra Baggy',
    descripcion: 'Jean gris piedra de pierna ancha, con bastas deshilachadas tipo jort y lavado gastado en los muslos. Largo completo, pero con la actitud de un short.',
    precio: 165000,
    tallas: ['28', '30', '32', '34', '36'],
    colores: ['gris piedra'],
    palabrasClave: ['jean', 'jeans', 'pantalon', 'jort', 'jorts', 'gris', 'piedra', 'baggy', 'denim', 'deshilachado'],
    relevancia: 3,
    calidad: 3,
    imagenPrenda: 'prendas/jort-piedra.webp',
    imagenModelo: 'modelos/oren.webp',
    imagenPerchero: 'perchero/jort-piedra.png',
    modeloId: 'oren',
    calce: 'jort',
  }),

  // ----------------------------------------------------------
  // CAMISETAS ($70.000 – $120.000)
  // ----------------------------------------------------------
  new Camiseta({
    id: 'camiseta-sello',
    nombre: 'Camiseta Sello Lilith',
    descripcion: 'Camiseta negra de algodón pesado con el sello de Lilith en el pecho: luna creciente y alas estilizadas impresas en hueso. Corte recto, cuello reforzado, hombros caídos.',
    precio: 79000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['negro'],
    palabrasClave: ['camiseta', 'camisetas', 'sello', 'logo', 'lilith', 'negra', 'basica', 'algodon', 'oversize'],
    relevancia: 5,
    calidad: 3,
    imagenPrenda: 'prendas/camiseta-sello.webp',
    imagenModelo: 'modelos/nyx.webp',
    imagenPerchero: 'perchero/camiseta-sello.png',
    modeloId: 'nyx',
    manga: 'corta',
  }),
  new Camiseta({
    id: 'camiseta-eclipse',
    nombre: 'Camiseta Manga Larga Eclipse',
    descripcion: 'Manga larga oversize con un eclipse impreso en la espalda: círculo rojo sangre devorado por un disco negro. Algodón suave, puños acanalados, caída holgada.',
    precio: 105000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['negro'],
    palabrasClave: ['camiseta', 'camisetas', 'manga', 'larga', 'eclipse', 'luna', 'oversize', 'grafica', 'rojo', 'algodon'],
    relevancia: 4,
    calidad: 4,
    imagenPrenda: 'prendas/camiseta-eclipse.webp',
    imagenModelo: 'modelos/vera.webp',
    imagenPerchero: 'perchero/camiseta-eclipse.png',
    modeloId: 'vera',
    manga: 'larga',
  }),
  new Camiseta({
    id: 'camiseta-hueso',
    nombre: 'Camiseta Oversize Hueso',
    descripcion: 'Camiseta oversize en hueso crudo, sin estampado, con la etiqueta de Lilith cosida en el bajo. La base perfecta para combinar con cualquier jean baggy.',
    precio: 89000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['hueso'],
    palabrasClave: ['camiseta', 'camisetas', 'hueso', 'cruda', 'oversize', 'basica', 'algodon', 'lisa'],
    relevancia: 4,
    calidad: 3,
    imagenPrenda: 'prendas/camiseta-hueso.webp',
    imagenModelo: 'modelos/mika.webp',
    imagenPerchero: 'perchero/camiseta-hueso.png',
    modeloId: 'mika',
    manga: 'corta',
  }),
  new Camiseta({
    id: 'camiseta-luna-roja',
    nombre: 'Camiseta Gráfica Luna Roja',
    descripcion: 'Camiseta negra con gráfica de luna roja en el pecho, impresa en serigrafía de tres tintas. El rojo sangre se desgasta con el uso y queda perfecto.',
    precio: 98000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['negro'],
    palabrasClave: ['camiseta', 'camisetas', 'grafica', 'luna', 'roja', 'rojo', 'estampado', 'serigrafia', 'sangre'],
    relevancia: 4,
    calidad: 4,
    imagenPrenda: 'prendas/camiseta-luna-roja.webp',
    imagenModelo: 'modelos/dante-rui.webp',
    imagenPerchero: 'perchero/camiseta-luna-roja.png',
    modeloId: 'dante-rui',
    manga: 'corta',
  }),
  new Camiseta({
    id: 'camiseta-ultra-nocturna',
    nombre: 'Camiseta Ultra Oversize Nocturna',
    descripcion: 'Camiseta ultra oversize de algodón orgánico con un paisaje nocturno estampado en la espalda: edificios, luces y una luna que no termina de ponerse. La más ancha de la colección.',
    precio: 115000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['negro'],
    palabrasClave: ['camiseta', 'camisetas', 'ultra', 'nocturna', 'oversize', 'noche', 'ciudad', 'algodon', 'organico'],
    relevancia: 5,
    calidad: 5,
    imagenPrenda: 'prendas/camiseta-ultra-nocturna.webp',
    imagenModelo: 'modelos/sable.webp',
    imagenPerchero: 'perchero/camiseta-ultra-nocturna.png',
    modeloId: 'sable',
    manga: 'corta',
  }),

  // ----------------------------------------------------------
  // HOODIES ($180.000 – $350.000)
  // ----------------------------------------------------------
  new Hoodie({
    id: 'hoodie-oversize-negro',
    nombre: 'Hoodie Oversize Negro',
    descripcion: 'Hoodie oversize negro de felpa pesada, con capucha doble forrada y bolsillo canguro. Cordones gruesos, hombros caídos, puños y cintura acanalados.',
    precio: 235000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['negro'],
    palabrasClave: ['hoodie', 'hoodies', 'negro', 'oversize', 'capucha', 'felpa', 'canguro', 'buzo'],
    relevancia: 5,
    calidad: 4,
    imagenPrenda: 'prendas/hoodie-oversize-negro.webp',
    imagenModelo: 'modelos/kael.webp',
    imagenPerchero: 'perchero/hoodie-oversize-negro.png',
    modeloId: 'kael',
    tipo: 'clasico',
  }),
  new Hoodie({
    id: 'hoodie-canguro-violeta',
    nombre: 'Hoodie Canguro Violeta',
    descripcion: 'Hoodie en violeta profundo con bolsillo canguro enorme, capucha forrada en hueso y cordón trenzado. Felpa perchada por dentro, caída amplia.',
    precio: 260000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['violeta'],
    palabrasClave: ['hoodie', 'hoodies', 'canguro', 'violeta', 'bolsillo', 'capucha', 'felpa', 'buzo'],
    relevancia: 4,
    calidad: 4,
    imagenPrenda: 'prendas/hoodie-canguro-violeta.webp',
    imagenModelo: 'modelos/vera.webp',
    imagenPerchero: 'perchero/hoodie-canguro-violeta.png',
    modeloId: 'vera',
    tipo: 'canguro',
  }),
  new Hoodie({
    id: 'hoodie-capucha-roja',
    nombre: 'Hoodie Capucha Roja Sangre',
    descripcion: 'Hoodie negro con capucha forrada en rojo sangre y un bordado de alas en la espalda. Felpa gruesa, cierre invisible, puños elásticos.',
    precio: 290000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['negro', 'rojo sangre'],
    palabrasClave: ['hoodie', 'hoodies', 'rojo', 'sangre', 'capucha', 'bordado', 'alas', 'felpa', 'buzo'],
    relevancia: 4,
    calidad: 4,
    imagenPrenda: 'prendas/hoodie-capucha-roja.webp',
    imagenModelo: 'modelos/dante-rui.webp',
    imagenPerchero: 'perchero/hoodie-capucha-roja.png',
    modeloId: 'dante-rui',
    tipo: 'clasico',
  }),
  new Hoodie({
    id: 'hoodie-ultra-hueso',
    nombre: 'Hoodie Ultra Baggy Hueso',
    descripcion: 'Hoodie ultra baggy en hueso, el más ancho de la línea. Felpa premium de 480 g, capucha forrada, cordones de algodón encerado y bolsillo frontal partido.',
    precio: 340000,
    tallas: ['S', 'M', 'L', 'XL', 'XXL'],
    colores: ['hueso'],
    palabrasClave: ['hoodie', 'hoodies', 'ultra', 'baggy', 'hueso', 'premium', 'felpa', 'oversize', 'buzo'],
    relevancia: 5,
    calidad: 5,
    imagenPrenda: 'prendas/hoodie-ultra-hueso.webp',
    imagenModelo: 'modelos/oren.webp',
    imagenPerchero: 'perchero/hoodie-ultra-hueso.png',
    modeloId: 'oren',
    tipo: 'clasico',
  }),

  // ----------------------------------------------------------
  // SHORTS ($90.000 – $150.000)
  // ----------------------------------------------------------
  new Short({
    id: 'short-baggy-negro',
    nombre: 'Short Baggy Negro',
    descripcion: 'Short baggy negro de algodón rígido, largo medio, con cintura elástica y cordón plano. Dos bolsillos laterales y uno trasero con cierre.',
    precio: 99000,
    tallas: ['28', '30', '32', '34', '36'],
    colores: ['negro'],
    palabrasClave: ['short', 'shorts', 'baggy', 'negro', 'basico', 'algodon', 'elastico', 'cordón'],
    relevancia: 4,
    calidad: 3,
    imagenPrenda: 'prendas/short-baggy-negro.webp',
    imagenModelo: 'modelos/juno.webp',
    imagenPerchero: 'perchero/short-baggy-negro.png',
    modeloId: 'juno',
    largo: 'medio',
  }),
  new Short({
    id: 'short-jorts-denim',
    nombre: 'Short Jorts Denim',
    descripcion: 'Jorts de denim rígido con corte ancho y dobladillo crudo. Cintura alta, cinco bolsillos clásicos y una caída que llega justo a la rodilla.',
    precio: 125000,
    tallas: ['28', '30', '32', '34', '36'],
    colores: ['azul oscuro', 'gris piedra'],
    palabrasClave: ['short', 'shorts', 'jorts', 'denim', 'baggy', 'rodilla', 'cintura', 'crudo'],
    relevancia: 5,
    calidad: 4,
    imagenPrenda: 'prendas/short-jorts-denim.webp',
    imagenModelo: 'modelos/mika.webp',
    imagenPerchero: 'perchero/short-jorts-denim.png',
    modeloId: 'mika',
    largo: 'jort',
  }),
  new Short({
    id: 'short-cargo-verde',
    nombre: 'Short Cargo Verde Militar',
    descripcion: 'Short cargo verde militar con bolsillos de fuelle laterales, cintura ajustable y cordón. Algodón ripstop resistente al uso diario.',
    precio: 139000,
    tallas: ['28', '30', '32', '34', '36'],
    colores: ['verde militar'],
    palabrasClave: ['short', 'shorts', 'cargo', 'verde', 'militar', 'bolsillos', 'ripstop', 'ajustable'],
    relevancia: 4,
    calidad: 4,
    imagenPrenda: 'prendas/short-cargo-verde.webp',
    imagenModelo: 'modelos/oren.webp',
    imagenPerchero: 'perchero/short-cargo-verde.png',
    modeloId: 'oren',
    largo: 'medio',
  }),
  new Short({
    id: 'short-ultra-piedra',
    nombre: 'Short Ultra Baggy Piedra',
    descripcion: 'Short ultra baggy gris piedra con cordón ancho, cintura elástica y bolsillos ocultos en las costuras. Felpa francesa suave por dentro.',
    precio: 149000,
    tallas: ['28', '30', '32', '34', '36'],
    colores: ['gris piedra'],
    palabrasClave: ['short', 'shorts', 'ultra', 'baggy', 'piedra', 'gris', 'premium', 'felpa', 'elastico'],
    relevancia: 4,
    calidad: 5,
    imagenPrenda: 'prendas/short-ultra-piedra.webp',
    imagenModelo: 'modelos/sable.webp',
    imagenPerchero: 'perchero/short-ultra-piedra.png',
    modeloId: 'sable',
    largo: 'medio',
  }),
];

// ------------------------------------------------------------
// Índices por id (O(1) para services.js).
// Si añades una prenda o un modelo, estos Map se actualizan solos.
// ------------------------------------------------------------
const INDICE_PRENDAS = new Map(PRODUCTOS.map((p) => [p.id, p]));
const INDICE_MODELOS = new Map(MODELOS.map((m) => [m.id, m]));

// ------------------------------------------------------------
// Autochequeo mínimo (solo en consola, no rompe nada):
// avisa si algún producto referencia un modelo inexistente.
// ------------------------------------------------------------
if (typeof console !== 'undefined') {
  PRODUCTOS.forEach((p) => {
    if (!INDICE_MODELOS.has(p.modeloId)) {
      console.warn(
        `[data.js] Producto "${p.id}" apunta a modelo inexistente "${p.modeloId}".`
      );
    }
  });
}
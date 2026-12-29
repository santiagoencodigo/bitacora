// tools/audit.js
// Auditoría rápida antes de publicar. Ejecutar: node tools/audit.js
const fs = require('fs');
const path = require('path');

const raiz = path.resolve(__dirname, '..');

function existe(rel) {
  return fs.existsSync(path.join(raiz, rel));
}

function leer(rel) {
  return fs.readFileSync(path.join(raiz, rel), 'utf8');
}

let errores = 0;
let avisos = 0;

function ok(msg)  { console.log('  ✓', msg); }
function err(msg) { console.error('  ✗', msg); errores++; }
function warn(msg){ console.warn('  !', msg); avisos++; }

console.log('\n1) Archivos base obligatorios');
[
  'index.html',
  'css/style.css',
  'js/data.js',
  'js/services.js',
  'js/components.js',
  'js/main.js',
  'pages/catalogo/index.html',
  'pages/catalogo/style.css',
  'pages/catalogo/catalogo.js',
  'pages/producto/index.html',
  'pages/producto/style.css',
  'pages/producto/producto.js',
  'pages/carrito/index.html',
  'pages/carrito/style.css',
  'pages/carrito/carrito.js',
  'pages/login/index.html',
  'pages/login/style.css',
  'pages/login/login.js',
  'README.md',
  'iterate.md',
].forEach((rel) => {
  existe(rel) ? ok(rel) : err(`Falta ${rel}`);
});

console.log('\n2) IDs duplicados en data.js');
const dataSrc = leer('js/data.js');
const idsProductos = [...dataSrc.matchAll(/id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
const conteo = {};
idsProductos.forEach((id) => { conteo[id] = (conteo[id] || 0) + 1; });
const duplicados = Object.entries(conteo).filter(([, n]) => n > 1);
duplicados.length
  ? duplicados.forEach(([id, n]) => err(`ID duplicado (${n} veces): ${id}`))
  : ok('No hay IDs duplicados');

console.log('\n3) Imágenes referenciadas en data.js');
const rutas = [
  ...[...dataSrc.matchAll(/imagenPrenda:\s*'([^']+)'/g)].map((m) => m[1]),
  ...[...dataSrc.matchAll(/imagenModelo:\s*'([^']+)'/g)].map((m) => m[1]),
  ...[...dataSrc.matchAll(/imagenPerchero:\s*'([^']+)'/g)].map((m) => m[1]),
];
const faltantes = new Set();
rutas.forEach((r) => {
  if (!existe('assets/img/' + r)) faltantes.add(r);
});
if (faltantes.size === 0) {
  ok('Todas las imágenes referenciadas existen');
} else {
  console.log(`  · ${faltantes.size} rutas aún sin archivo (se usarán placeholders SVG).`);
  [...faltantes].slice(0, 8).forEach((r) => warn(`No existe: assets/img/${r}`));
  if (faltantes.size > 8) console.log(`  … y ${faltantes.size - 8} más`);
}

console.log('\n4) Uso de alert() prohibido');
const htmls = [
  'index.html',
  'pages/catalogo/index.html',
  'pages/producto/index.html',
  'pages/carrito/index.html',
  'pages/login/index.html',
];
const jsFiles = [
  'js/data.js', 'js/services.js', 'js/components.js', 'js/main.js',
  'pages/catalogo/catalogo.js',
  'pages/producto/producto.js',
  'pages/carrito/carrito.js',
  'pages/login/login.js',
];
let alertEncontrado = false;
[...htmls, ...jsFiles].forEach((rel) => {
  if (!existe(rel)) return;
  const contenido = leer(rel);
  if (/\balert\s*\(/.test(contenido)) {
    err(`Uso de alert() en ${rel}`);
    alertEncontrado = true;
  }
});
if (!alertEncontrado) ok('No se usa alert() en ningún archivo');

console.log('\n5) Enlaces internos (href sin http/#/mailto)');
const hojas = [
  'index.html',
  'pages/catalogo/index.html',
  'pages/producto/index.html',
  'pages/carrito/index.html',
  'pages/login/index.html',
];
hojas.forEach((rel) => {
  const html = leer(rel);
  const base = path.dirname(rel);
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  hrefs.forEach((h) => {
    if (h.startsWith('http') || h.startsWith('#') || h.startsWith('mailto:')) return;
    const sinQuery = h.split('?')[0];
    if (!sinQuery) return;
    // Rutas generadas por JS (comodines) se omiten
    if (sinQuery.includes('$') || sinQuery.includes('{')) return;
    const destino = path.normalize(path.join(base, sinQuery));
    if (!fs.existsSync(path.join(raiz, destino))) {
      warn(`Enlace roto en ${rel}: ${h} → ${destino}`);
    }
  });
});

console.log('\n6) Etiquetas <script> y fuentes CDN');
hojas.forEach((rel) => {
  const html = leer(rel);
  const tieneData = /js\/data\.js/.test(html);
  const tieneServices = /js\/services\.js/.test(html);
  const tieneComponents = /js\/components\.js/.test(html);
  if (!(tieneData && tieneServices && tieneComponents)) {
    warn(`${rel} no carga los 3 scripts base`);
  }
});

console.log('\n──────────────────────────────');
console.log(`Resultado: ${errores} errores, ${avisos} avisos.`);
if (errores > 0) process.exit(1);
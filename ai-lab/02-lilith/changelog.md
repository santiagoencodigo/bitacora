# changelog

**29/12/26**

* 3.2.2-1 - feat: ./ai-lab/02-lilith/ upload assets/, css/, docs/, js/, test/, changelog.md & first index.html
  * Base del proyecto: modelo de datos (`data.js` con 18 prendas y 8 modelos), backend simulado (`services.js`), estilos globales (`css/style.css`), componentes reutilizables (`components.js`: navbar fija con buscador, login, carrito, footer, toasts y modales) y lógica del inicio (`main.js`: hero, carrusel de modelos, categorías y tiendas). Assets iniciales (hero, logo y modelos) y archivos de prueba. Módulos de `pages/` aún pendientes.

* 3.2.2-2 - feat: ./ai-lab/02-lilith/ upload pages/ carrito, catalogo, login, producto & update index.html
  * Se agregan los 4 módulos de `pages/`: catálogo (filtros por categoría y precio, orden, `?q=` y `?categoria=`), producto (imagen prenda/modelo, talla, cantidad y relacionados), login simulado con `sessionStorage` y carrito (cantidades, envío, total y compra simulada). Se actualiza `index.html` para integrar el perchero interactivo y se añaden `favicon.svg`, `README.md` y `tools/audit.js`.
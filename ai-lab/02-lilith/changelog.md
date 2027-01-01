# changelog

**29/12/26**

* 3.2.2-1 - feat: ./ai-lab/02-lilith/ upload assets/, css/, docs/, js/, test/, changelog.md & first index.html
  * Base del proyecto: modelo de datos (`data.js` con 18 prendas y 8 modelos), backend simulado (`services.js`), estilos globales (`css/style.css`), componentes reutilizables (`components.js`: navbar fija con buscador, login, carrito, footer, toasts y modales) y lógica del inicio (`main.js`: hero, carrusel de modelos, categorías y tiendas). Assets iniciales (hero, logo y modelos) y archivos de prueba. Módulos de `pages/` aún pendientes.

* 3.2.2-2 - feat: ./ai-lab/02-lilith/ upload pages/ carrito, catalogo, login, producto & update index.html
  * Se agregan los 4 módulos de `pages/`: catálogo (filtros por categoría y precio, orden, `?q=` y `?categoria=`), producto (imagen prenda/modelo, talla, cantidad y relacionados), login simulado con `sessionStorage` y carrito (cantidades, envío, total y compra simulada). Se actualiza `index.html` para integrar el perchero interactivo y se añaden `favicon.svg`, `README.md` y `tools/audit.js`.

---

**30/12/26**

* 3.2.2-3 - chore: ./ai-lab/02-lilith/ add image processing tool & optimize assets (R1)
  * Se añade `tools/procesar-imagenes.py` (Pillow + rembg) para respaldar originales en `assets/img/originales/`, quitar fondo y convertir los 18 percheros a PNG RGBA real, y optimizar prendas, modelos, hero y logo a WebP/PNG reales (≤150 KB). Se crea `.gitignore` en `02-lilith/` para excluir respaldos, se actualizan `data.js` (R7 nombres/descripciones), `docs/` y `tools/README.md`.

* 3.2.2-4 - feat: ./ai-lab/02-lilith/ update hero, character lookbook & interactive rack (R2, R3, R5)
  * Se mejora la composición del hero con versión panorámica `hero-lilith-ancho.webp` y fallback a dos columnas sin recortar la cara, además de corregir el header fijo (`#lil-header` sticky y `overflow-x: clip`). Personajes convertidos en probador de looks con recorte 3:4 completo, miniaturas de caras, tarjetas de prendas y botón "Agregar look completo" con selector de tallas por prenda. Perchero renovado con bucle infinito de las 18 prendas, riel alineado al gancho real, autodesplazamiento pausable, arrastre con inercia/balanceo, contorno rojo en silueta al seleccionar y panel de detalle siempre activo.


---

**01/01/27**

* 3.2.2-4 - docs: ./ai-lab/02-lilith/docs/ upload 06-github-status.md
  * Se sube 06-github-status.md como reporte de una novedad con github respecto al proceso de deploy de la pagina.
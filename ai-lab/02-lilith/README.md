# Lilith Streetwear

Tienda de ropa ficticia con sede en Bogotá, construida como proyecto de portafolio de **santiagoencodigo**.

Estética oscura, urbana y rebelde: negro `#0A0A0A`, hueso `#F2EFE9`, rojo sangre `#B3001B` y violeta `#6B2D8C`. Tipografía gótica (*Pirata One*) para la marca y *Space Grotesk* para el resto.

> ⚠️ Proyecto de demostración: no hay backend real ni pagos. Sesión y carrito viven en `sessionStorage` y duran mientras la pestaña esté abierta.

---

## Demo

- **Sitio publicado:** https://santiagoencodigo.github.io/ai-lab/02-lilith/
- **Catálogo directo:** https://santiagoencodigo.github.io/ai-lab/02-lilith//pages/catalogo/index.html

---

## Stack

- **HTML5 + CSS3 + JavaScript vanilla** (sin build, scripts clásicos).
- **Bootstrap 5** y **Bootstrap Icons** por CDN.
- **Google Fonts** (*Pirata One* + *Space Grotesk*).
- **Backend simulado** en `js/services.js` sobre `sessionStorage`.
- **Diseño:** responsive desde 360 px, navegable con teclado, con `alt` en imágenes y respeto por `prefers-reduced-motion`. Cero `alert()`: modales y toasts propios.

---

## Estructura

```text
/
├── index.html                  # Inicio
├── favicon.svg
├── README.md
├── iterate.md                  # Guía para añadir prendas/modelos nuevos con IA
├── css/
│   └── style.css               # Variables, reset, componentes globales
├── js/
│   ├── data.js                 # Clases Prenda/Jean/Camiseta/Hoodie/Short, Modelo, MODELOS, PRODUCTOS
│   ├── services.js             # Backend simulado: catálogo, sesión, carrito
│   ├── components.js           # Header fijo, buscador, footer, modales, toasts
│   └── main.js                 # Lógica del inicio (hero, modelos, categorías, perchero, tiendas)
├── assets/
│   └── img/
│       ├── hero/               # hero-lilith.webp
│       ├── logo/               # logo-lilith.png
│       ├── modelos/            # {modeloId}.webp
│       ├── prendas/            # {id}.webp
│       └── perchero/           # {id}.png (transparente)
└── pages/
    ├── catalogo/{index.html, style.css, catalogo.js}
    ├── producto/{index.html, style.css, producto.js}
    ├── carrito/{index.html, style.css, carrito.js}
    └── login/{index.html, style.css, login.js}
```

---

## Módulos

### Inicio
- **Mini carrusel superior** con enlaces a Lilith, Bitácora y Análisis y Desarrollo de Software.
- **Navbar fija** con buscador en vivo (normaliza tildes y mayúsculas), login y contador de carrito.
- **Hero** con `LILITH` gigante e imagen de modelo.
- **Carrusel de modelos** con filtro por categoría sin salir del inicio.
- **Categorías** (Jeans, Hoodies, Shorts, Camisetas) que enlazan al catálogo filtrado.
- **Perchero interactivo**: prendas colgadas, arrastre con inercia y balanceo, filtros y detalle con botón "Ver prenda".
- **Tiendas físicas**: dos sedes con botón "Cómo llegar" que abre un modal aclarando que es una simulación.

### Catálogo
- Grilla con alternancia prenda/modelo al pasar el cursor.
- Contador de prendas visibles.
- Orden: Más relevantes, Más baratos, Más caros, Mejor calidad-precio (calidad ÷ precio).
- Filtros: categoría y rango de precio. Lee `?categoria=` y `?q=`.
- Estado vacío con botón "Limpiar filtros".

### Producto
- Imagen grande con alternancia prenda/modelo.
- Descripción, talla, cantidad, agregar al carrito.
- Productos relacionados (4).

### Login
- Acepta cualquier nombre no vacío. La contraseña es decorativa y no se guarda.
- Vuelve a la página anterior usando `?redirect=` o `document.referrer`.

### Carrito
- Cambiar cantidad, eliminar, subtotal, envío (`$12.000`, gratis desde `$250.000`) y total.
- "Finalizar compra" abre un modal aclarando que es simulación.

---

> Gracias por leer.
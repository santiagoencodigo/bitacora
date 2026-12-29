# FASE 1 — PLAN

**Lilith Streetwear** · santiagoencodigo · Bogotá

---

## 1. Árbol final del proyecto

```
/
├── index.html                      # Inicio (mini carrusel, hero, modelos, categorías, perchero, tiendas)
├── README.md                       # (Fase 8)
├── css/
│   └── style.css                   # Variables, reset, tipografía, componentes globales
├── js/
│   ├── data.js                     # Clases Prenda/Jean/Camiseta/Hoodie/Short, Modelo y catálogo
│   ├── services.js                 # Backend simulado: productos, sesión, carrito (sessionStorage)
│   ├── components.js               # Navbar, footer y buscador reutilizables
│   └── main.js                     # Lógica del inicio
├── assets/
│   └── img/
│       ├── hero/hero-lilith.webp
│       ├── logo/logo-lilith.png
│       ├── modelos/                # 8 archivos (uno por personaje)
│       ├── prendas/                # 18 archivos (uno por producto, formato WebP)
│       └── perchero/               # 18 PNG con fondo transparente
└── pages/
    ├── catalogo/{index.html, style.css, catalogo.js}
    ├── producto/{index.html, style.css, producto.js}
    ├── carrito/{index.html, style.css, carrito.js}
    └── login/{index.html, style.css, login.js}
```

**Convención de nombres de imagen:** el archivo se llama igual que el `id` del producto o del modelo (`jean-baggy-clasico.webp`, `jean-baggy-clasico.png`, `nyx.webp`…). Así `data.js` arma las rutas por convención y no hay que tocar código al añadir fotos.

**Placeholders:** se generan por JavaScript como SVG en *data URI* (prenda = silueta de camiseta/jean/etc.; modelo = busto estilizado), sin archivos extra. Se activan con `onerror` en cada `<img>`, así el diseño nunca se rompe si falta una imagen.

---

## 2. Sistema de diseño

### 2.1 Paleta (variables CSS en `:root`)

| Token | Valor | Uso |
|---|---|---|
| `--lil-negro` | `#0A0A0A` | Fondo base |
| `--lil-superficie` | `#111111` | Tarjetas, navbar |
| `--lil-superficie-2` | `#161616` | Hover, inputs |
| `--lil-hueso` | `#F2EFE9` | Texto principal |
| `--lil-hueso-70` | `rgba(242,239,233,.70)` | Texto secundario |
| `--lil-hueso-40` | `rgba(242,239,233,.40)` | Texto terciario / disabled |
| `--lil-borde` | `rgba(242,239,233,.12)` | Bordes y separadores |
| `--lil-rojo` | `#B3001B` | Acento principal (CTA, precios, activo) |
| `--lil-rojo-hover` | `#8F0015` | Hover del acento |
| `--lil-violeta` | `#6B2D8C` | Acento secundario (degradados, foco) |
| `--lil-violeta-claro` | `#8E4FB0` | Hover / detalles |
| `--lil-vidrio` | `rgba(10,10,10,.55)` + `backdrop-filter: blur(14px)` | Panel translúcido del carrusel de modelos |

Degradado de marca: `linear-gradient(135deg, var(--lil-rojo), var(--lil-violeta))` para líneas, subrayados y el borde resaltado del perchero.

### 2.2 Tipografía

| Rol | Fuente | Tamaños (fluid, `clamp`) | Uso |
|---|---|---|---|
| Display | **Pirata One** (Google Fonts) | Hero `clamp(4rem, 22vw, 18rem)`, títulos de sección `clamp(2rem, 6vw, 4rem)` | "LILITH", títulos |
| Texto | **Space Grotesk** 300/400/500/700 | `--fs-xs` 0.75rem, `--fs-sm` 0.875rem, `--fs-md` 1rem, `--fs-lg` 1.25rem, `--fs-xl` 1.75rem | Todo el resto |
| Marca pequeña | Space Grotesk 700, `letter-spacing: .18em`, mayúsculas | 0.75–0.9rem | Etiquetas, botones, chips |

### 2.3 Espaciado, radios y sombras

- Escala base 4 px: `4, 8, 12, 16, 24, 32, 48, 64, 96` → `--sp-1` … `--sp-9`.
- Contenedor máximo `1200px`, padding lateral `clamp(16px, 4vw, 32px)`.
- Radios: `--r-sm: 4px`, `--r-md: 12px`, `--r-full: 999px`.
- Sombras: `--sh-card: 0 18px 40px rgba(0,0,0,.55)`, `--sh-focus: 0 0 0 3px rgba(107,45,140,.55)`.
- `--nav-h: 64px` (navbar fija), `--topbar-h: 48px` (mini carrusel, dentro del rango 40–56 px).

### 2.4 Movimiento

- Duraciones: `--t-fast: 150ms`, `--t-mid: 250ms`, `--t-slow: 400ms`.
- Curva: `--ease: cubic-bezier(.22,.61,.36,1)`.
- Revelado al scroll: `IntersectionObserver` añade `.is-visible` a `.lil-reveal` (opacidad 0→1, `translateY(24px)`→0, escalonado de 60 ms).
- Hover de tarjeta: `translateY(-4px)` + borde rojo/violeta + zoom suave de imagen (`scale(1.05)`).
- Microinteracción "agregar al carrito": pulso del contador + check temporal en el botón (350 ms).
- `@media (prefers-reduced-motion: reduce)`: desactiva animaciones, autoplay y transiciones; el carrusel solo avanza con controles.

### 2.5 Breakpoints

`360px` (mínimo), `576px`, `768px`, `992px`, `1200px`. Todo táctil con áreas de toque ≥ 44 px.

### 2.6 Componentes y clases (nombres fijos para todas las fases)

Prefijo `lil-` + BEM. No se renombran entre fases.

- **Barra superior:** `.lil-topbar`, `.lil-topbar__slide`, `.lil-topbar__arrow`, `.lil-topbar__dots`
- **Navbar:** `.lil-nav`, `.lil-nav__brand`, `.lil-nav__search`, `.lil-search`, `.lil-search__results`, `.lil-search__item`, `.lil-nav__actions`, `.lil-btn-login`, `.lil-btn-cart`, `.lil-cart-count`
- **Botones:** `.lil-btn`, modificadores `--primary` (rojo), `--ghost` (borde hueso), `--violet`, `--sm`, `--block`
- **Tarjetas:** `.lil-card`, `.lil-card__media` (con `.is-swap` para alternar prenda/modelo), `.lil-card__body`, `.lil-card__title`, `.lil-card__price`
- **Formularios:** `.lil-input`, `.lil-select`, `.lil-range`, `.lil-chip` (filtros), `.lil-chip.is-active`
- **Secciones del inicio:** `.lil-hero`, `.lil-modelos`, `.lil-categorias`, `.lil-perchero`, `.lil-tiendas`, `.lil-footer`
- **Feedback:** `.lil-modal` (+ `.lil-modal__backdrop`, `.lil-modal__close`), `.lil-toast`, `.lil-empty` (estado vacío)
- **Utilidades:** `.lil-reveal`, `.lil-sr-only`, `.lil-glass`
- **Perchero:** `.lil-rack`, `.lil-rack__track`, `.lil-garment`, `.lil-garment.is-selected`, `.lil-rack__detail`

### 2.7 Constantes de rutas (en `components.js`, fáciles de editar)

```js
const URL_CATALOGO = 'pages/catalogo/index.html';   // se prefija con la base relativa de cada página
const URL_BITACORA = 'https://santiagoencodigo.github.io/bitacora/';
const URL_ANALISIS = 'https://santiagoencodigo.github.io/analisis-y-desarrollo-de-software/';
const URL_GITHUB   = 'https://github.com/santiagoencodigo';
const URL_LINKEDIN = '#';
const URL_GOOGLE_CLONE = '#';
```

`components.js` recibe una **ruta base** (`''` en el inicio, `'../../'` en `pages/*`) para que navbar y footer funcionen igual en cualquier nivel.

### 2.8 Claves de `sessionStorage`

- `lilith_sesion` → `{ nombre, iniciadoEn }`
- `lilith_carrito` → `[{ id, talla, cantidad }]` (el precio se resuelve siempre desde `data.js`, nunca se guarda)

---

## 3. Modelos (8 personajes originales)

| `modeloId` | Nombre | Archivo |
|---|---|---|
| `nyx` | Nyx | `assets/img/modelos/nyx.webp` |
| `kael` | Kael | `assets/img/modelos/kael.webp` |
| `vera` | Vera | `assets/img/modelos/vera.webp` |
| `dante-rui` | Dante Rui | `assets/img/modelos/dante-rui.webp` |
| `mika` | Mika | `assets/img/modelos/mika.webp` |
| `oren` | Oren | `assets/img/modelos/oren.webp` |
| `sable` | Sable | `assets/img/modelos/sable.webp` |
| `juno` | Juno | `assets/img/modelos/juno.webp` |

---

## 4. Catálogo de productos (18 prendas)

Precios en pesos colombianos. `calidad` 1–5, `relevancia` 1–5 (orden "Más relevantes").

### Jeans y pantalones ($160.000 – $240.000)

| ID | Nombre | Precio | Cal. | Rel. | Modelo | Palabras clave |
|---|---|---|---|---|---|---|
| `jean-baggy-clasico` | Jean Baggy Lavado Clásico | $189.000 | 4 | 5 | kael | baggy, clásico, lavado, denim, ancho |
| `jean-flores` | Jean Floral Nocturno | $210.000 | 4 | 4 | nyx | flores, estampado, floral, denim |
| `jean-donas` | Jean Donut Verde | $225.000 | 5 | 5 | juno | verde, círculos, dona, lunares, denim |
| `jean-militar-letras` | Jean Militar Garabato | $240.000 | 5 | 5 | sable | militar, negro, letras, tipografía, cargo |
| `jort-piedra` | Jort Piedra Baggy | $165.000 | 3 | 3 | oren | jort, gris, piedra, baggy, denim |

### Camisetas ($70.000 – $120.000)

| ID | Nombre | Precio | Cal. | Rel. | Modelo | Palabras clave |
|---|---|---|---|---|---|---|
| `camiseta-sello` | Camiseta Sello Lilith | $79.000 | 3 | 5 | nyx | logo, sello, básica, negra |
| `camiseta-eclipse` | Camiseta Manga Larga Eclipse | $105.000 | 4 | 4 | vera | manga larga, eclipse, luna, oversize |
| `camiseta-hueso` | Camiseta Oversize Hueso | $89.000 | 3 | 4 | mika | hueso, cruda, oversize, básica |
| `camiseta-luna-roja` | Camiseta Gráfica Luna Roja | $98.000 | 4 | 4 | dante-rui | gráfica, luna, rojo, estampado |
| `camiseta-ultra-nocturna` | Camiseta Ultra Oversize Nocturna | $115.000 | 5 | 5 | sable | ultra, nocturna, oversize, baggy |

### Hoodies ($180.000 – $350.000)

| ID | Nombre | Precio | Cal. | Rel. | Modelo | Palabras clave |
|---|---|---|---|---|---|---|
| `hoodie-oversize-negro` | Hoodie Oversize Negro | $235.000 | 4 | 5 | kael | hoodie, negro, oversize, capucha |
| `hoodie-canguro-violeta` | Hoodie Canguro Violeta | $260.000 | 4 | 4 | vera | canguro, violeta, bolsillo, hoodie |
| `hoodie-capucha-roja` | Hoodie Capucha Roja Sangre | $290.000 | 4 | 4 | dante-rui | rojo, sangre, capucha, hoodie |
| `hoodie-ultra-hueso` | Hoodie Ultra Baggy Hueso | $340.000 | 5 | 5 | oren | ultra baggy, hueso, premium, hoodie |

### Shorts ($90.000 – $150.000)

| ID | Nombre | Precio | Cal. | Rel. | Modelo | Palabras clave |
|---|---|---|---|---|---|---|
| `short-baggy-negro` | Short Baggy Negro | $99.000 | 3 | 4 | juno | short, baggy, negro, básico |
| `short-jorts-denim` | Short Jorts Denim | $125.000 | 4 | 5 | mika | jorts, denim, short, baggy |
| `short-cargo-verde` | Short Cargo Verde Militar | $139.000 | 4 | 4 | oren | cargo, verde, militar, bolsillos |
| `short-ultra-piedra` | Short Ultra Baggy Piedra | $149.000 | 5 | 4 | sable | ultra baggy, piedra, gris, premium |

**Tallas disponibles:** jeans/shorts `28, 30, 32, 34, 36`; camisetas/hoodies `S, M, L, XL, XXL`.  
**Colores:** 2–3 por prenda (negro, hueso, verde militar, violeta, rojo sangre, gris piedra), siempre dentro de la paleta.

**Reparto por modelo (para el carrusel y las categorías):** Nyx 2, Kael 2, Vera 2, Dante Rui 2, Mika 3, Oren 3, Sable 3, Juno 2 — cada modelo aparece al menos con una prenda, y cada categoría tiene al menos dos modelos distintos para que el filtro del carrusel nunca quede vacío.

---

## 5. Archivos de imagen que se pedirán en Fase 2

- **Hero:** `assets/img/hero/hero-lilith.webp` (16:9)
- **Logo:** `assets/img/logo/logo-lilith.png` (1:1, hueso sobre negro, fondo transparente)
- **Modelos:** 8 archivos `assets/img/modelos/{modeloId}.webp` (3:4)
- **Prendas solas:** 18 archivos `assets/img/prendas/{id}.webp` (1:1)
- **Perchero:** 18 archivos `assets/img/perchero/{id}.png` (3:4, fondo transparente)
- **Total Fase 2:** 45 prompts listos para copiar, uno por imagen, con su nombre de archivo. Incluiré la explicación de `remove.bg` y del script con `rembg` para el fondo transparente del perchero.

---

## 6. Decisiones tomadas (ambiguas)

1. **18 productos** (5 jeans, 5 camisetas, 4 hoodies, 4 shorts) para superar el mínimo de 16 y dar más cuerpo al perchero y al catálogo.
2. **WebP** para prendas, modelos y hero; **PNG** para perchero y logo (necesitan transparencia). El prompt dirá el nombre exacto; si Gemini entrega JPG, solo hay que convertir el formato conservando el nombre.
3. **Nombre de archivo = `id`**: una sola convención, sin tablas de mapeo.
4. **Placeholders SVG por JS** en lugar de archivos: menos peso y diseño siempre íntegro.
5. **Envío** (Fase 7): `$12.000`, gratis desde `$250.000`; el total se calcula siempre en `services.js`.
6. **Talla obligatoria** antes de agregar al carrito; si no se elige, toast de aviso (nunca `alert()`).
7. **Buscador**: normaliza con `normalize('NFD')` + regex de diacríticos y compara en minúsculas sobre nombre, descripción y palabras clave.
8. **Mini carrusel** dentro de la navbar fija (la barra completa queda sticky; la franja superior se mantiene visible arriba).
9. **Perchero** con SVG propio del riel + prendas en `<img>` arrastrables; umbral de 6 px entre clic y arrastre.

---

**Archivos creados en esta fase:** ninguno (es solo planificación).  
**Cómo revisarlo:** confirma que los nombres de productos, precios, modelos y clases te convencen; en cuanto escribas **"continúa"** paso a la **Fase 2** y entrego `js/data.js`, `js/services.js` y los 45 prompts de imágenes.
# PROMPT MAESTRO: Lilith Streetwear

## 1. Tu rol
Actúa como desarrollador web senior y director de arte especializado en moda streetwear. Vas a construir desde cero **Lilith Streetwear**, una tienda de ropa ficticia con sede en Bogotá, como proyecto de portafolio de **santiagoencodigo** (`santiagoencodigo`). Trabajas por fases y entregas código completo y funcional.

## 2. Restricciones técnicas
- Se publica en **GitHub Pages**: solo archivos estáticos.
- HTML5, CSS3, JavaScript vanilla, Bootstrap 5 y Bootstrap Icons por CDN, Google Fonts. Puedes usar librerías de animación por CDN si aportan de verdad.
- No hay servidor. El "backend" es una **capa de servicios simulada en JavaScript** (`services.js`) separada de la interfaz: productos, sesión y carrito.
- Sesión y carrito se guardan en `sessionStorage`: duran mientras la pestaña esté abierta. No se envía ningún dato a ningún lado.
- Rutas **relativas** siempre (el sitio vivirá en una subcarpeta). Scripts clásicos, sin build, para que funcione también abriendo el `index.html` en local.
- Responsive desde 360 px, táctil y escritorio, navegable con teclado, con `alt` en imágenes y respeto por `prefers-reduced-motion`.
- Nunca uses `alert()`: usa modales o toasts.

## 3. Estructura de carpetas
```
/
├── index.html
├── css/style.css            (variables y estilos globales)
├── js/data.js               (catálogo y modelos)
├── js/services.js           (backend simulado)
├── js/components.js         (navbar y footer reutilizables)
├── js/main.js               (lógica del inicio)
├── assets/img/{modelos,prendas,perchero,hero,logo}/
└── pages/
    ├── catalogo/{index.html, style.css, catalogo.js}
    ├── producto/{index.html, style.css, producto.js}
    ├── carrito/{index.html, style.css, carrito.js}
    └── login/{index.html, style.css, login.js}
```

## 4. Identidad visual
- Estética oscura, urbana, de alto impacto visual y poco texto. Lilith como concepto: nocturna, rebelde, elegante.
- Paleta base: negro `#0A0A0A`, hueso `#F2EFE9`, rojo sangre `#B3001B`, violeta `#6B2D8C`.
- Fuentes: una gótica para la marca (p. ej. *Pirata One* o *UnifrakturMaguntia*) y *Space Grotesk* para el resto.
- Inspiración general en el streetwear bogotano de marcas como **Cannabis Fashion** y **Skeleton**: siluetas baggy y ultra baggy, denim con gráficos, jorts, hoodies oversize, lavados oscuros. No copies sus logos, estampados, nombres ni fotos: todo lo de Lilith es original.
- Animaciones: revelado al hacer scroll, hover en tarjetas, transiciones entre filtros, microinteracción al agregar al carrito. Fluidas, sin saturar.

## 5. Página de inicio (en este orden)

### 5.1 Mini carrusel superior
Franja muy delgada (40 a 56 px), solo texto, con auto-avance, flechas y swipe. Tres diapositivas:
1. **LILITH** → `pages/catalogo/index.html`
2. **BITÁCORA** → `https://santiagoencodigo.github.io/bitacora/` (pestaña nueva)
3. **ANÁLISIS Y DESARROLLO DE SOFTWARE** → `https://santiagoencodigo.github.io/analisis-y-desarrollo-de-software/` (pestaña nueva, `target="_blank" rel="noopener"`)

Deja estas URL en constantes fáciles de editar.

### 5.2 Barra de navegación fija
Permanece visible todo el tiempo al hacer scroll. Contiene:
- **Buscador** (input con lupa): resultados en vivo desde `data.js` por nombre, descripción y palabras clave, sin distinguir tildes ni mayúsculas, con miniatura, precio y enlace al producto. Enter abre el catálogo con `?q=`.
- **Login**: ícono. Si hay sesión, muestra el nombre y permite cerrar sesión.
- **Carrito**: ícono con contador.

### 5.3 Hero
"LILITH" gigante en la fuente gótica, con una imagen de un modelo de la tienda, al 100 % del ancho.

### 5.4 Carrusel de modelos
Sobre un panel translúcido (efecto vidrio), con flechas izquierda y derecha y swipe. Muestra los personajes vistiendo la ropa. Encima, un **dropdown** (Todos, Camisetas, Hoodies, Jeans, Shorts) que filtra los modelos **sin salir del inicio**.

### 5.5 Categorías
Cuatro tarjetas con imágenes de modelos: Jeans, Hoodies, Shorts, Camisetas. Cada una abre `pages/catalogo/index.html?categoria=jeans` (o la que corresponda), con el filtro ya aplicado.

### 5.6 Perchero interactivo
- Un perchero dibujado con CSS o SVG con prendas colgadas (PNG transparentes).
- Se arrastra y desliza con mouse y con el dedo, con inercia y un leve balanceo de las prendas.
- Filtros: Todo, Shorts, Camisetas, Pantalones, Hoodies.
- Al tocar una prenda: borde resaltado, y debajo su nombre, precio y botón **"Ver prenda"**, que lleva a `pages/producto/index.html?id=...`.
- Distingue entre arrastrar y hacer clic para no seleccionar por accidente.

### 5.7 Tiendas físicas
Título "Tiendas físicas" y el texto "Ven y mídete tu próximo pantalón o tu próximo short", con animación de rotación entre frases. Dos tarjetas negras: **Sede Norte, Bogotá, Colombia** y **Sede Sur, Bogotá, Colombia**, cada una con botón **"Cómo llegar"**. Abre un modal con X en la esquina y este texto: "Por ahora no hay un punto físico disponible. Aun así, me alegra mucho el diseño que se logró desarrollar en este proyecto."

### 5.8 Footer
Botón **"Volver arriba ↑"** y tres columnas en una fila (apiladas en móvil):
1. Nombre **Lilith**, logo y el texto: "Esta es una página web que muestra el frontend y JavaScript simulado. Atentamente, Santiago en código."
2. **Santiago en código**: GitHub (`https://github.com/santiagoencodigo`) y LinkedIn (dejar como `#` para editar).
3. Bitácora, Análisis y Desarrollo de Software y **Google Clone** (dejar como `#` para editar).

## 6. Módulos

**Catálogo** (`pages/catalogo`)
- Grilla con imagen, nombre, precio y botón de agregar; al pasar el cursor cambia de prenda sola a modelo.
- Contador de productos visibles.
- Orden: Más relevantes, Más baratos, Más caros, Mejor calidad-precio (calidad dividida entre precio).
- Filtros: categoría y rango de precio (desde / hasta). Leer `?categoria=` y `?q=`. Estado vacío cuando no hay resultados.

**Producto** (`pages/producto`): imagen grande con alternancia prenda/modelo, descripción, talla, cantidad, agregar al carrito y productos relacionados.

**Login** (`pages/login`): acepta **cualquier nombre** no vacío, lo guarda en la sesión y vuelve a la página anterior. La contraseña es decorativa y no se guarda.

**Carrito** (`pages/carrito`): cambiar cantidad, eliminar, subtotal, envío y total; botón "Finalizar compra" que abre un modal aclarando que es una simulación.

## 7. Datos (`data.js`)
Define clases: una base `Prenda` y las subclases `Jean`, `Camiseta`, `Hoodie`, `Short`. Campos: `id`, `nombre`, `categoria`, `descripcion`, `precio`, `tallas`, `colores`, `palabrasClave`, `relevancia`, `calidad` (1 a 5), `imagenPrenda`, `imagenModelo`, `imagenPerchero`, `modeloId`. Crea además la clase `Modelo` (`id`, `nombre`, `descripcion`, `imagen`).

**Precios en pesos colombianos**, formateados con `Intl.NumberFormat('es-CO')`: camisetas $70.000 a $120.000, shorts $90.000 a $150.000, jeans $160.000 a $240.000, hoodies $180.000 a $350.000.

**Mínimo 16 productos (4 por categoría).** Estos cuatro jeans son obligatorios:
1. Jean ancho (baggy) clásico lavado.
2. Jean estampado solo con flores.
3. Jean verde cubierto de círculos negros tipo dona.
4. Jean negro militar cuyos detalles negros son letras al azar.

Inventa los demás productos con la misma personalidad. Mientras no existan las imágenes, muestra placeholders elegantes (SVG propio) sin romper el diseño.

## 8. Modelos: personajes de anime ORIGINALES
Usa personajes propios de Lilith. No uses ni imites personajes, nombres o rasgos distintivos de animes existentes.

| Modelo | Apariencia |
|---|---|
| Nyx | cabello negro largo con mechas rojas, mirada serena |
| Kael | cabello blanco corto, cicatriz en la ceja, atlético |
| Vera | bob violeta, gafas pequeñas, actitud irónica |
| Dante Rui | piel morena, rastas cortas, audífonos grandes |
| Mika | dos moños rosados, energética, parches en la cara |
| Oren | alto, cabello verde oscuro recogido, expresión calmada |
| Sable | cabello plateado rapado a un lado, piercings, estilo gótico |
| Juno | rizos cobrizos, pecas, skater |

## 9. Prompts de imágenes para Gemini
Entrégame **un prompt por cada imagen**, listo para copiar, con el nombre exacto del archivo donde debo guardarla. Usa estas plantillas y repite textualmente la descripción del personaje y de la prenda para mantener la consistencia.

- **Modelo (vertical 3:4):** "Ilustración anime original de [PERSONAJE: descripción], cuerpo completo, pose de lookbook, vistiendo [PRENDA: corte, color, estampado], streetwear oversize, fondo de estudio gris oscuro, iluminación editorial, líneas limpias, sin texto, sin logos de marcas, sin parecido con personajes existentes."
- **Prenda sola (1:1):** "Fotografía de producto de [PRENDA], vista frontal, sin persona ni maniquí, completa y centrada, fondo gris claro liso, sin sombras fuertes, sin logos de marcas."
- **Perchero (3:4):** igual que la prenda sola, colgada en un gancho y vista de frente.
- **Hero (16:9):** un modelo de Lilith en una calle nocturna con luces rojas y violetas, con espacio libre para el título.
- **Logo (1:1):** "Logo original para la marca streetwear LILITH: luna creciente y alas estilizadas, gótico minimalista, un solo color hueso sobre negro."

Para el perchero necesito fondo transparente. Gemini puede no entregarlo de verdad, así que explícame cómo quitar el fondo (remove.bg o un script en Python con `rembg`).

## 10. Fases de trabajo
Al terminar cada fase, di qué archivos creaste, cómo probarlos y **espera a que escriba "continúa"**.

1. **Plan:** árbol final, sistema de diseño y lista de productos con precios. Sin código.
2. **Datos y prompts:** `data.js`, `services.js` y todos los prompts de Gemini.
3. **Base:** estilos globales, navbar, footer y buscador.
4. **Inicio:** mini carrusel, hero, carrusel de modelos, categorías y tiendas.
5. **Catálogo y producto.**
6. **Perchero.**
7. **Login y carrito.**
8. **Pulido y despliegue:** revisar enlaces y rutas, IDs del DOM y sintaxis JS, pruebas en móvil, rendimiento (imágenes WebP, lazy loading), `README.md` y pasos para GitHub Pages.

## 11. Reglas de entrega
- Archivos completos, con su ruta, sin "aquí va el resto del código".
- No cambies nombres de clases, IDs ni campos de `data.js` entre fases.
- Código comentado en español, sencillo de entender para un desarrollador junior.
- Si algo es ambiguo, toma la decisión más razonable y dímelo en una línea.

**Empieza ahora con la Fase 1.**
# 05 · Análisis y mejoras de Lilith Streetwear

> 30/12/26

## Instrucción para el LLM
Eres el desarrollador de este proyecto, que **ya existe y funciona**. Vas a mejorarlo, no a rehacerlo. Antes de tocar nada lee `index.html`, `css/style.css`, `js/data.js`, `js/services.js`, `js/components.js` y `js/main.js`.

- Sitio: `https://santiagoencodigo.github.io/bitacora/ai-lab/02-lilith/`
- Stack: HTML, CSS, JavaScript vanilla, Bootstrap 5. Compatible con GitHub Pages, sin build.
- Todo el código comentado en español.

## 1. Lo que se conserva (no rediseñar)
- **Navbar** y **footer**.
- La identidad: fondo oscuro, rojo y violeta, Pirata One + Space Grotesk.
- El diseño de las **tarjetas de categorías**.
- El modal de "Cómo llegar" y las dos sedes.
- La separación `data.js` / `services.js` / `components.js` / `main.js`.
- Los ocho modelos originales.

## 2. Diagnóstico
La base está bien armada: datos con clases, capa de servicios, fallbacks de imagen, soporte táctil y `prefers-reduced-motion`. En móvil (390 px) no hay desbordamiento horizontal. Los problemas principales son de imagen y de composición:

| Problema | Causa en el código o los archivos |
|---|---|
| El hero se ve raro en escritorio y corta la cara | `hero-lilith.webp` es vertical (864×1152) y se estira con `object-fit: cover` en una franja horizontal |
| El carrusel de personajes corta la cabeza | `.lil-modelo-slide__media` combina `aspect-ratio: 3/4`, `width: 100%` y `max-height: 520px`; la caja deja de ser 3:4 y `cover` recorta |
| La flecha derecha queda lejos de la imagen, junto al texto | Las flechas se posicionan sobre todo el viewport |
| El perchero parece una fila de fotos | Las imágenes de `assets/img/perchero/` tienen fondo gris, sin transparencia |
| El perchero no muestra todo | `getRackSelection()` elige 8 prendas al azar de 18 |
| Extensiones engañosas | Los `.png` y `.webp` revisados en `perchero`, `prendas`, `modelos`, `hero` y `logo` son JPEG renombrados |
| Agregar una categoría exige tocar varios archivos | Está repetida a mano en `initCategorias`, `PERCHERO_FILTROS` y el `<select>` del HTML |

## 3. Requisitos

### R1 · Imágenes (hacer primero)
- Crear `tools/procesar-imagenes.py` (Pillow + `rembg`) que:
  - quite el fondo a las 18 imágenes del perchero, recorte los márgenes vacíos y guarde **PNG o WebP transparente real**;
  - convierta el resto a WebP real, con máximo 1200 px de alto y objetivo menor a 150 KB.
- No sobrescribir los originales: guardarlos en `assets/img/originales/`.
- Actualizar las rutas en `data.js`.

### R2 · Hero
- Escritorio: usar una imagen horizontal nueva `hero-lilith-ancho.webp` (16:9). Móvil: mantener la vertical. Implementar con `<picture>`.
- Mientras no exista la nueva: dos columnas, título a la izquierda y modelo completo a la derecha, con la escena desenfocada de fondo. La cara nunca se corta.
- Prompt para Gemini: "Ilustración anime original, formato horizontal 16:9. Joven de cabello negro largo con mechas rojas, camiseta negra oversize y jean baggy oscuro, de cuerpo completo, ubicada en el tercio derecho, con espacio sobre la cabeza y los pies visibles. Calle bogotana de noche, pavimento mojado, luces rojas y violetas. Los dos tercios izquierdos quedan oscuros y despejados para el título. Sin texto ni logos."

### R3 · Personajes: convertirlo en un probador de looks
- La imagen del modelo se ve **completa**, de la cabeza a los pies (`height: min(75vh, 680px); width: auto; aspect-ratio: 3/4`).
- Reemplazar los puntos por una **tira de miniaturas** con la cara y el nombre de cada personaje; la activa con borde rojo.
- En lugar del párrafo largo: nombre, una frase corta y las **prendas del look** como tarjetas con miniatura, precio y botón de agregar.
- Botón **"Agregar look completo"** con el total, pidiendo talla por prenda.
- Flechas pegadas a los lados de la imagen; también teclado y swipe.

### R4 · Categorías ampliables
- Mismo diseño de tarjeta. Al hacer clic, la tarjeta se expande y despliega debajo una grilla con **todas** las prendas de la categoría, sin salir del inicio.
- Solo una abierta a la vez; se cierra con X o `Esc`. Incluir "Ver en el catálogo" (`?categoria=`).
- En móvil, la grilla usa dos columnas.

### R5 · Perchero (cambio principal)
- Una barra continua con ganchos apoyados sobre ella y prendas **sin fondo**, sin tarjetas rectangulares, ligeramente superpuestas como en un perchero real.
- Mostrar las 18 prendas, en bucle infinito.
- Se mueve solo y lentamente; se detiene al pasar el cursor, tocar o seleccionar, y se reanuda después. Sin movimiento automático con `prefers-reduced-motion`.
- Arrastre con mouse y dedo, inercia y balanceo desde el gancho. El arrastre horizontal no debe bloquear el scroll vertical (`touch-action: pan-y`).
- Al seleccionar: la prenda se gira al frente y crece, con contorno rojo siguiendo su silueta (`filter: drop-shadow`).
- Panel **siempre lleno** (una prenda seleccionada desde el inicio): imagen grande, nombre, precio, "Ver prenda" y "Agregar".
- Filtros con transición: las prendas salen por un lado y entran las nuevas.

### R6 · Datos como única fuente
- Definir en `data.js` un solo arreglo `CATEGORIAS` con `id`, etiqueta y modelo de portada.
- Generar desde él las categorías, los filtros del perchero, el `<select>` y los filtros del catálogo.
- Criterio de aceptación: agregar una categoría o una prenda se hace **solo en `data.js`**.

### R7 · Coherencia del catálogo
- "Jort Piedra Baggy" es un pantalón largo: renombrarlo a "Jean Piedra Deshilachado" (conservar el `id`).
- En "Jean Militar Garabato" no se notan las letras. Regenerar la prenda y el modelo Sable con: "pantalón cargo negro cubierto de letras al azar bordadas y estampadas en gris oscuro, claramente visibles".
- Revisar que cada modelo vista en la imagen las prendas que se le asignan (p. ej., Oren usa un jort).

## 4. Orden de trabajo
Entrega una fase a la vez, con archivos completos y cómo probarlos, y espera "continúa".

1. R1 y R7.
2. R2 y R3.
3. R5.
4. R6 y R4.
5. Revisión en 360, 768 y 1440 px; consola sin errores; teclado; actualizar `README.md` y `docs/04-iterate.md` (hoy describe el perchero como PNG transparente).
# ITERATE.MD — Especificación para expandir Lilith Streetwear

> **Instrucción para la IA que lee este archivo:**  
> Eres asistente técnico del proyecto **Lilith Streetwear**. Tu tarea es generar **prendas nuevas** para el catálogo (código JavaScript listo para pegar en `js/data.js`) y los **prompts de imagen** listos para copiar en un generador de imágenes (Gemini u otro), siguiendo estrictamente la especificación de abajo.  
> No inventes campos, no cambies nombres de clases, no alteres las rutas ni la paleta. Si un dato es ambiguo, asume una decisión coherente y decláralo en una línea.

---

## 1. Contexto del proyecto

- **Marca:** Lilith Streetwear — tienda ficticia de ropa streetwear con sede en Bogotá, estética oscura/urbana/gótica minimalista.
- **Stack:** HTML5, CSS3, JS vanilla, Bootstrap 5, Bootstrap Icons. Sin backend; `services.js` simula la capa de datos.
- **Estructura relevante:**
  ```text
  /
  ├── js/data.js                 ← aquí se añaden los productos/modelos
  ├── js/services.js             ← lee data.js (no tocar al iterar)
  └── assets/img/
      ├── modelos/{modeloId}.webp
      ├── prendas/{id}.webp
      └── perchero/{id}.png      ← PNG con fondo transparente
  ```
- **Convención de rutas:** las rutas se guardan relativas a `assets/img/` (ej.: `prendas/nuevo-jean.webp`) y `data.js` las resuelve con `rutaImg()`.
- **Iterabilidad:** añadir un objeto a `PRODUCTOS` o `MODELOS` en `data.js` lo hace aparecer automáticamente en catálogo, buscador, relacionados, categorías y perchero. No hay que tocar HTML/CSS/UI.

---

## 2. Identidad visual (obligatoria)

- **Paleta exacta:**
  - Negro fondo/base: `#0A0A0A`
  - Hueso texto/acento claro: `#F2EFE9`
  - Rojo sangre: `#B3001B`
  - Violeta: `#6B2D8C`
- **Colores de prendas permitidos** (usar estos términos en `colores`, `palabrasClave` y prompts):
  `negro`, `hueso`, `rojo sangre`, `violeta`, `verde militar`, `gris piedra`, `azul oscuro`, `azul noche`.
- **Estilo visual de imágenes:** ilustración anime original (para modelos) y fotografía de producto limpia (para prendas), iluminación editorial, líneas limpias.
- **Prohibiciones estrictas en prompts de imagen:** sin texto, sin logos de marcas existentes, sin parecido con personajes de anime reales.
- **Referencia estética:** streetwear bogotano (siluetas baggy/ultra baggy, denim con gráficos, jorts, hoodies oversize, lavados oscuros), todo original de Lilith.

---

## 3. Especificación técnica de `js/data.js`

### 3.1 Constantes del sistema (ya existen, no redefinir)

```js
CATEGORIAS = ['jeans', 'camisetas', 'hoodies', 'shorts']
ETIQUETAS_CATEGORIA = { jeans:'Pantalones', camisetas:'Camisetas', hoodies:'Hoodies', shorts:'Shorts' }
```

### 3.2 Clase base `Prenda`

Cada producto se declara con **una** de las subclases (`Jean`, `Camiseta`, `Hoodie`, `Short`). Campos obligatorios:

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | string | kebab-case, único, sin espacios ni tildes. Se usa como nombre de archivo de imagen. |
| `nombre` | string | Nombre comercial en español, 2–5 palabras. |
| `categoria` | string | **No se pasa manualmente**: la fija la subclase (`'jeans'`, `'camisetas'`, `'hoodies'`, `'shorts'`). |
| `descripcion` | string | 1–2 frases (máx. ~40 palabras). Debe describir corte, color(es), estampado/detalles y actitud. |
| `precio` | number | Entero en COP, sin puntos ni separadores. Dentro del rango de la categoría (ver 3.3). |
| `tallas` | string[] | Jeans y Shorts: `['28','30','32','34','36']`. Camisetas y Hoodies: `['S','M','L','XL','XXL']`. |
| `colores` | string[] | 1–3 colores de la paleta permitida (en minúsculas). |
| `palabrasClave` | string[] | 4–12 términos en minúsculas y **sin tildes**. Incluir siempre: categoría, tipo de prenda, colores, patrón/gráfico, calce/estilo. |
| `relevancia` | number | Entero 1–5. Orden "Más relevantes". |
| `calidad` | number | Entero 1–5. Orden "Mejor calidad-precio". |
| `imagenPrenda` | string | Siempre `'prendas/{id}.webp'`. |
| `imagenModelo` | string | Siempre `'modelos/{modeloId}.webp'`. |
| `imagenPerchero` | string | Siempre `'perchero/{id}.png'`. |
| `modeloId` | string | Debe existir en `MODELOS` (o declararse un `new Modelo()` nuevo). |

### 3.3 Subclases y campos extra

| Subclase | `categoria` forzada | Campo extra | Valores permitidos | Rango de precio (COP) |
|---|---|---|---|---|
| `Jean` | `'jeans'` | `calce` | `'baggy'` \| `'ultra-baggy'` \| `'jort'` | 160.000 – 240.000 |
| `Camiseta` | `'camisetas'` | `manga` | `'corta'` \| `'larga'` | 70.000 – 120.000 |
| `Hoodie` | `'hoodies'` | `tipo` | `'clasico'` \| `'canguro'` \| `'zip'` | 180.000 – 350.000 |
| `Short` | `'shorts'` | `largo` | `'corto'` \| `'medio'` \| `'jort'` | 90.000 – 150.000 |

### 3.4 Clase `Modelo`

```js
new Modelo({
  id: 'kebab-case',       // nombre de archivo en assets/img/modelos/{id}.webp
  nombre: 'Nombre visible',
  descripcion: 'Descripción física + actitud en 1–2 frases (texto canónico reutilizable en prompts).',
  imagen: 'modelos/{id}.webp',
})
```

### 3.5 Formato exacto de inserción en `js/data.js`

- Los **nuevos modelos** se añaden al final del array `MODELOS` (antes del `];`).
- Las **nuevas prendas** se añaden al final del array `PRODUCTOS` (antes del `];`).
- Los índices `INDICE_PRENDAS` e `INDICE_MODELOS` se recalculan solos: no tocarlos.
- El autochequeo de consola avisará si `modeloId` no existe.

---

## 4. Inventario actual — NO duplicar IDs

### 4.1 Modelos existentes (8)

| `modeloId` | Nombre | Descripción canónica (usar literal en prompts) |
|---|---|---|
| `nyx` | Nyx | Cabello negro largo con mechas rojas, mirada serena. Se mueve como si la noche le perteneciera y viste siempre prendas oscuras de caída ancha. |
| `kael` | Kael | Cabello blanco corto, cicatriz en la ceja, complexión atlética. Postura relajada y una media sonrisa que nunca termina de mostrarse. |
| `vera` | Vera | Bob violeta, gafas pequeñas, actitud irónica. Mira de frente y no se disculpa por nada. |
| `dante-rui` | Dante Rui | Piel morena, rastas cortas, audífonos grandes. Camina con calma y escucha música que nadie más oye. |
| `mika` | Mika | Dos moños rosados, energética, parches en la cara. Salta, corre, se ríe; nunca se queda quieta. |
| `oren` | Oren | Alto, cabello verde oscuro recogido, expresión calmada. Observa antes de hablar y viste siluetas amplias. |
| `sable` | Sable | Cabello plateado rapado a un lado, piercings, estilo gótico. Elegante, nocturno, con una calma que intimida. |
| `juno` | Juno | Rizos cobrizos, pecas, skater. Andar relajado y siempre una tabla o una gorra a mano. |

### 4.2 Prendas existentes (18)

**Jeans (5):** `jean-baggy-clasico`, `jean-flores`, `jean-donas`, `jean-militar-letras`, `jort-piedra`  
**Camisetas (5):** `camiseta-sello`, `camiseta-eclipse`, `camiseta-hueso`, `camiseta-luna-roja`, `camiseta-ultra-nocturna`  
**Hoodies (4):** `hoodie-oversize-negro`, `hoodie-canguro-violeta`, `hoodie-capucha-roja`, `hoodie-ultra-hueso`  
**Shorts (4):** `short-baggy-negro`, `short-jorts-denim`, `short-cargo-verde`, `short-ultra-piedra`

### 4.3 Estado de assets

- ✅ **Ya existen:** `assets/img/hero/hero-lilith.webp`, `assets/img/logo/logo-lilith.png`, los 8 `assets/img/modelos/{modeloId}.webp`.
- ⬜ **Pendientes de generar:** `assets/img/prendas/{id}.webp` y `assets/img/perchero/{id}.png` para las 18 prendas existentes y para las nuevas.

---

## 5. Plantillas de prompts de imagen (usar literal)

> Cada prenda nueva requiere **2 prompts** (prenda sola + perchero).  
> Cada modelo nuevo requiere **1 prompt** (modelo completo).  
> Si el modelo nuevo va a vestir una prenda, su prompt debe mencionar esa prenda; si solo se añade el personaje, usar una prenda neutra de Lilith.

### 5.1 Prenda sola (formato 1:1 → guardar como `assets/img/prendas/{id}.webp`)

```text
Fotografía de producto de [PRENDA: tipo, corte, color, estampado/detalles, materiales], vista frontal, sin persona ni maniquí, completa y centrada, fondo gris claro liso, sin sombras fuertes, sin logos de marcas.
```

### 5.2 Perchero (formato 3:4 → guardar como `assets/img/perchero/{id}.png` con fondo TRANSPARENTE)

```text
Fotografía de producto de [PRENDA: misma descripción exacta que 5.1], colgada en un gancho y vista de frente, sin persona ni maniquí, completa y centrada, fondo gris claro liso, sin sombras fuertes, sin logos de marcas.
```

### 5.3 Modelo nuevo (formato vertical 3:4 → guardar como `assets/img/modelos/{modeloId}.webp`)

```text
Ilustración anime original de [PERSONAJE: descripción física + actitud], cuerpo completo, pose de lookbook, vistiendo [PRENDA: corte, color, estampado], streetwear oversize, fondo de estudio gris oscuro, iluminación editorial, líneas limpias, sin texto, sin logos de marcas, sin parecido con personajes existentes.
```

> **Nota de transparencia para el perchero:** el generador de imágenes no entrega fondo transparente real. El prompt pide fondo gris claro liso a propósito para poder eliminar el fondo después con **remove.bg** (manual) o con `rembg` en Python (lote). Convertir el resultado final a `.png` real con canal alfa.
>
> **Nota de formato WebP:** si el generador entrega JPG/PNG, convertir a WebP real (Squoosh o `cwebp`) conservando el nombre `{id}.webp`.

---

## 6. Formato de salida exigido a la IA

Cuando se te pida generar \(N\) prendas (y opcionalmente \(M\) modelos), responde **exactamente** con estas tres secciones en este orden:

### Sección A — Código para `js/data.js`

Un bloque ```js con los nuevos `new Modelo({...})` (si aplica) y `new Jean/Camiseta/Hoodie/Short({...})`, listos para pegar al final del array correspondiente. Comentario en español arriba de cada objeto con su nombre. Campos completos y en el orden de la especificación.

### Sección B — Prompts de imagen

Por cada prenda nueva:
- **Prompt prenda sola** (bloque de texto listo para copiar) + `Archivo: assets/img/prendas/{id}.webp`
- **Prompt perchero** (bloque de texto listo para copiar) + `Archivo: assets/img/perchero/{id}.png`

Por cada modelo nuevo:
- **Prompt modelo** + `Archivo: assets/img/modelos/{modeloId}.webp`
- Descripción canónica actualizada para añadir a la tabla de modelos.

### Sección C — Checklist de archivos a guardar

Lista plana de todos los archivos generados con su ruta exacta y una casilla `[ ]`.

---

## 7. Ejemplo de salida esperada (referencia)

Supongamos la instrucción: *"Genera 1 jean nuevo y 1 modelo nuevo para él"*.

### Sección A — Código para `js/data.js`

```js
// Nuevo modelo: Ash (para el jean nuevo)
new Modelo({
  id: 'ash',
  nombre: 'Ash',
  descripcion: 'Cabello negro despeinado con un mechón hueso, ojos gris claro, chaqueta reflectante abierta. Camina con las manos en los bolsillos y mira de reojo.',
  imagen: 'modelos/ash.webp',
}),

// Nuevo jean: Jean Reflectante Nocturno
new Jean({
  id: 'jean-reflectante-nocturno',
  nombre: 'Jean Reflectante Nocturno',
  descripcion: 'Jean baggy negro con franjas reflectantes en hueso a lo largo de las piernas. De noche devuelve la luz roja y violeta de la calle.',
  precio: 232000,
  tallas: ['28', '30', '32', '34', '36'],
  colores: ['negro', 'hueso'],
  palabrasClave: ['jean', 'jeans', 'pantalon', 'reflectante', 'nocturno', 'baggy', 'negro', 'hueso', 'denim'],
  relevancia: 4,
  calidad: 4,
  imagenPrenda: 'prendas/jean-reflectante-nocturno.webp',
  imagenModelo: 'modelos/ash.webp',
  imagenPerchero: 'perchero/jean-reflectante-nocturno.png',
  modeloId: 'ash',
  calce: 'baggy',
}),
```

### Sección B — Prompts de imagen

**Prenda sola — `jean-reflectante-nocturno.webp`**
```text
Fotografía de producto de jean baggy negro con franjas reflectantes en color hueso a lo largo de las piernas, denim rígido, vista frontal, sin persona ni maniquí, completa y centrada, fondo gris claro liso, sin sombras fuertes, sin logos de marcas.
```
`Archivo: assets/img/prendas/jean-reflectante-nocturno.webp`

**Perchero — `jean-reflectante-nocturno.png`**
```text
Fotografía de producto de jean baggy negro con franjas reflectantes en color hueso a lo largo de las piernas, denim rígido, colgado en un gancho y visto de frente, sin persona ni maniquí, completo y centrado, fondo gris claro liso, sin sombras fuertes, sin logos de marcas.
```
`Archivo: assets/img/perchero/jean-reflectante-nocturno.png` (fondo transparente)

**Modelo — `ash.webp`**
```text
Ilustración anime original de Ash: cabello negro despeinado con un mechón hueso, ojos gris claro, chaqueta reflectante abierta. Camina con las manos en los bolsillos y mira de reojo, cuerpo completo, pose de lookbook, vistiendo jean baggy negro con franjas reflectantes en color hueso a lo largo de las piernas y camiseta negra oversize, streetwear oversize, fondo de estudio gris oscuro, iluminación editorial, líneas limpias, sin texto, sin logos de marcas, sin parecido con personajes existentes.
```
`Archivo: assets/img/modelos/ash.webp`

### Sección C — Checklist

- [ ] `assets/img/prendas/jean-reflectante-nocturno.webp`
- [ ] `assets/img/perchero/jean-reflectante-nocturno.png` (fondo transparente)
- [ ] `assets/img/modelos/ash.webp`

---

## 8. Reglas finales para la IA

1. **No modifiques** `CATEGORIAS`, `ETIQUETAS_CATEGORIA`, las clases ni `services.js`.
2. **No reutilices** ningún `id` del inventario de la sección 4.
3. Respeta los **rangos de precio** de cada categoría.
4. `palabrasClave` siempre en minúsculas y sin tildes.
5. Las rutas de imagen siguen la convención fija (`prendas/{id}.webp`, `perchero/{id}.png`, `modelos/{modeloId}.webp`).
6. Si generas un modelo nuevo, incluye su objeto `new Modelo()` y su prompt; actualiza mentalmente la lista de modelos disponibles para futuras iteraciones.
7. Si el usuario pide "N prendas", varía categorías y patrones; evita repetir siluetas o estampados ya existentes (sección 4.2).
8. Cierra siempre con la checklist de la Sección C.

## Cómo usarlo

Cuando quieras añadir ropa o personajes:

1. Abre una conversación nueva con la IA de texto y adjunta/pégale `iterate.md`.
2. Escribe una instrucción corta, por ejemplo:
   - *"Genera 3 camisetas nuevas con estampados originales."*
   - *"Genera 1 modelo nuevo (estilo skater nocturno) y 2 prendas para él."*
   - *"Genera 2 hoodies y 2 shorts."*
3. La IA devolverá las tres secciones (código + prompts + checklist).
4. Pega la Sección A al final de `MODELOS`/`PRODUCTOS` en `js/data.js`.
5. Copia los prompts de la Sección B en Gemini (u otro generador), guarda cada imagen con el nombre indicado y, para las de perchero, pásalas por `remove.bg` o `rembg` para dejar el `.png` transparente.


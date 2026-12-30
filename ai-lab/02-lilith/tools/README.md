# `procesar-imagenes.py`

Herramienta local en Python que prepara los assets de imagen de **Lilith Streetwear** antes de subirlos al repositorio. No forma parte del sitio publicado: GitHub Pages solo sirve los archivos estáticos resultantes.

---

## ¿Es automatización con o sin IA?

Es **automatización asistida por IA en un paso específico**, no generación de código ni un LLM:

- **IA (modelo de segmentación):** `rembg` usa una red neuronal (por defecto **BRIA RMBG 2.0**) para detectar el sujeto y quitar el fondo.
- **Automatización determinista (Pillow):** recorte de márgenes vacíos según el canal alfa, margen de 12 px, redimensionado a 1200 px máx., conversión a WebP real con ajuste progresivo de calidad y respaldo de originales.
- **Sin servidor:** es un script de línea de comandos / botón *Run* en VS Code; se ejecuta una vez en local y modifica los archivos del proyecto de forma automática.

> Como todo corre automáticamente sobre `assets/img/`, **el control de versiones con Git es clave**: si no revisas `git status` / `git diff`, los cambios en las imágenes pasan desapercibidos.

---

## ¿Para qué sirve?

Corrige tres problemas frecuentes de los assets:

1. **Extensiones falsas:** archivos guardados como `.webp` o `.png` que en realidad son JPEG.
2. **Perchero sin transparencia:** las prendas de `assets/img/perchero/` necesitan fondo transparente real para colgarse sobre el riel.
3. **Peso y tamaño excesivos:** imágenes grandes que afectan el rendimiento del sitio.

---

## Requisitos

- Python 3.9 o superior.
- Librerías:
  ```bash
  pip install pillow "rembg[cpu]"
  ```
  > En versiones recientes de `rembg` hay que indicar el backend (`[cpu]` o `[gpu]`). En Windows, si usas PowerShell, **no** uses rutas estilo `/c:/...`; usa `C:\...` o activa el entorno virtual.

- **Descarga inicial del modelo (~1 GB):**
  La primera vez que se ejecuta, `rembg` descarga el modelo `bria-rmbg-2.0.onnx` (~1.02 GB) en la caché de usuario (`C:\Users\<usuario>\.rembg\models\`). No se sube a Git ni a GitHub Pages.

  <img src="../assets/img/test/05-procesar-imagenes-1.png" alt="Descarga del modelo bria-rmbg-2.0.onnx">

---

## Cómo ejecutarlo

Desde la raíz del proyecto (`ai-lab/02-lilith/`):

```bash
python tools/procesar-imagenes.py
```

También puedes pulsar el botón **Run** en VS Code sobre `procesar-imagenes.py`.

> Asegúrate de que el archivo se llame exactamente `procesar-imagenes.py` (extensión `.py`, no `.js`).

---

## Qué hace paso a paso

### 1. Respaldo de originales
Copia las imágenes actuales a `assets/img/originales/{subcarpeta}/` sin sobrescribir respaldos existentes.

### 2. Perchero — fondo transparente
Procesa `assets/img/perchero/`:
- Quita el fondo con `rembg`.
- Recorta los márgenes vacíos según el canal alfa.
- Añade un margen transparente de 12 px.
- Limita la altura máxima a 1200 px.
- Guarda como **PNG RGBA real y optimizado** con el mismo nombre (`{id}.png`).

**Antes** (`assets/img/originales/perchero/camiseta-eclipse.png`, fondo gris/claro):

<img src="../assets/img/originales/perchero/camiseta-eclipse.png" alt="Camiseta antes de quitar el fondo">

**Después** (`assets/img/perchero/camiseta-eclipse.png`, PNG con transparencia real):

<img src="../assets/img/perchero/camiseta-eclipse.png" alt="Camiseta después de quitar el fondo">

### 3. Prendas, modelos y hero — WebP real
Procesa `assets/img/prendas/`, `assets/img/modelos/` y `assets/img/hero/`:
- Convierte cualquier formato a **WebP real** con el mismo nombre (`{id}.webp`).
- Limita la altura máxima a 1200 px.
- Ajusta la calidad de forma progresiva (de 82 hacia abajo) hasta que el archivo pese **≤ 150 KB**.

### 4. Logo — PNG real
Procesa `assets/img/logo/`:
- Garantiza que el archivo sea un **PNG real** con canal alfa si aplica.
- Conserva el nombre `logo-lilith.png` que usa `js/components.js`.

---

## Estructura esperada

```text
assets/
└── img/
    ├── hero/         → hero-lilith.webp
    ├── logo/         → logo-lilith.png
    ├── modelos/      → {modeloId}.webp
    ├── prendas/      → {id}.webp
    ├── perchero/     → {id}.png   (fondo transparente)
    └── originales/   → respaldo generado por el script
```

---

## Rendimiento y modelo liviano

Con el modelo por defecto (BRIA RMBG 2.0, ~1 GB), el procesamiento en CPU puede tardar varios minutos por imagen. Para un fondo gris liso como el de las prendas, puedes usar un modelo más liviano (~176 MB) cambiando una línea en `quitar_fondo`:

```python
from rembg import remove

def quitar_fondo(img):
    resultado = remove(img, model_name="u2net")  # o "isnet-general-use"
    return resultado
```

---

## Notas importantes

- **Solo es una herramienta local:** GitHub Pages no ejecuta Python. Los archivos que se publican son los resultados ya procesados.
- **No sobrescribe respaldos:** los originales guardados en `originales/` se conservan.
- **Para reprocesar una imagen nueva:** colócala en su carpeta correspondiente y vuelve a ejecutar el script. Si el respaldo previo existe y quieres actualizarlo, bórralo de `originales/` antes de correrlo.
- **Revisa siempre con Git:** al ser una automatización, es recomendable revisar `git status` y `git diff --stat` para confirmar qué imágenes cambiaron.
- **Ignora `originales/` en Git:** agrega `assets/img/originales/` al `.gitignore` para no subir respaldos pesados al repositorio.
- **Comprobación rápida de formatos reales:**
  ```bash
  file assets/img/perchero/*.png | grep -v "PNG image"
  file assets/img/prendas/*.webp | grep -v "Web/P image"
  ```
- **Rutas:** el script calcula la ruta de `assets/img/` a partir de su propia ubicación (`tools/`), así que funciona sin importar desde qué carpeta lo ejecutes.

---

# Anexo Primer Resultado en Consola

```bash
✓ perchero -> camiseta-eclipse.png
✓ perchero -> camiseta-hueso.png
✓ perchero -> camiseta-luna-roja.png
✓ perchero -> camiseta-sello.png
✓ perchero -> camiseta-ultra-nocturna.png
✓ perchero -> hoodie-canguro-violeta.png
✓ perchero -> hoodie-capucha-roja.png
✓ perchero -> hoodie-oversize-negro.png
✓ perchero -> hoodie-ultra-hueso.png
✓ perchero -> jean-baggy-clasico.png
✓ perchero -> jean-donas.png
✓ perchero -> jean-flores.png
✓ perchero -> jean-militar-letras.png
✓ perchero -> jort-piedra.png
✓ perchero -> short-baggy-negro.png
✓ perchero -> short-cargo-verde.png
✓ perchero -> short-jorts-denim.png
✓ perchero -> short-ultra-piedra.png

Convirtiendo prendas, modelos y hero a WebP…
✓ webp -> camiseta-eclipse.webp (16 KB, q=82)
✓ webp -> camiseta-hueso.webp (14 KB, q=82)
✓ webp -> camiseta-luna-roja.webp (26 KB, q=82)
✓ webp -> camiseta-sello.webp (28 KB, q=82)
✓ webp -> camiseta-ultra-nocturna.webp (27 KB, q=82)
✓ webp -> hoodie-canguro-violeta.webp (26 KB, q=82)
✓ webp -> hoodie-capucha-roja.webp (21 KB, q=82)
✓ webp -> hoodie-oversize-negro.webp (18 KB, q=82)
✓ webp -> hoodie-ultra-hueso.webp (20 KB, q=82)
✓ webp -> jean-baggy-clasico.webp (88 KB, q=82)
✓ webp -> jean-donas.webp (50 KB, q=82)
✓ webp -> jean-flores.webp (74 KB, q=82)
✓ webp -> jean-militar-letras.webp (40 KB, q=82)
✓ webp -> jort-piedra.webp (81 KB, q=82)
✓ webp -> short-baggy-negro.webp (21 KB, q=82)
✓ webp -> short-cargo-verde.webp (47 KB, q=82)
✓ webp -> short-jorts-denim.webp (80 KB, q=82)
✓ webp -> short-ultra-piedra.webp (66 KB, q=82)
✓ webp -> dante-rui.webp (28 KB, q=82)
✓ webp -> juno.webp (39 KB, q=82)
✓ webp -> kael.webp (30 KB, q=82)
✓ webp -> mika.webp (43 KB, q=82)
✓ webp -> nyx.webp (37 KB, q=82)
✓ webp -> oren.webp (36 KB, q=82)
✓ webp -> sable.webp (28 KB, q=82)
✓ webp -> vera.webp (25 KB, q=82)
✓ webp -> hero-lilith.webp (94 KB, q=82)

Arreglando logo a PNG real…
✓ logo -> logo-lilith.png
```

> Y la carpeta de respaldo en assets, esta con el gitignore por lo que se puede ignorar y ya.
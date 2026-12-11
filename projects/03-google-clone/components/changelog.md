# 01-changelog.md

**Fecha:** 11 de diciembre de 2026

**Commit:** `3.1.3-4 - feat: ./projects/03-google-clone/components/ update data.js with 2 & 3 trimestre(adso)`

---

## Resumen

Se actualizó `data.js`, la base de datos del buscador del proyecto **Google Clone**, en tres frentes: se corrigieron las imágenes del **trimestre 2**, se reconstruyó por completo el **trimestre 3** con la nueva estructura de carpetas del portafolio ADSO, y se reorganizó el archivo con separadores y espacios para ubicar y ampliar cada sección con facilidad.

El total pasó de **51 a 61 entradas**.

---

## 1. Trimestre 2: imágenes corregidas

Al verificar las URLs de las imágenes, 8 devolvían error 404 porque la carpeta de imágenes del repositorio había cambiado. Se ajustaron a las rutas reales:

| Proyecto | Cambio |
|---|---|
| Pseudocódigo | Ahora usa `trimestre-2/01-speudocodigo.png`, el nombre real del archivo (con ese error de ortografía). |
| Algoritmia y Estructuras de Datos | Ahora usa `trimestre-2/02-algoritmia-y-estructuras-de-datos.PNG`. |
| Verificación de Modelos | Ahora usa `04-verificacion-de-modelos/01-verificacion-modelos.png`. |
| Reglas de Consistencia | Ahora usa `04-verificacion-de-modelos/02-reglas-de-consistencia.png`. |
| Modelado de Funciones | Ahora usa `04-verificacion-de-modelos/03-modelado-de-funciones.png`. |
| Modelado de Funciones: Clínica Dental | Ahora usa `04-verificacion-de-modelos/04-modelado-de-funciones-caso-clinica-dental.png`. |
| Recursos de Verificación | Ahora usa `04-verificacion-de-modelos/05-recursos.png`. |
| Plantilla de Proyectos | Ahora usa `04-verificacion-de-modelos/06-plantilla-proyectos.png`. |

Además, cada página de verificación tiene ahora su **propia imagen**. Antes varias reutilizaban la misma.

Las imágenes de `03-planeacion-de-actividades` ya funcionaban y no se modificaron.

---

## 2. Trimestre 3: reconstrucción completa

El bloque pasó de **3 a 13 entradas**, siguiendo los nuevos links de las páginas y de las imágenes.

### Estructura nueva

| Sección | Entradas |
|---|---|
| Índice | ADSO Trimestre 3 |
| `01-investigacion` | Introducción a la Investigación, Guía de Estructura de la Investigación, Caso Bienestar a la Mano, Diseño de la Investigación, Normas APA |
| `02-javascript` | JavaScript |
| `03-databases` | Modelado de Artefactos de Software, Introducción a las Bases de Datos, Sintaxis SQL, XAMPP |
| `04-python` | Python |
| `05-prueba-tecnica` | Prueba Técnica |

### Cambios sobre las entradas que ya existían

- **Índice del trimestre 3:** la imagen genérica de ADSO se reemplazó por `trimestre-3/index.html.png`.
- **JavaScript Básico:** se renombró a **JavaScript**, y su imagen pasó de `01-javascript.png` (404) a `02-javascript.png`.
- **Prueba Técnica:** la URL pasó de `trimestre-3/prueba-tecnica/` a `trimestre-3/05-prueba-tecnica/`, y su imagen ahora vive en `trimestre-3/05-prueba-tecnica.png`, en vez de la carpeta `homepage`.

### Clasificación por categoría

| Categoría | Entradas |
|---|---|
| ADSO - Análisis | Las 5 de Investigación |
| ADSO - Diseño | Modelado de Artefactos de Software, Introducción a las Bases de Datos |
| ADSO - Desarrollo | Índice, JavaScript, Sintaxis SQL, XAMPP, Python, Prueba Técnica |

### Alias para la búsqueda

Se añadieron alias nuevos para que el buscador reconozca abreviaturas: `BD` y `DB` para Introducción a las Bases de Datos, `SQL` para Sintaxis SQL y `JS` para JavaScript.

---

## 3. Organización del archivo

Para encontrar y ampliar la información más rápido, `data.js` ahora está dividido por secciones con:

- **Constantes de rutas base** al inicio del archivo:
  - `ADSO_IMG`: imágenes del repositorio de ADSO.
  - `BIT_IMG`: imágenes de la bitácora.
  - `ADSO_URL`: páginas publicadas de ADSO.
  - `BIT_URL`: páginas publicadas de la bitácora.
- **Comentarios de sección** con banners, por ejemplo `// TRIMESTRE 3`, y subsecciones como `// --- 01 Investigación ---`. Basta con buscar el nombre del trimestre con `Ctrl + F` para llegar a su bloque.
- **Espacios en blanco entre secciones**, para separar visualmente cada trimestre.
- **Un `new Proyecto(...)` en varias líneas**, con título y URL, keywords, categoría, icono e imagen, y descripción, en bloques separados.

### Cómo añadir una sección nueva

1. Busca el comentario del trimestre correspondiente.
2. Copia una entrada existente al final de ese bloque.
3. Cambia título, URL, keywords, categoría, icono, imagen y descripción.
4. Si hay abreviaturas comunes, agrégalas en el arreglo de alias.

---

## 4. Reglas que cumplen todas las entradas

- Mínimo **8 keywords** por proyecto, sin repetidas.
- Descripciones de **máximo 15 palabras**.
- Categorías permitidas: `Bitácora`, `ADSO - Análisis`, `ADSO - Diseño`, `ADSO - Desarrollo` y `ADSO - Despliegue`.
- Sin títulos ni URLs duplicados.

---

## Conteo de entradas por sección

| Sección | Entradas |
|---|---|
| Bitácora | 8 |
| ADSO Principal | 1 |
| Trimestre 1 | 10 |
| Trimestre 2 | 15 |
| Trimestre 3 | 13 |
| Trimestre 4 | 7 |
| Trimestre 5 | 3 |
| Trimestre 6 | 1 |
| Trimestre 7 | 3 |
| **Total** | **61** |
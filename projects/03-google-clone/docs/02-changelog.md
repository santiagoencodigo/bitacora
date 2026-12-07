# 02-changelog.md

**Fecha:** 07/12/2026
**Commit:** `3.1.3-3 - feat: ./projects/03-google-clone/ put documents in components/ & create docs/ & improve UI/IX`

## Lo que tenía en mente cambiar (Plan inicial)
Antes de empezar a codificar, establecí una serie de requerimientos y sospechas para dirigir el desarrollo:

*   **Sincronización:** Sospecha de que existían modificaciones locales en los archivos que aún no se habían actualizado en el entorno de trabajo.
*   **Rediseño UI/UX:** Modificar el diseño de la "tabla" (contenedor) del input de búsqueda, los iconos y los botones de cambio de pestaña en `results.html` e `imagenes.html`.
*   **Estilo Visual:** Eliminar el aspecto de "cajita" (borde contenedor) y reemplazarlo por una línea horizontal gris delgada para separar las secciones.
*   **Input Moderno:** Hacer los contenedores del input de búsqueda más grandes, más circulares y con un diseño mucho más moderno.
*   **Metodología:** Definir un plan de implementación paso a paso y no escribir código hasta tener claro el panorama completo.

## Tabla de Contenido
1. [Prompt para Claude (Ideas de Fondo)](#prompt-para-claude-ideas-de-fondo)
2. [Pruebas de Fondo en docs/ (Particle.js)](#pruebas-de-fondo-en-docs-particlejs)
3. [Estructura de Archivos (Antes vs. Después)](#estructura-de-archivos-antes-vs-después)
4. [Cambios en index.html](#cambios-en-indexhtml)
5. [Cambios en components/results.html](#cambios-en-componentsresultshtml)
6. [Cambios en components/imagenes.html](#cambios-en-componentsimageneshtml)
7. [Cambios en components/main.css](#cambios-en-componentsmaincss)
8. [Cambios en components/main.js](#cambios-en-componentsmainjs)
9. [Referencias y Fuentes](#referencias-y-fuentes)

## Prompt para Claude (Ideas de Fondo)
Para buscar un fondo que diera un toque más moderno a la UI, utilicé el siguiente prompt en un LLM para que me generara opciones:

> **Contexto:**
> Estoy desarrollando una bitácora de proyectos web. Tengo un buscador personalizado con dos vistas: una de resultados en lista (results.html) y otra de resultados en imágenes tipo Pinterest (imagenes.html).
> El proyecto usa Bootstrap 5, Bootstrap Icons, y tiene un sistema de Modo Claro/Oscuro implementado mediante atributos data-bs-theme="light" y data-bs-theme="dark".
> El diseño actual es elegante, con fuente 'Playfair Display', bordes redondeados y una tarjeta de búsqueda central.
> 
> **Lo que necesito:**
> Quiero añadir un fondo animado con tsParticles (la versión moderna de particles.js) que se adapte al modo claro y oscuro. Necesito 3 variaciones visuales completamente distintas del archivo HTML base (puedes generar un archivo results_opcion1.html, results_opcion2.html, etc., o darme los bloques de código por separado).
> 
> **Variaciones visuales:**
> Opción 1 (Constelación): Partículas conectadas por líneas delgadas que reaccionan al mouse. En modo oscuro, partículas blancas y líneas grises. En modo claro, partículas negras y líneas grises.
> Opción 2 (Polvo Flotante): Partículas pequeñas y difuminadas que flotan lentamente. Sin líneas. En modo oscuro, destellos blancos. En modo claro, destellos grises oscuros.
> Opción 3 (Formas Geométricas): Partículas con forma de triángulos o cuadrados huecos que giran lentamente y no rebotan en los bordes (salen y entran).
> 
> **Requerimientos técnicos:**
> Usa el CDN oficial de tsParticles.
> El contenedor de partículas debe ser un div con id="particles-js", fijo en el fondo (position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: -1;).
> Para que el fondo cambie de color según el tema, usa JavaScript para leer el atributo data-bs-theme del <html> y actualizar la configuración de las partículas (o usa variables CSS si tsParticles lo permite).
> Importante: Dame el bloque de HTML y el bloque de JavaScript de configuración de tsParticles para cada opción.
> No modifiques el resto del HTML (la barra de búsqueda, las tarjetas, etc.), solo enfócate en el fondo y cómo integrarlo de forma que no interfiera con la legibilidad del contenido.

## Pruebas de Fondo en docs/ (Particle.js)
A raíz del prompt anterior, se crearon los archivos `./docs/fondo_opcion1.html`, `./docs/fondo_opcion2.html` y `./docs/fondo_opcion3.html` para probar las distintas alternativas visuales.

**¿Qué es tsParticles?**
Es una librería de JavaScript ligera y moderna (sucesora de `particles.js`) que permite crear fondos animados interactivos con partículas (puntos, formas, líneas) dibujadas en un `<canvas>`. Es ideal para darle un toque tecnológico y fluido a las interfaces web sin sobrecargar el DOM.

**Opción Elegida:**
Se optó por la **Opción 2 (Polvo Flotante)**. Este diseño crea una sensación de elegancia y sutileza, con pequeñas partículas que flotan suavemente sin distraer la lectura de los resultados, complementando perfectamente la tipografía de periódico (`Playfair Display`).

El fragmento de código elegido para configurar las partículas es el siguiente:

```js
function buildParticleOptions(theme) {
    const dark = theme === "dark";
    const tone = dark ? "#ffffff" : "#374151";
    return {
        fullScreen: { enable: false }, 
        background: { color: "transparent" },
        fpsLimit: 60, 
        detectRetina: true,
        interactivity: { events: { resize: { enable: true } } },
        particles: {
            number: { value: window.innerWidth < 768 ? 45 : 90, density: { enable: true } },
            color: { value: tone }, 
            shape: { type: "circle" },
            shadow: { enable: true, color: tone, blur: 14, offset: { x: 0, y: 0 } },
            opacity: { value: { min: 0.15, max: 0.9 }, animation: { enable: true, speed: 0.5, sync: false } },
            size: { value: { min: 2, max: 7 }, animation: { enable: true, speed: 1.5, sync: false } },
            links: { enable: false }, 
            move: { enable: true, speed: 0.5, direction: "none", random: true, straight: false, outModes: { default: "out" } },
        },
    };
}
```

**Integración en el Proyecto:**
1. Se añadió un `<div id="particles-js"></div>` justo después de la etiqueta `<body>` en los archivos HTML principales.
2. Se importó el CDN de `tsParticles` antes de los scripts personalizados.
3. En el archivo `main.js` (y en los scripts embebidos de results e imagenes), se implementó una función `initParticles` que carga las partículas y escucha los cambios de tema mediante un `MutationObserver` sobre el atributo `data-bs-theme` de la etiqueta `<html>`.

## Estructura de Archivos (Antes vs. Después)
El proyecto Google Clone creció bastante, por lo que se decidió separar los archivos para tener un orden más profesional:

**Estructura Anterior:**
Todo estaba mezclado en la raíz de la carpeta.
*   `03-google-clone/index.html`
*   `03-google-clone/results.html`
*   `03-google-clone/imagenes.html`
*   `03-google-clone/main.css`
*   `03-google-clone/main.js`
*   `03-google-clone/data.js`

**Nueva Estructura:**
Se crearon las carpetas `components/`, `docs/` e `img/` para modularizar el código.
*   `03-google-clone/index.html` (Raíz)
*   `03-google-clone/README.md`
*   `03-google-clone/components/` (Aquí vive la lógica y estilos)
    *   `data.js`
    *   `main.js`
    *   `main.css`
    *   `results.html`
    *   `imagenes.html`
*   `03-google-clone/docs/` (Documentación y pruebas)
    *   `01-changelog.md`
    *   `02-changelog.md`
    *   `fondo_opcion1.html`, `fondo_opcion2.html`, `fondo_opcion3.html`
*   `03-google-clone/img/` (Recursos visuales locales)
    *   `micro-icon.svg`
    *   `search-icon.svg`

## Cambios en index.html
Se actualizaron las rutas de los archivos para apuntar a la nueva carpeta `components/` (tanto para el CSS como para el formulario y los scripts de JS). Se agregó el contenedor de las partículas (`#particles-js`). Además, se corrigió el posicionamiento de la clase `.animated-border`, aplicándola directamente al contenedor del input (`.main-input-container`) en lugar del contenedor padre, logrando que el efecto hover respete la forma circular de la barra de búsqueda.

## Cambios en components/results.html
Se eliminó la tarjeta rígida (`.search-card`) que encerraba la barra de búsqueda, reemplazándola por una estructura fluida `.search-header-wrapper` que integra el logo, el input y las pestañas de "Todos/Imágenes". Se incorporó una línea horizontal fina (`border-bottom`) para separar el buscador de los resultados. Se actualizó el script para incluir la lógica del fondo de partículas y se implementó un sistema de paginación limitado a 10 resultados por página para mejorar el rendimiento y la lectura.

## Cambios en components/imagenes.html
Al igual que en `results.html`, se quitó la tarjeta contenedora y se unificó el diseño del header. Se integró el fondo de partículas y se añadió la misma lógica de paginación, pero configurada para mostrar un máximo de 20 imágenes por página. Se mantuvo intacto el sistema de grid asimétrico (Masonry) que asigna proporciones aleatorias a las imágenes (`ratio-tall`, `ratio-wide`, `ratio-square`) y sus animaciones de entrada con retraso (`animation-delay`).

## Cambios en components/main.css
Se reestructuraron los estilos eliminando el uso de la clase `.search-card` para la vista de resultados. Se añadieron las clases `.search-header-wrapper` y `.search-tabs` para construir el nuevo header estilo Google (con pestañas de texto subrayadas). Se agregaron los estilos de `.pagination` y `.page-link` personalizados para que coincidan con los colores del tema y se adapten de forma responsiva. También se aseguró que el contenedor del autocompletado (`.autocomplete-items`) tuviera un `z-index` alto para flotar sobre cualquier capa sin ser recortado.

## Cambios en components/main.js
Se añadió la lógica de inicialización de `tsParticles` (función `buildParticleOptions` e `initParticles`). Se implementó un `MutationObserver` que escucha los cambios en el atributo `data-bs-theme` del documento para destruir y volver a crear las partículas con los colores correctos (blanco o gris oscuro). Se mantuvo intacta la lógica del motor de búsqueda con puntuación y el manejo del modal de bienvenida.

## Referencias y Fuentes
*   **MutationObserver (MDN):** [https://developer.mozilla.org/es/docs/Web/API/MutationObserver](https://developer.mozilla.org/es/docs/Web/API/MutationObserver)
*   **tsParticles Documentación Oficial:** [https://particles.js.org/](https://particles.js.org/)
*   **Bootstrap 5 Paginación:** [https://getbootstrap.com/docs/5.3/components/pagination/](https://getbootstrap.com/docs/5.3/components/pagination/)

## Anexo: Implementación Dinámica del Doodle y Centralización de Scripts

Durante las pruebas finales de la interfaz, se identificaron dos oportunidades de mejora clave para la experiencia de usuario y la arquitectura del código: hacer que el Doodle (el logo de Google) reaccionara al cambio de tema, y solucionar la omisión de la carga de scripts centralizados en las vistas secundarias.

**1. Cambio dinámico del Doodle según el Tema**
Inicialmente, el Doodle era una imagen estática que no cambiaba al alternar entre el modo claro y el oscuro. Para solucionar esto, se implementó una lógica en JavaScript que escucha los cambios en el atributo `data-bs-theme` del documento y actualiza la propiedad `src` de la imagen en tiempo real.

Para lograrlo, primero se asignó un `id="theme-doodle"` a la etiqueta `<img>` en todos los archivos HTML (`index.html`, `results.html`, `imagenes.html`). Luego, se añadió la siguiente función y el observador del DOM:

```javascript
    // --- DEFINICIÓN DE VARIABLES DE DOODLES ---
    const DOODLE_LIGHT = "https://www.google.com/logos/doodles/2026/the-art-of-hip-hop-beat-making-6753651837111032.2-2xa.gif";
    const DOODLE_DARK = "https://www.google.com/logos/doodles/2021/muhammad-al-fayturis-85th-birthday-6753651837109143-2x.png";

    // --- FUNCIÓN PARA ACTUALIZAR EL DOODLE ---
    function updateDoodleImage() {
        const doodleImg = document.getElementById('theme-doodle');
        if (!doodleImg) return; // Si la imagen no existe en esta página, no hace nada

        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        
        // Se asigna la URL correspondiente según el tema actual
        if (currentTheme === 'dark') {
            doodleImg.src = DOODLE_DARK;
        } else {
            doodleImg.src = DOODLE_LIGHT;
        }
    }

    // Ejecución inicial al cargar la página
    updateDoodleImage();

    // Uso de MutationObserver para vigilar el cambio de tema
    new MutationObserver(() => {
        updateDoodleImage();
        initParticles(); // Re-inicializa las partículas del fondo con los nuevos colores
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-bs-theme'] });
```

*¿Cómo funciona?* El `MutationObserver` es una API nativa del navegador que vigila los cambios en el DOM. Le indicamos que observe específicamente el atributo `data-bs-theme` de la etiqueta `<html>`. Cada vez que el usuario hace clic en el switch de sol/luna, el observador se dispara, llama a `updateDoodleImage()` y esta función lee el nuevo valor del tema para intercambiar la URL de la imagen.

> Código Bonito ;b
# Changelog: ./projects/07-instant-talent-outsourcing

## Contenido

- [Introducción](#introduccion)
- [Metadatos del HEAD](#metadatos-del-head)
- [Datos estructurados y SEO](#datos-estructurados-y-seo)
- [Encabezado y navegación móvil](#encabezado-y-navegacion-movil)
- [Cambios respecto a la landing básica](#cambios-respecto-a-la-landing-basica)
- [Animaciones y movimiento](#animaciones-y-movimiento)
- [Diseño responsive y dispositivos táctiles](#diseno-responsive-y-dispositivos-tactiles)
- [Formularios y seguimiento de interacciones](#formularios-y-seguimiento-de-interacciones)
- [Cómo evolucionó el proyecto](#como-evoluciono-el-proyecto)

---

## Introducción

Fecha de registro: 18 de diciembre de 2026.

Esta pieza correspondía a la sustentación final de una amistad del colegio, quien estudió en área administrativa y creó una empresa ficticia de recursos humanos para su proyecto formativo, asi que esta fue la base de desarrollar esta landing.

Para este registro tomo como referencia el commit indicado:

```text
3.1.7-1 - code: ./projects/07-instant-talent-outsourcing/ update index.html, main.js, style.css
```

El encargo original fue una landing solo frontend basada en diapositivas. La versión inicial debía presentar a la empresa con HTML, CSS y JavaScript, sin backend ni procesos reales de envío. Hoy reescribí la experiencia con una estructura más completa, una identidad visual más definida y comportamientos pensados para dispositivos móviles, teclado y preferencias de movimiento.

Lo que sí puedo comparar es lo que existe en ambos estados: la primera implementación ya tenía secciones corporativas, menú móvil, CTA, scroll suave y animaciones; la versión actual organiza el sitio como una experiencia única con datos estructurados, encabezado compacto, navegación activa, intersecciones observadas, validación del formulario y estados accesibles.

---

## Metadatos del HEAD

En el fragmento actual del `<head>` encontré estos elementos y los separé según su función real:

| Elemento o atributo | Uso en este fragmento |
| --- | --- |
| `<meta charset="utf-8">` | Define la codificación UTF-8 para que se presenten correctamente letras, tildes y símbolos usados en español. |
| `<meta name="viewport" content="width=device-width, initial-scale=1">` | Ajusta el ancho del documento al dispositivo y establece una escala inicial de 1. Es la base del diseño responsive. |
| `<meta name="description" content="...">` | Entrega un resumen visible de la página para navegadores y motores de búsqueda. |
| `<meta name="theme-color" content="#14151a">` | Sugiere al navegador móvil el color `#14151a` para elementos de la interfaz cuando sea compatible. |
| `<meta name="robots" content="index, follow, max-image-preview:large">` | Indica que los rastreadores pueden indexar la página y seguir sus enlaces, y permite imágenes grandes en vistas previas donde el rastreador las admita. |
| `<link rel="canonical" href=".../projects/07-instant-talent-outsourcing/">` | Declara la URL preferida para esta página dentro de GitHub Pages. |
| `<link rel="icon" type="image/png" href="./img/01-logo-instant-talent.png">` | Usa el logo local como favicon. |
| `preconnect` a Google Fonts | Permite anticipar la conexión con `fonts.googleapis.com` y `fonts.gstatic.com`. |
| `crossorigin` en la segunda conexión | Se usa en el preconnect a `fonts.gstatic.com` para indicar el contexto de origen cruzado. |
| `preload` del logo como imagen | Solicita anticipadamente `./img/01-logo-instant-talent.png` y marca prioridad alta para ayudar a que se muestre antes. |
| `<link href="https://fonts.googleapis.com/css2?...">` con `rel="stylesheet"` | Carga las familias DM Sans y Manrope desde Google Fonts. |
| `<link rel="stylesheet" href="./style.css">` | Conecta la hoja de estilos local del proyecto. |
| Metadatos Open Graph | `og:type`, `og:locale`, `og:site_name`, título, descripción, URL e imagen configuran la vista previa cuando la página se comparte en redes compatibles. |
| Metadatos Twitter | `twitter:card`, título, descripción y imagen configuran una tarjeta de Twitter o de plataformas compatibles. |
| `title` | Define el nombre mostrado en la pestaña del navegador y ayuda a describir la página en resultados o historial. |

El fragmento también tiene una pequeña configuración de JavaScript antes del dato estructurado:

```html
<script>
  document.documentElement.classList.replace("no-js", "js");
</script>
```

Con esta línea puedo activar las clases de revelado solo cuando JavaScript está disponible. Los elementos de la página siguen existiendo con contenido visible si ese script no se ejecuta.

---

## Datos estructurados y SEO

SEO significa optimización para motores de búsqueda. Aquí no busqué una fórmula única ni prometí posición o aparición automática. Usé metadatos descriptivos, contenido semántico, enlaces locales, una URL canónica y datos estructurados como referencias claras para quienes indexen o compartan la página.

Yo incorporé JSON-LD con `@context` apuntando a `https://schema.org` y `@type` como `Organization`. Ese bloque explica quién es la entidad, qué hace y dónde se ubica:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Instant Talent Outsourcing S.A.S",
  "description": "Empresa colombiana de gestión humana especializada en reclutamiento, capacitación y outsourcing operativo.",
  "url": "https://santiagoencodigo.github.io/bitacora/projects/07-instant-talent-outsourcing/",
  "logo": "./img/01-logo-instant-talent.png",
  "email": "hola@instanttalent.co",
  "telephone": "+57 601 555 0148",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bogotá",
    "addressRegion": "Bogotá D.C.",
    "addressCountry": "CO"
  },
  "sameAs": [
    "https://www.linkedin.com/company/instant-talent-outsourcing/",
    "https://www.instagram.com/instanttalent.co/"
  ]
}
```

En el fragmento real, `url` y `logo` usan URLs absolutas de GitHub Pages; en esta explicación resumí `logo` para facilitar la lectura.

Schema.org ofrece nombres y propiedades reconocibles. Cuando un buscador o otro sistema lee `Organization`, puede relacionar `name`, `description`, `email`, `telephone`, `address` y `sameAs` con una misma entidad. `address` usa `PostalAddress`, de modo que ciudad, región y país quedan identificados por propiedades más concretas.

Esto ayuda a interpretar la marca y sus datos de contacto, pero no garantiza ranking, aparición de resultados enriquecidos ni una mejor posición. Es una mejora semántica y puede ser útil; su aprovechamiento real depende del rastreo, la configuración del sitio y las reglas de cada plataforma.

---

## Encabezado y navegación móvil

El encabezado real usa `.site-header` con posición sticky:

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  height: var(--header-height);
  background: rgba(20, 21, 26, 0.76);
  -webkit-backdrop-filter: blur(18px);
  backdrop-filter: blur(18px);
}
```

También tiene `.site-header.is-compact`, que se agrega con JavaScript después de 24 píxeles de desplazamiento:

```css
.site-header.is-compact {
  height: 4.4rem;
  border-color: var(--color-border);
  background: rgba(20, 21, 26, 0.92);
}
```

En escritorio, el bloque `.site-nav` se muestra desde `768 px` y el botón móvil se oculta:

```css
@media (min-width: 768px) {
  .site-nav {
    display: block;
  }

  .menu-toggle,
  .mobile-nav {
    display: none !important;
  }
}
```

En móvil, `.menu-toggle` controla un menú fijo con atributo `hidden` y utiliza `aria-expanded`:

```html
<button
  class="menu-toggle"
  type="button"
  aria-label="Abrir menú de navegación"
  aria-expanded="false"
  aria-controls="mobile-navigation"
  data-menu-toggle>
```

Yo implementé `setMenuOpen(isOpen, returnFocus = false)` para sincronizar el estado. Al abrir, cambia `aria-expanded`, quita `hidden`, añade `menu-open` al cuerpo y mueve el foco al primer enlace. Al cerrar, restaura el overflow anterior y, si corresponde, devuelve el foco al botón.

La navegación móvil también:

- responde a Escape y devuelve el foco al botón;
- limita Tab al primer y último enlace mientras el menú está abierto;
- se cierra al pulsar un enlace;
- se cierra al pulsar fuera del menú;
- se cierra al pasar al breakpoint de escritorio.

En la versión anterior ya existía un menú hamburguesa y cierre con Escape. Ahora lo integré con un bloque móvil fijo, foco inicial y trampa básica de Tab, además de cerrar el bloqueo de scroll al restaurar el estado previo.

---

## Cambios respecto a la landing básica

La primera versión fue una landing más cercana a varias secciones independientes: `talento`, `servicios`, propósito, valores, objetivos, políticas, estrategias, equipo, proceso y compromiso. Tenía más de un `h1`, varios estilos duplicados y bloques de contenido que se repetían visualmente.

Yo reorganicé el sitio como una página de servicio y marca más coherente. Estas son las diferencias que sí aparecen en el código actual:

- definí una única jerarquía con un `h1`, secciones etiquetadas por `aria-labelledby` y un `<main>` principal;
- cambié la navegación por enlaces a diez secciones de nombre estable: inicio, nosotros, servicios, valores, objetivos, políticas, estrategias, proceso, equipo y contacto;
- sustituí partes de la presentación fragmentada por tarjetas, declaraciones, objetivos medibles y un timeline de cinco pasos;
- incorporé metadatos sociales, datos JSON-LD y rutas relativas a dos imágenes locales;
- añadí un formulario con campos nativos y un estado accesible de respuesta simulada;
- reemplacé animaciones repetitivas por revelados controlados por una sola observación de intersección;
- unifiqué espacios, radios, sombras, colores y tipografía en variables de `:root`;
- di al header, al progreso de lectura y al menú estados que se sincronizan con el desplazamiento.

La página conserva el tono empresarial, pero ya no parece una colección de piezas aisladas. La principal mejora fue pasar de “mostrar información” a “guiar una lectura” con jerarquía, navegación activa y llamados a la acción consistentes.

---

## Animaciones y movimiento

Los revelados se activan con atributos `data-reveal` y una clase `.is-visible`:

```css
.js [data-reveal="fade-up"] {
  transform: translateY(1.15rem);
}

.js [data-reveal].is-visible {
  transform: none;
  filter: none;
  opacity: 1;
}
```

En JavaScript observé esos elementos con `IntersectionObserver` y dejé de volver a observar cada uno después de revelarlo:

```js
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.14, rootMargin: "0px 0px -36px 0px" });

revealItems.forEach((item) => revealObserver.observe(item));
```

El CSS también incluye variantes `fade-left`, `fade-right`, `zoom-in` y `blur-in`. Los grupos de tarjetas reciben retrasos pequeños por `nth-child`, y el hero tiene máscaras, órbitas y resplandor controlados por transformaciones y opacidad.

La barra de progreso se actualiza con `requestAnimationFrame`:

```js
function requestScrollUpdate() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollUI);
}
```

Esta implementación evita ejecutar el cálculo completo de progreso directamente en cada evento de scroll. En escritorio, el parallax solo se activa si el ancho supera `1024 px`, el puntero es fino y el usuario no pidió movimiento reducido.

Además, el código cuenta los objetivos al entrar en pantalla. Cada contador empieza desde cero y llega al valor indicado por `data-count` con una animación breve. La lógica se ejecuta una sola vez por elemento.

---

## Diseño responsive y dispositivos táctiles

Yo organicé el CSS mobile-first y agrupé los cambios en `480 px`, `768 px`, `1024 px` y `1280 px`. El contenedor llega a `75rem`, aproximadamente `1200 px`, y usa `clamp()` en tipografía y espacios.

Los breakpoints concretos hacen lo siguiente:

- `480 px`: las acciones del hero pasan a fila, el formulario separa campos y el footer cambia su cuadrícula;
- `768 px`: aparece la navegación horizontal, se oculta el menú móvil y varias secciones pasan a dos columnas;
- `1024 px`: crecen las proporciones del hero, tarjetas y bloques editoriales;
- `1280 px`: se amplía el header y el espaciado vertical y se ajustan el título y las ilustraciones.

Los ejemplos reales incluyen cuadrículas de servicios y equipo con `repeat(auto-fit, minmax(min(100%, 16.25rem), 1fr))`, y el proceso cambia a cinco columnas desde `768 px`.

También desactivé efectos pesados en pantallas táctiles:

```css
@media (hover: none), (pointer: coarse) {
  .service-card:hover,
  .team-card:hover,
  .process-step:hover {
    transform: none;
  }

  .hero-art__orbit--outer {
    animation: none;
  }
}
```

Para movimiento reducido, el CSS elimina duraciones esenciales y pone los elementos revelados en su estado final:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

JavaScript consulta el mismo criterio y muestra el contenido revelado inmediatamente si el usuario pidió movimiento reducido.

---

## Formularios y seguimiento de interacciones

El formulario actual está dentro de `#contacto` y tiene nombre, empresa, correo, servicio, mensaje y consentimiento. Los campos usan atributos nativos como `required`, `minlength`, `type="email"`, `autocomplete` y un `<select>` requerido.

En el envío, yo preventuve la navegación real y pedí validación antes de mostrar el estado:

```js
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  formStatus.textContent =
    "Solicitud validada. Esta demostración no envía ni almacena tus datos.";
});
```

De este modo, el usuario recibe un mensaje accesible en un elemento `role="status"` con `aria-live="polite"`. La página no transmite ni almacena datos. Los registros que probé corresponden a una simulación local y muestran el servicio seleccionado en consola.

Los elementos con `data-cta` también registran un evento:

```js
document.querySelectorAll("[data-cta]").forEach((cta) => {
  cta.addEventListener("click", () => {
    console.log("[Instant Talent · CTA]", {
      accion: cta.dataset.cta,
      fecha: new Date().toISOString()
    });
  });
});
```

El seguimiento no usa una plataforma externa. Solo genera `console.log` y deja identificado el identificador del CTA.

La navegación activa se calcula observando las secciones con `IntersectionObserver` y añade `aria-current="location"` al enlace visible principal. El progreso superior usa el alto desplazable, el botón volver arriba aparece después de `560 px` y el año del footer se reemplaza con el año actual.

---

## Cómo evolucionó el proyecto

Yo aprendí desarrollo web durante aproximadamente un año entre la primera versión y esta reescritura. La comparación no es solo visual: ahora uso una estructura más organizada, separo mejor presentación y comportamiento y diseño pensando en navegación, estados, lectura y dispositivos desde el principio.

La primera implementación tomó alrededor de siete horas de trabajo. En esta revisión yo pude llegar a una experiencia mucho más completa en no más de 30 minutos. Entiendo esa diferencia como resultado del estudio acumulado y también del cambio en las herramientas disponibles. Las herramientas de inteligencia artificial pueden reducir el tiempo de escritura, búsqueda y repetición, pero todavía necesito revisar el código real, contrastar el resultado y decidir qué contenido es correcto.

Mi reflexión es que la IA no reemplaza el aprendizaje. Me ayuda a avanzar más rápido sobre fundamentos que ya practiqué: semántica, CSS, JavaScript, accesibilidad y organización de archivos. La primera experiencia me obligó a resolver cada pieza con una base menor; la actual me permitió concentrarme en consistencia, contraste visual y detalles de interacción.

Conservaré este changelog como registro del trabajo que hice, de lo que demostró el historial anterior y de la diferencia visible entre una landing inicial y la versión actual.

Gracias por leer.

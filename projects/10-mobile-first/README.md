# Responsive Design: Maquetación Mobile First

Este documento recopila mi experiencia construyendo una **landing page mobile first** con HTML y CSS puro. Aprendí a usar **Figma** para analizar wireframes, a aplicar **media queries** para adaptar el diseño a distintas pantallas, a estructurar un proyecto con **variables CSS**, y a evaluar la calidad del resultado con **Lighthouse**. El proyecto final fue **Batatabit**, una landing page de criptomonedas construida desde el móvil hacia arriba.

---

## Tabla de Contenido

- [¿Qué es Responsive Design y Mobile First?](#qué-es-responsive-design-y-mobile-first)
- [Estrategias de Mobile First](#estrategias-de-mobile-first)
- [Arquitectura Web](#arquitectura-web)
- [Assets del Proyecto](#assets-del-proyecto)
- [Integración de Fuentes con Google Fonts](#integración-de-fuentes-con-google-fonts)
- [Estilos Base y Variables CSS](#estilos-base-y-variables-css)
- [Header](#header)
- [Sección de Intercambios](#sección-de-intercambios)
- [Sección de Beneficios](#sección-de-beneficios)
- [Sección Comodín](#sección-comodín)
- [Sección de Planes](#sección-de-planes)
- [Footer](#footer)
- [Media Queries](#media-queries)
- [Auditoría con Lighthouse](#auditoría-con-lighthouse)
- [Recursos](#recursos)

---

## ¿Qué es Responsive Design y Mobile First?

Más del 50% del tráfico en Internet se realiza desde dispositivos móviles. Esto cambió por completo la forma de pensar cualquier proyecto web. **Responsive design** es la capacidad de un sitio para adaptarse a cualquier vista del usuario, y **mobile first** es el enfoque de maquetación que parte desde la pantalla más pequeña y escala hacia las más grandes.

**Conceptos clave:**

- **Wireframe**: esquema visual básico donde se define la estructura antes de aplicar estilos.
- **Breakpoints**: puntos de quiebre donde el diseño cambia de comportamiento según el ancho de pantalla.
- **Media queries**: reglas condicionales en CSS que aplican estilos según el rango de tamaño.
- **Lighthouse**: herramienta open source para evaluar rendimiento, accesibilidad y buenas prácticas.

**Ventajas del enfoque mobile first:**

- Prioriza el contenido esencial para el usuario.
- Mejora el rendimiento en conexiones limitadas.
- Garantiza compatibilidad con la mayoría del tráfico web.
- Facilita la escalabilidad hacia pantallas más grandes.

---

## Estrategias de Mobile First

Este estándar entrega valor a tres actores clave:

| Actor | Beneficio |
| :--- | :--- |
| **Desarrolladores** | Escalar de móvil a desktop es más sencillo que al revés. Se añaden elementos en lugar de eliminarlos. |
| **Usuarios** | Diseño más simple, accesible y con mejor rendimiento en dispositivos de gama baja. |
| **Negocios** | Mejor posicionamiento en buscadores. Google prioriza sitios optimizados para móviles desde 2018. |

**Evolución histórica:** Primero se diseñó para escritorio, luego se adaptó a móviles, y finalmente se empezó a diseñar desde móvil hacia arriba. Algunos servicios hoy son **mobile-only** (apps financieras, entregas a domicilio).

---

## Arquitectura Web

La arquitectura web es la forma en que las páginas están estructuradas y enlazadas de forma lógica. La estructura base de nuestro `index.html` quedó así:

```html
<body>
  <header></header>
  <main>
    <section></section>
    <section></section>
    <section></section>
    <section></section>
  </main>
  <footer></footer>
</body>
```

**Tips:**

- El archivo `index.html` es el primero que lee el navegador.
- Organiza los archivos en carpetas: `css/`, `assets/img/`, `assets/icons/`.
- Usa **Emmet** para escribir la estructura base: `header^main>section*4^footer`.

---

## Assets del Proyecto

Los **assets** son todos los recursos estáticos: imágenes, íconos, fuentes, documentos.

**Cómo descargarlos desde Figma:**

1. Haz clic sobre el recurso.
2. Ve a la pestaña **Exportar**.
3. Elige el formato (`.svg` para íconos, `.png` o `.jpg` para imágenes).
4. Verifica la vista previa y exporta.

**Organización de carpetas:**

```
assets/
  img/     → imágenes del proyecto
  icons/   → íconos en SVG
```

**Recomendación:** renombra los archivos sin espacios para evitar conflictos con el navegador.

---

## Integración de Fuentes con Google Fonts

Como buena práctica, un proyecto no debe tener más de **dos fuentes tipográficas**.

**Cómo identificarlas en Figma:**

1. Haz clic sobre el texto.
2. En el panel derecho, pestaña **Inspeccionar**, verás tipo, tamaño y grosor.

**Cómo embederlas desde Google Fonts:**

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Inter:wght@300;500&display=swap" rel="stylesheet">
```

El atributo `rel="preconnect"` le indica al navegador que establezca la conexión al dominio por adelantado, mejorando el performance.

---

## Estilos Base y Variables CSS

**Orden recomendado para escribir CSS:**

1. Posicionamiento (`static`, `absolute`, `relative`, `fixed`).
2. Modelo de caja (`margin`, `border`, `padding`, `content`).
3. Tipografía.
4. Estilos visuales (`box-shadow`, `border-radius`, `gradient`).
5. Misceláneos.

**Variables CSS del proyecto:**

```css
:root {
  --bitcoin-orange: #f7931a;
  --soft-orange: #ffe9d5;
  --secondary-blue: #1a9af7;
  --soft-blue: #e7f5ff;
  --warm-black: #282623;
  --black: #201e1c;
  --grey: #bababa;
  --off-white: #faf8f7;
  --just-white: #fff;
}
```

**Reset y base:**

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 62.5%; /* 1rem = 10px */
  font-family: "DM Sans", sans-serif;
}
```

---

## Header

**Estructura HTML:**

```html
<header>
  <img src="./assets/img/logo.svg" alt="Logo de Batatabit" />
  <div class="header--title-container">
    <h1>La próxima revolución en el intercambio de criptomonedas.</h1>
    <p>Batatabit te ayuda a navegar entre los diferentes precios y tendencias.</p>
    <a href="#plans" class="header--button">Conoce Nuestros Planes <span></span></a>
  </div>
</header>
```

**Estilos principales:**

```css
header {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  min-width: 320px;
  height: 334px;
  text-align: center;
  background: linear-gradient(208.83deg, var(--black) 16.69%, var(--bitcoin-orange) 100%);
}

.header--title-container {
  width: 90%;
  min-width: 288px;
  max-width: 900px;
  margin-top: 50px;
  text-align: center;
  align-self: center;
}
```

**Botón flotante** (posicionado entre el header y la siguiente sección):

```css
.header--title-container .header--button {
  position: absolute;
  left: calc(50% - 118px);
  top: 270px;
  display: block;
  margin-top: 35px;
  padding: 15px;
  width: 229px;
  height: 48px;
  background: var(--off-white);
  box-shadow: 0px 4px 8px rgba(89, 73, 30, 0.16);
  border: none;
  border-radius: 4px;
  font-size: 1.4rem;
  font-weight: bold;
  text-decoration: none;
  color: var(--black);
}
```

---

## Sección de Intercambios

**Estructura HTML con dos tablas (monedas y comisiones):**

```html
<section class="main-exchange-container">
  <div class="backgroundImg"></div>
  <div class="main-exchange-container--title">
    <h2>Visibilizamos todas las tasas de cambio.</h2>
    <p>Traemos información en tiempo real de las casas de cambio...</p>
  </div>
  <div class="main-tables-container">
    <div class="main-currency-table">
      <p class="currency-table--title">Monedas</p>
      <div class="currency-table--container">
        <table>
          <tr>
            <td class="table__top-left">Bitcoin</td>
            <td class="table__top-right table__right">$1.96 <span class="down"></span></td>
          </tr>
          <tr>
            <td>Ethereum</td>
            <td class="table__right">$0.07 <span class="up"></span></td>
          </tr>
        </table>
      </div>
      <div class="currency-table--date">
        <p><b>Actualizado:</b> 19 Julio 23:45</p>
      </div>
    </div>
  </div>
</section>
```

**Estilos de tabla con esquinas redondeadas:**

```css
.currency-table--container .table__top-left {
  border-radius: 15px 0 0 0;
}
.currency-table--container .table__top-right {
  border-radius: 0 15px 0 0;
}
.currency-table--container .table__bottom-left {
  border-radius: 0 0 0 15px;
}
.currency-table--container .table__bottom-right {
  border-radius: 0 0 15px 0;
}
```

**Íconos de tendencia como background-image:**

```css
.currency-table--container .up {
  display: inline-block;
  width: 15px;
  height: 15px;
  margin-left: 10px;
  background-image: url("../assets/icons/trending-up.svg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
```

---

## Sección de Beneficios

**Estructura HTML con tarjetas:**

```html
<section class="main-product-detail">
  <span class="product-detail--batata-logo"></span>
  <div class="product-detail--title">
    <h2>Creamos un producto sin comparación.</h2>
    <p>Confiable y diseñado para su uso diario.</p>
  </div>
  <div class="product-cards--container">
    <article class="product-detail--card">
      <span class="clock"></span>
      <p class="product--card_title">Tiempo real</p>
      <p class="product--card_body">Nuestra API toma información minuto a minuto...</p>
    </article>
  </div>
</section>
```

**Estilos de tarjeta:**

```css
.product-detail--card {
  width: 90%;
  min-width: 288px;
  max-width: 400px;
  height: 152px;
  margin: 15px auto;
  padding: 15px;
  background-color: var(--warm-black);
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.16);
  border-radius: 4px;
}
```

**Logo flotante con `position: absolute`:**

```css
.product-detail--batata-logo {
  position: absolute;
  width: 40.57px;
  height: 24.01px;
  left: calc(50% - 20px);
  top: -10px;
  background-image: url("../assets/icons/batata.svg");
}
```

**Solución al overflow:** se define `min-height` en lugar de `height` fijo para que las tarjetas crezcan según el contenido.

---

## Sección Comodín

**Estructura minimalista:** solo un título y una imagen de fondo.

```html
<section class="bitcoin-img-container">
  <h2>Conócelo hoy.</h2>
</section>
```

**Estilos:**

```css
.bitcoin-img-container {
  width: 100%;
  min-width: 320px;
  height: 50vh;
  background-image: url("../assets/img/bitcoinbaby2x.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  text-align: center;
}
```

---

## Sección de Planes

**Estructura HTML:**

```html
<section id="plans" class="main-plans-container">
  <h2>Escoge el plan que mejor se ajuste a ti.</h2>
  <p>Cualquier plan te da acceso completo a nuestra plataforma.</p>
  <div class="plans-container--slider">
    <div class="plans-container--card">
      <p class="recommended">Recomendado</p>
      <div class="plan-card">
        <h3 class="plan-card--title">Pago Anual</h3>
        <p class="plan-card--price"><span>$</span> 99</p>
        <p class="plan-card--saving">*Ahorras $129 comparado el plan mensual.</p>
        <button class="plan-card--ca">Escoger este <span></span></button>
      </div>
    </div>
  </div>
</section>
```

**Scroll horizontal con `scroll-snap`:**

```css
.plans-container--slider {
  display: flex;
  height: 316px;
  overflow-x: scroll;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
}

.plans-container--card {
  position: relative;
  scroll-snap-align: center;
  width: 70%;
  min-width: 230px;
  max-width: 300px;
  height: 250px;
  margin: 50px 30px 0;
  background-color: var(--just-white);
  border-radius: 15px;
  box-shadow: 0px 4px 8px rgba(89, 73, 30, 0.16);
}
```

**Etiqueta "Recomendado" flotante:**

```css
.plans-container--card .recommended {
  position: absolute;
  width: 120px;
  height: 31px;
  left: calc(50% - 60px);
  top: -15px;
  padding: 6px;
  background-color: var(--bitcoin-orange);
  border-radius: 8px;
  color: var(--just-white);
}
```

**Botón del plan con fuente heredada explícita:** los `<button>` no heredan la tipografía del documento, hay que declararla.

---

## Footer

**Estructura HTML con dos secciones:**

```html
<footer>
  <section class="left">
    <ul>
      <li><a href="">Linkedin</a></li>
      <li><a href="">Crunchbase</a></li>
      <li><a href="">Hackernews</a></li>
    </ul>
  </section>
  <section class="right">
    <img src="./assets/img/logo-footer.svg" alt="Logo Batatabit 2020" />
  </section>
</footer>
```

**Estilos:**

```css
footer {
  display: flex;
  width: 100%;
  height: 150px;
  background-color: var(--bitcoin-orange);
}
footer section {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50%;
}
```

---

## Media Queries

Se cargan los estilos de desktop condicionalmente desde el HTML, así el navegador solo descarga lo que necesita:

```html
<link rel="stylesheet" href="./css/style.css" />
<link rel="stylesheet" href="./css/tablet.css" media="(min-width: 1024px)" />
```

**Archivo `tablet.css`:**

```css
.main-tables-container {
  display: flex;
  width: 1000px;
  margin: 0 auto;
}

.product-cards--container {
  display: flex;
  flex-wrap: wrap;
  width: 1000px;
  margin: 0 auto;
}

.plans-container--slider {
  justify-content: center;
}
```

Solo se sobreescriben las reglas que cambian respecto al móvil. Esto es la ventaja de mobile first: el CSS base se mantiene y se añaden ajustes mínimos.

---

## Auditoría con Lighthouse

Lighthouse viene integrado en las DevTools de Chrome. Se accede desde clic derecho → **Inspeccionar** → pestaña **Lighthouse** → **Generar reporte**.

**Qué evalúa:**

| Categoría | Qué mide |
| :--- | :--- |
| **Performance** | Velocidad de carga. Por encima del 90% es un buen resultado. |
| **Accessibility** | Contraste de colores, etiquetas `alt`, semántica. |
| **Best Practices** | Buenas prácticas generales del desarrollo web. |
| **SEO** | Optimización para motores de búsqueda. |

**Recomendaciones típicas:**

- Comprimir imágenes pesadas.
- Servir diferentes tamaños de imagen según el dispositivo.
- Ajustar contrastes para accesibilidad.

---

## Recursos

- [Figma](https://www.figma.com/) — herramienta de diseño y prototipado.
- [Google Fonts](https://fonts.google.com/) — fuentes tipográficas gratuitas.
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) — auditoría de rendimiento y accesibilidad.
- [Can I Use](https://caniuse.com/) — compatibilidad de propiedades CSS en navegadores.
- [Emmet](https://emmet.io/) — abreviaciones para escribir HTML y CSS rápido.

---

> Gracias por leer.
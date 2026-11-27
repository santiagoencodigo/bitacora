<div style="text-align:center;"><h1 id="main-title">Bitácora de Desarrollo Web</h1></div>

**Acceso directo:**  
[Página principal del proyecto](https://santiagoencodigo.github.io/bitacora/)  
[Mapa neuronal interactivo](https://santiagoencodigo.github.io/bitacora/sitemap.html)

<img src="./assets/img/proyectos/01-indexhtmlview.png" alt="Vista del index.html" loading="lazy" width="800">

---

## Resumen

Este repositorio documenta y aplica mi proceso de aprendizaje en desarrollo web profesional.  
A modo de bitácora, contiene apuntes estructurados, proyectos prácticos y una red de conocimiento que conecta cada concepto con su implementación real.  
El objetivo es consolidar fundamentos sólidos en HTML, CSS, JavaScript, control de versiones, terminal y buenas prácticas de ingeniería de software, y crear una base reutilizable para proyectos futuros.

---

## Red de Conocimiento

Una de las piezas centrales de este repositorio es el [mapa neuronal](https://santiagoencodigo.github.io/bitacora/sitemap.html), una visualización en grafo inspirada en la estética de Obsidian.  
Construido con D3.js y partículas animadas, este mapa conecta todos los proyectos, documentación y recursos del repositorio, mostrando las relaciones temáticas y secuenciales entre los distintos módulos.

**Interacciones disponibles:**
- Pasar el cursor sobre un nodo para ver una tarjeta con descripción y enlaces.
- Hacer clic para abrir el proyecto o la documentación correspondiente.
- Arrastrar nodos para reorganizar la red.
- Usar la rueda del ratón para hacer zoom.
- Botón "Centrar vista" para restaurar la posición inicial.

<img src="./assets/img/proyectos/02-sitemap.png" alt="Mapa neuronal" loading="lazy" width="800">

---

## Estructura del repositorio

```
bitacora/
├── assets/               # Recursos estáticos (imágenes, CSS, JS, PDF, media)
│   ├── css/              # Estilos (style.css, sitemap.css)
│   ├── img/              # Imágenes organizadas por categoría
│   │   ├── animeshop/    # Capturas de AnimeShop
│   │   ├── icons/        # Iconos, logos y foto de perfil
│   │   ├── instant-talent/ # Capturas de Instant Talent
│   │   └── proyectos/    # Capturas de todos los proyectos y documentación
│   ├── js/               # main.js (lógica del mapa neuronal)
│   ├── media/            # Audio y vídeo
│   └── pdf/              # CV y próximamente otros documentos descargables
├── projects/             # Proyectos prácticos (cada uno con su propio HTML/CSS/JS y README)
│   ├── 01-la-web-e-internet/
│   ├── 02-fundamentos-html/
│   ├── 03-google-clone/
│   ├── 04-portfolio/
│   ├── 05-computadores-e-informatica/
│   ├── 06-fundamentos-ingenieria-software/
│   ├── 07-instant-talent-outsourcing/
│   ├── 08-terminal-y-linea-de-comandos/
│   ├── 09-git-y-github/
│   ├── 10-mobile-first/
│   ├── 11-animeshop/
│   ├── 12-okini/
│   ├── 13-programacion-basica/
│   └── 14-fundamentos-js/
├── index.html            # Página principal (portafolio y lista de proyectos)
├── sitemap.html          # Mapa neuronal interactivo (grafo de conocimiento)
└── README.md             # Este archivo
```

---

## Tecnologías y herramientas

- **HTML5** y **CSS3** (Flexbox, Grid, variables CSS, metodología BEM)
- **JavaScript** (Vanilla, manipulación del DOM, eventos)
- **Bootstrap 5** (utilidades y componentes en proyectos frontend)
- **D3.js** (visualización del grafo de conocimiento)
- **Particles.js** (fondo animado en la página principal y en el mapa)
- **Git** y **GitHub** (control de versiones y despliegue)
- **Terminal (BASH)** (comandos básicos y flujo de trabajo)
- **Google Fonts** (tipografía Inter)

---

## Instalación y uso local

Para ejecutar este proyecto en tu entorno local:

1. Clona el repositorio:
   ```bash
   git clone https://github.com/santiagoencodigo/bitacora.git
   ```
2. Navega a la carpeta del proyecto:
   ```bash
   cd bitacora
   ```
3. Abre el archivo `index.html` en tu navegador preferido (no se necesita servidor adicional, ya que es estático).

También puedes explorar el mapa neuronal abriendo `sitemap.html` directamente.

---

## Tabla de contenidos

- [01. Historia y funcionamiento de Internet](#01-historia-y-funcionamiento-de-internet)
- [02. HyperText Markup Language (HTML)](#02-hypertext-markup-language-html)
- [03. HTML y CSS práctico: Clon de Google](#03-html-y-css-practico-clon-de-google)
- [04. Fundamentos de CSS](#04-fundamentos-de-css)
- [05. Computadores e informática básica](#05-computadores-e-informatica-basica)
- [06. Fundamentos de ingeniería de software](#06-fundamentos-de-ingenieria-de-software)
- [07. Frontend: Instant Talent Outsourcing](#07-frontend-instant-talent-outsourcing)
- [08. Terminal y línea de comandos](#08-terminal-y-linea-de-comandos)
- [09. Control de versiones con Git y GitHub](#09-control-de-versiones-con-git-y-github)
- [10. Mobile First](#10-mobile-first)
- [11. Frontend: AnimeShop](#11-frontend-animeshop)
- [12. Frontend: Okini](#12-frontend-okini)
- [13. Programación básica (Mokepon y PPT)](#13-programacion-basica-mokepon-y-ppt)
- [14. Fundamentos de JavaScript](#14-fundamentos-de-javascript)

---

## Módulos de aprendizaje

### 01. Historia y funcionamiento de Internet

- [Documentación](https://github.com/santiagoencodigo/bitacora/blob/main/projects/01-la-web-e-internet/README.md)

Apuntes sobre bits, bytes, código máquina, ASCII, RGB, Unicode, ARPANET, protocolos HTTP/HTTPS, navegadores, W3C y evolución de la World Wide Web.

<img src="./assets/img/proyectos/docs-01-fundamentos-web.png" alt="Apuntes de historia y funcionamiento de Internet" loading="lazy" width="600">

---

### 02. HyperText Markup Language (HTML)

- [Documentación](https://github.com/santiagoencodigo/bitacora/blob/main/projects/02-fundamentos-html/README.md)
- [Proyecto en vivo](https://santiagoencodigo.github.io/bitacora/projects/02-fundamentos-html/index.html)

Apuntes sobre HTML semántico, accesibilidad, SEO y buenas prácticas de estructuración.

<img src="./assets/img/proyectos/03-fundamentos-html.png" alt="Fundamentos HTML" loading="lazy" width="600">

---

### 03. HTML y CSS práctico: Clon de Google

- [Documentación](https://github.com/santiagoencodigo/bitacora/blob/main/projects/03-google-clone/README.md)
- [Proyecto en vivo](https://santiagoencodigo.github.io/bitacora/projects/03-google-clone/index.html)

Clon de la página principal de Google desarrollado con HTML5 y CSS3.  
Práctica de estructura semántica, Flexbox, Grid, metodología BEM y uso de DevTools.

<img src="./assets/img/proyectos/04-google-clone.png" alt="Clon de Google" loading="lazy" width="600">

---

### 04. Fundamentos de CSS

- [Documentación](https://github.com/santiagoencodigo/bitacora/blob/main/projects/04-portfolio/README.md)
- [Proyecto en vivo](https://santiagoencodigo.github.io/bitacora/projects/04-portfolio/index.html)

Exploración de tipografía, colores, layouts responsivos, animaciones y efectos visuales para construir interfaces atractivas y funcionales.

<img src="./assets/img/proyectos/05-portafolio.png" alt="Portfolio CSS" loading="lazy" width="600">

---

### 05. Computadores e informática básica

- [Documentación](https://github.com/santiagoencodigo/bitacora/blob/main/projects/05-computadores-e-informatica/README.md)

Conceptos básicos de computación: funcionamiento de una computadora, instalación de software, navegación segura, gestión de archivos y ciberseguridad esencial.

<img src="./assets/img/proyectos/docs-02-computadores-e-informatica-basica.png" alt="Apuntes computadores e informática básica" loading="lazy" width="600">

---

### 06. Fundamentos de ingeniería de software

- [Documentación](https://github.com/santiagoencodigo/bitacora/blob/main/projects/06-fundamentos-ingenieria-software/README.md)

Recopilación de conceptos clave: bits, bytes, internet, chips, IA, sistemas y arquitectura de software.

<img src="./assets/img/proyectos/docs-03-fundamentos-de-ingenieria-de-software.png" alt="Fundamentos de ingeniería de software" loading="lazy" width="600">

---

### 07. Frontend: Instant Talent Outsourcing

- [Repositorio](https://github.com/santiagoencodigo/bitacora/blob/main/projects/07-instant-talent-outsourcing/README.md)
- [Demo en vivo](https://santiagoencodigo.github.io/bitacora/projects/07-instant-talent-outsourcing/index.html)

Sitio corporativo para una empresa ficticia de outsourcing y gestión del talento humano.  
Desarrollado con HTML semántico, CSS (Grid, Flexbox, variables) y JavaScript Vanilla.  
Incluye menú hamburguesa, efectos parallax, animaciones y secciones completas (servicios, valores, políticas, equipo directivo). Totalmente responsive.

<img src="./assets/img/instant-talent/01-header.png" alt="Header de Instant Talent" loading="lazy" width="600">
<img src="./assets/img/instant-talent/02-mision-y-vision.png" alt="Misión y visión" loading="lazy" width="600">
<img src="./assets/img/instant-talent/03-valores-corporativos.png" alt="Valores corporativos" loading="lazy" width="600">

---

### 08. Terminal y línea de comandos

- [Documentación](https://github.com/santiagoencodigo/bitacora/blob/main/projects/08-terminal-y-linea-de-comandos/README.md)

Uso de la terminal (BASH) para navegación, manipulación de archivos, permisos, procesos, grep, curl y personalización del shell.

*Estado: en proceso.*

<img src="./assets/img/proyectos/docs-04-terminal-y-linea-de-comandos.png" alt="Apuntes terminal" loading="lazy" width="600">

---

### 09. Control de versiones con Git y GitHub

- [Documentación](https://github.com/santiagoencodigo/bitacora/tree/main/projects/09-git-y-github)

Apuntes sobre el uso de Git y GitHub para el control de versiones y la colaboración en proyectos.

<img src="./assets/img/proyectos/docs-06-git-y-github.png" alt="Git y GitHub" loading="lazy" width="600">

---

### 10. Mobile First

- [Documentación](https://github.com/santiagoencodigo/bitacora/blob/main/projects/10-mobile-first/README.md)
- [Proyecto en vivo](https://santiagoencodigo.github.io/bitacora/projects/10-mobile-first/index.html)

Desarrollo web enfocado en priorizar la experiencia en dispositivos móviles antes de escalar a pantallas más grandes, aplicando CSS moderno y buenas prácticas de diseño responsivo.

<img src="./assets/img/proyectos/05-portafolio.png" alt="Mobile First" loading="lazy" width="600">

---

### 11. Frontend: AnimeShop

- [Repositorio](https://github.com/santiagoencodigo/bitacora/blob/main/projects/11-animeshop/README.md)
- [Demo en vivo](https://santiagoencodigo.github.io/bitacora/projects/11-animeshop/index.html)

Landing page temática de anime (One Piece y Naruto) con HTML semántico, CSS moderno, Bootstrap 5 y JavaScript Vanilla.  
Incluye hero animado, catálogo dinámico, carruseles, filtros y carrito de compras funcional.

<img src="./assets/img/animeshop/01-hero.png" alt="Hero de AnimeShop" loading="lazy" width="600">
<img src="./assets/img/animeshop/02-productos-destacados.png" alt="Productos destacados" loading="lazy" width="600">
<img src="./assets/img/animeshop/03-newsletter.png" alt="Newsletter" loading="lazy" width="600">

---

### 12. Frontend: Okini

- [Repositorio](https://github.com/santiagoencodigo/bitacora/blob/main/projects/12-okini/README.md)
- [Demo en vivo](https://santiagoencodigo.github.io/bitacora/projects/12-okini/index.html)

Landing page para una cafetería de especialidad con temática japonesa. Incluye sistema de reservas con contador de tazas, validación de reglas de negocio, precios en COP/USD, modales interactivos, animaciones con AOS, fondos de partículas y mapa de Google.

<img src="./assets/img/proyectos/08-okini.png" alt="Okini" loading="lazy" width="600">

---

### 13. Programación básica (Mokepon y PPT)

- [Documentación](https://github.com/santiagoencodigo/bitacora/tree/main/projects/13-programacion-basica)
- [Proyecto Mokepon](https://santiagoencodigo.github.io/bitacora/projects/13-programacion-basica/mokepon/mokepon.html)
- [Proyecto Piedra, Papel o Tijera](https://santiagoencodigo.github.io/bitacora/projects/13-programacion-basica/piedra-papel-o-tijera/piedra-papel-o-tijera.html)

Videojuego estilo piedra-papel-tijera con temática de mascotas (Mokepon) y el clásico juego (PPT). Desarrollados con JavaScript, HTML y CSS para consolidar lógica de programación, manipulación del DOM y eventos.

<img src="./assets/img/proyectos/07-mokepon.png" alt="Código de Mokepon" loading="lazy" width="600">

*Estado: en proceso de mejora continua.*

---

### 14. Fundamentos de JavaScript

- [Documentación](https://github.com/santiagoencodigo/bitacora/blob/main/projects/14-fundamentos-js/README.md)
- [Proyecto en vivo](https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html)

Estudio de los conceptos fundamentales de JavaScript y su aplicación práctica dentro del desarrollo web.

<img src="./assets/img/proyectos/docs-05-fundamentos-js.png" alt="Fundamentos JS" loading="lazy" width="600">

---

> Este repositorio se encuentra en desarrollo activo.

## Contribuciones y contacto

Este es un proyecto personal de aprendizaje, pero las sugerencias y comentarios son bienvenidos.  
Puedes abrir un issue en el repositorio o contactarme a través de:

- [GitHub](https://github.com/santiagoencodigo)
- [LinkedIn](https://www.linkedin.com/in/santiago-muñeton-hernandez/)

---

<p align="center">Hecho por Santiago Muñeton · <a href="https://santiagoencodigo.github.io/bitacora/">Visita la web</a></p>

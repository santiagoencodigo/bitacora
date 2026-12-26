// data.js
class Proyecto {
    constructor(title, url, keywords, category, icon, image, description, aliases = []) {
        this.title = title;
        this.url = url;
        this.keywords = keywords.toLowerCase().split(',').map(k => k.trim());
        this.category = category;
        this.icon = icon;
        this.image = image;
        this.description = description;
        this.aliases = aliases;
    }
}

const ADSO_IMG = "https://raw.githubusercontent.com/santiagoencodigo/analisis-y-desarrollo-de-software/main/Assets/img";
const BIT_IMG = "https://raw.githubusercontent.com/santiagoencodigo/bitacora/main/assets/img";
const ADSO_URL = "https://santiagoencodigo.github.io/analisis-y-desarrollo-de-software";

const BIT_GH = "https://github.com/santiagoencodigo/bitacora/blob/main/projects";
const BIT_URL = "https://santiagoencodigo.github.io/bitacora";

// Acortador para mi tecnologo

const WS_URL = `${ADSO_URL}/trimestre-1/world-skills`;
const WS_IMG = "https://raw.githubusercontent.com/santiagoencodigo/analisis-y-desarrollo-de-software/main/trimestre-1/world-skills/assets";

const baseDatosProyectos = [






    // ============================================================
    // BITÁCORA
    // ============================================================
    new Proyecto("Bitácora Principal", `${BIT_URL}/index.html`,
        "bitacora, home, principal, inicio, portafolio, santiago, proyectos web, desarrollo frontend, github pages, aprendizaje, red de conocimiento, apuntes, desarrollo web profesional",
        "Bitácora", "bi-journal-text", `${BIT_IMG}/proyectos/01-indexhtmlview.png`,
        "Bitácora de aprendizaje en desarrollo web: apuntes, proyectos prácticos y una red de conocimiento.",
        ["Bitacora"]),
    new Proyecto("Mapa Neuronal Interactivo", `${BIT_URL}/sitemap.html`,
        "mapa neuronal, sitemap, grafo, red de conocimiento, d3.js, d3, particles.js, visualizacion, obsidian, nodos, zoom, interactivo",
        "Bitácora", "bi-share", `${BIT_IMG}/proyectos/02-sitemap.png`,
        "Grafo interactivo inspirado en Obsidian que conecta todos los proyectos y apuntes del repositorio.",
        ["Sitemap", "Grafo"]),

    // --- 01 al 06: Fundamentos ---
    new Proyecto("Historia y Funcionamiento de Internet", `${BIT_GH}/01-la-web-e-internet/README.md`,
        "internet, historia, funcionamiento, bits, bytes, codigo maquina, ascii, rgb, unicode, arpanet, http, https, navegadores, w3c, world wide web",
        "Bitácora", "bi-globe2", `${BIT_IMG}/proyectos/docs-01-fundamentos-web.png`,
        "Apuntes sobre bits, ASCII, ARPANET, protocolos HTTP y la evolución de la World Wide Web."),
    new Proyecto("Fundamentos HTML", `${BIT_URL}/projects/02-fundamentos-html/index.html`,
        "html, fundamentos, basico, web, maquetacion, etiquetas, estructura, semantica, html5, accesibilidad, seo, buenas practicas, html semantico",
        "Bitácora", "bi-filetype-html", `${BIT_IMG}/proyectos/03-fundamentos-html.png`,
        "HTML semántico, accesibilidad y SEO: los cimientos de una página web bien estructurada."),
    new Proyecto("Google Clone", `${BIT_URL}/projects/03-google-clone/index.html`,
        "google, clone, buscador, clon, js, html, css, motor de busqueda, interfaz, replica, frontend, flexbox, grid, bem, devtools, estructura semantica",
        "Bitácora", "bi-search", `${BIT_IMG}/proyectos/04-google-clone.png`,
        "Réplica del buscador de Google con HTML5 y CSS3: Flexbox, Grid, BEM y DevTools."),
    new Proyecto("Fundamentos de CSS: Portfolio", `${BIT_URL}/projects/04-portfolio/index.html`,
        "css, fundamentos, portfolio, portafolio, tipografia, colores, layouts responsivos, animaciones, efectos visuales, responsive, diseño de interfaces, variables css",
        "Bitácora", "bi-palette", `${BIT_IMG}/proyectos/05-portafolio.png`,
        "Tipografía, color, layouts responsivos y animaciones para construir interfaces atractivas."),
    new Proyecto("Computadores e Informática Básica", `${BIT_GH}/05-computadores-e-informatica/README.md`,
        "computadores, informatica basica, computacion, instalacion de software, navegacion segura, gestion de archivos, ciberseguridad, hardware, fundamentos, apuntes",
        "Bitácora", "bi-pc", `${BIT_IMG}/proyectos/docs-02-computadores-e-informatica-basica.png`,
        "Funcionamiento de una computadora, instalación de software, gestión de archivos y ciberseguridad esencial."),
    new Proyecto("Fundamentos de Ingeniería de Software", `${BIT_GH}/06-fundamentos-ingenieria-software/README.md`,
        "ingenieria de software, fundamentos, bits, bytes, internet, chips, ia, inteligencia artificial, sistemas, arquitectura de software, conceptos clave",
        "Bitácora", "bi-gear-wide-connected", `${BIT_IMG}/proyectos/docs-03-fundamentos-de-ingenieria-de-software.png`,
        "Conceptos clave: bits, chips, inteligencia artificial, sistemas y arquitectura de software."),

    // --- 07 al 12: Frontend, herramientas y proyectos ---
    new Proyecto("Instant Talent Outsourcing", `${BIT_URL}/projects/07-instant-talent-outsourcing/index.html`,
        "talent, outsourcing, empresa, landing, page, maquetacion, mobile, responsive, reclutamiento, corporativo, html, css, javascript, menu hamburguesa, parallax, animaciones, gestion del talento humano",
        "Bitácora", "bi-briefcase", `${BIT_IMG}/instant-talent/07-mobile.png`,
        "Sitio corporativo responsive con menú hamburguesa, parallax y animaciones para una firma de outsourcing."),
    new Proyecto("Terminal y Línea de Comandos", `${BIT_GH}/08-terminal-y-linea-de-comandos/README.md`,
        "terminal, linea de comandos, bash, comandos, permisos, procesos, grep, curl, shell, personalizacion, navegacion, archivos",
        "Bitácora", "bi-terminal", `${BIT_IMG}/proyectos/docs-04-terminal-y-linea-de-comandos.png`,
        "BASH en la práctica: navegación, archivos, permisos, procesos, grep, curl y personalización del shell.",
        ["Bash"]),
    new Proyecto("Control de Versiones con Git y GitHub", "https://github.com/santiagoencodigo/bitacora/tree/main/projects/09-git-y-github",
        "git, github, control de versiones, commits, ramas, colaboracion, github actions, automatizacion, readme, jekyll, repositorio, versionado",
        "Bitácora", "bi-github", `${BIT_IMG}/proyectos/docs-06-git-y-github.png`,
        "Git y GitHub para versionar y colaborar, con automatización del README mediante GitHub Actions.",
        ["Git", "GitHub"]),
    new Proyecto("Mobile First", `${BIT_URL}/projects/10-mobile-first/index.html`,
        "mobile first, responsive, diseño responsivo, css moderno, moviles, media queries, buenas practicas, experiencia movil, layouts, frontend",
        "Bitácora", "bi-phone", `${BIT_IMG}/proyectos/05-portafolio.png`,
        "Diseño que prioriza el móvil y escala a pantallas grandes con CSS moderno."),
    new Proyecto("AnimeShop", `${BIT_URL}/projects/11-animeshop/index.html`,
        "anime, shop, tienda, manga, otaku, ecommerce, carrito, compras, catalogo, one piece, naruto, bootstrap, carruseles, filtros, landing page, javascript",
        "Bitácora", "bi-shop", `${BIT_IMG}/animeshop/01-hero.png`,
        "Landing de anime con One Piece y Naruto: catálogo dinámico, filtros y carrito funcional."),
    new Proyecto("Okini", `${BIT_URL}/projects/12-okini/index.html`,
        "okini, cafeteria, cafe de especialidad, japones, reservas, contador de tazas, cop, usd, modales, aos, particulas, google maps, landing page",
        "Bitácora", "bi-cup-hot", `${BIT_IMG}/proyectos/08-okini.png`,
        "Landing de una cafetería japonesa con reservas, precios en COP/USD, modales y animaciones."),

    // --- 13 y 14: Programación básica y JavaScript ---
    new Proyecto("Mokepon", `${BIT_URL}/projects/13-programacion-basica/mokepon/mokepon.html`,
        "mokepon, juego, javascript, programacion, logica, combate, dom, eventos, videojuego, interactivo, js, mascotas, piedra papel tijera, turnos",
        "Bitácora", "bi-controller", `${BIT_IMG}/proyectos/07-mokepon.png`,
        "Videojuego de mascotas al estilo piedra-papel-tijera que consolida lógica, DOM y eventos en JavaScript."),
    new Proyecto("Piedra Papel o Tijera", `${BIT_URL}/projects/13-programacion-basica/piedra-papel-o-tijera/piedra-papel-o-tijera.html`,
        "piedra, papel, tijera, ppt, juego, javascript, logica, condicionales, aleatorio, dom, js, programacion basica",
        "Bitácora", "bi-scissors", `${BIT_IMG}/proyectos/06-piedra-papel-tijera.png`,
        "El clásico duelo de azar y estrategia, reinterpretado con condicionales y números aleatorios.",
        ["PPT"]),
    new Proyecto("Fundamentos de JavaScript", `${BIT_URL}/projects/14-fundamentos-js/index.html`,
        "javascript, fundamentos, js, conceptos, aplicacion practica, desarrollo web, variables, funciones, dom, ejercicios, documentacion, apuntes",
        "Bitácora", "bi-filetype-js", `${BIT_IMG}/proyectos/docs-05-fundamentos-js.png`,
        "Conceptos fundamentales de JavaScript y su aplicación práctica en el desarrollo web.",
        ["JS"]),











    // --- ADSO PRINCIPAL ---
    new Proyecto("ADSO Principal", `${ADSO_URL}/`,
        "adso, analisis, desarrollo, software, sena, portafolio, tecnologo, formacion, trimestres, ficha 3171608",
        "ADSO - Análisis", "bi-mortarboard", `${BIT_IMG}/proyectos/00-adso.png`,
        "Portafolio académico que recorre la formación tecnológica en análisis y desarrollo de software."),









    // ============================================================
    // TRIMESTRE 1
    // ============================================================
    new Proyecto("ADSO Trimestre 1", `${ADSO_URL}/trimestre-1/index.html`,
        "trimestre 1, adso, sena, primer trimestre, analisis, requisitos, fundamentos, indice, ingenieria de software, world skills, tecnologo",
        "ADSO - Análisis", "bi-1-circle", `${BIT_IMG}/proyectos/00-adso.png`,
        "Índice del primer trimestre: análisis de requisitos, modelado, sistemas y ejercicios WorldSkills."),

    // --- Documentación técnica (módulos 01 al 08) ---
    new Proyecto("Elicitación de Requisitos", `${ADSO_URL}/trimestre-1/pages/01-elicitacion-requisitos.html`,
        "elicitacion, requisitos, ingenieria, software, entrevistas, encuestas, levantamiento de requisitos, stakeholders, fuentes de informacion, talleres, observacion, prototipos, historias de usuario, dfd, diagramas de flujo",
        "ADSO - Análisis", "bi-list-check", `${ADSO_IMG}/trimestre-1/01-elicitacion-requisitos.png`,
        "Técnicas para descubrir, con precisión, lo que los usuarios realmente necesitan del software."),
    new Proyecto("Lenguaje Unificado de Modelado (UML)", `${ADSO_URL}/trimestre-1/pages/02-unified-modeling-language.html`,
        "uml, unified, modeling, language, diagramas, modelado, diseño de software, casos de uso, diagramas de clases, notacion, poo, scrum, xp, kanban, metodologias agiles, requisitos funcionales, no funcionales",
        "ADSO - Análisis", "bi-bounding-box", `${ADSO_IMG}/trimestre-1/02-unified-modeling-language.png`,
        "El estándar visual para modelar sistemas, acompañado de metodologías ágiles y requisitos."),
    new Proyecto("Teoría General de Sistemas", `${ADSO_URL}/trimestre-1/pages/03-teoria-general-sistemas.html`,
        "tgs, teoria, general, sistemas, entradas, salidas, procesos, retroalimentacion, entorno, enfoque sistemico, entropia, homeostasis, sinergia, adaptabilidad, sistemas de informacion, ciclo de vida del software",
        "ADSO - Análisis", "bi-diagram-3", `${ADSO_IMG}/trimestre-1/03-teoria-general-sistemas.png`,
        "Principios que permiten comprender cualquier organización como un conjunto de partes interdependientes.",
        ["TGS"]),
    new Proyecto("Modelos de Negocio y Soluciones Tecnológicas", `${ADSO_URL}/trimestre-1/pages/04-business-models.html`,
        "business, models, modelos de negocio, negocio, ideas de proyecto, soluciones tecnologicas, sector agropecuario, salud, textil, logistica, comercio, finanzas, educacion, automotriz, ganadero, mascotas, ambiental, sustentaciones",
        "ADSO - Análisis", "bi-briefcase", `${ADSO_IMG}/trimestre-1/04-business-model.png`,
        "Ideas de proyecto y soluciones tecnológicas agrupadas por sector económico."),
    new Proyecto("Tecnologías de la Información y la Comunicación", `${ADSO_URL}/trimestre-1/pages/05-tics.html`,
        "tics, tic, tecnologias de la informacion, comunicacion, software, hardware, sistemas operativos, internet, ofimatica, word, excel, powerpoint, herramientas colaborativas, operadores de busqueda, google",
        "ADSO - Análisis", "bi-pc-display", `${ADSO_IMG}/trimestre-1/05-tics.png`,
        "Software, hardware, internet, ofimática y operadores de búsqueda: el lenguaje base del mundo digital.",
        ["TICs", "TIC"]),
    new Proyecto("Propuestas Técnicas y Económicas", `${ADSO_URL}/trimestre-1/pages/06-propuestas-y-presupuestos.html`,
        "propuestas, presupuestos, propuesta tecnica, propuesta economica, cotizacion, costos, estimacion de costos, factibilidad, excel, proveedores, 7 c, pitch, seleccion de proyectos",
        "ADSO - Análisis", "bi-cash-coin", `${ADSO_IMG}/trimestre-1/06-propuestas-y-presupuesto.png`,
        "Cómo estructurar propuestas técnicas y económicas, estimar costos y evaluar proveedores.",
        ["Pitch"]),
    new Proyecto("Especificación de Requisitos de Software", `${ADSO_URL}/trimestre-1/pages/07-especificacion-requisitos.html`,
        "especificacion, requisitos, ers, srs, ieee 830, ieee 830-1998, ingenieria de requisitos, plantilla, requerimientos funcionales, no funcionales, documentacion",
        "ADSO - Análisis", "bi-file-earmark-text", `${ADSO_IMG}/trimestre-1/07-especificacion-requisitos.png`,
        "Plantilla IEEE 830 que traduce las necesidades del usuario en requisitos verificables.",
        ["SRS", "ERS", "IEEE 830"]),
    new Proyecto("Lineamientos de Proyecto", `${ADSO_URL}/trimestre-1/pages/08-lineamientos-de-proyecto.html`,
        "lineamientos, proyecto, documentacion, estructura del documento, entregables, fases, analisis, desarrollo, implementacion, verificacion, guia de redaccion, buenas practicas",
        "ADSO - Análisis", "bi-rulers", `${ADSO_IMG}/trimestre-1/08-lineamientos-de-proyecto.png`,
        "Guía para redactar la documentación de un proyecto de software, fase por fase."),

    // --- WorldSkills: sitio principal ---
    new Proyecto("WorldSkills", `${WS_URL}/index.html`,
        "world, skills, worldskills, competencia, sena, desarrollo web, 20 ejercicios, preparacion, frontend, backend, html, css, javascript, php",
        "ADSO - Desarrollo", "bi-globe-americas", `${ADSO_IMG}/homepage/4-worldskills.PNG`,
        "Veinte ejercicios de preparación para la competencia, de la maquetación a Laravel.",
        ["WS"]),

    // --- WorldSkills: ejercicios 01 al 20 ---
    new Proyecto("Lorem Cards", `${WS_URL}/01-lorem-cards/index.html`,
        "lorem cards, tarjetas, cards, html, css, maquetacion, lorem ipsum, worldskills, primer ejercicio, html5, estilos",
        "ADSO - Diseño", "bi-card-text", `${WS_IMG}/01-lorem-cards.PNG`,
        "Primer contacto con la maquetación: tarjetas con texto de relleno en HTML y CSS."),
    new Proyecto("Social Cards", `${WS_URL}/02-social-cards/index.html`,
        "social cards, tarjetas, redes sociales, html, css, maquetacion, cards, worldskills, diseño",
        "ADSO - Diseño", "bi-person-lines-fill", `${WS_IMG}/02-social-cards.PNG`,
        "Tarjetas inspiradas en redes sociales, construidas con HTML y CSS."),
    new Proyecto("Metodología BEM", `${WS_URL}/03-metodologia-bem/index.html`,
        "bem, metodologia bem, css, block element modifier, nomenclatura, clases css, maquetacion, buenas practicas, html, worldskills",
        "ADSO - Diseño", "bi-bricks", `${WS_IMG}/03-metodologia-bem.PNG`,
        "Nomenclatura BEM aplicada para escribir CSS ordenado, escalable y fácil de mantener.",
        ["BEM"]),
    new Proyecto("Social Cards Washington", `${WS_URL}/04-social-cards-washington/index.html`,
        "social cards, washington, tarjetas, variante, redes sociales, html, css, maquetacion, enunciado, worldskills",
        "ADSO - Diseño", "bi-people", `${WS_IMG}/04-social-cards-washington.PNG`,
        "Variante de las tarjetas sociales, resuelta a partir de un enunciado de referencia."),
    new Proyecto("Granero", `${WS_URL}/05-granero/index.html`,
        "granero, diseño, maquetacion, html, css, worldskills, pagina web, layout, ejercicio de diseño",
        "ADSO - Diseño", "bi-house-door", `${WS_IMG}/05-granero.PNG`,
        "Ejercicio de diseño web dedicado a la temática de un granero."),
    new Proyecto("CSS Flexbox y Grid", `${WS_URL}/06-css-flex-grid/index.html`,
        "css, flexbox, grid, flex, css grid, layout, responsive, maquetacion, diseño responsivo, worldskills",
        "ADSO - Diseño", "bi-grid-1x2", `${WS_IMG}/06-css-grid-flex.PNG`,
        "Práctica de Flexbox y CSS Grid para construir diseños flexibles y responsivos."),
    new Proyecto("Palíndromo", `${WS_URL}/07-palindromo/index.html`,
        "palindromo, javascript, algoritmo, strings, cadenas de texto, logica, condicionales, dom, validador, js, worldskills",
        "ADSO - Desarrollo", "bi-arrow-left-right", `${WS_IMG}/07-palindromo.PNG`,
        "Validador de palabras y frases palíndromas: el primer algoritmo real en JavaScript.",
        ["Palindromo"]),
    new Proyecto("Login", `${WS_URL}/08-login/index.html`,
        "login, inicio de sesion, formulario, php, mysql, autenticacion, base de datos, sql, html, backend, worldskills",
        "ADSO - Desarrollo", "bi-box-arrow-in-right", `${WS_IMG}/08-login.PNG`,
        "Interfaz de inicio de sesión conectada a una base de datos con PHP."),
    new Proyecto("Pantalla", `${WS_URL}/09-pantalla/index.html`,
        "pantalla, maquetacion, javascript, html, js, interfaz, layout, dom, worldskills, ejercicio",
        "ADSO - Desarrollo", "bi-display", `${WS_IMG}/09-pantalla.PNG`,
        "Maquetación de una pantalla con interacción en JavaScript."),
    // Nota: la carpeta del repositorio se llama "10-cless-lab" (con ese error de ortografía).
    new Proyecto("Chess Lab", `${WS_URL}/10-cless-lab/index.html`,
        "chess lab, ajedrez, tablero, tablero de ajedrez, css, html, maquetacion, cuadricula, worldskills",
        "ADSO - Diseño", "bi-grid-3x3-gap", `${WS_IMG}/10-clesslab.PNG`,
        "Tablero de ajedrez construido con HTML y CSS, casilla por casilla.",
        ["Ajedrez"]),
    new Proyecto("Fecha y Hora", `${WS_URL}/11-fecha-hora/index.html`,
        "fecha, hora, reloj, javascript, date, tiempo, dom, setinterval, js, reloj digital, worldskills",
        "ADSO - Desarrollo", "bi-clock", `${WS_IMG}/11-fecha-hora.PNG`,
        "Reloj y fecha en tiempo real construidos con JavaScript."),
    new Proyecto("Tablas de Multiplicar", `${WS_URL}/12-tablas-de-multiplicar/index.html`,
        "tablas de multiplicar, multiplicacion, javascript, ciclos, bucles, for, logica, matematicas, dom, js, generador",
        "ADSO - Desarrollo", "bi-calculator", `${WS_IMG}/12-tablas-de-multiplicar.PNG`,
        "Generador de tablas de multiplicar que practica ciclos y manipulación del DOM."),
    new Proyecto("Almacén de Cajas", `${WS_URL}/13-almacen-de-cajas/index.html`,
        "almacen, cajas, almacen de cajas, simulacion, javascript, logica, inventario, arreglos, dom, js, worldskills",
        "ADSO - Desarrollo", "bi-box-seam", `${WS_IMG}/13-almacen-de-cajas.PNG`,
        "Simulación de un almacén de cajas que pone a prueba la lógica de programación."),
    new Proyecto("Menú en Cuadrícula", `${WS_URL}/14-menu-cuadricula/index.html`,
        "menu, cuadricula, menu en cuadricula, grid, css grid, navegacion, maquetacion, html, css, interfaz, worldskills",
        "ADSO - Diseño", "bi-menu-button-wide", `${WS_IMG}/14-menu-cuadricula.PNG`,
        "Menú de navegación dispuesto en cuadrícula con CSS Grid."),
    // Nota: requiere servidor con PHP (XAMPP); en GitHub Pages solo se ve el frontend.
    new Proyecto("Cronómetro WorldSkills", `${WS_URL}/15-cronometro-world-skills/index.html`,
        "cronometro, temporizador, cuenta regresiva, php, javascript, xampp, servidor, frontend, backend, timer, worldskills",
        "ADSO - Desarrollo", "bi-stopwatch", `${WS_IMG}/15-cronometro-world-skills.PNG`,
        "Cuenta regresiva que integra JavaScript en el navegador con PHP en el servidor.",
        ["Timer"]),
    new Proyecto("Rompecabezas Módulo A", `${WS_URL}/16-rompecabezas-modulo-a/index.html`,
        "rompecabezas, puzzle, drag and drop, arrastrar y soltar, javascript, css grid, imagenes, interactivo, modulo a, worldskills",
        "ADSO - Desarrollo", "bi-puzzle-fill", `${WS_IMG}/16-rompecabezas-modulo-a.PNG`,
        "Puzzle interactivo con piezas que se arrastran y encajan mediante Drag & Drop.",
        ["Puzzle"]),
    new Proyecto("Órbita Celestial", `${WS_URL}/17-orbita-celestial/index.html`,
        "orbita, orbita celestial, sistema planetario, planetas, animacion, css, keyframes, html, css puro, transform, worldskills",
        "ADSO - Diseño", "bi-moon-stars", `${WS_IMG}/17-orbita-celestial.PNG`,
        "Sistema planetario animado únicamente con HTML y CSS, sin una línea de JavaScript.",
        ["Orbita"]),
    new Proyecto("Interactive Rating Component", `${WS_URL}/18-interactive-rating-component/index.html`,
        "rating, calificacion, interactive rating component, frontend mentor, componente, estrellas, javascript, css, html, reutilizable, challenge",
        "ADSO - Desarrollo", "bi-star", `${WS_IMG}/18-interactive-rating-challenge.PNG`,
        "Reto de Frontend Mentor: un componente de calificación interactivo y reutilizable."),
    new Proyecto("Simon Say: Juego de Memoria", `${WS_URL}/19-simon-say/index.html`,
        "simon say, simon says, juego, juego de memoria, memoria, javascript, secuencia, animaciones, html, css, js, worldskills",
        "ADSO - Desarrollo", "bi-joystick", `${WS_IMG}/19-simon-say.PNG`,
        "Versión personal del clásico juego de memoria, escrita en HTML, CSS y JavaScript.",
        ["Simon Says"]),
    // Nota: es una aplicación Laravel (no es una página estática), por eso apunta a la carpeta en GitHub.
    new Proyecto("Introducción a Laravel", "https://github.com/santiagoencodigo/analisis-y-desarrollo-de-software/tree/main/trimestre-1/world-skills/20-laravel",
        "laravel, php, framework, backend, mvc, composer, artisan, blade, rutas, introduccion a laravel, worldskills",
        "ADSO - Desarrollo", "bi-filetype-php", `${WS_IMG}/20-laravel.png`,
        "Primer acercamiento a Laravel, el framework de PHP para aplicaciones web robustas."),










    // ============================================================
    // TRIMESTRE 2
    // ============================================================
    new Proyecto("ADSO Trimestre 2", `${ADSO_URL}/trimestre-2/index.html`,
        "trimestre 2, adso, sena, segundo trimestre, python, pseint, pseudocodigo, algoritmia, planeacion, verificacion de modelos, indice, logica modelos y analisis",
        "ADSO - Análisis", "bi-2-circle", `${BIT_IMG}/proyectos/00-adso.png`,
        "Índice del segundo trimestre: lógica, modelos y análisis, de PSeInt a la verificación."),

    // --- 01 y 02: Fundamentos de programación ---
    new Proyecto("Ejercicios de Pseudocódigo", `${ADSO_URL}/trimestre-2/01-pseudocodigo/index.html`,
        "pseudocodigo, pseint, logica de programacion, ejercicios, 36 ejercicios, condicionales, ciclos, variables, simulador, paso a paso, menus, validaciones, algoritmos, diagramas de flujo",
        "ADSO - Desarrollo", "bi-code-square", `${ADSO_IMG}/trimestre-2/01-speudocodigo.png`,
        "Treinta y seis ejercicios en PSeInt con simulador paso a paso para dominar la lógica.",
        ["PSeInt"]),
    new Proyecto("Algoritmia y Estructuras de Datos", `${ADSO_URL}/trimestre-2/02-algoritmia/index.html`,
        "algoritmia, python, estructuras de datos, 106 ejercicios, listas, diccionarios, tuplas, conjuntos, poo, clases, objetos, herencia, polimorfismo, condicionales, ciclos",
        "ADSO - Desarrollo", "bi-diagram-3", `${ADSO_IMG}/trimestre-2/02-algoritmia-y-estructuras-de-datos.PNG`,
        "Ciento seis ejercicios de Python: de la lógica básica a estructuras de datos y POO.",
        ["EDA", "Python"]),

    // --- 03: Planeación de actividades de análisis ---
    new Proyecto("Planeación de Actividades de Análisis", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/01-planear-actividades-analisis.html`,
        "planear, actividades, analisis, ingenieria de software, crisis del software, etapas del desarrollo, componentes del software, perfiles ti, cronograma, planificacion, proyectos de ti",
        "ADSO - Análisis", "bi-calendar-check", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/01-planear-actividades-analisis.png`,
        "Ingeniería de software, etapas del desarrollo, crisis del software y perfiles de TI."),
    new Proyecto("Planificación con Scrum", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/02-planificacion-scrum.html`,
        "scrum, planificacion, agiles, sprint, daily, product backlog, incremento, product owner, scrum master, dev team, pilares, roles, eventos, artefactos",
        "ADSO - Análisis", "bi-kanban", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/02-planificacion-scrum.png`,
        "Pilares, roles, eventos y artefactos del marco ágil que organiza el trabajo por sprints."),
    new Proyecto("Modelos de Ciclo de Vida del Software", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/03-modelos-ciclo-de-vida-software.html`,
        "ciclo de vida, software, modelos, cascada, modelo v, iterativo, incremental, espiral, prototipos, ventajas, desventajas, sdlc",
        "ADSO - Análisis", "bi-arrow-repeat", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/03-modelos-ciclo-de-vida-software.png`,
        "Cascada, V, iterativo, incremental, espiral y prototipos: ventajas, desventajas y cuándo usarlos.",
        ["SDLC"]),
    new Proyecto("Proceso Unificado Racional (RUP)", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/04-proceso-unificado-racional.html`,
        "rup, rational unified process, proceso unificado, racional, incepcion, elaboracion, construccion, transicion, disciplinas, roles, metodologia tradicional, iterativo, incremental, fichas bibliograficas, manuales de uso",
        "ADSO - Análisis", "bi-diagram-2", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/04-proceso-unificado-racional.png`,
        "Fases, disciplinas y roles de la metodología tradicional que estructura el desarrollo en cuatro etapas.",
        ["RUP"]),
    new Proyecto("Metodologías Ágiles", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/05-metodologias-agiles.html`,
        "agiles, metodologias, manifiesto agil, xp, programacion extrema, extreme programming, rad, design thinking, scrum, kanban, comparativa, iteraciones, adaptabilidad",
        "ADSO - Análisis", "bi-lightning", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/05-metodologias-agiles.png`,
        "Manifiesto Ágil, XP, RAD y Design Thinking comparados para elegir la mejor opción.",
        ["XP", "RAD"]),
    new Proyecto("Planeación de Proyectos Informáticos", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/06-planeacion-proyectos-informaticos.html`,
        "planeacion, proyectos informaticos, administracion de proyectos, gantt, diagrama de gantt, estructura organizacional, ciclo de planificacion, elementos del proyecto, gestion, cronograma",
        "ADSO - Análisis", "bi-clipboard-data", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/06-planeacion-proyectos-informaticos-png.PNG`,
        "Elementos del proyecto, estructuras organizacionales, ciclo de planificación y diagramas de Gantt.",
        ["Gantt"]),

    // --- 04: Verificación de modelos ---
    new Proyecto("Verificación de Modelos", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/01-verificacion-modelos.html`,
        "verificacion, validacion, modelos, reglas de negocio, casos de uso, diagramas de clases, consistencia, analisis, uml, calidad",
        "ADSO - Diseño", "bi-check2-square", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/01-verificacion-modelos.png`,
        "Fundamentos de verificación: reglas de negocio, casos de uso, diagramas de clases y consistencia."),
    new Proyecto("Reglas de Consistencia", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/02-reglas-de-consistencia.html`,
        "reglas de consistencia, ocl, object constraint language, uml, consistencia, diagramas de clases, casos de uso, interfaces, restricciones, verificacion, modelos",
        "ADSO - Diseño", "bi-shield-check", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/02-reglas-de-consistencia.png`,
        "OCL para verificar la consistencia entre diagramas de clases, casos de uso e interfaces.",
        ["OCL"]),
    new Proyecto("Modelado de Funciones", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/03-modelado-de-funciones.html`,
        "modelado de funciones, requisitos verificables, reglas de negocio, smart, criterios smart, dfd, diagramas de flujo de datos, draw.io, drawio, casos de uso, requerimientos",
        "ADSO - Diseño", "bi-bezier", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/03-modelado-de-funciones.png`,
        "Requisitos verificables, reglas de negocio, criterios SMART y DFD con herramientas como DRAW.IO.",
        ["DFD", "SMART"]),
    new Proyecto("Modelado de Funciones: Clínica Dental", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/04-modelado-de-funciones-caso-clinica-dental.html`,
        "clinica dental, sonrisa perfecta, caso practico, modelado de funciones, requerimientos, casos de uso, agenda, historial, diagramas, uml, estudio de caso",
        "ADSO - Diseño", "bi-hospital", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/04-modelado-de-funciones-caso-clinica-dental.png`,
        "Caso práctico completo de la clínica Sonrisa Perfecta: requerimientos y casos de uso."),
    new Proyecto("Recursos Complementarios", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/05-recursos.html`,
        "recursos, complementarios, cursos, plataformas, herramientas, simuladores, apis, youtube, canales, ingles tecnico, guias, aprendizaje",
        "ADSO - Diseño", "bi-folder", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/05-recursos.png`,
        "Plataformas de cursos, simuladores, APIs, canales de YouTube y guías de inglés técnico."),
    new Proyecto("Plantilla de Proyectos", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/06-plantilla-proyectos.html`,
        "plantilla, proyectos de software, documentacion, guia, introduccion, analisis, implantacion, estructura, entregables, formato, template",
        "ADSO - Diseño", "bi-file-earmark-code", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/06-plantilla-proyectos.png`,
        "Guía y plantilla para documentar proyectos de software, de la introducción a la implantación."),






        

    // ============================================================
    // TRIMESTRE 3
    // ============================================================
    new Proyecto("ADSO Trimestre 3", `${ADSO_URL}/trimestre-3/index.html`,
        "trimestre 3, adso, sena, tercer trimestre, investigacion aplicada, javascript, bases de datos, sql, python, poo, prueba tecnica, indice, desarrollo datos y logica",
        "ADSO - Desarrollo", "bi-3-circle", `${ADSO_IMG}/trimestre-3/index.html.png`,
        "Índice del tercer trimestre: investigación, JavaScript, bases de datos, Python y reto técnico."),

    // --- 01 Investigación aplicada ---
    new Proyecto("Introducción a la Investigación", `${ADSO_URL}/trimestre-3/01-investigacion/pages/01-introduccion-investigacion.html`,
        "investigacion, introduccion, investigacion aplicada, proceso de investigacion, fuentes, enfoques, metodo cientifico, conceptos clave, contexto tecnologico, academico",
        "ADSO - Análisis", "bi-journal-richtext", `${ADSO_IMG}/trimestre-3/01-investigacion/01-introduccion-investigacion.png`,
        "Conceptos clave, proceso, fuentes y enfoques de la investigación aplicada al contexto tecnológico."),
    new Proyecto("Guía de Estructura de la Investigación", `${ADSO_URL}/trimestre-3/01-investigacion/pages/02-guia-estructura-investigacion.html`,
        "guia, estructura, informe de investigacion, objetivos, planteamiento del problema, metodologia, resultados, justificacion, marco teorico, redaccion",
        "ADSO - Análisis", "bi-signpost-split", `${ADSO_IMG}/trimestre-3/01-investigacion/02-guia-estructura-investigacion.png`,
        "Estructura estándar de un informe: objetivos, planteamiento, metodología y resultados."),
    new Proyecto("Caso: Bienestar a la Mano", `${ADSO_URL}/trimestre-3/01-investigacion/pages/03-caso-bienestar-a-la-mano.html`,
        "bienestar a la mano, caso practico, investigacion aplicada, aplicacion movil, app movil institucional, estudio de caso, analisis, propuesta, sena, proyecto",
        "ADSO - Análisis", "bi-heart-pulse", `${ADSO_IMG}/trimestre-3/01-investigacion/03-caso-bienestar-a-la-mano.png`,
        "Caso práctico de investigación aplicada para una aplicación móvil institucional."),
    // Nota: en el repositorio el archivo se llama "04-diseño-investigacion.html" (con ñ).
    new Proyecto("Diseño de la Investigación", `${ADSO_URL}/trimestre-3/01-investigacion/pages/04-dise%C3%B1o-investigacion.html`,
        "diseño de investigacion, metodos, tecnicas de muestreo, muestreo, recoleccion de datos, design thinking, encuestas, entrevistas, instrumentos, planificacion",
        "ADSO - Análisis", "bi-compass", `${ADSO_IMG}/trimestre-3/01-investigacion/04-diseno-investigacion.png`,
        "Planificación de métodos, muestreo y recolección de datos con Design Thinking."),
    new Proyecto("Normas APA (7ª Edición)", `${ADSO_URL}/trimestre-3/01-investigacion/pages/05-normas-apa.html`,
        "normas apa, apa 7, septima edicion, formato, citas, referencias, bibliografia, uso etico de la ia, informes academicos, citacion",
        "ADSO - Análisis", "bi-quote", `${ADSO_IMG}/trimestre-3/01-investigacion/05-normas-apa.png`,
        "Formato, citas, referencias y uso ético de la IA en informes académicos.",
        ["APA"]),

    // --- 02 JavaScript ---
    new Proyecto("JavaScript: Sintaxis Básica", `${ADSO_URL}/trimestre-3/02-javascript/index.html`,
        "javascript, sintaxis basica, dom, manipulacion del dom, eventos, condicionales, bucles, funciones, validacion de datos, modales, ejercicios desplegables, js",
        "ADSO - Desarrollo", "bi-filetype-js", `${ADSO_IMG}/trimestre-3/02-javascript.png`,
        "Página interactiva con los fundamentos de JavaScript: DOM, condicionales, bucles y funciones.",
        ["JS"]),

    // --- 03 Bases de datos y SQL ---
    new Proyecto("Modelado de Artefactos de Software", `${ADSO_URL}/trimestre-3/03-databases/pages/01-modelado-artefactos-software.html`,
        "modelado, artefactos de diseño, software, motores de bd, tipos de datos, modelo entidad relacion, mer, entidades, relaciones, diagramas",
        "ADSO - Diseño", "bi-boxes", `${ADSO_IMG}/trimestre-3/03-databases/01-modelado-artefactos-software.png`,
        "Artefactos de diseño, motores de BD, tipos de datos y el modelo Entidad-Relación.",
        ["MER"]),
    new Proyecto("Introducción a las Bases de Datos", `${ADSO_URL}/trimestre-3/03-databases/pages/02-introduccion-bases-de-datos.html`,
        "bases de datos, introduccion, normalizacion, reglas de integridad, diccionario de datos, sgbd, sistemas gestores, relacional, entidades, atributos, db",
        "ADSO - Diseño", "bi-database", `${ADSO_IMG}/trimestre-3/03-databases/02-introduccion-bases-de-datos.png`,
        "Normalización, reglas de integridad, diccionario de datos y sistemas gestores de bases de datos.",
        ["BD", "DB", "SGBD"]),
    new Proyecto("Sintaxis SQL", `${ADSO_URL}/trimestre-3/03-databases/pages/03-sintaxis-sql.html`,
        "sql, sintaxis, create, insert, update, delete, select, join, procedimientos almacenados, triggers, disparadores, mysql, consultas",
        "ADSO - Desarrollo", "bi-filetype-sql", `${ADSO_IMG}/trimestre-3/03-databases/03-sintaxis-sql.png`,
        "Apuntes prácticos: CREATE, INSERT, UPDATE, procedimientos almacenados y triggers.",
        ["SQL"]),
    new Proyecto("XAMPP y MariaDB", `${ADSO_URL}/trimestre-3/03-databases/pages/04-xampp.html`,
        "xampp, mariadb, mysql, mysql workbench, sql server, servidor local, apache, phpmyadmin, normalizacion, consola sql, entorno de desarrollo, localhost",
        "ADSO - Desarrollo", "bi-hdd-network", `${ADSO_IMG}/trimestre-3/03-databases/04-xampp.png`,
        "Entorno local de desarrollo con MySQL Workbench, normalización y manejo de consolas SQL."),

    // --- 04 Python ---
    new Proyecto("Python: Ejercicios y Módulos", `${ADSO_URL}/trimestre-3/04-python/index.html`,
        "python, ejercicios, modulos, paquetes, poo, clases, objetos, algoritmia, condicionales, operadores, listas, calculadora, login, scripts",
        "ADSO - Desarrollo", "bi-filetype-py", `${ADSO_IMG}/trimestre-3/04-python.png`,
        "Scripts, algoritmos y ejercicios de POO: de las estructuras de control a clases y objetos.",
        ["POO"]),

    // --- 05 Prueba técnica ---
    new Proyecto("Prueba Técnica: Cálculo de Afiliados", `${ADSO_URL}/trimestre-3/05-prueba-tecnica/index.html`,
        "prueba tecnica, calculo de afiliados, calculadora, iva, descuentos, recargos, trm, divisas, logica financiera, javascript, contrato de aprendizaje, ia",
        "ADSO - Desarrollo", "bi-clipboard-check", `${ADSO_IMG}/trimestre-3/05-prueba-tecnica.png`,
        "Reto de la industria: IVA, descuentos y divisas resueltos con JavaScript y apoyo de IA."),
    new Proyecto("Calculadora de Afiliados", `${ADSO_URL}/trimestre-3/05-prueba-tecnica/calculadora.html`,
        "calculadora, afiliados, calculadora de afiliados, iva 19, tarifas de inscripcion, comprador, vendedor, expositor, trm, formulario, javascript",
        "ADSO - Desarrollo", "bi-calculator", "https://raw.githubusercontent.com/santiagoencodigo/analisis-y-desarrollo-de-software/main/trimestre-3/05-prueba-tecnica/calculadora.png",
        "Calculadora interactiva que aplica IVA, descuentos, recargos y conversión de moneda a cada afiliado."),










    // --- TRIMESTRE 4 ---
    new Proyecto("ADSO Trimestre 4", `${ADSO_URL}/trimestre-4/index.html`,
        "trimestre 4, adso, sena, cuarto trimestre, interfaz grafica, maquetacion, html, css, diseño web, indice",
        "ADSO - Diseño", "bi-4-circle", `${BIT_IMG}/proyectos/00-adso.png`,
        "Índice del cuarto trimestre: diseño de interfaces gráficas y maquetación web."),
    new Proyecto("Maquetación 1", `${ADSO_URL}/trimestre-4/01-interfaz-grafica/01-maquetaciones/index_1.html`,
        "maquetacion 1, interfaz, grafica, html, css, layout, diseño web, responsive, ejercicio, ui, frontend",
        "ADSO - Diseño", "bi-layout-text-window", `${ADSO_IMG}/1-paginas-cuarto-trimestre/2-maquetacion-1.png`,
        "Primer ejercicio de maquetación: estructura y estilo de una interfaz web."),
    new Proyecto("Maquetación 2", `${ADSO_URL}/trimestre-4/01-interfaz-grafica/01-maquetaciones/index_2.html`,
        "maquetacion 2, interfaz, grafica, html, css, layout, diseño web, responsive, ejercicio, ui, frontend",
        "ADSO - Diseño", "bi-layout-text-window-reverse", `${ADSO_IMG}/1-paginas-cuarto-trimestre/2-maquetacion-2.png`,
        "Segundo ejercicio de maquetación, con mayor dominio de composición y jerarquía visual."),
    new Proyecto("Maquetación 3", `${ADSO_URL}/trimestre-4/01-interfaz-grafica/01-maquetaciones/index_3.html`,
        "maquetacion 3, interfaz, grafica, html, css, layout, diseño web, responsive, ejercicio, ui, frontend",
        "ADSO - Diseño", "bi-grid-3x3", `${ADSO_IMG}/1-paginas-cuarto-trimestre/2-maquetacion-3.png`,
        "Tercera práctica de maquetación, centrada en cuadrículas y distribución armónica del contenido."),
    new Proyecto("Maquetación 4", `${ADSO_URL}/trimestre-4/01-interfaz-grafica/01-maquetaciones/index_4.html`,
        "maquetacion 4, interfaz, grafica, html, css, layout, diseño web, responsive, ejercicio, ui, frontend",
        "ADSO - Diseño", "bi-grid", `${ADSO_IMG}/1-paginas-cuarto-trimestre/2-maquetacion-4.png`,
        "Cuarto ejercicio de maquetación, donde el diseño responsivo gana protagonismo."),
    new Proyecto("Maquetación 5", `${ADSO_URL}/trimestre-4/01-interfaz-grafica/01-maquetaciones/index_5.html`,
        "maquetacion 5, interfaz, grafica, html, css, layout, diseño web, responsive, ejercicio, ui, frontend",
        "ADSO - Diseño", "bi-columns-gap", `${ADSO_IMG}/1-paginas-cuarto-trimestre/2-maquetacion-5.png`,
        "Quinta práctica de maquetación, con composiciones en columnas y detalle estético."),
    new Proyecto("Maquetación 6", `${ADSO_URL}/trimestre-4/01-interfaz-grafica/01-maquetaciones/index_6.html`,
        "maquetacion 6, interfaz, grafica, html, css, layout, diseño web, responsive, ejercicio, ui, frontend",
        "ADSO - Diseño", "bi-layout-sidebar", `${ADSO_IMG}/1-paginas-cuarto-trimestre/2-maquetacion-6.png`,
        "Sexto ejercicio de maquetación: culminación del módulo de interfaces gráficas."),







    // --- TRIMESTRE 5 ---
    new Proyecto("ADSO Trimestre 5", `${ADSO_URL}/trimestre-5/index.html`,
        "trimestre 5, adso, sena, quinto trimestre, componentes, frontend, bootstrap, laika, framework, indice",
        "ADSO - Desarrollo", "bi-5-circle", `${BIT_IMG}/proyectos/00-adso.png`,
        "Índice del quinto trimestre: creación de componentes frontend con frameworks modernos."),
    new Proyecto("Laika Native", `${ADSO_URL}/trimestre-5/01-crear-componentes-frontend/01-laika-native/sesion1-2-laika.html`,
        "laika, native, componentes, frontend, diseño, ui, interfaz, sesiones, reutilizables, html, css, ejercicio",
        "ADSO - Desarrollo", "bi-puzzle", `${ADSO_IMG}/2-paginas-quinto-trimestre/1-ejercicio-1-laika.png`,
        "Construcción de componentes de interfaz reutilizables a partir de un caso de diseño real."),
    new Proyecto("Aprendizaje de Bootstrap", `${ADSO_URL}/trimestre-5/01-crear-componentes-frontend/02-aprendizaje-bootstrap/sesion1-1.html`,
        "bootstrap, aprendizaje, frontend, framework, css, grid, componentes, responsive, utilidades, bootstrap 5, ejercicios",
        "ADSO - Desarrollo", "bi-bootstrap", `${ADSO_IMG}/2-paginas-quinto-trimestre/2-ejercicio-1-bootstrap.png`,
        "Ejercicios prácticos para dominar el framework CSS más utilizado de la web."),






    // --- TRIMESTRE 6 ---
    new Proyecto("ADSO Trimestre 6", `${ADSO_URL}/trimestre-6/index.html`,
        "trimestre 6, adso, sena, sexto trimestre, desarrollo, backend, bases de datos, proyecto, indice, software",
        "ADSO - Desarrollo", "bi-6-circle", `${BIT_IMG}/proyectos/00-adso.png`,
        "Índice del sexto trimestre: consolidación de competencias en desarrollo de software."),






    // --- TRIMESTRE 7 ---
    new Proyecto("ADSO Trimestre 7", `${ADSO_URL}/trimestre-7/index.html`,
        "trimestre 7, adso, sena, septimo trimestre, implantacion, despliegue, hosting, deploy, produccion, indice",
        "ADSO - Despliegue", "bi-7-circle", `${BIT_IMG}/proyectos/00-adso.png`,
        "Índice del séptimo trimestre: implantación y puesta en producción de software."),
    new Proyecto("Despliegue en InfinityFree", `${ADSO_URL}/trimestre-7/01-implantacion-software/01-infinityfree/index.html`,
        "infinity, free, infinityfree, implantacion, hosting, servidor, web, despliegue, deploy, ftp, php, mysql, gratuito",
        "ADSO - Despliegue", "bi-server", `${ADSO_IMG}/trimestre-7/01-infinityfree.png`,
        "Guía para publicar una aplicación web en un servicio de alojamiento gratuito."),
    new Proyecto("Despliegue en PythonAnywhere", `${ADSO_URL}/trimestre-7/01-implantacion-software/02-pythonanywhere/index.html`,
        "python, anywhere, pythonanywhere, backend, servidor, nube, despliegue, deploy, django, flask, hosting, wsgi",
        "ADSO - Despliegue", "bi-filetype-py", `${ADSO_IMG}/trimestre-7/02-pythonanywhere.png`,
        "Puesta en producción de aplicaciones Python en una plataforma de nube especializada.")
];
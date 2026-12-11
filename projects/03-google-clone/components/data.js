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
const BIT_URL = "https://santiagoencodigo.github.io/bitacora";

const baseDatosProyectos = [






    // --- BITÁCORA ---
    new Proyecto("Bitácora Principal", `${BIT_URL}/index.html`,
        "bitacora, home, principal, inicio, portafolio, santiago, proyectos web, desarrollo frontend, github pages",
        "Bitácora", "bi-journal-text", `${BIT_IMG}/proyectos/05-portafolio.png`,
        "Registro cronológico de proyectos web que documenta el camino de un desarrollador en formación."),
    new Proyecto("Fundamentos HTML", `${BIT_URL}/projects/02-fundamentos-html/index.html`,
        "html, fundamentos, basico, web, maquetacion, etiquetas, estructura, semantica, html5, css",
        "Bitácora", "bi-filetype-html", `${BIT_IMG}/proyectos/03-fundamentos-html.png`,
        "Primeros pasos en el lenguaje de marcado que da forma a toda la web."),
    new Proyecto("Google Clone", `${BIT_URL}/projects/03-google-clone/index.html`,
        "google, clone, buscador, clon, js, html, css, motor de busqueda, interfaz, replica, frontend",
        "Bitácora", "bi-search", `${BIT_IMG}/proyectos/04-google-clone.png`,
        "Réplica fiel del buscador más célebre del mundo, construida con tecnologías web esenciales."),
    new Proyecto("Instant Talent Outsourcing", `${BIT_URL}/projects/07-instant-talent-outsourcing/index.html`,
        "talent, outsourcing, empresa, landing, page, maquetacion, mobile, responsive, reclutamiento, corporativo, html, css",
        "Bitácora", "bi-briefcase", `${BIT_IMG}/instant-talent/07-mobile.png`,
        "Landing page corporativa, adaptable a cualquier pantalla, para una firma de talento tercerizado."),
    new Proyecto("AnimeShop", `${BIT_URL}/projects/11-animeshop/index.html`,
        "anime, shop, tienda, manga, otaku, ecommerce, carrito, compras, catalogo, comercio electronico, javascript, css",
        "Bitácora", "bi-shop", `${BIT_IMG}/animeshop/01-hero.png`,
        "Tienda virtual dedicada a la cultura del anime, con catálogo y carrito de compras."),
    new Proyecto("Okini", `${BIT_URL}/projects/12-okini/index.html`,
        "okini, tienda, ecommerce, diseño, comercio electronico, catalogo, productos, interfaz, frontend, html, css",
        "Bitácora", "bi-cart", `${BIT_IMG}/proyectos/08-okini.png`,
        "Propuesta de comercio electrónico donde el diseño cuidado guía la experiencia de compra."),
    new Proyecto("Mokepon", `${BIT_URL}/projects/13-programacion-basica/mokepon/mokepon.html`,
        "mokepon, juego, javascript, programacion, logica, combate, dom, eventos, videojuego, interactivo, js",
        "Bitácora", "bi-controller", `${BIT_IMG}/proyectos/07-mokepon.png`,
        "Juego interactivo de combates por turnos que pone a prueba la lógica en JavaScript."),
    new Proyecto("Piedra Papel o Tijera", `${BIT_URL}/projects/13-programacion-basica/piedra-papel-o-tijera/piedra-papel-o-tijera.html`,
        "piedra, papel, tijera, juego, javascript, logica, condicionales, aleatorio, dom, js, programacion basica",
        "Bitácora", "bi-scissors", `${BIT_IMG}/proyectos/06-piedra-papel-tijera.png`,
        "El clásico duelo de azar y estrategia, reinterpretado con condicionales y números aleatorios."),












    // --- ADSO PRINCIPAL ---
    new Proyecto("ADSO Principal", `${ADSO_URL}/`,
        "adso, analisis, desarrollo, software, sena, portafolio, tecnologo, formacion, trimestres, ficha 3171608",
        "ADSO - Análisis", "bi-mortarboard", `${BIT_IMG}/proyectos/00-adso.png`,
        "Portafolio académico que recorre la formación tecnológica en análisis y desarrollo de software."),










    // --- TRIMESTRE 1 ---
    new Proyecto("ADSO Trimestre 1", `${ADSO_URL}/trimestre-1/index.html`,
        "trimestre 1, adso, sena, primer trimestre, analisis, requisitos, fundamentos, indice, ingenieria de software",
        "ADSO - Análisis", "bi-1-circle", `${BIT_IMG}/proyectos/00-adso.png`,
        "Índice del primer trimestre: los cimientos conceptuales del análisis de software."),
    new Proyecto("Elicitación de Requisitos", `${ADSO_URL}/trimestre-1/pages/01-elicitacion-requisitos.html`,
        "elicitacion, requisitos, ingenieria, software, entrevistas, levantamiento de requisitos, stakeholders, analisis, requerimientos, encuestas",
        "ADSO - Análisis", "bi-list-check", `${ADSO_IMG}/trimestre-1/01-elicitacion-requisitos.png`,
        "Técnicas para descubrir, con precisión, lo que los usuarios realmente necesitan del software."),
    new Proyecto("Lenguaje Unificado de Modelado (UML)", `${ADSO_URL}/trimestre-1/pages/02-unified-modeling-language.html`,
        "uml, unified, modeling, language, diagramas, modelado, diseño de software, casos de uso, clases, notacion, poo",
        "ADSO - Análisis", "bi-bounding-box", `${ADSO_IMG}/trimestre-1/02-unified-modeling-language.png`,
        "El estándar visual para diseñar y comunicar la arquitectura de sistemas de software."),
    new Proyecto("Teoría General de Sistemas", `${ADSO_URL}/trimestre-1/pages/03-teoria-general-sistemas.html`,
        "tgs, teoria, general, sistemas, entradas, salidas, procesos, retroalimentacion, entorno, enfoque sistemico, analisis",
        "ADSO - Análisis", "bi-diagram-3", `${ADSO_IMG}/trimestre-1/03-teoria-general-sistemas.png`,
        "Principios que permiten comprender cualquier organización como un conjunto de partes interdependientes."),
    new Proyecto("Modelos de Negocio", `${ADSO_URL}/trimestre-1/pages/04-business-models.html`,
        "business, models, modelos, negocio, canvas, propuesta de valor, emprendimiento, estrategia, clientes, ingresos",
        "ADSO - Análisis", "bi-briefcase", `${ADSO_IMG}/trimestre-1/04-business-model.png`,
        "Estructuras que explican cómo una organización crea, entrega y captura valor."),
    new Proyecto("Tecnologías de la Información y la Comunicación", `${ADSO_URL}/trimestre-1/pages/05-tics.html`,
        "tics, tecnologias, informacion, comunicacion, transformacion digital, internet, hardware, software, redes, digitalizacion",
        "ADSO - Análisis", "bi-pc-display", `${ADSO_IMG}/trimestre-1/05-tics.png`,
        "Un panorama de las herramientas digitales que transforman la sociedad y las organizaciones.",
        ["TICs", "TIC"]),
    new Proyecto("Propuestas y Presupuestos", `${ADSO_URL}/trimestre-1/pages/06-propuestas-y-presupuestos.html`,
        "propuestas, presupuestos, cotizacion, costos, estimacion, proyecto, cliente, tarifas, planeacion financiera, analisis",
        "ADSO - Análisis", "bi-cash-coin", `${ADSO_IMG}/trimestre-1/06-propuestas-y-presupuesto.png`,
        "Elaboración rigurosa de propuestas y presupuestos para proyectos de software."),
    new Proyecto("Especificación de Requisitos", `${ADSO_URL}/trimestre-1/pages/07-especificacion-requisitos.html`,
        "especificacion, requisitos, documento, srs, ieee 830, requerimientos funcionales, no funcionales, analisis, documentacion",
        "ADSO - Análisis", "bi-file-earmark-text", `${ADSO_IMG}/trimestre-1/07-especificacion-requisitos.png`,
        "Documento formal que traduce las necesidades del usuario en requisitos verificables.",
        ["SRS", "ERS"]),
    new Proyecto("Lineamientos de Proyecto", `${ADSO_URL}/trimestre-1/pages/08-lineamientos-de-proyecto.html`,
        "lineamientos, proyecto, reglas, normas, guia, gestion de proyectos, buenas practicas, metodologia, alcance, entregables",
        "ADSO - Análisis", "bi-rulers", `${ADSO_IMG}/trimestre-1/08-lineamientos-de-proyecto.png`,
        "Pautas esenciales que ordenan el alcance, los entregables y la ejecución de un proyecto."),
    new Proyecto("WorldSkills", `${ADSO_URL}/trimestre-1/world-skills/index.html`,
        "world, skills, worldskills, competencia, sena, desarrollo web, concurso, habilidades, web development, excelencia",
        "ADSO - Desarrollo", "bi-globe-americas", `${ADSO_IMG}/homepage/4-worldskills.PNG`,
        "Preparación para la competencia mundial de habilidades técnicas en desarrollo web."),











        // ============================================================
    // TRIMESTRE 2 (imágenes corregidas)
    // ============================================================
    new Proyecto("ADSO Trimestre 2", `${ADSO_URL}/trimestre-2/index.html`,
        "trimestre 2, adso, sena, segundo trimestre, planeacion, algoritmia, verificacion, modelos, indice",
        "ADSO - Análisis", "bi-2-circle", `${BIT_IMG}/proyectos/00-adso.png`,
        "Índice del segundo trimestre: lógica algorítmica, planeación y verificación de modelos."),
    new Proyecto("Pseudocódigo", `${ADSO_URL}/trimestre-2/01-pseudocodigo/index.html`,
        "pseudocodigo, logica, programacion, diagramas, diagramas de flujo, algoritmos, psint, estructuras de control, ejercicios",
        "ADSO - Diseño", "bi-code-square", `${ADSO_IMG}/trimestre-2/01-speudocodigo.png`,
        "Ejercicios que formalizan el pensamiento lógico antes de escribir la primera línea de código."),
    new Proyecto("Algoritmia y Estructuras de Datos", `${ADSO_URL}/trimestre-2/02-algoritmia/index.html`,
        "algoritmia, algoritmos, logica, estructuras, datos, arreglos, listas, pilas, colas, ordenamiento, busqueda, eda",
        "ADSO - Diseño", "bi-diagram-3", `${ADSO_IMG}/trimestre-2/02-algoritmia-y-estructuras-de-datos.PNG`,
        "Fundamentos para diseñar soluciones eficientes mediante algoritmos y estructuras de datos."),
    new Proyecto("Planeación de Actividades de Análisis", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/01-planear-actividades-analisis.html`,
        "planear, actividades, analisis, cronograma, planificacion, tareas, wbs, gestion, fases, proyecto de software",
        "ADSO - Análisis", "bi-calendar-check", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/01-planear-actividades-analisis.png`,
        "Método para organizar, secuenciar y asignar las actividades de la fase de análisis."),
    new Proyecto("Planificación con Scrum", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/02-planificacion-scrum.html`,
        "scrum, planificacion, agiles, sprint, backlog, product owner, scrum master, roles, ceremonias, daily, metodologia agil",
        "ADSO - Análisis", "bi-kanban", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/02-planificacion-scrum.png`,
        "Marco ágil que organiza el trabajo en ciclos breves, iterativos y colaborativos."),
    new Proyecto("Modelos de Ciclo de Vida del Software", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/03-modelos-ciclo-de-vida-software.html`,
        "ciclo, vida, software, modelos, cascada, espiral, incremental, prototipado, sdlc, fases, desarrollo, metodologia",
        "ADSO - Análisis", "bi-arrow-repeat", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/03-modelos-ciclo-de-vida-software.png`,
        "Comparativa de los enfoques que gobiernan las etapas de creación del software.",
        ["SDLC"]),
    new Proyecto("Proceso Unificado Racional (RUP)", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/04-proceso-unificado-racional.html`,
        "rup, proceso, unificado, racional, rational unified process, iterativo, fases, inception, elaboracion, construccion, transicion, uml",
        "ADSO - Análisis", "bi-diagram-2", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/04-proceso-unificado-racional.png`,
        "Metodología iterativa y dirigida por casos de uso para proyectos de gran envergadura.",
        ["RUP"]),
    new Proyecto("Metodologías Ágiles", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/05-metodologias-agiles.html`,
        "agiles, metodologias, scrum, kanban, xp, extreme programming, manifiesto agil, iteraciones, lean, colaboracion",
        "ADSO - Análisis", "bi-lightning", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/05-metodologias-agiles.png`,
        "Principios y prácticas que privilegian la adaptación, la entrega continua y las personas."),
    new Proyecto("Planeación de Proyectos Informáticos", `${ADSO_URL}/trimestre-2/03-planeacion-de-actividades/pages/06-planeacion-proyectos-informaticos.html`,
        "planeacion, proyectos, informaticos, gestion de proyectos, recursos, riesgos, cronograma, alcance, pmbok, costos",
        "ADSO - Análisis", "bi-clipboard-data", `${ADSO_IMG}/trimestre-2/03-planeacion-de-actividades/06-planeacion-proyectos-informaticos-png.PNG`,
        "Estrategias para definir alcance, recursos y riesgos en proyectos tecnológicos."),
    new Proyecto("Verificación de Modelos", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/01-verificacion-modelos.html`,
        "verificacion, modelos, validacion, calidad, revision, consistencia, uml, analisis, diagramas, aseguramiento",
        "ADSO - Diseño", "bi-check2-square", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/01-verificacion-modelos.png`,
        "Criterios para comprobar que los modelos de análisis son correctos, completos y coherentes."),
    new Proyecto("Reglas de Consistencia", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/02-reglas-de-consistencia.html`,
        "reglas, consistencia, modelos, coherencia, validacion, diagramas, uml, integridad, verificacion, calidad",
        "ADSO - Diseño", "bi-shield-check", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/02-reglas-de-consistencia.png`,
        "Normas que garantizan la coherencia entre los distintos diagramas de un sistema."),
    new Proyecto("Modelado de Funciones", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/03-modelado-de-funciones.html`,
        "modelado, funciones, casos, uso, actores, uml, requisitos funcionales, diagramas, sistema, escenarios",
        "ADSO - Diseño", "bi-bezier", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/03-modelado-de-funciones.png`,
        "Representación de las funciones de un sistema mediante actores y casos de uso."),
    new Proyecto("Modelado de Funciones: Clínica Dental", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/04-modelado-de-funciones-caso-clinica-dental.html`,
        "clinica, dental, modelado, funciones, caso, estudio de caso, casos de uso, diagramas de clase, uml, odontologia, salud",
        "ADSO - Diseño", "bi-hospital", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/04-modelado-de-funciones-caso-clinica-dental.png`,
        "Estudio de caso que aplica el modelado de funciones a la gestión de una clínica."),
    new Proyecto("Recursos de Verificación", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/05-recursos.html`,
        "recursos, verificacion, material de apoyo, herramientas, referencias, modelos, guias, documentacion, plantillas, consulta",
        "ADSO - Diseño", "bi-folder", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/05-recursos.png`,
        "Selección de materiales de apoyo para verificar y validar modelos de software."),
    new Proyecto("Plantilla de Proyectos", `${ADSO_URL}/trimestre-2/04-verificacion-de-modelos/pages/06-plantilla-proyectos.html`,
        "plantilla, proyectos, formato, template, documentacion, estructura, entregables, modelo de documento, guia, estandar",
        "ADSO - Diseño", "bi-file-earmark-code", `${ADSO_IMG}/trimestre-2/04-verificacion-de-modelos/06-plantilla-proyectos.png`,
        "Formato base que estandariza la presentación y documentación de proyectos académicos."),











    // ============================================================
    // TRIMESTRE 3 (reemplaza por completo el bloque anterior)
    // ============================================================
    new Proyecto("ADSO Trimestre 3", `${ADSO_URL}/trimestre-3/index.html`,
        "trimestre 3, adso, sena, tercer trimestre, investigacion, javascript, bases de datos, python, prueba tecnica, indice",
        "ADSO - Desarrollo", "bi-3-circle", `${ADSO_IMG}/trimestre-3/index.html.png`,
        "Índice del tercer trimestre: investigación, JavaScript, bases de datos, Python y evaluación técnica."),

    // --- 01 Investigación ---
    new Proyecto("Introducción a la Investigación", `${ADSO_URL}/trimestre-3/01-investigacion/pages/01-introduccion-investigacion.html`,
        "investigacion, introduccion, metodo cientifico, metodologia, investigacion aplicada, conceptos, problema, objetivos, academico",
        "ADSO - Análisis", "bi-journal-richtext", `${ADSO_IMG}/trimestre-3/01-investigacion/01-introduccion-investigacion.png`,
        "Primer acercamiento al método científico y a la investigación aplicada al desarrollo de software."),
    new Proyecto("Guía de Estructura de la Investigación", `${ADSO_URL}/trimestre-3/01-investigacion/pages/02-guia-estructura-investigacion.html`,
        "guia, estructura, investigacion, informe, planteamiento del problema, justificacion, marco teorico, metodologia, redaccion, academico",
        "ADSO - Análisis", "bi-signpost-split", `${ADSO_IMG}/trimestre-3/01-investigacion/02-guia-estructura-investigacion.png`,
        "Esquema ordenado para planear, redactar y presentar un trabajo de investigación con rigor."),
    new Proyecto("Caso Bienestar a la Mano", `${ADSO_URL}/trimestre-3/01-investigacion/pages/03-caso-bienestar-a-la-mano.html`,
        "bienestar a la mano, caso, estudio de caso, investigacion, proyecto, practica, analisis, propuesta, aplicacion, sena",
        "ADSO - Análisis", "bi-heart-pulse", `${ADSO_IMG}/trimestre-3/01-investigacion/03-caso-bienestar-a-la-mano.png`,
        "Caso de estudio que lleva la investigación a un proyecto real: Bienestar a la Mano."),
    new Proyecto("Diseño de la Investigación", `${ADSO_URL}/trimestre-3/01-investigacion/pages/04-dise%C3%B1o-investigacion.html`,
        "diseño, investigacion, metodologia, enfoque, muestra, instrumentos, encuestas, entrevistas, variables, cualitativo, cuantitativo",
        "ADSO - Análisis", "bi-compass", `${ADSO_IMG}/trimestre-3/01-investigacion/04-diseno-investigacion.png`,
        "Decisiones metodológicas que definen enfoque, muestra e instrumentos de una investigación sólida."),
    new Proyecto("Normas APA", `${ADSO_URL}/trimestre-3/01-investigacion/pages/05-normas-apa.html`,
        "normas apa, apa, citas, referencias, bibliografia, formato, trabajos academicos, redaccion, citacion, investigacion",
        "ADSO - Análisis", "bi-quote", `${ADSO_IMG}/trimestre-3/01-investigacion/05-normas-apa.png`,
        "Guía de citación y referencias para presentar trabajos académicos con formato impecable."),

    // --- 02 JavaScript ---
    new Proyecto("JavaScript", `${ADSO_URL}/trimestre-3/02-javascript/index.html`,
        "javascript, basico, programacion, js, variables, funciones, condicionales, ciclos, dom, ecmascript, ejercicios, prompt",
        "ADSO - Desarrollo", "bi-filetype-js", `${ADSO_IMG}/trimestre-3/02-javascript.png`,
        "Fundamentos del lenguaje que da vida a la web: variables, funciones y lógica.",
        ["JS"]),

    // --- 03 Bases de datos ---
    new Proyecto("Modelado de Artefactos de Software", `${ADSO_URL}/trimestre-3/03-databases/pages/01-modelado-artefactos-software.html`,
        "modelado, artefactos, software, diagramas, uml, entidad relacion, modelo de datos, diseño, bases de datos, documentacion",
        "ADSO - Diseño", "bi-boxes", `${ADSO_IMG}/trimestre-3/03-databases/01-modelado-artefactos-software.png`,
        "Representación visual de los elementos que componen un sistema antes de construirlo."),
    new Proyecto("Introducción a las Bases de Datos", `${ADSO_URL}/trimestre-3/03-databases/pages/02-introduccion-bases-de-datos.html`,
        "bases de datos, introduccion, db, dbms, sgbd, relacional, tablas, registros, llaves, mysql, almacenamiento de datos",
        "ADSO - Diseño", "bi-database", `${ADSO_IMG}/trimestre-3/03-databases/02-introduccion-bases-de-datos.png`,
        "Conceptos esenciales para almacenar, organizar y recuperar información de forma estructurada.",
        ["BD", "DB"]),
    new Proyecto("Sintaxis SQL", `${ADSO_URL}/trimestre-3/03-databases/pages/03-sintaxis-sql.html`,
        "sql, sintaxis, consultas, select, insert, update, delete, joins, ddl, dml, mysql, bases de datos",
        "ADSO - Desarrollo", "bi-filetype-sql", `${ADSO_IMG}/trimestre-3/03-databases/03-sintaxis-sql.png`,
        "El lenguaje de consultas que permite crear, leer y transformar datos relacionales.",
        ["SQL"]),
    new Proyecto("XAMPP", `${ADSO_URL}/trimestre-3/03-databases/pages/04-xampp.html`,
        "xampp, servidor local, apache, mysql, phpmyadmin, instalacion, localhost, bases de datos, php, entorno de desarrollo",
        "ADSO - Desarrollo", "bi-hdd-network", `${ADSO_IMG}/trimestre-3/03-databases/04-xampp.png`,
        "Entorno local de servidor y base de datos para probar aplicaciones web."),

    // --- 04 Python ---
    new Proyecto("Python", `${ADSO_URL}/trimestre-3/04-python/index.html`,
        "python, programacion, backend, variables, funciones, listas, diccionarios, sintaxis, scripts, lenguaje, py",
        "ADSO - Desarrollo", "bi-filetype-py", `${ADSO_IMG}/trimestre-3/04-python.png`,
        "Introducción a un lenguaje versátil y legible, base del desarrollo backend."),

    // --- 05 Prueba técnica ---
    new Proyecto("Prueba Técnica", `${ADSO_URL}/trimestre-3/05-prueba-tecnica/index.html`,
        "prueba, tecnica, examen, logica, javascript, evaluacion, ejercicios, algoritmos, resolucion de problemas, js, practica",
        "ADSO - Desarrollo", "bi-clipboard-check", `${ADSO_IMG}/trimestre-3/05-prueba-tecnica.png`,
        "Evaluación práctica que mide la destreza lógica y el dominio técnico adquirido."),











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
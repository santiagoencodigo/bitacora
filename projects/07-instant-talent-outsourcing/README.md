# Instant Talent Outsourcing S.A.S

Sitio corporativo demostrativo para una empresa colombiana ficticia de gestión humana. Presenta sus servicios de reclutamiento y selección, capacitación y desarrollo, y outsourcing operativo en una experiencia responsive de una sola página.

> **Vista previa local:** [Abrir `index.html`](./index.html) · **Despliegue esperado:** [Instant Talent en GitHub Pages](https://santiagoencodigo.github.io/bitacora/projects/07-instant-talent-outsourcing/). El repositorio remoto es `santiagoencodigo/bitacora`, pero no se encontró una configuración de Pages o un flujo de publicación verificable durante la preparación; esta URL es la esperada si el repositorio publica su rama o carpeta raíz.

![Identidad visual de Instant Talent](./img/01-logo-instant-talent.png)

## Propósito y objetivos

- Comunicar una propuesta de gestión humana centrada en las personas y conectada con resultados de negocio.
- Presentar misión, visión, propósito, servicios, valores, objetivos, políticas, estrategias, proceso y equipo.
- Facilitar que clientes potenciales contacten al equipo desde una interfaz clara y accesible.
- Funcionar al copiar esta carpeta a un servidor estático, sin instalación ni compilación.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| HTML5 | Estructura semántica, metadatos, formulario nativo y datos estructurados de Organization. |
| CSS moderno | Diseño mobile-first, tokens, Grid, Flexbox, animaciones y estados adaptables. |
| JavaScript vanilla | Menú móvil, observadores de intersección, scrollspy, progreso, contadores y simulación del formulario. |
| Google Fonts | DM Sans y Manrope, cargadas desde Google Fonts. |
| SVG inline | Iconografía decorativa y enlaces de redes; no requiere archivos o paquetes de iconos. |

No se usan frameworks, librerías JavaScript, dependencias de terceros, herramientas de compilación ni servicios backend. Google Fonts es la única dependencia externa.

## Estructura

```text
07-instant-talent-outsourcing/
├── index.html
├── style.css
├── main.js
├── README.md
└── img/
    ├── 01-logo-instant-talent.png
    └── 02-politicas.png
```

Los dos PNG son recursos locales incluidos en la carpeta; no se solicitan imágenes a sitios externos. Las únicas rutas de imagen usadas por la página son `./img/01-logo-instant-talent.png` y `./img/02-politicas.png`.

## Animación y técnicas

| Técnica | Elementos | Implementación |
| --- | --- | --- |
| Revelado de entrada | Títulos, tarjetas, texto e imagen de políticas | `IntersectionObserver`, una sola vez; variantes de opacidad, desplazamiento, zoom y desenfoque. |
| Aparición escalonada | Tarjetas y pasos | Retardos CSS sutiles en grupos de elementos. |
| Órbita y resplandor | Gráfico del hero | CSS, con movimiento pausado; parallax pequeño coordinado con `requestAnimationFrame` solo en escritorio. |
| Máscara, zoom y parallax | Ilustración de políticas | Revelado con máscara CSS, escala sutil al pasar el puntero y parallax leve en escritorio. |
| Indicador de lectura | Franja superior | Progreso del documento calculado en un único callback de scroll con `requestAnimationFrame`. |
| Scrollspy y contador | Navegación y objetivos | `IntersectionObserver`; los objetivos son metas de la empresa ficticia, no resultados reportados. |
| Interacción de tarjetas | Servicios, proceso y equipo | Elevación leve en dispositivos con puntero; se elimina en dispositivos táctiles. |
| Movimiento reducido | Documento completo | `prefers-reduced-motion` elimina movimiento no esencial y muestra el contenido sin depender de animaciones. |

No se incluye marquee ni preloader: se priorizan lectura inmediata, rendimiento y movimiento moderado.

## Diseño responsive

La hoja de estilos es mobile-first y agrupa los breakpoints al final del archivo:

| Ancho | Ajustes principales |
| --- | --- |
| Base móvil | Una columna, menú desplegable y controles de formulario adaptados a pantalla estrecha. |
| 480 px | Acciones del hero en línea, campos en dos columnas y footer en cuadrícula. |
| 768 px | Navegación horizontal, hero y secciones en dos columnas, proceso en cinco pasos. |
| 1024 px | Más aire y proporciones amplias para tarjetas, políticas y gráficos. |
| 1280 px | Tipografía, hero y espacios optimizados para pantallas grandes. |

La página usa `clamp()` para tipografía y espacios fluidos, una cuadrícula de contenido de hasta 1200 px y tarjetas que se adaptan automáticamente.

## Interacciones JavaScript

- Menú móvil con `aria-expanded`, atributo `hidden`, foco inicial, ciclo de foco con Tab, cierre con Escape, clic exterior, selección de enlace y cambio a escritorio; el scroll se bloquea mientras está abierto.
- Header compacto, barra de progreso y botón de volver arriba, actualizados en un solo ciclo `requestAnimationFrame`.
- Navegación activa por sección mediante `IntersectionObserver`; los enlaces conservan su navegación nativa por anclas.
- Animaciones de entrada y contadores de objetivos activados al entrar en pantalla.
- Formulario con validación HTML y una respuesta accesible en `role="status"`. La demostración no envía ni almacena datos; se registra en consola únicamente el tipo de evento y el servicio seleccionado.
- Los enlaces con `data-cta` registran identificador y hora ISO en la consola. No se envían eventos a una plataforma de analítica.
- Año del aviso legal actualizado automáticamente.

## Accesibilidad

- Idioma `es-CO`, enlace para saltar al contenido, landmarks semánticos y encabezados jerárquicos con un único `h1`.
- Las diez secciones usan `aria-labelledby`; los iconos decorativos se ocultan a tecnologías de asistencia.
- Foco visible, navegación de teclado, etiquetas asociadas a cada campo, mensajes de estado accesibles y controles con nombres descriptivos.
- Contraste de texto claro sobre fondos oscuros y señales además del color para estados activos.
- Alt descriptivo en la ilustración de políticas; dimensiones explícitas, carga diferida y decodificación asíncrona en imágenes no prioritarias.
- El movimiento respeta `prefers-reduced-motion`; los efectos hover pesados se desactivan en pantallas táctiles.

## Vista previa y capturas

- [Vista previa del documento](./index.html)
- [Logo local](./img/01-logo-instant-talent.png)
- [Ilustración de políticas](./img/02-politicas.png)

No se incluyen capturas de pantalla. La URL prevista para la publicación es `https://santiagoencodigo.github.io/bitacora/projects/07-instant-talent-outsourcing/`; la disponibilidad de GitHub Pages y su carpeta de publicación deben confirmarse en la configuración del repositorio.

## Ejecución y comprobaciones

Abre `index.html` en un navegador o sirve la carpeta con cualquier servidor estático. No hay paso de build.

La implementación se revisa con validaciones locales de sintaxis, rutas y estructura. No se han medido puntuaciones Lighthouse; conviene comprobar en un despliegue real las métricas de rendimiento, el contraste automatizado, los metadatos de vista previa y la accesibilidad con teclado/lector de pantalla.

## Próximas mejoras

- Integrar un endpoint de contacto seguro y un flujo de consentimiento de datos antes de recopilar información real.
- Sustituir perfiles y destinos sociales de demostración por identidades autorizadas.
- Confirmar la publicación de GitHub Pages y ajustar la URL canónica si cambia el destino.
- Añadir pruebas automatizadas de accesibilidad y rendimiento en el entorno de despliegue.

## Créditos y licencia

Contenido y perfiles corporativos ficticios creados para este proyecto demostrativo. Autor: [Santiago](https://github.com/santiagoencodigo). Uso educativo y demostrativo; no se ofrece garantía ni asesoría legal o laboral.

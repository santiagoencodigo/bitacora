# 01-changelog.md

## Commit relacionado

`3.1.4-2 - code: ./projects/04-portfolio/ update index.html & style.css with Responsive and 3 Projects of Portfolio & languages progress`

## Descripción del cambio

Este documento registra la actualización del portafolio personal. El sitio partió de la plantilla de un curso de HTML y CSS, y conservaba buena parte de esa estructura genérica. La actualización busca personalizarlo, presentar con más contexto los proyectos más representativos y facilitar el acceso a sus versiones publicadas.

Los cambios responden a estos objetivos:

1. Mostrar imágenes representativas de los proyectos.
2. Incluir enlaces para visitar los proyectos en vivo.
3. Explicar el propósito, el proceso y los aprendizajes de cada proyecto.
4. Aplicar estos cambios a los tres proyectos más grandes: Análisis y Desarrollo de Software (ADSO), Bitácora de desarrollo web y OperPan.

## Tabla de contenido

- [Commit relacionado](#commit-relacionado)
- [Descripción del cambio](#descripción-del-cambio)
- [Motivación](#motivación)
- [Cambios en `index.html`](#cambios-en-indexhtml)
  - [Imágenes, contexto y enlaces de los proyectos](#imágenes-contexto-y-enlaces-de-los-proyectos)
  - [Tecnologías de los proyectos](#tecnologías-de-los-proyectos)
  - [Iconos y progreso de aprendizaje](#iconos-y-progreso-de-aprendizaje)
  - [Conclusión](#conclusión)
- [Cambios en `style.css`](#cambios-en-stylecss)
  - [Tarjetas en una columna](#tarjetas-en-una-columna)
  - [Presentación adaptativa de cada tarjeta](#presentación-adaptativa-de-cada-tarjeta)
  - [Estilo de los badges tecnológicos](#estilo-de-los-badges-tecnológicos)
- [Qué son los iconos y cómo se usan](#qué-son-los-iconos-y-cómo-se-usan)

## Motivación

El portafolio se creó a partir de un curso de HTML y CSS. La plantilla sirvió para aprender y construir una primera versión, pero quería que el sitio reflejara mejor mi recorrido y se sintiera más mío. Por eso reemplacé las tarjetas genéricas por descripciones de proyectos reales, con sus imágenes, tecnologías y enlaces.

Los tres proyectos muestran partes distintas de mi formación:

- **ADSO:** mi cuaderno digital de apuntes del tecnólogo, organizado alrededor del ciclo de vida del software y en desarrollo continuo.
- **Bitácora de desarrollo web:** el registro de cursos, ejercicios y proyectos que he realizado de forma autónoma, incluida la lógica de Mokepon y mis primeros trabajos con CSS.
- **OperPan:** un sistema de gestión de personal realizado como proyecto formativo en equipo, con participación en análisis, documentación, codificación y QA.

## Cambios en `index.html`

### Imágenes, contexto y enlaces de los proyectos

Cada tarjeta usa una imagen local con texto alternativo descriptivo. `loading="lazy"` permite aplazar la carga hasta que la imagen se acerca a la pantalla; `decoding="async"` permite que el navegador la procese sin bloquear la presentación del resto del contenido.

El contenido se agrupa dentro de `.project__content`, separado de la imagen para que CSS pueda colocarlos uno al lado del otro en pantallas amplias y apilarlos en móvil.

```html
<article class="project">
    <!-- Vista previa del proyecto; el texto alternativo describe lo que muestra. -->
    <img
        class="project__image"
        src="../../assets/img/proyectos/00-adso.png"
        alt="Vista del sitio de apuntes de Análisis y Desarrollo de Software"
        loading="lazy"
        decoding="async">

    <!-- Agrupa la descripción, los aprendizajes, las tecnologías y el enlace. -->
    <div class="project__content">
        <h3 class="project__title">Análisis y Desarrollo de Software</h3>
        <p class="project__description">
            Mi cuaderno digital del tecnólogo ADSO, con apuntes desde el primer
            trimestre hasta el séptimo y contenidos organizados alrededor del
            ciclo de vida del software.
        </p>

        <!-- Enlace directo al proyecto publicado, abierto en una pestaña nueva. -->
        <div class="project__links">
            <a
                href="https://santiagoencodigo.github.io/analisis-y-desarrollo-de-software/"
                class="project__link"
                target="_blank"
                rel="noopener noreferrer">
                Ver proyecto
            </a>
        </div>
    </div>
</article>
```

Los enlaces también están configurados para Bitácora y OperPan. Al abrirlos con `target="_blank"`, `rel="noopener noreferrer"` evita que la página externa pueda controlar la pestaña que abrió el enlace.

### Tecnologías de los proyectos

Las tecnologías aparecen como badges dentro de cada tarjeta. Cada badge combina un icono decorativo con el nombre legible de la tecnología. La etiqueta accesible `aria-label` describe el grupo.

```html
<!-- Agrupa las tecnologías asociadas al proyecto ADSO. -->
<div class="project__technologies" aria-label="Tecnologías utilizadas">
    <!-- El icono acompaña al texto; se oculta a lectores de pantalla para no duplicarlo. -->
    <span class="tag">
        <i class="bi bi-filetype-html" aria-hidden="true"></i>HTML5
    </span>
    <span class="tag">
        <i class="bi bi-filetype-css" aria-hidden="true"></i>CSS3
    </span>
    <span class="tag">
        <i class="bi bi-filetype-js" aria-hidden="true"></i>JavaScript
    </span>
    <span class="tag">
        <i class="bi bi-bootstrap" aria-hidden="true"></i>Bootstrap
    </span>
</div>
```

En OperPan también se muestran Python, Django, MySQL y SQLite3. Se usa el icono de base de datos para MySQL y SQLite3 y un icono de capas para Django, ya que el conjunto de iconos no ofrece necesariamente un logotipo oficial para cada tecnología.

## Cambios en `style.css`

### Tarjetas en una columna

La cuadrícula de proyectos tiene una sola columna. Así, cada tarjeta ocupa el ancho disponible y los tres proyectos se muestran en filas, en lugar de quedar estrechos en tres columnas.

```css
.projects__grid {
    padding: 0 20px;
    display: grid;
    /* Una sola columna mantiene cada proyecto en su propia fila. */
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    align-items: stretch;
}
```

### Presentación adaptativa de cada tarjeta

En escritorio, cada tarjeta usa dos columnas: imagen y contenido. A partir de `1024px` de ancho, la tarjeta pasa a una columna y la imagen se muestra arriba, para conservar espacio legible para el texto.

```css
.project {
    display: grid;
    /* Reserva espacio para la imagen y da algo más de ancho al contenido. */
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: 32px;
    align-items: stretch;
    min-width: 0;
}

.project__image {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    max-height: 460px;
    object-fit: cover;
    align-self: center;
    border-radius: 10px;
}

@media (max-width: 1024px) {
    .project {
        /* En pantallas medianas y pequeñas, imagen y texto se apilan. */
        grid-template-columns: minmax(0, 1fr);
        gap: 0;
        padding: 24px;
    }

    .project__image {
        aspect-ratio: 16 / 9;
        max-height: none;
        margin-bottom: 20px;
    }
}
```

### Estilo de los badges tecnológicos

Los badges usan Flexbox para alinear el icono con su etiqueta. El contenedor permite que los badges pasen a la siguiente línea cuando no caben en el ancho disponible.

```css
.project__technologies {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 24px;
}

.tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 999px;
}

.tag i {
    font-size: 16px;
    line-height: 1;
}
```

## Iconos y progreso de aprendizaje

Un icono es un símbolo visual que representa una idea o elemento, por ejemplo, un tipo de archivo o una base de datos. En este portafolio se utiliza **Bootstrap Icons**, una colección de iconos vectoriales que se puede cargar como fuente de iconos y utilizar con clases CSS.

La hoja de estilos de Bootstrap Icons se incluye en el `<head>` de `index.html` desde jsDelivr:

```html
<!-- Carga las clases y la fuente de iconos de Bootstrap Icons desde jsDelivr. -->
<link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
```

Por ejemplo, `bi bi-filetype-html` muestra el icono de HTML y `bi bi-filetype-js` el de JavaScript. El texto sigue indicando el nombre de la tecnología; el icono es un apoyo visual y se marca `aria-hidden="true"` para que un lector de pantalla no repita información.

Los mismos iconos se reutilizan en la sección de progreso para identificar visualmente cada habilidad. Las barras tienen `role="progressbar"` y atributos `aria-valuemin`, `aria-valuemax` y `aria-valuenow` para exponer el valor a tecnologías de asistencia.

```html
<!-- El icono identifica la tecnología y el texto conserva el nombre accesible. -->
<h4 class="skill__name">
    <i class="bi bi-filetype-html skill__icon" aria-hidden="true"></i>
    HTML5 y Semántica
</h4>

<!-- El valor visible y el valor ARIA coinciden con el ancho definido en CSS. -->
<div
    class="skill__bar"
    role="progressbar"
    aria-label="HTML5 y Semántica"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow="85">
    <div class="skill__progress skill__progress--html"></div>
</div>
<span class="skill__porcentage">85%</span>
```

Los porcentajes representan el nivel de aprendizaje indicado en el portafolio, no una medición automática. Las clases de progreso de `style.css` determinan visualmente el ancho de cada barra.

```css
.skill__icon {
    /* Mantiene visibles y alineados los iconos junto al nombre de la habilidad. */
    color: var(--main_color_primary);
    font-size: 22px;
    line-height: 1;
}

/* El ancho de cada barra coincide con el porcentaje mostrado en el HTML. */
.skill__progress--html {
    width: 85%;
}

.skill__progress--css {
    width: 70%;
}

.skill__progress--js {
    width: 35%;
}

.skill__progress--python {
    width: 20%;
}

.skill__progress--php {
    width: 10%;
}
```

## Conclusión

Esta actualización transforma una plantilla de aprendizaje en una presentación más personal de mi recorrido. Las imágenes, los enlaces y el contexto ayudan a entender el propósito y el alcance de ADSO, Bitácora y OperPan; el diseño adaptable y los iconos hacen que la información sea más clara en distintos dispositivos. El portafolio queda preparado para seguir creciendo junto con mis proyectos y conocimientos.

# 01-changelog.md

**Commit:** `3.1.3-2 - feat: ./projects/03-google-clone/ update index.html, main.css, main.js & create 01-changelog.md, data.js, imagenes.html, results.html`

## 📝 Resumen General
En esta actualización, el proyecto **Google Clone** ha dejado de ser una simple réplica estática para convertirse en un buscador dinámico y personalizado de mi portafolio. Se implementó Programación Orientada a Objetos (POO) mediante una clase constructora para gestionar los proyectos. Se añadieron nuevas vistas (`results.html`, `imagenes.html`), un motor de búsqueda inteligente con algoritmo de puntuación, un modo oscuro/claro persistente, y un rediseño visual con tipografía elegante estilo periódico y un feed de imágenes estilo Pinterest.

---

## 📑 Tabla de Contenido
1. [Contexto y Motivación](#1-contexto-y-motivación)
2. [Estructura de Archivos](#2-estructura-de-archivos)
3. [Decisiones Iniciales y Requerimientos](#3-decisiones-iniciales-y-requerimientos)
4. [Entendiendo la POO (Programación Orientada a Objetos)](#4-entendiendo-la-poo-programación-orientada-a-objetos)
5. [El "Aha!" Moment: Aplicando POO a mis Proyectos](#5-el-aha-moment-aplicando-poo-a-mis-proyectos)
6. [Renderizado Dinámico: HTML y JavaScript](#6-renderizado-dinámico-html-y-javascript)
7. [Lógica del Motor de Búsqueda](#7-lógica-del-motor-de-búsqueda)
8. [Proceso de Recolección de Datos](#8-proceso-de-recolección-de-datos)
9. [Diseño Visual y Pendientes](#9-diseño-visual-y-pendientes)
10. [Aprendizaje y Emoción](#10-aprendizaje-y-emoción)
11. [Futuro: Data.js y el Sitemap](#11-futuro-datajs-y-el-sitemap)
12. [Análisis de los Archivos Modificados](#12-análisis-de-los-archivos-modificados)
13. [Conclusiones](#13-conclusiones)

---

## 1. Contexto y Motivación
Hoy es **6 de diciembre de 2026**. Decidí regresar a mi proyecto de Bitácora, específicamente al `03-google-clone`, porque siento que ha quedado en el pasado. Esta era la versión vieja del proyecto:

<img src="./assets/img/proyectos/04-google-clone-2-old.png" alt="Versión vieja del Google Clone" width="600">

Quería actualizarlo a lo que soy hoy en día, aplicando nuevas tecnologías, una mejor arquitectura y una experiencia de usuario mucho más rica. El objetivo ya no era solo "clonar" a Google visualmente, sino crear un **buscador real** para todos mis proyectos.

## 2. Estructura de Archivos
En este punto del desarrollo, la estructura de la carpeta `./projects/03-google-clone/` quedó así:

```text
./projects/03-google-clone/
├── index.html          # Interfaz principal de búsqueda
├── results.html        # Vista de resultados de búsqueda (lista)
├── imagenes.html       # Vista de resultados visuales (masonry)
├── main.css            # Estilos globales y variables
├── main.js             # Lógica de la página principal y tema oscuro
├── data.js             # Base de datos de proyectos (Clase y Objetos)
└── 01-changelog.md     # Este documento
```

## 3. Decisiones Iniciales y Requerimientos
Antes de programar, establecí claramente lo que quería lograr en esta iteración:

> "Ahora bien, te pediré que analices los archivos css y html de mi proyecto google clone... Quiero hacer unos cambios bastantes interesantes! Vamos a utilizar bootstrap y javascript ahora... quiero que utilices bootstrap y muestres un modal... quiero agregarle funcionalidad al boton me siento con suerte... Que se pueda escribir el input de texto y que se trate de autocompletar... Aplicale mejoras de diseño al CSS y agregale lo responsividad... Quiero que cuando se le de a alguna opción de busqueda lo abra con blank... Seria bueno simular... crear otro HTML en donde se simule como el GOOGLE cuando aparece en los resultados de busqueda..."

*(Este texto resume el prompt original que utilicé como base para dirigir el desarrollo de esta versión).*

## 4. Entendiendo la POO (Programación Orientada a Objetos)
Durante mi curso de JavaScript, aprendí conceptos que cambiaron mi forma de ver el código:
*   **¿Qué es una Clase?** Es como un "molde" o un "plano" para crear cosas. No es la cosa en sí, sino la definición de cómo debe ser.
*   **¿Qué es un Objeto?** Es la "cosa" real creada a partir de ese molde (una instancia de la clase). Tiene propiedades (características) y métodos (acciones).
*   **¿Qué es POO?** Es un paradigma de programación que organiza el código en torno a estos objetos, haciendo que el software sea más fácil de mantener, escalar y entender.

## 5. El "Aha!" Moment: Aplicando POO a mis Proyectos
Hasta hace poco, no había pensado en cómo aplicar la POO en mis proyectos reales. Sin embargo, se me ocurrió que **todos mis proyectos comparten la misma estructura**: un título, una URL, palabras clave, una categoría, una imagen, etc.

Entonces, creé una **Clase Constructora** llamada `Proyecto` en el archivo `data.js`. En lugar de escribir HTML repetitivo por cada proyecto, ahora solo instancio objetos usando `new Proyecto(...)`. Esto es un cambio de paradigma total para mí.

## 6. Renderizado Dinámico: HTML y JavaScript
Ahora el HTML casi no tiene contenido duro sobre los proyectos. 
*   `index.html` solo tiene el contenedor del input.
*   `main.js` se encarga de leer el objeto, escuchar cuando el usuario escribe y renderizar las sugerencias con la imagen (`<img src="...">`) en el autocompletado.
*   `results.html` y `imagenes.html` tienen scripts embebidos que iteran sobre el array `baseDatosProyectos`. A través de `document.createElement('div')`, construyen las tarjetas (cards) inyectando el HTML con los datos del objeto (`res.title`, `res.url`, `res.image`).

## 7. Lógica del Motor de Búsqueda
Para que la búsqueda sea "inteligente" y no un simple `includes()`, implementé un **sistema de puntuación (Score)**:
1.  **Normalización:** Se eliminan acentos y se pasa a minúsculas.
2.  **Puntuación:** Si la palabra coincide exactamente con el título, suma 300 puntos. Si coincide con las palabras clave (keywords), suma 200. Si coincide con los "aliases" (abreviaturas como "TGS" o "RUP"), suma 250.
3.  **Tokens:** Si la búsqueda tiene varias palabras (ej. "proyecto sena"), se dividen y se puntúa cada palabra por separado.
4.  **Ordenamiento:** Los resultados se ordenan de mayor a menor puntaje y se muestran los primeros 15.

## 8. Proceso de Recolección de Datos
Hice un proceso manual de recolección de todos los links que tengo desplegados (repositorios de Bitácora y ADSO). Luego, utilicé a **Claude Sonnet 3.5** para que, a partir de mi clase constructora, generara el archivo `data.js` completo. Le pedí que inventara descripciones atractivas, palabras clave relacionadas, e incluso alias lógicos. Fue un trabajo en equipo entre mi estructura y la IA.

## 9. Diseño Visual y Pendientes
Quería un diseño elegante, así que forcé una tipografía estilo New York Times (`Playfair Display`) en todo el proyecto. También implementé un switch de modo oscuro/claro persistente y un rediseño de tarjeta moderna. 
Pensé en un diseño estilo **Pinterest** para `imagenes.html`. Aunque ya está implementado el sistema de columnas y proporciones aleatorias (tall, wide, square), **queda pendiente para la próxima iteración**:
*   Corregir la distribución de la "tarjeta de búsqueda" en `results.html` y `imagenes.html`. Siento que el input y las pestañas están un poco desorganizados visualmente en esas vistas y requieren más ajustes de padding y alineación.

## 10. Aprendizaje y Emoción
Últimamente he estado realizando un curso de JavaScript, y esto me ha abierto la mente. Aprender a construir clases y objetos me permitió dar este salto. 

Me emociona mucho tener `data.js`. Siento que es una pieza de código que podré reutilizar en diferentes trabajos futuros. **Es la primera vez que hago algo mío, desde cero, aplicando POO de forma real y funcional**. Me siento orgulloso de ver cómo una lógica bonita y limpia reemplaza cientos de líneas de HTML repetitivo.

## 11. Futuro: Data.js y el Sitemap
En el futuro, tendré que actualizar `data.js` con el contenido nuevo que vaya creando. 

Además, me surgió una duda: `data.js` se puede utilizar para actualizar el `sitemap.xml` que tengo en mi bitácora, nutriéndose entre ambos. ¿Será necesario copiar y subir el repo, o podré utilizarlo a través del link de GitHub? 
*(Nota mental: Al ser un archivo JS público en un repositorio, un script de Node.js podría hacer `fetch` del archivo raw en GitHub y generar el sitemap automáticamente sin duplicar la data).*

## 12. Análisis de los Archivos Modificados

*   **`imagenes.html`**: Lo más importante es que usa un `column-count` dinámico para hacer un feed tipo Masonry. Le asigné proporciones aleatorias a las imágenes para que no se vea monótono. *Mejora futura:* Ajustar mejor los márgenes en móviles y añadir un botón de "cargar más".
*   **`results.html`**: Destaca por las pestañas de navegación (Todos / Imágenes), el autocompletado que también funciona aquí, y la vista de "No hay resultados" que muestra sugerencias inteligentes con píldoras (badges) clickeables. *Mejora futura:* Mejorar la disposición del header de búsqueda para que no se vea tan apretado.
*   **`index.html`**: Se reemplazó la caja de búsqueda simple por una `search-card` con sombra y bordes redondeados. El Doodle es gigante. Se añadió un modal de bienvenida con temporizador de 5 segundos.
*   **`main.css`**: Se implementaron Variables CSS (`:root`) para manejar los colores del modo claro y oscuro de forma centralizada. Se forzó la fuente `Playfair Display` a todos los elementos (`* { font-family: ... !important }`). Se añadió la animación del borde (`animated-border`) al hacer hover sobre los inputs y tarjetas.

## 13. Conclusiones
Este proyecto me demostró que el código no solo debe funcionar, sino que debe ser escalable. Pasar de HTML estático a un sistema basado en POO con `data.js` es el paso más importante que he dado en mi formación como desarrollador frontend. 

Sé que hay cosas por pulir (como el diseño del input en las vistas internas), pero la arquitectura y la lógica del motor de búsqueda están firmes. Ahora tengo un buscador real que evolucionará a medida que mi portafolio crezca.
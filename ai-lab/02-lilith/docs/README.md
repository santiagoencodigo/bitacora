# Bitácora de desarrollo — Lilith Streetwear

Registro de experiencia, tiempos y decisiones detrás de **Lilith Streetwear**, una tienda ficticia de ropa streetwear con sede en Bogotá, desarrollada como proyecto de portafolio de **santiagoencodigo**.

- Sitio: https://santiagoencodigo.github.io/bitacora/ai-lab/02-lilith/

---

## 1. Por qué inicié este proyecto

Tomé como referencia varias tiendas de streetwear que me resultan muy atractivas estéticamente y decidí construir un proyecto propio alrededor de esa misma dirección visual: estética oscura, urbana, gótica minimalista, siluetas baggy/ultra baggy, denim con gráficos y una identidad de marca fuerte (Lilith: nocturna, rebelde, elegante).

El objetivo fue doble:

1. **Demostrar frontend y lógica en JavaScript vanilla** sin backend real, simulando la capa de servicios (`services.js`) sobre `sessionStorage`.
2. **Probar un flujo de trabajo asistido por IA de punta a punta**, usando distintas herramientas para cada etapa (prompting inicial, código, generación de imágenes y revisión), manteniendo siempre el control técnico y de diseño.

---

## 2. Cronología y registro de trabajo

### Inicio — 10:30

Comencé hablando con un primer modelo (Claude) para definir el requerimiento inicial y afinar el **prompt maestro**. Estuve dictando por micrófono desde las **10:30 hasta las 10:42** (**12 minutos**).

Un detalle interesante de este bloque: al principio me pareció extraño hablarle tanto a un modelo (hace poco vi a xQc gritarle a su computador para que hiciera cosas en diferentes juegos; personalmente no me parece gritar ni ser poco específico al hablar). Pero ahí caí en cuenta de algo: si conozco los nombres de los componentes, secciones y elementos de una página y puedo describirlos con precisión, entonces la velocidad con la que puedo elaborar un prompt detallado por voz aumenta muchísimo. La precisión técnica del vocabulario reemplaza el escribir a mano.

* El video de xQc que observe: https://www.youtube.com/watch?v=PmRvHND3avI&t=1916s

> En un clip de xQc se puede escucharle diciendo "Haz eso del git, mi trabajo es unicamente decirte lo que hay que hacer.

En esta etapa se generó el input y el prompt maestro, guardados en `docs/`. El flujo fue:

- **Claude:** generación del prompt inicial/input.
- **Grok / DeepSeek (código):** respuesta y desarrollo del output técnico que luego pasé a la fase de codificación.

### Generación de assets — 10:42 a 12:10

En este bloque se generaron las imágenes de los modelos y assets iniciales. Fue **la parte más tardía del proyecto** (1 h 28 min), no tanto por la generación en sí, sino por:

- Descargar cada imagen manualmente.
- Renombrarlas una a una según la convención `{id}.webp`.
- Toparme con el límite de generación de imágenes de **Gemini** (al llegar a un tope de tokens/cuota en dos cuentas).

Nota de mejora: todo este paso de descargar, renombrar y convertir podría automatizarse fácilmente con una IA o un script, y de hecho quedó documentado en `iterate.md` y en los scripts sugeridos (`rembg`, `cwebp`) para futuras iteraciones.

### Codificación base y pruebas — 12:10 a 12:19

- Escritura inicial del JavaScript (`data.js`, `services.js`, `components.js`, `main.js`).
- Organización de la carpeta `assets/`.
- Creación de archivos de prueba en `test/` (4 HTML a lo largo del proceso).
- Último test validado a las **12:19**.

**Evidencia visual de las pruebas:**

Primer test:

<img src="../assets/img/test/01-test.png">

Segundo test:

<img src="../assets/img/test/02-test.png">

Tercer test:

<img src="../assets/img/test/03-test.png">

### Primer commit — 12:29

A las **12:29** realicé el primer commit del proyecto:

```markdown
# changelog

**29/12/26**

* 3.2.2-1 - feat: ./ai-lab/02-lilith/ upload assets/, css/, docs/, js/, test/, changelog.md & first index.html
```

### Descanso — 12:29 a 13:20

Pausa para hacer oficio en casa (**51 minutos** no computables como trabajo activo).

### Módulos `pages/` y cierre de etapa — 13:20 a 13:48

Desde la **1:20 pm hasta la 1:48 pm** (**28 minutos**) agregué los archivos correspondientes a todos los módulos:

- `pages/catalogo/`
- `pages/producto/`
- `pages/carrito/`
- `pages/login/`

Además actualicé `index.html` para integrar el perchero interactivo, revisé el funcionamiento general de la página y dejé el proyecto en un estado sencillo de iterar, con correcciones de diseño anotadas para futuras versiones.

**Resultado del catálogo:**

<img src="../assets/img/test/04-test.png">

---

## 3. Resumen de horas de trabajo

| Bloque | Hora inicio | Hora fin | Duración | Actividad |
|---|---:|---:|---:|---|
| 1 | 10:30 | 10:42 | 12 min | Prompting por voz, definición de requerimientos y prompt maestro |
| 2 | 10:42 | 12:10 | 1 h 28 min | Generación, descarga y renombrado de imágenes/modelos (límite Gemini) |
| 3 | 12:10 | 12:19 | 9 min | Código base JS, assets y validación de tests (01–03) |
| 4 | 12:19 | 12:29 | 10 min | Primer commit (`3.2.2-1`) |
| — | 12:29 | 13:20 | 51 min | Pausa / descanso (no cuenta como trabajo activo) |
| 5 | 13:20 | 13:48 | 28 min | Módulos `pages/`, actualización de `index.html`, revisión y cierre |
| **Total activo** | **10:30** | **13:48** | **2 h 27 min** | **Trabajo efectivo con IA** |
| **Tiempo calendario** | 10:30 | 13:48 | 3 h 18 min | Incluyendo pausa de 51 min |

> **Tiempo activo total:** **2 horas y 27 minutos** (147 minutos)  
> **Tiempo de reloj total:** 3 horas y 18 minutos

---

## 4. Estimación de tiempo sin asistencia de IA

Para dimensionar el ahorro real, estimo cuánto habría tardado este mismo alcance sin asistencia de IA (desarrollo manual de código, diseño, búsqueda/edición de imágenes y pruebas):

| Etapa | Con IA (real) | Sin IA (estimado) | Motivo de la diferencia |
|---|---:|---:|---|
| Requerimientos, sistema de diseño y estructura | 12 min | 2 – 3 h | Definición manual de arquitectura, paleta, tipografía, clases BEM y convenciones |
| Generación y curación de assets (modelos, hero, logo, prendas) | 1 h 28 min | 6 – 10 h | Sin generación por IA habría que buscar/editar/vectorizar/recortar imágenes o ilustrarlas |
| Modelo de datos y servicios (`data.js`, `services.js`) | ~5 min | 6 – 8 h | 26 entidades con campos consistentes, filtros, normalización de búsqueda, carrito y sesión |
| CSS global y componentes reutilizables | ~10 min | 8 – 10 h | Variables CSS, responsive 360 px, navbar fija, buscador desplegable, modales, toasts, reduced-motion |
| Inicio (hero, carruseles, categorías, tiendas) | ~10 min | 8 – 10 h | Carrusel con swipe y filtro, tarjetas dinámicas, modal de tiendas |
| Perchero interactivo (física, drag vs clic, balanceo, aleatorio) | ~10 min | 8 – 12 h | Lógica de punteros, inercia con `requestAnimationFrame`, rebote, selección y fallbacks |
| Módulos `pages/` (catálogo, producto, carrito, login) | 28 min | 10 – 14 h | Estado por URL, alternancia de imagen, tallas, resumen de compra, redirecciones seguras |
| Pruebas, depuración, accesibilidad y despliegue | ~15 min | 4 – 6 h | Validación de rutas, consola, móvil, teclado y documentación |
| **Total estimado** | **2 h 27 min** | **52 – 73 h** | **Ahorro aproximado: ~95 % del tiempo / factor ~21× – 30×** |

> Estimación conservadora: **entre 40 y 60 horas** de trabajo manual para un desarrollador junior/intermedio construyendo este mismo alcance desde cero. Con IA se completó la base funcional en **2 h 27 min activos**.

---

## 5. Datos y cómo ampliar el catálogo

Toda la información de productos y modelos vive en `js/data.js`. Añadir una prenda nueva es añadir un `new Jean/Camiseta/Hoodie/Short({...})` dentro de `PRODUCTOS`; añadir un personaje es añadir un `new Modelo({...})` dentro de `MODELOS`. El resto del sitio (catálogo, buscador, relacionados, categorías, perchero) lo detecta automáticamente gracias a `js/services.js`.

### Convención de imágenes

| Tipo | Ruta | Formato |
|---|---|---|
| Prenda sola (1:1) | `assets/img/prendas/{id}.webp` | WebP |
| Perchero (3:4, fondo transparente) | `assets/img/perchero/{id}.png` | PNG con alfa |
| Modelo (3:4) | `assets/img/modelos/{modeloId}.webp` | WebP |
| Hero (16:9) | `assets/img/hero/hero-lilith.webp` | WebP |
| Logo (1:1) | `assets/img/logo/logo-lilith.png` | PNG |

Si falta una imagen, la UI muestra un **placeholder SVG** elegante y no rompe el diseño.

Para generar nuevas prendas y sus prompts de imagen, consulta **`iterate.md`**.

---

## 6. Reflexiones y aprendizajes

### Sobre el flujo de trabajo con IA

- **Metaprompting desde el inicio:** normalmente, en mis proyectos personales escribo a mano lo que quiero, pero suelo trabarne cuando necesito una ayuda visual para seguir pensando cómo armarlo. La próxima vez que inicie un proyecto, quiero empezar con un LLM con el objetivo explícito de **fijar requerimientos, aclarar el alcance y definir la arquitectura antes de escribir una sola línea de código**. Así, hacer una maqueta, iterar o corregir después resulta mucho más sencillo.
- **El dictado preciso acelera:** hablar con vocabulario técnico (nombres de componentes, estados, interacciones) permite describir una interfaz completa en minutos sin sacrificar detalle.
- **Cuellos de botella reales:** la generación de imágenes y su gestión manual (descarga, renombrado, límites de cuota) consumieron más de la mitad del tiempo activo. La codificación con IA fue la parte más ágil.

### Sobre la industria y las buenas prácticas

- Todavía tengo cierta inquietud sobre cómo funcionan las empresas en la vida real con todas estas herramientas; seguramente debe existir mucha normalización, controles de calidad y procesos internos que aún no conozco.
- Mientras tanto, aplico lo que sí está en mis manos como **buena práctica**: documentar lo que sucede, dejar registro de tiempos, decisiones, prompts, versiones y cambios en `changelog.md`.
- El proyecto quedó deliberadamente **iterable**: datos separados de la UI, servicios como única fachada, convenciones de nombres estables y `iterate.md` para añadir prendas o personajes nuevos sin tocar la interfaz.

---

*Documento vivo — se actualizará a medida que continúe la iteración del proyecto.*
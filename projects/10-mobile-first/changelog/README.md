# Exploración de Modelos 3D Interactivos en HTML

## la curiosidad inicial

Todo empezó con una pregunta sencilla: quería comprobar si era posible insertar modelos 3D dentro de una página HTML, hacer que se renderizaran correctamente en GitHub Pages y, además, lograr que fueran interactivos, con opciones para ejecutar acciones o movimientos.

La idea de fondo es evaluar si esta tecnología se puede incorporar más adelante al proyecto `mobile-first` que tengo en desarrollo, con el objetivo de hacerlo más atractivo visualmente añadiendo algún modelo 3D. Antes de integrarlo al proyecto principal, lo correcto era hacer una prueba piloto por primera vez y documentar qué tal funciona.

Link pagina desplegada del index de esta pagina: https://santiagoencodigo.github.io/bitacora/projects/10-mobile-first/changelog/index.html

---

## Fecha y registro del commit

- Fecha: 2026-12-20
- Commit: `3.1.10-2 - docs: ./projects/10-mobile-first/changelog upload models/airco.glb & toyota.glb & upload index.html`

---

## Pruebas realizadas

Primero se probó la carga local de los modelos usando un servidor local. El avión AIRCO cargó correctamente y respondió a los controles de cámara y botones de acción

En el primer intento con el Toyota AE86 el panel apareció vacío. Al abrir la consola del navegador se detectó un error `404 (Not Found)`, ya que el nombre original del archivo descargado no coincidía exactamente con la ruta escrita en el HTML

Tras renombrar los archivos de forma consistente a `airco.glb` y `toyota.glb`, ambos modelos cargaron y funcionaron correctamente.

---

## La opción rápida: `<model-viewer>`

`<model-viewer>` es un componente web creado por Google que permite incrustar un modelo 3D interactivo en una página usando únicamente etiquetas HTML. Es ideal para prototipos rápidos y páginas estáticas porque no requiere montar una escena completa de JavaScript.

Ventajas principales:

- Configuración mínima mediante atributos HTML.
- Controles integrados de rotación, zoom y desplazamiento de cámara.
- Soporte directo para animaciones incluidas en el archivo del modelo.
- Compatibilidad con GitHub Pages y con Realidad Aumentada en dispositivos móviles compatibles.

```html
<!-- Se importa el componente desde el CDN oficial de Google -->
<script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"></script>

<!-- Ejemplo básico de inserción de un modelo interactivo -->
<model-viewer 
  src="models/airco.glb" 
  alt="Modelo 3D de un biplano"
  camera-controls 
  auto-rotate 
  shadow-intensity="1">
</model-viewer>
```

---

## Qué es Three.js

Three.js es una biblioteca de JavaScript basada en WebGL que permite construir escenas 3D completas dentro del navegador. Mientras `<model-viewer>` resuelve la visualización de un modelo individual de forma directa, Three.js ofrece control absoluto sobre la cámara, la iluminación, los materiales, las animaciones y la lógica de interacción.

Cuándo conviene usar Three.js:

- Cuando se necesita manipular individualmente varios objetos dentro de una misma escena.
- Cuando se requiere control preciso sobre clips de animación mediante `AnimationMixer`.
- Cuando se busca detectar clics sobre partes específicas del modelo usando `Raycaster` para disparar acciones personalizadas.
- Cuando se planea añadir físicas, iluminación personalizada o efectos avanzados.

```javascript
// Importación de Three.js y del cargador de archivos GLTF/GLB
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

// Carga del modelo y reproducción de su primera animación si existe
loader.load('models/toyota.glb', (gltf) => {
  const model = gltf.scene;
  scene.add(model);

  if (gltf.animations.length > 0) {
    const mixer = new THREE.AnimationMixer(model);
    const action = mixer.clipAction(gltf.animations[0]);
    action.play();
  }
});
```

---

## Qué son los archivos .glb y otras extensiones útiles

Para proyectos web, el formato recomendado es `.glb` o `.gltf`, ya que están optimizados para transmisión y carga rápida.

- `.glb`: Formato binario empaquetado basado en glTF. Incluye en un solo archivo la geometría, texturas, materiales, huesos y animaciones. Es el formato más práctico para `<model-viewer>` y Three.js.
- `.gltf`: Misma especificación que glTF pero en formato de texto, normalmente acompañado de archivos externos `.bin` y texturas. Útil cuando se necesita editar recursos por separado.
- `.obj`: Formato clásico de malla 3D. Muy compatible, pero no almacena animaciones complejas ni materiales avanzados por sí mismo.
- `.fbx`: Formato muy utilizado en videojuegos y cine. Suele ser más pesado para web.
- `.stl`: Centrado en impresión 3D; solo contiene geometría sin texturas ni color.
- `.usdz`: Formato promovido por Apple, útil para experiencias de Realidad Aumentada en iOS.

Regla práctica: si se puede elegir, conviene buscar siempre `.glb` para evitar problemas de rutas, texturas faltantes o tiempos de carga elevados.

---

## Fuentes recomendadas para modelos 3D

Para este tipo de implementación en web lo ideal es trabajar con formatos GLB/glTF y revisar siempre la licencia. Esta tabla resume las fuentes más útiles:

| Fuente | Qué ofrece | Licencia / Formato | Recomendación |
| :--- | :--- | :--- | :--- |
| Kenney.nl | Modelos low-poly muy limpios y estilizados | CC0, sin necesidad de atribución. OBJ/FBX/glTF | Excelente para empezar y para proyectos web |
| Open Source 3D Assets | Más de 900 modelos pensados para Web y Three.js | CC0, GLB/glTF | Muy recomendable para este caso |
| Poly Pizza | Más de 5000 modelos low-poly | Mayormente CC0, algunos CC-BY. GLTF/FBX | Bueno para escenarios y objetos |
| Mint (mint.gg) | Más de 8500 modelos CC0, incluidos avatares, vehículos y edificios | CC0, descarga GLB | Útil cuando se busca variedad |
| Poly Haven | Modelos y texturas de alta calidad, estilo realista | CC0 | Bueno para objetos realistas |
| Sketchfab | Catálogo enorme, millones de modelos | Licencia variable: revisar cada modelo | Útil para búsquedas específicas, requiere filtrar licencias |
| Polyfork | Modelos GLB para Three.js, algunos parametrizables | CC BY 4.0, requiere atribución | Interesante cuando se busca personalización |

---

## Implementación práctica con Poly Pizza y HTML

La fuente elegida para esta prueba fue Poly Pizza (`https://poly.pizza/`), por su catálogo de estilo low-poly y su descarga directa en formato GLB.

Modelos seleccionados:

- AIRCO DH2 (Avión): `https://poly.pizza/m/9iVI9GHMleJ` — Autor: Joshua Johanson.
- Toyota AE86 (Coche): `https://poly.pizza/m/ZEFWmOPSgh` — Autor: IvOfficial.

El siguiente HTML representa la estructura usada para mostrar ambos modelos en tarjetas independientes, con controles para rotación automática, giro de 360 grados, vistas fijas y movimientos de cámara mediante JavaScript:

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Galeria 3D Interactiva - Avion y Toyota AE86</title>

  <!-- Componente oficial de Google para modelos 3D -->
  <script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"></script>

  <style>
    /* Estilos base para cuadricula responsiva y tema oscuro */
    body {
      background: #0b132b;
      color: #e0e1dd;
      font-family: system-ui, sans-serif;
      padding: 24px;
      margin: 0;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 24px;
      max-width: 1100px;
      margin: auto;
    }
    .card {
      background: #1c2541;
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .card h2 {
      padding: 16px 18px 8px;
      margin: 0;
      font-size: 1.15rem;
    }
    model-viewer {
      width: 100%;
      height: 380px;
      background: #162040;
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 14px 16px;
    }
    button {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.15);
      padding: 8px 12px;
      border-radius: 8px;
      cursor: pointer;
    }
    button:hover {
      background: rgba(78, 168, 222, 0.25);
    }
  </style>
</head>
<body>

  <main class="grid">
    <!-- Tarjeta 1: Avion -->
    <section class="card">
      <h2>AIRCO DH2 v2</h2>
      <model-viewer
        id="avion"
        src="models/airco.glb"
        alt="Modelo 3D del biplano AIRCO DH2"
        camera-controls
        auto-rotate
        rotation-per-second="25deg"
        shadow-intensity="1"
        exposure="1.1"
        environment-image="neutral"
        camera-orbit="35deg 65deg auto">
      </model-viewer>
      <div class="controls">
        <button onclick="toggleAutoRotate('avion', this)">Rotacion: ON</button>
        <button onclick="girar360('avion')">Giro 360 grados</button>
        <button onclick="simularVuelo('avion')">Simular vuelo</button>
      </div>
    </section>

    <!-- Tarjeta 2: Toyota -->
    <section class="card">
      <h2>Toyota AE86</h2>
      <model-viewer
        id="coche"
        src="models/toyota.glb"
        alt="Modelo 3D del Toyota AE86"
        camera-controls
        auto-rotate
        rotation-per-second="25deg"
        shadow-intensity="1"
        exposure="1.1"
        environment-image="neutral"
        camera-orbit="45deg 70deg auto">
      </model-viewer>
      <div class="controls">
        <button onclick="toggleAutoRotate('coche', this)">Rotacion: ON</button>
        <button onclick="girar360('coche')">Giro 360 grados</button>
        <button onclick="simularVuelo('coche')">Balanceo / Marcha</button>
      </div>
    </section>
  </main>

  <script>
    // Alterna la rotacion automatica del visor seleccionado
    function toggleAutoRotate(id, btn) {
      const viewer = document.getElementById(id);
      if (viewer.hasAttribute('auto-rotate')) {
        viewer.removeAttribute('auto-rotate');
        btn.textContent = 'Rotacion: OFF';
      } else {
        viewer.setAttribute('auto-rotate', '');
        btn.textContent = 'Rotacion: ON';
      }
    }

    // Anima la camara para dar una vuelta completa de 360 grados
    function girar360(id) {
      const viewer = document.getElementById(id);
      const inicio = performance.now();
      const duracion = 1600;

      function animar(ahora) {
        const progreso = Math.min((ahora - inicio) / duracion, 1);
        const suave = progreso < 0.5
          ? 2 * progreso * progreso
          : 1 - Math.pow(-2 * progreso + 2, 2) / 2;

        const angulo = 360 * suave;
        viewer.cameraOrbit = `${angulo}deg 70deg auto`;

        if (progreso < 1) requestAnimationFrame(animar);
      }
      requestAnimationFrame(animar);
    }

    // Genera un movimiento ondulante de camara para simular accion
    function simularVuelo(id) {
      const viewer = document.getElementById(id);
      const inicio = performance.now();
      const duracion = 1800;

      function animar(ahora) {
        const progreso = Math.min((ahora - inicio) / duracion, 1);
        const onda = Math.sin(progreso * Math.PI * 4);
        viewer.cameraOrbit = `${45 + onda * 20}deg ${65 + onda * 12}deg auto`;

        if (progreso < 1) requestAnimationFrame(animar);
      }
      requestAnimationFrame(animar);
    }
  </script>
</body>
</html>
```

Nota técnica sobre rutas en GitHub Pages: cuando el proyecto no vive en la raíz del dominio sino en un subdirectorio (`usuario.github.io/repositorio/`), las rutas deben ser relativas, como `models/airco.glb`, y no absolutas como `/models/airco.glb`, para evitar errores 404.

---

## Derechos de autor, licencias y por qué se ponen créditos

Al descargar modelos de plataformas públicas es necesario revisar la licencia asociada. Las dos licencias más habituales en estos catálogos son CC0 y CC-BY.

- CC0 (Dominio público): el autor renuncia a sus derechos y permite usar, modificar, distribuir y comercializar la obra sin pedir permiso ni colocar créditos.
- CC-BY (Creative Commons Attribution): el autor permite usar y adaptar la obra, incluso con fines comerciales, siempre y cuando se otorgue el crédito correspondiente al creador original.

En este proyecto, tanto el AIRCO DH2 v2 de Joshua Johanson como el Toyota AE86 de IvOfficial están bajo licencia CC-BY. Esto implica una obligación legal: si la página se publica en GitHub Pages, es obligatorio incluir la atribución del autor. Por esa razón se añadió el bloque de créditos en el pie de página:

```html
<footer>
  <p>
    "AIRCO DH2 v2" por Joshua Johanson, via Poly Pizza (CC-BY 3.0).<br>
    "Toyota AE86" por IvOfficial, via Poly Pizza (CC-BY 4.0).
  </p>
</footer>
```

Si en algún momento se desea omitir la mención de créditos, la única alternativa legal es filtrar y utilizar exclusivamente modelos con licencia CC0, como los disponibles en Kenney.nl u Open Source 3D Assets.

---

## Resultados y futura implementación en el proyecto mobile-first

Los resultados de esta primera prueba fueron satisfactorios: la carga de los archivos `.glb` es rápida, la interacción con `<model-viewer>` responde bien en escritorio y el enfoque permite añadir acciones y movimientos mediante llamadas a `cameraOrbit` y atributos como `auto-rotate`.

Como siguiente paso queda evaluar la integración de estos modelos dentro del proyecto `mobile-first`, cuidando el peso de los archivos para no afectar el rendimiento en dispositivos móviles y definiendo si basta con `<model-viewer>` o si conviene migrar a Three.js para tener mayor control sobre la escena.

Gracias por leer.
# 06-asincronia.md

**Fecha:** 2026-12-22

**Commit:** **3.1.14-6** – `docs: ./projects/14-fundamentos-js/docs/ upload 06-asincronia.md`

Este es el último documento correspondiente a los fundamentos de JavaScript. Con esto presento ya realizado todo el recorrido base del lenguaje, y mis próximos pasos serán crear algún proyecto que demuestre mis conocimientos en JavaScript. Aunque inicialmente pienso que lo dejaré de lado un rato en lo que sigo aprendiendo sobre JavaScript y documentarlo en otras carpetas. Por ahora, cerrar esta serie con asincronía es perfecto, porque es el tema que conecta todo lo anterior con el mundo real: peticiones, APIs, servidores, tiempo de espera. Es como el puente entre saber el lenguaje y saber usarlo de verdad.

En este documento vamos a ver cómo funciona el motor de JavaScript en el navegador (Memory Heap, Call Stack), la diferencia entre programación síncrona y asíncrona, qué son las Web APIs y el Event Loop, cómo funcionan las promesas con sus estados y métodos (`then`, `catch`), la sintaxis moderna de `async`/`await`, cómo consumir APIs con `fetch`, el uso de `for await of` para múltiples peticiones, los fundamentos de HTTP con sus verbos, cómo hacer peticiones desde el frontend y verificarlas en la pestaña Network, cómo construir una función reutilizable para peticiones, cómo enviar un POST con formularios, cómo borrar posts con el delegation pattern, el manejo de IDs entre DOM y servidor, y una mirada a las actualizaciones y nuevas funciones de JavaScript. Cerramos con conclusiones y una reflexión personal sobre el aprendizaje de lenguajes.

---

## Tabla de contenido

1. [Programación síncrona y asíncrona en JavaScript](#programación-síncrona-y-asíncrona-en-javascript)
2. [Promesas en JavaScript: estados y métodos](#promesas-en-javascript-estados-y-métodos)
3. [Uso de async/await para promesas asíncronas](#uso-de-asyncawait-para-promesas-asíncronas)
4. [Peticiones asíncronas con for await](#peticiones-asíncronas-con-for-await)
5. [Fundamentos de HTTP: cliente-servidor y métodos de petición](#fundamentos-de-http-cliente-servidor-y-métodos-de-petición)
6. [Peticiones HTTP en frontend: fetch y análisis en Network](#peticiones-http-en-frontend-fetch-y-análisis-en-network)
7. [Función reutilizable para peticiones fetch](#función-reutilizable-para-peticiones-fetch)
8. [Enviar un POST con Fetch API y formularios](#enviar-un-post-con-fetch-api-y-formularios)
9. [Cómo borrar posts con fetch y delegation pattern](#cómo-borrar-posts-con-fetch-y-delegation-pattern)
10. [Manejo de IDs en JavaScript para eliminar artículos del DOM](#manejo-de-ids-en-javascript-para-eliminar-artículos-del-dom)
11. [Actualizaciones y nuevas funciones en JavaScript](#actualizaciones-y-nuevas-funciones-en-javascript)
12. [Cierre](#cierre)

---

## Programación síncrona y asíncrona en JavaScript

### ¿Cómo funciona el JavaScript engine en el navegador?

Para entender cómo se maneja la ejecución del código JavaScript, es crucial comprender los componentes clave de su motor de ejecución en los navegadores: el **Memory Heap** y el **Call Stack**.

**¿Qué es el Memory Heap?** El Memory Heap es el espacio donde se almacenan variables, funciones y objetos creados en JavaScript de forma aleatoria. Actúa como un almacén desorganizado donde el navegador gestiona la memoria de manera eficiente, permitiendo que las aplicaciones JavaScript funcionen sin problemas.

**¿Cómo opera el Call Stack?** El Call Stack es una pila de tareas donde se registran las funciones que deben ejecutarse. Cuando se llama a una función, esta se agrega al Call Stack, ejecutándose de manera secuencial. Por ejemplo, si tienes una función `holaMundo` que llama a otra función `miNombreEsDiego`, el Call Stack ejecutará primero `holaMundo` y luego `miNombreEsDiego`, de forma simple y secuencial.

### ¿Qué es la programación síncrona en JavaScript?

En un entorno síncrono, JavaScript ejecuta una tarea a la vez en el Call Stack. Este enfoque puede llegar al temido **Stack Overflow**, una situación en la que el Call Stack se llena más allá de su capacidad y el navegador puede bloquearse. Para solventar este problema, el navegador debe cerrarse y abrirse nuevamente.

JavaScript, por naturaleza, funciona de forma síncrona, ejecutando cada línea de código en orden. Sin embargo, ciertos mecanismos permiten que JavaScript también pueda manejar tareas asincrónicamente.

### ¿Cómo se realiza la programación asíncrona?

**¿Qué son las Web APIs?** Las Web APIs son herramientas que permiten que JavaScript ejecute tareas de manera asíncrona, proporcionando simultaneidad. Cuando una función de Web API se llama, se transfiere a la sección de las Web APIs y se ejecuta en paralelo al Call Stack. Una vez completada, la tarea se mueve al Queue.

> Con las Web APIs he estado pensando en qué tal si utilizamos alguna página para renderizar todos los objetos que tenga, o algo similar, como en una wiki de Rick y Morty o en una de One Piece. La idea de traer datos de una API y pintarlos en el DOM ya no me suena a magia, me suena a algo que puedo hacer.

**¿Qué es el Event Loop?** El Event Loop interroga constantemente al Call Stack para verificar si está vacío. Cuando lo está, extrae una tarea del Queue y la transfiere al Call Stack para ejecutar. De este modo, tareas asincrónicas se integran ordenadamente en el flujo de ejecución.

### Ejemplo de setTimeout en programación asíncrona

Considera un caso donde se utiliza `setTimeout`, una función que actúa asincrónicamente:

```javascript
function varFunc() {
  console.log(1);
  setTimeout(() => console.log(2), 0);
  console.log(3);
}
```

La secuencia de ejecución sería:

1. `console.log(1)` se ejecuta primero.
2. `setTimeout()` transfiere el `console.log(2)` al Queue.
3. `console.log(3)` se ejecuta.
4. Una vez que el Call Stack está vacío, el Event Loop mueve el `console.log(2)` del Queue al Call Stack.

El resultado en consola sería: **1, 3 y 2**. Aunque `setTimeout` parece ser instantáneo, su resultado aparece solo cuando el Stack está vacío.

### ¿Qué son las promesas en JavaScript?

Las promesas en JavaScript, al igual que las funciones de Web API, facilitan la programación asíncrona. Permiten que funciones específicas se ejecuten en paralelo al flujo principal, mejorando la eficiencia y evitando cuellos de botella en aplicaciones de alto rendimiento.

### ¿Cuál es el uso de async/await?

`async` y `await` son sintaxis modernas para manejar promesas, haciendo que el código asíncrono se vea y se lea como si fuera síncrono. Proporcionan una forma más clara y manejable de estructurar código asincrónico, especialmente en operaciones complejas o jerárquicas.

> Por videos de internet he escuchado a demasiados programadores refiriéndose a Stack Overflow (https://stackoverflow.com/questions) y del cómo la IA ha eliminado mucho del flujo anterior en donde, si tenías una pregunta, revisabas por esta página. Esto me pareció bastante curioso y supongo que darse una lectura por esa plataforma será enriquecedor, y más si encuentras a una persona equis que tuvo el mismo problema que tienes actualmente. Es como ver el historial de dudas de la humanidad programando, todo ahí, con respuestas votadas y discusiones que te enseñan más que la respuesta misma.

---

## Promesas en JavaScript: estados y métodos

```javascript
fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => response.json())
  .then((data) => console.log(data));
```

Las promesas en JavaScript son el mecanismo que convierte tu código síncrono en asíncrono, permitiendo que el navegador trabaje ciertas funciones por separado y devuelva el resultado cuando esté listo. Si estás aprendiendo a manejar peticiones a APIs o tareas que tardan en resolverse, dominar las promesas es el paso que cambia la forma en que escribes JavaScript.

### ¿Qué es una promesa en JavaScript y para qué sirve?

Una promesa es un objeto que representa el **resultado futuro de una operación asíncrona**. En lugar de bloquear el Call Stack esperando a que termine una tarea lenta, le dices al navegador: trabaja esto aparte y avísame cuando esté listo.

**¿Qué es una promesa en JavaScript?** Es un objeto que representa el resultado eventual de una operación asíncrona. Puede resolverse con éxito o fallar, y tú decides qué hacer en cada caso.

Imagina dos funciones que se disparan de forma asíncrona y, en medio, una promesa. Aunque la promesa se invoque entre ambas, su resultado llega al final, porque es lo último que se resuelve.

### ¿Cuáles son los tres estados de una promesa?

Toda promesa atraviesa estados muy concretos durante su ciclo de vida. Conocerlos te ayuda a depurar y a anticipar el comportamiento de tu código.

- **pending:** el estado inicial, cuando la promesa se acaba de crear y aún no tiene resultado.
- **fulfilled:** la promesa se resolvió correctamente y entregó un valor.
- **rejected:** la promesa falló y devuelve un error.

Además, las promesas manejan dos callbacks clave: `resolve`, que se ejecuta cuando todo sale bien, y `reject`, que entra cuando algo falla.

### ¿Qué hacen los métodos then y catch?

Una vez creada la promesa, necesitas reaccionar a su resultado. Para eso existen dos métodos esenciales:

- **`then`:** se ejecuta cuando la promesa se resuelve con éxito. Aquí pones el código que depende del valor devuelto.
- **`catch`:** se dispara cuando la promesa es rechazada. Te entrega el error para que puedas inspeccionarlo y entender qué falló.

### ¿Cómo crear una promesa paso a paso con un ejemplo real?

El patrón básico arranca con una constante que instancia un objeto `Promise` recibiendo dos parámetros: `resolve` y `reject`. Dentro, se simula una operación asíncrona, normalmente con un `setTimeout` que actúa como si estuvieras esperando la respuesta de una API.

```javascript
const promesa = new Promise((resolve, reject) => {
  setTimeout(() => {
    const operationSuccessFull = true;
    if (operationSuccessFull) {
      resolve("La operación fue exitosa");
    } else {
      reject("La operación falló");
    }
  }, 2000);
});
```

El `setTimeout` le da dos segundos a la operación antes de decidir si se resuelve o se rechaza. Si `operationSuccessFull` es `true`, entra al `resolve`; si es `false`, dispara el `reject`.

**¿Por qué se usa setTimeout dentro de una promesa?** Porque simula el tiempo que tarda una petición real, como una llamada a una API, sin necesidad de hacer una petición verdadera durante la práctica.

### ¿Cómo obtener el resultado con then y catch?

Llamar a `promesa` directamente en consola devuelve el objeto con su estado `fulfilled` o `rejected`, pero para trabajar con el valor necesitas encadenar los métodos:

```javascript
promesa
  .then((successMessage) => {
    console.log(successMessage);
  })
  .catch((error) => {
    console.log(error);
  });
```

Cuando la operación es exitosa, el `then` recibe el mensaje y lo imprime. Si algo falla, el `catch` captura el error para mostrarlo. Esto te permite separar claramente el camino feliz del manejo de errores.

### ¿Cuándo conviene usar promesas en tu código?

Las promesas brillan cuando trabajas con tareas que no son inmediatas: peticiones HTTP con `fetch`, lectura de archivos, temporizadores o cualquier operación que dependa de un recurso externo. En lugar de bloquear la ejecución, dejas que el navegador siga atendiendo otras tareas y respondes cuando llega el resultado.

**¿Qué pasa si una promesa nunca se resuelve?** Se queda en estado `pending` indefinidamente y los métodos `then` y `catch` nunca se ejecutan, lo que puede generar memory leaks o lógica colgada en tu aplicación.

Probar ambos caminos en consola es el mejor ejercicio: cambia `operationSuccessFull` a `false` y verás cómo el `catch` toma el control después de los dos segundos del `setTimeout`. Ese contraste entre éxito y error es lo que vuelve predecible tu código asíncrono.

> Una promesa, pues, por ahora aún se me dificulta un poco entender su funcionalidad. Y entonces para resolver esa duda me encontré con que una Promesa (Promise) en JavaScript sirve para manejar tareas asíncronas (cosas que tardan un tiempo, como pedir datos a una API o leer un archivo) sin congelar el resto del programa, dándote una forma ordenada de reaccionar cuando terminen. Puedes revisar la referencia de Promise en MDN para ver todos sus detalles técnicos.

Recomiendo la siguiente lectura: [https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Promise](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Promise)

![Promesas en JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/promises.png)

*Imagen tomada de: https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Promise*

### Código de una promesa básica

```javascript
const promesa = new Promise((resolve, reject) => {
  setTimeout(() => {
    const operationSuccessFull = true;
    if (operationSuccessFull) {
      resolve("La operación fue exitosa");
    } else {
      reject("La operación falló");
    }
  }, 2000);
});

promesa
  .then((successMessage) => {
    console.log(successMessage);
  })
  .catch((error) => {
    console.log(error);
  });
```

Esta promesa simula una operación que tarda dos segundos. Al ejecutarse, el `setTimeout` mantiene la promesa en estado `pending`. Cuando pasan los dos segundos, si `operationSuccessFull` es `true`, la promesa pasa a `fulfilled` con el mensaje `"La operación fue exitosa"` y el `then` lo imprime. Si fuera `false`, pasaría a `rejected` y el `catch` capturaría el error. Ese es el ciclo completo de vida de una promesa en acción.

---

## Uso de async/await para promesas asíncronas

```javascript
fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => response.json())
  .then((data) => console.log(data));
```

Trabajar con código asíncrono en JavaScript tiene varias formas, y una de las más claras y legibles es `async` y `await`. Esta sintaxis permite escribir funciones que manejan promesas de manera secuencial, sin perder las ventajas del procesamiento asíncrono.

### ¿Qué es async y await y por qué mejora la legibilidad del código asíncrono?

Cuando se marca una función con la palabra reservada `async`, esa función automáticamente devuelve una promesa. Esto significa que el motor de JavaScript toma el código dentro de ella y lo envía a la sección de Web API, donde se resuelve de forma independiente. Una vez resuelta, el Event Loop se encarga de devolver el resultado al Call Stack para que se ejecute el callback correspondiente.

La diferencia principal frente a las promesas encadenadas con `.then()` es la **legibilidad**. Con `async` y `await`, los pasos se leen de arriba hacia abajo, como si fueran código síncrono, aunque por debajo siguen siendo asíncronos.

### ¿Cómo funciona el flujo con promesas y then?

Antes de pasar a `async` y `await`, conviene entender el enfoque tradicional. El `fetch` es una Web API que también retorna una promesa. Al consumir una API pública, por ejemplo la de Rick and Morty, el flujo con promesas luce así:

1. Se llama a `fetch()` pasando la URL de la API.
2. El primer `.then()` recibe la respuesta y la convierte a JSON con `response.json()`.
3. Un segundo `.then()` toma esa data ya convertida y la utiliza, por ejemplo imprimiéndola en consola.
4. El `.catch()` captura cualquier error que ocurra en la cadena.

Este patrón funciona correctamente. Al ejecutar la función `fetchData()`, la consola muestra los primeros veinte personajes que la API devuelve por defecto.

### ¿Cómo se transforma esa misma función a async y await?

Para convertir la función anterior se necesitan pocos cambios, pero son significativos:

- Se agrega la palabra `async` antes de la declaración de la función.
- Se reemplaza la cadena de `.then()` por variables que usan `await`.
- Se envuelve el código en un bloque `try catch` para manejar errores.

El bloque `try` contiene el código que debe ejecutarse correctamente. Si algo falla, el control pasa automáticamente al bloque `catch`, que recibe el error. Esta estructura es el equivalente directo del `.catch()` en promesas tradicionales.

Dentro del `try`, el código queda así:

```javascript
async function fetchData() {
  try {
    const response = await fetch('https://rickandmortyapi.com/api/character');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
```

La palabra `await` le indica al motor que debe esperar a que la promesa del `fetch` se resuelva antes de continuar con la siguiente línea. Primero se espera la respuesta del servidor y se guarda en `response`. Después se espera a que esa respuesta se convierta a JSON y se almacena en `data`. Finalmente se imprime el resultado.

### ¿Qué resultado se obtiene al ejecutar la función con async y await?

Al llamar a `fetchData()` en el navegador, el resultado es idéntico al obtenido con promesas encadenadas: una promesa resuelta de forma exitosa que contiene veinte personajes de Rick and Morty. La consola muestra que se trata de una promesa completada, lo que confirma que `async` y `await` no cambia el mecanismo interno, solo la forma en que se escribe.

Algunos puntos importantes para recordar:

- `async` convierte cualquier función en una que retorna una promesa.
- `await` solo puede usarse dentro de funciones marcadas como `async`.
- `try catch` reemplaza al `.catch()` para el manejo de errores.
- El `fetch` es una Web API independiente que trabaja de forma asíncrona y devuelve una promesa.

Existen múltiples APIs públicas para practicar, como la de Pokémon, Star Wars o Rick and Morty. Elegir cualquiera de ellas permite experimentar con `fetch`, promesas y `async`/`await` hasta dominar el flujo asíncrono.

### Qué sucede en la consola del navegador con este código

La imagen muestra el archivo `app.js` en un editor junto a la consola del navegador, donde se imprime la respuesta JSON de la API pública de Rick and Morty.

```javascript
function fetchData() {
  fetch("https://rickandmortyapi.com/api/character")
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.log(error));
}
```

Qué sucede en la consola del navegador:

- **Petición HTTP (`fetch`)**: se solicita de forma asíncrona el recurso `/api/character` de la API de Rick and Morty, devolviendo una promesa.
- **Conversión a JSON (`.then((response) => response.json())`)**: cuando llega la respuesta HTTP, se parsea el cuerpo como JSON (otra promesa).
- **Impresión del resultado (`.then((data) => console.log(data))`)**: al resolverse el JSON, se muestra el objeto completo en la consola:
  - `info`: metadatos de paginación (`count: 826`, `pages: 42`, `next`, etc.).
  - `results`: arreglo de 20 elementos (`Array(20)`) con los personajes de la primera página (`0: Rick Sanchez`, `1: Morty Smith`, `2: Summer Smith`, `3: Beth Smith`, `4: Jerry Smith`, hasta `10: Albert Einstein` visible en el recorte).
- **Manejo de errores (`.catch(...)`)**: si ocurre un fallo de red o una promesa rechazada, se registra el error con `console.log(error)` (en la captura no hay errores: `No Issues`).

**Observación del contexto:** aunque la ruta del archivo dice `clase-2_Async&Await`, la implementación usa encadenamiento de promesas (`.then`/`.catch`) en lugar de `async`/`await`, y la invocación `fetchData()` no aparece en las líneas visibles, por lo que la salida en consola corresponde a una ejecución previa o fuera del recorte.

### Explica la palabra reservada Fetch y el uso de una API

`fetch` es una **Web API** que permite hacer peticiones HTTP desde el navegador. Cuando llamas a `fetch(url)`, el navegador se encarga de establecer la conexión con el servidor, enviar la petición y devolver una promesa que se resuelve con un objeto `Response`. Ese objeto no contiene directamente los datos: contiene los metadatos de la respuesta (status, headers, body en stream), y por eso se necesita `.json()` para leer el cuerpo y convertirlo a un objeto de JavaScript.

**¿Qué sucede detrás?** `fetch` delega la petición a las Web APIs del navegador, que corren en paralelo al Call Stack. Mientras el servidor responde, el código principal sigue ejecutándose. Cuando la respuesta llega, la promesa se resuelve y el `.then` correspondiente se encola en el Queue; el Event Loop lo mueve al Call Stack cuando este está vacío.

**¿Qué es una API?** Una API (Application Programming Interface) es un conjunto de reglas y endpoints que un servicio expone para que otros programas puedan consultarlo o modificarlo. En el caso de Rick and Morty API, tienes endpoints como `/character`, `/location` y `/episode`, cada uno devuelve datos en JSON.

### Explica el siguiente código

```javascript
async function fetchData() {
  try {
    let response = await fetch("https://rickandmortyapi.com/api/character")
  } catch (error) {

  }
}
```

En esta captura ya se usa `async`/`await` y un bloque `try...catch`. El bloque `catch` está vacío y aún no se parsea `response.json()` ni se imprime nada en consola. Es el esqueleto mínimo de una función asíncrona con manejo de errores: `async` declara que la función devuelve una promesa, `await` espera a que `fetch` resuelva, y `try/catch` envuelve todo para capturar cualquier fallo de red. Como el `catch` está vacío, si algo falla, el error se silencia; en una versión completa convendría imprimirlo o manejarlo de alguna forma.

> Me pareció interesante que al momento de abrir ese link me abrió un montón de código JavaScript en texto plano en el navegador, y al leerlo me alegra entender que es un array gigantesco con toda la información de los personajes de Rick and Morty. Interesante. Es como ver la API "por dentro" sin herramientas especiales: solo el navegador y un JSON enorme con todos los datos. Eso me hizo caer en cuenta de que las APIs son, básicamente, datos servidos por HTTP, y que entender su estructura es la mitad del trabajo cuando consumes una.

---

## Peticiones asíncronas con for await

```javascript
// function fetchData() {
//   fetch("https://rickandmortyapi.com/api/character")
//     .then((response) => response.json())
//     .then((data) => console.log(data))
//     .catch((error) => console.log(error));
// }

async function fetchData() {
  try {
    let response = await fetch("https://rickandmortyapi.com/api/character");
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

const urls = [
  "https://rickandmortyapi.com/api/character",
  "https://rickandmortyapi.com/api/location",
  "https://rickandmortyapi.com/api/episode",
];

async function fetchNewData() {
  try {
    for await (let url of urls) {
      let response = await fetch(url);
      let data = await response.json();
      console.log(data.results);
    }
  } catch (error) {
    console.log(error);
  }
}
```

### Explicación con comentarios

```javascript
// Función comentada: versión con promesas encadenadas (equivalente a la de abajo)
// function fetchData() {
//   fetch("https://rickandmortyapi.com/api/character")
//     .then((response) => response.json())
//     .then((data) => console.log(data))
//     .catch((error) => console.log(error));
// }

// Versión con async/await de la misma función
async function fetchData() {
  try {
    // await espera a que fetch resuelva la respuesta HTTP
    let response = await fetch("https://rickandmortyapi.com/api/character");
    // await espera a que response.json() convierta el cuerpo a objeto JS
    let data = await response.json();
    // Imprime el objeto completo con info y results
    console.log(data);
  } catch (error) {
    // Si algo falla, se captura aquí
    console.log("Error:", error);
  }
}

// Array con las URLs de los tres endpoints a consultar
const urls = [
  "https://rickandmortyapi.com/api/character",
  "https://rickandmortyapi.com/api/location",
  "https://rickandmortyapi.com/api/episode",
];

async function fetchNewData() {
  try {
    // for await: itera sobre cada URL esperando que la promesa se resuelva antes de pasar a la siguiente
    for await (let url of urls) {
      // Petición HTTP al endpoint actual
      let response = await fetch(url);
      // Parseo de la respuesta a JSON
      let data = await response.json();
      // Imprime el array de resultados (results) de cada endpoint
      console.log(data.results);
    }
  } catch (error) {
    // Si alguna petición falla, se captura y se imprime
    console.log(error);
  }
}
```

### Cuadro comparativo de palabras reservadas

| Palabra clave | Tipo | Qué hace | Dónde se usa |
|---|---|---|---|
| `async` | Modificador de función | Convierte la función en una que devuelve una promesa automáticamente | Antes de `function` |
| `await` | Operador | Pausa la ejecución hasta que la promesa se resuelva y devuelve su valor | Dentro de funciones `async` |
| `try` | Bloque | Contiene el código que puede fallar y debe intentarse | Envuelve el código sospechoso |
| `catch` | Bloque | Captura el error si algo falla dentro del `try` | Después del `try` |
| `for await` | Bucle | Itera sobre promesas esperando cada una antes de pasar a la siguiente | Con iterables asíncronos |
| `fetch` | Web API | Realiza una petición HTTP y devuelve una promesa con la respuesta | Desde cualquier función |
| `response.json()` | Método | Convierte el cuerpo de la respuesta HTTP a un objeto JavaScript | Sobre un `Response` |
| `console.log` | Método | Imprime valores en la consola | En cualquier lugar |
| `let` | Declaración | Declara una variable de scope de bloque | En cualquier bloque |
| `const` | Declaración | Declara una constante de scope de bloque | En cualquier bloque |
| `of` | Palabra clave | Indica que se itera sobre los valores de un iterable (no los índices) | En `for...of` y `for await...of` |

### ¿Por qué necesitas un bucle asíncrono para múltiples peticiones?

En muchas pantallas de una aplicación web, no basta con una sola llamada a una API. Puede que necesites traer personajes, locaciones y episodios al mismo tiempo, como sucede con la API de Rick and Morty. Si intentas hacer esto de forma síncrona, el usuario quedaría esperando a que cada petición termine antes de ver cualquier contenido.

El `for await of` es un bucle diseñado precisamente para iterar sobre operaciones asíncronas. A diferencia de un `for...of` convencional, este bucle espera a que cada promesa se resuelva antes de pasar a la siguiente iteración, todo dentro de un contexto `async`.

### ¿Cómo se construye el arreglo de URLs y la función asíncrona?

El primer paso es crear un array con las URLs a las que necesitas hacer peticiones. En este caso se usan tres endpoints de la API de Rick y Morty: personajes, locaciones y episodios.

Después se define una función `async` llamada `fetchNewData` que contiene toda la lógica:

```javascript
const URLs = [
  'https://rickandmortyapi.com/api/character',
  'https://rickandmortyapi.com/api/location',
  'https://rickandmortyapi.com/api/episode'
];

async function fetchNewData() {
  try {
    for await (let url of URLs) {
      let response = await fetch(url);
      let data = await response.json();
      console.log(data);
    }
  } catch (error) {
    console.log('Error:', error);
  }
}

fetchNewData();
```

### ¿Qué hace cada línea dentro del bucle?

- `for await (let url of URLs)`: itera sobre cada URL del arreglo de forma asíncrona.
- `await fetch(url)`: realiza la petición HTTP y espera la respuesta.
- `await response.json()`: convierte la respuesta en un objeto JSON utilizable.
- `console.log(data)`: imprime los datos obtenidos de cada endpoint.

### ¿Cómo funciona el manejo de errores con try catch?

El bloque `try/catch` envuelve todo el bucle. Si alguna de las peticiones falla, la ejecución salta directamente al `catch`, donde se captura el error y se imprime. Es importante recordar que el `catch` debe ir fuera del `try`, justo después de la llave de cierre del bloque `try`.

### ¿Qué resultados devuelve esta implementación?

Al ejecutar `fetchNewData()`, se obtienen tres impresiones en consola:

- **Primera llamada:** devuelve el listado de personajes de Rick and Morty.
- **Segunda llamada:** devuelve las locaciones, incluyendo datos como la Tierra y otros escenarios.
- **Tercera llamada:** devuelve los episodios de la serie.

La ventaja principal de este enfoque es que las peticiones se procesan de manera asíncrona. Esto significa que no bloquean el Call Stack. Mientras las promesas se resuelven, el navegador puede seguir cargando HTML, ejecutando JavaScript y manteniendo la interfaz activa. Una vez que cada promesa se cumple, los datos regresan al Call Stack y quedan disponibles para inyectar contenido en el DOM y mostrar información actualizada al usuario.

> Esto será muy importante entenderlo al momento de querer integrar otros servicios a nuestros programas. Al final, cualquier aplicación moderna termina consumiendo datos de algún lugar, y dominar `for await` te da una herramienta más limpia para hacer varias peticiones sin perder la cabeza con cadenas de `.then()`.

---

## Fundamentos de HTTP: cliente-servidor y métodos de petición

### ¿Qué es HTTP y cómo funciona en el desarrollo web?

En el mundo del desarrollo web, HTTP es un concepto que ningún desarrollador puede ignorar. Este protocolo es la base de las interacciones entre cliente y servidor, lo que permite a nuestras aplicaciones web funcionar de manera efectiva.

### ¿Cómo se establece la comunicación cliente-servidor?

La relación entre un cliente y un servidor es crucial para el funcionamiento de cualquier aplicación web. El cliente, que puede ser un navegador, una computadora o un dispositivo móvil, envía solicitudes al servidor, que está hospedando el contenido o servicio deseado. En respuesta, el servidor provee la información o realiza acciones solicitadas, lo que permite al cliente renderizar páginas, actualizar datos o recibir contenido nuevo.

### ¿Qué papel juega la URL en las solicitudes HTTP?

Cada vez que ingresamos una URL en un navegador, como "platzi.com", se inicia un proceso en el que se envía una solicitud HTTP al servidor correspondiente. Este mecanismo es el que permite al cliente obtener la información necesaria para mostrar al usuario la página solicitada. Si todo va bien, el servidor proporciona el contenido; si hay un problema, como un recurso que no se encuentra, devuelve un error 404.

### ¿Cuáles son los verbos HTTP y qué acciones permiten?

Los verbos HTTP son esenciales para definir la acción que se desea realizar durante una interacción cliente-servidor. Los más comunes:

- **GET:** se utiliza para obtener información que ya existe en el servidor sin realizar ningún cambio. Por ejemplo, al acceder a "platzi.com", se envía un `GET` para recibir y mostrar la página en el navegador.
- **POST:** este verbo se emplea para enviar datos nuevos al servidor. Cuando publicamos una actualización en redes sociales, como en Facebook, se usa un `POST` para almacenar esa nueva información en la base de datos del usuario.
- **PATCH y PUT:** ambos verbos se utilizan para actualizar información existente. Si se requiere corregir un error en un post o actualizar un perfil, `PATCH` y `PUT` envían las modificaciones al servidor para ser guardadas.
- **DELETE:** se emplea cuando deseamos eliminar un recurso del servidor. Puede ser la foto que subimos hace años y que ya no queremos conservar.

### ¿Por qué es importante comprender estos conceptos?

Conocer el funcionamiento de HTTP y los verbos asociados es fundamental para cualquier desarrollador web. Este entendimiento no solo nos permite crear aplicaciones más robustas y eficientes, sino que también nos da el poder de optimizar la comunicación cliente-servidor. La habilidad de manejar HTTP adecuadamente te prepara para cualquier desafío en el desarrollo web moderno.

> Estos métodos me llevan a cuando estaba iniciando e ingresé a las World Skills para competencias. Recuerdo al inicio utilizar Postman para validar unos endpoints, pero en ese entonces no entendía nada. Ver ahora los verbos HTTP con claridad y entender qué hace cada uno, qué recibe y qué devuelve, es como cerrar un círculo: aquello que en su momento era una caja negra hoy es una herramienta que uso con intención.

---

## Peticiones HTTP en frontend: fetch y análisis en Network

### ¿Qué es HTTP y cómo lo utilizamos en el front-end?

Al desarrollar aplicaciones web, entender cómo manejar peticiones HTTP es fundamental para la comunicación entre el front-end y los servidores. HTTP (Hypertext Transfer Protocol) es el protocolo que permite realizar solicitudes de datos y enviar información entre clientes y servidores. En la práctica, se emplean métodos HTTP mediante la función `fetch` en JavaScript para interactuar con APIs.

### ¿Cómo funcionan las peticiones con fetch?

Cuando utilizamos `fetch`, estamos solicitando a un servidor que nos proporcione información que luego podemos manejar y mostrar en el DOM. Mediante `fetch`, hacemos un pedido a una API, que a menudo nos devuelve datos en formato JSON. Usar `fetch` es una manera de realizar peticiones HTTP de forma asíncrona, lo que nos permite mejorar la experiencia del usuario al cargar datos sin interrumpir el flujo de la aplicación.

```javascript
fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => response.json())
  .then(data => console.log(data));
```

Este código realiza una solicitud `GET` a una API de ejemplo que devuelve información ficticia.

### ¿Qué significan los códigos de estado HTTP?

Al realizar peticiones HTTP, es crucial interpretar los códigos de estado que las acompañan, ya que nos indican el resultado de la operación solicitada:

- **200 OK:** la solicitud se ha realizado con éxito.
- **404 Not Found:** el recurso solicitado no ha sido encontrado.
- **500 Internal Server Error:** ha ocurrido un error en el servidor.

Conocer estos códigos nos ayuda a diagnosticar problemas y comprender la comunicación entre el cliente y el servidor.

### ¿Cómo verificar solicitudes y respuestas en el navegador?

El navegador ofrece herramientas de desarrollo que facilitan el monitoreo de las solicitudes HTTP. La pestaña **Network** nos permite observar:

- Las solicitudes a HTML, JavaScript y CSS.
- La URL a la que se realiza la petición.
- El estado de la respuesta obtenida, como un 200 OK.
- La velocidad de carga de los recursos.

Accediendo a la pestaña Network, podemos determinar el éxito de nuestras solicitudes y entender qué ocurre con cada petición que se realiza, fortaleciendo nuestros conocimientos sobre el manejo de datos en aplicaciones web.

### Ejemplo práctico de interacción con una API

Imaginemos que estamos generando información a partir de una API utilizando `fetch`. Podemos desglosar y trabajar con la información regresada para, por ejemplo, obtener detalles de usuarios y mostrarlos en nuestra aplicación.

Al ejecutar `fetch`, se consulta a la API y, mediante promesas (`then`), manejamos la respuesta. Si la petición es exitosa, se obtiene un objeto JSON con los datos:

```javascript
fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => response.json())
  .then(data => {
    // Se procesa la data para mostrar títulos, usuarios, etc.
    data.forEach(post => {
      console.log(post.title);
    });
  });
```

Esta estructura básica demuestra cómo podemos extender las funcionalidades de `fetch` para adecuarlas a las necesidades de nuestra aplicación.

---

## Función reutilizable para peticiones fetch

Aprender a estructurar peticiones HTTP con `fetch` en JavaScript te permite reutilizar código, escalar tus llamadas a APIs y mostrar datos del servidor directamente en el DOM. Aquí verás cómo construir una función reutilizable para enviar requests, manejar la respuesta como promesa e inyectar resultados en HTML, ideal si estás dando tus primeros pasos con consumo de APIs.

### El HTML de la práctica

```html
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <style>
    body {
      font-family: sans-serif;
      margin: 0;
      padding: 10%;
    }

    input,
    textarea,
    select,
    button {
      width: 100%;
      padding: 8px;
      margin-top: 5px;
      border-radius: 4px;
      border: 1px solid #ddd;
      box-sizing: border-box;
    }

    button {
      background-color: #007bff;
      color: white;
      border: none;
      cursor: pointer;
    }

    button:focus {
      outline: none;
    }

    button:hover,
    button:active {
      background: #0056b3;
    }

    .form-control {
      margin: 0.5rem 0;
    }

    .posts {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 1rem;
    }

    .post-item {
      margin: 1rem 0;
      border-radius: 4px;
      border: 1px solid #ddd;
      padding: 1rem;
    }

    .post-item h2,
    .post-item p {
      margin: 0.5rem 0;
    }

    .post-item h2 {
      font-size: 1rem;
      color: #414141;
    }

    .post-item p {
      font-size: 0.85rem;
      color: #666;
    }

    .post-item button {
      background: #f72222;
    }

    .post-item button:hover,
    .post-item button:active {
      background: #dd2929;
    }

    @media (min-width: 600px) {
      .posts {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 900px) {
      .posts {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  </style>
</head>

<body>

  <section id="new-post">
    <form>
      <div class="form-control">
        <label for="title">Title</label>
        <input type="text" id="title" />
      </div>
      <div class="form-control">
        <label for="content">Content</label>
        <textarea rows="3" id="content"></textarea>
      </div>
      <button type="submit">POST Content</button>
    </form>
  </section>

  <section id="available-posts">
    <button>GET Content</button>
    <section id="posts-container" class="posts"></section>
  </section>

  <script src="app.js"></script>
</body>

</html>
```

Este HTML tiene dos secciones: `#new-post` con un formulario para crear posts, y `#available-posts` con un botón para hacer GET y un contenedor `#posts-container` donde se renderizarán las tarjetas.

### El JavaScript inicial

```javascript
const listElement = document.querySelector(".posts");
const postTemplate = document.getElementById("single-post");
const form = document.querySelector("#new-post form");
const fetchButton = document.querySelector("#available-posts button");
const postList = document.querySelector("#posts-container");

function sendHTTPRequest(method, url, data) {
  return fetch(url, {
    method: method,
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  }).then((response) => {
    return response.json();
  });
}

async function fecthPosts() {
  const responseData = await sendHTTPRequest(
    "GET",
    "https://jsonplaceholder.typicode.com/posts"
  );
  console.log(responseData);
  const listOfPosts = responseData;

  for (const post of listOfPosts) {
    const postContainer = document.createElement("article");
    postContainer.id = post.id;
    postContainer.classList.add("post-item");

    const title = document.createElement("h2");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    const button = document.createElement("button");
    button.textContent = "DELETE Content";

    postContainer.append(title);
    postContainer.append(body);
    postContainer.append(button);

    listElement.append(postContainer);
  }
}

fetchButton.addEventListener("click", fecthPosts);
```

### Cómo crear una función reutilizable para peticiones HTTP

La idea es no repetir el mismo `fetch` cada vez que necesites un GET, POST o DELETE. En lugar de eso, defines una función que centralice la lógica.

Esta función, llamada `sendHTTPRequest`, recibe tres parámetros: el método HTTP, la URL destino y la data que vas a enviar. Dentro retorna un `fetch` configurado con esos valores.

```javascript
function sendHttpRequest(method, url, data) {
  return fetch(url, {
    method: method,
    body: JSON.stringify(data),
    headers: {
      'Content-Type': 'application/json'
    }
  }).then(response => {
    return response.json();
  });
}
```

**¿Qué hace JSON.stringify dentro del body?** Convierte un objeto de JavaScript en una cadena con formato JSON, que es el formato estándar para enviar datos al servidor. El header `Content-Type: application/json` le indica al servidor cómo debe interpretar la información que llega. Sin ese header, el backend podría no procesar correctamente tu payload.

### Por qué usar then con fetch

Como `fetch` devuelve una promesa, encadenas un `.then()` para transformar la respuesta cruda en JSON utilizable. Así, cuando llames a la función desde otra parte del código, ya recibes los datos listos para trabajar.

### Cómo hacer un GET con fetch y async await

Una vez tienes la función base, puedes construir funciones específicas encima. Por ejemplo, una función `fetchPosts` que traiga todos los posts desde la API.

Aquí entra `async`/`await`, que te permite escribir código asíncrono con una sintaxis más legible y sin bloquear la carga del navegador.

```javascript
async function fetchPosts() {
  const responseData = await sendHttpRequest(
    'GET',
    'https://jsonplaceholder.typicode.com/posts'
  );
  const listOfPosts = responseData;
  console.log(listOfPosts);
}
```

**¿Qué hace await en una función async?** Pausa la ejecución hasta que la promesa se resuelva, devolviendo el valor final sin bloquear el resto de la página. Guardar la respuesta en una nueva constante como `listOfPosts` mantiene limpia la variable original y mejora la legibilidad cuando el código crece.

### Dónde verificar que tu request funciona

La pestaña **Network** de las DevTools es donde pasarás la mayor parte del tiempo cuando trabajes con APIs. Ahí confirmas el estatus de la petición, revisas el preview de la respuesta y detectas errores. Un estatus 200 significa que el servidor respondió correctamente.

### Cómo inyectar la respuesta del API en el HTML

La API devuelve un arreglo de objetos, y cada objeto representa un post con propiedades como `id`, `title` y `body`. Para mostrarlos en pantalla, necesitas iterar ese arreglo y crear elementos del DOM por cada item.

La estrategia es usar un bucle `for...of` que recorra cada post y construya dinámicamente una tarjeta HTML.

```javascript
for (const post of listOfPosts) {
  const postContainer = document.createElement('article');
  postContainer.className = 'post-item';

  const postTitle = document.createElement('h2');
  postTitle.textContent = post.title;

  const postBody = document.createElement('p');
  postBody.textContent = post.body;

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Borrar contenido';

  postContainer.append(postTitle, postBody, deleteButton);
  listElement.append(postContainer);
}
```

Cada elemento creado con `createElement` se ensambla dentro de un `article`, que actúa como contenedor tipo tarjeta. Después haces `append` al contenedor general que vive en tu HTML.

### Cómo conectar el botón con la función fetch

Falta el último paso: que el botón dispare la petición cuando el usuario haga clic. Esto se logra con `addEventListener`.

```javascript
fetchButton.addEventListener('click', fetchPosts);
```

Con esa línea, cada clic en Get Content ejecuta la función, trae los datos del servidor y los pinta en pantalla. Si dominas la manipulación del DOM, este paso te resultará familiar; si no, vale la pena reforzar ese tema antes de seguir avanzando.

---

## Enviar un POST con Fetch API y formularios

Enviar un POST con Fetch API en JavaScript te permite mandar información desde un formulario al servidor sin recargar la página. Aquí verás cómo capturar los valores de un input, construir el objeto que viaja en el body y disparar la petición al hacer submit, todo con código limpio y verificable en la pestaña Network del navegador.

### ¿Cómo se construye la función createPost en JavaScript?

La idea es encapsular la lógica del envío en una función `async` que reciba el título y el contenido como parámetros, y que arme un objeto con la estructura que la API espera.

La estructura del post tiene tres campos: `title`, `body` y `userId`. El `userId` se genera de manera aleatoria con `Math.random()` para que el servidor reciba un identificador y no rompa el contrato de la API.

```javascript
const userId = Math.random();

async function createPost(title, content) {
  const post = {
    title: title,
    body: content,
    userId: userId,
  };

  await fetchData({
    method: 'POST',
    url: 'https://jsonplaceholder.typicode.com/posts',
    data: post,
  });
}
```

**¿Qué es un POST en HTTP?** Es el verbo que usas para enviar información al servidor. A diferencia de un GET, lleva un body con los datos que quieres crear o registrar.

### ¿Cómo capturar los valores del formulario sin recargar la página?

Cuando un botón tiene `type="submit"`, el navegador recarga la página por defecto. Para evitarlo, escuchas el evento `submit` del formulario y llamas a `event.preventDefault()`.

Después, accedes a los inputs usando `event.currentTarget.querySelector` con el id correspondiente y extraes su `.value`.

```javascript
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = event.currentTarget.querySelector('#title').value;
  const content = event.currentTarget.querySelector('#content').value;

  createPost(title, content);
});
```

Fíjate en el detalle: `currentTarget` apunta al formulario que disparó el evento, y desde ahí buscas los inputs por su id. Si olvidas el `.value`, recibes el nodo del DOM, no el texto que el usuario escribió.

**¿Por qué usar event.preventDefault()?** Porque cancela el comportamiento por defecto del submit, que es recargar la página. Sin esto, pierdes el control del flujo en JavaScript.

### ¿Cómo verificar la petición POST en la pestaña Network?

Abre las DevTools del navegador, ve a la pestaña Network y envía el formulario. Deberías ver una nueva entrada con el método POST y un código de estado **201 Created**, que confirma que el recurso se creó correctamente.

Al abrir esa petición revisa tres cosas:

- **Headers:** el método usado, la URL destino y el código de estado.
- **Payload:** el JSON con `title`, `body` y `userId` que enviaste.
- **Response:** la respuesta del servidor con el id asignado al nuevo recurso.

Esto te da evidencia de que tu `fetch` viajó como POST, con el body correcto y que el servidor respondió. Si quieres que el `userId` sea un entero en lugar de un decimal, envuelve el `Math.random()` en `Math.floor()` y multiplícalo por el rango que necesites.

**¿Qué significa el código 201 en una API?** Que el servidor recibió tu POST y creó el recurso con éxito. Es la respuesta esperada cuando envías datos nuevos.

### ¿Qué pasa cuando hay un typo en querySelector?

Un error común es escribir mal el selector o el nombre de la propiedad. La consola te marca el error en la línea exacta, por ejemplo un `target` mal escrito o un id que no existe en el HTML.

La estrategia rápida es:

1. Leer el mensaje de error y ubicar la línea.
2. Verificar que el id del input coincida con el selector.
3. Confirmar que estás accediendo a `.value` y no al elemento completo.

Con estos tres pasos resuelves la mayoría de fallos al capturar valores de un formulario.

---

## Cómo borrar posts con fetch y delegation pattern

Borrar un post desde JavaScript no es solo asociar un clic a un botón y listo. Cuando trabajas con peticiones HTTP `DELETE` necesitas identificar el elemento correcto, optimizar el rendimiento y comunicarte bien con el servidor. Aquí entra el **delegation pattern**, una técnica que delega el evento al contenedor padre en lugar de a cada botón individual.

```javascript
postList.addEventListener("click", (event) => {
  console.log(event);
  if (event.target.tagName === "BUTTON") {
    const postId = event.target.closest("article").id;
    console.log(postId);
    sendHTTPRequest(
      "DELETE",
      `https://jsonplaceholder.typicode.com/posts/${postId}`
    );
  }
});
```

### Por qué usar el delegation pattern para borrar elementos

Cuando tienes muchas tarjetas renderizadas en pantalla, asignar un `addEventListener` a cada botón consume memoria y vuelve tu código más difícil de mantener. La solución es escuchar el clic una sola vez en el contenedor padre, y desde ahí detectar a qué elemento se le dio clic.

En el ejemplo, el padre es una `section` con id `post-list`, que contiene todas las tarjetas. A ese contenedor le agregas el evento de clic, y luego usas el objeto `event` para saber exactamente qué se presionó.

**¿Qué es el delegation pattern?** Es una técnica donde asignas un único evento al elemento padre en lugar de a cada hijo. El padre detecta el clic y, mediante `event.target`, identifica al hijo específico que lo recibió. Este patrón mejora el performance y simplifica el manejo de elementos creados dinámicamente, como tarjetas que llegan desde una API.

### Cómo identificar el botón clickeado con event.target

Dentro del listener, el objeto `event` te da acceso a `event.target`, que es el elemento HTML exacto donde ocurrió el clic. Si imprimes un `console.log(event)` puedes navegar entre sus propiedades y confirmar qué nodo recibió la interacción.

Para filtrar solo los clics que importan, validas el `tagName`:

```javascript
if (event.target.tagName === 'BUTTON') {
  // ejecutar acción de borrado
}
```

Esta validación evita que cualquier clic dentro del contenedor active el borrado. Solo cuando el `tagName` coincide con `BUTTON`, sigues con la lógica.

### Cómo obtener el id del post con closest

Cada tarjeta es un `article` con un id único. Para llegar a ese id desde el botón, usas el método `closest`, que sube por el árbol del DOM hasta encontrar el ancestro más cercano que coincida con el selector.

```javascript
const postId = event.target.closest('article').id;
```

Esto te entrega el identificador exacto del post al que pertenece el botón, sin importar dónde esté ubicado dentro de la tarjeta.

### Cómo enviar la petición DELETE con fetch

Una vez que tienes el `postId`, llamas a tu función de fetch indicando el método `DELETE` y construyes la URL incluyendo el id del recurso a eliminar.

```javascript
fetch(`https://api.ejemplo.com/posts/${postId}`, { method: 'DELETE' });
```

Las template literals con backticks permiten inyectar la variable `postId` directamente en la URL. Esta estructura sigue el estándar REST: el verbo HTTP indica la acción y la URL apunta al recurso específico.

**¿Qué hace el método DELETE en una API REST?** Le indica al servidor que elimine el recurso identificado en la URL. Normalmente no devuelve datos en el cuerpo de la respuesta, solo un código de estado como 200 si todo salió bien.

Leer la documentación de cada API es fundamental. Cada servicio define cómo espera recibir los parámetros, qué cabeceras requiere y qué respuesta devuelve. Saltarte ese paso suele provocar errores silenciosos.

### Cómo validar que la petición DELETE funcionó

Si trabajas con una API fake como JSONPlaceholder, el cambio no se refleja en pantalla porque el servidor no persiste la modificación. Aun así, puedes confirmar que la petición salió correctamente desde las herramientas de desarrollo del navegador.

En la pestaña Network verás:

- El método utilizado, en este caso DELETE.
- La URL completa con el id del post inyectado.
- El código de estado HTTP, idealmente 200.
- El tipo de petición registrada como fetch.

En una API real, el siguiente paso sería volver a pedir la lista de posts para que el elemento eliminado deje de aparecer, ya que el cliente debe sincronizarse con el estado actual de la base de datos.

### Qué pasos seguir después de borrar un post en producción

1. Confirmar que el servidor respondió con un estado exitoso.
2. Actualizar la interfaz, ya sea removiendo la tarjeta del DOM o solicitando de nuevo la lista completa.
3. Manejar errores con `try/catch` o `.catch()` para avisar al usuario si algo falló.

Con esta combinación de delegation pattern, `event.target`, `closest` y `fetch` con método `DELETE`, ya tienes el flujo completo para eliminar recursos desde el frontend.

---

## Manejo de IDs en JavaScript para eliminar artículos del DOM

Cuando trabajas con una API y necesitas eliminar un registro específico, el paso más importante es saber de dónde proviene el identificador único que le envías al servidor. Entender este flujo completo es lo que marca la diferencia entre un código funcional y uno que falla sin explicación aparente.

### ¿De dónde viene el ID que usamos para borrar un post?

El ID de cada post no es algo que inventemos o asignemos manualmente. Viene directamente en la respuesta del servidor cuando hacemos una petición GET. Si revisamos la pestaña Network del navegador y seleccionamos la petición a posts, podemos ver en la sección de response o preview que cada objeto del arreglo incluye su propio ID.

Esto significa que el servidor es quien asigna y controla los identificadores. Nuestro trabajo en el frontend es simplemente capturar ese dato y utilizarlo cuando sea necesario, por ejemplo, al momento de enviar una solicitud de eliminación.

### ¿Cómo se asigna el ID a cada elemento del DOM?

Una vez que obtenemos la respuesta del servidor, generamos dinámicamente los elementos HTML con JavaScript. El proceso funciona así:

1. Se recorre la lista de posts con un loop.
2. Por cada post, se crea un elemento `<article>` que funciona como contenedor.
3. A ese contenedor se le asigna el atributo `id` con el valor que viene de la respuesta.

En código, esto se traduce a algo como:

```javascript
postContainer.id = post.id;
```

De esta forma, cada `<article>` en el DOM queda vinculado con su ID real del servidor. Si inspeccionamos los elementos en el navegador, podemos confirmar que cada artículo tiene asignado el identificador correcto.

### ¿Por qué es importante este vínculo entre DOM y servidor?

Cuando el usuario decide borrar un post, necesitamos recuperar ese atributo `id` de la etiqueta HTML. Lo guardamos en una variable, por ejemplo `postId`, y se lo enviamos de vuelta al servidor para que sepa exactamente cuál registro debe eliminar.

El flujo completo se resume en estos pasos:

1. El servidor responde con una lista de posts, cada uno con su ID.
2. JavaScript genera elementos `<article>` y les asigna el ID correspondiente.
3. Al hacer clic en borrar, se lee el atributo `id` del elemento.
4. Ese valor se envía al servidor como parte de la petición DELETE.

### ¿Qué sucede si no asignamos correctamente el ID?

Sin este paso, el servidor no tendría forma de saber cuál post queremos eliminar. El atributo `id` en el DOM actúa como puente entre lo que el usuario ve en pantalla y el registro almacenado en la base de datos. Es una práctica común y fundamental en cualquier aplicación que consuma una API REST.

Este patrón de guardar identificadores del servidor en atributos del DOM es algo que encontrarás en prácticamente cualquier proyecto que maneje operaciones CRUD.

---

## Actualizaciones y nuevas funciones en JavaScript

Dominar los fundamentos de JavaScript es solo el primer paso. El lenguaje sigue evolucionando constantemente, y cada nueva propuesta busca resolver problemas reales que enfrentarás a medida que tus proyectos crezcan en complejidad. Conocer hacia dónde se dirige JavaScript te permite prepararte y escribir código más eficiente.

### ¿Por qué JavaScript sigue evolucionando?

A lo largo del aprendizaje de los fundamentos, conceptos como las clases, las variables `const` y `let`, y las arrow functions demuestran que JavaScript no es un lenguaje estático. Cada cierto tiempo aparecen nuevas características pensadas para facilitar el trabajo del desarrollador.

Las propuestas que se incorporan al lenguaje están diseñadas con un objetivo claro: que los problemas comunes dejen de ser problemas. En lugar de buscar soluciones alternativas o workarounds, el propio lenguaje ofrece herramientas nativas para resolverlos. Esto significa que mantenerte informado sobre las actualizaciones de JavaScript es una inversión directa en tu productividad.

### ¿Dónde consultar las nuevas propuestas del lenguaje?

La recomendación principal es seguir de cerca la documentación oficial y los repositorios donde se publican las propuestas en desarrollo. Leer sobre lo que se está trabajando actualmente y lo que viene próximamente te da una ventaja competitiva, ya que estarás preparado antes de que las nuevas funcionalidades se implementen en los navegadores.

### ¿Qué caminos seguir después de aprender los fundamentos?

Con los fundamentos sólidos, se abren varias áreas donde puedes aplicar todo lo aprendido:

- **Manipulación del DOM:** crear páginas dinámicas al cien por ciento con JavaScript Vanilla, controlando elementos HTML directamente desde el código.
- **Componentes con JavaScript puro:** generar fragmentos de código encapsulados que funcionen como bloques reutilizables para construir interfaces completas.
- **APIs del navegador:** aprovechar las interfaces que el navegador ofrece de forma nativa para hacer proyectos más robustos y con mayor funcionalidad.

**¿Qué es la manipulación del DOM y por qué es importante?** El DOM (Document Object Model) es la representación en forma de árbol de todos los elementos de una página web. Manipularlo con JavaScript permite modificar contenido, estilos y estructura sin necesidad de recargar la página. Es la base para cualquier interacción dinámica en el frontend.

**¿Cómo sacar ventaja de las APIs del navegador?** Los navegadores modernos incluyen una gran cantidad de APIs nativas: desde geolocalización hasta almacenamiento local, notificaciones y manejo de audio o video. Conocer estas herramientas permite construir aplicaciones más completas sin depender de librerías externas, lo que mejora el rendimiento y reduce la complejidad del proyecto.

Si ya cuentas con los fundamentos, el siguiente paso natural es experimentar con cada una de estas áreas y seguir practicando.

---

## Cierre

Con esto cerramos los fundamentos de JavaScript. Fueron seis documentos donde pasamos de no saber qué era una variable a entender el Event Loop, las promesas, el fetch, los métodos HTTP, el delegation pattern y cómo se conecta todo en una aplicación real. Es un recorrido largo, pero vale la pena cada tema porque cada uno se apoya en el anterior y juntos forman la base sobre la que se construye cualquier cosa más compleja.

Estoy muy emocionado de seguir profundizando mi conocimiento en lenguajes. Antes me preocupaba mucho aprender lenguajes, pero ahorita me di cuenta de que aprender con un lenguaje y bien aprendido es como aprenderlo en todos, porque la lógica y la metodología será la misma, solo cambiará la sintaxis. He trabajado backend en Django y siento que puedo hacer cosas interesantes con JavaScript; eventualmente seguiré aumentando estas capacidades para poder hacer mejores programas, en menor tiempo.

Estos fueron los fundamentos de JavaScript. Muchas gracias por la lectura.

Puedes seguir la bitácora completa del proyecto aquí: [https://santiagoencodigo.github.io/bitacora/](https://santiagoencodigo.github.io/bitacora/)

Y ver el proyecto de JavaScript en vivo aquí: [https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html](https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html)

O, si prefieres, [volver al inicio de este documento](#06-asincroníamd).
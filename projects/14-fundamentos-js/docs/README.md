# Fundamentos de JavaScript

Esta carpeta reúne la documentación y los apuntes de mi recorrido por los fundamentos de JavaScript. La idea nació como una forma de dejar todo organizado y bien explicado antes de pasar a proyectos más grandes o frameworks, porque siento que entender bien las bases del lenguaje es lo que marca la diferencia después.

Vengo de trabajar backend con Django y quería entender cómo se maneja JavaScript desde cero, tanto para el navegador como para el futuro. A lo largo de estos documentos fui viendo desde variables y tipos de datos hasta conceptos más densos como closures, programación orientada a objetos y asincronía con peticiones HTTP. Todo está redactado de forma casual, con ejemplos prácticos y explicaciones detalladas, pensado como una bitácora de estudio que pueda repasar cuando lo necesite.

## Enlaces del proyecto

- Bitácora completa: https://santiagoencodigo.github.io/bitacora/
- Proyecto desplegado: https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html

## Documentación

Los documentos están dentro de la carpeta `docs/` y siguen un orden progresivo:

1. [`01-introduccion-javascript.md`](./docs/01-introduccion-javascript.md): Qué es JavaScript, instalación de VS Code y Node.js, primer "Hola Mundo", variables con `let` y `const`, tipos de datos primitivos y complejos, strings, numbers y conversión de tipos.
2. [`02-estructuras-de-control-y-logica.md`](./docs/02-estructuras-de-control-y-logica.md): Operadores de comparación y lógicos, estructuras condicionales (`if`, `else if`, `else`), operador ternario, `switch`, y ciclos (`for`, `for of`, `for in`, `forEach`, `while`, `do while`), además de un juego de adivinanza como práctica.
3. [`03-funciones-y-this.md`](./docs/03-funciones-y-this.md): Funciones, parámetros y argumentos, diferencia entre funciones y métodos, funciones puras e impuras, arrow functions, lexical binding, `this`, scope chain, contextos de ejecución y closures.
4. [`04-manipulacion-de-arrays.md`](./docs/04-manipulacion-de-arrays.md): Creación de arrays, acceso por índice, mutabilidad e inmutabilidad, métodos que mutan (`push`, `pop`), métodos que iteran sin mutar (`map`, `forEach`, `filter`, `reduce`, `find`, `findIndex`), `slice` y spread operator.
5. [`05-poo.md`](./docs/05-poo.md): Programación orientada a objetos, objetos con propiedades y métodos, funciones constructoras e instancias, `prototype`, clases con sintaxis moderna, herencia con `extends` y `super`, uso de `this`, y un ejercicio práctico de validación de usuarios.
6. [`06-asincronia.md`](./docs/06-asincronia.md): Programación síncrona y asíncrona, Memory Heap, Call Stack, Web APIs, Event Loop, promesas, `async`/`await`, `for await`, fundamentos de HTTP, peticiones con `fetch`, métodos GET/POST/DELETE, delegation pattern y análisis en la pestaña Network.

Además, en [`changelog.md`](./docs/changelog.md) queda el registro de cada actualización y commit realizado sobre esta carpeta.

## Estructura de la carpeta

```text
14-fundamentos-js/
├── docs/
│   ├── 01-introduccion-javascript.md
│   ├── 02-estructuras-de-control-y-logica.md
│   ├── 03-funciones-y-this.md
│   ├── 04-manipulacion-de-arrays.md
│   ├── 05-poo.md
│   ├── 06-asincronia.md
│   └── changelog.md
└── README.md
```

## Notas

Este cierre de fundamentos no significa que deje JavaScript de lado, sino que ya tengo la base para construir cosas más interesantes. Los siguientes pasos serán armar un proyecto práctico que integre todo lo aprendido, seguir explorando la manipulación del DOM, las APIs del navegador y, más adelante, frameworks del ecosistema.

Aprender un lenguaje bien facilita muchísimo aprender otros, porque la lógica y la metodología son las mismas y lo único que cambia es la sintaxis. Así que este recorrido es una inversión directa en todo lo que venga después.
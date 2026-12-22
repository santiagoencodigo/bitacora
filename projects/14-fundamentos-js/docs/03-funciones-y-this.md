# 03-funciones-y-this.md

**Fecha:** 2026-12-21

**Commit:** **3.1.14-3** – `docs: ./projects/14-fundamentos-js/docs/ upload 03-funciones-y-this.md`

Este documento es la continuación directa de `02-estructuras-de-control-y-logica.md`. Ahí vimos cómo hacer que el código decida y repita; ahora entramos en una de las piezas más importantes de JavaScript: las funciones. Y no solo eso, también vamos a tocar temas que giran alrededor de ellas como `this`, el scope chain, los closures, las funciones puras e impuras y las arrow functions.

En este documento vamos a entender qué es una función, cómo se declara, cómo se invoca, qué diferencia hay entre una función y un método, por qué existen las funciones puras y las impuras, cómo funcionan las arrow functions y el lexical binding, cómo se comporta el scope chain con los contextos de ejecución, y qué son los closures y el ámbito léxico. Al final cerramos con una reflexión sobre por qué conviene priorizar los fundamentos antes que los frameworks, y una mención de lo que viene más adelante: arrays, POO y asincronía.

---

## Tabla de contenido

1. [Funciones en JavaScript: cómo calcular precios con descuentos](#funciones-en-javascript-cómo-calcular-precios-con-descuentos)
2. [Diferencias entre funciones y métodos en JavaScript](#diferencias-entre-funciones-y-métodos-en-javascript)
3. [Funciones puras e impuras](#funciones-puras-e-impuras)
4. [Arrow functions y lexical binding](#arrow-functions-y-lexical-binding)
5. [Scope chain y contextos en JavaScript](#scope-chain-y-contextos-en-javascript)
6. [Closures y ámbito léxico](#closures-y-ámbito-léxico)
7. [Por qué priorizar los fundamentos antes que las herramientas](#por-qué-priorizar-los-fundamentos-antes-que-las-herramientas)
8. [Cierre](#cierre)

---

## Funciones en JavaScript: cómo calcular precios con descuentos

### ¿Qué es una función?

Una función es un fragmento de código reutilizable. Es como una pieza de Lego que puedes ensamblar una y otra vez para construir lo que necesites. En lugar de escribir la misma lógica una y otra vez, la encapsulas en una función y la ejecutas cuantas veces haga falta, pasándole distintos datos de entrada.

Para profundizar en la teoría oficial, te recomiendo leer la guía de funciones de MDN: [https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Functions](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Functions)

> Para mí las funciones han sido muy interesantes de estudiar. Al inicio, en el proceso de aprendizaje, solo las usaba para cosas no tan importantes como cálculos matemáticos, solo para entender la estructura de una función. Pero ahora entiendo que una función tiene toda la lógica de cómo tratar un dato y qué hacer con este. Ahora entiendo bastante más cómo una función puede alterar una arquitectura de software y cómo un conjunto de funciones hacen un sistema. Esto probablemente ha sido lo más bonito de toda mi carrera, que apenas llevo estudiando un año y unos meses de forma seria. Y sin darme cuenta, ya he visto grandes cantidades de líneas de código que reflejan funciones y funciones.

### El ejemplo del Black Friday

Imagina que estás en pleno Black Friday, rodeado de ofertas, con decenas de prendas en la mano y sin saber cuánto pagarás realmente por cada una. Esa situación cotidiana es perfecta para entender por qué las funciones son una de las herramientas más poderosas que puedes aprender. Cada prenda tiene un precio original y un porcentaje de descuento, pero no tienes el precio final. Hacer ese cálculo manualmente con cada artículo consume tiempo. Una función resuelve eso: le entregas el precio y el porcentaje, y ella te devuelve el valor que debes pagar.

Antes de escribir código, conviene identificar dos elementos esenciales:

- **Inputs (entradas):** los datos que alimentan al programa, como el precio y el porcentaje de descuento.
- **Output (salida):** el resultado esperado, en este caso el precio final con descuento aplicado.

### Anatomía de una función en JavaScript

Cada función tiene partes bien definidas que conviene reconocer:

- **Palabra clave `function`:** indica al intérprete que estás declarando una función.
- **Nombre:** se escribe en camelCase, donde la primera letra va en minúscula y cada palabra siguiente inicia con mayúscula.
- **Parámetros:** van entre paréntesis y representan las entradas. Son opcionales; no todas las funciones los requieren.
- **Llaves `{}`:** delimitan el cuerpo de la función, es decir, el bloque donde vive toda la lógica.
- **`return`:** devuelve un valor al exterior. También es opcional; una función puede ejecutar código sin retornar nada.
- **Llamado o invocación:** se ejecuta escribiendo el nombre de la función seguido de paréntesis con los argumentos, que son los valores reales que sustituyen a los parámetros.

### ¿Cuál es la diferencia entre parámetros y argumentos?

Los **parámetros** son las variables genéricas declaradas en la definición de la función. Los **argumentos** son los valores concretos que pasas al momento de invocarla. Por ejemplo, si la función `suma` recibe `a` y `b` como parámetros, al llamarla con `suma(3, 5)` los números 3 y 5 son los argumentos.

### Cómo crear una función para calcular precios con descuento

Con la teoría clara, el paso siguiente es escribir el código. La función `calculateDiscountedPrice` recibe dos parámetros: `price` y `discountPercentage`.

```javascript
function calculateDiscountedPrice(price, discountPercentage) {
  const discount = (price * discountPercentage) / 100
  const priceWithDiscount = price - discount

  return priceWithDiscount
}

const originalPrice = 1000
const discountPercentage = 15
const finalPrice = calculateDiscountedPrice(originalPrice, discountPercentage)

console.log('Original Price: $' + originalPrice)
console.log('Discount: ' + discountPercentage + '%')
console.log('Price with discount: $' + finalPrice)
```

La fórmula es directa: se multiplica el precio por el porcentaje y se divide entre cien para obtener el monto del descuento. Luego se resta al precio original y se retorna el resultado.

Al correr el programa con `node`, la consola muestra algo así:

- Precio original: 1000.
- Descuento: 15 %.
- Precio final: 850.

Si cambias `originalPrice` a otro valor y `discountPercentage` a 20, el programa recalcula automáticamente sin modificar la función. Esa es la esencia de la reutilización: un mismo bloque de código sirve para todas las prendas que quieras evaluar.

---

## Diferencias entre funciones y métodos en JavaScript

### ¿Qué es la POO?

La programación orientada a objetos (POO) es un paradigma que organiza el código en torno a "objetos". Un objeto es una entidad que agrupa datos (llamados **atributos** o propiedades) y comportamientos (llamados **métodos**). La idea es modelar el mundo real: un carro tiene atributos como marca, modelo y color, y métodos como arrancar o frenar. En JavaScript, los objetos se pueden crear de muchas formas, y las funciones cumplen un papel central porque son la base de los métodos.

### ¿Qué es un método y qué son atributos?

- **Atributo (o propiedad):** un dato asociado a un objeto. Por ejemplo, en `rocket = { name: 'Falcon 9' }`, `name` es un atributo.
- **Método:** una función que vive dentro de un objeto. En el mismo ejemplo, si `rocket` tiene una propiedad `launchMessage` que es una función, entonces `launchMessage` es un método del objeto `rocket`.

En JavaScript, las funciones son en realidad objetos. Eso significa que tienen propiedades y métodos propios, y que pueden ser tratadas como cualquier otro valor: pasarse como argumento, retornarse desde otra función, asignarse a variables, etc.

### Capacidades de las funciones como objetos

El siguiente código muestra varias de las capacidades que tienen las funciones al igual que otros objetos:

```javascript
// 1. Pasar funciones como argumentos -> callback

function a() {}
function b(a) {}
b(a)

// 2. Retornar funciones

function a() {
  function b() {}
  return b
}

// 3. Asignar funciones a variables -> Expresión de función

const a = function () {}

// 4. Tener propiedades y métodos

function a() {}
const obj = {}
a.call(obj)

// 5. Anidar funciones -> Nested functions

function a() {
  function b() {
    function c() {}
    c()
  }
  b()
}
a()

// 6. Almacenar funciones en objetos

const rocket = {
  name: 'Falcon 9',
  launchMessage: function launchMessage() {
    console.log('Despegue')
  }
}

rocket.launchMessage()
```

Vamos a desmenuzarlo por partes.

**1. Pasar funciones como argumentos (callback).** Una función se puede pasar como argumento a otra función. Eso se conoce como callback. Permite modularizar el código y ejecutar lógica una vez que ocurre un evento particular.

**2. Retornar funciones.** Una función puede devolver otra función. Esto permite crear funciones dinámicas y reutilizables, y es la base de patrones como los closures (que veremos más adelante).

**3. Asignar funciones a variables (expresión de función).** En JavaScript las funciones pueden asignarse a variables. Cuando haces `const a = function () {}`, estás creando una expresión de función, también conocida como función anónima porque no tiene nombre propio.

**4. Tener propiedades y métodos.** Como las funciones son objetos, pueden poseer propiedades y métodos. Un ejemplo clásico es `call`, que permite establecer explícitamente el contexto de `this` dentro de la función. Así, `a.call(obj)` ejecuta la función `a` con `obj` como su `this`.

**5. Anidar funciones (nested functions).** Puedes definir funciones dentro de otras funciones. Esto agrupa lógicamente funciones relacionadas y permite que la función interna acceda a variables de la externa. Es uno de los conceptos clave detrás de los closures.

**6. Almacenar funciones en objetos.** Cuando una función se almacena como propiedad de un objeto, se le llama método del objeto. En el ejemplo, `rocket.launchMessage` es un método de `rocket`.

### Diferencia central entre función y método

La diferencia principal entre una función y un método radica en su contexto de uso. Una **función** es un bloque de código independiente que se declara y se invoca por su nombre. Un **método** es una función que está asociada a un objeto y se invoca a través de ese objeto, por ejemplo `rocket.launchMessage()`. La función vive por sí sola; el método vive dentro de un objeto y normalmente usa `this` para acceder a las propiedades del objeto al que pertenece.

En resumen: tanto funciones como métodos son herramientas poderosas en JavaScript. Con ellas puedes estructurar tu código de manera eficiente, crear funciones reutilizables, modularizar el flujo del programa y gestionar efectivamente los contextos de ejecución.

---

## Funciones puras e impuras

### ¿Qué son las funciones puras?

En el mundo de la programación, donde se busca eficiencia y claridad, las funciones puras juegan un papel crucial. Se caracterizan por dos propiedades fundamentales:

- **Determinismo:** dada una entrada particular, una función pura siempre produce la misma salida. No importa cuántas veces la llames con los mismos argumentos; el resultado será siempre el mismo.
- **Ausencia de efectos secundarios:** estas funciones no alteran estados fuera de su propio entorno. No modifican variables globales ni interactúan con elementos externos como bases de datos o APIs.

### ¿Cuáles son los efectos secundarios?

En contraste con las funciones puras, muchos programas dependen de efectos secundarios para cumplir sus propósitos. Algunos ejemplos:

- **Modificar variables globales:** acceder y alterar variables fuera del alcance local de una función.
- **Modificar parámetros:** cambiar los valores de los argumentos pasados a una función.
- **Solicitudes HTTP:** llamadas a servicios externos o APIs.
- **Imprimir mensajes:** `console.log` y `alert` producen salidas visibles o auditables.
- **Manipulación del DOM:** interacciones con la estructura del documento en navegadores.
- **Consultas de tiempo:** obtener la hora o fecha actual afecta al estado del programa de forma impredecible.

Aunque estos efectos pueden parecer negativos, muchos son necesarios para las aplicaciones prácticas.

### ¿Cómo se estructura una función pura?

```javascript
function sum(a, b) {
  return a + b;
}
```

Esta función es pura porque siempre devuelve el mismo resultado con los mismos argumentos y no produce efectos secundarios. Si le agregamos un `console.log` dentro, deja de ser pura:

```javascript
function sumYLog(a, b) {
  console.log(a);
  return a + b;
}
```

Al agregar `console.log`, la función deja de ser pura porque ahora produce un efecto secundario.

### ¿Por qué son importantes las funciones puras?

- **Facilidad de prueba:** como no dependen del estado del programa ni lo modifican, son más fáciles de aislar y probar.
- **Previsibilidad y confiabilidad:** siempre ofrecen el mismo resultado para los mismos inputs.
- **Optimización y paralelismo:** facilitan optimizaciones como la memoización y son ideales para programas concurrentes.

La combinación de funciones puras también resulta en funciones puras. Por ejemplo, combinando `square` y `addTen`:

```javascript
function square(x) {
  return x * x;
}

function addTen(y) {
  return y + 10;
}

const number = 5;
const finalResult = addTen(square(number)); // 35
```

La combinación sigue manteniendo la pureza y ofrece la garantía de resultados constantes sin efectos adicionales.

### Código de ejemplo completo

```javascript
// Funciones puras

// Side Effects
// 1. Modificar variables globales
// 2. Modificar parámetros
// 3. Solicitudes HTTP
// 4. Imprimir mensajes en pantalla o consola
// 5. Manipulación del DOM
// 6. Obtener la hora actual

function sum(a, b) {
  return a + b
}

// Funciones impuras

function sum(a, b) {
  console.log('A: ', a)
  return a + b
}

let total = 0

function sumWithSideEffect(a) {
  total += a
  return total
}

// Función pura

function square(x) {
  return x * x
}

function addTen(y) {
  return y + 10
}

const number = 5
const finalResult = addTen(square(number))
console.log(finalResult)
```

> Me parece interesante ver que hay funciones puras e impuras. Son conceptos bastante técnicos al momento de programar, y me imagino que deben existir muchos más así. Es curioso cómo algo que suena tan abstracto (que una función no toque nada fuera de sí misma) termina siendo una herramienta práctica para que el código sea más fácil de probar y de razonar. Poco a poco voy viendo que estos conceptos no son teoría suelta, sino decisiones de diseño que afectan directamente cómo se mantiene un proyecto.

---

## Arrow functions y lexical binding

Las arrow functions en JavaScript surgieron para escribir funciones más cortas y, sobre todo, para evitar problemas con el `this`. Si vienes de funciones tradicionales y quieres entender cuándo usar cada una, esta guía te muestra la sintaxis paso a paso y por qué el lexical binding cambia la forma en que tu código se comporta.

### ¿Qué son las arrow functions y en qué se diferencian de las funciones tradicionales?

Una función tradicional usa la palabra reservada `function`, recibe parámetros y ejecuta un cuerpo entre llaves. Una arrow function hace exactamente lo mismo, pero quita la palabra `function` y agrega una flecha `=>` entre los parámetros y el cuerpo.

```javascript
// Función tradicional (expresión de función)
const greeting = function (name) {
  return `Hi, ${name}`
}

// Arrow function equivalente
const newGreeting = (name) => {
  return `Hi, ${name}`
}
```

La estructura cambia en tres puntos: desaparece `function`, aparece la flecha y, como verás abajo, puedes simplificar aún más el cuerpo y los paréntesis.

¿Por qué usar arrow functions si ya existen las funciones tradicionales? Por dos razones: hacer el código más corto y evitar la vinculación con `this`. Las arrow functions no crean su propio contexto de ejecución.

### Retorno implícito

Cuando el cuerpo de la función tiene una sola expresión, puedes eliminar las llaves y el `return`. Eso se llama retorno implícito.

```javascript
// Retorno explícito
const newGreeting = (name) => {
  return `Hi, ${name}`
}

// Retorno implícito
const newGreetingImplicit = name => `Hi, ${name}`
```

El resultado es el mismo, pero el código queda en una sola línea y se lee más rápido.

### ¿Cuándo necesito los paréntesis en los parámetros?

La regla es simple y depende de cuántos parámetros recibes:

- Con un solo parámetro, los paréntesis son opcionales: `name => \`Hi, ${name}\``.
- Con dos o más parámetros, los paréntesis son obligatorios: `(name, lastName) => \`Hi, I'm ${name} ${lastName}\``.
- Sin parámetros, también necesitas los paréntesis vacíos: `() => 'Hi'`.

### ¿Qué es el lexical binding y por qué afecta al this?

El lexical binding o enlace léxico es la forma en que las arrow functions resuelven el `this`. A diferencia de una función tradicional, una arrow function no crea su propio `this`, sino que toma el del contexto donde fue definida.

El ejemplo más claro aparece cuando defines métodos dentro de un objeto:

```javascript
const fictionalCharacter = {
  name: 'Uncle Ben',
  messageWithTraditionalFunction: function (message) {
    console.log(`${this.name} says: ${message}`)
  },
  messageWithArrowFunction: (message) => {
    console.log(`${this.name} says: ${message}`)
  }
}

fictionalCharacter.messageWithTraditionalFunction('With great power comes great responsibility.')
fictionalCharacter.messageWithArrowFunction('Beware of Doctor Octopus.')
```

Al ejecutar este código, la primera llamada imprime:

```
Uncle Ben says: With great power comes great responsibility.
```

La segunda imprime:

```
undefined says: Beware of Doctor Octopus.
```

¿Por qué `this` es `undefined` en la arrow function dentro de un objeto? Porque la arrow function no se vincula al objeto que la contiene. Hereda el `this` del scope superior, que en este caso no tiene la propiedad `name`.

### ¿Cuándo conviene usar arrow functions y cuándo no?

Usa arrow functions cuando quieras código corto, callbacks o cuando necesites preservar el `this` del scope exterior, por ejemplo dentro de un `setTimeout` o un `map`.

Evítalas como métodos de objeto si vas a usar `this` para acceder a propiedades del propio objeto. En ese caso, una función tradicional te da el comportamiento que esperas.

¿Las arrow functions reemplazan a las funciones tradicionales? No. Son herramientas distintas. La elección depende de si necesitas tu propio `this` o prefieres heredarlo del contexto léxico.

---

## Scope chain y contextos en JavaScript

Entender los contextos de ejecución y el scope chain en JavaScript es lo que te permite predecir qué valor toma una variable cuando tu código corre. Si trabajas con `var`, `let` o `const`, dominar este tema evita errores silenciosos y comportamientos inesperados.

La idea base es simple: cada variable vive en un alcance, y ese alcance decide quién puede leerla.

### ¿Por qué importan var, let y const en el scope?

Las tres palabras clave declaran variables, pero no son intercambiables:

- `var` tiene scope de tipo **function**.
- `let` tiene scope de tipo **block**.
- `const` también tiene scope de tipo **block**, y además no permite reasignación.

Cuando declaras una variable estás escribiendo lo que va al lado izquierdo del `=`, y cuando la asignas estás definiendo lo que va al lado derecho. Esa separación importa porque marca el momento exacto en que el motor de JavaScript reserva el espacio y le da un valor.

¿Qué es el scope? Es el área del código donde una variable existe y puede ser usada. Si una variable se declara dentro de una función, vive ahí dentro. Si se declara fuera, vive en el contexto global.

### ¿Cómo funcionan los contextos de ejecución?

La mejor analogía son las muñecas rusas: una muñeca grande guarda muñecas más pequeñas adentro. El contexto global es la muñeca grande y los contextos locales son las funciones o bloques que viven dentro.

```javascript
const productName = "smartphone";
const price = 599;
const brand = "Tech Co.";

function getProductInfo() {
  const productName = "laptop";
  const price = 899;
  return `The ${productName} costs ${price} from ${brand}`;
}

console.log(getProductInfo());
```

La salida es:

```
The laptop costs 899 from Tech Co.
```

¿Por qué? Porque dentro de la función se priorizan las variables locales (`productName` y `price`), pero `brand` no existe ahí, así que el motor sale a buscarla al contexto global.

Ahora cambia solo el `console.log` para que no ejecute la función, sino que use directamente las variables:

```javascript
console.log(`The ${productName} costs ${price} from ${brand}`);
```

La salida ahora es:

```
The smartphone costs 599 from Tech Co.
```

La función queda completamente ignorada porque nunca se invoca, y el `console.log` solo ve las variables del contexto global.

### ¿Qué cuenta como un bloque en JavaScript?

Un bloque es cualquier estructura que abre y cierra con llaves `{}`. Ahí es donde nace un contexto local:

- Funciones.
- Ciclos `for` y `while`.
- Condicionales como `if` y `else`.
- Bloques de llaves sueltos.

Cada uno de estos crea su propio espacio donde `let` y `const` viven aisladas del exterior.

### ¿Cómo se forma el scope chain?

El **scope chain** o cadena de alcances es la ruta que sigue JavaScript para encontrar una variable cuando no la halla en su contexto inmediato. Va de adentro hacia afuera, nunca al revés.

Desde un contexto local sí puedes acceder a variables del contexto global. Desde el contexto global no puedes acceder a variables locales. Esa es la regla de oro.

Mira este caso con funciones anidadas:

```javascript
const globalVariable = "globalOne";

function localOne() {
  console.log(globalVariable);
  // console.log(localVariable); // ReferenceError

  function localTwo() {
    const carrot = "zanahoria";
    console.log("localTwo", carrot);
  }

  function localThree() {
    console.log("localThree", carrot); // error
  }

  localTwo();
  localThree();
}

console.log(localOne());
```

Cuando ejecutas esto, `localTwo` imprime su zanahoria sin problema porque `carrot` vive en su propio scope. Pero `localThree` falla: busca `carrot` en su scope, no la encuentra, sube a `localOne`, tampoco está, sube al contexto global, y como tampoco existe ahí, lanza un error.

¿Por qué dos funciones hermanas no comparten variables? Porque están al mismo nivel del scope chain. `localTwo` y `localThree` son dos muñecas del mismo tamaño dentro de `localOne`. Solo pueden mirar hacia arriba (su contenedor), nunca hacia los lados.

Esta lógica te da una herramienta poderosa: puedes encapsular variables dentro de una función sabiendo que nadie afuera podrá tocarlas, y al mismo tiempo aprovechar las variables globales sin tener que pasarlas como argumento.

> Entender esto es importantísimo para saber el alcance de nuestras funciones. Si no comprendes el scope chain, es muy fácil terminar con errores raros donde una variable "no existe" aunque tú jures que la declaraste. Con el tiempo uno aprende a leer el código como una serie de capas: sé dónde vive cada variable y quién puede verla, y deja de ser magia.

---

## Closures y ámbito léxico

Comprender cómo una función puede recordar variables de su entorno exterior, incluso después de haberse ejecutado, es fundamental para escribir código flexible y potente en JavaScript. Esto es exactamente lo que logran los closures.

### ¿Qué es un closure y cómo se relaciona con el ámbito léxico?

Un **closure** es una función que tiene acceso a variables de un ámbito externo, incluso después de que esa función externa ya haya terminado de ejecutarse. Para comprender esta idea es necesario conocer el **ámbito léxico** (lexical scope): cuando una función se declara, se crea un ámbito léxico que le permite acceder tanto a sus propias variables como a las de ámbitos superiores.

En la práctica, esto significa que si dentro de una función externa (outer function) se define una función interna (inner function), esta última puede leer y utilizar las variables de la primera.

### ¿Cómo se ve un closure en código?

```javascript
function outerFunction() {
  const outerVariable = "I am from Outer function";

  function innerFunction() {
    console.log(outerVariable);
  }

  return innerFunction;
}

const closureExample = outerFunction();
closureExample();
```

Al ejecutar el programa, la consola muestra:

```
I am from Outer function
```

Esto confirma que `innerFunction` accedió a la variable de su función contenedora, y eso es precisamente un closure.

### ¿Por qué hay que tener cuidado con el uso de memoria?

Los closures conservan referencias a las variables externas, lo que implica consumo de memoria. Para ilustrarlo, mira `createCounter`:

```javascript
function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const counterA = createCounter();
counterA(); // 1
counterA(); // 2

const counterB = createCounter();
counterB(); // 1
```

Cada llamada a `createCounter` genera un ámbito léxico independiente. Por eso `counterA` llega a 2 mientras `counterB` arranca en 1: cada instancia almacena su propio valor de `count` en memoria. Esto demuestra que, aunque los closures son muy útiles, conviene no abusar de ellos para evitar un consumo excesivo de recursos.

### ¿Cómo manejar diferentes contextos con closures?

Otro uso práctico es generar funciones con contextos distintos a partir de una misma estructura:

```javascript
function other() {
  const message = "Hello, ";

  function inner(name) {
    console.log(message + name);
  }

  return inner;
}

const closureA = other();
const closureB = other();

closureA("Alice"); // Hello, Alice
closureB("Bob"); // Hello, Bob
```

Cada closure mantiene su propio contexto pero comparte la misma lógica interna, lo que permite crear funciones flexibles y reutilizables.

### ¿Qué ventajas ofrecen los closures en la práctica?

- Permiten trabajar con diferentes ámbitos dentro de una misma estructura de funciones.
- Facilitan la creación de funciones que recuerdan estado entre ejecuciones, como contadores o acumuladores.
- Hacen posible generar múltiples contextos a partir de una sola función base, personalizando el comportamiento con parámetros.
- Su uso debe ser consciente y medido, ya que cada closure retiene referencias en memoria que no se liberan automáticamente.

### Código de ejemplo completo

```javascript
/*
 CLOSURE: función que tiene acceso a variables de un ámbito externo,
 incluso después de que esa función haya terminado de ejecutarse.

 Ámbito léxico: cada vez que se declara una función,
 crea su propio ámbito léxico, y puede acceder a las variables
 dentro de ese ámbito y a las variables en ámbitos superiores.
*/

function outerFunction() {
  let outerVariable = "I am from outer function"

  function innerFunction() {
    console.log(outerVariable)
  }

  return innerFunction
}

const closureExample = outerFunction()
closureExample()

function createCounter() {
  let count = 0

  return function () {
    count++
    console.log(count)
  }
}

const counterA = createCounter()
counterA()
counterA()

const counterB = createCounter()
counterB()

function outer() {
  let message = "Hello, "

  function inner(name) {
    console.log(message + name)
  }

  return inner
}

const closureA = outer()
const closureB = outer()

closureA("Alice")
closureA("Bob")
```

Cada bloque de este código muestra un caso distinto de closure: el primero accede a una variable externa; el segundo crea un contador independiente por cada instancia; el tercero genera funciones que comparten lógica pero mantienen su propio contexto.

---

## Por qué priorizar los fundamentos antes que las herramientas

Aprender desarrollo web otorga la capacidad de construir soluciones económicas, escalables y capaces de llegar a muchos usuarios de forma rápida. Esa idea resume por qué cada vez más personas eligen este camino profesional y por qué entender sus fundamentos marca la diferencia entre avanzar con solidez o acumular lagunas difíciles de cerrar.

### ¿Qué necesitas en tu entorno de desarrollo para empezar?

Antes de escribir la primera línea de código conviene tener claro con qué herramientas trabajar. Un entorno de desarrollo básico pero funcional incluye:

- Una computadora con un editor de código como VSCode.
- Un navegador moderno, por ejemplo Chrome.
- La consola del navegador, que permite inspeccionar y depurar código en tiempo real.

Con estos tres elementos ya es posible escribir, probar y corregir código sin necesidad de configuraciones complejas.

### ¿Cuál es la diferencia entre frontend y backend?

En desarrollo web existen dos grandes áreas de especialización:

- **Frontend:** se encarga de todo lo visual con lo que interactúan los usuarios. Botones, formularios, animaciones y la experiencia general en pantalla son responsabilidad de quien trabaja en esta capa.
- **Backend:** abarca todo lo que no se ve. Bases de datos, servidores e infraestructura forman parte de este lado. Es donde se procesan datos, se gestionan autenticaciones y se garantiza que la información fluya correctamente.

Entender esta separación ayuda a decidir hacia dónde orientar el aprendizaje y a comunicarse mejor dentro de un equipo de trabajo.

### ¿Cómo aprovechar la inteligencia artificial para aprender un nuevo lenguaje?

Una estrategia actual consiste en utilizar la inteligencia artificial como tutor personalizado. El flujo funciona así:

- Pedir a la IA una lista de temas necesarios para dominar una tecnología específica.
- Solicitar referencias concretas: libros, cursos y documentación oficial.
- Al momento de escribir código, usar herramientas como Copilot Chat a nivel contextual para recibir retroalimentación sobre lo que se está haciendo bien o mal.

Este enfoque convierte a la IA en un coach que acompaña el proceso sin reemplazar la práctica deliberada.

### ¿Cuál es el error más común al aprender JavaScript?

El fallo más frecuente es no dedicar tiempo suficiente a las bases de JavaScript y saltar directamente a frameworks y librerías. Cuando no se comprende el lenguaje que está por debajo, cualquier problema inesperado se vuelve mucho más difícil de resolver.

Dominar conceptos fundamentales como variables, funciones, el manejo del DOM y la asincronía prepara el terreno para que herramientas como React, Vue o Angular se entiendan con profundidad en lugar de memorizarse superficialmente.

### ¿Por qué priorizar los fundamentos antes que las herramientas?

Los frameworks cambian, se actualizan y a veces desaparecen. JavaScript, como lenguaje, permanece. Quien invierte en comprender sus reglas y comportamientos internos adquiere una ventaja duradera: la capacidad de adaptarse a cualquier librería nueva con menor esfuerzo.

Si estás comenzando, dedica las primeras semanas exclusivamente al lenguaje. Después, cuando un framework te pida algo, sabrás exactamente qué está ocurriendo por debajo.

---

## Cierre

Bastante interesante todo lo que vimos en este documento, ¿no? Desde cómo una función puede encapsular la lógica de un cálculo de descuentos hasta cómo una función interna puede recordar variables de su entorno después de que la función externa terminó. Pasamos por funciones y métodos, funciones puras e impuras, arrow functions con su lexical binding, el scope chain con sus contextos de ejecución, y los closures con su ámbito léxico. Son conceptos que al principio parecen abstractos, pero que en cuanto escribes código real empiezas a ver en todas partes.

Lo que viene más adelante también promete: **arrays**, **POO** (programación orientada a objetos) y **asincronía**. Cada uno de esos temas se apoya en lo que acabamos de ver aquí: las funciones son la base de los métodos de POO, los closures aparecen en patrones asíncronos, y los arrays se recorren con funciones. Así que dominar esto no es un lujo, es preparar el terreno para lo que sigue.

Puedes seguir la bitácora completa del proyecto aquí: [https://santiagoencodigo.github.io/bitacora/](https://santiagoencodigo.github.io/bitacora/)

Y ver el proyecto de JavaScript en vivo aquí: [https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html](https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html)

O, si prefieres, [volver al inicio de este documento](#03-funciones-y-thismd).
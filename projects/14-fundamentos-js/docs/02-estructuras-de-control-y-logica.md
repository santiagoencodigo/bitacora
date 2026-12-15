# 02-estructuras-de-control-y-logica.md

Este documento es la continuación directa de `01-introduccion-javascript.md`. Aquí pasamos a temas un poquito más avanzados: cómo hacer que nuestro código tome decisiones (condicionales) y cómo hacer que repita tareas (ciclos). A mí me parece especialmente emocionante porque es el momento en el que JavaScript deja de ser solo variables y empieza a "pensar" y "actuar" según lo que pase. Es la lógica viva del lenguaje.

**Fecha:** 2026-12-14

**Commit:** **3.1.14-2** – `docs: ./projects/14-fundamentos-js/ upload ./docs/02-estructuras-de-control-y-logica.md & update changelog.md`

## Introducción

En el documento anterior aprendimos qué es JavaScript, cómo instalarlo, cómo declarar variables y cómo manejar tipos de datos. Ahora damos el siguiente salto: **hacer que el programa decida y repita**. Para eso vamos a recorrer los operadores de comparación (igualdad, desigualdad, mayor/menor), los operadores lógicos (AND, OR, NOT), las estructuras condicionales (`if`, `else if`, `else`), el operador ternario, el `switch`, y los ciclos (`for`, `for of`, `for in`, `forEach`, `while`, `do while`). Todo con ejemplos prácticos, explicaciones detalladas y algunos juegos como el de adivinar un número. La idea es que no solo veas el código, sino que entiendas **por qué** funciona y **cuándo** usarlo.

---

## Tabla de contenido

1. [Operadores de comparación: igualdad y desigualdad](#operadores-de-comparación-igualdad-y-desigualdad)
2. [Operadores lógicos: AND, OR y NOT](#operadores-lógicos-and-or-y-not)
3. [Estructuras condicionales: IF, ELSE y ELSE IF](#estructuras-condicionales-if-else-y-else-if)
4. [Juego de adivinanza con condicionales](#juego-de-adivinanza-con-condicionales)
5. [Cómo funciona switch en JavaScript](#cómo-funciona-switch-en-javascript)
6. [Ciclo for: iteración de listas](#ciclo-for-iteración-de-listas)
7. [For of con arrays y strings](#for-of-con-arrays-y-strings)
8. [Iteración sobre objetos con for in y forEach](#iteración-sobre-objetos-con-for-in-y-foreach)
9. [Uso del ciclo while](#uso-del-ciclo-while)
10. [Ciclos do while: estructura y diferencias con while](#ciclos-do-while-estructura-y-diferencias-con-while)
11. [Cierre](#cierre)

---

## Operadores de comparación: igualdad y desigualdad

Comprender cómo comparar valores es el primer paso para escribir código que tome decisiones. En JavaScript, los operadores de comparación permiten evaluar relaciones entre datos y devolver `true` o `false`, resultado que después se aprovecha en las estructuras de ejecución condicional.

### ¿Qué son los operadores de comparación y por qué importan?

Son símbolos que confrontan dos valores y generan un resultado booleano: verdadero (`true`) o falso (`false`). Ese resultado es la base de toda condición en un programa; sin él, el código no podría decidir qué camino seguir.

### Igualdad simple vs. estricta

- **`==` (doble igual):** compara únicamente si dos valores son iguales, **sin importar el tipo de dato**.
- **`===` (triple igual):** compara el **valor y el tipo de dato** al mismo tiempo. Si ambos coinciden, devuelve `true`; si no, `false`.

Se recomienda siempre usar `===` porque evita errores sutiles provocados por la coerción automática de tipos que hace JavaScript.

### Desigualdad

- **`!=` (diferente):** verifica si un valor es distinto a otro. Si son distintos, retorna `true`.
- **`!==` (estrictamente diferente):** verifica diferencia tanto en valor como en tipo de dato. Conviene usar esta versión para prevenir comportamientos inesperados.

### Mayor, menor y sus variantes

- **`>` (mayor que):** `true` cuando el valor de la izquierda supera al de la derecha.
- **`<` (menor que):** `true` cuando el valor de la izquierda es inferior.
- **`>=` (mayor o igual):** `true` cuando es mayor o exactamente igual.
- **`<=` (menor o igual):** `true` cuando es menor o exactamente igual.

### Cómo probar estos operadores en la consola del navegador

Basta con abrir la consola del navegador, ya que el navegador interpreta JavaScript de forma nativa. El ejemplo parte de tres constantes:

```javascript
const a = 10;
const b = 20;
const c = "10";
```

`a` almacena el número 10, `b` almacena 20 y `c` almacena la cadena de texto `"10"`. Esta diferencia de tipo entre `a` y `c` es clave para entender la igualdad estricta.

### Qué resultados arrojan las comparaciones

- `a == b` → `false`, porque 10 no es igual a 20.
- `a === c` → `false`, porque aunque ambos representan "diez", `a` es `number` y `c` es `string`.
- `a != b` → `true`, porque 10 es diferente de 20.
- `a !== c` → `true`, porque difieren en el tipo de dato.
- `a > b` → `false`, porque 10 no es mayor que 20.
- `a <= b` → `true`, porque 10 es menor que 20.
- `a > c` → `false`, porque 10 no es mayor que 10.

### Recursos recomendados

- **W3Schools - JavaScript Comparisons:** explicación clara con ejemplos interactivos que puedes probar en el navegador. [https://www.w3schools.com/js/js_comparisons.asp](https://www.w3schools.com/js/js_comparisons.asp)
- **MDN - Operadores de comparación:** referencia oficial y completa, con ejemplos de cada operador y sus particularidades. [https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Expressions_and_Operators#operadores_de_comparaci%C3%B3n](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Expressions_and_Operators#operadores_de_comparaci%C3%B3n)

### ¿Por qué preferir la comparación estricta?

JavaScript realiza coerción de tipos cuando se usa `==` o `!=`. Esto significa que convierte internamente un tipo de dato a otro para intentar que la comparación funcione, lo cual puede producir resultados inesperados. Con `===` y `!==` esa conversión no ocurre: si el tipo no coincide, el resultado es `false` de inmediato. Adoptar esta práctica desde el inicio genera código más predecible y reduce significativamente los bugs.

### Ejercicio práctico con condicionales

```javascript
// Definimos dos variables para comparar
const edad = 17;

// Usamos if / else con una condición estricta
if (edad >= 18) {
  // Si la condición es true, entra aquí
  console.log("Es mayor de edad, puede pasar");
} else {
  // Si la condición es false, entra aquí
  console.log("No es mayor de edad, no puede pasar");
}
```

El código anterior se puede escribir de forma más compacta con el **operador ternario**, que sigue la estructura `condición ? true : false`:

```javascript
const edad = 17;

// Mismo resultado, pero en una sola línea con operador ternario
const mensaje =
  edad >= 18
    ? "Es mayor de edad, puede pasar"
    : "Es menor de edad, no puede pasar";

console.log(mensaje);
```

El ternario es ideal para decisiones simples de una sola línea. Si la lógica crece, conviene volver al `if / else` para mantener la legibilidad.

Dominar estos operadores es el requisito previo para trabajar con estructuras como `if`, `else` y `switch`, donde cada decisión depende del booleano que estas comparaciones devuelven.

---

## Operadores lógicos: AND, OR y NOT

```javascript
/*

Operadores Lógicos

*/

// &&
// ||
// !

const a = 10;
const b = 20;
const c = "10";
```

### ¿Qué son los operadores lógicos?

Son fundamentales para manejar condiciones y tomar decisiones en nuestros programas. Son tres: **AND**, **OR** y **NOT**. Nos permiten validar múltiples condiciones de manera simultánea o individual. Comprender su funcionamiento mejora la lógica de nuestra programación y permite crear sistemas más robustos.

### ¿Cómo funciona el operador AND?

El operador **AND (`&&`)** se usa cuando queremos verificar si **múltiples condiciones son verdaderas al mismo tiempo**. Si todas se cumplen, el resultado es `true`; si alguna falla, es `false`.

```javascript
const A = 10;
const B = 20;
const C = "10";

if (A === B && A === C) {
  // Código a ejecutar si ambos son iguales
}
```

En este caso el resultado sería `false` porque, aunque el valor de `A` es 10 y coincide con el valor numérico de `C`, no son del mismo tipo (el primero es número y el segundo string).

### ¿Qué hace el operador OR?

El operador **OR (`||`)** es útil cuando queremos que **al menos una** de varias condiciones se cumpla. Si al menos una es verdadera, el resultado es `true`.

```javascript
if (A !== B || A == C) {
  // Código a ejecutar si al menos una condición es verdadera
}
```

De este código resulta `true` porque `A` es efectivamente diferente de `B`. Aunque `A` no es igual a `C` en tipo, el operador OR solo necesita que una condición se cumpla.

### ¿Cómo se utiliza el operador NOT?

El operador **NOT (`!`)** invierte el resultado de una evaluación. Si aplicamos NOT a una condición, convertimos `true` en `false` y viceversa.

```javascript
if (!(A === C)) {
  // Código a ejecutar si A NO es igual a C
}
```

Aquí `A === C` es `false` porque no son del mismo tipo, pero al aplicar NOT el resultado final es `true`.

### Aplicaciones de los operadores lógicos

En el desarrollo de software los operadores lógicos son esenciales para construir algoritmos complejos que requieren decisiones condicionadas. No se limitan a operaciones numéricas: se expanden a validación de parámetros de entrada, gestión de errores y aplicación de lógica comercial en sistemas de software.

> Cuando empecé a aprender esto, no pensé que fuera a ser tan común su uso al momento de empezar con proyectos reales. En serio, demasiado. Con el tiempo fui viendo el alcance de este tipo de temas: al principio parecen ejercicios de aula, pero luego te das cuenta de que validar si un usuario está logueado **y** tiene permisos **o** si el carrito no está vacío **y** la dirección es válida es el pan de cada día. Son operadores que están en todas partes.

### Ejemplo 1: validar acceso con AND

```javascript
// Simulamos un usuario con su estado de sesión y rol
const usuarioLogueado = true;
const esAdmin = false;

// Solo entra si está logueado Y es admin
if (usuarioLogueado && esAdmin) {
  console.log("Bienvenido, administrador");
} else {
  console.log("Acceso denegado o permisos insuficientes");
}
```

### Ejemplo 2: validar con OR y NOT

```javascript
// Simulamos si un usuario tiene correo o teléfono registrado
const tieneCorreo = false;
const tieneTelefono = true;

// Entra si tiene al menos un medio de contacto
if (tieneCorreo || tieneTelefono) {
  console.log("Podemos contactarte");
} else {
  console.log("Necesitas registrar un medio de contacto");
}

// Con NOT, verificamos lo contrario
if (!tieneCorreo) {
  console.log("El usuario no tiene correo registrado");
}
```

El dominio de estos operadores incrementa nuestra capacidad para manejar situaciones complejas dentro del código y nos prepara mejor para los retos del desarrollo de software.

---

## Estructuras condicionales: IF, ELSE y ELSE IF

```javascript
let nombre = "Nico";

if (nombre === "Diego") {
  console.log("Hola Diego");
} else if (nombre === "Nico") {
  console.log("Hola Nico");
} else {
  console.log("Nombre no encontrado");
}
```

Dominar las estructuras condicionales en JavaScript es el primer paso para que tu código tome decisiones de forma inteligente. Cuando ya sabes crear variables, constantes y funciones, el siguiente reto es determinar qué parte del código se ejecuta según una condición específica. Aquí entran en acción las estructuras de control.

### ¿Qué es la estructura if y cómo funciona?

La palabra reservada `if` significa literalmente "si" en español. Su lógica es directa: **si pasa esto, entonces ejecuta esto**. La sintaxis básica requiere tres elementos:

1. La palabra `if` seguida de paréntesis.
2. Dentro de los paréntesis, una condición que se evalúa.
3. Dentro de llaves, el bloque de código que se ejecuta si la condición es verdadera.

```javascript
let nombre = "Diego";

if (nombre === "Diego") {
  console.log("Hola, Diego");
}
```

En este ejemplo se usa el operador de asignación (`=`) para darle un valor a `nombre`. Después, dentro del `if`, se emplea el operador de igualdad estricta (`===`) para comparar si el valor almacenado coincide con `"Diego"`. Si la condición se cumple, el `console.log` imprime el mensaje en la consola del navegador.

### ¿Qué sucede cuando la condición no se cumple?

Si cambias el valor de la variable a otro nombre, por ejemplo `"Nico"`, la condición `nombre === "Diego"` ya no es verdadera y no se ejecuta ningún código. Para manejar ese escenario existe `else`, que actúa como la instrucción por defecto: el bloque que se ejecuta cuando ninguna condición previa se cumplió.

```javascript
let nombre = "Nico";

if (nombre === "Diego") {
  console.log("Hola, Diego");
} else {
  console.log("Nombre no encontrado");
}
```

Es una buena práctica incluir siempre un `else` que ofrezca una respuesta por defecto. Así evitas que tu programa quede en silencio cuando los datos no coinciden con lo esperado.

### ¿Cómo agregar múltiples condiciones con else if?

Cuando necesitas evaluar más de un caso, la estructura crece con `else if`. Esto te permite encadenar varias condiciones antes de llegar al bloque por defecto.

```javascript
let nombre = "Nico";

if (nombre === "Diego") {
  console.log("Hola, Diego");
} else if (nombre === "Nico") {
  console.log("Hola, Nico");
} else {
  console.log("Nombre no encontrado");
}
```

El flujo funciona así:

1. Primero evalúa si `nombre` es `"Diego"`.
2. Si no lo es, evalúa la segunda condición: si `nombre` es `"Nico"`.
3. Si ninguna condición se cumple, ejecuta el bloque `else`.

Un error común es escribir `else if` sin definir la condición dentro de los paréntesis. JavaScript lanzará un error indicando la línea exacta del problema. Siempre verifica que cada `else if` contenga una expresión válida entre paréntesis.

### ¿Qué papel juegan los operadores en las condiciones?

Los operadores son los símbolos que hacen posible cada validación. En los ejemplos anteriores aparecen dos fundamentales:

- **Operador de asignación (`=`):** asigna un valor a una variable.
- **Operador de igualdad estricta (`===`):** compara tanto el valor como el tipo de dato.

Sin operadores, las estructuras de control no podrían determinar si una condición es verdadera o falsa. Son la pieza que conecta la variable con el valor que deseas comparar.

### ¿Cómo probar tu código en el navegador?

Para verificar los resultados puedes usar un servidor local desde Visual Studio Code mediante un plugin como **Live Server**. Al guardar el archivo, los cambios se reflejan automáticamente en la consola del navegador. Abre el inspector de elementos, dirígete a la pestaña de consola y ahí verás la salida de cada `console.log` junto con el número de línea correspondiente.

---

## Juego de adivinanza con condicionales

Antes del código, dos recursos clave que necesitas entender para este ejercicio:

- **`Math.floor`:** redondea un número **hacia abajo** al entero más cercano. Por ejemplo, `Math.floor(3.7)` devuelve `3`. Es el complemento perfecto de `Math.random` para obtener enteros. Más info: [https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Math/floor](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Math/floor)
- **`Math.random`:** genera un número decimal aleatorio entre 0 (incluido) y 1 (excluido). Por ejemplo, `Math.random()` podría devolver `0.472`. Combinado con `Math.floor` y una multiplicación, te da enteros aleatorios en el rango que quieras. Más info: [https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Math/random](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Math/random)

```javascript
const numeroSecreto = Math.floor(Math.random() * 10 + 1);

const numeroJugador = parseInt(
  prompt("Adivina el número secreto entre el 1 al 10")
);

console.log(`Este es el número con el que juegas ${numeroJugador}`);

if (numeroJugador === numeroSecreto) {
  console.log("¡Felicidades, adivinaste el número secreto!");
} else if (numeroJugador < numeroSecreto) {
  console.log("El número es demasiado bajo, intenta de nuevo");
} else {
  console.log("El número es muy alto, intenta de nuevo");
}
```

### Explicación desmenuzada

1. **`const numeroSecreto = Math.floor(Math.random() * 10 + 1);`**
   - `Math.random()` devuelve un decimal entre 0 y 1 (ej. `0.73`).
   - `* 10` lo convierte en un decimal entre 0 y 10 (ej. `7.3`).
   - `+ 1` lo desplaza a un rango entre 1 y 11 (ej. `8.3`).
   - `Math.floor()` lo redondea hacia abajo (ej. `8`).
   - Resultado: un entero aleatorio del 1 al 10. Ese es el número que el jugador debe adivinar.

2. **`const numeroJugador = parseInt(prompt("Adivina el número secreto entre el 1 al 10"));`**
   - `prompt(...)` abre una ventanita en el navegador y devuelve **siempre un string** con lo que escribió el usuario.
   - `parseInt(...)` convierte ese string a número entero, porque si no, las comparaciones con `===` fallarían (un string nunca es estrictamente igual a un número).

3. **`console.log(\`Este es el número con el que juegas ${numeroJugador}\`);`**
   - Usa template literals (comillas invertidas) e interpolación `${}` para mostrar el número que el usuario ingresó. Es útil para depurar y confirmar que el `parseInt` funcionó.

4. **`if (numeroJugador === numeroSecreto)`**
   - Compara con igualdad estricta. Si coinciden, el jugador gana y se imprime la felicitación.

5. **`else if (numeroJugador < numeroSecreto)`**
   - Si no acertó, pero su número es menor que el secreto, se le dice que su intento fue bajo.

6. **`else`**
   - Si no fue igual ni menor, entonces necesariamente es mayor. Se le dice que su número es muy alto.

### ¿Por qué es importante practicar con ejecución condicional?

La estructura `if / else if / else` permite que el programa tome decisiones dinámicas basándose en la comparación de valores. En este ejercicio los resultados son simples mensajes en consola, pero esta misma lógica se aplica a validaciones de formularios, control de acceso, flujos de pago y cualquier situación donde el comportamiento dependa de una condición.

**Puntos clave para recordar:**

- Usa `===` para comparaciones estrictas que incluyan tipo de dato.
- Combina `Math.floor` y `Math.random` para generar enteros aleatorios.
- Envuelve el `prompt` con `parseInt` para trabajar con números reales.
- El bloque `else` siempre captura cualquier caso no contemplado.

---

## Cómo funciona switch en JavaScript

```javascript
// switch(expresion) {
//   case valor1:
//     // código a ejecutar
//     break;
//   case valor2:
//     // código a ejecutar
//     break;
//   default:
//     // código
// }

let expr = "Uvas";

switch (
  expr // ===
) {
  case "Naranjas":
    console.log("Las naranjas cuestan $20 el kilo");
    break;
  case "Manzanas":
    console.log("Las manzanas cuestan $43 el kilo");
    break;
  case "Plátanos":
    console.log("El plátano está en $30 el kilo");
    break;
  case "Mangos":
  case "Papayas":
    console.log("Los mangos y las papayas cuestan $25 pesos el kilo");
    break;
  default:
    console.log(`Lo siento, no contamos con ${expr}`);
}

console.log("¿Hay algo más que desees?");
```

> Me parece interesante esto porque me imagino haciendo una modificación del DOM en unos HTML, pero no sé... Aún me gustaría ver esto aplicado a un caso más interesante, pero aún no se me ocurre qué específicamente. Por ahora lo entiendo como una alternativa ordenada al `if/else` cuando hay muchos valores fijos que comparar.

### ¿Qué es switch y cuándo conviene usarlo?

A diferencia de `if` y `else if`, donde puedes comparar con mayor que, menor que o distinto de, `switch` solo evalúa una expresión contra **valores específicos** y ejecuta el caso que coincida. Piensa en `switch` como una lista de escenarios cerrados: si tu expresión es igual a uno de ellos, ese bloque se ejecuta; si no, entra el bloque por defecto.

**¿Cuándo usar switch en lugar de if else?** Cuando tienes múltiples valores fijos a comparar contra una misma variable. Si solo necesitas dos o tres condiciones con operadores como mayor o menor, `if else` es más claro.

### Estructura básica

- **`switch (expresión)`:** abres paréntesis y dentro pones la variable o valor que quieres validar.
- **`case valor:`:** cada caso compara la expresión con un valor específico, seguido de dos puntos.
- **`break`:** rompe el ciclo para que no siga evaluando los siguientes casos.
- **`default`:** se ejecuta cuando ninguno de los casos anteriores coincide. Funciona como el `else` del `if`.

La lógica es secuencial: `switch` recorre cada `case` preguntando si la expresión coincide. Si encuentra una coincidencia, ejecuta ese código y el `break` corta la cadena. Si no coincide ninguno, llega al `default`.

### ¿Por qué es importante el break?

Sin `break`, JavaScript seguiría ejecutando los siguientes casos aunque ya hubiera encontrado una coincidencia. El `break` le dice a `switch`: "ya encontré lo que buscaba, detente aquí". Es la forma de cerrar correctamente un caso y evitar que el código se desborde a otros bloques.

### Ejemplo aplicado a productos de una tienda

Imagina que entras a un mercado buscando frutas y quieres saber el precio según la fruta que pidas. Eso se traduce muy bien a `switch`:

- `case "Naranjas"` → `"Las naranjas cuestan $20 el kilo"`.
- `case "Manzanas"` → `"Las manzanas cuestan $43 el kilo"`.
- `case "Plátanos"` → `"El plátano está en $30 el kilo"`.
- `case "Mangos": case "Papayas":` → comparten el mismo bloque y devuelven `"Los mangos y las papayas cuestan $25 pesos el kilo"`.
- `default` → mensaje dinámico: `"Lo siento, no contamos con " + expr`.

Al ejecutar con `expr = "Uvas"`, ningún case coincide, así que entra el `default` y muestra `"Lo siento, no contamos con Uvas"`. Luego se imprime `"¿Hay algo más que desees?"`.

### ¿Cómo agrupar varios case que comparten el mismo código?

Cuando dos o más valores deben ejecutar el mismo bloque, puedes encadenarlos sin repetir código. Solo escribes los `case` uno tras otro con sus dos puntos y, debajo, el `console.log` común seguido de un único `break`. Así evitas duplicar líneas para productos que tienen el mismo precio o respuesta.

### ¿Por qué switch usa comparación estricta?

Un detalle clave: `switch` usa internamente el operador de comparación estricto (`===`). Esto significa que valida tanto el valor como el tipo de dato. Si tu expresión es el número `5` y un case tiene el string `"5"`, no van a coincidir. Por eso `switch` no admite operadores como mayor que, menor que o distinto: solo verifica igualdad estricta entre la expresión y cada valor.

---

## Ciclo for: iteración de listas

```javascript
// for (variable; condición; incremento) {
//   código a ejecutar
// }

let list = ["eat", "sleep", "code", "repeat"];

for (let i = 0; i < list.length; i++) {
  console.log(list[i]);
}
```

### ¿Qué es el bucle for y cómo estructurarlo?

El `for` es una de las estructuras más fundamentales y poderosas en JavaScript para realizar iteraciones o loops, permitiendo recorrer elementos dentro de una lista o array. Consta de tres pasos principales dentro de sus paréntesis:

1. **Inicialización:** se define una variable de control (comúnmente `i`), asignando un valor inicial. Por ejemplo `let i = 0`.
2. **Condición:** evalúa la condición que debe cumplirse para que el loop continúe. Normalmente se compara la variable de control con una longitud. Ejemplo: `i < list.length`.
3. **Incremento:** modifica la variable de control en cada iteración, generalmente incrementándola en uno (`i++`).

La estructura básica:

```javascript
for (let i = 0; i < lista.length; i++) {
  // Código a ejecutar
}
```

### Ejemplo práctico de iteración con for

Primero definimos el array:

```javascript
let lista = ["eat", "sleep", "code", "repeat"];
```

Luego el loop:

```javascript
for (let i = 0; i < lista.length; i++) {
  console.log(lista[i]);
}
```

**Entendiendo el código:**

- **Definición del array:** `lista` contiene cuatro elementos de tipo string.
- **Inicialización y condición:** comienza desde `i = 0` y sigue mientras `i < lista.length` (4 en este caso).
- **Iteración:** por cada ciclo, `console.log(lista[i])` imprime el elemento actual basado en el índice `i`.
- **Incremento:** `i++` garantiza que el bucle avance al siguiente índice del array.

El resultado al ejecutar este código será:

```
eat
sleep
code
repeat
```

### ¿Qué ocurre dentro del ciclo for?

Cada vez que el loop se ejecuta, realiza los siguientes pasos:

1. **Verifica la condición:** si es verdadera, se ejecuta el bloque de código dentro del loop.
2. **Ejecución del código:** imprime el elemento actual del array.
3. **Incremento:** aumenta el valor de `i` para moverse al siguiente elemento.
4. **Reevaluación:** vuelve a comprobar la condición; si sigue siendo verdadera, repite el ciclo. Si no, se detiene.

### Consejos prácticos

- Usa nomenclatura consistente, como `let i = 0`, para mantener claridad.
- **Evita bucles infinitos:** asegúrate de que la condición eventualmente sea falsa añadiendo un incremento adecuado.
- El `for` es versátil: aunque aquí solo imprimimos con `console.log`, puede adaptarse a tareas más complejas transformando o acumulando datos.

> Estos ciclos en programación me parecen muy importantes. Así deben funcionar los procesadores y debe haber muchos elementos de la vida real que utilicen ciclos para siempre comprobar condiciones: un semáforo que repite su secuencia, un reloj que avanza segundo a segundo, un sistema de inventario que revisa stock continuamente. Aunque aún no sé la mayoría de sus usos, a medida que vaya creciendo en la industria conoceré sobre esto.

---

## For of con arrays y strings

```javascript
/*

for of arrays, strings [algo]

for (variable of objeto) {
  código
}

*/

let canasta = ["manzana", "pera", "naranja", "uva"];

for (fruta of canasta) {
  console.log(fruta);
}
```

Cuando trabajas con listas en JavaScript, necesitas una forma sencilla de recorrer cada elemento sin escribir condiciones complicadas. El bucle `for of` resuelve justo eso: itera objetos iterables como arrays y strings con una sintaxis tan clara que casi se lee en voz alta.

### ¿Qué es el bucle for of y para qué sirve?

El nombre lo dice todo: **para cada elemento de esta lista, ejecuta este bloque de código**. Es una herramienta pensada para recorrer estructuras que ya tienen una secuencia interna, sin que tú tengas que llevar la cuenta del índice manualmente.

**¿Qué es un objeto iterable?** Es cualquier estructura que contiene una lista de elementos recorribles uno por uno. En JavaScript, los más comunes son los arrays y los strings.

La idea central es que `for of` solo funciona sobre objetos iterables. Si intentas usarlo sobre algo que no lo sea, no vas a obtener el resultado esperado.

### Estructura de un for of

```javascript
for (variable of objetoIterable) {
  // código a ejecutar
}
```

En cada vuelta, la variable toma el valor del siguiente elemento de la lista. Cuando ya no quedan elementos, el loop se rompe automáticamente. No necesitas escribir un `break` manual ni controlar contadores.

### ¿Cómo nombrar la variable del loop?

Una buena práctica es darle a la variable un nombre que describa el elemento individual. Si tu lista se llama `canasta` y contiene frutas, la variable lógica es `fruta`. Esto hace que el código se lea casi como una frase en español.

- Lista en plural: `canasta`, `usuarios`, `productos`.
- Variable en singular: `fruta`, `usuario`, `producto`.

### ¿Cómo iterar un array con for of paso a paso?

```javascript
let canasta = ["manzana", "pera", "naranja", "uva"];

for (let fruta of canasta) {
  console.log(fruta);
}
```

Lo que sucede aquí es simple: por cada fruta de la canasta, ejecuta `console.log` y muestra esa fruta. La consola va a imprimir `manzana`, `pera`, `naranja` y `uva`, en ese orden. Cuando la lista se acaba, el loop termina solo.

**¿Cuándo debo usar for of en lugar de otro loop?** Úsalo cuando solo necesitas el valor de cada elemento de un array o string, sin importar la posición. Si necesitas el índice, considera otras opciones como `for` clásico o `forEach`.

### ¿Qué objetos iterables puedes recorrer con for of?

Los dos casos más frecuentes al inicio son:

- **Arrays:** listas de cualquier tipo de dato, como frutas, números o usuarios.
- **Strings:** cadenas de texto que se recorren carácter por carácter.

La regla mental: cada vez que tengas una lista de objetos iterables, puedes usar un `for of`.

> Este es un uso muy básico, porque es para entender una estructura sencilla. El bloque de código podría ser tan extenso como uno quiera; solo que, pues, me imagino que es lo que veré a futuro cuando empiece a construir cosas más grandes. Por ahora lo importante es interiorizar la sintaxis y el concepto de "iterar".

---

## Iteración sobre objetos con for in y forEach

Antes de meternos con `for in`, repasemos rápido el `for` clásico y veamos `forEach`:

### Recordatorio: for clásico

```javascript
// for (variable; condición; incremento) {
//   código a ejecutar
// }

let list = ["eat", "sleep", "code", "repeat"];

for (let i = 0; i < list.length; i++) {
  console.log(list[i]);
}
```

### forEach

```javascript
/*

array.forEach((item) => {
  código a ejecutar
})

*/

let list = ["eat", "sleep", "code", "repeat"];

list.forEach((item) => {
  console.log(item);
});
```

`forEach` es un método de los arrays que recibe una función (callback) y la ejecuta una vez por cada elemento. Es una forma más declarativa de recorrer listas: no te preocupas por el índice ni por la condición de salida, simplemente dices "para cada item, haz esto".

### ¿Qué es un objeto y en qué se diferencia de un array?

Un objeto es una estructura de datos que almacena información en pares de **propiedad y valor**. A diferencia de un array, que simplemente genera una lista de elementos, un objeto necesita siempre esa relación entre la propiedad (el nombre) y su valor correspondiente.

```javascript
const listaDeCompras = {
  manzana: 5,
  pera: 3,
  naranja: 2,
  uva: 1,
};
```

Aquí `manzana`, `pera`, `naranja` y `uva` son las propiedades, mientras que `5`, `3`, `2` y `1` son sus valores. Este objeto contiene cuatro propiedades, cada una con un dato asociado.

### ¿Cómo funciona la estructura del for in?

```javascript
for (variable in objeto) {
  // código a ejecutar
}
```

- **`for`:** palabra reservada que inicia el ciclo.
- **`variable`:** almacena la propiedad actual en cada iteración.
- **`in`:** indica sobre qué objeto se itera.
- **`objeto`:** la estructura enumerable que se recorre.

La traducción es directa: **por cada propiedad en este objeto, ejecuta el bloque de código**.

### ¿Cómo obtener solo las propiedades?

```javascript
for (let fruta in listaDeCompras) {
  console.log(fruta);
}
// manzana
// pera
// naranja
// uva
```

### ¿Cómo acceder al valor de cada propiedad?

Para obtener tanto la propiedad como su valor, se utiliza la notación de corchetes sobre el objeto:

```javascript
for (let fruta in listaDeCompras) {
  console.log(fruta, listaDeCompras[fruta]);
}
// manzana 5
// pera 3
// naranja 2
// uva 1
```

Lo que sucede internamente es que la variable `fruta` actúa como un índice que referencia cada propiedad del objeto. En cada iteración, ese índice cambia y apunta a la siguiente propiedad, permitiendo extraer su valor con `listaDeCompras[fruta]`.

### ¿Cuál es la diferencia entre for in y for of?

Esta distinción es fundamental y fuente común de errores. JavaScript clasifica las estructuras de datos en dos categorías para efectos de iteración:

- **Objetos iterables:** arrays y strings. Se recorren con `for of`.
- **Objetos enumerables:** objetos con propiedades. Se recorren con `for in`.

Si intentas usar `for of` con un objeto, JavaScript lanza un error claro:

```javascript
for (let fruta of listaDeCompras) {
  console.log(fruta);
}
// TypeError: listaDeCompras is not iterable
```

El mensaje "is not iterable" confirma que los objetos no son iterables, son enumerables. La regla práctica:

- `for in` → para objetos con propiedades y valores.
- `for of` → para arrays y strings.

### Explicación técnica del fragmento completo

```javascript
/*

for in ---> objetos

propiedades = valor

array, string

item

for (variable in objeto) {
  código
}

*/

const listaDeCompras = {
  manzana: 5,
  pera: 3,
  naranja: 2,
  uva: 1,
};

for (fruta in listaDeCompras) {
  console.log(fruta);
}

for (fruta in listaDeCompras) {
  console.log(`${fruta} : ${listaDeCompras[fruta]}`);
}

for (fruta of listaDeCompras) {
  console.log(fruta);
}
```

A nivel técnico, esto es lo que pasa:

1. **`const listaDeCompras = { ... }`** declara un objeto literal con cuatro propiedades. Cada propiedad es una clave (`string`) asociada a un valor (`number`). Internamente, el motor de JavaScript guarda estas propiedades en una estructura que preserva el orden de inserción (en la práctica, para claves string simples, el orden es el de definición).

2. **Primer `for (fruta in listaDeCompras)`**: el `for...in` recorre las **claves enumerables** del objeto. En cada iteración, `fruta` recibe el nombre de la propiedad como string (`"manzana"`, `"pera"`, etc.). Nota que `fruta` no lleva `let`/`const` en el ejemplo original, lo que la convierte en una variable global implícita (mala práctica, pero funcional en modo no estricto). Lo correcto sería `for (let fruta in ...)`.

3. **Segundo `for (fruta in listaDeCompras)`**: igual que el anterior, pero dentro del `console.log` se usa un **template literal** con `${fruta}` y `${listaDeCompras[fruta]}`. La expresión `listaDeCompras[fruta]` es un **acceso por corchetes** (bracket notation): toma el valor de la propiedad cuyo nombre está en `fruta`. Como `fruta` es dinámico en cada iteración, esto permite leer cada valor sin hardcodear la clave.

4. **`for (fruta of listaDeCompras)`**: aquí está el error. `for...of` requiere que el lado derecho sea un **iterable** (implemente `Symbol.iterator`). Un objeto plano **no** lo es, así que JavaScript lanza `TypeError: listaDeCompras is not iterable`. Para recorrer un objeto con `for...of` tendrías que usar `Object.keys(listaDeCompras)`, `Object.values(...)` o `Object.entries(...)`, que sí devuelven arrays iterables.

---

## Uso del ciclo while

```javascript
/*
while(condicion) {
  código
}
*/

let contador = 0;

while (contador < 10) {
  console.log(contador);
  contador++;
}
```

Controlar la repetición de instrucciones es fundamental en cualquier lenguaje. El ciclo `while` permite ejecutar un bloque de código una y otra vez **mientras una condición sea verdadera**, y entender su estructura evita errores críticos como los temidos loops infinitos.

### ¿Cómo funciona la estructura del ciclo while?

El `while` es una palabra reservada que recibe una condición entre paréntesis. Mientras esa condición se evalúe como `true`, el código dentro de las llaves se ejecutará de forma repetida. En el momento en que la condición deje de cumplirse, el ciclo se rompe y el programa continúa.

```javascript
while (condición) {
  // código que se repite
}
```

- La condición se evalúa **antes** de cada iteración.
- Si desde el inicio la condición es `false`, el bloque nunca se ejecuta.
- Todo lo que esté dentro de las llaves se repite en cada vuelta.

### ¿Qué es un loop infinito y por qué hay que evitarlo?

Si la condición dentro de `while` nunca deja de ser verdadera, el ciclo se repite de manera indefinida. Esto se conoce como **loop infinito** y puede consumir toda la memoria RAM del navegador, provocando que la pestaña o incluso el navegador completo deje de responder y termine por crashear. Por eso es indispensable asegurarse de que algo dentro del bloque modifique la condición para que en algún momento se evalúe como `false`.

### ¿Cómo se usa while con un contador práctico?

```javascript
let contador = 0;

while (contador < 10) {
  console.log(contador);
  contador++;
}
```

El flujo paso a paso:

1. Se crea la variable `contador` con valor inicial `0`.
2. `while` verifica si `contador < 10`; como `0 < 10`, entra al bloque.
3. `console.log(contador)` imprime el valor actual en la consola.
4. `contador++` incrementa el valor en 1, de modo que en la siguiente vuelta ya no es `0` sino `1`.
5. El ciclo se repite: `1` sigue siendo menor a 10, luego `2`, luego `3`… hasta llegar a `9`.
6. Cuando `contador` vale `10`, la condición `10 < 10` es `false` y el ciclo se detiene.

El resultado en consola son los números del 0 al 9, es decir, 10 impresiones en total.

### ¿Qué pasa si olvidamos incrementar el contador?

Sin la línea `contador++`, la variable siempre conserva el valor `0` y la condición `0 < 10` jamás deja de cumplirse. Esto genera exactamente el loop infinito: el navegador se queda ejecutando `console.log(0)` sin parar hasta agotar los recursos.

### Mejores prácticas al usar while

- Define siempre una variable de control antes del ciclo, como el contador.
- Modifica esa variable dentro del bloque para que la condición eventualmente sea `false`.
- Verifica la lógica de la condición antes de ejecutar; pregúntate en qué momento dejará de ser verdadera.
- Usa `while` cuando **no conozcas de antemano** cuántas veces necesitas iterar; si lo sabes, un `for` puede ser más adecuado.

El operador `++` que se usa en `contador++` es el operador de incremento, y suma exactamente 1 al valor actual de la variable en cada iteración.

---

## Ciclos do while: estructura y diferencias con while

```javascript
/*
do {
  código
} while (condicion)
*/

let contador = 0;

do {
  console.log(contador);
  contador++;
} while (contador < 10);
```

### ¿Cómo se estructura un do while?

La construcción sigue un orden particular:

1. Primero se escribe la palabra reservada `do`, seguida de llaves donde se coloca el código que se desea ejecutar.
2. Después se agrega el `while` con la condición que debe cumplirse para que el ciclo continúe repitiéndose.

```javascript
do {
  // código que se ejecuta
} while (condición);
```

Esto significa que:

- El bloque de código dentro del `do` se ejecuta **primero**.
- Luego se evalúa la condición en el `while`.
- Si la condición sigue siendo verdadera, el ciclo regresa al `do`.
- Cuando la condición deja de cumplirse, se produce un `break` automático y el ciclo se rompe.

### Ejemplo práctico

```javascript
let contador = 0;

do {
  console.log(contador);
  contador++;
} while (contador < 10);
```

La variable `contador` inicia en cero. Dentro del `do`, se imprime el valor actual con `console.log` y luego se incrementa en uno para evitar caer en un loop infinito. La condición del `while` establece que el ciclo continúe mientras `contador` sea menor a 10. El resultado es la impresión de los números del 0 al 9.

### ¿Cuál es la diferencia entre while y do while?

La diferencia principal radica en el momento en que se evalúa la condición:

- En un **`do while`**, el código se ejecuta **antes** de validar la condición. Esto garantiza que el bloque se ejecute **al menos una vez**, sin importar si la condición es verdadera o falsa desde el inicio.
- En un **`while`**, la condición se valida **antes** de ejecutar el código. Si la condición es falsa desde el principio, el código **nunca** se ejecuta.

### ¿Cuándo conviene usar do while en lugar de while?

El caso de uso es claro: si necesitas que el código se ejecute **al menos una vez** antes de comprobar si debe repetirse, el `do while` es la opción correcta. Por ejemplo, cuando solicitas datos al usuario y necesitas mostrar algo antes de verificar si la entrada es válida.

Por otro lado, si lo que necesitas es validar primero que una condición sea verdadera antes de ejecutar cualquier lógica, entonces un `while` convencional es más adecuado.

### Uso empresarial del while

Piensa en situaciones reales donde "mientras pase algo, sigue haciendo esto":

- **Un sistema de reintentos:** mientras el servidor no responda y queden intentos disponibles, vuelve a intentar la petición. Así funcionan muchos clientes que reintentan conexiones caídas.
- **Un proceso de facturación:** mientras haya facturas pendientes en la cola, procesa la siguiente. No sabes cuántas hay de antemano; el ciclo sigue hasta que la cola se vacíe.
- **Un monitoreo de stock:** mientras el inventario de un producto sea menor al mínimo, envía una alerta de reposición. El sistema corre en intervalos y repite la comprobación.
- **Una cola de trabajos (jobs):** mientras haya tareas en la cola, el worker las va sacando y ejecutando una por una.
- **Validación de entradas:** mientras el usuario no ingrese un dato válido, vuelve a pedirlo con un `prompt`.

En todos estos casos la lógica es la misma: **no sabes exactamente cuántas veces vas a iterar**, solo sabes que debes seguir mientras se cumpla una condición. Por eso `while` (o `do while` si quieres garantizar al menos una ejecución) es la herramienta correcta. Es el tipo de ciclo que, aunque parezca académico, está detrás de cosas tan cotidianas como reintentar una petición de red o procesar una cola de mensajes.

---

## Cierre

Con esto cerramos el segundo documento de la serie de Fundamentos de JavaScript. Ya tienes las herramientas para que tu código **decida** (comparaciones, lógicos, `if`, `switch`) y para que **repita** (`for`, `for of`, `for in`, `forEach`, `while`, `do while`). Lo que sigue es practicar con proyectos pequeños y ver cómo todo esto se combina en el mundo real.

Puedes seguir la bitácora completa del proyecto aquí: [https://santiagoencodigo.github.io/bitacora/](https://santiagoencodigo.github.io/bitacora/)

Y ver el proyecto de JavaScript en vivo aquí: [https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html](https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html)

O, si prefieres, [volver al inicio de este documento](#02-estructuras-de-control-y-logica).
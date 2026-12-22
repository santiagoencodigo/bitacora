# 04-manipulacion-de-arrays.md

**Fecha:** 2026-12-22

**Commit:** **3.1.14-4** – `docs: ./projects/14-fundamentos-js/docs/ upload 04-manipulacion-de-arrays.md`

Este documento es la continuación directa de `03-funciones-y-this.md`. Ahí vimos todo lo relacionado con funciones, `this`, scope chain y closures; ahora pasamos a uno de los temas más importantes y más usados de JavaScript: los **arrays**. Los arrays son, quizás, la estructura de datos que más vas a usar en el día a día, y en este documento vamos a ver cómo crearlos, cómo acceder a sus elementos, cómo mutarlos, cómo iterarlos y cómo transformarlos con los métodos más comunes: `map`, `forEach`, `filter`, `reduce`, `find`, `findIndex`, `slice` y el spread operator.

---

## Tabla de contenido

1. [Arrays: qué son y cómo crearlos](#arrays-qué-son-y-cómo-crearlos)
2. [Mutabilidad e inmutabilidad en arrays](#mutabilidad-e-inmutabilidad-en-arrays)
3. [Métodos que mutan: push y pop](#métodos-que-mutan-push-y-pop)
4. [Métodos que iteran sin mutar: map y forEach](#métodos-que-iteran-sin-mutar-map-y-foreach)
5. [filter y reduce: filtrar y comprimir arrays](#filter-y-reduce-filtrar-y-comprimir-arrays)
6. [find y findIndex: encontrar elementos](#find-y-findindex-encontrar-elementos)
7. [slice: extraer porciones sin mutar](#slice-extraer-porciones-sin-mutar)
8. [Spread operator: copiar, combinar y más](#spread-operator-copiar-combinar-y-más)
9. [Cierre](#cierre)

---

## Arrays: qué son y cómo crearlos

Antes de meternos de lleno, quiero decir algo personal: en mi primera impresión pienso que los arrays lo son todo. Es una estructura fundamental en la programación y, en serio, será muy normal verlos en cualquier proyecto. Con arrays vas a manejar listas de usuarios, productos, tareas, mensajes, lo que sea. Así que entenderlos bien es una inversión que vale la pena desde el primer día.

### ¿Qué es un array en programación?

Los arrays son fundamentales en la programación porque permiten almacenar múltiples valores dentro de una sola variable. A menudo las variables adquieren un único valor, pero los arrays ofrecen la capacidad de mantener un conjunto de elementos, lo que los hace increíblemente útiles en diversas situaciones. Además, es esencial saber que **los arrays son objetos en JavaScript**, así que tienen propiedades y métodos propios.

### Cómo crear un array

Existen varias formas de crear un array en JavaScript. Veamos las dos más comunes.

**1. `new Array()` o `Array()`**

```javascript
const fruits = Array('apple', 'banana', 'orange')
console.log(fruits)

const justOneNumber = Array(12)
console.log(justOneNumber)

const number = Array(1, 2, 3, 4, 5)
console.log(number)
```

Este enfoque usa la palabra clave `new` seguida de `Array()`. Aunque es menos común, verás este método en proyectos más antiguos. Ojo con un detalle: `Array(12)` con un solo número **no** crea un array con el número 12 dentro; crea un array de longitud 12 con posiciones vacías. Si quieres un array con un solo número, debes usar `Array(12)` con paréntesis y otro número, o mejor, la sintaxis literal `[12]`.

**2. Sintaxis literal del array**

```javascript
const oneNumber = [4]
console.log(oneNumber)

const emptyArray = []
console.log(emptyArray)

const sports = ['soccer', 'tennis', 'rugby']
console.log(sports)
```

Este es el método más utilizado. Consiste en usar corchetes `[]` para definir los elementos del array. Es más legible y más seguro, así que siempre que puedas usa esta forma.

### Arrays con diferentes tipos de datos

Una de las características sobresalientes de los arrays es su capacidad para almacenar **diversos tipos de datos**. Puedes combinar strings, números, booleanos, e incluso otros objetos dentro del mismo array.

```javascript
const recipeIngredients = [
  'Flour',
  true,
  2,
  {
    ingredient: 'Milk', quantity: '1 cup'
  },
  false
]
console.log(recipeIngredients)
```

Este array tiene un string, un booleano, un número, un objeto y otro booleano. Los arrays en JavaScript son heterogéneos: no tienes que declarar un tipo específico para los elementos.

### Cómo acceder a los elementos de un array

Acceder a los elementos de un array se realiza mediante sus índices, **comenzando desde cero**. En el array `fruits`, `fruits[0]` devuelve `'apple'`.

```javascript
const firstFruit = fruits[0]
console.log(firstFruit) // 'apple'
```

### Tamaño de un array con length

Para conocer cuántos elementos contiene un array, se utiliza la propiedad `.length`. Devuelve un número que representa la cantidad total de elementos.

```javascript
const numberOfFruits = fruits.length
console.log(numberOfFruits) // 3
```

Los arrays son herramientas poderosas que facilitan la organización y manipulación de datos de manera eficiente. Continuar explorando sus capacidades enriquecerá tus habilidades como desarrollador.

---

## Mutabilidad e inmutabilidad en arrays

Este tema me parece importantísimo, sobre todo para la búsqueda de datos, para poder combinar listas y demás. Siento que esto es totalmente manipulable y que hay ciertos datos que uno podría filtrar. O solo será mi cabeza pensando, jaja. Pero en serio, cuando empiezas a ver cómo un array puede transformarse de tantas formas sin romper el original, te das cuenta de que tienes una herramienta muy poderosa en las manos.

Cuando trabajas con arrays en JavaScript, entender la mutabilidad e inmutabilidad marca la diferencia entre romper tu código sin querer o controlarlo con precisión. Aquí se explica cómo ciertos métodos transforman el array original y otros crean uno nuevo, además de cómo verificar si una variable es un array y cómo recorrerlo con un `for` para sumar sus elementos.

### ¿Qué significa que un array sea mutable?

Un array es un objeto, y como tal tiene métodos. Algunos de esos métodos **modifican el array original**, es decir, lo mutan. Otros, en cambio, devuelven un array nuevo y dejan intacto el original.

Un ejemplo claro de mutación aparece con `push`, que agrega un elemento al final del array existente:

```javascript
fruits.push('watermelon')
console.log(fruits)
```

Al imprimir `fruits` verás que ahora contiene `apple`, `banana`, `orange` y `watermelon`. El array original cambió.

**¿Qué es la mutabilidad en arrays?** Es la capacidad que tienen ciertos métodos de modificar directamente el array original en lugar de devolver uno nuevo. Métodos como `push` mutan el array.

### ¿Cómo funciona la inmutabilidad con concat?

La inmutabilidad es lo contrario: trabajas sobre el array sin alterarlo. El método `concat` es un buen ejemplo porque junta dos arrays y devuelve uno nuevo.

```javascript
const newFruits = fruits.concat(['grape', 'kiwi'])
console.log(fruits)    // ['apple', 'banana', 'orange', 'watermelon']
console.log(newFruits) // ['apple', 'banana', 'orange', 'watermelon', 'grape', 'kiwi']
```

Al imprimir ambos arrays notarás dos cosas:

- `fruits` mantiene su contenido previo, sin las nuevas frutas añadidas por `concat`.
- `newFruits` contiene la combinación completa.

Esa diferencia es clave cuando quieres preservar datos originales mientras generas variaciones para otros procesos.

### Cómo verificar si una variable es un array con Array.isArray

A veces necesitas confirmar que estás trabajando con un array antes de aplicarle métodos específicos. Para eso existe `Array.isArray`, que devuelve un booleano: `true` si la variable es un array, `false` si no lo es.

```javascript
const isArray = Array.isArray(fruits)
console.log(isArray) // true
```

**¿Para qué sirve Array.isArray?** Sirve para validar si una variable es un array antes de ejecutar lógica que dependa de esa estructura. Devuelve `true` o `false`. Este tipo de validación evita errores silenciosos cuando recibes datos desde APIs o entradas externas donde no controlas el tipo.

### Cómo sumar todos los elementos de un array con un for

Un ejercicio práctico muy común es recorrer un array y sumar sus valores. Aquí entran en juego dos cosas que ya viste: la propiedad `length` y el ciclo `for`.

```javascript
const numbersArray = [1, 2, 3, 4, 5]
let sum = 0

for (let i = 0; i < numbersArray.length; i++) {
  sum += numbersArray[i]
}

console.log(sum) // 15
```

El planteamiento es así:

- Creas un array de números, por ejemplo `numbersArray = [1, 2, 3, 4, 5]`.
- Declaras una variable `sum` inicializada en cero.
- Recorres el array con un `for` que itere mientras `i` sea menor que `numbersArray.length`.
- En cada vuelta sumas: `sum = sum + numbersArray[i]`.

El resultado es 15, que corresponde a la suma de 1 + 2 + 3 + 4 + 5. El uso de `numbersArray.length` te asegura que el ciclo recorra exactamente la cantidad de posiciones que existen, sin pasarse ni quedarse corto.

**¿Por qué usar length en lugar de un número fijo?** Porque `length` hace tu código flexible. Si mañana el array tiene diez elementos en lugar de cinco, no necesitas tocar el `for`: la condición se ajusta automáticamente. Esa es la lógica detrás de combinar arrays con ciclos: `length` te da el tamaño dinámico, el `for` te da el control de iteración, y los índices te permiten acceder a cada valor por su posición.

---

## Métodos que mutan: push y pop

De estos dos elementos tengo recuerdos por una exposición en mi programa tecnológico que ando cursando, en donde me tocó exponer un juego de mesa con estas dos palabras reservadas de JavaScript. En ese momento no entendía muy bien por qué eran tan importantes, pero ahora veo que son la base de cualquier estructura dinámica: agregar y quitar cosas sobre la marcha.

Si estás aprendiendo JavaScript y quieres entender cómo modificar arreglos sin crear uno nuevo cada vez, los métodos `push` y `pop` son tu punto de partida. Ambos pertenecen al grupo de funciones que **mutan el array original**, una característica clave para manejar datos dinámicos en tus proyectos.

La idea es simple: en lugar de generar copias, le pides al mismo array que cambie. Esto ahorra memoria y te da control directo sobre la estructura de datos. Y aquí viene lo interesante: además de modificar el array, ambos métodos te devuelven un valor útil que puedes guardar en una variable.

### ¿Qué significa que un método mute el array original?

Cuando hablamos de mutabilidad en JavaScript, nos referimos a que el array sobre el que aplicas el método **cambia su contenido directamente**. No estás creando un array nuevo, estás reescribiendo el que ya existe.

Esto es importante porque cambia la forma en que piensas tu código. Si necesitas conservar el array original intacto, `push` y `pop` no son tu mejor opción. Pero si tu objetivo es agregar o quitar elementos sobre la marcha, son justo lo que buscas.

### Cómo funciona push para agregar elementos

El método `push` añade uno o más elementos **al final** del array y devuelve la **nueva longitud** del array después de la modificación.

```javascript
const countries = ['USA', 'Canada', 'UK']
const newCountries = countries.push('Germany', 'Australia')

console.log(countries)    // ['USA', 'Canada', 'UK', 'Germany', 'Australia']
console.log(newCountries) // 5
```

Fíjate en dos cosas. La primera, `countries` ya no tiene tres elementos, ahora tiene cinco. La segunda, `newCountries` **no es un array**, es el número 5, que representa la longitud final.

**¿Por qué push devuelve un número y no un array?** Porque su trabajo principal es modificar, no copiar. El número que devuelve es una pista útil: te dice cuántos elementos tiene tu array después de la operación, lo cual sirve para validaciones rápidas o bucles.

### Cómo funciona pop para eliminar elementos

El método `pop` elimina el **último elemento** del array y te **devuelve ese elemento eliminado**. Es el complemento natural de `push`.

```javascript
const removedCountry = countries.pop()

console.log(removedCountry) // 'Australia'
console.log(countries)      // ['USA', 'Canada', 'UK', 'Germany']
```

El array original pierde su último valor y, al mismo tiempo, capturas ese valor en una variable por si necesitas usarlo después. Es una forma elegante de gestionar pilas o historiales.

### Diferencia entre push y pop

- `push` agrega elementos al final del array y devuelve la **nueva longitud**.
- `pop` elimina el último elemento y devuelve **ese elemento eliminado**.
- Ambos **modifican el array original**.

### Cuándo conviene usar push y pop

Estos métodos brillan cuando trabajas con estructuras dinámicas:

- Listas de tareas donde agregas o completas ítems.
- Pilas de navegación o historial de acciones.
- Carritos de compra donde sumas o quitas productos.
- Buffers temporales que crecen y se reducen según la lógica del programa.

La clave es recordar que estás **mutando** el array. Si en tu aplicación necesitas mantener el estado original, considera otros métodos como `concat` o el spread operator, que sí devuelven copias.

### Ejercicio: gestionar un carrito de libros

```javascript
let bookCart = []

const ADD_TO_CART_ACTION = 'addToCart'
const REMOVE_FROM_CART_ACTION = 'removeFromCart'
const VIEW_CART_ACTION = 'viewCart'

function viewCart() {
  console.log('Current Cart of Books: ', bookCart)
}

function performCartActions(action, newBook) {
  switch (action) {
    case ADD_TO_CART_ACTION:
      bookCart.push(newBook)
      break;
    case REMOVE_FROM_CART_ACTION:
      if (bookCart.length === 0) {
        console.log('Cart is empty. No books to remove.')
      } else {
        const removedBook = bookCart.pop()
        console.log(`Removed book from the cart: ${removedBook}`)
      }
      break;
    case VIEW_CART_ACTION:
      viewCart()
      break;
    default:
      console.log('Invalid action. Please choose a valid option.')
  }
}

performCartActions(ADD_TO_CART_ACTION, 'Think like a monk')
performCartActions(VIEW_CART_ACTION)
performCartActions(ADD_TO_CART_ACTION, 'Ego is the enemy.')
performCartActions(VIEW_CART_ACTION)
performCartActions(REMOVE_FROM_CART_ACTION)
```

El ejercicio combina varias cosas que ya vimos: un array (`bookCart`), funciones, un `switch` con casos, y los métodos `push` y `pop`. La función `performCartActions` recibe una acción y, dependiendo de ella, agrega un libro al final del carrito, quita el último, o muestra el estado actual. Con `if (bookCart.length === 0)` se valida que no se intente hacer `pop` sobre un carrito vacío, evitando un error lógico.

---

## Métodos que iteran sin mutar: map y forEach

Dominar la iteración sobre arrays es fundamental para cualquier persona que trabaje con JavaScript. Dos métodos destacan por su capacidad de recorrer elementos sin modificar el array original: `map` y `forEach`. Aunque ambos ejecutan una función sobre cada elemento, su comportamiento y lo que devuelven es completamente distinto, y entender esa diferencia marca un antes y un después en la forma de escribir código limpio.

### Cómo funciona map

El método `map` aplica una función a cada elemento y **construye un nuevo array con los resultados**. El array original permanece intacto, lo que lo convierte en una herramienta segura cuando no queremos mutar datos.

```javascript
const numbers = [1, 2, 3, 4, 5]
const squaredNumbers = numbers.map(num => num * num)

console.log(numbers)        // [1, 2, 3, 4, 5]
console.log(squaredNumbers) // [1, 4, 9, 16, 25]
```

- Cada elemento pasa por la arrow function que lo multiplica por sí mismo.
- El resultado se almacena en un nuevo array sin alterar el original.
- La función recibe como parámetro cada valor de forma individual.

Este patrón es especialmente útil cuando necesitas transformar datos y conservar la referencia original.

### Qué diferencia a forEach de map

El método `forEach` también itera sobre cada elemento y ejecuta una función proporcionada, pero **no devuelve un nuevo array**. Su valor de retorno es `undefined`. Sirve para ejecutar acciones secundarias, como imprimir valores, pero no para generar una nueva colección.

```javascript
const colors = ['red', 'pink', 'blue']
const iteratedColors = colors.forEach(color => console.log(color))

console.log(colors)         // ['red', 'pink', 'blue']
console.log(iteratedColors) // undefined
```

- El `console.log` dentro del callback imprime cada color: `red`, `pink`, `blue`.
- La variable `iteratedColors` queda como `undefined`.
- El array original tampoco sufre modificación alguna.

La clave está en que `forEach` ejecuta **efectos secundarios**, mientras que `map` produce un **resultado almacenable**.

### Ejercicio: convertir temperaturas de Fahrenheit a Celsius con map

Cuando necesitas un array nuevo con valores transformados, `map` es la elección correcta. En este ejercicio se toman temperaturas en Fahrenheit y se aplica la fórmula `(5/9) * (fahrenheit - 32)` a cada elemento:

```javascript
const temperaturesInFahrenheit = [32, 68, 95, 104, 212]

const temperaturesInCelsius = temperaturesInFahrenheit.map(fahrenheit => (5/9) * (fahrenheit - 32))

console.log('Temperatures In Fahrenheit: ', temperaturesInFahrenheit)
console.log('Temperatures In Celsius: ', temperaturesInCelsius)
```

- Se obtiene un array nuevo con las temperaturas convertidas.
- El array original no se muta en ningún momento.
- Cada posición del nuevo array corresponde al resultado de aplicar la fórmula sobre la posición equivalente del original.

### Ejercicio: sumar todos los elementos de un array con forEach

Cuando el objetivo no es crear un array sino acumular un valor, `forEach` resulta más adecuado. Aquí se calcula la suma de todos los números:

```javascript
const newNumbers = [1, 2, 3, 4, 5]
let sum = 0

newNumbers.forEach(number => {
  sum += number
})

console.log('Array of Numbers: ', newNumbers)
console.log('Sum of Numbers: ', sum)
```

- La variable `sum` se inicializa en cero y se incrementa con cada iteración.
- El operador `+=` es un atajo para `sum = sum + number`.
- No se necesita un array de salida, solo un valor acumulado.

La regla general es sencilla: si necesitas un nuevo array transformado, usa `map`. Si necesitas ejecutar una acción por cada elemento sin generar un array, usa `forEach`.

---

## filter y reduce: filtrar y comprimir arrays

Dominar los métodos `filter` y `reduce` es fundamental para trabajar con arrays en JavaScript de forma limpia y funcional. Ambos comparten una característica esencial: **no modifican el array original**, sino que generan un nuevo valor a partir de él. Entender cómo funcionan abre la puerta a manipulaciones de datos elegantes y eficientes.

### Cómo funciona filter

El método `filter` recorre cada elemento de un array y evalúa una condición. Solo los elementos que cumplan esa condición formarán parte de un **nuevo array**. Es como un filtro real: lo que pasa la prueba se queda, lo que no, se descarta.

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const evenNumbers = numbers.filter(number => number % 2 === 0)

console.log(numbers)     // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
console.log(evenNumbers) // [2, 4, 6, 8, 10]
```

### ¿Qué es el operador módulo y por qué se usa aquí?

El operador módulo (`%`) devuelve el **residuo de una división**. Cuando divides un número entre dos y el residuo es cero, ese número es par. Por eso `number % 2 === 0` es la condición perfecta para filtrar pares.

- `4 % 2` devuelve `0`, entonces cuatro es par.
- `5 % 2` devuelve `1`, entonces cinco no es par.

La función dentro de `filter` recibe cada elemento como parámetro (en singular, por convención) y utiliza una arrow function para definir la condición de retorno.

### Qué hace reduce y cómo transforma un array en un solo valor

Mientras `filter` devuelve un array, `reduce` hace algo distinto: **comprime todo el array en un único valor**. Su caso más clásico es sumar todos los elementos.

```javascript
const numbersReduce = [1, 2, 3, 4, 5]
const sum = numbersReduce.reduce((accumulator, currentValue) => accumulator + currentValue, 0)

console.log(numbersReduce) // [1, 2, 3, 4, 5]
console.log(sum)           // 15
```

La función que recibe `reduce` trabaja con dos parámetros principales:

- `accumulator`: actúa como una variable que va almacenando el resultado parcial en cada iteración.
- `currentValue`: representa el elemento actual del array que se está procesando.

Además, `reduce` acepta un segundo argumento después de la función: el `initialValue`. En el ejemplo anterior es `0`, lo que significa que el acumulador comienza desde cero.

### Cómo usar reduce para contar la frecuencia de palabras

`reduce` no se limita a sumar números. Un uso poderoso es contar cuántas veces se repite cada palabra en un array. En este caso, el valor inicial no es un número, sino un objeto vacío `{}`.

```javascript
const words = ['apple', 'banana', 'hello', 'bye', 'banana', 'bye', 'bye']

const wordFrequency = words.reduce((accumulator, currentValue) => {
  if (accumulator[currentValue]) {
    accumulator[currentValue] += 1
  } else {
    accumulator[currentValue] = 1
  }
  return accumulator
}, {})

console.log(wordFrequency)
// { apple: 1, banana: 2, hello: 1, bye: 3 }
```

El flujo funciona así:

- La primera vez que aparece una palabra, no existe en el acumulador, por lo que se le asigna el valor `1`.
- Cuando la misma palabra aparece de nuevo, el condicional detecta que ya existe y le suma uno al conteo.
- Al finalizar, el acumulador contiene un objeto con cada palabra como clave y su frecuencia como valor.

Este patrón es especialmente útil para análisis de datos, conteo de ocurrencias y agrupaciones sin necesidad de bucles explícitos.

### Cuándo elegir filter y cuándo reduce

La diferencia clave está en lo que necesitas obtener:

- Usa `filter` cuando quieras un **subconjunto** del array original que cumpla cierta condición. `filter` siempre devuelve un array.
- Usa `reduce` cuando necesites **transformar todo el array en un resultado único**, ya sea un número, un string o incluso un objeto complejo. `reduce` devuelve cualquier tipo de dato según el `initialValue` y la lógica definida.

### Ejercicio: promedio de notas aprobadas

```javascript
const grades = [85, 92, 60, 78, 95, 66, 88, 50, 94]

const passingGrades = grades.filter(grade => grade >= 70)

const averagePassingGrade = passingGrades.reduce((sum, grade) => sum + grade, 0) / passingGrades.length

console.log('Original Grades: ', grades)
console.log('Passing Grades: ', passingGrades)
console.log('Average Passing Grade: ', averagePassingGrade)
```

El ejercicio combina `filter` y `reduce`: primero se filtran las notas mayores o iguales a 70, y luego se calcula el promedio de esas notas usando `reduce` para sumar y dividiendo entre la longitud del array filtrado. Es un ejemplo muy representativo de cómo estos métodos se complementan.

---

## find y findIndex: encontrar elementos

En el fascinante mundo de la programación en JavaScript, existen herramientas que nos permiten trabajar de manera eficiente con los arrays: los métodos `find` y `findIndex`. Estos métodos **no modifican el array original**, sino que nos ayudan a encontrar elementos específicos y sus índices, basándonos en una condición determinada.

### Cómo funciona find

El método `find` devuelve el **primer elemento** de un array que cumple con una condición especificada en una función de prueba.

```javascript
const multipleOf5 = [5, 10, 15, 20]
const firstNumberGreaterThan10 = multipleOf5.find(number => number > 10)

console.log(multipleOf5)               // [5, 10, 15, 20]
console.log(firstNumberGreaterThan10)  // 15
```

`find` evalúa cada elemento del array y devuelve el primer número que sea mayor a 10, que es 15. El array original no sufre ninguna modificación.

### Cuál es la diferencia entre find y findIndex

Mientras que `find` nos proporciona el **elemento** que satisface la condición, `findIndex` nos devuelve el **índice** (la posición dentro del array) del primer elemento que cumple con la condición.

```javascript
const randomNumber = [6, 14, 27, 56, 40]
const indexNumber = randomNumber.findIndex(number => number > 50)

console.log(randomNumber) // [6, 14, 27, 56, 40]
console.log(indexNumber)  // 3
```

En este caso, `findIndex` busca el primer número mayor a 50 en el array y devuelve su índice, que es `3`, correspondiente al número 56. Al igual que con `find`, el array original se mantiene inalterado.

### Recomendaciones para usar find y findIndex

- Utilizar `find` cuando necesites el **elemento** en sí.
- Optar por `findIndex` cuando solo necesites la **posición** del elemento.
- Asegurarte de que entiendes completamente la lógica detrás de tu función de prueba para evitar resultados inesperados.

### Ejercicio: verificación de ganador de sorteo

```javascript
const winningParticipants = [
  { id: 1, name: 'Jennifer', ticketNumber: 001 },
  { id: 8, name: 'Michael', ticketNumber: 008 },
  { id: 15, name: 'Emily', ticketNumber: 015 },
  { id: 47, name: 'Charlie', ticketNumber: 047 }
]

function findWinnerByName(name) {
  const winner = winningParticipants.find(participants => participants.name === name)
  return winner || 'No winner found with that name.'
}

function findIndexWinnerByTicket(ticketNumber) {
  const index = winningParticipants.findIndex(participants => participants.ticketNumber === ticketNumber)
  return index !== -1 ? index : 'No winner found with that ticket number.'
}

function displayWinnerInformation(winner) {
  if (winner !== undefined && winner != null && winner !== 'No winner found with that name.') {
    console.log('Winner information: ', winner)
  } else {
    console.log('No winner found.')
  }
}

const winnerByName = findWinnerByName('Emily')
const indexWinnerByTicket = findIndexWinnerByTicket(008)

displayWinnerInformation(winnerByName)
console.log('Index of Winner by Ticket Number: ', indexWinnerByTicket)
```

El ejercicio simula un sorteo con participantes que tienen id, nombre y número de ticket. `findWinnerByName` usa `find` para localizar al ganador por nombre, y `findIndexWinnerByTicket` usa `findIndex` para localizar su posición en el array por número de ticket. El detalle interesante: `findIndex` devuelve `-1` cuando no encuentra nada, así que la función valida ese caso antes de devolver el índice. `displayWinnerInformation` verifica con varios operadores (`!==`, `!=`, `&&`) que el ganador sea válido antes de imprimirlo.

---

## slice: extraer porciones sin mutar

Extraer solo una parte de un array sin alterar el original es una operación frecuente en programación. El método `slice` permite hacer exactamente eso: tomar una fracción específica de un array indicando posiciones de inicio y fin, y devolver un **nuevo array** con esos elementos.

```javascript
const animals = ['ant', 'bison', 'camel', 'duck', 'elephant']

console.log(animals.slice(2))     // ['camel', 'duck', 'elephant']
console.log(animals.slice(2, 4))  // ['camel', 'duck']
console.log(animals.slice(1, 6))  // ['bison', 'camel', 'duck', 'elephant']
console.log(animals.slice(-2))    // ['duck', 'elephant']
console.log(animals.slice(2, -1)) // ['camel', 'duck']
console.log(animals.slice())      // ['ant', 'bison', 'camel', 'duck', 'elephant']
```

### Cómo funciona slice con un solo parámetro

Cuando se le pasa un único argumento, `slice` lo interpreta como el **índice de inicio**. A partir de esa posición, devuelve todos los elementos hasta el final del array.

```javascript
console.log(animals.slice(2)) // ['camel', 'duck', 'elephant']
```

Al pasar `2`, se obtienen los elementos desde la posición dos (`camel`) hasta el último (`elephant`).

### Qué sucede cuando se usan dos parámetros en slice

El segundo parámetro indica el **índice final**, pero **ese índice no se incluye** en el resultado. Es decir, `slice` extrae desde el inicio hasta una posición antes del valor indicado.

```javascript
console.log(animals.slice(2, 4)) // ['camel', 'duck']
```

- El índice `2` corresponde a `camel`.
- El índice `4` corresponde a `elephant`, pero **no se incluye**.
- El resultado contiene solo las posiciones 2 y 3.

Si se quiere incluir el elefante, hay que ajustar el segundo parámetro:

```javascript
console.log(animals.slice(1, 5)) // ['bison', 'camel', 'duck', 'elephant']
```

### Se pueden usar índices negativos con slice

Sí. Los números negativos permiten **contar desde el final** del array hacia atrás. Esto resulta muy útil cuando el array tiene muchos elementos y solo interesan los últimos.

- `-1` representa el último elemento.
- `-2` representa el penúltimo.

```javascript
console.log(animals.slice(-2)) // ['duck', 'elephant']
```

También se pueden combinar índices positivos y negativos:

```javascript
console.log(animals.slice(2, -1)) // ['camel', 'duck']
```

Aquí se toma desde la posición `2` hasta la posición `-1` (`elephant`), que no se incluye.

### Qué pasa si se llama a slice sin parámetros

Cuando no se le pasa ningún argumento, `slice` devuelve una **copia completa** del array original.

```javascript
console.log(animals.slice()) // ['ant', 'bison', 'camel', 'duck', 'elephant']
```

### Por qué slice no modifica el array original

Una característica fundamental de `slice` es su **inmutabilidad**: nunca altera el array sobre el que se aplica. Siempre genera un array nuevo con la porción solicitada. Esto permite ejecutar múltiples llamadas a `slice` sobre el mismo array sin preocuparse por efectos secundarios.

En resumen, las formas de usar `slice` son:

- Sin parámetros: devuelve todo el array.
- Un parámetro (inicio): desde esa posición hasta el final.
- Dos parámetros (inicio, fin): desde inicio hasta fin sin incluir el fin.
- Valores negativos: cuentan desde el final del array.

---

## Spread operator: copiar, combinar y más

Dominar el spread operator en JavaScript abre la puerta a manipular arrays de forma limpia, segura y expresiva. Con solo **tres puntos** (`...`) puedes copiar arrays sin mutar los originales, combinar varios en uno solo, crear nuevos arrays con elementos adicionales e incluso pasar valores directamente como parámetros de una función.

### Cómo copiar un array sin modificar el original

Una de las ventajas principales del spread operator es generar **copias independientes** de un array. Esto resulta fundamental cuando necesitas trabajar con datos sin alterar la fuente original, algo conocido como evitar la mutación de valores.

```javascript
const originalArray = [1, 2, 3, 4, 5]
const copyOfAnArray = [...originalArray]

console.log(originalArray)  // [1, 2, 3, 4, 5]
console.log(copyOfAnArray)  // [1, 2, 3, 4, 5]
```

Al usar `[...originalArray]`, cada elemento se despliega dentro de un nuevo array. Cualquier cambio que hagas en `copyOfAnArray` no afectará al array original. Esta técnica es muy útil en proyectos donde la inmutabilidad de los datos es una prioridad.

### Cómo combinar arrays y agregar elementos extra

Otra aplicación muy práctica es la **combinación de arrays**. En lugar de recurrir a métodos como `concat`, el spread operator ofrece una sintaxis más clara y directa.

```javascript
const array1 = [1, 2, 3]
const array2 = [4, 5, 6]
const combinedArray = [...array1, ...array2]

console.log(array1)       // [1, 2, 3]
console.log(array2)       // [4, 5, 6]
console.log(combinedArray) // [1, 2, 3, 4, 5, 6]
```

También puedes tomar un array como base y añadirle nuevos valores en la misma declaración, sin tocar el original:

```javascript
const baseArray = [1, 2, 3]
const arrayWithAdditionalElements = [...baseArray, 4, 5, 6]

console.log(baseArray)                    // [1, 2, 3]
console.log(arrayWithAdditionalElements)  // [1, 2, 3, 4, 5, 6]
```

Esta estrategia es especialmente útil cuando construyes listas dinámicas: partes de un conjunto conocido y le sumas elementos según lo necesites.

### Cómo pasar elementos de un array como parámetros de una función

El spread operator también resuelve un escenario muy común: tienes los valores almacenados en un array, pero la función espera **parámetros individuales**.

```javascript
function sum(a, b, c) {
  return a + b + c
}

const numbers = [1, 2, 3]
const result = sum(...numbers)

console.log(result) // 6
```

¿Qué sucede internamente al usar spread en la llamada? Al escribir `sum(...numbers)`, JavaScript despliega cada elemento del array y lo asigna en orden a los parámetros `a`, `b` y `c`. Es equivalente a escribir `sum(1, 2, 3)`, pero con la ventaja de que los valores provienen de una estructura dinámica. Antes del spread operator, esto se lograba con `Function.prototype.apply`, una alternativa mucho menos legible.

En resumen, las cuatro formas principales de aprovechar este operador son:

- Copiar un array para proteger los datos originales.
- Combinar dos o más arrays en uno solo.
- Crear nuevos arrays agregando elementos a uno existente.
- Pasar elementos de un array como argumentos de función.

---

## Cierre

Con esto cerramos el cuarto documento de la serie de Fundamentos de JavaScript. Los arrays son, sin duda, una de las estructuras que más vas a usar en tu día a día como desarrollador, y ahora tienes las bases para crearlos, recorrerlos, mutarlos cuando conviene y transformarlos con los métodos más comunes. La próxima vez que necesites filtrar una lista, transformar datos o combinar colecciones, ya sabrás por dónde empezar.

Puedes seguir la bitácora completa del proyecto aquí: [https://santiagoencodigo.github.io/bitacora/](https://santiagoencodigo.github.io/bitacora/)

Y ver el proyecto de JavaScript en vivo aquí: [https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html](https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html)

O, si prefieres, [volver al inicio de este documento](#04-manipulacion-de-arraysmd).
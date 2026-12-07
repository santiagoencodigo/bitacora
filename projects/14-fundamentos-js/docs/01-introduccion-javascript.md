# Fundamentos de JavaScript

## Introducción

Este documento reúne los conceptos base para empezar con JavaScript: desde qué es y cómo instalarlo, hasta variables, tipos de datos, strings, numbers y conversión de tipos. La idea es que tengas una guía práctica y directa, con ejemplos de código, para que puedas ir construyendo tus primeros programas sin perderte en teoría innecesaria. JavaScript es la puerta de entrada al desarrollo web moderno (frontend y, si quieres, también backend), así que vale la pena dominar bien estas bases.

---

## Tabla de contenido

1. [¿Qué es JavaScript y por qué aprenderlo?](#qué-es-javascript-y-por-qué-aprenderlo)
2. [Instalación del entorno: VS Code y Node.js](#instalación-del-entorno-vs-code-y-nodejs)
3. [Tu primer "Hola Mundo"](#tu-primer-hola-mundo)
4. [Variables: let y const](#variables-let-y-const)
5. [Tipos de datos: primitivos y complejos](#tipos-de-datos-primitivos-y-complejos)
6. [Strings y sus métodos](#strings-y-sus-métodos)
7. [Numbers y operaciones matemáticas](#numbers-y-operaciones-matemáticas)
8. [Conversión de tipos: coercion y type casting](#conversión-de-tipos-coercion-y-type-casting)
9. [Type casting explícito e implícito en la práctica](#type-casting-explícito-e-implícito-en-la-práctica)

---

## ¿Qué es JavaScript y por qué aprenderlo?

JavaScript es el lenguaje que hace que la web sea interactiva. Con él puedes crear desde páginas sencillas hasta aplicaciones complejas, y también usarlo del lado del servidor con Node.js. Es accesible para principiantes, pero lo suficientemente potente como para que SpaceX lo use en sus sistemas. Con JavaScript puedes construir portafolios, e-commerce, apps móviles (Android/iOS) y casi cualquier cosa que se te ocurra.

Para aprenderlo bien, tres consejos clave:

- **Define un objetivo claro**: saber qué quieres lograr te mantiene enfocado.
- **Cultiva la curiosidad**: investiga, lee y busca cómo resolver problemas específicos.
- **Sé disciplinado y constante**: la programación se aprende practicando, no solo leyendo.

---

## Instalación del entorno: VS Code y Node.js

Antes de escribir código necesitas dos herramientas gratuitas:

### Visual Studio Code

1. Busca "Visual Studio Code" o "VSC" en Google y entra al sitio oficial.
2. Descarga la versión para tu sistema operativo (Windows o Mac).
3. Ejecuta el instalador y acepta las opciones por defecto.
4. Al terminar, VS Code se abre automáticamente y ya está listo.

### Node.js

Node.js te permite ejecutar JavaScript fuera del navegador, directamente desde la terminal. Sin él no podrías ver los resultados de tus programas en la línea de comandos.

1. Busca "download Node.js" y entra al sitio oficial.
2. Descarga la versión prebuilt para tu sistema.
3. Sigue el asistente dejando las opciones por defecto.
4. Verifica la instalación abriendo la terminal y escribiendo:

```bash
node -v
```

Si aparece el número de versión, todo quedó bien instalado.

En Mac también puedes usar `nvm` (Node Version Manager):

```bash
nvm install 20
```

---

## Tu primer "Hola Mundo"

Con las herramientas listas, es momento de escribir tu primer programa.

### Crear la carpeta y el archivo

1. Crea una carpeta en el escritorio, por ejemplo `HolaMundo`.
2. En VS Code ve a **File > Open Folder** (Archivo > Abrir carpeta) y selecciónala.
3. Crea un archivo nuevo llamado `HolaMundo.js` (la extensión `.js` es clave).

### Escribir el código

```javascript
console.log("Hola Mundo feliz 😊");
```

`console.log()` es el método estándar para imprimir mensajes en la terminal.

### Ejecutarlo

Guarda el archivo y abre la terminal integrada de VS Code con **Terminal > Nueva terminal** (o `Command + J` en Mac). Luego ejecuta:

```bash
node HolaMundo.js
```

Deberías ver tu mensaje impreso en la terminal. ¡Ya diste el primer paso!

---

## Variables: let y const

Las variables son como cajas etiquetadas donde guardas datos para usarlos después. En JavaScript las declaras con `let` o `const`.

```javascript
let cajaDeAndy = "Woody";
console.log(cajaDeAndy);
```

### let vs const

- **`let`**: para valores que pueden cambiar durante la ejecución.

```javascript
let contador = 0;
contador = contador + 1;
```

- **`const`**: para valores que no van a cambiar una vez asignados.

```javascript
const PI = 3.14159;
```

### Buenas prácticas al nombrar variables

- Usa nombres descriptivos que expliquen qué contienen.
- Evita nombres ambiguos como `C`, `D` o `A`.
- Prefiere nombres largos y claros antes que abreviaciones oscuras.
- Abreviaciones conocidas como `URL` o `ID` sí son aceptables.
- No uses espacios en los nombres.
- Declara las variables al inicio del archivo y documenta con comentarios las partes críticas.

---

## Tipos de datos: primitivos y complejos

JavaScript organiza la información en 10 tipos de datos, divididos en dos grupos: **primitivos** (guardan un solo valor) y **complejos** (estructuras con múltiples propiedades o elementos).

### Primitivos

```javascript
// string
let nombre = 'Tere'

// number
let edad = 25

// boolean
let esMayorDeEdad = true

// null (vacío intencional)
let noHayValor = null

// undefined (sin valor asignado)
let noDefinido = undefined

// symbol (valor único e irrepetible)
let simboloUnico = Symbol('único')

// bigint (enteros enormes)
let numeroGrande = 2n
```

**Diferencias clave:**

- `null` lo asignas tú a propósito para indicar "vacío".
- `undefined` lo pone JavaScript solo cuando una variable no tiene valor.
- `symbol` genera identificadores únicos, útiles para IDs.
- `bigInt` sirve para números que superan el límite de `number` (lleva una `N` al final).

### Complejos

```javascript
// object
let carro = {
  marca: 'Tesla',
  modelo: 'Model S'
}

// array
let frutas = ['manzana', 'banano', 'uvas']

// function
function saludar(nombre) {
  // cuerpo de la función
}
```

Los objetos asocian varias características a una entidad. Los arrays agrupan elementos relacionados. Las funciones también son un tipo de dato complejo y se declaran con la palabra `function`.

---

## Strings y sus métodos

Un string es una cadena de caracteres, o sea, texto dentro de tu programa. Se escribe entre comillas simples (`' '`), dobles (`" "`) o invertidas (`` ` ``).

```javascript
let string1 = 'Hola Mundo';
let string2 = "JavaScript es genial";
let string3 = `${string1} feliz :)`;
let string4 = string1 + ' ' + string2;
```

### Concatenar

Puedes unir strings con el operador `+` o con **interpolación** usando comillas invertidas:

```javascript
let nombre = 'Mundo';
let saludo = `Hola ${nombre}, JavaScript es genial y feliz 😊`;
console.log(saludo);
```

La interpolación es más moderna y flexible porque permite insertar variables y expresiones dentro del texto.

### Métodos útiles

```javascript
let frase = 'JavaScript es Extremadamente Genial'

console.log(frase.length)              // 35 (incluye espacios)
console.log(frase.toLowerCase())       // todo en minúsculas
console.log(frase.toUpperCase())       // todo en mayúsculas
console.log(frase.substring(0, 10))    // "JavaScript"
```

**Consejo**: mantén la consistencia en el uso de comillas en todo tu proyecto. No afecta el funcionamiento, pero sí la legibilidad.

---

## Numbers y operaciones matemáticas

En JavaScript solo existe un tipo numérico: `number`. Tanto enteros como decimales se guardan bajo el mismo tipo.

```javascript
let entero = 42;
let decimal = 3.14;
console.log(typeof entero);  // "number"
console.log(typeof decimal); // "number"
```

### Notación científica e infinities

```javascript
let cientifico = 5e3;      // 5000
let infinito = Infinity;
let noEsUnNumero = NaN;
```

### Operaciones básicas

```javascript
const suma = 3 + 4
const resta = 4 - 4
const multiplicacion = 4 * 7
const division = 16 / 2
const modulo = 15 % 8      // residuo
const exponenciacion = 2 ** 3
```

### Ojo con la precisión

```javascript
const resultado = 0.1 + 0.2
console.log(resultado)              // 0.30000000000000004
console.log(resultado.toFixed(1))   // "0.3"
console.log(resultado === 0.3)      // false
```

Para redondear usa `.toFixed(n)`, que devuelve un string con `n` decimales.

### El objeto Math

```javascript
const raizCuadrada = Math.sqrt(16)   // 4
const valorAbsoluto = Math.abs(-7)   // 7
const aleatorio = Math.random()      // entre 0 y 1
```

---

## Conversión de tipos: coercion y type casting

JavaScript es un lenguaje **interpretado** (traduce el código mientras se ejecuta) y de **tipado dinámico y débil**. Eso significa que puede cambiar tipos sobre la marcha sin protestar, y que convierte valores automáticamente cuando hace falta.

### Chequeo dinámico

A diferencia de lenguajes compilados como C o Rust (que verifican tipos antes de ejecutar), JavaScript no sabe qué tipo tiene una variable hasta que llega a esa línea en tiempo de ejecución. Por eso puedes reasignar una variable de número a string sin errores.

### Coercion (conversión implícita)

Cuando JavaScript encuentra tipos incompatibles, intenta convertirlos para completar la operación:

```javascript
const numero = 2;
const booleano = true;
console.log(numero + booleano); // 3
```

`true` se convierte en `1` y se realiza la suma. Esto pasa sin que tú lo pidas, y por eso a veces genera resultados raros.

### Type casting (conversión explícita)

Aquí eres tú quien decide convertir un valor usando funciones del lenguaje. Esto te da control total sobre el resultado.

**Regla de oro:** conocer la diferencia entre coercion y type casting te permite anticipar el comportamiento del código y decidir cuándo dejar que JavaScript actúe solo y cuándo tomar el control.

---

## Type casting explícito e implícito en la práctica

### Conversión explícita

```javascript
// string a entero
const stringNumber = "42";
const integer = parseInt(stringNumber);
console.log(integer);          // 42
console.log(typeof integer);   // number

// string a decimal
const stringDecimal = "3.14";
const float = parseFloat(stringDecimal);
console.log(float);            // 3.14
console.log(typeof float);     // number

// binario a decimal
const binary = "1010";
const decimal = parseInt(binary, 2);
console.log(decimal);          // 10
```

`parseInt` y `parseFloat` son tus mejores aliados para transformar strings numéricos. `parseInt` acepta un segundo argumento con la base numérica.

### Conversión implícita (la que sorprende)

```javascript
const sum = "5" + 3;
console.log(sum);  // "53" (concatena, no suma)

const sumWithBoolean = "3" + true;
console.log(sumWithBoolean);  // "3true"

const sumWithNumber = 2 + true;
console.log(sumWithNumber);   // 3
```

### La regla definitiva del operador +

| Operación | Resultado |
|---|---|
| string + string | concatena |
| string + number | concatena |
| string + boolean | concatena |
| number + number | suma |
| number + boolean | suma |
| boolean + string | concatena |
| boolean + number | suma |
| boolean + boolean | suma |

**En resumen**: si al menos uno de los operandos es string, JavaScript concatena. En cualquier otro caso, suma.

### Ejercicio rápido

```javascript
const number = '596';
const numberConverted = parseInt(number);
console.log(typeof number);          // string
console.log(typeof numberConverted); // number
```

El primer valor está entre comillas, así que es string. El segundo pasó por `parseInt` y se volvió number.

---

> Interesante estos pasos iniciales.
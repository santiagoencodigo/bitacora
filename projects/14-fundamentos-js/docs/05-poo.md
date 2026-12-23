# 05-poo.md

**Fecha:** 2026-12-22

**Commit:** **3.1.14-5** – `docs: ./projects/14-fundamentos-js/docs/ upload 05-poo.md`

Este documento es la continuación directa de `04-manipulacion-de-arrays.md`. Ahí vimos todo lo relacionado con arrays y sus métodos; ahora damos el salto a la **programación orientada a objetos (POO)** en JavaScript. Y ya te adelanto que próximamente veremos **asincronía** en JavaScript, que es el siguiente tema natural después de entender cómo modelar objetos y clases.

En este documento vamos a entender qué es la POO, qué es un objeto y cómo se estructura con propiedades y métodos, cómo crear y manipular objetos, cómo funcionan las funciones constructoras y el `prototype`, cómo se usan las clases con la sintaxis moderna, cómo funciona la herencia con `extends` y `super`, cómo se comporta `this` dentro de clases y funciones constructoras, y al final cerraremos con un ejercicio práctico de validación de usuarios que simula el login de una red social. Un tema denso, pero de los más importantes que vas a ver en todo JavaScript.

---

## Tabla de contenido

1. [¿Qué es la POO y qué es un objeto?](#qué-es-la-poo-y-qué-es-un-objeto)
2. [Creación y manipulación de objetos](#creación-y-manipulación-de-objetos)
3. [Función constructora y gestión de instancias](#función-constructora-y-gestión-de-instancias)
4. [Clases en JavaScript con sintaxis moderna](#clases-en-javascript-con-sintaxis-moderna)
5. [Herencia y prototipos](#herencia-y-prototipos)
6. [Prototipos y herencia en la práctica](#prototipos-y-herencia-en-la-práctica)
7. [Métodos y herencia prototípica](#métodos-y-herencia-prototípica)
8. [Uso de this en clases y funciones constructoras](#uso-de-this-en-clases-y-funciones-constructoras)
9. [Validación de usuarios en una red social](#validación-de-usuarios-en-una-red-social)
10. [Cómo el return false dentro del for rompe tu login](#cómo-el-return-false-dentro-del-for-rompe-tu-login)
11. [Cierre](#cierre)

---

## ¿Qué es la POO y qué es un objeto?

La **programación orientada a objetos (POO)** es un paradigma que organiza el código alrededor de entidades. En lugar de pensar en pasos sueltos, piensas en cosas con características y comportamientos. Una persona, un carro, una cuenta bancaria: todo puede convertirse en un objeto si identificas qué lo describe y qué puede hacer.

### ¿Qué es un objeto en JavaScript?

Un objeto es una **estructura de datos** que guarda información en pares de tipo `key-value`, es decir, una propiedad y su valor. Piénsalo como una caja con etiquetas: cada etiqueta (propiedad) apunta a un dato concreto (valor).

La estructura básica luce así: defines un nombre, abres llaves y dentro colocas la propiedad, dos puntos y el valor. Si quieres agregar otra propiedad, separas con coma y repites el patrón.

**¿Qué es un objeto en programación?** Es una estructura de datos que agrupa propiedades (información) y métodos (acciones) bajo un mismo nombre, permitiendo representar entidades del mundo real en código.

### ¿Cómo se escribe la sintaxis de un objeto?

La forma generalizada sigue tres reglas simples:

- Un nombre o identificador para el objeto.
- Llaves que delimitan su contenido.
- Pares de propiedad y valor separados por dos puntos, y entre sí por comas.

Respetar el tipo de dato es clave. Un número va sin comillas, mientras que un string siempre va entre comillas. Esa diferencia evita errores al leer la información después.

### ¿Cómo abstraer la realidad con objetos?

La POO parte de una idea: tomar cosas reales y traducirlas a código. Una persona, un carro, una cuenta bancaria. Todo puede convertirse en un objeto si identificas qué lo describe y qué puede hacer.

```javascript
/*
estructura de datos
key / value

objeto {
  propiedad: valor,
  propiedad: valor,
  propiedad: valor
  Metodos()
}
*/

const persona = {
  nombre: "John",
  edad: 30,
  direccion: {
    calle: "Av Insurgente 187",
    ciudad: "CDMX",
  },
  saludar() {
    console.log(`hola, mi nombre es ${persona.nombre}`);
  },
};

// Imprimamos el objeto
console.log(persona);

// Imprimamos la propiedad nombre
console.log(persona.nombre);

// Imprimamos el metodo saludar
persona.saludar();

// Agregamos una propiedad al objeto en este caso telefono
persona.telefono = "555-555-5555";
console.log(persona.telefono);

// Agregamos un metodo al objeto
persona.despedir = () => {
  console.log("Adios");
};
persona.despedir();

// Acceder a una propiedad de un objeto anidado
console.log(persona.direccion.calle);

// Eliminar una propiedad de un objeto
delete persona.telefono;
console.log(persona.telefono);

// Eliminar un metodo de un objeto
delete persona.despedir;
console.log(persona.despedir());
```

Fíjate en la propiedad `direccion`. No es un valor simple, es **otro objeto anidado** con sus propias propiedades. Esta capacidad de anidar objetos dentro de objetos te permite modelar estructuras más complejas sin perder claridad.

### ¿Qué son los métodos en un objeto?

Los **métodos** son funciones que viven dentro de un objeto y generan interacción. Mientras las propiedades guardan información, los métodos describen lo que el objeto puede hacer.

En el ejemplo, `saludar` es un método. Cuando lo ejecutas, accede a la propiedad `nombre` usando la notación `persona.nombre` y devuelve un mensaje. Esa es la diferencia clave entre datos y comportamiento dentro de un mismo objeto.

**¿Cuál es la diferencia entre propiedad y método?** Una propiedad almacena un valor (texto, número, otro objeto). Un método es una función que ejecuta una acción y suele usar las propiedades del propio objeto.

### ¿Por qué los objetos son la base de la POO?

Cuando creas un objeto persona con su nombre, edad, dirección y la acción de saludar, estás aplicando **abstracción**: tomas algo de la realidad y conservas solo lo que importa para tu programa. Ese es el punto de partida de toda la POO.

### ¿Qué relación tienen los objetos con JSON?

La estructura de propiedad y valor que viste aquí es prácticamente idéntica a la de **JSON** (JavaScript Object Notation), un formato muy usado para intercambiar datos entre sistemas. Si entiendes objetos en JavaScript, ya tienes medio camino recorrido para leer y escribir JSON.

La diferencia principal es que JSON exige comillas en las propiedades y no admite métodos, solo datos. Pero la lógica de organización es la misma.

> Aprender POO es más importante de lo que parece al principio. Tal vez con los ejemplos iniciales no se entienda mucho la magnitud del tema, pero el hecho de haber hecho antes un proyecto formativo cambió totalmente mi pensamiento sobre POO, porque entonces me di cuenta de que un programa es un montón de objetos, clases y funciones. Al principio uno piensa que es solo una forma rara de organizar datos, pero después comprendes que es la forma en que se piensa una aplicación completa. Cada usuario, cada producto, cada pedido es un objeto, y sus métodos son las acciones que pueden realizar. Con esa perspectiva, todo el código empieza a tomar forma de una manera mucho más clara.

---

## Creación y manipulación de objetos

Los objetos en programación son estructuras de datos que permiten almacenar información de una manera organizada. Funcionan con una estructura de **clave-valor**, donde cada clave (`key`) se asocia a un valor (`value`), lo que nos ayuda a mantener una colección de datos relacionados de forma coherente.

Los objetos no solo almacenan datos, también pueden contener **métodos** que son acciones ejecutables por el propio objeto. Esta capacidad para almacenar tanto datos como comportamientos hace que los objetos sean herramientas versátiles y poderosas en muchos lenguajes de programación.

### ¿Cómo crear un objeto en JavaScript?

Crear un objeto en JavaScript comienza declarando una constante y usando llaves para definir las propiedades y métodos dentro del objeto.

```javascript
const persona = {
  nombre: 'John',
  edad: 30,
  direccion: {
    calle: 'Avenida Insurgentes',
    numero: 187,
    ciudad: 'Ciudad de México'
  },
  saludar: function() {
    console.log(`Hola, mi nombre es ${this.nombre}`);
  }
};
```

En este ejemplo, hemos creado un objeto llamado `persona` con propiedades como `nombre`, `edad` y `direccion`. Además, el método `saludar` imprime un mensaje utilizando la propiedad `nombre`.

### ¿Cómo trabajar con métodos de objetos?

Los métodos en un objeto se crean como funciones dentro del mismo. Estos métodos permiten que el objeto realice acciones usando sus propias propiedades.

Para ejecutar el método `saludar` del objeto `persona`, simplemente llamamos:

```javascript
persona.saludar(); // Imprime: Hola, mi nombre es John
```

Este código ejecuta la acción definida en el método `saludar`, mostrando el saludo con el nombre de la persona.

### ¿Cómo agregar y borrar propiedades y métodos?

**Agregar propiedades y métodos:** agregar nuevas propiedades o métodos a un objeto existente es sencillo. Solo necesitas utilizar el operador de punto (`.`) seguido del nombre de la nueva propiedad o método:

```javascript
persona.telefono = '555-555-5555';

persona.despedir = () => {
  console.log('Adiós');
};

console.log(persona.telefono); // Imprime: 555-555-5555
persona.despedir(); // Imprime: Adiós
```

**Borrar propiedades y métodos:** para eliminar una propiedad o método de un objeto, utiliza la palabra clave `delete`:

```javascript
delete persona.telefono;
delete persona.despedir;
```

Con esto, las propiedades o métodos se eliminan del objeto, y ya no estarán accesibles.

Los objetos son fundamentales en muchos paradigmas de programación, especialmente en paradigmas orientados a objetos. Te permiten crear modelos del mundo real en el código, manejando tanto datos como funcionalidades. El dominio de los objetos y sus manipulaciones abre la puerta a desarrollar aplicaciones más completas y robustas.

---

## Función constructora y gestión de instancias

Crear objetos de forma manual está bien cuando necesitas uno o dos, pero cuando el proyecto exige cientos de ellos, copiar y pegar deja de ser una opción viable. Las **funciones constructoras** en JavaScript resuelven exactamente ese problema: permiten fabricar objetos de manera escalable, reutilizable y organizada.

### ¿Cómo se crea una función constructora en JavaScript?

Una función constructora es, en esencia, una función cuyo único propósito es construir objetos. Su sintaxis es la misma que la de cualquier función, con dos diferencias importantes:

- El nombre de la función **inicia con mayúscula** (por convención). Si queremos crear personas, la función se llama `Persona`.
- Dentro del cuerpo se utiliza la palabra clave `this` para asignar cada propiedad al objeto que se está construyendo.

```javascript
function Persona(nombre, apellido, edad) {
  this.nombre = nombre;
  this.apellido = apellido;
  this.edad = edad;
}
```

El `this` hace referencia al objeto concreto que se está creando en ese momento. Así, `this.nombre = nombre` significa: "la propiedad nombre de este objeto será igual al parámetro que recibimos".

### ¿Qué es una instancia y cómo se genera?

Cada objeto que nace a partir de una función constructora recibe el nombre de **instancia**. Para crearla se usa la palabra reservada `new` seguida de la función constructora con sus argumentos:

```javascript
const persona1 = new Persona('Juan', 'Pérez', 30);
const persona2 = new Persona('Diego', 'De Granda', 35);

console.log(persona1); // Persona { nombre: 'Juan', apellido: 'Pérez', edad: 30 }
console.log(persona2); // Persona { nombre: 'Diego', apellido: 'De Granda', edad: 35 }
```

La ventaja es evidente: en lugar de duplicar bloques de código, solo invocas la función con los datos que cambian. Incluso podrías automatizar el proceso dentro de un ciclo para generar tantas instancias como necesites.

### ¿Para qué sirve prototype en una función constructora?

Después de definir la función constructora, es probable que necesites agregar nuevas propiedades o métodos sin modificar el constructor original. Aquí entra en juego el **prototype**.

El prototype es un objeto especial que actúa como una **copia compartida** de la función constructora. Todo lo que agregues al prototype estará disponible para todas las instancias, presentes y futuras.

```javascript
Persona.prototype.telefono = '555-555-5555';
```

Al inspeccionar cualquiera de las instancias, esta propiedad no aparece directamente en el objeto, sino dentro de su prototipo. JavaScript busca primero en el objeto; si no encuentra la propiedad, la busca en la cadena de prototipos.

### ¿Cómo agregar una propiedad solo a una instancia específica?

Si la nueva propiedad no necesita compartirse con las demás instancias, se asigna directamente sobre el objeto:

```javascript
persona1.nacionalidad = 'mexicano';
```

- `persona1` tendrá la propiedad `nacionalidad`.
- `persona2` no la tendrá, porque no se la asignamos.

Esto permite personalizar instancias individuales sin afectar al resto.

### ¿Cómo se agrega un método a través de prototype?

Los métodos también se añaden al prototype para que todas las instancias los hereden. Se define como una función anónima asignada a la propiedad deseada:

```javascript
Persona.prototype.saludar = function () {
  console.log(`Hola, me llamo ${this.nombre} ${this.apellido}`);
};

persona1.saludar(); // Hola, me llamo Juan Pérez
persona2.saludar(); // Hola, me llamo Diego De Granda
```

Dentro del método, `this` vuelve a apuntar a la instancia que lo invoca, lo que permite acceder a sus propiedades particulares. Así, cada persona saluda con su propio nombre y apellido.

### ¿Cuándo conviene usar funciones constructoras frente a objetos literales?

La regla es sencilla:

- **Objeto literal** → cuando necesitas un solo objeto o unos pocos con estructuras diferentes.
- **Función constructora** → cuando vas a crear múltiples objetos con la misma estructura y quieres mantener el código limpio y escalable.

### Código de ejemplo completo

```javascript
// let persona = {
//   nombre: "Diego",
//   apellido: "De Granda",
//   edad: 35
// }

function Persona(nombre, apellido, edad) {
  this.nombre = nombre;
  this.apellido = apellido;
  this.edad = edad;
}

// Creamos una instancia de Persona
const persona1 = new Persona("Juan", "Perez", 20);
console.log(persona1);

// Creamos otra instancia de Persona
const persona2 = new Persona("Diego", "De Granda", 35);
console.log(persona2);

// Agregamos una propiedad a la clase Persona
// En este caso la forma en que funciona prototype es que se agrega a todas las instancias de la clase Persona
// Esta propiedad no se agregará a la clase Persona en sí, solo al prototipo de la clase del cual se crean las instancias
Persona.prototype.telefono = "555-555-5555";

// Creemos una propiedad solo para una de nuestras instancias
persona1.nacionalidad = "Mexicana";

console.log(persona1);
console.log(persona2);

// Creamos un metodo para la clase Persona
Persona.prototype.saludar = function () {
  console.log(`Hola, me llamo ${this.nombre} ${this.apellido}`);
};

persona1.saludar();
persona2.saludar();
```

### ¿Qué es la palabra reservada prototype?

El **prototype** es un objeto que JavaScript crea automáticamente junto con cada función constructora o clase. Guarda los métodos y propiedades que se van a **compartir** entre todas las instancias. Cuando llamas a un método en una instancia, JavaScript primero busca en el objeto; si no lo encuentra, sube al prototype de la clase. Ese mecanismo es lo que permite que todas las instancias compartan la misma lógica sin duplicar código.

Combinar la función constructora con el prototype te da la flexibilidad de extender la estructura en cualquier momento, ya sea con propiedades por defecto o con métodos que todas las instancias puedan utilizar.

---

## Clases en JavaScript con sintaxis moderna

Las clases en JavaScript llegaron en 2015 como una nueva forma de construir objetos con una sintaxis más limpia, parecida a lenguajes como Java. Si ya trabajas con funciones constructoras, esta guía te muestra cómo migrar a la sintaxis moderna que domina hoy la programación orientada a objetos en JS.

```javascript
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
  saludar() {
    console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`);
  }
}

const persona1 = new Persona("Mariana", 25);
persona1.saludar();
```

### ¿Qué es una clase en JavaScript y para qué sirve?

Una clase funciona como un **blueprint**, es decir, un molde a partir del cual vas a construir diferentes objetos con la misma estructura. No es una característica completamente nueva del lenguaje: es lo que se conoce como **sugar syntax**, una capa más amigable encima de las funciones constructoras que ya existían.

**¿Qué es sugar syntax?** Es una sintaxis más legible que hace lo mismo que el código original por debajo. En este caso, las clases siguen creando objetos como las funciones constructoras, pero se leen mejor.

La idea central es simple: defines una vez la estructura y luego generas tantas instancias como necesites, cada una con sus propios valores.

### ¿Cómo se declara una clase y su método constructor?

Para empezar usas la palabra reservada `class`, seguida del nombre que iniciará con mayúscula por convención. Dentro de la clase, lo primero que defines es el **método constructor**, que se encarga de configurar las propiedades de cada objeto que nazca del molde.

El constructor recibe los argumentos que personalizan cada instancia y los asigna a la clase usando la palabra reservada `this`, que hace referencia al objeto que se está creando en ese momento.

```javascript
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  saludar() {
    console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años`);
  }
}
```

### ¿Qué diferencia hay entre propiedades y métodos dentro de una clase?

Las **propiedades** son los datos que describen al objeto, como `nombre` y `edad`. Los **métodos** son funciones que viven dentro de la clase y definen comportamientos, como `saludar`. Ambos conviven dentro del mismo bloque, pero cumplen roles distintos: uno guarda información, el otro la usa.

**¿Qué hace this dentro de una clase?** `this` apunta a la instancia que se está creando. Cuando escribes `this.nombre`, le estás diciendo: "esta propiedad pertenece al objeto actual".

### ¿Cómo creo una nueva instancia con la palabra reservada new?

Una clase por sí sola no hace nada, es solo el molde. Si llamas un método sin instanciar antes, vas a recibir `undefined` porque las propiedades no tienen valores asignados todavía. Para darle vida necesitas crear **instancias** con `new`.

La palabra reservada `new` conecta con el constructor y le pasa los valores que rellenan las propiedades. Cada instancia es independiente y guarda sus propios datos.

```javascript
const persona1 = new Persona("Mariana", 25);
persona1.saludar();
// Hola, mi nombre es Mariana y tengo 25 años
```

En este ejemplo, `persona1` es una instancia de la clase `Persona`. Los argumentos `"Mariana"` y `25` viajan al constructor y se convierten en el valor de `this.nombre` y `this.edad`. Cuando llamas `persona1.saludar()`, el método ya tiene datos reales con los que trabajar.

### ¿Por qué usar clases en lugar de funciones constructoras?

Las dos opciones generan objetos, pero las clases ganan en legibilidad y se alinean con la forma en que otros lenguajes orientados a objetos estructuran el código. De aquí en adelante, casi todo lo que veas en programación orientada a objetos en JavaScript va a usar esta sintaxis: `class`, `constructor`, métodos y `new` para instanciar.

> Este tipo de clases a mí personalmente me encantan mucho, y de hecho me sirvieron bastante para hacer un trabajo con clases para un proyecto de un Google Clone, pero con todos mis proyectos desplegados, en donde la clase era mi proyecto y tenía parámetros como link, palabras clave, título, descripción y demás. Personalmente, un tema increíble. Ver cómo una clase puede representar algo tan concreto como un proyecto con todos sus datos, y luego crear instancias para cada proyecto, me hizo entender de verdad para qué sirve todo esto. No es solo teoría: es la forma en que organizas tu aplicación para que tenga sentido.

---

## Herencia y prototipos

En JavaScript, entender **herencia** y **prototipos** es clave para dominar la programación orientada a objetos. Cada clase o función constructora genera un prototipo que comparte propiedades y métodos con sus instancias, lo que te permite escribir código más limpio, reutilizable y organizado.

```javascript
class Animal {
  constructor(nombre, tipo) {
    this.nombre = nombre;
    this.tipo = tipo;
  }
  emitirSonido() {
    console.log("El animal emite un sonido");
  }
}

class Perro extends Animal {
  constructor(nombre, tipo, raza) {
    super(nombre, tipo);
    this.raza = raza;
  }
  emitirSonido() {
    console.log("El perro ladra");
  }
  correr() {
    console.log(`${this.nombre} corre alegremente`);
  }
}

const perro1 = new Perro("Bobby", "Perro", "Pug");

console.log(perro1);
perro1.correr();
perro1.emitirSonido();

perro1.nuevoMetodo = function () {
  console.log("Este es un metodo");
};

Perro.prototype.segundoMetodo = function () {
  console.log("Es otro nuevo metodo");
};

Animal.prototype.tercerMetodo = function () {
  console.log("Un metodo más");
};
```

### ¿Qué son los prototipos en JavaScript y por qué importan?

JavaScript no funciona como otros lenguajes orientados a objetos tradicionales. Aquí, todo se mueve alrededor de **objetos y prototipos**. Cuando defines una clase o una función constructora, JavaScript automáticamente crea un `prototype` asociado a ella.

Ese prototipo es el lugar donde viven las propiedades y los métodos que se van a **compartir** entre todas las instancias que crees después. Piensa en el prototipo como un repositorio común al que todas las instancias pueden acceder sin necesidad de duplicar código.

**¿Qué es un prototipo en JavaScript?** Es un objeto que se genera automáticamente cuando defines una clase o función constructora, y contiene los métodos y propiedades que las instancias heredan.

### ¿Cómo funciona una clase constructora como molde?

Una clase constructora actúa como un molde. Defines una sola vez la estructura, y luego la usas para crear múltiples objetos con la misma forma pero datos distintos.

Imagina que armas una clase llamada `Persona`. Dentro del molde defines propiedades como `nombre`, `edad`, `altura` y `nacionalidad`, además de métodos como `saludar`. Cada vez que necesitas representar a alguien nuevo, creas una instancia a partir de ese molde.

Por ejemplo, si creas una instancia llamada José, le pasas estos datos:

- Nombre: José.
- Edad: 30 años.
- Altura: 1,70.
- Nacionalidad: colombiano.

Y aquí viene lo interesante: José **no necesita tener su propia copia** del método `saludar`. Ese método ya vive en el prototipo de la clase `Persona`, así que José simplemente lo hereda.

### ¿Qué es una instancia y cómo se relaciona con la clase padre?

Una **instancia** es un objeto concreto creado a partir de una clase. Mientras la clase es el molde abstracto, la instancia es el resultado real con datos específicos.

La clase principal, también llamada **clase padre**, contiene la lógica compartida. Las instancias que creas a partir de ella reciben automáticamente acceso a esa lógica gracias al prototipo. Por eso, cuando José ejecuta el método `saludar`, la respuesta puede ser: "Hola, mi nombre es José, ¿cómo te llamas tú?".

**¿Para qué sirve la herencia en programación orientada a objetos?** Sirve para que las instancias accedan a métodos y propiedades definidos en la clase padre sin tener que reescribirlos, lo que evita duplicación y facilita el mantenimiento.

### ¿Cómo se hereda un método desde la clase padre?

La herencia en JavaScript ocurre de forma automática gracias al prototipo. Cuando defines un método en la clase constructora, ese método queda disponible para cualquier instancia que crees después.

El flujo se ve así:

1. Defines la clase `Persona` con propiedades y el método `saludar`.
2. Creas una instancia, por ejemplo José, con sus datos personales.
3. Llamas al método `saludar` desde José, aunque nunca lo definiste dentro de esa instancia.
4. JavaScript busca el método en el prototipo de la clase padre y lo ejecuta con los datos de José.

No necesitas declarar el método dentro de cada instancia. Una vez que está en la clase padre, todas las instancias lo tienen disponible. Esa es la magia de la **herencia prototípica**.

### ¿Qué ventajas te da trabajar con clases y prototipos?

- Reutilizas código sin repetirlo en cada objeto.
- Mantienes una estructura clara entre molde e instancias.
- Modificas un método en la clase padre y todas las instancias se actualizan.
- Organizas mejor proyectos grandes con muchos objetos similares.

---

## Prototipos y herencia en la práctica

Comprender cómo JavaScript comparte métodos y propiedades entre clases es fundamental para escribir código reutilizable y organizado. El mecanismo de prototipos y la herencia permiten que una clase hija aproveche todo lo que ya existe en una clase padre, sin duplicar código. A continuación se desglosa cómo funcionan estos conceptos con un ejemplo práctico paso a paso.

### ¿Qué es la propiedad prototype y por qué solo existe en funciones y clases?

La propiedad `prototype` se genera automáticamente cada vez que creamos una clase constructora o una función constructora. No es algo que programemos de forma explícita: JavaScript la crea por nosotros. Dentro de esa propiedad se almacenan los métodos y propiedades que definimos en la clase, y su propósito es **compartirlos** con cualquier instancia o clase que extienda de ella.

Un punto clave: las **instancias no poseen la propiedad prototype**. Solo las clases y funciones constructoras la tienen. Esto significa que el prototipo actúa como un puente entre el molde (la clase) y los objetos que se crean a partir de él.

### ¿Cómo se construye una clase padre y una clase hija con extends?

El ejemplo parte de una clase llamada `Animal` que funciona como **clase padre**:

```javascript
class Animal {
  constructor(nombre, tipo) {
    this.nombre = nombre;
    this.tipo = tipo;
  }
  emitirSonido() {
    console.log("El animal emite un sonido");
  }
}
```

- `nombre`: identifica al animal.
- `tipo`: diferencia entre perro, gato u otro.
- `emitirSonido`: método genérico que imprime un mensaje básico.

Cuando necesitamos algo más específico, como un perro con su raza, creamos una **clase hija** que extiende de `Animal`:

```javascript
class Perro extends Animal {
  constructor(nombre, tipo, raza) {
    super(nombre, tipo);
    this.raza = raza;
  }
  emitirSonido() {
    console.log("El perro ladra");
  }
  correr() {
    console.log(`${this.nombre} corre alegremente`);
  }
}
```

### ¿Qué hace la palabra reservada super?

La palabra `super` llama al **constructor de la clase base**. En el ejemplo, `super(nombre, tipo)` le dice a JavaScript: "Toma estas dos propiedades de la clase `Animal` y hazlas disponibles dentro de `Perro`". Sin `super`, no podríamos usar `this.nombre` ni `this.tipo` en la clase hija, y tendríamos que duplicar esas propiedades, perdiendo el beneficio de la herencia.

### ¿Qué significa sobrescribir un método?

Cuando `Perro` define su propio `emitirSonido`, está **sobrescribiendo** el método heredado de `Animal`. Si creamos una instancia de `Perro` y llamamos a `emitirSonido`, obtenemos `"El perro ladra"` en lugar de `"El animal emite un sonido"`. La versión de la clase hija tiene prioridad sobre la de la clase padre.

### ¿Cómo se verifica la herencia con prototype en la práctica?

Al crear una instancia y probar los métodos:

```javascript
const perroUno = new Perro("Bobby", "perro", "pug");
console.log(perroUno);      // Perro { nombre: 'Bobby', tipo: 'perro', raza: 'pug' }
perroUno.correr();          // Bobby corre alegremente
perroUno.emitirSonido();    // El perro ladra
```

- `perroUno` es una instancia, no una clase constructora, por lo que **no tiene propiedad prototype propia**.
- `this.nombre` funciona gracias a `super`, que conectó la propiedad con la clase `Animal`.

Para inspeccionar los prototipos directamente:

```javascript
console.log(Animal.prototype); // { emitirSonido: [Function] }
console.log(Perro.prototype);  // { emitirSonido: [Function], correr: [Function] }
```

`Animal.prototype` muestra únicamente `emitirSonido`, mientras que `Perro.prototype` muestra tanto `emitirSonido` (sobrescrito) como `correr`. Además, al abrir el prototipo de `Perro`, se observa que hereda de `Animal`, confirmando la **cadena de prototipos**.

La cadena de prototipos es precisamente ese vínculo que JavaScript establece de forma automática entre clase hija y clase padre, permitiendo que los métodos y propiedades fluyan sin que tengamos que copiarlos manualmente.

---

## Métodos y herencia prototípica

Cuando trabajas con clases e instancias en JavaScript, tarde o temprano necesitarás agregar métodos nuevos que no existían en la clase original. Entender **dónde** y **cómo** se agregan esos métodos marca la diferencia entre un código que funciona y uno que falla silenciosamente.

### ¿Cómo se agrega un método nuevo a una instancia?

Imaginemos que ya tenemos una clase `Perro` con sus métodos `correr` y `emitirSonido`, y creamos una instancia llamada `perro1`. Si durante el desarrollo detectamos que necesitamos un comportamiento extra, podríamos intentar algo como esto:

```javascript
perro1.nuevoMetodo = function () {
  console.log("Este es un nuevo método");
};
```

Al inspeccionar `perro1`, el método aparece y funciona correctamente. Sin embargo, **este método solo existe en esa instancia específica**. Si creamos otra instancia de `Perro`, no tendrá acceso a `nuevoMetodo` porque nunca se agregó a la clase constructora.

### ¿Por qué la clase constructora no refleja el método?

Al revisar la clase `Perro` directamente, solo aparecen los métodos definidos originalmente: `correr` y `emitirSonido`. El método agregado vive únicamente en el objeto `perro1`. Esto ocurre porque agregar propiedades a una instancia **no modifica la clase padre ni su prototype**.

### ¿Qué es el prototype y por qué importa?

El `prototype` es un objeto especial que JavaScript crea automáticamente junto con cada clase o función constructora. Contiene los métodos que pueden ser compartidos y heredados por todas las instancias. Las instancias, en cambio, **no poseen un prototype propio**. Si ejecutamos `perro1.prototype`, el resultado es `undefined`. Pero al consultar `Perro.prototype`, obtenemos el objeto con los métodos disponibles para heredar.

### ¿Cuál es la forma correcta de inyectar métodos al prototype?

Para que todas las instancias accedan a un método nuevo, debemos agregarlo al **prototype de la clase constructora**, no al de la instancia:

```javascript
Perro.prototype.segundoMetodo = function () {
  console.log("Es otro nuevo método");
};
```

Después de esta línea, cualquier instancia —incluyendo las que ya existían— puede llamar a `segundoMetodo`. Al ejecutar `perro1.segundoMetodo()`, el mensaje se imprime correctamente.

En resumen:

- Agregar métodos a una **instancia** los limita a esa instancia.
- Agregar métodos al **prototype de la clase** los comparte con todas las instancias.
- Las instancias **no tienen prototype**; solo las clases y funciones constructoras lo tienen.

### ¿Cómo funciona la cadena de prototipos?

Cuando llamamos `perro1.segundoMetodo()`, JavaScript sigue un proceso de búsqueda llamado **cadena de prototipos** (prototype chain):

1. Pregunta a la instancia `perro1`: "¿Tienes este método?" — responde que no.
2. Sube al prototype de la clase `Perro`: "¿Lo tienes tú?" — lo encuentra ahí.
3. Devuelve el método y lo ejecuta.

Si tampoco estuviera en `Perro`, la búsqueda continuaría hacia la clase de la que extiende. En este caso, `Perro` extiende de `Animal`, así que subiría a `Animal.prototype`. Si aún no lo encuentra, llegaría al objeto global `Object`, que es la raíz de todos los objetos en JavaScript. Más allá de `Object` solo hay `null`, y la búsqueda termina.

### ¿Cómo visualizar la cadena de prototipos completa?

Para recorrer toda la cadena se puede usar `Object.getPrototypeOf()` en un bucle:

```javascript
let prototipoActual = Object.getPrototypeOf(perro1);
while (prototipoActual) {
  console.log(prototipoActual);
  prototipoActual = Object.getPrototypeOf(prototipoActual);
}
```

El resultado muestra tres niveles:

- **Primer nivel:** el prototype de `Perro`, con sus métodos compartidos.
- **Segundo nivel:** el prototype de `Animal`, la clase padre de la que extiende `Perro`.
- **Tercer nivel:** `Object`, el objeto global del cual derivan todos los objetos en JavaScript.

Después de `Object` se obtiene `null`, indicando que no hay más eslabones en la cadena.

Esta interconexión entre objetos es lo que permite la herencia en JavaScript: las instancias acceden a métodos que no definen directamente, pero que heredan a través de la cadena de prototipos de sus clases padre. Comprender este mecanismo te ayuda a extender funcionalidad de forma segura y a evitar el error común de intentar modificar el prototype de una instancia.

---

## Uso de this en clases y funciones constructoras

Comprender cómo funciona `this` dentro de una clase es fundamental para trabajar con programación orientada a objetos en JavaScript. Esta palabra reservada permite que cada instancia creada a partir de una clase tenga sus propias propiedades y métodos, haciendo posible construir múltiples objetos con valores distintos a partir de un mismo molde.

```javascript
/*
this --- class

this --- objeto -- class
*/

class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
}

const persona1 = new Persona("Alice", 25);

console.log(persona1);

persona1.nuevoMetodo = function () {
  console.log(`Mi nombre es ${this.nombre}`);
};
```

### ¿Qué significa la palabra reservada this?

`this` es una palabra reservada que hace referencia al **objeto mismo** o a la **clase que se está construyendo**. Cuando trabajamos con clases, estas funcionan como un molde para crear diferentes instancias que se convierten en objetos. La función de `this` es conectar los parámetros que recibe el constructor con las propiedades que tendrá cada objeto creado.

Dentro del método constructor, que es el método especial que vive dentro de la clase, `this` permite que los valores inyectados al momento de crear una instancia queden almacenados como propiedades del objeto resultante.

### ¿Cómo se usa this dentro de una clase?

El ejemplo práctico parte de crear una clase llamada `Persona` con un constructor que recibe dos parámetros: `nombre` y `edad`.

```javascript
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
}
```

- `this.nombre = nombre` asigna el valor recibido como parámetro a la propiedad `nombre` del objeto.
- `this.edad = edad` hace lo mismo con la propiedad `edad`.

La traducción directa sería: "el nombre de nuestro objeto persona va a ser el valor que se coloque en la instancia".

### ¿Cómo se crea una instancia con new?

Para generar un objeto a partir de la clase se utiliza la palabra reservada `new`, que toma los valores proporcionados y los inyecta en los parámetros del constructor.

```javascript
const persona1 = new Persona("Alice", 25);
console.log(persona1);
```

Al imprimir `persona1`, el resultado muestra un objeto con las propiedades `nombre` y `edad` ya asignadas. La palabra `new` es la que activa el constructor y permite que `this` haga su trabajo de vincular cada valor con su propiedad correspondiente.

### ¿Cómo funciona this en métodos de una instancia?

También es posible agregar un método directamente a una instancia específica y dentro de ese método utilizar `this` para acceder a las propiedades del objeto.

```javascript
persona1.nuevoMetodo = function () {
  console.log(`Mi nombre es ${this.nombre}`);
};

persona1.nuevoMetodo();
```

El resultado impreso es: `"Mi nombre es Alice"`.

Aquí `this` hace referencia a la instancia `persona1`, que ya tiene asignado el nombre `"Alice"`. Este comportamiento demuestra que `this` **no es estático**: siempre apunta al objeto sobre el cual se está ejecutando el código en ese momento.

### ¿Por qué es importante dominar this en JavaScript?

Sin `this`, no habría forma de que cada instancia conserve sus propios valores. Es el mecanismo que permite que una clase funcione como molde reutilizable, generando objetos únicos con propiedades independientes. Cada vez que se trabaja con clases o funciones constructoras, `this` es la pieza que conecta la definición abstracta del molde con los datos concretos de cada objeto.

---

## Validación de usuarios en una red social

> Para mí esta es como mi clase favorita de todo lo que estuve viendo de JavaScript en esta ocasión. Porque se ve un código que, aunque sencillo, ya tiene una lógica real de aplicación: un sistema de login simulado, con base de datos de usuarios, validación de credenciales y un timeline que se muestra solo si el usuario existe. Me parece bastante bonito porque fácilmente nos podemos hacer un sistema de login simulado en GitHub Pages y tal vez hacer proyectos que simulen backend inicialmente. Tal vez en algún momento lo puedo hacer si me encuentro aburrido, pero la idea de tener algo funcional con solo JavaScript del lado del cliente ya es bastante motivadora.

Construir una red social desde cero puede parecer una tarea complicada, pero con la guía correcta puedes lograr grandes avances. Hoy nos centraremos en un reto propuesto: crear un algoritmo que permita desarrollar una red social básica. Aquí exploraremos los pasos necesarios para lograr este objetivo, desde la autenticación de usuario hasta la validación de contraseñas y el manejo de datos para presentar un "timeline".

```javascript
/*
Requerimientos del reto:

1. El usuario debe poder ingresar su usuario y contraseña
2. El sistema debe ser capaz de validar si el usuario y contraseña ingresados por el usuario existen en la base de datos
3. Si el usuario y contraseña son correctos, el sistema debe mostrar un mensaje de bienvenida y mostrar el timeline del usuario.
4. Si el usuario y contraseña son incorrectos, el sistema debe mostrar un mensaje de error y no mostrar ningún timeline.

*/

const usersDatabase = [
  {
    username: "andres",
    password: "123",
  },
  {
    username: "caro",
    password: "456",
  },
  {
    username: "mariana",
    password: "789",
  },
];

const usersTimeline = [
  {
    username: "Estefany",
    timeline: "Me encanta Javascript!",
  },
  {
    username: "Oscar",
    timeline: "Bebeloper es lo mejor!",
  },
  {
    username: "Mariana",
    timeline: "A mi me gusta más el café que el té",
  },
  {
    username: "Andres",
    timeline: "Yo hoy no quiero trabajar",
  },
];

const username = prompt("¿Cuál es tu usuario?");
const password = prompt("¿Cuál es tu contraseña?");

function usuarioExistente(username, password) {
  for (let i = 0; i < usersDatabase.length; i++) {
    if (
      usersDatabase[i].username === username &&
      usersDatabase[i].password === password
    ) {
      return true;
    }
  }
  return false;
}

function signIn(username, password) {
  if (usuarioExistente(username, password)) {
    alert(`Bienvenido a tu cuenta ${username}`);
    console.log(usersTimeline);
  } else {
    alert("Uuups, usuario o contraseña incorrectos!");
  }
}

signIn(username, password);
```

### ¿Cómo autenticar a un usuario mediante usuario y contraseña?

Primero, debemos permitir que el usuario ingrese sus credenciales. Lo haremos capturando el nombre de usuario y la contraseña a través de la consola utilizando `prompt`. Luego, guardaremos estos valores en variables que posteriormente usaremos para comprobar la autenticidad del usuario en nuestra base de datos.

```javascript
const username = prompt("¿Cuál es tu usuario?");
const password = prompt("¿Cuál es tu contraseña?");
```

### ¿Cómo validar las credenciales del usuario ingresado con la base de datos?

Seguidamente, el sistema debe verificar si el usuario y contraseña ingresados existen en una base de datos. Para ello, simulamos nuestra base de datos como un **array de objetos**. Creamos una función que recorra este array y compare las credenciales ingresadas por el usuario.

```javascript
function usuarioExistente(username, password) {
  for (let i = 0; i < usersDatabase.length; i++) {
    if (
      usersDatabase[i].username === username &&
      usersDatabase[i].password === password
    ) {
      return true;
    }
  }
  return false;
}
```

La función `usuarioExistente` utiliza un bucle que itera sobre cada objeto de nuestro `usersDatabase`, y verifica si la información se corresponde con el input del usuario.

### ¿Qué hacer tras la validación de credenciales?

Si el usuario y la contraseña coinciden con los registros de la base de datos, el sistema debe mostrar un mensaje de bienvenida y el "timeline" del usuario, similar al concepto de redes sociales como Twitter o Facebook. Si no coinciden, se muestra un mensaje de error y se gestiona el acceso denegado.

```javascript
function signIn(username, password) {
  if (usuarioExistente(username, password)) {
    alert(`Bienvenido a tu cuenta ${username}`);
    console.log(usersTimeline);
  } else {
    alert("Uuups, usuario o contraseña incorrectos!");
  }
}

signIn(username, password);
```

Por lo tanto, el acceso seguro a los datos es crítico, y es importante tener en cuenta que este ejemplo es una simplificación, ideal para entender los conceptos básicos de autenticación. Pero en un desarrollo en producción sería necesario implementar protocolos de seguridad más avanzados.

### Recomendaciones para continuar aprendiendo

A medida que avances en la construcción de tu propia red social, considera aprender más sobre:

- **Cifrado de contraseñas:** proteger los datos sensibles del usuario.
- **Manipulación de DOM:** para mejorar la interfaz de usuario.
- **Programación orientada a objetos:** estructura de código escalable y eficiente.
- **Bases de datos NoSQL vs SQL:** distinguir entre diferentes tipos de bases de datos para adaptarse a las necesidades de almacenamiento.

Este reto es solo el comienzo. La práctica y la curiosidad te ayudarán a continuar desarrollando tus habilidades de programación.

---

## Cómo el return false dentro del for rompe tu login

Construir un sistema de inicio de sesión en JavaScript implica algo más que validar credenciales: requiere que esa validación se conecte con una experiencia clara para el usuario. Aquí vamos a ver cómo armar la función `signIn` que evalúa si un usuario existe en la base de datos, muestra su timeline y maneja errores cuando los datos no coinciden. Pero también vamos a revisar un error muy común que rompe la validación: el `return false` dentro del `for`.

### Cómo conectar la validación con la función signIn

La primera función ya devuelve `true` o `false` según si el usuario existe. Ahora necesitas que esa respuesta active el flujo correcto sin que tengas que llamar manualmente la validación cada vez.

La idea es sencilla: dentro de `signIn` colocas un `if` que invoque la función validadora. Si retorna `true`, el sistema saluda al usuario por su nombre y muestra su timeline. Si retorna `false`, aparece un mensaje de error y no se expone ninguna información.

**¿Qué hace la función signIn en este proyecto?** Recibe el `username` y `password` desde los prompts, llama a la validación y, según el resultado, muestra un `alert` de bienvenida con el `usersTimeline` o un mensaje de credenciales incorrectas.

### Cómo estructurar el if y el else dentro de signIn

La función recibe dos parámetros: el nombre de usuario y la contraseña capturados previamente. Dentro del `if`, mandas a llamar la función de validación pasándole esos mismos parámetros.

- Si el resultado es `true`, ejecutas un `alert` personalizado del tipo `Bienvenido a tu cuenta` concatenado con el `username`.
- También imprimes con `console.log` el `usersTimeline` para visualizar el contenido.
- Si el resultado es `false`, lanzas un `alert` con el mensaje `Uuups, usuario o contraseña incorrectos`, sin variables asociadas.

Este diseño respeta la regla del flujo: mostrar bienvenida y timeline cuando hay coincidencia, o cortar el acceso cuando no la hay.

### Por qué el for rompía la validación de usuarios

Al probar el código aparece un comportamiento extraño: aunque escribas un usuario y contraseña correctos como `caro` con `456`, el sistema responde que las credenciales son incorrectas. El problema no está en `signIn`, está en cómo se construyó el ciclo `for` de la validación.

Cuando el `for` recorre el array de usuarios y el primer elemento no coincide, un `else` que devuelva `false` de inmediato interrumpe el bucle antes de revisar los demás registros. Solo el primer usuario del array tendría oportunidad real de validarse.

**¿Por qué un return false dentro del for rompe la validación?** Porque el `return` termina la función en la primera iteración. El bucle nunca llega al segundo o tercer usuario, así que cualquier credencial que no sea la del primer elemento siempre falla.

### Cómo corregir el bucle for para validar todo el array

La solución es sacar el `return false` del interior del `for`. Así el ciclo puede recorrer cada usuario sin interrumpirse cuando no hay coincidencia.

- Dentro del `for`, mantén solo la condición que devuelve `true` cuando `username` y `password` hacen match.
- Elimina el `else` que retornaba `false` dentro del bucle.
- Coloca el `return false` **fuera del for**, después de que termine de iterar todo el array.

Con este ajuste, el ciclo evalúa el primer usuario; si no coincide, pasa al segundo; si tampoco, al tercero. Solo cuando ningún registro coincide, la función entrega `false`. Si en algún punto hay match, devuelve `true` y rompe el ciclo de forma correcta.

### Qué pasa al probar el flujo completo de inicio de sesión

Después del cambio, al guardar y ejecutar con `caro` y `456`, el sistema responde con `Bienvenido a tu cuenta caro` y el `console.log` imprime el `usersTimeline` esperado. Si las credenciales son inválidas, el `alert` muestra el mensaje de error sin exponer datos.

Este tipo de detalles, como mover una sentencia fuera de un bucle, son los que marcan la diferencia entre un código que parece funcionar y uno que realmente cumple su propósito. La lógica del `for` con `return` es uno de los errores más comunes cuando recorres arreglos buscando coincidencias.

### Qué bases de JavaScript ya tienes con este proyecto

Con esta práctica integraste varios conceptos clave del lenguaje:

- Uso de `function` con parámetros para encapsular lógica reutilizable.
- Manejo de `prompt` y `alert` para interactuar con el usuario.
- Recorrido de arreglos con `for` y validación condicional con `if/else`.
- Retornos booleanos `true` y `false` para controlar flujos.
- Concatenación de variables dentro de mensajes personalizados.

El siguiente paso natural es darle dinamismo al timeline: en lugar de imprimir el arreglo completo, podrías recorrerlo e imprimir frases como `Estefany escribió esto` u `Oscar escribió esto`. Ese reto extra te ayuda a consolidar la lógica de iteración aplicada a la presentación de datos.

---

## Cierre

Con esto cerramos el quinto documento de la serie de Fundamentos de JavaScript. La programación orientada a objetos es uno de esos temas que cambian la forma en que piensas el código: ya no se trata solo de funciones y arrays sueltos, sino de entidades con propiedades y comportamientos que interactúan entre sí. Vimos objetos, funciones constructoras, el famoso `prototype`, clases con la sintaxis moderna, herencia con `extends` y `super`, el comportamiento de `this`, y cerramos con un ejercicio de validación de usuarios que ya tiene sabor a aplicación real.

Lo que viene después es **asincronía** en JavaScript, que se apoya mucho en todo lo que hemos visto: las funciones como callbacks, los métodos de arrays, y por supuesto los objetos y clases que acabamos de aprender. Así que este documento no es un fin, es la base para lo que sigue.

Puedes seguir la bitácora completa del proyecto aquí: [https://santiagoencodigo.github.io/bitacora/](https://santiagoencodigo.github.io/bitacora/)

Y ver el proyecto de JavaScript en vivo aquí: [https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html](https://santiagoencodigo.github.io/bitacora/projects/14-fundamentos-js/index.html)

O, si prefieres, [volver al inicio de este documento](#05-poomd).
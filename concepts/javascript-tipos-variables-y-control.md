---
area: computacion-y-software
subarea: programacion-y-web
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - JavaScript
  - Node.js
  - tipado dinámico
  - coerción de tipos
  - plantilla de texto
  - plantilla de string
  - igualdad estricta
  - bucle while
prerequisites:
  - "[[arquitectura-von-neumann-arm-y-traductores]]"
  - "[[shell-unix-redireccion-y-pipelines]]"
updated: 2026-12-30
---

# JavaScript: Tipos Básicos, Variables, Funciones y Control

En [[arquitectura-von-neumann-arm-y-traductores]] vimos que un **intérprete** lee texto y ejecuta paso a paso las órdenes equivalentes en el procesador. Para lanzar esos programas se usa la consola textual de sistemas tipo UNIX explicada en [[shell-unix-redireccion-y-pipelines]]. Esta nota presenta las piezas mínimas de **JavaScript** (ejecutado con **Node.js**): datos, variables, funciones, decisiones y repeticiones. Con ellas podrás escribir lógica básica y entender después las páginas web.

## Intuición e Invariante

Un programa en JavaScript es una lista de órdenes que el intérprete ejecuta en orden mientras actualiza un conjunto de variables con nombre. Las funciones empaquetan tareas reutilizables. Los condicionales eligen caminos y los bucles repiten acciones.

Imagina una receta con pizarras imantadas en la pared. Cada imán lleva una etiqueta (la variable) y guarda un dato: un número, una frase o un cartel de verdadero/falso. Puedes borrar un número y escribir una palabra en el mismo imán. El conjunto de etiquetas y sus valores en un instante es el **estado del programa**.

Para tareas repetidas —como calcular una potencia de dos— creas un bloque con nombre (una **función**) y le pasas los ingredientes. Para elegir camino usas una pregunta de sí o no (`if/else`). Para repetir pasos hasta cumplir una meta usas un bucle (`while`).

> [!important] Invariante central
> JavaScript asocia el tipo de dato al **valor**, no a la variable. El intérprete aplica reglas fijas de escritura y de orden de operaciones. Si mezclas texto y números, convierte tipos automáticamente.

## Formalismo Canónico

JavaScript (definido por la norma **ECMA-262**) nació en 1995 para hacer interactivas las páginas web. **Node.js** (2009) lleva ese mismo intérprete a la consola UNIX (*shell*) para ejecutar programas fuera del navegador.

### 1. Ejecución con Node.js: interactivo frente a fichero

Desde la *shell* UNIX, el comando `node` admite dos modos:

- **Modo interactivo:** escribir `node` sin argumentos (datos extra tras el comando) abre un indicador `>`. Evalúa cada línea al pulsar Enter. Una línea vacía devuelve `undefined` (valor indefinido), `Ctrl+C` recupera una entrada errónea y `.exit` sale a la *shell*.
- **Modo comando (guion o *script*):** `node programa.js` ejecuta de una vez todas las órdenes de un fichero `.js` de texto plano. `console.log(expr)` muestra en pantalla el resultado de cualquier expresión `expr`.

### 2. Tipos primitivos básicos

Un **literal** es un valor escrito tal cual en el código (como `32` o `"hola"`). Los **operadores** (`+`, `-`, `*`, `/`, `%` para el resto de la división) combinan valores en **expresiones** que producen un nuevo valor. Aquí tratamos cuatro tipos básicos:

| Tipo | Qué representa | Ejemplos literales |
|---|---|---|
| `number` | Números reales aproximados en 64 bits (ceros y unos) según la norma **IEEE 754** de coma flotante | `32`, `32.11`, `3.2e1`, `0xFF`, `0o567`, `0b00110101` |
| `string` | Cadenas de texto delimitadas por `'...'`, `"..."` o acento grave `` `...` `` | `"hola"`, `'Eva'`, `` `4*8 son ${4*8}` `` |
| `boolean` | Valores lógicos de verdad | `true`, `false` |
| `undefined` | Ausencia de valor asignado | `undefined` |

- **Detalles de `number`:** el punto separa decimales. Los prefijos permiten escribir en hexadecimal (`0xA` = `10`), octal (`0o567` = `375`) y binario (`0b10000` = `16`), además de notación científica (`3.2e-2` = `0.032`). El intérprete siempre muestra los resultados en decimal.
- **Valores especiales y límites de `number`:** `Infinity` aparece al dividir por cero (`10 / 0`) o al superar el máximo representable (`Number.MAX_VALUE`, $\approx 1.798 \times 10^{308}$). `-Infinity` es su opuesto. `NaN` (*Not a Number*) marca un resultado no numérico (`0 / 0`, `Math.sqrt(-2)` o `+"xx"`). El mayor entero exacto consecutivo es `9007199254740991` ($2^{53} - 1$); por encima se pierden unidades al redondear.
- **Detalles de `string`:** `'...'` y `"..."` admiten una sola línea. Las **plantillas de texto** (`` `...` ``) permiten varias líneas e insertan expresiones con `${expr}`. Los **escapes** con barra invertida representan caracteres especiales: `\n` (salto de línea), `\t` (tabulador), `\"`, `\'`, `\\`, `\xXX` (código **ISO-8859-1** occidental en base 16) y `\uXXXX` (código **Unicode** universal en base 16).

### 3. Propiedades y métodos útiles integrados

El punto (`.`) accede a un dato (**propiedad**) o a una acción (**método**) asociada a un valor o paquete (**módulo**):

- **En `string`:** `.length` cuenta caracteres. Los índices empiezan en `0` (en `'ciudad'`, `c=0, i=1, u=2`, así que `'ciudad'[2]` da `'u'`). `.substring(inicio, fin)` recorta sin incluir `fin`. `.charCodeAt(i)` devuelve el número identificador Unicode (*punto de código*) del carácter `i`, y `String.fromCharCode(c)` hace lo inverso.
- **En `number`:** `.toString([base])` convierte a texto en la base opcional indicada (`(255).toString(16)` → `'ff'`). `.toFixed(n)` fija decimales, `.toPrecision(n)` fija cifras significativas y `.toExponential(n)` usa notación científica.
- **En el módulo `Math`:** constantes `Math.PI`, `Math.E` y `Math.SQRT2`. Incluye `pow` (potencia), `sqrt` (raíz cuadrada), `abs` (valor absoluto), `floor` (entero inferior), `ceil` (entero superior), `round` (entero más próximo), `min`, `max` y `random()` (entre `0` incluido y `1` excluido). Sus funciones trigonométricas (`sin`, `cos`, `tan`) usan **radianes** ($2\pi$ rad = $360^\circ$).

### 4. Sobrecarga del operador `+` y coerción automática

En JavaScript un mismo símbolo cambia de acción según qué valores tenga al lado (**sobrecarga**). El signo `+` cumple tres papeles:

1. **Unario numérico (prefijo, un operando a su derecha):** `+"13"` convierte el texto `"13"` en el número `13` (o `NaN` si falla).
2. **Suma aritmética (binario infijo, entre dos números):** `13 + 7` produce `20`.
3. **Concatenación de texto (binario infijo):** `"Hola " + "Pepe"` produce `"Hola Pepe"`.

Si el `+` binario mezcla un `string` y un `number`, convierte automáticamente el número a texto (*coerción*). Así, `"13" + 7` devuelve `"137"`.

### 5. Sentencias, variables y estado del programa

El **código fuente** contiene **sentencias** (órdenes terminadas en punto y coma `;`). Los **comentarios** (`//` en una línea o `/* ... */` en varias) solo documentan el código; el intérprete los ignora.

Una **variable** se crea con `let`, un nombre (**identificador**) y opcionalmente `= valorInicial`. Los identificadores empiezan por letra, `_` o `$` y admiten dígitos después. Distinguen mayúsculas de minúsculas (`miVar` ≠ `mivar`) y evitan palabras reservadas (`let`, `function`, `return`, `if`, `else`, `while`, `new`). Sin valor inicial, la variable vale `undefined`.

```js
let x = 15;                          // crea x con valor 15
let y;                               // crea y con valor undefined
x = x + 5;                           // evalúa la derecha (20) y la guarda en x
console.log(`${x} EUR = ${x * 1.13} USD`);
```

### 6. Funciones

**Definir** una función guarda un bloque de sentencias bajo un nombre. **Llamarla** ejecuta ese bloque con datos concretos. Recibe **parámetros** de entrada cuya existencia se limita a sus llaves `{...}` (su **ámbito**). Devuelve un valor con `return <expr>`, o `undefined` si termina sin `return`.

```js
function saludar(saludo, persona) {
    return `${saludo}, ${persona}.`;
}
let mensaje = saludar("Buenos días", "Ana"); // "Buenos días, Ana."
```

### 7. Booleanos, `if/else` y bucles `while`

Las comparaciones y operadores lógicos devuelven `true` o `false`:

- **Orden:** `<`, `<=`, `>`, `>=`.
- **Igualdad estricta:** `===` (igual valor y tipo) y `!==` (distinto valor o tipo), sin conversiones ocultas.
- **Lógicos:** negación `!` (`!true` → `false`), conjunción `&&` (`true && false` → `false`) y disyunción `||` (`true || false` → `true`).

En una condición, entre los tipos básicos tratados, solo siete valores se tratan como `false` (valores ***falsy***): `0`, `-0`, `''` (o `""`), `undefined`, `null` (ausencia *intencionada* de valor), `NaN` y `false`. En JavaScript moderno se añade `0n` (cero del tipo de enteros gigantes `BigInt`). Todo lo demás cuenta como `true`.

La sentencia `if / else if / else` evalúa condiciones en cascada y ejecuta solo el primer bloque verdadero:

```js
function saludoPorHora(hora) {
    if (hora < 12) {
        return "Buenos días";
    } else if (hora < 20) {
        return "Buenas tardes";
    } else {
        return "Buenas noches";
    }
}
```

El bucle `while` repite un bloque mientras la condición siga siendo `true`:

```mermaid
flowchart LR
    INIT["1. Iniciación<br/>valores iniciales antes del while"] --> COND{"2. Condición<br/>¿expresión === true?"}
    COND -->|"sí"| BODY["3. Bloque de acciones<br/>actualiza el estado"]
    BODY --> COND
    COND -->|"no"| END["Salida del bucle"]
```

Dos ejemplos clásicos muestran estas piezas juntas (un número primo es un entero mayor que 1 divisible solo por 1 y sí mismo):

```js
// Calcula 2^n para enteros n >= 0
function dosElevadoA(n) {
    let res = 1;                 // iniciación
    while (n > 0) {              // condición de permanencia
        res = res * 2;           // acción principal
        n = n - 1;               // avance hacia la terminación
    }
    return res;
}

// Comprueba si un entero x es primo
function esPrimo(x) {
    if (x < 2) {
        return false;            // 0, 1 y negativos no son primos
    }
    let i = 2;
    while (i < x) {
        if ((x % i) === 0) {     // % es el resto de la división
            return false;
        }
        i = i + 1;
    }
    return true;
}
```

En `dosElevadoA(4)`, el par `(res, n)` recorre `(1, 4) → (2, 3) → (4, 2) → (8, 1) → (16, 0)`. Allí `n > 0` es falso y la función devuelve `16`.

## Trampas, Supuestos y Compromisos

> [!warning] Fallos clásicos al empezar en JavaScript
> - **Orden izquierda a derecha en `+`:** el `+` binario tiene la misma prioridad para suma y concatenación. `"13" + 7` da `"137"`, pero `1 + 2 + "3"` evalúa `(1 + 2) = 3` y luego `3 + "3"`, devolviendo `"33"` (no `"123"`).
> - **Punto decimal pegado a un literal:** `10.toString(2)` da error porque el analizador léxico (etapa que lee caracteres para formar piezas) ve `10.` sin decimales. Usa paréntesis: `(10).toString(2)` devuelve `'1010'`.
> - **Asignar (`=`) frente a comparar (`===`):** escribir `if (x = 5)` cambia `x` a `5` (verdadero) en vez de compararlo. Usa siempre `===` y `!==` (evita `==`, que fuerza conversiones implícitas).
> - **Bucle infinito:** si olvidas modificar la variable de control dentro de `while` (como omitir `n = n - 1`), el programa nunca sale del bucle.

- **Caso borde en `esPrimo`:** sin `if (x < 2) return false;`, el bucle no se ejecuta para `1`, `0` o negativos. Entonces la función devuelve `true` por error.
- **Redondeo en coma flotante:** en IEEE 754 de 64 bits, `0.1 + 0.2` resulta `0.30000000000000004`. Además, los valores positivos menores que la mitad del mínimo representable ($2^{-1074} \approx 5 \times 10^{-324}$, es decir, $< 2.5 \times 10^{-324}$) colapsan a `0`.
- **Ángulos en radianes:** `Math.sin(90)` calcula el seno de 90 radianes. Para grados convierte primero con `grados * Math.PI / 180`.
- **`let` frente a `var` y `const`:** el código antiguo usa `var`, cuyo ámbito abarca toda la función y permite redeclaraciones silenciosas. En código moderno se prefiere `let`, o `const` para referencias que no cambian (inmutables).
- **Flexibilidad frente a seguridad de tipos:** no declarar tipos agiliza los prototipos rápidos. A cambio, errores como sumar un número a `undefined` (que produce `NaN`) solo aparecen al ejecutar el programa.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** elige JavaScript con Node.js por su instalación mínima y su papel central en la web. Prepara las nociones de estado y tipos antes de ver Unicode, IEEE 754 y programación de interfaces web.
- **Asignaturas de programación posteriores (Java o C):** introducen **tipado estático** (cada variable fija su tipo antes de compilar) y bucles como `for`. Detectan errores de tipo antes de ejecutar, a cambio de escribir más código al principio.

## Conceptos Relacionados

- [[arquitectura-von-neumann-arm-y-traductores]] — Explica cómo funciona por dentro el intérprete (léxico, sintáctico y ejecutor) que evalúa estas sentencias y las transforma en operaciones *hardware*.
- [[shell-unix-redireccion-y-pipelines]] — Describe el entorno de comandos UNIX desde el que se invoca `node` en modo interactivo o para ejecutar ficheros `.js`.
- [[algebra-de-boole]] — Formaliza las leyes algebraicas que gobiernan los operadores lógicos `!`, `&&` y `||` usados en condiciones y bucles.
- [[bases-de-numeracion-y-endianness]] — Explica las bases binaria, octal y hexadecimal usadas en literales (`0b`, `0o`, `0x`) y en el método `.toString(base)`.
- [[representacion-de-enteros-y-coma-flotante]] — Detalla el formato IEEE 754 de 64 bits que sustenta el tipo `number`, sus redondeos y los valores `NaN` e `Infinity`.
- [[codificacion-de-caracteres-ascii-y-unicode]] — Profundiza en Unicode, UTF-16 y las secuencias de escape `\xXX` y `\uXXXX` empleadas en cadenas de texto.
- [[html-css-xml-y-dom]] — Lleva JavaScript al navegador para leer y modificar páginas HTML mediante el árbol DOM y los eventos de usuario.
- [[patron-mvc-y-primitivas-crud]] — Aplica objetos, listas, funciones y bucles `while` para separar modelo, vista y controlador en una aplicación web.
- [[map-ftel]] — Conecta este nodo con el bloque de procesadores y programación básica dentro del mapa de Fundamentos de los Sistemas Telemáticos.

---
area: computacion-y-software
subarea: representacion-de-la-informacion
secondary_areas:
  - matematicas
sources: [ftel]
status: seed
aliases:
  - enteros con signo
  - complemento a 2
  - complemento a 1
  - signo y magnitud
  - desbordamiento
  - overflow
  - desplazamiento lógico
  - coma flotante
  - IEEE 754
  - NaN
prerequisites:
  - "[[bases-de-numeracion-y-endianness]]"
  - "[[algebra-de-boole]]"
updated: 2026-12-30
---

# Representación Binaria de Enteros y Coma Flotante (IEEE 754)

En [[bases-de-numeracion-y-endianness]] aprendimos a escribir cantidades positivas en binario y hexadecimal. Sin embargo, los ordenadores reales tienen un número fijo de bits por registro (pequeña celda de memoria interna del procesador, de 8, 32 o 64 bits). También necesitan guardar números negativos, valores diminutos y cifras enormes. Esta nota explica cómo se codifican los enteros, cómo se operan con lógica binaria de [[algebra-de-boole]] y cómo la norma **IEEE 754** aproxima números reales.

## Intuición e Invariante

Un ordenador guarda números con una cantidad fija de bits, así que solo distingue un conjunto finito de valores. Para incluir negativos y números con decimales de cualquier escala, reparte esos patrones mediante convenios binarios específicos.

Piensa en el cuentakilómetros mecánico de un coche antiguo con cuatro ruedas del 0 al 9. Solo cabe de `0000` a `9999`. Si estás en `9999` y avanzas uno, vuelve a `0000` (**desbordamiento**). Algo parecido ocurre en un procesador de 8 o 32 bits: al superar el límite máximo, el resultado da la vuelta y deja encendida una luz de aviso.

Para incluir números negativos sin añadir un restador distinto, conviene dar la vuelta al círculo del cuentakilómetros. Si `0000` es cero, dar un paso atrás te lleva a `9999`, que actúa como `-1`. Así restar 1 equivale a sumar el valor asociado a `-1` y descartar el dígito sobrante.

Los enteros dejan un espacio exacto de 1 entre valores vecinos, pero no sirven para medir el tamaño de un átomo ni la masa del Sol. La coma flotante resuelve eso guardando dos piezas separadas: las cifras útiles (**mantisa**) y cuántas posiciones mover la coma (**exponente**).

> [!important] Invariante central
> Con $n$ bits solo existen $2^n$ patrones posibles. Cualquier formato numérico de ancho fijo reparte esos patrones entre **rango** (distancia entre el mínimo y el máximo) y **precisión** (separación entre dos valores consecutivos), sin poder hacer ambos infinitos a la vez.

## Formalismo Canónico

En [[bases-de-numeracion-y-endianness]] vimos que un bit vale `0` o `1` y que el hexadecimal agrupa bits de cuatro en cuatro. Aquí distinguimos entre **precisión arbitraria** (reserva tantos bits como hagan falta, como los enteros de Python o `BigInt` en JavaScript). En contraste, la **precisión limitada** usa un ancho fijo $n$ en los registros físicos.

### 1. Enteros de ancho fijo: sin signo y con signo

En **coma fija** entera la coma binaria se supone justo a la derecha del bit menos significativo (el bit 0, situado más a la derecha). Para un ancho de $n$ bits existen cuatro convenios clásicos:

- **Sin signo:** solo enteros no negativos. Cada bit $b_i$ pesa $+2^i$.
- **Signo y magnitud:** el bit más significativo (el bit de mayor peso situado más a la izquierda, `MSB`, posición $n-1$) marca el signo (`0` positivo, `1` negativo). Los $n-1$ bits restantes guardan el valor absoluto.
- **Complemento a 1 (`C1`):** los negativos se forman invirtiendo cada bit del positivo (`0` ↔ `1`).
- **Complemento a 2 (`C2`, estándar actual):** el negativo se obtiene invirtiendo los bits del positivo y sumando `1`. El bit `MSB` tiene peso negativo $-2^{n-1}$ y los demás $+2^i$.

| Convenio ($n$ bits) | Rango exacto | Ejemplo $n = 8$ bits | Codificaciones del cero |
|---|---|---|:---:|
| **Sin signo** | $[0,\; 2^n - 1]$ | $[0,\; 255]$ | 1 (`00000000`) |
| **Signo y magnitud** | $[-(2^{n-1}-1),\; 2^{n-1}-1]$ | $[-127,\; +127]$ | 2 (`00000000`, `10000000`) |
| **Complemento a 1** | $[-(2^{n-1}-1),\; 2^{n-1}-1]$ | $[-127,\; +127]$ | 2 (`00000000`, `11111111`) |
| **Complemento a 2** | $[-2^{n-1},\; 2^{n-1}-1]$ | $[-128,\; +127]$ | 1 (`00000000`) |

> [!tip] Mini-ejemplo: obtener `-6` en 4 bits (complemento a 2)
> 1. Parte del valor positivo `+6` = `0110`.
> 2. Invierte todos los bits (complemento a 1): `1001`.
> 3. Suma `1`: `1001 + 0001 = 1010`.
> Comprobación por pesos: $-8 + 0 + 2 + 0 = -6$. Exacto.

### 2. Suma, resta y cuatro indicadores (*flags*) de estado

En binario básico se suma columna a columna sabiendo que $1 + 1 = 10_2$ (`0` y acarreo `1`). En complemento a 2, **restar equivale a sumar el opuesto**: $N_1 - N_2 = N_1 + (-N_2)$, descartando cualquier acarreo que salga del bit de signo.

Tras operar, la unidad aritmético-lógica del procesador actualiza cuatro **indicadores (*flags*)** de 1 bit:

- **`Z` (cero, *zero*):** vale `1` si todos los bits del resultado son `0`.
- **`N` (negativo, *negative*):** copia el bit más significativo del resultado.
- **`C` (acarreo, *carry*):** vale `1` si sale un acarreo del bit más significativo. Detecta desbordamiento en sumas **sin signo**.
- **`V` (desbordamiento, *overflow*):** vale `1` si dos operandos en complemento a 2 del **mismo signo** producen un resultado del **signo contrario**.

Ejemplos en $n = 4$ bits (sin signo: $[0, 15]$; complemento a 2: $[-8, +7]$):

| Operación binaria | Lectura sin signo | Lectura complemento a 2 | Resultado | `Z N C V` | ¿Error? |
|---|---|---|:---:|:---:|---|
| `1010 + 0011` | $10 + 3 = 13$ | $-6 + 3 = -3$ | `1101` | `0 1 0 0` | Válido en ambos |
| `1010 + 0110` | $10 + 6 = 16$ | $-6 + 6 = 0$ | `0000` | `1 0 1 0` | Desborda **sin signo** (`C=1`) |
| `1010 + 1011` | $10 + 11 = 21$ | $-6 + (-5) = -11$ | `0101` | `0 0 1 1` | Desborda en ambos (`C=1, V=1`) |
| `0110 + 0011` | $6 + 3 = 9$ | $+6 + (+3) = +9$ | `1001` | `0 1 0 1` | Desborda **en C2** (`V=1`) |

El mismo sumador físico sirve tanto para enteros sin signo como para complemento a 2. La única diferencia es qué indicador consulta el programa después: `C` para sin signo o `V` para complemento a 2.

### 3. Operaciones lógicas bit a bit y desplazamientos

Como recuerda [[algebra-de-boole]], las puertas lógicas operan sobre `0` y `1`. `AND` devuelve `1` solo si ambos bits valen `1`; `OR` si al menos uno vale `1`; `XOR` si son distintos; y `NOT` invierte el bit. Aplicadas en paralelo sobre cada posición de una **palabra** (grupo fijo de bits que maneja el procesador de una vez), permiten aislar bits con **máscaras**:

| `a` | `b` | `NOT(a)` | `AND` | `OR` | `XOR` (O exclusivo) | `NAND` | `NOR` |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 0 |

**Ejemplo de máscara:** un registro de 32 bits guarda los códigos **ASCII** (tabla estándar de números para cada carácter) de `'1234'`, es decir `0x31323334`. Para extraer `'4'` como entero `4`:
1. Aplica `AND` con la máscara `0x000000FF`. Pone a `0` los tres bytes altos y conserva `0x00000034` (`00110100`$_2$).
2. Resta `0x30` (código ASCII de `'0'`). Sumar su complemento a 2 (`11010000`$_2$) da `(1)00000100`, es decir, entero `4`.

Los **desplazamientos lógicos** mueven todos los bits una posición e introducen un `0` en el hueco libre (el bit expulsado pasa al indicador `C`):

- **Desplazamiento lógico a la izquierda (LSL):** mueve cada bit una posición a la izquierda e inserta `0` en el bit 0. Multiplica por 2 (`0x17` = `23` → `0x2E` = `46`).
- **Desplazamiento lógico a la derecha (LSR):** mueve cada bit una posición a la derecha e inserta `0` en el `MSB`. Divide entre 2 sin decimales en enteros sin signo (`0x17` = `23` → `0x0B` = `11`).

### 4. Coma flotante: norma IEEE 754

La norma **IEEE 754** representa un número real en notación científica binaria normalizada:

$$
N = (-1)^S \cdot (1,M)_2 \cdot 2^E
$$

Aquí $S$ es el **bit de signo** (`0` positivo, `1` negativo). $M$ guarda la parte fraccionaria (**mantisa**) sin el `1` entero inicial, que siempre va implícito y ahorra un bit. $E$ es el **exponente real**.

El exponente $E$ no se guarda en complemento a 2 sino desplazado (**exceso o sesgo**) dentro del campo **característica** $C$ de $e$ bits:

$$
E = C - (2^{e-1} - 1)
$$

Guardar $C$ como entero sin signo facilita comparar dos números positivos directamente como cadenas de bits.

![[assets/representacion-de-enteros-y-coma-flotante-ieee754.svg]]

| Parámetro | Precisión sencilla (`float`, 32 bits) | Precisión doble (`double`, 64 bits) |
|---|---|---|
| **Bit de signo ($S$)** | 1 bit (pos. 31) | 1 bit (pos. 63) |
| **Característica ($C$, ancho $e$)** | 8 bits (pos. 30–23), sesgo $127$ | 11 bits (pos. 62–52), sesgo $1\,023$ |
| **Mantisa fraccionaria ($M$)** | 23 bits (pos. 22–0) | 52 bits (pos. 51–0) |
| **Rango normalizado aproximado** | $\pm 1,18 \times 10^{-38}$ a $\pm 3,40 \times 10^{38}$ | $\pm 2,23 \times 10^{-308}$ a $\pm 1,80 \times 10^{308}$ |
| **Cifras decimales significativas** | ~7 dígitos | ~15–17 dígitos |

**Valores reservados en IEEE 754** (extremos del campo $C$):
- $C = 0$ y $M = 0$: cero con signo (`+0` o `-0`).
- $C = 0$ y $M \neq 0$: **números subnormales** (permiten acercarse gradualmente a cero sin bit `1` implícito).
- $C$ todo unos y $M = 0$: infinito (`+Infinity` o `-Infinity`, p. ej. `1 / 0` o `Math.pow(3, 8000)` en JavaScript).
- $C$ todo unos y $M \neq 0$: **`NaN`** (*Not a Number*), para resultados indefinidos como `0 / 0` o `Math.sqrt(-4)`.

**Ejemplo resuelto (decimal → IEEE 754 sencilla):** codificar $-1\,983,78125_{10}$:
1. Signo negativo: $S = 1$.
2. Conversión a binario (como en [[bases-de-numeracion-y-endianness]]): $1\,983 = \text{7BF}_{16} = 0111\,1011\,1111_2$ y $0,78125 = \text{C8}_{16} = 1100\,1000_2$.
3. Normalización: $11110111111,11001_2 = 1,111011111111001_2 \times 2^{10}$.
4. Exponente real $E = 10 \Rightarrow C = 10 + 127 = 137 = \text{89}_{16} = 10001001_2$.
5. Mantisa (23 bits tras el `1,` implícito): `11101111111100100000000`.
6. Agrupando bits: `1 10001001 11101111111100100000000` = **`0xC4F7F900`**.

**Ejemplo inverso:** decodificar `0x44FB8000` = `0100 0100 1111 1011 1000 0000 0000 0000`. Resulta $S = 0$, $C = 10001001_2 = 137 \Rightarrow E = 10$, y $1,M = 1,11110111_2$. Moviendo la coma 10 lugares se obtiene $11111011100_2 = 2\,012_{10}$.

### 5. El tipo `number` en JavaScript

En JavaScript todos los literales numéricos (decimales, `0xFF`, `0o567` o `0b00110101`) se convierten al mismo tipo interno: **IEEE 754 de doble precisión (64 bits)**. Los enteros consecutivos se representan exactamente solo hasta $\pm(2^{53} - 1) = \pm 9\,007\,199\,254\,740\,991$ (52 bits de mantisa + 1 implícito).

```js
0 / 0;               // NaN (operación indeterminada)
1 / 0;               // Infinity
(0xA).toString(2);   // '1010'
(10.75).toString(16);// 'a.c'
0.1 + 0.2;           // 0.30000000000000004 (redondeo en base 2)
```

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en aritmética binaria y coma flotante
> - **Confundir `C` (acarreo) con `V` (desbordamiento):** al sumar `-6 + 6 = 0` en 4 bits (`1010 + 0110 = 0000`), sale `C = 1`. Sin embargo, el resultado en complemento a 2 es exacto (`V = 0`). Nunca uses `C` para detectar desbordamiento con signo.
> - **Usar LSR para dividir enteros negativos:** el desplazamiento lógico introduce un `0` en el bit de signo y convierte un negativo en positivo. Para enteros en complemento a 2 hace falta un **desplazamiento aritmético a la derecha (ASR)**, que repite el bit de signo.
> - **Comparar flotantes con igualdad estricta (`===`):** como `0.1` y `0.2` son periódicos en binario, `0.1 + 0.2 === 0.3` da `false` en IEEE 754. Comprueba en su lugar `Math.abs(a - b) < epsilon` usando una tolerancia diminuta llamada *epsilon* (p. ej. `1e-9`, es decir $10^{-9}$).
> - **Pérdida de precisión en enteros gigantes:** en JavaScript `9007199254740992 === 9007199254740993` evalúa `true` porque superan los 53 bits de mantisa. Usa `BigInt` cuando requieras exactitud entera arbitraria.

- **Complemento a 2 frente a signo y magnitud:** el complemento a 2 tiene un rango asimétrico (`-128` a `+127` en 8 bits), por lo que negar `-128` desborda. A cambio, elimina el doble cero y unifica la suma y la resta en un único circuito.
- **No hay cancelación de redondeos:** la coma flotante no es estrictamente asociativa (`(a + b) + c` puede diferir de `a + (b + c)`). Además, sumar un número muy pequeño a uno muy grande descarta los bits pequeños al alinear sus exponentes.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** abarca precisión arbitraria frente a limitada y los convenios sin signo, signo-magnitud, complemento a 1 y complemento a 2. También estudia indicadores `Z/N/C/V`, máscaras lógicas, desplazamientos `LSL`/`LSR`, IEEE 754 y el tipo `number` de JavaScript.
- **Arquitectura de computadores y sistemas digitales:** construyen sumadores completos (circuitos que suman bits con acarreo), detectores de `V` y la unidad de coma flotante (`FPU`). También añaden el desplazamiento aritmético `ASR` y la rotación de bits.
- **Cálculo numérico y procesado digital de señal (DSP):** estudian cómo se propagan los errores de redondeo IEEE 754. También analizan cuándo volver a **coma fija** en chips integrados para ahorrar energía y espacio de silicio.

## Conceptos Relacionados

- [[bases-de-numeracion-y-endianness]] — Proporciona las conversiones dec/bin/hex y el orden de bytes necesarios para codificar cualquier dato numérico.
- [[algebra-de-boole]] — Formaliza las operaciones `AND`, `OR`, `NOT` (y su contraste con `XOR`) aplicadas bit a bit en máscaras lógicas.
- [[arquitectura-von-neumann-arm-y-traductores]] — Usa enteros de 32 bits en complemento a 2 y actualiza los indicadores `Z`, `N`, `C` y `V` en el registro `CPSR`.
- [[javascript-tipos-variables-y-control]] — Desarrolla el uso práctico del tipo `number`, el módulo `Math` y los valores especiales `NaN` e `Infinity`.
- [[map-ftel]] — Segundo nodo del bloque de representación binaria y multimedia dentro del mapa de Fundamentos de los Sistemas Telemáticos.

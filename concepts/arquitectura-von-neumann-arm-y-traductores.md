---
area: computacion-y-software
subarea: sistemas-operativos-y-arquitectura
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - máquina de von Neumann
  - arquitectura ARM
  - lenguaje máquina
  - ensamblador
  - compilador
  - intérprete
  - CPSR
  - contador de programa
prerequisites:
  - "[[sistemas-informaticos-so-y-entornos]]"
updated: 2026-12-30
---

# Arquitectura von Neumann, Procesador ARM y Traductores

En [[sistemas-informaticos-so-y-entornos]] vimos que un ordenador une piezas físicas (*hardware*) y programas (*software*) gobernados por un sistema operativo (programa maestro que reparte recursos). Queda una pregunta clave: ¿cómo ejecuta el chip una orden escrita por una persona? Esta nota abre la caja negra del procesador usando **ARM**, un diseño de chip que trabaja en bloques de 32 ceros y unos (*bits*). También explica cómo los traductores unen lenguajes cómodos como [[javascript-tipos-variables-y-control]] con el binario del silicio.

## Intuición e Invariante

En la arquitectura de von Neumann, las instrucciones y los datos conviven en la misma memoria principal. El procesador los lee por un canal compartido (bus), interpreta su código binario y ejecuta cada operación.

Imagina una oficina con un único archivador de cajones numerados. Algunos cajones guardan recetas de trabajo (instrucciones) y otros guardan datos numéricos. El empleado tiene dieciséis bandejas rápidas (registros) y un índice que apunta al siguiente cajón.

En cada paso saca una receta y avanza el índice al siguiente cajón. Después calcula el resultado en una calculadora interna y actualiza cuatro luces de aviso: cero, negativo, acarreo (lo que se lleva a la siguiente columna) y desbordamiento (el resultado no cabe).

Las personas no memorizan órdenes escritas con treinta y dos ceros y unos. Por eso usamos programas traductores. El ensamblador cambia nombres cortos por binario uno a uno; el compilador traduce todo antes de arrancar y el intérprete lee y ejecuta línea a línea.

> [!important] Invariante central
> El *hardware* solo ejecuta **lenguaje máquina** (patrones fijos de ceros y unos). Todo lenguaje cercano al humano (de nivel superior), como C o JavaScript, acaba traducido a esas secuencias binarias.

## Formalismo Canónico

En [[sistemas-informaticos-so-y-entornos]] presentamos la CPU (cerebro que calcula) y la RAM (memoria rápida volátil) como bloques separados. Ahora bajamos al interior de esa CPU con el modelo de **von Neumann** (1945). Como ejemplo concreto usamos el procesador **ARM** (*Advanced RISC Machines*), un chip de instrucciones simples y tamaño fijo (*RISC*, *Reduced Instruction Set Computer*) muy común en móviles y Raspberry Pi.

### 1. La máquina de von Neumann y el bus del sistema

Un sistema basado en ARM reúne cuatro bloques unidos por un **bus del sistema** (líneas eléctricas compartidas):

- **Unidad Central de Proceso (UCP o CPU):** ejecuta instrucciones y coordina el sistema.
- **Memoria Principal (MP):** lista de celdas de 1 byte (8 bits; cada bit vale `0` o `1`). Guarda programas y datos juntos. Con direcciones de 32 bits abarca $2^{32} = 4\,294\,967\,296$ bytes (4 GiB, *gibibytes* de $2^{30}$ bytes).
- **Bus del sistema:** reúne tres canales. El de **direcciones** (32 bits) elige la celda; el de **datos** (32 bits) lleva instrucciones y operandos (valores operados), y el de **control** coordina lecturas y escrituras.
- **Periféricos:** pantallas, teclados, discos y redes conectados mediante controladores.

ARM maneja instrucciones y muchos datos en **palabras** (*words*) de 4 bytes (32 bits). Al guardarlas en memoria aplica el orden ***little-endian***: el byte de menor peso (el de la derecha del número) ocupa la dirección más baja.

### 2. Estructura interna del procesador ARM (32 bits)

Dentro de la UCP simplificada colaboran seis elementos funcionales:

| Componente | Función principal |
|---|---|
| **Memoria Local (ML)** | Banco de 16 **registros** (celdas ultrarrápidas dentro del chip) de 32 bits (`R0` a `R15`). `R13` (`SP`) apunta a la pila de llamadas (*stack*, zona de memoria temporal), `R14` (`LR`) guarda la dirección de retorno de una función y `R15` (`CP` o `PC`, *Program Counter*) es el **Contador de Programa**. |
| **Contador de Programa (`CP`)** | Guarda la dirección de la siguiente instrucción. Al arrancar o reiniciarse vale `0`. |
| **Registro de Instrucción (`RI`)** | Retiene la instrucción de 32 bits que se ejecuta en ese ciclo. |
| **Unidad de Control (`UC`)** | Lee `RI` y envía órdenes eléctricas internas para ejecutar la instrucción. |
| **Unidad Aritmético-Lógica (`UAL`)** | Ejecuta sumas, restas, multiplicaciones y operaciones lógicas en cada posición (AND, OR, NOT bit a bit). |
| **Registro de Estado (`CPSR`)** | *Current Program Status Register*. Guarda cuatro indicadores (*flags*) de 1 bit del último resultado: `Z` (cero), `N` (negativo), `C` (acarreo) y `V` (desbordamiento). |

Cada instrucción ARM ocupa 1 palabra exacta (4 bytes). Por ello las instrucciones empiezan en direcciones múltiplos de 4, como `0x1000`, `0x1004` y `0x1008`. El prefijo `0x` marca notación **hexadecimal** (base 16 con dígitos `0–9` y `A=10` hasta `F=15`). Cada dígito hexadecimal equivale exactamente a 4 bits.

```mermaid
flowchart LR
    F["1. Búsqueda (Fetch)<br/>Carga en RI la palabra<br/>en la dirección CP"] --> I["2. Actualización<br/>CP = CP + 4<br/>(siguiente instrucción)"]
    I --> D["3. Decodificación y ejecución<br/>La UC lee RI y ordena<br/>operar en UAL, ML o MP"]
    D --> F
```

### 3. Lenguaje máquina, ensamblador y directivas

- **Lenguaje máquina:** instrucciones binarias que la UCP ejecuta directamente. Por ejemplo, `11100000100000010000000000000010` (`0xE0810002`) suma `R1` y `R2` y guarda el resultado en `R0`.
- **Lenguaje ensamblador (*assembly language*):** texto simbólico equivalente uno a uno al binario. La orden anterior se escribe `add r0, r1, r2`.
- **Programa ensamblador (*assembler*):** traductor de ensamblador a lenguaje máquina.
- **Directivas:** órdenes para el ensamblador que **no** generan instrucciones máquina. Por ejemplo, `.equ` define una constante y `.end` marca el final del archivo.

El siguiente programa en sintaxis GNU Assembler (**GAS**) calcula `3 + 4`. Usa enteros de 32 bits en **complemento a 2** (convenio estándar con signo, donde los negativos se obtienen invirtiendo los bits del positivo y sumando 1). El prefijo `#` marca una constante numérica (*inmediato*).

```arm
@ Comentario monolínea en GAS (en ARMASM/ARMSim# se usa ;)
/* Comentario multilínea */
.equ num3, 3        @ directiva: define la constante num3 = 3
.equ num4, 4        @ directiva: define la constante num4 = 4

mov r1, #num3       @ 0xE3A01003 -> carga 3 en R1
mov r2, #num4       @ 0xE3A02004 -> carga 4 en R2
add r0, r1, r2      @ 0xE0810002 -> R0 = R1 + R2 = 7
.end                @ directiva: fin del programa
```

### 4. Formato binario de instrucciones ARM (32 bits)

En las instrucciones de procesamiento de datos (`ARM7TDMI`), los 32 bits se reparten en campos fijos:

![[assets/arquitectura-von-neumann-arm-y-traductores-formato-arm.svg]]

- **`cond` (bits 31–28, 4 bits):** condición de ejecución. `1110` (`0xE`) indica *siempre* (incondicional).
- **`cl.` (bits 27–26, 2 bits):** clase de instrucción. `00` corresponde a procesamiento de datos (aritmética, lógica y movimientos).
- **`I` (bit 25, 1 bit):** vale `1` si el segundo operando es inmediato (`mov r2, #4`) y `0` si procede de un registro (`add r0, r1, r2`).
- **`opcode` o `Cop` (bits 24–21, 4 bits):** operación (`1101` = `MOV`, `0100` = `ADD`). Cuatro bits permiten $2^4 = 16$ operaciones.
- **`S` (bit 20, 1 bit):** si vale `1`, actualiza `Z`, `N`, `C` y `V` en `CPSR`. En ensamblador se activa añadiendo el sufijo `s`, como en `subs`.
- **`Rn` (bits 19–16, 4 bits):** primer registro operando (`0000` en `MOV`, porque no se usa).
- **`Rd` (bits 15–12, 4 bits):** registro destino (`0010`₂ = `2`, es decir `R2` en `mov`; `0000`₂ = `0`, `R0` en `add`).
- **`operand2` (bits 11–0, 12 bits):** segundo operando. Si `I = 0`, los 4 bits más a la derecha (posiciones 3–0) nombran `Rm` (`0010`₂ = `R2`), y los bits 11–4 quedan a `0` cuando no hay desplazamiento. Si `I = 1`, guarda el inmediato codificado.

Como hay 16 registros, cada campo de registro necesita $\log_2 16 = 4$ bits. Para $R$ registros distintos hacen falta $\lceil \log_2 R \rceil$ bits (el logaritmo en base 2 redondeado hacia arriba). Así, 8 registros requieren 3 bits; 12 o 16 requieren 4 bits, y 32 requieren 5 bits.

> [!tip] Lectura en palabras llanas de `0xE3A02004`
> Cada dígito hexadecimal se expande a 4 bits: `1110 0011 1010 0000 0010 0000 0000 0100`.
> Eso se lee como: `cond = 1110` (siempre), `I = 1` (inmediato), `opcode = 1101` (`MOV`) y `S = 0` (no cambia *flags*).
> Finalmente `Rn = 0000`, `Rd = 0010` (`R2`) y `operand2 = 000000000100` (`4`).

### 5. Programas traductores: compiladores frente a intérpretes

Los **lenguajes de alto nivel** (como C o JavaScript) ocultan registros y direcciones concretas. Un **programa traductor** (*language processor*) permite ejecutar el mismo código fuente en distintos chips:

| Categoría | Cómo se procesa | Ejemplos |
|---|---|---|
| **De máquina** | Ejecutado directamente por la UCP | Binario ARM, binario **x86** (chips de PC) |
| **Ensamblador** | Traducción 1:1 con programa ensamblador | GAS (ARM), MASM (ensamblador de Microsoft para x86) |
| **Compilados** | Traducidos antes de ejecutar a binario o código intermedio (*bytecode* para máquina virtual) | C, C++, Java |
| **Interpretados** | Analizados y ejecutados sentencia a sentencia | JavaScript, Python, Ruby, `bash` (consola UNIX) |
| **Marcas / estilo / datos** | Describen estructura, aspecto o datos, no algoritmos | HTML, XML, CSS, JSON |

- **Compilación:** traduce el **programa fuente** (`factorial.c`) a un **programa objeto** en lenguaje máquina (`factorial.o`). El siguiente código C calcula el factorial de $n$ ($n! = 1 \cdot 2 \cdots n$):

```c
int factorial(int n) {
    int fact = 1;
    while (n != 0) {
        fact = fact * n;
        n = n - 1;
    }
    return fact;
}
```

El compilador genera ensamblador distinto según la arquitectura destino (`mul` multiplica, `subs` resta actualizando *flags* y `bne` salta si no dio cero):

```arm
@ Equivalente simplificado en ARM (GAS, suponiendo R1 = n > 0)
        mov r0, #1
bucle:  mul r0, r1, r0
        subs r1, r1, #1
        bne bucle           @ repite mientras Z = 0
        @ resultado en R0
```

```asm
# Equivalente simplificado en x86 (sintaxis AT&T/GAS, EBX = n > 0)
        movl $1, %eax
bucle:  imull %ebx, %eax
        subl $1, %ebx
        jne bucle
        # resultado en EAX
```

- **Interpretación:** un intérprete como **Node.js** (entorno para ejecutar JavaScript fuera del navegador) no crea un binario previo. Procesa cada línea en tres etapas:
  1. **Analizador léxico:** agrupa caracteres en piezas mínimas (*tokens*): números (`3.14`), texto (`'hola'`), valores de verdad o **booleanos** (`true`, `false`), operadores (`+`, `-`), nombres creados por el programador (**identificadores**, como `res`) y **palabras reservadas** del lenguaje (`let`, `if`).
  2. **Analizador sintáctico:** verifica la gramática y aplica la **precedencia** (orden de evaluación de operadores) para reconocer la sentencia.
  3. **Ejecutor:** realiza esa sentencia sobre el procesador físico.

## Trampas, Supuestos y Compromisos

> [!warning] Errores y matices importantes
> - **Inmediato ARM real frente a complemento a 2:** algunas preguntas didácticas simplifican `operand2` como un entero de 8 bits en complemento a 2 ($[-128, 127]$) o de 12 bits ($[-2048, 2047]$). En el `ARM7TDMI` real con `I = 1`, los bits 7–0 son un entero **sin signo** (`0` a `255`). Los bits 11–8 indican una rotación a la derecha del doble de su valor.
> - **Comprobación al final en bucles compilados:** el fragmento simplificado de `factorial` comprueba `n != 0` al final (`bne bucle`). Si entra `n = 0`, daría una vuelta extra y multiplicaría por `0`. Un compilador real antepone un salto de guarda (compara con `cmp r1, #0` y salta al final con `beq fin`).
> - **Orden *little-endian* en memoria:** al guardar `0xE3A02004` desde `0x1000`, cada dirección recibe un byte empezando por la derecha. Así quedan `0x1000: 04`, `0x1001: 20`, `0x1002: A0` y `0x1003: E3`.

- **Compilado frente a interpretado:** el código compilado suele correr más rápido porque se traduce una sola vez antes de ejecutarse. El interpretado agiliza las pruebas interactivas y la portabilidad. Los motores modernos (como **V8**, usado en Chrome y Node.js) añaden compilación **JIT** (*Just-In-Time*: traducen sobre la marcha los tramos repetidos) para acercarse a la velocidad nativa.
- **Directivas confundidas con instrucciones:** `.equ num3, 3` no ocupa bytes de código ni se ejecuta en la UCP. Solo pide al ensamblador sustituir `num3` por `3` durante la traducción.
- **Mayúsculas en etiquetas:** GAS distingue mayúsculas de minúsculas. Declarar `bucle:` y saltar a `bne Bucle` falla al enlazar las piezas del programa (error de enlace).
- **Instrucciones de longitud fija:** usar siempre 32 bits en ARM RISC simplifica la `UC` y el avance `CP + 4`. A cambio, no cabe cualquier constante de 32 bits dentro de una sola instrucción.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** usa ARM7TDMI al mínimo para mostrar qué ocurre bajo cualquier programa de alto nivel. Conecta esta base con JavaScript y los programas traductores.
- **Arquitectura de computadores y sistemas digitales:** amplían la segmentación (*pipeline*, donde `CP` avanza varias instrucciones por delante) y la **memoria caché** (memoria ultrarrápida cercana al chip). También cubren cargas/almacenamientos (`LDR`/`STR`) y la programación de **microcontroladores** (chips completos pensados para dispositivos físicos).

## Conceptos Relacionados

- [[sistemas-informaticos-so-y-entornos]] — Aporta la visión global de *hardware*, *software*, RAM volátil y procesos sobre la que esta nota abre el interior de la CPU.
- [[javascript-tipos-variables-y-control]] — Desarrolla el lenguaje interpretado usado para ilustrar análisis léxico, precedencia, estado y control de flujo.
- [[bases-de-numeracion-y-endianness]] — Profundiza en la base hexadecimal y el convenio *little-endian* que ARM emplea al almacenar instrucciones de 32 bits en memoria.
- [[representacion-de-enteros-y-coma-flotante]] — Explica en detalle el complemento a 2 y la actualización de los indicadores `Z`, `N`, `C` y `V` del registro `CPSR`.
- [[html-css-xml-y-dom]] — Desarrolla los lenguajes declarativos de marcado y estilo (HTML, XML y CSS) que interpreta el navegador.
- [[map-ftel]] — Primer nodo del bloque de procesadores y programación básica en el mapa de Fundamentos de los Sistemas Telemáticos.

---
area: computacion-y-software
subarea: representacion-de-la-informacion
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - codificación de caracteres
  - ASCII
  - ISO 8859-1
  - ISO 8859-15
  - Windows-1252
  - Unicode
  - UTF-8
  - UTF-16
  - UCS-2
  - UTF-32
  - mojibake
  - CR/LF
prerequisites:
  - "[[bases-de-numeracion-y-endianness]]"
updated: 2026-12-30
---

# Codificación de Caracteres: ASCII, Extensiones de 8 Bits y Unicode

En [[bases-de-numeracion-y-endianness]] vimos que la memoria solo guarda bytes (grupos de 8 bits). Para almacenar un correo, una página web o código fuente hace falta un diccionario compartido que asigne a cada carácter un número binario concreto. Sin ese acuerdo, el receptor interpreta los mismos bytes con otro diccionario y muestra símbolos rotos. Esta nota recorre la evolución desde el **ASCII** original hasta **Unicode** y **UTF-8**, la codificación universal de Internet y base de [[javascript-tipos-variables-y-control]].

## Intuición e Invariante

Una codificación de caracteres es un acuerdo entre emisor y receptor para traducir letras, dígitos y símbolos a secuencias concretas de bytes. Las primeras tablas solo cubrían el inglés básico, pero los estándares modernos permiten mezclar cualquier alfabeto sin romper compatibilidad.

Imagina una tabla impresa donde el número 65 significa `'A'`, el 66 significa `'B'` y el 32 significa un espacio en blanco. Si guardas la palabra `"Hola"` con esa tabla, en el disco solo quedan cuatro números: `72, 111, 108, 97`. El sistema de archivos no sabe que son letras; solo custodia cuatro bytes.

El problema apareció al salir del inglés: la `'ñ'`, las tildes, el símbolo del euro (`€`), el griego o el chino no cabían en los 128 huecos iniciales. Cada país inventó extensiones incompatibles entre sí, de modo que abrir un archivo con la tabla equivocada cambiaba `"España"` por galimatías.

Unicode resolvió el caos separando dos tareas. Primero asigna un número identificador único a cada carácter del planeta. Después ofrece formatos (como UTF-8) para empaquetar esos números en bytes.

> [!important] Invariante central
> Una secuencia de bytes **no contiene su propia codificación de texto** de forma intrínseca. Si el programa lector usa un mapa distinto al que escribió los bytes, los caracteres fuera del inglés básico se corrompen inevitablemente.

## Formalismo Canónico

En [[bases-de-numeracion-y-endianness]] establecimos que un byte ofrece $2^8 = 256$ valores (`0x00` a `0xFF` en hexadecimal). La historia de las codificaciones consiste en cómo repartir ese espacio y cómo superarlo para abarcar todos los sistemas de escritura.

### 1. ASCII (7 bits)

**ASCII** (*American Standard Code for Information Interchange*, normas ISO/IEC 646 y Ecma-6, 1960) usa **7 bits** por carácter, ofreciendo $2^7 = 128$ códigos (`0x00` a `0x7F`):

- **`0x00` a `0x1F` (32 códigos):** caracteres de **control** no imprimibles (`0x00` `NUL` fin de cadena, `0x09` `HT` tabulador, `0x0A` `LF` salto de línea, `0x0D` `CR` retorno de carro, `0x1B` `ESC` escape).
- **`0x20` a `0x7E` (95 códigos):** caracteres **imprimibles** (espacio en `0x20`, dígitos `'0'–'9'` en `0x30–0x39`, mayúsculas `'A'–'Z'` en `0x41–0x5A`, minúsculas `'a'–'z'` en `0x61–0x7A` y signos de puntuación ingleses).
- **`0x7F` (1 código):** `DEL` (borrar).

Como los ordenadores operan por bytes de 8 bits, cada carácter ASCII se guarda habitualmente en un byte con el bit más significativo (el situado más a la izquierda) puesto a `0`.

### 2. Extensiones de 8 bits y códigos específicos

Al quedar libre el bit alto (`0x80` a `0xFF`), surgieron docenas de extensiones de 8 bits que añadían 128 símbolos locales manteniendo compatible el bloque ASCII (`0x00–0x7F`):

| Codificación | Alcance | Características clave |
|---|---|---|
| **ISO 8859-1 (*Latin-1*)** | Europa occidental | Añade tildes, `ñ`, `ç`, `¿`, `¡` en `0xA0–0xFF`; `0x80–0x9F` son códigos de control adicionales (`C1`). **No incluye `€`**. |
| **ISO 8859-15 (*Latin-9*)** | Europa occidental revisada | Sustituye 8 símbolos raros de *Latin-1* para incluir **`€` (`0xA4`)**, `Š/š`, `Ž/ž`, `Œ/œ` y `Ÿ`. |
| **Windows-1252** | Occidental en Windows | Compatible con *Latin-1* en `0xA0–0xFF`, pero usa `0x80–0x9F` para imprimibles como **`€` (`0x80`)** y comillas curvas (`“ ”`). |
| **EBCDIC** | Grandes ordenadores centrales de IBM | Código de 8 bits propio de IBM, totalmente **incompatible** con ASCII. |
| **GSM 03.38** | Mensajes SMS clásicos | Código de **7 bits** empaquetado (permite 160 caracteres en 140 bytes). |

La coexistencia de 16 partes de la norma **ISO/IEC 8859** (griego, cirílico, árabe, etc.) impedía mezclar idiomas en un mismo documento, como español junto a japonés.

### 3. Unicode: puntos de código y planos

**Unicode** (alineado con **ISO/IEC 10646**) es el repertorio universal para la adaptación internacional de programas (abreviada **i18n**, por las 18 letras entre la *i* y la *n*). Separa estrictamente dos niveles:

1. **Punto de código (*code point*):** número natural único asignado a cada carácter abstracto, escrito como `U+` seguido de cifras hexadecimales (p. ej. `E` = `U+0045`, `ñ` = `U+00F1`, `€` = `U+20AC`). El espacio abarca hasta `U+10FFFF` (más de $1,1$ millones de posiciones).
2. **Planos:** los códigos se agrupan en 17 planos de $2^{16} = 65\,536$ posiciones cada uno:
   - **BMP** (Plano Multilingüe Básico, `U+0000–U+FFFF`): símbolos habituales de casi todas las lenguas vivas.
   - **SMP** (Plano Multilingüe Suplementario, `U+10000–U+1FFFF`): alfabetos históricos, notación musical, matemática y emojis.
   - **SIP** (Plano Ideográfico Suplementario, `U+20000–U+2FFFF`): extensión de ideogramas CJK (chino, japonés y coreano).
   - **TIP** (Plano Ideográfico Terciario) y **SSP** (Plano de Propósito Especial): escrituras asiáticas antiguas y usos de control.

### 4. Formatos de codificación Unicode: UTF-8, UTF-16 y UTF-32

Para guardar un punto de código en bytes existen tres formatos **UTF** (*Formato de Transformación Unicode*), además del antiguo **UCS** (*Juego de Caracteres Universal*):

| Codificación | Bytes por carácter | Compatibilidad con ASCII | Uso principal y matices |
|---|:---:|:---:|---|
| **UTF-8** | **1, 2, 3 o 4** (variable) | Total (`0x00–0x7F` idéntico) | Estándar dominante en Web, Linux, correo y texto plano. Muy compacto para alfabetos latinos; sin problema de orden de bytes. |
| **UCS-2** *(legado)* | **2** (fijos) | No | Solo cubre el plano **BMP** (65 536 caracteres). No puede representar emojis ni caracteres de SMP/SIP. |
| **UTF-16** | **2** (BMP) o **4** (otros planos) | No | Usado en JavaScript, Windows y Java. Fuera del BMP usa parejas de 16 bits combinadas (*pares suplentes*). Depende del orden de bytes (`BE` o `LE`). |
| **UTF-32 (UCS-4)** | **4** (fijos) | No | Mapeo directo 1:1 con el punto de código. Desperdicia memoria en texto latino; depende del orden de bytes. |

**Cómo empaqueta UTF-8 los bits:** según la magnitud del punto de código elige una plantilla de 1 a 4 bytes. En los caracteres de varios bytes, todo **byte de continuación** empieza siempre por `10`, mientras que el inicial empieza por `11`.

![[assets/codificacion-de-caracteres-ascii-y-unicode-utf8.svg]]

- **Ejemplo paso a paso (`€` = `U+20AC`):** en binario de 16 bits vale `0010 0000 1010 1100`. Repartido en los huecos `x` de la plantilla de 3 bytes (`1110xxxx 10xxxxxx 10xxxxxx`) da `11100010 10000010 10101100`. Eso equivale a **`0xE2 0x82 0xAC`**.
- **Comparación rápida en la práctica:** `"España"` ocupa 6 bytes en ISO 8859-1, pero **7 bytes** en UTF-8 (`45 73 70 61 C3 B1 61`) porque `ñ` (`U+00F1`) consume 2 bytes. `"Son 3 €"` ocupa **9 bytes** en UTF-8 (`53 6F 6E 20 33 20 E2 82 AC`).

### 5. Acuerdos, desacuerdos y finales de línea

Cuando el emisor guarda en UTF-8 y el lector decodifica en ISO 8859-1/15, cada byte alto se convierte en un carácter falso (fenómeno llamado ***mojibake***). Por ejemplo, los dos bytes de `ñ` (`0xC3 0xB1`) se muestran como **`Ã±`**.

- **En la web:** el documento declara su codificación en la cabecera **HTML** (código de la página) o en la cabecera **HTTP** (protocolo web) del servidor:

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
  </head>
  <body>España — Son 3 €</body>
</html>
```

- **En correo electrónico:** las cabeceras **MIME** (estándar de formatos de correo, *Multipurpose Internet Mail Extensions*) incluyen `charset=UTF-8` para que cliente y servidor coincidan.
- **Finales de línea distintos:** los sistemas históricos usaban dos caracteres de control heredados de las máquinas de escribir. Hoy **UNIX/Linux y macOS moderno** usan solo **`LF`** (`\n`, `0x0A`), mientras que **Windows** usa la pareja **`CR+LF`** (`\r\n`, `0x0D 0x0A`).

### 6. Cadenas de texto (*strings*) y escapes en JavaScript

Como vimos en [[javascript-tipos-variables-y-control]], JavaScript guarda los textos internamente en **UTF-16** (unidades de código de 16 bits). Para introducir caracteres que no están en el teclado se usan **secuencias de escape**:

- **`\xXX`:** carácter ISO 8859-1 (o ASCII si `XX < 80`) con dos dígitos hexadecimales (p. ej. `'\x27'` → `'` y `'\x0A'` → salto de línea).
- **`\uXXXX`:** carácter Unicode del plano BMP con cuatro dígitos hexadecimales (p. ej. `'\u000A'` → salto de línea, `'\u20AC'` → `'€'`). En JavaScript moderno `\u{1F600}` admite cualquier plano.
- **Escapes abreviados:** `\0` (`NUL`), `\b` (retroceso), `\t` (tabulador), `\n` (`LF`), `\r` (`CR`), `\"`, `\'` y `\\`.

```js
'ciudad'.length;             // 6
'ciudad'.substring(2, 5);    // 'uda' (índice 2 incluido, 5 excluido)
'ciudad'.charCodeAt(2);      // 117 (decimal de U+0075, 'u')
String.fromCharCode(117);    // 'u'
'€'.charCodeAt(0).toString(16); // '20ac'
```

## Trampas, Supuestos y Compromisos

> [!warning] Errores clásicos con texto y codificaciones
> - **Confundir punto de código con codificación:** decir «este archivo está en Unicode» es incompleto. Hace falta especificar **UTF-8**, **UTF-16LE**, **UTF-16BE** o **UTF-32** para saber qué bytes exactos hay en disco.
> - **Mezclar ISO 8859-1, ISO 8859-15 y Windows-1252:** en ISO 8859-1 no existe el euro; en ISO 8859-15 está en `0xA4` y en Windows-1252 está en `0x80`. Leer uno como otro destruye el `€` y las comillas tipográficas.
> - **Contar caracteres frente a unidades UTF-16 en JavaScript:** un emoji del plano SMP (como `'😀'`, `U+1F600`) ocupa dos unidades de 16 bits en UTF-16. Por eso `'😀'.length` devuelve **`2`** (no `1`). Además, `charCodeAt(0)` solo lee la primera mitad del par suplente; usa `codePointAt(0)` para obtener el punto de código completo.
> - **Romper guiones UNIX editados en Windows:** un archivo de órdenes guardado con finales `CR+LF` (`\r\n`) falla en Linux. La consola interpreta `\r` como parte de la última palabra o de la primera línea (`#!/bin/bash\r`, que indica el programa intérprete).

- **Tamaño frente a acceso aleatorio:** UTF-8 ahorra mucho espacio en español, inglés y código fuente. Además, se resincroniza si se pierde un byte porque todo byte de continuación empieza por `10`. A cambio, saltar al carácter $k$ obliga a recorrer el texto desde el inicio, algo instantáneo en UTF-32.
- **Orden de bytes en UTF-16/UTF-32:** al usar bloques de 2 o 4 bytes, sufren el problema de *endianness* (el orden en memoria de los bytes de un bloque, explicado en [[bases-de-numeracion-y-endianness]]). Por ello indican `BE` (*Big-Endian*, byte mayor primero) o `LE` (*Little-Endian*). También pueden anteponer una marca invisible inicial llamada *BOM* (`U+FEFF`) para avisar al lector.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** recorre la evolución desde ASCII, ISO 8859-1/-15 y Windows-1252 hasta Unicode y UTF-8. También cubre los desacuerdos en correo y web (`<meta charset="UTF-8">`) y las cadenas de texto en JavaScript.
- **Bases de datos y sistemas web:** exigen configurar explícitamente `utf8mb4` (UTF-8 completo de hasta 4 bytes, no el antiguo `utf8` de MySQL de 3 bytes). También fijan la `COLLATION` (reglas de ordenación alfabética y distinción de tildes o mayúsculas).
- **Matiz histórico en diapositivas:** el material antiguo etiqueta las cadenas de texto de JavaScript como `UCS-2` (2 bytes fijos). La especificación **ECMAScript** (estándar oficial de JavaScript) actual usa **UTF-16**. Coincide con UCS-2 en el BMP, pero admite planos suplementarios con pares de 4 bytes.

## Conceptos Relacionados

- [[bases-de-numeracion-y-endianness]] — Explica los bytes, el sistema hexadecimal y el problema de orden de bytes que afecta a UTF-16 y UTF-32 pero no a UTF-8.
- [[javascript-tipos-variables-y-control]] — Detalla el uso de cadenas de texto, plantillas y escapes `\xXX` y `\uXXXX` en programas Node.js.
- [[sistema-operativo-unix-ficheros-y-permisos]] — Recuerda que los ficheros de texto regulares son secuencias planas de bytes cuyo formato y codificación interpreta cada aplicación.
- [[shell-unix-redireccion-y-pipelines]] — Manipula flujos de texto (`LF`) entre utilidades como `cat`, `wc` y `grep`.
- [[compresion-codecs-y-contenedores-multimedia]] — Utiliza texto plano en UTF-8 para las pistas de subtítulos integradas dentro de un contenedor multimedia.
- [[html-css-xml-y-dom]] — Declara `<meta charset="utf-8">` en páginas HTML y `encoding="utf-8"` en XML para interpretar correctamente tildes y símbolos.
- [[lenguaje-sql-definicion-y-consultas]] — Aplica los juegos de caracteres (como ASCII, Latin-1 o UTF-8) al configurar `CHARSET` y reglas de ordenación `COLLATION` en MySQL.
- [[map-ftel]] — Tercer nodo del bloque de representación binaria y multimedia dentro del mapa de Fundamentos de los Sistemas Telemáticos.

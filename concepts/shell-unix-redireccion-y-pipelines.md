---
area: computacion-y-software
subarea: sistemas-operativos-y-arquitectura
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - shell UNIX
  - tuberías UNIX
  - pipelines
  - redirección E/S
  - stdin stdout stderr
  - metacaracteres glob
  - código de retorno
prerequisites:
  - "[[sistema-operativo-unix-ficheros-y-permisos]]"
updated: 2026-12-30
---

# Shell UNIX: Comandos, Redirección y Pipelines

En [[sistema-operativo-unix-ficheros-y-permisos]] vimos que UNIX trata archivos y dispositivos como simples flujos de bytes (bloques de 8 bits) bajo un único árbol. La **shell** (intérprete de comandos textual) explota esa idea para resolver tareas complejas combinando programas pequeños. En lugar de escribir una aplicación gigante hecha a medida para cada problema, rediriges canales de datos y encadenas herramientas con pocos caracteres. Este enfoque agiliza cualquier laboratorio de telecomunicaciones, desde inspeccionar capturas de tráfico de red hasta filtrar registros de servidores.

## Intuición e Invariante

Cada comando de UNIX recibe datos por un canal de entrada estándar y publica resultados por un canal de salida estándar. Además, avisa de los fallos por un canal de errores aparte. La *shell* permite desviar cualquiera de esos canales hacia un fichero o conectar directamente la salida de un programa con la entrada del siguiente.

Imagina una cadena de montaje con tres tuberías de colores en cada mesa de trabajo. Por la tubería azul entran piezas sin tratar desde la cinta (por defecto, tu teclado). Por la tubería verde salen piezas terminadas hacia una bandeja (por defecto, tu pantalla). Por la tubería roja caen únicamente las piezas defectuosas y los avisos de avería (también hacia tu pantalla al principio).

Si colocas una caja al final de la tubería verde, guardas el resultado en un archivo sin mancharla con avisos rojos. Si empalmas la tubería verde de la mesa 1 con la tubería azul de la mesa 2, construyes una línea de producción continua (*pipeline*). Al final, el operario levanta la mano con un cero si todo fue bien o con otro número si algo falló.

> [!important] Invariante central
> La *shell* separa los **datos válidos** (salida estándar) de los **diagnósticos** (salida de errores). Por eso puedes encadenar programas distintos mediante tuberías. Cada programa transforma un flujo plano de bytes sin importarle si viene del teclado, de un archivo o de otro comando.

## Formalismo Canónico

En [[sistema-operativo-unix-ficheros-y-permisos]] vimos cómo cada fichero o dispositivo tiene una ruta en el árbol `/` y permisos propios. Ahora formalizaremos cómo la *shell* lee, expande, conecta y ejecuta cada orden.

### 1. Sintaxis, entorno y canales estándar

Al mostrar el indicador de espera o ***prompt*** (como `$`, `>` o `%`), la *shell* aguarda una línea con esta forma:

```text
comando [opciones] [argumentos]
```

La primera palabra identifica el programa; las opciones (suelen empezar por `-`) ajustan su conducta y los argumentos indican sobre qué datos actuar. Algunos comandos son **internos** de la propia *shell*, como `cd`. Si `cd` fuera externo, cambiaría de carpeta en un proceso hijo (un programa secundario arrancado por la *shell*) y la sesión padre seguiría en el mismo sitio. Los demás comandos son programas externos que la *shell* busca en las carpetas listadas por **`PATH`**.

`PATH` es una **variable de entorno** (un ajuste global con nombre y valor que la sesión hereda a sus programas), junto con `TERM` (tipo de terminal) o `PAGER` (programa paginador). Además de sus argumentos, variables y ficheros de configuración, todo proceso UNIX hereda tres canales estándar identificados por un número entero llamado **descriptor de fichero**:

| Descriptor | Canal estándar | Abreviatura | Destino u origen por defecto |
|---|---|---|---|
| `0` | Entrada estándar | `stdin` | Teclado |
| `1` | Salida estándar | `stdout` | Pantalla (terminal) |
| `2` | Salida estándar de errores | `stderr` | Pantalla (terminal) |

Al terminar, el proceso devuelve a la *shell* un **código de retorno** numérico: **`0`** significa éxito y cualquier otro valor indica error. En guiones de órdenes (*scripts*) se emite con `exit 0` o `exit 1`.

### 2. Expansión de metacaracteres (*globbing*)

Antes de ejecutar un comando, la *shell* sustituye ciertos caracteres especiales por los nombres de ficheros del directorio que encajen con el patrón:

- `*`: representa cualquier cadena de cero o más caracteres (por ejemplo, `rm *.html` borra todos los archivos terminados en `.html`).
- `?`: representa exactamente un carácter individual (por ejemplo, `ls modulo.?` lista `modulo.c` y `modulo.o`, pero no `modulo.cpp`).
- `[c1c2...]` o `[c1-c2]`: representa un único carácter de una lista sin comas o de un rango (por ejemplo, `ls capitulo[1-9]` coincide con `capitulo1` hasta `capitulo9`, y `[abc]` con `a`, `b` o `c`).

Esta sustitución ocurre *antes* de arrancar el programa: `rm` nunca ve el asterisco, sino la lista completa de nombres expandida por la *shell*.

### 3. Redirección de entrada y salida

Redirigir consiste en reasignar los descriptores `0`, `1` o `2` hacia un fichero o hacia otro descriptor sin modificar el código del comando:

| Operador | Efecto sobre los canales | Ejemplo concreto |
|---|---|---|
| `> fichero` | Envía `stdout` al fichero (crea o sobrescribe) | `cal > calendario` |
| `>> fichero` | Añade `stdout` al final del fichero (o lo crea) | `cal >> calendario` |
| `2> fichero` | Envía `stderr` al fichero | `ls /noexiste 2> err.log` |
| `>&2` | Redirige `stdout` hacia `stderr` | `echo "Error" >&2` |
| `< fichero` | Toma `stdin` desde el fichero en lugar del teclado | `wc < poema.txt` |
| `<< MARCA` | *Here-document*: toma `stdin` de las líneas siguientes hasta hallar `MARCA` | `wc << fin` |

En un *here-document*, la marca de cierre es libre (por ejemplo `fin` o `END`) y debe aparecer sola al principio de su línea final:

```sh
wc -l << fin
Primera linea del mensaje
Segunda linea del mensaje
fin
```

### 4. Composición: secuencias y *pipelines*

La *shell* ofrece dos formas básicas de combinar varios comandos en una sola línea:

- **Secuencia (`;`):** ejecuta los comandos uno detrás de otro sin conectar sus flujos (`date; who`).
- **Tubería o *pipeline* (`|`):** conecta `stdout` (descriptor `1`) del comando izquierdo con `stdin` (descriptor `0`) del comando derecho. Los canales `stderr` (descriptor `2`) permanecen separados hacia el terminal salvo que se redirijan expresamente.

```mermaid
flowchart LR
    IN["stdin (0)<br/>teclado o fichero"] --> C1["Comando 1<br/>grep -i amor poema.txt"]
    C1 -->|"stdout (1) → stdin (0)"| C2["Comando 2<br/>wc -l"]
    C2 --> OUT["stdout (1)<br/>pantalla o fichero"]
    C1 -->|"stderr (2)"| E1["Terminal (errores)"]
    C2 -->|"stderr (2)"| E2["Terminal (errores)"]
```

Veamos un ejemplo paso a paso sobre un archivo `poema.txt` de cinco líneas. La palabra `amor` (con cualquier combinación de mayúsculas) aparece en dos de ellas:

1. `grep -i amor poema.txt` lee el archivo, ignora mayúsculas/minúsculas (`-i`) y envía por `stdout` solo las dos líneas coincidentes.
2. El operador `|` entrega esas dos líneas como `stdin` a `wc -l`, sin crear ningún archivo temporal en disco.
3. `wc -l` cuenta las líneas recibidas e imprime `2` por pantalla.

### 5. Utilidades esenciales de navegación e inspección

| Categoría | Comandos | Función principal |
|---|---|---|
| Identidad y entorno | `whoami`, `id`, `pwd`, `hostname`, `who`, `w`, `date`, `cal` | Usuario/grupos, carpeta actual, equipo, sesiones y calendario |
| Ayuda | `man [opc] tema` | Manual integrado (`-k clave` busca por palabra clave) |
| Ficheros | `ls`, `cat`, `more`, `less`, `cp`, `mv`, `rm`, `file` | Listar, mostrar, copiar, mover/renombrar, borrar y detectar tipo real |
| Directorios y espacio | `cd`, `mkdir`, `rmdir`, `df`, `du` | Navegar, crear/borrar carpetas vacías, ver espacio libre y ocupado |
| Filtros de texto | `wc`, `grep` | Contar líneas/palabras/bytes y buscar patrones de texto |

Opciones frecuentes de `ls`: `-l` (formato largo con permisos y tamaño), `-a` (incluye ocultos que empiezan por `.`), `-t` (más recientes primero), `-r` (invierte el orden) e `-i` (muestra el número de nodo-i). En `grep`, `-i` ignora mayúsculas y `-w` exige palabra completa (`grep -w cara texto.txt` ignora `caramelo`).

## Trampas, Supuestos y Compromisos

> [!warning] Errores sutiles que rompen órdenes reales
> - **Confundir `<<` con añadir al final:** `>>` añade la salida estándar al final de un fichero existente. En cambio, `<< MARCA` alimenta la entrada estándar desde la propia línea de comandos hasta encontrar `MARCA`.
> - **Sobrescribir el archivo que estás leyendo:** ejecutar `grep patron datos.txt > datos.txt` vacía primero `datos.txt` al preparar la redirección `>` y luego `grep` lee cero bytes. Usa un archivo temporal distinto y renombra al terminar.
> - **Orden de las redirecciones `> log 2>&1` frente a `2>&1 > log`:** la *shell* evalúa de izquierda a derecha. En `> log 2>&1`, primero `stdout` apunta a `log` y luego `stderr` copia ese destino (ambos van a `log`). Si inviertes el orden (`2>&1 > log`), `stderr` queda apuntando a la pantalla antigua antes de redirigir `stdout`.
> - **Mezclar comodines de la *shell* con patrones avanzados de `grep`:** `*` en `ls *.txt` significa «cualquier cadena». Dentro de una expresión regular de `grep` (un lenguaje de patrones distinto al de los comodines), `*` repite el símbolo anterior cero o más veces. Por eso conviene entrecomillar los patrones de `grep` para que la *shell* no los expanda antes.

- **Ejecución de comandos en un *pipeline*:** en la mayoría de *shells*, las etapas de una tubería corren en paralelo y las variables modificadas dentro de ellas no sobreviven en la *shell* principal. A cambio, los datos fluyen en memoria sin esperar a que termine la primera etapa ni ocupar disco temporal.
- **No confundir `ls -lt` con orden de antigüedad ascendente:** `-t` coloca primero los ficheros *más recientes*. Para ver los más antiguos arriba hay que combinarlo con `-r` (`ls -ltr`).
- **Ausencia de papelera en `rm`:** `rm` desvincula la entrada del directorio de forma inmediata. Combinado con un asterisco mal colocado (por ejemplo, un espacio accidental en `rm * .html`), puede eliminar todos los ficheros de la carpeta.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** presenta la *shell* para administrar sistemas UNIX y automatizar pruebas con filtros. También se usa para traducir (compilar) programas en C a código ejecutable, como `gcc programa.c -o programa` (frente a la salida por defecto `a.out`).
- **Asignaturas de programación, redes y laboratorio:** amplían el uso con guiones (*shell scripts*) y redirección desde código en C mediante peticiones directas al núcleo (llamadas al sistema). También aplican tuberías para analizar capturas de tráfico de red o registros web.
- **Variaciones entre *shells*:** los ejemplos siguen el estándar común **POSIX** (norma que unifica el comportamiento básico entre sistemas tipo UNIX) y `bash`. En `bash`, `>` ya sobrescribe salvo que actives `noclobber`, mientras que el operador `>!` pertenece a *shells* como `csh`/`tcsh`.

## Conceptos Relacionados

- [[sistemas-informaticos-so-y-entornos]] — Define el papel de la *shell* como interfaz textual frente a la interfaz gráfica dentro de la arquitectura de un sistema operativo.
- [[sistema-operativo-unix-ficheros-y-permisos]] — Aporta el árbol de directorios, los nodos-i, los ficheros especiales y los permisos `rwx` sobre los que operan comandos, metacaracteres y redirecciones.
- [[javascript-tipos-variables-y-control]] — Utiliza el terminal UNIX para lanzar el intérprete `node` en modo interactivo o para ejecutar programas escritos en JavaScript.
- [[codificacion-de-caracteres-ascii-y-unicode]] — Explica cómo se codifican los flujos de texto (`LF`, ASCII y UTF-8) que procesan utilidades como `cat`, `wc` y `grep`.
- [[map-ftel]] — Tercer nodo del bloque de sistemas informáticos y UNIX en el mapa conceptual de Fundamentos de los Sistemas Telemáticos.

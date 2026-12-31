---
area: computacion-y-software
subarea: sistemas-operativos-y-arquitectura
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - sistema de archivos UNIX
  - inodo
  - nodo-i
  - permisos rwx
  - chmod
  - número mágico
  - MIME
prerequisites:
  - "[[sistemas-informaticos-so-y-entornos]]"
updated: 2026-12-30
---

# Sistema Operativo UNIX: Ficheros, Nodos-i y Permisos

Un sistema operativo sabe repartir tiempo de procesador (CPU) y memoria principal volátil, como vimos en [[sistemas-informaticos-so-y-entornos]]. Además, necesita guardar información de forma duradera y protegerla entre varios usuarios. UNIX resolvió este reto con una regla radical: casi todo se presenta como un archivo en un único árbol de directorios. Comprender esa estructura prepara el terreno para manipular flujos de texto en [[shell-unix-redireccion-y-pipelines]]. También ayuda a distinguir los formatos binarios (archivos de unos y ceros no legibles como texto) de la web y multimedia.

## Intuición e Invariante

UNIX es un sistema operativo para varios usuarios y múltiples tareas simultáneas (multitarea). Organiza el almacenamiento en un árbol único de ficheros identificados por fichas internas (nodos-i) y protegidos por permisos para dueño, grupo y terceros. Para el propio sistema operativo, un fichero regular es solo una secuencia plana de bytes (bloques de 8 ceros o unos) sin significado impuesto.

Imagina una biblioteca enorme con un único edificio. La recepción mantiene una lista de socios con su carné y su taquilla. Dentro de los estantes, cada carpeta solo contiene pares de datos: un **nombre visible** en la etiqueta y un **número de ficha**. La ficha de catálogo real (el nodo-i) registra en qué baldas están las hojas y cuánto ocupan. También anota quién es su dueño y quién puede leerlas o arrancarlas. Si cambias el nombre en la etiqueta o pones dos etiquetas al mismo documento, la ficha no se duplica.

En esta biblioteca, además, hay tres llaves posibles para cada carpeta: mirar el texto (lectura), cambiarlo (escritura) o ejecutar una receta escrita en ella (ejecución). Cada llave se reparte por separado al dueño, a su equipo de trabajo y a cualquier visitante.

> [!important] Invariante central
> UNIX separa el **nombre** de un archivo (guardado en un directorio) de sus datos de control (metadatos, como dueño, tamaño y permisos) y de su contenido real. Además, el sistema de archivos no interpreta la secuencia interna de bytes de un fichero regular: esa tarea pertenece solo a las aplicaciones.

## Formalismo Canónico

En [[sistemas-informaticos-so-y-entornos]] vimos cómo el núcleo media entre las aplicaciones y los discos. Sobre esa base, UNIX añade tres piezas clave: los usuarios, el árbol de ficheros con nodos-i y los permisos.

### 1. Filosofía multiusuario e identificación

UNIX nació en 1969 (Ken Thompson, Bell Labs) y se reescribió en C en 1973 (Dennis Ritchie). Su diseño asume que varias personas trabajan a la vez sobre la misma máquina compartiendo archivos de forma controlada. De esa base derivan sistemas como BSD, GNU/Linux y macOS.

Para entrar al sistema, el usuario inicia sesión con un identificador y una contraseña. El sistema guarda los datos básicos de las cuentas en `/etc/passwd`, con siete campos separados por dos puntos:

```text
<usuario>:<password>:<uid>:<gid>:<nombre>:<home>:<shell>
root:x:0:0:root:/root:/bin/bash
```

- `uid` y `gid`: números enteros que identifican al usuario y a su grupo principal.
- `password`: hoy contiene habitualmente una `x`, que remite al resumen matemático irreversible (*hash*) de la contraseña guardado en `/etc/shadow` con acceso restringido.
- `home`: directorio personal inicial del usuario.
- `shell`: intérprete de comandos que se lanza al iniciar sesión.

El **superusuario (`root`, `uid = 0`)** omite las restricciones ordinarias de permisos para administrar el sistema.

### 2. Ficheros regulares, especiales y árbol de directorios

El **sistema de archivos** forma parte del núcleo. Abstrae discos magnéticos, unidades de estado sólido (SSD, discos en chips sin partes móviles) o memorias USB como una unidad lógica llamada **fichero**. UNIX aplica esta abstracción a casi todo el sistema:

- **Ficheros regulares:** secuencias finitas de bytes en memoria secundaria (almacenamiento permanente): texto, código fuente, ejecutables, imágenes, audio o bases de datos.
- **Ficheros especiales:** representan recursos que no son datos planos en disco.
  - **De caracteres:** dispositivos que intercambian flujos byte a byte (`/dev/tty`, módems).
  - **De bloques:** dispositivos que leen y escriben en paquetes fijos de bytes llamados bloques (`/dev/sda`, `/dev/dvd`).
  - **Pseudodispositivos:** objetos virtuales del núcleo (`/dev/null`, que descarta todo lo escrito, o `/dev/random`).
  - **Otros:** directorios, enlaces simbólicos (accesos directos por nombre a otro archivo) y *sockets* de red (puntos de conexión para intercambiar datos por red).

Todos los nodos cuelgan de un único directorio llamado **raíz (`/`)**, sin letras de unidad como `C:` o `D:`. Todo directorio contiene dos entradas especiales obligatorias: `.` (el propio directorio) y `..` (su directorio padre).

Una **ruta (*path*)** localiza un nodo en el árbol:

- **Ruta absoluta:** empieza siempre en `/` (por ejemplo, `/home/ana/lab1/nota.txt`).
- **Ruta relativa:** parte del directorio actual de trabajo (por ejemplo, `lab1/nota.txt` o `../datos.csv`).

| Directorio | Función estándar en UNIX |
|---|---|
| `/bin`, `/usr/bin` | Comandos básicos del sistema (`ls`, `mv`, `pwd`) |
| `/usr/local` | Programas instalados localmente |
| `/etc` | Ficheros de configuración y administración |
| `/dev` | Ficheros especiales de dispositivos |
| `/home` | Carpetas personales de los usuarios |
| `/tmp`, `/usr/tmp` | Almacenamiento temporal accesible por todos |
| `/lib`, `/usr/lib` | Bibliotecas compartidas del sistema |

### 3. Nodos-i y metadatos frente a FAT/NTFS

Un directorio es un fichero cuya tabla asocia cada **nombre visible** con un número entero de **nodo-i** (*inode* o nodo índice). El nodo-i es la estructura interna que guarda los **metadatos** del archivo (datos sobre el propio archivo):

- Tipo de fichero (regular, directorio, dispositivo, enlace).
- Identificadores del propietario (`uid`) y del grupo (`gid`).
- Permisos de acceso y tamaño en bytes.
- Fechas de modificación y acceso.
- Punteros a los bloques físicos de disco donde viven los datos reales.

```mermaid
flowchart LR
    DIR["Directorio<br/>nombre --> nº nodo-i"] -->|"apunta a"| IN["Nodo-i #4821<br/>tipo, dueño, rwx, tamaño,<br/>fechas y punteros"]
    IN --> B1["Bloque de disco A"]
    IN --> B2["Bloque de disco B"]
```

Otros sistemas operativos guardan los metadatos con estructuras distintas. Windows usa históricamente **FAT** (*File Allocation Table*) o **NTFS** (*New Technology File System*), mientras que la familia UNIX (Linux, macOS, BSD) se apoya en nodos-i.

### 4. Permisos de acceso y notación octal

La salida larga de `ls -l` empieza con una cadena de 10 símbolos que resume el tipo y los permisos de cada entrada:

```text
-rwxr-x---  1 ana alumnos  4096 nov 12 10:15 script.sh
```

El primer carácter indica el tipo (`-` fichero regular, `d` directorio, `l` enlace simbólico, `c` dispositivo de caracteres, `b` de bloques). Los nueve caracteres siguientes forman tres tríadas: **propietario (`u`, *user*)**, **grupo (`g`, *group*)** y **otros (`o`, *others*)**.

Cada permiso actúa como un interruptor mínimo o **bit** (`1` encendido, `0` apagado) con peso binario fijo ($r=4$, $w=2$ y $x=1$):

| Bit | En un fichero regular | En un directorio | Peso octal |
|---|---|---|---|
| `r` (lectura) | Leer su contenido en bytes | Listar los nombres que contiene | `4` |
| `w` (escritura) | Modificar su contenido | Crear, renombrar o borrar entradas (junto con `x`) | `2` |
| `x` (ejecución) | Ejecutarlo como programa o guion de órdenes (*script*) | Atravesarlo para acceder a nodos interiores | `1` |

Como cada permiso equivale a un bit encendido (`1`) o apagado (`0`), cualquier tríada se resume en un dígito **octal** (base 8, de `0` a `7`) sumando sus pesos:

- `rwx` $= 4 + 2 + 1 = 7$.
- `r-x` $= 4 + 0 + 1 = 5$.
- `r--` $= 4 + 0 + 0 = 4$.
- `---` $= 0 + 0 + 0 = 0$.

El comando `chmod` modifica estos permisos en modo simbólico o numérico:

- `chmod a+r pagina.html`: añade lectura a todos (`a` = *all*, es decir, `u`, `g` y `o`).
- `chmod g+w pagina.html`: añade escritura al grupo propietario.
- `chmod u-x script.sh`: quita ejecución al propietario.
- `chmod 750 script.sh`: fija `rwxr-x---` (todo al dueño, lectura y ejecución al grupo, nada a otros).

### 5. Identificación del tipo de contenido de un fichero regular

Como el nodo-i no registra si un archivo regular es texto, música o una foto, las aplicaciones y protocolos emplean tres mecanismos para reconocer su **formato** (el convenio que ordena sus bytes):

1. **Extensión en el nombre:** caracteres tras el último punto (`.txt`, `.pdf`, `.mp3`). Es cómoda para las personas, pero fácil de falsificar o perder al renombrar.
2. **Cabecera y número mágico:** primeros bytes situados dentro del propio archivo que identifican el formato de forma más fiable. A menudo incluyen metadatos internos y la utilidad `file` inspecciona esa cabecera. Los valores siguientes se escriben en base hexadecimal (`0x...`, donde cada dos dígitos equivalen a un byte):
   - Una imagen **GIF** empieza por el texto **ASCII** (código estándar de 1 byte por carácter) `GIF87a` (`0x474946383761`) o `GIF89a` (`0x474946383961`), seguido por ancho y alto en píxeles.
   - Una imagen **JPEG** empieza con los bytes `0xFFD8`. Tras ellos suele incluir metadatos `JFIF` o **EXIF** (*Exchangeable Image File Format*), donde guarda fecha, cámara, exposición y geolocalización.
3. **Declaración explícita del protocolo (MIME):** acrónimo de *Multipurpose Internet Mail Extensions*. En correo y en la web, el emisor etiqueta el envío con una cadena como `text/html` o `image/png`. Así el receptor sabe cómo interpretarlo sin adivinar por el nombre.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con permisos y rutas
> - **Confundir `r` y `x` en un directorio:** tener permiso `r` sin `x` permite ver la lista de nombres, pero impide abrir esos archivos o entrar en el directorio con `cd`. Al revés, `x` sin `r` deja abrir un archivo si conoces su nombre exacto, aunque no puedas listar la carpeta.
> - **Creer que `w` en un fichero protege frente a su borrado:** eliminar un archivo modifica el **directorio** que lo contiene, no el contenido del archivo. Un usuario con escritura en el directorio puede borrar un fichero ajeno aunque no tenga permiso `w` sobre él.
> - **Fiarse solo de la extensión:** renombrar `programa.exe` a `foto.jpg` engaña a usuarios despistados, pero no cambia su cabecera binaria ni impide que la utilidad `file` reconozca su tipo real.

- **Simplicidad frente a seguridad granular:** el modelo clásico `u/g/o` de 9 bits es rápido y fácil de auditar. Cuando una organización necesita reglas distintas para cinco grupos diferentes sobre un mismo fichero, requiere extensiones como listas de control de acceso (ACL).
- **Ausencia de metadatos de formato en el núcleo:** que UNIX trate todo fichero regular como una secuencia de bytes simplifica las utilidades del sistema y permite encadenar herramientas genéricas. El coste es que un programa equivocado puede abrir datos binarios como texto y mostrar símbolos ilegibles.
- **Usar `chmod 777` por comodidad:** conceder lectura, escritura y ejecución a todo el mundo suele ocultar un problema real de propiedad (`uid`/`gid`) y abre fallos graves de seguridad en sistemas multiusuario.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** une la visión de sistema operativo (árbol UNIX, nodos-i, `/etc/passwd` y `chmod`) con el estudio de los datos. En concreto, conecta ficheros regulares y especiales con extensiones, números mágicos y MIME, y contrasta todo con FAT y NTFS en Windows.
- **Redes, web y seguridad posteriores:** reutilizan los tipos MIME en cabeceras web (HTTP) y correo electrónico. Además, aprovechan la idea de «todo es un fichero» al programar *sockets* de red y canales numéricos (descriptores) de entrada/salida.
- **Nota de precisión técnica:** los dos primeros bytes de un JPEG (`0xFFD8`) marcan el inicio de imagen (*Start Of Image*, SOI) del estándar JPEG. La etiqueta ASCII `JFIF` aparece justo después, dentro del bloque `APP0` (`0xFFE0`).

## Conceptos Relacionados

- [[sistemas-informaticos-so-y-entornos]] — Define la separación entre hardware, memoria secundaria, núcleo y *shell* sobre la que se apoya el sistema de archivos UNIX.
- [[shell-unix-redireccion-y-pipelines]] — Aprovecha que tanto ficheros como dispositivos sean flujos de bytes para redirigir entrada, salida y errores entre comandos.
- [[bases-de-numeracion-y-endianness]] — Formaliza la base octal de los permisos `rwx` y el formato hexadecimal empleado al leer números mágicos en cabeceras.
- [[codificacion-de-caracteres-ascii-y-unicode]] — Detalla cómo se interpretan las secuencias de bytes de un fichero de texto regular (ASCII, ISO 8859 y UTF-8).
- [[digitalizacion-de-audio-e-imagenes]] — Muestra cómo los ficheros JPEG incrustan metadatos fotográficos EXIF en su cabecera junto al número mágico `0xFFD8`.
- [[compresion-codecs-y-contenedores-multimedia]] — Amplía el concepto de formato a algoritmos de compresión (códecs) y archivos contenedor que agrupan varias pistas multimedia.
- [[map-ftel]] — Segundo nodo del bloque de sistemas informáticos y UNIX en el mapa conceptual de Fundamentos de los Sistemas Telemáticos.

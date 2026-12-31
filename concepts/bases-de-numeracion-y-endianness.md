---
area: computacion-y-software
subarea: representacion-de-la-informacion
secondary_areas: []
sources: [ftel, init]
status: seed
aliases:
  - bases de numeración
  - sistema binario
  - hexadecimal
  - octal
  - bit y byte
  - kibibyte
  - endianness
  - little-endian
  - big-endian
  - network byte order
  - htonl
  - símbolos digitales
  - velocidad de símbolo
  - baudio
  - periodo de símbolo
  - periodo de bit
  - comunicación síncrona
  - topología punto a punto
  - PtP
  - PtM
  - MtM
prerequisites:
  - "[[sistemas-informaticos-so-y-entornos]]"
updated: 2026-12-30
---

# Bases de Numeración, Unidades de Información y Endianness

En [[sistemas-informaticos-so-y-entornos]] vimos que un ordenador almacena y mueve todo como secuencias de ceros y unos. Sin embargo, para leer esas largas cadenas con facilidad y comunicar dos equipos distintos, hacen falta dos acuerdos. El primero define cómo medir tamaños y escribir el mismo valor en distintas bases numéricas. El segundo fija en qué orden se colocan los bloques de un dato dentro de la memoria y al viajar por una red. Esta nota sustenta [[representacion-de-enteros-y-coma-flotante]], [[codificacion-de-caracteres-ascii-y-unicode]] y los protocolos de red.

## Intuición e Invariante

Un sistema posicional da un valor distinto a cada cifra según la columna que ocupa. Así, una misma fila de ceros y unos puede escribirse de forma compacta agrupando símbolos sin cambiar su valor matemático.

Imagina una fila de interruptores de luz que solo admiten dos estados: apagado (`0`) o encendido (`1`). Cada interruptor es un **bit**. Un grupo de ocho interruptores forma un **byte** (u octeto), capaz de expresar 256 combinaciones distintas.

Leer treinta y dos ceros y unos seguidos resulta agotador para una persona. Por eso los ingenieros los agrupan de cuatro en cuatro y reemplazan cada grupo por un único símbolo entre dieciséis posibles (base hexadecimal). Así el número ocupa cuatro veces menos espacio visual sin perder ni un bit.

Cuando un dato ocupa varios bytes, surge otra pregunta: ¿qué trozo se guarda primero en la casilla inicial de la memoria? Algunos procesadores empiezan por el trozo de menor peso (*little-endian*) y otros por el de mayor peso (*big-endian*). En Internet se impone un convenio único para evitar malentendidos entre máquinas distintas.

> [!important] Invariante central
> La base de numeración y el orden de bytes solo cambian la **notación** o la **colocación** física del dato, no su valor matemático. Un programa solo lee el número correcto si conoce tanto la base como el orden empleado al guardarlo o enviarlo.

## Formalismo Canónico

En [[sistemas-informaticos-so-y-entornos]] introdujimos la memoria principal como una secuencia de celdas accesibles por dirección. Ahora concretamos cómo medir la información, cómo convertir entre bases y cómo ordenar datos de varios bytes.

### 1. Bits, bytes, caudal, volumen y prefijos

Un **bit** (*binary digit*) toma solo dos valores (`0` o `1`). Con $k$ bits se obtienen $2^k$ combinaciones distintas. Un **byte** u **octeto** reúne 8 bits ($2^8 = 256$ valores).

En telecomunicaciones se distinguen dos magnitudes diferentes:

- **Caudal o tasa de bit (*bitrate*):** velocidad de envío de bits por segundo. Se mide en `bps`, `kbps`, `Mbps` o `Gbps` (en potencias de 10).
- **Volumen:** cantidad total transmitida en un intervalo. Cumple $\text{volumen} = \text{caudal} \times \text{tiempo}$ y se mide en bits (`b`, `kb`, `Mb`) o bytes (`B`, `kB`, `MB`).

| Prefijo decimal (SI, Sistema Internacional) | Valor | Prefijo binario (IEC, Comisión Electrotécnica Internacional) | Valor | Diferencia aproximada |
|---|---:|---|---:|---:|
| `k` (kilo) | $10^3 = 1\,000$ | `Ki` (kibi) | $2^{10} = 1\,024$ | $+2,4\,\%$ |
| `M` (mega) | $10^6$ | `Mi` (mebi) | $2^{20} = 1\,048\,576$ | $+4,9\,\%$ |
| `G` (giga) | $10^9$ | `Gi` (gibi) | $2^{30} = 1\,073\,741\,824$ | $+7,4\,\%$ |
| `T` (tera) | $10^{12}$ | `Ti` (tebi) | $2^{40}$ | $+10,0\,\%$ |
| `P` (peta) | $10^{15}$ | `Pi` (pebi) | $2^{50}$ | $+12,6\,\%$ |
| `E` (exa) | $10^{18}$ | `Ei` (exbi) | $2^{60}$ | $+15,3\,\%$ |

La memoria principal se fabrica con direcciones binarias, por eso su capacidad crece en potencias de 2 (`KiB`, `MiB`, `GiB`). La transmisión por red y los discos comerciales suelen usar potencias de 10 (`kB`, `MB`, `GB`).

> [!tip] Mini-ejemplo: bits frente a bytes al descargar un archivo
> Una conexión de $80\ \text{Mbps}$ (megabits por segundo) transfiere $80 / 8 = 10\ \text{MB/s}$ (megabytes por segundo). Para bajar un archivo de $50\ \text{MB}$ ($400\ \text{Mb}$) tarda aproximadamente $400 / 80 = 5\ \text{s}$, sin contar sobrecarga de protocolos.

### 2. Sistemas de numeración posicionales

En un sistema de **base $b$** se usan $b$ símbolos distintos ($0$ a $b-1$). Cada cifra $d_i$ multiplica a $b^i$, donde $i$ es su posición respecto a la coma fraccionaria (positiva a la izquierda y negativa a la derecha):

$$
(d_m \dots d_1 d_0 , d_{-1} d_{-2} \dots d_{-p})_b = \sum_{i=-p}^{m} d_i \, b^i
$$

En esta fórmula, $m$ es el índice de la cifra entera más alta y $p$ la cantidad de cifras tras la coma. Las cuatro bases habituales en informática y telecomunicación son:

| Base | Nombre | Símbolos (dígitos) | Relación con bits | Uso principal |
|---|---|---:|---|---|
| $b = 10$ | Decimal | `0–9` | No exacta | Lectura y cálculo cotidiano humano |
| $b = 2$ | Binaria | `0, 1` | $1$ dígito = $1$ bit | Hardware digital y lógica booleana |
| $b = 8$ | Octal | `0–7` | $1$ dígito = $3$ bits ($2^3 = 8$) | Permisos de archivo en UNIX (p. ej. `chmod 750`) |
| $b = 16$ | Hexadecimal | `0–9`, `A–F` (10–15) | $1$ dígito = $4$ bits ($2^4 = 16$) | Direcciones, colores, cabeceras y depuración |

Una misma secuencia de 32 bits cambia de sentido según cómo se interprete. Por ejemplo, `01001000 01101111 01101100 01100001` vale `0x486F6C61` en hexadecimal (el prefijo `0x` indica base hexadecimal en informática). Leída como entero equivale a $1\,215\,261\,793$, y como texto en ASCII (estándar básico de caracteres) dice `'Hola'`.

Tabla de equivalencia rápida entre decimal, octal, hexadecimal y binario:

| dec | hex | bin (4 bits) | dec | hex | bin (4 bits) | dec | oct | bin (3 bits) |
|---:|:---:|:---:|---:|:---:|:---:|---:|:---:|:---:|
| 0 | `0` | `0000` | 8 | `8` | `1000` | 0 | `0` | `000` |
| 1 | `1` | `0001` | 9 | `9` | `1001` | 1 | `1` | `001` |
| 2 | `2` | `0010` | 10 | `A` | `1010` | 2 | `2` | `010` |
| 3 | `3` | `0011` | 11 | `B` | `1011` | 3 | `3` | `011` |
| 4 | `4` | `0100` | 12 | `C` | `1100` | 4 | `4` | `100` |
| 5 | `5` | `0101` | 13 | `D` | `1101` | 5 | `5` | `101` |
| 6 | `6` | `0110` | 14 | `E` | `1110` | 6 | `6` | `110` |
| 7 | `7` | `0111` | 15 | `F` | `1111` | 7 | `7` | `111` |

### 3. Conversiones entre bases (enteros y fracción)

Para cambiar de base conviene usar tres métodos mecánicos:

1. **Hacia decimal (expansión polinómica):** suma cada dígito multiplicado por su potencia de la base.
   - `0x4A2F` $= 4\cdot 16^3 + 10\cdot 16^2 + 2\cdot 16^1 + 15\cdot 16^0 = 16\,384 + 2\,560 + 32 + 15 = 18\,991_{10}$.
   - $1{,}01_2 = 1\cdot 2^0 + 0\cdot 2^{-1} + 1\cdot 2^{-2} = 1 + 0{,}25 = 1{,}25_{10}$.
2. **Entre binario y hexadecimal u octal (agrupación directa):** como $16 = 2^4$ y $8 = 2^3$, sustituye cada grupo de 4 bits (o 3 bits) por su dígito. Rellena con ceros a la izquierda en la parte entera y a la derecha en la fraccionaria.
   - `100101000101111`$_2$ → `0100 1010 0010 1111` → `0x4A2F`.
   - `0,11001`$_2$ → `0,1100 1000` → `0x0,C8`.
3. **Desde decimal a base $b$ (divisiones y multiplicaciones):**
   - **Parte entera:** divide sucesivamente por $b$ hasta obtener cociente 0 y lee los **restos de abajo arriba**.
   - **Parte fraccionaria:** multiplica la parte fraccionaria por $b$ y anota cada entero obtenido **de arriba abajo**. Repite hasta llegar a cero o alcanzar la precisión deseada.

**Ejemplo resuelto completo:** convertir $723,65625_{10}$ a hexadecimal y binario:

- Parte entera ($723_{10}$ a base 16):
  - $723 \div 16 = 45$ con resto $3$ (cifra menos significativa).
  - $45 \div 16 = 2$ con resto $13$ (`D`).
  - $2 \div 16 = 0$ con resto $2$ (cifra más significativa). Resultado: `2D3`$_{16}$.
- Parte fraccionaria ($0,65625_{10}$ a base 16):
  - $0,65625 \times 16 = 10,5$ → anota `10` (`A`), queda $0,5$.
  - $0,5 \times 16 = 8,0$ → anota `8`, queda $0$. Resultado: `0,A8`$_{16}$.
- Combinando ambas partes y expandiendo cada dígito hexadecimal a 4 bits:

$$
723{,}65625_{10} = \text{2D3{,}A8}_{16} = 0010\,1101\,0011{,}1010\,1000_2 = 1011010011{,}10101_2
$$

Cuando el número decimal es grande, pasar primero a base 16 y luego expandir cada cifra a 4 bits evita hacer decenas de divisiones por 2.

### 4. Orden de bytes (*endianness*) y orden de red

La memoria RAM (memoria principal volátil) es una lista de bytes numerados por su dirección (`0, 1, ..., d, d+1, ...`). Si un dato ocupa 4 bytes (32 bits), como `0x3AFD4B50`, existen dos convenios para repartir sus bytes entre `d` y `d+3`:

- ***Little-endian* (extremista menor):** el **byte menos significativo** (`0x50`) va en la dirección más baja (`d`), seguido por `4B` en `d+1`, `FD` en `d+2` y `3A` en `d+3`. Lo usan los procesadores x86 (habituales en ordenadores personales) y la configuración común de ARM (arquitectura típica en móviles).
- ***Big-endian* (extremista mayor):** el **byte más significativo** (`0x3A`) va en la dirección más baja (`d`), seguido por `FD`, `4B` y `50`. Coincide con la lectura humana de izquierda a derecha.

En las comunicaciones de red se fija el **orden de red (*network byte order*)**, que casi siempre es ***big-endian***: primero viaja el byte más significativo. Si un equipo *little-endian* transmite sus bytes de memoria sin reordenarlos, un receptor *big-endian* reconstruye la palabra al revés.

![[assets/bases-de-numeracion-y-endianness-endianness.svg]]

La dirección de red **IPv4** `138.4.2.61` (etiqueta numérica de cuatro bytes que identifica un equipo en Internet) equivale a los cuatro bytes `0x8A`, `0x04`, `0x02` y `0x3D` (`0x8A04023D`). Un ordenador *little-endian* la almacena al revés en memoria (`3D 02 04 8A`). Antes de enviarla por red, el programa invierte el orden con `htonl()` (*host to network long*, para enteros de 32 bits). Para enteros de 16 bits usa `htons()` (*short*). El receptor aplica `ntohl()` o `ntohs()` (*network to host*) para recuperarlo en su convenio local. En un equipo que ya es *big-endian*, estas funciones no alteran los bytes.

En sistemas tipo UNIX (estándar **POSIX**), el tipo `uint32_t` representa un entero sin signo de 32 bits:

```c
#include <arpa/inet.h>   // prototipos POSIX de htonl / ntohl
#include <stdint.h>

uint32_t ip_host = 0x8A04023D;     // 138.4.2.61 en orden del procesador
uint32_t ip_red  = htonl(ip_host); // orden de red: 8A -> 04 -> 02 -> 3D
```

### 5. Símbolos, velocidades de transmisión y topologías básicas

Antes de viajar por un medio físico, el **conocimiento** humano o de una máquina pasa por un **emisor**. Este lo convierte en **información** (datos estructurados) y la envía como **señales** por una red hasta un **receptor**:

```mermaid
flowchart LR
    K1["Conocimiento"] --> E["Emisor"]
    E --> I["Información<br/>(bits / símbolos)"]
    I --> R["Red de comunicaciones<br/>(señales)"]
    R --> RX["Receptor"]
    RX --> K2["Conocimiento"]
```

Según cómo se coordinen emisor y receptor en el tiempo, existen dos modos de comunicación:

- **Síncrona:** ambos comparten un reloj o ritmo común en directo, como una llamada telefónica.
- **Asíncrona:** no requieren coincidir en el mismo instante, como el correo electrónico.

Según cómo se conecten los participantes, destacan tres **topologías básicas**:

- **Punto a punto (PtP):** enlaza dos extremos concretos. Puede ser bidireccional (telefonía) o unidireccional (telemetría —envío a distancia de mediciones de un sensor— o descarga desde un servidor de vídeo).
- **Punto a multipunto (PtM):** una única fuente emite hacia muchos receptores en modo unidireccional de difusión (*broadcast*), como la televisión tradicional.
- **Multipunto a multipunto (MtM):** múltiples usuarios envían y reciben a la vez entre sí, a menudo apoyados en servidores centrales (como en redes sociales o mensajería grupal).

Al transmitir bits por un enlace, los sistemas no siempre mandan solo un bit cada vez. En su lugar, agrupan $n$ bits en cada **símbolo** (una señal física distinguible entre varias posibles). El número de símbolos diferentes $M$ y la cantidad de bits por símbolo $n$ cumplen:

$$
M = 2^n, \qquad n = \log_2(M)
$$

donde $\log_2(M)$ (logaritmo en base 2) indica cuántos bits hacen falta para formar $M$ combinaciones. En otras palabras, cuenta cuántas veces hay que multiplicar $2$ por sí mismo para obtener $M$.

Cada símbolo dura $T_s$ segundos (**periodo de símbolo**) y cada bit dura $T_b$ segundos (**periodo de bit**). Con ellos se definen la **velocidad de símbolo** $V_s$ (en símbolos/s o baudios) y la **velocidad binaria de transmisión** $V_t$ (también escrita $V_b$, en bits/s o `bps`):

$$
V_s = \frac{1}{T_s}, \qquad T_s = n \cdot T_b, \qquad V_t = n \cdot V_s = \frac{1}{T_b}
$$

> [!tip] Mini-ejemplo: bits por símbolo y caudal
> Un transmisor emplea $M = 8$ símbolos distintos, así que cada símbolo transporta $n = \log_2(8) = 3$ bits. Si envía $V_s = 1\,000$ símbolos/s ($T_s = 1\ \text{ms}$, un milisegundo), cada bit dura $T_b = 1\ \text{ms}/3 \approx 0{,}333\ \text{ms}$. La velocidad binaria resultante es $V_t = 3 \times 1\,000 = 3\,000\ \text{bps}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes de unidades, bases y orden
> - **Confundir `b` (bits) y `B` (bytes) o `k` ($10^3$) y `Ki` ($2^{10}$):** una tarifa de `100 Mbps` no baja archivos a `100 MB/s`. Su ritmo real ronda los `12,5 MB/s`. Además, un disco de `1 TB` ($10^{12}$ bytes) suele mostrarse como unos `931 GiB` ($10^{12} / 2^{30}$).
> - **Confundir velocidad de símbolo (baudios) y velocidad binaria (`bps`):** solo coinciden cuando cada símbolo lleva 1 bit ($M = 2$). Si agrupa $n = 4$ bits por símbolo ($M = 16$), la velocidad en bits/s cuadruplica a la de baudios ($V_t = 4V_s$).
> - **Rellenar mal los ceros al pasar a hexadecimal:** `0,11001`$_2$ agrupado de cuatro en cuatro es `0,1100 1000` (`0x0,C8`), **no** `0,1100 0001` (`0x0,C1`). Los ceros de relleno van a la derecha tras la coma y a la izquierda antes de ella.
> - **Invertir bits dentro de cada byte al hablar de *endianness*:** *little-endian* solo invierte el orden de los **bytes** completos, nunca el orden interno de los 8 bits de cada byte (`0x3D` sigue siendo `00111101`).
> - **Fracciones decimales periódicas en binario:** igual que $1/3 = 0{,}333\dots$ no termina en base 10, $0{,}1_{10}$ es periódico en base 2 (`0,000110011...`$_2$). Por eso surgen pequeños redondeos en coma flotante (formato binario habitual para guardar números decimales).

- **Octal frente a hexadecimal:** el octal (`0o...`) solo sigue siendo común en permisos UNIX (`rwx`: lectura, escritura y ejecución, 3 bits). Cada dígito encaja con una tríada. En el resto de la ingeniería se prefiere el hexadecimal porque dos dígitos equivalen a 1 byte (8 bits).
- **Legibilidad frente a portabilidad:** el orden *little-endian* simplifica ciertas operaciones de hardware al leer un dato de distinto ancho desde la misma dirección `d`. Sin embargo, obliga a usar funciones como `htonl()` en protocolos y formatos de archivo compartidos entre máquinas distintas.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** introduce bits, bytes, caudal y volumen, y prefijos binarios del NIST (instituto estadounidense de estándares) e IEC. También cubre conversiones entre bases y el ejemplo de *endianness* sobre `138.4.2.61` con `htonl()`.
- **Introducción a la Ingeniería de Telecomunicación (INIT):** completa la tabla de prefijos hasta peta (`P`) y exa (`E`). Añade también el paso de bits a símbolos ($M = 2^n$, $V_t = nV_s$, $T_s = nT_b$), la cadena emisor-receptor y las topologías PtP, PtM y MtM. En INIT la tasa binaria suele denotarse $V_t$ o $V_b$, frente al caudal $R$ empleado en redes telemáticas.
- **Sistemas Digitales, Arquitectura y Redes:** usan hexadecimal a diario para leer instrucciones binarias ARM (arquitectura de procesadores) y volcados de memoria. También lo emplean en máscaras de red (patrones binarios que delimitan una subred) y cabeceras IP/TCP (protocolos de red) dentro de Wireshark (analizador de tráfico), siempre en *big-endian*.
- **Nota sobre erratas habituales en material docente:** al ilustrar la lectura invertida de `138.4.2.61` (`0x8A04023D`), un equipo *little-endian* almacena y envía primero `3D` (`3D 02 04 8A`), no `8A`. Asimismo, $1{,}01_2 = 1{,}25_{10}$ y $3{,}\text{C8}_{16} = 3{,}78125_{10}$.

## Conceptos Relacionados

- [[sistemas-informaticos-so-y-entornos]] — Define la memoria principal, el tamaño de palabra (bloque nativo de bits que la CPU maneja de una vez) y los buses sobre los que actúan las unidades y el orden de bytes.
- [[arquitectura-von-neumann-arm-y-traductores]] — Muestra la codificación hexadecimal de instrucciones ARM de 32 bits y su almacenamiento *little-endian* en memoria.
- [[sistema-operativo-unix-ficheros-y-permisos]] — Aplica la base octal para resumir los permisos `rwx` y el hexadecimal para leer números mágicos (marcas iniciales que identifican el tipo de archivo).
- [[representacion-de-enteros-y-coma-flotante]] — Usa el binario posicional y el hexadecimal para codificar enteros con signo y números reales IEEE 754 (estándar habitual para decimales en binario).
- [[codificacion-de-caracteres-ascii-y-unicode]] — Interpreta secuencias de bytes en hexadecimal para representar letras y símbolos de cualquier idioma.
- [[digitalizacion-de-audio-e-imagenes]] — Emplea caudal, volumen y prefijos decimales frente a binarios para calcular el peso de audio, fotos y vídeo sin comprimir.
- [[compresion-codecs-y-contenedores-multimedia]] — Usa las mismas unidades para medir el peso de un archivo antes y después de comprimir (factor y porcentaje) sin errores de escala.
- [[javascript-tipos-variables-y-control]] — Permite escribir literales en base 2 (`0b`), 8 (`0o`) y 16 (`0x`) y convertirlos con `.toString(base)`.
- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Usa bits, octetos y tasas en bit/s para medir paquetes (tamaño máximo habitual o MTU de $1\,500$ octetos) y calcular el tiempo de volcado al enlace ($L/R$).
- [[retardos-perdida-y-caudal-en-redes]] — Aplica la conversión entre bytes y bits y los prefijos decimales frente a binarios para calcular retardos y tiempos de descarga.
- [[map-ftel]] — Es el primer nodo del bloque de representación binaria y multimedia dentro del mapa de Fundamentos de los Sistemas Telemáticos.
- [[ecosistema-tic-innovacion-y-etica]] — Contextualiza cómo los emisores, redes y receptores descritos aquí sostienen los cuatro niveles de las aplicaciones TIC.
- [[leyes-empiricas-adopcion-y-tecnologias-disruptivas-tic]] — Usa estas unidades de velocidad y almacenamiento (`bps`, `GB`, `TB`, `PB`) para ilustrar el crecimiento exponencial de capacidad y datos.
- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Confronta las velocidades binarias y de símbolo con el ancho de banda en hercios y la eficiencia espectral de un enlace real.
- [[map-init]] — Conecta la representación en bits y símbolos con las topologías de comunicación y el análisis de señales en Introducción a la Ingeniería de Telecomunicación.
- [[modulacion-analogica-y-digital-basica]] — Muestra cómo los bits y símbolos digitales se codifican en cambios de amplitud, frecuencia o fase (ASK, FSK, PSK) sobre una portadora analógica.
- [[multiplexacion-fdm-tdm-y-cdm]] — Usa periodos de bit y velocidades binarias para dimensionar ranuras y líneas en tramas TDM síncronas.
- [[medios-de-transmision-guiados-y-fibra-optica]] — Explica cómo viajan los pulsos binarios por cables metálicos y fibra óptica y cómo la dispersión modal puede solaparlos.

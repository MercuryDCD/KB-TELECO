---
area: comunicaciones-y-transmision
subarea: modulacion-multiplexacion-y-canales
secondary_areas:
  - redes-y-telematica
sources: [init]
status: seed
aliases:
  - multiplexación
  - FDM
  - FDMA
  - TDM
  - TDMA
  - CDM
  - CDMA
  - trama TDM
  - códigos ortogonales
  - banda de guarda
prerequisites:
  - "[[modulacion-analogica-y-digital-basica]]"
  - "[[bases-de-numeracion-y-endianness]]"
updated: 2026-12-30
---

# Multiplexación FDM, TDM y CDM

En [[modulacion-analogica-y-digital-basica]] vimos cómo trasladar una señal a la banda útil de un canal (por ejemplo, subir audio a radio FM, modulación de frecuencia). Ahora bien, tender un cable o reservar una banda entera para cada conversación resultaría carísimo. La multiplexación permite que decenas o miles de señales compartan el mismo medio físico a la vez sin mezclarse. Esta idea sostiene enlaces de fibra óptica y espectro radioeléctrico. Se complementa con la compartición dinámica de paquetes en [[arquitectura-de-internet-y-conmutacion-de-paquetes]].

## Intuición e Invariante

Multiplexar significa combinar varias señales independientes para transportarlas simultáneamente por un único canal compartido. En el destino, un demultiplexor realiza el proceso inverso y separa cada señal para su destinatario.

Recuerda dos ideas previas. **Modular** consiste en mover una señal a otra frecuencia usando una onda portadora (según [[modulacion-analogica-y-digital-basica]]). En sistemas digitales, cada señal viaja en grupos de **bits** con duración y velocidad binaria (bits enviados por segundo) concretas (según [[bases-de-numeracion-y-endianness]]).

Imagina una sala grande donde cuatro parejas quieren charlar a la vez sin molestarse. Existen tres estrategias distintas:
1. **Por frecuencia (FDM):** cada pareja habla en un tono de voz distinto (muy grave, medio, agudo, muy agudo) mientras todos hablan todo el rato.
2. **Por tiempo (TDM):** todos usan el mismo tono normal, pero se turnan hablando un segundo cada pareja en orden fijo y repitiendo la rueda.
3. **Por código (CDM):** todos hablan a la vez y en toda la gama de tonos, con un idioma secreto distinto por pareja. Cada cerebro entiende el suyo, mientras los demás lo perciben como murmullo de fondo.

> [!important] Invariante central
> Para compartir un mismo medio físico sin interferencias, las señales deben ser **ortogonales** (independientes y sin solapamiento). Esa separación puede lograrse en **frecuencia** (FDM), en **tiempo** (TDM) o en **código** (CDM).

## Formalismo Canónico

Primero situamos las tres técnicas sobre el plano tiempo–frecuencia. Después desarrollamos las ecuaciones exactas de una trama TDM síncrona y demostramos algebraicamente cómo se separan los usuarios en CDM.

### 1. Comparación estructural: FDM, TDM y CDM

Un equipo **multiplexor (Mx)** agrupa $N$ señales de entrada en un único enlace compartido. Al otro extremo, un **demultiplexor (Dx)** las separa en las $N$ salidas originales.

| Técnica | Recurso dividido | Uso por cada canal | Separación en el receptor | Ejemplo cotidiano |
| :--- | :--- | :--- | :--- | :--- |
| **FDM** (división en frecuencia) | Frecuencia | Todo el tiempo, una banda estrecha | Filtros centrados en cada portadora $f_{pi}$ | Emisoras de radio FM, canales TV |
| **TDM** (división en tiempo) | Tiempo | Todo el ancho de banda, por turnos | Reloj sincronizado y lectura por ranura | Telefonía digital síncrona, fibra troncal |
| **CDM** (división en código) | Código | Todo el tiempo y todo el ancho de banda | Multiplicar por la clave propia $c_i$ y promediar (correlación) | Acceso móvil 3G (WCDMA, CDMA de banda ancha) y GPS |

*(Terminología: cuando varios transmisores independientes comparten el medio —como móviles enviando a una antena— se añade la letra **A** de acceso múltiple. Así aparecen **FDMA**, **TDMA** y **CDMA**).*

![[assets/multiplexacion-fdm-tdm-y-cdm-planos-y-trama.svg]]

### 2. Multiplexación por división en frecuencia (FDM)

En FDM la señal de cada usuario $x_i(t)$ se modula con su propia portadora de frecuencia $f_{pi}$. Así ocupa una franja espectral exclusiva que no se pisa con las demás.

Entre dos franjas vecinas suele dejarse un pequeño hueco vacío llamado **banda de guarda**. Así se evita que los filtros reales (que nunca cortan con pared vertical perfecta) mezclen señales adyacentes. En el destino, un banco de filtros paso banda (solo dejan pasar su franja) aísla cada canal. Después lo demodula y lo devuelve a su frecuencia original.

### 3. Multiplexación por división en tiempo (TDM) y ecuaciones de trama

En TDM síncrono, todas las entradas digitales se turnan en ranuras periódicas muy breves. La estructura repetitiva que contiene exactamente una ranura de cada uno de los $N$ canales se llama **trama** (*frame*).

Considera el caso ideal sin bits extra de control. Cada canal aporta una muestra digital ($n$ bits por instante) cada periodo $T_m$. Esto equivale a $f_m = 1/T_m$ muestras por segundo:

- **Duración de trama ($T_{\text{trama}}$):** coincide con el periodo de muestreo de cada canal.
- **Duración de ranura de canal ($T_{\text{canal}}$):** la trama se reparte por igual entre los $N$ canales.
- **Duración de bit en línea ($T_{\text{bit}}$):** cada ranura transporta $n$ bits.
- **Velocidad binaria por canal ($V_{\text{canal}}$) y en línea ($V_{\text{línea}}$):** se obtienen dividiendo los bits enviados por su duración.

$$
T_{\text{trama}} = T_m = \frac{1}{f_m}, \qquad T_{\text{canal}} = \frac{T_{\text{trama}}}{N}, \qquad T_{\text{bit}} = \frac{T_{\text{canal}}}{n} = \frac{T_{\text{trama}}}{n \cdot N}
$$

$$
V_{\text{canal}} = \frac{n}{T_{\text{trama}}} = n \cdot f_m, \qquad V_{\text{línea}} = N \cdot V_{\text{canal}} = \frac{1}{T_{\text{bit}}}
$$

Todas las duraciones se miden en segundos ($\text{s}$, o microsegundos $\mu\text{s} = 10^{-6}\text{ s}$) y las velocidades en bits por segundo ($\text{bps}$ o $\text{kbps}$).

**Ejemplo resuelto (trama TDM de la figura):** se multiplexan $N = 4$ canales digitales con $n = 3$ bits por muestra (`001`, `110`, `010`, `111`). Cada canal se muestrea cada $T_m = 125\ \mu\text{s}$ ($f_m = 1 / (125 \times 10^{-6}\text{ s}) = 8\text{ kHz}$, estándar telefónico).

1. **Duración de la trama:** $T_{\text{trama}} = T_m = 125\ \mu\text{s}$.
2. **Duración de cada canal:** $T_{\text{canal}} = 125 / 4 = 31{,}25\ \mu\text{s}$.
3. **Duración de cada bit en la línea:** $T_{\text{bit}} = 31{,}25 / 3 \approx 10{,}42\ \mu\text{s}$.
4. **Velocidad por canal:** $V_{\text{canal}} = 3 / (125 \times 10^{-6}\text{ s}) = 24\,000\text{ bps} = 24\text{ kbps}$.
5. **Velocidad total en línea:** $V_{\text{línea}} = 4 \times 24\text{ kbps} = 96\text{ kbps}$ (que coincide con $1 / T_{\text{bit}}$).

*(En redes reales, cada trama añade bits de sincronización y control llamados **sobrecarga de control** o *overhead*. Así el receptor localiza el inicio exacto del primer canal, `Ch1` en la figura).*

### 4. Multiplexación por división en código (CDM) y ortogonalidad

En CDM los emisores superponen sus señales en el mismo instante y en toda la banda de frecuencia disponible. Cada usuario multiplica su dato por una secuencia única de signos llamada **código** ($c_i$, formada típicamente por valores $+1$ y $-1$).

Considera dos códigos $c_1$ y $c_2$ de longitud $L$ (con elementos indexados por $k$). Son **ortogonales** si su producto interno (multiplicar y sumar) vale **cero**. En cambio, el producto de cada código consigo mismo vale $L$:

$$
\sum_{k=1}^{L} c_1[k] \cdot c_2[k] = 0, \qquad \sum_{k=1}^{L} c_i[k] \cdot c_i[k] = L
$$

En tiempo continuo sobre un intervalo de símbolo $T_s$ (la duración de cada dato enviado), la suma pasa a ser una integral: $\int_0^{T_s} c_1(t)\,c_2(t)\,dt = 0$.

Si ambos emisores envían simultáneamente los valores $x_1$ y $x_2$, la señal sumada en el canal es $y[k] = x_1\,c_1[k] + x_2\,c_2[k]$. El receptor 1 multiplica $y[k]$ por su código $c_1[k]$, suma los $L$ términos y divide por $L$:

$$
\frac{1}{L}\sum_{k=1}^{L} y[k]\,c_1[k] = \frac{1}{L}\Bigl(x_1 \underbrace{\sum_{k=1}^{L} c_1[k]^2}_{L} + x_2 \underbrace{\sum_{k=1}^{L} c_2[k]c_1[k]}_{0}\Bigr) = x_1
$$

**Mini-ejemplo numérico (CDM con $L = 2$):** elegimos los códigos ortogonales $c_1 = [+1,\ +1]$ y $c_2 = [+1,\ -1]$. El usuario 1 quiere enviar $x_1 = +1$ y el usuario 2 envía $x_2 = -1$.
- **Señales codificadas:** $x_1 c_1 = [+1,\ +1]$ y $x_2 c_2 = [-1,\ +1]$.
- **Suma en el canal:** $y = [1-1,\ 1+1] = [0,\ +2]$.
- **Receptor 1 (multiplica por $c_1$ y promedia):** $\bigl(0\cdot(+1) + 2\cdot(+1)\bigr) / 2 = +1 = x_1$.
- **Receptor 2 (multiplica por $c_2$ y promedia):** $\bigl(0\cdot(+1) + 2\cdot(-1)\bigr) / 2 = -1 = x_2$.

Aunque las señales iban sumadas en el aire, cada receptor rescata su dato intacto y anula exactamente el del otro usuario.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre multiplexación
> - **Creer que CDM multiplica $c_1(t) \cdot c_2(t) = 0$ en cada instante:** con signos $+1$ y $-1$, el producto puntual da $+1$ o $-1$. Lo que se anula es la **suma o integral acumulada** sobre todo el símbolo (correlación).
> - **Despreciar las bandas de guarda en FDM:** sin márgenes vacíos entre portadoras, los bordes de filtro se solapan. Eso provoca diafonía (cruce entre canales vecinos) o interferencia.
> - **Confundir TDM síncrono con conmutación de paquetes:** el TDM clásico asigna turnos fijos aunque un usuario calle y malgasta huecos vacíos. La compartición estadística de paquetes (reparto dinámico según quién tiene datos) aprovecha ese espacio.
> - **Olvidar la sobrecarga de control en enlaces reales:** $V_{\text{línea}} = N V_{\text{canal}}$ da solo el valor útil. Una trama real añade bits de alineación y señalización que elevan la tasa de línea.

- **Compromiso de sincronización:** TDM y CDM ortogonal exigen alinear los relojes con gran precisión. En móviles reales (a distintas distancias) se usan códigos conocidos con aspecto de ruido (**pseudoaleatorios**). También se ajusta la potencia para que ninguno tape a los demás.
- **Compromiso velocidad frente a complejidad:** subdividir cada dato en $L$ cambios rápidos en CDM ensancha el espectro (**espectro ensanchado**). A cambio, resiste mejor las interferencias estrechas y evita planificar canales rígidos.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** introduce FDM, TDM y CDM como piezas clave para rentabilizar cables submarinos y espectro radioeléctrico. Presenta la trama TDM de cuatro canales (`001`, `110`, `010`, `111`) con $T_{\text{trama}} = 125\ \mu\text{s}$ y el esquema de dos emisores en CDM con códigos ortogonales.
- **Precisiones frente a esquemas simplificados:** los apuntes de origen resumen la ortogonalidad CDM como `c₁(t) x c₂(t) = 0`. Aquí la precisaremos como correlación nula en un símbolo ($\sum c_1[k]c_2[k] = 0$), evitando suponer anulación instantánea.
- **Redes, Comunicaciones Ópticas y Sistemas Móviles:** amplían FDM a **WDM** (multiplexación por longitud de onda en fibra) y **OFDM/OFDMA** (subportadoras ortogonales en Wi-Fi, 4G y 5G). También estudian la jerarquía TDM telefónica (**PDH/SDH**), cuya trama europea **E1** une 30 canales de voz de $64\text{ kbps}$ y 2 de control ($2{,}048\text{ Mbps}$).

## Conceptos Relacionados

- [[modulacion-analogica-y-digital-basica]] — Proporciona la traslación en frecuencia imprescindible para ubicar cada canal FDM en su portadora $f_{pi}$.
- [[bases-de-numeracion-y-endianness]] — Define los bits, periodos ($T_b$) y velocidades binarias ($V_b$) con los que se calculan las ranuras y tasas de una trama TDM.
- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Establece el ancho de banda y la capacidad finita que la multiplexación busca repartir y rentabilizar.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Formaliza en álgebra lineal la idea de vectores y señales ortogonales ($\langle c_i, c_j \rangle = 0$) que hace posible separar usuarios en CDM.
- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Contrasta la reserva fija de canales (como en TDM/circuitos) con la multiplexación estadística que aprovecha huecos vacíos en Internet.
- [[redes-celulares-y-evolucion-movil]] — Aplica FDMA, TDMA y CDMA en las generaciones 1G, 2G y 3G antes de evolucionar hacia subportadoras ortogonales OFDMA en 4G y 5G.
- [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] — Emplea multiplexación TDM y enlaces ópticos SDH para agrupar cientos de llamadas en la red troncal telefónica.
- [[redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx]] — Aplica FDM para separar voz, subida y bajada en ADSL y TDM/TDMA para compartir un árbol pasivo GPON entre 32 viviendas.
- [[redes-inalambricas-wifi-ieee-802-11]] — Muestra la evolución desde espectro ensanchado DSSS hacia subportadoras ortogonales OFDM y OFDMA en las generaciones IEEE 802.11.
- [[map-init]] — Conecta la multiplexación del medio físico con la modulación y la conmutación dentro del mapa de Introducción a la Ingeniería de Telecomunicación.

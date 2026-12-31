---
area: redes-y-telematica
subarea: arquitectura-internet-y-prestaciones
secondary_areas: []
sources:
  - ftel
status: seed
aliases:
  - retardo nodal
  - retardo extremo a extremo
  - intensidad de tráfico
  - pérdida de paquetes
  - packet loss
  - caudal eficaz
  - throughput
  - cuello de botella
  - RTT
  - Round Trip Time
  - traceroute
prerequisites:
  - "[[arquitectura-de-internet-y-conmutacion-de-paquetes]]"
  - "[[bases-de-numeracion-y-endianness]]"
updated: 2026-12-30
---

# Retardos, Pérdida y Caudal en Redes

Esta nota cuantifica las prestaciones de una red de conmutación de paquetes tras estudiar su estructura en [[arquitectura-de-internet-y-conmutacion-de-paquetes]]. Saber que los mensajes viajan en trozos no basta. Necesitamos saber si una videollamada irá fluida o cuánto tardará una descarga. Aquí dividimos el tiempo total en cuatro retardos independientes y explicamos cuándo se pierden paquetes al llenarse las colas. También calculamos la velocidad real limitada por el enlace más lento.

## Intuición e Invariante

Cuando un paquete cruza una red desde el emisor hasta el receptor, acumula cuatro demoras en cada salto. El enrutador lee la cabecera, el paquete espera su turno, vuelca sus bits al enlace y viaja físicamente por el cable o el aire. Además, la velocidad real de una descarga nunca puede superar al tramo más estrecho del camino.

Recuerda dos ideas previas. Cada mensaje se divide en **paquetes** (bloques con dirección destino) y cada enrutador (*router*) espera a recibir el bloque entero antes de reenviarlo (ver [[arquitectura-de-internet-y-conmutacion-de-paquetes]]). El tamaño en **bits** (ceros y unos) se obtiene multiplicando los **bytes** u octetos por ocho (ver [[bases-de-numeracion-y-endianness]]).

Piensa en un peaje de autopista con diez coches haciendo fila. Cada coche tarda un poco en pagar (procesamiento) y espera su turno detrás de los demás (cola). Luego tarda unos segundos en cruzar la barrera (transmisión) y recorre la carretera hasta la siguiente estación (propagación). Si llegan más coches por minuto de los que caben por la barrera, la fila se desborda y los nuevos quedan fuera (pérdida de paquetes). Por muy ancha que sea la autopista después, el flujo de salida lo marca la cabina más lenta (cuello de botella).

El invariante clave separa **dos velocidades distintas** y **dos límites distintos**. El retardo de transmisión depende del tamaño del paquete y la capacidad del enlace. En cambio, la propagación solo depende de la distancia y el medio físico. Por su parte, la congestión aparece cuando el ritmo de entrada se acerca o supera la capacidad de salida.

## Formalismo Canónico

Primero separamos los cuatro retardos de un solo salto y los sumamos a lo largo de toda la ruta. Después analizamos el crecimiento de las colas, el descarte de paquetes, la medida real de ida y vuelta y el caudal eficaz.

### 1. Los cuatro componentes del retardo nodal

Cada vez que un paquete atraviesa un *router* y su enlace de salida, sufre un **retardo nodal**:

$$
d_{\text{nodal}} = d_{\text{proc}} + d_{\text{cola}} + d_{\text{trans}} + d_{\text{prop}}
$$

donde cada término se mide en segundos ($\text{s}$):

> [!note] Desglose del retardo nodal
> - **Retardo de procesamiento ($d_{\text{proc}} > 0$):** tiempo que tarda el *router* en revisar la cabecera y buscar el enlace de salida en su tabla. Suele ser muy pequeño (microsegundos o menos; en problemas idealizados se desprecia como $d_{\text{proc}} \approx 0$).
> - **Retardo de espera en cola ($d_{\text{cola}} \ge 0$):** tiempo que aguarda el paquete en la cola de salida (*buffer*) hasta que le toca transmitirse. Es el único término variable según el tráfico; si la cola está vacía vale $0$.
> - **Retardo de transmisión ($d_{\text{trans}} > 0$):** tiempo necesario para volcar todos los bits del paquete al enlace. Se calcula como $d_{\text{trans}} = L / R$, donde $L$ es la longitud del paquete en bits y $R$ la capacidad en bits por segundo ($\text{bit/s}$).
> - **Retardo de propagación ($d_{\text{prop}} > 0$):** tiempo que tarda un solo bit en recorrer físicamente el enlace de principio a fin. Se calcula como $d_{\text{prop}} = \text{long} / v$. Aquí $\text{long}$ es la longitud en metros y $v$ la velocidad del medio (entre $2 \times 10^8\,\text{m/s}$ en cobre o fibra y $3 \times 10^8\,\text{m/s}$ en el vacío).

**Pies en la tierra:** aumentar $R$ (contratar más capacidad) encoge $d_{\text{trans}}$, pero deja intacto $d_{\text{prop}}$. Un bit sigue tardando unos $5\,\text{ms}$ (milisegundos, es decir, milésimas de segundo) en cruzar $1\,000\,\text{km}$ de fibra óptica.

### 2. Retardo extremo a extremo en una ruta de $N$ enlaces

Supón una ruta con $N$ enlaces numerados $1, 2, \dots, N$ y $N - 1$ *routers* intermedios entre el origen $A$ y el destino $B$. Usamos el superíndice $i$ (entre $1$ y $N$) como etiqueta para identificar en qué enlace o *router* ocurre cada retardo; **no es un exponente**.

El primer enlace sale directamente de $A$, por lo que **no** incluye procesamiento ni espera en cola de un *router*. Cada enlace posterior $i = 2, \dots, N$ sí nace en un *router* que añade ambos términos.

El **retardo mínimo** ocurre cuando todas las colas están vacías ($d_{\text{cola}}^i = 0$):

$$
d_{A\to B}^{\min} = d_{\text{trans}}^1 + d_{\text{prop}}^1 + \sum_{i=2}^{N} \left( d_{\text{proc}}^i + d_{\text{trans}}^i + d_{\text{prop}}^i \right)
$$

Si $d_{\text{cola}}^i$ representa ahora la espera **media** en el *router* que transmite por el enlace $i$, el **retardo medio** extremo a extremo es:

$$
d_{A\to B}^{\text{med}} = d_{\text{trans}}^1 + d_{\text{prop}}^1 + \sum_{i=2}^{N} \left( d_{\text{proc}}^i + d_{\text{cola}}^i + d_{\text{trans}}^i + d_{\text{prop}}^i \right)
$$

**Ejemplo resuelto (retardo total sin colas):** un paquete de $L = 1\,000$ octetos ($8\,000\,\text{bits}$) viaja de $A$ a $B$ por $N = 3$ enlaces iguales (2 *routers* intermedios). Cada enlace tiene $R = 4\,\text{Mbit/s} = 4 \times 10^6\,\text{bit/s}$ (millones de bits por segundo), $\text{long} = 100\,\text{km} = 10^5\,\text{m}$ y $v = 2 \times 10^5\,\text{km/s} = 2 \times 10^8\,\text{m/s}$. Despreciamos el procesamiento ($d_{\text{proc}} \approx 0$) y suponemos colas vacías ($d_{\text{cola}} = 0$):

$$
d_{\text{trans}} = \frac{8 \times 10^3\,\text{bits}}{4 \times 10^6\,\text{bit/s}} = 2\,\text{ms}
$$

$$
d_{\text{prop}} = \frac{100\,\text{km}}{2 \times 10^5\,\text{km/s}} = 0{,}5\,\text{ms}
$$

$$
d_{A\to B} = (d_{\text{trans}} + d_{\text{prop}}) + 2 \cdot (0 + 0 + d_{\text{trans}} + d_{\text{prop}}) = 2{,}5 + 2 \times 2{,}5 = 7{,}5\,\text{ms}
$$

![[assets/retardos-perdida-y-caudal-en-redes-cronograma-total.svg]]

### 3. Intensidad de tráfico, colas y pérdida de paquetes

Para saber si una cola de salida se mantendrá despejada o colapsará, se define la **intensidad de tráfico** adimensional (sin unidades):

$$
\rho = \frac{a \cdot L}{R}
$$

donde:
- $a$ es la tasa media de llegada de paquetes a la cola ($\text{paq/s}$).
- $L$ es la longitud media de cada paquete ($\text{bits}$). Así, $a \cdot L$ equivale al ritmo medio de bits entrantes ($\text{bit/s}$).
- $R$ es la capacidad de salida del enlace ($\text{bit/s}$).

El comportamiento de la espera media $d_{\text{cola}}$ se agrupa en tres regímenes:

- **$\rho = aL/R \approx 0$ (carga ligera):** casi nunca hay paquetes delante; $d_{\text{cola}}$ es cero o despreciable.
- **$\rho = aL/R \to 1$ (alta carga):** pequeñas ráfagas se solapan y la espera crece rápido. En un modelo teórico de cola infinita, la espera media crece sin límite (tiende a infinito) al acercarse a $1$.
- **$\rho = aL/R > 1$ (congestión):** llegan más bits por segundo de los que el enlace puede sacar. La cola se llena de forma sostenida.

En un *router* real, la memoria de cola (*buffer*) tiene capacidad **finita**. Si llega un paquete cuando la cola está llena, el *router* lo descarta (**pérdida de paquetes**). Ese paquete nunca alcanza el destino; si la aplicación exige entrega fiable, el emisor deberá retransmitirlo. Por eso, al aumentar $\rho = aL/R$, la tasa media de salida ($a_c$) queda siempre por debajo de la de entrada ($a$).

![[assets/retardos-perdida-y-caudal-en-redes-cola-y-perdida.svg]]

### 4. Medida práctica de rutas y retardos: RTT y `traceroute`

El **retardo de ida y vuelta** (**RTT**, *Round Trip Time*) mide cuánto tarda un paquete pequeño en ir al nodo consultado y recibir respuesta. La utilidad `traceroute` descubre los *routers* intermedios y mide su RTT usando el contador de saltos de la cabecera.

El origen lanza paquetes de prueba (sondas) limitando sucesivamente los saltos permitidos a $1, 2, 3, \dots$. Cada *router* resta uno al contador. Cuando este llega a cero, avisa al origen, que anota la dirección y el tiempo transcurrido (habitualmente tres medidas por salto). En una ruta real desde Madrid hasta Massachusetts, el RTT ronda $1{,}5\,\text{ms}$ dentro de España. Sube a unos $24$–$39\,\text{ms}$ en Europa y se dispara hasta $126$–$136\,\text{ms}$ al cruzar el enlace transoceánico.

### 5. Caudal eficaz (*throughput*) y cuello de botella

El **caudal eficaz** ($C_{\text{ef}}$, o *throughput*) es la tasa real a la que llegan los datos de extremo a extremo durante un tiempo $T$. Si el receptor recibe $B$ bits en $T$ segundos:

$$
C_{\text{ef}} = \frac{B}{T}
$$

Supón que un servidor ($R_S$) envía datos a un cliente ($R_C$) por un núcleo sin congestión. El caudal eficaz queda limitado por el tramo más estrecho (**cuello de botella**):

$$
C_{\text{ef}} \le \min\{R_S,\, R_C\}
$$

En general, con $N$ enlaces de capacidades $R_1, R_2, \dots, R_N$ sin tráfico competidor, el tope es $\min\{R_1, \dots, R_N\}$. Si $M$ conexiones comparten un enlace central de capacidad $R$, cada una recibe cerca de $R / M$ en reparto equitativo. Así, el cuello de botella efectivo pasa a ser $\min\{R_S,\, R_C,\, R/M\}$. Además del ancho de banda físico, influyen el tráfico ajeno y los protocolos usados.

**Ejemplo resuelto (descarga mínima):** un servidor con $R_S = 2\,\text{Mbit/s}$ sirve un archivo de $4\,\text{MB}$ (4 megabytes, $4 \times 10^6$ bytes en prefijos decimales) a un cliente con $R_C = 1\,\text{Mbit/s}$. El cuello de botella es $\min\{2, 1\} = 1\,\text{Mbit/s} = 10^6\,\text{bit/s}$. El tiempo mínimo teórico de descarga es:

$$
T_{\min} = \frac{B}{C_{\text{ef, máx}}} = \frac{4 \times 10^6 \times 8\,\text{bits}}{10^6\,\text{bit/s}} = 32\,\text{s}
$$

Si la descarga tarda mucho más de $32\,\text{s}$, suele haber congestión en algún tramo compartido. También influyen pérdidas con retransmisiones, retardos altos o límites del servidor y del protocolo.

### 6. Resumen de notación y unidades

| Magnitud | Símbolo | Unidad habitual |
| :--- | :--- | :--- |
| Retardo de procesamiento, cola, transmisión y propagación | $d_{\text{proc}},\, d_{\text{cola}},\, d_{\text{trans}},\, d_{\text{prop}}$ | segundo ($\text{s}$) o ms |
| Capacidad de un enlace | $R$ | $\text{bit/s}$ |
| Velocidad de propagación en el medio | $v$ | $\text{m/s}$ |
| Longitud física de un enlace | $\text{long}$ | metro ($\text{m}$) |
| Longitud de un paquete | $L$ | bit ($\text{bit}$) |
| Tasa media de llegada / salida de paquetes | $a,\, a_c$ | $\text{paq/s}$ |
| Caudal eficaz (*throughput*) | $C_{\text{ef}}$ | $\text{bit/s}$ |

## Trampas, Supuestos y Compromisos

> [!warning] Errores clásicos al calcular prestaciones
> - **Mezclar bytes con bits o kilómetros con metros:** convierte siempre $L$ y $B$ a bits ($\times 8$) antes de dividir por $R$ en $\text{bit/s}$. Expresa también $\text{long}$ y $v$ en la misma unidad ($\text{m}$ y $\text{m/s}$, o $\text{km}$ y $\text{km/s}$).
> - **Sumar $d_{\text{proc}}$ y $d_{\text{cola}}$ en el primer enlace:** un paquete sale del origen $A$ sin pasar por ningún *router* previo. Con $N$ enlaces hay $N$ transmisiones y $N$ propagaciones, pero solo $N - 1$ procesamientos y esperas en cola.
> - **Creer que $aL/R < 1$ impide perder paquetes:** aunque el promedio diario esté por debajo de $1$, las ráfagas instantáneas llenan colas pequeñas y provocan descartes.
> - **Confundir caudal de pico con caudal eficaz:** el caudal contratado mide el máximo del enlace de acceso ($R_C$). El caudal eficaz real ($C_{\text{ef}}$) cae si el servidor es lento o se comparte el núcleo. También baja por las cabeceras de protocolo (datos de control de cada paquete).

- **Cola (*buffer*) grande frente a cola pequeña:** una cola enorme evita descartes ante ráfagas cortas, pero añade muchísima **latencia** (retardo total percibido) al llenarse (*bufferbloat*). Una cola corta mantiene retardos bajos a costa de descartar paquetes antes para avisar a los emisores.
- **Asimetría de rutas e interpretación de `traceroute`:** el RTT no siempre es el doble del retardo unidireccional porque ida y vuelta pueden seguir rutas distintas. Un pico aislado en un salto intermedio suele indicar que ese *router* prioriza poco responder sondas, no que frene el tráfico real.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** sigue el marco de Kurose y Ross (apartado 1.4) con la notación española $d_{\text{proc}}$, $d_{\text{cola}}$, $d_{\text{trans}}$, $d_{\text{prop}}$, $\text{long}$, $v$ y $C_{\text{ef}}$. Destaca el cronograma total, las colas finitas y un `traceroute` desde la Universidad Politécnica de Madrid (UPM) hasta Massachusetts. También incluye el ejemplo de un archivo de audio comprimido MP3 de $4\,\text{MB}$.
- **Matiz sobre la curva de espera en cola:** las transparencias dibujan una curva sigmoide (en forma de «S» tumbada) porque reflejan una cola finita real. El retardo se aplana cuando la cola se llena y el exceso se descarta. Esta nota añade la curva teórica de cola infinita (proporcional a $\rho / (1 - \rho)$, que crece sin límite en $aL/R = 1$) para enlazar con teoría de colas.
- **Teoría de Redes y Telemática avanzada:** suelen denotar la intensidad de tráfico por $\rho = \lambda / \mu$ (con $\lambda = a$ y $\mu = R/L$), la longitud por $d$ y la velocidad por $s$ o $c$. El significado físico es idéntico.

## Conceptos Relacionados

- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Introduce los sistemas finales, *routers*, enlaces y el mecanismo de almacenamiento y reenvío sobre el que se miden los cuatro retardos.
- [[bases-de-numeracion-y-endianness]] — Aclara las unidades de caudal y volumen y la diferencia entre prefijos decimales ($\text{MB} = 10^6\,\text{B}$) y binarios ($\text{MiB} = 2^{20}\,\text{B}$).
- [[arquitectura-de-protocolos-y-capas]] — Detalla las cabeceras que añade cada capa al envolver los datos (encapsulación) y que aumentan el tamaño efectivo en $L/R$.
- [[protocolo-http-y-sistema-dns]] — Aplica el `RTT` y el tiempo de transmisión para comparar descargas web (HTTP) no persistentes, secuenciales y con envío encadenado (*pipelining*).
- [[medios-de-transmision-guiados-y-fibra-optica]] — Detalla la física del cobre, coaxial y fibra óptica por los que viaja la señal a unos $2 \times 10^8\,\text{m/s}$.
- [[antenas-radioenlaces-y-comunicaciones-satelitales]] — Ilustra el impacto extremo de la distancia en el retardo de propagación y el `RTT` en satélites geoestacionarios.
- [[redes-celulares-y-evolucion-movil]] — Muestra cómo 5G combina estaciones base integradas y *edge computing* para reducir el retardo extremo a extremo por debajo de $5\text{ ms}$.
- [[redes-inalambricas-wifi-ieee-802-11]] — Ejemplifica cómo la contienda por el medio compartido (CSMA/CA), las cabeceras y las confirmaciones ACK recortan el caudal efectivo Wi-Fi respecto a su tasa nominal.
- [[map-ftel]] — Es el segundo nodo del bloque de Internet, capas y protocolos de aplicación dentro del mapa de Fundamentos de los Sistemas Telemáticos.

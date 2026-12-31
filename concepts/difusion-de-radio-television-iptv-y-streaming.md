---
area: redes-y-telematica
subarea: redes-de-acceso-y-telecomunicacion
secondary_areas:
  - comunicaciones-y-transmision
sources: [init]
status: seed
aliases:
  - radiodifusión
  - broadcast
  - TDT
  - televisión digital terrestre
  - DVB-T
  - múltiplex TDT
  - IPTV
  - televisión IP
  - multicast
  - multidifusión
  - streaming
  - OTT
  - unicast
  - CDN
  - streaming adaptativo
prerequisites:
  - "[[compresion-codecs-y-contenedores-multimedia]]"
  - "[[espectro-radioelectrico-y-propagacion]]"
  - "[[arquitectura-de-internet-y-conmutacion-de-paquetes]]"
updated: 2026-12-30
---

# Difusión de Radio y Televisión, IPTV y Streaming

En [[compresion-codecs-y-contenedores-multimedia]] vimos que comprimir vídeo reduce su tasa desde más de un gigabit por segundo hasta pocos megabits por segundo. Sin embargo, entregar un mismo programa a millones de personas a la vez plantea retos de red muy distintos según el canal elegido. Esta nota compara tres modelos audiovisuales: la **difusión tradicional** por aire y satélite (como la **TDT**, Televisión Digital Terrestre), la **televisión sobre Protocolo de Internet gestionada (IPTV)** y el ***streaming* OTT** (retransmisión sobre el Internet libre, *Over-The-Top*). Así enlaza el viaje de las ondas por el aire ([[espectro-radioelectrico-y-propagacion]]), las redes de operador ([[arquitectura-de-redes-de-telecomunicacion-y-rtc]]) e Internet público ([[arquitectura-de-internet-y-conmutacion-de-paquetes]]).

## Intuición e Invariante

Llevar radio o televisión al público sigue tres modelos: emitir al aire para cualquier antena, copiar un flujo único por la red privada de un operador, o enviar una copia individual por Internet. Cada enfoque decide quién garantiza la calidad y cuánto crece el tráfico al sumar audiencia.

Recuerda tres ideas previas. Los **códecs** (algoritmos que comprimen audio y vídeo) reducen el vídeo a pocos megabits por segundo para que quepa en canales reales (según [[compresion-codecs-y-contenedores-multimedia]]). Las ondas de radio terrestres y los satélites cubren regiones enteras sin tender cables (según [[espectro-radioelectrico-y-propagacion]] y [[antenas-radioenlaces-y-comunicaciones-satelitales]]). Por último, Internet público funciona con paquetes de mejor esfuerzo sin reservar velocidad fija (según [[arquitectura-de-internet-y-conmutacion-de-paquetes]]).

Imagina tres maneras de repartir un periódico a cien mil lectores. La primera proyecta las páginas en una pantalla gigante visible desde toda la ciudad. Cuesta igual si la miran diez personas o cien mil, pero todos ven lo mismo a la vez (**difusión tradicional**). La segunda manda un solo camión a cada barrio y fotocopia allí los ejemplares pedidos por esos vecinos (**IPTV**). La tercera envía un mensajero en moto puerta a puerta para cada lector. Así cada uno elige el capítulo que quiere y cuándo verlo, pero las calles se atascan si todos piden a la vez (***streaming* por Internet**).

> [!important] Invariante central
> Existe un compromiso inevitable entre **escalabilidad masiva** y **libertad interactiva**. Emitir un solo flujo para todos (*broadcast*) escala gratis a millones de espectadores, pero impone una parrilla lineal. En cambio, el envío individual uno a uno por Internet permite ver contenido a la carta, pero multiplica el tráfico proporcionalmente a la audiencia.

## Formalismo Canónico

Primero detallamos el funcionamiento técnico de los tres modelos de entrega audiovisual. Después comparamos sus propiedades operativas y calculamos el tráfico de red en un evento masivo.

### 1. Difusión tradicional (*broadcast*) por redes terrenales y satélite

La **difusión** (*broadcast*) es una comunicación **punto a multipunto** (un emisor hacia todos los receptores en cobertura) y **unidireccional**. La antena doméstica solo recibe señal y no envía peticiones de vuelta a la torre emisora.

- **Radio tradicional:** emplea difusión analógica **AM** (amplitud modulada, en onda media o banda **MF**, frecuencias medias) y **FM** (frecuencia modulada, en banda **VHF**, muy alta frecuencia, entre $87{,}5$ y $108\text{ MHz}$, megahercios). Su evolución digital terrestre es **DAB/DAB+** (*Digital Audio Broadcasting*).
- **Televisión Digital Terrestre (TDT):** en Europa usa los estándares **DVB-T / DVB-T2** (*Digital Video Broadcasting – Terrestrial*) en la banda **UHF** (ultraalta frecuencia, hoy $470\text{--}694\text{ MHz}$ tras ceder frecuencias superiores a 4G y 5G). Gracias a generaciones sucesivas de códecs de vídeo (**MPEG-2**, **H.264** y **HEVC**), en un único canal radioeléctrico de $8\text{ MHz}$ caben varios canales digitales agrupados en un **múltiplex** (de unos $20\text{--}35\text{ Mbps}$, megabits por segundo). Para resistir los rebotes entre edificios, la TDT utiliza modulación **OFDM** (cientos o miles de frecuencias paralelas ortogonales que no interfieren entre sí).
- **Difusión por satélite (DVB-S / DVB-S2):** sustituye las torres terrestres por un satélite geoestacionario (habitualmente en **banda Ku**, franja satelital en torno a $12\text{ GHz}$ vista en [[antenas-radioenlaces-y-comunicaciones-satelitales]]). Resulta ideal para llevar televisión a zonas rurales sin cobertura terrestre.

Su mayor virtud es que la potencia y el ancho de banda emitidos son **constantes**: añadir un millón de televisores sintonizados no genera ni un bit extra en el transmisor. Sus límites son la falta de canal de retorno nativo y la escasez de espectro radioeléctrico.

### 2. Televisión sobre IP gestionada (IPTV)

La **IPTV** (*Internet Protocol Television*) entrega canales de televisión sobre la **red IP privada y gestionada de un operador** de banda ancha, **separada del Internet abierto**. En el hogar, el *router* (equipo que encamina paquetes) dirige el tráfico de televisión a un **descodificador** (*set-top box*) conectado al televisor.

> [!note] Claves técnicas de IPTV: multidifusión (*multicast*) y QoS
> - **Multidifusión (*multicast*) en directo:** la **cabecera IPTV** emite un único flujo por canal hacia la red troncal. Los *routers* y nodos locales solo duplican ese flujo hacia las viviendas suscritas al canal. El cambio de canal se gestiona con el protocolo **IGMP** (*Internet Group Management Protocol*).
> - **Calidad de servicio (QoS) garantizada:** al circular por la red controlada del operador, el vídeo tiene prioridad frente a descargas web. Así logra retardo bajo, cambio de canal rápido y estabilidad sin congestiones externas.
> - **Interactividad integrada:** como el acceso IP es bidireccional, IPTV combina canales lineales con vídeo bajo demanda (**VoD**, *Video on Demand*), pausa del directo y grabación en red.

### 3. Retransmisión por Internet (*streaming* OTT)

El ***streaming* por Internet** (**OTT**, *Over-The-Top*, porque opera «por encima» de cualquier operador sin acuerdos de red) distribuye audio y vídeo sobre el **Internet público de mejor esfuerzo** (*best-effort*). Funciona en navegadores, móviles o televisores conectados.

- **Entrega unidifusión (*unicast*):** cada espectador abre su propia conexión individual (uno a uno) y recibe su copia privada. Suele usar el protocolo web de petición y respuesta **HTTP/HTTPS** (visto en [[protocolo-http-y-sistema-dns]]) sobre transporte fiable **TCP** o sobre **QUIC** (transporte moderno de baja latencia).
- **Redes de distribución de contenidos (CDN, *Content Delivery Networks*):** para evitar que el servidor origen colapse enviando millones de copias, se replican los vídeos en servidores caché repartidos cerca de los usuarios (a menudo dentro de los propios proveedores de acceso, **ISP**, *Internet Service Providers*).
- **Tasa binaria adaptativa (ABR, *Adaptive Bitrate Streaming*):** estándares de vídeo troceado por HTTP como **HLS** (*HTTP Live Streaming*) o **MPEG-DASH** dividen el programa en segmentos cortos (de $2$ a $6$ segundos) codificados en varias calidades. El reproductor llena una memoria temporal (**búfer**) y pide cada bloque con mayor o menor resolución según la velocidad real disponible en ese segundo.

```mermaid
flowchart LR
    subgraph BR["1. Difusión tradicional (TDT / Satélite)"]
        EM1["Emisor / Múltiplex<br/>(1 flujo por aire)"] --> ANT1["Antena TV 1"]
        EM1 --> ANT2["Antena TV 2"]
        EM1 --> ANT3["Antena TV N"]
    end
    subgraph IP["2. IPTV gestionada (Multicast + QoS)"]
        CAB["Cabecera IPTV<br/>(1 flujo troncal)"] --> NOD["Red IP del operador<br/>(replica en nodo local)"]
        NOD --> STB1["Descodificador 1"]
        NOD --> STB2["Descodificador 2"]
    end
    subgraph OTT["3. Streaming OTT (Unicast + CDN)"]
        ORI["Servidor origen"] --> CDN["Nodo CDN cercano<br/>(Internet best-effort)"]
        CDN --> U1["Flujo HTTP 1"]
        CDN --> U2["Flujo HTTP 2"]
        CDN --> U3["Flujo HTTP N"]
    end
```

### 4. Comparativa estructural y ejemplo cuantitativo de tráfico

La tabla compara las propiedades clave de las tres arquitecturas (donde $N$ es el número de espectadores simultáneos):

| Criterio | Difusión tradicional (TDT / Satélite) | IPTV gestionada | *Streaming* por Internet (OTT) |
| :--- | :--- | :--- | :--- |
| **Tipo de entrega** | *Broadcast* (uno a todos) | *Multicast* (directo) y *unicast* (VoD) | *Unicast* (uno a uno) apoyado en CDN |
| **Red soporte** | Espectro radio (UHF / satélite Ku) | Red IP privada gestionada del operador | Internet público (*best-effort*) |
| **Calidad de servicio (QoS)** | Muy estable en cobertura despejada | Garantizada por el operador | Sin garantía estricta (compensada con ABR y búfer) |
| **Canal de retorno / a la carta** | No nativo (parrilla lineal) | Sí (VoD, pausa, grabación en red) | Sí (catálogo global a la carta y multidispositivo) |
| **Retardo respecto al directo** | Muy bajo (unos $1\text{--}3\text{ s}$) | Bajo (unos $2\text{--}5\text{ s}$) | Alto (unos $15\text{--}45\text{ s}$ por segmentos y búfer) |
| **Crecimiento del tráfico con $N$** | Constante (no crece con $N$) | Constante en núcleo; lineal en acceso | Lineal con $N$, aliviado en núcleo por CDN |

**Ejemplo resuelto (tráfico troncal durante un partido en directo):** supongamos $N = 100\,000$ espectadores viendo un partido comprimido a $R_v = 5\text{ Mbps}$:

1. **Difusión TDT:** el transmisor emite un único flujo de $5\text{ Mbps}$ dentro del múltiplex. El tráfico adicional en redes troncales hacia cada hogar es **$0\text{ Mbps}$**.
2. **IPTV (*multicast*):** por cada enlace troncal compartido viaja una única copia de **$5\text{ Mbps}$** desde la cabecera hasta las centrales locales. Solo se replica en el último tramo hacia los abonados suscritos.
3. ***Streaming* OTT (*unicast*) sin CDN:** el servidor origen tendría que enviar una copia distinta por cada espectador (aquí **Gbps** son gigabits por segundo):

$$
R_{\text{total, sin CDN}} = N \cdot R_v = 100\,000 \times 5\text{ Mbps} = 500\,000\text{ Mbps} = 500\text{ Gbps}
$$

4. ***Streaming* OTT con una CDN de $50$ nodos locales:** el origen solo alimenta los $50$ nodos caché ($50 \times 5\text{ Mbps} = 250\text{ Mbps}$ en el tronco central). Cada nodo CDN reparte localmente a los $2\,000$ usuarios de su zona ($2\,000 \times 5\text{ Mbps} = 10\text{ Gbps}$ locales). El tráfico total de acceso sigue creciendo con $N$, pero el núcleo central evita saturarse.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre TDT, IPTV y *streaming*
> - **Creer que IPTV y *streaming* OTT son lo mismo:** ambos usan paquetes IP, pero IPTV viaja por la red gestionada del operador con *multicast* y QoS reservada. OTT, en cambio, circula por el Internet abierto como tráfico web normal sin reservas.
> - **Pensar que la TDT es obsoleta frente al *streaming*:** en directos masivos, la TDT sigue siendo mucho más eficiente en espectro y energía. Un solo transmisor alimenta a millones de televisores con mínimo retardo, mientras el *streaming* multiplica el tráfico y el gasto energético en servidores.
> - **Extrañarse por el retraso del *streaming* («el gol del vecino»):** el vídeo adaptativo por HTTP debe cerrar cada segmento de varios segundos y llenar el búfer del reproductor para absorber baches de red. Por eso suele ir decenas de segundos detrás de la radio FM o la TDT.
> - **Confundir un canal físico de TDT con una emisora de TV:** un canal radioeléctrico de $8\text{ MHz}$ (un **múltiplex**) transporta varios programas digitales multiplexados a la vez.

- **Compromiso entre latencia y fluidez en *streaming*:** reducir el búfer acerca la imagen al tiempo real. A cambio, aumenta el riesgo de parones o caídas de resolución en cuanto el Wi-Fi o Internet sufren congestión.
- **Compromiso en el reparto de UHF (dividendo digital):** el **dividendo digital** consiste en reasignar frecuencias superiores de televisión ($700$ y $800\text{ MHz}$) hacia telefonía móvil 4G y 5G. Al quedar menos canales para TDT, se adoptan códecs y estándares más eficientes (DVB-T2 y HEVC) para mantener el número de programas.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** cubre en el bloque de telefonía y televisión las redes de difusión tradicionales (terrenales y satelitales), la televisión IP gestionada (**IPTV**, separada de Internet en la central local) y la retransmisión por Internet (***streaming***).
- **Asignaturas posteriores (Televisión / TV, Redes y Servicios Audiovisuales):** detallan la cadena física DVB-T/T2 (codificación contra errores y modulación OFDM), el encaminamiento *multicast* (con protocolos de suscripción IGMP y árboles de distribución como **PIM**, *Protocol Independent Multicast*), el *streaming* adaptativo de baja latencia (HLS, MPEG-DASH y fragmentos cortos **CMAF**) y el diseño de redes CDN.

## Conceptos Relacionados

- [[compresion-codecs-y-contenedores-multimedia]] — Explica cómo MPEG-2, H.264 o HEVC reducen el caudal de vídeo a pocos megabits por segundo para hacerlo viable en TDT, IPTV y *streaming*.
- [[espectro-radioelectrico-y-propagacion]] — Ubica las bandas MF, VHF y UHF usadas por la radio AM/FM y la TDT, y justifica por qué el espectro terrestre es limitado.
- [[antenas-radioenlaces-y-comunicaciones-satelitales]] — Detalla las antenas Yagi de recepción terrestre y la difusión unidireccional de televisión por satélite geoestacionario en banda Ku.
- [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] — Aclara la diferencia entre una red IP privada gestionada por el operador (base de IPTV) y el Internet público abierto.
- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Describe el modelo de mejor esfuerzo (*best-effort*) sobre el que operan las plataformas OTT y motiva el uso de búferes y CDN.
- [[protocolo-http-y-sistema-dns]] — Explica el protocolo HTTP/HTTPS con el que el *streaming* adaptativo descarga segmentos de vídeo y el DNS que redirige al usuario al nodo CDN cercano.
- [[aplicaciones-de-red-sockets-tcp-y-udp]] — Analiza los requisitos de caudal y tolerancia a pérdidas del vídeo en *streaming* sobre TCP o UDP.
- [[redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx]] — Muestra cómo el DSLAM en xDSL, el cable módem HFC o la ONT de fibra FTTH integran la entrega de IPTV junto con el acceso a Internet.
- [[map-init]] — Cierra los servicios de telefonía y radiodifusión dentro del bloque de redes de telecomunicación del mapa de Introducción a la Ingeniería de Telecomunicación.

---
area: redes-y-telematica
subarea: arquitectura-internet-y-prestaciones
secondary_areas:
  - computacion-y-software
sources:
  - ftel
  - init
status: seed
aliases:
  - arquitectura de Internet
  - conmutación de paquetes
  - packet switching
  - almacenamiento y reenvío
  - store-and-forward
  - ISP
  - encaminamiento
  - conmutación de circuitos
  - switching
  - QoS
  - RSVP
  - RTP
  - best-effort
  - forwarding
  - MTU
  - RedIRIS
prerequisites:
  - "[[sistemas-informaticos-so-y-entornos]]"
  - "[[bases-de-numeracion-y-endianness]]"
updated: 2026-12-30
---

# Arquitectura de Internet y Conmutación de Paquetes

Esta nota abre el bloque sobre cómo viajan los datos entre ordenadores distantes. Los equipos aislados de [[sistemas-informaticos-so-y-entornos]] (máquinas con procesador, memoria y programas activos) no pueden tender un cable privado hasta cada interlocutor del planeta. Internet resuelve ese problema troceando cada mensaje en piezas pequeñas (paquetes) y reenviándolas salto a salto por una red compartida de equipos intermedios. Esta arquitectura permite comprender después cómo se miden sus demoras en [[retardos-perdida-y-caudal-en-redes]].

## Intuición e Invariante

Internet es una red de redes que enlaza miles de millones de dispositivos finales mediante cables, fibra óptica y radio. Entre medias, equipos especializados reparten los paquetes de datos hasta su destino. En lugar de reservar un camino exclusivo por cada llamada o descarga, los mensajes se dividen en bloques pequeños que comparten las mismas líneas.

Recuerda dos ideas previas antes de seguir. Un **ordenador o dispositivo** ejecuta programas locales llamados procesos (según [[sistemas-informaticos-so-y-entornos]]). La velocidad de envío por un canal se mide en **bits por segundo** (cada bit es un `0` o un `1`, según [[bases-de-numeracion-y-endianness]]).

Imagina enviar una novela entera por correo postal. Si metes las 500 páginas en una sola caja enorme, esa caja bloquea la cinta transportadora de cada oficina. Si la divides en sobres numerados de igual tamaño, varias personas usan la misma cinta a la vez. Cada oficina lee la dirección del sobre, decide a qué ciudad enviarlo y lo pasa al siguiente camión. Cuando todos los sobres llegan al destino, el receptor los ordena y recompone la novela.

El invariante clave es la **compartición estadística con almacenamiento y reenvío** (repartir la capacidad según quién envía en cada instante, sin reservar huecos vacíos). Además, cada equipo intermedio espera a recibir el bloque entero antes de mandarlo al siguiente tramo.

## Formalismo Canónico

Conviene fijar primero las piezas físicas y lógicas de la red antes de cuantificar cuánto tarda un paquete en cruzar varios enlaces.

### 1. Componentes básicos, paquetes y protocolos

> [!note] Vocabulario esencial de la red
> - **Sistema final o terminal (*host*):** dispositivo conectado en el borde que ejecuta aplicaciones de usuario (ordenadores, móviles, televisores, consolas o sensores).
> - **Enlace de comunicaciones:** medio físico que une dos equipos (cobre, fibra óptica u ondas de radio). Su **capacidad** o velocidad de transmisión se denota $R$ y se mide en bits por segundo ($\text{bit/s}$). Los prefijos `k`, `M` y `G` multiplican por mil ($10^3$), un millón ($10^6$) y mil millones ($10^9$).
> - **Paquete:** unidad de datos que viaja por la red. El emisor trocea (segmenta) los datos y añade una **cabecera** de control con datos como la dirección destino. En Internet el tamaño máximo habitual (llamado **MTU**, *Maximum Transmission Unit*) es de $1\,500$ octetos o bytes (grupos de $8$ bits).
> - **Enrutador (*router* o conmutador de paquetes):** equipo intermedio que recibe paquetes por sus enlaces de entrada y los saca por el enlace de salida adecuado. En el resto de esta nota usamos *router*, el término habitual en redes.
> - **Ruta:** secuencia ordenada de enlaces y *routers* que recorre un paquete desde el origen hasta el destino.
> - **Protocolo:** conjunto acordado de reglas que gobierna el formato, el orden y las acciones entre nodos. Los estándares de Internet se publican como **RFC** (*Request for Comments*, especificaciones técnicas abiertas) del **IETF** (*Internet Engineering Task Force*, la comunidad internacional de estándares).

Las **aplicaciones de red** (correo, navegación web, mensajería, voz, vídeo o juegos) se ejecutan en los sistemas finales. La red solo ofrece el servicio básico de transportar paquetes de un extremo a otro.

### 2. Estructura de tres zonas y redes de acceso

La topología de Internet se divide en tres zonas con papeles distintos:

1. **Periferia (o frontera):** reúne los sistemas finales y las aplicaciones que consumen o sirven datos.
2. **Redes de acceso:** enlazan los sistemas finales con el primer *router* de un proveedor de servicios (**ISP**, *Internet Service Provider*). Un equipo doméstico suele integrar módem (adapta la señal al cable), *router*, cortafuegos (filtra tráfico no deseado) y punto Wi-Fi.
3. **Núcleo de la red:** malla jerárquica o troncal (las grandes autopistas centrales) de *routers* y enlaces de muy alta capacidad que conecta unas redes con otras.

Una **red de área local** (**LAN**, *Local Area Network*) une equipos cercanos en una empresa o universidad antes de salir al primer *router*. El estándar cableado **Ethernet** conecta los equipos **en estrella** (todos enlazados a un punto central) hacia un **conmutador (*switch*)**. El *switch* reparte paquetes dentro de una misma red local; en cambio, el *router* une redes distintas. En ADSL el filtro separador aparta las frecuencias bajas de la voz de las altas frecuencias de datos. En fibra óptica, la señal viaja como pulsos de luz hasta la terminal ONT.

| Tipo de acceso | Medio físico principal | Elementos clave | Notas de uso |
| :--- | :--- | :--- | :--- |
| **Móvil (4G/5G)** | Ondas de radio | Antenas celulares y estación base | Generaciones móviles con enlace compartido. |
| **Satélite** | Ondas de radio | Antena parabólica y satélite | Útil en zonas remotas; retardo físico elevado. |
| **ADSL** | Par telefónico de cobre | Filtro separador y módem ADSL | Línea digital asimétrica sobre cable de voz. |
| **FTTH (fibra al hogar)** | Fibra óptica | **ONT** (*Optical Network Terminal*) | Convierte señal óptica a eléctrica hacia el *router*. |
| **LAN Ethernet** | Cable de cobre o fibra | Conmutadores (*switches*) en estrella | Tasas típicas: $10\,\text{Mbit/s}$ a $10\,\text{Gbit/s}$. |
| **LAN Wi-Fi** | Ondas de radio | Punto de acceso inalámbrico | Conecta equipos sin cables en un edificio. |

```mermaid
flowchart LR
    subgraph PER["Periferia (hosts)"]
        H1["Móvil / Sensor"]
        H2["PC doméstico"]
        H3["PC / Servidor"]
    end
    subgraph ACC["Redes de acceso"]
        A1["4G / 5G o satélite"]
        A2["ADSL (cobre) o<br/>FTTH (fibra + ONT)"]
        A3["LAN Ethernet / Wi-Fi<br/>(switches)"]
    end
    subgraph NUC["Núcleo (red de redes)"]
        R1["ISP nivel 3<br/>(acceso)"]
        R2["ISP nivel 2<br/>(regional)"]
        R3["ISP nivel 1<br/>(troncal)"]
    end
    H1 <--> A1
    H2 <--> A2
    H3 <--> A3
    A1 <--> R1
    A2 <--> R1
    A3 <--> R1
    R1 <--> R2
    R2 <--> R3
```

### 3. Conmutación de paquetes: almacenamiento y reenvío

Al enviar un paquete de longitud $L$ bits por un enlace de capacidad $R$ bit/s, volcamos sus bits uno tras otro al medio. Ese tiempo se llama **retardo de transmisión**:

$$
d_{\text{trans}} = \frac{L}{R}
$$

donde:
- $L$ es la longitud total del paquete medida en bits ($\text{bit}$). Si el dato viene en octetos (bytes), primero se multiplica por $8$ ($1\,\text{octeto} = 8\,\text{bits}$).
- $R$ es la capacidad del enlace medida en bits por segundo ($\text{bit/s}$).
- $d_{\text{trans}}$ resulta en segundos ($\text{s}$).

En modo **almacenamiento y reenvío** (*store-and-forward*), cada *router* recibe el último bit antes de reenviar el paquete al siguiente enlace. Si un paquete cruza $N$ enlaces iguales de capacidad $R$, y despreciamos los demás retardos, el tiempo total de transmisión es:

$$
d_{\text{total, trans}} = N \cdot \frac{L}{R}
$$

> [!tip] Lectura intuitiva del cronograma
> En una cadena de $N$ enlaces, el paquete no sale como un tren continuo sin parar. En cada estación baja entero al andén, se guarda un instante y vuelve a subir al siguiente vagón.

![[assets/arquitectura-de-internet-y-conmutacion-de-paquetes-almacenamiento-reenvio.svg]]

**Ejemplo resuelto:** un emisor A envía un paquete de $L = 3\,000\,\text{bits}$ hasta un receptor B cruzando $N = 3$ enlaces iguales (2 *routers* intermedios). Cada enlace tiene capacidad $R = 1{,}5\,\text{Mbit/s} = 1{,}5 \times 10^6\,\text{bit/s}$. Despreciamos el viaje físico de la señal (propagación) y las posibles esperas tras otros paquetes (cola):

$$
d_{\text{trans}} = \frac{3\,000\,\text{bits}}{1{,}5 \times 10^6\,\text{bit/s}} = 0{,}002\,\text{s} = 2\,\text{ms}
$$

$$
d_{\text{total, trans}} = 3 \times 2\,\text{ms} = 6\,\text{ms}
$$

### 4. Conmutación de circuitos frente a paquetes, encaminamiento y QoS

Para que dos terminales cualesquiera intercambien datos, los nodos de la red combinan dos funciones distintas:

> [!important] Conmutación (*switching*), reenvío (*forwarding*) y encaminamiento (*routing*)
> - **Conmutación (*switching*):** acción interna del nodo que conecta temporalmente una de sus $N$ entradas con una de sus $M$ salidas. Esa conexión dura toda una llamada en telefonía o solo un paquete en Internet. Una centralita telefónica y un *router* realizan conmutación, aunque con reglas distintas.
> - **Reenvío (*forwarding*):** acción local e instantánea que realiza cada *router* cuando llega un paquete. Examina la dirección destino, consulta su **tabla de encaminamiento** y saca el paquete por el enlace de salida indicado.
> - **Encaminamiento (*routing*):** proceso global llevado a cabo por **protocolos de encaminamiento**. Calculan rutas eficientes (por ejemplo, de menor coste, retardo o congestión) y rellenan las tablas de todos los *routers*.

A escala global existen dos grandes paradigmas de conmutación que reparten la red de formas opuestas:

| Criterio | Conmutación de circuitos | Conmutación de paquetes |
| :--- | :--- | :--- |
| **Camino entre extremos** | Permanente y dedicado durante toda la sesión | Variable y compartido entre múltiples usuarios |
| **Garantía de entrega y retardo** | Entrega garantizada y retardo constante | Mejor esfuerzo (*best-effort*): sin promesa de plazo ni entrega |
| **Control de pérdidas y orden** | Asegurado por la reserva previa del circuito | Gestionado por los extremos (p. ej., retransmisión) |
| **Tráfico continuo (sin pausas)** | Muy eficiente (usa siempre la capacidad reservada) | Menos predecible; puede sufrir colas o pérdidas |
| **Tráfico en ráfagas (web, mensajes)** | Ineficiente (desperdicia capacidad en los silencios) | Muy eficiente (reparte la línea según demanda instantánea) |
| **Saturación** | Bloquea nuevas llamadas si no quedan líneas libres | Comparte el enlace; aumentan colas y retardos |

Imagina tres clientes ($A$, $C$, $E$) intentando hablar con tres destinos ($B$, $D$, $F$) sobre un tramo compartido que solo admite dos circuitos simultáneos. En **conmutación de circuitos**, el tercer cliente queda directamente sin servicio hasta que alguien cuelgue. En **conmutación de paquetes**, las tres conversaciones intercalan sus paquetes en el mismo enlace y todos avanzan.

El modelo de mejor esfuerzo de Internet resulta ideal para datos en ráfagas (páginas web, correo, ficheros). En cambio, el tráfico en **tiempo real** (voz, videollamadas, vídeo en directo, coche autónomo o sensores críticos) exige **calidad de servicio** (**QoS**, *Quality of Service*). Estos servicios necesitan retardo bajo y estable, entrega ordenada y mínimas pérdidas. Para atenderlo sobre redes de paquetes se añaden protocolos específicos:

- **RTP** (*Real-time Transport Protocol*): añade marcas de tiempo y números de secuencia en los extremos para reproducir audio y vídeo con fluidez.
- **RSVP** (*Resource Reservation Protocol*): permite solicitar reserva previa de ancho de banda a lo largo del camino.

En la práctica, Internet opera a nivel **IP** (protocolo de direcciones) bajo el modelo de mejor esfuerzo, sin reservas RSVP globales. Por ello, el directo se apoya en enlaces sobredimensionados, búferes de reproducción (memorias temporales que absorben retrasos) y redes de distribución cercanas. La QoS estricta se reserva para redes privadas o de operador.

### 5. Jerarquía de proveedores (ISP)

A escala global, las redes pertenecen a **proveedores de servicios de Internet** (**los ISP**) organizados en tres niveles:

- **Nivel 1 (*Tier 1* o redes troncales / *backbones*):** grandes operadores interconectados con conectividad mundial. Ejemplos clásicos son AT&T, Verizon, NTT y Sprint (hoy integrado en T-Mobile US).
- **Nivel 2 (regionales o nacionales):** clientes de los ISP de nivel 1 que conectan zonas geográficas amplias.
- **Nivel 3 (de acceso o redes de último salto, *last hop networks*):** operadores que entregan la conexión directa a hogares, empresas y universidades.

Esta jerarquía admite atajos reales. Un ISP suele conectarse a varios proveedores superiores para tener redundancia. También hay acuerdos directos entre los ISP del mismo nivel en **puntos de intercambio de tráfico** (**IXP**, o puntos neutros). Un ejemplo en Madrid es ESpanix. Además, grandes proveedores de contenido (por ejemplo, Google) despliegan redes propias conectadas a múltiples ISP.

En el ámbito académico español, **RedIRIS** actúa como ISP de universidades y centros de investigación sobre una red óptica de alta capacidad. Se enlaza con **GÉANT** (la red paneuropea de investigación) y con puntos neutros (IXP) como **ESpanix**, **CATNIX** y **GigaPIX**, además de operadores comerciales. Por ejemplo, el tráfico desde un laboratorio universitario salta de la red local al campus y luego a una red regional (como RedIMadrid). Después atraviesa RedIRIS y GÉANT hasta alcanzar la red académica estadounidense (Internet2).

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes y límites prácticos
> - **Confundir octetos y bits en $L/R$:** un paquete de $1\,500$ octetos mide $12\,000$ bits. Olvidar el factor $8$ reduce erróneamente el retardo de transmisión a la octava parte.
> - **Creer que *forwarding* y *routing* son lo mismo:** el reenvío mueve *un paquete concreto* consultando una tabla ya construida. El encaminamiento es la negociación continua que *construye* esa tabla antes de que lleguen los paquetes.
> - **Suponer que un enlace rápido elimina todo retardo:** multiplicar $R$ reduce $d_{\text{trans}} = L/R$. Sin embargo, no cambia el tiempo físico que tarda la luz en cruzar un cable largo ni evita las colas si hay congestión.
> - **Tamaño de paquete (MTU) y cabeceras:** hacer paquetes diminutos reduce el retardo de almacenamiento y reenvío por salto. Sin embargo, añade más cabeceras repetidas y desperdicia capacidad útil. Hacer paquetes enormes mejora el aprovechamiento, pero bloquea más tiempo a otros paquetes detrás.

- **Por qué no usar un circuito dedicado para todo:** reservar un enlace fijo para cada llamada (conmutación de circuitos) garantiza velocidad constante de envío. Sin embargo, malgasta capacidad durante los silencios. La conmutación de paquetes aprovecha mejor la red compartida a costa de sufrir retardos variables y descartes cuando muchos emiten a la vez.
- **Un *router* doméstico no es solo un *router*:** la caja instalada en casa integra varios equipos en uno. Suele reunir módem (u ONT externa), *router*, cortafuegos y punto Wi-Fi. También incluye un traductor **NAT** (*Network Address Translation*), que comparte una dirección pública entre los dispositivos del hogar.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** introduce Internet como una infraestructura de conmutación de paquetes con almacenamiento y reenvío, según Kurose y Ross (capítulo 1). Destaca la MTU típica de $1\,500$ octetos, las tecnologías de acceso cotidianas, el ejemplo de RedIRIS/GÉANT y el contraste entre reenvío y encaminamiento. En el material de estudio queda fuera la conmutación de circuitos clásica.
- **Introducción a la Ingeniería de Telecomunicación (INIT):** contrapone conmutación de circuitos (telefonía clásica con camino dedicado) y de paquetes (Internet de mejor esfuerzo). También distingue conmutación (*switching*) de encaminamiento (*routing*) y motiva la calidad de servicio (QoS) con RTP y RSVP. *(Matiz actualizado: los apuntes iniciales desaconsejan paquetes para vídeo o directo. En realidad, las plataformas actuales sí transmiten voz y streaming sobre IP usando RTP, búferes adaptativos y gran capacidad de núcleo).*
- **Asignaturas de redes posteriores:** formalizan las tablas de encaminamiento mediante protocolos de vector de distancias y estado de enlace. También cubren subredes IP y el funcionamiento de los *switches* Ethernet.
- **Terminología en español e inglés:** en inglés se llaman *hosts* a los sistemas finales y *packet switches* a los conmutadores. También distinguen *forwarding* (reenvío) de *routing* (encaminamiento). Esta nota conserva los términos en español junto con la palabra inglesa estándar.

## Conceptos Relacionados

- [[sistemas-informaticos-so-y-entornos]] — Describe los ordenadores, servidores y entornos virtuales que actúan como sistemas finales en la periferia de la red.
- [[bases-de-numeracion-y-endianness]] — Fija las unidades de volumen y caudal (bits frente a bytes, prefijos decimales frente a binarios). También explica el orden de bytes en red necesario para leer cabeceras y calcular $L/R$.
- [[retardos-perdida-y-caudal-en-redes]] — Amplía el modelo de almacenamiento y reenvío añadiendo procesamiento, espera en cola, propagación, descarte de paquetes y caudal eficaz limitado por cuello de botella.
- [[arquitectura-de-protocolos-y-capas]] — Ordena las reglas de red en niveles independientes (TCP/IP de 5 capas frente a OSI de 7). Explica cómo cada capa añade su cabecera (encapsulación).
- [[map-ftel]] — Es el primer nodo del bloque de Internet, capas y protocolos de aplicación dentro del mapa de Fundamentos de los Sistemas Telemáticos.
- [[ecosistema-tic-innovacion-y-etica]] — Encuadra las redes de comunicación y los operadores dentro del ecosistema digital y la estructura de niveles TIC.
- [[leyes-empiricas-adopcion-y-tecnologias-disruptivas-tic]] — Cuantifica por qué la interconexión global multiplica el valor de la red (ley de Metcalfe) y modela su ritmo de adopción.
- [[multiplexacion-fdm-tdm-y-cdm]] — Contrasta la compartición fija de un enlace físico por frecuencia, tiempo o código con la multiplexación estadística de paquetes descrita aquí.
- [[modulacion-analogica-y-digital-basica]] — Explica cómo los bits de cada paquete se trasladan a la banda de frecuencias útil del enlace físico mediante una portadora.
- [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] — Detalla el acceso local, el núcleo troncal y la red telefónica fija tradicional (RTC), y explica la convergencia hacia núcleos IP gestionados y VoIP.
- [[difusion-de-radio-television-iptv-y-streaming]] — Contrasta la televisión IP sobre red gestionada (*multicast* y QoS) con el *streaming* OTT que circula por el Internet público *best-effort*.
- [[redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx]] — Profundiza en las redes de acceso fijas (xDSL, HFC y FTTH GPON) que conectan los hogares con el primer *router* del ISP.
- [[redes-inalambricas-wifi-ieee-802-11]] — Detalla el acceso local inalámbrico WLAN (Wi-Fi) que enlaza los terminales de la periferia con el *router* doméstico o corporativo.
- [[map-init]] — Cierra el bloque de modulación, multiplexación y conmutación dentro del mapa de Introducción a la Ingeniería de Telecomunicación.

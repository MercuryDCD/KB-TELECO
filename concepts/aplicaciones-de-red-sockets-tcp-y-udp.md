---
area: redes-y-telematica
subarea: protocolos-y-aplicaciones-de-red
secondary_areas:
  - computacion-y-software
sources:
  - ftel
status: seed
aliases:
  - aplicaciones de red
  - cliente-servidor
  - P2P
  - peer-to-peer
  - socket
  - puerto TCP/UDP
  - well-known ports
  - TCP
  - UDP
  - IPv4
prerequisites:
  - "[[sistemas-informaticos-so-y-entornos]]"
  - "[[arquitectura-de-protocolos-y-capas]]"
updated: 2026-12-30
---

# Aplicaciones de Red, Sockets, TCP y UDP

Esta nota explica cómo dialogan dos programas reales en ordenadores distintos. Un **proceso** (programa en ejecución, según [[sistemas-informaticos-so-y-entornos]]) no envía señales físicas por sí solo. Para comunicarse usa una puerta de software (*socket*) sobre la **capa de transporte** de [[arquitectura-de-protocolos-y-capas]], que mueve datos entre programas extremos. Allí elige entre entrega fiable (**TCP**) o rápida sin conexión (**UDP**), e identifica al destino con una dirección **IP** (*Internet Protocol*) y un **puerto**. Estas piezas sostienen protocolos como los de [[protocolo-http-y-sistema-dns]].

## Intuición e Invariante

Las aplicaciones de red corren en los extremos de Internet y se comunican con reglas propias. Según quién atiende a quién, se organizan en cliente/servidor, entre iguales (P2P) o en un diseño híbrido. Para hablar por la red, cada programa abre una puerta de software llamada *socket*. Esta puerta lo conecta con el sistema operativo y con el transporte (TCP o UDP).

Recuerda dos ideas previas. Un **proceso** es un programa activo en memoria gestionado por el sistema operativo (ver [[sistemas-informaticos-so-y-entornos]]). La **pila de capas** separa las aplicaciones (capa 5) del transporte (capa 4). Este lo gestiona el **núcleo** (parte central del sistema operativo, ver [[arquitectura-de-protocolos-y-capas]]).

Imagina un edificio de oficinas con muchos despachos. La **dirección IP** es la calle y el número del edificio. El **número de puerto** es el despacho concreto dentro de él. Al enviar una carta, la dejas en la ventanilla de correos (**socket**). Además, eliges entre correo certificado con acuse de recibo (**TCP**) o carta ordinaria rápida sin confirmar (**UDP**). Tú decides el mensaje; correos decide cómo llevarlo.

El invariante clave es la **separación entre qué se dice y cómo se entrega**. El programador controla la aplicación y el *socket*; el sistema operativo controla el transporte y las capas inferiores. Además, ni TCP ni UDP garantizan por sí mismos un retardo máximo ni un **caudal** (velocidad de datos por segundo) fijo.

## Formalismo Canónico

Primero clasificamos cómo se reparten los papeles en una aplicación. Después definimos el *socket* y el direccionamiento de procesos. Cerramos comparando los requisitos de servicio con TCP y UDP.

### 1. Arquitecturas de aplicaciones de red

Una **aplicación de red** agrupa procesos en **sistemas finales** (equipos de usuario en el borde de la red). Estos procesos siguen un **protocolo de aplicación**, como HTTP (web) o SMTP (correo). Existen tres modelos:

- **Cliente/servidor:** el **servidor** está siempre encendido, tiene IP fija y espera peticiones. Si recibe mucho tráfico, reparte la carga en grupos de máquinas (*clusters* o centros de datos). El **cliente** inicia la conexión, suele tener IP dinámica y se conecta de forma intermitente (como un navegador web).
- **Entre iguales (*Peer-to-Peer*, P2P):** los equipos finales (**pares** o *peers*) hablan directamente entre sí sin servidor central fijo. Aportan su propia red y almacenamiento, como en el intercambio de ficheros. Sin embargo, gestionarlos cuesta más porque sus IPs cambian y se apagan a menudo.
- **Híbrida (cliente/servidor + P2P):** mezcla ambos modelos. Usa servidores centrales para registrar usuarios o buscar contactos. Luego enlaza clientes directamente para enviar voz (**VoIP**, voz sobre IP), vídeo o archivos grandes con poco retardo.

```mermaid
flowchart LR
    subgraph CS["Cliente / Servidor"]
        C1["Cliente"] --> S["Servidor fijo<br/>(IP permanente)"]
        C2["Cliente"] --> S
    end
    subgraph P2P["Peer-to-Peer (P2P)"]
        P1["Peer A"] <--> P2["Peer B"]
        P2 <--> P3["Peer C"]
        P1 <--> P3
    end
    subgraph HYB["Híbrida"]
        HC1["Cliente 1"] --> HS["Servidor de<br/>registro / índice"]
        HC2["Cliente 2"] --> HS
        HC1 <--> HC2
    end
```

### 2. Procesos, *sockets* e identificación destino

Un proceso en una máquina habla con otro remoto mediante un **socket** (recurso del sistema operativo). El programador crea el *socket*, lo enlaza a su proceso y envía o recibe mensajes sin programar TCP, UDP ni IP.

![[assets/aplicaciones-de-red-sockets-tcp-y-udp-sockets.svg]]

Para alcanzar exactamente el proceso correcto hacen falta **dos identificadores**:

> [!note] Direccionamiento completo de un proceso en Internet
> 1. **Dirección IPv4 (IP versión 4):** identifica al equipo en la red. Ocupa **32 bits** (4 octetos o bytes de 8 bits) escritos con puntos (ej.: `138.4.2.56`).
> 2. **Número de puerto:** distingue qué proceso concreto dentro del equipo recibe el mensaje. Ocupa **16 bits** (valores de `0` a `65535`).
>
> Los puertos de `0` a `1023` son **puertos bien conocidos** (*well-known ports*), reservados para servicios estándar. Por ejemplo, la web (**HTTP**) usa el `80`, el directorio de nombres (**DNS**) el `53` y el correo (**SMTP**) el `25`.

**Ejemplo mínimo:** enviar una petición web HTTP al servidor del departamento con IP `138.4.2.56` requiere indicar la pareja `(138.4.2.56, 80)`.

### 3. Requisitos de comunicación de las aplicaciones

Cada aplicación exige cosas distintas a la red. Sus necesidades se miden en cuatro ejes:

- **Fiabilidad:** algunas no toleran perder ni un bit (ficheros, web, correo). Otras aceptan pequeñas pérdidas para mantener fluidez (audio y vídeo).
- **Caudal disponible:** las **aplicaciones elásticas** (correo, web, ficheros) se adaptan al caudal que haya. Audio y vídeo necesitan un caudal mínimo fijado por su calidad y **códec** (algoritmo que comprime y decodifica multimedia).
- **Retardo admisible:** llamadas y juegos interactivos exigen décimas de segundo. El correo tolera minutos sin molestar al usuario.
- **Seguridad:** nivel de confidencialidad (evitar lecturas ajenas) e integridad (evitar alteraciones).

| Aplicación | Fiabilidad | Caudal requerido | Retardo admisible |
| :--- | :--- | :--- | :--- |
| Correo electrónico | Sí (100 %) | Elástica | Minutos |
| Transferencia de ficheros | Sí (100 %) | Elástica | Segundos o minutos |
| Navegación web | Sí (100 %) | Elástica | Segundos |
| Mensajería instantánea | Sí (100 %) | Elástica | Segundos |
| Audio/vídeo en *streaming* | Tolerante a pérdidas | Fijo según códec/calidad | Segundos |
| Llamadas de audio/vídeo | Tolerante a pérdidas | Fijo según códec/calidad | Fracción de segundo |

*(Matiz: el *streaming* adaptativo moderno sobre HTTP ajusta dinámicamente la calidad y el caudal si la red se frena.)*

### 4. Servicios de transporte: TCP frente a UDP

La capa 4 de Internet ofrece dos protocolos principales. Ambos usan puertos para identificar procesos, pero tienen diseños opuestos:

> [!important] Comparación esencial entre TCP y UDP
> - **TCP** (*Transmission Control Protocol*): exige un acuerdo previo antes de enviar (**orientado a conexión**). Garantiza **entrega fiable** y ordenada retransmitiendo pérdidas. Además, aplica **control de flujo** (no satura al receptor) y **control de congestión** (frena si la red se satura). Lleva cabeceras de mínimo 20 bytes.
> - **UDP** (*User Datagram Protocol*): envía al instante sin saludo previo (**no orientado a conexión**). Es **no fiable** (no garantiza entrega ni orden) y carece de control de flujo o congestión. Es más ágil y usa cabeceras de 8 bytes.

| Característica | TCP | UDP |
| :--- | :--- | :--- |
| Acuerdo previo (conexión) | Sí (*handshake* inicial) | No (envío inmediato) |
| Entrega fiable y en orden | Sí | No |
| Control de flujo y congestión | Sí | No |
| Sobrecoste de cabecera | Mayor (más campos) | Menor (cabecera corta) |
| Garantía de retardo máximo | **No** | **No** |
| Garantía de caudal mínimo | **No** | **No** |
| Seguridad / cifrado propio | **No** | **No** |

La elección real depende de la tolerancia a pérdidas y del retardo. Aquí **FTP** transfiere ficheros y **RTP** (*Real-time Transport Protocol*) transporta multimedia en tiempo real:

| Aplicación | Protocolo de aplicación | Protocolo de transporte |
| :--- | :--- | :--- |
| Correo electrónico | SMTP | TCP |
| Transferencia de ficheros | FTP | TCP |
| Web | HTTP | TCP |
| *Streaming* de audio/vídeo | HTTP o RTP | TCP o UDP |
| Llamadas de audio/vídeo | RTP | UDP |

*(Nota: el directorio DNS, visto en [[protocolo-http-y-sistema-dns]], suele usar UDP en el puerto `53` para consultas rápidas. Recurre a TCP si la respuesta es larga o entre servidores.)*

## Trampas, Supuestos y Compromisos

> [!warning] Malentendidos frecuentes sobre TCP, UDP y *sockets*
> - **Creer que TCP garantiza velocidad o retardo bajo:** TCP solo garantiza datos completos y en orden. Si hay congestión o pérdidas, retransmite y frena el envío, **aumentando** el retardo.
> - **Suponer que TCP o UDP cifran los datos:** ninguno ofrece confidencialidad ni integridad criptográfica. En la web moderna, la seguridad se añade encima con **TLS** (cifrado criptográfico); HTTP sobre TLS forma **HTTPS**.
> - **Olvidar el número de puerto:** la IP lleva el paquete al equipo correcto. Sin el puerto, el sistema operativo no sabría si entregarlo al navegador, al servidor web o al correo.
> - **Pensar que UDP siempre «pierde» paquetes:** UDP no descarta datos por sí mismo; simplemente **no los recupera** si un *router* pierde alguno. En una red local despejada entrega casi todo intacto.

- **Fiabilidad frente a inmediatez:** en una videollamada, retransmitir una sílaba perdida hace que llegue tarde y ya no sirva. Por eso las llamadas usan UDP (con RTP). En cambio, descargar ficheros o páginas web usa TCP porque un solo byte corrupto arruina el resultado.
- **Cliente/servidor frente a P2P:** cliente/servidor facilita administrar y proteger el servicio, pero exige escalar servidores centrales. P2P aprovecha los equipos de los usuarios, aunque complica la seguridad y falla cuando los pares se desconectan.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** sigue el apartado 2.1 de Kurose y Ross para presentar arquitecturas, *sockets*, pares `(IPv4, puerto)` y requisitos de servicio. Deja fuera el formato binario exacto de las cabeceras TCP/UDP y la ventana deslizante.
- **Programación de redes y sistemas distribuidos:** profundiza en la interfaz de programación (**API**) de *sockets* en C, Python o Java (`socket`, `bind`, `listen`, `accept`, `connect`, `send`, `recv`). También aborda el paso de IPv4 (32 bits) a **IPv6** (direcciones de 128 bits).

## Conceptos Relacionados

- [[sistemas-informaticos-so-y-entornos]] — Define qué es un proceso en ejecución y cómo el sistema operativo media entre el programa y el hardware de red.
- [[arquitectura-de-protocolos-y-capas]] — Ubica la frontera entre la capa 5 (Aplicación) y la capa 4 (Transporte) dentro de la pila TCP/IP de cinco capas.
- [[protocolo-http-y-sistema-dns]] — Concreta dos aplicaciones fundamentales que usan respectivamente TCP en el puerto `80` (HTTP) y UDP en el puerto `53` (DNS).
- [[compresion-codecs-y-contenedores-multimedia]] — Explica cómo los códecs de audio y vídeo fijan el caudal mínimo requerido en llamadas y *streaming*.
- [[difusion-de-radio-television-iptv-y-streaming]] — Contrasta el *streaming* OTT por Internet (sobre TCP/HTTP o QUIC) con la difusión tradicional y la televisión IP gestionada.
- [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] — Aplica el transporte en tiempo real por paquetes IP a la Voz sobre IP (VoIP) frente a la telefonía fija tradicional por circuitos.
- [[map-ftel]] — Forma parte del bloque de Internet, capas y protocolos de aplicación en el mapa de Fundamentos de los Sistemas Telemáticos.

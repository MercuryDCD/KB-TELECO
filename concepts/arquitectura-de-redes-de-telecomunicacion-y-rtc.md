---
area: redes-y-telematica
subarea: redes-de-acceso-y-telecomunicacion
secondary_areas:
  - comunicaciones-y-transmision
sources: [init]
status: seed
aliases:
  - red de telecomunicación
  - red de acceso
  - bucle de abonado
  - central local
  - núcleo de red
  - red troncal
  - señalización
  - hora cargada
  - convergencia IP
  - RTC
  - PSTN
  - red telefónica conmutada
  - fibra oscura
  - circuitos alquilados
  - VoIP
  - voz sobre IP
prerequisites:
  - "[[arquitectura-de-internet-y-conmutacion-de-paquetes]]"
  - "[[medios-de-transmision-guiados-y-fibra-optica]]"
updated: 2026-12-30
---

# Arquitectura de Redes de Telecomunicación y RTC

En [[medios-de-transmision-guiados-y-fibra-optica]] vimos cómo cables y fibra óptica transportan señales entre dos puntos. Además, [[arquitectura-de-internet-y-conmutacion-de-paquetes]] contrapuso los circuitos dedicados con los paquetes compartidos. Conectar millones de viviendas exige ordenar esos enlaces en niveles claros de acceso, transporte y control. Esta nota define la arquitectura general de una red de telecomunicación, clasifica redes por velocidad y explica la telefonía fija tradicional (**RTC**, Red Telefónica Conmutada) junto con la **Voz sobre IP (VoIP)**, voz enviada en paquetes mediante el Protocolo de Internet. Así prepara el estudio de redes móviles en [[redes-celulares-y-evolucion-movil]] y de radiodifusión en [[difusion-de-radio-television-iptv-y-streaming]].

## Intuición e Invariante

Una red de telecomunicación enlaza millones de usuarios en dos niveles. Una red de acceso recoge cada edificio y un núcleo troncal une ciudades con altísima capacidad. En paralelo al tráfico real, un plano de control llamado señalización coordina cada llamada o conexión.

Recuerda dos ideas previas. La **conmutación de circuitos** reserva un camino exclusivo durante toda una llamada, mientras la **conmutación de paquetes** reparte los enlaces en bloques compartidos (según [[arquitectura-de-internet-y-conmutacion-de-paquetes]]). Por su parte, la **fibra óptica** transporta enormes volúmenes de datos a larga distancia con pérdidas mínimas (según [[medios-de-transmision-guiados-y-fibra-optica]]).

Piensa en la red de carreteras de un país. Cada casa necesita su propia calle de entrada hasta la esquina del barrio (**red de acceso**). Esa obra es cara y fija cuánto tráfico entra en el hogar. Entre dos ciudades, en cambio, se agrupa a todos los conductores en unas pocas autopistas anchas (**núcleo troncal**). Además, los semáforos y las señales no transportan coches, pero ordenan quién pasa y por qué ruta (**señalización**).

> [!important] Invariante central
> La red de acceso concentra la mayor parte del coste físico y fija la velocidad máxima de cada hogar porque llega puerta a puerta. El núcleo troncal logra economías de escala agrupando miles de usuarios sobre pocos enlaces ópticos, dimensionados para el pico habitual de demanda y no para que todos hablen a la vez.

## Formalismo Canónico

Primero detallamos los bloques que integran cualquier arquitectura de red y cómo se clasifican las redes por velocidad. Después analizamos la telefonía fija tradicional (**RTC**), la convergencia hacia un núcleo **IP** (Protocolo de Internet) y la **Voz sobre IP (VoIP)**.

### 1. Arquitectura general de una red de telecomunicación

Toda red que gestiona voz, datos o vídeo coordina tres grandes bloques funcionales:

> [!note] Los tres pilares de la arquitectura de red
> 1. **Red de acceso:** enlaza el **terminal** del usuario con el primer nodo del operador. Tiene dos partes: el **bucle de abonado** (tramo físico de $0\text{--}5\text{ km}$ que fija la velocidad contratada) y la **central local de conmutación** (nodo cercano que agrega miles de bucles hacia el núcleo).
> 2. **Núcleo de red (o red troncal):** recorre desde pocos hasta miles de kilómetros para unir centrales locales con redes nacionales e internacionales. Combina **conmutación troncal** (centrales de tránsito o «centrales de centrales», más *routers* que encaminan paquetes) y **transmisión de alta capacidad** por fibra óptica, cables submarinos, radioenlaces o satélites.
> 3. **Señalización:** conjunto de mensajes y protocolos de control que sincronizan terminales, centrales y enlaces. Gestiona el marcado, el aviso de llamada, el establecimiento de ruta, el colgado y la tarificación sin mezclarse con la voz o los datos.

```mermaid
flowchart LR
    T1["Terminal A"] <--> ACC1["Bucle de abonado<br/>(0–5 km)"]
    ACC1 <--> CL1["Central local<br/>(conmutación local)"]
    CL1 <--> CORE["Núcleo de red / Troncal<br/>(centrales de tránsito +<br/>fibra, submarino, satélite)"]
    CORE <--> CL2["Central local<br/>(conmutación local)"]
    CL2 <--> ACC2["Bucle de abonado<br/>(0–5 km)"]
    ACC2 <--> T2["Terminal B"]
    SIG["Plano de señalización<br/>(marcado, rutas, control)"] -.-> CL1
    SIG -.-> CORE
    SIG -.-> CL2
```

Cada nodo y enlace se dimensiona según el **tráfico de telecomunicación** esperado. Como nunca llaman todos los clientes a la vez, la red se diseña para la **Hora Cargada (HC)**. Este parámetro mide la hora de máximo tráfico habitual (el pico anual en planificación básica o la hora continua de mayor carga media en días laborables).

**Ejemplo resuelto (agregación en la central local durante la Hora Cargada):** una central local atiende a $N = 10\,000$ abonados digitales. Cada llamada consume $V_{\text{voz}} = 64\text{ kbps}$ (kilobits por segundo). Si hablaran todos simultáneamente, harían falta $10\,000 \times 64\text{ kbps} = 640\text{ Mbps}$ (megabits por segundo). En la Hora Cargada solo llama a la vez el $10\,\%$ ($1\,000$ llamadas activas):

$$
C_{\text{HC}} = 1\,000 \times 64\text{ kbps} = 64\,000\text{ kbps} = 64\text{ Mbps}
$$

Gracias a esta agregación estadística, un único enlace troncal óptico **SDH** (Jerarquía Digital Síncrona, estándar clásico de transporte óptico) de $155\text{ Mbps}$ cubre toda la central con amplio margen.

### 2. Clasificación de las redes y convergencia IP

Las redes de telecomunicación se clasifican según cinco criterios:

- **Tipo de servicio:** voz, vídeo, datos o redes multiservicio (*multiple play*, que combinan los tres).
- **Medio físico:** guiadas (cable metálico o fibra) frente a inalámbricas (*wireless*).
- **Movilidad del usuario:** fija (ubicación estacionaria) frente a móvil (el terminal se desplaza).
- **Alcance geográfico:** proximidad (Bluetooth, Wi-Fi o red local por cable **Ethernet**) frente a acceso, agregación y transporte troncal.
- **Velocidad de acceso ($V_b$):** va desde accesos lentos de banda estrecha hasta las redes gigabit actuales.

| Denominación | Velocidad de acceso ($V_b$) | Ejemplos de redes fijas | Ejemplos de redes móviles |
| :--- | :--- | :--- | :--- |
| **Banda estrecha** | $V_b < 1\text{ Mbps}$ | Módem telefónico RTC, ADSL inicial | GPRS, EDGE (2.5G / 2.75G) |
| **Banda ancha** | $1\text{ Mbps} \le V_b < 30\text{ Mbps}$ | ADSL, ADSL2, VDSL, cable HFC DOCSIS 1.0 | 3G (UMTS / HSPA) |
| **Banda ancha rápida** | $30\text{ Mbps} \le V_b < 100\text{ Mbps}$ | VDSL2 con *vectoring*, cable HFC DOCSIS 1.0/2.0 | WiMAX, 4G/LTE, 5G |
| **Ultra banda ancha** | $100\text{ Mbps} \le V_b < 1\text{ Gbps}$ | Cable HFC DOCSIS 3.0, fibra GPON | 5G, Wi-Fi de corto alcance |
| **Redes gigabit** | $V_b \ge 1\text{ Gbps}$ | Fibra GPON / XGS-PON | 5G |

*(Siglas de la tabla: **ADSL/VDSL** son accesos digitales sobre cobre; **HFC/DOCSIS** es cable híbrido fibra-coaxial; **GPON** y **XGS-PON** son accesos de fibra hasta el hogar de hasta $2{,}5$ y $10\text{ Gbps}$, gigabits por segundo. En móvil, **GPRS/EDGE** son evoluciones de 2G, **UMTS/HSPA** corresponden a 3G, **LTE** a 4G y **WiMAX** es acceso inalámbrico fijo de banda ancha. A partir de $30\text{ Mbps}$ se habla de **redes de acceso de nueva generación, NGA**).*

Antes existía una red separada para cada servicio: telefonía, televisión y datos. Hoy domina la **convergencia IP**: unificar el transporte sobre un **único núcleo basado en paquetes IP** que lleva voz, vídeo y datos juntos.

> [!important] Convergencia IP no equivale a «todo viaja por Internet público»
> Un operador usa el protocolo IP dentro de su núcleo privado **gestionado**. Así separa y prioriza servicios críticos (telefonía fija IP o televisión de pago) con calidad de servicio (**QoS**, garantías de retardo y pérdida). Internet público, en cambio, es una red abierta de **mejor esfuerzo (*best-effort*)**, sin garantías de velocidad ni retardo.

### 3. Red Telefónica Conmutada (RTC): telefonía fija tradicional

La **Red Telefónica Conmutada** (**RTC**, o **PSTN**, *Public Switched Telephone Network*) nació para ofrecer llamadas en tiempo real entre dos puntos fijos. Su infraestructura se organiza en tres niveles:

1. **Red de acceso fija:** consta del bucle de abonado de par de cobre (un par por vivienda en mangueras multipar) y las centrales locales. Exige mucha obra civil: **canalizaciones** (prismas, conductos y tubos subterráneos) y **elementos de registro** (cámaras y arquetas para instalar, empalmar o desviar cables).
2. **Red de transporte o troncal:** hoy se basa casi por completo en fibra óptica. Sus **centrales de tránsito** enlazan centrales locales entre sí y conectan al operador fijo con redes móviles y otras compañías.
3. **Interconexión:** enlaces normalizados entre operadores nacionales e internacionales.

Para construir su red troncal de fibra sin excavar todo el país, un operador elige entre dos modelos de alquiler:

- **Circuitos alquilados:** contrata a otro operador capacidad ya activa con interfaces estándar, como **SDH** a $155\text{ Mbps}$ o **Ethernet** entre $10\text{ Mbps}$ y $1\text{ Gbps}$.
- **Fibra oscura (*dark fiber*):** alquila cables de fibra tendidos por empresas eléctricas, ferroviarias o constructoras, pero «sin iluminar» (sin emisores láser ni receptores). El operador conecta sus propios equipos ópticos en los extremos y controla libremente la velocidad.

### 4. Voz sobre IP (VoIP)

La RTC clásica usaba **conmutación de circuitos**, reservando una línea fija por llamada. Con la convergencia IP surgió la **Voz sobre IP** (**VoIP**, *Voice over IP*): la voz se digitaliza, se comprime y viaja en **paquetes IP** sobre la misma red de datos.

- **Ventajas principales:** evita mantener dos redes paralelas (voz y datos). Además, simplifica servicios avanzados como encaminamiento flexible, desvío inteligente, multiconferencia o portar un número fijo a otra sede.
- **Equipos necesarios:** hace falta una conexión IP (por ejemplo, una red local Ethernet o banda ancha) y un terminal compatible (teléfono IP, ordenador o adaptador para teléfonos clásicos). Para llamar a teléfonos de la RTC tradicional se añade además una **pasarela o convertidor de protocolos (*gateway*)**.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre arquitectura de redes y RTC
> - **Confundir «núcleo IP convergente» con «Internet»:** el núcleo IP privado del operador aísla tráfico y garantiza calidad para voz y televisión. Enviar esa misma voz por Internet abierto queda expuesto a congestiones sin garantías.
> - **Pensar que la fibra oscura está averiada:** se llama «oscura» solo porque se alquila sin luz (sin transmisores ópticos conectados). Su vidrio está intacto y listo para iluminarlo con láseres del operador cliente.
> - **Dimensionar la central para el $100\,\%$ de abonados a la vez:** exigiría inversiones desorbitadas. Por eso se diseña para la Hora Cargada, aceptando una pequeña probabilidad de bloqueo en picos excepcionales (como Nochevieja).
> - **Mezclar señalización con tráfico de usuario:** marcar un número o abrir ruta no es el audio de la voz. Las redes modernas envían la señalización por canales lógicos separados para evitar fraudes y acelerar la conexión.

- **Circuitos alquilados frente a fibra oscura:** los circuitos alquilados reducen la inversión inicial en electrónica y el mantenimiento. Sin embargo, encarecen cada subida de caudal. La fibra oscura exige comprar equipos ópticos propios, pero permite multiplicar la capacidad cambiando solo los extremos.
- **RTC tradicional frente a VoIP:** la RTC recibía alimentación eléctrica desde la central y funcionaba incluso durante un apagón doméstico. Un teléfono VoIP, en cambio, depende del *router* y de la corriente local si no tiene batería de respaldo.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** define los seis elementos de una red (acceso, conmutación, central local, núcleo, señalización y tráfico/HC). También clasifica las redes hasta la escala gigabit, detalla la arquitectura física de la RTC (obra civil, circuitos alquilados y fibra oscura) e introduce la convergencia IP y VoIP.
- **Aclaración de terminología frente a los apuntes de origen:** al listar equipos de conmutación, los apuntes mencionan «routers o amplificadores». Conviene separar ambos papeles: un **amplificador** solo regenera la señal física, mientras que un **conmutador** (central telefónica o *router*) decide por qué salida encaminar circuitos o paquetes. Además, las fronteras de velocidad de la tabla se precisan aquí con desigualdades $\le$ para no dejar sin categoría los valores exactos ($1$, $30$, $100\text{ Mbps}$ y $1\text{ Gbps}$).
- **Asignaturas posteriores (Redes de Comunicaciones, Ingeniería de Tráfico y Servicios Multimedia):** formalizan la Hora Cargada con la fórmula de **Erlang-B** (probabilidad de bloqueo en circuitos). También detallan los protocolos de señalización reales: **SS7** en RTC y **SIP** (*Session Initiation Protocol*) en VoIP.

## Conceptos Relacionados

- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Contrasta la conmutación de circuitos de la RTC con la conmutación de paquetes de Internet y motiva la calidad de servicio (QoS) para VoIP.
- [[medios-de-transmision-guiados-y-fibra-optica]] — Describe los cables físicos del bucle de abonado de cobre y la fibra óptica usada en la red troncal y la fibra oscura.
- [[multiplexacion-fdm-tdm-y-cdm]] — Explica cómo la red troncal y los enlaces SDH agrupan cientos de llamadas telefónicas en una sola fibra mediante división en tiempo (TDM).
- [[aplicaciones-de-red-sockets-tcp-y-udp]] — Detalla el envío por paquetes rápidos sin confirmación (UDP) y los límites de retardo de las llamadas VoIP en tiempo real.
- [[redes-celulares-y-evolucion-movil]] — Extiende esta arquitectura fija al acceso móvil, sustituyendo el bucle cableado por estaciones base celulares y gestión de movilidad.
- [[difusion-de-radio-television-iptv-y-streaming]] — Aplica la diferencia entre núcleo IP gestionado del operador e Internet abierto al contraste entre televisión IP (IPTV) y *streaming*.
- [[redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx]] — Detalla cómo evolucionan el bucle de abonado y las redes de acceso fijo hacia tecnologías multiservicio y NGA (xDSL, HFC y FTTH GPON).
- [[leyes-empiricas-adopcion-y-tecnologias-disruptivas-tic]] — Enmarca el salto histórico desde la telefonía fija (*Anytime*) hacia la conectividad móvil, de datos y universal (*Anywhere, Anything, Everybody*).
- [[map-init]] — Abre el bloque de redes fijas, móviles, radiodifusión y acceso de banda ancha en el mapa de Introducción a la Ingeniería de Telecomunicación.

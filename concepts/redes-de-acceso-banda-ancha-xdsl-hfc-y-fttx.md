---
area: redes-y-telematica
subarea: redes-de-acceso-y-telecomunicacion
secondary_areas:
  - comunicaciones-y-transmision
sources: [init]
status: seed
aliases:
  - redes NGA
  - redes de acceso de nueva generación
  - multiple play
  - xDSL
  - ADSL
  - VDSL
  - VDSL2
  - splitter
  - DSLAM
  - HFC
  - DOCSIS
  - FTTx
  - FTTN
  - FTTC
  - FTTB
  - FTTH
  - GPON
  - OLT
  - ONT
prerequisites:
  - "[[medios-de-transmision-guiados-y-fibra-optica]]"
  - "[[arquitectura-de-redes-de-telecomunicacion-y-rtc]]"
  - "[[multiplexacion-fdm-tdm-y-cdm]]"
updated: 2026-12-30
---

# Redes de Acceso de Banda Ancha: xDSL, HFC y FTTx

En [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] vimos que el tramo final entre la central local y cada hogar (el bucle de abonado) fija la velocidad real del usuario. También sabemos por [[medios-de-transmision-guiados-y-fibra-optica]] que el cobre atenúa mucho las frecuencias altas, mientras el coaxial mejora ese margen y la fibra óptica casi elimina las pérdidas. Para ofrecer voz, televisión e Internet juntos sobre una sola conexión, los operadores evolucionaron los cables existentes. Esta nota explica las redes multiservicio y de nueva generación (**NGA**) y compara sus tres pilares fijos: líneas sobre cobre telefónico (**xDSL**), redes híbridas de fibra y coaxial (**HFC**) y fibra óptica hasta el edificio u hogar (**FTTx/GPON**). Así prepara la distribución inalámbrica doméstica en [[redes-inalambricas-wifi-ieee-802-11]].

## Intuición e Invariante

Las redes de acceso de banda ancha conectan cada vivienda con el núcleo del operador a velocidades de decenas o miles de megabits por segundo. Para evitar obras masivas de golpe, evolucionaron en tres etapas. Primero exprimieron el cable telefónico existente (xDSL), luego mezclaron fibra con cable coaxial de televisión (HFC) y finalmente llevaron la fibra hasta la propia casa (FTTH).

Recuerda tres ideas previas. El **par de cobre** pierde mucha señal cuando suben la frecuencia o la distancia, mientras la **fibra óptica** apenas atenúa (según [[medios-de-transmision-guiados-y-fibra-optica]]). Una **red de acceso** une el hogar con la central local (según [[arquitectura-de-redes-de-telecomunicacion-y-rtc]]). Además, **multiplexar** permite compartir un mismo cable dividiéndolo en bandas de frecuencia o en turnos de tiempo (según [[multiplexacion-fdm-tdm-y-cdm]]).

Imagina el suministro de agua de un barrio. Si aprovechas las tuberías viejas y estrechas de cada edificio, puedes subir algo la presión, pero los pisos más alejados reciben apenas un chorrito (**xDSL** sobre cobre). Si llevas una tubería principal moderna hasta la manzana y de ahí repartes con tubos medianos compartidos entre vecinos, mejora el caudal salvo en hora punta (**HFC**). Si finalmente sustituyes el conducto entero hasta cada grifo por vidrio ancho y liso, la pérdida casi desaparece y sobra caudal para toda la casa (**FTTH**).

> [!important] Invariante central
> La capacidad de un acceso fijo aumenta cuanto **menos tramo metálico** recorre la señal y más cerca del hogar llega la **fibra óptica**. La migración hacia redes de nueva generación consiste en acortar el cobre hasta sustituirlo por completo con repartidores de vidrio sin electricidad (divisores ópticos pasivos).

## Formalismo Canónico

Primero situamos las redes multiservicio (*multiple play*) y las redes de nueva generación (**NGA**). Después detallamos las tres familias de acceso fijo —**xDSL**, **HFC/DOCSIS** y **FTTx/GPON**— y las comparamos cuantitativamente.

### 1. Redes multiservicio (*multiple play*) y acceso de nueva generación (NGA)

Gracias a la convergencia hacia un núcleo basado en **IP** (Protocolo de Internet), un mismo operador entrega varios servicios sobre un único acceso físico. Un paquete comercial que combina telefonía fija, Internet, televisión y móvil forma una **red multiservicio** (*multiple play*, habitualmente *triple* o *quadruple play*).

Se llaman **redes de acceso de nueva generación** (**NGA**, *Next Generation Access*) las infraestructuras que superan la banda ancha básica. Ofrecen más de $30\text{ Mbps}$ (megabits por segundo) y llegan hasta varios **Gbps** (gigabits por segundo).

| Medio físico de acceso | Tecnologías representativas *(detalladas abajo)* | Categoría típica |
| :--- | :--- | :--- |
| **Fijo guiado — Par de cobre** | **xDSL** (ADSL, ADSL2+) | Banda ancha ($1\text{--}24\text{ Mbps}$) |
| **Fijo guiado — Mixto par-fibra** | **VDSL / VDSL2** (con FTTC/FTTN) | **NGA** ($30\text{--}100+\text{ Mbps}$) |
| **Fijo guiado — Coaxial / Híbrido** | Coaxial puro (CATV), **HFC / DOCSIS 3.0–3.1** | **NGA** (cientos de Mbps a Gbps) |
| **Fijo guiado — Fibra óptica** | **FTTx** (FTTC, FTTB, **FTTH / GPON**) | **NGA** (ultra banda ancha y gigabit) |
| **Fijo guiado — Líneas eléctricas** | **PLC** (comunicaciones por la red eléctrica) | Uso puntual / red interior |
| **Inalámbrico (no guiado)** | Wi-Fi/Bluetooth/ZigBee, WiMAX/LMDS, satélites HTS (banda Ka), 3G/4G/5G | Acceso local o móvil (**NGA** en 4G/5G) |

*(Siglas de la tabla: **CATV** es televisión por cable; **PLC** significa Power Line Communications; **WiMAX/LMDS** son accesos fijos por radio; **HTS** designa satélites de alto caudal en **banda Ka**, una banda de microondas altas usada por satélites; **ZigBee** es radio de muy bajo consumo para sensores. Las siglas **ADSL, VDSL, DOCSIS, FTTx y GPON** se definen en las secciones siguientes).*

### 2. Acceso sobre par de cobre: xDSL (ADSL y VDSL)

La familia **xDSL** (*Digital Subscriber Line*, línea de abonado digital) reutiliza el par telefónico de cobre que ya entra en cada vivienda. Su versión más extendida fue **ADSL** (*Asymmetric DSL*, línea digital asimétrica), con velocidades típicas de $1$ a $20\text{ Mbps}$ (hasta $\approx 24\text{ Mbps}$ en ADSL2+).

Para que una llamada de voz clásica conviva con Internet sin interferencias, ADSL reparte el espectro del cable en tres franjas. Lo hace mediante **FDM** (multiplexación por división en frecuencia: enviar varias señales a la vez usando bandas distintas, de [[multiplexacion-fdm-tdm-y-cdm]]):

- **Banda de voz tradicional (RTC, red telefónica fija tradicional), fax y señalización:** ocupa las frecuencias bajas ($0\text{--}4\text{ kHz}$, kilohercios). Entre la voz y los datos se deja una **zona de guarda** hasta $25\text{ kHz}$ (un margen vacío para que no se pisen).
- **Banda de datos de subida (*upstream*):** franja intermedia estrecha ($\approx 25\text{--}138\text{ kHz}$).
- **Banda de datos de bajada (*downstream*):** franja superior mucho más ancha ($\approx 138\text{--}1\,104\text{ kHz}$ en ADSL clásico, ampliada hasta $2{,}2\text{ MHz}$, megahercios, en ADSL2+).

El enlace es **asimétrico** porque reserva un rango de frecuencias mucho mayor a la bajada que a la subida. Eso imita el consumo doméstico, donde descargar páginas y vídeo exige más caudal que enviar peticiones. Para transportar datos en cada banda, ADSL emplea modulación digital multiportadora **DMT** (*Discrete Multi-Tone*). Esta técnica divide la banda en cientos de subcanales estrechos que no se interfieren entre sí y ajusta cuántos bits envía en cada uno según el ruido local.

> [!note] Equipos clave en una línea ADSL
> - ***Splitter* (filtro separador):** se coloca en ambos extremos del par de cobre (vivienda y central local). Combina un **filtro paso bajo** (deja pasar solo la voz grave hacia el teléfono o la central RTC) y un **filtro paso alto** (envía las frecuencias altas de datos al módem o al multiplexor).
> - **Módem-*router* ADSL:** traduce en casa los bits digitales a señales moduladas (ondas adaptadas al cable de cobre) y reparte Internet, Wi-Fi y tráfico de televisión IP (**IPTV**).
> - **DSLAM (*Digital Subscriber Line Access Multiplexer*):** equipo situado en la central local que recibe el extremo de los enlaces xDSL de cientos de abonados. Extrae sus paquetes de datos y los concentra hacia la red IP del operador (Internet, voz sobre IP o **VoIP**, y el centro emisor o cabecera de IPTV).

```mermaid
flowchart LR
    TEL["Teléfono fijo<br/>(voz baja)"] <--> SP1["Splitter<br/>(paso bajo / paso alto)"]
    MOD["Módem-router ADSL<br/>(Wi-Fi, PC, IPTV)"] <--> SP1
    SP1 <--> BUC["Bucle de abonado<br/>(par de cobre)"]
    BUC <--> SP2["Splitter<br/>(central local)"]
    SP2 <--> CONV["Conmutador de voz<br/>(RTC)"]
    SP2 <--> DSLAM["DSLAM<br/>(multiplexor DSL)"]
    DSLAM <--> IP["Red IP gestionada<br/>(Internet, VoIP, IPTV)"]
```

Como la atenuación del cobre se dispara con la frecuencia y la distancia, ADSL pierde velocidad rápidamente más allá de $2\text{--}3\text{ km}$. Para alcanzar velocidades **NGA** ($30\text{--}100\text{ Mbps}$), **VDSL / VDSL2** (*Very high speed DSL*) utiliza frecuencias de hasta $17\text{--}30\text{ MHz}$. Esas ondas se apagan enseguida en el metal, así que VDSL exige acortar el cobre a menos de $300\text{--}500\text{ m}$ acercando la fibra hasta un armario de calle.

### 3. Redes híbridas de fibra y coaxial (HFC / DOCSIS)

Las redes **HFC** (*Hybrid Fiber-Coaxial*, híbridas de fibra y coaxial) evolucionan desde las antiguas redes de televisión por cable (**CATV**). Dividen el recorrido en dos medios distintos:

1. **Tramo troncal y de distribución en fibra óptica:** lleva las señales desde la cabecera del operador hasta un **nodo óptico** de barrio (que atiende entre varias decenas y pocos cientos de hogares).
2. **Último tramo en cable coaxial:** el nodo óptico convierte la luz en señal eléctrica de radiofrecuencia y la reparte por cable coaxial en árbol hasta cada vivienda.

El transporte bidireccional de datos sobre ese coaxial sigue los estándares **DOCSIS** (*Data Over Cable Service Interface Specification*). En la vivienda se instala un **cable módem** y en la cabecera opera el **CMTS** (*Cable Modem Termination System*, equipo que coordina los canales de subida y bajada).

El cable coaxial ofrece cientos de megahercios de ancho de banda, mucho más que el par telefónico. Así HFC salta desde decenas de Mbps en DOCSIS 1.0/2.0 hasta cientos de Mbps y varios Gbps en **DOCSIS 3.0 y 3.1** (NGA) sin recablear los edificios. Su principal límite es que el coaxial de barrio es un **medio compartido entre vecinos** del mismo nodo. Además, exige amplificadores eléctricos alimentados a lo largo de la calle.

### 4. Redes de acceso de fibra óptica: FTTx y arquitectura GPON

La familia **FTTx** (*Fiber To The x*, fibra hasta el punto $x$) clasifica el despliegue según cuánto se acerca la fibra óptica al usuario antes de pasar al cable metálico:

- **FTTN (*Fiber To The Node / Neighborhood*):** la fibra llega a un nodo de vecindario; los últimos $> 300\text{ m}$ (más de $1\,000$ pies) se cubren con cobre VDSL.
- **FTTC (*Fiber To The Curb / Cabinet*):** la fibra alcanza el armario de acera; quedan menos de $300\text{ m}$ de par de cobre VDSL2.
- **FTTB (*Fiber To The Building*):** la fibra entra hasta el cuarto técnico del edificio; el reparto interior se hace con cable de red local **Ethernet** o cobre corto.
- **FTTH (*Fiber To The Home*):** la fibra óptica llega sin interrupciones hasta el interior de la vivienda. Allí una **ONT** (*Optical Network Terminal*, terminal de red óptica) convierte la luz en señal Ethernet hacia el *router*.

![[assets/redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx-espectro-y-fttx.svg]]

La arquitectura FTTH dominante en todo el mundo es **GPON** (*Gigabit-capable Passive Optical Network*, red óptica pasiva con capacidad gigabit). Es una red **punto a multipunto** donde una sola fibra saliente de la central atiende a decenas de viviendas sin poner electricidad en la calle:

> [!note] Funcionamiento de un árbol FTTH GPON
> - **OLT (*Optical Line Terminal*):** equipo activo en la central local que inyecta y recibe la señal óptica hacia la red IP troncal.
> - **Divisor óptico pasivo (*splitter* óptico):** pieza puramente óptica (sin corriente eléctrica ni baterías) instalada en la calle o el edificio. Divide la luz de una fibra en $N$ ramas con una relación habitual de **$1{:}32$** (o $1{:}64$, donde un puerto OLT alimenta $32$ o $64$ viviendas).
> - **ONT (*Optical Network Terminal*):** equipo óptico doméstico que filtra únicamente los datos destinados a esa vivienda.
> - **Separación de sentidos y usuarios:** bajada y subida viajan por la misma fibra usando dos colores distintos de luz infrarroja (**WDM**, multiplexación por longitud de onda: $1\,490\text{ nm}$ en bajada y $1\,310\text{ nm}$ en subida, en nanómetros). En **bajada**, el OLT emite un bloque organizado de bits (**trama**) cifrado por turnos de tiempo (**TDM**, de [[multiplexacion-fdm-tdm-y-cdm]]) hacia todas las ONT, y cada una descarta lo ajeno. En **subida**, las ONT se turnan mediante **TDMA** (acceso múltiple por turnos de tiempo) bajo las órdenes del OLT para no chocar en el divisor.

Un puerto estándar GPON ofrece una capacidad agregada (total compartida entre todos los usuarios de ese puerto) de $C_{\text{bajada}} \approx 2{,}488\text{ Gbps}$ en bajada y $C_{\text{subida}} \approx 1{,}244\text{ Gbps}$ en subida. Su sucesora **XGS-PON** alcanza $10\text{ Gbps}$ simétricos sobre la misma fibra.

**Ejemplo resuelto (caudal garantizado frente a pico en GPON $1{:}32$):** una fibra GPON con una capacidad bruta (tasa de línea) en bajada de $C_{\text{bajada}} = 2\,488\text{ Mbps}$ se divide entre $N = 32$ viviendas mediante un divisor pasivo $1{:}32$ (la carga útil efectiva tras tramas de control ronda $\approx 2{,}2\text{--}2{,}3\text{ Gbps}$).

1. **Si las $32$ viviendas descargaran al máximo en el mismo segundo:** la tasa bruta media por hogar ($V_{\text{simultánea}}$) sería:

$$
V_{\text{simultánea}} = \frac{C_{\text{bajada}}}{N} = \frac{2\,488\text{ Mbps}}{32} = 77{,}75\text{ Mbps}
$$

2. **En uso real (compartición estadística):** como nunca descargan todos los vecinos al máximo a la vez, el operador puede comercializar conexiones de $600\text{ Mbps}$ o $1\text{ Gbps}$ pico sobre ese mismo árbol pasivo.

### 5. Comparativa de las tres tecnologías de acceso fijo

| Criterio | xDSL (ADSL / VDSL2) | HFC (DOCSIS 3.0 / 3.1) | FTTH (GPON / XGS-PON) |
| :--- | :--- | :--- | :--- |
| **Medio hasta la vivienda** | Par de cobre dedicado | Fibra al barrio + coaxial compartido | Fibra monomodo (un único haz sin rebotes) hasta la ONT |
| **Velocidad típica** | $1\text{--}24\text{ Mbps}$ (ADSL2+); $30\text{--}100\text{ Mbps}$ (VDSL2) | $100\text{ Mbps}$ a $> 1\text{ Gbps}$ (bajada) | $300\text{ Mbps}$ a $1\text{--}10\text{ Gbps}$ (simétrica) |
| **Sensibilidad a la distancia** | Muy alta (cae bruscamente a $> 1\text{--}3\text{ km}$) | Baja hasta el nodo; requiere amplificadores | Mínima (hasta $20\text{ km}$ sin electrónica callejera) |
| **Electrónica en calle** | Ninguna (ADSL) o armario activo (FTTC) | Nodo óptico y amplificadores eléctricos | **Ninguna** (divisores ópticos pasivos) |
| **Compartición del medio** | Bucle dedicado hasta el DSLAM | Coaxial compartido por nodo de barrio | Fibra compartida ($1{:}32$ o $1{:}64$) por TDM/TDMA |

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre xDSL, HFC y FTTx/GPON
> - **Creer que el *splitter* ADSL es un único «filtro paso banda»:** para separar voz y datos sin que se molesten, el *splitter* combina en realidad un **filtro paso bajo** (deja pasar solo las frecuencias bajas de voz hacia el teléfono) y un **filtro paso alto** (envía las frecuencias altas al módem).
> - **Confundir «fibra óptica comercial» con FTTH real:** algunos despliegues llamados «fibra» son en realidad **HFC** o **FTTC**, donde los últimos metros hasta el enchufe de casa siguen siendo cable coaxial o par de cobre.
> - **Mezclar especificaciones de GPON con las de 5G:** una red FTTH GPON usa fibra monomodo con multiplexación TDM/TDMA y división pasiva $1{:}32$. En cambio, la banda radio de $3\,400\text{--}3\,800\text{ MHz}$, la modulación multinivel avanzada (`256-QAM`) y el *edge computing* (procesado junto a la estación base) pertenecen al acceso móvil **5G**, no a GPON.
> - **Asumir que GPON dedica $2{,}5\text{ Gbps}$ exclusivos a cada piso:** el árbol óptico se comparte entre $32$ o $64$ abonados; cada usuario disfruta $1\text{ Gbps}$ porque el tráfico doméstico llega a ráfagas y no todos saturan la fibra a la vez.

- **Compromiso inversión inicial frente a mantenimiento:** reutilizar cobre (xDSL) o coaxial (HFC) evita abrir zanjas y acelera el despliegue inicial. Sin embargo, el cobre pierde caudal con la distancia y el coaxial exige alimentar amplificadores callejeros. Desplegar FTTH cuesta más obra civil al principio. A cambio, al ser una red **pasiva** sin electrónica en la calle, reduce averías, consumo eléctrico y costes a largo plazo.
- **Compromiso asimetría frente a simetría:** ADSL y DOCSIS clásicos reservaban mucha más banda para bajada que para subida. El teletrabajo, las videollamadas y la copia en la nube han vuelto imprescindible la alta velocidad de subida simétrica que facilita FTTH.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** engloba estas tecnologías bajo las redes multiservicio (*multiple play*) y el salto a redes **NGA** ($> 30\text{ Mbps}$). Detalla el espectro asimétrico y la arquitectura con *splitter* y DSLAM en ADSL, la clasificación de accesos fijos e inalámbricos, las redes híbridas **HFC**, la jerarquía **FTTx** (`FTTN`, `FTTC`, `FTTB`, `FTTH`) y el esquema punto a multipunto **GPON** ($1{:}32$ con TDM).
- **Aclaraciones sobre esquemas y erratas en apuntes de origen:** el dibujo esquemático de ADSL en los apuntes rotula la voz en `0–20 kHz`, la subida en `25–200 kHz` y la bajada en `250–1 000 kHz`, y describe el *splitter* como «filtro paso banda». Aquí se muestran las bandas normalizadas de ADSL ($0\text{--}4\text{ kHz}$ para voz telefónica, $25\text{--}138\text{ kHz}$ para subida y $138\text{--}1\,104\text{ kHz}$ para bajada) y se precisa su estructura paso bajo + paso alto. Además, en el bloque final de los apuntes aparecen mezcladas bajo GPON propiedades propias de 5G (`3 400–3 800 MHz`, `< 5 ms`, *edge computing*); en esta base de conocimiento cada una figura en su nota correspondiente.
- **Asignaturas posteriores (Redes de Comunicaciones, Sistemas de Transmisión / STRA y Comunicaciones Ópticas / COPT):** analizan la modulación multiportadora **DMT** y el *vectoring* (cancelación de interferencias entre pares vecinos) en VDSL2, el protocolo **DOCSIS** en HFC y el presupuesto de potencia óptica (pérdidas de unos $15\text{--}18\text{ dB}$ en un divisor $1{:}32$) junto con el cifrado AES en bajada de GPON y XGS-PON.

## Conceptos Relacionados

- [[medios-de-transmision-guiados-y-fibra-optica]] — Explica las propiedades físicas de atenuación del cobre, coaxial y fibra monomodo que justifican el paso de xDSL y HFC hacia FTTH.
- [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] — Define el bucle de abonado, la central local, la convergencia IP y la tabla completa de velocidades hasta redes gigabit y NGA.
- [[multiplexacion-fdm-tdm-y-cdm]] — Formaliza la división en frecuencia (FDM, base del espectro ADSL) y en tiempo (TDM/TDMA, base del árbol compartido GPON).
- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Muestra cómo los paquetes de Internet cruzan el acceso (ADSL o FTTH con ONT) hacia los proveedores de nivel superior.
- [[difusion-de-radio-television-iptv-y-streaming]] — Ilustra cómo la red IP gestionada detrás del DSLAM o el OLT entrega IPTV con calidad de servicio junto al acceso a Internet.
- [[redes-celulares-y-evolucion-movil]] — Cubre la rama móvil de las redes NGA (4G LTE y 5G) que complementa a xDSL, HFC y FTTH.
- [[redes-inalambricas-wifi-ieee-802-11]] — Explica el último salto inalámbrico dentro del hogar u oficina que reparte la velocidad entregada por el *router* xDSL, HFC o FTTH.
- [[map-init]] — Integra el bloque de redes multiservicio y acceso de banda ancha dentro del mapa de Introducción a la Ingeniería de Telecomunicación.

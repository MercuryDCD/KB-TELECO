---
area: redes-y-telematica
subarea: redes-de-acceso-y-telecomunicacion
secondary_areas:
  - comunicaciones-y-transmision
sources: [init]
status: seed
aliases:
  - red celular
  - telefonía móvil
  - reutilización de frecuencias
  - GSM
  - BTS
  - BSC
  - MSC
  - HLR
  - VLR
  - roaming
  - itinerancia
  - handover
  - traspaso de llamadas
  - 1G 2G 3G 4G 5G
  - UMTS
  - LTE
  - OFDMA
  - edge computing
prerequisites:
  - "[[espectro-radioelectrico-y-propagacion]]"
  - "[[multiplexacion-fdm-tdm-y-cdm]]"
  - "[[arquitectura-de-redes-de-telecomunicacion-y-rtc]]"
updated: 2026-12-30
---

# Redes Celulares y Evolución Móvil (1G–5G)

En [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] vimos cómo la telefonía fija enlaza hogares mediante un cable dedicado. Al caminar o viajar en coche, ese cable desaparece y el acceso pasa a ondas de radio ([[espectro-radioelectrico-y-propagacion]]). Varios usuarios comparten el aire gracias a la multiplexación (técnicas para repartir un enlace por frecuencia, tiempo o código, vistas en [[multiplexacion-fdm-tdm-y-cdm]]). Como el espectro es escaso, una sola antena gigante se saturaría enseguida. Esta nota explica cómo dividir el territorio en células para reutilizar frecuencias, cómo localizar y traspasar llamadas sin cortes y cómo evolucionó la red móvil desde 1G hasta 5G.

## Intuición e Invariante

Una red celular divide el territorio en zonas pequeñas llamadas células, atendidas por estaciones base de potencia moderada. Al limitar su alcance, las mismas frecuencias se reutilizan kilómetros más allá sin interferirse y multiplican los usuarios simultáneos.

Recuerda tres ideas previas. Las ondas de radio terrestres aprovechan mejor la banda entre cien megahercios y tres gigahercios, hoy muy congestionada (según [[espectro-radioelectrico-y-propagacion]]). Varios terminales comparten una antena separándose por frecuencia, tiempo o código (según [[multiplexacion-fdm-tdm-y-cdm]]). Además, toda red une un acceso local con centrales troncales mediante mensajes internos de control que coordinan cada llamada (según [[arquitectura-de-redes-de-telecomunicacion-y-rtc]]).

Imagina dar clase con un megáfono gigantesco en el centro de una ciudad: solo podría hablar una persona en diez kilómetros a la redonda. Si en cambio hablas a volumen normal dentro de un aula, en el edificio de enfrente otra persona puede hablar al mismo volumen sin molestarte. Una red celular hace lo mismo con antenas de corto alcance. Si además sales del aula hablando y otra antena toma el relevo de forma invisible, la conversación nunca se corta.

> [!important] Invariante central
> La capacidad móvil crece sobre todo **encogiendo las células para reutilizar el mismo espectro muchas veces** y mejorando cómo se codifican los datos sobre las ondas. Dividir el mapa en zonas pequeñas exige, a cambio, un control constante para localizar al usuario y traspasar sus llamadas en movimiento.

## Formalismo Canónico

Primero formalizamos la reutilización de frecuencias en una malla celular. Después recorremos la arquitectura clásica del sistema móvil digital **GSM** (*Global System for Mobile Communications*), distinguimos itinerancia (*roaming*) de traspaso (*handover*) y comparamos las generaciones de 1G a 5G.

### 1. Células y reutilización de frecuencias

Para cubrir una región sin huecos se modela cada zona de cobertura como un hexágono llamado **célula** (o celda). Cada célula tiene su propia estación base conectada a la red troncal y recibe un subconjunto de canales radio.

Dos células vecinas no pueden usar la misma frecuencia porque los teléfonos cercanos al borde sufrirían interferencias. Por eso, los $M$ canales totales disponibles se reparten en un grupo de $K$ células contiguas llamado **clúster** (por ejemplo, $K = 7$, con juegos de frecuencias $f_1, f_2, \dots, f_7$). Cada célula recibe $m = M / K$ canales, y el mosaico completo de $K$ frecuencias se repite por toda la ciudad.

Si el territorio se cubre con $N_{\text{cel}}$ células (es decir, $N_{\text{cel}} / K$ clústeres repetidos), la capacidad total simultánea $C_{\text{total}}$ se multiplica por el número de veces que se reutiliza el espectro:

$$
C_{\text{total}} = \frac{N_{\text{cel}}}{K} \cdot M = N_{\text{cel}} \cdot m
$$

**Ejemplo resuelto (ganancia por reutilización):** un operador posee $M = 70$ canales de radio y forma clústeres de $K = 7$ células. Cada célula obtiene $m = 70 / 7 = 10$ canales. Al cubrir una ciudad con $N_{\text{cel}} = 35$ células ($5$ clústeres completos), la capacidad total pasa de $70$ llamadas (con una antena única) a:

$$
C_{\text{total}} = 35 \times 10 = 350 \text{ llamadas simultáneas}
$$

Si el centro urbano se satura, el operador divide cada célula en microcélulas bajando la potencia de las antenas. Así vuelve a multiplicar la capacidad sin comprar más espectro.

![[assets/redes-celulares-y-evolucion-movil-celdas-y-handover.svg]]

La figura muestra a la izquierda tres clústeres hexagonales ($K = 7$) donde $f_1$ se reutiliza sin tocar celdas vecinas. A la derecha ilustra el traspaso automático de un terminal que pasa de la estación base A a la B.

### 2. Arquitectura de una red celular (modelo GSM 2G / 3G)

La arquitectura móvil clásica de 2G **GSM** y 3G separa el acceso por radio del núcleo de conmutación y gestión de movilidad:

> [!note] Componentes clave de la arquitectura GSM
> - **MS (*Mobile Station*):** terminal móvil del usuario junto con su **tarjeta SIM** (*Subscriber Identity Module*, chip que guarda su identidad y claves).
> - **Red de acceso radio o BSS (*Base Station Subsystem*):**
>   - **BTS (*Base Transceiver Station*):** estación base de cada célula (antena y transceptores que emiten y reciben radio) conectada por aire con los terminales.
>   - **BSC (*Base Station Controller*):** controlador que gestiona varias BTS, reparte canales de radio y coordina los cambios de antena locales.
> - **Núcleo troncal o NSS (*Network and Switching Subsystem*):**
>   - **MSC (*Mobile Switching Center*):** central de conmutación móvil que encamina llamadas y conecta con la red telefónica fija tradicional (**RTC**) y otros operadores.
>   - **HLR (*Home Location Register*):** base de datos central del operador con el perfil de cada abonado, su estado (apagado, libre, comunicando) y su zona actual.
>   - **VLR (*Visitor Location Register*):** base de datos temporal junto al MSC que registra los terminales presentes en esa área para no saturar el HLR.
>   - **AuC (*Authentication Center*) y EIR (*Equipment Identity Register*):** el primero valida las claves de la SIM contra suplantaciones; el segundo comprueba el identificador del aparato para bloquear móviles robados.
>   - **OMC / NMS (*Operation and Maintenance Center* / *Network Management System*):** centro de supervisión, alarmas y mantenimiento de la red.

```mermaid
flowchart LR
    MS["Terminal móvil<br/>(MS + SIM)"] <--> BTS["Estación base<br/>(BTS)"]
    BTS <--> BSC["Controlador de<br/>estaciones (BSC)"]
    BSC <--> MSC["Central móvil<br/>(MSC)"]
    MSC <--> RTC["RTC / Otras redes<br/>móviles e IP"]
    HLR["HLR / VLR<br/>(localización)"] -.-> MSC
    AUC["AuC / EIR<br/>(autenticación y equipo)"] -.-> MSC
```

*(En 3G los bloques equivalentes a BTS y BSC se llaman **Nodo B** y **RNC**, controlador de red radio. En 4G y 5G las funciones del controlador se integran dentro de la propia estación base —**eNodeB** en 4G y **gNodeB** en 5G— para recortar el retardo).*

### 3. Gestión de movilidad: itinerancia (*roaming*) y traspaso (*handover*)

Moverse libremente por un país o el extranjero sin perder llamadas depende de dos procesos complementarios:

- **Itinerancia (*roaming*):** seguimiento continuo del terminal mientras cambia de estación base. Cuando el teléfono entra en otra zona, avisa a la red y actualiza el registro central **HLR** (y el **VLR** local). Así, al llegar una llamada entrante, la red consulta el HLR y la envía a la antena exacta donde está el usuario. Si el abonado sale de la cobertura de su operador (por ejemplo, en otro país), se registra en otra red con acuerdo comercial: ese *roaming* internacional es solo un caso particular del concepto general.
- **Traspaso (*handover* o *handoff*):** cambio automático de estación base **en mitad de una llamada o sesión de datos activa**. Cuando el usuario se aleja de la BTS A y recibe mejor señal de la BTS B, la red asigna un canal libre en B y conmuta el enlace en milisegundos sin cortar la comunicación.

### 4. Evolución de las generaciones móviles: 1G a 5G

Antes de leer la tabla conviene fijar el vocabulario de acceso y modulación que aparece en cada salto generacional:

- **Acceso múltiple:** **FDMA**, **TDMA** y **CDMA** son las versiones multiusuario de dividir el medio por frecuencia, tiempo o código (vistas en [[multiplexacion-fdm-tdm-y-cdm]]). **OFDMA** (y su forma de onda **CP-OFDM**) divide un canal ancho en cientos de frecuencias paralelas ortogonales que se reparten dinámicamente entre terminales.
- **Modulación y símbolos:** cada estado distinto de la onda es un **símbolo**. **FM** varía la frecuencia; **8PSK** usa $8$ fases ($3\text{ bits/símbolo}$); **QAM** (modulación de amplitud en cuadratura) combina amplitud y fase para enviar más bits por símbolo ($16\text{QAM}$ envía $4$, $64\text{QAM}$ envía $6$ y $256\text{QAM}$ envía $8$).
- **Unidades:** **kbps**, **Mbps** y **Gbps** miden miles, millones y miles de millones de bits por segundo; **ms** indica milisegundos y **MHz** megahercios.

| Generación / estándar | Año orientativo | Técnica de acceso y modulación | Velocidad típica (bajada / subida) | Hito principal |
| :--- | :---: | :--- | :--- | :--- |
| **1G** (TMA / AMPS) | Años 80 | **FDMA** analógica (voz en FM) | Solo voz analógica | Primera movilidad real (*Anywhere*), sin cifrado digital |
| **2G GSM** | 1991 | **FDMA + TDMA** digital | $9{,}6\text{ kbps}$ / $9{,}6\text{ kbps}$ | Voz digital, tarjeta SIM y mensajes de texto **SMS** |
| **2.5G / 2.75G** (GPRS, EDGE, EDGE+) | 1997–2007 | TDMA por paquetes; **8PSK** en EDGE | $171\text{ kbps}$ (GPRS), $384\text{ kbps}$ (EDGE), $\approx 1{,}3\text{ Mbps}$ (EDGE+) | Primeros datos por paquetes sobre la red GSM |
| **3G UMTS / HSPA / HSPA+** | 2000–2008 | **CDMA** (WCDMA); **16QAM / 64QAM** en HSPA+ | $384\text{ kbps}\text{--}2\text{ Mbps}$ (UMTS inicial); $4\text{--}14{,}4 / 5{,}8\text{ Mbps}$ (HSPA); $21 / 11\text{ Mbps}$ (HSPA+) | Banda ancha móvil y convergencia de voz con datos IP (Protocolo de Internet) |
| **4G LTE** (*Long Term Evolution*) | 2009 | **OFDMA** (bajada), **64QAM** (y 256QAM) | Hasta $300\text{ Mbps}$ / $75\text{ Mbps}$ (ultra banda ancha) | Núcleo puramente IP (*all-IP*), vídeo fluido y menor retardo |
| **5G NR** (*New Radio*) | Desde 2019 | **OFDMA / CP-OFDM**, hasta **256QAM** | $> 1\text{ Gbps}$ (redes gigabit, simétrica o asimétrica) | Latencia $< 5\text{ ms}$, espectro en $3\,400\text{--}3\,800\text{ MHz}$ y *edge computing* |

*(Nombres de estándares: **TMA/AMPS** fueron redes analógicas 1G; **GPRS** y **EDGE** añadieron paquetes de datos a GSM; **UMTS/WCDMA** y **HSPA** forman la familia 3G).*

La quinta generación (**5G**) incorpora la **computación en el borde (*edge computing*)**. En lugar de enviar datos de un coche autónomo o un sensor industrial hasta servidores centrales lejanos, el procesado ocurre junto a la propia estación base. Así se reducen los milisegundos de viaje y se alcanzan latencias inferiores a $5\text{ ms}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre redes celulares y generaciones móviles
> - **Confundir *roaming* con *handover*:** el *roaming* rastrea dónde está el móvil aunque no llame y permite conectarse a otro operador. El *handover* cambia de antena en caliente **durante** una llamada o sesión activa sin cortarla.
> - **Creer que el *roaming* solo ocurre en el extranjero:** al moverte de un barrio a otro dentro de tu propio operador, tu móvil actualiza su posición en el HLR/VLR. Ese seguimiento interno también es itinerancia (*roaming*).
> - **Atribuir multiplexación CDM/CDMA a 4G LTE y 5G:** CDMA caracterizó a 3G (UMTS). En cambio, 4G LTE y 5G NR emplean **OFDMA** porque resiste mejor los rebotes urbanos y escala a bandas mucho más anchas.
> - **Tomar los hexágonos como la forma real de la señal:** la cobertura real es irregular por edificios y colinas. El hexágono es solo un modelo geométrico para planificar frecuencias sin huecos ni solapes.

- **Células grandes frente a células pequeñas:** usar células amplias en frecuencias bajas ($700\text{--}900\text{ MHz}$) abarata cubrir zonas rurales con pocas torres. En ciudades densas convienen células pequeñas en bandas más altas (como $3\,400\text{--}3\,800\text{ MHz}$ en 5G). Aportan enorme capacidad por metro cuadrado, pero exigen muchas más antenas y más *handovers*.
- **Modulación de alto orden (256-QAM) frente a ruido:** enviar $8\text{ bits}$ por símbolo dispara la velocidad cerca de la antena con señal limpia. Si el móvil entra en un garaje y sube el ruido, los $256$ estados se confunden. Entonces la red baja automáticamente a modulaciones más robustas, como **QPSK** ($4$ estados, $2\text{ bits/símbolo}$), para no cortar el enlace.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** presenta las células, la reutilización de frecuencias y la arquitectura GSM (`BTS`, `BSC`, `MSC`, `HLR/VLR`, `AuC`, `EIR`, `OMC`). También diferencia *roaming* de *handover* y resume la evolución 1G–5G junto con *edge computing* y la banda de $3\,400\text{--}3\,800\text{ MHz}$.
- **Aclaraciones sobre erratas en los apuntes originales de INIT:** la tabla resumen inicial atribuye «Multiplexación CDM» a 4G y 5G, contradiciendo la tabla detallada posterior que indica correctamente **OFDMA** para 4G LTE (y usado también en 5G NR). Además, el recuadro de itinerancia escribe `HLR (Home Locator Resource)` en lugar del estándar ***Home Location Register***, y la última fila rotula `5G (LTE-A)` cuando LTE-Advanced es 4.5G y 5G usa **5G NR**. En velocidades, la tabla de origen imprime `13 Mbps` en EDGE+ (errata por falta de coma respecto a $\approx 1{,}3\text{ Mbps}$) y asigna `4–10 Mbps` al UMTS del año 2000 (cifra que ya corresponde a la evolución HSDPA, frente a los $384\text{ kbps}\text{--}2\text{ Mbps}$ iniciales). Por último, en la conversión de la página final pueden juntarse las características de 5G con las de fibra hasta el hogar (**FTTH/GPON**); aquí quedan separadas con rigor.
- **Asignaturas posteriores (Comunicaciones Móviles y Radiocomunicaciones):** calculan la relación señal a interferencia cocanal ($C/I$) según el factor $K$. También profundizan en OFDMA, en los núcleos 4G/5G (*EPC* y *5G Core*) y en el control de potencia en CDMA.

## Conceptos Relacionados

- [[espectro-radioelectrico-y-propagacion]] — Explica por qué las bandas bajas cubren más kilómetros y penetran mejor en edificios mientras las bandas de $3{,}5\text{ GHz}$ ofrecen más capacidad a menor alcance.
- [[multiplexacion-fdm-tdm-y-cdm]] — Formaliza FDM, TDM y CDM (base de 1G, 2G GSM y 3G UMTS) antes del salto a subportadoras ortogonales OFDMA en 4G y 5G.
- [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] — Muestra el esquema general de acceso, núcleo y señalización y la red telefónica fija (RTC) con la que enlaza el MSC móvil.
- [[antenas-radioenlaces-y-comunicaciones-satelitales]] — Describe las antenas directivas de las estaciones base, las antenas fractales multibanda de los móviles y los radioenlaces troncales.
- [[modulacion-analogica-y-digital-basica]] — Introduce las modulaciones digitales por amplitud y fase (ASK y PSK) cuya combinación da origen a QPSK y QAM en 3G, 4G y 5G.
- [[retardos-perdida-y-caudal-en-redes]] — Cuantifica los retardos de propagación y procesamiento que el *edge computing* en 5G busca bajar de $5\text{ ms}$.
- [[redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx]] — Complementa la rama móvil NGA (4G LTE y 5G) con las tecnologías fijas de nueva generación (VDSL2, HFC DOCSIS y FTTH GPON).
- [[redes-inalambricas-wifi-ieee-802-11]] — Contrasta el acceso móvil licenciado de largo alcance con las redes locales Wi-Fi en bandas ISM sin licencia, que comparten OFDMA en su última generación.
- [[map-init]] — Forma parte del bloque de redes fijas, móviles, radiodifusión y acceso de banda ancha en el mapa de Introducción a la Ingeniería de Telecomunicación.

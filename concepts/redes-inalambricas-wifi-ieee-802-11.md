---
area: redes-y-telematica
subarea: redes-de-acceso-y-telecomunicacion
secondary_areas:
  - comunicaciones-y-transmision
sources: [init]
status: seed
aliases:
  - Wi-Fi
  - WiFi
  - WLAN
  - IEEE 802.11
  - Wi-Fi 4
  - Wi-Fi 5
  - Wi-Fi 6
  - bandas ISM
  - CSMA/CA
  - MIMO
  - WEP
  - WPA
  - WPA2
  - WPA3
  - EAP
  - hotspot
prerequisites:
  - "[[espectro-radioelectrico-y-propagacion]]"
  - "[[modulacion-analogica-y-digital-basica]]"
  - "[[arquitectura-de-internet-y-conmutacion-de-paquetes]]"
updated: 2026-12-30
---

# Redes Inalámbricas Wi-Fi (IEEE 802.11)

En [[redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx]] vimos cómo la fibra óptica o el cable llevan cientos de megabits por segundo (**Mbps**) hasta el *router* doméstico. Dentro de casa, una oficina o un campus, tirar un cable hasta cada portátil o teléfono resulta poco práctico. Las **redes de área local inalámbricas** (**WLAN**, conocidas como **Wi-Fi**) sustituyen ese último tramo por ondas de radio en bandas libres sin licencia (según [[espectro-radioelectrico-y-propagacion]]). Esta nota explica cómo se organizan sus canales en $2{,}4$ y $5\text{ GHz}$ (gigahercios, miles de millones de ciclos por segundo) y cómo comparten el aire y protegen los datos con cifrado. También recorre la evolución de los estándares inalámbricos **IEEE 802.11** (del Instituto de Ingenieros Eléctricos y Electrónicos) desde los $11\text{ Mbps}$ iniciales hasta Wi-Fi 6.

## Intuición e Invariante

Wi-Fi extiende sin cables una red local dentro de un edificio o espacio público usando ondas de radio en bandas abiertas compartidas por todo el mundo. Elegir entre la banda de $2{,}4\text{ GHz}$ y la de $5\text{ GHz}$ obliga a equilibrar alcance a través de paredes frente a canales despejados y máxima velocidad.

Recuerda tres ideas previas. Las ondas de radio de menor frecuencia tienen **longitudes de onda** (tamaño físico de cada ciclo) más largas y atraviesan mejor los muros que las de frecuencia alta (según [[espectro-radioelectrico-y-propagacion]]). **Modular** codifica bits variando la amplitud o la fase de una **onda portadora** (onda rápida que transporta los datos, según [[modulacion-analogica-y-digital-basica]]). Además, una **red local** conecta dispositivos cercanos antes de salir a Internet por el *router* (según [[arquitectura-de-internet-y-conmutacion-de-paquetes]]).

Piensa en un edificio de pisos donde todos los vecinos hablan sin reserva previa en dos patios distintos. El patio bajo (**$2{,}4\text{ GHz}$**) se oye bien incluso desde habitaciones lejanas, pero es tan estrecho que solo caben tres conversaciones a la vez sin pisarse. Además, los electrodomésticos meten ruido allí. El patio alto (**$5\text{ GHz}$**) es enorme y permite decenas de charlas rápidas y limpias, pero las paredes apagan antes la voz. En ambos patios, cada persona escucha antes de hablar y espera un turno libre para no gritar a la vez.

> [!important] Invariante central
> El caudal real de una red Wi-Fi depende de la física del espectro: $5\text{ GHz}$ ofrece más canales y velocidad, mientras $2{,}4\text{ GHz}$ penetra mejor las paredes. Además, el aire es un **medio compartido por turnos** (no se puede transmitir y recibir a la vez, lo que se llama *semidúplex*). Si varios vecinos o dispositivos compiten en el mismo canal, el rendimiento cae incluso con fibra de gigabit.

## Formalismo Canónico

Primero definimos el papel de una red WLAN y su reparto de bandas y canales. Después analizamos cómo accede al medio compartido, cómo evolucionaron las generaciones **IEEE 802.11** y qué protocolos cifran el enlace radio.

### 1. Arquitectura WLAN y papel en el acceso

Una **WLAN** (*Wireless Local Area Network*, red de área local inalámbrica) conecta terminales portátiles mediante un **punto de acceso** (**AP**, *Access Point*, habitualmente integrado en el *router* doméstico) enlazado a la red cableada o al acceso de banda ancha.

- **Wi-Fi** (*Wireless Fidelity*) es la marca comercial de interoperabilidad basada en la familia de estándares **IEEE 802.11**.
- En hogares y oficinas suele ser el **último salto de la conexión**: si la cobertura Wi-Fi falla o se satura, degrada la experiencia aunque la fibra entregue $1\text{ Gbps}$ (un gigabit por segundo, mil millones de bits por segundo).
- En exteriores con alcance limitado (plazas, aeropuertos, campus) se despliegan puntos públicos de acceso llamados ***hotspots***.

### 2. Bandas ISM sin licencia ($2{,}4\text{ GHz}$ y $5\text{ GHz}$) y canales

Las redes Wi-Fi operan en **bandas de uso común sin licencia** (bandas **ISM**, *Industrial, Scientific and Medical*). Cualquier persona puede instalar allí un punto de acceso si respeta los límites legales de potencia.

> [!note] Organización espectral en $2{,}4\text{ GHz}$ frente a $5\text{ GHz}$
> - **Banda de $2{,}4\text{ GHz}$ ($2{,}400\text{--}2{,}4835\text{ GHz}$ en Europa):** se divide en $13$ canales útiles ($14$ en Japón) cuyos centros se separan solo **$5\text{ MHz}$** (megahercios, millones de ciclos por segundo). Sin embargo, cada señal ocupa $22\text{ MHz}$ (en 802.11b) o $20\text{ MHz}$ (en 802.11g/n/ax). Como $20\text{ MHz} > 5\text{ MHz}$, los canales adyacentes **se solapan** y solo existen **tres canales independientes sin solape**: **1, 6 y 11** ($2\,412$, $2\,437$ y $2\,462\text{ MHz}$). Además, esta banda se comparte con Bluetooth y hornos microondas, lo que provoca gran congestión.
> - **Banda de $5\text{ GHz}$ ($5{,}150\text{--}5{,}725\text{ GHz}$ en Europa, con tramos regulados):** dispone de muchos más canales base de $20\text{ MHz}$ **no solapados** (alrededor de $19$ canales en Europa, varios sujetos a detección de radares meteorológicos). Estos canales pueden agruparse en bloques de $40$, $80$ o $160\text{ MHz}$ para multiplicar la velocidad.

En la banda de $2{,}4\text{ GHz}$, la frecuencia central $f_c(n)$ del canal número $n$ (para $n = 1, 2, \dots, 13$) sigue esta progresión cada $5\text{ MHz}$:

$$
f_c(n) = 2\,412 + 5\,(n - 1)\text{ MHz} \qquad (n = 1, 2, \dots, 13)
$$

![[assets/redes-inalambricas-wifi-ieee-802-11-bandas-y-canales.svg]]

**Ejemplo resuelto (longitud de onda y salto de pérdida entre $2{,}4$ y $5\text{ GHz}$):** la velocidad de la luz es $c \approx 3 \times 10^8\text{ m/s}$. Para una frecuencia $f$ (en hercios, $\text{Hz}$), la longitud de onda $\lambda$ vale $\lambda = c / f$ (de [[espectro-radioelectrico-y-propagacion]]):

1. A $f_1 = 2{,}4\text{ GHz} = 2{,}4 \times 10^9\text{ Hz}$: $\lambda_1 = \frac{3 \times 10^8}{2{,}4 \times 10^9} = 0{,}125\text{ m} = 12{,}5\text{ cm}$.
2. A $f_2 = 5{,}0\text{ GHz} = 5{,}0 \times 10^9\text{ Hz}$: $\lambda_2 = \frac{3 \times 10^8}{5{,}0 \times 10^9} = 0{,}060\text{ m} = 6{,}0\text{ cm}$.
3. La pérdida de señal en espacio libre crece con el cuadrado de la frecuencia ($f^2$). Para expresarla en decibelios ($\text{dB}$, escala logarítmica para comparar relaciones de potencia), la pérdida adicional $\Delta L_{\text{dB}}$ al pasar de $2{,}4$ a $5{,}0\text{ GHz}$ a igual distancia vale:

$$
\Delta L_{\text{dB}} = 20 \log_{10}\!\left(\frac{5{,}0}{2{,}4}\right) \approx 20 \times 0{,}319 \approx 6{,}4\text{ dB}
$$

*Lectura intuitiva:* un salto de $+6{,}4\text{ dB}$ significa que, antes siquiera de contar los muros (que también absorben más a $5\text{ GHz}$), la señal de $5\text{ GHz}$ llega más de cuatro veces más débil ($(5{,}0/2{,}4)^2 \approx 4{,}34$) que la de $2{,}4\text{ GHz}$. A cambio, sufre mucha menos congestión y admite canales mucho más anchos.

### 3. Acceso al medio, modulación y evolución de IEEE 802.11

Todos los dispositivos conectados al mismo canal radio comparten un medio **semidúplex** (una estación no puede transmitir y recibir simultáneamente en el mismo canal). Para evitar que dos paquetes choquen en el aire, Wi-Fi emplea **CSMA/CA** (*Carrier Sense Multiple Access with Collision Avoidance*, acceso múltiple por detección de portadora evitando colisiones):

1. Antes de enviar, el equipo escucha si el canal está libre.
2. Si alguien transmite, espera a que termine y añade una pausa aleatoria (*backoff*) para que dos terminales no arranquen a la vez.
3. Cuando el paquete llega intacto, el receptor responde con una breve confirmación (**ACK**, *Acknowledgement*).

En la **capa física** (el nivel que convierte bits en ondas de radio), los estándares han aumentado la velocidad con tres palancas. Primero, usan **modulaciones digitales más densas**: de **PSK** (modulación por fase) a **QAM** (amplitud y fase combinadas, de $64$ hasta $1\,024$ estados). Segundo, ensanchan el canal ($20 \to 40 \to 80 \to 160\text{ MHz}$). Tercero, aprovechan **múltiples antenas simultáneas** (**MIMO**, *Multiple-Input Multiple-Output*) para enviar varios **flujos espaciales** (canales paralelos enviados por antenas distintas).

| Estándar IEEE | Nombre comercial | Año de aprobación | Bandas | Técnica física y modulación | Velocidad nominal máxima |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **802.11b** | Wi-Fi 1 *(retroactivo)* | 1999 | $2{,}4\text{ GHz}$ | **DSSS** + PSK / **CCK** | Hasta $11\text{ Mbps}$ |
| **802.11a** | Wi-Fi 2 *(retroactivo)* | 1999 | $5\text{ GHz}$ | **OFDM** ($20\text{ MHz}$) + PSK / hasta 64-QAM | Hasta $54\text{ Mbps}$ |
| **802.11g** | Wi-Fi 3 *(retroactivo)* | 2003 | $2{,}4\text{ GHz}$ | **OFDM** ($20\text{ MHz}$) + PSK / hasta 64-QAM | Hasta $54\text{ Mbps}$ |
| **802.11n** | **Wi-Fi 4** | 2009 | $2{,}4$ y $5\text{ GHz}$ | **OFDM**, **MIMO** (hasta 4 flujos), $20/40\text{ MHz}$, 64-QAM | $72\text{--}150\text{ Mbps}$ por flujo (hasta $600\text{ Mbps}$) |
| **802.11ac** | **Wi-Fi 5** | 2013–2014 | $5\text{ GHz}$ | **OFDM**, MIMO multiusuario bajada, $80/160\text{ MHz}$, 256-QAM | $1{,}3\text{ Gbps}$ típicos (3 flujos, $80\text{ MHz}$) |
| **802.11ax** | **Wi-Fi 6** | 2019–2021 | $2{,}4$ y $5\text{ GHz}$ *(6E añade $6\text{ GHz}$)* | **OFDMA** (reparto fino multiusuario), MIMO, $1\,024$-QAM | $1{,}2\text{--}2{,}4\text{ Gbps}$ típicos (hasta $9{,}6\text{ Gbps}$ teóricos) |

*(Conceptos clave de la tabla: **DSSS** es espectro ensanchado por secuencia directa, familia cercana a la multiplexación por código **CDM**, y **CCK** —Complementary Code Keying— eleva 802.11b a $5{,}5$ y $11\text{ Mbps}$. **OFDM** divide el canal en decenas de subportadoras ortogonales para resistir rebotes en paredes. **MIMO multiusuario en bajada** permite al punto de acceso enviar flujos paralelos a varios clientes a la vez. **OFDMA** reparte subconjuntos de subportadoras entre varios usuarios en el mismo instante, igual que en 4G y 5G. En 802.11ax, 2019 marca la certificación comercial de Wi-Fi Alliance y 2021 la ratificación formal del IEEE).*

**Mini-ejemplo (velocidad nominal frente a caudal útil real):** un portátil conectado por 802.11g a una tasa física nominal de $54\text{ Mbps}$ no descarga ficheros a esa velocidad. Las pausas de escucha CSMA/CA, las cabeceras de trama y las confirmaciones ACK consumen tiempo del aire. Por eso, el caudal útil real suele rondar el $45\text{--}55\,\%$ de la tasa nominal ($\approx 24\text{--}30\text{ Mbps}$ en un canal limpio).

### 4. Seguridad inalámbrica: cifrado y autenticación

A diferencia de un cable Ethernet (donde un atacante necesita enchufarse físicamente), las ondas Wi-Fi cruzan paredes y ventanas. Cualquier receptor cercano puede capturar las tramas radio, por lo que resultan esenciales el **cifrado** (ocultar los bits) y la **autenticación** (verificar quién puede conectarse):

> [!note] Evolución de los mecanismos de seguridad Wi-Fi
> - **WEP (*Wired Equivalent Privacy*):** primer estándar de cifrado de 802.11. Hoy está completamente roto porque reutiliza vectores de inicialización (números de arranque para variar cada paquete cifrado) demasiado cortos; nunca debe usarse.
> - **WPA (*Wi-Fi Protected Access*):** mejora intermedia basada en **TKIP** (*Temporal Key Integrity Protocol*, protocolo de clave temporal que rota claves por paquete) para parchear equipos antiguos; hoy también está obsoleto.
> - **WPA2 (IEEE 802.11i):** sustituyó el cifrado antiguo por **AES** (*Advanced Encryption Standard*), un algoritmo criptográfico robusto todavía muy extendido.
> - **WPA3:** generación actual que añade intercambio de claves resistente a ataques de diccionario contra contraseñas domésticas cortas y protege sesiones abiertas.
> - **EAP (*Extensible Authentication Protocol*):** marco de autenticación usado en entornos corporativos y universitarios (como *eduroam*, bajo **WPA2/WPA3-Enterprise**). En lugar de compartir una contraseña única para todos, cada usuario valida sus credenciales o certificado digital contra un servidor central.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre redes Wi-Fi (IEEE 802.11)
> - **Elegir canales vecinos en $2{,}4\text{ GHz}$ (por ejemplo, canal 3 junto al canal 1):** cada canal mide $20\text{--}22\text{ MHz}$ y los centros avanzan de $5$ en $5\text{ MHz}$. Usar canales intermedios crea interferencia solapada, peor que compartir el mismo canal bajo turnos CSMA/CA. En $2{,}4\text{ GHz}$ deben usarse únicamente los canales **1, 6 u 11**.
> - **Confundir la velocidad nominal del enlace con la velocidad real de descarga:** la cifra comercial (p. ej., $1{,}3\text{ Gbps}$ o $1{,}8\text{ Gbps}$) suma varias antenas y no descuenta cabeceras, confirmaciones ACK ni la contienda CSMA/CA.
> - **Suponer que Wi-Fi usa «FDMA y CDMA» como la telefonía móvil 2G/3G:** los canales separan redes en frecuencia (parecido a **FDMA**, división en frecuencia) y 802.11b usaba espectro ensanchado DSSS (cercano a **CDMA**, división por código). Sin embargo, el acceso compartido dentro de un canal funciona por escucha **CSMA/CA**, y desde 802.11a/g el núcleo físico es **OFDM** (y **OFDMA** en Wi-Fi 6).
> - **Mantener WEP o WPA por compatibilidad con un aparato viejo:** abre la red local completa a intrusos cercanos. Conviene usar al menos WPA2-AES o WPA3 y aislar dispositivos antiguos en una red separada.

- **Compromiso entre banda de $2{,}4\text{ GHz}$ y $5\text{ GHz}$:** conviene usar $5\text{ GHz}$ (o $6\text{ GHz}$ en Wi-Fi 6E) para portátiles, televisores y videollamadas cerca del *router*, donde priman la velocidad y la baja **latencia** (retardo). La banda de $2{,}4\text{ GHz}$ sigue siendo útil para habitaciones lejanas tras varios muros y para sensores domésticos de bajo caudal.
- **Compromiso ancho de canal frente a interferencias:** agrupar canales a $80$ o $160\text{ MHz}$ multiplica la velocidad máxima en entornos aislados. En bloques de pisos densos, sin embargo, aumenta el choque con redes vecinas; reducir el ancho a $40$ u $80\text{ MHz}$ suele mejorar la estabilidad real.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** sitúa las redes **WLAN / Wi-Fi** dentro de los accesos de banda ancha, subraya su papel crítico en la calidad final percibida en el hogar y en *hotspots* exteriores, introduce las bandas ISM de $2{,}4$ y $5\text{ GHz}$, enumera los protocolos de seguridad (**WEP, EAP, WPA, WPA2**) y recorre los estándares desde `802.11b` hasta `802.11ax` (Wi-Fi 6).
- **Aclaraciones sobre erratas en los apuntes de origen:** los apuntes anotan la fórmula `2,412 + n×22` para los canales de $2{,}4\text{ GHz}$ y citan «13 canales de 22 MHz» en $5\text{ GHz}$. En realidad, en $2{,}4\text{ GHz}$ los centros se espacian **$5\text{ MHz}$** ($2\,412 + 5(n-1)\text{ MHz}$, por lo que se solapan), y en $5\text{ GHz}$ los canales base miden **$20\text{ MHz}$** sin solape (con $\approx 19$ canales en Europa, agrupables a $40/80/160\text{ MHz}$). También simplifican la fecha de `802.11b` a `1997` (año del 802.11 original; 802.11b se ratificó en 1999) y la de `802.11n` a `2008` (ratificado en 2009), y resumen la multiplexación como «FDMA y CDMA»; aquí se precisa la evolución real DSSS/CCK → OFDM → OFDMA junto con CSMA/CA.
- **Asignaturas posteriores (Redes de Ordenadores / RDOR, Redes Inalámbricas y Sistemas de Transmisión / STRA):** formalizan el protocolo de capa de enlace IEEE 802.11 (tramas de gestión, control y datos, problema del nodo oculto con **RTS/CTS**), el diseño de receptores **OFDM** con prefijo cíclico y la ganancia espacial de matrices **MIMO**.

## Conceptos Relacionados

- [[espectro-radioelectrico-y-propagacion]] — Justifica físicamente por qué $2{,}4\text{ GHz}$ penetra mejor paredes que $5\text{ GHz}$ y ubica ambas frecuencias en las bandas UHF y SHF.
- [[modulacion-analogica-y-digital-basica]] — Introduce PSK y las bases de las modulaciones digitales que Wi-Fi amplía hasta 64-QAM, 256-QAM y 1024-QAM.
- [[multiplexacion-fdm-tdm-y-cdm]] — Presenta la división en frecuencia y código que antecede al espectro ensanchado DSSS y a las subportadoras ortogonales OFDM/OFDMA de IEEE 802.11.
- [[redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx]] — Describe los accesos fijos de banda ancha (xDSL, HFC y FTTH) cuya capacidad reparte Wi-Fi en el último salto dentro del hogar u oficina.
- [[redes-celulares-y-evolucion-movil]] — Compara el acceso móvil licenciado de gran alcance (4G LTE y 5G con OFDMA) con el acceso local sin licencia de Wi-Fi 6.
- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Ubica las redes LAN Wi-Fi y Ethernet en la periferia de Internet conectadas al primer *router* doméstico o corporativo.
- [[retardos-perdida-y-caudal-en-redes]] — Permite analizar por qué la espera por contienda CSMA/CA y las retransmisiones inalámbricas elevan la latencia y recortan el caudal efectivo.
- [[map-init]] — Cierra el bloque de redes de acceso de banda ancha e inalámbricas dentro del mapa de Introducción a la Ingeniería de Telecomunicación.

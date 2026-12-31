---
area: comunicaciones-y-transmision
subarea: modulacion-multiplexacion-y-canales
secondary_areas:
  - senales-y-sistemas
sources: [init]
status: seed
aliases:
  - modulación analógica
  - modulación digital
  - portadora
  - moduladora
  - módem
  - AM
  - FM
  - PM
  - ASK
  - OOK
  - FSK
  - PSK
  - BPSK
  - traslación en frecuencia
prerequisites:
  - "[[canal-de-comunicaciones-espectro-y-ancho-de-banda]]"
  - "[[bases-de-numeracion-y-endianness]]"
updated: 2026-12-30
---

# Modulación Analógica y Digital Básica

En [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] vimos qué frecuencias deja pasar un enlace sin recortarlas. Al intentar usarlo surge un problema inmediato. La voz, la música o los bits (ceros y unos) ocupan frecuencias bajas. En cambio, la radio o el Wi-Fi operan en bandas mucho más altas. La modulación resuelve ese desajuste montando el mensaje sobre una onda rápida llamada portadora para trasladarlo a la banda útil del canal. Así habilita la transmisión inalámbrica y prepara el reparto del espectro en [[multiplexacion-fdm-tdm-y-cdm]].

## Intuición e Invariante

Modular consiste en subir la señal original a una frecuencia más alta utilizando una onda portadora continua. En el destino, la demodulación deshace ese cambio y recupera el mensaje original.

Recuerda dos ideas previas. Un **canal de comunicaciones** solo deja pasar un rango concreto de frecuencias, llamado banda pasante (según [[canal-de-comunicaciones-espectro-y-ancho-de-banda]]). Un **bit** es un `0` o un `1`, y varios bits pueden agruparse en niveles físicos llamados **símbolos** (según [[bases-de-numeracion-y-endianness]]).

Imagina enviar una carta escrita en un papel muy frágil que no puede viajar solo por aire. Para transportarla, la metes dentro de un sobre resistente con dirección y sello; ese sobre es la **portadora**. El aire y las oficinas postales mueven el sobre sin dañar la hoja. Al llegar al destino, tu destinatario abre el sobre y lee la carta (**demodulación**). En radio ocurre lo mismo: una canción suena entre graves y agudos audibles, pero el Wi-Fi opera muchísimo más rápido. Para cruzar el enlace, la canción viaja "dentro" de una onda de radio ajustando su altura, su rapidez de oscilación o su punto de arranque.

> [!important] Invariante central
> La modulación **traslada** el contenido de frecuencias del mensaje alrededor de la frecuencia de la portadora sin perder la información útil. La portadora siempre es una onda analógica continua, aunque el mensaje que altera sea analógico o digital.

## Formalismo Canónico

Primero presentamos la cadena transmisor-receptor y la ecuación general de la portadora. Luego comparamos las tres familias de modulación (analógicas y digitales) y medimos cómo se desplaza su espectro.

### 1. Elementos de un sistema con modulación y módem

En cualquier enlace modulado intervienen tres señales y dos bloques complementarios:

- **Señal moduladora $m(t)$:** es el mensaje original que queremos enviar (voz, audio, vídeo o secuencia de bits) en función del tiempo $t$ (segundos).
- **Señal portadora $p(t)$:** es una onda sinusoidal pura cuya frecuencia $f_p$ (hercios, $\text{Hz}$) cae dentro de la banda útil del canal.
- **Señal modulada $s(t)$:** es la onda resultante de alterar una propiedad de $p(t)$ siguiendo a $m(t)$. Esta señal es la que atraviesa el canal.

```mermaid
flowchart LR
    M["Moduladora m(t)<br/>(voz, audio o bits)"] --> MOD["MODULADOR"]
    P1["Portadora p(t)<br/>frecuencia fₚ"] --> MOD
    MOD --> S["Modulada s(t)"]
    S --> CH["CANAL<br/>(radio, cable, fibra)"]
    CH --> SR["Modulada recibida<br/>r(t)"]
    SR --> DEM["DEMODULADOR"]
    P2["Portadora local<br/>frecuencia fₚ"] --> DEM
    DEM --> MR["Demodulada<br/>m̂(t)"]
```

Un **módem** (acrónimo de **mo**dulador-**dem**odulador) integra ambos bloques en un mismo equipo. Al recibir la señal modulada $r(t)$, el demodulador genera una aproximación $\hat{m}(t)$ del mensaje original. Así permite enviar y recibir datos digitales sobre canales analógicos como el par telefónico o el cable coaxial.

### 2. Expresión general de la portadora

Toda onda sinusoidal analógica queda definida por tres parámetros que podemos modificar para cargar información:

$$
p(t) = A\operatorname{sen}(2\pi f_p t + \varphi)
$$

donde:
- $A$ es la **amplitud** (altura máxima de la onda, en voltios $\text{V}$ si es eléctrica).
- $f_p$ es la **frecuencia de la portadora** (ciclos por segundo, en $\text{Hz}$).
- $\varphi$ es la **fase inicial** (desplazamiento angular de arranque, en radianes o grados).

> [!note] Clasificación según el parámetro alterado y según el mensaje
> | Propiedad variada de $p(t)$ | Moduladora analógica | Moduladora digital (por saltos o *keying*) |
> | :--- | :--- | :--- |
> | **Amplitud ($A$)** | **AM** (*Amplitude Modulation*) | **ASK** (*Amplitude Shift Keying*) |
> | **Frecuencia ($f_p$)** | **FM** (*Frequency Modulation*) | **FSK** (*Frequency Shift Keying*) |
> | **Fase ($\varphi$)** | **PM** (*Phase Modulation*) | **PSK** (*Phase Shift Keying*) |

En la literatura inglesa, las técnicas digitales añaden *shift keying* porque el mensaje salta entre valores discretos, como al pulsar las teclas de un telégrafo.

### 3. Modulaciones analógicas básicas (AM, FM y PM)

Cuando $m(t)$ varía de forma continua (como el voltaje de un micrófono), modifica de forma suave la portadora:

- **AM (modulación de amplitud):** la envolvente (el contorno superior e inferior de la onda) reproduce la forma de $m(t)$. En la variante clásica (**AM DSB-TC**, doble banda lateral con portadora transmitida):

$$
s_{\text{AM}}(t) = A_p\bigl[1 + k_a\, m(t)\bigr]\operatorname{sen}(2\pi f_p t)
$$

Aquí $A_p$ es la amplitud sin modular y $k_a$ es una constante de sensibilidad. El término $1 + k_a m(t)$ debe permanecer positivo para evitar inversiones que deformen la envolvente.

- **FM (modulación de frecuencia):** la amplitud permanece constante y la frecuencia instantánea sube o baja siguiendo a $m(t)$. Cuando el mensaje crece, la onda se comprime; cuando baja, se estira.
- **PM (modulación de fase):** la amplitud tampoco cambia, pero el ángulo instantáneo de fase $\varphi(t)$ varía en proporción directa a $m(t)$.

**Pies en la tierra:** AM resulta muy sencilla de demodular porque basta seguir el contorno de la onda. Sin embargo, el ruido eléctrico suele sumarse como picos de amplitud y contamina fácilmente a AM. En cambio, FM y PM mantienen la amplitud fija y toleran mucho mejor ese ruido, a costa de ocupar más espectro.

### 4. Modulaciones digitales básicas (ASK, FSK y BPSK)

Cuando la moduladora es una cadena de bits, cada intervalo de bit de duración $T_b$ (segundos) selecciona un estado físico distinto de la portadora:

- **ASK (por amplitud):** su versión binaria más simple es **OOK** (*On-Off Keying*, encendido-apagado). Se transmite portadora de amplitud $A$ para el `1` y se apaga ($0$) para el `0`.
- **FSK (por frecuencia):** se alternan dos frecuencias distintas, $f_0$ para el `0` y $f_1$ para el `1`, manteniendo amplitud constante.
- **PSK (por fase):** la amplitud y la frecuencia no cambian, pero cambia la fase de arranque. La versión binaria óptima es **BPSK** (*Binary PSK*), que asigna `0°` ($0$ radianes) al `1` y `180°` ($\pi$ radianes) al `0`. Cada cambio de bit invierte bruscamente la polaridad de la onda.

![[assets/modulacion-analogica-y-digital-basica-formas-y-espectro.svg]]

La figura compara las cinco modulaciones en el tiempo (arriba) y la traslación de frecuencias (abajo). En BPSK, las líneas verticales rojas destacan cada inversión de `180°` justo en la frontera entre un `0` y un `1`.

### 5. Espectro trasladado y ancho de banda modulado ($BW_m$)

Multiplicar una señal en el tiempo por una onda sinusoidal traslada su espectro a izquierda y derecha. Considera una señal real en **banda base** (sus frecuencias arrancan cerca de $0\text{ Hz}$). Si tiene ancho de banda $BW$ (desde $0$ hasta su frecuencia máxima $f_{\max} = BW$), la modulación centra el espectro en $f_p$.

En **AM DSB-TC** aparecen dos mitades simétricas en torno a $f_p$. La **banda lateral superior** (**BLS**) va de $f_p$ a $f_p + BW$, y la **inferior** (**BLI**) de $f_p - BW$ a $f_p$. Por eso el ancho de banda modulado ($BW_m$) duplica al original:

$$
BW_{\text{AM}} = 2 \cdot BW
$$

En general, $BW_m$ depende del tipo de modulación y del ancho de banda $BW$ (en analógica). En digital depende de la **velocidad binaria** $V_b$ (bits enviados por segundo). FM consume más espectro cuanto más se aleja la frecuencia instantánea de $f_p$ (mayor **excursión de frecuencia**).

> [!tip] Mini-ejemplo: banda ocupada en AM y elección de portadora
> Una locución telefónica filtrada ocupa $BW = 4\text{ kHz}$ (kilohercios, miles de hercios). Si la modulamos en AM DSB-TC sobre una portadora de $f_p = 1\,000\text{ kHz} = 1\text{ MHz}$ (un megahercio):
> - La banda lateral inferior (BLI) va de $1\,000 - 4 = 996\text{ kHz}$ a $1\,000\text{ kHz}$.
> - La banda lateral superior (BLS) va de $1\,000\text{ kHz}$ a $1\,000 + 4 = 1\,004\text{ kHz}$.
> - El ancho de banda ocupado en el aire es $BW_{\text{AM}} = 2 \times 4 = 8\text{ kHz}$ (entre $996\text{ kHz}$ y $1\,004\text{ kHz}$).

Este cálculo explica por qué las antenas de radio necesitan portadoras altas. Cuanto menor es la frecuencia, más larga es la longitud de onda (el tamaño físico de cada ciclo). Por eso una antena para frecuencias bajas tendría un tamaño impráctico.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes al estudiar modulación
> - **Confundir modulación digital con portadora digital:** en ASK, FSK y PSK lo digital es el *mensaje* (bits). La portadora que viaja por el canal sigue siendo una **onda analógica sinusoidal**.
> - **Olvidar el factor 2 en AM:** una señal de audio de $BW = 4\text{ kHz}$ modulada en AM clásica no ocupa $4\text{ kHz}$. Ocupa $8\text{ kHz}$ alrededor de $f_p$ (BLI más BLS).
> - **Elegir fases subóptimas en BPSK:** usar fases `0°` y `-90°` distingue los dos bits, pero las deja más próximas que `0°` y `180°`. Con saltos opuestos (**antipodales**) se resiste mejor el ruido con la misma potencia enviada.
> - **Creer que modular ahorra ancho de banda:** modular *mueve* la señal a otra banda, pero no encoge la información. De hecho, suele mantener o aumentar su anchura en hercios.

- **Compromiso ruido frente a espectro (AM vs. FM):** AM ahorra espectro ($2BW$) y usa receptores baratos, pero capta fácilmente interferencias eléctricas. FM y PM exigen bandas más anchas a cambio de mantener la calidad de audio ante ruido atmosférico.
- **Compromiso en modulaciones digitales avanzadas:** para superar `1 bit/s` por hercio se combinan cambios de amplitud y fase a la vez (como **QAM**, modulación en cuadratura). Esto aumenta la **eficiencia espectral** (cuántos bits por segundo caben en cada hercio), aunque vuelve la señal más frágil frente al ruido.
- **Desajuste de escala en el mensaje:** un canal Wi-Fi de $2{,}4\text{ GHz}$ (gigahercios) no transporta directamente música ($0\text{--}20\text{ kHz}$). Además de modular la música digitalizada, un módem real empaqueta los bits en tramas y los protege contra errores.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** introduce la modulación como respuesta al desajuste entre el espectro del mensaje y la banda pasante del canal. Presenta el módem, AM/FM/PM, ASK/FSK/PSK y la regla práctica de que el espectro modulado se centra en $f_p$.
- **Aclaraciones sobre el material de origen de INIT:** el texto original indica la frecuencia auditiva como «0 a 22 MHz». Es una errata por **kHz**, pues el oído llega a unos $20\text{ kHz}$ y la mitad de la tasa CD es $22{,}05\text{ kHz}$. Además, el diagrama de PSK rotula fases `0°` y `-90°`; aquí usamos la convención estándar antipodal BPSK (`0°` y `180°`).
- **TINF y TECM (asignaturas posteriores de comunicación):** formalizan el espectro de AM, **SSB** (banda lateral única) y **FM** (función de Bessel y regla de Carson). También estudian constelaciones I/Q (mapas bidimensionales de amplitud y fase) y probabilidad de error frente a ruido.

## Conceptos Relacionados

- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Define el espectro de la señal, la banda pasante del canal y la eficiencia espectral (bits por segundo por hercio) que motivan la modulación.
- [[bases-de-numeracion-y-endianness]] — Establece el concepto de bit, símbolo, periodo de bit ($T_b$) y velocidad binaria ($V_b$) sobre los que actúan ASK, FSK y PSK.
- [[transformada-de-fourier-continua-y-propiedades]] — Demuestra matemáticamente por qué multiplicar en el tiempo por un coseno traslada el espectro a $\pm f_p$ creando las bandas laterales.
- [[multiplexacion-fdm-tdm-y-cdm]] — Aprovecha la traslación de frecuencias (entre otras técnicas) para que múltiples señales moduladas convivan sin estorbarse en un mismo canal.
- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Muestra cómo los paquetes de Internet viajan convertidos en bits sobre enlaces físicos adaptados al medio mediante modulación.
- [[espectro-radioelectrico-y-propagacion]] — Muestra a qué bandas radioeléctricas se trasladan las señales moduladas y cómo se propagan por aire y espacio según su frecuencia.
- [[redes-celulares-y-evolucion-movil]] — Extiende ASK y PSK hacia constelaciones QPSK y QAM (hasta 256-QAM) para multiplicar la velocidad binaria en 3G, 4G y 5G.
- [[redes-inalambricas-wifi-ieee-802-11]] — Aplica PSK y QAM de alto orden (hasta 1024-QAM en Wi-Fi 6) sobre subportadoras OFDM/OFDMA en redes locales inalámbricas.
- [[superposicion-de-oscilaciones-y-figuras-de-lissajous]] — Comparte la identidad trigonométrica de los batidos colineales, idéntica al producto entre envolvente lenta y portadora rápida de la modulación en amplitud.
- [[map-init]] — Abre el bloque de modulación, multiplexación y conmutación dentro del mapa de Introducción a la Ingeniería de Telecomunicación.

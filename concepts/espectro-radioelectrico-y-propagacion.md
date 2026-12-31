---
area: comunicaciones-y-transmision
subarea: medios-de-transmision-y-radio
secondary_areas:
  - fisica
sources: [init]
status: seed
aliases:
  - espectro radioeléctrico
  - longitud de onda
  - propagación ionosférica
  - onda de superficie
  - propagación troposférica
  - onda directa
  - línea de visión
  - propagación en interiores
  - bandas ELF VLF LF MF HF VHF UHF SHF EHF
prerequisites:
  - "[[canal-de-comunicaciones-espectro-y-ancho-de-banda]]"
  - "[[modulacion-analogica-y-digital-basica]]"
updated: 2026-12-30
---

# Espectro Radioeléctrico y Propagación

En [[medios-de-transmision-guiados-y-fibra-optica]] confinamos la señal dentro de un cable o un hilo de vidrio. Cuando un usuario se mueve o es inviable tender cables, enviamos ondas electromagnéticas libres por el aire (medios no guiados). Para ello hace falta trasladar el mensaje a una frecuencia adecuada (según [[modulacion-analogica-y-digital-basica]]). Esta nota explica cómo la frecuencia fija el tamaño físico de la onda, divide el espectro radioeléctrico en bandas y describe los cuatro modos de propagación. Así justifica por qué casi todas las comunicaciones móviles y de difusión se concentran entre $100\text{ MHz}$ y $3\text{ GHz}$.

## Intuición e Invariante

El espectro radioeléctrico agrupa las ondas electromagnéticas de frecuencia inferior a $300\text{ GHz}$ (gigahercios, miles de millones de ciclos por segundo) que viajan sin cables por la atmósfera o el espacio. La frecuencia elegida decide simultáneamente tres cosas: cuánto mide la antena, cómo se curva o rebota la onda y cuánta energía pierde al cruzar muros o lluvia.

Recuerda una idea previa. La **frecuencia** ($f$) cuenta cuántos ciclos completos hace una onda cada segundo (en hercios, $\text{Hz}$), y el **canal** atenúa unas bandas más que otras (según [[canal-de-comunicaciones-espectro-y-ancho-de-banda]]). Además, **modular** sube la señal a una banda (tramo de frecuencias) alta donde quepa en la antena y en el canal (según [[modulacion-analogica-y-digital-basica]]).

Piensa en los sonidos graves frente a los agudos que llegan desde un concierto lejano. Los golpes graves (frecuencias bajas, ondas muy largas) doblan las esquinas y atraviesan paredes con facilidad. Los agudos (frecuencias altas, ondas muy cortas) se detienen en cualquier columna y exigen ver al músico directamente. Con las ondas de radio ocurre lo mismo. Una onda de varios metros rodea colinas y entra en edificios; una onda milimétrica choca con gotas de lluvia, pero permite antenas diminutas y haces muy concentrados.

> [!important] Invariante central
> La elección de frecuencia en radio es siempre un **compromiso físico**. Las frecuencias bajas penetran mejor obstáculos y pierden menos potencia, pero exigen antenas enormes y ofrecen menos ancho de banda libre (anchura de frecuencias disponible). Las frecuencias altas permiten antenas pequeñas y gran capacidad, pero se frenan mucho más con muros, terreno y lluvia.

## Formalismo Canónico

Primero relacionamos frecuencia y longitud de onda. Después recorremos las bandas del espectro radioeléctrico, comparamos los cuatro mecanismos de propagación y analizamos por qué existe una ventana óptima terrestre.

### 1. Relación entre frecuencia y longitud de onda

Toda onda electromagnética viaja por el vacío (y con gran aproximación por el aire) a la velocidad de la luz $c \approx 3 \times 10^8\text{ m/s}$. Su **longitud de onda** ($\lambda$, en metros) es la distancia que recorre la onda durante un único ciclo completo de frecuencia $f$ (en hercios):

$$
\lambda = \frac{c}{f}
$$

**Mini-ejemplo (tamaño de onda y antena):** las antenas prácticas suelen medir una fracción simple de la longitud de onda (como $\lambda/2$ o $\lambda/4$).
- Para radio **AM** (amplitud modulada) comercial a $f = 1\text{ MHz} = 10^6\text{ Hz}$ (un megahercio): $\lambda = \frac{3 \times 10^8}{10^6} = 300\text{ m}$ (un cuarto de onda mide $75\text{ m}$, la altura de una torre).
- Para radio **FM** (frecuencia modulada) a $f = 100\text{ MHz} = 10^8\text{ Hz}$: $\lambda = 3\text{ m}$ ($\lambda/4 = 0{,}75\text{ m}$, una varilla de coche).
- Para Wi-Fi a $f = 2{,}4\text{ GHz} = 2{,}4 \times 10^9\text{ Hz}$: $\lambda = 0{,}125\text{ m} = 12{,}5\text{ cm}$ ($\lambda/4 \approx 3{,}1\text{ cm}$, cabe en un teléfono).

Cuando un obstáculo (pared, edificio, persona o gota de lluvia) tiene un tamaño comparable o mayor que $\lambda$, la onda sufre fuertes reflexiones, atenuación y dispersión (la señal se esparce en muchas direcciones).

### 2. Bandas del espectro radioeléctrico

Por convenio internacional, el **espectro radioeléctrico** abarca las frecuencias por debajo de $300\text{ GHz}$ (donde los gigahercios equivalen a $10^9\text{ Hz}$). Por encima se encuentran el infrarrojo (**IR**, usado en mandos a distancia y fibra óptica) y la luz visible.

![[assets/espectro-radioelectrico-y-propagacion-bandas.svg]]

La tabla resume las bandas clásicas de radio y sus aplicaciones representativas (aquí **kHz** $= 10^3\text{ Hz}$, **MHz** $= 10^6\text{ Hz}$ y **GHz** $= 10^9\text{ Hz}$):

| Banda | Rango de frecuencia ($f$) | Longitud de onda ($\lambda$) | Aplicaciones representativas |
| :--- | :--- | :--- | :--- |
| **ELF / VLF** *(extrem. / muy baja)* | $300\text{ Hz} \text{--} 30\text{ kHz}$ | $1\,000 \text{--} 10\text{ km}$ | Submarinos, radionavegación muy lejana |
| **LF** *(baja, Low)* | $30 \text{--} 300\text{ kHz}$ | $10 \text{--} 1\text{ km}$ | Onda larga, balizas horarias y aeronáuticas |
| **MF** *(media, Medium)* | $300\text{ kHz} \text{--} 3\text{ MHz}$ | $1\text{ km} \text{--} 100\text{ m}$ | Radio AM onda media ($526{,}5\text{--}1\,606{,}5\text{ kHz}$) |
| **HF** *(alta, High)* | $3 \text{--} 30\text{ MHz}$ | $100 \text{--} 10\text{ m}$ | Onda corta intercontinental, radioaficionados |
| **VHF** *(muy alta, Very High)* | $30 \text{--} 300\text{ MHz}$ | $10 \text{--} 1\text{ m}$ | Radio FM ($87\text{--}108\text{ MHz}$), aviación |
| **UHF** *(ultraalta, Ultra High)* | $300\text{ MHz} \text{--} 3\text{ GHz}$ | $1\text{ m} \text{--} 10\text{ cm}$ | TV terrestre ($470\text{--}790\text{ MHz}$), móvil 2G–4G, GPS, Wi-Fi $2{,}4\text{ GHz}$ |
| **SHF** *(superalta, Super High)* | $3 \text{--} 30\text{ GHz}$ | $10 \text{--} 1\text{ cm}$ | Wi-Fi $5\text{ GHz}$, radioenlaces, TV por satélite ($\approx 12\text{ GHz}$) |
| **EHF** *(extrem. alta)* | $30 \text{--} 300\text{ GHz}$ | $1\text{ cm} \text{--} 1\text{ mm}$ | Enlaces milimétricos, 5G de altísima capacidad, radar |

*Nota:* **GPS** es el sistema de navegación por satélite; los nombres **ELF/VLF/LF/MF/HF/VHF/UHF/SHF/EHF** provienen del inglés (*Extremely Low* hasta *Extremely High Frequency*).

### 3. Los cuatro mecanismos principales de propagación

El comportamiento físico de la onda al salir de la antena cambia según su rango de frecuencia:

1. **Propagación ionosférica ($f < 30\text{ MHz}$):** la ionosfera es una capa alta de la atmósfera cargada eléctricamente por la radiación solar. Por debajo de $30\text{ MHz}$, actúa como un espejo curvo que refleja las ondas de vuelta a la Tierra. Permite cubrir miles de kilómetros sin satélites ni repetidores, pero resulta inestable porque la ionosfera cambia entre el día y la noche y con la actividad solar.
2. **Propagación troposférica y por onda de superficie ($30\text{ MHz} < f < 1\text{ GHz}$):** a estas frecuencias la ionosfera ya no refleja la onda (la deja escapar al espacio). La señal viaja cerca de la superficie por la **troposfera** (la capa baja del aire) y se curva ligeramente rodeando montañas pequeñas. Suele alcanzar $40\text{--}50\text{ km}$ sin repetidores, pero la orografía y los edificios la atenúan y dispersan. *(En rigor, la onda de superficie pura pegada al suelo domina en LF y MF; en VHF y UHF predomina la propagación espacial troposférica con **difracción**, es decir, la onda rodea bordes de obstáculos).*
3. **Propagación por onda directa ($f > 1\text{ GHz}$):** las ondas viajan casi en línea recta (**casi-óptica**), exigiendo visión directa despejada entre transmisor y receptor. Con antenas grandes se enfocan haces muy estrechos que evitan interferencias con otros sistemas. Es el mecanismo de los radioenlaces terrestres y de las comunicaciones por satélite.
4. **Propagación en interiores:** dentro de edificios, la señal rebota en paredes, muebles y techos creando múltiples caminos. A mayor frecuencia, la onda sufre más pérdidas al atravesar hormigón o vidrio y queda más bloqueada por objetos cotidianos.

### 4. Balance de alcance y banda óptima terrestre ($100\text{ MHz} \text{--} 3\text{ GHz}$)

Para entender qué frecuencia ofrece mejor alcance práctico en la Tierra, combinamos tres factores opuestos:

- **Ganancia directiva de las antenas (capacidad de enfocar la energía hacia un punto):** concentrar la señal requiere que la antena sea grande *medida en longitudes de onda*. Para un tamaño físico manejable, esto favorece **frecuencias altas**.
- **Potencia transmisora y sensibilidad receptora:** generar muchos vatios con electrónica compacta es más difícil y consume más batería cuanto más sube la frecuencia. Esto favorece **frecuencias bajas**.
- **Atenuación del canal y obstáculos:** al subir $f$, aumenta tanto la pérdida en espacio libre como el bloqueo por edificios, árboles y lluvia. En el vacío ideal entre dos antenas simples, la pérdida crece con $(4\pi d f / c)^2$, donde $d$ es la distancia. Así, duplicar la frecuencia $f$ multiplica por cuatro las pérdidas, es decir, suma $+6\text{ dB}$ (decibelios en escala logarítmica, de [[canal-de-comunicaciones-espectro-y-ancho-de-banda]]). Esto favorece claramente **frecuencias bajas**.

> [!note] Ventana preferida para radiocomunicaciones terrestres ($100\text{ MHz} \text{--} 3\text{ GHz}$)
> La tensión entre antenas compactas, potencia moderada y baja atenuación sitúa la **zona óptima entre $100\text{ MHz}$ y $3\text{ GHz}$**:
> - Permite alcances de hasta unos $40\text{ km}$ en exteriores, incluso con relieve ondulado.
> - Admite antenas pequeñas en móviles y buena propagación en interiores (por encima de $\approx 2\text{ GHz}$ la cobertura interior empeora).
> - Funciona con electrónica convencional de bajo consumo y baterías duraderas.
> - Por debajo de $100\text{ MHz}$ hacen falta antenas gigantes y potencias altas; por eso la banda $100\text{ MHz}\text{--}3\text{ GHz}$ es la más congestionada del espectro.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre el espectro y la propagación
> - **Olvidar que $\lambda$ y $f$ son inversamente proporcionales:** multiplicar la frecuencia por $10$ divide la longitud de onda por $10$. A $300\text{ MHz}$, $\lambda = 1\text{ m}$; a $3\text{ GHz}$, $\lambda = 10\text{ cm}$.
> - **Creer que más frecuencia implica siempre «mejor señal»:** permite antenas más pequeñas y más ancho de banda libre, pero penetra peor paredes y lluvia y exige más potencia o estaciones más cercanas.
> - **Asumir que todas las ondas rebotan en la ionosfera:** solo ocurre por debajo de $\approx 30\text{ MHz}$. Las señales de móvil o satélite atraviesan la ionosfera sin reflejarse (lo cual es precisamente indispensable para hablar con satélites).
> - **Confundir espectro óptico con radioeléctrico:** la luz de la fibra óptica (por ejemplo $1310$ y $1490\text{ nm}$, nanómetros, en el infrarrojo) pertenece a la zona de cientos de terahercios (**THz**, billones de ciclos por segundo). Está muy por encima de los $300\text{ GHz}$ radioeléctricos.

- **Compromiso congestión frente a capacidad:** la banda óptima ($100\text{ MHz}\text{--}3\text{ GHz}$) está saturada de servicios (TV, radio, 2G–4G, Wi-Fi, Bluetooth, GPS). Por eso las redes modernas (Wi-Fi $5/6\text{ GHz}$ y 5G milimétrico) suben a frecuencias más altas aunque reduzcan su cobertura individual.
- **Compromiso alcance frente a meteorología:** por encima de $\approx 10\text{ GHz}$ las gotas de lluvia absorben y dispersan parte de la energía. Esto obliga a diseñar márgenes de potencia adicionales en radioenlaces y satélites.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** introduce $\lambda = c/f$, el mapa global del espectro, los cuatro mecanismos de propagación y la regla de ingeniería que justifica la ventana óptima $100\text{ MHz}\text{--}3\text{ GHz}$.
- **Aclaraciones sobre las figuras y apuntes de origen:** la etiqueta de onda muy baja en el gráfico original aparece recortada («000 Km»); corresponde a $\lambda = 1\,000\text{ km}$ a $300\text{ Hz}$ (y $10\text{ km}$ a $30\text{ kHz}$). Además, el esquema agrupa $300\text{ Hz}\text{--}30\text{ kHz}$ bajo «ELF / VLF»; según la **UIT** (Unión Internacional de Telecomunicaciones), $300\text{ Hz}\text{--}3\text{ kHz}$ es **ULF**, $3\text{--}30\text{ kHz}$ es **VLF** y **ELF** queda por debajo de $30\text{ Hz}$. Asimismo, el esquema engloba `30 MHz–1 GHz` como «onda de superficie en la troposfera»; aquí distinguimos la onda de superficie pura (LF/MF) de la propagación troposférica casi-óptica con difracción (VHF/UHF). Por último, para GPS se cita `1,2 GHz` (banda auxiliar **L2**, $1{,}227\text{ GHz}$); la señal civil principal **L1** opera en $1{,}575\text{ GHz}$.
- **Asignaturas posteriores (Campos Electromagnéticos / CELT, Sistemas de Transmisión / STRA y Radiopropagación / RDPR):** deducen la propagación a partir de las ecuaciones de Maxwell, cuantifican la zona de Fresnel (volumen despejado alrededor de la línea de visión) y calculan la ecuación de Friis (fórmula de potencia recibida en espacio libre).

## Conceptos Relacionados

- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Define atenuación, ancho de banda y respuesta en frecuencia del canal antes de aplicarlos al aire y al espacio.
- [[modulacion-analogica-y-digital-basica]] — Explica cómo subir una señal en banda base hasta la banda de radio elegida mediante una portadora sinusoidal.
- [[medios-de-transmision-guiados-y-fibra-optica]] — Contrasta la propagación libre en aire con la onda confinada en cobre, coaxial y fibra óptica (infrarrojo).
- [[antenas-radioenlaces-y-comunicaciones-satelitales]] — Profundiza en el elemento que lanza y recoge estas ondas (antenas) y en su uso práctico para enlaces terrestres y por satélite.
- [[redes-celulares-y-evolucion-movil]] — Muestra cómo las redes móviles reutilizan frecuencias de la ventana terrestre en células adyacentes y saltan a $3{,}5\text{ GHz}$ en 5G.
- [[difusion-de-radio-television-iptv-y-streaming]] — Aplica las bandas MF, VHF y UHF a la radiodifusión comercial y a la televisión digital terrestre (TDT).
- [[redes-inalambricas-wifi-ieee-802-11]] — Aplica el compromiso físico entre penetración en interiores y velocidad a las bandas ISM sin licencia de $2{,}4$ y $5\text{ GHz}$ en redes WLAN Wi-Fi.
- [[ecuacion-de-ondas-y-propagacion-en-medios]] — Formaliza la ecuación general de ondas, el número de onda $k$, los frentes de onda y la relación $\lambda = v/f$ que aquí se aplica al espacio libre.
- [[map-init]] — Es el segundo nodo del bloque de medios guiados, radio y satélites dentro del mapa de Introducción a la Ingeniería de Telecomunicación.

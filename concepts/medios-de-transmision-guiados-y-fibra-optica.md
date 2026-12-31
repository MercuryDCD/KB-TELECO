---
area: comunicaciones-y-transmision
subarea: medios-de-transmision-y-radio
secondary_areas:
  - fisica
sources: [init]
status: seed
aliases:
  - medios guiados
  - par de cobre
  - par trenzado
  - cable coaxial
  - fibra óptica
  - reflexión interna total
  - fibra multimodo
  - fibra monomodo
  - dispersión modal
  - interferencia entre símbolos
  - ISI
  - IES
  - diafonía
  - RJ45
prerequisites:
  - "[[canal-de-comunicaciones-espectro-y-ancho-de-banda]]"
  - "[[bases-de-numeracion-y-endianness]]"
updated: 2026-12-30
---

# Medios de Transmisión Guiados y Fibra Óptica

En [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] vimos que un canal físico atenúa la señal, limita sus frecuencias y suma ruido. Cuando queremos enviar bits (ceros y unos de [[bases-de-numeracion-y-endianness]]) sin dispersarlos por el aire, confinamos la onda dentro de un soporte sólido. Esta nota compara las cuatro familias de cables principales: par de cobre, par trenzado, coaxial y fibra óptica. Así explica por qué la fibra domina el transporte a larga distancia y prepara el estudio de las redes de acceso modernas.

## Intuición e Invariante

Un medio guiado es un conducto físico que encierra la señal eléctrica o luminosa para llevarla desde el emisor hasta el receptor sin apenas escaparse al exterior. Elegir entre cobre, coaxial o fibra consiste en equilibrar cuánto se pierde la señal, cuánta velocidad admite y cuánto cuesta tenderlo.

Recuerda dos ideas previas. La **atenuación** mide cuánta potencia pierde una señal al avanzar por el cable, y suele crecer con la frecuencia (según [[canal-de-comunicaciones-espectro-y-ancho-de-banda]]). Un **pulso digital** representa un bit o grupo de bits durante un breve intervalo de tiempo (según [[bases-de-numeracion-y-endianness]]).

Imagina enviar una señal de linterna por un pasillo largo de espejos. Si un solo haz viaja recto por el centro, llega nítido y rápido. Si cientos de haces rebotan con ángulos distintos, los más inclinados recorren más camino y llegan más tarde. Al final, un destello breve se estira y se mezcla con el siguiente destello. En los cables metálicos ocurre otro freno. La resistencia del metal y el ruido de cables vecinos apagan la señal. Esto obliga a instalar amplificadores cada pocos kilómetros.

> [!important] Invariante central
> Cuanto más se confina la energía y menos caminos distintos puede seguir dentro del cable, menor es la pérdida por distancia y menor el ensanchamiento de los pulsos. La fibra óptica monomodo lleva esa idea al límite: guía un único camino de luz a través de vidrio ultrapuro.

## Formalismo Canónico

Primero clasificamos los costes de un tendido y los cuatro medios guiados principales. Luego detallamos la ley física que atrapa la luz dentro de la fibra, el solapamiento de pulsos y una comparativa cuantitativa.

### 1. Costes de despliegue e ingeniería del tendido

Elegir un cable no depende solo de su física, sino también del presupuesto de obra. Un operador distingue dos bloques de gasto:

- **Costes de alta o instalación:** incluyen los **costes de canalización** (excavar zanjas, poner tubos y registros, cobrados por metro para casi cualquier cable) y los **costes de cableado** (un coste fijo inicial de equipos/terminaciones más el precio por metro según el tipo de cable). Aunque una manguera principal (**troncal**, de gran capacidad para unir centrales) agrupe $10$, $100$ o más pares de cobre, a cada vivienda solo llega un par individual.
- **Costes de operación:** cuotas mensuales de mantenimiento, energía eléctrica para amplificadores y regeneradores, y alquiler de canalizaciones o fibras.

Además, cualquier medio guiado puede transmitir en **banda base** (la señal en sus frecuencias originales) o en **banda modulada** (trasladada a frecuencias altas), llevando información analógica o digital.

### 2. Familia de cables metálicos

Los tres medios metálicos guían señales eléctricas mediante conductores de cobre:

1. **Par de cobre (línea bifilar):** dos hilos paralelos aislados. Es el medio de la telefonía fija tradicional (**RTC**, red telefónica conmutada) y de enlaces de acceso cortos (menos de $10\text{ km}$). Un cable típico de conductor de $0{,}51\text{ mm}$ de diámetro pierde $2{,}52\text{ dB/km}$ (decibelios por kilómetro, escala logarítmica de pérdida) a $3\text{ kHz}$ (kilohercios, miles de ciclos por segundo). A $1\text{ MHz}$ (un megahercio, un millón de ciclos por segundo) sube hasta $21{,}4\text{ dB/km}$. Un mazo de $1\,212$ pares mide unos $50{,}5\text{ mm}$ de diámetro y pesa $3\,880\text{ kg/km}$.
2. **Par trenzado:** los dos hilos se enrollan de forma helicoidal. Así ambos reciben casi la misma perturbación electromagnética externa, y el receptor puede cancelarla al restar sus voltajes (tensiones eléctricas). Esto reduce la **diafonía** (interferencia eléctrica que se cuela de un par vecino). Se fabrica sin apantallar (**UTP**, *Unshielded Twisted Pair*) o apantallado con malla o lámina metálica (**STP**, *Shielded*, o **FTP**, *Foiled*). Es el estándar de las redes locales por cable (**Ethernet**) con el conector rectangular estándar de red (**RJ45**, ocho contactos).
3. **Cable coaxial:** coloca un conductor central de cobre rodeado por un aislante y una malla conductora externa concéntrica (pantalla) cubierta de plástico. La geometría coaxial encierra el campo electromagnético y reduce la pérdida frente al par de cobre (unos $5\text{ dB/km}$ a $1\text{ MHz}$). Se usa en antenas colectivas de televisión y redes de operador de cable, alcanzando cientos de megabits por segundo (**Mbps**).

### 3. Fibra óptica y reflexión interna total

Una **fibra óptica** es un hilo muy fino de vidrio (sílice ultrapuro) rodeado por otra capa de vidrio llamada **revestimiento**. Un diodo emisor de luz (**LED**, barato y de haz ancho) o un láser convierte bits eléctricos en pulsos de luz. Un fotodetector los devuelve a señal eléctrica al otro extremo.

La luz queda atrapada en el **núcleo** (índice de refracción $n_1$) cuando el revestimiento tiene un índice menor ($n_2 < n_1$). El **índice de refracción** mide cuánto frena un material a la luz respecto al vacío. Al pasar de un vidrio más lento ($n_1$) a otro más rápido ($n_2$), la ley de Snell relaciona el ángulo de incidencia $\theta_1$ con el **ángulo refractado** $\theta_2$ (ángulo con que sale desviado al cruzar al segundo material). Ambos se miden respecto a la recta perpendicular a la frontera:

$$
n_1 \operatorname{sen}\theta_1 = n_2 \operatorname{sen}\theta_2
$$

Cuando $\theta_1$ iguala o supera el **ángulo crítico** $\theta_c$, el rayo ya no puede salir al revestimiento y rebota íntegramente hacia dentro (**reflexión interna total**):

$$
\operatorname{sen}\theta_c = \frac{n_2}{n_1} \qquad (\text{requiere } n_1 > n_2)
$$

**Mini-ejemplo (ángulo crítico en vidrio):** si el núcleo tiene $n_1 = 1{,}48$ y el revestimiento $n_2 = 1{,}46$, entonces $\operatorname{sen}\theta_c = 1{,}46 / 1{,}48 \approx 0{,}9865$, lo que da $\theta_c \approx 80{,}6^\circ$. Todo rayo que toque la pared más inclinado que ese ángulo rebota sin escaparse.

### 4. Dispersión modal, interferencia entre símbolos (ISI) y tipos de fibra

Si el núcleo es ancho respecto a la longitud de onda de la luz (tamaño de un ciclo luminoso), pueden viajar muchos rayos o **modos** a la vez. Los rayos que rebotan mucho recorren más distancia que el rayo recto y llegan retrasados. Ese retraso estira cada pulso de luz y provoca **dispersión modal**. Si un pulso se ensancha tanto que invade el hueco del pulso vecino, aparece **interferencia entre símbolos** (**ISI**, *Inter-Symbol Interference*, también llamada IES en español) y el receptor confunde `0` y `1`.

Para combatir la ISI se reducen los modos o la velocidad binaria ($V_b$, número de bits por segundo, de [[bases-de-numeracion-y-endianness]]). Esto da origen a tres diseños de fibra:

- **Multimodo de salto de índice (abrupto):** núcleo ancho (típico $50\text{--}200\text{ }\mu\text{m}$, micrómetros) con índice $n_1$ constante hasta el borde. Permite muchos caminos muy distintos y sufre alta dispersión modal; solo sirve en tramos cortos y velocidades moderadas.
- **Multimodo de índice gradual:** núcleo típico de $50\text{--}62{,}5\text{ }\mu\text{m}$ cuyo índice $n(r)$ baja suavemente con la distancia $r$ desde el centro hacia el borde. Como la luz corre más rápido cerca del borde, los rayos curvos exteriores compensan su camino más largo y llegan casi a la vez.
- **Monomodo:** núcleo muy estrecho (unos $8\text{--}10\text{ }\mu\text{m}$). Solo cabe un único modo de propagación, así que desaparece la dispersión modal. Ofrece el máximo alcance y velocidad, aunque exige emisores láser más precisos y conectores más caros.

![[assets/medios-de-transmision-guiados-y-fibra-optica-reflexion-y-modos.svg]]

La figura compara el perfil de índice (izquierda), la trayectoria de los rayos (centro) y el pulso recibido (derecha). Mientras el salto de índice ensancha mucho el pulso, la fibra monomodo lo conserva prácticamente intacto.

### 5. Comparativa de medios guiados

La tabla reúne el comportamiento típico de los cuatro cables en telecomunicaciones:

| Medio | Atenuación orientativa | Alcance / amplificación | Capacidad típica | Uso principal y ventajas | Inconvenientes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Par de cobre** | Muy alta: $21{,}4\text{ dB/km}$ a $1\text{ MHz}$ | $< 10\text{ km}$ (voz); $< 2\text{ km}$ en ADSL2+; $< 100\text{ m}$ en VDSL | $< 20\text{ Mbps}$ (hasta $50\text{ Mbps}$ muy cerca) | Telefonía fija, acceso xDSL. Barato y ya desplegado | Humedad, peso, ruido y caída fuerte con la distancia |
| **Par trenzado** | Muy alta a frecuencias elevadas | Típico $100\text{ m}$ por segmento Ethernet | $10\text{ Mbps}$ a $10\text{ Gbps}$ según categoría | Redes locales (LAN) Ethernet con RJ45. Cancela diafonía | Mismas limitaciones físicas del cobre en larga distancia |
| **Cable coaxial** | Media: $\approx 5\text{ dB/km}$ a $1\text{ MHz}$ | Amplificador cada $10\text{--}20\text{ km}$ (troncal) o $\approx 1\text{ km}$ (acceso) | Cientos de Mbps (hasta varios Gbps en DOCSIS moderno) | TV colectiva y redes de operador de cable. Buen blindaje | Más caro y rígido; requiere amplificadores y energía |
| **Fibra óptica** | Muy baja: $\approx 0{,}2\text{--}0{,}35\text{ dB/km}$ | $50\text{ km}$ o más sin amplificar | Varios Gbps en acceso; Tbps en troncal | Troncales, cables submarinos y FTTH. Inmune a ruido eléctrico, ligera y segura | Coste de terminación, empalmes delicados y límite de curvatura |

*Siglas de la tabla:* **xDSL/ADSL2+/VDSL** son accesos de banda ancha sobre línea telefónica de cobre; **LAN** (*Local Area Network*) es una red de área local; **DOCSIS** es el estándar de Internet por cable coaxial; **FTTH** (*Fiber To The Home*) lleva fibra hasta el hogar. En tasas, **Gbps** son miles de millones y **Tbps** billones de bits por segundo.

> [!tip] Mini-ejemplo: potencia superviviente tras $2\text{ km}$
> Según [[canal-de-comunicaciones-espectro-y-ancho-de-banda]], la pérdida acumulada vale $\alpha_{\text{total}} = \alpha_{\text{km}} \cdot L$. Aquí $\alpha_{\text{km}}$ es la atenuación por kilómetro y $L$ la distancia. Si una señal a $1\text{ MHz}$ recorre $L = 2\text{ km}$ de par de cobre ($\alpha_{\text{km}} = 21{,}4\text{ dB/km}$), pierde $42{,}8\text{ dB}$ y solo llega $10^{-4{,}28} \approx 0{,}005\,\%$ de la potencia inicial. En fibra óptica ($\alpha_{\text{km}} = 0{,}3\text{ dB/km}$) en su ventana infrarroja (banda invisible donde el vidrio absorbe poquísima luz), solo pierde $0{,}6\text{ dB}$: sobrevive $10^{-0{,}06} \approx 87\,\%$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre cables y fibra óptica
> - **Creer que el par de cobre tiene un límite fijo de velocidad:** su capacidad cae drásticamente con la longitud. Un mismo par admite $50\text{ Mbps}$ a menos de $100\text{ m}$ (VDSL), pero apenas unos pocos megabits por segundo a $3\text{ km}$.
> - **Confundir «mayor diámetro» con «peor cable» en cobre, pero al revés en fibra:** un cobre más grueso tiene menos resistencia y atenúa menos. En fibra, en cambio, un núcleo demasiado ancho permite varios modos y empeora la dispersión modal.
> - **Suponer que la fibra es inmune a cualquier maltrato:** no sufre interferencias electromagnéticas ni oxidación, pero doblarla por debajo de su radio mínimo hace que la luz pierda el ángulo crítico y escape al revestimiento.
> - **Atribuir alcances de kilómetros a Ethernet sobre par trenzado:** aunque las tablas introductorias de telefonía citen tramos de cobre de hasta $10\text{ km}$, el estándar Ethernet habitual sobre par trenzado (`100/1000BASE-T`, a $100\text{ Mbps}$ y $1\text{ Gbps}$) se limita a $100\text{ m}$ por segmento.

- **Compromiso entre coste de fibra y coste de obra:** el cable de fibra suele costar más de empalmar y conectar que el cobre, pero la zanja o canalización suele representar la mayor parte de la inversión. Por eso los operadores despliegan fibra desde cero siempre que excavan una calle nueva.
- **Compromiso multimodo frente a monomodo:** multimodo permite emisores LED baratos y tolera mejor errores de alineación en conectores, lo que sirve en edificios o centros de datos cortos. Monomodo domina cualquier enlace urbano, troncal o submarino de larga distancia.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** clasifica costes de tendido, presenta par de cobre, par trenzado, coaxial y fibra óptica, y compara atenuación, penetración y capacidad. También destaca la reducción de peso y volumen frente a grandes cables multipar de cobre.
- **Aclaraciones sobre erratas en los apuntes originales de INIT:** el texto dice «fibra de video» (errata por *fibra de vidrio*) y describe el guiado como «tubo de refracción infinita». En física óptica se trata de **reflexión interna total** con $n_1 > n_2$. Además, los apuntes usan la sigla española «IES» (*interferencia entre símbolos*); aquí la enlazamos con el estándar internacional **ISI**. Finalmente, la tabla de origen atribuye «uso 10 km» al par trenzado; ese valor corresponde a telefonía tradicional, no a un segmento Ethernet doméstico ($100\text{ m}$).
- **Asignaturas posteriores (Medios de Transmisión, Comunicaciones Ópticas / COPT y Redes):** modelan el par metálico como línea de transmisión distribuida (parámetros RLC —resistencia, inductancia y capacidad— por unidad de longitud e impedancia característica). En óptica formalizan apertura numérica, dispersión cromática y ventanas espectrales de baja pérdida ($850$, $1310$ y $1550\text{ nm}$, nanómetros o milmillonésimas de metro).

## Conceptos Relacionados

- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Define atenuación en $\text{dB/km}$ dependiente de la frecuencia, ancho de banda y ruido, las métricas con las que se comparan los medios guiados.
- [[bases-de-numeracion-y-endianness]] — Introduce bits, símbolos y velocidad binaria ($V_b$), magnitudes directamente afectadas por el ensanchamiento de pulsos (ISI).
- [[espectro-radioelectrico-y-propagacion]] — Cubre la alternativa complementaria a los cables: los medios no guiados donde la onda viaja libre por el aire usando frecuencias radioeléctricas.
- [[antenas-radioenlaces-y-comunicaciones-satelitales]] — Compara los enlaces inalámbricos por radioenlace terrestre o satélite con el transporte guiado por fibra óptica.
- [[retardos-perdida-y-caudal-en-redes]] — Usa la velocidad de propagación en cobre y fibra ($\approx 2 \times 10^8\text{ m/s}$) para calcular el retardo físico de un enlace.
- [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] — Muestra cómo el par de cobre forma el bucle de abonado de la RTC mientras la fibra óptica (alquilada u oscura) construye la red troncal.
- [[redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx]] — Aplica las propiedades físicas del par de cobre, el cable coaxial y la fibra monomodo a los accesos reales xDSL, HFC y FTTH GPON.
- [[map-init]] — Abre el bloque de medios guiados, radio y satélites dentro del mapa de Introducción a la Ingeniería de Telecomunicación.

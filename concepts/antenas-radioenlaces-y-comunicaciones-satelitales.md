---
area: comunicaciones-y-transmision
subarea: medios-de-transmision-y-radio
secondary_areas:
  - fisica
sources: [init]
status: seed
aliases:
  - antenas
  - diagrama de radiación
  - ganancia directiva
  - dBi
  - antena isotrópica
  - dipolo de media onda
  - antena Yagi
  - antena fractal
  - radioenlace
  - satélite geoestacionario
  - órbita GEO
  - bandas C Ku Ka
prerequisites:
  - "[[espectro-radioelectrico-y-propagacion]]"
  - "[[canal-de-comunicaciones-espectro-y-ancho-de-banda]]"
updated: 2026-12-30
---

# Antenas, Radioenlaces y Comunicaciones Satelitales

En [[espectro-radioelectrico-y-propagacion]] vimos que la frecuencia determina cómo viaja una onda por el aire y por qué los enlaces por encima de $1\text{ GHz}$ exigen línea de visión directa. Para lanzar o recoger esas ondas necesitamos un **transductor** (dispositivo que convierte energía eléctrica en ondas electromagnéticas y viceversa) llamado **antena**. Además, para esquivar montañas o cubrir continentes encadenamos repetidores terrestres o un satélite en órbita. Esta nota explica cómo se caracteriza una antena y compara los radioenlaces terrestres con los enlaces satelitales geoestacionarios en las bandas C, Ku y Ka.

## Intuición e Invariante

Una antena adapta la señal eléctrica de un circuito al aire y concentra la energía en las direcciones que interesan. Cuando dos estaciones no se ven por culpa de una montaña o de la curvatura de la Tierra, entra un intermediario. Un radioenlace añade repetidores en cumbres altas o coloca un repetidor gigante en el espacio: un satélite.

Recuerda dos ideas previas. La **longitud de onda** ($\lambda$) es el tamaño espacial de un ciclo y baja al subir la frecuencia (según [[espectro-radioelectrico-y-propagacion]]). Además, los **decibelios** ($\text{dB}$) expresan cocientes de potencia en escala logarítmica para convertir multiplicaciones en sumas (según [[canal-de-comunicaciones-espectro-y-ancho-de-banda]]).

Imagina una bombilla desnuda colgada del techo frente a una linterna con espejo parabólico. Ambas consumen exactamente los mismos vatios eléctricos. La bombilla reparte la luz por igual hacia suelo, paredes y techo (como una **antena isotrópica** ideal). La linterna no crea energía extra, pero la redirige casi toda en un haz estrecho que alumbra diez veces más lejos (esa es su **ganancia directiva**). Si además colocas un espejo reflectante en un globo muy alto sobre un valle, puedes iluminar un pueblo al otro lado de la montaña aunque no se vean directamente. El precio de esa altura es que la luz tarda un instante apreciable en subir y bajar.

> [!important] Invariante central
> Una antena pasiva **nunca fabrica potencia nueva**: solo redistribuye la que recibe, ganando alcance en la dirección deseada a costa de debilitar las demás. Del mismo modo, subir un repetidor a una órbita sincronizada con el giro terrestre (geoestacionaria) esquiva de golpe el relieve del terreno. El precio es un retardo físico inevitable impuesto por la velocidad de la luz.

## Formalismo Canónico

Primero definimos las dos métricas esenciales de una antena y comparamos tres geometrías clásicas. Luego contrastamos los radioenlaces terrestres con los enlaces satelitales geoestacionarios y sus tres bandas de trabajo.

### 1. Funciones y caracterización de una antena

Toda antena cumple dos funciones: **adaptar** la energía electromagnética entre el cable/equipo y el espacio libre, y **concentrar** esa radiación aprovechando una posición elevada y despejada. Dos magnitudes la caracterizan:

- **Diagrama de radiación:** gráfico (en dos o tres dimensiones) que muestra la intensidad relativa de señal emitida o recibida en cada dirección del espacio. Una antena **omnidireccional** radia por igual en todas las direcciones de un plano horizontal (como la rosquilla alrededor de una antena vertical). Una antena **directiva** concentra la energía en un **lóbulo** (haz principal) estrecho que hay que apuntar hacia el interlocutor.
- **Ganancia directiva ($G_D$):** mide cuánto concentra una antena la potencia en su dirección de máxima radiación comparada con una **antena isotrópica** ideal (una fuente puntual teórica que radia igual en *todas* las direcciones 3D). En unidades logarítmicas se expresa en **dBi** (decibelios respecto a isotrópica):

$$
G_D\,[\text{dBi}] = 10\log_{10}\!\left(\frac{S_{\max}}{S_{\text{iso}}}\right)
$$

donde $S_{\max}$ es la densidad de potencia (vatios por metro cuadrado) en la dirección principal y $S_{\text{iso}}$ la que produciría una antena isotrópica con la misma potencia radiada.

**Pies en la tierra:** una ganancia de $10\text{ dBi}$ significa que en la dirección a la que apunta la antena llega $10$ veces más densidad de potencia que si usáramos una fuente esférica perfecta. En las demás direcciones, obviamente, llega menos.

### 2. Tipos habituales de antenas

El tamaño físico de una antena suele escalar con la longitud de onda $\lambda = c/f$ de trabajo:

| Tipo de antena | Geometría y longitud típica | Diagrama y ganancia ($G_D$) | Usos habituales |
| :--- | :--- | :--- | :--- |
| **Dipolo ($\lambda/2$)** | Dos varillas simétricas ($\lambda/2$ total; variantes compactas $\lambda/4$, $\lambda/8$) | Omnidireccional en el plano horizontal, nula a lo largo de su eje; $G_D \approx 2{,}15\text{ dBi}$ | Radio FM, emisores de TV, *walkie-talkies*, radio marina |
| **Yagi** | Dipolo excitado (conectado al cable), reflector trasero y varios directores delanteros que enfocan | Directiva (requiere apuntado preciso); $G_D \approx 12\text{ dBi}$ típico con $\approx 13$ directores | Recepción de TV terrestre en **UHF** (banda de cientos de MHz), radioenlaces, algunos Wi-Fi |
| **Fractal** | Patrón geométrico que se repite a distintas escalas (autosemejante) en volumen mínimo (ej. $5 \times 5 \times 2{,}8\text{ mm}$) | Compacta y multibanda (opera en varias frecuencias a la vez) | Interior de teléfonos móviles, tabletas y dispositivos pequeños |

### 3. Radioenlaces terrestres frente a satélites geoestacionarios

Cuando queremos enlazar dos puntos lejanos sin tender fibra, usamos enlaces de **onda directa** (por encima de $1\text{ GHz}$ en línea recta, de [[espectro-radioelectrico-y-propagacion]]). Hay dos arquitecturas principales:

- **Radioenlace terrestre:** cadena de antenas directivas sobre torres o cimas conectadas por saltos consecutivos (**repetidores**). Sus dos límites principales son el relieve del terreno (**orografía**, montañas o edificios) y la exigencia de **visión directa** (**LOS**, *Line of Sight*) libre entre cada par de antenas vecinas, además de la curvatura terrestre.
- **Enlace satelital:** un radioenlace que coloca un único repetidor activo (el satélite) en el espacio. Así supera montañas, océanos y la curvatura terrestre de un solo salto y cubre una región enorme (su **huella de cobertura**). Resulta ideal para difusión unidireccional (televisión por satélite, radio y navegación **GPS**) y para conectar barcos, aviones o zonas rurales sin cable.

La mayoría de los satélites de difusión y telecomunicaciones tradicionales ocupan la **órbita geoestacionaria** (**GEO**, *Geostationary Earth Orbit*), a unos $h_{\text{GEO}} \approx 35\,786\text{ km}$ sobre el ecuador. Al girar al mismo ritmo que la Tierra ($24\text{ h}$), parecen fijos en el cielo. Esto evita que las parabólicas domésticas tengan que moverse para seguirlos.

![[assets/antenas-radioenlaces-y-comunicaciones-satelitales-geometria-y-bandas.svg]]

La figura contrapone la línea de visión bloqueada en tierra frente al salto elevado por un satélite GEO (izquierda) y sitúa las tres bandas satelitales clásicas (derecha).

**Mini-ejemplo (latencia física de un satélite GEO):** la señal sube desde una estación $A$ hasta el satélite y baja hasta el destino $B$, viajando a $c \approx 3 \times 10^5\text{ km/s}$. Incluso justo bajo el ecuador (camino mínimo de $2 \times 35\,786\text{ km} \approx 71\,572\text{ km}$):

$$
t_{\text{1 salto, mín}} = \frac{2 \cdot 35\,786\text{ km}}{3 \times 10^5\text{ km/s}} \approx 0{,}239\text{ s} \approx 240\text{ ms}
$$

En enlaces reales con trayecto inclinado desde latitudes medias ($\approx 38\,500\text{--}40\,000\text{ km}$ por tramo), el retardo unidireccional ronda **$260\text{--}270\text{ ms}$** (milisegundos). En una llamada o videollamada interactiva, el tiempo de ida y vuelta completo (**RTT**, *Round-Trip Time*) supera el **medio segundo** ($\approx 500\text{--}550\text{ ms}$). Esto provoca ecos o pausas perceptibles.

### 4. Bandas satelitales C, Ku y Ka

Los satélites emplean frecuencias distintas para el **enlace ascendente** (subida de tierra al satélite) y el **enlace descendente** (bajada del satélite a tierra). Así el transmisor del satélite no ensordece a su propio receptor. La tabla resume las tres bandas clásicas:

| Banda | Frecuencia ascendente (subida) | Frecuencia descendente (bajada) | Limitación principal | Comentario operativo |
| :--- | :--- | :--- | :--- | :--- |
| **C** | $5{,}925 \text{--} 6{,}425\text{ GHz}$ | $3{,}7 \text{--} 4{,}2\text{ GHz}$ | Interferencia terrestre (compartida con radioenlaces) | Muy resistente a la lluvia; exige antenas grandes |
| **Ku** | $14{,}0 \text{--} 14{,}5\text{ GHz}$ | $11{,}7 \text{--} 12{,}2\text{ GHz}$ | Atenuación por lluvia | La más usada en TV por satélite doméstica (parabólicas compactas) |
| **Ka** | $27{,}5 \text{--} 30{,}5\text{ GHz}$ | $17{,}7 \text{--} 21{,}7\text{ GHz}$ | Atenuación intensa por lluvia | Gran ancho de banda disponible para Internet satelital de alta velocidad |

¿Por qué la **subida** siempre usa una frecuencia más alta que la **bajada**? Como vimos en [[espectro-radioelectrico-y-propagacion]], a mayor frecuencia aumenta la atenuación y cuesta más generar potencia. En tierra disponemos de electricidad abundante y antenas grandes para compensarlo. En el satélite, en cambio, la masa, las baterías y los paneles solares están muy limitados. Por eso conviene ahorrar energía asignándole la banda más baja y menos atenuada.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre antenas y satélites
> - **Confundir «omnidireccional» con «isotrópica»:** una antena isotrópica ideal radia por igual en las *tres dimensiones* (una esfera). Un dipolo vertical es omnidireccional en el plano horizontal (una rosquilla), pero radia cero hacia arriba y abajo; por eso tiene ganancia ($2{,}15\text{ dBi}$) incluso sin apuntar.
> - **Creer que una ganancia en dBi aumenta la potencia total:** si conectas $1\text{ W}$ a una antena Yagi de $12\text{ dBi}$, la antena sigue radiando como máximo $1\text{ W}$ (menos pérdidas internas). Solo lo concentra en un cono más estrecho.
> - **Subestimar la latencia GEO en servicios interactivos:** la difusión de TV soporta sin problemas $260\text{ ms}$ de retraso porque es unidireccional. En juegos en línea, llamadas o control remoto, medio segundo de ida y vuelta resulta incómodo. Por eso el Internet satelital moderno usa también constelaciones en **órbita terrestre baja** (**LEO**, *Low Earth Orbit*, a $\approx 500\text{--}1\,200\text{ km}$).
> - **Elegir banda Ka sin prever márgenes contra lluvia:** Ka ofrece mucho ancho de banda y antenas pequeñas, pero una tormenta fuerte puede cortar temporalmente el enlace si no hay margen de potencia suficiente.

- **Compromiso entre directividad y facilidad de apuntado:** una parabólica o Yagi de altísima ganancia concentra mucho la energía y mejora el alcance, pero basta desviarla unos pocos grados para perder la señal. Una antena poco directiva cubre usuarios en movimiento, pero alcanza menos distancia.
- **Compromiso lluvia frente a interferencia en satélites:** la banda C resiste casi cualquier temporal, pero obliga a usar antenas grandes y coordinar interferencias con radioenlaces terrestres. Las bandas Ku y Ka permiten platos domésticos pequeños y mucha capacidad a cambio de mayor sensibilidad meteorológica.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** define diagrama de radiación y ganancia directiva, ejemplifica dipolo, Yagi y antenas fractales, y compara radioenlaces terrestres con satélites geoestacionarios en las bandas C, Ku y Ka.
- **Aclaraciones sobre erratas en las figuras originales de INIT:** el esquema del dipolo rotula `G_D = 8 dBi`; en teoría de antenas, un **dipolo de media onda ($\lambda/2$)** ideal tiene una ganancia directiva de **`2,15 dBi`** (unos $1{,}64$ en escala lineal), no $8\text{ dBi}$. Además, el texto define la ganancia directiva respecto a una «antena omnidireccional». Para la unidad `dBi` el estándar de referencia es la antena **isotrópica** ideal en 3D (cuando se referencia al dipolo se escribe **dBd**, donde $0\text{ dBd} = 2{,}15\text{ dBi}$).
- **Asignaturas posteriores (Antenas / ANTE, Radiocomunicaciones y Sistemas Espaciales):** deducen el campo radiado y la impedancia del dipolo y calculan presupuestos de enlace completos (**EIRP**, potencia radiada aparente; $C/N_0$, calidad de señal frente al ruido; $G/T$, sensibilidad de la antena receptora). También comparan órbitas GEO, **MEO** (órbita terrestre media, como GPS) y LEO.

## Conceptos Relacionados

- [[espectro-radioelectrico-y-propagacion]] — Explica cómo la frecuencia y la longitud de onda $\lambda = c/f$ condicionan el tamaño de las antenas y la propagación por onda directa.
- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Define los decibelios ($\text{dB}$) y la atenuación del canal usados para evaluar ganancias de antena y pérdidas en lluvia.
- [[retardos-perdida-y-caudal-en-redes]] — Formaliza el retardo de propagación ($d_{\text{prop}} = \text{long}/v$, distancia dividida entre velocidad de la onda) y el `RTT` que penalizan a los satélites geoestacionarios.
- [[medios-de-transmision-guiados-y-fibra-optica]] — Contrasta los radioenlaces y satélites con los enlaces troncales guiados de fibra óptica y cables submarinos.
- [[redes-celulares-y-evolucion-movil]] — Emplea antenas directivas en estaciones base celulares y antenas fractales multibanda dentro de los teléfonos móviles.
- [[difusion-de-radio-television-iptv-y-streaming]] — Aprovecha la recepción terrestre con antenas Yagi en TDT y la difusión unidireccional por satélite geoestacionario en banda Ku.
- [[map-init]] — Cierra el bloque de medios guiados, radio y satélites dentro del mapa de Introducción a la Ingeniería de Telecomunicación.

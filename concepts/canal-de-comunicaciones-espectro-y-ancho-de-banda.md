---
area: comunicaciones-y-transmision
subarea: modulacion-multiplexacion-y-canales
secondary_areas:
  - senales-y-sistemas
sources: [init]
status: seed
aliases:
  - canal de comunicaciones
  - espectro de frecuencias
  - ancho de banda
  - BW
  - respuesta en frecuencia del canal
  - atenuación
  - dB/km
  - distorsión
  - ruido
  - capacidad de canal
  - eficiencia espectral
  - fuentes de información
  - transductor
prerequisites:
  - "[[bases-de-numeracion-y-endianness]]"
  - "[[transformada-de-fourier-continua-y-propiedades]]"
updated: 2026-12-30
---

# Canal de Comunicaciones, Espectro y Ancho de Banda

Una vez que convertimos voz, imagen o datos en bits y niveles físicos llamados **símbolos** (según [[bases-de-numeracion-y-endianness]]), necesitamos enviarlos por un medio real. Todo cable o enlace radioeléctrico actúa como un **canal de comunicaciones** que atenúa, deforma, recorta frecuencias y añade ruido a la señal. Esta nota explica cómo describir señales por su contenido de frecuencias (apoyándose en [[transformada-de-fourier-continua-y-propiedades]]) y comparar esa anchura con el canal. Así prepara el traslado de señales a otras bandas (**modulación**), su convivencia en un mismo medio (**multiplexación**) y el estudio de cables y radioenlaces.

## Intuición e Invariante

Un canal de comunicaciones es el camino físico que transporta una señal desde el emisor hasta el receptor. El espectro muestra qué frecuencias forman esa señal, y el ancho de banda mide hasta qué frecuencia máxima se extiende su energía útil.

Imagina escuchar una canción detrás de una pared gruesa. El muro deja pasar casi intactos los golpes graves, pero apaga mucho los platillos agudos (**filtrado**). Además, la música entera llega más floja cuanto más lejos te sientas (**atenuación**). Por último, en la habitación siempre suena un murmullo de fondo que se mezcla con la canción (**ruido**).

Un cable de cobre, una fibra óptica o el aire hacen exactamente lo mismo con las señales eléctricas, luminosas o de radio. Para saber si un mensaje sobrevivirá al viaje, comparamos dos cosas. Enfrentamos las notas que contiene (su **espectro**) con las que el canal deja pasar (la **respuesta del canal**). Además, la rapidez en bits por segundo no depende solo de cuántos ciclos por segundo (hercios) ofrece el canal. También depende de cuántos bits consigamos empaquetar en cada hercio usando técnicas de transmisión más elaboradas.

> [!important] Invariante central
> El ancho de banda del canal debe ser **al menos tan grande** como el de la señal (en su misma banda de frecuencias). Si no, se recortan detalles. Además, la velocidad binaria máxima crece tanto al ensanchar el canal como al aprovechar mejor cada hercio metiendo más bits por segundo.

## Formalismo Canónico

Primero clasificamos las fuentes de información y su representación como ondas en el tiempo y en la frecuencia. Después modelamos el canal, sus pérdidas en decibelios y la relación entre ancho de banda y velocidad binaria.

### 1. Fuentes de información y modelo del canal

Un **transductor** es un dispositivo que transforma una magnitud física en una señal eléctrica, o viceversa. Por ejemplo, un micrófono convierte presión sonora en tensión eléctrica, y un altavoz hace el proceso inverso.

| Fuente | Naturaleza física o digital | Ejemplo habitual |
|---|---|---|
| **Sonido** | Vibración mecánica en un medio elástico (como el aire) | Música, ruido ambiente |
| **Voz** | Sonido generado por el aire al vibrar las cuerdas vocales | Conversación telefónica |
| **Audio** | Señal eléctrica que representa sonido o voz tras un transductor | Salida de micrófono |
| **Imagen** | Luz reflejada o refractada captada por un sensor óptico | Fotografía digital |
| **Vídeo** | Sucesión temporal de imágenes que produce sensación de movimiento | Televisión, emisión en directo |
| **Datos** | Secuencia binaria procesable y almacenable por un ordenador | Texto, gráficos, ficheros |
| **Otras señales** | Magnitudes biomédicas, ambientales, sensoriales o de telemedida | Electrocardiograma, contador eléctrico |

En la práctica, **sonido + imagen** forman contenidos audiovisuales; al añadir **datos** interactivos obtenemos sistemas **multimedia**.

Un enlace real suele describirse con cinco bloques. La señal enviada $x(t)$ atraviesa un canal con transformación $h[\cdot]$ y recibe un ruido externo $n(t)$. Así llega al receptor como la señal $y(t)$:

```mermaid
flowchart LR
    F["Fuente de<br/>información"] --> TX["Transmisor<br/>(genera x(t))"]
    TX --> CH["Canal h[x(t)]<br/>(atenuación y distorsión)"]
    N["Fuente de ruido<br/>n(t)"] --> SUM((+))
    CH --> SUM
    SUM --> RX["Receptor<br/>(recibe y(t))"]
    RX --> D["Destino"]
```

Esta relación se escribe directamente como:

$$
y(t) = h[x(t)] + n(t)
$$

Supongamos que el ruido es despreciable ($n(t) \approx 0$) y que el canal es lineal e invariante en el tiempo. Esto significa que no inventa frecuencias nuevas ni cambia su respuesta de un instante a otro; así, su efecto equivale a multiplicar espectros.

### 2. Dominio del tiempo, espectro y ancho de banda ($BW$)

Una onda sinusoidal pura queda fijada por tres parámetros en el tiempo $t$ (en segundos). Tiene amplitud $A_0$ (altura máxima, en voltios $\text{V}$) y periodo $T_0$ (segundos por ciclo). Su frecuencia es $f_0 = 1/T_0$ (ciclos por segundo, en hercios $\text{Hz}$):

$$
x(t) = A_0 \cos(2\pi f_0 t)
$$

Por ejemplo, si $A_0 = 10\text{ V}$ y $T_0 = 1\text{ ms} = 10^{-3}\text{ s}$ (un milisegundo), entonces $f_0 = 1/10^{-3} = 1\,000\text{ Hz} = 1\text{ kHz}$ (un kilohercio).

En [[transformada-de-fourier-continua-y-propiedades]] vimos cómo descomponer señales periódicas o de energía finita (de duración limitada o decaimiento rápido) en sumas de **tonos** sinusoidales. El gráfico que dibuja cuánto peso aporta cada frecuencia $f$ se llama **espectro** $X(f)$. Una única sinusoide produce una sola raya vertical en $f_0$; una voz o una canción forman una curva continua de graves, medios y agudos.

Muchas señales arrancan cerca de $0\text{ Hz}$ (**banda base**). En ellas, el **ancho de banda** ($BW$, *bandwidth*) es la frecuencia máxima $f_{\max}$ hasta donde conservan energía relevante. Aquí **MHz** significa megahercios (millones de hercios):

| Señal de referencia | Ancho de banda aproximado ($BW$) | Comentario |
|---|---:|---|
| **Voz (telefonía, CVT)** | $4\text{ kHz}$ | Calidad vocal telefónica (CVT; banda útil clásica $300\text{--}3\,400\text{ Hz}$) |
| **Voz (radio AM)** | $4\text{ kHz}$ | Amplitud modulada; suficiente para inteligibilidad verbal |
| **Audio (calidad radio FM)** | $15\text{ kHz}$ | Frecuencia modulada; buena fidelidad musical analógica |
| **Audio (calidad CD)** | $20\text{ kHz}$ | Cubre prácticamente todo el rango audible humano |
| **Televisión analógica (PAL)** | $5\text{ MHz}$ | Imagen en movimiento de $625$ líneas |

> [!tip] Estimación didáctica del ancho de banda de TV analógica (PAL)
> Supón una imagen cuadrada de $625 \times 625$ puntos recorrida $25$ veces por segundo (cuadros/s). Cada par blanco-negro equivale a un ciclo completo ($1$ punto por medio ciclo). Así, el ritmo resulta $\frac{625^2}{2} \times 25 \approx 4{,}88\text{ MHz} \approx 5\text{ MHz}$. Es una simplificación educativa del recorrido línea a línea del brillo (*barrido de luminancia*) del estándar europeo PAL.

### 3. Respuesta en frecuencia del canal y condición de transmisión

Supongamos un canal lineal, invariante en el tiempo y sin ruido. Su **respuesta en frecuencia** $H(f)$ indica cuánto deja pasar cada tono de frecuencia $f$. La relación entre el espectro enviado $X(f)$ y el recibido $Y(f)$ es un producto punto a punto:

$$
Y(f) = X(f) \cdot H(f)
$$

Si $H(f)$ cubre toda la banda de $X(f)$ ($BW_{\text{canal}} \ge BW_{\text{señal}}$, bandas alineadas o en banda base), llegan todas las frecuencias. Si $H(f)$ se apaga antes ($BW_{\text{canal}} < BW_{\text{señal}}$), el canal recorta los tonos altos y se pierde información.

![[assets/canal-de-comunicaciones-espectro-y-ancho-de-banda-filtrado.svg]]

La figura ilustra dos escenarios. A la izquierda, un canal suficientemente ancho atenúa ligeramente la señal, pero conserva todo su espectro. A la derecha, un canal estrecho amputa la parte derecha de $X(f)$ (zona sombreada en rojo). En audio eso apaga los agudos; en datos digitales redondea los pulsos.

### 4. Atenuación, distorsión y ruido

Además de limitar el ancho de banda, todo canal introduce tres degradaciones distintas:

- **Atenuación ($\alpha$):** pérdida de potencia (energía por segundo que transporta la onda) con la distancia $L$ (en kilómetros). Se expresa en **decibelios** ($\text{dB}$), una escala logarítmica que convierte cocientes grandes en sumas simples. Supongamos un medio **homogéneo** de longitud $L > 0$ donde entra potencia $P_{\text{in}} > 0$ y sale $P_{\text{out}} > 0$ (en la misma unidad; en medios pasivos $P_{\text{in}} \ge P_{\text{out}}$). A una frecuencia concreta $f$, la **atenuación específica** $\alpha_{\text{km}}$ y la pérdida total $\alpha_{\text{total}}$ valen:

$$
\alpha_{\text{km}}(f) = \frac{10}{L}\log_{10}\!\left(\frac{P_{\text{in}}}{P_{\text{out}}}\right) \quad [\text{dB/km}]
\qquad \text{y} \qquad
\alpha_{\text{total}}(f) = \alpha_{\text{km}}(f) \cdot L \quad [\text{dB}]
$$

En general, cuanto más alta es la frecuencia $f$, mayor es $\alpha_{\text{km}}(f)$ en cables metálicos y en el aire.

- **Distorsión:** deformación sufrida por la propia señal transmitida. Es **lineal** si el canal atenúa o retrasa unas frecuencias más que otras (por ejemplo, una pendiente descendente en $H(f)$). Es **no lineal** si el medio crea frecuencias nuevas que no estaban en $x(t)$ (por ejemplo, al saturar un amplificador).
- **Ruido ($n(t)$):** energía no deseada que se suma a la señal desde fuentes externas o agitación térmica interna de los electrones. A diferencia de la distorsión, el ruido existe incluso cuando el transmisor calla.

**Mini-ejemplo (atenuación en $\text{dB}$):** un cable tiene $\alpha_{\text{km}} = 2\text{ dB/km}$ a $1\text{ MHz}$ y mide $L = 5\text{ km}$. La pérdida total es $\alpha_{\text{total}} = 2 \times 5 = 10\text{ dB}$. Como $10\log_{10}(P_{\text{in}}/P_{\text{out}}) = 10$, resulta $P_{\text{in}}/P_{\text{out}} = 10^1 = 10$: solo llega la décima parte de la potencia enviada.

### 5. Capacidad binaria y eficiencia espectral

En comunicaciones digitales suele distinguirse el **ancho de banda en hercios** ($BW$) de la **velocidad o capacidad binaria** ($V_b$, en bits por segundo `bps`). Un mismo canal con $BW$ fijo transporta distintas tasas si cada pulso representa varios bits a la vez (véase [[bases-de-numeracion-y-endianness]]).

La **eficiencia espectral** $\eta$ mide cuántos bits por segundo se logran transmitir por cada hercio de espectro ocupado:

$$
\eta = \frac{V_b}{BW} \quad [\text{bps/Hz}]
$$

**Mini-ejemplo (eficiencia espectral):** si un enlace de $BW = 10\text{ MHz}$ transporta $V_b = 60\text{ Mbps}$ (megabits por segundo), su eficiencia espectral es:

$$
\eta = \frac{60\text{ Mbps}}{10\text{ MHz}} = 6\text{ bps/Hz}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre canales, espectro y ancho de banda
> - **Confundir hercios ($\text{Hz}$) con bits por segundo (`bps`):** el ancho de banda físico mide qué rango de frecuencias cabe en el canal. La velocidad binaria mide cuántos bits por segundo pasan por él; ambos se relacionan mediante la eficiencia espectral ($\eta = V_b/BW$).
> - **Indicar atenuación en $\text{dB/km}$ sin decir la frecuencia:** un cable puede perder $1\text{ dB/km}$ a baja frecuencia y $20\text{ dB/km}$ a alta frecuencia. Sin especificar $f$, el dato carece de sentido técnico.
> - **Invertir la condición de transmisión sin pérdida:** para que la señal no se recorte hace falta $BW_{\text{canal}} \ge BW_{\text{señal}}$. Si ocurre $BW_{\text{canal}} < BW_{\text{señal}}$, se pierde parte de las frecuencias.
> - **Confundir ruido con distorsión:** la distorsión altera la propia señal útil (se apaga si $x(t) = 0$). En cambio, el ruido llega desde fuera o del calor interno y sigue presente sin señal.

- **Compromiso entre alcance, ruido y eficiencia espectral:** aumentar $\eta$ metiendo más bits por símbolo acelera la transmisión sin pedir más espectro. Sin embargo, acerca mucho los niveles físicos entre sí, lo que hace el enlace mucho más frágil frente al ruido y la atenuación.
- **Desajuste de frecuencias entre señal y canal:** un canal de radio de $2{,}4\text{ GHz}$ (gigahercios, miles de millones de hercios) bloqueará una canción ($0\text{--}20\text{ kHz}$) si intenta viajar directamente. Para encajarla allí habrá que trasladar su espectro mediante **modulación**.

## Perspectivas del Grado y Archivo

- **Introducción a la Ingeniería de Telecomunicación (INIT):** presenta las fuentes de información, el paso a frecuencia como suma de tonos, el modelo $Y(f) = X(f)H(f)$ y la atenuación en $\text{dB/km}$. Usa luego la eficiencia espectral $\eta = V_b/BW$ como puente hacia modulación, multiplexación y medios físicos.
- **Señales y Sistemas (SSIT):** formaliza la transformada de Fourier continua, la convolución temporal $y(t) = x(t)*h(t)$ y la interpretación rigurosa del filtrado en [[transformada-de-fourier-continua-y-propiedades]].
- **Teoría de la Información y Tecnologías de Comunicación (TINF/TECM):** cuantifican la capacidad máxima bajo ruido térmico con el teorema de Shannon-Hartley. Además, diseñan modulaciones de alta eficiencia espectral.
- **Aclaraciones sobre notación y erratas en apuntes de origen:** en los apuntes de INIT se escribe `BW_canal <= BW_señal` en negrita justo al lado de «estaremos perdiendo información». Aquí usamos la desigualdad estricta de recorte ($BW_{\text{canal}} < BW_{\text{señal}}$) frente a transmisión completa ($BW_{\text{canal}} \ge BW_{\text{señal}}$). También aparece $\alpha_{\text{km}} = 10\log(P_{\text{in}}/P_{\text{out}})$ sin dividir por $L$ (solo válida para $1\text{ km}$). Además, el espectro de un tono puro rotula altura $A_0^2/2$ (potencia media, distinta de la amplitud en Fourier).

## Conceptos Relacionados

- [[bases-de-numeracion-y-endianness]] — Define los bits, símbolos y velocidades binarias ($V_b$) que luego deben caber dentro de la capacidad del canal.
- [[transformada-de-fourier-continua-y-propiedades]] — Formaliza el paso de señales temporales a espectros (con pulsación $\omega = 2\pi f$) y convierte un canal lineal en el producto $Y = X \cdot H$.
- [[digitalizacion-de-audio-e-imagenes]] — Muestra cómo el ancho de banda de audio y vídeo fija la frecuencia de muestreo y el caudal binario bruto.
- [[compresion-codecs-y-contenedores-multimedia]] — Muestra cómo reducir ese caudal bruto mediante compresión para encajar voz, imagen y vídeo en canales con ancho de banda limitado.
- [[energia-potencia-y-parametros-de-senal]] — Define con precisión la potencia media usada al comparar $P_{\text{in}}$ y $P_{\text{out}}$ en atenuaciones y espectros de potencia.
- [[map-init]] — Abre el estudio de señales, espectros y canales dentro del mapa de Introducción a la Ingeniería de Telecomunicación.
- [[modulacion-analogica-y-digital-basica]] — Resuelve el desajuste entre la banda base del mensaje y la banda pasante del canal trasladando el espectro a la frecuencia de una portadora.
- [[multiplexacion-fdm-tdm-y-cdm]] — Reparte el ancho de banda o la capacidad de un canal compartido entre múltiples señales sin interferirse.
- [[medios-de-transmision-guiados-y-fibra-optica]] — Aplica la atenuación en $\text{dB/km}$ y la capacidad para comparar par de cobre, par trenzado, coaxial y fibra óptica.
- [[espectro-radioelectrico-y-propagacion]] — Extiende el estudio del canal a los medios no guiados, donde la frecuencia dicta alcance, tamaño de antena y pérdidas atmosféricas.
- [[antenas-radioenlaces-y-comunicaciones-satelitales]] — Usa decibelios y balances de atenuación para cuantificar ganancias de antena, radioenlaces terrestres y enlaces satelitales.

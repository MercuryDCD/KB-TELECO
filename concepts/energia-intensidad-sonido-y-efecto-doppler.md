---
area: fisica
subarea: oscilaciones-y-ondas
secondary_areas:
  - matematicas
  - senales-y-sistemas
sources:
  - fisica-fg2
status: seed
aliases:
  - intensidad de una onda
  - densidad de energía ondulatoria
  - atenuación geométrica
  - absorción de ondas
  - ondas sonoras
  - presión acústica
  - nivel de intensidad sonora
  - decibelios y neperios
  - efecto Doppler acústico
  - cono de Mach
  - eco móvil
prerequisites:
  - "[[ecuacion-de-ondas-y-propagacion-en-medios]]"
  - "[[movimiento-armonico-simple-y-pendulos]]"
  - "[[trabajo-energia-y-fuerzas-conservativas]]"
updated: 2026-12-30
---

# Energía, Intensidad, Sonido y Efecto Doppler

Esta nota continúa [[ecuacion-de-ondas-y-propagacion-en-medios]] (ecuación de ondas y rapidez en medios) cuantificando cuánta energía transporta una onda mecánica y cómo viaja el sonido. Une el balance energético de [[trabajo-energia-y-fuerzas-conservativas]] con la vibración local del [[movimiento-armonico-simple-y-pendulos]]. Así explica por qué el sonido se debilita al alejarse, por qué usamos decibelios y por qué cambia el tono de una sirena móvil (**efecto Doppler**). Estas bases preparan [[interferencia-batidos-y-ondas-estacionarias]].

## Intuición e Invariante

Una onda mecánica transporta energía por unidad de tiempo (**potencia**) y la reparte sobre cada metro cuadrado de su frente (**intensidad**). En el sonido, esa energía viaja como compresiones y estiramientos alternos del aire. Si emisor u oyente se mueven, cambia el ritmo al que llegan los frentes y varía el tono percibido (**efecto Doppler**).

Recuerda de [[ecuacion-de-ondas-y-propagacion-en-medios]] que el sonido es una onda longitudinal con rapidez fijada por el medio y frentes concéntricos alrededor de un foco puntual. De [[movimiento-armonico-simple-y-pendulos]], recuerda que un oscilador guarda energía proporcional al cuadrado de su amplitud y al cuadrado de su frecuencia. De [[trabajo-energia-y-fuerzas-conservativas]], recuerda que la potencia mide cuánta energía se transfiere por segundo.

Imagina escuchar una ambulancia en una avenida despejada. Si te alejas al doble de distancia, su potencia total se reparte sobre una esfera cuatro veces mayor, así que llega la cuarta parte de intensidad. El oído humano comprime ese enorme rango de intensidades en una escala logarítmica. Por eso percibes un salto fijo de seis decibelios menos, no un silencio brusco. Mientras la ambulancia se acerca, empuja cada cresta tras la anterior, acorta su separación y oyes un pitido más agudo. Al cruzarte y alejarse, las crestas se separan y el tono cae de golpe a más grave.

El invariante central en medios sin pérdidas es la **conservación de la potencia a través de cada frente de onda**: al crecer el área del frente, la intensidad cae en proporción inversa a esa área. En acústica, además, la variación de presión y el desplazamiento del aire van siempre desfasados un cuarto de ciclo (**en cuadratura**).

## Formalismo Canónico

Primero deducimos la densidad de energía, la intensidad y las dos causas de atenuación (geometría y absorción). Después relacionamos desplazamiento, densidad y presión en el sonido y definimos decibelios y neperios. Por último formulamos el efecto Doppler acústico con viento, eco y ondas de choque.

### 1. Densidad de energía, potencia e intensidad

Considera una **onda armónica** (perfil sinusoidal puro) con desplazamiento máximo $A$ (amplitud, en $\text{m}$) y pulsación $\omega = 2\pi f$ (rapidez angular del ciclo, en $\text{rad/s}$). Viaja a velocidad $v$ (en $\text{m/s}$) por un medio de densidad volumétrica $\rho_0$ (en $\text{kg/m}^3$). Cada volumen diminuto $dV$ encierra una masa $dm = \rho_0\,dV$ cuya energía oscilatoria total es proporcional a $\frac{1}{2}dm\,\omega^2 A^2$. En una onda viajera pura, la energía cinética y la energía elástica de $dV$ alcanzan máximos y ceros en los mismos puntos e instantes (**vibran en fase**). Cada una promedia $\frac{1}{4}\rho_0 A^2 \omega^2\,dV$ por periodo, dando la **densidad volumétrica media de energía** $u_E$ (en $\text{J/m}^3$, también escrita $e$):

$$
u_E = \frac{1}{2}\rho_0 A^2 \omega^2
$$

La **potencia** $P = \frac{dE}{dt}$ (en vatios, $\text{W} = \text{J/s}$) mide la energía transferida por segundo. La **intensidad** $I$ (en $\text{W/m}^2$) es la potencia media que cruza $1\text{ m}^2$ perpendicular a la propagación. En un instante $dt$, toda la energía contenida en un cilindro de base $S$ y longitud $v\,dt$ atraviesa esa área ($dE = u_E S v\,dt$):

> [!important] Intensidad de una onda armónica
> La intensidad iguala la densidad de energía multiplicada por la velocidad de propagación. Crece con el **cuadrado** de la amplitud y el **cuadrado** de la frecuencia:

$$
I = \frac{P}{S} = u_E v = \frac{1}{2}\rho_0 A^2 \omega^2 v
$$

### 2. Atenuación geométrica y absorción en el medio

La intensidad disminuye al alejarse de la fuente por dos mecanismos independientes:

1. **Atenuación geométrica (sin pérdidas de energía):** si el medio no disipa calor, la potencia total $P$ se conserva en todos los frentes. Igualando $I = \frac{P}{S_{\text{frente}}}$ con $\frac{1}{2}\rho_0 A^2 \omega^2 v$:
   - **Onda plana:** área constante $\Rightarrow$ $I = \text{cte}$ y $A = \text{cte}$.
   - **Onda cilíndrica** (altura $h$, radio $r$): $I = \frac{P}{2\pi r h} \propto \frac{1}{r} \Rightarrow A \propto \frac{1}{\sqrt{r}}$. *(En una onda circular estrictamente bidimensional se usa potencia por unidad de longitud: $I_{\text{2D}} = \frac{P}{2\pi r}$ en $\text{W/m}$.)*
   - **Onda esférica** (foco puntual isótropo a distancia $r$): $I = \frac{P}{4\pi r^2} \propto \frac{1}{r^2} \Rightarrow A \propto \frac{1}{r}$ (**ley del inverso del cuadrado**).
2. **Absorción en el medio (con disipación en calor):** el rozamiento interno roba una fracción fija de intensidad por cada metro recorrido ($dI = -\alpha I\,dx$). Al integrar desde una intensidad inicial $I_{\text{ini}}$ (y amplitud $A_{\text{ini}}$) en $x = 0$, surge la ley exponencial con **coeficiente de absorción de intensidad** $\alpha > 0$ (en $\text{m}^{-1}$):

$$
I(x) = I_{\text{ini}} e^{-\alpha x}, \qquad A(x) = A_{\text{ini}} e^{-(\alpha/2)x}
$$

Como $I \propto A^2$, la **amplitud** cae a la *mitad* de ritmo exponencial que la intensidad ($\alpha/2$). Si una onda esférica sufre además absorción, ambos factores se multiplican: $I(r) = \frac{P}{4\pi r^2}e^{-\alpha r}$.

### 3. Ondas sonoras: desplazamiento, densidad y presión acústica

El sonido es una onda mecánica longitudinal en un fluido de densidad $\rho_0$ y **módulo de compresibilidad** $B = \rho_0 v^2$ (rigidez del fluido frente a cambios de volumen, ver [[ecuacion-de-ondas-y-propagacion-en-medios]]). Escribimos la onda plana de **desplazamiento** como $\xi(x,t) = A\sin(kx - \omega t + \varphi)$ (en $\text{m}$), donde $k = \frac{2\pi}{\lambda}$ es el número de onda y $\varphi$ la fase inicial.

Toma una rebanada fina de aire entre $x$ y $x + dx$. Al desplazarse sus dos caras, su espesor varía en $d\xi = \frac{\partial \xi}{\partial x}\,dx$, luego el cambio relativo de volumen es $\frac{\Delta V}{V} = \frac{\partial \xi}{\partial x}$. La masa de esa rebanada no cambia ($\frac{\Delta \rho}{\rho_0} = -\frac{\Delta V}{V}$). Además, por definición de $B$, la **sobrepresión acústica** $p$ (desvío respecto a la presión atmosférica $P_{\text{atm}}$) vale $p = -B\frac{\Delta V}{V}$. Así surgen las tres caras del sonido:

$$
\xi(x,t) = A\sin(kx - \omega t + \varphi)
$$

$$
\Delta\rho(x,t) = -\rho_0\frac{\partial \xi}{\partial x} = -\rho_0 k A \cos(kx - \omega t + \varphi)
$$

$$
p(x,t) = -B\frac{\partial \xi}{\partial x} = -\rho_0 v^2 \frac{\partial \xi}{\partial x} = -p_{\max}\cos(kx - \omega t + \varphi), \qquad p_{\max} = BkA = \rho_0 v \omega A
$$

Aquí $\Delta\rho$ se mide en $\text{kg/m}^3$ y $p$ en pascales ($\text{Pa} = \text{N/m}^2$). Nota el signo menos: donde $\xi = 0$ con pendiente negativa ($\xi > 0$ a la izquierda y $\xi < 0$ a la derecha), el aire converge hacia ese punto y la presión es máxima (**compresión**). Por eso **$\Delta\rho$ y $p$ van en fase entre sí, pero en cuadratura ($\frac{\pi}{2}\text{ rad}$ o $90^\circ$) respecto a $\xi$**.

Definimos la **impedancia acústica característica** $Z = \rho_0 v$ (en $\text{Pa}\cdot\text{s/m}$ o rayls; en aire a $20\,^\circ\text{C}$, $Z \approx 413\text{ Pa}\cdot\text{s/m}$). Mide cuánta sobrepresión hace falta para mover el fluido a una velocidad de vibración dada. Llamamos $p_{\text{ef}} = \frac{p_{\max}}{\sqrt{2}}$ al **valor eficaz** (o $\text{rms}$, *root mean square*, raíz cuadrática media) de la sobrepresión sinusoidal. Sustituyendo $A = \frac{p_{\max}}{Z\omega}$ en $I = \frac{1}{2}\rho_0 A^2 \omega^2 v$ obtenemos:

$$
I = \frac{p_{\max}^2}{2\rho_0 v} = \frac{p_{\text{ef}}^2}{Z}
$$

### 4. Nivel de intensidad sonora: decibelios y neperios

El oído humano percibe frecuencias entre $\approx 20\text{ Hz}$ y $20\text{ kHz}$ a lo largo de doce órdenes de magnitud en intensidad. Abarca desde el **umbral de audición** estándar $I_0 = 10^{-12}\text{ W/m}^2$ (presión eficaz umbral $p_0 = 2 \times 10^{-5}\text{ Pa}$ a $1\text{ kHz}$) hasta el **umbral del dolor** ($\sim 1\text{ W/m}^2$). Como la sensación auditiva responde de forma casi logarítmica, definimos el **nivel de intensidad sonora** $\beta$ (o $L$, $NI$) en **decibelios** ($\text{dB}$) y en **neperios** ($\text{Np}$):

> [!note] Escalas logarítmicas de sonido ($\text{dB}$ y $\text{Np}$)
> Dado que $I \propto p_{\text{ef}}^2$, el exponente $2$ sale fuera del logaritmo y duplica el factor delante de la presión:

$$
\beta = 10\log_{10}\left(\frac{I}{I_0}\right) = 20\log_{10}\left(\frac{p_{\text{ef}}}{p_0}\right)\;(\text{dB}), \qquad L_{\text{Np}} = \frac{1}{2}\ln\left(\frac{I}{I_0}\right) = \ln\left(\frac{p_{\text{ef}}}{p_0}\right)\;(\text{Np})
$$

La conversión exacta es $1\text{ Np} = \frac{20}{\ln 10}\text{ dB} \approx 8{,}686\text{ dB}$. Tres reglas mentales evitan errores:
- **Multiplicar $I$ por $2$** (dos **fuentes incoherentes** iguales, es decir, independientes y sin relación fija de fase cuyas intensidades se suman) suma $+3{,}01\text{ dB}$.
- **Multiplicar $I$ por $10$** suma $+10\text{ dB}$.
- **Duplicar la distancia** a un foco puntual esférico divide $I$ por $4$ y resta $-6{,}02\text{ dB}$.

### 5. Efecto Doppler acústico, viento, eco y cono de Mach

A diferencia de la luz en el vacío, el sonido viaja a rapidez $v_s$ respecto al **medio material** (el aire). Llamamos $f_0$ a la frecuencia emitida (periodo $T_0 = 1/f_0$) y $f_O$ a la frecuencia recibida por el observador. El movimiento del foco y el del observador actúan por vías distintas y **no son simétricos**:

- **Foco móvil ($v_F$):** entre cresta y cresta el foco recorre $v_F T_0$. Si se acerca al observador, comprime la longitud de onda en el aire hasta $\lambda' = \frac{v_s - v_F}{f_0}$. Si se aleja, la estira hasta $\frac{v_s + v_F}{f_0}$.
- **Observador móvil ($v_O$):** no modifica $\lambda'$ en el aire, pero cruza los frentes con rapidez relativa $v_{\text{rel}} = v_s + v_O$ al acercarse o $v_s - v_O$ al alejarse.

Al combinar $f_O = \frac{v_{\text{rel}}}{\lambda'}$ fijamos una sola convención clara. Colocamos el eje $+x$ siempre **desde el foco $F$ hacia el observador $O$**. Las velocidades $v_F$ y $v_O$ son las componentes con signo proyectadas sobre esa recta:

> [!important] Ecuación general del efecto Doppler acústico
> Con el eje positivo dirigido de $F$ hacia $O$ (foco a la izquierda, observador a la derecha), moverse hacia la derecha lleva signo positivo y hacia la izquierda signo negativo:

$$
f_O = f_0 \frac{v_s - v_O}{v_s - v_F}
$$

Con módulos no negativos $|v_O|, |v_F|$ sobre la recta $F\text{--}O$ equivale a $f_O = f_0\frac{v_s \pm |v_O|}{v_s \mp |v_F|}$. **Acercarse** siempre sube la frecuencia ($+$ arriba, $-$ abajo); **alejarse** siempre la baja ($-$ arriba, $+$ abajo).

![[assets/energia-intensidad-sonido-y-efecto-doppler-acustica-doppler.svg]]

Tres extensiones clave del Doppler acústico:
1. **Viento:** si sopla viento con componente $v_w$ en dirección de $F$ hacia $O$, arrastra el aire. La velocidad efectiva del sonido respecto al suelo pasa a $v_{\text{ef}} = v_s + v_w$ ($+$ a favor, $-$ en contra). Si $F$ y $O$ están quietos ($v_F = v_O = 0$), $v_{\text{ef}}$ se cancela en el cociente y **el viento no cambia la frecuencia** ($f_O = f_0$).
2. **Eco y superficies reflectoras (doble Doppler):** aplica la fórmula **dos veces**. Primero la pared actúa como observador recibiendo $f_{\text{pared}}$; después reemite como foco a frecuencia $f_{\text{pared}}$ hacia el oyente final.
3. **Onda de choque (cono de Mach):** si el foco supera la rapidez del sonido ($v_F > v_s$, **número de Mach** $M = \frac{v_F}{v_s} > 1$), rebasa sus propios frentes esféricos. Los frentes se apilan formando un cono de presión intensa de semiángulo $\theta_M$:

$$
\sin\theta_M = \frac{v_s}{v_F} = \frac{1}{M}
$$

**Ejemplo resuelto (intensidad acústica y doble Doppler):**
1. *Sirena en reposo:* un altavoz puntual isótropo emite $P = 0{,}40\pi\text{ W} \approx 1{,}26\text{ W}$ a $f_0 = 1\,000\text{ Hz}$ ($\omega = 2\,000\pi \approx 6\,283\text{ rad/s}$) en aire ($\rho_0 = 1{,}21\text{ kg/m}^3$, $v_s = 340\text{ m/s}$, $Z = 411{,}4\text{ Pa}\cdot\text{s/m}$). A $r_1 = 10\text{ m}$ sin absorción:

$$
I_1 = \frac{0{,}40\pi}{4\pi (10)^2} = 1{,}0 \times 10^{-3}\text{ W/m}^2, \qquad \beta_1 = 10\log_{10}\left(\frac{10^{-3}}{10^{-12}}\right) = 90\text{ dB}
$$

En neperios vale $L_{\text{Np}} = \frac{1}{2}\ln(10^9) \approx 10{,}36\text{ Np}$. La sobrepresión máxima y la amplitud de desplazamiento del aire resultan:

$$
p_{\max} = \sqrt{2 Z I_1} = \sqrt{2 \cdot 411{,}4 \cdot 10^{-3}} \approx 0{,}907\text{ Pa}, \qquad A = \frac{p_{\max}}{Z\omega} \approx 3{,}51 \times 10^{-7}\text{ m}
$$

A $r_2 = 20\text{ m}$, la intensidad baja a la cuarta parte ($2{,}5 \times 10^{-4}\text{ W/m}^2$) y el nivel cae $6{,}02\text{ dB}$ hasta $\beta_2 \approx 84{,}0\text{ dB}$.

2. *Ambulancia y eco en un muro:* una ambulancia con sirena de $f_0 = 680\text{ Hz}$ avanza a $v_F = 20\text{ m/s}$ ($v_s = 340\text{ m/s}$) hacia un peatón inmóvil ($v_O = 0$) delante de un muro fijo.
   - *Antes de cruzar al peatón* ($v_F = +20\text{ m/s}$ hacia $O$): $f_{\text{acerca}} = 680\cdot\frac{340}{340 - 20} = 722{,}5\text{ Hz}$ (más agudo).
   - *Después de cruzarlo* ($v_F = -20\text{ m/s}$): $f_{\text{aleja}} = 680\cdot\frac{340}{340 + 20} \approx 642{,}2\text{ Hz}$ (más grave).
   - *Eco recibido por el conductor:* el muro recibe $f_{\text{muro}} = 722{,}5\text{ Hz}$ y lo refleja como foco quieto hacia el conductor, que se acerca a $20\text{ m/s}$: $f_{\text{eco}} = 722{,}5\cdot\frac{340 + 20}{340} = 765{,}0\text{ Hz}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes en acústica y efecto Doppler
> - **Sumar decibelios directamente:** dos altavoces independientes (incoherentes) de $70\text{ dB}$ cada uno **no** producen $140\text{ dB}$. Se suman sus *intensidades* ($I_T = 2I_1$), dando $70 + 10\log_{10}(2) \approx 73{,}0\text{ dB}$.
> - **Confundir el factor $2$ en absorción:** si la intensidad decae como $e^{-\alpha x}$, la **amplitud** decae como $e^{-(\alpha/2)x}$. Comprueba siempre si el coeficiente dado refiere a intensidad o a amplitud.
> - **Creer que el sonido solo depende de $|v_F - v_O|$:** acercarse el foco a $50\text{ m/s}$ da $\frac{340}{290} \approx 1{,}172 f_0$, pero acercarse el observador a $50\text{ m/s}$ da $\frac{390}{340} \approx 1{,}147 f_0$. Solo coinciden aproximadamente cuando $v_F$ y $v_O$ son mucho menores que $v_s$.
> - **Olvidar proyectar las velocidades sobre la recta foco–observador:** si una fuente pasa de lado, solo cuenta la componente radial $v_F\cos\theta$. El corrimiento Doppler se anula ($f_O = f_0$) para el frente **emitido** justo cuando $\theta = 90^\circ$ (que llega al oyente instantes después por la rapidez finita $v_s$).
> - **Olvidar el doble paso en un eco móvil:** un objeto móvil que refleja sonido cambia la frecuencia al recibirlo y vuelve a cambiarla al reemitirlo.
> - **Usar $p_{\max}$ en lugar de $p_{\text{ef}}$ con $p_0 = 2 \times 10^{-5}\text{ Pa}$:** la referencia estándar $p_0$ es un valor **eficaz** ($\text{rms}$). Usar $p_{\max}$ añade un error sistemático de $+3{,}01\text{ dB}$.

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** denota la densidad de energía con $e = \frac{I}{v}$, el nivel sonoro con $NI$ o $\beta$, y el coeficiente de absorción de intensidad con $\beta$ o $\gamma$ (aquí usamos $\alpha$ para evitar choques con $\text{dB}$ e índice adiabático). En Doppler suele situarse el foco a la izquierda del observador para aplicar siempre $f = f_0\frac{v_s - v_O}{v_s - v_F}$.
- **Sistemas Audiovisuales y Acústica:** la impedancia acústica $Z = \rho_0 v$ fija cuánta energía sonora se refleja al cambiar de medio (p. ej., del aire a una pared o de un transductor al tejido biológico). El nivel de presión sonora se llama **SPL** (*Sound Pressure Level*). Además, se pondera con curvas como $\text{dB(A)}$ para imitar la sensibilidad real del oído humano según la frecuencia.
- **Comunicaciones y Radar:** en ondas electromagnéticas en el vacío no existe medio material y rige el **Doppler relativista** (simétrico entre emisor y receptor). Cuando la velocidad radial $v_r$ del blanco es mucho menor que la rapidez de la luz $c$, el eco de radar usa $\Delta f \approx \frac{2v_r}{c}f_0$, base de radares de tráfico y meteorológicos.

## Conceptos Relacionados

- [[ecuacion-de-ondas-y-propagacion-en-medios]] — Establece la ecuación de ondas, las velocidades $v$ por medio y la geometría de frentes planos, cilíndricos y esféricos usada aquí.
- [[movimiento-armonico-simple-y-pendulos]] — Justifica la energía proporcional a $A^2\omega^2$ de cada elemento de volumen que vibra al paso de la onda.
- [[trabajo-energia-y-fuerzas-conservativas]] — Aporta las nociones de energía y potencia que se extienden a densidad de energía $u_E$ e intensidad $I$.
- [[interferencia-batidos-y-ondas-estacionarias]] — Usa la proporcionalidad $I \propto A^2$ y la cuadratura presión–desplazamiento para calcular interferencias sonoras, batidos con ecos Doppler y modos de tubos acústicos.
- [[map-fisica-fg2]] — Desarrolla la acústica, la energía ondulatoria y el efecto Doppler dentro del bloque de ondas de Física General 2.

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
  - interferencia de ondas
  - coherencia ondulatoria
  - batidos acústicos
  - pulsaciones acústicas
  - ondas estacionarias
  - nodos y vientres
  - modos normales
  - armónicos en cuerdas
  - tubos sonoros
prerequisites:
  - "[[ecuacion-de-ondas-y-propagacion-en-medios]]"
  - "[[superposicion-de-oscilaciones-y-figuras-de-lissajous]]"
  - "[[energia-intensidad-sonido-y-efecto-doppler]]"
updated: 2026-12-30
---

# Interferencia, Batidos y Ondas Estacionarias

Esta nota cierra el bloque de ondas y acústica de Física General 2. Lleva el principio de superposición de [[superposicion-de-oscilaciones-y-figuras-de-lissajous]] (suma de vibraciones en un punto) a las ondas viajeras de [[ecuacion-de-ondas-y-propagacion-en-medios]] y a su intensidad de [[energia-intensidad-sonido-y-efecto-doppler]]. Al cruzarse varias ondas en el espacio nacen patrones fijos (**interferencia**), latidos de volumen (**batidos**) o vibraciones atrapadas entre fronteras (**ondas estacionarias**). Estos modos discretos explican los instrumentos musicales, la acústica de salas y las agrupaciones de antenas.

## Intuición e Invariante

Cuando dos ondas coinciden en un punto del medio, sus desplazamientos se suman instante a instante sin destruirse mutuamente. Si comparten frecuencia y mantienen un desfase fijo (**coherencia**), dibujan zonas permanentes de refuerzo y cancelación (**interferencia**). Si además viajan en sentidos opuestos, forman una **onda estacionaria** con puntos siempre inmóviles (**nodos**) y frecuencias propias discretas (**armónicos**).

Recuerda de [[ecuacion-de-ondas-y-propagacion-en-medios]] que la ecuación de ondas es lineal: sumar dos soluciones produce otra solución válida. De [[superposicion-de-oscilaciones-y-figuras-de-lissajous]], recuerda que dos vibraciones de igual frecuencia se suman como flechas giratorias (**fasores**), y dos de frecuencias cercanas producen pulsaciones lentas. De [[energia-intensidad-sonido-y-efecto-doppler]], recuerda que la intensidad crece con el cuadrado de la amplitud y que en el sonido presión y desplazamiento van desfasados un cuarto de ciclo (**en cuadratura**).

Imagina dos altavoces idénticos emitiendo el mismo pitido puro en una sala abierta. En los puntos equidistantes, las crestas llegan a la vez y el sonido se oye mucho más fuerte. Si te acercas media **longitud de onda** (mitad de la distancia entre dos crestas seguidas) hacia uno, la cresta de un altavoz choca con el valle del otro y el sonido casi desaparece. Ahora fija una cuerda de guitarra en dos extremos y agítala: las ondas rebotan y se cruzan en ambos sentidos. Solo sobreviven los ritmos exactos donde cabe un número entero de medias ondas; esos son los tonos puros de la cuerda.

El invariante central es doble. En **interferencia coherente**, la energía total **se conserva pero se redistribuye**: lo que desaparece en los mínimos se concentra en los máximos (donde dos fuentes iguales dan cuatro veces la intensidad de una, no el doble). En una **onda estacionaria**, la forma no avanza sino que vibra en su sitio y **no hay transporte neto de energía**.

## Formalismo Canónico

Primero deducimos la interferencia de dos fuentes coherentes y su intensidad resultante. Después conectamos las frecuencias cercanas con los batidos acústicos. Cerramos obteniendo las ondas estacionarias y los modos normales en cuerdas tensas y tubos sonoros.

### 1. Principio de superposición, coherencia e interferencia

En un medio elástico lineal, la perturbación total $\xi_T(\vec{r},t)$ en la posición $\vec{r}$ e instante $t$ suma las perturbaciones de cada onda: $\xi_T = \xi_1 + \xi_2$. Dos fuentes son **coherentes** si emiten a la **misma frecuencia** (igual pulsación $\omega = 2\pi f$) y mantienen fijo su **desfase inicial** ($\Delta\varphi_0 = \varphi_2 - \varphi_1 = \text{cte}$).

Considera dos fuentes puntuales coherentes $F_1$ y $F_2$ que envían ondas armónicas de amplitudes $A_1, A_2$, longitud de onda $\lambda$ (número de onda $k = \frac{2\pi}{\lambda}$) y fases iniciales $\varphi_1, \varphi_2$ hasta un punto $P$, situado a distancias $r_1$ y $r_2$:

$$
\xi_1(P,t) = A_1\sin(\omega t - kr_1 + \varphi_1), \qquad \xi_2(P,t) = A_2\sin(\omega t - kr_2 + \varphi_2)
$$

En el punto fijo $P$, ambas ondas producen vibraciones sinusoidales puras (movimientos armónicos simples) de igual pulsación $\omega$. La diferencia de fase total $\delta$ entre sus argumentos vale:

$$
\delta = (\omega t - kr_1 + \varphi_1) - (\omega t - kr_2 + \varphi_2) = k(r_2 - r_1) + (\varphi_1 - \varphi_2) = \frac{2\pi}{\lambda}(r_2 - r_1) + (\varphi_1 - \varphi_2)
$$

*(Si una onda sufre una reflexión con inversión de fase contra una pared rígida, añade $+\pi\text{ rad}$ a $\delta$.)*

Por suma de fasores ([[superposicion-de-oscilaciones-y-figuras-de-lissajous]]), la amplitud resultante es $A_T = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\delta}$. Como la intensidad es proporcional al cuadrado de la amplitud ($I \propto A^2$, ver [[energia-intensidad-sonido-y-efecto-doppler]]), elevamos al cuadrado y obtenemos la ley de interferencia:

> [!important] Intensidad de la interferencia de dos fuentes coherentes
> El término $2\sqrt{I_1 I_2}\cos\delta$ (**término de interferencia**) oscila entre positivo y negativo redistribuyendo la potencia en el espacio:

$$
I_T = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\delta
$$

- **Interferencia constructiva (máximos o vientres):** ocurre cuando $\cos\delta = +1$, es decir $\delta = 2n\pi$ ($n = 0, \pm 1, \pm 2, \dots$). Resulta $A_T = A_1 + A_2$ e $I_{\max} = (\sqrt{I_1} + \sqrt{I_2})^2$. Si $\varphi_1 = \varphi_2$, equivale a $|r_2 - r_1| = n\lambda$.
- **Interferencia destructiva (mínimos o nodos):** ocurre cuando $\cos\delta = -1$, es decir $\delta = (2n + 1)\pi$. Resulta $A_T = |A_1 - A_2|$ e $I_{\min} = (\sqrt{I_1} - \sqrt{I_2})^2$. Si $\varphi_1 = \varphi_2$, equivale a $|r_2 - r_1| = (2n + 1)\frac{\lambda}{2}$.
- **Fuentes incoherentes:** si el desfase varía al azar muy deprisa, su **promedio temporal** (denotado con corchetes $\langle \cdot \rangle$) se anula: $\langle \cos\delta \rangle = 0$. Entonces las intensidades solo se suman: $I_T = I_1 + I_2$.
- **Fuentes coherentes iguales ($I_1 = I_2 = I_0$):** con $1 + \cos\delta = 2\cos^2(\delta/2)$ resulta $I_T = 2I_0(1 + \cos\delta) = 4I_0\cos^2\left(\frac{\delta}{2}\right)$. En máximos alcanza $4I_0$ y en mínimos cae a $0$; su promedio espacial vale $2I_0$, conservando la energía total. Para $N$ fuentes coherentes iguales en fase, $A_T = N A_1$ e $I_T = N^2 I_1$.

En un plano, todos los puntos con diferencia constante de distancias $|r_2 - r_1| = \text{cte}$ respecto a $F_1$ y $F_2$ dibujan **hipérbolas** (hiperboloides en tres dimensiones).

### 2. Batidos acústicos (frecuencias cercanas)

Si dos fuentes emiten frecuencias distintas $f_1 \neq f_2$ (pulsaciones $\omega_1 \neq \omega_2$), el desfase en un punto fijo $P$ gira con el tiempo:

$$
\delta(t) = (\omega_2 - \omega_1)t - (k_2 r_2 - k_1 r_1) + (\varphi_2 - \varphi_1)
$$

Como dedujimos en [[superposicion-de-oscilaciones-y-figuras-de-lissajous]], cuando $f_1$ y $f_2$ están próximas, el oído escucha un tono medio $\bar{f} = \frac{f_1 + f_2}{2}$. Su envolvente lenta oscila a la semidiferencia $\frac{|f_2 - f_1|}{2}$, pero pasa por dos máximos de amplitud (sin signo) en cada ciclo completo. Por eso el volumen pulsa al doble de ese ritmo, con **frecuencia de pulsación o batido**:

$$
f_{\text{bat}} = |f_2 - f_1|
$$

Los músicos afinan instrumentos reduciendo estos batidos hasta que $f_{\text{bat}} \to 0$. También aparecen cuando el tono directo de un foco móvil se mezcla con su eco reflejado (desplazado por efecto Doppler en [[energia-intensidad-sonido-y-efecto-doppler]]).

### 3. Ondas estacionarias por ondas contrapropagantes

Una **onda estacionaria** surge al superponer dos ondas armónicas de igual amplitud $A$, pulsación $\omega$ y número de onda $k$ que viajan en sentidos opuestos (p. ej., onda incidente y reflejada). Aplicando $\sin u + \sin v = 2\sin\left(\frac{u+v}{2}\right)\cos\left(\frac{u-v}{2}\right)$ distinguimos dos casos según la condición en $x = 0$:

1. **Caso A — Vientre en $x = 0$ (sin desfase entre incidente y reflejada):** sumamos $\xi_1 = A\sin(\omega t - kx)$ y $\xi_2 = A\sin(\omega t + kx)$:

$$
\xi_T(x,t) = \big(2A\cos(kx)\big)\sin(\omega t)
$$

2. **Caso B — Nodo en $x = 0$ (desfase $\pi$ por reflexión en extremo fijo):** sumamos $\xi_1 = A\sin(kx - \omega t)$ y $\xi_2 = A\sin(kx + \omega t)$ (equivalente a $\xi_1 = A\sin(\omega t - kx + \pi)$ y $\xi_2 = A\sin(\omega t + kx)$):

$$
\xi_T(x,t) = \big(2A\sin(kx)\big)\cos(\omega t)
$$

A diferencia de una onda viajera (con $kx \mp \omega t$ dentro del mismo seno), espacio y tiempo quedan **factorizados**. Cada punto $x$ vibra con su propia amplitud fija $A_{\text{loc}}(x) = |2A\sin(kx)|$ (o $|2A\cos(kx)|$). Todos los puntos de un mismo **lazo** (tramo entre dos nodos consecutivos) oscilan exactamente en fase entre sí. Al mismo tiempo, oscilan en **oposición de fase** (mientras un lazo sube, el vecino baja) respecto al lazo contiguo.

> [!note] Nodos, vientres y distancias invariantes
> - **Nodos ($N$):** puntos siempre en reposo ($A_{\text{loc}} = 0$). En el caso B ocurren en $kx = n\pi \Rightarrow x = n\frac{\lambda}{2}$; en el caso A en $x = (2n+1)\frac{\lambda}{4}$ ($n = 0, 1, 2, \dots$).
> - **Vientres o antinodos ($V$):** puntos de amplitud máxima ($A_{\text{loc}} = 2A$). En el caso B ocurren en $x = (2n+1)\frac{\lambda}{4}$; en el caso A en $x = n\frac{\lambda}{2}$.
> - **Regla geométrica universal:** entre dos nodos consecutivos hay $\frac{\lambda}{2}$, entre dos vientres consecutivos hay $\frac{\lambda}{2}$, y entre un nodo y el vientre contiguo hay $\frac{\lambda}{4}$.

### 4. Modos normales en cuerdas tensas y tubos sonoros

Al encerrar la onda en una longitud finita $L$, los extremos imponen nodos o vientres. Solo encajan ciertas longitudes de onda $\lambda_n$ y frecuencias discretas $f_n = \frac{v}{\lambda_n}$ (**modos normales**, **frecuencias de resonancia** o **armónicos**). La más baja ($n = 1$) es la **frecuencia fundamental** o primer armónico.

Recuerda de [[ecuacion-de-ondas-y-propagacion-en-medios]] que en una cuerda tensa la rapidez vale $v = \sqrt{T/\mu}$ (tensión $T$ en $\text{N}$, densidad lineal $\mu$ en $\text{kg/m}$), mientras en un tubo lleno de aire vale la rapidez del sonido $v_s$. En una pared cerrada, el aire no puede moverse (**nodo de desplazamiento**). Por la cuadratura presión–desplazamiento de [[energia-intensidad-sonido-y-efecto-doppler]], ese extremo cerrado es un **vientre de presión**. En un extremo abierto ocurre al revés: el aire vibra libremente a presión atmosférica constante (**vientre de desplazamiento** y **nodo de presión**).

| Sistema resonante de longitud $L$ | Condiciones en $x = 0$ y $x = L$ (desplazamiento) | Longitudes de onda permitidas | Frecuencias propias | Armónicos presentes |
| :--- | :--- | :--- | :--- | :--- |
| **Cuerda fija–fija** ($v = \sqrt{T/\mu}$) | Nodo – Nodo | $\lambda_n = \frac{2L}{n}$ | $f_n = n\frac{v}{2L} = n f_1$ | Todos ($n = 1, 2, 3, \dots$) |
| **Tubo abierto–abierto** / cuerda libre–libre | Vientre – Vientre *(N–N en presión)* | $\lambda_n = \frac{2L}{n}$ | $f_n = n\frac{v_s}{2L} = n f_1$ | Todos ($n = 1, 2, 3, \dots$) |
| **Tubo cerrado–abierto** / cuerda fija–libre | Nodo – Vientre *(V–N en presión)* | $\lambda_m = \frac{4L}{m}$ | $f_m = m\frac{v_s}{4L} = m f_1$ | Solo impares ($m = 1, 3, 5, \dots$) |

![[assets/interferencia-batidos-y-ondas-estacionarias-modos-interferencia.svg]]

En instrumentos de cuerda hay un detalle vital. La cuerda vibra con su velocidad propia $v = \sqrt{T/\mu}$ y longitud de onda $\lambda_n = \frac{2L}{n}$. La caja de resonancia transmite al aire esa **misma frecuencia $f_n$**. Sin embargo, en el aire el sonido viaja a $v_s \approx 340\text{ m/s}$, por lo que cambia su longitud de onda a $\lambda_{\text{aire}} = \frac{v_s}{f_n} \neq \lambda_n$.

**Ejemplo resuelto (interferencia sonora y modos normales):**
1. *Interferencia de dos altavoces:* dos altavoces coherentes en fase ($\varphi_1 = \varphi_2$) emiten $f = 680\text{ Hz}$ en aire ($v_s = 340\text{ m/s}$), con $\lambda = \frac{340}{680} = 0{,}50\text{ m}$ y $k = 4\pi\text{ rad/m}$. Cada uno aporta por separado $I_0 = 1{,}0 \times 10^{-5}\text{ W/m}^2$ en el punto $P$ ($r_1 = 3{,}00\text{ m}$, $r_2 = 3{,}25\text{ m}$). Como $\Delta r = 0{,}25\text{ m} = \frac{\lambda}{2}$, el desfase vale $\delta = k\Delta r = \pi\text{ rad}$:

$$
I_T(P) = I_0 + I_0 + 2I_0\cos\pi = 0\text{ W/m}^2 \quad \text{(interferencia destructiva total)}
$$

En otro punto $Q$ donde ambos altavoces siguen aportando $I_0$ cada uno pero con $\Delta r = 0{,}50\text{ m} = \lambda$ ($\delta = 2\pi$), hay interferencia constructiva: $I_T(Q) = 4I_0 = 4{,}0 \times 10^{-5}\text{ W/m}^2$ ($+6\text{ dB}$ sobre un solo altavoz).

2. *Cuerda tensa frente a tubo cerrado–abierto:* una cuerda fija en ambos extremos mide $L = 0{,}60\text{ m}$ y propaga ondas a $v = 240\text{ m/s}$. Su fundamental ($n = 1$) tiene $\lambda_1 = 2L = 1{,}20\text{ m}$ y $f_1 = \frac{240}{1{,}20} = 200\text{ Hz}$. Su tercer armónico ($n = 3$) tiene $\lambda_3 = \frac{2L}{3} = 0{,}40\text{ m}$ ($4$ nodos, $3$ vientres y separación nodo–nodo de $0{,}20\text{ m}$) y $f_3 = 3f_1 = 600\text{ Hz}$. El sonido radiado al aire conserva $f_3 = 600\text{ Hz}$, con $\lambda_{\text{aire}} = \frac{340}{600} \approx 0{,}567\text{ m}$. En cambio, un tubo cerrado–abierto de igual longitud $L = 0{,}60\text{ m}$ lleno de aire solo admite armónicos impares. Su fundamental vale $f_{1,\text{tubo}} = \frac{340}{4(0{,}60)} \approx 141{,}7\text{ Hz}$ y el siguiente modo permitido es $f_3 = 3f_{1,\text{tubo}} = 425\text{ Hz}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en interferencia y ondas estacionarias
> - **Confundir la distancia entre nodos con $\lambda$:** entre dos nodos consecutivos (o dos vientres consecutivos) hay **media longitud de onda** ($\frac{\lambda}{2}$), nunca una completa. Un error de factor $2$ arruina el cálculo de $v = \lambda f$.
> - **Olvidar que en un tubo cerrado–abierto faltan los armónicos pares:** el segundo modo permitido (**primer sobretono**, primer modo por encima de la fundamental) corresponde a $m = 3$ ($f_3 = 3f_1$), nunca a $2f_1$.
> - **Intercambiar nodos de desplazamiento y nodos de presión en tubos:** la pared cerrada es nodo de desplazamiento y **vientre de presión**; el extremo abierto es vientre de desplazamiento y **nodo de presión**. Las frecuencias $f_n$ no cambian, pero los dibujos se invierten.
> - **Igualar la longitud de onda en la cuerda con la del aire:** cuerda y sonido comparten **frecuencia $f_n$**, pero tienen distintas velocidades ($v \neq v_s$) y distintas longitudes de onda ($\lambda_{\text{cuerda}} \neq \lambda_{\text{aire}}$).
> - **Aplicar $I_T = 4I_0\cos^2(\delta/2)$ a fuentes incoherentes o desiguales:** dos fuentes independientes (como dos voces) no son coherentes y suman $I_T = I_1 + I_2$. Si $r_1$ y $r_2$ difieren mucho, $I_1 \neq I_2$ por atenuación $1/r^2$ y el mínimo no llega a cero.
> - **Olvidar la corrección de extremo en tubos reales:** en la práctica, el vientre de desplazamiento se forma ligeramente fuera del extremo abierto (unos $0{,}6 R_{\text{tubo}}$, siendo $R_{\text{tubo}}$ el radio del tubo). Esto alarga levemente la longitud acústica efectiva.

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** estudia las ondas estacionarias distinguiendo los esquemas con vientre ($\cos(kx)$) o nodo ($\sin(kx)$) en $x = 0$, e incluye la práctica de laboratorio en cuerdas (experimento de Melde) para verificar $f_n = \frac{n}{2L}\sqrt{T/\mu}$. En interferencia de dos focos suele escribirse $\delta = \delta_0 + k|r_2 - r_1|$ (sumando $\pi$ si hay reflexión rígida). Esta forma equivale exactamente a $k(r_2 - r_1) + (\varphi_1 - \varphi_2)$ cuando $\delta_0 \in \{0, \pi\}$ o cuando $r_2 \ge r_1$; para otros desfases iniciales, el valor absoluto invierte el signo relativo si $r_2 < r_1$.
- **Señales, Acústica y Música:** cualquier vibración compleja de una cuerda o columna de aire se descompone como suma ponderada de sus modos normales $f_n$, enlazando físicamente con las series de Fourier de [[autofunciones-sli-y-series-de-fourier]]. El peso relativo de cada armónico define el **timbre** (un clarinete, tubo cerrado–abierto con solo impares, suena distinto a una flauta abierta–abierta).
- **Antenas y Líneas de Transmisión:** las agrupaciones de antenas (*arrays*) aplican $I_T \propto N^2$ e interferencia constructiva para enfocar haces directivos. En cables coaxiales o guías de ondas, un cambio brusco de resistencia característica (**desadaptación de impedancias**) genera ondas reflejadas y estacionarias medidas por la razón de onda estacionaria (**ROE** o **VSWR**, *Voltage Standing Wave Ratio*).

## Conceptos Relacionados

- [[ecuacion-de-ondas-y-propagacion-en-medios]] — Proporciona la ecuación lineal de d'Alembert, las ondas viajeras armónicas y la velocidad $v = \sqrt{T/\mu}$ en cuerdas.
- [[superposicion-de-oscilaciones-y-figuras-de-lissajous]] — Aporta el álgebra de fasores para sumar dos senoidales en un punto fijo y la teoría de batidos con frecuencias próximas.
- [[energia-intensidad-sonido-y-efecto-doppler]] — Fundamenta la relación $I \propto A^2$, la cuadratura presión–desplazamiento en tubos acústicos y los ecos Doppler que generan batidos.
- [[oscilaciones-amortiguadas-forzadas-y-resonancia]] — Conecta los modos normales discretos $f_n$ de cuerdas y tubos con el concepto de frecuencias de resonancia de un sistema continuo.
- [[autofunciones-sli-y-series-de-fourier]] — Extiende la suma de armónicos $f_n = n f_1$ hacia la descomposición espectral general de señales periódicas.
- [[map-fisica-fg2]] — Cierra el bloque de ondas mecánicas y acústica en Física General 2 antes de pasar a la óptica geométrica.

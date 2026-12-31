---
area: fisica
subarea: oscilaciones-y-ondas
secondary_areas:
  - matematicas
  - comunicaciones-y-transmision
sources:
  - fisica-fg2
status: seed
aliases:
  - ecuación de ondas
  - ecuación de d'Alembert
  - ondas mecánicas
  - ondas viajeras armónicas
  - ondas transversales y longitudinales
  - número de onda
  - vector de onda
  - velocidad de propagación
  - velocidad de vibración
  - frentes de onda
  - velocidad del sonido
prerequisites:
  - "[[movimiento-armonico-simple-y-pendulos]]"
  - "[[derivabilidad-recta-tangente-y-reglas]]"
  - "[[calor-primer-principio-y-procesos-termodinamicos]]"
updated: 2026-12-30
---

# Ecuación de Ondas y Propagación en Medios

Esta nota abre el bloque de ondas y acústica de Física General 2. Hasta ahora, el [[movimiento-armonico-simple-y-pendulos]] describía un solo cuerpo vibrando en el tiempo. Al acoplar partículas vecinas en una cuerda, un sólido o el aire, esa vibración local se contagia punto a punto. Así nace una **onda mecánica** que viaja por el espacio. Dominar su ecuación y cómo el medio fija su rapidez prepara [[energia-intensidad-sonido-y-efecto-doppler]] e [[interferencia-batidos-y-ondas-estacionarias]].

## Intuición e Invariante

Una onda mecánica es una perturbación que viaja por un medio elástico transportando energía sin arrastrar materia de forma neta. Cada partícula vibra alrededor de su sitio fijo y empuja a la vecina, mientras el patrón completo avanza con una rapidez propia del medio.

Recuerda de [[movimiento-armonico-simple-y-pendulos]] que un oscilador ideal repite su movimiento con amplitud y frecuencia constantes. De [[derivabilidad-recta-tangente-y-reglas]], recuerda que la derivada mide la rapidez instantánea de cambio respecto a una variable. Además, [[calor-primer-principio-y-procesos-termodinamicos]] mostró que comprimir un gas muy deprisa apenas intercambia calor (proceso adiabático).

Piensa en la «ola» de un estadio de fútbol o en una hoja flotando sobre un estanque tras lanzar una piedra. Cada espectador solo se levanta y se sienta en su butaca; la hoja sube y baja casi en el mismo punto. Ninguno recorre el estadio ni cruza el estanque. Lo que viaja a gran velocidad es el *estado de movimiento* y su energía. Si tensas más una cuerda de guitarra, cada tirón llega antes al extremo, pero la cuerda sigue anclada en sus clavijas.

El invariante central separa dos papeles físicos distintos. La **fuente** fija la frecuencia de la onda, que permanece intacta aunque la onda cruce de un medio a otro. El **medio material** fija la velocidad de propagación mediante un cociente entre su rigidez elástica y su inercia (densidad). Por tanto, al cambiar de medio, la separación espacial entre crestas se reajusta automáticamente.

## Formalismo Canónico

Primero clasificamos las ondas mecánicas y formulamos la ecuación diferencial de d'Alembert en una, dos y tres dimensiones. Después detallamos las ondas viajeras armónicas, distinguimos propagación frente a vibración y deducimos cómo depende la rapidez del medio. Terminamos describiendo los frentes de onda planos, cilíndricos y esféricos.

### 1. Clasificación de ondas y ecuación de d'Alembert

Una perturbación física puede ser **escalar**, descrita por un solo número en cada punto (como la presión o la densidad). También puede ser **vectorial**, con dirección y sentido (como el desplazamiento de una cuerda o un campo eléctrico). Las ondas mecánicas se clasifican según dos criterios:

- **Dirección de vibración frente a propagación:** son **transversales** cuando las partículas vibran perpendicularmente al avance de la onda (una cuerda tensa). Son **longitudinales** cuando vibran en la misma dirección de avance (el sonido en el aire o un muelle comprimido). Las ondas superficiales en el agua o sísmicas combinan ambas (**oblicuas**).
- **Sentido de avance respecto al foco:** son **progresivas** si se alejan del emisor y **regresivas** si se acercan a él.

Llamamos $\xi(x,t)$ (en metros, $\text{m}$, si mide desplazamiento) a la perturbación en la posición $x$ y el instante $t$. Al variar respecto a dos variables, usamos **derivadas parciales**. El símbolo $\frac{\partial \xi}{\partial t}$ deriva respecto al tiempo con $x$ fija, y $\frac{\partial \xi}{\partial x}$ deriva respecto a la posición con $t$ fija.

Imagina una cuerda tensa con tensión $T$ (en newtons, $\text{N}$) y densidad lineal de masa $\mu = \frac{m}{L}$ (en $\text{kg/m}$). Toma un trocito de longitud $dx$ y masa $dm = \mu\,dx$. Su pendiente espacial $\frac{\partial \xi}{\partial x}$ proyecta la tensión en vertical. Para ángulos pequeños, la **fuerza vertical neta** sobre ese trocito es $dF_y \approx T\frac{\partial^2 \xi}{\partial x^2}\,dx$. La igualamos a masa por aceleración vertical ($dm\,\frac{\partial^2 \xi}{\partial t^2}$) usando la segunda ley de Newton y nace la ecuación de ondas:

> [!important] Ecuación diferencial de ondas (de d'Alembert)
> Toda perturbación $\xi$ que se propaga sin distorsión ni rozamiento a velocidad constante $v$ (en $\text{m/s}$) cumple esta ecuación en derivadas parciales. En una dimensión (eje $X$) relaciona la aceleración temporal con la curvatura espacial:

$$
\frac{\partial^2 \xi}{\partial t^2} = v^2 \frac{\partial^2 \xi}{\partial x^2}
$$

En dos dimensiones (plano $XY$) y tres dimensiones (espacio $XYZ$), sumamos las curvaturas en todos los ejes mediante el operador **laplaciano** $\nabla^2$ (también escrito $\Delta$):

$$
\frac{\partial^2 \xi}{\partial t^2} = v^2 \left(\frac{\partial^2 \xi}{\partial x^2} + \frac{\partial^2 \xi}{\partial y^2}\right), \qquad \frac{\partial^2 \xi}{\partial t^2} = v^2 \nabla^2 \xi = v^2 \left(\frac{\partial^2 \xi}{\partial x^2} + \frac{\partial^2 \xi}{\partial y^2} + \frac{\partial^2 \xi}{\partial z^2}\right)
$$

Cualquier función derivable dos veces que dependa solo de $(x - vt)$ o de $(x + vt)$ satisface la ecuación unidimensional. La **solución general de d'Alembert** suma un perfil $f$ que viaja hacia $+x$ y otro perfil $g$ que viaja hacia $-x$:

$$
\xi(x,t) = f(x - vt) + g(x + vt)
$$

Esto demuestra que una onda puede ser un pulso aislado, una señal triangular o una sinusoide, mientras conserve su forma al avanzar.

### 2. Ondas viajeras armónicas y velocidad de vibración

Cuando la fuente vibra suavemente (movimiento armónico simple), el perfil adopta forma sinusoidal (**onda viajera armónica**). Antes de escribir su fórmula, fijamos sus magnitudes en el Sistema Internacional (SI):

- **Amplitud** $\xi_0$ (también $A$, en $\text{m}$): desplazamiento máximo respecto al equilibrio.
- **Longitud de onda** $\lambda$ (en $\text{m}$): distancia mínima entre dos puntos consecutivos en idéntico estado de vibración (dos crestas vecinas).
- **Número de onda** $k$ (en $\text{rad/m}$ o $\text{m}^{-1}$): radianes que avanza la onda por cada metro, $k = \frac{2\pi}{\lambda}$.
- **Periodo** $T$ (en $\text{s}$), **frecuencia** $f$ (o $\nu$, en hercios, $\text{Hz} = \text{s}^{-1}$) y **pulsación** $\omega$ (rapidez angular del ciclo en $\text{rad/s}$): cumplen $T = \frac{1}{f}$ y $\omega = \frac{2\pi}{T} = 2\pi f$. *(Aviso de notación: en ondas, $T$ designa tensión, periodo o temperatura según el contexto; aquí se indica siempre su significado.)*
- **Fase** (estado exacto dentro del ciclo, en $\text{rad}$) y **fase inicial** $\varphi$ (estado en $x = 0, t = 0$).

Con estas piezas, una onda armónica unidimensional se escribe:

$$
\xi(x,t) = \xi_0 \sin(kx \mp \omega t + \varphi)
$$

Para seguir una cresta concreta, mantenemos constante su fase: $kx \mp \omega t + \varphi = \text{cte}$. Derivando respecto a $t$ resulta $k\frac{dx}{dt} \mp \omega = 0$. Así obtenemos la **velocidad de propagación** (o de fase) $v$ y la regla de signos:

> [!note] Relación fundamental de propagación y criterio de signos
> La rapidez de avance une las escalas espacial y temporal. Además, el sentido de propagación depende de los signos relativos de $kx$ y $\omega t$:
> - **Signos opuestos** ($kx - \omega t$ o $\omega t - kx$): la onda viaja hacia $+x$ (hacia la derecha).
> - **Signos iguales** ($kx + \omega t$): la onda viaja hacia $-x$ (hacia la izquierda).

$$
v = \frac{\omega}{k} = \frac{\lambda}{T} = \lambda f
$$

Una misma onda admite escritura en seno o coseno ajustando $\varphi$ (por ejemplo, $\sin(kx - \omega t) = \sin(\omega t - kx + \pi) = \cos\left(kx - \omega t - \frac{\pi}{2}\right)$). Dos puntos separados $\Delta x = x_2 - x_1$ vibran **en fase** (suben y bajan a la vez) si $\Delta x = n\lambda$ ($n$ entero). Vibran en **oposición de fase** (mientras uno sube, el otro baja) si $\Delta x = (2n + 1)\frac{\lambda}{2}$.

No confundas la **velocidad de propagación** $v$ (constante del medio) con la **velocidad de vibración** $v_y$ y la **aceleración de vibración** $a_y$ de cada partícula fija en $x$:

$$
v_y(x,t) = \frac{\partial \xi}{\partial t} = \mp \omega \xi_0 \cos(kx \mp \omega t + \varphi), \qquad a_y(x,t) = \frac{\partial^2 \xi}{\partial t^2} = -\omega^2 \xi(x,t)
$$

Cada partícula oscila con rapidez variable entre $-\omega\xi_0$ y $+\omega\xi_0$, mientras la forma completa avanza a velocidad constante $v$.

![[assets/ecuacion-de-ondas-y-propagacion-en-medios-frentes-propagacion.svg]]

### 3. Velocidad de propagación según el medio material

En toda **onda mecánica lineal** (deformaciones pequeñas donde la fuerza elástica es proporcional al estiramiento), la rapidez cumple $v = \sqrt{\frac{\text{elasticidad}}{\text{inercia}}}$. Un medio más rígido devuelve las partículas antes y acelera la onda; uno más denso opone más inercia y la frena.

Definimos primero los parámetros materiales en el SI: densidad volumétrica $\rho_0$ (masa por volumen, en $\text{kg/m}^3$), **módulo de Young** $Y$ (rigidez al estiramiento axial de una barra sólida, en pascales, $\text{Pa} = \text{N/m}^2$) y **módulo de compresibilidad** $B$ (rigidez volumétrica de un fluido, en $\text{Pa}$). Un fluido (líquido o gas) no resiste estiramientos en barra; su rigidez mide cuánta presión extra requiere reducir su volumen, $B = -V\frac{\partial p}{\partial V}$. Para un gas ideal intervienen la presión de equilibrio $p_0$, la temperatura absoluta $T$ (en kelvin, $\text{K}$), la constante de los gases ideales $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$, la masa molar $M$ (en $\text{kg/mol}$) y el índice adiabático $\gamma = C_p/C_V$ (cociente entre calores molares a presión y volumen constantes).

| Medio y tipo de onda | Fórmula de $v$ | Parámetro elástico | Parámetro inercial |
| :--- | :--- | :--- | :--- |
| **Cuerda tensa** (transversal) | $v = \sqrt{\frac{T}{\mu}}$ | Tensión $T$ ($\text{N}$) | Densidad lineal $\mu = \frac{m}{L}$ ($\text{kg/m}$) |
| **Barra sólida delgada** (longitudinal) | $v = \sqrt{\frac{Y}{\rho_0}}$ | Módulo de Young $Y$ ($\text{Pa}$) | Densidad volumétrica $\rho_0$ ($\text{kg/m}^3$) |
| **Fluido: líquido o gas** (longitudinal) | $v = \sqrt{\frac{B}{\rho_0}}$ | Módulo de compresibilidad $B$ ($\text{Pa}$) | Densidad volumétrica $\rho_0$ ($\text{kg/m}^3$) |
| **Gas ideal** (sonido longitudinal) | $v = \sqrt{\frac{\gamma p_0}{\rho_0}} = \sqrt{\frac{\gamma R T}{M}}$ | Compresibilidad adiabática $\gamma p_0$ | Densidad $\rho_0$ o masa molar $M$ ($\text{kg/mol}$) |

En un gas ideal, las compresiones del sonido son tan rápidas que apenas fluye calor. Por eso siguen la ley adiabática $pV^\gamma = \text{cte}$ de [[calor-primer-principio-y-procesos-termodinamicos]], donde la presión crece más deprisa al comprimir que a temperatura constante. Al diferenciar resulta $V^\gamma dp + \gamma p V^{\gamma-1} dV = 0$, luego $B_{\text{adiab}} = -V\frac{dp}{dV} = \gamma p_0$. Sustituyendo la ecuación de estado del gas ideal $\frac{p_0}{\rho_0} = \frac{RT}{M}$ obtenemos $v = \sqrt{\frac{\gamma RT}{M}}$. La rapidez del sonido en un gas ideal depende de $T$ y de su composición, pero **no de la presión** si $T$ es fija. En aire ($\gamma \approx 1{,}40$, $M \approx 28{,}97 \times 10^{-3}\text{ kg/mol}$) vale $v_s \approx 343\text{ m/s}$ a $20\,^\circ\text{C}$ ($\approx 340\text{ m/s}$ a $15\,^\circ\text{C}$).

### 4. Geometría de frentes de onda en 2D y 3D

Un **frente de onda** reúne todos los puntos alcanzados con la misma fase en un instante dado. La dirección de propagación (**rayo**) es siempre perpendicular a los frentes en medios homogéneos e isótropos (iguales en todas direcciones).

- **Ondas planas (2D y 3D):** sus frentes son rectas paralelas (2D) o planos paralelos (3D). Definimos el **vector número de onda** $\vec{k} = k\hat{u}$, de módulo $k = \frac{2\pi}{\lambda}$ y dirección unitaria $\hat{u}$ de avance. Con el vector posición $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$, la onda vale:

$$
\xi(\vec{r}, t) = \xi_0 \sin(\vec{k}\cdot\vec{r} \mp \omega t + \varphi)
$$

Como el área del frente no crece al avanzar, la amplitud $\xi_0$ permanece constante en un medio sin pérdidas.

- **Ondas circulares (2D) y cilíndricas (3D):** sus frentes son circunferencias o cilindros concéntricos a distancia radial $r$ de un foco puntual en un plano o de una fuente lineal en 3D. Al avanzar, la misma potencia se reparte sobre un perímetro $2\pi r$ (en 2D) o un área lateral $2\pi r h$ (en cilindro de altura $h$). Como la **intensidad** (potencia por unidad de área o longitud) crece con el cuadrado de la amplitud (ver [[energia-intensidad-sonido-y-efecto-doppler]]), la amplitud decae como $\frac{1}{\sqrt{r}}$ en **campo lejano** ($kr$ mucho mayor que $1$, lejos del foco $r > 0$):

$$
\xi(r,t) \approx \frac{\xi_{0,\text{ref}}}{\sqrt{r}} \sin(kr - \omega t + \varphi)
$$

- **Ondas esféricas (3D):** un foco puntual que radia en todas direcciones produce esferas concéntricas de área $4\pi r^2$. La potencia se diluye como $\frac{1}{r^2}$ y la amplitud decae exactamente como $\frac{1}{r}$ para todo $r > 0$:

$$
\xi(r,t) = \frac{\xi_{0,\text{ref}}}{r} \sin(kr - \omega t + \varphi)
$$

En ondas circulares y esféricas no existe un único vector $\vec{k}$ fijo, porque avanzan radialmente en todas direcciones. Por eso escribimos $kr - \omega t$ para una onda progresiva que se aleja del foco.

**Ejemplo resuelto (cuerda tensa y transmisión al aire):** una cuerda de longitud $L = 0{,}65\text{ m}$ y masa $m = 2{,}6\text{ g}$ tiene tensión $T = 90\text{ N}$. Se excita una onda viajera armónica hacia $+x$ con $f = 200\text{ Hz}$, amplitud $\xi_0 = 2{,}0\text{ mm}$ y fase inicial nula.

1. *Velocidad de propagación en la cuerda:* la densidad lineal vale $\mu = \frac{2{,}6 \times 10^{-3}\text{ kg}}{0{,}65\text{ m}} = 4{,}0 \times 10^{-3}\text{ kg/m}$. Entonces:

$$
v = \sqrt{\frac{T}{\mu}} = \sqrt{\frac{90}{4{,}0 \times 10^{-3}}} = \sqrt{22\,500} = 150\text{ m/s}
$$

2. *Parámetros de la onda:* $\lambda = \frac{v}{f} = \frac{150}{200} = 0{,}75\text{ m}$, $k = \frac{2\pi}{0{,}75} = \frac{8\pi}{3} \approx 8{,}38\text{ rad/m}$ y $\omega = 2\pi(200) = 400\pi \approx 1\,257\text{ rad/s}$. Al viajar hacia $+x$, $kx$ y $\omega t$ llevan signos opuestos:

$$
\xi(x,t) = 2{,}0 \times 10^{-3}\sin(8{,}38 x - 1\,257 t)\text{ m}
$$

3. *Vibración frente a propagación:* la rapidez máxima de una partícula es $v_{y,\max} = \omega \xi_0 = 400\pi \cdot 2{,}0 \times 10^{-3} \approx 2{,}51\text{ m/s}$, casi sesenta veces menor que $v = 150\text{ m/s}$. Su aceleración máxima es $a_{y,\max} = \omega^2 \xi_0 \approx 3\,158\text{ m/s}^2$.
4. *Paso al aire a $20\,^\circ\text{C}$:* la rapidez sonora es $v_s = \sqrt{\frac{1{,}40 \cdot 8{,}314 \cdot 293{,}15}{28{,}97 \times 10^{-3}}} \approx 343{,}2\text{ m/s}$. La frecuencia sigue en $f = 200\text{ Hz}$, pero la longitud de onda en el aire sube a $\lambda_{\text{aire}} = \frac{343{,}2}{200} \approx 1{,}72\text{ m}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos sobre ecuación de ondas y medios
> - **Confundir módulo de Young ($Y$) con módulo de compresibilidad ($B$):** en líquidos y gases **no existe módulo de Young** (un fluido no resiste estiramientos en barra). Usa siempre $v = \sqrt{B/\rho_0}$ en fluidos y $v = \sqrt{Y/\rho_0}$ solo en barras sólidas delgadas.
> - **Cambiar la frecuencia al cruzar de medio:** al pasar de una cuerda al aire o del aire al agua, la **frecuencia $f$ nunca cambia**. La impone la fuente; cambian la velocidad $v$ y la longitud de onda $\lambda = v/f$.
> - **Creer que subir $f$ acelera la onda:** si la velocidad del medio no depende de la frecuencia (ausencia de **dispersión**), $v$ queda fijada por elasticidad y densidad. Subir $f$ solo acorta $\lambda$ en la misma proporción.
> - **Confundir velocidad de propagación ($v$) con velocidad de vibración ($v_y$):** $v$ es constante y sigue la dirección de avance. En cambio, $v_y = \partial\xi/\partial t$ varía sinusoidalmente y apunta en la dirección de oscilación de la partícula.
> - **Confundir el radio cilíndrico $\rho$ con la densidad $\rho_0$:** muchos apuntes usan $\rho$ para la distancia radial en cilindros. Aquí escribimos $r$ para la distancia radial y reservamos $\rho_0$ para la densidad volumétrica.
> - **Ignorar los límites de la ecuación lineal:** d'Alembert exige deformaciones pequeñas. En explosiones aparecen efectos no lineales (ondas de choque) y en medios con **dispersión** cada frecuencia viaja a distinta velocidad.

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** emplea $\xi(x,t)$ o $\Psi(x,t)$ para la perturbación y $\nu$ o $f$ para la frecuencia. La práctica de laboratorio de medida de la velocidad del sonido comprueba $v_s = \lambda f$ y su variación con la temperatura. *Nota editorial:* algunos resúmenes informales atribuyen el módulo de Young $Y$ a fluidos en la fórmula de velocidad sonora; el parámetro correcto en fluidos es el módulo de compresibilidad $B$ (a veces denotado $K$).
- **Campos Electromagnéticos y Comunicaciones:** la misma ecuación $\nabla^2\vec{E} = \frac{1}{c^2}\frac{\partial^2\vec{E}}{\partial t^2}$ gobierna el campo eléctrico $\vec{E}$ de radio y luz a la rapidez de la luz $c$, enlazando con [[espectro-radioelectrico-y-propagacion]]. En medios dispersivos (como fibra óptica) se distingue la velocidad de una cresta individual (**velocidad de fase** $v_p = \omega/k$) frente a la velocidad de la envolvente de un pulso (**velocidad de grupo** $v_g = d\omega/dk$).
- **Matemáticas para Telecomunicación:** resuelve la ecuación de d'Alembert como ecuación en derivadas parciales hiperbólica mediante separación de variables y series de Fourier.

## Conceptos Relacionados

- [[movimiento-armonico-simple-y-pendulos]] — Describe la vibración sinusoidal local que ejecuta cada partícula fija del medio cuando pasa una onda armónica.
- [[derivabilidad-recta-tangente-y-reglas]] — Fundamenta las derivadas parciales espaciales y temporales con las que se construye la ecuación de ondas y se hallan $v_y$ y $a_y$.
- [[calor-primer-principio-y-procesos-termodinamicos]] — Aporta la relación adiabática $pV^\gamma = \text{cte}$ e índice $\gamma$ que justifican la rapidez del sonido $v = \sqrt{\gamma RT/M}$ en un gas ideal.
- [[energia-intensidad-sonido-y-efecto-doppler]] — Desarrolla la energía, intensidad y atenuación de estas ondas, las ecuaciones acústicas de presión y densidad, y el efecto Doppler.
- [[interferencia-batidos-y-ondas-estacionarias]] — Combina dos o más soluciones de la ecuación de ondas lineal para obtener patrones de interferencia, batidos y modos estacionarios en cuerdas y tubos.
- [[espectro-radioelectrico-y-propagacion]] — Extiende la relación $\lambda = v/f$ y los frentes de onda al espectro de ondas electromagnéticas que viajan por el espacio libre.
- [[map-fisica-fg2]] — Abre el bloque de ondas mecánicas y acústica en el mapa de Física General 2.

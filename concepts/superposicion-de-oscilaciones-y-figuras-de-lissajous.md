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
  - superposición de MAS
  - figuras de Lissajous
  - pulsaciones
  - batidos
  - interferencia de oscilaciones
  - fuerza central armónica
  - amplitud modulada
prerequisites:
  - "[[movimiento-armonico-simple-y-pendulos]]"
  - "[[fasores-impedancia-y-admitancia]]"
  - "[[trabajo-energia-y-fuerzas-conservativas]]"
updated: 2026-12-30
---

# Superposición de Oscilaciones y Figuras de Lissajous

Esta nota amplía el [[movimiento-armonico-simple-y-pendulos]] (una sola vibración sinusoidal sobre un eje) a dos vibraciones simultáneas e independientes. En acústica, telecomunicaciones y electrónica, los tonos rara vez van solos. Se suman, alteran su amplitud o ritmo (se modulan) y se combinan en un **osciloscopio** (pantalla que dibuja señales en dos ejes). Sobre una misma recta producen **interferencias** y **batidos**; en ejes perpendiculares dibujan **figuras de Lissajous**. Esta geometría prepara las [[oscilaciones-amortiguadas-forzadas-y-resonancia]] y el estudio posterior de ondas.

## Intuición e Invariante

Superponer dos movimientos armónicos simples consiste en sumar sus desplazamientos instante a instante. Si comparten dirección y ritmo, generan una única vibración cuya amplitud depende de la diferencia entre sus puntos de ciclo (**desfase**). Si sus ritmos difieren, la amplitud pulsa rítmicamente (**batidos**); si son perpendiculares, trazan **figuras de Lissajous**.

Recuerda de [[movimiento-armonico-simple-y-pendulos]] que un MAS queda fijado por amplitud, frecuencia angular y fase inicial. También se dibuja como la sombra de una flecha giratoria (**fasor**), herramienta clave en [[fasores-impedancia-y-admitancia]] para sumar ondas de igual frecuencia. Recuerda además de [[trabajo-energia-y-fuerzas-conservativas]] que una fuerza conservativa guarda energía en forma de potencial sin pérdidas por rozamiento.

Imagina pulsar dos cuerdas de guitarra casi afinadas a la misma nota. Al principio sus empujes coinciden y el sonido es fuerte. Medio segundo después se desfasan, se restan entre sí y el sonido casi se apaga. Ese latido lento de volumen fuerte-suave-fuerte es una **pulsación o batido**. Ahora aplica una vibración horizontal y otra vertical a un lápiz sobre papel. Según el desfase y la proporción entre ambos ritmos, dibujará una recta, un círculo, una elipse o un nudo en forma de ocho.

El invariante central es el **principio de linealidad o superposición**: la partícula suma por separado los vectores de posición de cada oscilación. La forma resultante depende únicamente del **desfase relativo** y del **cociente de frecuencias**.

## Formalismo Canónico

Primero resolvemos la suma sobre una misma recta para frecuencias iguales con fasores y trigonometría. Después estudiamos frecuencias distintas, que producen batidos y amplitud variable. Por último combinamos oscilaciones en ejes perpendiculares para deducir las figuras de Lissajous y su relación con fuerzas centrales.

### 1. Superposición colineal de igual frecuencia

Consideremos dos MAS sobre el eje $X$ con igual pulsación $\omega$ (en $\text{rad/s}$), amplitudes $A_1, A_2$ y fases iniciales $\varphi_1, \varphi_2$ (en $\text{rad}$):

$$
x_1(t) = A_1\sin(\omega t + \varphi_1), \qquad x_2(t) = A_2\sin(\omega t + \varphi_2)
$$

Como ambos fasores giran exactamente a la misma velocidad angular $\omega$, el ángulo $\Delta\varphi = \varphi_2 - \varphi_1$ entre ellos no cambia. Al encadenar las dos flechas (suma cabeza con cola) y aplicar el teorema del coseno resulta otro **MAS de la misma pulsación $\omega$**:

> [!note] Amplitud y fase resultantes (misma dirección y frecuencia)
> La suma $x(t) = x_1(t) + x_2(t) = A\sin(\omega t + \varphi)$ conserva la pulsación $\omega$. Su amplitud $A$ y su fase inicial $\varphi$ cumplen:

$$
A = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos(\varphi_2 - \varphi_1)}, \qquad \tan\varphi = \frac{A_1\sin\varphi_1 + A_2\sin\varphi_2}{A_1\cos\varphi_1 + A_2\cos\varphi_2}
$$

Al despejar $\varphi$, comprueba el signo del numerador y del denominador, porque la arcotangente por sí sola no distingue cuadrantes opuestos. Las fórmulas son idénticas si usamos cosenos en lugar de senos.

- **En fase ($\Delta\varphi = 2n\pi$, con $n$ entero):** los fasores se alinean ($\cos\Delta\varphi = +1$) y se suman: $A_{\max} = A_1 + A_2$ (**interferencia constructiva**).
- **En oposición de fase ($\Delta\varphi = (2n + 1)\pi$):** apuntan en sentidos opuestos ($\cos\Delta\varphi = -1$) y se restan: $A_{\min} = |A_1 - A_2|$ (**interferencia destructiva**). Si $A_1 = A_2$, la partícula queda quieta ($x(t) = 0$).
- **En cuadratura ($\Delta\varphi = \pm\frac{\pi}{2}$):** son perpendiculares ($\cos\Delta\varphi = 0$) y cumplen Pitágoras: $A = \sqrt{A_1^2 + A_2^2}$.

### 2. Superposición colineal de distinta frecuencia y batidos

Si ahora $\omega_1 \neq \omega_2$ (tomando fases iniciales nulas), el ángulo relativo $(\omega_2 - \omega_1)t$ gira sin parar. El resultado **ya no es un MAS**: su amplitud instantánea $A(t)$ varía en el tiempo entre $|A_1 - A_2|$ y $A_1 + A_2$:

$$
A(t) = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\big((\omega_2 - \omega_1)t\big)}
$$

Cuando las dos amplitudes coinciden ($A_1 = A_2 = A_0$), la identidad $\sin u + \sin v = 2\cos\left(\frac{u - v}{2}\right)\sin\left(\frac{u + v}{2}\right)$ factoriza la suma de forma exacta:

$$
x(t) = A_0\sin(\omega_1 t) + A_0\sin(\omega_2 t) = \underbrace{2A_0\cos\left(\frac{\omega_2 - \omega_1}{2}t\right)}_{\text{envolvente lenta}}\;\underbrace{\sin\left(\frac{\omega_1 + \omega_2}{2}t\right)}_{\text{portadora rápida}}
$$

> [!important] Frecuencia de pulsación o batido
> La onda vibra a la **pulsación media** $\bar{\omega} = \frac{\omega_1 + \omega_2}{2}$ (**portadora**, la onda rápida que marca el tono medio). Su tamaño máximo (**envolvente**) ignora el signo del coseno lento y alcanza dos picos en cada ciclo completo de $\frac{|\omega_2 - \omega_1|}{2}t$. Por eso los latidos audibles se repiten al doble de esa frecuencia, llamada **pulsación de batido** $\omega_{\text{bat}}$:

$$
\omega_{\text{bat}} = |\omega_2 - \omega_1|, \qquad f_{\text{bat}} = |f_2 - f_1|, \qquad T_{\text{bat}} = \frac{1}{|f_2 - f_1|} = \frac{2\pi}{|\omega_2 - \omega_1|}
$$

Este efecto se distingue con claridad cuando $\omega_1$ y $\omega_2$ están muy juntas ($|\omega_2 - \omega_1|$ mucho menor que $\omega_1 + \omega_2$). Así la envolvente cambia mucho más despacio que la portadora.

### 3. Superposición perpendicular: figuras de Lissajous

Ahora la partícula recibe un MAS horizontal y otro vertical a la vez. Tienen amplitudes $A, B$, pulsaciones $\omega_x, \omega_y$ y diferencia de fase $\varphi$ asignada al eje $Y$:

$$
x(t) = A\sin(\omega_x t), \qquad y(t) = B\sin(\omega_y t + \varphi)
$$

La trayectoria queda encerrada en la caja rectangular entre $-A$ y $+A$ en $X$, y entre $-B$ y $+B$ en $Y$. La curva se cierra periódicamente (**figura de Lissajous**) solo cuando $\frac{\omega_x}{\omega_y} = \frac{p}{q}$ es un **número racional** (fracción irreducible de enteros positivos $p, q$), con periodo común $T_{\text{total}} = p T_x = q T_y$. Si el cociente es irracional, nunca se cierra y acaba rellenando toda la caja. En laboratorio, cuenta cuántas veces la curva roza ambos bordes verticales ($n_{\text{vert}}$, en $x = \pm A$) y ambos bordes horizontales ($n_{\text{horiz}}$, en $y = \pm B$). Si un extremo acaba en esquina, cuenta medio toque:

$$
\frac{\omega_x}{\omega_y} = \frac{n_{\text{vert}}}{n_{\text{horiz}}}
$$

*(También sirve contar un solo borde de cada par, por ejemplo el superior y el derecho, siempre que mantengas el mismo criterio en ambos ejes.)*

![[assets/superposicion-de-oscilaciones-y-figuras-de-lissajous-batidos-lissajous.svg]]

Cuando $\omega_x = \omega_y = \omega$, eliminamos $t$ desarrollando $\sin(\omega t + \varphi) = \sin(\omega t)\cos\varphi + \cos(\omega t)\sin\varphi$. Sustituimos $\sin(\omega t) = \frac{x}{A}$ y $\cos(\omega t) = \pm\sqrt{1 - \frac{x^2}{A^2}}$. Al aislar la raíz y elevar al cuadrado surge la **ecuación general de la cónica** (curva como la elipse o la circunferencia):

$$
\frac{x^2}{A^2} + \frac{y^2}{B^2} - \frac{2xy}{AB}\cos\varphi = \sin^2\varphi
$$

| Desfase $\varphi$ ($y$ respecto a $x$) | Trayectoria en la caja $[-A,A]\times[-B,B]$ | Ecuación | Sentido de recorrido |
| :--- | :--- | :--- | :--- |
| $\varphi = 0$ (en fase) | Recta por el 1.º y 3.º cuadrante | $y = \frac{B}{A}x$ | MAS diagonal ($A_{\text{diag}} = \sqrt{A^2 + B^2}$) |
| $\varphi = \pi$ (en oposición) | Recta por el 2.º y 4.º cuadrante | $y = -\frac{B}{A}x$ | MAS diagonal ($A_{\text{diag}} = \sqrt{A^2 + B^2}$) |
| $\varphi = +\frac{\pi}{2}$ (cuadratura) | Elipse recta (circunferencia si $A=B$) | $\frac{x^2}{A^2} + \frac{y^2}{B^2} = 1$ | **Horario** (en $t=0$: $(0, B)$, luego $x>0$) |
| $\varphi = -\frac{\pi}{2}$ o $\frac{3\pi}{2}$ | Elipse recta (circunferencia si $A=B$) | $\frac{x^2}{A^2} + \frac{y^2}{B^2} = 1$ | **Antihorario** (en $t=0$: $(0, -B)$, luego $x>0$) |
| $0 < \varphi < \pi$ ($\varphi \neq \frac{\pi}{2}$) | Elipse con ejes inclinados | Ecuación general de la elipse inclinada | **Horario** |
| $-\pi < \varphi < 0$ ($\varphi \neq -\frac{\pi}{2}$) | Elipse con ejes inclinados | Ecuación general de la elipse inclinada | **Antihorario** |

Para hallar el sentido de giro sin memorizar signos, evalúa dos instantes seguidos. Por ejemplo, si $\varphi = -\frac{\pi}{2}$, en $t = 0$ el punto es $(0, -B)$. En $\omega t = \frac{\pi}{2}$ pasa por $(A, 0)$ con velocidad vertical $v_y = \dot{y} = B\omega\cos\left(\omega t - \frac{\pi}{2}\right) = +B\omega > 0$. Como sube por la derecha, gira en sentido **antihorario**.

Si ambos ejes tienen la misma rigidez ($k_x = k_y = k = m\omega^2$, caso **isótropo**), la fuerza neta resulta:

$$
\vec{F} = F_x\hat{i} + F_y\hat{j} = -kx\hat{i} - ky\hat{j} = -k\vec{r}
$$

Es una **fuerza central atractiva** que apunta siempre al origen $O$ (siendo $\vec{r}$ el vector posición de longitud $r = \sqrt{x^2 + y^2}$). Por eso se conserva el **momento angular** (cantidad de giro respecto al origen) y la energía potencial vale $U(r) = \frac{1}{2}kr^2$ ([[trabajo-energia-y-fuerzas-conservativas]]).

**Ejemplo resuelto (los tres casos típicos):**
1. *Colineal de igual frecuencia:* sumamos $x_1(t) = 3\sin(10t)\text{ cm}$ y $x_2(t) = 4\sin\left(10t + \frac{\pi}{2}\right)\text{ cm}$. En cuadratura ($\Delta\varphi = \frac{\pi}{2}$), $A = \sqrt{3^2 + 4^2} = 5\text{ cm}$ y $\tan\varphi = \frac{4}{3} \Rightarrow \varphi \approx 0{,}927\text{ rad}$ ($53{,}1^\circ$). Resulta $x(t) = 5\sin(10t + 0{,}927)\text{ cm}$.
2. *Batidos:* sumamos $x_1(t) = \sin(3t)$ y $x_2(t) = \sin(3{,}5t)$ (gráfica izquierda de la figura). Resulta $x(t) = 2\cos(0{,}25t)\sin(3{,}25t)$. La portadora vibra a $\bar{\omega} = 3{,}25\text{ rad/s}$. El coseno lento tiene pulsación $0{,}25\text{ rad/s}$ (periodo $8\pi\text{ s}$), pero la amplitud $|2\cos(0{,}25t)|$ pulsa con $\omega_{\text{bat}} = 0{,}5\text{ rad/s}$ y periodo $T_{\text{bat}} = 4\pi \approx 12{,}57\text{ s}$.
3. *Perpendicular de igual frecuencia:* $x(t) = 3\sin(\omega t)\text{ cm}$ y $y(t) = 4\sin\left(\omega t - \frac{\pi}{2}\right) = -4\cos(\omega t)\text{ cm}$ trazan la elipse $\frac{x^2}{9} + \frac{y^2}{16} = 1$ en sentido antihorario.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en superposición y Lissajous
> - **Confundir la pulsación del coseno envolvente con la de batido:** en $2A_0\cos\left(\frac{\Delta\omega}{2}t\right)\sin(\bar{\omega}t)$, el oído y $|\cdot|$ ignoran el signo negativo. Por eso la frecuencia de batido es **siempre** $f_{\text{bat}} = |f_2 - f_1|$, el doble de $\frac{|f_2 - f_1|}{2}$.
> - **Sumar como fasores fijos dos ondas de distinta frecuencia:** si $\omega_1 \neq \omega_2$, el ángulo entre las flechas cambia continuamente. No existe amplitud fija ni desfase constante.
> - **Mezclar senos con cosenos antes de leer $\varphi$:** para clasificar una figura de Lissajous, escribe $x(t)$ e $y(t)$ con la misma función trigonométrica (ambas en seno o ambas en coseno).
> - **Olvidar el sentido de giro en elipses:** $\varphi = +\frac{\pi}{2}$ y $\varphi = -\frac{\pi}{2}$ trazan la misma elipse, pero en sentidos opuestos. Comprueba siempre el signo de $v_y$ al pasar por $x = A$.
> - **Suponer $\vec{F} = -k\vec{r}$ si $\omega_x \neq \omega_y$:** cuando las frecuencias perpendiculares difieren ($k_x \neq k_y$), la fuerza deja de apuntar al origen. Así, el momento angular no se conserva.

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** estudia la superposición con fasores geométricos y emplea un osciloscopio en modo $X$-$Y$ para medir frecuencias desconocidas y desfases mediante figuras de Lissajous. Nota de convención: esta nota usa **seno** en lugar de coseno para seguir la notación habitual de Lissajous en FG2. Las ecuaciones colineales de amplitud y desfase no cambian en coseno. Las elipses también conservan el sentido de giro; solo cambia el punto de partida en $t = 0$.
- **Señales y Sistemas / Comunicaciones:** la identidad $2A_0\cos\left(\frac{\Delta\omega}{2}t\right)\sin(\bar{\omega}t)$ coincide con la **modulación DSB-SC** (doble banda lateral con portadora suprimida). En esta técnica de radio, una señal lenta multiplica a una onda rápida ([[modulacion-analogica-y-digital-basica]]).
- **Análisis de Circuitos (IACR):** la prohibición de sumar fasores fijos de distinta frecuencia coincide con la regla multifrecuencia de [[fasores-impedancia-y-admitancia]].

## Conceptos Relacionados

- [[movimiento-armonico-simple-y-pendulos]] — Define la cinemática, la representación fasorial y la energía del oscilador individual que aquí se combina por pares.
- [[fasores-impedancia-y-admitancia]] — Comparte el álgebra de fasores rotatorios y la regla de separar frecuencias distintas antes de sumar en el tiempo.
- [[trabajo-energia-y-fuerzas-conservativas]] — Explica por qué la fuerza central isótropa $\vec{F} = -k\vec{r}$ es conservativa y tiene potencial radial $\frac{1}{2}kr^2$.
- [[modulacion-analogica-y-digital-basica]] — Interpreta el producto de una envolvente lenta por una portadora rápida como la estructura básica de la modulación en amplitud.
- [[oscilaciones-amortiguadas-forzadas-y-resonancia]] — Continúa el estudio de osciladores añadiendo disipación de energía y una fuerza periódica externa que conduce a la resonancia.
- [[interferencia-batidos-y-ondas-estacionarias]] — Lleva la suma de fasores y los batidos de un punto aislado al espacio completo, generando interferencias y ondas estacionarias en cuerdas y tubos.
- [[map-fisica-fg2]] — Integra la superposición colineal y perpendicular dentro del bloque de oscilaciones de Física General 2.

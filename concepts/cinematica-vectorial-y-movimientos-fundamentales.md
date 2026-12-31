---
area: fisica
subarea: mecanica-y-metrologia
secondary_areas:
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - cinemática vectorial
  - vector de posición
  - velocidad instantánea
  - aceleración instantánea
  - componentes intrínsecas
  - aceleración tangencial
  - aceleración normal
  - aceleración centrípeta
  - radio de curvatura
  - tiro parabólico
  - movimiento circular uniforme
  - movimiento circular uniformemente acelerado
  - velocidad angular
  - aceleración angular
prerequisites:
  - "[[derivabilidad-recta-tangente-y-reglas]]"
  - "[[teorema-fundamental-y-tecnicas-de-integracion]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
  - "[[producto-interno-norma-y-cauchy-schwarz]]"
updated: 2026-12-25
---

# Cinemática Vectorial y Movimientos Fundamentales

Esta nota inicia la Mecánica de Física General 1 describiendo cómo se mueve un cuerpo antes de estudiar qué fuerzas lo empujan. Para pasar de rectas simples a curvas en tres dimensiones, usamos tasas instantáneas de cambio ([[derivabilidad-recta-tangente-y-reglas]]) y acumulación de recorridos ([[teorema-fundamental-y-tecnicas-de-integracion]], [[integral-de-riemann-y-aplicaciones]]). También empleamos flechas con tamaño y dirección ([[producto-interno-norma-y-cauchy-schwarz]]). Con este lenguaje separamos cuánto cambia la rapidez de cuánto se tuerce el camino. Así abrimos paso a la dinámica, el sólido rígido y las cargas en campos.

## Intuición e Invariante

La cinemática describe la posición, velocidad y aceleración de una partícula usando flechas con tamaño y dirección (vectores), sin preguntar aún qué fuerzas actúan. Mientras la velocidad apunta siempre a lo largo del camino, la aceleración se divide en dos efectos perpendiculares. Uno varía la rapidez en línea recta; el otro gira la dirección hacia dentro de la curva.

Recuerda de [[derivabilidad-recta-tangente-y-reglas]] que la derivada mide la rapidez instantánea de cambio y marca la dirección tangente. De [[teorema-fundamental-y-tecnicas-de-integracion]] e [[integral-de-riemann-y-aplicaciones]], recuerda que integrar invierte la derivación y mide la longitud de una curva suave. De [[producto-interno-norma-y-cauchy-schwarz]], recuerda que el producto escalar mide cuánto apunta una flecha en la dirección de otra (su proyección) y vale cero cuando son perpendiculares.

Imagina que conduces un coche a $60\text{ km/h}$ constantes dentro de una rotonda circular. La aguja del velocímetro no se mueve, así que tu rapidez no cambia. Sin embargo, notas un empujón lateral constante hacia la puerta exterior. Eso demuestra que el coche **sí está acelerando**: aunque el tamaño de la flecha de velocidad sea constante, su dirección gira continuamente hacia el centro.

El invariante central es la **descomposición ortogonal de la aceleración**. Todo cambio de movimiento se divide de forma única en dos piezas perpendiculares. Una corre paralela a la velocidad (solo acelera o frena); la otra apunta hacia dentro de la curva (solo dobla la trayectoria). Si el camino es curvo y la partícula se mueve, esa segunda pieza nunca vale cero.

![[assets/cinematica-vectorial-y-movimientos-fundamentales-intrinsecas-y-parabolico.svg]]

## Formalismo Canónico

Fijamos primero un **sistema de referencia** inmóvil: un origen $O$ y tres ejes perpendiculares $X, Y, Z$. Sobre esos ejes colocamos tres flechas de longitud uno (**vectores unitarios**) $\hat{i}, \hat{j}, \hat{k}$. Luego derivamos las componentes intrínsecas y resolvemos los movimientos fundamentales: aceleración constante, tiro parabólico y movimiento circular.

### 1. Posición, trayectoria, velocidad y aceleración en 3D

Modelamos el cuerpo como una **partícula puntual** (su tamaño es despreciable frente a la distancia recorrida). Sus tres coordenadas sobre los ejes $X, Y, Z$ en el instante $t$ (en segundos, $\text{s}$) forman el **vector de posición** $\vec{r}(t)$ (en metros, $\text{m}$):

$$
\vec{r}(t) = x(t)\hat{i} + y(t)\hat{j} + z(t)\hat{k}
$$

La curva trazada por $\vec{r}(t)$ al avanzar el tiempo es la **trayectoria**. El símbolo $\Delta$ indica cambio entre dos instantes $t_1$ y $t_2$. Así, el **desplazamiento** es el vector recto $\Delta\vec{r} = \vec{r}(t_2) - \vec{r}(t_1)$, distinto de la **distancia recorrida** $\Delta s$ sobre la curva. La **velocidad media** vale $\vec{v}_m = \frac{\Delta\vec{r}}{\Delta t}$ y la **aceleración media** vale $\vec{a}_m = \frac{\Delta\vec{v}}{\Delta t}$. Encogiendo $\Delta t \to 0$ obtenemos las magnitudes instantáneas derivando cada coordenada:

> [!note] Cinemática directa (derivar) e inversa (integrar)
> - **Velocidad instantánea ($\text{m/s}$):** $\vec{v}(t) = \frac{d\vec{r}}{dt} = v_x\hat{i} + v_y\hat{j} + v_z\hat{k}$, con componentes $v_x = \frac{dx}{dt}$, $v_y = \frac{dy}{dt}$ y $v_z = \frac{dz}{dt}$. Su longitud o **módulo** $v(t) = \|\vec{v}(t)\| = \sqrt{v_x^2 + v_y^2 + v_z^2}$ es la **rapidez** (o celeridad).
> - **Longitud de arco recorrida:** en un instante diminuto (infinitesimal) $dt$, la partícula recorre un arco $ds = v(t)\,dt$. Integrando con variable temporal muda $\tau$ entre $t_0$ y $t$ resulta $s(t) = \int_{t_0}^{t} v(\tau)\,d\tau$ (longitud de arco de [[integral-de-riemann-y-aplicaciones]]).
> - **Aceleración instantánea ($\text{m/s}^2$):** $\vec{a}(t) = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2}$.
> - **Integración desde la aceleración:** por el Teorema Fundamental del Cálculo (integrar una tasa de cambio recupera el cambio acumulado), $\vec{a}(t)$ y el estado inicial $\vec{r}(t_0), \vec{v}(t_0)$ determinan todo el movimiento.

$$
\vec{v}(t) = \vec{v}(t_0) + \int_{t_0}^{t} \vec{a}(\tau)\,d\tau, \qquad \vec{r}(t) = \vec{r}(t_0) + \int_{t_0}^{t} \vec{v}(\tau)\,d\tau
$$

### 2. Componentes intrínsecas: base tangente y normal

Los ejes $\hat{i}, \hat{j}, \hat{k}$ están fijos al laboratorio, pero conviene medir la aceleración desde la propia partícula. Para ello definimos dos vectores unitarios móviles que acompañan al cuerpo (siempre que $v > 0$):
- **Vector unitario tangente $\hat{u}_t = \frac{\vec{v}}{v}$:** apunta en el sentido exacto del movimiento, de modo que $\vec{v} = v\,\hat{u}_t$.
- **Vector unitario normal $\hat{u}_n$:** es perpendicular a $\hat{u}_t$ ($\hat{u}_t \cdot \hat{u}_n = 0$) y apunta hacia el interior de la curva. Señala el centro de la circunferencia que mejor se ajusta a la curva local (**circunferencia osculatriz**, de **radio de curvatura** $R > 0$).

Aplicamos la regla del producto a $\vec{v} = v\,\hat{u}_t$ para obtener la aceleración:

$$
\vec{a} = \frac{d(v\,\hat{u}_t)}{dt} = \frac{dv}{dt}\,\hat{u}_t + v\,\frac{d\hat{u}_t}{dt}
$$

Como $\hat{u}_t$ conserva longitud uno ($\hat{u}_t \cdot \hat{u}_t = 1$), derivar ambos lados da $2\,\hat{u}_t \cdot \frac{d\hat{u}_t}{dt} = 0$. Así, la derivada de todo vector de longitud constante resulta perpendicular al propio vector. Al recorrer un arco diminuto $ds = v\,dt$ sobre la circunferencia de radio $R$, $\hat{u}_t$ gira un ángulo $d\theta = \frac{ds}{R}$ hacia $\hat{u}_n$ (en radianes: arco entre radio). Luego $d\hat{u}_t = d\theta\,\hat{u}_n = \frac{v\,dt}{R}\,\hat{u}_n$, y dividir por $dt$ da $\frac{d\hat{u}_t}{dt} = \frac{v}{R}\hat{u}_n$.

Para extraer ambas componentes directamente desde $\vec{v}$ y $\vec{a}$, usamos dos productos entre vectores. El producto escalar ($\cdot$) proyecta $\vec{a}$ sobre $\hat{u}_t = \vec{v}/v$, dando $a_t = \vec{a}\cdot\hat{u}_t = \frac{\vec{a}\cdot\vec{v}}{v}$. El **producto vectorial** ($\vec{u}\times\vec{w}$) devuelve un vector perpendicular al plano de $\vec{u}$ y $\vec{w}$ con módulo $\|\vec{u}\times\vec{w}\| = \|\vec{u}\|\,\|\vec{w}\|\sin\varphi$ ($\varphi$ es el ángulo entre ambos). Como $\|\vec{v}\times\vec{a}\| = v\|\vec{a}\|\sin\varphi = v a_n$, despejamos directamente $a_n$:

> [!important] Descomposición intrínseca de la aceleración
> En toda trayectoria suave con $v > 0$, la aceleración se parte en dos direcciones perpendiculares. La **aceleración tangencial** $a_t$ puede ser positiva, negativa o nula. La **aceleración normal o centrípeta** $a_n \ge 0$ apunta siempre hacia el centro de curvatura:

$$
\vec{a} = a_t\,\hat{u}_t + a_n\,\hat{u}_n, \qquad a_t = \frac{dv}{dt} = \frac{\vec{a}\cdot\vec{v}}{v}, \qquad a_n = \frac{v^2}{R} = \sqrt{\|\vec{a}\|^2 - a_t^2} = \frac{\|\vec{v}\times\vec{a}\|}{v}
$$

Siempre que $v > 0$ y $a_n > 0$ (es decir, $\vec{v}\times\vec{a} \neq \vec{0}$, fuera de tramos rectilíneos donde $R \to \infty$), el radio de curvatura instantáneo vale $R = \frac{v^2}{a_n} = \frac{v^3}{\|\vec{v}\times\vec{a}\|}$. Esta descomposición clasifica todos los movimientos posibles:

| Tipo de movimiento | $a_t$ (cambio de rapidez) | $a_n$ (giro de dirección) | Comportamiento físico |
| :--- | :--- | :--- | :--- |
| Rectilíneo uniforme (MRU) | $0$ | $0$ | Velocidad $\vec{v}$ constante en módulo y dirección ($R \to \infty$) |
| Rectilíneo acelerado | $\neq 0$ | $0$ | Trayectoria recta; acelera ($a_t > 0$) o frena ($a_t < 0$) |
| Curvilíneo uniforme (p. ej., circular uniforme) | $0$ | $\neq 0$ | Rapidez $v$ constante; toda la aceleración es centrípeta |
| Curvilíneo variado | $\neq 0$ | $\neq 0$ | Cambian a la vez rapidez y dirección (p. ej., tiro parabólico) |

### 3. Aceleración constante y tiro parabólico

Cuando el vector $\vec{a}$ es **constante** en módulo y dirección, integramos desde $t_0 = 0$ con posición inicial $\vec{r}_0$ y velocidad inicial $\vec{v}_0$:

$$
\vec{v}(t) = \vec{v}_0 + \vec{a}t, \qquad \vec{r}(t) = \vec{r}_0 + \vec{v}_0 t + \frac{1}{2}\vec{a}t^2
$$

En una dimensión sobre el eje $X$, eliminar el tiempo $t = \frac{v_x - v_{0x}}{a_x}$ produce la relación sin tiempo $v_x^2 - v_{0x}^2 = 2 a_x (x - x_0)$.

Un caso fundamental es el **tiro parabólico** (caída libre sin rozamiento cerca del suelo, con gravedad constante $g \approx 9{,}8\text{ m/s}^2$). Tomamos el eje horizontal $\hat{i}$ y el vertical hacia arriba $\hat{j}$, luego $\vec{a} = -g\hat{j}$. Si lanzamos desde el origen con rapidez inicial $v_0 > 0$ y ángulo $\theta_0$ sobre la horizontal, ambos ejes evolucionan de forma independiente:

$$
x(t) = (v_0\cos\theta_0)\,t, \qquad y(t) = (v_0\sin\theta_0)\,t - \frac{1}{2}g t^2
$$

Para lanzamientos no verticales ($\cos\theta_0 \neq 0$, es decir $\theta_0 \neq \pm 90^\circ$), despejar $t = \frac{x}{v_0\cos\theta_0}$ en $y(t)$ da una parábola. Si el proyectil parte con $0 \le \theta_0 \le 90^\circ$ y cae al mismo nivel ($y = 0$), salen tres cantidades clave. Son el **tiempo de vuelo** $T$, la **altura máxima** $H$ ($v_y = 0$) y el **alcance horizontal** $X_{\max}$:

$$
y(x) = x\tan\theta_0 - \frac{g}{2 v_0^2\cos^2\theta_0}x^2, \qquad T = \frac{2 v_0\sin\theta_0}{g}, \qquad H = \frac{v_0^2\sin^2\theta_0}{2g}, \qquad X_{\max} = \frac{v_0^2\sin(2\theta_0)}{g}
$$

Como $\sin(2\theta_0)$ alcanza su máximo $1$ en $2\theta_0 = 90^\circ$, el alcance máximo sobre terreno llano ocurre en $\theta_0 = 45^\circ$. Además, ángulos complementarios ($\theta_0$ y $90^\circ - \theta_0$) logran igual alcance porque $\sin(180^\circ - 2\theta_0) = \sin(2\theta_0)$.

### 4. Movimiento circular y magnitudes angulares

Si la partícula recorre una circunferencia de radio fijo $R$, su posición queda fijada por el ángulo $\theta(t)$ en **radianes** ($\text{rad}$). El radián carece de unidades físicas (es adimensional): mide el arco dividido entre el radio, $s = R\theta$. Definimos la **velocidad angular** $\omega = \frac{d\theta}{dt}$ ($\text{rad/s}$) y la **aceleración angular** $\alpha = \frac{d\omega}{dt}$ ($\text{rad/s}^2$). Derivando el arco con $R$ constante conectamos magnitudes lineales y angulares:

> [!tip] Relaciones circular-angular y caso de aceleración angular constante
> - **Vínculos instantáneos:** la rapidez vale $v = |\omega| R$ y la aceleración normal vale $a_n = \frac{v^2}{R} = \omega^2 R$. Si medimos con signo en el sentido creciente de $\theta$, las componentes tangenciales son $v_\theta = \omega R$ y $a_\theta = \alpha R$ (si $\omega > 0$, coinciden con $v = \omega R$ y $a_t = \alpha R$).
> - **Forma vectorial en 3D:** el vector $\vec{\omega}$ apunta por el eje de giro según la **regla de la mano derecha**. Si los dedos siguen el giro, el pulgar señala $\vec{\omega}$, cumpliéndose $\vec{v} = \vec{\omega} \times \vec{r}$ desde el eje.
> - **Movimiento circular uniforme (MCU, $\alpha = 0$, $\omega \neq 0$):** el **periodo** (una vuelta) es $T = \frac{2\pi}{|\omega|}$. La **frecuencia** (vueltas por segundo, en hercios $\text{Hz} = \text{s}^{-1}$) es $f = \frac{1}{T} = \frac{|\omega|}{2\pi}$.
> - **Movimiento circular uniformemente acelerado (MCUA, $\alpha$ constante):** reproduce las ecuaciones lineales cambiando $(x, v, a)$ por $(\theta, \omega, \alpha)$:

$$
\omega(t) = \omega_0 + \alpha t, \qquad \theta(t) = \theta_0 + \omega_0 t + \frac{1}{2}\alpha t^2, \qquad \omega^2 - \omega_0^2 = 2\alpha(\theta - \theta_0)
$$

### 5. Movimiento relativo entre observadores en traslación

Considera un observador fijo $O$ y otro $O'$ que se traslada sin girar con posición $\vec{r}_{O'/O}(t)$. El subíndice $A/B$ indica la magnitud de $A$ medida desde $B$. La posición de la partícula $P$ desde $O$ suma la posición de $O'$ más la de $P$ vista desde $O'$. Derivando una y dos veces (válido en mecánica clásica, con tiempo absoluto $t = t'$ y velocidades muy inferiores a la luz):

$$
\vec{r}_{P/O} = \vec{r}_{O'/O} + \vec{r}_{P/O'}, \qquad \vec{v}_{P/O} = \vec{v}_{O'/O} + \vec{v}_{P/O'}, \qquad \vec{a}_{P/O} = \vec{a}_{O'/O} + \vec{a}_{P/O'}
$$

Si $O'$ avanza a velocidad constante ($\vec{a}_{O'/O} = \vec{0}$), ambos observadores miden exactamente la **misma aceleración** ($\vec{a}_{P/O} = \vec{a}_{P/O'}$). Esta invarianza (**transformación de Galileo**) anticipa los **sistemas de referencia inerciales** (observadores sin aceleración donde se cumplen directamente las leyes de Newton).

**Ejemplo resuelto (proyectil y curvatura en el lanzamiento y la cima):** lanzamos un proyectil desde el suelo con $v_0 = 20\text{ m/s}$ y $\theta_0 = 30^\circ$ ($g = 9{,}8\text{ m/s}^2$).

1. *Parámetros globales:* las componentes iniciales valen $v_{0x} = 20\cos 30^\circ = 10\sqrt{3} \approx 17{,}32\text{ m/s}$ y $v_{0y} = 20\sin 30^\circ = 10{,}00\text{ m/s}$. Resultan:

$$
T = \frac{2 \cdot 10{,}00}{9{,}8} \approx 2{,}04\text{ s}, \qquad H = \frac{10{,}00^2}{2 \cdot 9{,}8} \approx 5{,}10\text{ m}, \qquad X_{\max} = \frac{20^2 \sin 60^\circ}{9{,}8} \approx 35{,}35\text{ m}
$$

2. *Componentes intrínsecas y radio de curvatura en $t = 0$:* aquí $\vec{v}_0 = (17{,}32;\, 10{,}00)\text{ m/s}$ y $\vec{a} = (0;\, -9{,}80)\text{ m/s}^2$. Proyectando $\vec{a}$ sobre la dirección de $\vec{v}_0$:

$$
a_t(0) = \frac{\vec{a}\cdot\vec{v}_0}{v_0} = \frac{-9{,}80 \cdot 10{,}00}{20} = -4{,}90\text{ m/s}^2, \qquad a_n(0) = \sqrt{9{,}80^2 - (-4{,}90)^2} = g\cos 30^\circ \approx 8{,}49\text{ m/s}^2
$$

El signo negativo de $a_t(0)$ indica que la rapidez baja al subir. El radio de curvatura inicial vale $R(0) = \frac{v_0^2}{a_n(0)} = \frac{400}{8{,}487} \approx 47{,}13\text{ m}$.

3. *En la cima ($t = T/2 \approx 1{,}02\text{ s}$):* vale $v_y = 0$, luego $\vec{v}_{\text{cima}} = (17{,}32;\, 0)\text{ m/s}$ queda perpendicular a $\vec{a} = (0;\, -9{,}80)\text{ m/s}^2$. Por tanto $a_t = 0\text{ m/s}^2$ (rapidez mínima) y $a_n = g = 9{,}80\text{ m/s}^2$. El radio de curvatura alcanza su mínimo $R_{\text{cima}} = \frac{v_{0x}^2}{g} = \frac{300}{9{,}8} \approx 30{,}61\text{ m}$: la parábola se dobla más bruscamente en su vértice.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en cinemática vectorial
> - **Confundir $\frac{d\|\vec{v}\|}{dt}$ con $\left\|\frac{d\vec{v}}{dt}\right\|$:** derivar el módulo da solo $a_t$, mientras que el módulo de la derivada es $\|\vec{a}\| = \sqrt{a_t^2 + a_n^2}$. En un MCU vale $\frac{dv}{dt} = 0$, pero $\|\vec{a}\| = \frac{v^2}{R} \neq 0$.
> - **Usar $\vec{r} = \vec{r}_0 + \vec{v}_0 t + \frac{1}{2}\vec{a}t^2$ cuando $\vec{a}$ gira:** aunque $\|\vec{a}\|$ sea constante en un MCU, su dirección gira continuamente hacia el centro. Esa ecuación exige un vector $\vec{a}$ constante en módulo **y** dirección.
> - **Confundir desplazamiento con distancia recorrida:** tras una vuelta completa en una pista de radio $R$, el desplazamiento vale $\Delta\vec{r} = \vec{0}$ (velocidad media nula). En cambio, la distancia recorrida mide $2\pi R$.
> - **Sustituir grados por radianes en $s = R\theta$ o $v = |\omega| R$:** estas relaciones exigen $\theta$ en radianes y $\omega$ en $\text{rad/s}$ ($180^\circ = \pi\text{ rad}$).
> - **Aplicar $X_{\max} = \frac{v_0^2\sin(2\theta_0)}{g}$ desde una altura elevada:** si lanzas desde $y_0 > 0$ hacia $y = 0$, esa fórmula falla y el ángulo óptimo deja de ser $45^\circ$. Resuelve siempre $y(t) = 0$ desde las ecuaciones paramétricas.

El tiro parabólico ideal sirve para cuerpos densos y lentos en distancias cortas. A velocidades altas, el rozamiento del aire (proporcional a $v$ o $v^2$) acopla ambos ejes. Esto recorta el alcance y vuelve asimétrica la curva.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** combina la caída libre con [[teoria-de-errores-y-propagacion-de-incertidumbres]] en la primera práctica para medir $g$. Luego aplica la aceleración centrípeta $a_n = v^2/R$ al **movimiento ciclotrónico** (giro circular de cargas eléctricas dentro de un campo magnético uniforme).
- **Cálculo y Análisis Vectorial:** estudia curvas parametrizadas $\gamma(t) = (x(t), y(t), z(t))$, su longitud de arco ([[integral-de-riemann-y-aplicaciones]]) y la curvatura $\kappa = 1/R$. Al añadir el vector binormal $\hat{u}_b = \hat{u}_t \times \hat{u}_n$ forma el **triedro de Frenet**, cuya **torsión** mide cuánto se sale la curva de un plano.
- **Señales y Sistemas y Circuitos:** hereda la frecuencia angular $\omega = 2\pi f$ ($\text{rad/s}$) del MCU para describir sinusoides y **fasores giratorios** $e^{j\omega t}$ (flechas giratorias en el plano complejo que representan ondas).

## Conceptos Relacionados

- [[derivabilidad-recta-tangente-y-reglas]] — Fundamenta la velocidad y aceleración instantáneas como derivadas temporales y la regla del producto usada al derivar $v\,\hat{u}_t$.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Permite resolver el problema inverso de la cinemática integrando la aceleración para obtener velocidad y posición desde condiciones iniciales.
- [[integral-de-riemann-y-aplicaciones]] — Formaliza la integral de longitud de arco que cuantifica la distancia real recorrida $s(t)$ sobre una trayectoria curva.
- [[producto-interno-norma-y-cauchy-schwarz]] — Aporta el producto escalar y la norma euclídea que permiten medir la rapidez $v = \|\vec{v}\|$, proyectar $a_t = (\vec{a}\cdot\vec{v})/v$ y demostrar que $\hat{u}_t \perp d\hat{u}_t/dt$.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Sustenta la descomposición ortogonal única de la aceleración en la base móvil $\{\hat{u}_t, \hat{u}_n\}$.
- [[teoria-de-errores-y-propagacion-de-incertidumbres]] — Cuantifica la incertidumbre experimental al medir leyes cinemáticas (como $h = \frac{1}{2}g t^2$ en caída libre) y ajustar sus parámetros.
- [[leyes-de-newton-y-dinamica-de-la-particula]] — Usa la aceleración intrínseca $(a_t, a_n)$ y la transformación de Galileo para explicar qué fuerzas causan el movimiento y analizar marcos no inerciales.
- [[trabajo-energia-y-fuerzas-conservativas]] — Emplea la velocidad y $d\vec{r} = \vec{v}\,dt$ para construir la energía cinética, el trabajo y la potencia instantánea.
- [[sistemas-de-particulas-y-colisiones]] — Reutiliza las derivadas vectoriales y el producto vectorial para definir el momento angular y el torque de un conjunto de partículas.
- [[dinamica-del-solido-rigido-y-rotacion]] — Extiende las magnitudes angulares ($\theta, \omega, \alpha$) y el vínculo $v = |\omega| R$ a la dinámica de giro y la rodadura sin deslizamiento.
- [[campo-magnetico-y-fuerza-de-lorentz]] — Reutiliza el movimiento circular uniforme y el producto vectorial para describir órbitas circulares y helicoidales en un campo magnético uniforme.
- [[map-fisica-fg1]] — Establece las bases cinemáticas del primer bloque de Física General 1 antes de introducir fuerzas, energía y sistemas de partículas.

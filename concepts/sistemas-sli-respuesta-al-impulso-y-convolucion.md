---
area: senales-y-sistemas
subarea: analisis-temporal-y-sistemas-sli
secondary_areas: []
sources: [ssit]
status: seed
aliases:
  - sistema SLI
  - sistema LTI
  - respuesta impulsiva
  - respuesta al impulso
  - suma de convolución
  - integral de convolución
  - sistema inverso SLI
  - estabilidad BIBO en SLI
prerequisites:
  - "[[senales-basicas-impulso-escalon-y-exponenciales]]"
  - "[[sistemas-interconexion-y-propiedades]]"
updated: 2026-12-20
---

# Sistemas SLI: Respuesta al Impulso y Convolución

Probar cómo reacciona un equipo frente a cada posible señal de entrada es inviable en la práctica. Combinamos la descomposición en impulsos de [[senales-basicas-impulso-escalon-y-exponenciales]] con las dos propiedades clave de [[sistemas-interconexion-y-propiedades]]: **linealidad** e **invariancia temporal**. Así basta un único ensayo en el origen. La **respuesta al impulso** caracteriza por completo a un **sistema lineal e invariante (SLI)** y da la salida ante cualquier entrada mediante la **convolución**. Este operador fundamenta las ecuaciones de [[ecuaciones-diferenciales-y-en-diferencias-sli]] y el análisis en frecuencia.

## Intuición e Invariante

Un sistema lineal e invariante en el tiempo queda definido por su respuesta a un único pulso unitario en el instante cero, llamada respuesta impulsiva. Conocida esa huella, la convolución divide la entrada en impulsos ponderados, desplaza la respuesta impulsiva tras cada uno y suma todos sus ecos superpuestos.

Recuerda de [[senales-basicas-impulso-escalon-y-exponenciales]] que cualquier señal continua o discreta equivale a una suma o integral de impulsos desplazados. Recuerda también de [[sistemas-interconexion-y-propiedades]] que un sistema es lineal si respeta la superposición, e invariante si retrasar la entrada solo retrasa igual la salida.

Piensa en dar una sola palmada seca dentro de una catedral. El eco que escuchas durante los segundos siguientes es la huella acústica de la sala (su respuesta al impulso). Si un músico toca una melodía, cada nota genera una réplica de esa misma huella, escalada por su volumen y sumada a los ecos previos.

Por ejemplo, supón un sistema discreto cuya huella ante un único pulso unidad dura tres pasos: $[2, 1, 0.5]$. Si entra un pulso doble en el paso cero y uno triple en el uno, el primero da $[4, 2, 1]$. El segundo aporta $[0, 6, 3, 1.5]$, y sumando ambos obtenemos $[4, 8, 4, 1.5]$.

Dos invariantes gobiernan esta herramienta. Primero, la convolución es conmutativa y asociativa. Invertir el orden de entrada y huella da la misma salida, y encadenar filtros en serie equivale a convolucionar sus huellas en cualquier orden. Segundo, las propiedades físicas del sistema (memoria, causalidad, estabilidad e invertibilidad) se leen directamente en la forma de su respuesta al impulso.

## Formalismo Canónico

Sea $T\{\cdot\}$ un **sistema lineal e invariante en el tiempo (SLI)**, también llamado LTI (*Linear Time-Invariant*) en la bibliografía inglesa. Llamamos **respuesta impulsiva** (o **respuesta al impulso**) $h(\cdot)$ a la salida ante un impulso unitario en el origen: $h(t) = T\{\delta(t)\}$ en continuo y $h[n] = T\{\delta[n]\}$ en discreto. Aquí $\delta[n]$ vale $1$ en $n = 0$ y $0$ fuera, mientras $\delta(t)$ es la delta de Dirac (área unitaria concentrada en $t = 0$).

### Deducción de la suma e integral de convolución

Partimos de la representación en impulsos vista en [[senales-basicas-impulso-escalon-y-exponenciales]]. En tiempo discreto escribimos $x[n] = \sum_{k=-\infty}^{\infty} x[k]\,\delta[n - k]$ y aplicamos $T\{\cdot\}$ en dos pasos:

1. **Por linealidad:** sacamos los coeficientes $x[k]$ y el sumatorio fuera del operador $T\{\cdot\}$.

$$
y[n] = T\left\{\sum_{k=-\infty}^{\infty} x[k]\,\delta[n - k]\right\} = \sum_{k=-\infty}^{\infty} x[k]\,T\{\delta[n - k]\}
$$

2. **Por invarianza temporal:** la respuesta $h_k[n] = T\{\delta[n - k]\}$ a un impulso en $k$ es la huella en el origen desplazada $k$ pasos, es decir $h[n - k]$.

En tiempo continuo repetimos el mismo paso sobre la integral $x(t) = \int_{-\infty}^{\infty} x(\tau)\,\delta(t - \tau)\,d\tau$, donde $T\{\delta(t - \tau)\} = h(t - \tau)$.

> [!note] Operador de convolución en tiempo discreto y continuo
> La salida de cualquier sistema SLI se obtiene mediante la **suma de convolución** (en tiempo discreto) o la **integral de convolución** (en tiempo continuo). Ambas se denotan por el asterisco $*$:

$$
y[n] = x[n] * h[n] = \sum_{k=-\infty}^{\infty} x[k]\,h[n - k]
$$

$$
y(t) = x(t) * h(t) = \int_{-\infty}^{\infty} x(\tau)\,h(t - \tau)\,d\tau
$$

Aquí $n$ y $t$ son **parámetros fijos** que marcan el instante de la salida. En cambio, $k$ y $\tau$ son las variables mudas de suma o integración.

### Significado físico y método gráfico por tramos

Si expandimos la suma discreta, observamos cómo cada salida mezcla pasado, presente y futuro de la entrada ponderados por $h$:

$$
y[n] = \dots + x[n - 2]h[2] + x[n - 1]h[1] + x[n]h[0] + x[n + 1]h[-1] + x[n + 2]h[-2] + \dots
$$

Por tanto, $h[m]$ mide el peso que tiene sobre la salida actual $y[n]$ la muestra ocurrida $m$ pasos antes ($x[n - m]$). Si $m > 0$ pesa muestras pasadas; si $m < 0$ pesa muestras futuras.

Para calcular $y(t) = x(t) * h(t)$ o $y[n] = x[n] * h[n]$ sin errores de límites, seguimos cinco pasos ordenados sobre el eje auxiliar $\tau$ (o $k$):

1. Fijamos una señal como estática, $x(\tau)$, y tomamos la otra como móvil, $h(\tau)$.
2. Formamos $h(t - \tau) = h\big(-(\tau - t)\big)$ siguiendo el orden de las transformaciones temporales: primero reflejamos $h(-\tau)$ y luego desplazamos $+t$ unidades, situando el origen de $h$ en $\tau = t$.
3. Deslizamos $t$ de $-\infty$ a $+\infty$ para detectar los **tramos** (intervalos de $t$ con los mismos límites de solapamiento).
4. En cada tramo, multiplicamos $x(\tau)\,h(t - \tau)$ e integramos (o sumamos) solo donde ambas señales son no nulas.
5. Reunimos los tramos usando el **escalón unidad** $u(\cdot)$ ($0$ para argumento negativo y $1$ desde cero) o llaves por intervalos.

![[assets/sistemas-sli-respuesta-al-impulso-y-convolucion-grafica.svg]]

**Ejemplo resuelto (convolución continua y discreta por tramos):**

Sea el caso continuo con pulso $x(t) = u(t) - u(t - 2)$ (vale $1$ en $[0, 2]$) y huella causal $h(t) = e^{-t}u(t)$. Al dibujar $h(t - \tau) = e^{-(t-\tau)}u(t - \tau)$, esta solo es no nula para $\tau \le t$. Distinguimos tres tramos según la posición de $t$:

**Tramo 1 ($t < 0$):** no hay solapamiento con $[0, 2]$, luego $y(t) = 0$.

**Tramo 2 ($0 \le t < 2$):** ambas señales se solapan en el intervalo $\tau \in [0, t]$:

$$
y(t) = \int_{0}^{t} 1 \cdot e^{-(t - \tau)}\,d\tau = e^{-t}\left[e^{\tau}\right]_{0}^{t} = 1 - e^{-t}
$$

**Tramo 3 ($t \ge 2$):** $h(t - \tau)$ cubre por completo al pulso en $\tau \in [0, 2]$:

$$
y(t) = \int_{0}^{2} e^{-(t - \tau)}\,d\tau = e^{-t}\big(e^2 - 1\big)
$$

Para el caso discreto, toma $x[n] = \alpha^n u[n]$ y $h[n] = u[n]$. El producto $x[k]h[n - k]$ solo vive si $k \ge 0$ y $k \le n$. Para $n < 0$, $y[n] = 0$. Para $n \ge 0$, sumamos la serie geométrica finita $\sum_{k=0}^{n} \alpha^k = \frac{1 - \alpha^{n+1}}{1 - \alpha}$ si $\alpha \neq 1$ (y $n + 1$ si $\alpha = 1$). Si la suma llega a infinito ($\sum_{k=n_1}^{\infty} r^k$), solo converge cuando $|r| < 1$, valiendo $\frac{r^{n_1}}{1 - r}$.

### Propiedades algebraicas y soporte temporal de la convolución

El operador $*$ cumple las reglas de un álgebra lineal conmutativa que simplifica bloques en serie y paralelo. Recordemos que el **derivador ideal** calcula la pendiente instantánea y la **diferencia primera** resta cada muestra con la anterior:

| Propiedad | Identidad matemática | Impacto en sistemas SLI |
| :--- | :--- | :--- |
| **Conmutativa** | $x(\cdot) * y(\cdot) = y(\cdot) * x(\cdot)$ | Permite elegir la señal más simple para reflejar e intercambiar bloques SLI en serie |
| **Asociativa** | $(x(\cdot)*y(\cdot))*z(\cdot) = x(\cdot)*(y(\cdot)*z(\cdot))$ | Dos SLI en serie equivalen a un único SLI con $h_{\text{eq}}(\cdot) = h_1(\cdot) * h_2(\cdot)$ |
| **Distributiva** | $x(\cdot)*(y(\cdot)+z(\cdot)) = x(\cdot)*y(\cdot) + x(\cdot)*z(\cdot)$ | Dos SLI en paralelo equivalen a un único SLI con $h_{\text{eq}}(\cdot) = h_1(\cdot) + h_2(\cdot)$ |
| **Elemento neutro** | $x(\cdot) * \delta(\cdot) = x(\cdot)$ | El sistema identidad deja intacta la entrada ($h(t) = \delta(t)$ o $h[n] = \delta[n]$) |
| **Desplazamiento** | $x(\cdot) * \delta(\cdot - t_0) = x(\cdot - t_0)$ | Un retardo puro de $t_0$ (o $n_0$) tiene respuesta impulsiva $\delta(t - t_0)$ (o $\delta[n - n_0]$) |
| **Derivación / Diferencia** | $\frac{d}{dt}(x*y) = \frac{dx}{dt}*y = x*\frac{dy}{dt}$ (análogo con diferencia primera) | El derivador ideal tiene $h(t) = \frac{d\delta(t)}{dt}$ y la diferencia primera $h[n] = \delta[n] - \delta[n-1]$ |

Gracias a las propiedades asociativa y conmutativa, un filtro **ecualizador** que compensa el eco de una sala puede ir antes del altavoz en el equipo. Eso evita colocarlo después de la sala en cada oído. El resultado final coincide exactamente.

Llamamos **soporte** al intervalo temporal donde una señal toma valores distintos de cero. Si $x$ tiene soporte en $[t_1, t_2]$ (o $[n_1, n_2]$) y $h$ en $[t_3, t_4]$ (o $[n_3, n_4]$), el soporte de la salida queda acotado de inmediato:

$$
\text{Inicio: } t_i = t_1 + t_3 \;\; (n_i = n_1 + n_3), \qquad \text{Final: } t_f = t_2 + t_4 \;\; (n_f = n_2 + n_4)
$$

La duración continua vale $L_y = L_x + L_h = (t_2 - t_1) + (t_4 - t_3)$. En discreto, si una secuencia tiene $N_x = n_2 - n_1 + 1$ muestras y la otra $N_h = n_4 - n_3 + 1$ muestras (con extremos no nulos), la salida tiene $N_y = N_x + N_h - 1$ muestras. Por ejemplo, convolucionar dos pulsos rectangulares continuos de distinto ancho da un trapecio, y si miden igual da un triángulo de doble anchura.

### Propiedades de un sistema SLI a partir de $h$

Gracias a la convolución, ya no hace falta probar infinitas entradas para verificar las propiedades de [[sistemas-interconexion-y-propiedades]]; basta inspeccionar $h(\cdot)$:

> [!important] Criterios de diagnóstico directo sobre la respuesta impulsiva $h$
> - **Sin memoria:** $h(t) = K\,\delta(t)$ o $h[n] = K\,\delta[n]$ (solo pesa el instante actual $0$; en cuanto $h$ sea no nula fuera del origen, tiene memoria).
> - **Causalidad:** $h(t) = 0$ para todo $t < 0$, y $h[n] = 0$ para todo $n < 0$. Así la convolución nunca toca valores futuros de $x$.
> - **Estabilidad BIBO (*Bounded Input – Bounded Output*):** toda entrada acotada produce una salida acotada si y solo si $h$ es **absolutamente integrable** o **absolutamente sumable**. Es decir, su norma $L^1$ (área total) o $\ell^1$ (suma de módulos) es finita.
> - **Invertibilidad:** existe una respuesta impulsiva inversa $h_{\text{inv}}(\cdot)$ tal que la cascada de ambos equivale al impulso unidad: $h(\cdot) * h_{\text{inv}}(\cdot) = \delta(\cdot)$.

La condición necesaria y suficiente de estabilidad BIBO para sistemas SLI exige finitud en la integral o suma de módulos de $h$:

$$
\int_{-\infty}^{\infty} |h(t)|\,dt = C < \infty \qquad \text{(continuo)}, \qquad \sum_{n=-\infty}^{\infty} |h[n]| = C < \infty \qquad \text{(discreto)}
$$

Esta cota se demuestra de forma directa: si $|x(\tau)| \le A$ para todo $\tau$, entonces $|y(t)| \le A\int_{-\infty}^{\infty} |h(\tau)|\,d\tau = A C < \infty$. Recíprocamente, si la integral diverge, elegimos la entrada acotada $x(-\tau) = h^*(\tau)/|h(\tau)|$ donde $h(\tau) \neq 0$ (y $0$ fuera). En señales reales coincide con $\operatorname{sgn}(h(\tau))$ y hace diverger $y(0) = \int_{-\infty}^\infty |h(\tau)|\,d\tau$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos al operar convoluciones y diagnosticar $h$
> - **Derivar ambos factores en $\frac{d}{dt}(x * y)$:** la derivada de una convolución deriva **solo una** de las dos señales ($\frac{dx}{dt}*y = x*\frac{dy}{dt}$), nunca es una regla del producto.
> - **Confundir $h[n - k]$ con $h[k - n]$:** al dibujar $h[n - k]$ respecto a $k$, el signo negativo en $k$ **invierte** el sentido de $h$. El borde derecho pasa a la izquierda y el origen $0$ queda en $k = n$.
> - **Suponer que un SLI estable debe ser causal:** causalidad ($h = 0$ en tiempos negativos) y estabilidad ($\int |h| < \infty$) son independientes. Sea $\Pi(t)$ el pulso rectangular unidad en $(-0.5, 0.5)$: $h(t) = \Pi(t)$ es estable pero no causal, mientras $h(t) = e^t u(t)$ es causal pero inestable.
> - **Calcular el soporte discreto sumando longitudes sin restar $1$:** dos secuencias de $3$ muestras cada una producen $3 + 3 - 1 = 5$ muestras de salida, no $6$. En cambio, en continuo las duraciones sí suman $L_x + L_h$.

En procesado digital, calcular la suma de convolución directa exige un coste computacional proporcional al producto de ambas longitudes, $\mathcal{O}(N_x N_h)$. Por eso, en los temas de Fourier, transformamos la señal de entrada $X$, la respuesta $H$ y la salida $Y$ a frecuencia. Allí la convolución temporal pasa a ser un producto de espectros ($Y = X \cdot H$), ahorrando operaciones.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** deduce la convolución primero en discreto y luego en continuo. Enfatiza el cálculo gráfico por tramos, la unión con escalones, el soporte $[t_1+t_3, t_2+t_4]$ y las pruebas sobre $h$. Reserva el cálculo de $h_{\text{inv}}$ para Fourier, Laplace y Z.
- **Análisis de Circuitos (IACR):** en una red lineal inicialmente descargada, la respuesta al impulso $h(t)$ coincide con la derivada de la respuesta al escalón ($h(t) = \frac{d}{dt}s(t)$). Eso enlaza directamente las exponenciales de [[circuitos-de-primer-orden-rc-y-rl]] con la convolución.
- **Acústica y Procesado Digital de Señales:** denomina *respuesta al impulso de sala* (RIR) a la firma $h(t)$ de un recinto, que permite simular reverberación real convolucionando cualquier audio seco.

## Conceptos Relacionados

- [[senales-continuas-discretas-y-transformaciones]] — Define el orden de reflexión y desplazamiento temporal empleado al construir $h(t - \tau)$ y los operadores básicos de pendiente y área.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Aporta las deltas de Dirac $\delta(t)$ y Kronecker $\delta[n]$, la propiedad de tamizado y la derivada de discontinuidades esenciales para deducir la convolución.
- [[sistemas-interconexion-y-propiedades]] — Define las conexiones serie y paralelo junto con las seis propiedades generales que aquí se traducen directamente a condiciones sobre $h$.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Aplica la condición de reposo inicial para convertir ecuaciones diferenciales y en diferencias en sistemas SLI de respuesta impulsiva finita (FIR) o infinita (IIR).
- [[circuitos-de-primer-orden-rc-y-rl]] — Proporciona ejemplos físicos causales y estables de respuesta impulsiva exponencial $h(t) = \frac{1}{\tau}e^{-t/\tau}u(t)$, donde $\tau$ es la constante de tiempo.
- [[autofunciones-sli-y-series-de-fourier]] — Demuestra que las exponenciales complejas atraviesan la convolución solo multiplicadas por $H(j\omega)$, abriendo el análisis espectral.
- [[transformada-de-fourier-continua-y-propiedades]] — Sustituye la integral de convolución temporal por un producto directo de espectros $Y(j\omega) = X(j\omega)H(j\omega)$ en sistemas estables.
- [[transformada-de-laplace-bilateral-y-roc]] — Extiende la transformación de la convolución al producto $X(s)H(s)$ cuando las señales o respuestas impulsivas crecen y carecen de TF.
- [[enventanado-temporal-y-filtros-continuos]] — Resuelve la ecuación de invertibilidad $h * h_{\text{inv}} = \delta$ en frecuencia y traduce la estabilidad BIBO a polos en el semiplano izquierdo.
- [[enventanado-y-filtros-en-tiempo-discreto]] — Traslada las condiciones temporales de causalidad y estabilidad BIBO de $h[n]$ al interior del círculo unidad en filtros discretos.
- [[transformada-z-bilateral-y-roc]] — Extiende la convolución discreta al producto $X(z)H(z)$ cuando la respuesta al impulso o la entrada divergen sobre la circunferencia unidad.
- [[series-numericas-y-criterios-de-convergencia]] — Fundamenta la condición de estabilidad BIBO discreta ($\sum |h[n]| < \infty$) como convergencia absoluta de una serie numérica.
- [[integral-de-riemann-y-aplicaciones]] — Fundamenta la integral de convolución sobre tramos acotados y explica por qué modificar una señal en puntos aislados no cambia la salida del sistema.
- [[integrales-impropias-y-convergencia]] — Fundamenta la condición de estabilidad BIBO continua ($\int_{-\infty}^{\infty} |h(t)|\,dt < \infty$) como convergencia absoluta de una integral impropia de primera especie.
- [[analisis-en-plano-z-estabilidad-y-z-unilateral]] — Traduce directamente los criterios temporales de causalidad, estabilidad BIBO e invertibilidad de $h[n]$ a regiones de convergencia respecto a $|z| = 1$.
- [[map-ssit]] — Ubica la caracterización impulsiva y la convolución como el núcleo central del bloque de sistemas SLI en el dominio del tiempo.

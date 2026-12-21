---
area: senales-y-sistemas
subarea: fourier-y-analisis-espectral
secondary_areas: []
sources:
  - ssit
status: seed
aliases:
  - enventanado discreto
  - fuga espectral discreta
  - resolución espectral discreta
  - filtro discreto ideal
  - respuesta en frecuencia discreta
  - filtro paso alto discreto
  - filtro paso bajo discreto
  - filtros EDLCC discretos
  - círculo unidad
  - fase mínima discreta
prerequisites:
  - "[[transformada-de-fourier-en-tiempo-discreto-dtft]]"
  - "[[enventanado-temporal-y-filtros-continuos]]"
  - "[[ecuaciones-diferenciales-y-en-diferencias-sli]]"
  - "[[sistemas-sli-respuesta-al-impulso-y-convolucion]]"
updated: 2026-12-21
---

# Enventanado y Filtros en Tiempo Discreto

Al analizar audio digital con la **Transformada de Fourier en Tiempo Discreto (DTFT)** de [[transformada-de-fourier-en-tiempo-discreto-dtft]], ningún equipo puede capturar infinitas muestras. Además, los filtros ideales continuos que cortan frecuencias en seco tampoco son realizables en [[enventanado-temporal-y-filtros-continuos]]. Aquí trasladamos ambos límites físicos al dominio discreto de las secuencias. Calculamos cuántas muestras hacen falta para separar tonos cercanos y usamos [[ecuaciones-diferenciales-y-en-diferencias-sli]] para construir filtros digitales causales, estables e invertibles.

## Intuición e Invariante

Observar una secuencia durante un número finito de muestras equivale a multiplicarla por una ventana. Esto ensancha cada pico espectral y levanta crestas laterales que ocultan tonos débiles. Para filtrar sin predecir el futuro, las ecuaciones en diferencias aproximan los filtros ideales. Usan coeficientes recursivos cuyas raíces quedan acotadas para que todo eco decaiga.

Recuerda de [[transformada-de-fourier-en-tiempo-discreto-dtft]] que multiplicar secuencias equivale a **convolucionar de forma periódica** (deslizar y mezclar una curva con otra sobre una vuelta completa de frecuencia). Recuerda también de [[ecuaciones-diferenciales-y-en-diferencias-sli]] qué exige un **sistema lineal e invariante (SLI)** causal sin memoria previa. Puede ser de **respuesta al impulso finita (FIR)** o **infinita recursiva (IIR)**. Por último, [[enventanado-temporal-y-filtros-continuos]] muestra que un filtro sin distorsión solo escala y retrasa la señal.

Imagina analizar dos notas musicales cercanas leyendo solo diez muestras de un archivo de audio. Esa captura tan breve mezcla ambas notas en un único bulto ancho. Si tomas cien muestras, los picos se estrechan y aparecen separados con claridad. Cuando una nota suena mucho más fuerte, sus ondas de borde tapan a la nota suave. Suavizar los extremos de la ventana apaga esos bordes a costa de ensanchar algo el pico principal.

Por ejemplo, un filtro recursivo sencillo que promedia la entrada con parte de su salida anterior suaviza cambios bruscos entre muestras vecinas. No corta frecuencias en seco, pero funciona muestra a muestra de forma causal y estable.

Dos invariantes gobiernan el procesado discreto. Primero, **la ventana fija el límite de resolución**: separar dos frecuencias cercanas exige capturar tantas muestras como el inverso de su distancia angular. Segundo, **la estabilidad causal en secuencias exige raíces acotadas dentro de una frontera circular**, a diferencia del plano continuo. Lograr un filtro inverso estable sin adelantos futuros impone la misma restricción de acotamiento sobre las raíces que anulan la entrada.

## Formalismo Canónico

### Enventanado temporal: resolución y fuga espectral en secuencias

Supongamos que observamos una secuencia $x[n]$ entre $-N$ y $N$ ($L = 2N + 1$ muestras). Modelamos esa captura multiplicando por una **ventana rectangular** simétrica $w[n]$ ($1$ si $|n| \le N$ y $0$ fuera). Por la propiedad de modulación de la DTFT en [[transformada-de-fourier-en-tiempo-discreto-dtft]], el espectro observado convoluciona periódicamente ambos espectros sobre un periodo contiguo cualquiera $\theta = \langle 2\pi \rangle$ (como $[-\pi, \pi)$):

$$
x_w[n] = x[n]\,w[n] \quad \stackrel{\mathcal{F}}{\longleftrightarrow} \quad X_w(e^{j\Omega}) = \frac{1}{2\pi}\int_{\theta = \langle 2\pi \rangle} X(e^{j\theta})\,W(e^{j(\Omega - \theta)})\,d\theta
$$

Al enventanar una sinusoide compleja pura $x[n] = e^{j\Omega_0 n}$, sus **deltas** ideales (impulsos concentrados en $\Omega_0$) desaparecen. En su lugar aparece el **núcleo periódico de Dirichlet** (la DTFT de $w[n]$) centrado en $\Omega_0$:

$$
X_w(e^{j\Omega}) = W(e^{j(\Omega - \Omega_0)}) = \frac{\sin\left(\frac{(\Omega - \Omega_0)(2N + 1)}{2}\right)}{\sin\left(\frac{\Omega - \Omega_0}{2}\right)}
$$

Esta curva genera dos límites medibles en todo análisis espectral discreto:
1. **Resolución espectral (lóbulo principal):** los primeros ceros junto a $\Omega_0$ caen en $\Omega_0 \pm \frac{2\pi}{2N + 1}$. Si medimos dos tonos iguales en $\Omega_0$ y $\Omega_1$, podremos separarlos cuando el primer cero derecho de $\Omega_0$ alcance al menos el izquierdo de $\Omega_1$. Es decir, $\Omega_0 + \frac{2\pi}{2N_{\min}+1} = \Omega_1 - \frac{2\pi}{2N_{\min}+1}$:

$$
L_{\min} = 2N_{\min} + 1 = \frac{4\pi}{|\Omega_1 - \Omega_0|} \qquad \Longrightarrow \qquad N_{\min} = \frac{2\pi}{|\Omega_1 - \Omega_0|} - \frac{1}{2} \approx \frac{2\pi}{|\Omega_1 - \Omega_0|}
$$

2. **Fuga espectral e interferencia (lóbulos secundarios):** los cortes bruscos de $w[n]$ en $\pm N$ producen crestas laterales altas que ocultan tonos débiles. Una **ventana suavizada** (triangular de Bartlett o coseno de Hann) reduce esa fuga lateral, pero duplica aproximadamente el ancho del lóbulo central.

![[assets/enventanado-y-filtros-en-tiempo-discreto-resolucion-y-filtros.svg]]

### Respuesta en frecuencia, distorsión y filtros discretos ideales

Recordemos de [[sistemas-sli-respuesta-al-impulso-y-convolucion]] que $h[n]$ es la **respuesta al impulso** (salida ante un pulso unitario en $n = 0$). Un sistema SLI discreto cumple la **estabilidad BIBO** (*Bounded-Input Bounded-Output*: toda entrada acotada genera salida acotada) si $\sum_{n=-\infty}^{\infty}|h[n]| < \infty$. En ese caso la salida cumple $Y(e^{j\Omega}) = H(e^{j\Omega})X(e^{j\Omega})$, donde $H(e^{j\Omega})$ es la **respuesta en frecuencia** $2\pi$-periódica. Si $h[n]$ es real, $H(e^{j\Omega})$ es **hermítica** ($H(e^{-j\Omega}) = H^*(e^{j\Omega})$, siendo $^*$ el conjugado complejo). Así, la **respuesta en amplitud** $|H(e^{j\Omega})|$ es par y la **respuesta en fase** $\arg H(e^{j\Omega})$ es impar. Los saltos de $2\pi$ al dibujar la fase en $(-\pi, \pi)$ no son discontinuidades reales, sino pliegues del ángulo cada vuelta.

Un sistema discreto **sin distorsión** aplica una ganancia $K > 0$ y un retardo entero $n_0 \in \mathbb{Z}$ ($y[n] = K x[n - n_0]$). Eso exige $|H(e^{j\Omega})| = K$ y fase lineal $\arg H(e^{j\Omega}) = -\Omega n_0$ en $[-\pi, \pi)$. Mediante la **transformada inversa** $\mathcal{F}^{-1}$ distinguimos dos tareas. El **problema directo** calcula la salida ($y = \mathcal{F}^{-1}\{H\cdot X\}$) y la **identificación de sistemas** deduce el filtro ($h = \mathcal{F}^{-1}\{Y/X\}$).

Definimos el **seno cardinal normalizado** $\operatorname{sinc}(v) = \frac{\sin(\pi v)}{\pi v}$ ($v \neq 0$) con $\operatorname{sinc}(0) = 1$, y la **delta de Kronecker** $\delta[n]$ ($1$ en $n = 0$ y $0$ fuera).

> [!note] Filtros discretos ideales en el periodo principal $[-\pi, \pi)$ (fase nula)
> Todas las respuestas se repiten cada $2\pi$; a diferencia del caso continuo, el filtro paso alto termina en $\pm\pi$:
> - **Paso bajo ideal (LP):** deja pasar $|\Omega| < W$ ($0 < W < \pi$) con ganancia $1$ y anula $W < |\Omega| \le \pi$. Su respuesta impulsiva es $h_{\text{LP}}[n] = \frac{\sin(Wn)}{\pi n} = \frac{W}{\pi}\operatorname{sinc}\big(\frac{Wn}{\pi}\big)$ (con $h_{\text{LP}}[0] = \frac{W}{\pi}$).
> - **Paso banda ideal (BP):** deja pasar $\Omega_1 < |\Omega| < \Omega_2$ (ancho $W = \Omega_2 - \Omega_1$, centro $\Omega_c = \frac{\Omega_1 + \Omega_2}{2}$), con $h_{\text{BP}}[n] = \frac{\sin(\Omega_2 n) - \sin(\Omega_1 n)}{\pi n} = 2\frac{\sin(\frac{W}{2}n)}{\pi n}\cos(\Omega_c n)$.
> - **Paso alto ideal (HP):** deja pasar $W < |\Omega| \le \pi$ y bloquea $|\Omega| < W$. Equivale a trasladar un paso bajo de ancho $\pi - W$ hasta $\pi$ multiplicando su respuesta al impulso por $e^{j\pi n} = (-1)^n$, o bien $h_{\text{HP}}[n] = \delta[n] - \frac{\sin(Wn)}{\pi n}$.

Ningún filtro ideal es realizable en tiempo real porque $h[n]$ es infinita y **no causal** ($h[n] \neq 0$ para $n < 0$). En la práctica se aproximan dentro de bandas de tolerancia usando **ventanas causales retardadas** (filtros FIR) o cocientes racionales (filtros IIR).

### Filtros definidos por ecuaciones en diferencias, polos, ceros e invertibilidad

Partimos de una **ecuación en diferencias lineal de coeficientes constantes (EDLCC)** de orden $N$ bajo **reposo inicial** (memoria nula antes de llegar la entrada). Si además cumple estabilidad BIBO ($\sum |h[n]| < \infty$), existe su DTFT:

$$
\sum_{k=0}^{N} a_k\,y[n - k] = \sum_{l=0}^{M} b_l\,x[n - l] \quad \Longrightarrow \quad H(e^{j\Omega}) = \frac{Y(e^{j\Omega})}{X(e^{j\Omega})} = \frac{\sum_{l=0}^{M} b_l\,e^{-j\Omega l}}{\sum_{k=0}^{N} a_k\,e^{-j\Omega k}}
$$

Se usan polinomios en $\xi = e^{-j\Omega}$ porque toda potencia $(e^{-j\Omega})^k$ garantiza la periodicidad $2\pi$. Para descomponer $H(e^{j\Omega})$ en fracciones simples introducimos la variable compleja $z$ (tal que $\xi = z^{-1}$ y sobre el círculo unidad $z = e^{j\Omega}$):

1. **División si $M \ge N$:** dividimos numerador entre denominador en $\xi = z^{-1}$. Extraemos un cociente $\sum_{k=0}^{M-N} C_k z^{-k}$ (parte FIR causal) y un resto propio $H'(e^{j\Omega})$ de grado menor que $N$.
2. **Polos y fracciones simples:** normalizamos $a_0 \neq 0$ y hallamos los **polos** $p_i$ (raíces que anulan el denominador en $z$, con multiplicidad $m_i$). El denominador queda $\prod_{i=1}^{r}(1 - p_i z^{-1})^{m_i}$. Recordando el **escalón unidad** $u[n]$ ($1$ si $n \ge 0$ y $0$ si $n < 0$), invertimos cada término usando la tabla de la DTFT:

$$
H(e^{j\Omega}) = \sum_{k=0}^{M-N} C_k\,e^{-j\Omega k} + \sum_{i=1}^{r}\sum_{q=1}^{m_i} \frac{A_{i q}}{(1 - p_i e^{-j\Omega})^q} \quad \stackrel{\mathcal{F}^{-1}}{\longleftrightarrow} \quad h[n] = \sum_{k=0}^{M-N} C_k\,\delta[n - k] + \sum_{i=1}^{r}\sum_{q=1}^{m_i} A_{i q}\binom{n + q - 1}{q - 1}p_i^n\,u[n]
$$

Cuando $M < N$, no hay cociente FIR y todos los términos $C_k$ desaparecen. Los residuos $A_{i q}$ derivan respecto a $\xi = z^{-1}$: $A_{i q} = \frac{(-p_i)^{-(m_i - q)}}{(m_i - q)!}\left.\frac{d^{m_i - q}}{d(z^{-1})^{m_i - q}}\big[(1 - p_i z^{-1})^{m_i} H'(z)\big]\right|_{z^{-1} = p_i^{-1}}$. Para polos simples ($m_i = 1$) basta $A_{i1} = \big[(1 - p_i z^{-1})H'(z)\big]_{z = p_i}$.

> [!important] Criterios en el diagrama polo-cero del plano complejo $z$ (círculo unidad $|z| = 1$)
> Marcamos cada polo $p_i$ con $\times$ y cada **cero** $z_r$ (raíz que anula el numerador) con $\circ$ en la variable compleja $z$:
> - **Causalidad + estabilidad BIBO:** cada exponencial $p_i^n u[n]$ es absolutamente sumable si y solo si **todos los polos caen dentro del círculo unidad** ($|p_i| < 1$).
> - **Filtro inverso causal y estable BIBO ($H_{\text{inv}} = 1/H$):** invertir intercambia polos y ceros. Además no debe haber retardos puros iniciales ($b_0 \neq 0$, sin ceros en $z = \infty$). Bajo esa condición, el inverso resulta causal y estable si **todos los ceros caen dentro del círculo unidad** ($|z_r| < 1$, **fase mínima**).

**Ejemplo resuelto (filtro IIR de segundo orden y su filtro inverso):** sea el sistema causal con reposo inicial $y[n] - \frac{1}{6}y[n - 1] - \frac{1}{6}y[n - 2] = x[n]$.
1. *Respuesta en frecuencia:* aplicamos la DTFT con la propiedad del retardo:

$$
H(e^{j\Omega}) = \frac{1}{1 - \frac{1}{6}e^{-j\Omega} - \frac{1}{6}e^{-j2\Omega}} = \frac{1}{\left(1 - \frac{1}{2}e^{-j\Omega}\right)\left(1 + \frac{1}{3}e^{-j\Omega}\right)}
$$

2. *Polos, estabilidad y fracciones simples:* con $\xi = z^{-1} = e^{-j\Omega}$, los factores se anulan en $1 - \frac{1}{2}\xi = 0$ ($p_1 = \frac{1}{2}$) y $1 + \frac{1}{3}\xi = 0$ ($p_2 = -\frac{1}{3}$). Ambos cumplen $|p_i| < 1$, dentro del círculo unidad. Por tanto el filtro es causal y estable BIBO. Descomponemos en $\frac{A_{11}}{1 - \frac{1}{2}\xi} + \frac{A_{21}}{1 + \frac{1}{3}\xi}$:

$$
A_{11} = \left.\frac{1}{1 + \frac{1}{3}\xi}\right|_{\xi = 2} = \frac{3}{5}, \qquad A_{21} = \left.\frac{1}{1 - \frac{1}{2}\xi}\right|_{\xi = -3} = \frac{2}{5} \qquad \Longrightarrow \qquad h[n] = \frac{3}{5}\left(\frac{1}{2}\right)^n u[n] + \frac{2}{5}\left(-\frac{1}{3}\right)^n u[n]
$$

3. *Filtro inverso:* $H_{\text{inv}}(e^{j\Omega}) = 1 - \frac{1}{6}e^{-j\Omega} - \frac{1}{6}e^{-j2\Omega}$ carece de polos fuera de $z = 0$. Su inversa es un filtro FIR causal y estable: $h_{\text{inv}}[n] = \delta[n] - \frac{1}{6}\delta[n - 1] - \frac{1}{6}\delta[n - 2]$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en enventanado y filtros discretos
> - **Confundir raíces en $e^{-j\Omega}$ y polos en $z$:** si $\rho_i$ anula el denominador en $\xi = e^{-j\Omega}$, la base exponencial vale $p_i = \rho_i^{-1}$. Así, la estabilidad exige $|\rho_i| > 1$ en $\xi$, que equivale a $|p_i| < 1$ dentro del círculo unidad en el plano $z$.
> - **Asumir causalidad al implementar un filtro ideal o retardo fraccionario:** truncar $H_{\text{LP}}(e^{j\Omega})$ en $[-\pi, \pi)$ produce una respuesta $\operatorname{sinc}$ infinita y no causal. En tiempo real debes multiplicarla por una ventana finita y desplazarla un retardo $N$ para volverla causal.
> - **Tratar un salto de $2\pi$ en $\arg H(e^{j\Omega})$ como discontinuidad física:** al dibujar la fase envuelta en $(-\pi, \pi)$, el trazo salta entre $-\pi$ y $+\pi$. Sin embargo, la fase real desenrollada (como la fase lineal $-\Omega n_0$) es continua.
> - **Aplicar DTFT a filtros inestables ($|p_i| \ge 1$):** si un polo causal sale del círculo unidad, $\sum |h[n]|$ diverge y $H(e^{j\Omega})$ no existe. Su análisis requiere la Transformada Z con su región de convergencia.

En el diseño práctico de filtros digitales, los **FIR** aseguran estabilidad y fase lineal exacta (por simetría de coeficientes), aunque exigen órdenes $M$ altos. Los **IIR** recursivos logran cortes pronunciados con pocos coeficientes. Sin embargo, tienen fase no lineal y sufren errores de **cuantización** (redondeo numérico con precisión finita) que pueden desestabilizar polos próximos al círculo unidad.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** estudia el enventanado discreto y los filtros EDLCC primero mediante la DTFT. *(Nota de notación en SSIT: las diapositivas llaman $\rho_i$ a las raíces en $e^{-j\Omega}$ y $\sigma_i$ a su orden. Luego dibujan $\rho_i^{-1}$ en $e^{j\Omega}$. Aquí usamos $p_i = \rho_i^{-1}$ directamente como polos en el plano complejo $z$ y $m_i$ como multiplicidad para unificar el lenguaje con Transformada Z).*
- **Procesado Digital de Señales (PDS):** amplía el diseño FIR con ventanas parametrizables (Hamming, Blackman, Kaiser). También realiza análisis tiempo-frecuencia mediante la **Transformada de Fourier en Tiempo Corto (STFT)**. También diseña filtros IIR discretizando prototipos continuos de Butterworth o Chebyshev.
- **Sistemas Digitales y Microprocesadores:** ejecuta estos algoritmos en coma fija o flotante. Para evitar que el redondeo numérico vuelva inestables polos cercanos a $|z| = 1$, divide los filtros IIR largos en secciones de segundo orden.

## Conceptos Relacionados

- [[transformada-de-fourier-en-tiempo-discreto-dtft]] — Aporta la definición de la DTFT, la convolución circular espectral para el enventanado y la tabla de exponenciales que invierte las fracciones simples.
- [[enventanado-temporal-y-filtros-continuos]] — Desarrolla la contraparte en tiempo continuo (lóbulo $\operatorname{sinc}$, filtros ideales, diagrama polo-cero en $j\omega$ y fase mínima en el semiplano izquierdo).
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Formula las ecuaciones en diferencias bajo reposo inicial y separa estructuralmente las familias FIR e IIR.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Establece la condición temporal de estabilidad BIBO ($\sum|h[n]| < \infty$) y causalidad ($h[n]=0$ para $n<0$) verificadas aquí en el círculo unidad.
- [[muestreo-no-ideal-y-procesado-discreto-de-continuos]] — Muestra cómo aproximar un filtro continuo $H_c(j\omega)$ truncándolo en $[-\pi, \pi)$ y por qué el retardo fraccionario resultante requiere enventanarse.
- [[analisis-en-plano-z-estabilidad-y-z-unilateral]] — Extiende el diagrama polo-cero de filtros EDLCC fuera de $|z| = 1$ para estudiar respuestas inestables, no causales y condiciones iniciales mediante Transformada Z.
- [[map-ssit]] — Completa el análisis de Fourier en tiempo discreto y prepara su generalización al plano complejo mediante la Transformada Z.

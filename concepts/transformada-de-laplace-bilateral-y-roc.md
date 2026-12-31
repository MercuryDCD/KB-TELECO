---
area: senales-y-sistemas
subarea: laplace-z-y-muestreo
secondary_areas:
  - matematicas
sources:
  - ssit
status: seed
aliases:
  - transformada de Laplace bilateral
  - TL
  - TL bilateral
  - región de convergencia
  - ROC
  - plano s
  - transformada inversa de Laplace
  - integral de Bromwich
prerequisites:
  - "[[transformada-de-fourier-continua-y-propiedades]]"
  - "[[senales-basicas-impulso-escalon-y-exponenciales]]"
  - "[[sistemas-sli-respuesta-al-impulso-y-convolucion]]"
updated: 2026-12-21
---

# Transformada de Laplace Bilateral y Región de Convergencia

La [[transformada-de-fourier-continua-y-propiedades]] descompone ondas en frecuencias puras, pero exige que la señal se apague rápido y tenga área absoluta finita. Sin embargo, las señales crecientes como una rampa lineal o la salida de un sistema inestable rompen ese límite. La **Transformada de Laplace bilateral** resuelve este problema amortiguando primero la señal con una exponencial antes de calcular su espectro. Esta extensión al **plano complejo** (números con parte real e imaginaria) permite estudiar sistemas **causales** (sin reacción previa a la entrada) o inestables en [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]].

## Intuición e Invariante

La Transformada de Laplace amplía el análisis de Fourier multiplicando la señal por un amortiguamiento exponencial antes de extraer sus frecuencias. Como señales distintas comparten la misma fórmula algebraica, hace falta indicar siempre la franja de amortiguamiento donde converge la integral para evitar ambigüedades.

Recuerda de [[transformada-de-fourier-continua-y-propiedades]] que una señal tiene espectro clásico cuando su área absoluta total es finita. Recuerda también de [[senales-basicas-impulso-escalon-y-exponenciales]] que una exponencial real puede crecer hacia el futuro o caer a cero según su exponente. En [[sistemas-sli-respuesta-al-impulso-y-convolucion]] viste además que encadenar bloques desliza, multiplica e integra sus respuestas al pulso (operación llamada **convolución**).

Imagina grabar un silbido en una sala donde el eco duplica su volumen cada segundo. Como la señal explota hacia el infinito, no puedes medir su espectro clásico. El truco consiste en multiplicar la grabación por un atenuador que divida la amplitud por cuatro cada segundo. Ahora el producto cae rápido a cero y admite espectro; al final del cálculo, basta deshacer esa atenuación artificial.

Por ejemplo, una señal que vale uno desde el instante cero y cero antes tiene área infinita. Si la multiplicas por un factor que cae a la mitad cada segundo, su área total se vuelve finita. Si la atenuación es demasiado débil o apunta en sentido contrario, la integral vuelve a divergir.

Dos invariantes ordenan esta herramienta. Primero, **la fórmula algebraica por sí sola es ambigua**. Dos señales opuestas producen la misma fracción, y la zona de convergencia decide cuál es. Segundo, **Fourier es un corte vertical dentro de Laplace**. Cuando esa zona incluye el eje sin atenuación, la Transformada de Fourier existe y coincide con ese corte.

## Formalismo Canónico

Para extender Fourier a señales crecientes, construimos una señal auxiliar amortiguada y agrupamos amortiguamiento y oscilación en una única variable compleja.

### Definición bilateral, vínculo con Fourier e inversión

Sea $x(t)$ una señal continua en el tiempo. La multiplicamos por una exponencial real $e^{-\sigma t}$ para controlar su crecimiento, donde $\sigma$ es una constante real. Usamos $\sigma > 0$ para frenar crecimientos hacia $t \to +\infty$, y $\sigma < 0$ hacia $t \to -\infty$.

Ahora aplicamos la **Transformada de Fourier (TF)** (la integral con núcleo $e^{-j\omega t}$, donde $\omega$ es la pulsación angular y $j^2 = -1$) a la señal amortiguada $x_d(t) = x(t)e^{-\sigma t}$. Los dos exponentes se combinan en $e^{-(\sigma + j\omega)t}$. Si definimos la variable compleja $s = \sigma + j\omega$, donde $\sigma = \operatorname{Re}\{s\}$ es la **parte real**, obtenemos la **Transformada de Laplace (TL) bilateral**. Aquí $\omega = \operatorname{Im}\{s\}$ es la **parte imaginaria** (pulsación angular en radianes por segundo).

> [!note] Par de la Transformada de Laplace bilateral (análisis y síntesis)
> La **Transformada de Laplace bilateral** $\mathcal{L}\{x(t)\} = X(s)$ queda definida por su fórmula junto a su **Región de Convergencia (ROC, del inglés *Region of Convergence*)**. Esta región reúne los valores de $s$ donde la integral converge entre dos cotas reales $\sigma_1$ y $\sigma_2$ (pudiendo ser $\sigma_1 = -\infty$ o $\sigma_2 = +\infty$):

$$
X(s) = \mathcal{L}\{x(t)\} = \int_{-\infty}^{\infty} x(t)\,e^{-st}\,dt, \qquad \text{ROC}: \;\sigma_1 < \operatorname{Re}\{s\} < \sigma_2
$$

$$
x(t) = \mathcal{L}^{-1}\{X(s)\} = \frac{1}{2\pi j}\int_{\sigma - j\infty}^{\sigma + j\infty} X(s)\,e^{st}\,ds \qquad \text{(para cualquier } \sigma \text{ dentro de la ROC)}
$$

La expresión inversa se llama **integral de Bromwich**. Recorre una recta vertical fija $\operatorname{Re}\{s\} = \sigma$ dentro de la ROC dejando variar $\omega$ de $-\infty$ a $+\infty$. En la práctica invertimos $X(s)$ mediante fracciones simples y tablas de pares junto con su ROC.

El enlace con la TF aparece al evaluar sobre el **eje imaginario** ($s = j\omega$, es decir $\sigma = 0$), donde $e^{-\sigma t} = 1$:

$$
X(j\omega) = \left.X(s)\right|_{s = j\omega} \quad \Longleftrightarrow \quad \text{el eje } \operatorname{Re}\{s\} = 0 \text{ pertenece a la ROC}
$$

Si la ROC no contiene al eje $\operatorname{Re}\{s\} = 0$, la señal puede poseer TL pero carece de TF clásica.

### Geometría y reglas de la Región de Convergencia (ROC)

La integral de convergencia absoluta $\int_{-\infty}^{\infty} |x(t)e^{-\sigma t}|\,dt$ depende solo de $\sigma = \operatorname{Re}\{s\}$, nunca de $\omega$. Por eso la ROC en el **plano complejo $s$** (eje horizontal $\sigma$, eje vertical $j\omega$) se compone de franjas paralelas al eje imaginario.

Comparemos dos señales usando el **escalón unidad** $u(t)$ ($0$ si $t < 0$, $1$ si $t > 0$) y un parámetro complejo cualquiera $a$ ($a \in \mathbb{C}$):
1. **Exponencial causal (lado derecho):** $x_1(t) = e^{-at}u(t)$. Su integral $\int_0^{\infty} e^{-(s+a)t}\,dt$ converge si $\operatorname{Re}\{s + a\} > 0$:

$$
\mathcal{L}\big\{e^{-at}u(t)\big\} = \frac{1}{s + a}, \qquad \text{ROC}: \;\operatorname{Re}\{s\} > -\operatorname{Re}\{a\}
$$

2. **Exponencial anticausal (lado izquierdo):** $x_2(t) = -e^{-at}u(-t)$. Su integral $-\int_{-\infty}^{0} e^{-(s+a)t}\,dt$ converge si $\operatorname{Re}\{s + a\} < 0$:

$$
\mathcal{L}\big\{-e^{-at}u(-t)\big\} = \frac{1}{s + a}, \qquad \text{ROC}: \;\operatorname{Re}\{s\} < -\operatorname{Re}\{a\}
$$

Ambas señales dan la misma fracción $\frac{1}{s + a}$ con un **polo** (valor de $s$ donde el denominador se anula) en $s = -a$. Sin embargo, sus regiones de convergencia ocupan lados opuestos respecto a la recta vertical del polo.

![[assets/transformada-de-laplace-bilateral-y-roc-regiones.svg]]

> [!important] Reglas geométricas universales de la ROC en el plano $s$
> 1. **Franjas verticales:** la ROC depende solo de $\operatorname{Re}\{s\}$ y forma bandas paralelas al eje $j\omega$.
> 2. **Libre de polos:** la ROC nunca contiene polos de $X(s)$, pues allí $|X(s)| \to \infty$ y la integral diverge.
> 3. **Duración finita:** si $x(t)$ tiene área absoluta finita y se anula fuera de $[t_1, t_2]$, no tiene colas infinitas. Su ROC es todo el plano $s$.
> 4. **Lado derecho (causal si $t_0 \ge 0$):** si $x(t) = 0$ para $t < t_0$, su ROC es un **semiplano derecho** $\operatorname{Re}\{s\} > \sigma_{\max}$. Empieza a la derecha del polo con mayor parte real.
> 5. **Lado izquierdo (anticausal si $t_0 \le 0$):** si $x(t) = 0$ para $t > t_0$, su ROC es un **semiplano izquierdo** $\operatorname{Re}\{s\} < \sigma_{\min}$. Queda a la izquierda del polo con menor parte real.
> 6. **Señal bilateral (doble lado):** si vive en pasado y futuro, su ROC interseca un semiplano derecho y uno izquierdo. Forma una **franja vertical** $\sigma_1 < \operatorname{Re}\{s\} < \sigma_2$ sin polos dentro, o queda vacía si $\sigma_1 \ge \sigma_2$.

Si $X(s)$ es una función racional (cociente de polinomios en $s$), su ROC es una única **región conexa** (de una sola pieza). Sus fronteras son rectas verticales trazadas por los polos o se extienden hasta $\pm\infty$.

### Pares básicos y propiedades operativas

Denotamos con $\delta(t)$ el **impulso de Dirac** (área unitaria concentrada en $t = 0$) y con $*$ el operador de **convolución** ($x(t) * y(t) = \int_{-\infty}^{\infty} x(\tau)y(t - \tau)\,d\tau$).

> [!note] Pares canónicos de la Transformada de Laplace bilateral
> En esta tabla, $a \in \mathbb{C}$ es un parámetro complejo cualquiera, $\omega_0 \in \mathbb{R}$ es una pulsación real y $n \ge 1$ es un entero positivo.
>
> | Señal temporal $x(t)$ | Transformada $X(s)$ | Región de convergencia (ROC) |
> | :--- | :--- | :--- |
> | $\delta(t)$ | $1$ | Todo el plano $s$ ($\forall s$) |
> | $\frac{d^n \delta(t)}{dt^n}$ | $s^n$ | Todo el plano $s$ ($\forall s$) |
> | $u(t)$ | $\frac{1}{s}$ | $\operatorname{Re}\{s\} > 0$ |
> | $-u(-t)$ | $\frac{1}{s}$ | $\operatorname{Re}\{s\} < 0$ |
> | $e^{-at}u(t)$ | $\frac{1}{s + a}$ | $\operatorname{Re}\{s\} > -\operatorname{Re}\{a\}$ |
> | $-e^{-at}u(-t)$ | $\frac{1}{s + a}$ | $\operatorname{Re}\{s\} < -\operatorname{Re}\{a\}$ |
> | $\frac{t^{n-1}}{(n-1)!}e^{-at}u(t)$ | $\frac{1}{(s + a)^n}$ | $\operatorname{Re}\{s\} > -\operatorname{Re}\{a\}$ |
> | $-\frac{t^{n-1}}{(n-1)!}e^{-at}u(-t)$ | $\frac{1}{(s + a)^n}$ | $\operatorname{Re}\{s\} < -\operatorname{Re}\{a\}$ |
> | $u(t) * u(t) * \dots * u(t)$ ($n$ factores) $= \frac{t^{n-1}}{(n-1)!}u(t)$ | $\frac{1}{s^n}$ | $\operatorname{Re}\{s\} > 0$ |
> | $\cos(\omega_0 t)u(t)$ | $\frac{s}{s^2 + \omega_0^2}$ | $\operatorname{Re}\{s\} > 0$ |
> | $\sin(\omega_0 t)u(t)$ | $\frac{\omega_0}{s^2 + \omega_0^2}$ | $\operatorname{Re}\{s\} > 0$ |
> | $e^{-at}\cos(\omega_0 t)u(t)$ | $\frac{s + a}{(s + a)^2 + \omega_0^2}$ | $\operatorname{Re}\{s\} > -\operatorname{Re}\{a\}$ |

La ventaja de Laplace sobre Fourier es permitir operaciones con señales crecientes si sus regiones de convergencia comparten una franja común. En la siguiente tabla, el superíndice $^*$ indica **complejo conjugado** (cambiar el signo de la parte imaginaria).

> [!important] Propiedades operativas y evolución de la ROC ($\mathcal{L}\{x(t)\} = X(s)$ con $R_x$, $\mathcal{L}\{y(t)\} = Y(s)$ con $R_y$)
> | Propiedad | Señal en el tiempo | Transformada en $s$ | ROC resultante |
> | :--- | :--- | :--- | :--- |
> | **Linealidad** | $\alpha x(t) + \beta y(t)$ | $\alpha X(s) + \beta Y(s)$ | Al menos $R_x \cap R_y$ (puede crecer si se cancelan polos) |
> | **Desplazamiento temporal** | $x(t - t_0)$ | $e^{-s t_0} X(s)$ | $R_x$ |
> | **Desplazamiento en $s$** | $e^{s_0 t} x(t)$ | $X(s - s_0)$ | $R_x + \operatorname{Re}\{s_0\}$ |
> | **Escalado temporal** ($a \neq 0$) | $x(at)$ | $\frac{1}{|a|} X\left(\frac{s}{a}\right)$ | $a R_x$ (invierte desigualdades si $a < 0$) |
> | **Conjugación** | $x^*(t)$ | $X^*(s^*)$ | $R_x$ |
> | **Convolución** | $x(t) * y(t)$ | $X(s)\,Y(s)$ | Al menos $R_x \cap R_y$ |
> | **Derivación temporal** | $\frac{d^n x(t)}{dt^n}$ | $s^n X(s)$ | Al menos $R_x$ (puede crecer si $s^n$ cancela un polo en $0$) |
> | **Derivación en $s$** | $t\,x(t)$ | $-\frac{dX(s)}{ds}$ | $R_x$ |
> | **Integración** | $\int_{-\infty}^{t} x(\tau)\,d\tau$ | $\frac{1}{s}X(s)$ | Al menos $R_x \cap \{\operatorname{Re}\{s\} > 0\}$ |

Observa la convolución aplicada a $u(t) * u(t) = t\,u(t)$. Su **Transformada de Fourier generalizada** (ampliada con impulsos de Dirac) produce $\delta^2(\omega)$ en el origen y diverge. En cambio, $\mathcal{L}\{u(t)\} = 1/s$ con $\operatorname{Re}\{s\} > 0$ evita el origen; el producto da $1/s^2$ con $\operatorname{Re}\{s\} > 0$, la rampa exacta.

**Ejemplo resuelto (exponencial de doble lado $x(t) = e^{-b|t|}$):**

Descomponemos $x(t) = e^{-bt}u(t) + e^{bt}u(-t)$ para cualquier parámetro complejo $b \in \mathbb{C}$:
1. El término causal $e^{-bt}u(t)$ transforma en $\frac{1}{s + b}$ con $R_1: \operatorname{Re}\{s\} > -\operatorname{Re}\{b\}$.
2. El término anticausal $e^{bt}u(-t)$ transforma en $\frac{-1}{s - b}$ con $R_2: \operatorname{Re}\{s\} < \operatorname{Re}\{b\}$.
3. Por linealidad, sumamos ambas fracciones sobre la intersección $R_1 \cap R_2$:

$$
X(s) = \frac{1}{s + b} - \frac{1}{s - b} = \frac{-2b}{s^2 - b^2} = \frac{2b}{b^2 - s^2}, \qquad \text{ROC}: \;-\operatorname{Re}\{b\} < \operatorname{Re}\{s\} < \operatorname{Re}\{b\}
$$

Esta franja solo existe si $\operatorname{Re}\{b\} > 0$, cuando la señal decae hacia $t \to \pm\infty$. Como $\sigma = 0$ queda dentro de la franja, sustituimos $s = j\omega$ y recuperamos la TF: $X(j\omega) = \frac{2b}{b^2 + \omega^2}$. Si $\operatorname{Re}\{b\} \le 0$, ningún valor de $\sigma$ logra amortiguar ambos extremos a la vez y la señal carece de TL.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con la Transformada de Laplace bilateral
> - **Omitir la ROC al escribir $X(s)$:** la fracción $\frac{1}{s + 3}$ por sí sola es ambigua. Con $\operatorname{Re}\{s\} > -3$ representa $e^{-3t}u(t)$, pero con $\operatorname{Re}\{s\} < -3$ representa $-e^{-3t}u(-t)$.
> - **Suponer que toda señal con TF tiene TL:** las señales periódicas como $\cos(\omega_0 t)$ tienen TF generalizada con impulsos, pero carecen de TL bilateral. Cualquier factor $e^{-\sigma t}$ ($\sigma \neq 0$) hace que exploten en $+\infty$ o en $-\infty$.
> - **Evaluar $X(j\omega) = X(s)|_{s=j\omega}$ fuera de la ROC:** sustituir $s = j\omega$ en $\frac{1}{s - 2}$ (con $\operatorname{Re}\{s\} > 2$) da una expresión engañosa. El eje $\operatorname{Re}\{s\} = 0$ no pertenece a la ROC, así que $e^{2t}u(t)$ no tiene TF.
> - **Creer que la ROC resultante es siempre exactamente $R_x \cap R_y$:** la intersección siempre está incluida, pero la región puede ampliarse. Esto ocurre cuando un **cero** (raíz del numerador) cancela un polo fronterizo, como en $u(t) - u(t-1)$.

El compromiso práctico de la TL bilateral aparece cuando un sistema arranca con energía almacenada antes de $t = 0$. Al integrar desde $-\infty$, su regla de derivación asume reposo nulo en el pasado remoto. Para resolver ecuaciones diferenciales con condiciones iniciales concretas justo antes del origen ($t = 0^-$), restringimos la integral a $[0^-, \infty)$ en [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]].

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** deduce la TL bilateral como la TF de $x(t)e^{-\sigma t}$. Destaca la geometría de la ROC en el plano $s$ para distinguir señales causales, anticausales y bilaterales.
- **Matemáticas (Cálculo y Variable Compleja):** evalúa la integral de Bromwich mediante el teorema de los residuos. Demuestra además los criterios de **orden exponencial** (crecimiento acotado por una exponencial) que garantizan la convergencia.
- **Introducción al Análisis de Circuitos (IACR) y Electrónica:** introduce la variable $s$ mediante la **impedancia generalizada** (resistencia extendida a bobinas $sL$ y condensadores $\frac{1}{sC}$) para resolver transitorios.
- **Procesado Digital de Señales:** traslada esta misma estrategia al tiempo discreto con la **Transformada Z bilateral**. Las franjas verticales del plano $s$ se transforman en anillos circulares mediante $z = e^{s T_s}$, donde $T_s$ es el **periodo de muestreo**.

## Conceptos Relacionados

- [[transformada-de-fourier-continua-y-propiedades]] — Caso particular de la Transformada de Laplace sobre el eje imaginario $\operatorname{Re}\{s\} = 0$ cuando este pertenece a la ROC.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Define el impulso de Dirac, el escalón unitario y las exponenciales complejas que sirven de base a los pares canónicos en $s$.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Aporta el operador de convolución que Laplace convierte en multiplicación algebraica sin las divergencias de Fourier para señales crecientes.
- [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]] — Usa la Transformada de Laplace bilateral para definir $H(s)$, diagnosticar causalidad y estabilidad en el plano $s$ y resolver condiciones iniciales con la versión unilateral.
- [[transformada-z-bilateral-y-roc]] — Traslada esta misma extensión compleja al tiempo discreto mediante $z = e^{s T_s}$, convirtiendo las franjas verticales del plano $s$ en anillos del plano $z$.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Aporta la integración por partes que convierte derivadas temporales en productos algebraicos por la variable compleja $s$.
- [[integrales-impropias-y-convergencia]] — Aporta el criterio de convergencia absoluta para integrales impropias bilaterales con el que se determina la Región de Convergencia (ROC) en el plano $s$.
- [[map-ssit]] — Integra la Transformada de Laplace bilateral como puente entre el análisis de Fourier continuo y los sistemas racionales en tiempo continuo.

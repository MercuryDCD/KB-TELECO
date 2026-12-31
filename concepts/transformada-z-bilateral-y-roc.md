---
area: senales-y-sistemas
subarea: laplace-z-y-muestreo
secondary_areas:
  - matematicas
sources:
  - ssit
status: seed
aliases:
  - transformada Z bilateral
  - TZ
  - TZ bilateral
  - región de convergencia
  - ROC
  - plano z
  - transformada inversa Z
  - TZI
prerequisites:
  - "[[transformada-de-fourier-en-tiempo-discreto-dtft]]"
  - "[[senales-basicas-impulso-escalon-y-exponenciales]]"
  - "[[sistemas-sli-respuesta-al-impulso-y-convolucion]]"
  - "[[transformada-de-laplace-bilateral-y-roc]]"
updated: 2026-12-21
---

# Transformada Z Bilateral y Región de Convergencia

La [[transformada-de-fourier-en-tiempo-discreto-dtft]] descompone secuencias en frecuencias periódicas, pero exige que la lista de muestras decaiga rápido y tenga suma absoluta finita. Sin embargo, las rampas o las respuestas de sistemas inestables crecen sin freno y rompen esa condición. La **Transformada Z bilateral** resuelve el problema multiplicando la secuencia por un factor exponencial que apaga su crecimiento, igual que su equivalente continuo en [[transformada-de-laplace-bilateral-y-roc]]. Esta extensión al **plano complejo** (números con parte real e imaginaria) permite diagnosticar estabilidad y resolver ecuaciones en diferencias (reglas recursivas entre muestras) en [[analisis-en-plano-z-estabilidad-y-z-unilateral]].

## Intuición e Invariante

La Transformada Z extiende el análisis de frecuencias discretas multiplicando la secuencia por un factor exponencial que frena su crecimiento. Como dos secuencias opuestas pueden generar la misma expresión transformada, hace falta indicar siempre la zona donde esa operación converge.

Recuerda de [[transformada-de-fourier-en-tiempo-discreto-dtft]] que una secuencia admite espectro clásico cuando la suma de los tamaños de todas sus muestras es finita. Recuerda también de [[senales-basicas-impulso-escalon-y-exponenciales]] que multiplicar una señal por una potencia creciente o decreciente cambia su tendencia hacia los extremos. En [[sistemas-sli-respuesta-al-impulso-y-convolucion]] viste además que encadenar bloques desliza, multiplica y suma sus respuestas al pulso (operación llamada **convolución**).

Imagina una lista de números que duplica su valor en cada paso hacia el futuro. Como la suma total explota hacia el infinito, la herramienta clásica de frecuencias falla al instante. El truco consiste en multiplicar cada muestra por un atenuador que divida la amplitud por cuatro en cada paso. Ahora el producto se apaga rápido y admite espectro; al terminar las cuentas, basta deshacer esa atenuación artificial.

Por ejemplo, una secuencia que vale uno desde el paso cero y cero antes no tiene suma finita. Si la multiplicas por un factor que cae a la mitad en cada paso, su suma converge a dos. Si el factor de atenuación es demasiado débil o apunta en sentido contrario, la serie vuelve a explotar.

Dos invariantes ordenan este dominio. Primero, **la fórmula algebraica por sí sola es ambigua**. Dos secuencias opuestas producen idéntica expresión, y la zona de convergencia decide si la señal vive hacia el futuro o hacia el pasado. Segundo, **Fourier discreto es un corte circular dentro de la Transformada Z**. Cuando esa zona contiene la circunferencia de radio uno, el espectro clásico existe y coincide con ese corte.

## Formalismo Canónico

Para extender la transformada discreta a secuencias crecientes, atenuamos la señal con una potencia real y agrupamos módulo y frecuencia en una variable compleja.

### Definición bilateral, vínculo con la DTFT e inversión

Sea $x[n]$ una secuencia discreta definida para todo índice entero $n \in \mathbb{Z}$. La multiplicamos por una exponencial real $r^{-n}$ con $r > 0$ para forzar su convergencia. Elegimos $r > 1$ para frenar crecimientos hacia $n \to +\infty$, y $r < 1$ para frenarlos hacia $n \to -\infty$.

Aplicamos la **Transformada de Fourier en Tiempo Discreto (DTFT)** a la secuencia distorsionada $x_d[n] = x[n]\,r^{-n}$. Esa transformada suma la señal ponderada por el factor oscilatorio $e^{-j\Omega n}$, donde $\Omega$ es la pulsación discreta en radianes por muestra y $j^2 = -1$. Agrupamos ambos factores en $(r e^{j\Omega})^{-n}$ y definimos la variable compleja $z = r e^{j\Omega}$. Así quedan fijados su módulo $|z| = r$ y su fase $\arg(z) = \Omega$, dando lugar a la **Transformada Z (TZ) bilateral**.

> [!note] Par de la Transformada Z bilateral (análisis y síntesis)
> La **Transformada Z bilateral** $\mathcal{Z}\{x[n]\} = X(z)$ queda fijada por su fórmula y su **Región de Convergencia (ROC, del inglés *Region of Convergence*)**. Esta región reúne los valores de $z$ donde la suma converge entre dos radios reales $r_1$ y $r_2$ (pudiendo ser $r_1 = 0$ o $r_2 = \infty$). La inversión $\oint$ integra en circuito cerrado sobre una circunferencia dentro de la ROC:

$$
X(z) = \mathcal{Z}\{x[n]\} = \sum_{n=-\infty}^{\infty} x[n]\,z^{-n}, \qquad \text{ROC}: \;r_1 < |z| < r_2
$$

$$
x[n] = \mathcal{Z}^{-1}\{X(z)\} = \frac{1}{2\pi j}\oint_{|z| = r \subset \text{ROC}} X(z)\,z^{n - 1}\,dz
$$

La segunda expresión se llama **Transformada Z inversa (TZI)** y recorre en sentido antihorario la circunferencia fija $|z| = r$. Se deduce aplicando la DTFT inversa sobre un periodo de $\Omega$ y sustituyendo $dz = j r e^{j\Omega}\,d\Omega = j z\,d\Omega$. En la práctica calculamos la TZI mediante fracciones simples, división larga o tablas de pares con su ROC.

Evaluando $X(z)$ sobre la **circunferencia unidad** ($z = e^{j\Omega}$, es decir $r = |z| = 1$), el factor de atenuación $r^{-n}$ vale $1$ y recuperamos la DTFT:

$$
X(e^{j\Omega}) = \left.X(z)\right|_{z = e^{j\Omega}} \quad \Longleftrightarrow \quad \text{la circunferencia } |z| = 1 \text{ pertenece a la ROC}
$$

Si la ROC excluye a $|z| = 1$, la secuencia puede tener Transformada Z aunque carezca de DTFT clásica.

### Geometría y reglas de la Región de Convergencia (ROC)

La convergencia absoluta $\sum_{n=-\infty}^{\infty} |x[n]\,r^{-n}| < \infty$ depende solo del módulo $r = |z|$, nunca de la fase $\Omega$. Por ello toda ROC en el **plano complejo $z$** (eje horizontal $\operatorname{Re}\{z\}$, eje vertical $\operatorname{Im}\{z\}$) es circular. Toma forma de anillo, disco o exterior de una circunferencia centrada en el origen.

Comparemos dos secuencias usando el **escalón unidad** $u[n]$ ($1$ si $n \ge 0$, $0$ si $n < 0$) y un parámetro complejo $a \in \mathbb{C}$ ($a \neq 0$):

1. **Exponencial causal (lado derecho):** $x_1[n] = a^n u[n]$. Sumamos la serie geométrica $\sum_{n=0}^{\infty} (a z^{-1})^n$, que converge si y solo si $|a z^{-1}| < 1$:

$$
\mathcal{Z}\{a^n u[n]\} = \frac{1}{1 - a z^{-1}} = \frac{z}{z - a}, \qquad \text{ROC}: \;|z| > |a|
$$

2. **Exponencial anticausal (lado izquierdo):** $x_2[n] = -a^n u[-n - 1]$. Haciendo el cambio $m = -n$, sumamos $-\sum_{m=1}^{\infty} (a^{-1} z)^m = 1 - \frac{1}{1 - a^{-1} z}$, convergente si y solo si $|a^{-1} z| < 1$:

$$
\mathcal{Z}\{-a^n u[-n - 1]\} = \frac{1}{1 - a z^{-1}} = \frac{z}{z - a}, \qquad \text{ROC}: \;|z| < |a|
$$

Ambas secuencias dan la misma fracción racional con un **polo** (raíz del denominador donde $|X(z)| \to \infty$) en $z = a$. También comparten un **cero** (raíz del numerador) en $z = 0$. Sin embargo, la secuencia causal converge fuera de $|z| = |a|$ y la anticausal converge dentro.

![[assets/transformada-z-bilateral-y-roc-regiones.svg]]

> [!important] Reglas geométricas universales de la ROC en el plano $z$
> 1. **Anillos concéntricos:** la ROC depende solo de $|z|$ y forma discos o coronas circulares centrados en el origen.
> 2. **Libre de polos:** la ROC nunca contiene polos de $X(z)$, pues allí la serie diverge.
> 3. **Duración finita:** si $x[n]$ es acotada y nula fuera de $[n_1, n_2]$, su ROC es todo el plano $z$. Solo excluye $z = 0$ (si tiene muestras en $n > 0$) o $z = \infty$ (si tiene muestras en $n < 0$).
> 4. **Lado derecho (causal si $n_0 \ge 0$):** si $x[n] = 0$ para $n < n_0$, su ROC es $|z| > r_{\max}$ fuera del polo finito de mayor módulo. Solo excluye $z = \infty$ si $n_0 < 0$.
> 5. **Lado izquierdo (anticausal si $n_0 < 0$):** si $x[n] = 0$ para $n > n_0$, su ROC es $|z| < r_{\min}$ dentro del polo no nulo de menor módulo. Solo excluye $z = 0$ si $n_0 > 0$.
> 6. **Secuencia bilateral (doble lado):** si vive hacia $-\infty$ y $+\infty$, interseca una región exterior y otra interior. Forma un anillo $r_1 < |z| < r_2$ sin polos dentro, o queda vacía si $r_1 \ge r_2$.
> 7. **Función racional:** si $X(z)$ es cociente de polinomios, su ROC forma una sola pieza sin huecos desconectados. Sus fronteras son circunferencias trazadas por polos (o por $0$ e $\infty$).

Existe un puente directo entre el plano $s$ continuo de [[transformada-de-laplace-bilateral-y-roc]] y el plano $z$ discreto. En ese plano continuo, la variable $s = \sigma + j\omega$ combina la atenuación real $\sigma$ y la pulsación continua $\omega$. Al muestrear cada periodo $T_s$, ambas variables se vinculan mediante:

$$
z = e^{s T_s} = e^{(\sigma + j\omega)T_s} = e^{\sigma T_s}\,e^{j\omega T_s} \quad \Longrightarrow \quad |z| = e^{\sigma T_s}, \qquad \Omega = \omega T_s
$$

Así, el eje imaginario $\sigma = 0$ se mapea en $|z| = 1$ y el semiplano izquierdo ($\sigma < 0$) en $|z| < 1$. Cada franja vertical $\sigma_1 < \sigma < \sigma_2$ pasa a un anillo $e^{\sigma_1 T_s} < |z| < e^{\sigma_2 T_s}$.

### Pares básicos y propiedades operativas

Denotamos con $\delta[n]$ la **delta de Kronecker** ($1$ en $n = 0$ y $0$ fuera). El símbolo $*$ indica **convolución discreta** ($x[n] * y[n] = \sum_{k=-\infty}^{\infty} x[k]\,y[n - k]$). Para polos múltiples de orden entero $q \ge 1$ (usamos $q$ para no confundirlo con el radio $r = |z|$) empleamos el coeficiente polinómico $\binom{n + q - 1}{q - 1} = \frac{(n + 1)(n + 2)\cdots(n + q - 1)}{(q - 1)!}$.

> [!note] Pares canónicos de la Transformada Z bilateral
> En esta tabla, $a \in \mathbb{C}$ es un parámetro complejo cualquiera, $\Omega_0 \in \mathbb{R}$ una pulsación real, $r_0 > 0$ y $q \ge 1$ un entero positivo.
>
> | Secuencia temporal $x[n]$ | Transformada $X(z)$ | Región de convergencia (ROC) |
> | :--- | :--- | :--- |
> | $\delta[n]$ | $1$ | Todo el plano $z$ ($\forall z$) |
> | $\delta[n - n_0]$ ($n_0 > 0$) | $z^{-n_0}$ | Todo el plano $z$ salvo $z = 0$ |
> | $\delta[n + n_0]$ ($n_0 > 0$) | $z^{n_0}$ | Todo el plano $z$ salvo $z = \infty$ |
> | $u[n]$ | $\frac{1}{1 - z^{-1}}$ | $|z| > 1$ |
> | $-u[-n - 1]$ | $\frac{1}{1 - z^{-1}}$ | $|z| < 1$ |
> | $a^n u[n]$ | $\frac{1}{1 - a z^{-1}}$ | $|z| > |a|$ |
> | $-a^n u[-n - 1]$ | $\frac{1}{1 - a z^{-1}}$ | $|z| < |a|$ |
> | $(n + 1)a^n u[n]$ | $\frac{1}{(1 - a z^{-1})^2}$ | $|z| > |a|$ |
> | $-(n + 1)a^n u[-n - 1]$ | $\frac{1}{(1 - a z^{-1})^2}$ | $|z| < |a|$ |
> | $\binom{n + q - 1}{q - 1}a^n u[n]$ | $\frac{1}{(1 - a z^{-1})^q}$ | $|z| > |a|$ |
> | $-\binom{n + q - 1}{q - 1}a^n u[-n - 1]$ | $\frac{1}{(1 - a z^{-1})^q}$ | $|z| < |a|$ |
> | $e^{j\Omega_0 n}u[n]$ | $\frac{1}{1 - e^{j\Omega_0}z^{-1}}$ | $|z| > 1$ |
> | $r_0^n\cos(\Omega_0 n)u[n]$ | $\frac{1 - r_0\cos(\Omega_0)z^{-1}}{1 - 2r_0\cos(\Omega_0)z^{-1} + r_0^2 z^{-2}}$ | $|z| > r_0$ |
> | $r_0^n\sin(\Omega_0 n)u[n]$ | $\frac{r_0\sin(\Omega_0)z^{-1}}{1 - 2r_0\cos(\Omega_0)z^{-1} + r_0^2 z^{-2}}$ | $|z| > r_0$ |
> | $u[n] * u[n] * \dots * u[n]$ ($m$ veces) | $\frac{1}{(1 - z^{-1})^m}$ | $|z| > 1$ |

Al igual que en Laplace, la Transformada Z permite operar secuencias crecientes o sin DTFT clásica, siempre que sus ROC se solapen. Por ejemplo, resuelve sin divergencias la convolución de escalones $u[n] * u[n] = (n + 1)u[n]$. El superíndice $^*$ indica **complejo conjugado**.

> [!important] Propiedades operativas y evolución de la ROC ($\mathcal{Z}\{x[n]\} = X(z)$ con $R_x$, $\mathcal{Z}\{y[n]\} = Y(z)$ con $R_y$)
> | Propiedad | Secuencia en el tiempo | Transformada en $z$ | ROC resultante |
> | :--- | :--- | :--- | :--- |
> | **Linealidad** | $\alpha x[n] + \beta y[n]$ | $\alpha X(z) + \beta Y(z)$ | Al menos $R_x \cap R_y$ (puede ampliarse si se cancelan polos) |
> | **Desplazamiento temporal** ($m \in \mathbb{Z}$) | $x[n - m]$ | $z^{-m} X(z)$ | $R_x$ (salvo posible adición o pérdida de $0$ o $\infty$) |
> | **Escalado en $z$** ($z_0 \in \mathbb{C} \setminus \{0\}$) | $z_0^n x[n]$ | $X(z / z_0)$ | $|z_0| R_x$ (multiplica radios por $|z_0|$) |
> | **Inversión temporal** | $x[-n]$ | $X(z^{-1})$ | $1 / R_x$ (si $r_1 < |z| < r_2$, pasa a $1/r_2 < |z| < 1/r_1$) |
> | **Conjugación** | $x^*[n]$ | $X^*(z^*)$ | $R_x$ |
> | **Expansión temporal** ($k \in \mathbb{Z}^+$) | $x_{(k)}[n] = x[n/k]$ si $n$ es múltiplo de $k$, $0$ fuera | $X(z^k)$ | $(R_x)^{1/k}$ |
> | **Convolución lineal** | $x[n] * y[n]$ | $X(z)\,Y(z)$ | Al menos $R_x \cap R_y$ |
> | **Diferencia primera** | $x[n] - x[n - 1]$ | $(1 - z^{-1})\,X(z)$ | Al menos $R_x \cap \{|z| > 0\}$ |
> | **Acumulación** | $\sum_{k=-\infty}^{n} x[k] = x[n] * u[n]$ | $\frac{X(z)}{1 - z^{-1}}$ | Al menos $R_x \cap \{|z| > 1\}$ |
> | **Derivación en $z$** | $n\,x[n]$ | $-z\frac{dX(z)}{dz}$ | $R_x$ (salvo posible eliminación de $0$ o $\infty$) |

**Ejemplo resuelto (exponencial de doble lado $x[n] = b^{|n|}$):**

Descomponemos $x[n] = b^n u[n] + b^{-n} u[-n - 1]$ para un parámetro complejo $b \in \mathbb{C}$ ($b \neq 0$):
1. El término causal $b^n u[n]$ transforma en $\frac{1}{1 - b z^{-1}}$ con $R_1: |z| > |b|$.
2. El término anticausal $b^{-n} u[-n - 1]$ equivale a $-(-(b^{-1})^n u[-n - 1])$, que transforma en $\frac{-1}{1 - b^{-1} z^{-1}}$ con $R_2: |z| < |b|^{-1}$.
3. Sumamos ambas fracciones sobre la intersección $R_1 \cap R_2$:

$$
X(z) = \frac{1}{1 - b z^{-1}} - \frac{1}{1 - b^{-1} z^{-1}} = \frac{1 - b^2}{(1 - b z^{-1})(1 - b z)} = \frac{1 - b^2}{1 - b(z + z^{-1}) + b^2}, \qquad \text{ROC}: \;|b| < |z| < \frac{1}{|b|}
$$

Este anillo solo es no vacío cuando $|b| < |b|^{-1}$, es decir, si $|b| < 1$ (cuando la secuencia decae en ambos sentidos). Como la circunferencia $|z| = 1$ queda dentro del anillo, sustituimos $z = e^{j\Omega}$ y recuperamos la DTFT: $X(e^{j\Omega}) = \frac{1 - b^2}{1 - 2b\cos\Omega + b^2}$. Si $|b| \ge 1$, ningún radio $r$ logra hacer sumables ambas colas a la vez y la secuencia carece de TZ.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con la Transformada Z bilateral
> - **Omitir la ROC al escribir $X(z)$:** la fracción $\frac{1}{1 - 2z^{-1}}$ es ambigua sin su región. Para $|z| > 2$ da $2^n u[n]$ (causal), pero para $|z| < 2$ da $-2^n u[-n - 1]$ (anticausal).
> - **Asumir que toda secuencia de duración finita incluye $z = 0$ y $z = \infty$:** el retardo $\delta[n - 3]$ vale $z^{-3}$ y diverge en $z = 0$. En cambio, el adelanto $\delta[n + 2]$ vale $z^2$ y diverge en $z = \infty$.
> - **Suponer que las señales periódicas tienen TZ bilateral:** secuencias eternas como $\cos(\Omega_0 n)$ o $1$ divergen en algún extremo si $r \neq 1$. Carecen de TZ bilateral, aunque admiten DTFT generalizada (con deltas en frecuencia).
> - **Creer que la ROC resultante iguala siempre a $R_x \cap R_y$:** la intersección siempre está contenida, pero la ROC puede ampliarse si un cero cancela un polo fronterizo. Por ejemplo, $\delta[n] = u[n] - u[n - 1]$ da $X(z) = 1$ en todo el plano $z$, mayor que $|z| > 1$.

El compromiso práctico de la TZ bilateral surge cuando un filtro discreto arranca en $n = 0$ con valores previos guardados en memoria. Como la suma bilateral empieza en $-\infty$, su regla del retardo exige reposo nulo en el pasado remoto. Para incorporar condiciones iniciales explícitas $y[-1], y[-2], \dots$, restringimos la suma a $n \ge 0$ mediante la variante unilateral en [[analisis-en-plano-z-estabilidad-y-z-unilateral]].

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** deduce la TZ bilateral como la DTFT de $x[n]\,r^{-n}$ sobre $z = r e^{j\Omega}$ y organiza tablas directamente en la variable $z^{-1}$. *(Nota de notación: las diapositivas escriben $\pm\frac{(n + q - 1)!}{n!(q - 1)!}a^n$ en polos múltiples. Como $n!$ no existe para $n < 0$, esa fórmula abrevia el polinomio $\binom{n + q - 1}{q - 1}$, que equivale a $(-1)^{q-1}\binom{-n - 1}{q - 1}$ en la rama anticausal).*
- **Procesado Digital de Señales (PDS):** evalúa $X(z)$ en $N$ puntos equiespaciados sobre $|z| = 1$ ($z_k = e^{j 2\pi k / N}$) para secuencias finitas. Así define la **Transformada Discreta de Fourier (DFT)** (espectro discreto computable) y su algoritmo rápido, la **FFT**.
- **Control Digital y Muestreo:** usa $z = e^{s T_s}$ y **aproximaciones bilineales** (mapeos fraccionarios entre $s$ y $z$) para trasladar diseños continuos desde el plano $s$ al plano $z$.

## Conceptos Relacionados

- [[transformada-de-fourier-en-tiempo-discreto-dtft]] — Caso particular de la Transformada Z evaluada sobre la circunferencia unidad $|z| = 1$ cuando esta pertenece a la ROC.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Define la delta de Kronecker $\delta[n]$, el escalón unitario $u[n]$ y las exponenciales discretas que forman los pares canónicos.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Define la convolución discreta y la estabilidad BIBO ($\sum |h[n]| < \infty$) que la TZ convierte en producto y en inclusión de $|z| = 1$.
- [[transformada-de-laplace-bilateral-y-roc]] — Representa la contraparte continua en el plano $s$, ligada al plano $z$ mediante el mapeo exponencial $z = e^{s T_s}$.
- [[analisis-en-plano-z-estabilidad-y-z-unilateral]] — Usa la Transformada Z bilateral para definir $H(z)$, diagnosticar causalidad y estabilidad en el plano $z$ y resolver condiciones iniciales.
- [[series-numericas-y-criterios-de-convergencia]] — Sustenta el cálculo de la ROC mediante convergencia absoluta de series geométricas bilaterales y criterios de la raíz y el cociente.
- [[series-de-potencias-y-analiticidad]] — Ofrece la contraparte real del radio de convergencia de Cauchy-Hadamard que la Transformada Z extiende a coronas circulares complejas.
- [[map-ssit]] — Integra la Transformada Z bilateral como extensión compleja de la DTFT en Señales y Sistemas.

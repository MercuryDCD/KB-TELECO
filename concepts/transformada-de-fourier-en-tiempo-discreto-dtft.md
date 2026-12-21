---
area: senales-y-sistemas
subarea: fourier-y-analisis-espectral
secondary_areas:
  - matematicas
sources:
  - ssit
status: seed
aliases:
  - DTFT
  - transformada de Fourier en tiempo discreto
  - transformada de Fourier de secuencias
  - espectro periódico discreto
  - serie de Fourier en tiempo discreto
  - DTFS
  - convolución circular en frecuencia
  - teorema de Parseval discreto
prerequisites:
  - "[[senales-basicas-impulso-escalon-y-exponenciales]]"
  - "[[autofunciones-sli-y-series-de-fourier]]"
  - "[[transformada-de-fourier-continua-y-propiedades]]"
  - "[[teorema-de-muestreo-nyquist-y-aliasing]]"
  - "[[muestreo-no-ideal-y-procesado-discreto-de-continuos]]"
updated: 2026-12-21
---

# Transformada de Fourier en Tiempo Discreto (DTFT)

La [[transformada-de-fourier-continua-y-propiedades]] analiza señales continuas, mientras un procesador digital solo guarda listas numeradas de muestras. Al capturar ondas mediante el [[teorema-de-muestreo-nyquist-y-aliasing]] y medir el tiempo en pasos enteros con [[muestreo-no-ideal-y-procesado-discreto-de-continuos]], las frecuencias se repiten periódicamente. La **Transformada de Fourier en Tiempo Discreto (DTFT)** adapta las ondas puras de [[autofunciones-sli-y-series-de-fourier]] a listas discretas. Así halla el **espectro** (mezcla de frecuencias de la señal), cambia convoluciones (deslizar y sumar respuestas) por productos y prepara [[enventanado-y-filtros-en-tiempo-discreto]].

## Intuición e Invariante

La Transformada de Fourier en Tiempo Discreto descompone una secuencia en ondas suaves cuya frecuencia solo importa dentro de una vuelta completa. Al medir en pasos enteros, el espectro obtenido siempre se repite igual cada vuelta completa.

Recuerda de [[senales-basicas-impulso-escalon-y-exponenciales]] que una secuencia discreta solo existe en índices enteros. Dos tonos discretos separados una vuelta completa generan exactamente los mismos números. Recuerda también de [[autofunciones-sli-y-series-de-fourier]] qué hace un **sistema lineal e invariante** (responde proporcionalmente a sumas y mantiene sus reglas en el tiempo). Una onda pura lo atraviesa conservando su frecuencia, alterando solo su amplitud y desplazamiento.

Imagina fotografiar las aspas de un ventilador una vez por segundo. Si gira a una vuelta por segundo, o a dos, o quieto, en todas las fotos el aspa aparece en el mismo sitio. Con las ondas discretas pasa lo mismo: añadir una vuelta entera por muestra produce idénticos valores en los instantes enteros. Por eso todo el espectro cabe en una banda de una vuelta de ancho y luego se copia sin fin.

Por ejemplo, toma cinco unos seguidos centrados en el origen y ceros fuera. Al calcular su espectro aparece una curva con pico central de altura cinco y ceros equiespaciados. Esa misma figura se repite sin cambios cada vuelta completa, hacia la derecha y la izquierda.

Dos invariantes ordenan este dominio. Primero, **la discreción en el tiempo fuerza la periodicidad en frecuencia**: medir en pasos enteros vuelve periódico el espectro cada vuelta completa. Segundo, **la energía total se conserva entre muestras y espectro**: sumar los cuadrados de la lista iguala el área energética de un periodo espectral.

## Formalismo Canónico

Consideremos una señal continua $x_c(t)$ de transformada continua $X_c(j\omega)$, siendo $j = \sqrt{-1}$ la unidad imaginaria y $\omega$ la pulsación en $\text{rad/s}$. La muestreamos cada $T_s$ segundos formando el tren de **impulsos de Dirac** $\delta(t)$ (pulsos ideales de área uno) $x_p(t) = \sum_{n=-\infty}^{\infty} x_c(nT_s)\,\delta(t - nT_s)$. Su **secuencia asociada** adimensional es $x[n] = x_c(nT_s)$ ($n \in \mathbb{Z}$), vista en [[muestreo-no-ideal-y-procesado-discreto-de-continuos]]. Definimos la **pulsación discreta** $\Omega = \omega T_s$ (en $\text{rad/muestra}$). Sustituyendo $\omega = \Omega / T_s$ en la transformada continua de $x_p(t)$ resulta:

$$
\sum_{n=-\infty}^{\infty} x[n]\,e^{-j\Omega n} = \frac{1}{T_s}\sum_{k=-\infty}^{\infty} X_c\left(j\frac{\Omega - 2\pi k}{T_s}\right)
$$

El miembro derecho repite cada $2\pi$ el espectro continuo $X_c$ escalado. Por eso el espectro discreto es intrínsecamente periódico con periodo $2\pi$.

### Autofunciones discretas y ecuaciones de análisis y síntesis

Consideremos un **sistema lineal e invariante (SLI)** discreto con **respuesta al impulso** $h[n]$ (salida ante un pulso unitario en $n = 0$). Si inyectamos una exponencial $x[n] = z^n$ ($z \in \mathbb{C}$), la suma de convolución devuelve $y[n] = H(z)z^n$. Aquí $H(z)$ es la **función de transferencia** (factor complejo que escala cada $z^n$). Sobre el círculo de radio uno $z = e^{j\Omega}$ ($|z| = 1$), la entrada oscila con amplitud constante. Su factor de escala es la **respuesta en frecuencia** $H(e^{j\Omega}) = \sum_{n=-\infty}^{\infty} h[n]e^{-j\Omega n}$.

Escribimos $X(e^{j\Omega})$ en lugar de $X(\Omega)$ para recordar que evaluamos $X(z)$ en $z = e^{j\Omega}$. Además, esta notación garantiza visualmente la periodicidad cada $2\pi$, porque $e^{j(\Omega + 2\pi)} = e^{j\Omega}$.

> [!note] Par de análisis y síntesis de la DTFT
> La **transformada directa** suma la secuencia ponderada por sinusoides complejas. La **transformada inversa** integra solo sobre un periodo contiguo $\Omega = \langle 2\pi \rangle$ (por ejemplo $[-\pi, \pi)$ o $[0, 2\pi)$), semiabierto para no duplicar impulsos en los bordes:

$$
X(e^{j\Omega}) = \mathcal{F}\{x[n]\} = \sum_{n=-\infty}^{\infty} x[n]\,e^{-j\Omega n} \qquad \text{(Análisis / DTFT)}
$$

$$
x[n] = \mathcal{F}^{-1}\{X(e^{j\Omega})\} = \frac{1}{2\pi}\int_{\Omega = \langle 2\pi \rangle} X(e^{j\Omega})\,e^{j\Omega n}\,d\Omega \qquad \text{(Síntesis / DTFT inversa)}
$$

En tiempo discreto no existen oscilaciones infinitas en tramos finitos ni saltos continuos en $n$. La serie converge uniformemente a una curva continua si $x[n]$ es **absolutamente sumable** ($\sum_{n=-\infty}^{\infty} |x[n]| < \infty$). Si solo tiene energía finita ($\sum_{n=-\infty}^{\infty} |x[n]|^2 < \infty$), converge en energía ($L^2$). En ese caso admite saltos en $\Omega$ acompañados del **fenómeno de Gibbs** (oscilación junto a la discontinuidad).

### Serie discreta y DTFT generalizada de secuencias periódicas

Si admitimos **deltas de Dirac** $\delta(\Omega - \Omega_0)$ en frecuencia, extendemos la DTFT a señales periódicas de potencia finita. Sea $\tilde{x}[n]$ una secuencia de periodo entero $N_0 > 0$ ($\tilde{x}[n + N_0] = \tilde{x}[n]$). Solo admite $N_0$ **armónicos** (múltiplos enteros de la pulsación base $\Omega_0 = \frac{2\pi}{N_0}$), pues para todo entero $l \in \mathbb{Z}$ vale $e^{j(k + lN_0)\frac{2\pi}{N_0}n} = e^{jk\frac{2\pi}{N_0}n}$.

$$
\tilde{x}[n] = \sum_{k = \langle N_0 \rangle} a_k\,e^{jk\frac{2\pi}{N_0}n}, \qquad a_k = \frac{1}{N_0}\sum_{n = \langle N_0 \rangle} \tilde{x}[n]\,e^{-jk\frac{2\pi}{N_0}n} \qquad \text{(Serie de Fourier discreta, DTFS)}
$$

Esta suma finita de términos finitos **siempre converge** sin fenómeno de Gibbs y da coeficientes periódicos $a_{k + lN_0} = a_k$. Si $x_p[n]$ aísla un periodo junto al origen con transformada $X_p(e^{j\Omega})$, resulta $a_k = \frac{1}{N_0}X_p\big(e^{jk\frac{2\pi}{N_0}}\big)$. Al transformar término a término aparece un tren de deltas cada $2\pi/N_0$:

$$
\tilde{x}[n] \quad \stackrel{\mathcal{F}}{\longleftrightarrow} \quad \tilde{X}(e^{j\Omega}) = 2\pi\sum_{k=-\infty}^{\infty} a_k\,\delta\left(\Omega - k\frac{2\pi}{N_0}\right) = \frac{2\pi}{N_0}\sum_{k=-\infty}^{\infty} X_p\left(e^{jk\frac{2\pi}{N_0}}\right)\delta\left(\Omega - k\frac{2\pi}{N_0}\right)
$$

La exponencial $e^{j\Omega_0 n}$ solo es periódica en $n$ cuando $\frac{\Omega_0}{2\pi}$ es racional. Aun así, su DTFT generalizada siempre contiene deltas en $\Omega_0 + 2\pi l$ ($l \in \mathbb{Z}$).

### Pares canónicos, propiedades operativas y Teorema de Parseval

En tiempo discreto, un pulso rectangular centrado en cero ($-N \le n \le N$) siempre suma un número impar de muestras ($2N+1$). Por eso formulamos el pulso general entre $N_1 \le n \le N_2$ (longitud $L = N_2 - N_1 + 1$) sumando la serie geométrica $\sum_{n=N_1}^{N_2} r^n = \frac{r^{N_1} - r^{N_2+1}}{1 - r}$ ($r \neq 1$). En los múltiplos $\Omega = 2\pi l$, el módulo del espectro alcanza el máximo $L$. Además, adoptamos la función **seno cardinal normalizada** $\operatorname{sinc}(u) = \frac{\sin(\pi u)}{\pi u}$ para $u \neq 0$, con $\operatorname{sinc}(0) = 1$.

> [!note] Tabla de pares canónicos de la DTFT (todos periódicos cada $2\pi$ en $\Omega$)
> El escalón unidad $u[n]$ vale $1$ si $n \ge 0$ y $0$ si $n < 0$; la delta de Kronecker $\delta[n]$ vale $1$ en $n = 0$ y $0$ fuera.
>
> | Secuencia $x[n]$ | Transformada $X(e^{j\Omega})$ | Observaciones clave |
> | :--- | :--- | :--- |
> | $\delta[n]$ | $1$ | Espectro plano en todo $\Omega$ |
> | $\delta[n - n_0]$ ($n_0 \in \mathbb{Z}$) | $e^{-j\Omega n_0}$ | Retardo entero: módulo $1$ y fase lineal $-\Omega n_0$ |
> | $1$ | $2\pi\sum_{l=-\infty}^{\infty}\delta(\Omega - 2\pi l)$ | Componente continua en múltiplos de $2\pi$ |
> | $e^{j\Omega_0 n}$ | $2\pi\sum_{l=-\infty}^{\infty}\delta(\Omega - \Omega_0 - 2\pi l)$ | Válido sea $\Omega_0/(2\pi)$ racional o irracional |
> | $\cos(\Omega_0 n)$ | $\pi\sum_{l=-\infty}^{\infty}\big[\delta(\Omega - \Omega_0 - 2\pi l) + \delta(\Omega + \Omega_0 - 2\pi l)\big]$ | Dos impulsos reales por periodo |
> | $\sin(\Omega_0 n)$ | $\frac{\pi}{j}\sum_{l=-\infty}^{\infty}\big[\delta(\Omega - \Omega_0 - 2\pi l) - \delta(\Omega + \Omega_0 - 2\pi l)\big]$ | Dos impulsos imaginarios impares |
> | $\sum_{k=-\infty}^{\infty}\delta[n - kN_0]$ | $\frac{2\pi}{N_0}\sum_{k=-\infty}^{\infty}\delta\big(\Omega - k\frac{2\pi}{N_0}\big)$ | Tren de deltas temporal pasa a tren espectral |
> | $1$ si $N_1 \le n \le N_2$, $0$ fuera | $e^{-j\Omega\frac{N_1+N_2}{2}}\frac{\sin\big(\Omega\frac{N_2 - N_1 + 1}{2}\big)}{\sin(\Omega/2)}$ | Pulso de $L = N_2 - N_1 + 1$ muestras; ceros cada $2\pi/L$ |
> | $\frac{\sin(Wn)}{\pi n} = \frac{W}{\pi}\operatorname{sinc}\big(\frac{Wn}{\pi}\big)$ ($0<W<\pi$) | $1$ si $|\Omega|<W$, $0$ si $W<|\Omega|\le\pi$ | Periodo principal rectangular (en $n=0$ vale $W/\pi$) |
> | $a^n u[n]$, $|a| < 1$ | $\frac{1}{1 - a e^{-j\Omega}}$ | Exponencial causal convergente |
> | $\frac{(n + r - 1)!}{n!(r - 1)!}a^n u[n]$, $|a| < 1$ | $\frac{1}{(1 - a e^{-j\Omega})^r}$ | Orden $r \ge 1$ (vía derivación en frecuencia) |
> | $u[n]$ | $\frac{1}{1 - e^{-j\Omega}} + \pi\sum_{l=-\infty}^{\infty}\delta(\Omega - 2\pi l)$ | Incluye el tren de deltas por su valor medio $1/2$ |

![[assets/transformada-de-fourier-en-tiempo-discreto-dtft-espectro-periodico.svg]]

Las propiedades operativas de la DTFT reflejan los índices enteros $n$. El desplazamiento temporal exige un entero $n_0$, mientras la **diferencia primera** $x[n] - x[n-1]$ sustituye a la derivada continua. La **acumulación** $\sum_{k=-\infty}^{n} x[k]$ reemplaza a la integral. Multiplicar dos secuencias en tiempo produce una **convolución circular** $\circledast$ en frecuencia. Consiste en deslizar e integrar ambos espectros sobre un periodo circular de $2\pi$. Por último, la **expansión temporal** inserta $k - 1$ ceros entre muestras ($x_{(k)}[n] = x[n/k]$ si $n$ es múltiplo de $k$). Esto comprime el espectro en factor $k$ e introduce $k$ copias dentro de $[-\pi, \pi)$ sin dividir la amplitud por $k$.

> [!important] Propiedades fundamentales de la DTFT ($X(e^{j\Omega}) = \mathcal{F}\{x[n]\}$, $Y(e^{j\Omega}) = \mathcal{F}\{y[n]\}$)
> | Propiedad | Operación en el tiempo | Operación en frecuencia |
> | :--- | :--- | :--- |
> | **Linealidad** | $\alpha x[n] + \beta y[n]$ | $\alpha X(e^{j\Omega}) + \beta Y(e^{j\Omega})$ |
> | **Desplazamiento temporal** ($n_0 \in \mathbb{Z}$) | $x[n - n_0]$ | $e^{-j\Omega n_0} X(e^{j\Omega})$ |
> | **Desplazamiento en frecuencia** | $e^{j\Omega_0 n} x[n]$ | $X(e^{j(\Omega - \Omega_0)})$ |
> | **Inversión temporal** | $x[-n]$ | $X(e^{-j\Omega})$ |
> | **Conjugación** | $x^*[n]$ | $X^*(e^{-j\Omega})$ |
> | **Expansión temporal** ($k \in \mathbb{Z}^+$) | $x_{(k)}[n] = x[n/k]$ si $k \mid n$, $0$ fuera | $X(e^{jk\Omega})$ |
> | **Convolución lineal** | $x[n] * y[n]$ | $X(e^{j\Omega})\,Y(e^{j\Omega})$ |
> | **Modulación (producto)** | $x[n]\,y[n]$ | $\frac{1}{2\pi}\big(X \circledast Y\big)(e^{j\Omega}) = \frac{1}{2\pi}\int_{\theta=\langle 2\pi \rangle} X(e^{j\theta})\,Y(e^{j(\Omega - \theta)})\,d\theta$ |
> | **Diferencia primera** | $x[n] - x[n - 1]$ | $(1 - e^{-j\Omega})\,X(e^{j\Omega})$ |
> | **Acumulación** | $\sum_{k=-\infty}^{n} x[k] = x[n] * u[n]$ | $\frac{X(e^{j\Omega})}{1 - e^{-j\Omega}} + \pi X(e^{j0})\sum_{l=-\infty}^{\infty}\delta(\Omega - 2\pi l)$ |
> | **Derivación en frecuencia** | $n\,x[n]$ | $j\frac{dX(e^{j\Omega})}{d\Omega}$ |
> | **Convolución circular** (periodo $N_0$) | $\sum_{k=\langle N_0 \rangle} \tilde{x}[k]\tilde{y}[n - k]$ | $2\pi\sum_{k=-\infty}^{\infty}(N_0 a_k b_k)\,\delta\big(\Omega - k\frac{2\pi}{N_0}\big)$ |

Si $x[n]$ es **real**, su espectro tiene **simetría hermítica** ($X(e^{j\Omega}) = X^*(e^{-j\Omega})$, donde $^*$ indica conjugado complejo). Por tanto, su módulo $|X(e^{j\Omega})|$ es par y su fase o ángulo $\arg X(e^{j\Omega})$ es impar. El **Teorema de Parseval discreto** conserva la energía o potencia media según el tipo de señal:

$$
E_x = \sum_{n=-\infty}^{\infty} |x[n]|^2 = \frac{1}{2\pi}\int_{\Omega = \langle 2\pi \rangle} |X(e^{j\Omega})|^2\,d\Omega \quad \text{(aperiódica)}, \qquad P_x = \frac{1}{N_0}\sum_{n=\langle N_0 \rangle} |\tilde{x}[n]|^2 = \sum_{k=\langle N_0 \rangle} |a_k|^2 \quad \text{(periódica)}
$$

**Ejemplo resuelto (exponencial simétrica bilateral por tablas):** hallamos la DTFT de $x[n] = a^{|n|}$ ($|a| < 1$ real).
1. *Descomposición básica:* sea $x_1[n] = a^n u[n]$. Sumar $x_1[n]$ y $x_1[-n]$ duplica $n = 0$, así que restamos $\delta[n]$: $x[n] = x_1[n] + x_1[-n] - \delta[n]$.
2. *Linealidad e inversión temporal:* usamos $X_1(e^{j\Omega}) = \frac{1}{1 - a e^{-j\Omega}}$ y $x_1[-n] \leftrightarrow X_1(e^{-j\Omega}) = \frac{1}{1 - a e^{j\Omega}}$:

$$
X(e^{j\Omega}) = \frac{1}{1 - a e^{-j\Omega}} + \frac{1}{1 - a e^{j\Omega}} - 1 = \frac{(1 - a e^{j\Omega}) + (1 - a e^{-j\Omega}) - (1 - 2a\cos\Omega + a^2)}{1 - 2a\cos\Omega + a^2} = \frac{1 - a^2}{1 - 2a\cos\Omega + a^2}
$$

3. *Verificación:* al ser $x[n]$ real y par, $X(e^{j\Omega})$ resulta real, par, positivo y periódico cada $2\pi$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos al operar con la DTFT
> - **Aplicar desplazamiento temporal con $n_0$ no entero:** escribir $x[n - 1.5] \leftrightarrow e^{-j1.5\Omega}X(e^{j\Omega})$ carece de sentido porque $x[n]$ solo existe en enteros. El retardo fraccionario exige un filtro interpolador de respuesta infinita $\operatorname{sinc}$, deducido en [[muestreo-no-ideal-y-procesado-discreto-de-continuos]].
> - **Integrar una delta en el borde del periodo:** al invertir sobre $[-\pi, \pi]$, una delta en $\pm\pi$ (como $(-1)^n = \cos(\pi n)$) se contaría doble si ambos extremos fuesen cerrados. Usa siempre intervalos semiabiertos como $[-\pi, \pi)$ o $[0, 2\pi)$.
> - **Multiplicar espectros de dos señales periódicas en convolución:** la convolución lineal de dos secuencias periódicas diverge y su producto espectral generaría deltas al cuadrado. Para igual periodo $N_0$, utiliza la convolución circular temporal.
> - **Suponer válida la dualidad simple continua:** en continuo, tiempo y frecuencia son reales continuos; en DTFT, el tiempo es discreto y la frecuencia continua periódica. La dualidad real liga una secuencia discreta aperiódica con un espectro continuo periódico (la serie DTFS intercambia $n$ y $k$).

En secuencias discretas, la oscilación más rápida ocurre en $\Omega = \pm\pi$ ($e^{\pm j\pi n} = (-1)^n$, alternando signo cada muestra). Subir $\Omega$ más allá de $\pi$ hacia $2\pi$ ralentiza la onda hacia la señal constante $\Omega = 0$.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** deduce la DTFT desde la transformada continua de un tren muestreado $x_p(t)$ con $\Omega = \omega T_s$. Los apuntes locales escriben de forma equivalente $X(\Omega) = X(e^{j\Omega})$ antes de introducir la Transformada Z. En cambio, el libro de Oppenheim usa $\omega$ minúscula para frecuencias discretas; aquí reservamos $\Omega$ para discreto y $\omega$ para continuo.
- **Procesado Digital de Señales (PDS):** muestrea $X(e^{j\Omega})$ en $N$ puntos $\Omega_k = \frac{2\pi k}{N}$ sobre secuencias finitas. Así define la **Transformada Discreta de Fourier (DFT)** (espectro discreto computable) y su algoritmo rápido, la **Transformada Rápida de Fourier (FFT)**.
- **Matemáticas e Ingeniería de Telecomunicación:** la DTFT coincide con una serie de Fourier clásica invertida sobre la variable $\Omega$. Allí, las muestras $x[-n]$ actúan como los coeficientes armónicos de la función periódica $X(e^{j\Omega})$.

## Conceptos Relacionados

- [[senales-basicas-impulso-escalon-y-exponenciales]] — Define las exponenciales complejas discretas, su periodicidad en $\Omega$ módulo $2\pi$ y las deltas de Kronecker usadas como base.
- [[autofunciones-sli-y-series-de-fourier]] — Introduce el concepto de autofunción SLI y la serie de Fourier continua que aquí se adapta a secuencias periódicas de $N_0$ armónicos finitos.
- [[transformada-de-fourier-continua-y-propiedades]] — Aporta el marco continuo original; contrasta su integral infinita y su escalado frente al periodo finito $2\pi$ de la DTFT.
- [[teorema-de-muestreo-nyquist-y-aliasing]] — Muestra cómo el muestreo replica el espectro continuo cada $\omega_s$, origen físico de la periodicidad $2\pi$ de la DTFT.
- [[muestreo-no-ideal-y-procesado-discreto-de-continuos]] — Introduce la secuencia asociada $x[n] = x_c(nT_s)$, la normalización $\Omega = \omega T_s$ y el filtro discreto equivalente que implementa retardos fraccionarios.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Presenta las ecuaciones en diferencias bajo reposo inicial que la DTFT transforma mediante la propiedad del retardo entero.
- [[enventanado-y-filtros-en-tiempo-discreto]] — Aplica la DTFT para analizar la fuga espectral por captura finita de muestras, los filtros discretos ideales y la respuesta en frecuencia de sistemas estables.
- [[transformada-z-bilateral-y-roc]] — Generaliza la DTFT al plano complejo $z = r e^{j\Omega}$ para estudiar secuencias crecientes cuya suma clásica diverge fuera de $|z| = 1$.
- [[map-ssit]] — Abre el bloque final de análisis espectral discreto en Señales y Sistemas y prepara el paso hacia la Transformada Z bilateral.

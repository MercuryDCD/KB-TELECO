---
area: senales-y-sistemas
subarea: fourier-y-analisis-espectral
secondary_areas:
  - matematicas
sources:
  - ssit
status: seed
aliases:
  - transformada de Fourier continua
  - TF
  - transformada inversa de Fourier
  - TFI
  - transformada de Fourier generalizada
  - función sinc
  - propiedad de dualidad
  - propiedad de modulación
  - teorema de Parseval
  - densidad espectral de energía
prerequisites:
  - "[[autofunciones-sli-y-series-de-fourier]]"
  - "[[senales-basicas-impulso-escalon-y-exponenciales]]"
  - "[[energia-potencia-y-parametros-de-senal]]"
  - "[[sistemas-sli-respuesta-al-impulso-y-convolucion]]"
updated: 2026-12-20
---

# Transformada de Fourier Continua y Propiedades

Las series de [[autofunciones-sli-y-series-de-fourier]] solo descomponen señales periódicas que se repiten eternamente. Sin embargo, los pulsos breves, los mensajes aislados y los transitorios de [[energia-potencia-y-parametros-de-senal]] tienen energía finita y no se repiten nunca. Al separar los periodos hacia el infinito, la **Transformada de Fourier (TF)** convierte las líneas del espectro en una curva continua de frecuencias. Además, sustituye la **convolución temporal** (deslizar, multiplicar e integrar) de [[sistemas-sli-respuesta-al-impulso-y-convolucion]] por un producto directo. Añadiendo impulsos de [[senales-basicas-impulso-escalon-y-exponenciales]] abarca también señales periódicas, y abre paso a [[enventanado-temporal-y-filtros-continuos]].

## Intuición e Invariante

La Transformada de Fourier extiende la serie de Fourier a señales no periódicas de energía finita. Convierte la suma discreta de armónicos en una integral continua de frecuencias. Sus propiedades traducen operaciones complejas en el tiempo, como derivar o convolucionar, en simples productos algebraicos sobre el espectro.

Recuerda de [[autofunciones-sli-y-series-de-fourier]] que una señal periódica solo contiene múltiplos enteros de una pulsación base. Conforme alargamos el periodo, esos múltiplos se juntan cada vez más. Recuerda también de [[senales-basicas-impulso-escalon-y-exponenciales]] que el impulso de Dirac concentra área unidad en un solo punto y aísla valores al integrarse.

Imagina grabar una sola palmada en una habitación vacía. Como ese sonido dura menos de un segundo y no se repite, imagínalo como una señal periódica con periodo de un siglo. Las notas armónicas quedan tan pegadas que forman un continuo suave de tonos. Cada frecuencia aporta una cantidad infinitesimal de amplitud, y al volver a sumarlas todas reconstruyes la palmada exacta.

Por ejemplo, un pulso rectangular breve tiene un espectro en forma de campana oscilante muy ancha. Si estiras el pulso al doble de anchura en el tiempo, su espectro se comprime a la mitad. Además, duplica su altura en el origen.

Dos invariantes dominan el análisis de Fourier. Primero, **la escala temporal y la anchura espectral son inversas**: comprimir una señal en el tiempo expande su espectro, y viceversa. Segundo, **la energía total se conserva intacta** entre tiempo y frecuencia. Así, el espectro al cuadrado mide cómo se reparte la energía por banda.

## Formalismo Canónico

Consideremos una señal aperiódica $x(t)$ de duración finita (o que decae rápido) y formemos una copia repetida $\tilde{x}(t)$ de periodo $T_0$, tal que $\lim_{T_0 \to \infty} \tilde{x}(t) = x(t)$. En su serie de Fourier con $\omega_0 = 2\pi/T_0$, los coeficientes valen $a_k = \frac{1}{T_0}\int_{-T_0/2}^{T_0/2} x(t)e^{-jk\omega_0 t}dt$. Definimos $X(j\omega) = \int_{-\infty}^{\infty} x(t)e^{-j\omega t}dt$ como la **densidad espectral** (envolvente continua que mide la amplitud y fase de cada frecuencia en $\omega$). Entonces se cumple $T_0 a_k = X(jk\omega_0)$. Al hacer $T_0 \to \infty$, el paso $\omega_0 \to d\omega$ se vuelve infinitesimal y $k\omega_0 \to \omega$ barre todo el eje real. El sumatorio converge al área continua bajo la curva (**integral de Riemann**).

### Ecuaciones de análisis y síntesis y convergencia

> [!note] Par de la Transformada de Fourier continua (TF directa e inversa)
> La **Transformada de Fourier directa (TF)** asigna a cada pulsación $\omega$ (en $\text{rad/s}$) su densidad espectral compleja $X(j\omega)$. La **Transformada Inversa de Fourier (TFI)** reconstruye $x(t)$ sumando sinusoides continuas ponderadas por $\frac{1}{2\pi}X(j\omega)d\omega$:

$$
X(j\omega) = \mathcal{F}\{x(t)\} = \int_{-\infty}^{\infty} x(t)\,e^{-j\omega t}\,dt \qquad \text{(Análisis / TF)}
$$

$$
x(t) = \mathcal{F}^{-1}\{X(j\omega)\} = \frac{1}{2\pi}\int_{-\infty}^{\infty} X(j\omega)\,e^{j\omega t}\,d\omega \qquad \text{(Síntesis / TFI)}
$$

La TF clásica existe y converge en energía ($L^2$, espacio de señales con energía finita $\int_{-\infty}^{\infty}|x(t)|^2 dt < \infty$) con error cuadrático nulo. Para garantizar convergencia puntual en todo instante continuo bastan las **condiciones de Dirichlet modificadas**:
1. $x(t)$ es absolutamente integrable: $\int_{-\infty}^{\infty}|x(t)|dt < \infty$.
2. Tiene un número finito de máximos y mínimos en todo intervalo finito.
3. Tiene un número finito de **discontinuidades de primera especie** (saltos finitos con límites laterales finitos) en todo intervalo finito.

En un salto en $t_0$, la TFI converge al promedio entre $x(t_0^-)$ (límite por la izquierda) y $x(t_0^+)$ (límite por la derecha): $\frac{x(t_0^-) + x(t_0^+)}{2}$.

### Transformada de Fourier generalizada y pares básicos

Las señales periódicas y el **escalón unidad** $u(t)$ ($0$ si $t < 0$ y $1$ si $t > 0$) tienen energía infinita y no cumplen $\int |x(t)|dt < \infty$. Sin embargo, si admitimos **impulsos de Dirac** $\delta(\omega - \omega_0)$ en frecuencia, obtenemos la **TF generalizada**, que unifica señales de energía y de potencia media finita. Al evaluar la TFI de $2\pi\delta(\omega - \omega_0)$ por la propiedad de tamizado ($\int f(\omega)\delta(\omega - \omega_0)d\omega = f(\omega_0)$), recuperamos $e^{j\omega_0 t}$.

El símbolo $\stackrel{\mathcal{F}}{\longleftrightarrow}$ denota el par señal–transformada. Si $x(t)$ es periódica de periodo $T_0$ con coeficientes $a_k$, aplicar linealidad produce un tren de deltas ponderadas por $2\pi a_k$. Si $x_p(t)$ es un único periodo con transformada $X_p(j\omega)$, se cumple $a_k = \frac{1}{T_0}X_p(jk\omega_0)$:

$$
x(t) = \sum_{k=-\infty}^{\infty} a_k\,e^{jk\omega_0 t} = \sum_{k=-\infty}^{\infty} x_p(t - kT_0) \quad \stackrel{\mathcal{F}}{\longleftrightarrow} \quad X(j\omega) = 2\pi\sum_{k=-\infty}^{\infty} a_k\,\delta(\omega - k\omega_0) = \omega_0\sum_{k=-\infty}^{\infty} X_p(jk\omega_0)\,\delta(\omega - k\omega_0)
$$

Definimos la función **seno cardinal normalizada** como $\operatorname{sinc}(u) = \frac{\sin(\pi u)}{\pi u}$ para $u \neq 0$, y $\operatorname{sinc}(0) = 1$. Sus ceros caen en los enteros $u = \pm 1, \pm 2, \dots$ Con ella, el pulso rectangular centrado $\Pi\big(\frac{t}{2T_1}\big)$ ($1$ si $|t| < T_1$ y $0$ si $|t| > T_1$) transforma a:

$$
\mathcal{F}\left\{\Pi\left(\frac{t}{2T_1}\right)\right\} = \int_{-T_1}^{T_1} e^{-j\omega t}\,dt = \frac{2\sin(\omega T_1)}{\omega} = 2T_1\,\operatorname{sinc}\left(\frac{\omega T_1}{\pi}\right)
$$

> [!note] Tabla de pares canónicos de Transformada de Fourier continua
> En las exponenciales decrecientes, $\operatorname{Re}\{a\} > 0$ indica parte real positiva de $a$.
>
> | Señal temporal $x(t)$ | Transformada $X(j\omega)$ | Observaciones clave |
> | :--- | :--- | :--- |
> | $\delta(t)$ | $1$ | Espectro plano de todas las frecuencias |
> | $\delta(t - t_0)$ | $e^{-j\omega t_0}$ | Módulo $1$, fase lineal con pendiente $-t_0$ |
> | $1$ | $2\pi\delta(\omega)$ | Solo componente continua en $\omega = 0$ |
> | $e^{j\omega_0 t}$ | $2\pi\delta(\omega - \omega_0)$ | Impulso desplazado a $\omega_0$ |
> | $\cos(\omega_0 t)$ | $\pi\big[\delta(\omega - \omega_0) + \delta(\omega + \omega_0)\big]$ | Dos impulsos reales pares |
> | $\sin(\omega_0 t)$ | $\frac{\pi}{j}\big[\delta(\omega - \omega_0) - \delta(\omega + \omega_0)\big]$ | Dos impulsos imaginarios impares |
> | $\sum_{k=-\infty}^{\infty} \delta(t - kT_0)$ | $\omega_0\sum_{k=-\infty}^{\infty} \delta(\omega - k\omega_0)$ ($\omega_0 = \frac{2\pi}{T_0}$) | Un tren de impulsos transforma en otro tren |
> | $\Pi\left(\frac{t}{2T_1}\right)$ ($1$ si $|t|<T_1$) | $\frac{2\sin(\omega T_1)}{\omega} = 2T_1\,\operatorname{sinc}\left(\frac{\omega T_1}{\pi}\right)$ | Nulos en $\omega = k\pi/T_1$ ($k \neq 0$) |
> | $\frac{\sin(Wt)}{\pi t} = \frac{W}{\pi}\operatorname{sinc}\left(\frac{Wt}{\pi}\right)$ | $\Pi\left(\frac{\omega}{2W}\right)$ ($1$ si $|\omega|<W$) | Dual del pulso rectangular (filtro ideal) |
> | $e^{-at}u(t)$, $\operatorname{Re}\{a\} > 0$ | $\frac{1}{a + j\omega}$ | Exponencial causal decreciente |
> | $\frac{t^{n-1}}{(n-1)!}e^{-at}u(t)$, $\operatorname{Re}\{a\} > 0$ | $\frac{1}{(a + j\omega)^n}$ | Orden $n \ge 1$ (vía derivación en $\omega$) |
> | $u(t)$ | $\frac{1}{j\omega} + \pi\delta(\omega)$ | El término $\pi\delta(\omega)$ aporta el valor medio $1/2$ |

### Propiedades operativas, dualidad y Teorema de Parseval

La simetría entre la TF y la TFI genera pares duales de propiedades. Destaca la **dualidad**, que intercambia tiempo y frecuencia salvo un signo y $2\pi$. La **modulación** iguala el producto temporal con la **convolución** $*$ espectral (deslizar, multiplicar e integrar en $\omega$).

> [!important] Propiedades fundamentales de la TF continua ($\mathcal{F}\{x(t)\} = X(j\omega)$, $\mathcal{F}\{y(t)\} = Y(j\omega)$)
> | Propiedad | Operación en el tiempo | Operación en frecuencia |
> | :--- | :--- | :--- |
> | **Linealidad** | $\alpha x(t) + \beta y(t)$ | $\alpha X(j\omega) + \beta Y(j\omega)$ |
> | **Desplazamiento temporal** | $x(t - t_0)$ | $e^{-j\omega t_0} X(j\omega)$ |
> | **Desplazamiento en frecuencia** | $e^{j\omega_0 t} x(t)$ | $X(j(\omega - \omega_0))$ |
> | **Inversión temporal** | $x(-t)$ | $X(-j\omega)$ |
> | **Conjugación** | $x^*(t)$ | $X^*(-j\omega)$ |
> | **Escalado temporal** ($a \neq 0$) | $x(at)$ | $\frac{1}{|a|} X\left(j\frac{\omega}{a}\right)$ |
> | **Dualidad** | $X(jt)$ | $2\pi\,x(-\omega)$ |
> | **Convolución lineal** | $x(t) * y(t)$ | $X(j\omega)\,Y(j\omega)$ |
> | **Modulación (producto)** | $x(t)\,y(t)$ | $\frac{1}{2\pi}\big[X(j\omega) * Y(j\omega)\big]$ |
> | **Derivación temporal** | $\frac{d^n x(t)}{dt^n}$ | $(j\omega)^n X(j\omega)$ |
> | **Derivación en frecuencia** | $t\,x(t)$ | $j\frac{dX(j\omega)}{d\omega}$ |
> | **Integración** | $\int_{-\infty}^{t} x(\tau)\,d\tau = x(t) * u(t)$ | $\frac{1}{j\omega}X(j\omega) + \pi X(j0)\delta(\omega)$ |

Al combinar **inversión** y **conjugación**, si $x(t)$ es **real**, su espectro es **hermítico** ($X(j\omega) = X^*(-j\omega)$: módulo par $|X(j\omega)| = |X(-j\omega)|$ y fase impar). Así, una señal real y par tiene TF real y par; una señal real e impar tiene TF imaginaria pura e impar.

Por otra parte, la convolución lineal de dos señales periódicas del mismo periodo $T_0$ divergiría al integrar en todo $(-\infty, \infty)$. En su lugar se emplea la **convolución circular** $z(t) = x(t) \circledast y(t) = \int_{\langle T_0 \rangle} x(\tau)y(t - \tau)d\tau$, integrada solo sobre un periodo. Sus coeficientes de serie cumplen $c_k = T_0 a_k b_k$, por lo que $Z(j\omega) = 2\pi\sum_{k=-\infty}^{\infty}(T_0 a_k b_k)\delta(\omega - k\omega_0)$.

Para probar la **propiedad de dualidad**, evaluamos la TFI en $-t$: $2\pi x(-t) = \int_{-\infty}^{\infty} X(j\omega)e^{-j\omega t}d\omega$. Si renombramos las variables mudas ($t \to \omega$ y $\omega \to \tau$), el lado derecho coincide con $\mathcal{F}\{X(j\tau)\}$ evaluada en $\omega$. Aplicando dualidad al par del pulso rectangular $\Pi\big(\frac{t}{2T_1}\big) \leftrightarrow \frac{2\sin(\omega T_1)}{\omega}$ con $T_1 = W$, obtenemos de inmediato el par dual del filtro ideal (novena fila del cuadro de pares).

Para demostrar el **Teorema de Parseval** en señales de energía finita, sustituimos $x^*(t)$ mediante su TFI conjugada e intercambiamos el orden de integración:

$$
E_x = \int_{-\infty}^{\infty} |x(t)|^2\,dt = \int_{-\infty}^{\infty} x(t)\left[\frac{1}{2\pi}\int_{-\infty}^{\infty} X^*(j\omega)\,e^{-j\omega t}\,d\omega\right]dt = \frac{1}{2\pi}\int_{-\infty}^{\infty} |X(j\omega)|^2\,d\omega
$$

La magnitud $|X(j\omega)|^2$ recibe el nombre de **densidad espectral de energía**. Mide cuánta energía aporta la señal por unidad de pulsación (dividido por $2\pi$).

![[assets/transformada-de-fourier-continua-y-propiedades-dualidad-y-modulacion.svg]]

**Ejemplo resuelto (modulación por coseno y simetría bilateral):**
1. *Modulación por coseno:* sea $y(t) = x(t)\cos(\omega_0 t)$. Aplicando la propiedad de modulación y el espectro del coseno:

$$
Y(j\omega) = \frac{1}{2\pi}\big[X(j\omega) * \pi(\delta(\omega - \omega_0) + \delta(\omega + \omega_0))\big] = \frac{1}{2}\big[X(j(\omega - \omega_0)) + X(j(\omega + \omega_0))\big]
$$

Multiplicar por un coseno traslada el espectro original a $\pm\omega_0$ repartido en dos copias a mitad de altura. Este es el principio de la radio de **amplitud modulada (AM)**.

2. *TF por linealidad e inversión temporal ($e^{-a|t|}$):* para transformar $x(t) = e^{-a|t|}$ ($a > 0$), la separamos en $x(t) = e^{-at}u(t) + e^{at}u(-t)$. Si llamamos $x_1(t) = e^{-at}u(t)$ con $X_1(j\omega) = \frac{1}{a + j\omega}$, por linealidad e inversión temporal ($x_1(-t) \leftrightarrow X_1(-j\omega)$) resulta:

$$
X(j\omega) = X_1(j\omega) + X_1(-j\omega) = \frac{1}{a + j\omega} + \frac{1}{a - j\omega} = \frac{2a}{a^2 + \omega^2}
$$

El espectro queda real y par, en consonancia con una señal real y par.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos al operar con la Transformada de Fourier
> - **Multiplicar espectros con deltas en convolución:** la propiedad $x(t)*y(t) \leftrightarrow X(j\omega)Y(j\omega)$ falla si $x$ e $y$ son ambas periódicas con armónicos coincidentes. Aparece $\delta(\omega - \omega_0)^2$, que no es integrable; en señales del mismo periodo $T_0$ se usa la convolución circular.
> - **Aplicar Parseval de energía a señales periódicas:** integrar $\frac{1}{2\pi}\int |X(j\omega)|^2 d\omega$ sobre una TF generalizada genera deltas al cuadrado e infinito. Las señales periódicas emplean la suma discreta $P_{\text{av}} = \sum |a_k|^2$.
> - **Encadenar dos integradores ideales en Fourier:** el primer integrador aporta $\frac{1}{j\omega} + \pi\delta(\omega)$, pero dos en serie tienen respuesta rampa $r(t) = t u(t)$ que diverge. En frecuencia produce otra vez $\delta^2(\omega)$ en el origen y requiere Transformada de Laplace.
> - **Olvidar el factor $2\pi$ en dualidad y modulación:** al usar pulsación angular $\omega$, la TFI divide por $2\pi$. Eso introduce $2\pi$ en dualidad y $1/(2\pi)$ tanto en el producto temporal como en Parseval.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** emplea la pulsación $\omega$ y escribe $X(j\omega)$ para conectar directamente con Laplace ($s = j\omega$). Define $\operatorname{sinc}(u) = \frac{\sin(\pi u)}{\pi u}$ y formula la derivación en frecuencia como $t\,x(t) \leftrightarrow j\frac{dX(j\omega)}{d\omega}$ (equivalente a $-jt\,x(t) \leftrightarrow \frac{dX(j\omega)}{d\omega}$).
- **Textos de comunicaciones y física matemática:** cuando se usa frecuencia lineal $f = \omega/(2\pi)$ ($\text{Hz}$), el núcleo cambia a $e^{-j2\pi f t}$. Así desaparecen los factores $2\pi$ de TFI, dualidad ($X(f) \leftrightarrow x(-f)$), modulación y Parseval ($E_x = \int |X(f)|^2 df$). Otros autores usan $\operatorname{sinc}_{\text{no norm}}(x) = \frac{\sin(x)}{x}$, con ceros en $\pm\pi$ en lugar de $\pm 1$.
- **Procesado Digital de Señales:** las tablas continuas sirven de guía directa para la **transformada de Fourier en tiempo discreto (DTFT)**, cuyo espectro es periódico cada $2\pi$.

## Conceptos Relacionados

- [[autofunciones-sli-y-series-de-fourier]] — Deduce el caso periódico previo del que nace la Transformada de Fourier continua al llevar el periodo $T_0 \to \infty$.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Proporciona las deltas de Dirac, el escalón unitario y las exponenciales complejas base de la transformada generalizada.
- [[energia-potencia-y-parametros-de-senal]] — Define la energía total $E_x$ y distingue señales de energía finita frente a potencia media finita para saber qué forma de Parseval aplicar.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Define la integral de convolución y la condición de estabilidad BIBO que garantiza la existencia de $H(j\omega)$.
- [[enventanado-temporal-y-filtros-continuos]] — Aplica la propiedad de modulación al recorte finito de señales y usa $Y(j\omega) = H(j\omega)X(j\omega)$ para analizar filtros ideales, redes $RC$ y filtros inversos.
- [[teorema-de-muestreo-nyquist-y-aliasing]] — Aplica la transformada del tren de impulsos, la modulación y la dualidad con `sinc`. Permite muestrear y reconstruir señales continuas sin pérdida.
- [[muestreo-no-ideal-y-procesado-discreto-de-continuos]] — Reutiliza la transformada de trenes periódicos de pulsos y del pulso rectangular desplazado para modelar el muestreo natural y el retenedor de orden cero.
- [[transformada-de-laplace-bilateral-y-roc]] — Extiende la Transformada de Fourier al plano complejo $s = \sigma + j\omega$ para analizar señales crecientes que carecen de TF clásica.
- [[transformada-de-fourier-en-tiempo-discreto-dtft]] — Adapta la descomposición espectral a secuencias de tiempo discreto, generando espectros continuos periódicos cada $2\pi$.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Aporta la integración por partes y el cambio de variable con los que se demuestran las propiedades de derivación, escalado e inversión en frecuencia.
- [[integrales-impropias-y-convergencia]] — Respalda la condición clásica de integrabilidad absoluta $\int_{-\infty}^{+\infty} |x(t)|\,dt < \infty$ que asegura la convergencia de la integral de Fourier.
- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Aplica el espectro y la respuesta $H(f)$ a la comparación de ancho de banda, atenuación y eficiencia espectral en canales reales.
- [[modulacion-analogica-y-digital-basica]] — Usa la propiedad de modulación (traslación en frecuencia) para explicar por qué una portadora desplaza el espectro a $\pm f_p$.
- [[map-ssit]] — Sitúa la Transformada de Fourier y sus propiedades en el corazón del bloque espectral en tiempo continuo.

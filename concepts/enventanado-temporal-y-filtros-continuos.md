---
area: senales-y-sistemas
subarea: fourier-y-analisis-espectral
secondary_areas:
  - circuitos-y-electronica
sources:
  - ssit
status: seed
aliases:
  - enventanado temporal
  - resolución espectral
  - fuga espectral
  - filtro paso bajo ideal
  - filtro paso banda ideal
  - filtro paso alto ideal
  - distorsión lineal
  - filtro de Butterworth
  - diagrama polo-cero
  - filtro inverso
prerequisites:
  - "[[transformada-de-fourier-continua-y-propiedades]]"
  - "[[ecuaciones-diferenciales-y-en-diferencias-sli]]"
  - "[[resonancia-y-respuesta-en-frecuencia-rlc]]"
updated: 2026-12-20
---

# Enventanado Temporal y Filtros Continuos

La [[transformada-de-fourier-continua-y-propiedades]] exige conocer la señal desde el pasado infinito hasta el futuro infinito, algo imposible al medir. Además, un **filtro ideal** deja pasar intacta una banda de frecuencias y anula en seco el resto. Eso exigiría responder antes de que llegue la señal, violando la condición **causal**. Aquí unimos ambas limitaciones físicas. Analizamos cómo recortar con una **ventana temporal** limita la **resolución espectral**. Después vemos cómo las ecuaciones diferenciales de [[ecuaciones-diferenciales-y-en-diferencias-sli]] construyen filtros causales y su **filtro inverso**. Nos apoyamos también en las **redes resonantes** (circuitos con intercambio magnético y eléctrico) de [[resonancia-y-respuesta-en-frecuencia-rlc]].

## Intuición e Invariante

Observar una señal real durante un tiempo finito equivale a multiplicarla por una ventana. Eso difumina los picos del espectro y crea oscilaciones laterales que ocultan tonos débiles. En paralelo, los filtros reales sustituyen los cortes bruscos ideales por modelos físicos estables cuyos rasgos internos deciden su velocidad, oscilación e invertibilidad.

Recuerda de [[transformada-de-fourier-continua-y-propiedades]] que multiplicar en el tiempo equivale a convolucionar espectros, y que un filtro multiplica cada frecuencia por su respuesta en frecuencia. Recuerda también de [[ecuaciones-diferenciales-y-en-diferencias-sli]] que una ecuación diferencial con reposo inicial define un sistema lineal, invariante y causal. Finalmente, en [[resonancia-y-respuesta-en-frecuencia-rlc]] viste cómo los parámetros del circuito fijan el amortiguamiento.

Imagina mirar las luces de dos farolas lejanas a través de una rendija estrecha. El borde duro de la rendija difumina cada foco en una mancha rodeada de halos. Si las farolas están muy juntas, sus manchas se funden en una sola. Si una brilla mucho más, sus halos tapan a la débil: ensanchar la rendija afina la mancha central y suavizar sus bordes apaga los halos.

Por ejemplo, un circuito sencillo con una resistencia y un condensador ($RC$) no corta en seco las frecuencias altas como un filtro ideal. Sin embargo, deja pasar los tonos graves y atenúa poco a poco los agudos de forma causal y realizable.

Dos invariantes rigen el diseño real. Primero, **resolución y fuga espectral compiten**: alargar la captura afina el pico central para separar tonos cercanos. Suavizar sus bordes reduce los halos laterales, pero ensancha un poco ese pico. Segundo, **la estabilidad causal impone una región prohibida** en las raíces internas del filtro. Lograr un filtro inverso estable sin derivadores exige esa misma condición arriba y abajo.

## Formalismo Canónico

### Enventanado temporal: resolución y fuga espectral

En cualquier instrumento solo medimos una señal $x(t)$ durante un intervalo finito, por ejemplo $[-T, T]$ (duración total $2T$). Modelamos esa captura multiplicando $x(t)$ por una **ventana** $w(t)$, por defecto el pulso rectangular $\Pi(t/(2T))$ que vale $1$ en $|t| < T$ y $0$ fuera:

$$
x_w(t) = x(t)\,w(t) \quad \stackrel{\mathcal{F}}{\longleftrightarrow} \quad X_w(j\omega) = \frac{1}{2\pi}\big[X(j\omega) * W(j\omega)\big]
$$

Por la propiedad de modulación de [[transformada-de-fourier-continua-y-propiedades]], el espectro observado convoluciona el espectro teórico $X(j\omega)$ con el de la ventana $W(j\omega) = 2T\,\operatorname{sinc}\left(\frac{\omega T}{\pi}\right)$, donde $\operatorname{sinc}(u) = \frac{\sin(\pi u)}{\pi u}$. Si $x(t) = e^{j\omega_0 t}$ es una sinusoide compleja pura, su delta ideal $2\pi\delta(\omega - \omega_0)$ se convierte en una campana $\operatorname{sinc}$ centrada en $\omega_0$:

$$
X_w(j\omega) = 2T\,\operatorname{sinc}\left(\frac{(\omega - \omega_0)T}{\pi}\right) = \frac{2\sin\big((\omega - \omega_0)T\big)}{\omega - \omega_0}
$$

Aparecen dos degradaciones medibles respecto al espectro teórico:
1. **Ensanchamiento del lóbulo principal (resolución espectral):** los primeros ceros junto a $\omega_0$ caen en $\omega_0 \pm \frac{\pi}{T}$ (anchura del lóbulo central $\frac{2\pi}{T}$). Para separar dos sinusoides iguales en $\omega_0$ y $\omega_1$, exigimos que un pico caiga al menos en el primer cero del otro ($\omega_0 + \frac{\pi}{T_{\min}} = \omega_1 - \frac{\pi}{T_{\min}}$):

$$
T_{\min} = \frac{2\pi}{|\omega_1 - \omega_0|} \qquad \text{(duración total } 2T_{\min} = \frac{4\pi}{|\omega_1 - \omega_0|}\text{)}
$$

2. **Lóbulos secundarios (fuga espectral):** los cortes bruscos de $\Pi(t/(2T))$ en $t = \pm T$ producen oscilaciones laterales altas (el primer lóbulo lateral alcanza $\approx 21\%$ del pico central) que ocultan tonos vecinos débiles. Sustituir el rectángulo por una **ventana suavizada** (triangular o coseno/Hann) atenúa esos lóbulos laterales, aunque duplica aproximadamente el ancho del lóbulo principal.

### Respuesta en frecuencia, distorsión lineal y filtros ideales

En un sistema SLI estable con respuesta impulsiva $h(t)$ real, la salida cumple $Y(j\omega) = H(j\omega)X(j\omega)$. Aquí $H(j\omega) = |H(j\omega)|e^{j\arg H(j\omega)}$ es la **respuesta en frecuencia**, que es hermítica cuando $h(t)$ es real. Así, su **respuesta en amplitud** $|H(j\omega)|$ es par y su **respuesta en fase** $\arg H(j\omega)$ es impar. Representar $20\log_{10}|H(j\omega)|$ en decibelios y la fase frente a $\log_{10}\omega$ se llama **diagrama de Bode**.

Un sistema SLI **no crea frecuencias nuevas**; solo reescala y desfasa las de entrada. Llamamos **sistema sin distorsión** al que entrega $y(t) = K\,x(t - t_0)$ para $K > 0$ (si $K < 0$ la fase añade $\pm\pi$). Esto exige módulo plano y fase lineal con pendiente $-t_0$:

$$
h_{\text{sin dist.}}(t) = K\,\delta(t - t_0) \quad \Longleftrightarrow \quad H_{\text{sin dist.}}(j\omega) = K\,e^{-j\omega t_0} \quad \Big(|H| = K,\; \arg H = -\omega t_0 \;\text{ para } K > 0\Big)
$$

Cualquier otra deformación producida por un sistema SLI se llama **distorsión lineal** y es reversible en banda útil. Distinguimos dos tareas: el problema **directo** ($y = \mathcal{F}^{-1}\{H\cdot X\}$ conocidas $x$ y $h$) y la **identificación de sistemas** ($H = Y/X$ conocidas $x$ e $y$, para hallar $h$).

> [!note] Filtros ideales continuos (fase nula y ganancia unidad en banda de paso)
> - **Paso bajo ideal (LP, *Low-Pass*):** deja pasar $|\omega| < W$ ($H_{\text{LP}}(j\omega) = \Pi\big(\frac{\omega}{2W}\big)$), con ancho de banda $W$. Su respuesta impulsiva es $h_{\text{LP}}(t) = \frac{\sin(Wt)}{\pi t} = \frac{W}{\pi}\operatorname{sinc}\left(\frac{Wt}{\pi}\right)$.
> - **Paso banda ideal (BP, *Band-Pass*):** deja pasar $\omega_1 < |\omega| < \omega_2$ (ancho $W = \omega_2 - \omega_1$, centro $\omega_c = \frac{\omega_1 + \omega_2}{2}$). Su respuesta impulsiva vale $h_{\text{BP}}(t) = \frac{\sin(\omega_2 t) - \sin(\omega_1 t)}{\pi t} = 2\frac{\sin\big(\frac{W}{2}t\big)}{\pi t}\cos(\omega_c t)$.
> - **Paso alto ideal (HP, *High-Pass*):** deja pasar $|\omega| > W$ ($H_{\text{HP}}(j\omega) = 1 - \Pi\big(\frac{\omega}{2W}\big)$), con $h_{\text{HP}}(t) = \delta(t) - \frac{\sin(Wt)}{\pi t}$.

Ningún filtro ideal es físicamente realizable porque su respuesta impulsiva $\operatorname{sinc}$ tiene **duración infinita y es no causal** ($h(t) \neq 0$ para $t < 0$). El sistema tendría que responder antes de recibir la señal.

![[assets/enventanado-temporal-y-filtros-continuos-enventanado-y-rc.svg]]

### Filtros definidos por EDLCC, polos, ceros y segundo orden

Para construir filtros causales realizables aproximamos la banda ideal dentro de unos márgenes de tolerancia. Usamos cocientes de polinomios en $(j\omega)$, como la familia de **Butterworth** (máximamente plana en banda de paso). Partimos de la ecuación diferencial lineal de coeficientes constantes (EDLCC) de [[ecuaciones-diferenciales-y-en-diferencias-sli]] bajo reposo inicial. Si además cumple **estabilidad BIBO** (*Bounded-Input Bounded-Output*: entrada acotada genera salida acotada), la TF cambia cada derivada $d^k/dt^k$ por $(j\omega)^k$:

$$
\sum_{k=0}^{N} a_k \frac{d^k y(t)}{dt^k} = \sum_{l=0}^{M} b_l \frac{d^l x(t)}{dt^l} \quad \Longrightarrow \quad H(j\omega) = \frac{Y(j\omega)}{X(j\omega)} = \frac{\sum_{l=0}^{M} b_l (j\omega)^l}{\sum_{k=0}^{N} a_k (j\omega)^k} = K\,\frac{\prod_{r=1}^{M_z} (j\omega - z_r)}{\prod_{i=1}^{N_p} (j\omega - \rho_i)^{m_i}}
$$

Las raíces del denominador $\rho_i$ se llaman **polos** (marcados con $\times$) y las del numerador $z_r$ se llaman **ceros** (marcados con $\circ$). Juntos forman el **diagrama polo-cero** de orden $N$. Si $M \ge N$, dividimos los polinomios para extraer un cociente $\sum C_i (j\omega)^i$ (impulsos y sus derivadas). Queda un resto estricto $H'(j\omega)$ con grado del numerador menor que el denominador. Luego descomponemos $H'(j\omega)$ en fracciones simples respecto a la variable completa $u = (j\omega)$:

$$
H'(j\omega) = \sum_{i=1}^{N_p}\sum_{r=1}^{m_i} \frac{A_{i r}}{(j\omega - \rho_i)^r}, \qquad A_{i r} = \frac{1}{(m_i - r)!}\left.\frac{d^{m_i - r}}{du^{m_i - r}}\Big[(u - \rho_i)^{m_i} H'(u)\Big]\right|_{u = \rho_i}
$$

Recordando el **escalón unidad** $u(t)$ ($0$ si $t < 0$, $1$ si $t > 0$), cada fracción simple invierte en $\frac{t^{r-1}}{(r-1)!}e^{\rho_i t}u(t)$, siempre causal. Para que todas las exponenciales decrezcan y el sistema sea **estable BIBO**, todo polo debe caer en el **semiplano izquierdo** (parte real estrictamente negativa):

$$
\operatorname{Re}\{\rho_i\} < 0 \quad \forall i \qquad \text{(estabilidad BIBO de un filtro causal EDLCC)}
$$

En un **filtro real** ($a_k, b_l \in \mathbb{R}$), los polos complejos aparecen por parejas conjugadas $\rho_2 = \rho_1^*$ (con $A_2 = A_1^*$) formando sinusoides amortiguadas. Consideremos un sistema de **segundo orden**, como una suspensión de masa $m$, amortiguador $b$ y muelle $k$. Su ecuación es $m\ddot{y} + b\dot{y} + ky = x$, donde $\dot{y}, \ddot{y}$ son la primera y segunda derivada temporal. De forma análoga funciona el circuito **RLC** (resistencia, bobina y condensador) de [[resonancia-y-respuesta-en-frecuencia-rlc]]. En ambos, el discriminante $b^2 - 4mk$ fija tres regímenes estables:
1. **$b^2 - 4mk > 0$ (sobreamortiguado):** dos polos reales negativos distintos; el polo más cercano al eje imaginario domina una respuesta lenta sin rebasamiento.
2. **$b^2 - 4mk = 0$ (amortiguamiento crítico):** un polo real doble $\rho = -\frac{b}{2m}$ con término $t e^{\rho t}u(t)$; logra el retorno más rápido al escalón sin oscilar.
3. **$b^2 - 4mk < 0$ (subamortiguado):** dos polos complejos conjugados $\rho_{1,2} = -\frac{b}{2m} \pm j\omega_d$, donde $\omega_d$ es la **pulsación de oscilación amortiguada**. Su respuesta impulsiva $e^{-\frac{b}{2m}t}\sin(\omega_d t)u(t)$ acelera el arranque a costa de sobreoscilar.

### El filtro inverso (igualador o ecualizador)

Dado un sistema SLI con respuesta $H(j\omega)$, su **filtro inverso** $H_{\text{inv}}(j\omega)$ compensa sus alteraciones en serie para recuperar la entrada exacta ($h(t) * h_{\text{inv}}(t) = \delta(t)$):

$$
H(j\omega)\,H_{\text{inv}}(j\omega) = 1 \quad \Longrightarrow \quad H_{\text{inv}}(j\omega) = \frac{1}{H(j\omega)}
$$

En filtros racionales, invertir $H(j\omega)$ **intercambia los polos y los ceros**. Para lograr un inverso **causal y estable BIBO** sin derivadores ideales, el filtro directo debe cumplir tres requisitos. Debe ser **bipropio** (igual grado $M = N$ en numerador y denominador) y no anularse en frecuencia ($H(j\omega) \neq 0$). Además, todos sus polos y ceros deben estar en el semiplano izquierdo ($\operatorname{Re}\{\rho_i\} < 0$ y $\operatorname{Re}\{z_r\} < 0$). Esta última propiedad se llama **fase mínima**, pues logra el menor desfase posible para esa misma respuesta en amplitud.

**Ejemplo resuelto (filtro paso bajo $RC$ y su inverso):** en una red $RC$ con entrada $x(t)$ y salida $y(t)$ en el condensador descargado ($RC\frac{dy}{dt} + y = x$), aplicamos la TF y despejamos $H(j\omega)$:

$$
RC(j\omega)Y(j\omega) + Y(j\omega) = X(j\omega) \quad \Longrightarrow \quad H(j\omega) = \frac{1/RC}{j\omega + 1/RC}
$$

Su módulo vale $|H(j\omega)| = \frac{1}{\sqrt{1 + (\omega RC)^2}}$ (Butterworth de orden $1$). Su **corte a $-3\text{ dB}$** (donde la amplitud cae a $1/\sqrt{2} \approx 70.7\%$ y la potencia a la mitad) ocurre en $\omega_c = 1/RC$. Su fase vale $-\arctan(\omega RC)$ (casi lineal cerca de $\omega = 0$) y su respuesta impulsiva es $h(t) = \frac{1}{RC}e^{-t/(RC)}u(t)$ (polo en $-1/RC$). Al ser $M = 0 < N = 1$, su inverso es impropio: $H_{\text{inv}}(j\omega) = 1 + RC(j\omega)$, equivalente a $h_{\text{inv}}(t) = \delta(t) + RC\frac{d\delta(t)}{dt}$ (sumar la señal y su derivada escalada).

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con enventanado y filtros continuos
> - **Olvidar que la respuesta $\operatorname{sinc}$ es no causal:** un filtro ideal con banda rectangular es irrealizable en tiempo real porque $h(t) = \frac{\sin(Wt)}{\pi t} \neq 0$ para todo $t < 0$. Solo puede aproximarse retardando la señal o usando filtros racionales causales.
> - **Suponer que todo filtro estable tiene inverso estable BIBO:** un filtro ideal paso bajo anula $|\omega| > W$ y destruye esa información. Un filtro con ceros en el semiplano derecho ($\operatorname{Re}\{z_r\} > 0$) o con $M < N$ tampoco admite inverso causal estable BIBO sin derivadores ideales.
> - **Derivar respecto a $\omega$ en lugar de $(j\omega)$ en residuos:** para polos múltiples ($m_i \ge 2$), las derivadas de residuos usan la variable completa $u = j\omega$. Derivar solo respecto a $\omega$ introduce factores $j$ erróneos.
> - **Creer que suavizar la ventana mejora todo a la vez:** una ventana triangular o de Hann reduce la fuga espectral lateral. Sin embargo, ensancha el lóbulo principal y empeora la separación entre frecuencias cercanas para igual duración $2T$.

En el filtro inverso del $RC$, el término derivador hace que $|H_{\text{inv}}(j\omega)| = \sqrt{1 + (\omega RC)^2}$ crezca sin cota a altas frecuencias. Ante entradas discontinuas o ruido agudo, un ecualizador ideal amplifica mucho ese ruido. Por eso en la práctica se limita su ganancia fuera de banda.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** resuelve filtros EDLCC estables mediante $H(j\omega)$ y residuos en $(j\omega)$. Luego introduce la Transformada de Laplace para sistemas inestables o con condiciones iniciales no nulas. *(Nota sobre las diapositivas de SSIT en el ejemplo masa-muelle-amortiguador: el texto intercambia puntualmente los nombres «subcrítico» y «supercrítico». Aquí seguimos la convención física estándar e IACR: factor de amortiguamiento $\zeta > 1$ sobreamortiguado con polos reales y $\zeta < 1$ subamortiguado con polos complejos).*
- **Introducción al Análisis de Circuitos (IACR):** en [[resonancia-y-respuesta-en-frecuencia-rlc]] y [[circuitos-de-primer-orden-rc-y-rl]] deduce estas ecuaciones en redes $RC$ y $RLC$. Usa la constante de tiempo $\tau = RC$, la pulsación natural $\omega_0$, el factor de calidad $Q$ y el amortiguamiento $\zeta$.
- **Procesado Digital de Señales:** adapta estas técnicas al dominio discreto. Allí el enventanado controla la fuga espectral de la **transformada discreta y rápida de Fourier (DFT/FFT)**. Además, los filtros **de respuesta impulsiva infinita (IIR)** suelen diseñarse discretizando prototipos de Butterworth o Chebyshev.

## Conceptos Relacionados

- [[transformada-de-fourier-continua-y-propiedades]] — Aporta las propiedades de modulación, convolución, derivación y desplazamiento temporal con las que se deducen el enventanado y $H(j\omega)$.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Formula el modelo EDLCC continuo bajo reposo inicial cuyo cociente polinómico en $(j\omega)$ se invierte aquí por fracciones simples.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Conecta los filtros de segundo orden, el corte a $-3\text{ dB}$, el diagrama de polos en el plano $s$ y el amortiguamiento $\zeta$ con circuitos reales.
- [[circuitos-de-primer-orden-rc-y-rl]] — Estudia en el dominio temporal el circuito $RC$ analizado aquí como filtro paso bajo de Butterworth de primer orden.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Define la estabilidad BIBO ($\int|h(t)|dt < \infty$) y la invertibilidad ($h * h_{\text{inv}} = \delta$) en tiempo antes de traducirlas a polos y ceros.
- [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]] — Generaliza $H(j\omega)$ a la función de transferencia $H(s)$ para sistemas inestables o con condiciones iniciales no nulas mediante polos, ceros y región de convergencia.
- [[teorema-de-muestreo-nyquist-y-aliasing]] — Emplea el filtro paso bajo ideal $H_R(j\omega)$ como reconstructor teórico de señales muestreadas y explica los límites físicos de su respuesta `sinc` no causal.
- [[muestreo-no-ideal-y-procesado-discreto-de-continuos]] — Aplica la inversión espectral de filtros para compensar la caída del retenedor de orden cero y traduce filtros continuos $H_c(j\omega)$ a equivalentes discretos.
- [[enventanado-y-filtros-en-tiempo-discreto]] — Traslada el análisis de resolución, fuga espectral, filtros ideales y polos causales del semiplano izquierdo continuo al círculo unidad discreto.
- [[continuidad-y-teoremas-sobre-intervalos]] — Justifica la extensión por continuidad de $\operatorname{sinc}(t) = \sin(\pi t)/(\pi t)$ en el origen ($t = 0$) para completar la respuesta impulsiva del filtro ideal.
- [[map-ssit]] — Cierra el estudio del análisis de Fourier en tiempo continuo y prepara la generalización hacia la Transformada de Laplace bilateral.

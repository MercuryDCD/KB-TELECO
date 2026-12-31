---
area: senales-y-sistemas
subarea: analisis-temporal-y-sistemas-sli
secondary_areas:
  - circuitos-y-electronica
sources: [ssit]
status: seed
aliases:
  - ecuación diferencial lineal de coeficientes constantes
  - EDLCC
  - ecuación en diferencias lineal de coeficientes constantes
  - reposo inicial
  - resto nulo
  - respuesta libre y forzada
  - filtro FIR
  - filtro IIR
prerequisites:
  - "[[sistemas-interconexion-y-propiedades]]"
  - "[[sistemas-sli-respuesta-al-impulso-y-convolucion]]"
  - "[[circuitos-de-primer-orden-rc-y-rl]]"
updated: 2026-12-20
---

# Ecuaciones Diferenciales y en Diferencias SLI

Muchos sistemas de ingeniería no vienen dados por su respuesta ante un pulso unitario (su respuesta al impulso $h$), sino por ecuaciones dinámicas. Es el caso de los circuitos de [[circuitos-de-primer-orden-rc-y-rl]] o los filtros de audio digitales. Partimos de las propiedades de [[sistemas-interconexion-y-propiedades]] y la caracterización impulsiva de [[sistemas-sli-respuesta-al-impulso-y-convolucion]]. Aquí formalizamos las **ecuaciones diferenciales y en diferencias lineales de coeficientes constantes** bajo **reposo inicial**. Distinguimos filtros de memoria finita frente a recursivos, preparando el salto a Laplace y Transformada Z.

## Intuición e Invariante

Una ecuación diferencial (en tiempo continuo) o en diferencias (en tiempo discreto) liga la salida actual con derivadas o muestras pasadas y con la entrada. Para saber cómo evolucionará desde un instante concreto hace falta conocer sus **condiciones iniciales**, que resumen la energía o los datos guardados justo antes.

Recuerda de [[sistemas-interconexion-y-propiedades]] que un sistema lineal entrega salida cero ante entrada cero, y uno invariante reacciona igual a cualquier hora. Recuerda de [[sistemas-sli-respuesta-al-impulso-y-convolucion]] que un filtro discreto procesa secuencias ponderando muestras. Finalmente, en [[circuitos-de-primer-orden-rc-y-rl]], la evolución de una red suma el efecto de su carga previa y el de la fuente externa.

Imagina dos filtros digitales de audio para suavizar picos bruscos. El primero promedia únicamente las últimas tres muestras que llegan del micrófono: si entra silencio, tras tres pasos vuelve a cero. El segundo mezcla la entrada actual con el último valor que él mismo calculó. Esa **realimentación interna** prolonga un solo chasquido con ecos decrecientes interminables.

El invariante crucial concilia la memoria previa con la linealidad. Si hay energía o valores residuales antes de aplicar la señal nueva, esa memoria genera una salida propia independiente de la entrada. Esto rompe la linealidad y la invarianza temporal. Imponer **reposo inicial** (memoria nula justo antes de encender la entrada) garantiza un sistema lineal, invariante y causal. Además, separa la respuesta total en dos partes: efecto de la entrada más efecto del estado previo.

## Formalismo Canónico

Cuando los componentes físicos de un sistema (resistencias, masas o ganancias) son constantes, sus leyes toman la forma de sumas lineales con coeficientes fijos.

### Ecuaciones diferenciales lineales de coeficientes constantes (continuo)

Un sistema continuo de orden $N$ (con hasta $M$ derivadas de la entrada) obedece la **ecuación diferencial lineal de coeficientes constantes (EDLCC)**:

$$
\sum_{k=0}^{N} a_k \frac{d^k y(t)}{dt^k} = \sum_{l=0}^{M} b_l \frac{d^l x(t)}{dt^l}
$$

Aquí $a_k$ y $b_l$ son constantes reales fijas, mientras $y(t)$ es la salida y $x(t)$ la entrada. Conocer $x(t)$ en todo instante no basta para resolver $y(t)$ a partir de un instante $t_0$. Si despejamos $y(t)$ con $a_0 \neq 0$, vemos que necesitamos $N$ **condiciones iniciales** justo antes de aplicar la nueva entrada (en el instante límite izquierdo $t_0^-$):

$$
y(t) = \frac{1}{a_0}\left\{\sum_{l=0}^{M} b_l \frac{d^l x(t)}{dt^l} - \sum_{k=1}^{N} a_k \frac{d^k y(t)}{dt^k}\right\}, \qquad \left\{y^{(k)}(t_0^-)\right\}_{k=0}^{N-1}
$$

donde $y^{(k)}$ denota la derivada de orden $k$ de $y(t)$ ($y^{(0)} = y$). Al implementar el filtro mediante $N$ **integradores** en cascada, estos almacenan exactamente los $N$ estados iniciales independientes $y(t_0^-), \dots, y^{(N-1)}(t_0^-)$. Un derivador ideal, en cambio, no almacena estado ni fija condiciones iniciales independientes, pues $y^{(N)}(t_0^-)$ queda determinado algebraicamente por la propia ecuación.

### Ecuaciones en diferencias lineales de coeficientes constantes (discreto)

Al cambiar derivadas continuas por retardos discretos obtenemos la **ecuación en diferencias lineal de coeficientes constantes**. Despejando $y[n]$ (con $a_0 \neq 0$) logramos un algoritmo recursivo que calcula la salida muestra a muestra:

$$
\sum_{k=0}^{N} a_k\,y[n - k] = \sum_{l=0}^{M} b_l\,x[n - l] \quad \Longrightarrow \quad y[n] = \frac{1}{a_0}\left\{\sum_{l=0}^{M} b_l\,x[n - l] - \sum_{k=1}^{N} a_k\,y[n - k]\right\}
$$

En diagramas de bloques digitales, cada caja $D$ representa un retardo de una muestra que guarda un valor en memoria. Para arrancar en el instante inicial $n_0$ hacen falta las $N$ **condiciones iniciales** previas: $\{y[n_0 - k]\}_{k=1}^{N} = \{y[n_0 - 1], \dots, y[n_0 - N]\}$.

![[assets/ecuaciones-diferenciales-y-en-diferencias-sli-arquitectura.svg]]

Recordemos dos señales elementales del catálogo previo: $\delta[n]$ vale $1$ en $n = 0$ y $0$ fuera, y $u[n]$ vale $0$ si $n < 0$ y $1$ si $n \ge 0$. Además, por [[sistemas-interconexion-y-propiedades]], un sistema es **estable BIBO** si toda entrada acotada genera una salida acotada. Según los coeficientes $a_k$ ($k \ge 1$), al introducir $\delta[n]$ con reposo inicial distinguimos dos familias de filtros discretos:

> [!note] Clasificación estructural de filtros discretos: FIR frente a IIR
> - **FIR (*Finite Impulse Response* — respuesta impulsiva finita):** todos los coeficientes de salida pasada son nulos ($a_k = 0$ para $k = 1, \dots, N$, con $a_0 \neq 0$). Sin lazo de realimentación, al entrar $\delta[n]$ resulta $h[n] = \sum_{l=0}^{M} \frac{b_l}{a_0}\,\delta[n - l]$, de duración finita en $0 \le n \le M$ y **siempre estable BIBO**.
> - **IIR (*Infinite Impulse Response* — respuesta impulsiva infinita):** algún $a_k \neq 0$ para $k \ge 1$. La salida realimentada prolonga el eco de $h[n]$ indefinidamente tras $\delta[n]$, por lo que su estabilidad BIBO depende de los valores de $a_k$.

### Respuesta libre, respuesta forzada y reposo inicial

Denotemos por $\text{CI}$ el conjunto de condiciones iniciales en $t_0^-$ (o $n_0$). La solución para $t \ge t_0$ (o $n \ge n_0$) suma dos funciones lineales independientes. La **respuesta forzada** $f(x)$ depende solo de la entrada (con $\text{CI} = 0$), y la **respuesta libre** $g(\text{CI})$ depende solo del estado previo (con $x = 0$):

$$
y(t) = \underbrace{f\big(x(t)\big)}_{\text{Respuesta forzada}} + \underbrace{g\big(\text{CI}(t_0^-)\big)}_{\text{Respuesta libre}} \quad (t \ge t_0), \qquad y[n] = f\big(x[n]\big) + g\big(\text{CI}[n_0]\big) \quad (n \ge n_0)
$$

Si existen condiciones iniciales no nulas, $g(\text{CI}) \neq 0$. Entonces el operador del sistema $T\{\cdot\}$ entrega una salida distinta de cero cuando la entrada es nula ($T\{0\} \neq 0$), violando la linealidad. Además, desplazar la entrada manteniendo fijas las $\text{CI}$ tampoco desplaza igual la salida.

> [!important] Condición de reposo inicial (resto nulo)
> Una ecuación diferencial o en diferencias lineal de coeficientes constantes solo define un **sistema lineal e invariante (SLI) y causal** bajo **reposo inicial** (*resto nulo*). Si la entrada es nula antes de $t_0$ (o $n_0$), la salida y sus condiciones iniciales también son nulas hasta ese instante ($\text{CI} = 0 \implies g(\text{CI}) = 0$).

En tiempo continuo, también resolvemos una EDLCC sumando una **solución homogénea** $y_h(t)$ y una **solución particular** $y_p(t)$. La parte $y_h(t)$ usa las raíces $s_i$ de la ecuación sin entrada ($\sum_{k=0}^N a_k s^k = 0$), mientras $y_p(t)$ imita a la entrada. Luego ajustamos las constantes de $y_h(t)$ evaluando la suma completa justo después de aplicar la entrada, en el instante $t_0^+$.

**Ejemplo resuelto (filtro IIR discreto de primer orden con y sin reposo inicial):** sea el filtro $y[n] - \frac{1}{2}y[n - 1] = x[n]$, con entrada $x[n] = \delta[n]$ aplicada en $n_0 = 0$.

1. *Con reposo inicial ($y[-1] = 0$):* calculamos recursivamente desde $n = 0$:
   - $n = 0$: $y[0] = 1 + \frac{1}{2}(0) = 1$.
   - $n = 1$: $y[1] = 0 + \frac{1}{2}(1) = \frac{1}{2}$.
   - $n = 2$: $y[2] = 0 + \frac{1}{2}\left(\frac{1}{2}\right) = \left(\frac{1}{2}\right)^2$.
   Resulta $h[n] = \left(\frac{1}{2}\right)^n u[n]$, infinita (IIR), causal y estable BIBO ($\sum_{n=0}^{\infty} 2^{-n} = 2 < \infty$).
2. *Sin reposo inicial ($y[-1] = 4$):* para $n \ge 0$ se suma la respuesta libre $4\left(\frac{1}{2}\right)^{n+1}$, dando $y[n] = 3\left(\frac{1}{2}\right)^n$. Con entrada doble $2\delta[n]$ y $y[-1] = 4$, sale $y[0] = 2 + 2 = 4 \neq 2 \cdot 3$. Sin reposo inicial, **no es lineal**.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes con ecuaciones diferenciales y en diferencias
> - **Confundir respuesta libre/forzada con homogénea/particular:** la descomposición física en **forzada** ($\text{CI} = 0$) más **libre** ($x = 0$) separa dos términos independientes. En cambio, la solución **homogénea** $y_h$ ajusta sus constantes con $y_h(t_0^+) + y_p(t_0^+)$ y mezcla parte de ambas.
> - **Asumir causalidad sin mirar el sentido de la recursión:** iterar $y[n] - a y[n-1] = x[n]$ hacia adelante con reposo inicial ($y[n]=0$ para $n < n_0$) da un sistema causal. Iterar la misma ecuación hacia atrás con reposo final da un sistema **anticausal** (depende solo de muestras futuras).
> - **Suponer estable cualquier filtro IIR:** un lazo recursivo como $y[n] - 1.5 y[n-1] = x[n]$ multiplica por $1.5 > 1$ y crece como $1.5^n \to \infty$ ante un impulso (inestable). Todo filtro FIR con coeficientes finitos, en cambio, es siempre estable BIBO.
> - **Ignorar los saltos en $t_0^+$ cuando $M \ge N$:** si la entrada o sus derivadas saltan en $t_0$, la salida en $t_0^+$ puede saltar respecto a $t_0^-$. Después evoluciona de forma suave para $t > t_0$.

En diseño práctico, los filtros **FIR** aseguran estabilidad y **fase lineal exacta**, aunque exigen un orden $M$ alto. Esa fase lineal retarda todas las frecuencias por igual sin deformar los pulsos. Los filtros **IIR** logran cortes selectivos con órdenes $N$ pequeños gracias a la realimentación. Sin embargo, exigen vigilar su estabilidad y los errores de **cuantización numérica** (redondeo con precisión finita).

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** emplea $\sum_{k=0}^N a_k \frac{d^k y}{dt^k} = \sum_{l=0}^M b_l \frac{d^l x}{dt^l}$ y $\sum_{k=0}^N a_k y[n-k] = \sum_{l=0}^M b_l x[n-l]$ como puente hacia las transformadas. Con reposo inicial analiza la respuesta forzada vía Fourier, Laplace bilateral, transformada de Fourier en tiempo discreto (DTFT) y Transformada Z bilateral. Con condiciones iniciales no nulas calcula aparte la respuesta libre mediante Laplace unilateral y Transformada Z unilateral.
- **Introducción al Análisis de Circuitos (IACR):** en [[circuitos-de-primer-orden-rc-y-rl]], formula redes $RC$ y $RL$ como $a_1 \frac{df}{dt} + a_0 f = g(t)$ (orden $N = 1$ y constante de tiempo $\tau = a_1 / a_0$). Llama *respuesta en estado de reposo* (ZSR) a la forzada y *respuesta con excitación nula* (ZIR) a la libre.
- **Procesado Digital de Señales:** divide los filtros IIR de orden alto en secciones de segundo orden en cascada o paralelo para evitar que el redondeo numérico los vuelva inestables.

## Conceptos Relacionados

- [[sistemas-interconexion-y-propiedades]] — Define la linealidad, invarianza temporal, causalidad y estabilidad BIBO que la condición de reposo inicial garantiza en estas ecuaciones.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Conecta la ecuación en diferencias con su respuesta impulsiva $h[n]$ (finita en FIR e infinita en IIR) y con el criterio de estabilidad BIBO.
- [[circuitos-de-primer-orden-rc-y-rl]] — Ejemplifica el caso continuo de orden $N = 1$ en redes $RC$ y $RL$, conectando ZSR/ZIR con respuesta forzada/libre y homogénea/particular.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Explica el origen físico de las condiciones iniciales: tensión en el condensador $v_C(0^-)$ y corriente en la bobina $i_L(0^-)$.
- [[enventanado-temporal-y-filtros-continuos]] — Transforma la ecuación diferencial continua bajo reposo inicial en una respuesta en frecuencia racional $H(j\omega)$ para diseñar y analizar filtros causales.
- [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]] — Resuelve algebraicamente las EDLCC continuas en el dominio $s$ y separa respuesta forzada y libre mediante la Transformada de Laplace unilateral.
- [[transformada-de-fourier-en-tiempo-discreto-dtft]] — Aporta la propiedad del retardo entero para transformar ecuaciones en diferencias estables al dominio de la pulsación $\Omega$.
- [[enventanado-y-filtros-en-tiempo-discreto]] — Analiza las ecuaciones en diferencias bajo reposo inicial mediante cocientes racionales en $e^{-j\Omega}$ y evalúa su estabilidad en el círculo unidad.
- [[analisis-en-plano-z-estabilidad-y-z-unilateral]] — Resuelve algebraicamente las ecuaciones en diferencias en el plano $z$, clasifica sus ROC posibles y separa respuesta forzada y libre con Transformada Z unilateral.
- [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] — Formaliza las secuencias discretas y el análisis de su convergencia y acotación asintótica cuando $n \to \infty$.
- [[leyes-de-newton-y-dinamica-de-la-particula]] — Comparte la estructura diferencial de segundo orden del oscilador masa-muelle-amortiguador con los circuitos eléctricos RLC lineales.
- [[map-ssit]] — Cierra el segundo bloque conceptual del dominio del tiempo en Señales y Sistemas y abre el paso al análisis espectral con autofunciones SLI y transformadas.

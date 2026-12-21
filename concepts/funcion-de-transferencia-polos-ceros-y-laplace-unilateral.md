---
area: senales-y-sistemas
subarea: laplace-z-y-muestreo
secondary_areas:
  - circuitos-y-electronica
sources:
  - ssit
status: seed
aliases:
  - función de transferencia
  - H(s)
  - diagrama polo-cero
  - polos y ceros
  - fase mínima
  - transformada de Laplace unilateral
  - TL unilateral
  - descomposición en fracciones simples
prerequisites:
  - "[[transformada-de-laplace-bilateral-y-roc]]"
  - "[[ecuaciones-diferenciales-y-en-diferencias-sli]]"
  - "[[enventanado-temporal-y-filtros-continuos]]"
updated: 2026-12-21
---

# Función de Transferencia, Polos-Ceros y Laplace Unilateral

La [[transformada-de-laplace-bilateral-y-roc]] extiende el espectro a señales crecientes añadiendo una región de convergencia en el plano complejo. Al aplicarla a las ecuaciones diferenciales bajo **reposo inicial** (sin energía previa) de [[ecuaciones-diferenciales-y-en-diferencias-sli]], obtenemos una **función de transferencia** **racional** (cociente de polinomios). Esto completa los filtros **causales** (que no reaccionan antes de recibir entrada) de [[enventanado-temporal-y-filtros-continuos]] incluso si son inestables. Además, la variante **unilateral** incorpora energía previa en el instante inicial, permitiendo diagnosticar causalidad, estabilidad e invertibilidad y abrir paso al análisis discreto.

## Intuición e Invariante

La función de transferencia convierte cualquier sistema lineal continuo en un cociente de polinomios. Sus raíces (**polos** en el denominador y **ceros** en el numerador) deciden si oscila o se desborda. Si el sistema arranca con energía previa en lugar de reposo, la Transformada de Laplace unilateral añade esas condiciones iniciales como una fuente extra.

Recuerda de [[transformada-de-laplace-bilateral-y-roc]] que toda fórmula transformada requiere su región de convergencia para identificar una única señal. Recuerda también de [[ecuaciones-diferenciales-y-en-diferencias-sli]] que la energía previa rompe el reposo inicial. En ese caso, una **respuesta libre** (debida al estado previo) se suma a la **respuesta forzada** (debida a la entrada).

Piensa en un puente colgante sometido al viento. Las masas, cables y amortiguadores fijan sus puntos críticos de vibración en el mapa interno del sistema. Si el diseño sitúa esos puntos críticos en la zona segura de amortiguamiento, cualquier ráfaga se apaga sola. Si uno cruza al lado peligroso, la ecuación describe un puente que estalla hacia el futuro. Otra solución posible sería no causal: necesitaría conocer el viento de mañana para equilibrarse hoy.

Por ejemplo, una resistencia y un condensador descargados dejan pasar tonos graves y estabilizan su tensión enseguida. Si el condensador ya guardaba cinco voltios al encender la fuente, esa carga actúa como un empujón propio sumado a la respuesta normal.

Dos invariantes rigen este análisis. Primero, **los polos frente a la frontera neutra deciden causalidad y estabilidad**. Un sistema causal y estable exige todos sus polos en la mitad izquierda del plano complejo. Para que su inverso también sea causal y estable, los ceros deben cumplir la misma regla. Segundo, **la versión unilateral desacopla entrada y memoria**: separa la salida en la respuesta forzada más una fracción propia de las condiciones iniciales.

## Formalismo Canónico

Combinamos la Transformada de Laplace (TL) bilateral para caracterizar el sistema desde el reposo con la TL unilateral para incorporar energía almacenada al arrancar.

### Función de transferencia, diagrama polo-cero y fracciones simples

Consideremos un **sistema lineal e invariante (SLI)** continuo (proporcional y de reglas fijas en el tiempo). Su **orden** $N$ marca la máxima derivada de la salida, frente a $M$ derivadas de la entrada. Bajo **reposo inicial**, obedece una **ecuación diferencial lineal de coeficientes constantes (EDLCC)** que liga la entrada $x(t)$ con la salida $y(t)$ mediante constantes reales $a_k, b_l \in \mathbb{R}$:

$$
\sum_{k=0}^{N} a_k \frac{d^k y(t)}{dt^k} = \sum_{l=0}^{M} b_l \frac{d^l x(t)}{dt^l}
$$

Denotamos la **Transformada de Laplace (TL)** bilateral como $\mathcal{L}\{\cdot\}$, con variable compleja $s = \sigma + j\omega$. Aquí $\sigma = \operatorname{Re}\{s\}$ es la **parte real**, $\omega = \operatorname{Im}\{s\}$ es la pulsación angular y $j^2 = -1$. Al aplicar $\mathcal{L}$ con $\mathcal{L}\{d^k y/dt^k\} = s^k Y(s)$ y usar la convolución $Y(s) = H(s)X(s)$, despejamos la **función de transferencia** $H(s) = \mathcal{L}\{h(t)\}$. Aquí $h(t)$ es la **respuesta al impulso** (salida ante un pulso ideal $\delta(t)$ de área unitaria en $t = 0$).

$$
H(s) = \frac{Y(s)}{X(s)} = \frac{\sum_{l=0}^{M} b_l s^l}{\sum_{k=0}^{N} a_k s^k} = K\,\frac{\prod_{r=1}^{M_z} (s - z_r)^{q_r}}{\prod_{i=1}^{N_p} (s - p_i)^{m_i}}
$$

Aquí $K = b_M / a_N$ es la ganancia de escala. Las raíces del numerador $z_r$ son los $M_z$ **ceros** finitos de orden $q_r$ (marcados con $\circ$). Las raíces del denominador $p_i$ son los $N_p$ **polos** finitos de orden $m_i$ (marcados con $\times$). En el **diagrama polo-cero** sobre el plano $s$, si $M \neq N$ existen además $|N - M|$ polos o ceros en el infinito. La **Región de Convergencia (ROC)** de $H(s)$ se escribe $\text{ROC}_H$; la respuesta en frecuencia $H(j\omega) = \left.H(s)\right|_{s = j\omega}$ solo existe si $\operatorname{Re}\{s\} = 0$ pertenece a $\text{ROC}_H$.

Para recuperar $h(t) = \mathcal{L}^{-1}\{H(s)\}$ dada una $\text{ROC}_H$, usamos el **escalón unidad** $u(t)$ ($0$ si $t < 0$, $1$ si $t > 0$) y seguimos tres pasos:
1. **División polinómica (si $M \ge N$):** dividimos hasta obtener un cociente $\sum_{i=0}^{M-N} C_i s^i$ (impulsos y sus derivadas) más un resto propio $H'(s)$.
2. **Descomposición en fracciones simples:** expandimos $H'(s)$ en términos asociados a cada polo $p_i$ de orden $m_i$:

$$
H'(s) = \sum_{i=1}^{N_p} \sum_{r=1}^{m_i} \frac{A_{i,r}}{(s - p_i)^r}, \qquad A_{i,r} = \frac{1}{(m_i - r)!}\left.\frac{d^{m_i - r}}{ds^{m_i - r}}\Big[(s - p_i)^{m_i} H'(s)\Big]\right|_{s = p_i}
$$

3. **Inversión según la ROC:** elegimos las ROC de cada fracción simple para que su intersección iguale $\text{ROC}_H$. Cada polo a la izquierda de $\text{ROC}_H$ ($\operatorname{Re}\{p_i\} < \sigma_{\text{ROC}}$) aporta un término causal $\frac{A_{i,r} t^{r-1}}{(r-1)!}e^{p_i t}u(t)$. Cada polo a la derecha ($\operatorname{Re}\{p_i\} > \sigma_{\text{ROC}}$) aporta un término anticausal $-\frac{A_{i,r} t^{r-1}}{(r-1)!}e^{p_i t}u(-t)$.

### Criterios de causalidad, estabilidad BIBO e invertibilidad en el plano $s$

Un sistema es **estable BIBO** (*Bounded-Input Bounded-Output*: entrada acotada genera salida acotada) si su respuesta al impulso es absolutamente integrable ($\int_{-\infty}^{\infty} |h(t)|\,dt < \infty$). Por otra parte, el **filtro inverso** $H_{\text{inv}}(s) = \frac{1}{H(s)}$ cumple $h(t) * h_{\text{inv}}(t) = \delta(t)$ (donde $*$ es la convolución temporal). Al invertir $H(s)$, **los ceros del filtro directo se convierten en los polos del inverso** y viceversa.

> [!important] Diagnóstico de sistemas EDLCC en el plano complejo $s$
> | Propiedad del sistema | Condición sobre $\text{ROC}_H$ | Condición sobre polos ($p_i$), ceros ($z_r$) y grado |
> | :--- | :--- | :--- |
> | **Causal** ($h(t) = 0$ para $t < 0$) | Semiplano derecho $\operatorname{Re}\{s\} > \max_i \operatorname{Re}\{p_i\}$ | Todos los polos a la izquierda de la ROC |
> | **Estable BIBO** ($\int_{-\infty}^{\infty} |h(t)|dt < \infty$) | Incluye el eje imaginario ($\operatorname{Re}\{s\} = 0 \subset \text{ROC}_H$) | Función propia ($M \le N$, sin derivadores) y sin polos sobre $j\omega$ |
> | **Causal y estable BIBO** | Semiplano derecho que incluye $\operatorname{Re}\{s\} = 0$ | $M \le N$ y todos los polos en $\operatorname{Re}\{p_i\} < 0 \;\forall i$ |
> | **Inverso causal y estable BIBO** | Semiplano derecho de $H_{\text{inv}}$ incluye $j\omega$ | Sistema **bipropio** ($M = N$) con todos los ceros en $\operatorname{Re}\{z_r\} < 0 \;\forall r$ |

Un sistema causal y estable BIBO cuyo inverso también sea causal y estable BIBO se llama de **fase mínima** (*minimum-phase*). Para lograrlo sin derivadores ideales, $H(s)$ debe ser bipropio ($M = N$). Sus polos y ceros quedan además en el **semiplano izquierdo abierto** ($\operatorname{Re}\{s\} < 0$, sin tocar $j\omega$).

![[assets/funcion-de-transferencia-polos-ceros-y-laplace-unilateral-estabilidad.svg]]

**Ejemplo resuelto (misma $H(s)$ con tres ROC y sistema inverso):**

1. *Elección de ROC en una EDLCC:* sea el sistema $\frac{d^2 y}{dt^2} - \frac{dy}{dt} - 2y = x$. Su función de transferencia es:

$$
H(s) = \frac{1}{s^2 - s - 2} = \frac{1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} - \frac{1/3}{s + 1}
$$

Los polos están en $p_1 = 2$ y $p_2 = -1$ (con dos ceros en el infinito). Existen tres ROC válidas:
- **Causal ($\operatorname{Re}\{s\} > 2$):** ambos polos quedan a la izquierda, luego $h(t) = \frac{1}{3}(e^{2t} - e^{-t})u(t)$. Crece como $e^{2t}$ y es **inestable** (no incluye $j\omega$).
- **No causal y estable ($-1 < \operatorname{Re}\{s\} < 2$):** $p_2 = -1$ se invierte causal y $p_1 = 2$ anticausal, dando $h(t) = -\frac{1}{3}e^{2t}u(-t) - \frac{1}{3}e^{-t}u(t)$. Decae en ambos extremos e incluye $j\omega$, luego es **estable BIBO**.
- **Anticausal ($\operatorname{Re}\{s\} < -1$):** ambos polos quedan a la derecha, dando $h(t) = \frac{1}{3}(e^{-t} - e^{2t})u(-t)$, **inestable** hacia $t \to -\infty$.

2. *Causalidad y estabilidad del inverso:* sea un filtro causal bipropio ($M = N = 2$) con polos en $p_1 = -1$ y $p_2 = -2$, y dos ceros complejos en $z_{1,2} = \frac{1}{2} \pm j\frac{1}{2}$. Su función de transferencia $H(s) = \frac{(s - 1/2 - j/2)(s - 1/2 + j/2)}{(s + 1)(s + 2)}$ con $\operatorname{Re}\{s\} > -1$ es causal y estable BIBO. Al invertirlo resulta:

$$
H_{\text{inv}}(s) = \frac{(s + 1)(s + 2)}{\left(s - \frac{1}{2} - \frac{j}{2}\right)\left(s - \frac{1}{2} + \frac{j}{2}\right)}
$$

Sus polos pasan a $\frac{1}{2} \pm \frac{j}{2}$, en el semiplano derecho. Si elegimos su ROC causal ($\operatorname{Re}\{s\} > 1/2$), no contiene al eje $j\omega$. Por tanto, el inverso causal resulta **inestable**, pues su respuesta impulsiva contiene un término creciente proporcional a $e^{t/2}$.

### Transformada de Laplace unilateral y condiciones iniciales

La TL bilateral exige reposo inicial. Si un sistema causal arranca en $t = 0$ con energía almacenada, necesitamos sus **condiciones iniciales** justo antes del origen ($t = 0^-$). Denotamos la derivada de orden $k$ como $y^{(k)}(t) = \frac{d^k y(t)}{dt^k}$, con valores iniciales $\{y^{(k)}(0^-)\}_{k=0}^{N-1}$. Para resolver el sistema empleamos la **Transformada de Laplace unilateral** ($\mathcal{L}_u$), que integra únicamente desde $t = 0^-$ hasta $+\infty$.

> [!note] Definición y propiedad de derivación de la Transformada de Laplace unilateral
> Para señales aplicadas en $t \ge 0$, la TL unilateral $X_u(s) = \mathcal{L}_u\{x(t)\}$ tiene siempre una ROC causal ($\operatorname{Re}\{s\} > \sigma_1$). Al integrar por partes, cada derivada temporal extrae sus valores iniciales en $t = 0^-$:

$$
X_u(s) = \mathcal{L}_u\{x(t)\} = \int_{0^-}^{\infty} x(t)\,e^{-st}\,dt, \qquad \text{ROC}: \;\operatorname{Re}\{s\} > \sigma_1
$$

$$
\mathcal{L}_u\left\{\frac{d^m y(t)}{dt^m}\right\} = s^m Y_u(s) - \sum_{i=1}^{m} s^{m-i} \left.\frac{d^{i-1}y(t)}{dt^{i-1}}\right|_{t = 0^-}
$$

En particular, $\mathcal{L}_u\{y'(t)\} = s Y_u(s) - y(0^-)$ y $\mathcal{L}_u\{y''(t)\} = s^2 Y_u(s) - s\,y(0^-) - y'(0^-)$.

Aplicamos $\mathcal{L}_u$ a una EDLCC causal con entrada nula para $t < 0$ (así $x^{(l)}(0^-) = 0$). Al despejar $Y_u(s)$, la salida se separa de forma natural en dos sumandos:

$$
Y_u(s) = \underbrace{H(s)\,X_u(s)}_{\text{Respuesta forzada (ZSR)}} + \underbrace{\frac{\sum_{k=1}^{N} a_k \sum_{i=1}^{k} s^{k-i}\,\left.\frac{d^{i-1} y(t)}{dt^{i-1}}\right|_{t=0^-}}{\sum_{k=0}^{N} a_k s^k}}_{\text{Respuesta libre (ZIR)}}
$$

El primer sumando coincide con la salida bajo reposo inicial (**respuesta forzada**, llamada **ZSR** del inglés *Zero-State Response*). El segundo sumando es otra fracción racional con los mismos polos del sistema. Depende solo del estado en $t = 0^-$ (**respuesta libre**, llamada **ZIR** del inglés *Zero-Input Response*). Ambos se invierten con tablas causales ($\operatorname{Re}\{s\} > \sigma_1$).

**Ejemplo resuelto (EDLCC de primer orden con condición inicial no nula):**

Sea el sistema $y'(t) + 2y(t) = x(t)$ con $y(0^-) = 3$ y entrada escalón $x(t) = u(t)$, cuya TL unilateral es $X_u(s) = \frac{1}{s}$. Aplicamos $\mathcal{L}_u$:

$$
\big(s Y_u(s) - 3\big) + 2 Y_u(s) = \frac{1}{s} \quad \Longrightarrow \quad Y_u(s) = \underbrace{\frac{1}{s(s + 2)}}_{\text{Forzada}} + \underbrace{\frac{3}{s + 2}}_{\text{Libre}}
$$

Descomponemos el término forzado en $\frac{1}{s(s+2)} = \frac{1/2}{s} - \frac{1/2}{s+2}$ e invertimos causalmente ($\operatorname{Re}\{s\} > 0$) para $t \ge 0$:

$$
y(t) = \underbrace{\frac{1}{2}\left(1 - e^{-2t}\right)u(t)}_{\text{Respuesta forzada}} + \underbrace{3e^{-2t}u(t)}_{\text{Respuesta libre}} = \left(\frac{1}{2} + \frac{5}{2}e^{-2t}\right)u(t)
$$

Comprobamos justo después de encender ($t = 0^+$): $y(0^+) = \frac{1}{2} + \frac{5}{2} = 3 = y(0^-)$, y para $t \to \infty$ converge a $\frac{1}{2}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con $H(s)$, polos-ceros y Laplace unilateral
> - **Confundir las reglas de derivación bilateral y unilateral:** aplicar $s Y(s)$ sin restar $y(0^-)$ cuando hay energía previa borra la respuesta libre. Inversamente, usar $\mathcal{L}_u$ en señales no causales descarta su parte en $t < 0$.
> - **Olvidar el grado relativo al exigir un inverso realizable:** un inverso causal y estable sin derivadores ideales ($s^m$, que amplifican ruido agudo) no solo exige ceros en $\operatorname{Re}\{z_r\} < 0$. También requiere que $H(s)$ sea **bipropio** ($M = N$).
> - **Aplicar el teorema del valor final fuera de hipótesis:** la regla que estima el límite estacionario ($\lim_{t\to\infty} y(t) = \lim_{s\to 0} s Y_u(s)$) exige que todos los polos de $s Y_u(s)$ cumplan $\operatorname{Re}\{p_i\} < 0$. Si hay polos en $\pm j\omega_0$ o en $\operatorname{Re}\{s\} > 0$, la fórmula da un valor falso.
> - **Evaluar condiciones iniciales en $t = 0^+$ cuando $M \ge N$:** si la entrada contiene impulsos en $t = 0$, la salida puede saltar entre $0^-$ y $0^+$. Integrar desde $0^-$ en $\mathcal{L}_u$ captura esos impulsos sin perder área en el origen.

En el diseño de filtros reales surge un compromiso directo entre selectividad, causalidad y transitorio. Los filtros causales estables aproximan cortes bruscos colocando polos muy cerca del eje $j\omega$ dentro del semiplano izquierdo ($\operatorname{Re}\{s\} < 0$). Sin embargo, cuanto más se acercan al eje imaginario, más lento y oscilatorio se vuelve el transitorio temporal.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** deduce $H(s)$ desde EDLCC con reposo inicial y clasifica las posibles ROC. Presenta además la versión unilateral para separar respuesta forzada y libre (algunas diapositivas escriben $t = 0$ en el límite inferior asumiendo condiciones en $t = 0^-$).
- **Introducción al Análisis de Circuitos (IACR):** identifica la respuesta forzada con ZSR y la respuesta libre con ZIR. Usa la TL unilateral para modelar tensiones iniciales $v_C(0^-)$ en condensadores y corrientes $i_L(0^-)$ en bobinas como fuentes en el dominio $s$.
- **Teoría de Control y Electrónica:** inspecciona los polos de $H(s)$ en **lazo cerrado** (con realimentación) para asegurar estabilidad y amortiguamiento. Evita colocar polos en el semiplano derecho o sobre el eje imaginario.
- **Procesado Digital de Señales:** traslada estos criterios del plano $s$ al plano $z$ mediante la **Transformada Z**. El eje imaginario $\operatorname{Re}\{s\} = 0$ pasa a la circunferencia unidad $|z| = 1$, y el semiplano izquierdo estable ($\operatorname{Re}\{s\} < 0$) se convierte en el interior $|z| < 1$.

## Conceptos Relacionados

- [[transformada-de-laplace-bilateral-y-roc]] — Aporta la definición integral en $s$, la relación entre ROC y señales causales o bilaterales, los pares básicos y las propiedades de convolución y derivación.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Formula las ecuaciones diferenciales lineales de coeficientes constantes y la separación física en respuesta forzada (reposo inicial) y respuesta libre que aquí se resuelven algebraicamente.
- [[enventanado-temporal-y-filtros-continuos]] — Estudia los filtros causales estables mediante polos y ceros sobre el eje imaginario; $H(s)$ generaliza ese análisis a sistemas inestables y condiciones iniciales.
- [[circuitos-de-primer-orden-rc-y-rl]] — Muestra en el dominio temporal las redes de primer orden cuya respuesta completa con carga previa se reproduce directamente con la Transformada de Laplace unilateral.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Conecta el factor de amortiguamiento y la pulsación natural de redes de segundo orden con pares de polos complejos conjugados en el semiplano izquierdo.
- [[analisis-en-plano-z-estabilidad-y-z-unilateral]] — Traslada el diagrama polo-cero, la fase mínima y la versión unilateral al tiempo discreto, donde el círculo $|z| = 1$ sustituye al eje imaginario $\operatorname{Re}\{s\} = 0$.
- [[map-ssit]] — Completa el bloque continuo de Fourier y Laplace dentro de Señales y Sistemas y abre paso a la discretización y el análisis en tiempo discreto.

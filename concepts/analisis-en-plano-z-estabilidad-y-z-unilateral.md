---
area: senales-y-sistemas
subarea: laplace-z-y-muestreo
secondary_areas: []
sources:
  - ssit
status: seed
aliases:
  - función de transferencia discreta
  - H(z)
  - diagrama polo-cero discreto
  - estabilidad en el plano z
  - transformada Z unilateral
  - TZ unilateral
  - inversión por división larga
prerequisites:
  - "[[transformada-z-bilateral-y-roc]]"
  - "[[ecuaciones-diferenciales-y-en-diferencias-sli]]"
  - "[[enventanado-y-filtros-en-tiempo-discreto]]"
  - "[[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]]"
updated: 2026-12-21
---

# Análisis en el Plano Z, Estabilidad y Transformada Z Unilateral

La [[transformada-z-bilateral-y-roc]] amplía el espectro discreto a secuencias crecientes añadiendo un anillo de convergencia en el plano complejo. Las **ecuaciones en diferencias** (reglas recursivas entre muestras) de [[ecuaciones-diferenciales-y-en-diferencias-sli]] suelen asumir **reposo inicial** (sin memoria previa). Al aplicarles esta transformada, obtenemos la **función de transferencia** (relación racional entre salida y entrada). Esto completa los filtros estables sobre el círculo unidad de [[enventanado-y-filtros-en-tiempo-discreto]] y refleja en discreto el marco continuo de [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]]. Además, la variante **unilateral** incorpora muestras guardadas antes del origen para calcular la respuesta completa.

## Intuición e Invariante

La función de transferencia discreta convierte una ecuación en diferencias en un cociente de polinomios cuyas raíces deciden si el filtro se apaga o explota. Cuando el sistema arranca con valores guardados en memoria, la Transformada Z unilateral separa esa respuesta propia del efecto de la entrada nueva.

Recuerda de [[transformada-z-bilateral-y-roc]] que toda fórmula transformada necesita su región de convergencia para identificar una única secuencia. Recuerda también de [[ecuaciones-diferenciales-y-en-diferencias-sli]] que la memoria previa rompe el reposo inicial. Cuando esto ocurre, una **respuesta libre** (debida al estado guardado) se suma a la **respuesta forzada** (debida a la entrada).

Piensa en un pedal de eco digital que repite tu voz multiplicándola por un factor en cada vuelta. Si el factor vale menos que uno, cada eco se apaga y el sistema es estable. Si el factor supera uno, el eco crece sin límite hacia el futuro y el sistema causal explota. La única manera estable de aprovechar esa ecuación sería mirar hacia el pasado, perdiendo la causalidad. Si además la memoria del pedal ya contenía sonido antes de pulsar grabar, ese resto sigue sonando como una respuesta libre aparte.

Por ejemplo, un filtro recursivo sencillo que suma la entrada nueva con la mitad de su salida anterior amortigua cualquier impulso en pocos pasos. Si en ese instante la memoria anterior guardaba el número cuatro, el primer paso arranca con ese empujón propio sumado a la entrada.

Dos invariantes gobiernan el plano complejo discreto. Primero, **la frontera circular de radio uno separa estabilidad e inestabilidad**. Un sistema causal y estable mantiene todas las raíces de su denominador dentro de ese círculo. Lograr un filtro inverso causal y estable impone ese mismo encierro sobre las raíces del numerador, y exige que responda al instante sin retraso inicial. Segundo, **la versión unilateral desacopla entrada y memoria**: convierte los valores guardados antes del origen en un término racional propio con idéntico denominador.

## Formalismo Canónico

Combinamos la Transformada Z (TZ) bilateral para caracterizar el sistema desde el reposo con la TZ unilateral para incluir muestras almacenadas antes de $n = 0$.

### Función de transferencia $H(z)$, diagrama polo-cero e inversión

Consideremos un **sistema lineal e invariante (SLI)** discreto (proporcional y de reglas fijas en el tiempo). Su **orden** $N$ marca el máximo retardo de la salida $y[n]$, frente a $M$ retardos de la entrada $x[n]$. Bajo **reposo inicial**, obedece una **ecuación en diferencias lineal de coeficientes constantes (EDLCC)** con constantes reales $a_k, b_l \in \mathbb{R}$ ($a_0 \neq 0$):

$$
\sum_{k=0}^{N} a_k\,y[n - k] = \sum_{l=0}^{M} b_l\,x[n - l]
$$

Denotamos la **Transformada Z (TZ)** bilateral como $\mathcal{Z}\{\cdot\}$, con variable compleja $z = r e^{j\Omega}$ (módulo $r = |z|$ y pulsación discreta $\Omega = \arg(z)$). Al aplicar $\mathcal{Z}\{x[n - m]\} = z^{-m} X(z)$ y la convolución $Y(z) = H(z)X(z)$, despejamos la **función de transferencia** $H(z) = \mathcal{Z}\{h[n]\}$. Aquí $h[n]$ es la **respuesta al impulso** (salida ante un pulso unitario $\delta[n]$ en $n = 0$). Cuando $b_0 \neq 0$ (y si $b_0 = \dots = b_{d-1} = 0$ con $b_d \neq 0$, basta extraer aparte el factor de retardo $z^{-d}$ con ganancia $b_d / a_0$), factorizamos $H(z)$ como:

$$
H(z) = \frac{Y(z)}{X(z)} = \frac{\sum_{l=0}^{M} b_l\,z^{-l}}{\sum_{k=0}^{N} a_k\,z^{-k}} = \frac{b_0}{a_0}\,\frac{\prod_{r=1}^{M_z} (1 - z_r z^{-1})^{q_r}}{\prod_{i=1}^{N_p} (1 - p_i z^{-1})^{m_i}} = \frac{b_0}{a_0}\,z^{N - M}\frac{\prod_{r=1}^{M_z} (z - z_r)^{q_r}}{\prod_{i=1}^{N_p} (z - p_i)^{m_i}}
$$

Las raíces del numerador $z_r$ son los $M_z$ **ceros** no nulos de orden $q_r$ (marcados con $\circ$ en el plano $z$). Las raíces del denominador $p_i$ son los $N_p$ **polos** no nulos de orden $m_i$ (marcados con $\times$). El factor $z^{N - M}$ añade $|N - M|$ polos o ceros en $z = 0$, equilibrados en $z = \infty$ sobre el plano ampliado con el infinito (la **esfera compleja**). La **Región de Convergencia (ROC)** de $H(z)$ se escribe $\text{ROC}_H$. Solo existe **respuesta en frecuencia** $H(e^{j\Omega}) = \left.H(z)\right|_{z = e^{j\Omega}}$ (ganancia y desfase frente a tonos puros) si $|z| = 1$ pertenece a $\text{ROC}_H$.

Para recuperar $h[n] = \mathcal{Z}^{-1}\{H(z)\}$ dada una $\text{ROC}_H$, disponemos de dos métodos complementarios:

1. **Descomposición en fracciones simples (fórmula cerrada para todo $n$):**
   - Si $M \ge N$, dividimos primero el numerador entre el denominador en $\xi = z^{-1}$. Así aislamos un cociente finito $\sum_{k=0}^{M - N} C_k z^{-k}$ (impulsos $\sum C_k \delta[n - k]$) más un resto propio $H'(z)$ de grado menor que $N$.
   - Expandimos $H'(z)$ en fracciones simples respecto a $\xi = z^{-1}$ calculando los coeficientes (llamados **residuos**) en $\xi = p_i^{-1}$:

$$
H'(z) = \sum_{i=1}^{N_p}\sum_{q=1}^{m_i} \frac{A_{i q}}{(1 - p_i z^{-1})^q}, \qquad A_{i q} = \frac{(-p_i)^{-(m_i - q)}}{(m_i - q)!}\left.\frac{d^{m_i - q}}{d(z^{-1})^{m_i - q}}\Big[(1 - p_i z^{-1})^{m_i} H'(z)\Big]\right|_{z^{-1} = p_i^{-1}}
$$

   - Invertimos cada fracción eligiendo la ROC compatible con $\text{ROC}_H$. Usamos el **escalón unidad** $u[n]$ ($1$ si $n \ge 0$, $0$ fuera) y el coeficiente polinómico $\binom{n + q - 1}{q - 1} = \frac{(n + 1)\cdots(n + q - 1)}{(q - 1)!}$ (que vale $1$ si $q = 1$). Si $|p_i|$ queda en el interior de $\text{ROC}_H$ ($|z| > |p_i|$), invertimos causalmente con $\binom{n + q - 1}{q - 1} p_i^n u[n]$. Si queda en el exterior ($|z| < |p_i|$), invertimos de forma anticausal con $-\binom{n + q - 1}{q - 1} p_i^n u[-n - 1]$.

2. **División larga directa (inspección rápida de muestras):**
   Para conocer los primeros valores de $h[n]$ sin factorizar polos, dividimos directamente el numerador entre el denominador:
   - Si $\text{ROC}_H$ es **causal** ($|z| > r_{\max}$, donde $r_{\max} = \max_i |p_i|$ es el radio del polo más alejado), ordenamos ambos polinomios en potencias crecientes de $z^{-1}$. El cociente produce la serie $\sum_{n=0}^{\infty} h[n] z^{-n}$.
   - Si $\text{ROC}_H$ es **anticausal** ($|z| < r_{\min}$, donde $r_{\min} = \min_{p_i \neq 0} |p_i|$ es el polo no nulo más cercano al origen), ordenamos en potencias crecientes de $z$. El cociente da la serie $\sum_{n=-\infty}^{n_0} h[n] z^{-n}$.

### Criterios de causalidad, estabilidad BIBO e invertibilidad en el plano $z$

Un sistema SLI discreto es **estable BIBO** (*Bounded-Input Bounded-Output*: entrada acotada genera salida acotada) si su respuesta al impulso es absolutamente sumable ($\sum_{n=-\infty}^{\infty} |h[n]| < \infty$). Por su parte, el **filtro inverso** $H_{\text{inv}}(z) = \frac{1}{H(z)}$ cumple $h[n] * h_{\text{inv}}[n] = \delta[n]$ (donde $*$ es la convolución). Al invertir $H(z)$, **los ceros del filtro directo pasan a ser los polos del inverso** y viceversa.

> [!important] Diagnóstico de sistemas EDLCC en el plano complejo $z$
> | Propiedad del sistema | Condición sobre $\text{ROC}_H$ | Condición sobre polos ($p_i$), ceros ($z_r$) y coeficientes |
> | :--- | :--- | :--- |
> | **Causal** ($h[n] = 0$ para $n < 0$) | Exterior $|z| > \max_i |p_i|$ incluyendo $z = \infty$ | Todos los polos finitos dentro de la frontera de la ROC; sin potencias $z^k$ ($k > 0$) |
> | **Estable BIBO** ($\sum_{n=-\infty}^{\infty} |h[n]| < \infty$) | Incluye la circunferencia unidad ($|z| = 1 \subset \text{ROC}_H$) | Sin polos sobre $|z| = 1$ (polos en $0$ o $\infty$ no rompen BIBO si no hay causalidad) |
> | **Causal y estable BIBO** | Exterior $|z| > \max_i |p_i|$ que contiene a $|z| = 1$ | Todos los polos finitos en el interior abierto $|p_i| < 1 \;\forall i$ (y sin adelantos $z^k$) |
> | **Inverso causal y estable BIBO** | Exterior de $H_{\text{inv}}$ contiene a $|z| = 1$ | $b_0 \neq 0$ (sin retardo puro) y todos los ceros en $|z_r| < 1 \;\forall r$ |

Un sistema causal y estable BIBO cuyo inverso también es causal y estable BIBO se llama de **fase mínima** (*minimum-phase*). Para lograrlo, el primer coeficiente debe cumplir $b_0 \neq 0$ (evitando un adelanto no causal $z^k$ al invertir $z^{-k}$). Además, todos sus polos y ceros deben quedar dentro de la circunferencia unidad ($|p_i| < 1$ y $|z_r| < 1$).

![[assets/analisis-en-plano-z-estabilidad-y-z-unilateral-estabilidad.svg]]

**Ejemplo resuelto (misma EDLCC con tres ROC posibles):**

Sea el sistema $y[n] - y[n - 1] - y[n - 2] = x[n - 1]$. Tomando la TZ bilateral despejamos:

$$
H(z) = \frac{z^{-1}}{1 - z^{-1} - z^{-2}} = \frac{z}{z^2 - z - 1} = \frac{1/\sqrt{5}}{1 - p_1 z^{-1}} - \frac{1/\sqrt{5}}{1 - p_2 z^{-1}}
$$

Sus polos están en $p_1 = \frac{1 + \sqrt{5}}{2} \approx 1.618$ y $p_2 = \frac{1 - \sqrt{5}}{2} \approx -0.618$ (con ceros en $z = 0$ y $z = \infty$). Según la ROC elegida obtenemos tres respuestas distintas:
- **Causal e inestable ($|z| > 1.618$):** ambos polos quedan dentro del círculo límite, luego $h[n] = \frac{1}{\sqrt{5}}(p_1^n - p_2^n)u[n]$ (Fibonacci retardada). Excluye $|z| = 1$ y crece como $1.618^n$.
- **No causal y estable ($0.618 < |z| < 1.618$):** $p_2$ se invierte causal ($|z| > |p_2|$) y $p_1$ anticausal ($|z| < |p_1|$), dando $h[n] = -\frac{1}{\sqrt{5}}p_1^n u[-n - 1] - \frac{1}{\sqrt{5}}p_2^n u[n]$. Incluye a $|z| = 1$ y decae en ambos sentidos.
- **Anticausal e inestable ($|z| < 0.618$):** ambos polos se invierten de forma anticausal, dando $h[n] = \frac{1}{\sqrt{5}}(p_2^n - p_1^n)u[-n - 1]$, divergente hacia $n \to -\infty$.

Su inverso $H_{\text{inv}}(z) = z(1 - z^{-1} - z^{-2}) = z - 1 - z^{-1}$ tiene un polo en $z = \infty$ debido al retardo puro $x[n - 1]$ ($b_0 = 0$). Aunque es estable BIBO ($h_{\text{inv}}[n] = \delta[n + 1] - \delta[n] - \delta[n - 1]$), necesita el dato futuro $x[n + 1]$ y resulta no causal.

### Transformada Z unilateral y condiciones iniciales

La TZ bilateral asume reposo inicial en $-\infty$. Sin embargo, un sistema causal puede arrancar en $n = 0$ con muestras previas guardadas en memoria ($y[-1], \dots, y[-N]$). Para incluirlas, definimos la **Transformada Z unilateral** ($\mathcal{Z}_u$) sumando solo desde $n = 0$ hasta $+\infty$.

> [!note] Definición y propiedades clave de la Transformada Z unilateral
> La TZ unilateral $X_u(z) = \mathcal{Z}_u\{x[n]\}$ tiene siempre una ROC causal $|z| > r_1$ (para cierto radio umbral $r_1 \ge 0$, incluyendo $z = \infty$). Al retardar $m \ge 1$ pasos, emergen de forma explícita las muestras previas al origen:

$$
X_u(z) = \mathcal{Z}_u\{x[n]\} = \sum_{n=0}^{\infty} x[n]\,z^{-n}, \qquad \text{ROC}: \;|z| > r_1 \text{ (incluye } z = \infty\text{)}
$$

$$
\mathcal{Z}_u\{x[n - m]\} = z^{-m} X_u(z) + \sum_{l=1}^{m} z^{l - m}\,x[-l] \qquad (m \ge 1)
$$

$$
\mathcal{Z}_u\{x[n + m]\} = z^m\left(X_u(z) - \sum_{k=0}^{m - 1} x[k]\,z^{-k}\right) \qquad (m \ge 1)
$$

En particular, $\mathcal{Z}_u\{y[n - 1]\} = z^{-1} Y_u(z) + y[-1]$ y $\mathcal{Z}_u\{y[n - 2]\} = z^{-2} Y_u(z) + z^{-1} y[-1] + y[-2]$.

Para señales causales ($x[n] = 0$ en $n < 0$), también resultan útiles dos teoremas límite sin invertir $X_u(z)$:
- **Teorema del valor inicial:** $x[0] = \lim_{|z|\to\infty} X_u(z)$.
- **Teorema del valor final:** $\lim_{n\to\infty} x[n] = \lim_{z\to 1} (1 - z^{-1})X_u(z)$, válido solo si todos los polos de $(1 - z^{-1})X_u(z)$ cumplen $|p_i| < 1$.

Aplicamos $\mathcal{Z}_u$ a una EDLCC causal con entrada nula antes del origen ($x[n] = 0$ para $n < 0$). Al despejar $Y_u(z)$, la salida se separa en dos términos racionales con el mismo denominador:

$$
Y_u(z) = \underbrace{H(z)\,X_u(z)}_{\text{Respuesta forzada (ZSR)}} - \underbrace{\frac{\sum_{k=1}^{N} a_k \sum_{l=1}^{k} z^{l - k}\,y[-l]}{\sum_{k=0}^{N} a_k z^{-k}}}_{\text{Respuesta libre (ZIR)}}
$$

El primer término coincide con la salida bajo reposo inicial (**respuesta forzada**, **ZSR** de *Zero-State Response*). El segundo recoge todo el efecto del estado previo en $n < 0$ (**respuesta libre**, **ZIR** de *Zero-Input Response*). Ambos comparten polos y se invierten con tablas causales para $n \ge 0$.

**Ejemplo resuelto (EDLCC de primer orden con condición inicial no nula):**

Sea el sistema $y[n] - \frac{1}{2}y[n - 1] = x[n]$ con condición inicial $y[-1] = 4$ y entrada escalón $x[n] = u[n]$, cuya TZ unilateral es $X_u(z) = \frac{1}{1 - z^{-1}}$ ($|z| > 1$). Aplicamos $\mathcal{Z}_u$:

$$
Y_u(z) - \frac{1}{2}\big(z^{-1} Y_u(z) + 4\big) = \frac{1}{1 - z^{-1}} \quad \Longrightarrow \quad Y_u(z) = \underbrace{\frac{1}{(1 - \frac{1}{2}z^{-1})(1 - z^{-1})}}_{\text{Forzada}} + \underbrace{\frac{2}{1 - \frac{1}{2}z^{-1}}}_{\text{Libre}}
$$

Descomponemos el término forzado en $\frac{2}{1 - z^{-1}} - \frac{1}{1 - \frac{1}{2}z^{-1}}$ e invertimos de forma causal para $n \ge 0$:

$$
y[n] = \underbrace{\left[2 - \left(\frac{1}{2}\right)^n\right]u[n]}_{\text{Respuesta forzada}} + \underbrace{2\left(\frac{1}{2}\right)^n u[n]}_{\text{Respuesta libre}} = \left[2 + \left(\frac{1}{2}\right)^n\right]u[n]
$$

Verificamos el instante inicial $y[0] = 2 + 1 = 3$ (igual a $\frac{1}{2}y[-1] + x[0] = 3$). Además, como $(1 - z^{-1})Y_u(z) = \frac{1 + 2(1 - z^{-1})}{1 - \frac{1}{2}z^{-1}}$ solo tiene un polo en $z = 1/2$ ($|1/2| < 1$), el teorema del valor final confirma $\lim_{n\to\infty} y[n] = \left.\frac{1 + 2(1 - z^{-1})}{1 - \frac{1}{2}z^{-1}}\right|_{z=1} = 2$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con $H(z)$, polos-ceros y Transformada Z unilateral
> - **Confundir raíces en $z^{-1}$ con polos en el plano $z$:** en $(1 - a z^{-1})$, la raíz en $\xi = z^{-1}$ vale $a^{-1}$, pero el polo en el plano $z$ está en $z = a$. Verifica siempre respecto a qué variable derivas o evalúas residuos.
> - **Dividir polinomios en el orden incorrecto en división larga:** para hallar la serie causal ($n \ge 0$) ordena en potencias crecientes de $z^{-1}$. Si ordenas en potencias crecientes de $z$, obtendrás la serie anticausal interior.
> - **Ignorar los ceros en $z = \infty$ al invertir un sistema:** si una EDLCC empieza en $x[n - 1]$ ($b_0 = 0$), $H(z)$ contiene un factor $z^{-1}$. Su inverso multiplica por $z$ y predice $x[n + 1]$, volviéndose no causal.
> - **Aplicar el teorema del valor final con polos en $|z| \ge 1$:** si $(1 - z^{-1})X_u(z)$ tiene polos en $|z| = 1$ (como $z = e^{\pm j\Omega_0}$) o fuera, la señal oscila o explota. En ese caso, la fórmula arroja un límite falso.

En filtros digitales reales aparece un compromiso directo entre selectividad, duración del transitorio y precisión numérica. Para lograr transiciones abruptas con pocos coeficientes, los filtros recursivos de **respuesta al impulso infinita (IIR)** acercan polos al interior de $|z| = 1$. Sin embargo, eso alarga el decaimiento temporal y vuelve crítico el redondeo numérico (**cuantización**). Un error mínimo de precisión puede empujar un polo fuera de $|z| = 1$ y desestabilizar el filtro.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** deduce $H(z)$ desde ecuaciones en diferencias e invierte por fracciones simples en $z^{-1}$. Clasifica ROC causales, no causales y anticausales antes de cerrar con la TZ unilateral. *(Nota de notación: las diapositivas llaman $\rho_i$ y $\theta_j$ a las raíces en $z^{-1}$ (con órdenes $\sigma_i, \varphi_j$). Luego dibujan $p_i = \rho_i^{-1}$ y $z_j = \theta_j^{-1}$ en el plano $z$. Aquí escribimos directamente $p_i$ y $z_r$ para unificar la notación con [[enventanado-y-filtros-en-tiempo-discreto]] y [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]]).*
- **Procesado Digital de Señales (PDS):** factoriza cualquier filtro causal estable en un sistema de **fase mínima** por un **filtro paso todo** (*all-pass*). Este último empareja cada polo $p_i$ con su cero reflejado $1/p_i^*$ (siendo $^*$ el complejo conjugado) para mantener ganancia unitaria $|H(e^{j\Omega})| = 1$.
- **Sistemas Digitales y Tiempo Real:** traduce $H(z)$ a bloques de sumadores y retardos (estructuras directas I/II, cascada o paralelo). Además divide filtros de orden alto en secciones de segundo orden para proteger la estabilidad frente al redondeo.

## Conceptos Relacionados

- [[transformada-z-bilateral-y-roc]] — Aporta la definición bilateral en $z$, las reglas de la ROC en anillos y los pares en $z^{-1}$. Su propiedad del retardo permite despejar $H(z)$.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Formula las ecuaciones en diferencias y la separación entre respuesta forzada y respuesta libre que aquí se resuelven algebraicamente.
- [[enventanado-y-filtros-en-tiempo-discreto]] — Analiza filtros estables directamente sobre $|z| = 1$ mediante la DTFT; $H(z)$ extiende ese diagrama polo-cero a filtros inestables y soluciones no causales.
- [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]] — Desarrolla el equivalente continuo en el plano $s$, donde $\operatorname{Re}\{s\} < 0$ sustituye al interior $|z| < 1$ y la TL unilateral incorpora condiciones en $t = 0^-$.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Establece las definiciones temporales de causalidad ($h[n] = 0$ en $n < 0$), estabilidad BIBO ($\sum |h[n]| < \infty$) e invertibilidad ($h * h_{\text{inv}} = \delta$).
- [[map-ssit]] — Cierra el último bloque conceptual de Señales y Sistemas conectando el dominio discreto con el análisis completo en el plano $z$.

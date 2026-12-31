---
area: matematicas
subarea: calculo-diferencial-e-integral
secondary_areas:
  - circuitos-y-electronica
  - senales-y-sistemas
sources:
  - calculo
status: seed
aliases:
  - extremos locales y absolutos
  - punto crítico
  - teorema de Rolle
  - teorema del valor medio
  - teorema de Lagrange
  - teorema de Cauchy
  - regla de L'Hôpital
  - concavidad y convexidad
  - punto de inflexión
prerequisites:
  - "[[derivabilidad-recta-tangente-y-reglas]]"
  - "[[continuidad-y-teoremas-sobre-intervalos]]"
updated: 2026-12-24
---

# Extremos, Teoremas del Valor Medio y Regla de L'Hôpital

Este concepto continúa el bloque diferencial de Cálculo. Une la pendiente local de [[derivabilidad-recta-tangente-y-reglas]] con los resultados en intervalos cerrados de [[continuidad-y-teoremas-sobre-intervalos]]. Tener una fórmula para la derivada no revela por sí solo dónde alcanza su pico una función ni su forma global. Los **teoremas del valor medio** enlazan la pendiente media entre extremos con la pendiente instantánea interior. Así permiten demostrar cuándo crece la curva, localizar máximos y resolver límites indeterminados (formas ambiguas como $0/0$), desbloqueando [[polinomio-de-taylor-e-infinitesimos]].

## Intuición e Invariante

Si una curva suave sube primero y luego baja en un intervalo, en su cima la recta tangente queda horizontal. A partir de ese hecho surgen los teoremas del valor medio. Garantizan que la velocidad media de cualquier tramo iguala al menos una vez la velocidad instantánea.

Recuerda de [[derivabilidad-recta-tangente-y-reglas]] que la derivada mide la pendiente de la recta tangente que imita localmente a la función. De [[continuidad-y-teoremas-sobre-intervalos]], recuerda el teorema de Weierstrass. Toda función continua en un intervalo cerrado y finito alcanza allí su máximo y su mínimo absolutos.

Imagina que entras en una autopista de peaje de $120$ kilómetros y sales una hora después. Tu velocidad media del trayecto fue de $120$ kilómetros por hora. Aunque frenaras en un atasco y aceleraras luego, en algún instante tu velocímetro marcó exactamente $120$ kilómetros por hora. Si sales y vuelves a la misma altitud tras subir una montaña, la cima fue plana. Allí dejaste de subir y tu pendiente valió cero.

El invariante central une **lo global con lo local**. El signo de la primera derivada dice si la curva sube o baja, y el de la segunda indica hacia dónde se curva. Además, todo cambio neto entre dos extremos deja una huella exacta en la derivada de algún punto intermedio.

## Formalismo Canónico

Distinguimos los picos dentro de un vecindario (**extremos locales**) de los valores más alto y más bajo en todo el tramo (**extremos globales o absolutos**). Reutilizamos $\exists$ (*existe*), $\forall$ (*para todo*), $\in$ (*pertenece a*), $\mathbb{R}$ (*números reales*), $\implies$ (*implica*) y $\iff$ (*equivale a*).

> [!note] Extremos locales, condición de Fermat y candidatos globales
> Sea $f$ definida en un intervalo que contiene a $x_0$.
> - **Extremo local (relativo):** $x_0$ es **máximo local** si existe un radio $\delta > 0$ tal que $f(x) \le f(x_0)$ para todo $x$ del dominio en $(x_0 - \delta, x_0 + \delta)$. Es **mínimo local** si $f(x) \ge f(x_0)$ en un entorno similar.
> - **Condición necesaria de Fermat:** sea $x_0$ un **punto interior** (no está en los bordes del intervalo) donde $f$ es derivable. Si $x_0$ es extremo local, entonces $f'(x_0) = 0$; todo punto interior con $f'(x_0) = 0$ se llama **punto crítico**.
> - **Candidatos a extremos absolutos en un compacto $[a, b]$:** un intervalo cerrado y acotado (llamado **compacto**) garantiza máximo y mínimo absolutos si $f$ es continua (por Weierstrass). Solo pueden ocurrir en:
>   1. Puntos críticos de $(a, b)$ donde $f'(x) = 0$.
>   2. Puntos de $(a, b)$ donde $f$ no es derivable.
>   3. Los extremos del intervalo, $a$ y $b$.

El teorema de **Rolle** traduce la cima horizontal en una herramienta de existencia. Al inclinar la **recta secante** (que une $(a, f(a))$ y $(b, f(b))$) nace el teorema de **Lagrange**. Al comparar dos funciones aparece el de **Cauchy**.

> [!important] Teoremas de Rolle, del Valor Medio (Lagrange) y de Cauchy
> Sean $a < b$ en $\mathbb{R}$, y $f$ (y $g$) **continua en $[a, b]$** y **derivable en $(a, b)$**:
> - **Teorema de Rolle:** si $f(a) = f(b)$, entonces $\exists c \in (a, b)$ tal que $f'(c) = 0$.
> - **Teorema del Valor Medio (Lagrange):** $\exists c \in (a, b)$ tal que $f'(c) = \frac{f(b) - f(a)}{b - a}$, es decir, $f(b) - f(a) = f'(c)(b - a)$.
> - **Teorema del Valor Medio Generalizado (Cauchy):** $\exists c \in (a, b)$ tal que $f'(c)\big(g(b) - g(a)\big) = g'(c)\big(f(b) - f(a)\big)$.

Para probar **Rolle**, por continuidad en $[a, b]$ la función alcanza un máximo y un mínimo absolutos. Si alguno cae en un punto interior $c \in (a, b)$, Fermat da $f'(c) = 0$. Si ambos caen en $a$ y $b$, como $f(a) = f(b)$, entonces el máximo iguala al mínimo, la función es constante y $f'(c) = 0$ en todo $(a, b)$. Para probar **Lagrange**, aplicamos Rolle a la diferencia vertical entre $f(x)$ y la recta secante que une $(a, f(a))$ con $(b, f(b))$:

$$
h(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}(x - a)
$$

Como $h(a) = h(b) = 0$, existe $c \in (a, b)$ con $h'(c) = 0$, de donde $f'(c) = \frac{f(b) - f(a)}{b - a}$.

![[assets/extremos-teoremas-del-valor-medio-y-lhopital-rolle-tvm.svg]]

El teorema de Lagrange deduce propiedades globales sobre un intervalo únicamente mirando el signo de $f'$:

> [!important] Monotonía, derivada nula, curvatura y criterio de orden superior
> - **Derivada nula:** si $f'(x) = 0$ para todo $x \in (a, b)$, entonces $f$ es constante en $(a, b)$. Si $f'(x) = g'(x)$ en $(a, b)$, entonces $f(x) = g(x) + k$ con $k \in \mathbb{R}$ constante.
> - **Monotonía:** si $f'(x) > 0$ en $(a, b)$, $f$ es estrictamente creciente allí (y decreciente estricta si $f'(x) < 0$). Más en general, $f'(x) \ge 0$ en $(a, b) \iff f$ es creciente (no decreciente).
> - **Concavidad ($\cap$) y convexidad ($\cup$):** si $f'$ es creciente (o $f'' \ge 0$), $f$ es **convexa** (curvada hacia arriba como un cuenco, $\cup$). Si $f'' \le 0$, es **cóncava** (curvada hacia abajo como una cúpula, $\cap$).
> - **Criterio de derivadas sucesivas en $f'(x_0) = 0$:** si $f''(x_0) > 0$, es **mínimo local**; si $f''(x_0) < 0$, es **máximo local**. Supón ahora que se anulan las derivadas hasta orden $n - 1$ y la **derivada de orden $n$** cumple $f^{(n)}(x_0) \neq 0$. Si $n$ es **par**, hay extremo (mínimo si $> 0$, máximo si $< 0$); si $n$ es **impar**, no hay extremo.
> - **Punto de inflexión:** es un punto donde $f$ cambia de convexa a cóncava o viceversa. Si existe $f''$ allí, debe cumplirse $f''(x_0) = 0$; si además $f'''(x_0) \neq 0$, es seguro un punto de inflexión.

Al comparar dos funciones que tienden ambas a $0$ o ambas a $\pm\infty$, el teorema de Cauchy conecta su cociente con el de sus derivadas. De ahí surge la **regla de L'Hôpital** (válida para límites bilaterales, laterales $x \to a^\pm$ y en $\pm\infty$):

> [!tip] Regla de L'Hôpital para indeterminaciones $\frac{0}{0}$ y $\frac{\infty}{\infty}$
> Sean $f$ y $g$ derivables en un **entorno reducido** (tramo abierto sin $a$, o semientorno lateral) con $g'(x) \neq 0$ allí. Supongamos que $\lim_{x \to a} f(x) = \lim_{x \to a} g(x) = 0$ (o ambos son $\pm\infty$). Si existe $\lim_{x \to a} \frac{f'(x)}{g'(x)} = L \in \mathbb{R} \cup \{\pm\infty\}$, entonces:
>
> - $\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)} = L$.
>
> Otras indeterminaciones se reducen antes a cocientes:
> - $0 \cdot \infty$: pasa un factor al denominador como $\frac{f}{1/g}$.
> - $\infty - \infty$: saca factor común u opera fracciones.
> - $1^\infty, 0^0, \infty^0$: con base $u(x) > 0$ cerca de $a$, escribe $u(x)^{v(x)} = e^{v(x)\ln u(x)}$.

Un **estudio completo de función** sigue cinco pasos ordenados:
1. Halla el dominio, simetrías y cortes con los ejes.
2. Calcula las **asíntotas** (rectas a las que la gráfica se aproxima al alejarse) verticales, horizontales y oblicuas.
3. Determina intervalos de crecimiento y extremos locales mediante $f'$.
4. Analiza la curvatura y los puntos de inflexión mediante $f''$.
5. Evalúa los extremos absolutos en los bordes si el intervalo es cerrado.

**Ejemplos resueltos (optimización en compacto y límite con L'Hôpital):**

1. *Halla los extremos absolutos de $f(x) = x^3 - 3x + 1$ en $[-2, 3]$:* al ser un polinomio, $f$ es continua y derivable en $[-2, 3]$. Su derivada $f'(x) = 3(x - 1)(x + 1)$ se anula en $x = -1$ y $x = 1$. Evaluamos candidatos: $f(-2) = -1$, $f(-1) = 3$, $f(1) = -1$ y $f(3) = 19$. Además $f''(x) = 6x$ confirma máximo local en $-1$ ($f''(-1) = -6 < 0$) y mínimo local en $1$ ($f''(1) = 6 > 0$). En $x = 0$ hay inflexión ($f''(0) = 0$, $f'''(0) = 6 \neq 0$). El mínimo absoluto es $-1$ (en $x = -2$ y $x = 1$) y el máximo absoluto es $19$ (en $x = 3$).
2. *Calcula $\lim_{x \to 0^+} x \ln x$:* es una forma $0 \cdot (-\infty)$. Reescribimos el producto como $\frac{\ln x}{1/x}$ (indeterminación $\frac{-\infty}{+\infty}$). Al derivar numerador y denominador resulta $\frac{1/x}{-1/x^2} = -x$, que tiende a $0$ cuando $x \to 0^+$. Por L'Hôpital, $\lim_{x \to 0^+} x \ln x = 0$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con L'Hôpital, puntos críticos y teoremas del valor medio
> - **Aplicar L'Hôpital sin verificar indeterminación:** en $\lim_{x \to 0} \frac{x + 1}{x + 2} = \frac{1}{2}$ no hay $\frac{0}{0}$ ni $\frac{\infty}{\infty}$; derivar daría $1/1 = 1$, resultado falso.
> - **Creer que si $\lim f'/g'$ no existe, tampoco existe $\lim f/g$:** L'Hôpital solo implica en un sentido. Así, $\lim_{x \to +\infty} \frac{x + \sin x}{x} = \lim_{x \to +\infty} \left(1 + \frac{\sin x}{x}\right) = 1$, pero $\frac{f'(x)}{g'(x)} = 1 + \cos x$ oscila sin límite. Aquí conviene usar álgebra o [[polinomio-de-taylor-e-infinitesimos]].
> - **Confundir $f'(x_0) = 0$ con extremo seguro (o al revés):** en $f(x) = x^3$ vale $f'(0) = 0$, pero $x = 0$ es punto de inflexión sin extremo. Al revés, $f(x) = |x|$ tiene mínimo en $0$ sin ser derivable allí, y $f(x) = x$ en $[0, 1]$ logra sus extremos en los bordes.
> - **Usar $f' \equiv 0$ en un dominio partido:** $f(x) = \operatorname{sgn}(x)$ tiene derivada nula en $\mathbb{R} - \{0\}$, pero vale $-1$ en $(-\infty, 0)$ y $+1$ en $(0, +\infty)$. Solo es constante dentro de cada intervalo de una sola pieza.
> - **Aplicar Rolle o TVM con saltos o picos:** $f(x) = |x|$ en $[-1, 1]$ cumple $f(-1) = f(1) = 1$, pero no existe $c$ con $f'(c) = 0$ porque falla la derivabilidad en $0$.

Antes de encadenar L'Hôpital varias veces, simplifica factores comunes o usa **infinitésimos equivalentes** (expresiones simples intercambiables cerca del límite, como $\sin x \approx x$). Así evitas cálculos donde las derivadas entran en bucle, como en $\frac{\sqrt{x^2 + 1}}{x}$.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** agrupa Rolle, Lagrange y Cauchy como pilares del tema. Deduce L'Hôpital mediante **diferenciabilidad** (aproximación lineal de grado uno) si $f$ y $g$ son derivables en el punto, remitiendo a Cauchy en general.
- **Circuitos y Electrónica:** iguala la derivada a cero para hallar frecuencias de resonancia donde la **ganancia** o la **impedancia** alcanzan su pico en [[resonancia-y-respuesta-en-frecuencia-rlc]]. También deduce la condición de [[maxima-transferencia-de-potencia-y-everitt]] maximizando la potencia entregada a la carga.
- **Señales y Sistemas (SSIT):** usa el valor medio para acotar pendientes máximas y **errores de cuantización** (redondeo a niveles discretos) al muestrear en [[teorema-de-muestreo-nyquist-y-aliasing]]. Además emplea L'Hôpital para evaluar $\operatorname{sinc}(0) = \lim_{t \to 0} \frac{\sin(\pi t)}{\pi t} = 1$.

## Conceptos Relacionados

- [[derivabilidad-recta-tangente-y-reglas]] — Aporta la definición de derivada puntual y las reglas algebraicas sobre las que se formulan la condición de Fermat, la monotonía y la curvatura.
- [[continuidad-y-teoremas-sobre-intervalos]] — Proporciona el teorema de Weierstrass en compactos $[a, b]$ necesario para demostrar Rolle y garantizar extremos absolutos.
- [[polinomio-de-taylor-e-infinitesimos]] — Generaliza el teorema del valor medio de Lagrange (orden $0$) al resto de Lagrange de orden $n$ y ofrece una alternativa más potente a L'Hôpital.
- [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] — Presenta el criterio de Stolz-Cesàro como el análogo discreto de la regla de L'Hôpital para cocientes de sucesiones.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Aplica el teorema del valor medio de Lagrange para probar la unicidad de primitivas salvo constante, la regla de Barrow y el valor medio integral.
- [[maxima-transferencia-de-potencia-y-everitt]] — Aplica la anulación de la derivada primera respecto a la resistencia de carga para maximizar la potencia entregada en alterna y continua.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Localiza picos de amplitud y anchos de banda buscando puntos críticos de la respuesta en frecuencia.
- [[teorema-de-muestreo-nyquist-y-aliasing]] — Relaciona la pendiente máxima de una señal derivable con los límites físicos de seguimiento y conversión.
- [[map-calculo]] — Sitúa el estudio cualitativo de funciones, los teoremas del valor medio y L'Hôpital en el corazón del tercer bloque de Cálculo.

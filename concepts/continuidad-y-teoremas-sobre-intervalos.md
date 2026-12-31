---
area: matematicas
subarea: fundamentos-del-analisis-real
secondary_areas:
  - senales-y-sistemas
sources:
  - calculo
status: seed
aliases:
  - continuidad puntual
  - discontinuidad de primera especie
  - discontinuidad evitable
  - extensión por continuidad
  - teorema de Bolzano
  - teorema de los valores intermedios
  - teorema de Weierstrass
  - teorema de la función inversa continua
prerequisites:
  - "[[limites-de-funciones-y-entornos]]"
  - "[[funciones-reales-y-propiedades-globales]]"
updated: 2026-12-22
---

# Continuidad y Teoremas sobre Intervalos

Esta nota une las tendencias locales de [[limites-de-funciones-y-entornos]] con el comportamiento global de [[funciones-reales-y-propiedades-globales]]. Saber hacia dónde tiende una función no garantiza que carezca de huecos ni que alcance un máximo. La **continuidad** exige que la tendencia cercana coincida con el valor real en el punto. Si la curva no se corta en un tramo cerrado y finito, garantizamos tres propiedades. Cruza todo nivel intermedio, alcanza máximo y mínimo, y admite inversa sin saltos.

## Intuición e Invariante

Una función es continua en un punto cuando pequeñas variaciones en la entrada solo producen pequeñas variaciones en la salida. Sobre un intervalo cerrado (incluye sus extremos) y acotado (longitud finita), la curva cruza todos los niveles intermedios. Además, alcanza allí su punto más alto y más bajo.

Recuerda de [[limites-de-funciones-y-entornos]] que el límite mide hacia dónde van las salidas alrededor de un punto sin mirar su valor exacto. De [[funciones-reales-y-propiedades-globales]] conservamos las nociones de función estrictamente monótona (siempre sube o siempre baja). También retomamos la **inversa** (regla que deshace la función) sobre su **recorrido** (salidas alcanzadas).

Piensa en un termómetro continuo que mide la temperatura durante veinticuatro horas seguidas. Si a medianoche marcaba $-2\,^\circ\text{C}$ y al mediodía marca $14\,^\circ\text{C}$, en algún instante intermedio pasó por $0\,^\circ\text{C}$. Además, ese día tuvo una temperatura mínima absoluta y otra máxima absoluta. Si en cambio el sensor saltara de golpe de $-2\,^\circ\text{C}$ a $+5\,^\circ\text{C}$, podría no marcar nunca el cero.

El invariante central une **continuidad** con un **dominio** (entradas válidas) **de una sola pieza, cerrado y finito**. Un tramo sin cortes ni extremos fugados impide que la curva se escape al infinito o cruce niveles sin tocarlos.

## Formalismo Canónico

Definimos la continuidad en un punto sin excluir el centro del **entorno** (la franja abierta alrededor del punto). Usamos $\operatorname{dom}(f)$ (entradas válidas), $\forall$ (*para todo*), $\exists$ (*existe*), $\in$ (*pertenece*), $\implies$ (*implica*), tolerancia vertical $\varepsilon$ y margen horizontal $\delta$. También distinguimos $(a, b)$ sin extremos de $[a, b]$ con extremos, y $a^+$ / $b^-$ al acercarnos por derecha o izquierda.

> [!note] Continuidad puntual y en intervalos
> - **Continuidad puntual:** sea $f$ definida en $a \in \operatorname{dom}(f)$. Decimos que $f$ es **continua en $a$** si:
>   - $\forall \varepsilon > 0,\; \exists \delta > 0 \text{ tal que } \forall x \in \operatorname{dom}(f),\; |x - a| < \delta \implies |f(x) - f(a)| < \varepsilon$.
> - **Caracterización por límite:** si $a$ es **punto de acumulación** de $\operatorname{dom}(f)$ (tiene entradas pegadas alrededor), $f$ es continua allí si existe $f(a)$, existe $\lim_{x \to a} f(x)$ finito y coinciden. En un **punto aislado** (sin vecinos cercanos), toda función es continua por definición.
> - **Continuidad en intervalos:** $f$ es continua en $(a, b)$ si lo es en cada punto interior. En $[a, b]$ exigimos además continuidad lateral en los extremos: $\lim_{x \to a^+} f(x) = f(a)$ y $\lim_{x \to b^-} f(x) = f(b)$.

La continuidad se conserva al sumar, restar, multiplicar y dividir (si el denominador no se anula en $a$). También se mantiene en la composición $g \circ f$ (aplicar $f$ y luego $g$) cuando $f$ es continua en $a$ y $g$ en $f(a)$. Así, todo polinomio es continuo en toda la recta real $\mathbb{R}$ y toda función elemental lo es en su dominio.

Cuando falla algún requisito en $a$, clasificamos la **discontinuidad** mediante el valor del límite $l$ y el símbolo $\notin$ (*no pertenece a*). También usamos los límites laterales por la derecha ($l^+$) y por la izquierda ($l^-$):

| Tipo de discontinuidad | Condición sobre los límites en $a$ | Ejemplo canónico |
| :--- | :--- | :--- |
| **Evitable (removible)** | Existe $\lim_{x \to a} f(x) = l \in \mathbb{R}$, pero $a \notin \operatorname{dom}(f)$ o $f(a) \neq l$ | $\frac{\sin x}{x}$ en $x = 0$ ($l = 1$); se **extiende por continuidad** fijando $f(0) = 1$ |
| **1ª especie (salto finito)** | Existen ambos límites laterales finitos y $l^- \neq l^+$ | Escalón $u(x)$ ($0$ si $x < 0$, $1$ si $x > 0$) en $x = 0$, salto $l^+ - l^- = 1$ |
| **1ª especie (salto infinito)** | Al menos un límite lateral es $+\infty$ o $-\infty$ (y el otro existe finito o infinito) | $\frac{1}{x}$ en $x = 0$ ($l^- = -\infty$, $l^+ = +\infty$) |
| **2ª especie (esencial)** | Al menos uno de los dos límites laterales no existe ni es $\pm\infty$ | $\sin(1/x)$ en $x = 0$, o Dirichlet ($1$ en racionales $\mathbb{Q}$, $0$ en irracionales $\mathbb{R} - \mathbb{Q}$) |

La función de Thomae sobre $(0, 1)$ ilustra el comportamiento puntual. Vale $0$ en los irracionales $\mathbb{R} - \mathbb{Q}$ y $1/q$ en las fracciones irreducibles $p/q \in \mathbb{Q}$. Tiene límite $0$ en todo punto, por lo que resulta continua en los irracionales y discontinua en los racionales.

La continuidad puntual impone restricciones en un entorno cercano. Sobre un intervalo cerrado y acotado $[a, b]$ (un **compacto** en $\mathbb{R}$), produce tres teoremas globales clave (con el caso particular de Bolzano).

> [!important] Propiedades locales y teoremas sobre intervalos
> - **Signo y acotación local:** si $f$ es continua en $a$ y $f(a) \neq 0$, conserva ese signo en $\operatorname{dom}(f) \cap (a - \delta, a + \delta)$ para algún $\delta > 0$. Además, toda función continua en $a$ está **acotada** (encerrada entre dos topes finitos) en algún $\operatorname{dom}(f) \cap (a - \delta, a + \delta)$.
> - **Teorema de los valores intermedios (TVI):** si $f$ es continua en $[a, b]$ e $y$ está estrictamente comprendido entre $f(a)$ y $f(b)$, existe $c \in (a, b)$ con $f(c) = y$. Por tanto, la imagen $f(I)$ de cualquier intervalo $I$ es otro intervalo.
> - **Teorema de Bolzano (caso particular del TVI):** si $f$ es continua en $[a, b]$ y cambia de signo ($f(a) \cdot f(b) < 0$), existe al menos un $c \in (a, b)$ con $f(c) = 0$.
> - **Teorema de Weierstrass:** si $f$ es continua en un compacto $[a, b]$, entonces $f([a, b])$ es acotada. Además, alcanza su máximo absoluto $M$ y su mínimo absoluto $m$ dentro de $[a, b]$, dando $f([a, b]) = [m, M]$.
> - **Teorema de la función inversa continua:** si $f$ es continua y estrictamente monótona en $I$, existe $f^{-1}: f(I) \to I$ (devuelve cada salida a su entrada). Esa inversa es continua y estrictamente monótona del mismo sentido.

![[assets/continuidad-y-teoremas-sobre-intervalos-bolzano-weierstrass.svg]]

El TVI asegura que una curva continua no salta alturas entre dos valores alcanzados. Weierstrass garantiza que, al optimizar sobre un tramo cerrado y acotado, el mejor y el peor valor se alcanzan dentro del tramo. No quedan solo como **supremo** o **ínfimo** (topes límite que pueden quedar fuera del conjunto).

**Ejemplo resuelto (existencia de raíz por Bolzano y acotación de Weierstrass):** estudia la ecuación $x^3 + x - 1 = 0$ mediante $f(x) = x^3 + x - 1$ en $[0, 1]$:

1. **Continuidad y compacidad:** $f$ es un polinomio, luego es continua en $[0, 1]$. Por Weierstrass, $f$ alcanza máximo y mínimo absolutos en $[0, 1]$.
2. **Cambio de signo y Bolzano:** evaluamos los extremos: $f(0) = -1 < 0$ y $f(1) = 1 > 0$. Como $f(0) \cdot f(1) < 0$, Bolzano garantiza una raíz $c \in (0, 1)$.
3. **Unicidad e inversión:** si $0 \le x_1 < x_2 \le 1$, entonces $f(x_1) < f(x_2)$. Al ser continua y estrictamente creciente, la raíz $c$ es única. Además, $f^{-1}: [-1, 1] \to [0, 1]$ existe y es continua.

## Trampas, Supuestos y Compromisos

> [!warning] Hipótesis que rompen Bolzano, Weierstrass y la inversión
> - **Aplicar Bolzano con cortes en $[a, b]$:** $f(x) = 1/x$ cumple $f(-1) = -1 < 0$ y $f(1) = 1 > 0$. Sin embargo, no tiene ningún cero en $[-1, 1]$ porque presenta un salto infinito en $x = 0$.
> - **Esperar extremos en intervalos abiertos o no acotados:** $f(x) = x$ en $(0, 1)$ es continua y acotada, pero no alcanza máximo ni mínimo. Tampoco $f(x) = x^2$ en $[0, +\infty)$ alcanza máximo porque el dominio no es acotado.
> - **Confundir Bolzano con raíz única:** Bolzano garantiza *al menos* una raíz, pero puede haber varias (como $\sin x$ en $[-\pi/2, 5\pi/2]$). La unicidad exige además monotonía estricta.
> - **Asumir que biyectiva y continua implica siempre inversa continua:** sobre un intervalo, continuidad e **inyectividad** (no repetir salidas) fuerzan monotonía estricta e inversa continua. Sobre conjuntos con huecos, una función **biyectiva** (emparejamiento uno a uno) y continua sí puede tener inversa discontinua.

Cuando una ecuación continua no se despeja algebraicamente, el **método de bisección** parte repetidamente por la mitad un intervalo $[a, b]$ donde $f(a)f(b) < 0$. Cada paso reduce el error a la mitad amparado en el teorema de Bolzano.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** caracteriza la continuidad en puntos de acumulación mediante $\lim_{x \to a} f(x) = f(a)$ y clasifica discontinuidades de primera y segunda especie. Integra Bolzano, valores intermedios y Weierstrass en el estudio de intervalos compactos (cerrados y acotados). Algunos manuales llaman *teorema de Weierstrass* solo a los extremos absolutos y *teorema de Darboux* al de los valores intermedios.
- **Señales y Sistemas (SSIT):** define $\operatorname{sinc}(t) = \frac{\sin(\pi t)}{\pi t}$ igual a $1$ en $t = 0$ extendiéndola por continuidad. Esta función describe la respuesta ideal de filtros paso bajo (dejan pasar frecuencias graves) en [[enventanado-temporal-y-filtros-continuos]]. Por su parte, los saltos finitos del escalón unitario $u(t)$ en [[senales-basicas-impulso-escalon-y-exponenciales]] crean impulsos de Dirac (picos de área uno) al derivar. Además generan oscilaciones de Gibbs (rebotes junto al salto) al sumar senoidales.
- **Circuitos y Electrónica:** garantiza que la tensión en condensadores y la corriente en bobinas evolucionen como funciones continuas del tiempo, salvo impulsos ideales de potencia infinita. Así se analiza el paso de $0^-$ a $0^+$ en [[elementos-con-memoria-y-condiciones-iniciales]].

## Conceptos Relacionados

- [[limites-de-funciones-y-entornos]] — Aporta la definición $\varepsilon\text{-}\delta$ de límite, los límites laterales y la clasificación de tendencias infinitas sobre las que se apoya la continuidad.
- [[funciones-reales-y-propiedades-globales]] — Proporciona la monotonía estricta, la acotación (supremo e ínfimo) y la definición de función inversa que aquí se combinan con la continuidad.
- [[derivabilidad-recta-tangente-y-reglas]] — Añade la existencia de recta tangente única; toda función derivable es continua, aunque una curva continua puede presentar picos o tangentes verticales.
- [[extremos-teoremas-del-valor-medio-y-lhopital]] — Combina la compacidad de Weierstrass con la derivabilidad interior para demostrar los teoremas de Rolle, del Valor Medio y la búsqueda de extremos absolutos.
- [[convergencia-puntual-y-uniforme-de-funciones]] — Muestra que el límite uniforme de funciones continuas conserva la continuidad y usa las discontinuidades del límite puntual para descartar uniformidad.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Modela físicamente discontinuidades de primera especie de salto finito mediante el escalón de Heaviside y su derivada impulsiva.
- [[enventanado-temporal-y-filtros-continuos]] — Extiende por continuidad la función $\operatorname{sinc}$ en el origen al analizar la respuesta temporal e impulsional de filtros ideales.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Explota la continuidad temporal de la tensión en condensadores y la corriente en bobinas durante conmutaciones circuitales.
- [[integral-de-riemann-y-aplicaciones]] — Garantiza la integrabilidad de toda función continua en un intervalo cerrado y acotado y aporta las cotas locales de la prueba de Darboux.
- [[map-calculo]] — Ubica la continuidad puntual, la clasificación de discontinuidades y los teoremas sobre intervalos compactos como cierre del segundo bloque de Cálculo.

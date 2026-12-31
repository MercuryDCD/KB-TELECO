---
area: matematicas
subarea: calculo-diferencial-e-integral
secondary_areas:
  - circuitos-y-electronica
  - senales-y-sistemas
  - fisica
sources:
  - calculo
status: seed
aliases:
  - Teorema Fundamental del Cálculo
  - TFC
  - regla de Barrow
  - integral indefinida
  - primitiva
  - teorema del valor medio integral
  - cambio de variable
  - integración por partes
  - fracciones simples
  - extremos de integración variables
prerequisites:
  - "[[integral-de-riemann-y-aplicaciones]]"
  - "[[derivabilidad-recta-tangente-y-reglas]]"
  - "[[extremos-teoremas-del-valor-medio-y-lhopital]]"
updated: 2026-12-25
---

# Teorema Fundamental y Técnicas de Integración

Esta nota resuelve el gran problema práctico de [[integral-de-riemann-y-aplicaciones]]: calcular áreas sumando infinitos rectángulos es lento e inviable en casi todas las curvas. El **Teorema Fundamental del Cálculo (TFC)** demuestra que derivar (medir velocidades en [[derivabilidad-recta-tangente-y-reglas]]) e integrar (acumular áreas) son operaciones inversas. Este puente genera la **regla de Barrow** y la definición rigurosa del logaritmo natural. Además, produce las técnicas clave para hallar **primitivas** (funciones cuya derivada iguala a la curva dada): cambio de variable, fracciones simples e integración por partes. Así resolvemos directamente la evolución temporal en [[circuitos-de-primer-orden-rc-y-rl]] (redes con resistencia y condensador o bobina) y en sistemas continuos.

## Intuición e Invariante

La rapidez con la que crece el área acumulada al desplazar el borde derecho coincide con la altura de la curva en ese borde. Por eso, para calcular una integral definida basta hallar cualquier función cuya derivada sea la curva dada (su **primitiva**). Luego solo restamos sus valores en los dos extremos.

Recuerda de [[integral-de-riemann-y-aplicaciones]] que la integral definida acumula el área con signo de una curva acotada en un tramo cerrado. De [[derivabilidad-recta-tangente-y-reglas]], recuerda que la derivada mide la velocidad instantánea de cambio. Allí también vimos reglas para derivar funciones encadenadas una dentro de otra (**composiciones**) y multiplicaciones (**productos**). De [[extremos-teoremas-del-valor-medio-y-lhopital]], recuerda que dos funciones con igual derivada en un intervalo solo difieren en una constante.

Piensa en un depósito al que entra agua con un caudal variable en litros por segundo. El volumen total acumulado hasta cada instante es el área bajo la curva del caudal. Al avanzar una fracción diminuta de tiempo, el agua nueva equivale a una franja estrecha de altura igual al caudal actual. Así, la velocidad de llenado es el propio caudal. El agua ganada entre dos instantes es simplemente el volumen final menos el inicial.

El invariante central es la **dualidad entre acumulación global y variación local**. El total acumulado en un tramo solo depende del cambio neto de su primitiva en los bordes. No importan las subidas y bajadas de la curva por dentro.

## Formalismo Canónico

Sea $\mathbb{R}$ el conjunto de los números reales, $\forall$ (*para todo*), $\exists$ (*existe*), $\in$ (*pertenece a*) e $\implies$ (*implica*). Consideramos una función $f$ en un intervalo cerrado $[a, b]$ con $a < b$. Conviene separar dos nociones cercanas:

- **Integral indefinida (función área):** si $f$ es integrable en $[a, b]$, definimos $F(x) = \int_a^x f(t)\,dt$ para $x \in [a, b]$. Es una función concreta que cumple $F(a) = 0$.
- **Primitiva (antiderivada):** $G$ es primitiva de $f$ en un intervalo $I$ si $G'(x) = f(x)$ para todo $x \in I$. Si $G_1$ y $G_2$ son dos primitivas de $f$ en el mismo intervalo $I$, cumplen $(G_2 - G_1)' = 0$. Por el teorema del valor medio ([[extremos-teoremas-del-valor-medio-y-lhopital]]), difieren en una constante: $G_2(x) = G_1(x) + C$ ($C \in \mathbb{R}$).

La familia de todas las primitivas en un intervalo se escribe $\int f(x)\,dx = G(x) + C$. El operador $\frac{d}{dx}$ denota la derivada respecto a $x$.

> [!important] Primer y Segundo Teorema Fundamental del Cálculo (TFC)
> 1. **Primer TFC (derivada del área):** sea $f$ integrable en $[a, b]$ y sea $F(x) = \int_a^x f(t)\,dt$. Si $f$ es continua en $c \in [a, b]$, entonces $F$ es derivable en $c$ (derivada lateral en los bordes $a, b$) y vale $F'(c) = f(c)$. Si $f$ es continua en todo $[a, b]$, $F$ es primitiva de $f$ en $[a, b]$.
> 2. **Segundo TFC (regla de Barrow):** sea $f$ integrable en $[a, b]$ y sea $G$ continua en $[a, b]$ con $G'(x) = f(x)$ en $(a, b)$. En particular, esto vale si $G$ es primitiva de $f$ en $[a, b]$. Entonces la integral definida se evalúa restando $G$ en los extremos.

$$
\frac{d}{dx}\int_a^x f(t)\,dt = f(x), \qquad \int_a^b f(x)\,dx = G(b) - G(a) = \big[G(x)\big]_a^b
$$

**Idea de las demostraciones:**
- *Primer TFC:* para $h \neq 0$, el cociente $\frac{F(c + h) - F(c)}{h} = \frac{1}{h}\int_c^{c+h} f(t)\,dt$ queda atrapado entre el **ínfimo** y el **supremo** de $f$ entre $c$ y $c + h$. Como $f$ es continua en $c$, ambas cotas tienden a $f(c)$ cuando $h \to 0$.
- *Segundo TFC:* toma cualquier partición $P = \{t_0, \dots, t_n\}$ de $[a, b]$. Aplicando el teorema del valor medio a $G$ en cada $[t_{i-1}, t_i]$, existe $c_i \in (t_{i-1}, t_i)$ con $G(t_i) - G(t_{i-1}) = f(c_i)(t_i - t_{i-1})$. Al sumar todos los trozos, los términos intermedios se cancelan en cadena (**suma telescópica**) dejando $G(b) - G(a)$. Ese número queda atrapado entre las sumas inferior $L(f, P)$ y superior $U(f, P)$ de Riemann. Como $f$ es integrable, el único valor entre todas esas sumas es $\int_a^b f(x)\,dx$.

![[assets/teorema-fundamental-y-tecnicas-de-integracion-tfc-y-valor-medio.svg]]

### Logaritmo natural, valor medio integral y extremos variables

El Primer TFC permite derivar integrales con límites dependientes de $x$. También define **funciones trascendentes** (imposibles de expresar con sumas, productos o raíces finitas, como el logaritmo).

> [!note] Tres consecuencias directas del TFC
> 1. **Definición integral del logaritmo natural:** para $x > 0$, definimos $\ln x = \int_1^x \frac{1}{t}\,dt$. Al instante resulta $\ln 1 = 0$, $(\ln x)' = \frac{1}{x} > 0$ (creciente), $\ln x > 0$ si $x > 1$ y $\ln x < 0$ si $0 < x < 1$. Además, $\ln(xy) = \ln x + \ln y$ porque derivar $\ln(xy) - \ln x$ respecto a $x$ da $\frac{y}{xy} - \frac{1}{x} = 0$.
> 2. **Teorema del valor medio integral:** si $f$ es continua en $[a, b]$ ($a < b$), existe $c \in (a, b)$ tal que $\int_a^b f(x)\,dx = f(c)(b - a)$. Un rectángulo de altura $f(c)$ iguala el área bajo la curva. El cociente $\bar{f} = \frac{1}{b - a}\int_a^b f(x)\,dx$ es el **valor medio** de $f$ en $[a, b]$.
> 3. **Derivación con extremos variables:** sea $f$ continua en un intervalo abierto $I$, y sean $u(x), v(x)$ derivables con valores dentro de $I$. Aplicamos la regla de la cadena a $H(x) = \int_{u(x)}^{v(x)} f(t)\,dt = F(v(x)) - F(u(x))$.

$$
\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f\big(v(x)\big)v'(x) - f\big(u(x)\big)u'(x)
$$

Para probar el valor medio integral, aplicamos Lagrange a $F(x) = \int_a^x f(t)\,dt$ sobre $[a, b]$. Existe $c \in (a, b)$ con $F(b) - F(a) = F'(c)(b - a) = f(c)(b - a)$.

### Técnicas fundamentales de integración

Invertir cada regla de derivación genera una técnica sistemática de cálculo. Escribimos $C^1([a, b])$ para el conjunto de funciones con derivada continua en $[a, b]$, y $\mapsto$ se lee *"se transforma en"*.

> [!tip] Cambio de variable, integración por partes y fracciones simples
> - **Cambio de variable (inversa de la regla de la cadena):** sea $g \in C^1([a, b])$ y $f$ continua en la imagen de $g$. Sustituir $u = g(x)$ ($du = g'(x)\,dx$) simplifica el integrando y actualiza los extremos $a \mapsto g(a)$ y $b \mapsto g(b)$. También podemos sustituir $x = \phi(t)$ con $\phi \in C^1$ entre $\alpha$ y $\beta$ ($\phi(\alpha) = a$, $\phi(\beta) = b$) tomando valores donde $f$ es continua. Así cambiamos $dx = \phi'(t)\,dt$; para primitivas indefinidas se exige además que $\phi$ sea invertible.
> - **Integración por partes (inversa de la regla del producto):** si $u, v \in C^1([a, b])$, integrar $(u v)' = u' v + u v'$ intercambia qué factor se deriva y cuál se integra.
> - **Fracciones simples (racionales $P(x)/Q(x)$):** si el grado de $P$ es mayor o igual que el de $Q$, divide primero $P/Q = C + R/Q$ (grado de $R$ menor que el de $Q$). Luego factoriza $Q(x)$ en factores lineales $(x - r)^k$ y cuadráticos irreducibles $(x^2 + px + q)^m$ (discriminante $p^2 - 4q < 0$, es decir, sin raíces reales). Cada bloque se descompone en fracciones elementales cuyas primitivas son logaritmos, potencias y arcotangentes.

$$
\int_a^b f\big(g(x)\big) g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du, \qquad \int_a^b u(x) v'(x)\,dx = \big[u(x)v(x)\big]_a^b - \int_a^b u'(x) v(x)\,dx
$$

Al integrar por partes conviene elegir como $u$ el factor que más se simplifica al derivar. Como orden orientativo, prioriza logaritmos, inversas trigonométricas, polinomios, exponenciales y senos o cosenos. Con exponenciales y senos o cosenos (como $\int e^x \cos x\,dx$), aplicar partes dos veces recupera la integral original con signo opuesto y permite despejarla.

**Ejemplos resueltos (cambio directo, fracciones simples, partes y extremos variables):**

1. *Cambio sin despejar $x$:* calcula $\int_0^1 \frac{x}{1 + x^2}\,dx$. Toma $u = 1 + x^2$, luego $du = 2x\,dx$ y $x\,dx = \frac{1}{2}du$. Los límites cambian de $x = 0 \mapsto u = 1$ y $x = 1 \mapsto u = 2$:

$$
\int_0^1 \frac{x}{1 + x^2}\,dx = \frac{1}{2}\int_1^2 \frac{1}{u}\,du = \frac{1}{2}\big[\ln u\big]_1^2 = \frac{1}{2}\ln 2
$$

2. *Cambio exponencial y fracciones simples:* calcula $\int_1^2 \frac{1 + e^x}{1 - e^x}\,dx$. Toma $u = e^x$, luego $x = \ln u$ y $dx = \frac{du}{u}$. Los límites pasan a $u = e$ y $u = e^2$ (como $u > 1$, el denominador no se anula). Descomponemos $\frac{1 + u}{u(1 - u)} = \frac{A}{u} + \frac{B}{1 - u}$, dando $A(1 - u) + B u = 1 + u$. En $u = 0$ sale $A = 1$, y en $u = 1$ sale $B = 2$. Como $1 - u < 0$, la primitiva en $[e, e^2]$ es $\ln u - 2\ln|1 - u| = \ln u - 2\ln(u - 1)$:

$$
\int_1^2 \frac{1 + e^x}{1 - e^x}\,dx = \int_e^{e^2} \left(\frac{1}{u} + \frac{2}{1 - u}\right)du = \big[\ln u - 2\ln(u - 1)\big]_e^{e^2} = 1 - 2\ln(e + 1)
$$

*(Al simplificar usamos $\ln(e^2 - 1) - \ln(e - 1) = \ln\frac{e^2 - 1}{e - 1} = \ln(e + 1)$.)*

3. *Partes y extremo variable:* en $\int_0^1 x e^x\,dx$, elige $u = x$ ($u' = 1$) y $v' = e^x$ ($v = e^x$). Resulta $[x e^x]_0^1 - \int_0^1 e^x\,dx = 1$. Ahora toma $H(x) = \int_x^{x^2} \cos(t^2)\,dt$, sin primitiva elemental. El Primer TFC con extremos variables da directamente su derivada:

$$
H'(x) = \cos\big((x^2)^2\big)\cdot 2x - \cos(x^2)\cdot 1 = 2x\cos(x^4) - \cos(x^2)
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con el TFC y las técnicas de integración
> - **Aplicar Barrow cruzando una discontinuidad no acotada:** evaluar $\int_{-1}^1 \frac{1}{x^2}\,dx$ como $\left[-\frac{1}{x}\right]_{-1}^1 = -2$ es absurdo porque el integrando es positivo. La función $1/x^2$ no está acotada en $x = 0$. Falla el Segundo TFC y la integral diverge a $+\infty$ ([[integrales-impropias-y-convergencia]]).
> - **Olvidar el valor absoluto en $\int \frac{1}{x}\,dx = \ln|x| + C$:** la función $1/x$ tiene dos tramos separados ($x < 0$ y $x > 0$). Sin valor absoluto se rompe el signo en valores negativos (o cuando $1 - u < 0$ en el ejemplo 2). Además, la constante aditiva puede ser distinta a cada lado de $0$.
> - **Cambiar la variable y olvidar los extremos o $g'(x)$:** en integrales definidas, al sustituir $u = g(x)$ debes actualizar también los límites a $g(a)$ y $g(b)$ (o deshacer el cambio antes de evaluar).
> - **Usar el valor medio integral con saltos:** si $f(x) = -1$ en $[-1, 0)$ y $f(x) = 1$ en $[0, 1]$, su media es $0$, pero $f$ nunca vale $0$. La continuidad es obligatoria.

No toda función continua tiene **primitiva elemental** (expresable mediante una fórmula cerrada con polinomios, raíces, exponenciales, logaritmos y trigonométricas). Dos ejemplos clave en ingeniería son $e^{-x^2}$ (campana de Gauss) y $\frac{\sin x}{x}$ (función $\operatorname{sinc}$). Sus áreas acumuladas existen por el Primer TFC. Para evaluarlas se recurre a integración numérica o a **series de potencias** (sumas infinitas de potencias de $x$, en [[series-de-potencias-y-analiticidad]]).

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** distingue entre **integral indefinida** ($F(x) = \int_a^x f(t)\,dt$) y **primitiva** ($G' = f$). Los apuntes complementarios suelen tratar ambos nombres como sinónimos de la familia $G(x) + C$ y llaman *regla de Barrow* al Segundo TFC.
- **Introducción al Análisis de Circuitos (IACR):** la tensión del condensador de capacidad $C$ cumple $v_C(t) = v_C(0^+) + \frac{1}{C}\int_0^t i_C(\tau)\,d\tau$ (donde $0^+$ es el instante justo tras conmutar y $\tau$ la variable temporal muda). La bobina de inductancia $L$ sigue la ley dual $i_L(t) = i_L(0^+) + \frac{1}{L}\int_0^t v_L(\tau)\,d\tau$ ([[elementos-con-memoria-y-condiciones-iniciales]]). En [[circuitos-de-primer-orden-rc-y-rl]], separar variables en $\tau_0 \frac{dx}{dt} + x = x(\infty)$ (con constante de tiempo $\tau_0$ y valor final $x(\infty)$) da una primitiva logarítmica que genera $e^{-t/\tau_0}$.
- **Señales y Sistemas (SSIT):** el valor medio de una señal periódica sobre un periodo $T_0$ coincide con la media integral $\frac{1}{T_0}\int_0^{T_0} x(t)\,dt$ ([[energia-potencia-y-parametros-de-senal]]). Además, la integración por partes demuestra las reglas de derivación en Fourier ([[transformada-de-fourier-continua-y-propiedades]]) y Laplace ([[transformada-de-laplace-bilateral-y-roc]]), herramientas que descomponen señales en frecuencias o exponenciales complejas.

## Conceptos Relacionados

- [[integral-de-riemann-y-aplicaciones]] — Define la integral por particiones y sumas de Darboux cuya evaluación práctica simplifica el Segundo TFC.
- [[derivabilidad-recta-tangente-y-reglas]] — Aporta la derivada, la regla de la cadena y la del producto. Al invertirlas surgen el cambio de variable, los extremos variables y la integración por partes.
- [[extremos-teoremas-del-valor-medio-y-lhopital]] — Aporta el teorema del valor medio de Lagrange. Con él se demuestran la unicidad de primitivas salvo constante, la regla de Barrow y el valor medio integral.
- [[integrales-impropias-y-convergencia]] — Extiende el cálculo por primitivas mediante límites cuando los extremos se van al infinito o el integrando tiene asíntotas verticales.
- [[series-de-potencias-y-analiticidad]] — Permite integrar término a término funciones sin primitiva elemental (como $e^{-x^2}$ o $\frac{\sin x}{x}$) dentro de su radio de convergencia.
- [[circuitos-de-primer-orden-rc-y-rl]] — Aplica primitivas logarítmicas y el TFC para pasar de las leyes diferenciales de $R$, $L$ y $C$ a la evolución exponencial $e^{-t/\tau}$ en el tiempo.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Expresa la memoria acumulada de condensadores y bobinas mediante integrales definidas desde el instante inicial $t = 0^+$.
- [[energia-potencia-y-parametros-de-senal]] — Interpreta la componente continua de una señal periódica exactamente como su valor medio integral sobre un periodo.
- [[transformada-de-fourier-continua-y-propiedades]] — Emplea la integración por partes para demostrar la regla de derivación temporal y el cambio de variable para escalado e inversión en frecuencia.
- [[transformada-de-laplace-bilateral-y-roc]] — Usa la integración por partes para transformar derivadas temporales en multiplicaciones algebraicas por la variable compleja $s$.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Integra la aceleración y la velocidad desde condiciones iniciales mediante el Teorema Fundamental para reconstruir trayectorias en el espacio.
- [[trabajo-energia-y-fuerzas-conservativas]] — Invierte la integral de una fuerza conservativa para recuperar la fuerza como pendiente negativa de la energía potencial.
- [[potencial-electrico-y-campo-conservativo]] — Justifica la relación inversa entre integrar el campo eléctrico para obtener el potencial $V$ y derivar $V$ para recuperar $\vec{E} = -\nabla V$.
- [[map-calculo]] — Ocupa el núcleo operativo del sexto bloque de Cálculo, enlazando el cálculo diferencial con el cálculo integral.

---
area: matematicas
subarea: sucesiones-y-series
secondary_areas:
  - senales-y-sistemas
sources:
  - calculo
status: seed
aliases:
  - convergencia puntual
  - convergencia uniforme
  - sucesiones de funciones
  - series de funciones
  - norma del supremo
  - criterio de Cauchy uniforme
  - criterio M de Weierstrass
prerequisites:
  - "[[sucesiones-numericas-cauchy-y-bolzano-weierstrass]]"
  - "[[series-numericas-y-criterios-de-convergencia]]"
  - "[[continuidad-y-teoremas-sobre-intervalos]]"
  - "[[derivabilidad-recta-tangente-y-reglas]]"
updated: 2026-12-25
---

# Convergencia Puntual y Uniforme de Funciones

Esta nota extiende las listas y sumas numéricas de [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] y [[series-numericas-y-criterios-de-convergencia]] al caso en que cada término es una función. No basta con aproximar una curva o señal en un punto aislado. Necesitamos controlar el error a la vez en todo un intervalo. La **convergencia uniforme** logra esa cota global. Garantiza cuándo se conservan la **continuidad** (sin saltos), la **derivación** (pendiente) y la **integración** (área bajo la curva). Así prepara el terreno para [[series-de-potencias-y-analiticidad]] y [[autofunciones-sli-y-series-de-fourier]].

## Intuición e Invariante

En una sucesión de funciones, cada paso produce una curva completa en lugar de un número aislado. La convergencia puntual comprueba que cada punto vertical se acerque a su altura límite por separado. La convergencia uniforme exige más: toda la curva debe entrar a la vez en una franja estrecha alrededor del límite.

Recuerda de [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] que una sucesión numérica converge si acaba encerrada cerca de un valor fijo. De [[series-numericas-y-criterios-de-convergencia]], recuerda que una serie infinita se estudia mediante sus sumas parciales (sumas acumuladas hasta un paso dado). De [[continuidad-y-teoremas-sobre-intervalos]], retomamos que una curva continua no presenta saltos ni huecos.

Imagina una cuerda tensada sobre un tramo de un metro. Si cada aproximación vale la onda senoidal dividida por el paso actual, la altura máxima cae a cero en todas partes. Desde el paso diez, toda la cuerda cabe en un tubo de margen de una décima. Ahora imagina curvas obtenidas al elevar la posición a potencias mayores sobre el tramo de cero a uno, incluido el extremo uno. Cerca de cero bajan muy rápido, pero junto a uno se empinan hasta uno. Por mucho que avances, siempre queda un pico fuera de la franja cerca del extremo derecho.

El invariante central es un **error máximo global** que tiende a cero sobre todo el dominio elegido. Solo entonces la curva límite hereda la continuidad y permite intercambiar el límite con el área bajo la curva (la integral).

## Formalismo Canónico

Sea $\mathbb{R}$ el conjunto de los números reales, $\mathbb{N}$ los naturales ($1, 2, 3, \dots$) y $\infty$ el infinito. Trabajamos en un subconjunto $A \subseteq \mathbb{R}$ (*contenido en los reales*). Una **sucesión funcional** $\{f_n\}_{n=1}^{\infty}$ asigna a cada $n \in \mathbb{N}$ una función $f_n : A \to \mathbb{R}$ (devuelve un número real por cada entrada). Su **serie funcional asociada** $\sum_{n=1}^{\infty} f_n(x)$ se define mediante las **sumas parciales** $S_n(x) = \sum_{k=1}^{n} f_k(x)$. Reutilizamos $\forall$ (*para todo*), $\exists$ (*existe*), $\in$ (*pertenece a*), $\varepsilon$ (*tolerancia positiva*), $N$ (*índice umbral*), $\implies$ (*implica*) y $\iff$ (*equivale a*). También usamos $|f_n(x) - f(x)|$ para la distancia vertical sin signo.

> [!note] Convergencia puntual frente a convergencia uniforme
> Sea $\{f_n\}$ una sucesión de funciones en $A \subseteq \mathbb{R}$ y $f : A \to \mathbb{R}$.
> - **Convergencia puntual** ($f_n \to f$ puntualmente en $A$): fijado primero cada $x \in A$, los números $f_n(x)$ convergen a $f(x)$:
>   - $\forall x \in A,\; \forall \varepsilon > 0,\; \exists N(x, \varepsilon) \in \mathbb{N}$ tal que $n > N \implies |f_n(x) - f(x)| < \varepsilon$.
> - **Convergencia uniforme** ($f_n \rightrightarrows f$ o $f_n \to f$ uniformemente en $A$): un único umbral $N$ sirve **a la vez para todo $x \in A$**:
>   - $\forall \varepsilon > 0,\; \exists N(\varepsilon) \in \mathbb{N}$ tal que $\forall x \in A,\; n > N \implies |f_n(x) - f(x)| < \varepsilon$.
> - **Para series funcionales:** $\sum_{n=1}^{\infty} f_n(x)$ converge puntual o uniformemente a $F(x)$ en $A$ si sus sumas parciales $\{S_n(x)\}$ lo hacen hacia $F(x)$ en $A$.

La diferencia lógica es solo el orden de los símbolos de alcance (cuantificadores $\forall x$ y $\exists N$). Si un $N$ sirve para todo $x$, también sirve para cada $x$ fijado. Por eso **la convergencia uniforme implica siempre la puntual**, aunque el recíproco es falso.

![[assets/convergencia-puntual-y-uniforme-de-funciones-tubo-y-xn.svg]]

### Tres criterios para detectar convergencia uniforme

Medir el peor error vertical en todo $A$ convierte un problema de curvas en un límite numérico. Llamamos **supremo** ($\sup$) al techo más bajo posible que no queda por debajo de ningún valor (la menor cota superior). Esa medida global de tamaño entre dos funciones se llama **norma del supremo**.

Además, retomamos de [[series-numericas-y-criterios-de-convergencia]] dos ideas clave. Una serie $\sum f_n(x)$ tiene **convergencia absoluta** en $A$ si sigue convergiendo al volver positivos todos sus términos ($\sum |f_n(x)|$). Por otro lado, el criterio de **Cauchy** (de [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]]) detecta convergencia comprobando que los términos quedan cerca entre sí sin conocer el límite.

> [!important] Norma del supremo, criterio de Cauchy y criterio $M$ de Weierstrass
> 1. **Norma del supremo:** define $\sigma_n = \sup_{x \in A} |f_n(x) - f(x)|$ (o $\sigma_n = \sup_{x \in A} |S_n(x) - F(x)|$ para series). La convergencia es uniforme en $A$ **si y solo si** $\lim_{n \to \infty} \sigma_n = 0$.
> 2. **Criterio de Cauchy uniforme:** $\{f_n\}$ converge uniformemente en $A$ si y solo si:
>    - $\forall \varepsilon > 0,\; \exists N \in \mathbb{N}$ tal que $\forall x \in A,\; \forall n, m > N,\; |f_n(x) - f_m(x)| < \varepsilon$.
>    - Para series, cualquier bloque de la cola (términos tras el índice $n$) cumple $|f_{n+1}(x) + \dots + f_{n+p}(x)| < \varepsilon$ para todo $x \in A$, $n > N$ y entero $p \ge 1$.
> 3. **Criterio $M$ de Weierstrass (series):** toma una sucesión numérica no negativa $\{M_n\}$ tal que $|f_n(x)| \le M_n$ para todo $x \in A$ y todo $n$. Si la serie numérica $\sum_{n=1}^{\infty} M_n$ converge, entonces $\sum_{n=1}^{\infty} f_n(x)$ converge **absoluta y uniformemente** en $A$.

La prueba de Weierstrass aplica Cauchy en dos pasos. Usando la **desigualdad triangular** ($|a + b| \le |a| + |b|$) y la cota $|f_k(x)| \le M_k$:

$$
\left|\sum_{k=n+1}^{n+p} f_k(x)\right| \le \sum_{k=n+1}^{n+p} |f_k(x)| \le \sum_{k=n+1}^{n+p} M_k
$$

Como $\sum M_n$ converge, su cola derecha (cualquier bloque posterior a $n$) baja de cualquier $\varepsilon > 0$ desde un umbral $N$ independiente de $x$. Eso prueba la convergencia uniforme de $\sum f_n$ y de $\sum |f_n|$. Para sucesiones vale un criterio análogo: si $|f_n(x) - f(x)| \le M_n$ en $A$ con $M_n \to 0$, entonces $f_n \to f$ uniformemente.

### Traspaso de continuidad, integración y derivación

La convergencia uniforme en un tramo finito cerrado $I = [a, b]$ permite **intercambiar límites con operaciones del cálculo** (incluidos sus extremos $a$ y $b$). Recordamos de [[derivabilidad-recta-tangente-y-reglas]] que una función es **derivable** cuando tiene pendiente instantánea definida ($f_n'$).

> [!important] Teoremas de paso al límite (en $I = [a, b]$)
> 1. **Continuidad:** si cada $f_n$ es continua en $I$ y $f_n \to f$ uniformemente en $I$, entonces $f$ es continua en $I$. (Lectura lógica inversa o *contrarrecíproco*: si las $f_n$ son continuas y $f$ tiene un salto, la convergencia **no es uniforme**.)
> 2. **Integración término a término:** sea cada $f_n$ integrable en $[a, b]$ (en el sentido de Riemann, área aproximada por rectángulos finos). Si $f_n \to f$ uniformemente en $[a, b]$, entonces $f$ es integrable y para todo $x \in [a, b]$:
>    - $\lim_{n \to \infty} \int_a^x f_n(s)\,ds = \int_a^x f(s)\,ds$ (la convergencia de estas integrales también es uniforme en $[a, b]$).
> 3. **Derivación término a término:** supone tres hipótesis en $[a, b]$:
>    - Cada $f_n$ es derivable.
>    - $\{f_n(x_0)\}$ converge en al menos un punto $x_0 \in [a, b]$ (o $f_n \to f$ puntualmente).
>    - Las derivadas $\{f_n'\}$ convergen **uniformemente** en $[a, b]$ a una función $g$.
>    - Entonces $f_n \to f$ uniformemente, $f$ es derivable y $f'(x) = g(x)$ en todo $[a, b]$.

En forma de series, aplicando las mismas hipótesis a las sumas parciales (y sustituyendo $f_n'$ por $\sum f_n'$), obtenemos:

$$
\int_a^x \left(\sum_{n=1}^{\infty} f_n(s)\right) ds = \sum_{n=1}^{\infty} \int_a^x f_n(s)\,ds, \qquad \frac{d}{dx}\left(\sum_{n=1}^{\infty} f_n(x)\right) = \sum_{n=1}^{\infty} f_n'(x)
$$

Para intuir por qué **continuidad** se conserva, aplica la desigualdad triangular en un punto $x_0 \in I$. Se cumple $|f(x) - f(x_0)| \le |f(x) - f_n(x)| + |f_n(x) - f_n(x_0)| + |f_n(x_0) - f(x_0)|$. Con $n$ grande, el primer y tercer término bajan de $\varepsilon/3$ para todo $x$ a la vez. Después, la continuidad de esa $f_n$ fija hace menor que $\varepsilon/3$ el término central cerca de $x_0$.

La derivación exige más cuidado: no basta que $f_n \to f$ uniformemente, sino que **las derivadas $f_n'$ converjan uniformemente**. Si cada $f_n'$ es continua, su límite uniforme $g$ resulta continuo. Entonces el teorema sale del teorema fundamental del cálculo (que conecta integrales con derivadas) aplicado a $\int_{x_0}^x f_n'(s)\,ds = f_n(x) - f_n(x_0)$.

**Ejemplos resueltos (criterio del supremo, Weierstrass y fallo de intercambio):**

1. *Estudia $f_n(x) = x^n$ en $[0, 1]$ y en $[0, c]$ con $0 < c < 1$:* en $[0, 1]$, el límite puntual vale $f(x) = 0$ si $0 \le x < 1$ y $f(1) = 1$. Cada $f_n$ es continua y $f$ salta en $x = 1$. Por tanto, la convergencia **no es uniforme** en $[0, 1]$ (y $\sigma_n = \sup_{x \in [0, 1)} x^n = 1 \not\to 0$, donde $[0, 1)$ excluye el $1$ y $\not\to$ significa *no tiende a*). En $[0, c]$ con $c < 1$, la curva alcanza su máximo en $c$: $\sigma_n = c^n \to 0$. Allí **sí converge uniformemente** a $0$.

2. *Estudia la serie $\sum_{n=1}^{\infty} \frac{\cos(nx)}{n^{3/2}}$ en todo $\mathbb{R}$:* como $|\cos(nx)| \le 1$ para todo $x \in \mathbb{R}$, cada término cumple:

$$
\left|\frac{\cos(nx)}{n^{3/2}}\right| \le \frac{1}{n^{3/2}} = M_n
$$

La serie numérica $\sum_{n=1}^{\infty} \frac{1}{n^{3/2}}$ es una serie-$p$ (sumas $\sum 1/n^p$, convergentes si $p > 1$) con $p = 3/2 > 1$. Por el criterio $M$ de Weierstrass, la serie converge **absoluta y uniformemente** en todo $\mathbb{R}$. Como cada término es continuo, su suma es continua en todo $\mathbb{R}$.

3. *Por qué la convergencia puntual rompe integrales y derivadas:* toma $j_n(x) = n^2(1 - x)x^n$ en $[0, 1]$. En $x = 0$ o $x = 1$ vale $0$. Si $0 < x < 1$, multiplicar $x$ por sí mismo $n$ veces encoge $x^n$ más rápido de lo que crece $n^2$, así que $j_n(x) \to 0$ puntualmente. Sin embargo, su integral no tiende a cero:

$$
\int_0^1 n^2(1 - x)x^n\,dx = n^2 \left(\frac{1}{n + 1} - \frac{1}{n + 2}\right) = \frac{n^2}{(n + 1)(n + 2)} \to 1 \neq 0 = \int_0^1 0\,dx
$$

Con $f_n(x) = \frac{\sin(nx)}{n}$ falla la derivada. Converge uniformemente a $0$ en todo $\mathbb{R}$ ($\sigma_n = 1/n \to 0$). Sin embargo, $f_n'(x) = \cos(nx)$ vale siempre $1$ en $x = 0$ y oscila entre $-1$ y $1$ en $x = \pi$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con convergencia uniforme
> - **Confundir convergencia uniforme con absoluta:** son nociones distintas. La serie constante $\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$ converge uniformemente sin ser absoluta. En cambio, la serie geométrica $\sum_{n=0}^{\infty} x^n = \frac{1}{1-x}$ en el abierto $(-1, 1)$ converge absolutamente en cada punto, pero **no** uniformemente (porque $\sup_{x \in (-1, 1)} |S_n(x) - \frac{1}{1-x}| = +\infty$).
> - **Derivar término a término solo porque la serie converge uniformemente:** la cercanía vertical no controla las pendientes. Debes comprobar siempre la convergencia uniforme de las **derivadas**.
> - **Creer que $f_n$ continua y $f$ continua implican uniformidad:** el contrarrecíproco solo descarta uniformidad si $f$ es discontinua. La sucesión $h_n(x) = n(1 - x)x^n$ en $[0, 1]$ tiende puntualmente a $0$ (continua). Sin embargo, su pico en $x_n = \frac{n}{n+1}$ alcanza altura $\left(\frac{n}{n+1}\right)^{n+1} \to e^{-1} \approx 0{,}368$ (con $e \approx 2{,}718$, base del logaritmo natural).
> - **Usar Weierstrass como condición necesaria:** si $\sum M_n$ diverge, el criterio no decide. Una serie puede converger uniformemente sin cota absoluta convergente, como las series tipo Leibniz (signos alternados cuyos tamaños decrecen hacia cero).

En intervalos infinitos, la convergencia uniforme tampoco permite siempre intercambiar el límite con la integral. Toma $k_n(x) = \frac{1}{n}$ si $0 \le x \le n$ y $0$ fuera. Converge uniformemente a $0$ en todo $\mathbb{R}$ ($\sigma_n = 1/n \to 0$), pero $\int_0^{+\infty} k_n(x)\,dx = 1$ para todo $n$.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** presenta los cuantificadores, la norma del supremo ($\sigma_n$ en diapositivas o $M_n$ en apuntes complementarios) y Weierstrass (cotas $M_n$ o $K_n$). Las diapositivas piden continuidad del límite de las derivadas al derivar término a término. Rigurosamente basta la convergencia uniforme de $\{f_n'\}$; si cada $f_n'$ es continua, la continuidad del límite llega gratis.
- **Señales y Sistemas (SSIT):** el **fenómeno de Gibbs** (rebotes fijos cerca de un salto al sumar senoidales) en [[autofunciones-sli-y-series-de-fourier]] refleja la **falta de convergencia uniforme** en discontinuidades. Las señales de energía finita usan también la media cuadrática (norma $L^2$: área del cuadrado del error). Esta norma tolera picos estrechos sin energía.
- **Análisis Numérico y Telecomunicaciones:** la convergencia uniforme minimiza el **error de peor caso** (norma infinito o *norma de Chebyshev*). Así se diseñan filtros digitales que reparten por igual las pequeñas ondulaciones de error en las frecuencias útiles.

## Conceptos Relacionados

- [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] — Aporta el criterio de Cauchy y la completitud de $\mathbb{R}$ (toda sucesión de Cauchy converge en $\mathbb{R}$), base de la convergencia uniforme.
- [[series-numericas-y-criterios-de-convergencia]] — Provee las series numéricas mayorantes $\sum M_n$ usadas por el criterio $M$ de Weierstrass y la noción de sumas parciales.
- [[continuidad-y-teoremas-sobre-intervalos]] — Define la continuidad puntual y global que se preserva bajo límites uniformes y permite descartar uniformidad ante saltos.
- [[derivabilidad-recta-tangente-y-reglas]] — Introduce la derivada y los picos locales; justifica por qué derivar término a término exige convergencia uniforme en las pendientes.
- [[series-de-potencias-y-analiticidad]] — Aplica el criterio de Weierstrass a polinomios infinitos para demostrar convergencia uniforme en intervalos cerrados y acotados, derivación e integración término a término.
- [[integral-de-riemann-y-aplicaciones]] — Define la integral de Riemann cuyo intercambio con el límite de una sucesión o serie de funciones queda garantizado por la convergencia uniforme.
- [[autofunciones-sli-y-series-de-fourier]] — Ilustra el contraste entre convergencia puntual, en media cuadrática y uniforme mediante las oscilaciones de Gibbs en señales con saltos.
- [[map-calculo]] — Abre el quinto bloque de Cálculo (Sucesiones Funcionales y Series de Potencias), conectando límites continuos con funciones analíticas.

---
area: matematicas
subarea: sucesiones-y-series
secondary_areas:
  - senales-y-sistemas
sources:
  - calculo
status: seed
aliases:
  - series de potencias
  - radio de convergencia
  - teorema de Cauchy-Hadamard
  - serie de Taylor
  - serie de MacLaurin
  - funciones analíticas
  - clase C omega
  - teorema de Abel
prerequisites:
  - "[[convergencia-puntual-y-uniforme-de-funciones]]"
  - "[[polinomio-de-taylor-e-infinitesimos]]"
  - "[[sucesiones-numericas-cauchy-y-bolzano-weierstrass]]"
  - "[[series-numericas-y-criterios-de-convergencia]]"
updated: 2026-12-25
---

# Series de Potencias y Analiticidad

Esta nota une las aproximaciones polinómicas finitas de [[polinomio-de-taylor-e-infinitesimos]] con la convergencia global de [[convergencia-puntual-y-uniforme-de-funciones]]. Una **serie de potencias** extiende un polinomio a infinitos términos de grado creciente. Cuando converge en un intervalo, admite derivadas (pendientes) de todos los órdenes y permite derivar e integrar (calcular áreas) término a término. El **teorema de Cauchy-Hadamard** fija el tamaño exacto de ese intervalo mediante el **radio de convergencia**. Finalmente, las **funciones analíticas** distinguen qué curvas infinitamente derivables coinciden realmente con su serie de Taylor (la versión infinita del polinomio de Taylor).

## Intuición e Invariante

Una serie de potencias suma infinitos bloques de potencias (**monomios**) multiplicados por números fijos (**coeficientes**) alrededor de un punto central. Su dominio de convergencia nunca es caótico: siempre forma un intervalo simétrico respecto al centro, salvo quizá sus dos bordes. Dentro de ese intervalo, la serie es infinitamente suave y hereda casi todas las comodidades de los polinomios.

Recuerda de [[polinomio-de-taylor-e-infinitesimos]] que un polinomio de Taylor copia la altura y las primeras derivadas de una función en un punto. De [[convergencia-puntual-y-uniforme-de-funciones]], recuerda que la convergencia uniforme (error máximo controlado a la vez en todo un tramo) permite derivar e integrar término a término. De [[series-numericas-y-criterios-de-convergencia]], recuerda la serie geométrica: si el tamaño de la razón es menor que uno ($|r| < 1$), entonces $1 + r + r^2 + \dots = \frac{1}{1 - r}$.

Piensa en la fracción $\frac{1}{1 - x}$. Al sumar $1 + x + x^2 + x^3 + \dots$, la fórmula funciona muy bien cerca de cero, por ejemplo en $x = 0{,}5$ ($1 + 0{,}5 + 0{,}25 + \dots = 2$). Al llegar a uno o superarlo, los términos dejan de encoger y la suma explota. Ese umbral de distancia respecto al centro es el radio de convergencia.

El invariante central es una **regla de todo o nada simétrica** gobernada por comparación geométrica. Si una serie de potencias converge a cierta distancia del centro, ocurre algo muy fuerte. Converge incluso tomando todos sus términos en positivo y mantiene su error máximo controlado a la vez en cualquier tramo cerrado interior.

## Formalismo Canónico

Sea $\mathbb{R}$ el conjunto de los números reales y $\infty$ el infinito. Definimos una **serie de potencias centrada en $x_0 \in \mathbb{R}$** como:

$$
\sum_{n=0}^{\infty} c_n (x - x_0)^n = c_0 + c_1(x - x_0) + c_2(x - x_0)^2 + \dots
$$

Los números reales $c_n$ son los **coeficientes** y tomamos el convenio $(x - x_0)^0 = 1$ incluso en $x = x_0$. Con el cambio $y = x - x_0$, toda serie de potencias se traslada al origen $y_0 = 0$. Usamos $\limsup$ (**límite superior**, mayor valor al que tienden infinitos términos al crecer $n$), $\forall$ (*para todo*), $\exists$ (*existe*), $\in$ (*pertenece a*) e $\implies$ (*implica*). También llamamos **convergencia absoluta** a que la serie siga convergiendo al sumar solo los tamaños positivos $|c_n(x - x_0)^n|$.

> [!important] Teorema de Cauchy-Hadamard y radio de convergencia
> Dada $\sum_{n=0}^{\infty} c_n (x - x_0)^n$, define el número extendido (valor $\ge 0$ que admite $+\infty$) $\ell = \limsup_{n \to \infty} \sqrt[n]{|c_n|} \in [0, +\infty]$. Fija su recíproco $R = \frac{1}{\ell}$ (con $R = +\infty$ si $\ell = 0$, y $R = 0$ si $\ell = +\infty$). A $R$ se le llama **radio de convergencia** y cumple:
> 1. Si $|x - x_0| < R$, la serie **converge absolutamente**.
> 2. Si $|x - x_0| > R$, la serie **diverge**.
> 3. Si $R = 0$, solo converge en $x = x_0$ (vale $c_0$). Si $R \in (0, +\infty)$, los extremos $x_0 \pm R$ se estudian por separado.

La prueba compara la serie con una serie geométrica. Si $|x - x_0| < R$, vale $\ell |x - x_0| < 1$. Elige un número $q$ con $\ell |x - x_0| < q < 1$. Desde cierto índice se cumple $\sqrt[n]{|c_n|}|x - x_0| \le q$ (porque los términos no pueden superar indefinidamente a $\ell$). Elevando a $n$ resulta $|c_n(x - x_0)^n| \le q^n$, cuya suma geométrica converge.

Si $R > 0$, toma cualquier $a \in (0, R)$. En el tramo cerrado $[x_0 - a, x_0 + a]$ vale $|c_n(x - x_0)^n| \le |c_n|a^n$. Por el criterio $M$ de Weierstrass (cota numérica convergente $M_n = |c_n|a^n$), **la convergencia es uniforme en todo intervalo compacto** (cerrado y acotado) dentro de $(x_0 - R, x_0 + R)$.

Cuando $R$ es finito y positivo, $(x_0 - R, x_0 + R)$ se llama **intervalo de convergencia**. Al añadir o no los extremos $x_0 \pm R$ según converjan, obtenemos el **campo de convergencia**.

> [!tip] Reglas prácticas para $R$ y convergencia hasta los extremos (Abel)
> - **Límite de la raíz:** si existe $\ell = \lim_{n \to \infty} \sqrt[n]{|c_n|}$ (finito o $+\infty$), entonces $R = 1/\ell$.
> - **Límite del cociente:** si $c_n \neq 0$ desde algún índice y existe $\ell = \lim_{n \to \infty} \left|\frac{c_{n+1}}{c_n}\right|$, también vale $R = 1/\ell$. Se apoya en el criterio cociente-raíz de [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] (si la razón entre consecutivos converge, la raíz $n$-ésima converge igual).
> - **Teorema de Abel:** si la serie tiene $R > 0$ finito y converge en $x_0 + R$, entonces converge **uniformemente** en $[x_0, x_0 + R]$ (y su suma es continua allí). De forma simétrica, si converge en $x_0 - R$, lo hace uniformemente en $[x_0 - R, x_0]$.

![[assets/series-de-potencias-y-analiticidad-radio-y-no-analitica.svg]]

### Regularidad, aritmética y unicidad

La convergencia uniforme en cada compacto interior permite derivar e integrar la serie igual que un polinomio. Denotamos por $k!$ el **factorial** ($1 \cdot 2 \cdots k$, con $0! = 1$) y por $S^{(k)}$ la derivada $k$-ésima de $S$.

> [!important] Derivación, integración término a término y unicidad
> Sea $S(x) = \sum_{n=0}^{\infty} c_n (x - x_0)^n$ con radio $R > 0$. Entonces:
> 1. **Mismo radio:** las series derivadas $\sum_{n=1}^{\infty} n c_n (x - x_0)^{n-1}$ e integradas $\sum_{n=0}^{\infty} \frac{c_n}{n + 1} (x - x_0)^{n+1}$ conservan el **mismo radio $R$**.
> 2. **Suavidad infinita ($C^\infty$):** $S(x)$ es continua, integrable y derivable infinitas veces en $(x_0 - R, x_0 + R)$. Sus derivadas e integrales coinciden término a término con las series anteriores.
> 3. **Unicidad:** sean $\sum c_n (x - x_0)^n$ y $\sum b_n (x - x_0)^n$ dos series convergentes en un entorno abierto $(x_0 - \delta, x_0 + \delta)$ (intervalo abierto de radio $\delta > 0$). Si sus sumas coinciden allí, entonces $c_n = b_n$ para todo $n$.

La constante de integración de la serie primitiva se fija evaluando en $x = x_0$, porque todas las potencias $(x - x_0)^{n+1}$ valen cero allí. La igualdad del radio al derivar sale de Cauchy-Hadamard porque $\lim_{n \to \infty} \sqrt[n]{n} = 1$. Así vale $\limsup \sqrt[n]{n|c_n|} = \limsup \sqrt[n]{|c_n|}$ (y $\sqrt[n]{n + 1} \to 1$ al integrar). Para probar la unicidad, derivamos $k$ veces y evaluamos en $x = x_0$:

$$
S^{(k)}(x_0) = k!\, c_k \implies c_k = \frac{S^{(k)}(x_0)}{k!}
$$

Esto demuestra que **toda serie de potencias con $R > 0$ es la serie de Taylor de su propia función suma**.

Para operar dos series $\sum_{n=0}^{\infty} c_n(x - x_0)^n$ (radio $R_c$) y $\sum_{n=0}^{\infty} b_n(x - x_0)^n$ (radio $R_b$):
- **Suma:** $\sum_{n=0}^{\infty} (c_n + b_n)(x - x_0)^n$, con radio $R \ge \min\{R_c, R_b\}$ (igualdad exacta si $R_c \neq R_b$).
- **Producto de Cauchy:** agrupa todos los pares cuyos exponentes suman $n$, como al multiplicar polinomios. Da $\sum_{n=0}^{\infty} \left(\sum_{k=0}^{n} c_k b_{n-k}\right)(x - x_0)^n$, con radio $R \ge \min\{R_c, R_b\}$.

### Series de Taylor y funciones analíticas ($C^\omega$)

Sea $f$ de clase $C^\infty$ (con derivadas continuas de todos los órdenes) cerca de $x_0$. Su **serie de Taylor** centrada en $x_0$ es $\sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!}(x - x_0)^n$. Si $x_0 = 0$, se llama **serie de MacLaurin**. Llamamos $T_n(x)$ a su suma parcial hasta grado $n$ (**polinomio de Taylor**) y $R_n(x) = f(x) - T_n(x)$ al **resto** (error cometido).

> [!important] Convergencia de Taylor y función analítica
> - **Condición exacta:** la serie de Taylor converge a $f(x)$ en $(x_0 - R, x_0 + R)$ si y solo si $R_n(x) \to 0$ cuando $n \to \infty$.
> - **Criterio por cota uniforme (Lagrange):** recuerda de [[polinomio-de-taylor-e-infinitesimos]] que el resto de Lagrange acota $R_n(x)$ usando la derivada $(n+1)$-ésima. Toma un tramo cerrado $[x_0 - a, x_0 + a]$ (con $0 < a < R$, o cualquier $a > 0$ si $R = +\infty$). Si existe $K > 0$ tal que $|f^{(n)}(x)| \le K$ para todo $n$ y todo $x$ en ese tramo, entonces $|R_n(x)| \le \frac{K a^{n+1}}{(n+1)!} \to 0$. Así la serie converge a $f(x)$ en $[x_0 - a, x_0 + a]$.
> - **Función analítica ($f \in C^\omega(I)$):** es **analítica** en un intervalo $I$ si iguala a su serie de Taylor alrededor de cada punto $x_0 \in I$. La coincidencia debe darse en un entorno abierto de radio positivo. Suma, producto y composición preservan la analiticidad. El cociente también, donde el denominador no se anule.

La clase $C^\omega$ es estrictamente menor que $C^\infty$. El contraejemplo clásico es:

$$
f(x) = \begin{cases} e^{-1/x^2}, & x \neq 0 \\ 0, & x = 0 \end{cases}
$$

Por **inducción** (razonamiento paso a paso de $n$ a $n+1$) y **L'Hôpital** (comparar derivadas de numerador y denominador), $f$ es de clase $C^\infty(\mathbb{R})$. Además, **todas sus derivadas se anulan en el origen**: $f^{(n)}(0) = 0$ para todo $n \ge 0$. Su serie de MacLaurin es la serie nula $0 + 0x + 0x^2 + \dots$ ($R = +\infty$). Sin embargo, solo coincide con $f(x)$ en $x = 0$, así que **$f$ no es analítica en el origen**.

La tabla resume las series de MacLaurin elementales (con $\sinh, \cosh$ como funciones hiperbólicas y $\binom{\alpha}{n} = \frac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}$ como coeficiente binomial generalizado):

| Función | Serie de MacLaurin ($x_0 = 0$) | Campo exacto de convergencia |
| :--- | :--- | :--- |
| $e^x$ | $\sum_{n=0}^{\infty} \frac{x^n}{n!}$ | $(-\infty, +\infty)$ ($R = +\infty$) |
| $\sin x$ | $\sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{(2n + 1)!}$ | $(-\infty, +\infty)$ ($R = +\infty$) |
| $\cos x$ | $\sum_{n=0}^{\infty} (-1)^n \frac{x^{2n}}{(2n)!}$ | $(-\infty, +\infty)$ ($R = +\infty$) |
| $\sinh x$ y $\cosh x$ | $\sum_{n=0}^{\infty} \frac{x^{2n+1}}{(2n + 1)!}$ y $\sum_{n=0}^{\infty} \frac{x^{2n}}{(2n)!}$ | $(-\infty, +\infty)$ ($R = +\infty$) |
| $\frac{1}{1 - x}$ | $\sum_{n=0}^{\infty} x^n$ | $(-1, 1)$ ($R = 1$) |
| $\ln(1 + x)$ | $\sum_{n=1}^{\infty} (-1)^{n+1} \frac{x^n}{n}$ | $(-1, 1]$ ($R = 1$, en $x=1$ da $\ln 2$) |
| $\arctan x$ | $\sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{2n + 1}$ | $[-1, 1]$ ($R = 1$, en $x=1$ da $\frac{\pi}{4}$) |
| $(1 + x)^\alpha$ ($\alpha \in \mathbb{R}$) | $\sum_{n=0}^{\infty} \binom{\alpha}{n} x^n$ | Todo $\mathbb{R}$ si $\alpha \in \{0, 1, 2, \dots\}$; $(-1, 1)$ si no (extremos según $\alpha$) |

**Ejemplos resueltos (Cauchy-Hadamard con $\limsup$ e integración de geométricas):**

1. *Halla el campo de convergencia de $\sum_{n=1}^{\infty} \frac{-4}{n^3}[1 + 2(-1)^n](x + 2)^n$:* el centro es $x_0 = -2$ y $c_n = \frac{-4}{n^3}[1 + 2(-1)^n]$. Aquí $|c_n|$ vale $12/n^3$ si $n$ es par y $4/n^3$ si $n$ es impar. El cociente $|c_{n+1}/c_n|$ alterna entre valores cercanos a $1/3$ y $3$, así que **no tiene límite**. Usando Cauchy-Hadamard:

$$
\ell = \limsup_{n \to \infty} \sqrt[n]{|c_n|} = \lim_{n \to \infty} \frac{\sqrt[n]{4 \text{ o } 12}}{(\sqrt[n]{n})^3} = \frac{1}{1^3} = 1 \implies R = 1
$$

La serie converge absolutamente en $(-3, -1)$. En $x = -3$ y $x = -1$, se cumple $|c_n(\pm 1)^n| = |c_n| \le \frac{12}{n^3}$. Como $\sum \frac{1}{n^3}$ es una serie-$p$ con $p = 3 > 1$, converge también en ambos extremos. El campo exacto es $[-3, -1]$.

2. *Deduce la serie de $\arctan x$ y la suma $\sum_{n=0}^{\infty} \frac{(-1)^n}{2n + 1}$:* para $|x| < 1$, sustituimos $-x^2$ en la serie geométrica:

$$
\frac{1}{1 + x^2} = \frac{1}{1 - (-x^2)} = \sum_{n=0}^{\infty} (-1)^n x^{2n}
$$

Integrando término a término desde $0$ hasta $x$ (con $\arctan 0 = 0$) se conserva el radio $R = 1$:

$$
\arctan x = \sum_{n=0}^{\infty} (-1)^n \frac{x^{2n+1}}{2n + 1} \qquad \text{para } |x| < 1
$$

En $x = 1$, $\sum \frac{(-1)^n}{2n+1}$ converge por Leibniz (signos alternados con tamaños que decrecen hacia $0$). Por el teorema de Abel, la suma converge uniformemente en $[0, 1]$ y es continua allí. Luego $\sum_{n=0}^{\infty} \frac{(-1)^n}{2n+1} = \arctan(1) = \frac{\pi}{4}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con series de potencias y analiticidad
> - **Olvidar el $\limsup$ en Cauchy-Hadamard:** el cociente $|c_{n+1}/c_n|$ falla si los coeficientes oscilan o faltan potencias (como $\sum x^{2k}/2^k$). Si faltan potencias, aplica la raíz $n$-ésima a $|c_n x^n| < 1$ o sustituye $u = x^2$.
> - **Asumir que derivar o integrar conserva los extremos:** el radio $R$ no cambia, pero el borde $x_0 \pm R$ sí puede variar. Por ejemplo, $\frac{1}{1+x} = \sum (-1)^n x^n$ diverge en $x = 1$. Sin embargo, su integral $\ln(1+x)$ converge allí a $\ln 2$.
> - **Igualar el radio de una suma o producto a $\min\{R_c, R_b\}$:** la cota segura es $R \ge \min\{R_c, R_b\}$. Si $R_c = R_b$, las cancelaciones amplían el radio. Sumar $\frac{1}{1-x}$ y $1 - \frac{1}{1-x}$ (ambas $R = 1$) da $1$, con radio $+\infty$.
> - **Creer que toda serie de Taylor convergente iguala a $f$:** en $f(x) = e^{-1/x^2}$ ($f(0) = 0$), la serie de MacLaurin converge a $0$ en todo $\mathbb{R}$. Solo acierta en $x = 0$; para igualar a $f$, el resto $R_n(x)$ debe tender a cero.

Los tres extremos posibles del radio se ilustran así: $\sum \frac{x^n}{n!}$ tiene $R = +\infty$, $\sum x^n$ tiene $R = 1$ y $\sum n! x^n$ tiene $R = 0$.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** las diapositivas usan $c_n$ y $r$ (radio), y los apuntes complementarios usan $a_n$ y $R$. Aquí fijamos $c_n$ y $R$ para evitar colisión con la razón geométrica $r$ y el término $a_n$. Algunas diapositivas resumen la aritmética con $r = \min\{r_c, r_b\}$. En rigor es solo una cota inferior ($R \ge \min\{R_c, R_b\}$) cuando $R_c = R_b$.
- **Señales y Sistemas (SSIT):** la [[transformada-z-bilateral-y-roc]] extiende las series de potencias al plano complejo ([[numeros-complejos-euler-y-raices]]) usando exponentes positivos y negativos (**series de Laurent**). El radio real se vuelve un anillo circular llamado *Región de Convergencia* (ROC, del inglés *Region of Convergence*).
- **Física y Circuitos:** los modelos de diodos, sensores y resonadores sustituyen funciones no lineales por series de Taylor truncadas. El radio de convergencia acota explícitamente dónde esa aproximación polinómica sigue siendo válida.

## Conceptos Relacionados

- [[convergencia-puntual-y-uniforme-de-funciones]] — Aporta el criterio $M$ de Weierstrass y el paso al límite término a término. Justifica así la suavidad $C^\infty$ de toda serie de potencias.
- [[polinomio-de-taylor-e-infinitesimos]] — Construye las aproximaciones polinómicas finitas y el resto de Lagrange cuyo paso al límite define la serie de Taylor y las funciones analíticas.
- [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] — Define el límite superior ($\limsup$) y el criterio cociente-raíz empleados en la fórmula de Cauchy-Hadamard.
- [[series-numericas-y-criterios-de-convergencia]] — Permite analizar el comportamiento de la serie en los extremos $x_0 \pm R$ y aporta la serie geométrica base.
- [[numeros-complejos-euler-y-raices]] — Aporta el plano complejo donde el intervalo real de convergencia se generaliza a un disco o corona circular.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Usa la integración término a término de series de potencias para evaluar primitivas sin forma elemental cerrada (como $e^{-x^2}$ o $\frac{\sin x}{x}$).
- [[transformada-z-bilateral-y-roc]] — Generaliza el radio de convergencia a coronas circulares del plano complejo mediante series bilaterales en potencias de $z^{-1}$.
- [[map-calculo]] — Completa el quinto bloque de Cálculo (Sucesiones Funcionales y Series de Potencias), unificando límites funcionales, Cauchy-Hadamard y analiticidad.

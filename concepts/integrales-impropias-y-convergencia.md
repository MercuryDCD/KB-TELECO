---
area: matematicas
subarea: calculo-diferencial-e-integral
secondary_areas:
  - senales-y-sistemas
sources:
  - calculo
status: seed
aliases:
  - integrales impropias
  - integral impropia de primera especie
  - integral impropia de segunda especie
  - integrales tipo p
  - convergencia absoluta de integrales
  - criterio integral de convergencia
  - valor principal de Cauchy
prerequisites:
  - "[[integral-de-riemann-y-aplicaciones]]"
  - "[[teorema-fundamental-y-tecnicas-de-integracion]]"
  - "[[limites-de-funciones-y-entornos]]"
  - "[[series-numericas-y-criterios-de-convergencia]]"
updated: 2026-12-25
---

# Integrales Impropias y Convergencia

Esta nota extiende [[integral-de-riemann-y-aplicaciones]] más allá de los intervalos cerrados y acotados. En física y telecomunicaciones debemos integrar señales a lo largo de todo el tiempo (de $-\infty$ a $+\infty$). También aparecen curvas que se disparan hacia infinito junto a un punto problemático (**punto singular**). Las **integrales impropias** resuelven ambos límites uniendo la integral de Riemann con [[limites-de-funciones-y-entornos]]. Sus criterios de comparación fundamentan el **criterio integral** de [[series-numericas-y-criterios-de-convergencia]]. También sustentan la energía total en [[energia-potencia-y-parametros-de-senal]] y las transformadas que pasan señales al dominio de la frecuencia en [[transformada-de-fourier-continua-y-propiedades]] y [[transformada-de-laplace-bilateral-y-roc]].

## Intuición e Invariante

Una integral impropia mide el área cuando la base llega hasta el infinito. También la mide cuando la altura de la curva se dispara a infinito cerca de un punto. En vez de abarcar todo el dominio de golpe, integramos sobre un tramo finito seguro. Luego observamos si el área se estabiliza al empujar el borde hacia el extremo problemático. Si ese límite existe y es finito, la integral **converge**; si crece sin tope u oscila, **diverge**.

Recuerda de [[integral-de-riemann-y-aplicaciones]] que la integral ordinaria exige funciones acotadas sobre tramos cerrados y finitos. De [[teorema-fundamental-y-tecnicas-de-integracion]], recuerda que la regla de Barrow evalúa cada tramo seguro restando en los extremos una función cuya derivada sea la curva (**primitiva**). De [[limites-de-funciones-y-entornos]], recuerda que un límite puede estabilizarse en un número finito, dispararse a infinito o oscilar sin existir.

Imagina pintar dos rampas infinitas que se pegan al suelo hacia la derecha. Bajo la curva que cae como el inverso del cuadrado de la distancia, el área siempre queda por debajo de uno. Aunque la rampa nunca acabe, te basta un bote finito de pintura. En cambio, bajo la curva que cae como el inverso simple de la distancia, el área crece como un logaritmo y gasta pintura infinita.

El invariante central es una **carrera entre ancho y altura marcada por el umbral del inverso simple**. Hacia el infinito, la curva debe caer más rápido que el inverso de la distancia para encerrar área finita. Junto a un punto donde se dispara a infinito, debe crecer más despacio que el inverso de la distancia.

## Formalismo Canónico

Sea $\mathbb{R}$ el conjunto de los números reales, $\infty$ el infinito, $\in$ (*pertenece a*), $\forall$ (*para todo*) e $\implies$ (*implica*). Una función $f$ es **localmente integrable** en un intervalo si es integrable de Riemann en todo subintervalo cerrado y acotado interior. Llamamos **polo** (o punto singular) a un punto donde la función no está acotada. Usamos los superíndices $+$ y $-$ (como $a^+$, $b^-$ o $0^+$) para acercarnos por la derecha o por la izquierda.

> [!important] Clasificación de integrales impropias (primera y segunda especie)
> 1. **Primera especie (intervalo no acotado):** si $f$ es localmente integrable en $[a, +\infty)$ o $(-\infty, b]$, su integral impropia es el límite al alejar el extremo. En toda la recta $(-\infty, +\infty)$, elegimos cualquier corte $x_0 \in \mathbb{R}$. La integral converge si y solo si **ambos** límites existen y son finitos por separado (sin depender de $x_0$).
> 2. **Segunda especie (integrando no acotado):** supón que $f$ tiene un polo en $a^+$ y es integrable en $[a + \varepsilon, b]$ para todo margen positivo $\varepsilon \in (0, b - a)$. Su integral es el límite cuando $\varepsilon \to 0^+$ (y análogamente si el polo está en $b^-$). Si el polo $c \in (a, b)$ es interior, partimos en $[a, c)$ y $(c, b]$ y ambos tramos deben converger por separado.
> 3. **Integrales mixtas:** cuando hay varios puntos problemáticos (como $0^+$ y $+\infty$), troceamos el dominio en puntos regulares intermedios para aislar cada problema. La integral total converge si y solo si convergen **todas** las piezas.

$$
\int_a^{+\infty} f(x)\,dx = \lim_{b \to +\infty} \int_a^b f(x)\,dx, \qquad \int_{-\infty}^{+\infty} f(x)\,dx = \lim_{a \to -\infty}\int_a^{x_0} f(x)\,dx + \lim_{b \to +\infty}\int_{x_0}^b f(x)\,dx
$$

$$
\int_a^b f(x)\,dx = \lim_{\varepsilon \to 0^+} \int_{a+\varepsilon}^b f(x)\,dx \quad (\text{polo en } a^+), \qquad \int_a^b f(x)\,dx = \lim_{\varepsilon \to 0^+} \int_a^{b-\varepsilon} f(x)\,dx \quad (\text{polo en } b^-)
$$

Si $G$ es una primitiva de $f$ en $[a, +\infty)$, la regla de Barrow reduce el cálculo directo a $\int_a^{+\infty} f(x)\,dx = \lim_{b \to +\infty} G(b) - G(a)$.

### Familias de referencia (integrales-$p$ y exponenciales)

Muchas integrales impropias carecen de primitiva elemental. Para decidir si convergen sin calcular su valor exacto, las comparamos con dos familias calibradas:

| Familia de referencia | Condición de convergencia | Valor cuando converge | Comportamiento si diverge |
| :--- | :--- | :--- | :--- |
| $\int_a^{+\infty} \frac{1}{x^p}\,dx$ ($a > 0$) | $p > 1$ | $\frac{a^{1-p}}{p - 1}$ | $+\infty$ (logarítmica en $p = 1$, potencia si $p < 1$) |
| $\int_a^b \frac{1}{(x - a)^p}\,dx$ ($a < b$) | $p < 1$ | $\frac{(b - a)^{1-p}}{1 - p}$ | $+\infty$ (logarítmica en $p = 1$, potencia si $p > 1$) |
| $\int_0^{+\infty} e^{-\alpha x}\,dx$ | $\alpha > 0$ | $\frac{1}{\alpha}$ | $+\infty$ si $\alpha \le 0$ |

Observa la simetría exacta en $p = 1$: tanto $\int_1^{+\infty} \frac{dx}{x}$ como $\int_0^1 \frac{dx}{x}$ divergen logarítmicamente. Por eso la integral mixta $\int_0^{+\infty} \frac{dx}{x^p}$ **diverge para todo $p \in \mathbb{R}$**: si $p \le 1$ falla en $+\infty$, y si $p \ge 1$ falla en $0^+$.

![[assets/integrales-impropias-y-convergencia-especies-y-criterio.svg]]

### Criterios de convergencia y convergencia absoluta

Enunciamos los criterios para primera especie en $[a, +\infty)$. Sus versiones para segunda especie junto a un polo $a^+$ (o $b^-$) son idénticas cambiando $x \to +\infty$ por $x \to a^+$ (o $x \to b^-$). La notación $L \in [0, +\infty]$ indica que el límite $L$ puede ser un número $\ge 0$ o $+\infty$.

> [!important] Criterios de comparación y convergencia absoluta
> 1. **Comparación directa:** sean $f, g$ localmente integrables en $[a, +\infty)$ con $0 \le f(x) \le g(x)$ para todo $x \ge a$. Si $\int_a^{+\infty} g(x)\,dx$ converge, entonces $\int_a^{+\infty} f(x)\,dx$ converge. Dicho al revés, si la menor $\int_a^{+\infty} f$ diverge, la mayor $\int_a^{+\infty} g$ también diverge.
> 2. **Comparación por paso al límite:** sean $f, g > 0$ localmente integrables en $[a, +\infty)$ tales que existe $L = \lim_{x \to +\infty} \frac{f(x)}{g(x)} \in [0, +\infty]$.
>    - Si $0 < L < +\infty$, ambas integrales tienen el **mismo carácter** (las dos convergen o las dos divergen).
>    - Si $L = 0$ y $\int_a^{+\infty} g$ converge, entonces $\int_a^{+\infty} f$ converge.
>    - Si $L = +\infty$ y $\int_a^{+\infty} g$ diverge, entonces $\int_a^{+\infty} f$ diverge.
> 3. **Convergencia absoluta:** si $\int_a^{+\infty} |f(x)|\,dx$ converge, entonces $\int_a^{+\infty} f(x)\,dx$ también converge (es **absolutamente convergente**).

La prueba de la convergencia absoluta es directa: se cumple $0 \le f(x) + |f(x)| \le 2|f(x)|$. Por comparación directa, $\int (f + |f|)$ converge; restando $\int |f|$ por linealidad, $\int f$ converge. El recíproco falla: una integral puede converger por cancelación de signos sin converger en módulo (**convergencia condicional**), como $\int_1^{+\infty} \frac{\sin x}{x}\,dx$. Integrando por partes ($u = 1/x$, $v' = \sin x$):

$$
\int_1^b \frac{\sin x}{x}\,dx = \left[-\frac{\cos x}{x}\right]_1^b - \int_1^b \frac{\cos x}{x^2}\,dx = \cos 1 - \frac{\cos b}{b} - \int_1^b \frac{\cos x}{x^2}\,dx
$$

Cuando $b \to +\infty$, $\frac{\cos b}{b} \to 0$. Además, $\left|\frac{\cos x}{x^2}\right| \le \frac{1}{x^2}$ (con $p = 2 > 1$), así que $\int_1^{+\infty} \frac{\cos x}{x^2}\,dx$ converge por **convergencia absoluta** (combinada con comparación directa sobre el módulo). Por tanto $\int_1^{+\infty} \frac{\sin x}{x}\,dx$ converge, aunque $\int_1^{+\infty} \frac{|\sin x|}{x}\,dx = +\infty$.

### Criterio integral de convergencia de series

El vínculo más estrecho entre sumas infinitas e integrales impropias encierra el área continua entre rectángulos de anchura uno.

> [!tip] Criterio integral (Cauchy-Maclaurin)
> Sea $f: [N, +\infty) \to \mathbb{R}$ ($N$ entero) una función **continua**, **no negativa** ($f(x) \ge 0$) y **no creciente** (decreciente en sentido amplio). Entonces la serie numérica $\sum_{n=N}^{\infty} f(n)$ (suma infinita de sus valores en los enteros) y la integral impropia $\int_N^{+\infty} f(x)\,dx$ tienen el **mismo carácter**.

Como $f$ no crece, en cada bloque $[n, n + 1]$ la curva queda por debajo de $f(n)$ y por encima de $f(n + 1)$. Sumando de $n = N$ hasta un entero $k \ge N$ obtenemos la doble desigualdad de la figura:

$$
\int_N^{k+1} f(x)\,dx \le \sum_{n=N}^{k} f(n) \le f(N) + \int_N^{k} f(x)\,dx
$$

Como $f \ge 0$, tanto las sumas parciales como la integral acumulada son **no decrecientes**: acotar una acota automáticamente la otra. Aplicándolo a $f(x) = \frac{1}{x^p}$ ($p > 0$) en $[1, +\infty)$, la serie armónica generalizada (la familia $\sum_{n=1}^{\infty} \frac{1}{n^p}$) converge si y solo si $p > 1$. Cuando $p \le 0$, sus términos no tienden a cero ($1/n^p \not\to 0$) y la serie diverge de inmediato.

**Ejemplos resueltos (integral mixta y criterio integral logarítmico):**

1. *Convergencia de $I = \int_0^{+\infty} \frac{e^{-x}}{\sqrt{x}}\,dx$:* tiene un polo en $x = 0^+$ (2.ª especie) y un borde en $+\infty$ (1.ª especie). Partimos en $x = 1$:

$$
I = \int_0^1 \frac{e^{-x}}{\sqrt{x}}\,dx + \int_1^{+\infty} \frac{e^{-x}}{\sqrt{x}}\,dx = I_1 + I_2
$$

En $(0, 1]$, como $e^{-x} \le 1$, vale $0 \le \frac{e^{-x}}{\sqrt{x}} \le \frac{1}{x^{1/2}}$. Como $p = \frac{1}{2} < 1$, $I_1$ converge por comparación directa. En $[1, +\infty)$, como $\sqrt{x} \ge 1$, vale $0 \le \frac{e^{-x}}{\sqrt{x}} \le e^{-x}$. Como $\int_1^{+\infty} e^{-x}\,dx = e^{-1}$, $I_2$ también converge. Luego $I$ converge (su valor exacto es $\sqrt{\pi}$).

2. *Carácter de $\sum_{n=2}^{\infty} \frac{1}{n \ln n}$:* la función $f(x) = \frac{1}{x \ln x}$ es continua, positiva y decreciente en $[2, +\infty)$. Con $u = \ln x$ ($du = dx/x$):

$$
\int_2^{+\infty} \frac{1}{x \ln x}\,dx = \lim_{b \to +\infty} \big[\ln(\ln x)\big]_2^b = \lim_{b \to +\infty} \big(\ln(\ln b) - \ln(\ln 2)\big) = +\infty
$$

Al divergir la integral impropia, la serie $\sum_{n=2}^{\infty} \frac{1}{n\ln n}$ también diverge por el criterio integral.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con integrales impropias
> - **Confundir convergencia con el valor principal de Cauchy:** calcular $\lim_{R \to +\infty} \int_{-R}^R x\,dx = 0$ no prueba que $\int_{-\infty}^{+\infty} x\,dx$ converja. Al partir en $x_0 = 0$, $\int_0^{+\infty} x\,dx = +\infty$ y $\int_{-\infty}^0 x\,dx = -\infty$; como ambos lados deben existir por separado, la integral **diverge**. El límite simétrico se llama **valor principal de Cauchy** ($\operatorname{VP}$) y es una condición más débil.
> - **Ignorar una asíntota interior escondida:** en $\int_{-1}^1 \frac{1}{x}\,dx$ hay un polo en $x = 0$. Aunque la función sea impar, $\int_0^1 \frac{dx}{x} = +\infty$, así que la integral diverge.
> - **Creer que $f(x) \to 0$ es necesario para converger en $+\infty$:** a diferencia de las series numéricas, aquí no hace falta. Una curva puede tener picos cada vez más estrechos de altura $1$ (con área total $\sum 1/n^2 < \infty$) sin tender a cero al crecer $x$.
> - **Igualar el valor de una serie al de su integral:** el criterio integral solo asegura el **mismo carácter**, no el mismo valor. Por ejemplo, $\int_1^{+\infty} \frac{dx}{x^2} = 1$, mientras $\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6} \approx 1{,}645$.

Cuando el integrando oscila (como $\frac{\sin x}{x}$), comprueba primero la convergencia absoluta con $|f(x)|$. Si falla, integra por partes para subir el grado del denominador y revelar una integral absolutamente convergente.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** estudia primero la primera especie en intervalos no acotados y después la segunda especie para funciones no acotadas. Enlaza de inmediato con las series-$p$ mediante el criterio integral.
- **Señales y Sistemas (SSIT):** la energía total $E_x = \int_{-\infty}^{+\infty} |x(t)|^2\,dt$ de una señal continua $x(t)$ es una integral impropia de primera especie ([[energia-potencia-y-parametros-de-senal]]). La estabilidad BIBO (salida acotada para toda entrada acotada) exige convergencia absoluta de la respuesta al impulso $h(t)$: $\int_{-\infty}^{+\infty} |h(t)|\,dt < \infty$ ([[sistemas-sli-respuesta-al-impulso-y-convolucion]]). Esa misma convergencia absoluta garantiza la [[transformada-de-fourier-continua-y-propiedades]] clásica y define la región de convergencia en [[transformada-de-laplace-bilateral-y-roc]].
- **Probabilidad y Señales Aleatorias:** las **funciones de densidad** $f_X(x)$ (curvas que reparten la probabilidad de un resultado aleatorio) se normalizan imponiendo $\int_{-\infty}^{+\infty} f_X(x)\,dx = 1$. Además, el valor promedio esperado (**esperanza matemática**) solo existe si $\int_{-\infty}^{+\infty} |x| f_X(x)\,dx$ converge absolutamente, algo que falla en la distribución de Cauchy.

## Conceptos Relacionados

- [[integral-de-riemann-y-aplicaciones]] — Define la integral ordinaria sobre tramos cerrados y acotados a partir de la cual se construyen las integrales impropias mediante límites.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Aporta la regla de Barrow, el cambio de variable y la integración por partes empleados para evaluar límites de integrales y probar convergencias condicionales.
- [[limites-de-funciones-y-entornos]] — Formaliza los límites en el infinito y los límites laterales que deciden si una integral impropia de primera o segunda especie converge.
- [[series-numericas-y-criterios-de-convergencia]] — Comparte la estructura de comparación directa, paso al límite y convergencia absoluta, y se enlaza directamente mediante el criterio integral.
- [[energia-potencia-y-parametros-de-senal]] — Define la energía total de una señal continua $x(t)$ como una integral impropia de primera especie de $|x(t)|^2$ en $(-\infty, +\infty)$.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Caracteriza la estabilidad BIBO (salida acotada ante entrada acotada) de sistemas continuos por la convergencia absoluta de su respuesta al impulso $\int_{-\infty}^{+\infty} |h(t)|\,dt$.
- [[transformada-de-fourier-continua-y-propiedades]] — Emplea la convergencia absoluta $\int_{-\infty}^{+\infty} |x(t)|\,dt < \infty$ como condición suficiente clásica de existencia del espectro continuo de la señal $x(t)$.
- [[transformada-de-laplace-bilateral-y-roc]] — Usa integrales impropias amortiguadas $\int_{-\infty}^{+\infty} x(t)e^{-st}\,dt$ (la señal $x(t)$ multiplicada por el amortiguamiento complejo $e^{-st}$) cuya convergencia absoluta fija la Región de Convergencia (ROC).
- [[map-calculo]] — Cierra el sexto y último bloque de Cálculo (Integración y Teorema Fundamental), unificando límites, derivadas, series e integración.

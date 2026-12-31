---
area: matematicas
subarea: sucesiones-y-series
secondary_areas:
  - senales-y-sistemas
sources:
  - calculo
status: seed
aliases:
  - sucesiones numéricas
  - criterio de Cauchy
  - teorema de Bolzano-Weierstrass
  - subsucesiones
  - límite superior e inferior
  - limsup y liminf
  - criterio de Stolz
  - criterio de Stolz-Cesàro
  - fórmula de Stirling
prerequisites:
  - "[[numeros-reales-supremo-y-cardinalidad]]"
  - "[[limites-de-funciones-y-entornos]]"
  - "[[extremos-teoremas-del-valor-medio-y-lhopital]]"
updated: 2026-12-25
---

# Sucesiones Numéricas, Cauchy y Bolzano-Weierstrass

Esta nota abre el estudio de las listas infinitas de números en Cálculo. Se apoya en la ausencia de huecos de los reales ([[numeros-reales-supremo-y-cardinalidad]]). El **axioma del supremo** asegura allí un tope mínimo exacto. También usa el lenguaje de cercanía de [[limites-de-funciones-y-entornos]]. Mientras las funciones reales varían de forma continua, las **sucesiones** avanzan a saltos discretos índice por índice. Esta estructura sustenta algoritmos iterativos y señales digitales. Los criterios de **monotonía**, **Bolzano-Weierstrass**, **Cauchy** y **Stolz** deciden si una lista se estabiliza y desbloquean [[series-numericas-y-criterios-de-convergencia]].

## Intuición e Invariante

Una sucesión es una lista ordenada e infinita de números reales, uno por cada número natural. Decimos que converge cuando sus términos se acercan de forma permanente a un único valor fijo. Si no conocemos ese valor de antemano, tenemos dos salidas. Basta comprobar que los términos lejanos se apiñan entre sí, o que avanzan siempre en un sentido sin salirse de un tope.

Recuerda de [[numeros-reales-supremo-y-cardinalidad]] que los números reales no tienen huecos: todo conjunto no vacío limitado por arriba posee una frontera mínima exacta llamada **supremo**. De [[limites-de-funciones-y-entornos]] retomamos la idea de atrapar valores dentro de una franja abierta de ancho arbitrario alrededor de un objetivo.

Imagina dos ejemplos cotidianos. Primero, imagina una pelota que recupera al botar la mitad de su altura previa. Sus alturas forman $1$, $0{,}5$, $0{,}25$ y $0{,}125$. La lista baja sin cesar pero nunca baja de cero, así que se estabiliza en cero. Segundo, un péndulo ideal que oscila sin rozamiento entre $+1$ y $-1$. La lista queda encerrada entre dos topes, pero nunca se detiene en un único valor. Aun así, en los pasos pares ves siempre $+1$, y en los impares ves $-1$.

El invariante central nace de la **ausencia de huecos en la recta real**. Una lista de reales que avanza siempre en un sentido dentro de límites fijos no puede escapar ni apuntar a un agujero. Por la misma razón, si los términos de la cola se acercan cada vez más unos a otros, obligatoriamente convergen hacia un número real concreto.

## Formalismo Canónico

Una **sucesión numérica real** es una función que asigna a cada número natural $n$ un número real $a_n$. Se denota $\{a_n\}$, $\{a_n\}_{n=1}^{\infty}$ o $(a_n)_{n=1}^{\infty}$, aunque a veces conviene empezar en $n = 0$. Reutilizamos $\forall$ (*para todo*), $\exists$ (*existe*), $\in$ (*pertenece a*), $\mathbb{N}$ (*naturales*), $\mathbb{R}$ (*reales*), $\implies$ (*implica*) y $\iff$ (*equivale a*). También usamos $\varepsilon$ (*tolerancia o margen de error positivo*), $N$ (*índice umbral*), $M$ (*cota arbitrariamente grande*) y $|a_n - l|$ (*distancia entre $a_n$ y $l$*).

> [!note] Convergencia, divergencia y aritmética de límites
> - **Límite finito (convergencia):** $\{a_n\}$ converge a $l \in \mathbb{R}$ (se escribe $\lim_{n \to \infty} a_n = l$ o $a_n \to l$) si:
>   - $\forall \varepsilon > 0,\; \exists N \in \mathbb{N}$ tal que $\forall n > N,\; |a_n - l| < \varepsilon$.
> - **Divergencia a infinito:** $a_n \to +\infty$ si $\forall M > 0,\; \exists N \in \mathbb{N}$ tal que $n > N \implies a_n > M$ (y $a_n < -M$ para $-\infty$). Una sucesión sin límite finito es **no convergente** (o **divergente**). Algunos textos reservan *divergente* para $\pm\infty$ y llaman *oscilante* si no existe límite.
> - **Unicidad y acotación:** si existe el límite finito, es único. Además, la sucesión queda **acotada**: existe $C > 0$ tal que $|a_n| \le C$ para todo $n$. Ignorar una cantidad finita de términos iniciales nunca altera el límite.
> - **Aritmética:** si $a_n \to L$ y $b_n \to M$ (finitos), entonces $a_n \pm b_n \to L \pm M$, $a_n b_n \to LM$ y $|a_n| \to |L|$. Si $M \neq 0$, entonces $b_n \neq 0$ desde algún índice y $a_n / b_n \to L / M$. Si además $a_n > 0$ y $L > 0$, entonces $a_n^{b_n} \to L^M$.

La conexión con límites de funciones de [[limites-de-funciones-y-entornos]] actúa en doble sentido. Sea $a$ un **punto de acumulación** (con vecinos cercanos) del dominio $\operatorname{dom}(f)$. Entonces $\lim_{x \to a} f(x) = l$ si y solo si toda sucesión $\{a_n\}$ en $\operatorname{dom}(f)$ con $a_n \to a$ y $a_n \neq a$ cumple $f(a_n) \to l$. Si $f$ es continua en $x_0$ y $a_n \to x_0$, entonces $f(a_n) \to f(x_0)$. Si dos sucesiones con límite $a$ producen límites distintos, $\lim_{x \to a} f(x)$ no existe, como en $\sin(1/x)$ cuando $x \to 0$.

### Monotonía, subsucesiones y Bolzano-Weierstrass

Una sucesión es **no decreciente** si $a_{n+1} \ge a_n$ para todo $n$ (**estrictamente creciente** si $a_{n+1} > a_n$). De forma simétrica, es **no creciente** si $a_{n+1} \le a_n$ (**estrictamente decreciente** si $a_{n+1} < a_n$). En todos esos casos la llamamos **monótona**.

> [!important] Teorema de convergencia monótona
> - Si $\{a_n\}$ es **no decreciente** y **acotada superiormente**, converge a $\alpha = \sup\{a_n \mid n \in \mathbb{N}\}$ (la menor cota superior).
> - Si $\{a_n\}$ es **no creciente** y **acotada inferiormente**, converge a $\beta = \inf\{a_n \mid n \in \mathbb{N}\}$ (el **ínfimo**, la mayor cota inferior).

La prueba traduce el axioma del supremo a la definición $\varepsilon$-$N$. Dado $\varepsilon > 0$, como $\alpha$ es la menor cota superior, existe un índice $N$ con $\alpha - \varepsilon < a_N \le \alpha$. Por ser no decreciente, para todo $n > N$ vale $\alpha - \varepsilon < a_N \le a_n \le \alpha$, luego $|a_n - \alpha| < \varepsilon$.

Usamos $\cup$ (*unión de conjuntos*) y $\subseteq$ (*subconjunto contenido en*). Una **subsucesión** de $\{a_n\}$ elige infinitos términos conservando su orden: $\{a_{n_j}\}_{j=1}^{\infty}$ con índices $n_1 < n_2 < n_3 < \dots$ en $\mathbb{N}$. Si $a_n \to L \in \mathbb{R} \cup \{\pm\infty\}$, entonces **toda subsucesión** converge al mismo límite $L$. Por tanto, hallar dos subsucesiones con límites distintos prueba que $\{a_n\}$ no tiene límite. Ocurre así en $\{(-1)^n\}$, donde $a_{2k} = 1 \to 1$ y $a_{2k-1} = -1 \to -1$.

> [!important] Monotonía subsecuencial y Teorema de Bolzano-Weierstrass
> 1. **Subsucesión monótona:** toda sucesión real contiene al menos una subsucesión no creciente o no decreciente.
> 2. **Bolzano-Weierstrass (caso acotado):** toda sucesión real acotada contiene al menos una subsucesión convergente.
> 3. **Caso no acotado:** toda sucesión no acotada contiene alguna subsucesión que tiende a $+\infty$ o a $-\infty$.

Para probarlo, llamamos **punto cumbre** a todo índice $n$ que supera estrictamente a los posteriores ($a_m < a_n$ para todo $m > n$). Si hay infinitos puntos cumbre $n_1 < n_2 < \dots$, forman una subsucesión estrictamente decreciente. Si solo hay una cantidad finita (o ninguno), elegimos $n_1$ mayor que todos ellos. Como $n_1$ no es cumbre, existe $n_2 > n_1$ con $a_{n_2} \ge a_{n_1}$. Repetir ese paso fabrica una subsucesión no decreciente. Uniendo esto al teorema de convergencia monótona, si la sucesión está acotada esa subsucesión converge, probando Bolzano-Weierstrass.

### Sucesiones de Cauchy

La definición $\varepsilon$-$N$ exige conocer el límite $l$ de antemano. El criterio de Cauchy elimina ese requisito midiendo solo la distancia entre dos términos cualesquiera de la cola.

> [!important] Sucesión de Cauchy y completitud secuencial de $\mathbb{R}$
> Una sucesión $\{a_n\}$ es **de Cauchy** si:
> - $\forall \varepsilon > 0,\; \exists N \in \mathbb{N}$ tal que $\forall n, m > N,\; |a_n - a_m| < \varepsilon$.
>
> **Teorema:** una sucesión de números reales es **convergente si y solo si es de Cauchy**.

La demostración usa la **desigualdad triangular** ($|x + y| \le |x| + |y|$) en ambas direcciones:
- **Convergente $\implies$ Cauchy:** dado $\varepsilon > 0$, elige $N$ tal que $|a_n - l| < \varepsilon / 2$ para todo $n > N$. Para $n, m > N$ resulta $|a_n - a_m| \le |a_n - l| + |l - a_m| < \varepsilon$.
- **Cauchy $\implies$ convergente:** toma $\varepsilon = 1$ para hallar $N$ con $|a_m - a_{N+1}| < 1$ para todo $m > N$. La cantidad finita de términos con $m \le N$ también está acotada, luego toda la sucesión es acotada. Por Bolzano-Weierstrass existe una subsucesión $\{a_{n_j}\}$ que converge a algún $l \in \mathbb{R}$. Para cualquier $\varepsilon > 0$, elige $N$ tal que $|a_n - a_m| < \varepsilon / 2$ cuando $n, m > N$. Escoge luego $n_j > N$ con $|a_{n_j} - l| < \varepsilon / 2$. Entonces $|a_n - l| \le |a_n - a_{n_j}| + |a_{n_j} - l| < \varepsilon$ para todo $n > N$.

### Límites superior e inferior ($\limsup$ y $\liminf$)

Cuando una sucesión oscila sin límite único, podemos medir sus techos y suelos a largo plazo. Para ello usamos el **límite superior** ($\limsup$) y el **límite inferior** ($\liminf$), con dos definiciones equivalentes.

Para una sucesión acotada $\{x_n\}$, definimos el supremo y el ínfimo de la cola desde el índice $n$:

$$
y_n = \sup\{x_k \mid k \ge n\}, \qquad z_n = \inf\{x_k \mid k \ge n\}
$$

Al crecer $n$ la cola pierde elementos. Así, $\{y_n\}$ es no creciente y acotada inferiormente, mientras $\{z_n\}$ es no decreciente y acotada superiormente. Ambas convergen por monotonía, definiendo:

$$
\limsup_{n \to \infty} x_n = \lim_{n \to \infty} y_n, \qquad \liminf_{n \to \infty} x_n = \lim_{n \to \infty} z_n
$$

Existe otra definición válida también para sucesiones no acotadas. Sea $L_s \subseteq \mathbb{R} \cup \{-\infty, +\infty\}$ el conjunto de todos los límites de subsucesiones de $\{x_n\}$ (no vacío por Bolzano-Weierstrass). Entonces $\limsup_{n \to \infty} x_n$ vale $+\infty$ si $+\infty \in L_s$, $-\infty$ si $x_n \to -\infty$, y $\sup L_s$ en otro caso. De modo simétrico, $\liminf_{n \to \infty} x_n$ vale $-\infty$ si $-\infty \in L_s$, $+\infty$ si $x_n \to +\infty$, y $\inf L_s$ en otro caso.

Siempre se cumple $\liminf x_n \le \limsup x_n$. Además, $\{x_n\}$ tiene límite $L \in \mathbb{R} \cup \{-\infty, +\infty\}$ **si y solo si** $\liminf x_n = \limsup x_n = L$.

![[assets/sucesiones-numericas-cauchy-y-bolzano-weierstrass-cauchy-y-limsup.svg]]

### Comparación, criterio de Stolz, equivalencias y Stirling

Para calcular límites sin $\varepsilon$-$N$ empleamos encajonamiento y equivalencias asintóticas. También usamos la versión discreta de la regla de L'Hôpital (derivar numerador y denominador ante indeterminaciones).

> [!tip] Criterios de comparación y criterio de Stolz-Cesàro
> - **Encajonamiento (sándwich):** si existe $N$ tal que $a_n \le b_n \le c_n$ para todo $n > N$, y $a_n \to l$, $c_n \to l$, entonces $b_n \to l$. En particular, si $a_n \to 0$ y $\{b_n\}$ está acotada, entonces $a_n b_n \to 0$.
> - **Comparación hacia infinito:** si $a_n \le b_n$ para todo $n > N$, entonces $a_n \to +\infty \implies b_n \to +\infty$, y $b_n \to -\infty \implies a_n \to -\infty$.
> - **Criterio de Stolz (caso $\cdot / \infty$):** sea $\{b_n\}$ estrictamente creciente con $b_n \to +\infty$. Si existe $\lim_{n \to \infty} \frac{a_n - a_{n-1}}{b_n - b_{n-1}} = L \in \mathbb{R} \cup \{\pm\infty\}$, entonces $\lim_{n \to \infty} \frac{a_n}{b_n} = L$.
> - **Criterio de Stolz (caso $0/0$):** si $\{b_n\}$ es estrictamente decreciente con $a_n \to 0$ y $b_n \to 0$, vale la misma implicación sobre los cocientes de diferencias.

El criterio de Stolz demuestra tres corolarios clásicos si existen los límites de partida:
- **Media aritmética:** si $a_n \to L$, entonces $\frac{a_1 + a_2 + \dots + a_n}{n} \to L$ (tomando $b_n = n$).
- **Media geométrica:** si $a_n > 0$ y $a_n \to L \in [0, +\infty]$, entonces $\sqrt[n]{a_1 a_2 \cdots a_n} \to L$ (aplicando la media aritmética a $\ln a_n$).
- **Criterio cociente-raíz:** si $a_n > 0$ y $\frac{a_{n+1}}{a_n} \to L \in [0, +\infty]$, entonces $\sqrt[n]{a_n} \to L$. Se prueba aplicando la media geométrica a los cocientes $a_1, a_2/a_1, \dots, a_n/a_{n-1}$. Por ejemplo, $\frac{n+1}{n} \to 1 \implies \sqrt[n]{n} \to 1$.

Dos sucesiones no nulas $\{a_n\}$ y $\{b_n\}$ son **equivalentes** ($a_n \sim b_n$) si $\lim_{n \to \infty} \frac{a_n}{b_n} = 1$. Dentro de productos y cocientes podemos intercambiarlas. Un caso habitual es $\ln(1 + u_n) \sim u_n$ cuando $u_n \to 0$. Para el **factorial** $n! = 1 \cdot 2 \cdots n$ (no derivable en $\mathbb{N}$) resulta esencial la **fórmula de Stirling**:

$$
n! \sim n^n e^{-n}\sqrt{2\pi n} \quad \Longleftrightarrow \quad \lim_{n \to \infty} \frac{n!}{n^n e^{-n}\sqrt{2\pi n}} = 1
$$

**Ejemplos resueltos (Stolz, $\limsup$/$\liminf$ y Stirling):**

1. *Calcula $\lim_{n \to \infty} \frac{1 + \frac{1}{2} + \dots + \frac{1}{n}}{\ln n}$:* el símbolo $\sum_{k=1}^{n}$ abrevia la suma desde $k = 1$ hasta $n$. Elige $a_n = \sum_{k=1}^n \frac{1}{k}$ y $b_n = \ln n$, estrictamente creciente hacia $+\infty$. Aplicando Stolz y $\ln(1 + u_n) \sim u_n$ con $u_n = \frac{1}{n-1} \to 0$:

$$
\frac{a_n - a_{n-1}}{b_n - b_{n-1}} = \frac{1/n}{\ln n - \ln(n - 1)} = \frac{1/n}{\ln\left(1 + \frac{1}{n - 1}\right)} \sim \frac{1/n}{1/(n - 1)} = \frac{n - 1}{n} \to 1
$$

Por Stolz, el límite original vale $1$.

2. *Halla $\limsup$ y $\liminf$ de $a_n = (-1)^n + \frac{1}{n}$:* la subsucesión par $a_{2k} = 1 + \frac{1}{2k}$ converge a $1$. La impar $a_{2k-1} = -1 + \frac{1}{2k-1}$ converge a $-1$. Cualquier otra subsucesión contiene infinitos términos pares, impares o ambos, luego $L_s = \{-1, 1\}$. Así, $\limsup a_n = 1$, $\liminf a_n = -1$ y la sucesión no converge.

3. *Demuestra que $\lim_{n \to \infty} \frac{a^n}{n!} = 0$ para todo $a > 0$:* sustituyendo $n!$ mediante Stirling:

$$
\frac{a^n}{n!} \sim \frac{a^n}{n^n e^{-n}\sqrt{2\pi n}} = \frac{(ae/n)^n}{\sqrt{2\pi n}} \to 0
$$

Para $n > 2ae$ se cumple $0 < ae/n < 1/2$, así que el numerador decae geométricamente.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con sucesiones, Cauchy y Stolz
> - **Confundir $a_{n+1} - a_n \to 0$ con ser de Cauchy:** que dos términos *consecutivos* se acerquen no garantiza convergencia. En $H_n = \sum_{k=1}^n \frac{1}{k}$ vale $H_{n+1} - H_n = \frac{1}{n+1} \to 0$, pero $H_n \to +\infty$ porque los saltos lejanos cumplen $H_{2n} - H_n \ge 1/2$.
> - **Aplicar Cauchy en un espacio incompleto:** la equivalencia «Cauchy $\iff$ convergente» exige $\mathbb{R}$. Una sucesión de **números racionales** ($\mathbb{Q}$, fracciones) que aproxima $\sqrt{2}$ es de Cauchy en $\mathbb{Q}$, pero no converge dentro de $\mathbb{Q}$.
> - **Aplicar L'Hôpital derivando respecto a $n$:** una sucesión solo existe en enteros y no es derivable. Reemplaza $n$ por una variable real $x$ en una función continua $f(x)$ con $f(n) = a_n$. Después comprueba que existe $\lim_{x \to +\infty} f(x)$.
> - **Suponer que Stolz funciona al revés:** si el cociente de diferencias no tiene límite, el cociente original sí puede tenerlo. Comprueba siempre que $\{b_n\}$ sea estrictamente monótona y tienda a $+\infty$ (o ambos términos a $0$).

El límite superior puede tener un conjunto $L_s$ **infinito**. Por ejemplo, $\sin(n)$ tiene subsucesiones que convergen a todo punto de $[-1, 1]$. De igual modo, cualquier lista de los racionales en $[0, 1]$ se acerca a todo punto de $[0, 1]$ sin converger nunca.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** demuestra Bolzano-Weierstrass vía puntos cumbre y la equivalencia de Cauchy usando la completitud de $\mathbb{R}$. Combina $\limsup$/$\liminf$ por colas con el conjunto $L_s$. Añade Stolz y Stirling para resolver factoriales y **sumas parciales** (sumas acumuladas hasta $n$).
- **Señales y Sistemas (SSIT):** una señal de tiempo discreto $x[n]$ es una sucesión indexada en los **números enteros** ($\mathbb{Z}$). Los criterios de convergencia sustentan la estabilidad de filtros digitales. También describen su **comportamiento asintótico** (cuando $n$ crece sin límite) en [[ecuaciones-diferenciales-y-en-diferencias-sli]] (sistemas lineales e invariantes, SLI).
- **Cálculo Numérico y Algoritmos:** Cauchy inspira reglas de parada en métodos iterativos. Un salto $|x_{k+1} - x_k|$ pequeño no acota el error real sin **contracción geométrica** (reducir el error por un factor menor que $1$). Por su parte, Stirling cuantifica el crecimiento combinatorio $\ln(n!) \sim n\ln n$ en complejidad algorítmica.

## Conceptos Relacionados

- [[numeros-reales-supremo-y-cardinalidad]] — Aporta el axioma del supremo, la desigualdad triangular y la completitud de $\mathbb{R}$ frente a $\mathbb{Q}$. Hace válidos los teoremas monótono y de Cauchy.
- [[limites-de-funciones-y-entornos]] — Proporciona la definición $\varepsilon$-$\delta$, el encajonamiento y el puente secuencial entre límites funcionales y límites de sucesiones.
- [[extremos-teoremas-del-valor-medio-y-lhopital]] — Ofrece la contraparte continua (regla de L'Hôpital) del criterio discreto de Stolz-Cesàro.
- [[series-numericas-y-criterios-de-convergencia]] — Define la convergencia de una serie infinita como la convergencia de su sucesión de sumas parciales y traslada el criterio de Cauchy a sumas infinitas.
- [[convergencia-puntual-y-uniforme-de-funciones]] — Extiende el criterio de Cauchy y la completitud de $\mathbb{R}$ desde sucesiones numéricas a sucesiones y series de funciones.
- [[series-de-potencias-y-analiticidad]] — Aplica el límite superior ($\limsup$) y el criterio cociente-raíz en el teorema de Cauchy-Hadamard para hallar el radio de convergencia.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Modela secuencias discretas $\{y[n]\}$ generadas por recurrencias lineales y analiza su estabilidad asintótica cuando $n \to \infty$.
- [[map-calculo]] — Abre el cuarto bloque de Cálculo (Sucesiones y Series), construyendo el puente entre límites continuos y sumas infinitas.

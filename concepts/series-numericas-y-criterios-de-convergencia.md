---
area: matematicas
subarea: sucesiones-y-series
secondary_areas:
  - senales-y-sistemas
sources:
  - calculo
status: seed
aliases:
  - series numéricas
  - sumabilidad
  - serie geométrica
  - serie armónica
  - serie telescópica
  - convergencia absoluta y condicional
  - criterio del cociente
  - criterio de la raíz
  - criterio integral
  - criterio de Leibniz
  - teorema de reordenación de Riemann
prerequisites:
  - "[[sucesiones-numericas-cauchy-y-bolzano-weierstrass]]"
  - "[[polinomio-de-taylor-e-infinitesimos]]"
updated: 2026-12-25
---

# Series Numéricas y Criterios de Convergencia

Esta nota extiende las listas infinitas de [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] al problema de sumar infinitos términos reales. Sumar sin detenerse parece crecer sin freno, pero si los términos se encogen lo bastante deprisa, el acumulado se estabiliza. Los **criterios de convergencia** deciden esa estabilidad sin hallar la suma exacta. Esta herramienta amplía los desarrollos de [[polinomio-de-taylor-e-infinitesimos]] (aproximar funciones con sumas de potencias), prepara las series de potencias y sostiene la estabilidad discreta en [[sistemas-sli-respuesta-al-impulso-y-convolucion]].

## Intuición e Invariante

Una serie numérica transforma una lista infinita de números en una nueva lista formada por sus sumas acumuladas paso a paso. La serie converge cuando esas sumas parciales se estabilizan en un valor real finito. Si los términos alternan signo y encogen hasta cero, se compensan y pueden converger aunque sus tamaños sumen infinito.

Recuerda de [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] que una lista infinita converge cuando sus valores se acercan a un tope fijo. También equivale a que los términos lejanos se apiñen entre sí. Además, si una lista nunca baja y tiene un techo, converge al techo mínimo posible (el **supremo**).

Piensa en la paradoja de Zenón: para recorrer un pasillo de $2$ metros. Avanzas primero $1$ metro, luego $0{,}5$ y luego $0{,}25$, sumando siempre la mitad restante. Aunque das infinitos pasos, el recorrido acumulado ($1$, $1{,}5$, $1{,}75$, $1{,}875$, ...) se acerca a $2$ sin pasarlo. En cambio, al sumar $1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \dots$, los trozos tienden a cero pero **no se encogen lo bastante deprisa**. Agrupando bloques cada vez mayores siempre añades al menos medio metro extra, y el total crece sin freno.

El invariante central distingue dos tipos de estabilidad. En la **convergencia absoluta**, la suma converge incluso si quitamos todos los signos menos. Por eso el orden de los sumandos no importa. En la **convergencia condicional**, la suma sobrevive solo por cancelaciones entre positivos y negativos. Cambiar el orden puede alterar el resultado.

## Formalismo Canónico

Dada una sucesión real $\{a_n\}_{n=1}^{\infty}$, definimos su **serie asociada** mediante las **sumas parciales** $S_n = \sum_{k=1}^{n} a_k = a_1 + a_2 + \dots + a_n$. A menudo conviene empezar el índice en $0$. Reutilizamos $\in$ (*pertenece a*), $\mathbb{R}$ (*reales*), $\mathbb{N}$ (*naturales*), $\forall$ (*para todo*), $\exists$ (*existe*), $\varepsilon$ (*tolerancia positiva*) y $N$ (*índice umbral*).

> [!note] Carácter de una serie, linealidad y condición de Cauchy
> - **Nomenclatura:** escribimos $\sum_{n=1}^{\infty} a_n$ para designar la serie. Es **convergente** (o **sumable**) si $\lim_{n \to \infty} S_n = S \in \mathbb{R}$ (llamando $S$ a su suma). Es **divergente** si $S_n \to \pm\infty$, y **oscilante** si no existe el límite.
> - **Linealidad:** si $\sum a_n$ y $\sum b_n$ convergen y $c \in \mathbb{R}$, entonces $\sum (a_n + b_n) = \sum a_n + \sum b_n$ y $\sum (c a_n) = c \sum a_n$. Cambiar una cantidad finita de términos iniciales nunca altera la convergencia.
> - **Criterio de Cauchy para series:** $\sum_{n=1}^{\infty} a_n$ converge si y solo si:
>   - $\forall \varepsilon > 0,\; \exists N \in \mathbb{N}$ tal que $\forall m > n > N,\; \left|\sum_{k=n+1}^{m} a_k\right| < \varepsilon$.
> - **Condición necesaria (criterio del resto):** si $\sum_{n=1}^{\infty} a_n$ converge, entonces $\lim_{n \to \infty} a_n = 0$ (basta tomar $m = n + 1$ en Cauchy). El recíproco es **falso**.

Tres familias clásicas permiten calcular la suma exacta mediante sus sumas parciales:
- **Serie geométrica:** toma $a_n = r^n$ desde $n = 0$, con $r \in \mathbb{R}$ y el convenio $r^0 = 1$. Multiplicando $S_n = \sum_{k=0}^n r^k$ por $(1 - r)$ se cancelan los términos interiores y queda $S_n = \frac{1 - r^{n+1}}{1 - r}$ si $r \neq 1$ (y $n + 1$ si $r = 1$). Converge si y solo si $|r| < 1$, con suma $\sum_{n=0}^{\infty} r^n = \frac{1}{1 - r}$ (si empieza en $n = 1$, suma $\frac{r}{1 - r}$).
- **Series telescópicas:** tienen la forma $\sum_{n=1}^{\infty} (b_n - b_{n+1})$. Su suma parcial es $S_n = b_1 - b_{n+1}$. Converge si y solo si existe $\lim_{n \to \infty} b_n = L \in \mathbb{R}$, sumando $b_1 - L$ (aunque $\sum b_n$ no converja).
- **Serie exponencial:** usando el **factorial** $n! = 1 \cdot 2 \cdots n$ (con $0! = 1$) y el desarrollo de Taylor de $e^x$ ([[polinomio-de-taylor-e-infinitesimos]]), obtenemos $\sum_{n=0}^{\infty} \frac{1}{n!} = e$.

El fallo del recíproco en la condición necesaria se prueba con la **serie armónica** $\sum_{n=1}^{\infty} \frac{1}{n}$. Tomemos el bloque de $n + 1$ a $2n$. Tiene $n$ términos y todos valen al menos $\frac{1}{2n}$:

$$
S_{2n} - S_n = \frac{1}{n + 1} + \frac{1}{n + 2} + \dots + \frac{1}{2n} \ge n \cdot \frac{1}{2n} = \frac{1}{2}
$$

Como el bloque nunca baja de $\frac{1}{2}$, incumple Cauchy para $\varepsilon = \frac{1}{2}$ y la serie no converge. Al tener términos positivos, sus sumas parciales crecen sin tope y divergen a $+\infty$.

### Series de términos no negativos

Si $a_n \ge 0$ desde algún índice $n_0$, las sumas parciales no decrecen. Por el teorema de convergencia monótona, toda lista no decreciente y acotada converge. Así, una serie no negativa **nunca oscila**: o converge o diverge a $+\infty$.

> [!important] Criterios para series no negativas ($a_n, b_n \ge 0$ desde algún $n_0$)
> 1. **Comparación directa:** si $0 \le a_n \le b_n$ para todo $n \ge n_0$, entonces $\sum b_n$ convergente $\implies \sum a_n$ convergente; y $\sum a_n$ divergente $\implies \sum b_n$ divergente.
> 2. **Comparación por cociente (paso al límite):** con $b_n > 0$, sea $\lim_{n \to \infty} \frac{a_n}{b_n} = l$.
>    - Si $0 < l < +\infty$, ambas series tienen el mismo carácter.
>    - Si $l = 0$ y $\sum b_n$ converge, entonces $\sum a_n$ converge.
>    - Si $l = +\infty$ y $\sum b_n$ diverge, entonces $\sum a_n$ diverge.
> 3. **Criterio de la raíz (Cauchy):** sea $\lim_{n \to \infty} \sqrt[n]{a_n} = l$ (o $\limsup \sqrt[n]{a_n} = l$, su límite superior, el mayor límite subsecuencial). Converge si $l < 1$ y diverge si $l > 1$.
> 4. **Criterio del cociente (D'Alembert):** si $a_n > 0$ y $\lim_{n \to \infty} \frac{a_{n+1}}{a_n} = l$, converge si $l < 1$ y diverge si $l > 1$.
> 5. **Criterio integral:** sea $f: [1, +\infty) \to [0, +\infty)$ continua, no negativa y no creciente, con $a_n = f(n)$ (o desde algún $n_0$). Entonces $\sum_{n=1}^{\infty} a_n$ converge si y solo si converge la **integral impropia** (área bajo la cola infinita) $\int_{1}^{+\infty} f(x)\,dx$.

En los criterios de la raíz y del cociente, **el caso $l = 1$ no decide nada**. Por ejemplo, $\sum \frac{1}{n}$ diverge y $\sum \frac{1}{n^2}$ converge, pero ambos criterios dan $l = 1$ en las dos. Aplicando el criterio integral a $f(x) = x^{-\alpha}$ (para $\alpha > 0$) obtenemos la referencia más usada: la **serie armónica generalizada** (o **serie-$p$**). Para $\alpha \le 0$ diverge porque $n^{-\alpha} \not\to 0$:

$$
\sum_{n=1}^{\infty} \frac{1}{n^\alpha} \quad \text{converge} \iff \alpha > 1 \qquad (\text{diverge si } \alpha \le 1)
$$

### Series con signo variable, Leibniz y reordenación

Para series con términos positivos y negativos comparamos la serie original con la de sus valores absolutos.

> [!important] Convergencia absoluta frente a condicional y criterio de Leibniz
> - **Convergencia absoluta:** $\sum a_n$ converge **absolutamente** si converge $\sum |a_n|$. Toda serie absolutamente convergente converge. Por **desigualdad triangular** ($|x + y| \le |x| + |y|$), $|\sum_{k=n+1}^m a_k| \le \sum_{k=n+1}^m |a_k|$, transfiriendo Cauchy de $\sum |a_n|$ a $\sum a_n$.
> - **Convergencia condicional:** $\sum a_n$ converge **condicionalmente** si converge $\sum a_n$ pero diverge $\sum |a_n|$.
> - **Criterio de Leibniz (series alternadas):** sea $\sum_{n=1}^{\infty} (-1)^{n+1} b_n$ (o con $(-1)^n$) donde $b_n \ge 0$ es **no creciente** ($b_1 \ge b_2 \ge \dots$). Converge **si y solo si** $\lim_{n \to \infty} b_n = 0$. El error de truncar en $n$ términos cumple $|S - S_n| \le b_{n+1}$.

La prueba de Leibniz parte en dos las sumas parciales (suponiendo el signo inicial positivo). En índices pares, $S_{2k+2} - S_{2k} = b_{2k+1} - b_{2k+2} \ge 0$, luego $\{S_{2k}\}$ es no decreciente. En impares, $S_{2k+1} - S_{2k-1} = -b_{2k} + b_{2k+1} \le 0$, luego $\{S_{2k-1}\}$ es no creciente. Además $S_{2k} = S_{2k-1} - b_{2k} \le S_{2k-1}$, acotando $\{S_{2k}\}$ arriba por $S_1$ y $\{S_{2k-1}\}$ abajo por $S_2$. Ambas convergen, y su diferencia $S_{2k-1} - S_{2k} = b_{2k}$ tiende a $0$ si y solo si $b_n \to 0$. Cuando coinciden en $S$, encierran toda la serie con $|S - S_n| \le |S_{n+1} - S_n| = b_{n+1}$.

![[assets/series-numericas-y-criterios-de-convergencia-parciales-y-leibniz.svg]]

El **teorema de reordenación de Riemann** muestra la brecha entre ambos tipos de convergencia:
1. Si $\sum a_n$ es **absolutamente convergente**, reordenarla mantiene la convergencia y produce **la misma suma**.
2. Si $\sum a_n$ es **condicionalmente convergente**, ciertas reordenaciones convergen a **cualquier número real elegido**, mientras otras divergen o oscilan. Esto pasa porque sus términos positivos y negativos divergen por separado a $+\infty$ y $-\infty$.

**Ejemplos resueltos (comparación por cociente, Leibniz y serie telescópica):**

1. *Carácter de $\sum_{n=1}^{\infty} \frac{1}{\sqrt{n(2n + 1)}}$:* para $n$ grande, el término se comporta como $\frac{1}{\sqrt{2}\,n}$. Comparamos por cociente con $b_n = \frac{1}{n}$:

$$
\lim_{n \to \infty} \frac{1/\sqrt{n(2n + 1)}}{1/n} = \lim_{n \to \infty} \frac{n}{\sqrt{2n^2 + n}} = \lim_{n \to \infty} \frac{1}{\sqrt{2 + 1/n}} = \frac{1}{\sqrt{2}} \in (0, +\infty)
$$

Como $\sum \frac{1}{n}$ diverge, la serie original también diverge.

2. *Convergencia de la armónica alternada $\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n}$:* los valores absolutos forman $\sum \frac{1}{n}$, que diverge, luego no converge absolutamente. En cambio, $b_n = \frac{1}{n}$ es positiva, decreciente y tiende a $0$. Por Leibniz converge condicionalmente. Su suma vale $\ln 2$.

3. *Suma de la telescópica $\sum_{n=1}^{\infty} \frac{1}{n(n + 1)}$:* descomponiendo en fracciones simples, $\frac{1}{n(n + 1)} = \frac{1}{n} - \frac{1}{n + 1}$. La suma parcial vale $S_n = 1 - \frac{1}{n + 1}$, cuyo límite cuando $n \to \infty$ es $1$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con series y criterios de convergencia
> - **Confundir $a_n \to 0$ con convergencia:** es condición necesaria, nunca suficiente. La serie armónica $\sum 1/n$ tiende a cero término a término pero diverge a $+\infty$.
> - **Usar cociente o raíz cuando da $1$:** en ese caso el criterio no decide. En series de tipo algebraico ($\sum 1/n^\alpha$), usa comparación por cociente o criterio integral.
> - **Olvidar la monotonía en Leibniz:** alternar signo con $b_n \to 0$ no basta si $b_n$ no decrece. Por ejemplo, toma $b_{2k-1} = 1/k$ y $b_{2k} = 1/k^2$. La parte positiva diverge (armónica), pero la negativa converge (serie $p = 2$).
> - **Reordenar una serie condicional:** en $\sum (-1)^{n+1}/n = \ln 2$, agrupar dos negativos tras cada positivo baja la suma a $\frac{1}{2}\ln 2$. Solo la convergencia absoluta protege el valor frente a permutaciones.

Para elegir criterio en una serie no negativa: prueba primero $a_n \to 0$ (si falla, diverge). Si hay factoriales o potencias $n$-ésimas, usa cociente o raíz. Si dominan potencias y raíces de $n$, compara por cociente con $\sum 1/n^\alpha$. Si aparece $\ln n$ o formas integrables, aplica el criterio integral.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** define las series mediante sumas parciales y prueba la divergencia armónica por Cauchy. También usa el criterio integral (vía integrales impropias) y demuestra Leibniz con subsucesiones pares e impares. Aprovecha además $\sum 1/n! = e$ y $\sum (-1)^{n+1}/n = \ln 2$ para evaluar sumas desplazadas.
- **Señales y Sistemas (SSIT):** la **estabilidad BIBO** (toda entrada acotada genera salida acotada) exige **sumabilidad absoluta** de la respuesta al impulso $h[n]$ ($\sum_{n=-\infty}^{\infty} |h[n]| < \infty$) en [[sistemas-sli-respuesta-al-impulso-y-convolucion]]. Además, la región de convergencia de la [[transformada-z-bilateral-y-roc]] es la zona del **plano complejo** (números con parte real e imaginaria) donde $\sum |x[n] z^{-n}|$ converge absolutamente. Se calcula habitualmente mediante los criterios de la raíz o del cociente sobre series geométricas.
- **Análisis de Fourier y Procesado Digital de Señales (PDS):** las **series de Fourier** (descomposición de señales periódicas en senos y cosenos) de ondas con saltos decaen como $1/n$ y convergen condicionalmente. Eso explica las **oscilaciones de Gibbs** (rebotes junto a cada salto) y obliga a cuidar el intercambio entre sumas e integrales.

## Conceptos Relacionados

- [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] — Define la convergencia de la sucesión de sumas parciales, el teorema de monotonía, las subsucesiones y el criterio de Cauchy que gobiernan toda serie.
- [[polinomio-de-taylor-e-infinitesimos]] — Aporta el desarrollo de $e^x$ que fija $\sum_{n=0}^{\infty} 1/n! = e$ y la noción de equivalencia asintótica empleada en comparación por cociente.
- [[convergencia-puntual-y-uniforme-de-funciones]] — Emplea series numéricas mayorantes $\sum M_n$ mediante el criterio $M$ de Weierstrass para garantizar convergencia absoluta y uniforme de series funcionales.
- [[series-de-potencias-y-analiticidad]] — Generaliza la serie geométrica a potencias de $(x - x_0)$ y aplica estos criterios numéricos en los extremos $x_0 \pm R$ del intervalo de convergencia.
- [[integrales-impropias-y-convergencia]] — Fundamenta el criterio integral de Cauchy-Maclaurin para decidir series positivas y comparte los criterios de comparación y convergencia absoluta.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Exige la convergencia absoluta de la respuesta al impulso ($\sum |h[n]| < \infty$) para garantizar que toda entrada acotada produzca salida acotada.
- [[transformada-z-bilateral-y-roc]] — Identifica la Región de Convergencia (ROC) con el dominio donde la serie geométrica bilateral $\sum x[n] z^{-n}$ converge absolutamente.
- [[map-calculo]] — Completa el cuarto bloque de Cálculo (Sucesiones y Series Numéricas) y prepara el paso a sucesiones y series funcionales.

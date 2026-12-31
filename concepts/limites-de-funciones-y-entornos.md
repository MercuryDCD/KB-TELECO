---
area: matematicas
subarea: fundamentos-del-analisis-real
secondary_areas:
  - senales-y-sistemas
  - circuitos-y-electronica
sources:
  - calculo
status: seed
aliases:
  - límite de una función
  - definición épsilon-delta
  - entorno reducido
  - punto de acumulación
  - límites laterales
  - límites en el infinito
  - teorema del encajonamiento
  - indeterminaciones
prerequisites:
  - "[[numeros-reales-supremo-y-cardinalidad]]"
  - "[[funciones-reales-y-propiedades-globales]]"
updated: 2026-12-22
---

# Límites de Funciones y Entornos

Este concepto abre el análisis local de las curvas construidas en [[funciones-reales-y-propiedades-globales]] sobre la recta continua de [[numeros-reales-supremo-y-cardinalidad]]. Evaluar una fórmula falla cuando miramos el borde de un hueco o nos alejamos sin tope. El **límite** mide hacia qué altura se dirigen las salidas al acercarse la entrada a un punto, aunque falte en su **dominio** (entradas válidas). Dominar esta idea desbloquea [[continuidad-y-teoremas-sobre-intervalos]], las derivadas y el estudio a largo plazo (**análisis asintótico**) de sistemas.

## Intuición e Invariante

El límite de una función indica a qué valor se aproximan sus salidas cuando la entrada se acerca a un punto objetivo. No importa qué ocurra exactamente en ese punto. Se apoya en la cercanía mutua de franjas abiertas alrededor de la entrada y de la salida esperada.

Recuerda de [[numeros-reales-supremo-y-cardinalidad]] que los números reales no dejan huecos. Además, permiten medir distancias entre dos puntos mediante el valor absoluto (magnitud sin signo) de su resta. De [[funciones-reales-y-propiedades-globales]] retomamos que una función real asigna una única altura a cada entrada válida de su dominio.

Imagina la velocidad de un vehículo justo antes de pasar por un radar averiado que borra la lectura del segundo cinco. Mirando los instantes cercanos —$4{,}9\,\text{s}$, $4{,}99\,\text{s}$, $5{,}01\,\text{s}$— ves que el velocímetro apunta hacia $80\,\text{km/h}$. El dato del segundo cinco ni siquiera hace falta para predecir esa tendencia. Algo parecido pasa con $(x^2 - 1)/(x - 1)$ cuando $x$ se acerca a $1$. En $x = 1$ no podemos dividir por cero, pero en $0{,}999$ o $1{,}001$ el cociente da $1{,}999$ y $2{,}001$, tendiendo a $2$.

El invariante central separa **dónde miras** de **qué pasa en el centro**. El límite solo depende del vecindario inmediato alrededor del objetivo, nunca de su valor aislado. Si acercarte por la izquierda y por la derecha apunta a alturas distintas, la tendencia única no existe.

## Formalismo Canónico

Para precisar la cercanía sobre la recta real definimos primero las vecindades de un número. Después vemos cuándo un punto tiene vecinos pegados a él y el criterio formal de límite. Reutilizamos los símbolos $\in \mathbb{R}$ (*pertenece a los reales*), $\subseteq$ (*subconjunto contenido en*), $\forall$ (*para todo*), $\exists$ (*existe*) y $\cup$ (*unión*). También distinguimos el intervalo $(a, b)$ sin extremos de $[a, b]$ con extremos.

> [!note] Entornos, geometría de intervalos (topología básica) y puntos de acumulación
> - **Entorno de $a$:** dado un centro $a \in \mathbb{R}$ y un radio $r > 0$, es el intervalo abierto $(a - r, a + r)$.
> - **Entorno reducido (perforado o punteado) de $a$:** excluye el centro, formando $(a - r, a) \cup (a, a + r)$, es decir, $0 < |x - a| < r$.
> - **Punto de acumulación:** $a \in \mathbb{R}$ es punto de acumulación de $A \subseteq \mathbb{R}$ si todo entorno reducido suyo contiene algún elemento de $A$. Equivale a pedir que $\forall r > 0,\; \exists x \in A$ con $0 < |x - a| < r$.
> - **Conjunto abierto y conjunto cerrado:** $A \subseteq \mathbb{R}$ es **abierto** si cada punto suyo cabe en un entorno contenido en $A$, como $(a, b)$. Es **cerrado** si contiene todos sus puntos de acumulación, como $[a, b]$ o un punto aislado $\{x\}$.

Para estudiar el límite cerca de $a$, ese punto debe ser punto de acumulación del dominio $\operatorname{dom}(f)$ (esté o no dentro de él). La definición épsilon-delta plantea un reto usando $\iff$ (*equivale a*) y $\implies$ (*implica*). Fijada cualquier tolerancia vertical $\varepsilon > 0$ alrededor del candidato $l$, debe existir un margen horizontal $\delta > 0$ que encierre las salidas dentro de esa banda.

$$
\lim_{x \to a} f(x) = l \iff \forall \varepsilon > 0,\; \exists \delta > 0 \text{ tal que } \forall x \in \operatorname{dom}(f),\; \big(0 < |x - a| < \delta \implies |f(x) - l| < \varepsilon\big)
$$

Para negar que el límite sea $l$, invertimos los **cuantificadores** (las reglas «para todo» y «existe»). Basta encontrar una tolerancia $\varepsilon > 0$ tal que, para todo margen $\delta > 0$, algún $x \in \operatorname{dom}(f)$ con $0 < |x - a| < \delta$ salga de la banda ($|f(x) - l| \ge \varepsilon$).

![[assets/limites-de-funciones-y-entornos-epsilon-delta.svg]]

Cuando el límite finito existe, es **único**. Además, permite operar algebraicamente con las tendencias de dos funciones sin repetir la prueba $\varepsilon\text{-}\delta$.

> [!important] Aritmética de límites y límites laterales
> Sean $\lim_{x \to a} f(x) = l$ y $\lim_{x \to a} g(x) = m$ con $l, m \in \mathbb{R}$:
> - **Linealidad y producto:** $\lim_{x \to a} (f \pm g)(x) = l \pm m$ y $\lim_{x \to a} (fg)(x) = lm$.
> - **Cociente:** si $m \neq 0$, entonces $\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{l}{m}$.
> - **Composición (aplicar una función tras otra):** si $\lim_{x \to a} f(x) = b$, $\lim_{y \to b} g(y) = l$ y $g(b) = l$ (sin salto ni hueco en $b$), entonces $\lim_{x \to a} g(f(x)) = l$.
> - **Límites laterales:** $\lim_{x \to a^-} f(x) = l$ usa $0 < a - x < \delta$ (por la izquierda) y $\lim_{x \to a^+} f(x) = l$ usa $0 < x - a < \delta$ (por la derecha). Si $a$ es punto de acumulación de $\operatorname{dom}(f)$ por ambos lados, vale:
>   - $\lim_{x \to a} f(x) = l \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = l$.

Los límites laterales resultan indispensables cuando la fórmula cambia a trazos. También sirven cuando el dominio solo rodea a $a$ por un lado, como en $\sqrt{x}$ cerca de $0^+$.

Para describir crecimientos sin cota o tendencias lejanas sustituimos las vecindades acotadas por umbrales reales:

> [!note] Límites infinitos, en el infinito e indeterminaciones
> - **Límite infinito en un punto:** $\lim_{x \to a} f(x) = +\infty$ si $\forall M > 0,\; \exists \delta > 0$ tal que $\forall x \in \operatorname{dom}(f),\; 0 < |x - a| < \delta \implies f(x) > M$ (y $f(x) < -M$ para $-\infty$). La función **diverge** (crece sin tope en lugar de estabilizarse).
> - **Límite finito en el infinito:** $\lim_{x \to +\infty} f(x) = l$ si $\forall \varepsilon > 0,\; \exists P > 0$ tal que $\forall x \in \operatorname{dom}(f),\; x > P \implies |f(x) - l| < \varepsilon$. Para $-\infty$ pedimos $\exists Q < 0$ con $x < Q$.
> - **Aritmética extendida e indeterminaciones:** si los signos son coherentes, valen reglas como $(+\infty) + l = +\infty$ o $\frac{l}{\pm\infty} = 0$. Quedan **indeterminadas** siete formas que dependen de la rapidez relativa de cambio:
>   - $\frac{0}{0}, \quad \frac{\infty}{\infty}, \quad \infty - \infty, \quad 0 \cdot \infty, \quad 1^\infty, \quad \infty^0, \quad 0^0$.

Dos herramientas resuelven límites donde el álgebra directa falla por oscilación o cancelación. Son el **teorema del encajonamiento** y el producto de un **infinitésimo** (función que tiende a cero) por una **función acotada** (entre topes finitos).

> [!tip] Encajonamiento (sándwich) y producto por función acotada
> - **Desigualdad en el límite:** si $f(x) \le g(x)$ en un entorno reducido de $a$ y ambos límites existen, entonces $\lim_{x \to a} f(x) \le \lim_{x \to a} g(x)$.
> - **Teorema del encajonamiento:** si $g(x) \le f(x) \le h(x)$ en un entorno reducido de $a$ y $\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = l$, entonces $\lim_{x \to a} f(x) = l$.
> - **Cero por acotada:** si $\lim_{x \to a} f(x) = 0$ y existe $M > 0$ con $|g(x)| < M$ en un entorno reducido de $a$, entonces $\lim_{x \to a} f(x)g(x) = 0$.

La prueba de "cero por acotada" muestra cómo elegir $\delta$. Dado $\varepsilon > 0$, como $|g(x)| < M$ para $0 < |x - a| < r$ y $f(x) \to 0$, existe $\delta_0 > 0$ con $0 < |x - a| < \delta_0 \implies |f(x)| < \varepsilon / M$. Tomando $\delta = \min\{r, \delta_0\}$ valen ambas cotas y $|f(x)g(x)| < M \cdot (\varepsilon / M) = \varepsilon$.

**Ejemplos resueltos (cálculo $\varepsilon\text{-}\delta$ y encajonamiento):**

1. *Demuestra por definición que $\lim_{x \to 1} \frac{1}{x + 1} = \frac{1}{2}$:* calculamos la diferencia al candidato:

$$
\left|\frac{1}{x + 1} - \frac{1}{2}\right| = \left|\frac{1 - x}{2(x + 1)}\right| = \frac{|x - 1|}{2|x + 1|}
$$

Primero acotamos $|x - 1| < 1$ para alejar el denominador de cero. Esto da $0 < x < 2$, luego $2|x + 1| > 2$. Así, para $0 < |x - 1| < 1$ obtenemos $\left|f(x) - \frac{1}{2}\right| < \frac{|x - 1|}{2} < |x - 1|$. Dado $\varepsilon > 0$, elegimos $\delta = \min\{1, \varepsilon\}$ (el menor de ambos). Si $0 < |x - 1| < \delta$, entonces $|x - 1| < \varepsilon$ y $\left|f(x) - \frac{1}{2}\right| < \varepsilon$.

2. *Calcula $\lim_{x \to 0} x \sin\left(\frac{1}{x}\right)$:* el factor $\sin(1/x)$ oscila entre $-1$ y $1$ sin límite en $0$. Aun así cumple $|\sin(1/x)| \le 1$ para todo $x \neq 0$, luego $-|x| \le x\sin(1/x) \le |x|$. Como $\lim_{x \to 0} (-|x|) = \lim_{x \to 0} |x| = 0$, el encajonamiento garantiza $\lim_{x \to 0} x\sin(1/x) = 0$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos al calcular y demostrar límites
> - **Evaluar en el centro en lugar del entorno reducido:** que $f(a)$ esté desplazado o falte no altera $\lim_{x \to a} f(x)$. Al revés, que exista el límite $l$ tampoco obliga a que $f(a) = l$.
> - **Separar $\lim (f + g)$ sin comprobar existencia:** la suma $\sin(1/x) + (-\sin(1/x))$ tiende a $0$ en $x = 0$. Sin embargo, ninguno de los sumandos tiene límite por separado.
> - **Confundir $1^\infty$ con $1$:** en $(1 + 1/x)^x$ cuando $x \to +\infty$, la base tiende a $1$ y el exponente a $+\infty$. El equilibrio entre ambos produce el número $e$, no $1$.
> - **Olvidar el signo al dividir por cero:** en $1/x$ cerca de $x = 0$, los límites laterales valen $-\infty$ y $+\infty$. Como tienen signos opuestos, no existe límite único ni siquiera como infinito con signo.

Al diseñar pruebas $\varepsilon\text{-}\delta$, fija primero una cota auxiliar sencilla (como $|x - a| < 1$ o $|x - a| < |a|/2$) para controlar los factores del denominador. Después toma $\delta$ como el mínimo entre esa cota y la expresión en función de $\varepsilon$.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** introduce los entornos $(a - r, a + r)$ y la geometría básica de $\mathbb{R}$ antes de definir el límite $\varepsilon\text{-}\delta$. Emplea a veces las flechas $x \uparrow a$ y $x \downarrow a$ para límites laterales, además de $x \to a^-$ y $x \to a^+$. En textos de apoyo también escribe $V_r(a)$ para entornos de radio $r$.
- **Señales y Sistemas (SSIT):** estudia el límite $t \to +\infty$ para distinguir el régimen transitorio (fase inicial de ajuste) del régimen permanente (comportamiento final estable). También usa límites de pulsos estrechos ($\Delta \to 0$) para construir la delta de Dirac (impulso ideal de área unitaria) en [[senales-basicas-impulso-escalon-y-exponenciales]].
- **Circuitos y Electrónica:** aplica límites $t \to 0^+$ y $t \to +\infty$ en [[circuitos-de-primer-orden-rc-y-rl]]. Con ellos determina las condiciones iniciales justo tras conmutar y el estado estacionario de condensadores y bobinas.

## Conceptos Relacionados

- [[numeros-reales-supremo-y-cardinalidad]] — Aporta el valor absoluto como medida de distancia, la propiedad arquimediana, los entornos abiertos y la definición de punto de acumulación sobre $\mathbb{R}$.
- [[funciones-reales-y-propiedades-globales]] — Proporciona las funciones elementales, su dominio y operaciones algebraicas sobre las que se evalúan límites e indeterminaciones.
- [[continuidad-y-teoremas-sobre-intervalos]] — Exige que el límite en cada punto exista y coincida exactamente con el valor de la función, desbloqueando Bolzano y Weierstrass.
- [[derivabilidad-recta-tangente-y-reglas]] — Formula el cociente incremental y la recta tangente como un límite cuando el desplazamiento entre dos puntos tiende a cero.
- [[polinomio-de-taylor-e-infinitesimos]] — Mide con precisión el orden de pequeñez de funciones que tienden a cero para reemplazarlas dentro de productos y cocientes de límites.
- [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] — Traslada el lenguaje de entornos, el encajonamiento y la cercanía $\varepsilon$ al dominio discreto $\mathbb{N}$ mediante la caracterización secuencial de límites.
- [[integral-de-riemann-y-aplicaciones]] — Emplea el lenguaje de cercanía $\varepsilon$ para formular el criterio de integrabilidad de Darboux sobre particiones cada vez más finas.
- [[integrales-impropias-y-convergencia]] — Aplica los límites en el infinito y los límites laterales para extender la integral de Riemann a dominios infinitos y asíntotas verticales.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Utiliza límites laterales en saltos de señales como el escalón unitario y límites de pulsos de área unitaria para modelar impulsos.
- [[circuitos-de-primer-orden-rc-y-rl]] — Emplea límites laterales iniciales ($t \to 0^+$) y asintóticos ($t \to +\infty$) para fijar el arranque y el equilibrio estacionario de redes dinámicas.
- [[map-calculo]] — Sitúa los entornos, la definición $\varepsilon\text{-}\delta$ y la aritmética de límites al inicio del segundo bloque de Cálculo.

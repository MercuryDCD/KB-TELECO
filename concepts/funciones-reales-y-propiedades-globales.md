---
area: matematicas
subarea: fundamentos-del-analisis-real
secondary_areas:
  - senales-y-sistemas
sources:
  - calculo
status: seed
aliases:
  - funciones reales
  - dominio y recorrido
  - composición de funciones
  - función inversa
  - paridad par e impar
  - monotonicidad
  - concavidad y convexidad
  - funciones hiperbólicas
prerequisites:
  - "[[teoria-de-conjuntos-y-funciones]]"
  - "[[numeros-reales-supremo-y-cardinalidad]]"
updated: 2026-12-21
---

# Funciones Reales y Propiedades Globales

Con el continuo de [[numeros-reales-supremo-y-cardinalidad]] y el concepto general de correspondencia de [[teoria-de-conjuntos-y-funciones]], ya podemos modelar cómo varía una magnitud real respecto a otra. Las **funciones reales de una variable real** representan esa relación como curvas en el plano. Sus rasgos globales muestran dónde existen, si suben o bajan sin retroceder, qué simetrías guardan y cuándo admiten función inversa. Este catálogo elemental prepara el estudio de límites y derivadas y alimenta directamente las [[senales-continuas-discretas-y-transformaciones]].

## Intuición e Invariante

Una función real asigna a cada entrada válida un único número real de salida. Así dibuja una curva que nunca se dobla sobre sí misma en vertical. Sus rasgos globales muestran su simetría, crecimiento, límites de altura y curvatura. Además, revelan cuándo puede invertirse antes de calcular un límite.

Recuerda de [[teoria-de-conjuntos-y-funciones]] que una función asigna una salida única a cada entrada válida, y que solo las **biyecciones** (emparejamientos uno a uno) tienen inversa. De [[numeros-reales-supremo-y-cardinalidad]] conservamos las cotas superior e inferior para comprobar si las salidas quedan encerradas entre dos topes.

Piensa en un sensor que mide la temperatura de un circuito instante a instante. En cada segundo exacto el termómetro marca una sola temperatura, nunca dos valores a la vez. Sin embargo, puede marcar $25\,^\circ\text{C}$ por la mañana y repetirlos por la tarde. Si solo conoces la lectura, no sabes a qué hora ocurrió. Para invertir el registro de forma única debes restringir el reloj a un tramo donde la temperatura solo suba o solo baje sin repetir valores.

El invariante central separa dos decisiones que suelen confundirse: **la fórmula algebraica** frente al **recorte de entradas y salidas**. La fórmula fija el dibujo de la curva. En cambio, elegir qué entradas aceptas y qué conjunto de llegada consideras decide si está acotada o admite inversa. Cuando es invertible, su gráfica se refleja respecto a la diagonal.

## Formalismo Canónico

Definimos una función real mediante su conjunto de puntos en el plano $\mathbb{R}^2$ (su **grafo**). Luego fijamos las operaciones para combinarla e invertirla.

> [!note] Función real, dominio, codominio, composición e inversa
> - **Grafo y regla vertical:** una **función real** $f$ es un conjunto de pares $(x, y) \in \mathbb{R}^2$ tal que si $(x, y) \in f$ y $(x, z) \in f$, entonces $y = z$. Ninguna recta vertical corta su gráfica en más de un punto; escribimos $y = f(x)$.
> - **Dominio, codominio y recorrido:** el **dominio** $\operatorname{dom}(f)$ reúne los $x$ con salida definida (por defecto, el mayor subconjunto real donde la fórmula vale). El **codominio** es el conjunto de llegada declarado; el **recorrido** o **imagen** $\operatorname{Im}(f)$ reúne las salidas $y = f(x)$ realmente alcanzadas.
> - **Aritmética y composición:** $f \pm g$ y $fg$ se definen en la intersección $\operatorname{dom}(f) \cap \operatorname{dom}(g)$ (entradas válidas en ambas), y $f/g$ excluye donde $g(x) = 0$. La **composición** $(g \circ f)(x) = g(f(x))$ aplica primero $f$ y luego $g$ cuando $x \in \operatorname{dom}(f)$ y $f(x) \in \operatorname{dom}(g)$.
> - **Función inversa:** si $f: A \to B$ es biyectiva —inyectiva (no repite salidas) y sobreyectiva (cubre todo $B = \operatorname{Im}(f)$)—, existe $f^{-1}: B \to A$. Cumple $f^{-1}(f(x)) = x$ y $f(f^{-1}(y)) = y$, y su gráfica refleja la de $f$ respecto a la recta $y = x$.

Para estudiar el comportamiento global de $f$ sobre un tramo simétrico $I \subseteq \operatorname{dom}(f)$ usamos cuatro propiedades cualitativas:

> [!important] Propiedades globales: simetría, monotonía, acotación y curvatura
> - **Paridad (en dominio simétrico, $-x \in I$ si $x \in I$):** $f$ es **par** si $f(-x) = f(x)$ (simétrica respecto al eje vertical) e **impar** si $f(-x) = -f(x)$ (simétrica respecto al origen). Toda función sobre un dominio simétrico se descompone de forma única en suma de parte par e impar:
>   - $f(x) = f_{\text{par}}(x) + f_{\text{impar}}(x), \qquad f_{\text{par}}(x) = \frac{f(x) + f(-x)}{2}, \quad f_{\text{impar}}(x) = \frac{f(x) - f(-x)}{2}$.
> - **Monotonía:** $f$ es **creciente** si $x_1 < x_2 \implies f(x_1) \le f(x_2)$ y **estrictamente creciente** si $f(x_1) < f(x_2)$. Es **decreciente** si invierte el orden ($\ge$, y $>$ en el caso estricto). Toda función estrictamente monótona en un intervalo es inyectiva y admite inversa sobre su imagen.
> - **Acotación:** llamamos $f(A)$ al conjunto de todos los valores $f(x)$ al recorrer $x \in A$. $f$ está **acotada** en $A$ si existe $M > 0$ con $|f(x)| \le M$ para todo $x \in A$. Sus topes óptimos son el **supremo** (menor tope superior) $\sup_{x \in A} f(x)$ y el **ínfimo** (mayor tope inferior) $\inf_{x \in A} f(x)$.
> - **Convexidad ($\cup$) y concavidad ($\cap$):** $f$ es **convexa** en un intervalo $I$ si el segmento que une dos puntos (la cuerda secante) nunca queda por debajo de la curva. Es **cóncava** si la cuerda nunca queda por encima. Para cualesquiera $x, y \in I$ y $\alpha \in [0, 1]$:
>   - Convexa ($\cup$): $f\big((1 - \alpha)x + \alpha y\big) \le (1 - \alpha)f(x) + \alpha f(y)$.
>   - Cóncava ($\cap$): $f\big((1 - \alpha)x + \alpha y\big) \ge (1 - \alpha)f(x) + \alpha f(y)$.

Las **funciones elementales** nacen al combinar cinco familias básicas mediante aritmética y composición:

| Familia | Forma canónica | Dominio e imagen típicos | Rasgos clave e inversa |
| :--- | :--- | :--- | :--- |
| **Polinómicas y racionales** | $P(x) = \sum_{k=0}^n a_k x^k$, $R(x) = P(x)/Q(x)$ | $\mathbb{R}$ en polinomios; $\mathbb{R} - \{Q(x)=0\}$ en racionales | Tendencia dada por el grado mayor; rectas asíntotas (aproximaciones límite) en raíces de $Q$ |
| **Potencias** | $x^n$, $x^{1/n}$, $x^\alpha = e^{\alpha\ln x}$ ($\alpha \in \mathbb{R}$) | $\mathbb{R}$ si $n \in \mathbb{N}$; $[0, +\infty)$ en $x^{1/n}$ ($n$ par); $(0, +\infty)$ si $\alpha \in \mathbb{R}$ | Si $n$ es par, $x^n$ exige restringir $x \ge 0$ para invertir con $x^{1/n}$ |
| **Exponencial y logaritmo** | $a^x = e^{x\ln a}$ ($a > 0$), $\log_a x = \frac{\ln x}{\ln a}$ | $e^x: \mathbb{R} \to (0, +\infty)$; $\ln x$ (base $e$): $(0, +\infty) \to \mathbb{R}$ | Estrictamente monótonas y mutuamente inversas; $e^x$ convexa ($\cup$), $\ln x$ cóncava ($\cap$) |
| **Trigonométricas** | $\sin x$, $\cos x$, $\tan x = \frac{\sin x}{\cos x}$ | $\sin, \cos: \mathbb{R} \to [-1, 1]$; $\tan$ excluye $\frac{\pi}{2} + k\pi$ | Periódicas ($2\pi$ o $\pi$); inversas $\arcsin$, $\arccos$, $\arctan$ en tramos biyectivos |
| **Hiperbólicas** | $\sinh x = \frac{e^x - e^{-x}}{2}$, $\cosh x = \frac{e^x + e^{-x}}{2}$, $\tanh x = \frac{\sinh x}{\cosh x}$ | $\sinh: \mathbb{R} \to \mathbb{R}$; $\cosh: \mathbb{R} \to [1, +\infty)$; $\tanh: \mathbb{R} \to (-1, 1)$ | Identidad $\cosh^2 x - \sinh^2 x = 1$; $\cosh x$ par y convexa; $\sinh x$, $\tanh x$ impares |

Para invertir las funciones trigonométricas recortamos su dominio a una rama (tramo biyectivo sin repeticiones). Así, $\sin: [-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1, 1]$ define $\arcsin x$, $\cos: [0, \pi] \to [-1, 1]$ define $\arccos x$, y $\tan: (-\frac{\pi}{2}, \frac{\pi}{2}) \to \mathbb{R}$ define $\arctan x$.

![[assets/funciones-reales-y-propiedades-globales-elementales.svg]]

**Ejemplo resuelto (análisis global e inversa explícita de $\tanh x$):** estudia la función $h(x) = \frac{e^x - e^{-x}}{e^x + e^{-x}} = \tanh x$:

1. **Dominio y paridad:** como $e^x + e^{-x} \ge 2 > 0$ siempre, vale $\operatorname{dom}(h) = \mathbb{R}$. Además, $h(-x) = \frac{e^{-x} - e^x}{e^{-x} + e^x} = -h(x)$, luego $h$ es **impar**.
2. **Acotación y monotonía:** reescribimos $h(x) = 1 - \frac{2}{e^{2x} + 1}$. Como $e^{2x} > 0$, la fracción $\frac{2}{e^{2x} + 1}$ pertenece a $(0, 2)$ y $\operatorname{Im}(h) = (-1, 1)$. Así, $h$ es acotada ($\sup h = 1$, $\inf h = -1$, sin máximo ni mínimo). Si $x_1 < x_2$, entonces $e^{2x_1} < e^{2x_2}$ reduce esa fracción y da $h(x_1) < h(x_2)$: es **estrictamente creciente**.
3. **Inversa explícita:** despejamos $x$ en $y = 1 - \frac{2}{e^{2x} + 1}$ para $y \in (-1, 1)$:

$$
e^{2x} + 1 = \frac{2}{1 - y} \;\implies\; e^{2x} = \frac{1 + y}{1 - y} \;\implies\; h^{-1}(y) = \operatorname{artanh}(y) = \frac{1}{2}\ln\left(\frac{1 + y}{1 - y}\right)
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con funciones reales e inversas
> - **Confundir $f^{-1}(x)$ con $1/f(x)$:** $f^{-1}$ indica la función inversa respecto a la composición, nunca el recíproco multiplicativo $(f(x))^{-1}$. Así, $\sin^{-1}(x)$ denota $\arcsin(x)$, mientras que $1/\sin(x)$ es la cosecante $\csc(x)$.
> - **Simplificar $\arcsin(\sin x) = x$ fuera de rama:** la cancelación solo vale dentro del tramo elegido $[-\frac{\pi}{2}, \frac{\pi}{2}]$. Para $x = \pi$ resulta $\arcsin(\sin\pi) = \arcsin(0) = 0 \neq \pi$.
> - **Olvidar restricciones de dominio al operar:** $\ln(x^2 - 1)$ y $\ln(x - 1) + \ln(x + 1)$ son funciones distintas. La primera existe en $(-\infty, -1) \cup (1, +\infty)$ y la segunda solo en $(1, +\infty)$.
> - **Usar base negativa en potencias variables:** la expresión $u(x)^{v(x)} = e^{v(x)\ln u(x)}$ exige estrictamente base positiva $u(x) > 0$.

Ten cuidado también con la convención de curvatura en español. Muchos textos de análisis llaman *convexa* a la forma en copa ($\cup$) y *cóncava* a la cúpula ($\cap$). Otros libros escolares escriben *cóncava hacia arriba* o *hacia abajo*. Verifica siempre la desigualdad de la cuerda secante.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** define cada función por su grafo y caracteriza concavidad/convexidad con cuerdas secantes antes de derivar. Amplía los manuales clásicos de análisis (Spivak y Salas) incorporando las funciones hiperbólicas desde el bloque inicial.
- **Señales y Sistemas (SSIT):** interpreta las funciones reales como señales continuas $x(t)$ en [[senales-continuas-discretas-y-transformaciones]]. Explota la descomposición par/impar, la acotación de amplitud y los escalados y desplazamientos del eje temporal $x(at + b)$.
- **Circuitos y Electrónica:** usa exponenciales reales decrecientes $e^{-t/\tau}$ para describir descargas de redes sin fuente (transitorios de primer orden). También aplica logaritmos en decibelios (escala logarítmica de potencia y amplitud) para comprimir rangos de ganancia.

## Conceptos Relacionados

- [[teoria-de-conjuntos-y-funciones]] — Aporta la definición abstracta de aplicación, composición, imagen directa/inversa y criterios generales de inyectividad y sobreyectividad.
- [[numeros-reales-supremo-y-cardinalidad]] — Proporciona el conjunto $\mathbb{R}$, los intervalos y los conceptos de cota, supremo, ínfimo, máximo y mínimo aplicados al recorrido de $f$.
- [[numeros-complejos-euler-y-raices]] — Extiende $\sin x$, $\cos x$ y $e^x$ al dominio complejo mediante la fórmula de Euler, conectando las funciones trigonométricas con las hiperbólicas ($\cos(ix) = \cosh x$).
- [[senales-continuas-discretas-y-transformaciones]] — Reinterpreta las funciones reales como señales temporales $x(t)$ y traslada la descomposición par/impar y los escalados del eje independiente al procesado de señales.
- [[limites-de-funciones-y-entornos]] — Analiza el comportamiento local de estas funciones elementales cerca de huecos, asíntotas y extremos del dominio mediante entornos arbitrariamente pequeños.
- [[continuidad-y-teoremas-sobre-intervalos]] — Combina la monotonía estricta y la acotación aquí estudiadas con la continuidad sobre intervalos para garantizar ceros, extremos absolutos e inversas continuas.
- [[derivabilidad-recta-tangente-y-reglas]] — Introduce la regla de la cadena y el teorema de la derivada de la función inversa sobre las familias elementales aquí catalogadas.
- [[polinomio-de-taylor-e-infinitesimos]] — Aproxima localmente las funciones elementales mediante polinomios y aprovecha la paridad par o impar para anular la mitad de sus términos alrededor de cero.
- [[map-calculo]] — Sitúa el catálogo elemental y las propiedades globales al cierre del primer bloque de Cálculo, justo antes de estudiar límites y continuidad.

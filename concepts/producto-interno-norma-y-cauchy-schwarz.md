---
area: matematicas
subarea: geometria-euclidea-y-espectral
secondary_areas:
  - senales-y-sistemas
  - circuitos-y-electronica
  - fisica
sources: [algebra]
status: seed
aliases:
  - producto interno
  - producto escalar
  - producto hermítico
  - espacio euclídeo
  - espacio hermítico
  - matriz de Gram
  - matriz métrica
  - norma
  - norma inducida
  - norma de Frobenius
  - desigualdad de Cauchy-Schwarz
  - desigualdad triangular
  - distancia entre vectores
  - ángulo entre vectores
  - teorema de Pitágoras
prerequisites:
  - "[[espacios-y-subespacios-vectoriales]]"
  - "[[coordenadas-espacio-fila-y-cambio-de-base]]"
  - "[[matrices-especiales-y-determinantes]]"
updated: 2026-12-21
---

# Producto Interno, Norma y Cauchy-Schwarz

Los axiomas de [[espacios-y-subespacios-vectoriales]] permiten sumar vectores y multiplicarlos por números, y las [[coordenadas-espacio-fila-y-cambio-de-base]] los traducen a listas numéricas. Sin embargo, esas reglas aún no permiten medir la longitud de una flecha, la distancia entre dos señales ni el ángulo que forman dos direcciones. El **producto interno** añade esa estructura geométrica. Con él y las matrices simétricas o hermíticas de [[matrices-especiales-y-determinantes]], formamos la **matriz de Gram** (la tabla de productos entre vectores de una base). De él nacen la **norma**, el **ángulo** y la **desigualdad de Cauchy-Schwarz**, puerta directa hacia [[ortogonalidad-proyecciones-y-gram-schmidt]] y las medidas de [[energia-potencia-y-parametros-de-senal]].

## Intuición e Invariante

Un producto interno toma dos vectores y devuelve un número que mide cuánto apuntan en la misma dirección y cuán grandes son. A partir de él definimos la longitud (norma) de cada vector, la distancia entre dos puntos y el ángulo que los separa. La desigualdad de Cauchy-Schwarz fija un techo infranqueable: esa coincidencia nunca supera el producto de ambas longitudes.

Recuerda de [[espacios-y-subespacios-vectoriales]] que un espacio vectorial reúne objetos (como flechas, matrices o polinomios) que podemos sumar y estirar por números. Recuerda también de [[coordenadas-espacio-fila-y-cambio-de-base]] que una base fija traduce cualquier vector abstracto a una lista ordenada de pesos. Además, en [[matrices-especiales-y-determinantes]] vimos que una matriz simétrica (o hermítica) conserva su forma al trasponer (y conjugar).

Imagina que empujas un carro hacia el este con una fuerza de dos newtons. Otro compañero tira a la vez hacia el noreste. No toda su fuerza ayuda a avanzar hacia el este, sino solo la sombra que su vector proyecta sobre tu dirección. Si tira exactamente hacia delante, colaboráis al cien por cien. Si tira perpendicularmente hacia el norte, su contribución hacia el este vale cero. Con flechas reales simples, multiplicar $(3, 0)$ por $(2, 2)$ da $3 \cdot 2 + 0 \cdot 2 = 6$, que equivale a la longitud $3$ por la sombra horizontal $2$.

El invariante central es que **la geometría real (longitudes, distancias y ángulos) no cambia al cambiar de base**. Aunque los números de la tabla métrica cambien cuando cambias de ejes, el producto interno entre dos vectores físicos permanece idéntico.

![[assets/producto-interno-norma-y-cauchy-schwarz-geometria.svg]]

## Formalismo Canónico

Definimos primero los axiomas del producto interno sobre números reales y complejos, junto con la matriz de Gram que lo calcula en cualquier base. Después construimos la norma inducida, demostramos la desigualdad de Cauchy-Schwarz y formalizamos la distancia, el ángulo y el teorema de Pitágoras.

### 1. Producto interno real y hermítico

> [!note] Axiomas del producto interno (espacio euclídeo y hermítico)
> Sea $V$ un espacio vectorial sobre un cuerpo $\mathbb{K}$ (conjunto numérico donde todo elemento distinto de cero tiene inverso). Un **producto interno** es una regla $\langle \cdot, \cdot \rangle: V \times V \to \mathbb{K}$ que cumple tres requisitos:
> 1. **Caso real ($\mathbb{K} = \mathbb{R}$, espacio euclídeo):** para todo $\vec{u}, \vec{v}, \vec{w} \in V$ y $a \in \mathbb{R}$:
>    - **Linealidad:** $\langle \vec{u}, \vec{v} + \vec{w} \rangle = \langle \vec{u}, \vec{v} \rangle + \langle \vec{u}, \vec{w} \rangle$ y $\langle \vec{u}, a\vec{v} \rangle = a\langle \vec{u}, \vec{v} \rangle$.
>    - **Simetría:** $\langle \vec{u}, \vec{v} \rangle = \langle \vec{v}, \vec{u} \rangle$ (el orden no altera el producto, luego también es lineal en el primer argumento).
>    - **Definido positivo:** $\langle \vec{u}, \vec{u} \rangle \ge 0$, y vale $\langle \vec{u}, \vec{u} \rangle = 0$ si y solo si $\vec{u} = \vec{0}$ (el vector nulo).
> 2. **Caso complejo ($\mathbb{K} = \mathbb{C}$, espacio hermítico):** mantenemos $\langle \vec{u}, a\vec{v} \rangle = a\langle \vec{u}, \vec{v} \rangle$ y definido positivo (con $\langle \vec{u}, \vec{u} \rangle \in \mathbb{R}$). Sin embargo, sustituimos la simetría por **simetría hermítica** ($\overline{z}$ denota el complejo conjugado, que invierte el signo de la parte imaginaria):
>    - $\langle \vec{u}, \vec{v} \rangle = \overline{\langle \vec{v}, \vec{u} \rangle}$.

Al combinar linealidad en el segundo argumento con simetría hermítica, sacar un escalar (número de $\mathbb{K}$) del primer argumento lo conjuga: $\langle a\vec{u}, \vec{v} \rangle = \overline{\langle \vec{v}, a\vec{u} \rangle} = \bar{a}\,\overline{\langle \vec{v}, \vec{u} \rangle} = \bar{a}\langle \vec{u}, \vec{v} \rangle$. Esa conjugación es indispensable para que $\langle \vec{u}, \vec{u} \rangle$ sea siempre un número real no negativo aunque $\vec{u}$ tenga entradas complejas. Además, por linealidad, $\langle \vec{u}, \vec{0} \rangle = \langle \vec{0}, \vec{u} \rangle = 0$ en ambos casos.

Los productos internos estándar en los principales espacios de telecomunicación son (donde $^T$ traspone un vector o matriz y $^+$ traspone y conjuga):

$$
\langle \vec{u}, \vec{v} \rangle_{\mathbb{R}^n} = \vec{u}^T \vec{v} = \sum_{i=1}^n u_i v_i, \qquad \langle \vec{u}, \vec{v} \rangle_{\mathbb{C}^n} = \vec{u}^+ \vec{v} = \sum_{i=1}^n \bar{u}_i v_i
$$

$$
\langle A, B \rangle_{M_{m\times n}} = \operatorname{tr}(A^+ B) = \sum_{i=1}^m \sum_{j=1}^n \bar{a}_{ij} b_{ij}, \qquad \langle f, g \rangle_{L^2} = \int_a^b r(x)\,\overline{f(x)}\,g(x)\,dx
$$

Aquí $M_{m\times n}$ son matrices de $m$ filas por $n$ columnas, y $\operatorname{tr}(\cdot)$ representa la **traza** (suma de la diagonal principal). El espacio $L^2$ reúne funciones de energía (integral cuadrática) finita en $[a, b]$, con **función peso** real positiva $r(x) > 0$. En $L^2$, $\langle f, f\rangle = 0$ identifica funciones que solo difieren en puntos aislados.

### 2. Expresión en una base y matriz de Gram

Sea $B = (\vec{e}_1, \dots, \vec{e}_n)$ una base ordenada de un espacio de dimensión finita $V$ (con un número finito $n$ de ejes). Sean $\vec{u} = \sum_{i=1}^n u_i \vec{e}_i$ y $\vec{v} = \sum_{j=1}^n v_j \vec{e}_j$ con columnas de coordenadas $(\vec{u})_B$ y $(\vec{v})_B$. Expandimos su producto por linealidad (conjugando el primer argumento si $\mathbb{K} = \mathbb{C}$):

$$
\langle \vec{u}, \vec{v} \rangle = \sum_{i=1}^n \sum_{j=1}^n \bar{u}_i v_j \langle \vec{e}_i, \vec{e}_j \rangle = (\vec{u})_B^+ G (\vec{v})_B, \qquad G = (g_{ij}) \text{ con } g_{ij} = \langle \vec{e}_i, \vec{e}_j \rangle
$$

En el caso real desaparece el conjugado, quedando $(\vec{u})_B^T G (\vec{v})_B$. La matriz $G \in M_{n \times n}(\mathbb{K})$ se llama **matriz métrica** o **matriz de Gram** de la base $B$. Es siempre simétrica en reales ($G^T = G$) o hermítica en complejos ($G^+ = G$), con determinante $\det(G) > 0$. Si cambiamos a otra base $B'$ con matriz de paso $P$ tal que $(\vec{u})_B = P(\vec{u})_{B'}$, obtenemos una **transformación congruente**:

$$
G' = P^T G P \quad (\text{caso real}), \qquad G' = P^+ G P \quad (\text{caso complejo})
$$

### 3. Norma, distancia, ángulo y desigualdad de Cauchy-Schwarz

> [!important] Axiomas de norma y norma inducida por un producto interno
> Una **norma** sobre un espacio vectorial $V$ (sobre $\mathbb{R}$ o $\mathbb{C}$) es una aplicación $\|\cdot\|: V \to \mathbb{R}$ que cumple:
> 1. **Positividad estricta:** $\|\vec{u}\| \ge 0$, y $\|\vec{u}\| = 0 \iff \vec{u} = \vec{0}$.
> 2. **Homogeneidad absoluta:** $\|a\vec{u}\| = |a|\,\|\vec{u}\|$ para todo escalar $a \in \mathbb{K}$ (valor absoluto en $\mathbb{R}$ o módulo complejo en $\mathbb{C}$).
> 3. **Desigualdad triangular:** $\|\vec{u} + \vec{v}\| \le \|\vec{u}\| + \|\vec{v}\|$.
>
> Todo producto interno induce automáticamente una norma (**norma inducida** o subordinada) y una **distancia** entre vectores:

$$
\|\vec{u}\| = \sqrt{\langle \vec{u}, \vec{u} \rangle}, \qquad d(\vec{u}, \vec{v}) = \|\vec{u} - \vec{v}\|, \qquad \hat{u} = \frac{\vec{u}}{\|\vec{u}\|} \;\; (\vec{u} \neq \vec{0},\; \|\hat{u}\| = 1)
$$

Para matrices con $\langle A, B \rangle = \operatorname{tr}(A^+ B)$, esta fórmula produce la **norma de Frobenius**: $\|A\|_F = \sqrt{\sum_{i,j} |a_{ij}|^2}$. El vector $\hat{u}$ se llama **vector unitario** (de longitud $1$) en la dirección de $\vec{u}$.

Para demostrar que $\sqrt{\langle \vec{u}, \vec{u} \rangle}$ satisface la desigualdad triangular necesitamos antes acotar el producto cruzado:

> [!tip] Desigualdad de Cauchy-Schwarz y definición de ángulo
> En cualquier espacio euclídeo o hermítico $V$, para todo $\vec{u}, \vec{v} \in V$ se cumple la **desigualdad de Cauchy-Schwarz**. La igualdad se alcanza **si y solo si $\vec{u}$ y $\vec{v}$ son linealmente dependientes** (uno es múltiplo escalar del otro o alguno es nulo). En espacios reales, esta cota deja el cociente dentro de $[-1, 1]$. Así define de forma única el **ángulo no orientado** $\theta \in [0, \pi]$ entre vectores no nulos:

$$
\big|\langle \vec{u}, \vec{v} \rangle\big| \le \|\vec{u}\|\,\|\vec{v}\|, \qquad \cos\theta = \frac{\langle \vec{u}, \vec{v} \rangle}{\|\vec{u}\|\,\|\vec{v}\|} \quad (\text{caso real},\; \theta \in [0, \pi])
$$

**Demostración breve de Cauchy-Schwarz y desigualdad triangular:** si $\vec{v} = \vec{0}$, ambos lados valen cero. Si $\vec{v} \neq \vec{0}$, restamos a $\vec{u}$ su componente paralela a $\vec{v}$ usando $c = \frac{\langle \vec{v}, \vec{u} \rangle}{\|\vec{v}\|^2}$. Así $\vec{w} = \vec{u} - c\vec{v}$ queda perpendicular a $\vec{v}$ ($\langle \vec{v}, \vec{w} \rangle = 0$). Calculamos su norma al cuadrado, que nunca es negativa:

$$
0 \le \|\vec{u} - c\vec{v}\|^2 = \langle \vec{u} - c\vec{v}, \vec{u} - c\vec{v} \rangle = \|\vec{u}\|^2 - \frac{|\langle \vec{u}, \vec{v} \rangle|^2}{\|\vec{v}\|^2} \quad \Longrightarrow \quad |\langle \vec{u}, \vec{v} \rangle|^2 \le \|\vec{u}\|^2 \|\vec{v}\|^2
$$

Tomando raíces cuadradas positivas se obtiene $|\langle \vec{u}, \vec{v} \rangle| \le \|\vec{u}\|\,\|\vec{v}\|$. A partir de ahí, para cualquier pareja $\vec{u}, \vec{v}$ expandimos $\|\vec{u} + \vec{v}\|^2$ (donde $\operatorname{Re}\{z\}$ extrae la parte real de un número complejo $z$):

$$
\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2\operatorname{Re}\langle \vec{u}, \vec{v} \rangle \le \|\vec{u}\|^2 + \|\vec{v}\|^2 + 2|\langle \vec{u}, \vec{v} \rangle| \le \big(\|\vec{u}\| + \|\vec{v}\|\big)^2
$$

De aquí sale el **Teorema de Pitágoras** real ($\mathbb{K} = \mathbb{R}$), donde $2\operatorname{Re}\langle \vec{u}, \vec{v} \rangle = 2\langle \vec{u}, \vec{v} \rangle$. Así, $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2$ **si y solo si $\langle \vec{u}, \vec{v} \rangle = 0$** (vectores ortogonales).

**Ejemplo resuelto (matriz de Gram, ángulo y Cauchy-Schwarz en $\mathbb{R}_2[x]$):** consideramos los polinomios reales de grado $\le 2$ en $[-1, 1]$ con base $B = (1, x, x^2)$. Definimos el producto interno integral $\langle p, q \rangle = \int_{-1}^1 p(x)q(x)\,dx$.

1. **Matriz de Gram $G$:** evaluamos las integrales $\int_{-1}^1 x^k\,dx = \frac{1 - (-1)^{k+1}}{k+1}$ ($2$ para $k=0$, $0$ para $k$ impar, $\frac{2}{3}$ para $k=2$, $\frac{2}{5}$ para $k=4$):

$$
G = \begin{pmatrix} 2 & 0 & \frac{2}{3} \\ 0 & \frac{2}{3} & 0 \\ \frac{2}{3} & 0 & \frac{2}{5} \end{pmatrix}
$$

2. **Cálculo sin integrales y ángulo entre $p(x)=1$ y $q(x)=x^2$:** sus coordenadas en $B$ son $(1, 0, 0)^T$ y $(0, 0, 1)^T$. Multiplicando por $G$ obtenemos $\langle 1, x^2 \rangle = g_{13} = \frac{2}{3}$, $\|1\| = \sqrt{2}$ y $\|x^2\| = \sqrt{\frac{2}{5}}$. El ángulo entre ambos polinomios cumple $\cos\theta = \frac{2/3}{\sqrt{2}\sqrt{2/5}} = \frac{\sqrt{5}}{3} \approx 0.745 < 1$. Respetando Cauchy-Schwarz ($\frac{2}{3} < \frac{2}{\sqrt{5}}$), resulta $\theta \approx 41.8^\circ$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con productos internos, normas y Pitágoras
> - **Aplicar producto interno euclídeo sobre $\mathbb{Z}_2$:** el cuerpo binario $\{0, 1\}$ carece de orden ($\ge 0$). Además permite vectores no nulos de producto nulo consigo mismos, como $(1, 1)\cdot(1, 1) = 1 + 1 = 0$. En $\mathbb{Z}_2^n$ no existen norma ni ángulo reales. Solo se usa la forma bilineal $\vec{u}^T \vec{v}$ (regla lineal en ambos vectores sin garantía de positividad) para paridad.
> - **Confundir dónde se aplica el complejo conjugado:** nosotros conjugamos el primer vector ($\langle \vec{u}, \vec{v} \rangle = \vec{u}^+ \vec{v}$). Algunos manuales conjugan el segundo ($\vec{u}^T \bar{\vec{v}}$). Nunca mezcles ambos criterios en la misma demostración, porque invierte qué lado saca escalares conjugados.
> - **Usar el teorema de Pitágoras real tal cual en espacios complejos:** en $\mathbb{C}^n$, la igualdad $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2$ equivale a $\operatorname{Re}\langle \vec{u}, \vec{v} \rangle = 0$. Basta con que el producto sea imaginario puro (como $u=1$ y $v=j$, donde $j = \sqrt{-1}$ es la unidad imaginaria), no nulo.
> - **Transformar la matriz de Gram como un endomorfismo ($P^{-1}GP$):** $G$ cambia por congruencia ($P^+ G P$). Nunca cambia por semejanza ($P^{-1}GP$, propia de operadores de un espacio en sí mismo). Solo coinciden cuando $P$ es ortogonal o unitaria (matrices que conservan longitudes, $P^+ = P^{-1}$).

No toda norma proviene de un producto interno. Por ejemplo, la suma de valores absolutos $\|\vec{x}\|_1 = \sum |x_i|$ y el máximo $\|\vec{x}\|_\infty = \max_i |x_i|$ son normas válidas. Sin embargo, incumplen la identidad del paralelogramo ($\|\vec{u}+\vec{v}\|^2 + \|\vec{u}-\vec{v}\|^2 = 2\|\vec{u}\|^2 + 2\|\vec{v}\|^2$) y no definen ángulo.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** conjuga el primer factor ($\langle a\vec{u}, \vec{v} \rangle = \bar{a}\langle \vec{u}, \vec{v} \rangle$) y llama matriz métrica a $G$. Además, distingue claramente entre congruencia $P^T G P$ y semejanza $P^{-1}MP$.
- **Señales y Sistemas ([[energia-potencia-y-parametros-de-senal]], [[autofunciones-sli-y-series-de-fourier]]):** identifica la energía de una señal continua $E_x = \int |x(t)|^2 dt$ con su norma al cuadrado $\|x\|_2^2$. Para la correlación cruzada (similitud entre dos señales desplazadas) o Fourier suele conjugar el segundo factor ($\int x(t) y^*(t)\,dt$, donde $y^*$ es el conjugado).
- **Circuitos y Potencia ([[potencia-compleja-y-valor-eficaz]]):** mide el aprovechamiento energético mediante el factor de potencia $\cos\varphi$. Coincide geométricamente con el coseno del ángulo entre los fasores (números complejos que resumen amplitud y fase) de tensión y corriente en el plano real.

## Conceptos Relacionados

- [[espacios-y-subespacios-vectoriales]] — Fija la estructura algebraica de suma y producto por escalares sobre la que se añade la geometría del producto interno.
- [[coordenadas-espacio-fila-y-cambio-de-base]] — Aporta las coordenadas $(\vec{u})_B$ y la matriz de paso $P$ que permiten expresar el producto interno como $(\vec{u})_B^+ G (\vec{v})_B$ y transformar $G' = P^+ G P$.
- [[matrices-especiales-y-determinantes]] — Caracteriza las matrices simétricas, hermíticas, ortogonales y unitarias que aparecen como matrices de Gram y en los cambios de base que conservan la norma.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Explota la condición $\langle \vec{u}, \vec{v} \rangle = 0$ para descomponer espacios, calcular proyecciones óptimas y fabricar bases donde $G = I$.
- [[energia-potencia-y-parametros-de-senal]] — Traduce la norma inducida al cuadrado de señales en tiempo continuo y discreto a energía total y potencia media.
- [[autofunciones-sli-y-series-de-fourier]] — Aplica productos internos con integrales complejas y la desigualdad de Cauchy-Schwarz en espacios de señales periódicas.
- [[potencia-compleja-y-valor-eficaz]] — Interpreta el factor de potencia $\cos\varphi$ entre fasores como el coseno del ángulo inducido por el producto escalar en el plano.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Aplica la norma euclídea para medir la rapidez y el producto escalar para proyectar la aceleración tangencial y demostrar que $\hat{u}_t \perp d\hat{u}_t/dt$.
- [[teoria-de-errores-y-propagacion-de-incertidumbres]] — Aplica la desigualdad de Cauchy-Schwarz para acotar el coeficiente de correlación lineal $|r| \le 1$ en ajustes por mínimos cuadrados.
- [[leyes-de-newton-y-dinamica-de-la-particula]] — Proyecta vectores de fuerza sobre ejes cartesianos, planos inclinados y la base intrínseca $(\hat{u}_t, \hat{u}_n)$.
- [[trabajo-energia-y-fuerzas-conservativas]] — Define el trabajo elemental $\vec{F}\cdot d\vec{r}$ y la potencia instantánea $\vec{F}\cdot\vec{v}$ mediante el producto escalar.
- [[sistemas-de-particulas-y-colisiones]] — Sustenta la expansión cuadrática de la energía cinética que separa traslación global y energía interna (teorema de König).
- [[carga-ley-de-coulomb-y-campo-electrico]] — Aporta los vectores unitarios radiales y las proyecciones axiales por simetría al calcular campos eléctricos de distribuciones continuas.
- [[ley-de-gauss-y-flujo-electrico]] — Formaliza la proyección $\vec{E}\cdot d\vec{S}$ en el flujo eléctrico y anula las caras laterales o tapas donde el campo es tangente.
- [[map-algebra]] — Abre el sexto bloque de Álgebra dotando de métrica, distancias y ángulos a los espacios vectoriales abstractos.

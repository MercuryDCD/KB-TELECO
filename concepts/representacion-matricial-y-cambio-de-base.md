---
area: matematicas
subarea: algebra-lineal-y-matricial
secondary_areas:
  - senales-y-sistemas
sources: [algebra]
status: seed
aliases:
  - representación matricial
  - matriz asociada a una aplicación lineal
  - composición de aplicaciones lineales
  - matrices equivalentes
  - matrices semejantes
  - semejanza de matrices
  - cambio de base en aplicaciones lineales
prerequisites:
  - "[[aplicaciones-lineales-nucleo-e-imagen]]"
  - "[[coordenadas-espacio-fila-y-cambio-de-base]]"
  - "[[matrices-operaciones-y-eliminacion-gaussiana]]"
updated: 2026-12-21
---

# Representación Matricial y Cambio de Base

En [[aplicaciones-lineales-nucleo-e-imagen]] vimos que una aplicación lineal queda fijada al saber adónde envía los vectores de una base. En [[coordenadas-espacio-fila-y-cambio-de-base]] aprendimos a traducir cualquier vector abstracto (polinomio, matriz o flecha) en una lista numérica de coordenadas. Uniendo ambas ideas, cada aplicación lineal se convierte en una tabla rectangular lista para operar con la multiplicación e inversión de [[matrices-operaciones-y-eliminacion-gaussiana]]. Así la composición (encadenar dos aplicaciones) se vuelve producto matricial. Además, los operadores (aplicaciones de un espacio en sí mismo) se simplifican cambiando de base.

## Intuición e Invariante

Una matriz representa una aplicación lineal en dos bases concretas guardando en cada columna adónde viaja cada vector de la base de partida. Cambiar de bases transforma esa tabla numérica mediante matrices de paso invertibles sin alterar la regla geométrica original.

Recuerda de [[coordenadas-espacio-fila-y-cambio-de-base]] que las coordenadas $(\vec{v})_B$ listan los pesos únicos que reconstruyen un vector $\vec{v}$ en la base ordenada $B$. Para pasar de una base nueva $B'$ a otra antigua $B$ multiplicamos por $P$. Esta matriz de paso guarda $B'$ en $B$ por columnas, dando $(\vec{v})_B = P(\vec{v})_{B'}$. Recuerda también de [[matrices-operaciones-y-eliminacion-gaussiana]] cómo se multiplican matrices compatibles y cómo se invierten tablas cuadradas por Gauss-Jordan (reducción completa por filas).

Piensa en la regla que calcula la derivada de polinomios de grado a lo sumo dos: envía $a + bx + cx^2$ a $b + 2cx$. Escrita con letras cuesta encadenarla con otras operaciones o programarla en un ordenador. Si fijamos la base estándar $(1, x, x^2)$ en entrada y salida, anotamos las derivadas de sus tres piezas: $1 \mapsto 0$, $x \mapsto 1$ y $x^2 \mapsto 2x$. Ponemos sus coordenadas $(0,0,0)^T$, $(1,0,0)^T$ y $(0,2,0)^T$ como columnas (donde $^T$ traspone en columna). Así derivar se reduce a multiplicar esa tabla por $(a, b, c)^T$:

$$
\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix} \begin{pmatrix} a \\ b \\ c \end{pmatrix} = \begin{pmatrix} b \\ 2c \\ 0 \end{pmatrix}
$$

El invariante central es que **la transformación física o geométrica no depende de las bases elegidas**. Al cambiar de referencia cambian los números de la matriz asociada, pero se mantienen invariantes cuántas direcciones independientes alcanza y su efecto geométrico real.

## Formalismo Canónico

Construimos primero la matriz asociada en dos bases y trasladamos suma, composición e inversión al cálculo matricial. Después deducimos la fórmula de cambio de base mediante un diagrama conmutativo y la especializamos al caso de semejanza en endomorfismos.

### 1. Matriz asociada en dos bases e isomorfismo con $M_{m \times n}(\mathbb{K})$

> [!note] Construcción de la matriz asociada $F$
> Sea $f: U \to V$ una aplicación lineal sobre un cuerpo $\mathbb{K}$ (conjunto numérico como $\mathbb{R}$, $\mathbb{C}$ o $\mathbb{Z}_2$), con dimensiones $\dim U = n$ y $\dim V = m$. Fijemos una base ordenada de partida $B_U = (\vec{e}_1, \dots, \vec{e}_n)$ y una de llegada $B_V = (\vec{w}_1, \dots, \vec{w}_m)$. La **matriz asociada** (o **representación matricial**) de $f$ en $B_U$ y $B_V$ es una tabla $F \in M_{m \times n}(\mathbb{K})$ ($m$ filas por $n$ columnas). Su columna $j$-ésima ($j = 1, \dots, n$) contiene las coordenadas de $f(\vec{e}_j)$ en $B_V$:

$$
F = \begin{pmatrix} \big(f(\vec{e}_1)\big)_{B_V} & \big(f(\vec{e}_2)\big)_{B_V} & \cdots & \big(f(\vec{e}_n)\big)_{B_V} \end{pmatrix} \in M_{m \times n}(\mathbb{K})
$$

Si $\vec{u} = \sum_{j=1}^n x_j \vec{e}_j \in U$ tiene columna de coordenadas $(\vec{u})_{B_U} = (x_1, \dots, x_n)^T$, la linealidad da $f(\vec{u}) = \sum_{j=1}^n x_j f(\vec{e}_j)$. Pasando a coordenadas en $B_V$, obtenemos la ecuación fundamental que calcula imágenes multiplicando matrices:

$$
\big(f(\vec{u})\big)_{B_V} = F \, (\vec{u})_{B_U}
$$

Fijadas $B_U$ y $B_V$, la correspondencia $f \mapsto F$ es un **isomorfismo lineal** (emparejamiento biyectivo que respeta sumas y escalados) entre $\mathcal{L}(U, V)$ y $M_{m \times n}(\mathbb{K})$, con $\dim \mathcal{L}(U, V) = m \cdot n$. De aquí salen dos relaciones inmediatas con [[aplicaciones-lineales-nucleo-e-imagen]]: la dimensión de la imagen $\operatorname{Im} f$ iguala al rango $\operatorname{rn}(F)$ (número de columnas independientes de $F$). Asimismo, el núcleo $\ker f$ (vectores enviados a cero) reúne las entradas cuyas coordenadas cumplen $F(\vec{u})_{B_U} = \vec{0}$.

**Caso particular de la identidad:** llamemos $\mathrm{id}: U \to U$ a la aplicación identidad que deja cada vector intacto ($\mathrm{id}(\vec{u}) = \vec{u}$), e $I_n$ a la matriz identidad $n \times n$ de unos en la diagonal. En la misma base $B$, la matriz de $\mathrm{id}$ es $I_n$. Si partimos de $B$ y llegamos a $B'$, cada columna $j$ guarda $(\vec{e}_j)_{B'}$. Esta matriz coincide con $P^{-1} = M_{B \to B'}$, inversa de la matriz de paso $P = M_{B' \to B}$ (cuyas columnas expresan $B'$ en $B$).

### 2. Operaciones, composición e inversión

> [!important] Diccionario entre aplicaciones lineales y matrices
> Sean $f, g: U \to V$ con matrices $F, G \in M_{m \times n}(\mathbb{K})$ en bases $B_U, B_V$. Sea además $h: V \to W$ (con $\dim W = p$) cuya matriz es $H \in M_{p \times m}(\mathbb{K})$ en bases $B_V, B_W$. Entonces:
> 1. **Combinación lineal:** la matriz de $\lambda f + \mu g$ en $B_U, B_V$ es $\lambda F + \mu G$.
> 2. **Composición:** la matriz de $h \circ f: U \to W$ (primero actúa $f$, luego $h$) en $B_U, B_W$ es el producto matricial $H F \in M_{p \times n}(\mathbb{K})$.
> 3. **Inversión:** si $\dim U = \dim V = n$, $f$ es invertible (isomorfismo) si y solo si $F$ es invertible (determinante $\det F \neq 0$). En ese caso, la matriz de $f^{-1}: V \to U$ en $B_V, B_U$ es $F^{-1}$.

Al encadenar dos aplicaciones lineales, la imagen final no puede superar la salida intermedia ni la de la segunda aplicación. De $\operatorname{Im}(h \circ f) \subseteq \operatorname{Im} h$ sale $\operatorname{rn}(h \circ f) \le \operatorname{rn}(h)$. Aplicamos el teorema de las dimensiones (nulidad más rango iguala dimensión de partida) a $h|_{\operatorname{Im} f}: \operatorname{Im} f \to W$ (restringida a las salidas de $f$). De ahí resulta también $\operatorname{rn}(h \circ f) \le \operatorname{rn}(f)$:

$$
\operatorname{rn}(h \circ f) \le \min\big(\operatorname{rn}(f),\, \operatorname{rn}(h)\big)
$$

### 3. Cambio de base, equivalencia y semejanza

Supongamos que cambiamos de bases en ambos espacios: de $B_U, B_V$ (con matriz $F$) pasamos a $B'_U, B'_V$ (con matriz $F'$). Llamemos $c_{B_U}$ y $c_{B_V}$ a las aplicaciones que traducen cada vector a sus coordenadas. Sean $P = M_{B'_U \to B_U}$ la matriz de paso de $B'_U$ hacia $B_U$ y $Q = M_{B'_V \to B_V}$ la matriz de paso de $B'_V$ hacia $B_V$.

```mermaid
flowchart LR
    U["Vector u ∈ U"] -- "f(u)" --> V["Vector v = f(u) ∈ V"]
    U -. "c_B_U" .-> CU["(u)_B_U ∈ 𝕂ⁿ"]
    V -. "c_B_V" .-> CV["(v)_B_V ∈ 𝕂ᵐ"]
    CU -- "multiplica por F" --> CV
    CUP["(u)_B'_U ∈ 𝕂ⁿ"] -- "P (de B'_U a B_U)" --> CU
    CVP["(v)_B'_V ∈ 𝕂ᵐ"] -- "Q (de B'_V a B_V)" --> CV
    CUP -- "multiplica por F' = Q⁻¹ F P" --> CVP

    classDef space fill:#064e3b,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    classDef coord fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    class U,V space;
    class CU,CV,CUP,CVP coord;
```

Este esquema es un **diagrama conmutativo**: recorrer cualquier flecha entre dos nodos produce exactamente el mismo resultado. Así $(\vec{u})_{B_U} = P(\vec{u})_{B'_U}$, $(\vec{v})_{B_V} = Q(\vec{v})_{B'_V}$ y $(\vec{v})_{B_V} = F(\vec{u})_{B_U}$. Sustituyendo ambos lados obtenemos $Q(\vec{v})_{B'_V} = F P(\vec{u})_{B'_U}$, y multiplicando a la izquierda por $Q^{-1}$ aislamos $(\vec{v})_{B'_V} = (Q^{-1} F P)(\vec{u})_{B'_U}$:

> [!tip] Fórmulas de cambio de base (equivalencia y semejanza)
> - **Caso general ($f: U \to V$):** al cambiar de $(B_U, B_V)$ a $(B'_U, B'_V)$, la matriz cambia según $F' = Q^{-1} F P$. Dos matrices $F$ y $F'$ ligadas por invertibles $Q^{-1}$ y $P$ se llaman **equivalentes** y comparten rango.
> - **Caso de endomorfismos ($f: U \to U$, aplicación de un espacio en sí mismo, con $B_U = B_V = B$ y $B'_U = B'_V = B'$):** coinciden $P = Q$, de modo que la relación se simplifica a:

$$
F' = Q^{-1} F P \qquad \text{(general)}, \qquad M' = P^{-1} M P \qquad \text{(endomorfismo en } U\text{)}
$$

Dos matrices cuadradas $M$ y $M'$ ligadas por $M' = P^{-1} M P$ con $P$ invertible se llaman **semejantes** y conservan rango, determinante y traza (suma de la diagonal). La semejanza busca bases donde la matriz quede **diagonal** (con ceros fuera de la diagonal principal, escrita $\operatorname{diag}(d_1, \dots, d_n)$), simplificando potencias como $M^k = P (M')^k P^{-1}$.

**Ejemplo resuelto (diagonalización por semejanza en $\mathbb{R}^2$):** sea el endomorfismo $f: \mathbb{R}^2 \to \mathbb{R}^2$ cuya matriz en la base estándar (canónica) $B = \{(1, 0), (0, 1)\}$ es $M = \begin{pmatrix} 3 & -2 \\ -1 & 2 \end{pmatrix}$. Calculamos su matriz en $B' = \{(1, 1), (-2, 1)\}$.

1. **Matriz de paso $P$ e inversa $P^{-1}$:** ponemos los vectores de $B'$ por columnas, verificamos $\det(P) = 1 - (-2) = 3$ e invertimos:

$$
P = \begin{pmatrix} 1 & -2 \\ 1 & 1 \end{pmatrix}, \qquad P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & 2 \\ -1 & 1 \end{pmatrix}
$$

2. **Nueva matriz $M'$:** aplicamos $M' = P^{-1} M P$:

$$
M' = \frac{1}{3} \begin{pmatrix} 1 & 2 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 3 & -2 \\ -1 & 2 \end{pmatrix} \begin{pmatrix} 1 & -2 \\ 1 & 1 \end{pmatrix} = \frac{1}{3} \begin{pmatrix} 1 & 2 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 1 & -8 \\ 1 & 4 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}
$$

3. **Ventaja operativa:** en $B'$ la matriz es diagonal. Aplicar tres veces $f$ eleva al cubo la diagonal: $(M')^3 = \operatorname{diag}(1^3, 4^3) = \operatorname{diag}(1, 64)$. Luego volvemos a la base estándar con $M^3 = P (M')^3 P^{-1}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores clásicos con matrices asociadas y cambios de base
> - **Colocar las imágenes $f(\vec{e}_j)$ como filas en lugar de columnas:** con columnas $(\vec{u})_{B_U}$, cada imagen debe ocupar una **columna** de $F$. Ponerlas como filas traspone la matriz y arruina productos y rangos de composición.
> - **Invertir $P$ y $P^{-1}$ en $M' = P^{-1} M P$:** si las columnas de $P$ expresan la base **nueva** $B'$ en la **antigua** $B$, entonces $M' = P^{-1} M P$ pasa de $M$ a $M'$. Al revés, $M = P M' P^{-1}$ recupera la matriz antigua desde la nueva.
> - **Invertir el orden de factores en la composición:** en $(h \circ f)(\vec{u}) = h(f(\vec{u}))$, actúa primero $f$ (la más cercana a $\vec{u}$) y luego $h$. Por eso la matriz es $HF$, nunca $FH$.
> - **Olvidar el significado de $\mathrm{id}$ entre dos bases:** la matriz de la identidad de $B$ a $B'$ es $P^{-1}$, no $P$, porque cada columna guarda la base antigua escrita en la nueva.

Elegir una base adecuada reduce drásticamente el coste de aplicar $f^k$. Multiplicar matrices $n \times n$ densas $k$ veces cuesta del orden de $\mathcal{O}(k n^3)$ operaciones. En cambio, en una base diagonal basta un coste lineal $\mathcal{O}(n)$ tras pagar una única transformación $P(\cdot)P^{-1}$.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** representa $(f(\vec{u}))_{B_V} = F(\vec{u})_{B_U}$ (algunos textos llaman $m$ a $\dim U$ y $n$ a $\dim V$, dando $C \in M_{n \times m}$; el tamaño «destino por partida» es idéntico). Usa el diagrama conmutativo de vectores y coordenadas para unificar $F' = Q^{-1}FP$ y $M' = P^{-1}MP$.
- **Gráficos 3D, Robótica y Visión:** encadena rotaciones, escalados y proyecciones multiplicando matrices en orden inverso al flujo ($R_2 R_1 \vec{v}$). Además, cambia entre coordenadas locales del objeto y globales del mundo aplicando semejanza $P^{-1}MP$.
- **Análisis Espectral y Señales ([[autofunciones-sli-y-series-de-fourier]]):** cambiar a vectores propios o autofunciones (señales que solo cambian de escala al atravesar un sistema) diagonaliza muchos operadores. Así cada frecuencia de un filtro o ecuación en diferencias se escala por separado.

## Conceptos Relacionados

- [[aplicaciones-lineales-nucleo-e-imagen]] — Define las aplicaciones lineales, su núcleo, su imagen y la propiedad de determinación única sobre una base que permite construir la matriz asociada.
- [[coordenadas-espacio-fila-y-cambio-de-base]] — Introduce el isomorfismo de coordenadas $c_B$ y la matriz de paso $P = M_{B' \to B}$ cuyas inversas aparecen en $F' = Q^{-1} F P$.
- [[matrices-operaciones-y-eliminacion-gaussiana]] — Aporta el producto matricial con que se representa la composición $h \circ f$ y el algoritmo $[P \mid I]$ para calcular $P^{-1}$ y $Q^{-1}$.
- [[matrices-especiales-y-determinantes]] — Relaciona la invertibilidad de un isomorfismo lineal con $\det(F) \neq 0$ y caracteriza los cambios entre bases ortonormales mediante matrices ortogonales o unitarias.
- [[autofunciones-sli-y-series-de-fourier]] — Muestra el equivalente en señales continuas: pasar al dominio de frecuencias diagonaliza los sistemas lineales invariantes en el tiempo.
- [[autovalores-autovectores-y-diagonalizacion]] — Resuelve la búsqueda de bases donde la transformación semejante $P^{-1}MP$ se vuelve diagonal gracias a los vectores propios.
- [[map-algebra]] — Conecta el bloque de aplicaciones lineales con el bloque final de espacios euclídeos y diagonalización por autovalores en Álgebra.

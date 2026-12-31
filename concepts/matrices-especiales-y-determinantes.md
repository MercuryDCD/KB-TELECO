---
area: matematicas
subarea: algebra-lineal-y-matricial
secondary_areas:
  - circuitos-y-electronica
sources: [algebra]
status: seed
aliases:
  - matriz triangular
  - matriz simétrica
  - matriz antisimétrica
  - matriz ortogonal
  - matriz hermítica
  - matriz unitaria
  - matriz normal
  - inversa lateral
  - determinante
  - desarrollo de Laplace
  - matriz adjunto clásico
  - regla de Cramer
prerequisites:
  - "[[matrices-operaciones-y-eliminacion-gaussiana]]"
updated: 2026-12-21
---

# Matrices Especiales y Determinantes

En el bloque matricial de Álgebra necesitamos explotar estructuras simétricas para operar con menor coste. También hace falta un número indicador que decida si una matriz cuadrada es invertible. En [[matrices-operaciones-y-eliminacion-gaussiana]] aprendimos a operar tablas, trasponerlas e invertir matrices cuadradas reduciendo por filas el bloque ampliado. Ahora clasificamos familias especiales (triangulares, simétricas, ortogonales, hermíticas y unitarias), introducimos las **inversas laterales** rectangulares y definimos el **determinante**. Estas herramientas fundamentan la regla de Cramer, los circuitos sin fuentes internas de [[analisis-por-mallas-y-nudos]] y el cálculo de valores propios (factores de escala invariantes).

## Intuición e Invariante

Las matrices especiales conservan su forma al sumarse, multiplicarse o invertirse porque sus entradas obedecen simetrías respecto a la diagonal o al producto. El determinante resume cualquier matriz cuadrada en un único número. Si vale cero, la matriz aplasta el espacio y carece de inversa; si no, mide cuánto escala áreas o volúmenes.

Recuerda de [[matrices-operaciones-y-eliminacion-gaussiana]] que trasponer intercambia filas por columnas, y que invertir deshace la transformación devolviendo la identidad (unos en la diagonal y ceros fuera). Además, una matriz cuadrada es invertible cuando ninguna fila se anula durante la eliminación por filas.

Piensa en la lupa de una fotocopiadora aplicada a un cuadrado unitario sobre un papel. Una matriz $2 \times 2$ deforma ese cuadrado en un paralelogramo: algunas lo estiran al doble de área y otras lo aplastan en una línea recta. Otras matrices solo giran o reflejan el dibujo sin deformar longitudes ni ángulos. Por eso deshacerlas cuesta apenas voltear sus filas en columnas. Cuando el área final cae a cero, resulta imposible reconstruir el dibujo original desde la copia aplastada.

El invariante central es que **el determinante mide el factor de escala orientado y solo vale cero cuando la matriz pierde reversibilidad**. Las operaciones reversibles por filas permiten calcularlo sin expandir sumas gigantes. Además, las simetrías estructurales reducen tanto la memoria como el coste de inversión.

## Formalismo Canónico

Agrupamos primero las familias de matrices cuadradas reales y complejas junto con las inversas por un solo lado en matrices rectangulares. Después definimos el determinante por desarrollo de Laplace, sus reglas por filas y su vínculo con Cramer.

### 1. Familias de matrices cuadradas y simetrías estructurales

Sea $A = (a_{ij}) \in M_{n \times n}(\mathbb{K})$ una matriz cuadrada ($n$ filas y $n$ columnas) con entradas $a_{ij}$. El cuerpo $\mathbb{K}$ es una estructura numérica donde todo elemento no nulo tiene inverso (como $\mathbb{R}$, $\mathbb{C}$ o $\mathbb{Z}_2 = \{0, 1\}$). Llamamos $I_n$ (o $I$) a la matriz identidad $n \times n$, con unos en la diagonal y ceros fuera.

Una matriz $A$ es **triangular superior** si $a_{ij} = 0$ para todo $i > j$ (ceros debajo de la diagonal), y **triangular inferior** si $a_{ij} = 0$ para $i < j$ (ceros encima). Si es ambas a la vez ($a_{ij} = 0$ para $i \neq j$), es **diagonal**. La suma, el producto por escalar (un número de $\mathbb{K}$), el producto y la inversa (si existe) de triangulares del mismo tipo conservan ese tipo. Una triangular es invertible si y solo si toda su diagonal es no nula ($a_{ii} \neq 0$).

Al combinar $A$ con su traspuesta $A^T$ (en $\mathbb{R}$) o su adjunta $A^+ = \bar{A}^T$ en $\mathbb{C}$, surgen seis clases fundamentales. Aquí $\bar{A}$ es la matriz conjugada que cambia el signo imaginario de cada entrada:

| Clase real ($\mathbb{R}$) | Condición real | Análogo complejo ($\mathbb{C}$) | Propiedades clave |
| :--- | :--- | :--- | :--- |
| **Simétrica** | $A^T = A$ | **Hermítica** ($A^+ = A$) | La inversa (si existe) mantiene el tipo; el producto $AB$ mantiene el tipo si y solo si $AB = BA$ |
| **Antisimétrica** | $A^T = -A$ | **Antihermítica** ($A^+ = -A$) | Diagonal real nula ($a_{ii} = 0$); si $n$ es impar en $\mathbb{R}$, nunca es invertible |
| **Ortogonal** | $A^T A = A A^T = I$ | **Unitaria** ($A^+ A = A A^+ = I$) | Siempre invertible ($A^{-1} = A^T$ o $A^+$); forma un grupo bajo el producto |
| **Normal** | $A^T A = A A^T$ | **Normal** ($A^+ A = A A^+$) | Engloba a simétricas, antisimétricas y ortogonales (y sus análogas complejas) |

> [!note] Descomposición simétrica–antisimétrica y significado geométrico
> Toda matriz cuadrada $A$ sobre un cuerpo donde $2 \neq 0$ (como $\mathbb{R}$ o $\mathbb{C}$) admite una descomposición única. Se expresa como suma de una matriz simétrica $A_s$ y otra antisimétrica $A_a$.
>
> En una matriz ortogonal (o unitaria), cada par de columnas distintas tiene producto escalar nulo ($\sum_k a_{ki} a_{kj} = 0$, o $\sum_k \bar{a}_{ki} a_{kj} = 0$ en $\mathbb{C}$), es decir, son perpendiculares. Además, la suma de los módulos al cuadrado de cada columna vale $1$ (longitud unidad). El producto de dos ortogonales forma un grupo (cerrado, asociativo, con neutro e inversa), aunque su suma no suele ser ortogonal.

La fórmula explícita de la descomposición simétrica–antisimétrica es:

$$
A = A_s + A_a, \qquad A_s = \frac{1}{2}(A + A^T), \qquad A_a = \frac{1}{2}(A - A^T)
$$

### 2. Inversas laterales en matrices rectangulares

Una matriz rectangular $M \in M_{m \times n}(\mathbb{K})$ ($m \neq n$) nunca posee inversa bilateral. Para cualquier $N$ ($n \times m$), los productos $MN$ ($m \times m$) y $NM$ ($n \times n$) tienen distinto tamaño. Sin embargo, $M$ puede admitir una inversa $N$ por un solo lado:
- **Inversa por la derecha:** existe $N$ ($n \times m$) tal que $M N = I_m$. Ocurre cuando $M$ es «ancha» ($m < n$) y sus $m$ filas son independientes (sin filas redundantes, es decir, rango máximo $m$). Corresponde a aplicaciones sobreyectivas (cubren todo el conjunto de llegada), como vimos en [[teoria-de-conjuntos-y-funciones]].
- **Inversa por la izquierda:** existe $N$ ($n \times m$) tal que $N M = I_n$. Ocurre cuando $M$ es «alta» ($m > n$) y sus $n$ columnas son independientes (rango máximo $n$). Corresponde a aplicaciones inyectivas (sin colisiones entre entradas).

Por ejemplo, $M = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \end{pmatrix}$ ($2 \times 3$) admite $N = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}$ ($3 \times 2$) como inversa por la derecha: $MN = I_2$, pero $NM = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{pmatrix} \neq I_3$.

### 3. Determinantes, desarrollo de Laplace y propiedades

A toda matriz cuadrada $A \in M_{n \times n}(\mathbb{K})$ asociamos un escalar llamado **determinante**, escrito $\det(A)$ o $|A|$ (barras rectas; no confundir con valor absoluto). Para órdenes $1$, $2$ y $3$ valen las expresiones directas:

$$
\det(a_{11}) = a_{11}, \qquad \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix} = a_{11}a_{22} - a_{12}a_{21}
$$

$$
\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} = a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{12}(a_{21}a_{33} - a_{23}a_{31}) + a_{13}(a_{21}a_{32} - a_{22}a_{31})
$$

> [!important] Definición recursiva por desarrollo de Laplace
> Dada $A \in M_{n \times n}(\mathbb{K})$, llamamos **menor complementario** $M_{ij}$ a la submatriz $(n - 1) \times (n - 1)$ obtenida al tachar la fila $i$ y la columna $j$. Llamamos **cofactor** a $c_{ij} = (-1)^{i+j} \det(M_{ij})$, donde los signos $(-1)^{i+j}$ alternan como un tablero de ajedrez empezando por $+$ en $(1, 1)$. El determinante coincide al desarrollar por cualquier fila $i$ o cualquier columna $j$.

$$
\det(A) = \sum_{j=1}^{n} a_{ij} c_{ij} = \sum_{i=1}^{n} a_{ij} c_{ij}
$$

Expandir cofactores directamente tiene crecimiento factorial, $\mathcal{O}(n!)$ operaciones, inviable para tablas grandes. Para calcularlo rápido combinamos las operaciones elementales de fila (intercambiar filas, escalar por $k \neq 0$ o sumar un múltiplo de otra fila) con propiedades multiplicativas. Si $F_i$ denota la fila $i$ y $B$ es la matriz transformada tras una operación:
1. **Multiplicatividad e inversión:** $\det(AB) = \det(A)\det(B)$, $\det(A^T) = \det(A)$, $\det(kA) = k^n \det(A)$, y si $A$ es invertible, $\det(A^{-1}) = \frac{1}{\det(A)}$.
2. **Triangulares y diagonales:** el determinante de cualquier matriz triangular (y en particular diagonal) es el producto de su diagonal, $\det(T) = \prod_{i=1}^n t_{ii}$. Así, $\det(I_n) = 1$.
3. **Efecto de las operaciones elementales (por filas o por columnas):**
   - Intercambiar dos filas o columnas ($F_i \leftrightarrow F_j$) cambia el signo: $\det(B) = -\det(A)$.
   - Multiplicar una fila o columna por $k$ ($k F_i \to F_i$) multiplica el determinante por $k$: $\det(B) = k\det(A)$.
   - Sumar a una fila o columna un múltiplo de otra ($F_i + k F_j \to F_i$) **deja invariante el determinante**: $\det(B) = \det(A)$.
4. **Criterio de invertibilidad:** $A$ es invertible **si y solo si $\det(A) \neq 0$**. Además, si una fila (o columna) es nula o combinación de otras, $\det(A) = 0$.

De estas reglas se deduce al instante por qué toda matriz real antisimétrica de orden impar $n$ es singular: $\det(A) = \det(A^T) = \det(-A) = (-1)^n \det(A) = -\det(A)$, luego $2\det(A) = 0$ y $\det(A) = 0$.

### 4. Matriz adjunto clásico y regla de Cramer

> [!tip] Inversa explícita por adjunto clásico y regla de Cramer
> Reunimos todos los cofactores $c_{ij}$ de $A$ en una matriz y la trasponemos para formar el **adjunto clásico** $\operatorname{adj}(A) = (c_{ij})^T$. Si $\det(A) \neq 0$, la inversa iguala $\frac{1}{\det(A)}\operatorname{adj}(A)$. En consecuencia (**regla de Cramer**), el sistema $A\vec{x} = \vec{b}$ tiene solución única. Aquí $\vec{x}$ guarda las incógnitas, $\vec{b}$ los términos independientes y $A_j$ sustituye la columna $j$ de $A$ por $\vec{b}$.

$$
\operatorname{adj}(A) = (c_{ij})^T = \begin{pmatrix} c_{11} & c_{21} & \cdots & c_{n1} \\ c_{12} & c_{22} & \cdots & c_{n2} \\ \vdots & \vdots & \ddots & \vdots \\ c_{1n} & c_{2n} & \cdots & c_{nn} \end{pmatrix}, \qquad A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A), \qquad x_j = \frac{\det(A_j)}{\det(A)}
$$

**Ejemplo resuelto (adjunto clásico y regla de Cramer $3 \times 3$):** resolvemos el sistema $B\vec{x} = \vec{b}$ con:

$$
B = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}, \qquad \vec{b} = \begin{pmatrix} 4 \\ 3 \\ 2 \end{pmatrix}
$$

1. **Determinante:** desarrollamos por la primera fila aprovechando el cero en $(1, 3)$:

$$
\det(B) = 2 \begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} - 1 \begin{vmatrix} 0 & 1 \\ 1 & 1 \end{vmatrix} + 0 = 2(1) - 1(-1) = 3 \neq 0
$$

2. **Cofactores y adjunto clásico:** calculando los nueve cofactores (por ejemplo, $c_{11} = +1$, $c_{12} = +1$, $c_{13} = -1$, $c_{21} = -1$, $c_{22} = +2$, $c_{23} = +1$, $c_{31} = +1$, $c_{32} = -2$, $c_{33} = +2$) y trasponiendo obtenemos:

$$
\operatorname{adj}(B) = \begin{pmatrix} 1 & -1 & 1 \\ 1 & 2 & -2 \\ -1 & 1 & 2 \end{pmatrix} \quad \Longrightarrow \quad B^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 & 1 \\ 1 & 2 & -2 \\ -1 & 1 & 2 \end{pmatrix}
$$

3. **Regla de Cramer:** sustituimos cada columna por $\vec{b}$ y evaluamos los tres determinantes:

$$
\det(B_1) = \begin{vmatrix} 4 & 1 & 0 \\ 3 & 1 & 1 \\ 2 & 0 & 1 \end{vmatrix} = 3, \quad \det(B_2) = \begin{vmatrix} 2 & 4 & 0 \\ 0 & 3 & 1 \\ 1 & 2 & 1 \end{vmatrix} = 6, \quad \det(B_3) = \begin{vmatrix} 2 & 1 & 4 \\ 0 & 1 & 3 \\ 1 & 0 & 2 \end{vmatrix} = 3
$$

Dividiendo por $\det(B) = 3$, la solución única es $x_1 = \frac{3}{3} = 1$, $x_2 = \frac{6}{3} = 2$ y $x_3 = \frac{3}{3} = 1$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores clásicos con determinantes y matrices especiales
> - **Olvidar el exponente $n$ en $\det(kA)$:** al multiplicar toda la matriz por $k$, se multiplican sus $n$ filas por $k$, luego $\det(kA) = k^n \det(A)$, nunca $k \det(A)$.
> - **Creer que $\det(A + B) = \det(A) + \det(B)$:** el determinante es lineal fila a fila, pero **no** suma matrices enteras (con la identidad $2 \times 2$: $A = I_2, B = -I_2$ da $\det(A+B) = 0 \neq 1 + 1$).
> - **Confundir matriz adjunta ($A^+$) con adjunto clásico ($\operatorname{adj}(A)$):** ambas voces coinciden casi en nombre. Sin embargo, $A^+ = \bar{A}^T$ es la traspuesta conjugada compleja, mientras $\operatorname{adj}(A) = (c_{ij})^T$ traspone cofactores.
> - **Aplicar Cramer o Laplace puro a sistemas grandes:** expandir cofactores cuesta $\mathcal{O}(n!)$. Para $n \ge 4$ conviene escalonar con $F_i + k F_j \to F_i$ hasta dejar ceros bajo la diagonal (triangularizar, coste cúbico $\mathcal{O}(n^3)$) y multiplicar la diagonal.

El teorema de la descomposición $A = A_s + A_a$ con división por $2$ falla sobre el cuerpo binario $\mathbb{Z}_2 = \{0, 1\}$, porque allí $1 + 1 = 0$ y no existe $\frac{1}{2}$. Del mismo modo, en $\mathbb{Z}_2$ una matriz antisimétrica cumple $A^T = -A = A$ (coincide con ser simétrica) y su diagonal puede tener unos.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** llama *matriz adjunta* ($A^+$) a la traspuesta conjugada y *adjunto clásico* ($\operatorname{adj}(A)$) a la traspuesta de cofactores. La bibliografía anglosajona escribe $A^H$ o $A^*$ para la primera y *adjugate* para la segunda.
- **Análisis de Circuitos ([[analisis-por-mallas-y-nudos]]):** las redes lineales pasivas (sin amplificadores ni fuentes controladas) producen matrices simétricas de impedancias $\mathbf{Z}$ o admitancias $\mathbf{Y}$. Cramer resulta cómodo en redes $2 \times 2$ y $3 \times 3$ con fasores complejos (números complejos que resumen ondas sinusoidales). En redes grandes, el simulador SPICE usa factorización triangular LU (dividir en dos triangulares).
- **Sistemas y Procesado Digital:** las matrices unitarias (como la Transformada Discreta de Fourier, que descompone listas finitas en frecuencias) conservan la energía. Las hermíticas (como las matrices de autocorrelación, que miden similitud temporal) garantizan factores de escala reales (autovalores reales).

## Conceptos Relacionados

- [[matrices-operaciones-y-eliminacion-gaussiana]] — Introduce la aritmética matricial, la trasposición, las operaciones elementales y la inversión por bloques $[A \mid I]$ frente a la fórmula por cofactores.
- [[rango-y-teorema-de-rouche-frobenius]] — Conecta la nulidad del determinante ($\det(A) = 0$) con la caída de rango en sistemas cuadrados y analiza los sistemas rectangulares sin solución única.
- [[independencia-lineal-bases-y-dimension]] — Aporta el criterio rápido $\det(M) \neq 0$ para comprobar si $n$ vectores de un espacio de dimensión $n$ forman una base.
- [[coordenadas-espacio-fila-y-cambio-de-base]] — Garantiza la invertibilidad de toda matriz de paso mediante su determinante y prepara los cambios de base ortogonales.
- [[teoria-de-conjuntos-y-funciones]] — Explica las inversas por la izquierda (inyectividad) y por la derecha (sobreyectividad) que se trasladan directamente a las inversas laterales de matrices rectangulares.
- [[analisis-por-mallas-y-nudos]] — Aplica matrices simétricas de impedancias y admitancias, determinantes y la regla de Cramer en circuitos pequeños frente a la descomposición triangular en redes grandes.
- [[representacion-matricial-y-cambio-de-base]] — Caracteriza los isomorfismos lineales mediante $\det(F) \neq 0$ y conserva el determinante entre matrices semejantes $P^{-1}MP$.
- [[producto-interno-norma-y-cauchy-schwarz]] — Aplica matrices simétricas y hermíticas como matrices de Gram y define la norma matricial de Frobenius mediante la traza.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Explota matrices ortogonales ($P^{-1} = P^T$) y unitarias ($P^{-1} = P^+$) en los cambios entre bases ortonormales.
- [[autovalores-autovectores-y-diagonalizacion]] — Emplea el determinante $\det(M - \lambda I) = 0$ para calcular autovalores y diagonaliza matrices simétricas y hermíticas con bases ortonormales.
- [[map-algebra]] — Conecta esta nota dentro del tercer bloque de Álgebra como puente entre las matrices elementales y el rango.

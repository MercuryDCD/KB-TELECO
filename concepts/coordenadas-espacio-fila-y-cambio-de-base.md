---
area: matematicas
subarea: algebra-lineal-y-matricial
secondary_areas: []
sources: [algebra]
status: seed
aliases:
  - coordenadas en una base
  - isomorfismo de coordenadas
  - espacio fila
  - espacio columna
  - algoritmo del espacio fila
  - matriz de cambio de base
  - matriz de paso
prerequisites:
  - "[[independencia-lineal-bases-y-dimension]]"
  - "[[matrices-operaciones-y-eliminacion-gaussiana]]"
updated: 2026-12-21
---

# Coordenadas, Espacio Fila y Cambio de Base

En [[independencia-lineal-bases-y-dimension]] vimos que una base permite reconstruir de manera única cualquier vector mediante una receta de escalares. Sin embargo, operar directamente con polinomios, matrices o señales resulta incómodo al aplicar algoritmos numéricos. Si fijamos el orden de esa base, cada vector adquiere **coordenadas** únicas en $\mathbb{K}^n$ (tuplas de un cuerpo $\mathbb{K}$). Esa traducción convierte cualquier espacio en una tabla manejable mediante las operaciones por filas de [[matrices-operaciones-y-eliminacion-gaussiana]]. Sobre esas tablas operan el **algoritmo del espacio fila** (que extrae bases limpias) y la **matriz de cambio de base**. Esta última cambia de sistema de referencia y prepara las aplicaciones lineales (funciones que preservan sumas y escalados).

## Intuición e Invariante

Las coordenadas respecto a una base ordenada traducen cualquier vector abstracto (flecha, polinomio o matriz) en una lista única de números. Esa traducción mantiene intactas sus sumas y escalados. El algoritmo del espacio fila apila esas listas en una tabla y la escalona para extraer una base limpia. La matriz de cambio de base traduce esas coordenadas a otro sistema de referencia sin alterar el objeto original.

Recuerda de [[independencia-lineal-bases-y-dimension]] que una base genera todo el espacio sin vectores redundantes (conjunto libre). Así, cada vector admite una única combinación de sus elementos. Recuerda también de [[matrices-operaciones-y-eliminacion-gaussiana]] que las operaciones por filas son reversibles. Escalonar una tabla deja ceros bajo una escalera de primeros elementos no nulos (forma escalonada).

Piensa en medir un edificio usando metros o usando pies. El edificio real (el vector $\vec{v}$) no cambia de tamaño ni de forma cuando cambias de cinta métrica. Sin embargo, el número anotado en tu libreta (sus coordenadas) sí se multiplica por un factor de conversión. De igual modo, al describir $2 + 0x + 3x^2$, su lista $(2, 0, 3)$ depende de la regla elegida. Cuando cambias de regla, una matriz invertible (de conversión reversible) ajusta esos pesos para seguir apuntando al mismo polinomio.

El invariante central es que **el vector físico no depende de la base elegida**. En cambio, sus coordenadas varían de forma inversa a como cambian los vectores de la base. Además, las operaciones elementales por filas conservan intacto el subespacio generado por las filas de una matriz.

## Formalismo Canónico

Formalizamos primero las coordenadas como una traducción uno a uno hacia $\mathbb{K}^n$ que respeta sumas y escalados. Después justificamos el algoritmo del espacio fila para extraer bases y sistemas homogéneos equivalentes. Cerramos con la fórmula exacta y el sentido correcto del cambio de base.

### 1. Coordenadas en una base ordenada e isomorfismo con $\mathbb{K}^n$

> [!note] Definición de coordenadas e isomorfismo $c_B$
> Sea $V$ un espacio vectorial de dimensión finita $n$ sobre un cuerpo $\mathbb{K}$ (como los reales $\mathbb{R}$, los complejos $\mathbb{C}$ o el binario $\mathbb{Z}_2$). Fijemos una **base ordenada** $B = (\vec{e}_1, \vec{e}_2, \dots, \vec{e}_n)$ (el orden importa). Todo vector $\vec{v} \in V$ se escribe de forma única como $\vec{v} = \sum_{i=1}^n a_i \vec{e}_i$ con $a_i \in \mathbb{K}$.
>
> Llamamos **coordenadas de $\vec{v}$ en la base $B$** a la tupla $(\vec{v})_B = (a_1, a_2, \dots, a_n) \in \mathbb{K}^n$, escrita en columna al multiplicar matrices. La aplicación $c_B: V \to \mathbb{K}^n$ dada por $c_B(\vec{v}) = (\vec{v})_B$ es un **isomorfismo lineal**. Es biyectiva (emparejamiento uno a uno) y respeta suma y escalado: $c_B(\lambda\vec{u} + \mu\vec{v}) = \lambda c_B(\vec{u}) + \mu c_B(\vec{v})$.

$$
\vec{v} = a_1 \vec{e}_1 + a_2 \vec{e}_2 + \dots + a_n \vec{e}_n, \qquad (\vec{v})_B = (a_1, a_2, \dots, a_n)^T \in \mathbb{K}^n
$$

Aquí $^T$ indica trasponer la fila en vector columna. Solo cuando $V = \mathbb{K}^n$ y usamos la **base canónica** $B_c = \{(1,0,\dots,0), \dots, (0,\dots,0,1)\}$ coinciden el vector y sus coordenadas. En cualquier otro espacio conviene distinguirlos:
- En $\mathbb{R}_2[x]$ (polinomios reales de grado $\le 2$) con $B_c = (1, x, x^2)$, $p(x) = a x^2 + b x + c$ tiene coordenadas $(c, b, a) \in \mathbb{R}^3$.
- En $M_{2 \times 2}(\mathbb{R})$ ordenando por filas la base estándar, la matriz $\begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix}$ tiene coordenadas $(a_{11}, a_{12}, a_{21}, a_{22}) \in \mathbb{R}^4$.

Gracias al isomorfismo $c_B$, probar la independencia lineal o extraer bases de cualquier espacio $V$ se reduce a operar con tuplas en $\mathbb{K}^n$.

### 2. Espacio fila, espacio columna y algoritmo del espacio fila

Dada una matriz $M \in M_{m \times n}(\mathbb{K})$ con filas $F_1, \dots, F_m \in \mathbb{K}^n$ y columnas $C_1, \dots, C_n \in \mathbb{K}^m$, llamamos **espacio fila** al subespacio generado por sus filas, $\operatorname{f-lin}(M) = \operatorname{lin}(F_1, \dots, F_m) \subseteq \mathbb{K}^n$. Análogamente, su **espacio columna** es el subespacio generado por sus columnas, $\operatorname{c-lin}(M) = \operatorname{lin}(C_1, \dots, C_n) \subseteq \mathbb{K}^m$.

Si transformamos $M$ por filas (intercambiar, escalar por un valor no nulo o sumar un múltiplo), cada fila nueva combina las anteriores. Como cada paso es reversible, **dos matrices equivalentes por filas tienen exactamente el mismo espacio fila**. Operar por filas sí modifica las columnas individuales y su espacio columna. Sin embargo, conserva sus relaciones lineales y mantiene $\dim(\operatorname{f-lin}(M)) = \dim(\operatorname{c-lin}(M)) = \operatorname{rn}(M)$ (el **rango**, número de filas independientes o pivotes tras escalonar).

> [!important] Algoritmo del espacio fila
> Sea $V$ un espacio de dimensión $n$ con base $B$, y sea $S = \{\vec{u}_1, \dots, \vec{u}_m\} \subset V$ finito ($m \le n$ o $m > n$). Para hallar la dimensión y una base de $\operatorname{lin}(S)$:
> 1. Construye la matriz $M \in M_{m \times n}(\mathbb{K})$ poniendo como **filas** las coordenadas $(\vec{u}_i)_B$.
> 2. Escalonar $M$ a una forma $U$ usando solo operaciones elementales por **filas**.
> 3. El número de filas no nulas de $U$ (el rango $\operatorname{rn}(M)$) da $\dim(\operatorname{lin}(S))$. Los vectores de $V$ con esas filas como coordenadas en $B$ forman una **base de $\operatorname{lin}(S)$**.
> 4. Si buscas una base con vectores originales de $S$, usa solo descenso gaussiano descendente (sin remonte de Gauss-Jordan). Rastrea intercambios de filas y elige los $\vec{u}_i$ que conservan pivote (primer elemento no nulo).

A veces necesitas la operación inversa en $\mathbb{K}^n$: pasar de una base $\{\vec{e}'_1, \dots, \vec{e}'_r\}$ de $W$ a sus **ecuaciones implícitas** (el sistema homogéneo equivalente). Coloca esos $r$ vectores como columnas junto a $\vec{x} = (x_1, \dots, x_n)^T$ y escalona por filas. Pertenecer a $W$ exige no subir el rango de $r$. Por eso, igualar a cero las $n - r$ filas inferiores de la columna $\vec{x}$ produce el sistema buscado.

### 3. Matriz de cambio de base y transformación de coordenadas

Sean dos bases ordenadas de $V$ de dimensión $n$: la base de partida $B = (\vec{e}_1, \dots, \vec{e}_n)$ y la base nueva $B' = (\vec{e}'_1, \dots, \vec{e}'_n)$. Expresamos cada vector de $B'$ en función de $B$:

$$
\vec{e}'_j = \sum_{i=1}^n q_{ij} \vec{e}_i \quad \Longleftrightarrow \quad (\vec{e}'_j)_B = (q_{1j}, q_{2j}, \dots, q_{nj})^T
$$

Sea $\vec{v} \in V$ con columnas $(\vec{v})_B = (v_1, \dots, v_n)^T$ y $(\vec{v})_{B'} = (v'_1, \dots, v'_n)^T$. Sustituimos $\vec{e}'_j$ en $\vec{v} = \sum_{j=1}^n v'_j \vec{e}'_j$:

$$
\vec{v} = \sum_{j=1}^n v'_j \left(\sum_{i=1}^n q_{ij} \vec{e}_i\right) = \sum_{i=1}^n \left(\sum_{j=1}^n q_{ij} v'_j\right) \vec{e}_i = \sum_{i=1}^n v_i \vec{e}_i
$$

Por unicidad de las coordenadas en $B$, se cumple $v_i = \sum_{j=1}^n q_{ij} v'_j$. Esta igualdad vincula ambas columnas mediante la matriz cuadrada $P = (q_{ij}) \in M_{n \times n}(\mathbb{K})$:

> [!tip] Fórmulas del cambio de base
> Construye la **matriz de cambio de base** $P = M_{B' \to B}$ poniendo en cada **columna $j$** las coordenadas $(\vec{e}'_j)_B$ de $B'$ en $B$. Como $B'$ es base, sus $n$ columnas son independientes y **$P$ es siempre invertible** ($\operatorname{rn}(P) = n$). Análogamente, las columnas de $P^{-1} = M_{B \to B'}$ guardan las coordenadas de los vectores de $B$ expresados en la base $B'$.

$$
(\vec{v})_B = P (\vec{v})_{B'}, \qquad (\vec{v})_{B'} = P^{-1} (\vec{v})_B
$$

```mermaid
flowchart LR
    V["Vector abstracto v ∈ V<br/>(invariante físico)"] -- "c_B" --> CB["Coordenadas (v)_B ∈ 𝕂ⁿ<br/>en base B = (e₁, ..., eₙ)"]
    V -- "c_B'" --> CBP["Coordenadas (v)_B' ∈ 𝕂ⁿ<br/>en base B' = (e'₁, ..., e'ₙ)"]
    CBP -- "multiplica por P<br/>(columnas: vectores de B' en B)" --> CB
    CB -- "multiplica por P⁻¹<br/>(columnas: vectores de B en B')" --> CBP

    classDef inv fill:#064e3b,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    classDef coord fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    class V inv;
    class CB,CBP coord;
```

**Ejemplo resuelto 1 (algoritmo del espacio fila con matrices $2 \times 3$):** buscamos la dimensión y una base del espacio generado por tres matrices de $M_{2 \times 3}(\mathbb{R})$:

$$
A = \begin{pmatrix} 1 & 2 & -3 \\ 4 & 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 3 & -4 \\ 6 & 5 & 4 \end{pmatrix}, \qquad C = \begin{pmatrix} 3 & 8 & -11 \\ 16 & 10 & 9 \end{pmatrix}
$$

Usando la base canónica ordenada por filas, apilamos sus coordenadas en $M$ ($3 \times 6$). Aplicamos $F_2 - F_1 \to F_2$, $F_3 - 3F_1 \to F_3$ y luego $F_3 - 2F_2 \to F_3$:

$$
M = \begin{pmatrix} 1 & 2 & -3 & 4 & 0 & 1 \\ 1 & 3 & -4 & 6 & 5 & 4 \\ 3 & 8 & -11 & 16 & 10 & 9 \end{pmatrix} \sim \begin{pmatrix} 1 & 2 & -3 & 4 & 0 & 1 \\ 0 & 1 & -1 & 2 & 5 & 3 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{pmatrix}
$$

Al anularse la tercera fila, $\operatorname{rn}(M) = 2 < 3$. Así, las tres matrices son ligadas y generan un subespacio de dimensión $2$. Una base suya es $\{A, B - A\}$ (o $\{A, B\}$).

**Ejemplo resuelto 2 (cambio de base en $\mathbb{R}_2[x]$):** tomamos la base de potencias $B = (1, x, x^2)$ y la nueva base $B' = (x + 1, 2x, x^2 - 2)$. Sus coordenadas en $B$ son $(1, 1, 0)^T$, $(0, 2, 0)^T$ y $(-2, 0, 1)^T$. Colocándolas por columnas formamos $P$ e invertimos con Gauss-Jordan $[P \mid I_3] \sim [I_3 \mid P^{-1}]$:

$$
P = \begin{pmatrix} 1 & 0 & -2 \\ 1 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & 0 & 2 \\ -\frac{1}{2} & \frac{1}{2} & -1 \\ 0 & 0 & 1 \end{pmatrix}
$$

Dado el polinomio $p(x) = 3 + 2x + x^2$, sus coordenadas en $B$ son $(p)_B = (3, 2, 1)^T$. Para hallar sus coordenadas en $B'$ multiplicamos por $P^{-1}$: $(p)_{B'} = P^{-1}(3, 2, 1)^T = (5, -3/2, 1)^T$. Comprobación directa: $5(x + 1) - \frac{3}{2}(2x) + 1(x^2 - 2) = 5x + 5 - 3x + x^2 - 2 = 3 + 2x + x^2$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con coordenadas, espacio fila y cambio de base
> - **Invertir el sentido de $P$ (la trampa más común):** las columnas de $P$ expresan la base **nueva** $B'$ en función de la **antigua** $B$. Por ello $P$ transforma coordenadas **de $B'$ hacia $B$** ($(\vec{v})_B = P(\vec{v})_{B'}$). Si quieres las coordenadas nuevas $(\vec{v})_{B'}$ partiendo de la base canónica $B$, necesitas $P^{-1}$.
> - **Poner los vectores como filas en $P$ en lugar de como columnas:** la fórmula $(\vec{v})_B = P(\vec{v})_{B'}$ exige que cada columna sea $(\vec{e}'_j)_B$. Trasponerla cambia el resultado salvo en matrices simétricas.
> - **Mezclar operaciones de columna en el algoritmo del espacio fila:** en el algoritmo del espacio fila los vectores están puestos como **filas**. Operar por columnas altera el espacio fila generado.
> - **Olvidar que una base es ordenada:** intercambiar el orden de dos vectores de $B$ permuta las coordenadas del vector y las columnas de $P$.

Si solo quieres comprobar si $n$ vectores de un espacio de dimensión $n$ forman base (matriz cuadrada $M$), usa el determinante $\det(M) \neq 0$ de [[matrices-especiales-y-determinantes]]. Aun así, el descenso de Gauss resulta más rápido ($\mathcal{O}(n^3)$, coste cúbico de operaciones) para $n \ge 4$. Además devuelve una base cuando el rango no es máximo.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** denota las coordenadas mediante $(\vec{v})_B$ o $c_B(\vec{v})$ y llama $P$ a la matriz cuyas columnas son $B'$ en $B$. Insiste en distinguir $(\vec{v})_B = P(\vec{v})_{B'}$ del cálculo inverso $(\vec{v})_{B'} = P^{-1}(\vec{v})_B$.
- **Procesado de Señales e Imagen (DCT y JPEG):** en el estándar de compresión de imágenes JPEG, la Transformada Discreta del Coseno (DCT) cambia de base bloques de $8 \times 8$ píxeles en $\mathbb{R}^{64}$. Pasa de la base espacial de píxeles a frecuencias donde casi todos los detalles caen cerca de cero.
- **Robótica y Gráficos 3D:** pasar las coordenadas de un punto del marco local ($B'$) al marco fijo ($B$) aplica $(\vec{v})_B = P(\vec{v})_{B'}$. Se emplea una matriz de paso ortogonal (que conserva longitudes y ángulos).

## Conceptos Relacionados

- [[espacios-y-subespacios-vectoriales]] — Define los axiomas del espacio vectorial y los subespacios cuya dimensión y base extrae el algoritmo del espacio fila.
- [[independencia-lineal-bases-y-dimension]] — Garantiza la existencia y unicidad de las coordenadas respecto a cualquier base y define la dimensión que coincide con el rango del espacio fila.
- [[matrices-operaciones-y-eliminacion-gaussiana]] — Aporta las operaciones elementales por filas para escalonar en el algoritmo del espacio fila y el método $[P \mid I]$ para calcular $P^{-1}$.
- [[rango-y-teorema-de-rouche-frobenius]] — Conecta la igualdad entre el rango de filas y de columnas con la dimensión del espacio generado por un conjunto finito.
- [[matrices-especiales-y-determinantes]] — Permite verificar mediante $\det(P) \neq 0$ que una matriz de paso es invertible y caracteriza las matrices ortogonales cuyos cambios de base conservan longitudes y ángulos.
- [[representacion-matricial-y-cambio-de-base]] — Emplea el isomorfismo de coordenadas y la matriz de paso $P$ para traducir cualquier aplicación lineal a matriz y transformarla mediante $Q^{-1}FP$.
- [[producto-interno-norma-y-cauchy-schwarz]] — Usa las coordenadas $(\vec{u})_B$ y la matriz de Gram $G$ para calcular productos internos matricialmente y transformarlos por congruencia $P^+ G P$.
- [[map-algebra]] — Cierra el cuarto bloque de Álgebra dejando listas las coordenadas y matrices de paso para representar aplicaciones lineales.

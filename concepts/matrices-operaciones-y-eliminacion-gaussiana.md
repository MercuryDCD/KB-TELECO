---
area: matematicas
subarea: algebra-lineal-y-matricial
secondary_areas: []
sources: [algebra]
status: seed
aliases:
  - álgebra matricial
  - producto de matrices
  - matriz traspuesta
  - matriz adjunta
  - matriz elemental
  - eliminación gaussiana
  - método de Gauss-Jordan
  - matriz inversa
prerequisites:
  - "[[grupos-anillos-y-cuerpos]]"
updated: 2026-12-21
---

# Matrices, Operaciones y Eliminación Gaussiana

Dentro del álgebra lineal, las matrices sustituyen las listas largas de ecuaciones acopladas por tablas ordenadas de números. En [[grupos-anillos-y-cuerpos]] vimos qué es un cuerpo (una estructura donde sumamos, multiplicamos y dividimos por todo valor no nulo, como en reales o bits). Ese cuerpo permite despejar ecuaciones de una sola incógnita. Al pasar a sistemas con muchas incógnitas, las tablas heredan esa aritmética, pero su producto depende del orden de los factores. Dominar estas operaciones y la **eliminación gaussiana** desbloquea [[matrices-especiales-y-determinantes]] y el [[rango-y-teorema-de-rouche-frobenius]].

## Intuición e Invariante

Una matriz ordena números en filas y columnas para resumir en una sola tabla un sistema de ecuaciones lineales. La eliminación gaussiana aplica pasos reversibles sobre sus filas para desacoplar las incógnitas una a una. Así permite leer la solución o comprobar si existe otra tabla que deshaga su efecto.

Recuerda de [[grupos-anillos-y-cuerpos]] que un cuerpo fija las reglas válidas de suma y división para despejar incógnitas. Trabajar con una matriz aplica esa misma aritmética sobre bloques rectangulares de coeficientes. De este modo evitamos arrastrar los nombres de las variables en cada paso.

Imagina tres recetas químicas que mezclan tres ingredientes en distintas proporciones para lograr unas dosis finales. Si copias solo las proporciones en una tabla, puedes cambiar el orden de dos recetas o multiplicar una por dos. También puedes restar una receta a otra sin alterar la mezcla solución. Al anular ingredientes de arriba abajo, la última receta deja un único ingrediente despejado.

El invariante central es que **cada cambio válido entre filas equivale a aplicar una transformación totalmente reversible**. Como ningún paso destruye información, el sistema transformado conserva exactamente las mismas soluciones que el original.

## Formalismo Canónico

Organizamos primero las operaciones básicas entre tablas de números y sus simetrías al girar filas en columnas. Después formalizamos las operaciones por filas como matrices invertibles para justificar Gauss, Gauss-Jordan y la matriz inversa.

### 1. Álgebra matricial y trasposición sobre un cuerpo

> [!note] Definición de matriz y operaciones básicas
> Sea $\mathbb{K}$ un cuerpo conmutativo: los reales ($\mathbb{R}$), los complejos ($\mathbb{C}$) o los bits binarios ($\mathbb{Z}_2 = \{0, 1\}$). Una **matriz** $A \in M_{m \times n}(\mathbb{K})$ es una tabla de $m$ filas y $n$ columnas en el conjunto de matrices $m \times n$ sobre $\mathbb{K}$. Cada entrada $a_{ij} \in \mathbb{K}$ ocupa la fila $i \in \{1, \dots, m\}$ y la columna $j \in \{1, \dots, n\}$. Dos matrices del mismo tamaño son **iguales** si coinciden entrada a entrada ($a_{ij} = b_{ij}$).
>
> Dadas $A, B \in M_{m \times n}(\mathbb{K})$ y un escalar (un número del cuerpo) $\lambda \in \mathbb{K}$:
> - **Suma y producto por escalar:** se operan entrada a entrada, $(A + B)_{ij} = a_{ij} + b_{ij}$ y $(\lambda A)_{ij} = \lambda a_{ij}$. La matriz nula $O_{m \times n}$ tiene todas sus entradas iguales a $0$.
> - **Producto matricial:** exige que las columnas de $A$ igualen las filas de $B$. Si $A$ es $m \times p$ y $B$ es $p \times n$, entonces $C = AB$ tiene tamaño $m \times n$.

Cada entrada $(i, j)$ del producto $C = AB$ empareja la fila $i$ de $A$ con la columna $j$ de $B$. Luego multiplica pareja a pareja y suma los resultados:

$$
c_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj}
$$

Los casos de una sola dimensión reciben nombre propio. Una matriz $m \times 1$ es un **vector columna**, y una matriz $1 \times n$ es un **vector fila**.

En $M_{m \times n}(\mathbb{K})$, la suma forma un grupo abeliano (operación cerrada, asociativa y conmutativa, con neutro $O$ y opuesta $-A$). El producto matricial es asociativo (agrupar con paréntesis no cambia el resultado: $(AB)C = A(BC)$). También es distributivo respecto a la suma ($A(B + C) = AB + AC$ y $(B + C)A = BA + CA$). Sin embargo, **el producto no conmuta** ($AB \neq BA$ en general, incluso en matrices cuadradas $n \times n$ con $n \ge 2$). Tampoco admite cancelación: para $n \ge 2$ existen matrices no nulas cuyo producto vale $O$ (divisores de cero, como vimos en [[grupos-anillos-y-cuerpos]]).

> [!tip] Trasposición y adjunta compleja
> Dada $A = (a_{ij}) \in M_{m \times n}(\mathbb{K})$, su **traspuesta** $A^T \in M_{n \times m}(\mathbb{K})$ pasa filas a columnas: $(A^T)_{ij} = a_{ji}$. Cumple $(A^T)^T = A$, $(A + B)^T = A^T + B^T$ y $(\lambda A)^T = \lambda A^T$.
>
> Si $\mathbb{K} = \mathbb{C}$, definimos la **conjugada** $\bar{A}$ cambiando el signo de la parte imaginaria de cada entrada ($\bar{a}_{ij}$). La **matriz adjunta** (traspuesta conjugada) se denota $A^+ = \bar{A}^T$ (o $A^H$, de *Hermitiana*) y conjuga escalares: $(\lambda A)^+ = \bar{\lambda} A^+$.

Tanto la trasposición como la adjunta invierten el orden en productos cuando las dimensiones encajan:

$$
(AB)^T = B^T A^T, \qquad (AB)^+ = B^+ A^+
$$

### 2. Operaciones elementales, matrices elementales e inversa

Una matriz cuadrada $A \in M_{n \times n}(\mathbb{K})$ posee una **diagonal principal** $\{a_{11}, a_{22}, \dots, a_{nn}\}$, cuya suma es la **traza**, $\operatorname{tr}(A) = \sum_{i=1}^n a_{ii}$. La **matriz identidad** $I_n = (\delta_{ij})$ tiene unos en la diagonal y ceros fuera (donde $\delta_{ij} = 1$ si $i = j$ y $0$ si $i \neq j$). Actúa como neutro multiplicativo ($A I_n = I_n A = A$). Decimos que $A$ es **invertible** (también llamada *no singular*, pues deshace la transformación) si existe $A^{-1} \in M_{n \times n}(\mathbb{K})$ tal que $A A^{-1} = A^{-1} A = I_n$. Si existe, $A^{-1}$ es única y cumple:

$$
(A^{-1})^{-1} = A, \qquad (AB)^{-1} = B^{-1} A^{-1}, \qquad (A^T)^{-1} = (A^{-1})^T, \qquad (A^+)^{-1} = (A^{-1})^+
$$

Para escalonar matrices e invertirlas usamos las **tres operaciones elementales por filas** sobre una matriz $A$ (anotadas con $F_i$ para la fila $i$):
1. **Intercambio:** $F_i \leftrightarrow F_j$ (permuta las filas $i$ y $j$; su inversa es ella misma).
2. **Escalado no nulo:** $k F_i \to F_i$ con $k \in \mathbb{K}, k \neq 0$ (su inversa es $\frac{1}{k} F_i \to F_i$).
3. **Combinación:** $F_i + k F_j \to F_i$ con $i \neq j$ (su inversa es $F_i - k F_j \to F_i$).

Si aplicamos una operación elemental $e$ a la matriz identidad $I_m$, obtenemos su **matriz elemental asociada** $E = e(I_m)$. El teorema clave garantiza que aplicar $e$ a las filas de cualquier matriz $A \in M_{m \times n}(\mathbb{K})$ equivale a multiplicar por la izquierda:

$$
e(A) = E A
$$

Como toda operación elemental se deshace mediante otra operación elemental, toda matriz elemental $E$ es invertible. Por ello, si una secuencia de operaciones $e_1, \dots, e_p$ transforma $A$ en la identidad ($E_p \cdots E_1 A = I_n$), esa misma cadena transforma $I_n$ en $A^{-1} = E_p \cdots E_1 I_n$.

### 3. Eliminación de Gauss, Gauss-Jordan e inversión por bloques

Una matriz está en **forma escalonada** si el primer elemento no nulo de cada fila (**pivote**) está estrictamente a la derecha del pivote superior. Además, todas las filas nulas quedan abajo. Está en **forma escalonada reducida** (o canónica por filas) si además cada pivote vale $1$ y solo hay ceros sobre y bajo cada pivote.

```mermaid
flowchart LR
    A["Matriz ampliada [A | b] o [A | I]"] --> B["1. Descenso (Gauss)<br/>Operaciones elementales hasta forma escalonada"]
    B --> C["Sustitución hacia atrás<br/>Despeje desde la última fila"]
    B --> D["2. Normalización y Remonte (Gauss-Jordan)<br/>Pivotes a 1 y ceros sobre cada pivote"]
    D --> E["Lectura directa: [I | x] o [I | A⁻¹]"]

    classDef step fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef out fill:#064e3b,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    class A,B,D step;
    class C,E out;
```

> [!important] Algoritmos de Gauss-Jordan e inversión $[A \mid I]$
> Considera un sistema $A\vec{x} = \vec{b}$, donde $A$ ($m \times n$) guarda coeficientes, $\vec{x}$ ($n \times 1$) las incógnitas y $\vec{b}$ ($m \times 1$) los términos independientes. Pegamos $A$ y $\vec{b}$ lado a lado formando la **matriz ampliada** $[A \mid \vec{b}]$.
> 1. **Descenso (eliminación de Gauss):** recorremos columnas de izquierda a derecha buscando un pivote no nulo. Si toda la columna inferior es nula, pasamos a la siguiente columna. Si hay un valor no nulo abajo, intercambiamos filas y anulamos debajo con $F_i + k F_j \to F_i$. Luego despejamos por **sustitución hacia atrás**.
> 2. **Normalización y remonte (Gauss-Jordan):** escalamos cada fila no nula para que su pivote sea $1$. Después anulamos los elementos *encima* de cada pivote.
> 3. **Cálculo de $A^{-1}$:** para $A \in M_{n \times n}(\mathbb{K})$, pegamos $A$ e $I_n$ en una matriz por bloques $[A \mid I_n]$ de tamaño $n \times 2n$. Aplicamos Gauss-Jordan por filas completas. Si aparece una fila nula a la izquierda, $A$ **no es invertible**. Si alcanzamos $[I_n \mid B]$, entonces $A^{-1} = B$.

El coste para una matriz cuadrada $n \times n$ densa (sin apenas ceros) crece con el cubo del tamaño, $\mathcal{O}(n^3)$ operaciones. El descenso de Gauss emplea unas $\frac{2}{3}n^3$. En el cuerpo binario $\mathbb{Z}_2$, suma y resta coinciden ($1 + 1 = 0$). Además, el único pivote no nulo posible ya vale $1$.

**Ejemplo resuelto (inversa de una matriz $3 \times 3$ por $[A \mid I_3]$):** calculamos la inversa de $A$ mediante operaciones por filas:

$$
A = \begin{pmatrix} 1 & 0 & 2 \\ 2 & -1 & 3 \\ 4 & 1 & 8 \end{pmatrix} \quad \Longrightarrow \quad [A \mid I_3] = \left(\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\ 2 & -1 & 3 & 0 & 1 & 0 \\ 4 & 1 & 8 & 0 & 0 & 1 \end{array}\right)
$$

1. **Descenso:** anulamos la primera columna bajo el pivote $(1, 1)$ con $F_2 - 2F_1 \to F_2$ y $F_3 - 4F_1 \to F_3$:

$$
\left(\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\ 0 & -1 & -1 & -2 & 1 & 0 \\ 0 & 1 & 0 & -4 & 0 & 1 \end{array}\right) \xrightarrow{F_3 + F_2 \to F_3} \left(\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\ 0 & -1 & -1 & -2 & 1 & 0 \\ 0 & 0 & -1 & -6 & 1 & 1 \end{array}\right)
$$

2. **Remonte y normalización:** ninguna fila izquierda es nula, luego $A$ es invertible. Anulamos sobre el tercer pivote con $F_1 + 2F_3 \to F_1$ y $F_2 - F_3 \to F_2$, y aplicamos $-F_2 \to F_2$, $-F_3 \to F_3$:

$$
\left(\begin{array}{ccc|ccc} 1 & 0 & 0 & -11 & 2 & 2 \\ 0 & -1 & 0 & 4 & 0 & -1 \\ 0 & 0 & -1 & -6 & 1 & 1 \end{array}\right) \xrightarrow{-F_2,\, -F_3} \left(\begin{array}{ccc|ccc} 1 & 0 & 0 & -11 & 2 & 2 \\ 0 & 1 & 0 & -4 & 0 & 1 \\ 0 & 0 & 1 & 6 & -1 & -1 \end{array}\right)
$$

3. **Resultado:** leemos directamente el bloque derecho y comprobamos que $A A^{-1} = I_3$:

$$
A^{-1} = \begin{pmatrix} -11 & 2 & 2 \\ -4 & 0 & 1 \\ 6 & -1 & -1 \end{pmatrix}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con productos, inversas y eliminación
> - **Invertir mal el orden en productos y traspuestas:** tanto la traspuesta como la inversa cambian el orden: $(AB)^T = B^T A^T$ y $(AB)^{-1} = B^{-1} A^{-1}$, nunca $A^{-1} B^{-1}$.
> - **Suponer que $(A + B)^{-1} = A^{-1} + B^{-1}$:** falso casi siempre (basta tomar $A = I$ y $B = -I$, cuya suma es $O$ y carece de inversa).
> - **Mezclar operaciones de fila y columna al resolver sistemas:** en $[A \mid \vec{b}]$ y $[A \mid I]$ solo están permitidas operaciones **por filas**. Operar con columnas cambia el orden o la escala de las incógnitas y arruina el bloque derecho.
> - **Multiplicar una fila por $0$ o reemplazarla por otra sin conservarla:** escribir $0 F_i \to F_i$ destruye ecuaciones. La operación válida $F_i + k F_j \to F_i$ exige $i \neq j$ (o escalar no nulo delante de $F_i$).

En coma flotante (números reales finitos en ordenador), elegir un pivote muy cercano a cero amplifica los errores de redondeo. Por eso los programas aplican **pivoteo parcial**. En cada paso intercambian filas para poner en el pivote el elemento de mayor valor absoluto de esa columna.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** desarrolla el álgebra matricial sobre cualquier cuerpo $\mathbb{K}$ ($\mathbb{R}$, $\mathbb{C}$ y $\mathbb{Z}_2$). Denota la traspuesta conjugada como $A^+$ (o $A^H$) y distingue Gauss (descenso más sustitución) de Gauss-Jordan (hasta forma canónica).
- **Análisis de Circuitos y Simulación (SPICE):** el simulador estándar SPICE modela redes con sistemas $\mathbf{Z}\mathbf{I} = \mathbf{E}_m$ (impedancias) o $\mathbf{Y}\mathbf{V} = \mathbf{I}_n$ (admitancias). En vez de invertir, usa factorización LU (dividir en dos matrices triangulares) porque conserva la abundancia de ceros y cuesta menos.
- **Computación Científica (Python/MATLAB):** nunca calcules `inv(A) @ b` para resolver un sistema lineal. Usa `numpy.linalg.solve(A, b)` (en MATLAB `A \ b`), que ejecuta eliminación gaussiana con pivoteo parcial y evita errores numéricos y trabajo redundante.

## Conceptos Relacionados

- [[grupos-anillos-y-cuerpos]] — Define los cuerpos $\mathbb{R}$, $\mathbb{C}$ y $\mathbb{Z}_2$ de las entradas matriciales. También explica por qué $M_{n \times n}(\mathbb{K})$ es un anillo con divisores de cero mientras las matrices invertibles forman un grupo.
- [[matrices-especiales-y-determinantes]] — Clasifica matrices con simetrías útiles (triangulares, simétricas, ortogonales, unitarias) y desarrolla los determinantes, el adjunto clásico (construido con cofactores) y las inversas laterales.
- [[rango-y-teorema-de-rouche-frobenius]] — Utiliza el número de pivotes obtenidos tras el descenso gaussiano para definir el rango y clasificar cualquier sistema lineal en compatible o incompatible.
- [[coordenadas-espacio-fila-y-cambio-de-base]] — Emplea la eliminación por filas en el algoritmo del espacio fila y el método $[P \mid I]$ para invertir matrices de cambio de base.
- [[representacion-matricial-y-cambio-de-base]] — Traduce la composición de aplicaciones lineales al producto matricial $HF$ y usa $[P \mid I]$ para calcular cambios de base $Q^{-1}FP$.
- [[numeros-complejos-euler-y-raices]] — Realiza el cuerpo complejo $\mathbb{C}$ mediante el subcuerpo de matrices reales $2 \times 2$ de rotación escalada $aI + bJ$.
- [[map-algebra]] — Integra esta nota en el tercer bloque de Álgebra como motor algorítmico para sistemas lineales, rango e inversión.

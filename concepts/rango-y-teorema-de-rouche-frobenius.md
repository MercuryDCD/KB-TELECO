---
area: matematicas
subarea: algebra-lineal-y-matricial
secondary_areas:
  - circuitos-y-electronica
sources: [algebra]
status: seed
aliases:
  - rango de una matriz
  - teorema de Rouché-Frobenius
  - sistema compatible determinado
  - sistema compatible indeterminado
  - sistema incompatible
  - sistema homogéneo
  - variables libres
prerequisites:
  - "[[matrices-operaciones-y-eliminacion-gaussiana]]"
updated: 2026-12-21
---

# Rango y Teorema de Rouché-Frobenius

Cuando un sistema lineal tiene distinto número de ecuaciones que de incógnitas, o filas repetidas, la inversa cuadrada deja de existir. En [[matrices-operaciones-y-eliminacion-gaussiana]] vimos cómo escalonar una tabla mediante tres operaciones reversibles por filas. Estas consisten en intercambiar filas, escalar por un valor no nulo o sumar un múltiplo de otra fila. El **rango** cuenta cuántas ecuaciones independientes sobreviven tras limpiar esa redundancia. El **teorema de Rouché-Frobenius** compara ese rango con el de la tabla ampliada para clasificar cualquier sistema. Este criterio gobierna sistemas sobre los números reales ($\mathbb{R}$) y los bits binarios ($\mathbb{Z}_2 = \{0, 1\}$), así como las redes de [[analisis-por-mallas-y-nudos]].

## Intuición e Invariante

El rango de una matriz mide cuántas de sus filas o columnas aportan información nueva sin fabricarse combinando las demás. El teorema de Rouché-Frobenius compara cuántas ecuaciones independientes fijan las incógnitas frente a cuántas sobreviven al incluir los términos buscados. Así decide si el sistema carece de solución, tiene solución única o deja incógnitas sin fijar.

Recuerda de [[matrices-operaciones-y-eliminacion-gaussiana]] que escalonar una matriz crea ceros bajo una escalera descendente hasta aislar un primer elemento no nulo (pivote) en cada fila útil. Si una ecuación repite exactamente la suma de múltiplos de otras, ese proceso la convierte en una fila entera de ceros.

Piensa en tres balanzas que pesan tres piezas desconocidas. Si dos pesadas dicen lo mismo con palabras distintas (una duplica a la otra), solo tienes **dos** pistas independientes para **tres** piezas. Al faltar un dato, una pieza queda libre para tomar distintos valores. Si la tercera pesada afirma además un peso contradictorio con las anteriores, la incoherencia vuelve el sistema imposible.

El invariante central es que **las operaciones elementales conservan el rango**. Además, el número máximo de filas independientes coincide siempre con el número máximo de columnas independientes.

## Formalismo Canónico

Definimos primero el rango de forma operativa mediante pivotes y comprobamos sus propiedades estructurales. Luego enunciamos el teorema de Rouché-Frobenius sobre cualquier cuerpo $\mathbb{K}$ (estructura numérica donde todo elemento no nulo tiene inverso). Por último, detallamos los sistemas con término independiente nulo (**sistemas homogéneos**).

### 1. Rango de una matriz y equivalencia fila–columna

> [!note] Definición operativa de rango y cotas
> Sea $A \in M_{m \times n}(\mathbb{K})$ una tabla de $m$ filas y $n$ columnas en el cuerpo $\mathbb{K}$. Llamamos **rango** de $A$, escrito $\operatorname{rn}(A)$ o $r(A)$, al número de filas no nulas tras escalonarla por filas. Ese recuento coincide siempre con el número de **pivotes** de cualquier forma escalonada suya.
>
> El rango satisface cuatro propiedades universales (donde $A^T$ es la traspuesta que pasa filas a columnas y $O$ es la matriz nula de todo ceros):
> 1. **Igualdad fila–columna:** el rango de las filas de $A$ coincide siempre con el rango de sus columnas, luego $\operatorname{rn}(A) = \operatorname{rn}(A^T)$.
> 2. **Cota por dimensiones:** $\operatorname{rn}(A) \le \min(m, n)$ (y $\operatorname{rn}(A) = 0$ si y solo si $A = O$).
> 3. **Invariancia elemental:** si $A \sim B$ (se transforma mediante operaciones elementales de fila o columna), entonces $\operatorname{rn}(A) = \operatorname{rn}(B)$.
> 4. **Cota del producto:** para matrices multiplicables $A$ y $B$, vale $\operatorname{rn}(AB) \le \min\big(\operatorname{rn}(A), \operatorname{rn}(B)\big)$.

Desde los determinantes de [[matrices-especiales-y-determinantes]], el rango $\operatorname{rn}(A)$ iguala el orden de la mayor submatriz cuadrada con determinante no nulo. Recuerda que $\det(A)$ vale $0$ cuando una matriz cuadrada pierde invertibilidad. Si $A$ es cuadrada $n \times n$, es invertible si y solo si tiene **rango completo** ($\operatorname{rn}(A) = n$, equivalente a $\det(A) \neq 0$).

### 2. Teorema de Rouché-Frobenius sobre $\mathbb{R}$, $\mathbb{C}$ y $\mathbb{Z}_2$

Consideremos un sistema lineal de $m$ ecuaciones y $n$ incógnitas escrito como $A\vec{x} = \vec{b}$. Aquí $A \in M_{m \times n}(\mathbb{K})$ guarda coeficientes, $\vec{x}$ ($n \times 1$) reúne las incógnitas y $\vec{b}$ ($m \times 1$) los términos independientes. Pegamos $\vec{b}$ como última columna para formar la **matriz ampliada** $M = [A \mid \vec{b}]$ de tamaño $m \times (n + 1)$. Como añadir una columna solo puede mantener el rango o aumentarlo en una unidad ($\operatorname{rn}(M) \in \{\operatorname{rn}(A), \operatorname{rn}(A) + 1\}$), solo existen tres escenarios posibles:

> [!important] Teorema de Rouché-Frobenius
> Sea $A\vec{x} = \vec{b}$ un sistema de $m$ ecuaciones y $n$ incógnitas sobre un cuerpo $\mathbb{K}$, con matriz ampliada $M = [A \mid \vec{b}]$:
> 1. **Sistema incompatible (SI):** si $\operatorname{rn}(A) \neq \operatorname{rn}(M)$ (necesariamente $\operatorname{rn}(M) = \operatorname{rn}(A) + 1$), aparece una ecuación del tipo $0 = c \neq 0$. El sistema **no tiene solución**.
> 2. **Sistema compatible determinado (SCD):** si $\operatorname{rn}(A) = \operatorname{rn}(M) = n$, hay tantos pivotes como incógnitas. El sistema tiene **solución única**.
> 3. **Sistema compatible indeterminado (SCI):** si $\operatorname{rn}(A) = \operatorname{rn}(M) = r < n$, quedan $k = n - r$ **variables libres** (columnas sin pivote). En cuerpos infinitos (reales $\mathbb{R}$ o complejos $\mathbb{C}$) hay infinitas soluciones. En un cuerpo finito de $q$ elementos (como $\mathbb{Z}_2$, donde $q = 2$) hay $q^{n - r}$ soluciones.

```mermaid
flowchart TD
    S["Sistema Ax = b (n incógnitas) y ampliada M = [A | b]"] --> C1{"¿rn(A) = rn(M)?"}
    C1 -- "No (rn(M) = rn(A) + 1)" --> SI["Incompatible: 0 soluciones"]
    C1 -- "Sí (r = rn(A))" --> C2{"¿r = n?"}
    C2 -- "Sí" --> SCD["Compatible determinado: solución única"]
    C2 -- "No (r < n)" --> SCI["Compatible indeterminado: n - r variables libres<br/>(∞ en ℝ/ℂ; 2^(n-r) en ℤ₂)"]

    classDef q fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef bad fill:#7f1d1d,stroke:#f87171,color:#e2e8f0,stroke-width:1.5px;
    classDef ok fill:#064e3b,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    class S,C1,C2 q;
    class SI bad;
    class SCD,SCI ok;
```

### 3. Sistemas homogéneos y estructura de las soluciones

Un sistema se llama **homogéneo** cuando su vector de términos independientes es nulo: $A\vec{x} = \vec{0}$. Como la última columna de $[A \mid \vec{0}]$ contiene solo ceros, nunca puede aportar un pivote nuevo, luego $\operatorname{rn}(A) = \operatorname{rn}([A \mid \vec{0}])$ siempre. Todo sistema homogéneo es **siempre compatible**, pues al menos admite la **solución trivial** $\vec{x} = \vec{0}$. Si $\operatorname{rn}(A) = n$, esa es la única solución. Si $\operatorname{rn}(A) < n$ (automático cuando $m < n$, más incógnitas que ecuaciones), existen soluciones no nulas con $n - \operatorname{rn}(A)$ parámetros libres.

Además, cualquier sistema compatible $A\vec{x} = \vec{b}$ hereda su familia de soluciones de su sistema homogéneo asociado $A\vec{x} = \vec{0}$. Sea $\vec{x}_p$ una solución particular de $A\vec{x} = \vec{b}$. Toda otra solución $\vec{x}$ se escribe de forma única como $\vec{x}_p + \vec{x}_h$, siendo $\vec{x}_h$ solución del homogéneo ($A(\vec{x}_p + \vec{x}_h) = \vec{b} + \vec{0} = \vec{b}$).

**Ejemplo resuelto 1 (discusión con parámetro en $\mathbb{R}$):** clasificamos el sistema siguiente según $k \in \mathbb{R}$:

$$
\left\{\begin{aligned}
x + y + z &= 2 \\
x + 2y + kz &= 3 \\
2x + ky + (k+1)z &= 5
\end{aligned}\right. \quad \Longrightarrow \quad M = \left(\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
1 & 2 & k & 3 \\
2 & k & k+1 & 5
\end{array}\right)
$$

1. **Estudio del determinante de $A$:** como $A$ es $3 \times 3$, calculamos $\det(A) = -(k - 1)(k - 3)$. Si $k \neq 1$ y $k \neq 3$, entonces $\det(A) \neq 0$, luego $\operatorname{rn}(A) = \operatorname{rn}(M) = 3$: **SCD** (solución única).
2. **Caso $k = 1$:** aplicamos $F_2 - F_1 \to F_2$, $F_3 - 2F_1 \to F_3$ y luego $F_3 + F_2 \to F_3$ sobre $M$:

$$
M|_{k=1} = \left(\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
1 & 2 & 1 & 3 \\
2 & 1 & 2 & 5
\end{array}\right) \sim \left(\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
0 & 1 & 0 & 1 \\
0 & -1 & 0 & 1
\end{array}\right) \sim \left(\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
0 & 1 & 0 & 1 \\
0 & 0 & 0 & 2
\end{array}\right)
$$

Aquí $\operatorname{rn}(A) = 2$ (dos pivotes en $A$), pero la última fila da $0 = 2$, luego $\operatorname{rn}(M) = 3$: **SI** (sin solución).
3. **Caso $k = 3$:** escalonando $M|_{k=3}$ con $F_2 - F_1 \to F_2$, $F_3 - 2F_1 \to F_3$ y $F_3 - F_2 \to F_3$:

$$
M|_{k=3} = \left(\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
1 & 2 & 3 & 3 \\
2 & 3 & 4 & 5
\end{array}\right) \sim \left(\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
0 & 1 & 2 & 1 \\
0 & 1 & 2 & 1
\end{array}\right) \sim \left(\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
0 & 1 & 2 & 1 \\
0 & 0 & 0 & 0
\end{array}\right)
$$

Resulta $\operatorname{rn}(A) = \operatorname{rn}(M) = 2 < 3$: **SCI** con $3 - 2 = 1$ variable libre ($z = t \in \mathbb{R}$, dando $(x, y, z) = (1 + t, 1 - 2t, t)$).

**Ejemplo resuelto 2 (sistema finito sobre $\mathbb{Z}_2$):** resolvemos en el cuerpo binario ($\bar{1} + \bar{1} = \bar{0}$):

$$
\left\{\begin{aligned}
x_1 + x_2 &= \bar{1} \\
x_1 + x_2 + x_3 &= \bar{1}
\end{aligned}\right. \quad \Longrightarrow \quad M = \left(\begin{array}{ccc|c}
\bar{1} & \bar{1} & \bar{0} & \bar{1} \\
\bar{1} & \bar{1} & \bar{1} & \bar{1}
\end{array}\right) \xrightarrow{F_2 + F_1 \to F_2} \left(\begin{array}{ccc|c}
\bar{1} & \bar{1} & \bar{0} & \bar{1} \\
\bar{0} & \bar{0} & \bar{1} & \bar{0}
\end{array}\right)
$$

Vemos $\operatorname{rn}(A) = \operatorname{rn}(M) = 2 < 3$: el sistema es compatible indeterminado con $3 - 2 = 1$ parámetro libre ($x_2 \in \mathbb{Z}_2$, ya que $x_3 = \bar{0}$ queda fijado por el segundo pivote). Así $x_1 = \bar{1} + x_2$, $x_3 = \bar{0}$, produciendo exactamente $2^1 = 2$ soluciones: $(\bar{1}, \bar{0}, \bar{0})$ y $(\bar{0}, \bar{1}, \bar{0})$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes al aplicar rango y Rouché-Frobenius
> - **Contar el rango antes de terminar el escalonamiento:** una matriz con $3$ filas no nulas puede tener rango $2$ o $1$ si una fila es combinación lineal (suma de múltiplos) de otras. Hay que completar ceros bajo toda la escalera.
> - **Elegir una columna con pivote como parámetro libre:** en el ejemplo binario anterior, $x_3$ tiene su propio pivote ($x_3 = \bar{0}$), por lo que **no** puede elegirse libre. Las variables libres corresponden únicamente a las columnas **sin pivote**.
> - **Concluir que $\det(A) = 0$ implica sistema incompatible:** en sistemas cuadrados $n \times n$, $\det(A) = 0$ solo indica $\operatorname{rn}(A) < n$. El sistema puede ser incompatible ($\operatorname{rn}(M) > \operatorname{rn}(A)$) o compatible indeterminado ($\operatorname{rn}(M) = \operatorname{rn}(A)$), como muestran $k = 1$ y $k = 3$ arriba.
> - **Suponer infinitas soluciones en todo SCI:** en $\mathbb{R}$ o $\mathbb{C}$ un grado de libertad produce infinitas soluciones. En $\mathbb{Z}_2$ genera exactamente $2^{n - \operatorname{rn}(A)}$ soluciones finitas, base para corregir errores en mensajes binarios.

Al discutir parámetros, evita dividir por expresiones que dependan del parámetro durante el escalonamiento. Si lo haces, estudia por separado los valores que anulan ese divisor para no perder casos singulares ni dividir por cero.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** presenta primero Rouché-Frobenius mediante los peldaños de la forma escalonada (rango por filas). Después lo conecta con la independencia de columnas y la relación entre entradas anuladas y salidas alcanzables (teorema de las dimensiones).
- **Análisis de Circuitos ([[analisis-por-mallas-y-nudos]]):** en una red unida en una sola pieza (conexa) de $N$ nodos, su tabla de admitancias $\mathbf{Y}_{\text{indef}}$ ($N \times N$ sin referencia) tiene filas de suma cero. Su rango cae a $N - 1 < N$: sumar una tensión fija $V_0$ a las tensiones $\mathbf{V}$ no cambia las corrientes. Fijar un nodo de tierra ($V_{\text{ref}} = 0\text{ V}$) suprime esa redundancia, restaura el rango $N - 1$ y asegura solución única.
- **Códigos Correctores de Errores:** la condición de paridad $H \vec{x} = \vec{0}$ (con vector columna $\vec{x}$ en $\mathbb{Z}_2$ y matriz de control $H$) forma un sistema homogéneo. Sus $2^{n - \operatorname{rn}(H)}$ soluciones definen exactamente las palabras válidas del código lineal de $n$ bits.

## Conceptos Relacionados

- [[matrices-operaciones-y-eliminacion-gaussiana]] — Introduce las operaciones elementales y la reducción a forma escalonada con las que se define y calcula el rango.
- [[matrices-especiales-y-determinantes]] — Aporta el criterio equivalente $\det(A) \neq 0$ para matrices cuadradas y los determinantes de submatrices para discutir rangos con parámetros.
- [[analisis-por-mallas-y-nudos]] — Muestra cómo fijar un nodo de referencia en circuitos eléctricos elimina un grado de libertad redundante para garantizar $\operatorname{rn}(\mathbf{Y}) = N - 1$ (solución única).
- [[grupos-anillos-y-cuerpos]] — Fundamenta las operaciones en cuerpos finitos como $\mathbb{Z}_2$, donde un sistema indeterminado posee un número finito de soluciones.
- [[espacios-y-subespacios-vectoriales]] — Interpreta el conjunto de soluciones de todo sistema lineal homogéneo $A\vec{x} = \vec{0}$ como un subespacio vectorial de $\mathbb{K}^n$.
- [[independencia-lineal-bases-y-dimension]] — Utiliza el rango para decidir la independencia lineal de un conjunto de vectores y fija la dimensión $n - \operatorname{rn}(A)$ del espacio solución homogéneo.
- [[coordenadas-espacio-fila-y-cambio-de-base]] — Iguala la dimensión del subespacio generado por filas o columnas con el rango $\operatorname{rn}(M)$ en el algoritmo del espacio fila.
- [[aplicaciones-lineales-nucleo-e-imagen]] — Conecta el rango matricial con la dimensión de la imagen y resuelve el núcleo mediante sistemas homogéneos.
- [[codigos-lineales-detectores-y-correctores]] — Aplica la condición homogénea $H\vec{c}^T = \vec{0}$ sobre $\mathbb{Z}_2$ para definir palabras válidas y detectar errores mediante el síndrome.
- [[map-algebra]] — Ubica esta nota al cierre del tercer bloque de Álgebra como criterio universal de existencia y unicidad de soluciones.

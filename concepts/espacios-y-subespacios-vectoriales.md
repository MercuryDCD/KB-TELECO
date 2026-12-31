---
area: matematicas
subarea: algebra-lineal-y-matricial
secondary_areas: []
sources: [algebra]
status: seed
aliases:
  - espacio vectorial
  - subespacio vectorial
  - ley de composición externa
  - vector nulo
  - suma de subespacios
  - suma directa
  - subespacios impropios
prerequisites:
  - "[[grupos-anillos-y-cuerpos]]"
  - "[[rango-y-teorema-de-rouche-frobenius]]"
updated: 2026-12-21
---

# Espacios y Subespacios Vectoriales

En [[grupos-anillos-y-cuerpos]] vimos qué es un cuerpo: un sistema numérico con suma, resta, multiplicación y división. En [[rango-y-teorema-de-rouche-frobenius]] comprobamos que un sistema lineal homogéneo (sin términos independientes) siempre tiene soluciones estructuradas. Un **espacio vectorial** reúne objetos que podemos sumar entre sí y estirar mediante números —llamados **escalares**— de un cuerpo. Un **subespacio vectorial** aísla trozos internos cerrados bajo esas mismas dos operaciones. Esta estructura unifica el estudio de [[independencia-lineal-bases-y-dimension]] y [[coordenadas-espacio-fila-y-cambio-de-base]].

## Intuición e Invariante

Un espacio vectorial reúne objetos (llamados vectores) que podemos sumar entre sí sin salir del conjunto. Además, permite multiplicarlos por números del cuerpo manteniendo el resultado dentro del mismo conjunto. Un subespacio vectorial es un subconjunto que contiene al vector cero y permanece cerrado bajo esas mismas sumas y escalados. Así, cualquier operación válida dentro de un plano que pasa por el origen nunca te expulsa fuera de ese plano.

Recuerda de [[grupos-anillos-y-cuerpos]] que un grupo abeliano garantiza suma conmutativa, elemento neutro y elemento opuesto. Recuerda también que un cuerpo aporta los números con los que medimos o escalamos (como los reales o los bits binarios). En un espacio vectorial mezclamos ambas piezas: una suma interna entre vectores y un estiramiento externo usando escalares del cuerpo.

Imagina una hoja de papel plana infinita apoyada exactamente sobre el origen $(0, 0, 0)$ del espacio tridimensional. Si dibujas dos flechas que empiezan en el origen y viven sobre ese papel, su suma también cae dentro del papel. Si alargas, encoges o inviertes cualquiera de esas flechas, sigue tumbada sobre la misma hoja. Ahora sube el papel un metro hacia arriba para que ya no pase por el origen. Al sumar dos puntos de la hoja duplicas su altura y te sales de ella, rompiendo el cierre.

El invariante central es **el cierre bajo suma y escalado**. Sumar o escalar elementos dentro de un espacio o subespacio nunca produce un resultado fuera de él. Además, el origen (el elemento neutro para la suma) actúa como ancla obligatoria de todo subespacio posible.

## Formalismo Canónico

Formalizamos primero los ocho axiomas de un espacio vectorial sobre un cuerpo numérico genérico $\mathbb{K}$ (como los reales o los bits). Después demostramos el criterio reducido de subespacio y clasificamos la intersección, la suma y la suma directa.

### 1. Axiomas de espacio vectorial sobre un cuerpo

> [!note] Definición de $\mathbb{K}$-espacio vectorial
> Sea $\mathbb{K}$ un cuerpo conmutativo de **escalares** (típicamente los reales $\mathbb{R}$, los complejos $\mathbb{C}$ o el cuerpo binario $\mathbb{Z}_2 = \{0, 1\}$). Sea $V$ un conjunto no vacío de **vectores**. Lo dotamos de una **suma interna** $+: V \times V \to V$ y un **producto externo** $\cdot: \mathbb{K} \times V \to V$. Decimos que $(V, +, \cdot)$ es un **espacio vectorial sobre $\mathbb{K}$** si cumple ocho axiomas para $\vec{u}, \vec{v}, \vec{w} \in V$ y $\lambda, \mu \in \mathbb{K}$:
> 1. **Grupo abeliano aditivo:** $(V, +)$ es conmutativo ($\vec{u} + \vec{v} = \vec{v} + \vec{u}$) y asociativo ($(\vec{u} + \vec{v}) + \vec{w} = \vec{u} + (\vec{v} + \vec{w})$). Posee un único **vector nulo** $\vec{0} \in V$ ($\vec{u} + \vec{0} = \vec{u}$) y cada vector $\vec{u}$ tiene un **opuesto** $-\vec{u} \in V$ ($\vec{u} + (-\vec{u}) = \vec{0}$).
> 2. **Neutro escalar:** $1\vec{u} = \vec{u}$, donde $1 \in \mathbb{K}$ es la unidad del cuerpo.
> 3. **Asociatividad mixta:** $(\lambda \mu)\vec{u} = \lambda(\mu\vec{u})$.
> 4. **Distributividad respecto a escalares:** $(\lambda + \mu)\vec{u} = \lambda\vec{u} + \mu\vec{u}$.
> 5. **Distributividad respecto a vectores:** $\lambda(\vec{u} + \vec{v}) = \lambda\vec{u} + \lambda\vec{v}$.

Distingue siempre entre el cero escalar $0 \in \mathbb{K}$ y el vector nulo $\vec{0} \in V$. De los ocho axiomas se deducen cuatro propiedades universales (usando las leyes de cancelación en $(V, +)$):
- **Anulación por escalar cero:** $0\vec{u} = (0 + 0)\vec{u} = 0\vec{u} + 0\vec{u} \implies 0\vec{u} = \vec{0}$ para todo $\vec{u} \in V$.
- **Anulación del vector nulo:** $\lambda \vec{0} = \lambda(\vec{0} + \vec{0}) = \lambda\vec{0} + \lambda\vec{0} \implies \lambda\vec{0} = \vec{0}$ para todo $\lambda \in \mathbb{K}$.
- **Producto nulo:** $\lambda\vec{u} = \vec{0}$ ocurre si y solo si $\lambda = 0$ o $\vec{u} = \vec{0}$ (si $\lambda \neq 0$, basta multiplicar por su inverso $\lambda^{-1}$).
- **Opuesto mediante escalar:** $(-1)\vec{u} = -\vec{u}$, y en general $(-\lambda)\vec{u} = \lambda(-\vec{u}) = -(\lambda\vec{u})$.

| Espacio vectorial | Cuerpo $\mathbb{K}$ | Vectores y operaciones | Uso en telecomunicación |
| :--- | :--- | :--- | :--- |
| $\{\vec{0}\}$ | Cualquiera $\mathbb{K}$ | Único elemento nulo: $\vec{0}+\vec{0}=\vec{0}$, $\lambda\vec{0}=\vec{0}$ | Espacio trivial de referencia |
| $\mathbb{K}^n$ | $\mathbb{R}$, $\mathbb{C}$ o $\mathbb{Z}_2$ | Tuplas $(x_1, \dots, x_n)$ sumadas y escaladas componente a componente | Señales muestreadas ($\mathbb{R}^n, \mathbb{C}^n$) y palabras binarias ($\mathbb{Z}_2^n$) |
| $M_{m \times n}(\mathbb{K})$ | $\mathbb{R}$, $\mathbb{C}$ o $\mathbb{Z}_2$ | Matrices $m \times n$ con suma y producto escalar entrada a entrada | Sistemas con múltiples antenas emisoras y receptoras (MIMO) |
| $\mathbb{K}_n[x]$ y $\mathbb{K}[x]$ | $\mathbb{R}$, $\mathbb{C}$ o $\mathbb{Z}_2$ | Polinomios de grado $\le n$ (o cualquiera) con suma término a término | Filtros digitales y códigos de redundancia cíclica (CRC) sobre $\mathbb{Z}_2[x]$ |
| $C([a, b], \mathbb{R})$ | $\mathbb{R}$ | Funciones continuas en $[a, b]$ con $(f+g)(t) = f(t)+g(t)$ | Señales analógicas continuas en el tiempo |
| $\mathbb{K}^\infty$ | $\mathbb{R}$ o $\mathbb{C}$ | Sucesiones infinitas $(x_1, x_2, \dots)$ operadas término a término | Señales discretas de duración infinita |

### 2. Caracterización de subespacios vectoriales

Un subconjunto $W \subseteq V$ es un **subespacio vectorial** de $(V, +, \cdot)$ si forma por sí mismo un $\mathbb{K}$-espacio vectorial con las operaciones de $V$. Como $W$ ya toma prestadas la conmutatividad, la asociatividad y las distributividades del espacio grande $V$, no hace falta comprobar los ocho axiomas cada vez.

> [!important] Criterio de subespacio vectorial
> Sea $V$ un $\mathbb{K}$-espacio vectorial y $W \subseteq V$ un subconjunto. $W$ es un subespacio vectorial de $V$ si y solo si cumple las tres condiciones siguientes:
> 1. $\vec{0} \in W$ (equivale a exigir que $W$ no sea vacío una vez se cumple la tercera condición).
> 2. **Cerrado para la suma:** para todos $\vec{u}, \vec{v} \in W$, se cumple $\vec{u} + \vec{v} \in W$.
> 3. **Cerrado para el escalado:** para todo $\lambda \in \mathbb{K}$ y todo $\vec{u} \in W$, se cumple $\lambda \vec{u} \in W$.
>
> Las condiciones 2 y 3 se compactan en una sola regla: $W \neq \emptyset$ y $\lambda\vec{u} + \mu\vec{v} \in W$ para todos $\lambda, \mu \in \mathbb{K}$ y $\vec{u}, \vec{v} \in W$.

Todo espacio $V$ posee al menos dos **subespacios impropios** (o triviales): el propio $V$ y $\{\vec{0}\}$. Ejemplos clave de subespacios propios son las rectas y planos por el origen en $\mathbb{R}^3$. También lo son las matrices diagonales o triangulares superiores (ceros bajo la diagonal) en $M_n(\mathbb{R})$ (abreviatura de $M_{n \times n}(\mathbb{R})$) y los polinomios $\mathbb{K}_m[x]$ en $\mathbb{K}[x]$.

En aplicaciones prácticas, la fuente más frecuente de subespacios proviene de sistemas de ecuaciones lineales sin término independiente, estudiados en [[rango-y-teorema-de-rouche-frobenius]]. Sea $A \in M_{m \times n}(\mathbb{K})$ una matriz fija. El conjunto de soluciones del sistema homogéneo $A\vec{x} = \vec{0}$ es siempre un subespacio vectorial de $\mathbb{K}^n$:

$$
S = \{\vec{x} \in \mathbb{K}^n \mid A\vec{x} = \vec{0}\}
$$

La comprobación es directa: $A\vec{0} = \vec{0}$ (contiene al origen), y si $A\vec{x} = \vec{0}$ y $A\vec{y} = \vec{0}$, entonces $A(\lambda\vec{x} + \mu\vec{y}) = \lambda(A\vec{x}) + \mu(A\vec{y}) = \vec{0}$. Recíprocamente, todo subespacio de $\mathbb{K}^n$ puede describirse como las soluciones de un sistema lineal homogéneo.

### 3. Intersección, suma y suma directa de subespacios

Dados dos subespacios $U, W \subseteq V$, queremos combinarlos para construir subespacios nuevos. La **intersección** $U \cap W = \{\vec{v} \in V \mid \vec{v} \in U \text{ y } \vec{v} \in W\}$ siempre es un subespacio vectorial de $V$. Esto ocurre porque hereda el vector nulo y el cierre de ambos conjuntos a la vez.

Por el contrario, **la unión $U \cup W$ casi nunca es un subespacio**. Por ejemplo, en $\mathbb{R}^3$, toma los planos $P_1 = \{(x,y,z) \mid x+y+z=0\}$ y $P_2 = \{(x,y,z) \mid x=0\}$. El vector $\vec{u} = (1, 1, -2)$ pertenece a $P_1$ y $\vec{v} = (0, 1, 1)$ pertenece a $P_2$, luego ambos están en $P_1 \cup P_2$. Sin embargo, su suma $(1, 2, -1)$ no cumple ninguna de las dos ecuaciones y se sale de la unión. Para reparar la unión definimos el menor subespacio que contiene a ambos:

> [!tip] Suma y suma directa de subespacios
> Sean $U, W \subseteq V$ subespacios vectoriales:
> - **Subespacio suma:** $U + W = \{\vec{u} + \vec{w} \mid \vec{u} \in U,\ \vec{w} \in W\}$. Es siempre un subespacio vectorial de $V$, y coincide con el menor subespacio que contiene a $U \cup W$.
> - **Suma directa:** $V$ es **suma directa** de $U$ y $W$ ($V = U \oplus W$) si todo $\vec{v} \in V$ se escribe de forma **única** como $\vec{v} = \vec{u} + \vec{w}$ ($\vec{u} \in U$, $\vec{w} \in W$). Esto equivale a exigir dos condiciones conjuntas: $V = U + W$ y $U \cap W = \{\vec{0}\}$.

La descomposición en suma directa se generaliza a varios subespacios $U_1, \dots, U_m \subseteq V$. Escribimos $V = \bigoplus_{i=1}^m U_i$ cuando todo $\vec{v} \in V$ se expresa de forma única como $\vec{v} = \vec{u}_1 + \dots + \vec{u}_m$ con $\vec{u}_i \in U_i$.

```mermaid
flowchart TD
    SUB["Dos subespacios U, W ⊆ V"] --> INT["Intersección U ∩ W<br/>Siempre es subespacio"]
    SUB --> UNI["Unión U ∪ W<br/>Falla el cierre bajo suma"]
    UNI --> SUM["Suma U + W = {u + w}<br/>Menor subespacio que contiene a U ∪ W"]
    SUM --> C{"¿U + W = V y<br/>U ∩ W = {0}?"}
    C -- "Sí" --> DS["Suma directa V = U ⊕ W<br/>Descomposición única v = u + w"]
    C -- "No" --> NO["Descomposición no única<br/>o no cubre todo V"]

    classDef base fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef warn fill:#7f1d1d,stroke:#f87171,color:#e2e8f0,stroke-width:1.5px;
    classDef ok fill:#064e3b,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    class SUB,INT,SUM,C base;
    class UNI,NO warn;
    class DS ok;
```

**Ejemplo resuelto (subespacio y suma directa en $\mathbb{R}^3$ y $\mathbb{Z}_2^3$):**
1. **En $\mathbb{R}^3$:** considera el plano $U = \{(x, y, 0) \mid x, y \in \mathbb{R}\}$ y la recta $W = \{(0, 0, z) \mid z \in \mathbb{R}\}$. Todo vector $(x, y, z) \in \mathbb{R}^3$ se escribe como $(x, y, 0) + (0, 0, z)$, luego $U + W = \mathbb{R}^3$. Un vector en $U \cap W$ tiene nula su tercera componente (por $U$) y sus dos primeras (por $W$). Así, $U \cap W = \{(0, 0, 0)\}$ y $\mathbb{R}^3 = U \oplus W$ con descomposición única. Si sustituyéramos $W$ por el plano $W' = \{(x, 0, z) \mid x, z \in \mathbb{R}\}$, seguiría valiendo $U + W' = \mathbb{R}^3$. Sin embargo, $U \cap W' = \{(x, 0, 0) \mid x \in \mathbb{R}\} \neq \{\vec{0}\}$. Por ello, $(2, 1, 3)$ admitiría infinitas descomposiciones como $(2, 1, 0) + (0, 0, 3)$ o $(1, 1, 0) + (1, 0, 3)$.
2. **En $\mathbb{Z}_2^3$:** el conjunto $C = \{000, 110, 101, 011\}$ recoge las palabras de $3$ bits con número par de unos. Corresponde a la ecuación homogénea $x_1 + x_2 + x_3 = 0$ en $\mathbb{Z}_2$. Contiene a $000$ y la suma módulo $2$ de dos palabras pares sigue siendo par (por ejemplo, $110 + 101 = 011$). Por tanto, $C$ es un subespacio de $\mathbb{Z}_2^3$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes con espacios y subespacios vectoriales
> - **Olvidar el vector nulo $\vec{0}$ al verificar un subespacio:** $W = \{(x, y) \in \mathbb{R}^2 \mid x + y = 1\}$ no contiene a $(0, 0)$. Queda descartado como subespacio porque es una recta desplazada (*variedad afín*).
> - **Comprobar solo que $\vec{0} \in W$:** los dos ejes $\{(x, y) \in \mathbb{R}^2 \mid x \cdot y = 0\}$ contienen al origen y escalan bien. Sin embargo, $(1, 0) + (0, 1) = (1, 1)$ rompe el cierre bajo suma.
> - **Fijar el grado exacto en polinomios:** los polinomios de grado *exactamente* $2$ no incluyen al polinomio nulo. Además, $(x^2 + x) + (-x^2 + 1) = x + 1$ baja de grado: exige grado $\le n$ ($\mathbb{K}_n[x]$).
> - **Confundir $\mathbb{C}^n$ sobre $\mathbb{C}$ con $\mathbb{C}^n$ sobre $\mathbb{R}$:** ambos comparten vectores y suma. Sin embargo, cambiar el cuerpo de escalares altera los subespacios cerrados y el número de grados de libertad.

Para demostrar $V = U_1 \oplus U_2 \oplus U_3$ con **tres o más** subespacios, no basta con verificar intersecciones dos a dos ($U_i \cap U_j = \{\vec{0}\}$ para $i \neq j$). Toma en $\mathbb{R}^2$ tres rectas distintas que pasen por el origen. Cualquier par se corta solo en $\vec{0}$, pero un vector de la tercera recta resulta de sumar las otras dos. Exige que cada $U_k$ corte en $\{\vec{0}\}$ a la suma del resto: $U_k \cap \sum_{j \neq k} U_j = \{\vec{0}\}$.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** estudia en igualdad de condiciones flechas $\mathbb{R}^n$, espacios complejos $\mathbb{C}^n$, códigos binarios $\mathbb{Z}_2^n$, matrices y polinomios.
- **Códigos Correctores de Errores:** todo código lineal binario de longitud $n$ es un subespacio de $\mathbb{Z}_2^n$. Queda fijado por generadores (vectores que construyen el código) o por una matriz de control de paridad $H$ ($H\vec{x} = \vec{0}$).
- **Señales y Sistemas:** las señales continuas $C([a,b], \mathbb{R})$ y las secuencias de energía finita forman espacios con infinitos grados de libertad (dimensión infinita). Los filtros lineales operan sobre ellas respetando sus sumas escaladas (combinaciones lineales).

## Conceptos Relacionados

- [[grupos-anillos-y-cuerpos]] — Define el grupo abeliano aditivo $(V, +)$ y el cuerpo de escalares $\mathbb{K}$ ($\mathbb{R}$, $\mathbb{C}$, $\mathbb{Z}_2$) sobre los que se construye todo espacio vectorial.
- [[rango-y-teorema-de-rouche-frobenius]] — Caracteriza los sistemas homogéneos $A\vec{x} = \vec{0}$ cuyas soluciones forman siempre un subespacio vectorial de $\mathbb{K}^n$.
- [[independencia-lineal-bases-y-dimension]] — Introduce cómo generar subespacios completos con el menor número posible de vectores y mide su tamaño mediante la dimensión y la fórmula de Grassmann.
- [[coordenadas-espacio-fila-y-cambio-de-base]] — Traduce cualquier espacio vectorial abstracto de dimensión finita a tuplas numéricas de $\mathbb{K}^n$ mediante una base ordenada.
- [[aplicaciones-lineales-nucleo-e-imagen]] — Estudia las funciones que preservan combinaciones lineales entre espacios y caracteriza su núcleo e imagen como subespacios vectoriales.
- [[codigos-lineales-detectores-y-correctores]] — Modela los códigos binarios $(n, k)$ como subespacios de $\mathbb{Z}_2^n$ donde la suma cerrada iguala distancia mínima y peso mínimo.
- [[producto-interno-norma-y-cauchy-schwarz]] — Añade métrica, longitudes y ángulos sobre los axiomas del espacio vectorial en reales y complejos.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Parte cualquier espacio euclídeo o hermítico de dimensión finita en suma directa $V = W \oplus W^\perp$ mediante el complemento ortogonal.
- [[map-algebra]] — Ubica esta nota al inicio del cuarto bloque de Álgebra como fundamento de los espacios vectoriales, las bases y las aplicaciones lineales.

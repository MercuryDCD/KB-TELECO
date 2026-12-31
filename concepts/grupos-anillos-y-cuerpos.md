---
area: matematicas
subarea: logica-y-estructuras-discretas
secondary_areas: []
sources: [algebra]
status: seed
aliases:
  - estructuras algebraicas
  - ley de composición interna
  - grupo abeliano
  - subgrupo
  - anillo
  - dominio de integridad
  - divisor de cero
  - cuerpo finito
prerequisites:
  - "[[teoria-de-conjuntos-y-funciones]]"
updated: 2026-12-21
---

# Grupos, Anillos y Cuerpos

Dentro de los fundamentos discretos de Álgebra, necesitamos clasificar qué operaciones están permitidas sobre un conjunto antes de resolver ecuaciones o invertir matrices. En [[teoria-de-conjuntos-y-funciones]] aprendimos a agrupar elementos y relacionarlos mediante funciones. Al dotar a un conjunto de una o dos operaciones con reglas precisas surgen los grupos, los anillos y los cuerpos. Estas estructuras deciden cuándo se puede cancelar o invertir un elemento. También sustentan los escalares de los espacios vectoriales y los bits de los códigos lineales.

## Intuición e Invariante

Una estructura algebraica es un conjunto acompañado de una o más operaciones cuyas reglas determinan qué ecuaciones tienen solución única. Los grupos capturan la simetría y la reversibilidad de una sola operación. Los anillos y los cuerpos añaden una segunda operación que se reparte sobre la primera. Así permiten sumar, multiplicar y, en los cuerpos, dividir por cualquier valor no nulo.

En [[teoria-de-conjuntos-y-funciones]] vimos que las funciones conectan elementos de un conjunto de partida con otro de llegada. Una operación interna hace algo más simple: toma dos elementos del mismo conjunto y devuelve siempre un resultado dentro de él, como sumar dos enteros.

Piensa en cómo cambia despejar $a \cdot x = b$ según el conjunto numérico. En los enteros ($\mathbb{Z}$) sumamos, restamos y multiplicamos sin salir de $\mathbb{Z}$. Sin embargo, $2x = 1$ no tiene solución porque ningún entero multiplicado por $2$ da $1$ (falta inverso multiplicativo). En un reloj de $4$ horas ($\mathbb{Z}_4$), ocurre algo aún peor: $2 \cdot 2 = 4$, que deja resto $0$ al dividir entre $4$. Como dos números distintos de cero producen cero al multiplicarse, ya no podemos «tachar» el $2$ a ambos lados de una igualdad. En cambio, en los reales ($\mathbb{R}$) o en el reloj binario ($\mathbb{Z}_2$), todo elemento distinto de cero tiene inverso. Por ello, cualquier ecuación $ax = b$ con $a \neq 0$ tiene solución única.

El invariante central es que **la estructura depende a la vez del conjunto y de sus operaciones**. Cambiar una operación sobre los mismos elementos —o cambiar el tamaño del reloj— altera de raíz qué ecuaciones se resuelven. También decide qué leyes de cancelación siguen siendo válidas.

## Formalismo Canónico

Partimos de la idea general de operación sobre un conjunto no vacío para apilar propiedades de forma ordenada. Primero clasificamos estructuras con una sola operación hasta llegar al **grupo**. Después añadimos una segunda operación distributiva para distinguir entre **anillos**, **dominios de integridad** y **cuerpos**.

> [!note] Leyes de composición y propiedades elementales
> Dado un conjunto no vacío $A$, llamamos $A \times A$ al conjunto de pares ordenados $(a, b)$ con elementos de $A$. Una **operación** o **ley de composición interna** es una aplicación $*: A \times A \to A$ (regla que asigna una única salida $a * b \in A$ a cada par, garantizando el cierre interno). Si interviene un conjunto auxiliar $K$, una **ley de composición externa** tiene la forma $\cdot: K \times A \to A$.
>
> Una operación interna $*: A \times A \to A$ puede cumplir estas propiedades:
> - **Asociativa:** $(a * b) * c = a * (b * c)$ para todos $a, b, c \in A$ (permite omitir paréntesis).
> - **Conmutativa:** $a * b = b * a$ para todos $a, b \in A$.
> - **Elemento neutro:** existe $e \in A$ tal que $a * e = e * a = a$ para todo $a \in A$. Si existe, es **único**, pues dos neutros $e, e'$ cumplen $e = e * e' = e'$.
> - **Elemento simétrico:** si existe neutro $e$, un elemento $a \in A$ tiene simétrico $a' \in A$ si $a * a' = a' * a = e$. Si $*$ es asociativa, el simétrico es **único**.
> - **Elemento idempotente:** $a \in A$ cumple $a * a = a$.
> - **Elemento absorbente:** $z \in A$ cumple $a * z = z * a = z$ para todo $a \in A$.
> - **Elemento regular (cancelable):** $a * x = a * y$ implica $x = y$, y $x * a = y * a$ implica $x = y$.

Según qué propiedades cumple un par $(A, *)$ obtenemos una jerarquía ascendente para una sola operación. En la tabla siguiente usamos $\mathbb{N} = \{1, 2, \dots\}$, $\mathbb{N}_0 = \{0, 1, 2, \dots\}$ y $\mathbb{R}^* = \mathbb{R} - \{0\}$. Además, $GL_n(\mathbb{R})$ denota las matrices cuadradas invertibles de tamaño $n \times n$:

| Estructura | Cierre interno | Asociativa | Neutro | Simétrico | Conmutativa | Ejemplo canónico |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Magma** | Sí | — | — | — | — | $(\mathbb{Z}, -)$ (la resta no es asociativa) |
| **Semigrupo** | Sí | Sí | — | — | — | $(\mathbb{N}, +)$ |
| **Monoide** | Sí | Sí | Sí | — | — | $(\mathbb{N}_0, +)$ con neutro $0$, o $(\mathbb{Z}, \cdot)$ |
| **Grupo** | Sí | Sí | Sí | Sí | — | $(GL_n(\mathbb{R}), \cdot)$ |
| **Grupo abeliano** | Sí | Sí | Sí | Sí | Sí | $(\mathbb{Z}, +)$, $(\mathbb{R}^*, \cdot)$, $(\mathbb{Z}_n, +)$ |

En cualquier **grupo** $(G, *)$, denotando el simétrico como $a^{-1}$ (notación multiplicativa) o $-a$ (notación aditiva), valen cuatro consecuencias inmediatas:
1. **Ley cancelativa y solución única:** todo elemento es regular. Así, $a * x = b$ tiene solución única $x = a^{-1} * b$, y $x * a = b$ tiene solución única $x = b * a^{-1}$.
2. **Único idempotente:** si $a * a = a$, operando por $a^{-1}$ resulta $a = e$.
3. **Involución:** el simétrico del simétrico devuelve el elemento inicial, $(a^{-1})^{-1} = a$.
4. **Inversión del orden en productos:** el simétrico de una operación compuesta invierte los factores:

$$
(a * b)^{-1} = b^{-1} * a^{-1}
$$

La comprobación usa la asociatividad: $(a * b) * (b^{-1} * a^{-1}) = a * (b * b^{-1}) * a^{-1} = a * e * a^{-1} = e$, y lo mismo por la izquierda. En grupos no conmutativos el cambio de orden es obligatorio.

> [!tip] Caracterización de subgrupo y construcciones derivadas
> Sea $(G, *)$ un grupo y $S \subseteq G$ un subconjunto ($S$ contenido en $G$). El par $(S, *)$ es **subgrupo** de $(G, *)$ si forma grupo con la misma operación, lo cual equivale a tres condiciones:
> 1. $S \neq \emptyset$ ($S$ no es vacío, o equivalentemente $e \in S$).
> 2. **Cerrado bajo la operación:** para cualesquiera $a, b \in S$, vale $a * b \in S$.
> 3. **Cerrado bajo simétricos:** para todo $a \in S$, su simétrico $a^{-1}$ pertenece a $S$.
>
> Si $(A, +)$ es un grupo, las tuplas $(A^n, +)$ también lo son al sumar componente a componente. Lo mismo ocurre con el conjunto $\mathcal{F}(X, A)$ de funciones de $X$ en $A$ bajo suma punto a punto. Dos grupos son **isomorfos** si existe una biyección (emparejamiento uno a uno) que respeta la operación. Por ejemplo, $(\mathbb{Z}_4, +)$ es isomorfo al grupo multiplicativo de cuatro giros planos $\{I, J, -I, -J\}$, donde $I$ es la identidad y $J$ gira $90^\circ$ ($J^2 = -I$).

Cuando un conjunto posee **dos** operaciones internas, surgen las estructuras de anillo y cuerpo. Llamamos $+$ a la primera operación (neutro $0$, opuesto $-a$). Llamamos $\cdot$ a la segunda (neutro $1$, inverso $a^{-1}$ cuando existe).

> [!important] Anillos, divisores de cero y cuerpos
> Sea $A$ un conjunto no vacío con dos operaciones internas $+$ y $\cdot$:
> - **Anillo:** $(A, +, \cdot)$ es anillo si $(A, +)$ es grupo abeliano, $\cdot$ es asociativa y $\cdot$ se reparte sobre $+$ por ambos lados ($a \cdot (b + c) = a \cdot b + a \cdot c$ y $(b + c) \cdot a = b \cdot a + c \cdot a$).
>   - Es **conmutativo** si $a \cdot b = b \cdot a$; es **unitario** si $\cdot$ tiene neutro $1 \neq 0$.
>   - Un elemento $a \in A - \{0\}$ es **divisor de cero** si existe $b \in A - \{0\}$ con $a \cdot b = 0$ o $b \cdot a = 0$. Se llama *nilpotente* si $a^k = 0$ para algún $k \ge 1$ (como $a \cdot a = 0$). Un anillo conmutativo unitario sin divisores de cero es un **dominio de integridad**.
> - **Cuerpo:** $(\mathbb{K}, +, \cdot)$ es cuerpo si $(\mathbb{K}, +)$ es grupo abeliano, $(\mathbb{K} - \{0\}, \cdot)$ es grupo con neutro $1 \neq 0$, y $\cdot$ distribuye sobre $+$. Si $(\mathbb{K} - \{0\}, \cdot)$ es también abeliano, el cuerpo es **conmutativo** (o *campo*).

```mermaid
flowchart TD
    M["Magma: operación interna"] --> S["Semigrupo: + asociativa"]
    S --> MO["Monoide: + neutro e"]
    MO --> G["Grupo: + simétrico a⁻¹"]
    G --> GA["Grupo abeliano: + conmutativa"]
    GA --> AN["Anillo (A, +, ·): (A, +) abeliano, · asociativa y distributiva"]
    AN --> DI["Dominio de integridad: conmutativo, unitario y sin divisores de 0"]
    DI --> CU["Cuerpo (𝕂, +, ·): todo a ≠ 0 tiene inverso a⁻¹"]

    classDef base fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef rich fill:#064e3b,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    class M,S,MO,G,GA base;
    class AN,DI,CU rich;
```

En cualquier anillo se deducen tres propiedades clave a partir de la distributividad y de la estructura aditiva:
- **El neutro aditivo $0$ es absorbente para $\cdot$:** como $a \cdot 0 = a \cdot (0 + 0) = a \cdot 0 + a \cdot 0$, el elemento $a \cdot 0$ es idempotente para $+$, luego $a \cdot 0 = 0$ (y análogamente $0 \cdot a = 0$).
- **Regla de los signos:** $a \cdot (-b) = (-a) \cdot b = -(a \cdot b)$ y $(-a) \cdot (-b) = a \cdot b$.
- **Divisores de cero frente a invertibles:** un divisor de cero nunca tiene inverso ni es cancelable. Si $a \cdot b = 0$ con $b \neq 0$ y existiera $a^{-1}$, resultaría $b = a^{-1} \cdot (a \cdot b) = a^{-1} \cdot 0 = 0$, contradicción.

Por ello, **ningún cuerpo tiene divisores de cero**: en un cuerpo, $a \cdot b = 0$ ocurre si y solo si $a = 0$ o $b = 0$. Además, toda ecuación lineal $a \cdot x + b = c$ con $a \neq 0$ tiene solución única $x = a^{-1} \cdot (c - b)$. Un subconjunto $S \subseteq A$ es **subanillo** (o **subcuerpo**) si hereda las operaciones y forma anillo (o cuerpo) por sí mismo.

Un caso clave en telecomunicación es la aritmética modular $\mathbb{Z}_n = \{0, 1, \dots, n-1\}$, donde suma y producto toman el resto al dividir por $n \ge 2$. Para todo $n \ge 2$, $(\mathbb{Z}_n, +, \cdot)$ es anillo conmutativo unitario. Sin embargo, $(\mathbb{Z}_n, +, \cdot)$ es **cuerpo si y solo si $n$ es primo**. Si $n = d \cdot k$ es compuesto ($1 < d, k < n$), entonces $d \cdot k \equiv 0 \pmod n$, luego $d$ y $k$ son divisores de cero sin inverso. Si $n$ es primo, no hay divisores de cero. Como $\mathbb{Z}_n$ es finito, multiplicar por $a \neq 0$ reordena los restos sin repetir ninguno, garantizando el inverso.

**Ejemplo resuelto (el cuerpo $\mathbb{Z}_2$ frente al anillo $\mathbb{Z}_4$):** comparemos las tablas de multiplicación módulo $2$ y módulo $4$:

| $\cdot_2$ | $0$ | $1$ |
| :--- | :---: | :---: |
| **$0$** | $0$ | $0$ |
| **$1$** | $0$ | $1$ |

| $\cdot_4$ | $0$ | $1$ | $2$ | $3$ |
| :--- | :---: | :---: | :---: | :---: |
| **$0$** | $0$ | $0$ | $0$ | $0$ |
| **$1$** | $0$ | $1$ | $2$ | $3$ |
| **$2$** | $0$ | $2$ | $0$ | $2$ |
| **$3$** | $0$ | $3$ | $2$ | $1$ |

1. En $\mathbb{Z}_2$, el único valor distinto de cero es $1$ y cumple $1 \cdot 1 = 1$. Por tanto, $(\mathbb{Z}_2, +, \cdot)$ es un **cuerpo conmutativo** de dos elementos, base de los códigos binarios.
2. En $\mathbb{Z}_4$, $1$ y $3$ son invertibles ($3 \cdot 3 = 9$, resto $1$). En cambio, $2 \cdot 2 = 4$ deja resto $0$: $2$ es **divisor de cero** (nilpotente) y no tiene inverso. Además, $2 \cdot 1 = 2 \cdot 3 = 2$, lo que prueba que el $2$ no se puede cancelar. En cambio, $S = \{0, 2\}$ sí es **subgrupo** de $(\mathbb{Z}_4, +)$ porque contiene a $0$, es cerrado bajo suma ($2 + 2 \equiv 0$) y cada elemento es su opuesto.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes al clasificar estructuras
> - **Olvidar la operación al clasificar un conjunto:** decir «$\mathbb{R}$ es un grupo» es impreciso. $(\mathbb{R}, +)$ es grupo abeliano, pero $(\mathbb{R}, \cdot)$ **no** lo es porque el $0$ carece de inverso; hay que escribir $(\mathbb{R} - \{0\}, \cdot)$.
> - **Confundir $(\mathbb{Z}_2, +)$ con un subgrupo de $(\mathbb{R}, +)$:** aunque $\{0, 1\} \subset \mathbb{R}$, en $\mathbb{Z}_2$ vale $1 + 1 = 0$ y en $\mathbb{R}$ vale $1 + 1 = 2$. Al cambiar la operación, $\mathbb{Z}_2$ **no** es subgrupo ni subcuerpo de $\mathbb{R}$.
> - **Suponer conmutatividad en anillos de matrices:** las matrices cuadradas reales $n \times n$, $M_{n \times n}(\mathbb{R})$, forman un anillo unitario para $n \ge 2$. Sin embargo, **no** es conmutativo ni íntegro: existen matrices no nulas cuyo producto es la matriz nula.
> - **Cancelar factores sin comprobar si son regulares:** pasar de $a \cdot b = a \cdot c$ a $b = c$ exige que $a$ no sea divisor de cero. En $\mathbb{Z}_4$ o en matrices singulares (matrices sin inversa), esa cancelación falla.

Al verificar si $S \subseteq G$ es subgrupo, no basta con comprobar el cierre bajo la operación. Por ejemplo, $\mathbb{N}_0 \subset \mathbb{Z}$ contiene al $0$ y es cerrado bajo la suma, pero no es subgrupo de $(\mathbb{Z}, +)$ porque le faltan los negativos. Un criterio equivalente compacto exige $S \neq \emptyset$ y $a * b^{-1} \in S$ para todo par $a, b \in S$.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** usa $\oplus$ y $\otimes$ para operaciones abstractas (con neutros $n$ y $e$, o $0$ y $1$). Distingue el *cuerpo* (multiplicación no necesariamente conmutativa) del *cuerpo conmutativo*, y construye espacios vectoriales sobre $\mathbb{R}$, $\mathbb{C}$ y $\mathbb{Z}_2$.
- **Códigos Correctores y Comunicaciones Digitales:** trabaja sobre el cuerpo finito $\mathbb{Z}_2$ —escrito también $\mathbb{F}_2$ o $\operatorname{GF}(2)$ (*Galois Field*)— y sus extensiones $\mathbb{F}_{2^m}$. Sobre ellos se definen códigos lineales, matrices de paridad y códigos de redundancia cíclica (CRC).
- **Criptografía y Seguridad en Redes:** usa el grupo multiplicativo $\mathbb{Z}_p^*$ (restos no nulos módulo un primo $p$) para intercambio de claves. También aprovecha módulos compuestos $n = p \cdot q$ donde los divisores de cero ocultan la factorización.

## Conceptos Relacionados

- [[teoria-de-conjuntos-y-funciones]] — Aporta las operaciones entre conjuntos, el producto cartesiano y las biyecciones con las que se definen leyes de composición e isomorfismos.
- [[algebra-de-boole]] — Presenta una estructura algebraica paralela con dos operaciones mutuamente distributivas y complementarias, contrastando sus axiomas con el cuerpo $\mathbb{Z}_2$.
- [[matrices-operaciones-y-eliminacion-gaussiana]] — Extiende la aritmética de cuerpos a tablas rectangulares, materializando el anillo no conmutativo $M_{n \times n}(\mathbb{K})$ y el grupo multiplicativo de matrices invertibles.
- [[rango-y-teorema-de-rouche-frobenius]] — Aplica la aritmética sobre $\mathbb{R}$, $\mathbb{C}$ y el cuerpo finito $\mathbb{Z}_2$ para clasificar sistemas lineales y contar soluciones discretas.
- [[espacios-y-subespacios-vectoriales]] — Combina el grupo abeliano aditivo con el cuerpo de escalares para construir espacios vectoriales y subespacios sobre $\mathbb{R}$, $\mathbb{C}$ y $\mathbb{Z}_2$.
- [[codigos-lineales-detectores-y-correctores]] — Explota la aritmética del cuerpo binario $\mathbb{Z}_2$ para definir códigos lineales, matrices de paridad sin signos negativos y detección por síndrome.
- [[numeros-reales-supremo-y-cardinalidad]] — Añade orden compatible y completitud por el axioma del supremo al cuerpo conmutativo de los racionales para construir $\mathbb{R}$.
- [[numeros-complejos-euler-y-raices]] — Extiende el cuerpo $\mathbb{R}$ al cuerpo $\mathbb{C}$ para resolver $x^2 + 1 = 0$, ganando raíces polinómicas a cambio del orden total.
- [[map-algebra]] — Integra esta nota en el segundo bloque de Álgebra como puente entre los fundamentos discretos y el álgebra lineal.

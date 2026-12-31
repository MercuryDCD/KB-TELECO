---
area: matematicas
subarea: logica-y-estructuras-discretas
secondary_areas: []
sources: [algebra]
status: seed
aliases:
  - álgebra de Boole
  - principio de dualidad
  - leyes de De Morgan
  - leyes de absorción
  - álgebra booleana
prerequisites:
  - "[[logica-proposicional-predicados-y-demostracion]]"
  - "[[teoria-de-conjuntos-y-funciones]]"
updated: 2026-12-21
---

# Álgebra de Boole

Dentro de los fundamentos discretos de Álgebra, necesitamos una estructura común para manipular valores lógicos, subconjuntos y bits sin repetir demostraciones. En [[logica-proposicional-predicados-y-demostracion]] vimos reglas para operar frases verdaderas o falsas. En [[teoria-de-conjuntos-y-funciones]] aparecieron leyes idénticas para unir e intersecar colecciones. El álgebra de Boole unifica ambos mundos bajo cuatro axiomas simétricos y un principio de dualidad. Esta abstracción sustenta la simplificación de expresiones en electrónica digital. También fundamenta el diseño de circuitos combinacionales (circuitos cuyas salidas dependen solo de las entradas actuales).

## Intuición e Invariante

Un álgebra de Boole es un sistema matemático con dos operaciones simétricas y una negación. Permite simplificar expresiones de lógica, de conjuntos o de bits mediante las mismas reglas. Su simetría garantiza que toda ley válida siga siéndolo al intercambiar ambas operaciones y los valores que las dejan intactas (sus neutros).

En [[logica-proposicional-predicados-y-demostracion]] viste que negar una conjunción («y») equivale a combinar las negaciones con «o». En [[teoria-de-conjuntos-y-funciones]] apareció el mismo patrón al tomar todo lo que queda fuera de los elementos comunes de dos conjuntos (el complemento de su intersección). No es una coincidencia aislada, sino dos caras de la misma estructura algebraica.

Imagina dos interruptores conectados en un circuito con una bombilla. Si los colocas en paralelo, basta que uno esté cerrado ($1$) para que pase corriente. La lámpara solo se apaga cuando ambos están abiertos ($0$). Si los pones en serie, ambos deben estar cerrados ($1$) para encenderla. Cambies cables por condiciones lógicas o por regiones de un diagrama, agrupar, distribuir o invertir estados obedece idénticas leyes.

El invariante central del álgebra de Boole es la **dualidad perfecta** entre sus dos operaciones. Ninguna de las dos tiene privilegio estructural sobre la otra, al contrario de lo que ocurre con la suma y el producto aritméticos. Por ello, cada propiedad demostrada produce automáticamente una propiedad gemela sin repetir la prueba.

## Formalismo Canónico

Definimos la estructura de forma abstracta mediante cuatro axiomas simétricos (formulación de Huntington), sin atarnos a un modelo concreto. Después conectamos ese armazón con sus tres realizaciones principales y deducimos las leyes que simplifican cualquier expresión.

> [!note] Definición axiomática del álgebra de Boole
> Sea $B$ un conjunto con dos operaciones internas (reglas que toman dos elementos de $B$ y devuelven otro de $B$). Llamaremos a estas operaciones ínfimo o producto lógico ($\sqcap$) y supremo o suma lógica ($\sqcup$). Decimos que $(B, \sqcap, \sqcup)$ es un **álgebra de Boole** si cumple estos cuatro pares de axiomas para cualesquiera $a, b, c \in B$:
> 1. **Conmutatividad:** el orden de los operandos no altera el resultado:
>    - $a \sqcap b = b \sqcap a$ y $a \sqcup b = b \sqcup a$.
> 2. **Elementos neutros:** existen dos elementos $\top$ (unidad o máximo) y $\bot$ (cero o mínimo) en $B$ que dejan intacto a cualquier elemento $a$:
>    - $a \sqcap \top = a$ y $a \sqcup \bot = a$.
> 3. **Existencia de complementario:** cada $a \in B$ tiene un complementario $\bar{a} \in B$ que produce el neutro opuesto bajo cada operación:
>    - $a \sqcap \bar{a} = \bot$ y $a \sqcup \bar{a} = \top$.
> 4. **Distributividad mutua:** cada operación se reparte sobre la otra:
>    - $a \sqcap (b \sqcup c) = (a \sqcap b) \sqcup (a \sqcap c)$ y $a \sqcup (b \sqcap c) = (a \sqcup b) \sqcap (a \sqcup c)$.

En aritmética ordinaria el producto se distribuye sobre la suma, pero la suma **no** se distribuye sobre el producto. Por ejemplo, $2 + (3 \cdot 4) = 14$, mientras que $(2 + 3) \cdot (2 + 4) = 30$. En un álgebra de Boole, en cambio, ambas operaciones son mutuamente distributivas. Ese equilibrio exacto origina el teorema estructural más útil del tema.

> [!important] Principio de dualidad
> Si una igualdad se deduce de los axiomas, su expresión **dual** también es verdadera. La expresión dual se obtiene intercambiando simultáneamente $\sqcap \leftrightarrow \sqcup$ y $\top \leftrightarrow \bot$. Esto funciona porque cada axioma aparece junto a su versión dual en la definición.

El modelo no trivial más pequeño tiene dos elementos distintos ($\bot \neq \top$), con $B = \{0, 1\}$, donde $\bot = 0$ y $\top = 1$. Sus tablas definen las tres operaciones lógicas básicas de la electrónica digital: Y lógica (AND, $\sqcap$), O lógica (OR, $\sqcup$) y negación (NOT, $\overline{\phantom{a}}$).

| $a$ | $b$ | $a \sqcap b$ (Y / AND) | $a \sqcup b$ (O / OR) | $\bar{a}$ (negación / NOT) |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $0$ | $0$ | $0$ | $1$ |
| $0$ | $1$ | $0$ | $1$ | $1$ |
| $1$ | $0$ | $0$ | $1$ | $0$ |
| $1$ | $1$ | $1$ | $1$ | $0$ |

Los tres modelos del grado realizan los mismos axiomas con símbolos propios. En lógica proposicional usamos verdadero/falso ($\{V, F\}$) con conjunción ($\land$), disyunción ($\lor$) y negación ($\neg$). En teoría de conjuntos usamos los subconjuntos de $X$ ($\wp(X)$) con intersección ($\cap$), unión ($\cup$), el total $X$ y el vacío ($\emptyset$). En electrónica digital usamos bits ($\{0, 1\}$) con puertas AND, OR y NOT.

```mermaid
flowchart TD
    AB["Álgebra de Boole Abstracta: (B, ⊓, ⊔), neutros ⊤ y ⊥, complemento ā"] --> L["Lógica Proposicional: ({V, F}, ∧, ∨), neutros V y F, negación ¬P"]
    AB --> C["Conjuntos de Partes: (℘(X), ∩, ∪), neutros X y ∅, complemento X − A"]
    AB --> D["Álgebra Binaria (Bits): ({0, 1}, ·, +), neutros 1 y 0, inversor NOT"]

    classDef core fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef model fill:#0f172a,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    class AB core;
    class L,C,D model;
```

El teorema de Stone garantiza que toda álgebra de Boole finita (con al menos dos elementos) equivale a $(\wp(X), \cap, \cup)$ para algún $X$ finito. Si $X$ tiene $n$ elementos, su conjunto de partes contiene $2^n$ subconjuntos. Por eso el tamaño $|B|$ (número de elementos de $B$) siempre es una potencia de dos: $|B| = 2^n$.

Desde los cuatro axiomas se deducen todas las propiedades operativas de simplificación. Ni siquiera hace falta postular que operar un elemento consigo mismo lo deje igual, ni que los paréntesis puedan reagruparse. Veamos cómo se demuestra primero $a \sqcup a = a$ operando con $\sqcap \top$ y sustituyendo $\top = a \sqcup \bar{a}$:

$$
a \sqcup a = (a \sqcup a) \sqcap \top = (a \sqcup a) \sqcap (a \sqcup \bar{a}) = a \sqcup (a \sqcap \bar{a}) = a \sqcup \bot = a
$$

La identidad dual $a \sqcap a = a$ queda demostrada automáticamente por el principio de dualidad. Con pasos parecidos se obtienen todas las leyes derivadas de uso continuo:

| Propiedad derivada | Identidad principal | Identidad dual | Significado práctico |
| :--- | :--- | :--- | :--- |
| **Idempotencia** | $a \sqcup a = a$ | $a \sqcap a = a$ | Repetir una misma señal no añade información |
| **Elementos absorbentes** | $a \sqcup \top = \top$ | $a \sqcap \bot = \bot$ | Fija la salida sin depender de $a$ |
| **Absorción** | $a \sqcup (a \sqcap b) = a$ | $a \sqcap (a \sqcup b) = a$ | Elimina términos redundantes de golpe |
| **Asociatividad** | $(a \sqcup b) \sqcup c = a \sqcup (b \sqcup c)$ | $(a \sqcap b) \sqcap c = a \sqcap (b \sqcap c)$ | Permite omitir paréntesis en cadenas |
| **Unicidad e involución** | $\overline{\bar{a}} = a$ | $\bar{\top} = \bot,\ \bar{\bot} = \top$ | El complemento es único y reversible |
| **Leyes de De Morgan** | $\overline{a \sqcup b} = \bar{a} \sqcap \bar{b}$ | $\overline{a \sqcap b} = \bar{a} \sqcup \bar{b}$ | Invierte operadores al cruzar la negación |

Para probar que el complementario $\bar{a}$ es único, suponemos que $x$ e $y$ cumplen ambos las ecuaciones de complemento de $a$. Entonces transformamos $x$ usando neutro, complemento y distributividad:

$$
x = x \sqcap \top = x \sqcap (a \sqcup y) = (x \sqcap a) \sqcup (x \sqcap y) = \bot \sqcup (x \sqcap y) = x \sqcap y
$$

Por simetría resulta también $y = x \sqcap y$, luego $x = y$. De esa unicidad siguen $\overline{\bar{a}} = a$ y las leyes de De Morgan, al comprobar que $\bar{a} \sqcap \bar{b}$ actúa como complemento de $a \sqcup b$.

> [!tip] Relación de orden parcial en un álgebra de Boole
> Todo álgebra de Boole induce un orden natural $a \le b$ definido como $a \sqcap b = a$ (o, de forma equivalente, $a \sqcup b = b$). En el modelo $\wp(X)$ coincide con la inclusión ($A \subseteq B$); en lógica equivale a la implicación ($P \Rightarrow Q$, «si $P$, entonces $Q$»).

**Ejemplo resuelto (simplificación algebraica paso a paso):** simplifica la expresión booleana $E(a, b, c) = \overline{(\bar{a} \sqcap b) \sqcup (\bar{a} \sqcap \bar{b})} \sqcap (a \sqcup c)$:
1. Factorizamos $\bar{a}$ dentro del primer paréntesis por distributividad: $(\bar{a} \sqcap b) \sqcup (\bar{a} \sqcap \bar{b}) = \bar{a} \sqcap (b \sqcup \bar{b})$.
2. Aplicamos complemento y neutro: $b \sqcup \bar{b} = \top$, y $\bar{a} \sqcap \top = \bar{a}$.
3. Eliminamos la doble negación por involución: $\overline{\bar{a}} = a$, con lo que queda $E(a, b, c) = a \sqcap (a \sqcup c)$.
4. Aplicamos la ley de absorción directamente y obtenemos el resultado mínimo: $E(a, b, c) = a$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos de estructura y notación
> - **Confundir $(\{0, 1\}, \sqcup, \sqcap)$ con el cuerpo modular $(\mathbb{Z}_2, +, \cdot)$:** en el álgebra de Boole binaria vale $1 \sqcup 1 = 1$ y la O lógica distribuye sobre la Y lógica. En $\mathbb{Z}_2$ (aritmética binaria sin acarreo, equivalente a la puerta O exclusivo o XOR), vale $1 + 1 = 0$ y $+$ **no** distribuye sobre $\cdot$: $1 + (1 \cdot 0) = 1 \neq (1 + 1) \cdot (1 + 0) = 0$.
> - **Aplicar De Morgan olvidando cambiar el operador:** escribir $\overline{a \sqcap b} = \bar{a} \sqcap \bar{b}$ es falso. Al repartir el complemento hay que invertir $\sqcap$ por $\sqcup$ (y viceversa).
> - **Dualidad frente a complementación:** el dual de una expresión cambia $\sqcap \leftrightarrow \sqcup$ y $\top \leftrightarrow \bot$, **sin** negar las variables. Si además niegas cada variable, obtienes el complemento (por De Morgan), no el dual.
> - **Suponer cancelación aritmética:** en un álgebra de Boole no existen resta ni división. De $a \sqcup b = a \sqcup c$ no puedes «tachar» $a$ para deducir $b = c$ (por ejemplo, $1 \sqcup 0 = 1 \sqcup 1$, pero $0 \neq 1$).

En electrónica digital se abrevia con frecuencia $a \sqcup b$ como $a + b$ y $a \sqcap b$ como $a \cdot b$ (o $ab$). Esa escritura agiliza el diseño con puertas lógicas, pero oculta que $+$ no tiene elemento opuesto y que $1 + 1 = 1$. Por ello, evita mezclar en una misma ecuación esta suma booleana con la suma aritmética o la suma módulo $2$.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** usa los operadores $\sqcap$ y $\sqcup$, con neutros $\top$ y $\bot$ (o $\omega$ y $\phi$ en versiones previas). Demuestra idempotencia, absorción y asociatividad desde los cuatro axiomas.
- **Sistemas Digitales y Electrónica:** adopta la notación de conmutación $(\{0, 1\}, +, \cdot, \overline{\phantom{a}})$. Allí fundamenta los mapas de Karnaugh (tablas visuales de adyacencia) y las formas estándar de minitérminos o maxitérminos para minimizar circuitos.
- **Teoría de Conjuntos y Probabilidad:** interpreta $(\wp(\Omega), \cap, \cup)$ como el álgebra de sucesos sobre el espacio muestral $\Omega$. Las leyes de De Morgan permiten calcular probabilidades de uniones mediante sucesos complementarios.

## Conceptos Relacionados

- [[logica-proposicional-predicados-y-demostracion]] — Proporciona el modelo de valores de verdad $\{V, F\}$ con los conectivos $\land, \lor, \neg$ y los operadores universales NAND y NOR.
- [[teoria-de-conjuntos-y-funciones]] — Aporta el modelo de partes de un conjunto $(\wp(X), \cap, \cup)$ y las identidades de conjuntos que generaliza el álgebra de Boole.
- [[grupos-anillos-y-cuerpos]] — Contrasta la estructura booleana con los grupos, anillos y cuerpos (en especial $\mathbb{Z}_2$). Explica por qué la aritmética módulo $2$ difiere del álgebra de Boole.
- [[javascript-tipos-variables-y-control]] — Aplica la lógica booleana en programación mediante los operadores `!`, `&&` y `||` para controlar decisiones (`if/else`) y repeticiones (`while`).
- [[representacion-de-enteros-y-coma-flotante]] — Aplica las operaciones `AND`, `OR`, `NOT` (y su contraste con `XOR`) bit a bit para construir máscaras sobre palabras binarias.
- [[map-algebra]] — Ubica esta nota en el segundo bloque de Álgebra dedicado al álgebra de Boole y las estructuras algebraicas básicas.

---
area: matematicas
subarea: logica-y-estructuras-discretas
secondary_areas: []
sources: [algebra]
status: seed
aliases:
  - teoría de conjuntos
  - funciones y aplicaciones
  - paradoja de Russell
  - conjunto potencia
  - partes de un conjunto
  - biyección
  - imagen directa e inversa
prerequisites:
  - "[[logica-proposicional-predicados-y-demostracion]]"
updated: 2026-12-21
---

# Teoría de Conjuntos y Funciones

Para operar con vectores, señales o matrices necesitamos agrupar objetos sin contradicciones y relacionar los elementos de un grupo con los de otro. La teoría de conjuntos define esas colecciones evitando paradojas mediante reglas heredadas de [[logica-proposicional-predicados-y-demostracion]]. A partir de pares ordenados (parejas donde importa el orden), las funciones formalizan correspondencias unívocas para medir tamaños, componer transformaciones e invertir procesos.

## Intuición e Invariante

Un conjunto reúne objetos distintos sin orden ni repeticiones dentro de un marco de referencia fijado. Una función toma cada elemento de un conjunto de partida y le asigna exactamente un único elemento de un conjunto de llegada.

En [[logica-proposicional-predicados-y-demostracion]] viste proposiciones: frases que solo pueden ser verdaderas o falsas. Un conjunto actúa como un filtro aplicado sobre una caja de objetos ya existente. Decir que algo pertenece al conjunto equivale a comprobar que supera esa condición lógica. No conviene crear una caja con «todo lo imaginable», porque esa libertad total produce contradicciones circulares.

Imagina una lista de alumnos de clase y sus notas finales en una asignatura. Asignar a cada alumno su calificación es una función válida. Ningún alumno puede quedarse sin nota ni tener dos notas distintas a la vez. Sin embargo, dos alumnos pueden sacar ambos un $7$, y quizá ninguno saque un $10$.

El invariante central separa dos ideas que suelen confundirse. La pertenencia describe qué objetos viven dentro de una colección, mientras que una función impone existencia y unicidad de salida. Solo cuando entradas y salidas se emparejan uno a uno, sin huecos ni choques, el proceso se invierte de forma única.

## Formalismo Canónico

Para evitar paradojas como la de Russell, no definimos conjuntos arbitrarios a partir de cualquier propiedad aislada. Seleccionamos elementos dentro de un conjunto previo y los combinamos con operaciones que siempre producen otro conjunto válido.

> [!note] Pertenencia, especificación y paradoja de Russell
> Escribimos $x \in A$ cuando $x$ pertenece al conjunto $A$, y $x \notin A$ en caso contrario. Usamos llaves y barra vertical ($\{x \mid \text{condición}\}$) para leer «el conjunto de los $x$ tales que...». Si formáramos el conjunto $R = \{x \mid x \notin x\}$ (los conjuntos que no se contienen a sí mismos), preguntar si $R \in R$ genera una contradicción:
> - Si $R \in R$, por definición debe cumplir $R \notin R$.
> - Si $R \notin R$, entonces satisface la condición y resulta $R \in R$.
>
> El **axioma de especificación** exige partir de un conjunto previo $A$ y filtrar con un predicado $P(x)$ (una condición lógica sobre $x$): $\{x \in A \mid P(x)\}$. Por ello no existe un conjunto universal absoluto que contenga todos los objetos.

Los conjuntos no tienen orden ni repeticiones ($\{0, 1\} = \{1, 0, 1\}$). Recordemos los símbolos lógicos: «$\forall$» para todo, «$\Rightarrow$» implica, «$\land$» y, «$\lor$» o, «$\iff$» si y solo si. Decimos que $A$ es **subconjunto** de $B$ ($A \subseteq B$) si todo elemento de $A$ está en $B$. La inclusión es **estricta** ($A \subset B$) si $A \subseteq B$ y $A \neq B$, y dos conjuntos son iguales por doble inclusión:

$$
A \subseteq B \iff \forall x\,(x \in A \Rightarrow x \in B), \qquad A = B \iff (A \subseteq B \land B \subseteq A)
$$

El **conjunto vacío** ($\emptyset$ o $\{\}$) carece de elementos ($x \in \emptyset$ es siempre falso). Es único y cumple $\emptyset \subseteq A$ para cualquier $A$: como ningún elemento cumple $x \in \emptyset$, la implicación $x \in \emptyset \Rightarrow x \in A$ nunca falla. Llamamos **cardinal** $|A|$ al número de elementos de $A$. Su **conjunto de partes** o **potencia**, $\wp(A)$ o $\mathcal{P}(A)$, reúne todos sus subconjuntos:

$$
\wp(A) = \{S \mid S \subseteq A\}, \qquad |\wp(A)| = 2^{|A|} \text{ si } A \text{ es finito}
$$

Dados dos conjuntos $A$ y $B$ dentro de un marco $X$, llamamos **complemento** de $A$ respecto a $X$ a $X - A$. Un **par ordenado** $(x, y)$ distingue el orden de sus componentes: $(x, y) \neq (y, x)$ si $x \neq y$. Con esto definimos las operaciones conjuntistas básicas:

| Operación | Notación | Definición por comprensión | Propiedad clave |
| :--- | :--- | :--- | :--- |
| **Unión** | $A \cup B$ | $\{x \mid x \in A \lor x \in B\}$ | Distributiva con $\cap$: $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ |
| **Intersección** | $A \cap B$ | $\{x \mid x \in A \land x \in B\}$ | Distributiva con $\cup$: $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ |
| **Diferencia** | $A - B$ (o $A \setminus B$) | $\{x \in A \mid x \notin B\}$ | De Morgan: $X - (A \cup B) = (X - A) \cap (X - B)$ |
| **Producto cartesiano** | $A \times B$ | $\{(x,y) \mid x \in A \land y \in B\}$ | $|A \times B| = |A| \cdot |B|$; no conmutativo en general |

Una **correspondencia** o **grafo** de $A$ en $B$ es cualquier subconjunto $G \subseteq A \times B$. Su **dominio** $\operatorname{dom}(G)$ reúne los elementos de $A$ que aparecen en primer lugar dentro de algún par. Su **rango** $\operatorname{ran}(G)$ reúne los de $B$ que aparecen en segundo lugar.

> [!important] Función (aplicación), igualdad y composición
> Una **función** (o **aplicación**) $f: A \to B$ es un grafo $f \subseteq A \times B$ con un dominio $A$ y un codominio $B$ fijados. Debe cumplir dos reglas (donde $\exists$ significa «existe al menos uno»):
> 1. **Existencia total:** $\forall x \in A\,\exists y \in B,\,(x,y) \in f$ (ningún elemento de $A$ queda sin imagen).
> 2. **Unicidad:** $\forall x \in A\,\forall y,z \in B,\,\big((x,y) \in f \land (x,z) \in f\big) \Rightarrow y = z$ (cada elemento de $A$ tiene una sola imagen).
>
> Escribimos $y = f(x)$ en lugar de $(x, y) \in f$. Llamamos **imagen de $f$** al subconjunto $\operatorname{Im} f = f(A) = \{f(x) \mid x \in A\} \subseteq B$. Dos funciones $f, g: A \to B$ son **iguales** si $f(x) = g(x)$ para todo $x \in A$, aunque sus fórmulas difieran. Si $A = \emptyset$, existe una única función vacía $\emptyset \to B$.
>
> Dadas $f: A \to B$ y $g: B \to C$, la **composición** $g \circ f: A \to C$ aplica primero $f$ y luego $g$: $(g \circ f)(x) = g(f(x))$. Es asociativa y no conmutativa en general. La función identidad $\operatorname{Id}_A(x) = x$ actúa como neutro ($f \circ \operatorname{Id}_A = f$ y $\operatorname{Id}_B \circ f = f$).

Clasificamos las aplicaciones según cómo cubren el codominio $B$ y si evitan colisiones entre entradas:

![[assets/teoria-de-conjuntos-y-funciones-clasificacion.svg]]

- **Inyectiva:** entradas distintas tienen imágenes distintas ($\forall x_1, x_2 \in A,\, f(x_1) = f(x_2) \Rightarrow x_1 = x_2$). En finitos exige $|A| \le |B|$. Equivale a tener inversa por la izquierda $g: B \to A$ (si $A \neq \emptyset$) con $g \circ f = \operatorname{Id}_A$.
- **Sobreyectiva:** todo $y \in B$ tiene al menos un origen o **preimagen** en $A$ ($\forall y \in B\,\exists x \in A,\, f(x) = y$, es decir, $\operatorname{Im} f = B$). En finitos exige $|A| \ge |B|$. Equivale a tener inversa por la derecha $g: B \to A$ con $f \circ g = \operatorname{Id}_B$.
- **Biyectiva:** inyectiva y sobreyectiva a la vez. Cada $y \in B$ posee exactamente una preimagen ($\forall y \in B\,\exists! x \in A,\, f(x) = y$, donde $\exists!$ significa «existe un único»).

El **grafo inverso** $f^{-1} = \{(y,x) \in B \times A \mid (x,y) \in f\}$ no siempre define una función. El teorema de invertibilidad garantiza que $f: A \to B$ es **invertible** (es decir, $f^{-1}: B \to A$ es función) si y solo si $f$ es **biyectiva**. En tal caso, $f^{-1}$ es única, también biyectiva, y cumple $f^{-1} \circ f = \operatorname{Id}_A$ y $f \circ f^{-1} = \operatorname{Id}_B$. La inversa de una composición invierte el orden:

$$
(g \circ f)^{-1} = f^{-1} \circ g^{-1}
$$

Aunque $f: A \to B$ **no** sea biyectiva, podemos trasladar subconjuntos enteros hacia delante y hacia atrás. Para $C \subseteq A$ y $D \subseteq B$ definimos la **imagen directa** $f(C)$ y la **imagen recíproca** (o **preimagen**) $f^{-1}(D)$:

$$
f(C) = \{f(x) \mid x \in C\} \subseteq B, \qquad f^{-1}(D) = \{x \in A \mid f(x) \in D\} \subseteq A
$$

La imagen recíproca conserva exactamente uniones e intersecciones. En cambio, la imagen directa solo garantiza contención en intersecciones porque dos entradas distintas pueden chocar en una misma salida:

$$
f(C_1 \cup C_2) = f(C_1) \cup f(C_2), \qquad f(C_1 \cap C_2) \subseteq f(C_1) \cap f(C_2)
$$

$$
f^{-1}(D_1 \cup D_2) = f^{-1}(D_1) \cup f^{-1}(D_2), \qquad f^{-1}(D_1 \cap D_2) = f^{-1}(D_1) \cap f^{-1}(D_2)
$$

$$
C \subseteq f^{-1}\big(f(C)\big), \qquad f\big(f^{-1}(D)\big) \subseteq D
$$

**Ejemplo resuelto (imagen directa frente a recíproca):** sea $A = \{0, 1, 2, 3\}$ y $B = \{0, 1\}$. Definimos $f: A \to B$ como $f(x) = 0$ si $x$ es par, y $f(x) = 1$ si $x$ es impar:
1. Tomamos $C_1 = \{0, 1\}$ y $C_2 = \{2, 3\}$. Como no comparten elementos ($C_1 \cap C_2 = \emptyset$), vale $f(C_1 \cap C_2) = \emptyset$. Pero $f(C_1) = f(C_2) = \{0, 1\}$, luego $f(C_1) \cap f(C_2) = \{0, 1\}$.
2. Aunque $f$ no es inyectiva ni invertible, la preimagen existe siempre: $f^{-1}(\{0\}) = \{0, 2\}$ y $f^{-1}(\{1\}) = \{1, 3\}$. Además, para $C = \{0\}$ resulta $f^{-1}(f(\{0\})) = \{0, 2\}$, estrictamente mayor que $C$.

## Trampas, Supuestos y Compromisos

> [!warning] Confusiones críticas de notación y conjuntos
> - **Pertenencia ($\in$) frente a inclusión ($\subseteq$):** $1 \in \{1, 2\}$ y $\{1\} \subseteq \{1, 2\}$ son verdaderas, pero $1 \subseteq \{1, 2\}$ y $\{1\} \in \{1, 2\}$ son falsas.
> - **El vacío no contiene nada:** $\emptyset \neq \{0\}$ y $\emptyset \neq \{\emptyset\}$. El conjunto $\{\emptyset\}$ tiene un elemento, mientras $\emptyset$ tiene cero. Aun así, $\emptyset \in \wp(A)$ y $\emptyset \subseteq \wp(A)$ valen siempre.
> - **Función $f$ frente a valor $f(x)$:** $f$ es la aplicación completa de $A$ en $B$; $f(x)$ es un elemento de $B$. Escribir $f(x) = x^2$ sin fijar dominio y codominio reales ($\mathbb{R}$) oculta su comportamiento: de $\mathbb{R}$ en $\mathbb{R}$ no es sobreyectiva, pero de $\mathbb{R}$ en $[0, +\infty)$ sí.
> - **Sobrecarga de $f^{-1}(D)$:** la imagen recíproca de un subconjunto $D \subseteq B$ existe para cualquier función $f$, y **no** exige que exista la función inversa $f^{-1}: B \to A$.

Al componer funciones, ten cuidado con el orden de lectura: en $g \circ f$ actúa primero $f$ (derecha) y luego $g$ (izquierda). Si codominio y dominio no coinciden exactamente, la composición exige $\operatorname{Im} f \subseteq \operatorname{dom}(g)$. Si la regla falla en algún punto (como $1/x$ en $0$), basta restringir el dominio a $\mathbb{R}^* = \mathbb{R} - \{0\}$ mediante la **restricción** $f|_{\mathbb{R}^*}$.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** distingue formalmente entre *correspondencia* ($G \subseteq A \times B$), *aplicación* (cumple existencia y unicidad) y *función* (entre conjuntos numéricos). Denota las partes como $\mathcal{P}(A)$ o $\wp(A)$ y usa a veces $\subset$ para inclusión general.
- **Cálculo y Análisis Real:** usa biyecciones y $\wp(A)$ para comparar infinitos, como los racionales ($\mathbb{Q}$) frente a los reales ($\mathbb{R}$). También restringe dominios y codominios para invertir funciones periódicas o cuadráticas.
- **Teoría de la Información y Probabilidad:** toma subcolecciones cerradas dentro de $\wp(\Omega)$ (llamadas $\sigma$-álgebras) como espacio de sucesos aleatorios. Define variables aleatorias exigiendo que las preimágenes $X^{-1}(B)$ caigan en esa familia.

## Conceptos Relacionados

- [[logica-proposicional-predicados-y-demostracion]] — Proporciona los predicados, cuantificadores y leyes de inferencia con los que se definen pertenencia, inclusión e invertibilidad.
- [[algebra-de-boole]] — Generaliza las leyes de unión, intersección y complemento en el conjunto de partes $\wp(X)$ bajo cuatro axiomas simétricos.
- [[grupos-anillos-y-cuerpos]] — Dota a un conjunto de una o dos operaciones internas para clasificar simetrías y saber cuándo invertir en sistemas finitos como $\mathbb{Z}_2$.
- [[matrices-especiales-y-determinantes]] — Traslada las inversas por la izquierda (inyectividad) y por la derecha (sobreyectividad) a las inversas laterales de matrices rectangulares.
- [[aplicaciones-lineales-nucleo-e-imagen]] — Especializa las aplicaciones, su composición y los criterios de inyectividad y sobreyectividad al caso lineal mediante núcleo e imagen.
- [[numeros-reales-supremo-y-cardinalidad]] — Usa las biyecciones con $\mathbb{N}$ para distinguir conjuntos numerables como $\mathbb{Q}$ de la recta real no numerable $\mathbb{R}$.
- [[funciones-reales-y-propiedades-globales]] — Concreta las funciones, su composición y las inversas biyectivas en curvas de una variable real sobre $\mathbb{R}$.
- [[modelo-relacional-y-claves]] — Aprovecha los conjuntos sin orden ni duplicados y el producto cartesiano como base formal de las tablas en una base de datos relacional.
- [[map-algebra]] — Ubica esta nota dentro del primer bloque de fundamentos discretos de la asignatura Álgebra.

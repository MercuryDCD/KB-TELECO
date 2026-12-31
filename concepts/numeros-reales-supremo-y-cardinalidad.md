---
area: matematicas
subarea: fundamentos-del-analisis-real
secondary_areas: []
sources:
  - calculo
status: seed
aliases:
  - números reales
  - axioma del supremo
  - completitud de R
  - desigualdad triangular
  - diagonal de Cantor
  - numerabilidad
  - densidad de Q
  - punto de acumulación
  - conjunto abierto y cerrado
prerequisites:
  - "[[logica-proposicional-predicados-y-demostracion]]"
  - "[[teoria-de-conjuntos-y-funciones]]"
  - "[[grupos-anillos-y-cuerpos]]"
updated: 2026-12-21
---

# Números Reales, Supremo y Cardinalidad

Para describir magnitudes físicas continuas como el tiempo, la tensión o la frecuencia no bastan las reglas algebraicas de [[grupos-anillos-y-cuerpos]]. Los números racionales (las fracciones) permiten sumar, multiplicar y dividir sin salir de ellos. Sin embargo, dejan huecos invisibles en la recta donde deberían vivir longitudes como la diagonal de un cuadrado. Los **números reales** rellenan esos huecos mediante el **axioma del supremo**. Para ello combinan la inducción (razonamiento en cadena) de [[logica-proposicional-predicados-y-demostracion]] y las biyecciones (emparejamientos exactos) de [[teoria-de-conjuntos-y-funciones]]. Esa continuidad desbloquea el estudio de límites, sucesiones y señales continuas.

## Intuición e Invariante

Los números reales completan los huecos de las fracciones añadiendo una regla de orden sin saltos llamada axioma del supremo. Gracias a ella toda frontera limitada por un tope existe como número real. Sin embargo, la recta queda con tantos puntos que no cabe en ninguna lista.

Recuerda de [[grupos-anillos-y-cuerpos]] que un cuerpo reúne números con suma, resta, multiplicación y división por valores distintos de cero. De [[teoria-de-conjuntos-y-funciones]] conservamos la **biyección**, que empareja dos colecciones uno a uno sin dejar sobrantes ni repetidos. De [[logica-proposicional-predicados-y-demostracion]] retomamos la **inducción**: si un primer caso vale y cada paso garantiza el siguiente, la regla vale siempre.

Imagina medir la diagonal de una baldosa cuadrada de un metro de lado. Aunque el lado es exacto, ninguna fracción de números enteros logra dar esa diagonal con precisión perfecta. Siempre se queda un poco corta o un poco larga. Si nos acercamos usando solo fracciones cada vez más finas, perseguimos un punto fantasma fuera de ellas. Los reales añaden todos esos puntos sin fracción (llamados **irracionales**) para cerrar las perforaciones de la recta.

Pasa algo igual de sorprendente al contar cuántos números caben en cada familia. Podemos ordenar todas las fracciones positivas en una cuadrícula y recorrerla en zig-zag para darles turno en una lista infinita. En cambio, supón que alguien entrega una lista completa de todos los decimales entre cero y uno. Basta construir un número nuevo cambiando una cifra distinta en cada fila de la lista, y ese nuevo decimal siempre queda fuera.

El invariante central separa dos ideas que parecen iguales pero no lo son: **estar muy apretado** frente a **no tener huecos**. Entre dos fracciones siempre cabe otra fracción intermedia, pero su conjunto sigue lleno de agujeros. El axioma del supremo garantiza que el límite de cualquier tramo limitado exista dentro de los reales. Además, en cualquier tramo abierto alrededor de un punto conviven infinitas fracciones e irracionales.

```mermaid
flowchart LR
    N["Naturales N<br/>(contar: 1, 2, 3...)"] --> Z["Enteros Z<br/>(añaden 0 y negativos)"]
    Z --> Q["Racionales Q<br/>(fracciones p/q, listables)"]
    Q --> R["Reales R<br/>(sin huecos, no listables)"]
    I["Irracionales R - Q<br/>(sin fracción exacta)"] --> R

    classDef primary fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef highlight fill:#292524,stroke:#fbbf24,color:#fef3c7,stroke-width:1.5px;
    classDef ok fill:#064e3b,stroke:#34d399,color:#d1fae5,stroke-width:1.5px;
    class N,Z,Q primary;
    class I highlight;
    class R ok;
```

## Formalismo Canónico

Caracterizamos los **números reales** ($\mathbb{R}$) uniendo tres bloques: reglas de **cuerpo**, reglas de **orden** y un **axioma de completitud** que distingue a $\mathbb{R}$ de $\mathbb{Q}$. Recuerda de [[logica-proposicional-predicados-y-demostracion]] los símbolos lógicos: «$\forall$» (*para todo*), «$\exists$» (*existe*), «$\land$» (*y*), «$\Rightarrow$» (*implica*) y «$\iff$» (*equivale a*). También usamos «$\in$» (*pertenece a*) y «$\subset$» (*subconjunto estricto*).

> [!note] Cuerpo ordenado, valor absoluto e inducción
> 1. **Cuerpo y orden:** $(\mathbb{R}, +, \cdot)$ es un cuerpo conmutativo con neutros $0 \neq 1$. Existe un conjunto de positivos $\mathcal{P} \subset \mathbb{R}$ cerrado bajo suma y producto (sumar o multiplicar dos positivos da otro positivo). Por **tricotomía**, todo $a \in \mathbb{R}$ cumple una sola opción: $a \in \mathcal{P}$, $a = 0$, o $-a \in \mathcal{P}$. Definimos $a > b$ si $a - b \in \mathcal{P}$, y $a \ge b$ si $a > b$ o $a = b$. Multiplicar una desigualdad por $c > 0$ mantiene el sentido; por $c < 0$, lo invierte.
> 2. **Valor absoluto y distancia:** definimos $|a| = a$ si $a \ge 0$ y $|a| = -a$ si $a < 0$. La cantidad $|x - y|$ mide la distancia entre $x$ e $y$, y cumple las **desigualdades triangulares**:
>    - Directa: $|a + b| \le |a| + |b|$.
>    - Inversa (por la izquierda): $\big||a| - |b|\big| \le |a + b|$.
> 3. **Inducción completa:** sea $P(n)$ una afirmación sobre $n \in \mathbb{N} = \{1, 2, 3, \dots\}$. Si $P(1)$ es cierta y saber $P(j)$ cierta para todo $j \le k$ implica $P(k + 1)$, entonces $P(n)$ vale para todo $n \in \mathbb{N}$.

Un conjunto infinito es **numerable** si admite una biyección con $\mathbb{N}$, es decir, si podemos listar todos sus elementos en orden. Los enteros $\mathbb{Z}$ son numerables ($0, 1, -1, 2, -2, \dots$). Los racionales $\mathbb{Q}$ también lo son ordenando fracciones $p/q$ por diagonales y saltando repetidas.

En cambio, usamos la notación $[a, b)$ para el tramo que incluye $a$ y excluye $b$ (corchete incluye el extremo; paréntesis lo excluye). El intervalo $[0, 1)$ y toda la recta $\mathbb{R}$ **no son numerables**. Por la **diagonal de Cantor**, supón que una lista $x_1, x_2, x_3, \dots$ agota $[0, 1)$ en forma decimal. Construimos $x^* = 0.d_1 d_2 d_3 \dots$ tomando $d_k = 1$ si la $k$-ésima cifra de $x_k$ es $0$, y $d_k = 2$ en caso contrario. Así evitamos colas infinitas de nueves y garantizamos que $x^* \in [0, 1)$ difiere de todo $x_k$ en la posición $k$, lo que refuta la lista.

Para formalizar por qué $\mathbb{R}$ no tiene huecos definimos cotas y fronteras de un subconjunto no vacío $A \subseteq \mathbb{R}$.

> [!important] Cotas, extremos y Axioma del Supremo (completitud)
> - **Cota superior e inferior:** $b \in \mathbb{R}$ es **cota superior** de $A$ si $x \le b$ para todo $x \in A$ (entonces $A$ está **acotado superiormente**). Análogamente, $a \in \mathbb{R}$ es **cota inferior** si $a \le x$ para todo $x \in A$. Un conjunto está **acotado** si existe $C > 0$ tal que $|x| \le C$ para todo $x \in A$.
> - **Máximo y mínimo:** si una cota superior pertenece a $A$, es su **máximo** ($\max A$). Si una cota inferior pertenece a $A$, es su **mínimo** ($\min A$). Cuando existen, son únicos.
> - **Supremo e ínfimo:** la menor de todas las cotas superiores de $A$ es su **supremo** ($s = \sup A$). La mayor de todas las cotas inferiores es su **ínfimo** ($i = \inf A$). Cuando existen, son únicos.
> - **Axioma de completitud:** todo subconjunto no vacío $A \subset \mathbb{R}$ acotado superiormente tiene supremo en $\mathbb{R}$. De forma equivalente, todo conjunto no vacío acotado inferiormente tiene ínfimo en $\mathbb{R}$.

El criterio operativo del supremo usa un margen positivo $\varepsilon > 0$ arbitrariamente pequeño. Dice que $s = \sup A$ es cota superior de $A$ y que, al retroceder $\varepsilon$, siempre entra al menos un punto de $A$:

$$
s = \sup A \iff \big(\forall x \in A,\; x \le s\big) \;\land\; \big(\forall \varepsilon > 0,\; \exists a \in A \text{ con } s - \varepsilon < a \le s\big)
$$

$$
i = \inf A \iff \big(\forall x \in A,\; i \le x\big) \;\land\; \big(\forall \varepsilon > 0,\; \exists a \in A \text{ con } i \le a < i + \varepsilon\big)
$$

![[assets/numeros-reales-supremo-y-cardinalidad-supremo-y-entornos.svg]]

De este axioma brotan tres consecuencias clave en la recta real. Primero, $\mathbb{N}$ no está acotado superiormente (**propiedad arquimediana**: para todo $x \in \mathbb{R}$ existe $n \in \mathbb{N}$ con $n > x$). Segundo, **$\mathbb{Q}$ es denso en $\mathbb{R}$**: entre dos reales $a < b$ siempre existe un racional $r \in \mathbb{Q}$ tal que $a < r < b$. Tercero, definimos un **entorno** de $x$ de radio $l > 0$ como el intervalo abierto $(x - l, x + l)$ para estudiar fronteras.

> [!tip] Puntos de acumulación y topología básica en $\mathbb{R}$
> - **Punto de acumulación:** $x \in \mathbb{R}$ es punto de acumulación de $A \subseteq \mathbb{R}$ si para todo $\varepsilon > 0$ existe $a \in A$ distinto de $x$ con $|x - a| < \varepsilon$.
> - **Conjunto cerrado:** $A$ es cerrado si y solo si contiene todos sus puntos de acumulación. Por ejemplo, $[a, b]$ o un punto aislado $\{x\}$ (sin vecinos de $A$ pegados a él) son cerrados.
> - **Conjunto abierto:** $A$ es abierto si y solo si su complementario $\mathbb{R} - A$ es cerrado. Equivale a que cada $a \in A$ tenga un entorno $(a - l, a + l) \subseteq A$, como ocurre en $(a, b)$.

**Ejemplo resuelto (el hueco de $\mathbb{Q}$ frente a $\mathbb{R}$ y cálculo de extremos):** considera dos conjuntos:

1. Sea $S = \{x \in \mathbb{Q} \mid x > 0 \text{ y } x^2 < 2\}$. Todo elemento cumple $x < 2$, luego $S$ está acotado superiormente. Supón por absurdo que $\sqrt{2} = \frac{p}{q}$ es una fracción irreducible. Entonces $p^2 = 2q^2$, luego $p$ es par ($p = 2k$) y $q^2 = 2k^2$ hace par también a $q$, contradiciendo que fuese irreducible. Así, $\sqrt{2} \notin \mathbb{Q}$. En $\mathbb{Q}$ no existe supremo para $S$, pero en $\mathbb{R}$ la completitud garantiza $\sup S = \sqrt{2} \notin S$.
2. Sea $B = \{1 - \frac{1}{n} \mid n \in \mathbb{N}\} = \{0, \frac{1}{2}, \frac{2}{3}, \dots\}$. Para todo $n \ge 1$ vale $0 \le 1 - \frac{1}{n} < 1$. Como $0 \in B$ para $n = 1$, resulta $\min B = \inf B = 0$. Dado cualquier $\varepsilon > 0$, la propiedad arquimediana da $n > \frac{1}{\varepsilon}$ y entonces $1 - \varepsilon < 1 - \frac{1}{n} < 1$. Luego $\sup B = 1 \notin B$ ($B$ no tiene máximo) y $1$ es su único punto de acumulación.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con reales, supremo e infinitos
> - **Confundir supremo con máximo:** todo máximo es supremo, pero el supremo puede quedar fuera del conjunto. En $(0, 2)$ vale $\sup(0, 2) = 2$, pero el conjunto no tiene máximo.
> - **Simplificar $\sqrt{x^2} = x$:** el radical aritmético devuelve siempre la raíz no negativa, por lo que $\sqrt{x^2} = |x|$. Si $x = -3$, $\sqrt{(-3)^2} = 3 = |-3|$.
> - **Suponer que todo conjunto es abierto o cerrado:** el intervalo semiabierto $(0, 1]$ no es abierto ni cerrado. Contiene su punto de acumulación $1$, pero excluye el $0$ y ningún entorno de $1$ cabe dentro. En cambio, el conjunto vacío $\emptyset$ y $\mathbb{R}$ son abiertos y cerrados a la vez.
> - **Olvidar la ambigüedad de los nueves:** la representación decimal de $x \in \mathbb{R}$ es única solo si prohibimos colas infinitas de nueves, pues $0.4999\dots = 0.5$. En la diagonal de Cantor usamos dígitos $1$ y $2$ para esquivar ese caso y asegurar un número distinto.

Al resolver desigualdades con fracciones algebraicas, evita multiplicar ambos lados por una expresión cuyo signo dependa de $x$. Agrupa todo a un lado ($P(x)/Q(x) \ge 0$) y estudia el signo de cada factor por intervalos.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** usa los axiomas de $\mathbb{R}$ como cuerpo ordenado completo, la inducción completa y la diagonal de Cantor para preparar límites y sucesiones. Usa a veces $]a, b[$ en lugar de $(a, b)$ y distingue irracionales algebraicos (raíces de polinomios, como $\sqrt{2}$) de trascendentes (no algebraicos, como $\pi$ y $e$).
- **Álgebra:** toma $(\mathbb{R}, +, \cdot)$ como cuerpo conmutativo base de los espacios vectoriales reales. Opera con matrices y polinomios sobre $\mathbb{R}$ sin usar la topología de $\varepsilon$-entornos.
- **Sistemas Digitales y Señales:** los ordenadores usan coma flotante estándar (formato binario finito) que solo representa una rejilla discreta de fracciones binarias. Distinguir el continuo $\mathbb{R}$ de esa rejilla explica errores de redondeo, desbordamiento por exceso y ruido de cuantización al digitalizar señales.

## Conceptos Relacionados

- [[logica-proposicional-predicados-y-demostracion]] — Proporciona la inducción matemática, los cuantificadores $\forall, \exists$ y la negación de cuantificadores anidados empleados en entornos y cotas.
- [[teoria-de-conjuntos-y-funciones]] — Aporta el lenguaje de pertenencia, inclusión y biyecciones con el que se define formalmente la numerabilidad y el tamaño de conjuntos infinitos.
- [[grupos-anillos-y-cuerpos]] — Clasifica $(\mathbb{R}, +, \cdot)$ y $(\mathbb{Q}, +, \cdot)$ como cuerpos conmutativos, mientras esta nota explica qué axioma de orden completo separa ambos conjuntos.
- [[numeros-complejos-euler-y-raices]] — Extiende el cuerpo ordenado $\mathbb{R}$ al cuerpo $\mathbb{C}$ para resolver $x^2 + 1 = 0$, sacrificando la relación de orden total a cambio de clausura algebraica.
- [[funciones-reales-y-propiedades-globales]] — Construye funciones sobre subconjuntos e intervalos de $\mathbb{R}$ y aplica máximos, mínimos, supremos e ínfimos a su recorrido.
- [[limites-de-funciones-y-entornos]] — Usa los entornos abiertos, la propiedad arquimediana y los puntos de acumulación aquí definidos para formalizar la cercanía arbitraria entre entradas y salidas.
- [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] — Convierte el axioma del supremo en la convergencia de sucesiones monótonas acotadas, el teorema de Bolzano-Weierstrass y la equivalencia de Cauchy en $\mathbb{R}$.
- [[integral-de-riemann-y-aplicaciones]] — Utiliza supremos, ínfimos y la densidad de los racionales para construir las sumas de Darboux y distinguir funciones integrables de la función de Dirichlet.
- [[map-calculo]] — Ubica esta nota en el primer bloque de fundamentos numéricos y funcionales de la asignatura Cálculo.

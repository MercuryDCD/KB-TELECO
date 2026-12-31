---
area: matematicas
subarea: algebra-lineal-y-matricial
secondary_areas:
  - senales-y-sistemas
sources: [algebra]
status: seed
aliases:
  - aplicación lineal
  - aplicaciones lineales
  - homomorfismo de espacios vectoriales
  - núcleo
  - kernel
  - imagen de una aplicación lineal
  - teorema de las dimensiones
  - teorema rango-nulidad
  - isomorfismo lineal
  - endomorfismo
prerequisites:
  - "[[espacios-y-subespacios-vectoriales]]"
  - "[[independencia-lineal-bases-y-dimension]]"
  - "[[teoria-de-conjuntos-y-funciones]]"
updated: 2026-12-21
---

# Aplicaciones Lineales, Núcleo e Imagen

En [[espacios-y-subespacios-vectoriales]] agrupamos vectores (flechas, listas de bits, polinomios o matrices) que se pueden sumar y multiplicar por números. Para modelar sistemas físicos, circuitos o codificadores hacen falta funciones (reglas de asignación vistas en [[teoria-de-conjuntos-y-funciones]]) que conserven esa estructura. Una **aplicación lineal** respeta cualquier suma escalada (combinación lineal) entre espacios, conservando la independencia y dimensión estudiadas en [[independencia-lineal-bases-y-dimension]]. Entender el **núcleo** (lo que anula) y la **imagen** (lo que alcanza) desbloquea [[representacion-matricial-y-cambio-de-base]] y [[codigos-lineales-detectores-y-correctores]].

## Intuición e Invariante

Una aplicación lineal es una regla entre espacios vectoriales que respeta las sumas y los escalados por números. Sus dos subespacios clave —el núcleo (lo que colapsa a cero) y la imagen (salidas alcanzables)— se reparten la dimensión de partida.

Recuerda de [[teoria-de-conjuntos-y-funciones]] que una aplicación asigna una única salida a cada entrada. Puede ser inyectiva (entradas distintas dan salidas distintas) o sobreyectiva (cubre todo el conjunto de llegada). Recuerda también de [[espacios-y-subespacios-vectoriales]] e [[independencia-lineal-bases-y-dimension]] que un subespacio es un conjunto cerrado bajo suma y escalado. Una base reúne el mínimo de vectores independientes que genera todo el espacio, y su tamaño mide la dimensión.

Imagina una proyección vertical que aplasta cualquier punto del espacio tridimensional $(x, y, z)$ sobre el suelo horizontal, devolviendo $(x, y, 0)$. Si sumas dos flechas antes de proyectarlas o proyectas cada una y luego sumas sus sombras, obtienes exactamente la misma sombra. Todos los puntos del eje vertical $(0, 0, z)$ caen aplastados sobre el origen $(0, 0, 0)$, formando una recta de dimensión $1$ perdida. En cambio, las sombras llenan todo el suelo, un plano de dimensión $2$ alcanzado. Por el contrario, una regla que desplace los puntos un metro sumando $(1, 0, 0)$ falla: mueve el origen a $(1, 0, 0)$ y rompe el escalado.

El invariante central es que **toda aplicación lineal queda fijada al decidir adónde envía una base de partida**. Además, las dimensiones perdidas hacia el cero más las conservadas en la salida suman siempre la dimensión de entrada.

## Formalismo Canónico

Formalizamos primero la condición de linealidad y sus consecuencias sobre subespacios y bases. A continuación definimos núcleo e imagen, conectándolos con inyectividad y sobreyectividad. Cerramos con el teorema de las dimensiones (rango-nulidad) y un ejemplo completo entre listas de $5$ reales y listas de $3$ reales ($\mathbb{R}^5 \to \mathbb{R}^3$).

### 1. Condición de linealidad, propiedades y clasificación

> [!note] Definición de aplicación lineal
> Sean $U$ y $V$ espacios vectoriales sobre un cuerpo $\mathbb{K}$ (conjunto numérico con las cuatro operaciones básicas, como $\mathbb{R}$, $\mathbb{C}$ o $\mathbb{Z}_2 = \{0, 1\}$). Una función $f: U \to V$ es una **aplicación lineal** (u **homomorfismo de espacios vectoriales**) si conserva la suma vectorial y el producto por escalares. Ambas exigencias equivalen a comprobar una sola igualdad para todo par de vectores $\vec{u}, \vec{w} \in U$ y escalares $\lambda, \mu \in \mathbb{K}$.

$$
f(\vec{u} + \vec{w}) = f(\vec{u}) + f(\vec{w}) \quad \text{y} \quad f(\lambda \vec{u}) = \lambda f(\vec{u}) \quad \Longleftrightarrow \quad f(\lambda \vec{u} + \mu \vec{w}) = \lambda f(\vec{u}) + \mu f(\vec{w})
$$

Por conservar las combinaciones lineales, toda aplicación lineal $f: U \to V$ cumple cuatro propiedades estructurales inmediatas:
- **Origen preservado:** $f(\vec{0}_U) = \vec{0}_V$ (basta tomar $\lambda = 0$ en $f(0 \cdot \vec{u}) = 0 \cdot f(\vec{u})$) y $f(-\vec{u}) = -f(\vec{u})$.
- **Conservación de subespacios:** si $W_1 \subseteq U$ es un subespacio de partida, su imagen $f(W_1)$ es un subespacio de $V$ cuya dimensión ($\dim$) nunca supera a $\dim W_1$. Recíprocamente, si $W_2 \subseteq V$ es un subespacio de llegada, su preimagen $f^{-1}(W_2)$ (entradas que aterrizan en $W_2$) es subespacio de $U$.
- **Determinación única sobre una base:** sea $B = (\vec{e}_1, \dots, \vec{e}_n)$ una base de $U$. Fijar las $n$ salidas $\vec{w}_1, \dots, \vec{w}_n \in V$ determina una única aplicación lineal con $f(\vec{e}_i) = \vec{w}_i$. En efecto, todo $\vec{u} = \sum_{i=1}^n a_i \vec{e}_i$ obliga a $f(\vec{u}) = \sum_{i=1}^n a_i \vec{w}_i$.
- **Espacio de aplicaciones lineales y espacio dual:** sumar aplicaciones ($(f + g)(\vec{u}) = f(\vec{u}) + g(\vec{u})$) y escalarlas ($(\lambda f)(\vec{u}) = \lambda f(\vec{u})$) produce aplicaciones lineales. Ambas operaciones forman el espacio vectorial $\mathcal{L}(U, V)$. Cuando el destino es el propio cuerpo ($V = \mathbb{K}$), las aplicaciones se llaman **formas lineales** y forman el **espacio dual** $U^* = \mathcal{L}(U, \mathbb{K})$.

La bibliografía usa seis nombres según cómo actúa $f$ y según coincidan dominio (partida) y codominio (llegada): **homomorfismo** (cualquier lineal), **monomorfismo** (inyectiva) y **epimorfismo** (sobreyectiva). Si es biyectiva (uno a uno sobre todo $V$), se llama **isomorfismo** y su inversa $f^{-1}: V \to U$ también es lineal. Si $U = V$, se llama **endomorfismo** (u **operador** en funciones), y si además es biyectiva, **automorfismo**.

### 2. Núcleo ($\ker f$) e Imagen ($\operatorname{Im} f$)

> [!important] Definición y propiedades de núcleo e imagen
> Dada una aplicación lineal $f: U \to V$, distinguimos dos subespacios fundamentales:
> 1. **Núcleo de $f$:** conjunto de vectores de partida enviados al vector nulo de llegada, $\ker f = \{\vec{u} \in U \mid f(\vec{u}) = \vec{0}_V\}$. Es un **subespacio vectorial de $U$**.
> 2. **Imagen de $f$:** conjunto de vectores de llegada que proceden de algún vector de partida, $\operatorname{Im} f = f(U) = \{\vec{v} \in V \mid \exists \vec{u} \in U,\; f(\vec{u}) = \vec{v}\}$. Es un **subespacio vectorial de $V$** cuya dimensión $\dim(\operatorname{Im} f)$ se llama **rango** de $f$, $\operatorname{rn}(f)$.
> 3. **Generadores de la imagen:** si $B = \{\vec{e}_1, \dots, \vec{e}_n\}$ genera $U$ (todo vector de $U$ es combinación lineal de $B$), entonces $\{f(\vec{e}_1), \dots, f(\vec{e}_n)\}$ genera $\operatorname{Im} f$.

Que ambos conjuntos son subespacios sigue de la linealidad. Si $f(\vec{u}_1) = \vec{0}$ y $f(\vec{u}_2) = \vec{0}$, entonces $f(\lambda\vec{u}_1 + \mu\vec{u}_2) = \lambda\vec{0} + \mu\vec{0} = \vec{0}$, luego $\ker f$ es cerrado. Análogamente, $\operatorname{Im} f = f(U)$ es imagen de un subespacio.

Además, el núcleo decide por sí solo si la aplicación pierde información al comprimir entradas distintas en una misma salida:
- **Criterio de inyectividad:** $f$ es **inyectiva** si y solo si $\ker f = \{\vec{0}_U\}$. En efecto, $f(\vec{u}) = f(\vec{w})$ equivale a $f(\vec{u} - \vec{w}) = \vec{0}_V$, es decir, $\vec{u} - \vec{w} \in \ker f$. Si el núcleo solo contiene al cero, resulta $\vec{u} = \vec{w}$ automáticamente. Además, toda aplicación inyectiva transforma conjuntos linealmente independientes (donde ninguno sobra) en conjuntos independientes de $V$.
- **Criterio de sobreyectividad:** $f$ es **sobreyectiva** si y solo si $\operatorname{Im} f = V$, es decir, $\dim(\operatorname{Im} f) = \dim V$ cuando $V$ tiene dimensión finita.

### 3. Teorema de las dimensiones (rango-nulidad)

> [!tip] Teorema de las dimensiones (rango-nulidad)
> Sea $f: U \to V$ una aplicación lineal donde el espacio de partida $U$ tiene dimensión finita. Entonces la dimensión del núcleo (nulidad) más la dimensión de la imagen (rango) iguala siempre la dimensión del espacio de partida:

$$
\dim(\ker f) + \dim(\operatorname{Im} f) = \dim U
$$

**Pasos de la demostración:**
1. Sea $p = \dim(\ker f)$ y sea $\{\vec{e}_1, \dots, \vec{e}_p\}$ una base de $\ker f$.
2. El teorema de ampliación de la base de [[independencia-lineal-bases-y-dimension]] añade $n - p$ vectores fuera del núcleo para formar una base de $U$: $B = \{\vec{e}_1, \dots, \vec{e}_p, \vec{e}_{p+1}, \dots, \vec{e}_n\}$, donde $n = \dim U$.
3. Como $f(\vec{e}_1) = \dots = f(\vec{e}_p) = \vec{0}_V$, el conjunto restante $S = \{f(\vec{e}_{p+1}), \dots, f(\vec{e}_n)\}$ basta para generar $\operatorname{Im} f$.
4. Supongamos $\sum_{j=p+1}^n c_j f(\vec{e}_j) = \vec{0}_V$. Por linealidad, $f\big(\sum_{j=p+1}^n c_j \vec{e}_j\big) = \vec{0}_V$, luego $\sum_{j=p+1}^n c_j \vec{e}_j$ vive en $\ker f$.
5. Igualando ese vector con una combinación $\sum_{i=1}^p d_i \vec{e}_i$ de la base del núcleo y restando, obtenemos una combinación nula de toda la base $B$.
6. La independencia de $B$ obliga a $c_{p+1} = \dots = c_n = 0$. Así $S$ es base de $\operatorname{Im} f$, luego $\dim(\operatorname{Im} f) = n - p$ y $p + (n - p) = n$.

```mermaid
flowchart LR
    U["Espacio de partida U (dim = n)"]
    K["Núcleo Ker(f) ⊆ U<br/>(p direcciones perdidas)"]
    C["Complemento en U<br/>(n - p direcciones útiles)"]
    Z["Vector nulo 0_V ∈ V"]
    IM["Imagen Im(f) ⊆ V<br/>(dimensión n - p)"]

    U --> K
    U --> C
    K -- "f envía todo a 0_V" --> Z
    C -- "correspondencia 1 a 1" --> IM

    classDef dom fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef zero fill:#7f1d1d,stroke:#f87171,color:#e2e8f0,stroke-width:1.5px;
    classDef img fill:#064e3b,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    class U,C dom;
    class K,Z zero;
    class IM img;
```

**Equivalencia en igual dimensión:** cuando $\dim U = \dim V = n$ (por ejemplo, en un endomorfismo $f: U \to U$), cuatro propiedades coinciden. Así, $f$ es **inyectiva** $\iff$ **sobreyectiva** $\iff$ **biyectiva** $\iff$ $\ker f = \{\vec{0}_U\}$ $\iff$ $\dim(\operatorname{Im} f) = n$. Basta demostrar una sola condición (como $\ker f = \{\vec{0}\}$) para garantizar la existencia de inversa.

**Ejemplo resuelto (cálculo de núcleo, imagen y dimensiones en $\mathbb{R}^5 \to \mathbb{R}^3$):** consideramos $t: \mathbb{R}^5 \to \mathbb{R}^3$ definida por $t(x_1, x_2, x_3, x_4, x_5) = (x_1 + x_2 + x_3 + x_4 + x_5,\; x_2 - x_4 + x_5,\; x_1 + x_3 + 2x_4)$. Su matriz de coeficientes $T$ guarda los pesos de cada variable por filas y multiplica al vector columna $\vec{x}$. Escalonamos $T$ restando la fila $1$ a la fila $3$ ($F_3 - F_1 \to F_3$) y sumando la fila $2$ ($F_3 + F_2 \to F_3$):

$$
T = \begin{pmatrix} 1 & 1 & 1 & 1 & 1 \\ 0 & 1 & 0 & -1 & 1 \\ 1 & 0 & 1 & 2 & 0 \end{pmatrix} \xrightarrow{F_3 - F_1 \to F_3,\; F_3 + F_2 \to F_3} \begin{pmatrix} 1 & 1 & 1 & 1 & 1 \\ 0 & 1 & 0 & -1 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}
$$

1. **Núcleo $\ker t$:** resolvemos el sistema homogéneo $T\vec{x} = \vec{0}$. Hay dos pivotes o primeros elementos no nulos ($x_1$ y $x_2$) y tres variables libres ($x_3 = a$, $x_4 = b$, $x_5 = c$). De la segunda fila sale $x_2 = b - c$. De la primera sale $x_1 = -x_2 - a - b - c = -a - 2b$. Sacando los parámetros (donde $^T$ traspone la tupla a columna):

$$
\vec{x} = a(-1, 0, 1, 0, 0)^T + b(-2, 1, 0, 1, 0)^T + c(0, -1, 0, 0, 1)^T
$$

Esos tres vectores forman una base de $\ker t$, luego $\dim(\ker t) = 3$.
2. **Imagen $\operatorname{Im} t$:** las imágenes de la base estándar de $\mathbb{R}^5$ son las columnas de $T$. Como $\operatorname{rn}(T) = 2$ (dos filas independientes) y las dos primeras columnas $(1, 0, 1)^T$ y $(1, 1, 0)^T$ no son proporcionales, forman una base de $\operatorname{Im} t$. Así $\dim(\operatorname{Im} t) = 2$ y comprobamos el teorema: $\dim(\ker t) + \dim(\operatorname{Im} t) = 3 + 2 = 5 = \dim(\mathbb{R}^5)$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con aplicaciones lineales, núcleo e imagen
> - **Confundir aplicaciones lineales con aplicaciones afines:** una aplicación afín suma un desplazamiento constante a una lineal, como $f(x) = 3x + 2$. No es lineal porque $f(0) = 2 \neq 0$ y $f(x + y) \neq f(x) + f(y)$. Toda aplicación lineal envía obligatoriamente el origen al origen.
> - **Mezclar los espacios donde viven $\ker f$ e $\operatorname{Im} f$:** el núcleo es un subespacio de partida ($\ker f \subseteq U$) y la imagen es de llegada ($\operatorname{Im} f \subseteq V$). Sumar $\dim(\ker f) + \dim(\operatorname{Im} f)$ iguala siempre a $\dim U$, nunca a $\dim V$.
> - **Usar la equivalencia inyectiva $\iff$ sobreyectiva cuando $\dim U \neq \dim V$ o en dimensión infinita:** en $t: \mathbb{R}^5 \to \mathbb{R}^3$ puede haber sobreyectividad, pero nunca inyectividad ($\dim(\ker t) \ge 2$). Tampoco vale en dimensión infinita: el operador derivada sobre polinomios arbitrarios alcanza cualquier polinomio, pero aniquila todas las constantes.
> - **Tomar las filas en lugar de las columnas de $T$ como base de $\operatorname{Im} t$:** escalonar altera el espacio columna (subespacio de las columnas). Tras localizar los pivotes, la base de $\operatorname{Im} t$ se toma de las columnas **originales** de $T$.

Calcular el núcleo exige resolver un sistema lineal homogéneo con eliminación gaussiana. Su coste crece del orden de $\mathcal{O}(mn \min(m, n))$ operaciones, igual que hallar el rango de la imagen. En dimensión finita, una aplicación inyectiva exige $\dim U \le \dim V$, y una sobreyectiva exige $\dim U \ge \dim V$.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** caracteriza la linealidad mediante $f(\alpha\vec{u} + \beta\vec{v}) = \alpha f(\vec{u}) + \beta f(\vec{v})$. Introduce la taxonomía completa desde homomorfismo hasta automorfismo, define $\mathcal{L}(U, V)$ y presenta el espacio dual $U^* = \mathcal{L}(U, \mathbb{K})$ de formas lineales.
- **Señales y Sistemas ([[sistemas-interconexion-y-propiedades]]):** un sistema lineal (como un filtro o un derivador) cumple el principio de superposición, equivalente exacto a ser lineal entre señales. Las señales de entrada que el filtro anula por completo pertenecen a su núcleo (ceros de transmisión).
- **Códigos Correctores de Errores ([[codigos-lineales-detectores-y-correctores]]):** la codificación envía bloques de $k$ bits a palabras de $n$ bits mediante una aplicación lineal inyectiva sobre $\mathbb{Z}_2$. Las palabras válidas forman simultáneamente la imagen del codificador y el núcleo de las ecuaciones de paridad.

## Conceptos Relacionados

- [[teoria-de-conjuntos-y-funciones]] — Define los conceptos generales de aplicación, imagen directa, preimagen, composición, inyectividad, sobreyectividad y biyección que aquí se restringen al caso lineal.
- [[espacios-y-subespacios-vectoriales]] — Aporta la estructura de espacio vectorial y los criterios de subespacio que verifican tanto el núcleo como la imagen de cualquier aplicación lineal.
- [[independencia-lineal-bases-y-dimension]] — Fundamenta la ampliación de bases usada para demostrar el teorema de las dimensiones y fija la dimensión de los espacios implicados.
- [[rango-y-teorema-de-rouche-frobenius]] — Proporciona el cálculo del núcleo mediante sistemas homogéneos y conecta el rango de una matriz con la dimensión de la imagen.
- [[representacion-matricial-y-cambio-de-base]] — Traduce cada aplicación lineal entre espacios de dimensión finita a una matriz concreta una vez fijadas las bases de salida y llegada.
- [[codigos-lineales-detectores-y-correctores]] — Aplica aplicaciones lineales sobre $\mathbb{Z}_2$ para definir códigos correctores como imagen de la matriz generadora y núcleo de la matriz de paridad.
- [[sistemas-interconexion-y-propiedades]] — Interpreta el principio de superposición en sistemas continuos y discretos como linealidad entre espacios de señales.
- [[autovalores-autovectores-y-diagonalizacion]] — Utiliza el núcleo $\ker(f - \lambda\mathrm{id})$ para construir los subespacios propios y determinar la multiplicidad geométrica de cada autovalor.
- [[map-algebra]] — Inicia el quinto bloque del mapa de Álgebra conectando la teoría abstracta de espacios vectoriales con las matrices y los códigos lineales.

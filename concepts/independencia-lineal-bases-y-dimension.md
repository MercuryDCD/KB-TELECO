---
area: matematicas
subarea: algebra-lineal-y-matricial
secondary_areas: []
sources: [algebra]
status: seed
aliases:
  - combinación lineal
  - envolvente lineal
  - sistema generador
  - independencia lineal
  - dependencia lineal
  - conjunto libre
  - conjunto ligado
  - base de un espacio vectorial
  - dimensión
  - fórmula de Grassmann
prerequisites:
  - "[[espacios-y-subespacios-vectoriales]]"
  - "[[rango-y-teorema-de-rouche-frobenius]]"
updated: 2026-12-21
---

# Independencia Lineal, Bases y Dimensión

Con las reglas de suma y escalado fijadas en [[espacios-y-subespacios-vectoriales]] (conjuntos cerrados bajo suma y escalado), falta un criterio mínimo de representación. Queremos describir todo un espacio vectorial sin piezas redundantes. Al resolver sistemas lineales en [[rango-y-teorema-de-rouche-frobenius]] vimos que algunas ecuaciones se fabrican sumando múltiplos de otras y desaparecen al escalonar. Trasladamos esa idea a los vectores mediante la **independencia lineal** (sin redundancias) y los **sistemas generadores** (cobertura total). Un conjunto que reúne ambas propiedades forma una **base**. Su tamaño fijo define la **dimensión** del espacio y habilita las [[coordenadas-espacio-fila-y-cambio-de-base]].

## Intuición e Invariante

Un conjunto de vectores es linealmente independiente cuando ninguno se fabrica combinando los demás. Es una base cuando además basta para construir todo el espacio de una única manera. La dimensión cuenta cuántos vectores necesita esa base y nunca cambia al elegir otra. Así puedes comparar espacios de flechas, matrices o polinomios por su verdadero número de grados de libertad.

Recuerda de [[espacios-y-subespacios-vectoriales]] que un espacio vectorial permite sumar vectores y multiplicarlos por números (escalares) de un cuerpo. Recuerda de [[rango-y-teorema-de-rouche-frobenius]] que un sistema homogéneo siempre admite la solución nula. Además, suma soluciones extras si sobran incógnitas respecto al rango (el número de ecuaciones independientes).

Piensa en los colores primarios de una pantalla (rojo, verde y azul). Con esos tres colores básicos puedes mezclar cualquier tono visible ajustando sus tres intensidades, y ninguno de los tres se obtiene mezclando los otros dos. Si añades un cuarto foco (diodo emisor de luz, LED) amarillo, ese tono ya sale sumando rojo y verde. Sobra: ahora habría más de una receta para producir el mismo color. Si por el contrario quitas el LED azul, ya no alcanzas toda la gama. Una base es la paleta justa: ni le faltan colores ni le sobra ninguno.

El invariante central es que **en todo espacio generado por un número finito de vectores (dimensión finita), cualquier base tiene exactamente el mismo tamaño**. Ninguna mezcla ingeniosa permite cubrir el espacio con menos piezas, ni mantener piezas sin redundancia por encima de ese tope.

## Formalismo Canónico

Construimos primero las combinaciones lineales y el menor subespacio que generan. Después caracterizamos la independencia lineal mediante sistemas homogéneos, demostramos la invarianza de la dimensión y conectamos subespacios mediante la fórmula de Grassmann.

### 1. Combinación lineal, envolvente y sistema generador

Sea $V$ un espacio vectorial sobre un cuerpo $\mathbb{K}$ (números reales $\mathbb{R}$, complejos $\mathbb{C}$ o bits $\mathbb{Z}_2$). Dados vectores $\vec{v}_1, \dots, \vec{v}_m \in V$, una **combinación lineal** suya es cualquier vector de la forma $\sum_{i=1}^m a_i \vec{v}_i$ con escalares $a_1, \dots, a_m \in \mathbb{K}$.

> [!note] Envolvente lineal y sistema generador
> Sea $S = \{\vec{v}_1, \dots, \vec{v}_m\} \subseteq V$. Llamamos **envolvente lineal** (o subespacio generado por $S$) al conjunto de todas sus combinaciones lineales, escrito $\operatorname{lin}(S)$, $L(S)$ o $\langle S \rangle$:
> - $\operatorname{lin}(S)$ es siempre un subespacio de $V$ que contiene a $S$. Además es el **menor** subespacio con esa propiedad: si un subespacio $W$ contiene a $S$, entonces $\operatorname{lin}(S) \subseteq W$.
> - $S$ es un **sistema generador** de $V$ si $\operatorname{lin}(S) = V$. Esto significa que todo vector de $V$ se escribe como combinación lineal de $S$.

Por convenio, la envolvente lineal del conjunto vacío es el subespacio trivial del **vector nulo** $\{\vec{0}\}$. En $\mathbb{R}^3$, un único vector no nulo $\vec{u}$ genera una recta que pasa por el origen. Dos vectores no proporcionales generan un plano por el origen.

### 2. Independencia lineal y su traducción a sistemas homogéneos

> [!important] Conjuntos ligados y libres
> Sea $S = \{\vec{v}_1, \dots, \vec{v}_m\} \subseteq V$ un conjunto finito de vectores:
> - Los vectores son **linealmente dependientes** (conjunto **ligado**) si existen escalares $a_1, \dots, a_m \in \mathbb{K}$, **no todos nulos**, con $\sum_{i=1}^m a_i \vec{v}_i = \vec{0}$.
> - Son **linealmente independientes** (conjunto **libre**) si la única combinación igual al vector nulo es la trivial: $a_1 = a_2 = \dots = a_m = 0$.
> - Para un conjunto infinito $S$, es **libre** si todo subconjunto finito suyo es libre, y **ligado** si contiene algún subconjunto finito ligado.

La definición de dependencia lineal equivale a que existan escalares $a_i$ no todos nulos satisfaciendo:

$$
a_1 \vec{v}_1 + a_2 \vec{v}_2 + \dots + a_m \vec{v}_m = \vec{0}
$$

De la definición nacen cinco reglas inmediatas que simplifican cualquier comprobación:
1. Un conjunto de al menos dos vectores es **ligado si y solo si alguno es combinación lineal de los demás**. Para verlo, basta despejar el vector cuyo coeficiente $a_j \neq 0$ dividiendo por $a_j$.
2. Cualquier conjunto que contenga al vector nulo $\vec{0}$ es ligado (vale $1 \cdot \vec{0} + 0\vec{v}_2 + \dots = \vec{0}$). Un único vector $\{\vec{u}\}$ es libre si y solo si $\vec{u} \neq \vec{0}$, y el conjunto vacío $\emptyset$ es libre por definición.
3. Todo subconjunto de un conjunto libre sigue siendo libre. Todo superconjunto de un conjunto ligado sigue siendo ligado.
4. En $\mathbb{K}^n$, coloca $\vec{v}_1, \dots, \vec{v}_m$ como columnas de una matriz $A$ ($n \times m$). Así, $\sum_{j=1}^m a_j \vec{v}_j = \vec{0}$ equivale al sistema homogéneo $A\vec{a} = \vec{0}$ (con vector columna de coeficientes $\vec{a}$). Por [[rango-y-teorema-de-rouche-frobenius]], **los vectores son libres si y solo si el rango (número de pivotes tras escalonar) iguala a $m$**: $\operatorname{rn}(A) = m$. En particular, **más de $n$ vectores en $\mathbb{K}^n$ son siempre ligados**, pues $\operatorname{rn}(A) \le n < m$.
5. En polinomios y matrices basta comparar coeficiente a coeficiente. Así, $\{1, x, x^2\}$ es libre en $\mathbb{R}_2[x]$ (polinomios reales de grado $\le 2$), pues solo se anula cuando todo coeficiente vale cero. En funciones continuas $C([-\pi, \pi], \mathbb{R})$, $\{1, \sin^2 x, \cos^2 x\}$ es ligado porque $1 - \sin^2 x - \cos^2 x = 0$ para todo $x$.

### 3. Bases, invarianza de la dimensión y teorema de Grassmann

Un conjunto $B = \{\vec{e}_1, \dots, \vec{e}_n\} \subset V$ es una **base** de $V$ si cumple dos requisitos: **es linealmente independiente** y **es sistema generador de $V$**. Esto equivale a que **todo $\vec{v} \in V$ se expresa de manera única como combinación lineal de $B$**. La cobertura garantiza existencia; la independencia garantiza unicidad (restar dos recetas distintas daría una combinación no trivial igual a $\vec{0}$).

Decimos que $V$ tiene **dimensión finita** si admite una base con un número finito de vectores. Si $V$ tiene una base de $n$ vectores, cualquier conjunto de $n + 1$ vectores produce un sistema homogéneo de $n$ ecuaciones con $n + 1$ incógnitas. Ese sistema siempre tiene solución no nula. De ahí se deduce el teorema central: **todas las bases de $V$ tienen el mismo número de vectores**. Ese entero invariante se llama **dimensión** de $V$ y se denota $\dim(V)$.

| Espacio vectorial | Base canónica estándar | Dimensión |
| :--- | :--- | :--- |
| $\{\vec{0}\}$ | $\emptyset$ (el vector $\vec{0}$ es ligado) | $0$ |
| $\mathbb{K}^n$ | $\{(1, 0, \dots, 0), \dots, (0, \dots, 0, 1)\}$ | $n$ |
| $\mathbb{K}_n[x]$ | $\{1, x, x^2, \dots, x^n\}$ | $n + 1$ |
| $M_{m \times n}(\mathbb{K})$ | Matrices $E_{ij}$ con un $1$ en $(i,j)$ y ceros fuera | $m \cdot n$ |
| $\mathbb{K}[x]$ | Infinitos monomios $\{1, x, x^2, \dots\}$ | $\infty$ |
| $C([a,b], \mathbb{R})$ | Sin base algebraica finita ni numerable | $\infty$ |

> [!tip] Propiedades operativas de la dimensión y subespacios
> Sea $V$ un $\mathbb{K}$-espacio vectorial de dimensión finita $n = \dim(V)$:
> 1. **Mitad basta cuando conoces $n$:** todo conjunto libre de exactamente $n$ vectores ya es base de $V$, y todo sistema generador de exactamente $n$ vectores también es base de $V$.
> 2. **Extensión y reducción:** todo conjunto libre con $k < n$ vectores puede completarse añadiendo $n - k$ vectores hasta formar una base. Todo sistema generador finito contiene algún subconjunto de $n$ vectores que es base.
> 3. **Subespacios:** si $W \subseteq V$ es un subespacio, entonces $\dim(W) \le \dim(V)$. Además, $\dim(W) = \dim(V)$ si y solo si $W = V$. Si una familia finita $S$ tiene $m$ vectores, vale $\dim(\operatorname{lin}(S)) \le m$ (igualdad solo si $S$ es libre).
> 4. **Soluciones de un sistema homogéneo:** si $A \in M_{m \times n}(\mathbb{K})$, el subespacio de soluciones $\{\vec{x} \in \mathbb{K}^n \mid A\vec{x} = \vec{0}\}$ tiene dimensión $n - \operatorname{rn}(A)$ (tantos vectores base como variables libres).

Al combinar dos subespacios $U, W \subseteq V$ mediante intersección ($U \cap W$) y suma ($U + W$), sus dimensiones obedecen una regla de conteo exacta. Funciona como el principio de inclusión-exclusión: sumas ambos tamaños y restas la parte común para no contarla dos veces.

> [!important] Fórmula de Grassmann y dimensión de sumas directas
> Para subespacios $U, W \subseteq V$ de dimensión finita, la dimensión de su suma resta la de su intersección. En una **suma directa** $V = U \oplus W$ ($V = U + W$ con $U \cap W = \{\vec{0}\}$ y descomposición única), vale $\dim(U \oplus W) = \dim(U) + \dim(W)$. Además, si $V = \bigoplus_{i=1}^m U_i$ y cada $B_i$ es base de $U_i$, su unión $\bigcup_{i=1}^m B_i$ es una base de $V$.

$$
\dim(U + W) = \dim(U) + \dim(W) - \dim(U \cap W)
$$

```mermaid
flowchart LR
    S["Conjunto S = {v₁, ..., vₘ} en espacio V (dim n)"] --> T{"¿S es libre?"}
    T -- "No (hay redundancia)" --> RED["Eliminar vectores dependientes<br/>hasta quedar con k ≤ n libres"]
    T -- "Sí" --> C{"¿S genera todo V?<br/>(o ¿k = n?)"}
    C -- "No (k < n)" --> EXT["Completar con n - k vectores<br/>independientes"]
    C -- "Sí (k = n)" --> BAS["Base de V: representación única<br/>de todo vector"]
    RED --> C
    EXT --> BAS

    classDef q fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef ok fill:#064e3b,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    class S,T,C,RED,EXT q;
    class BAS ok;
```

**Ejemplo resuelto (independencia en $\mathbb{R}_2[x]$ y fórmula de Grassmann en $\mathbb{R}^3$):**
1. **Independencia de polinomios:** comprobamos si $p_1 = x + 1$, $p_2 = 2x$ y $p_3 = x^2 - 2$ son base de $\mathbb{R}_2[x]$ ($\dim = 3$). Igualamos $a_1(x + 1) + a_2(2x) + a_3(x^2 - 2) = 0$ (polinomio nulo) agrupando potencias de $x$: $(a_1 - 2a_3) + (a_1 + 2a_2)x + a_3 x^2 = 0$. El sistema homogéneo da $a_3 = 0$, luego $a_1 = 2a_3 = 0$, luego $a_2 = -a_1/2 = 0$. Solución única trivial: son $3$ vectores libres en un espacio de dimensión $3$, luego forman **base** de $\mathbb{R}_2[x]$.
2. **Fórmula de Grassmann:** en $\mathbb{R}^3$, toma los planos $U = \{(x, y, z) \mid z = 0\}$ ($\dim U = 2$, base $\{(1,0,0), (0,1,0)\}$). Toma también $W = \{(x, y, z) \mid y = 0\}$ ($\dim W = 2$, base $\{(1,0,0), (0,0,1)\}$). Su intersección es el eje $x$, $U \cap W = \{(x, 0, 0) \mid x \in \mathbb{R}\}$ ($\dim(U \cap W) = 1$). Por Grassmann, $\dim(U + W) = 2 + 2 - 1 = 3 = \dim(\mathbb{R}^3)$, luego $U + W = \mathbb{R}^3$ (sin ser suma directa).

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con independencia, bases y Grassmann
> - **Confundir «ninguno es múltiplo de otro» con independencia lineal:** que ningún par de vectores sea proporcional no basta para $3$ o más vectores. Por ejemplo, $\{(1,0), (0,1), (1,1)\}$ en $\mathbb{R}^2$ no tiene pares proporcionales, pero $(1,1) = (1,0) + (0,1)$ los vuelve ligados.
> - **Confundir identidad de funciones con ecuación algebraica:** en $\{1, x, x^2\} \subset C([-1, 1], \mathbb{R})$, $a_0 + a_1 x + a_2 x^2 = 0$ exige que la función se anule en todo $[-1, 1]$. No basta que valga cero en uno o dos puntos aislados.
> - **Creer que la unión de bases de $U$ y $W$ es siempre base de $U + W$:** solo ocurre cuando la suma es directa ($U \cap W = \{\vec{0}\}$). Si la intersección es no nula, esa unión genera $U + W$, pero contiene vectores repetidos o dependientes.
> - **Olvidar que $\dim(\mathbb{K}_n[x]) = n + 1$:** un polinomio de grado a lo sumo $n$ lleva $n + 1$ coeficientes ($a_0, a_1, \dots, a_n$) porque el término independiente $x^0 = 1$ también cuenta.

En espacios de dimensión infinita (como señales continuas $C([-\pi, \pi], \mathbb{R})$) existen dos nociones de base según la suma admitida. En álgebra pura solo se aceptan sumas **finitas** (*base de Hamel*). En análisis de señales se permiten sumas **infinitas convergentes** de ondas perpendiculares entre sí (series de Fourier o *bases ortogonales*).

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** usa Gauss y Rouché-Frobenius para medir independencia lineal y dimensión mediante el rango de la matriz formada con las coordenadas de cada vector.
- **Códigos Correctores ([[rango-y-teorema-de-rouche-frobenius]]):** un código binario $(n, k)$ de $n$ bits es un subespacio de $\mathbb{Z}_2^n$ de dimensión $k$. Las $k$ filas independientes de su tabla codificadora (matriz generadora) forman una base y producen $2^k$ palabras válidas.
- **Señales y Sistemas:** familias infinitas como $\{1, \cos(nx), \sin(nx)\}_{n \ge 1}$ o $\{e^{j n x}\}_{n \in \mathbb{Z}}$ (con $j$ unidad imaginaria) son libres en $C([-\pi, \pi], \mathbb{C})$. Así descomponen señales periódicas en frecuencias múltiplo (armónicos) sin interferencia.

## Conceptos Relacionados

- [[espacios-y-subespacios-vectoriales]] — Define los axiomas del espacio vectorial, la caracterización de subespacios, la intersección y la suma directa cuya dimensión mide Grassmann.
- [[rango-y-teorema-de-rouche-frobenius]] — Proporciona el criterio de rango y sistemas homogéneos con los que se comprueba la independencia lineal y se calcula la dimensión del subespacio solución ($n - \operatorname{rn}(A)$).
- [[coordenadas-espacio-fila-y-cambio-de-base]] — Asigna coordenadas únicas mediante una base ordenada, extrae bases con el algoritmo del espacio fila y transforma coordenadas entre bases distintas.
- [[matrices-especiales-y-determinantes]] — Aporta el criterio rápido $\det(M) \neq 0$ para comprobar al instante si $n$ vectores de un espacio de dimensión $n$ forman base.
- [[aplicaciones-lineales-nucleo-e-imagen]] — Usa la ampliación de bases para demostrar el teorema de las dimensiones y fija una aplicación lineal determinando su efecto sobre una base.
- [[codigos-lineales-detectores-y-correctores]] — Emplea $k$ filas independientes como base generadora del código y mide la distancia mínima con la menor dependencia entre columnas de paridad.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Demuestra la independencia automática de todo conjunto ortogonal no nulo y fabrica bases ortonormales conservando la envolvente lineal.
- [[map-algebra]] — Sitúa esta nota en el corazón del cuarto bloque de Álgebra como puente entre los axiomas vectoriales y el cálculo operativo por coordenadas.

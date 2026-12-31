---
area: matematicas
subarea: algebra-lineal-y-matricial
secondary_areas: []
sources: [algebra]
status: seed
aliases:
  - código lineal
  - códigos lineales
  - código detector y corrector de errores
  - matriz generadora
  - matriz de control de paridad
  - síndrome
  - distancia de Hamming
  - peso de Hamming
  - código de Hamming
prerequisites:
  - "[[aplicaciones-lineales-nucleo-e-imagen]]"
  - "[[espacios-y-subespacios-vectoriales]]"
  - "[[grupos-anillos-y-cuerpos]]"
updated: 2026-12-21
---

# Códigos Lineales Detectores y Correctores de Errores

Los canales físicos (radio, fibra óptica o memoria electrónica) sufren ruido que voltea bits de $0$ a $1$ o viceversa al transmitir. Para evitar mensajes corrompidos, unimos la aritmética binaria de [[grupos-anillos-y-cuerpos]] con los subespacios de [[espacios-y-subespacios-vectoriales]] y las aplicaciones lineales de [[aplicaciones-lineales-nucleo-e-imagen]]. Un **código lineal** selecciona palabras válidas bien espaciadas mediante una **matriz generadora** (tabla que fabrica palabras válidas). Al llegar el mensaje, multiplica por una **matriz de control de paridad** para obtener un **síndrome** (vector resultado que delata fallos).

## Intuición e Invariante

Un código lineal añade bits extra calculados con sumas binarias para encerrar todos los mensajes válidos dentro de un subespacio bien espaciado. Al recibir un mensaje alterado por ruido, multiplicar por una matriz de comprobación produce un síndrome que delata fallos e identifica qué bits cambiaron.

Recuerda de [[grupos-anillos-y-cuerpos]] que $\mathbb{Z}_2 = \{0, 1\}$ suma sin llevadas como una puerta XOR (OR exclusiva: $1$ si difieren, $0$ si coinciden). Así $1 + 1 = 0$ y cada bit coincide con su opuesto ($-1 = +1$). Recuerda también de [[aplicaciones-lineales-nucleo-e-imagen]] que toda aplicación lineal proyecta entradas en su **imagen** y envía a cero su **núcleo**.

Imagina repetir cada bit tres veces: el $0$ se envía como $000$ y el $1$ como $111$. Entre las $8$ combinaciones de $3$ bits, solo $000$ y $111$ son válidas. Forman un subespacio de dimensión $1$ cuyas palabras difieren en $3$ posiciones. Si un fallo voltea un bit de $000$ y el receptor lee $010$, esa palabra queda fuera del código y permite **detectar** el error. Además, $010$ dista $1$ bit de $000$ y $2$ de $111$, así que podemos **corregir** por mayoría recuperando $000$. Repetir todo tres veces desperdicia dos tercios del canal. Por eso el álgebra lineal añade menos bits extra mediante ecuaciones de paridad (reglas donde ciertos bits suman cero).

El invariante central es que **la separación mínima entre dos palabras válidas coincide con el menor número de unos de una palabra válida no nula**. Esto ocurre porque restar (o sumar en binario) dos palabras del subespacio produce otra palabra del subespacio. Además, el código completo coincide simultáneamente con las palabras fabricadas al codificar y con las que anulan todas las comprobaciones de paridad.

## Formalismo Canónico

Formalizamos primero un código lineal binario $(n, k)$ como subespacio e imagen de una matriz generadora $G$. Después introducimos la matriz de control $H$ para caracterizar el código como su núcleo ($\ker H$) y calcular el síndrome ante errores. Cerramos con la distancia de Hamming y un ejemplo completo del código de Hamming $(7, 4)$.

### 1. Subespacio código $(n, k)$ y matriz generadora $G$

> [!note] Definición de código lineal binario y matriz generadora
> Llamamos $\mathbb{Z}_2^n$ al espacio de todas las listas binarias de $n$ bits. Un **código lineal binario** $C$ de parámetros $(n, k)$ es un subespacio vectorial de $\mathbb{Z}_2^n$ de dimensión $k$ ($1 \le k \le n$). Contiene $|C| = 2^k$ palabras válidas de $n$ bits: $k$ son de información y $n - k$ de redundancia (tasa útil $R = k/n$).
>
> Tomando una base de $C$ como las $k$ filas independientes de una matriz binaria $G \in M_{k \times n}(\mathbb{Z}_2)$ (con rango $k$), llamamos a $G$ **matriz generadora**. La codificación aplica la función lineal inyectiva $\vec{u} \mapsto \vec{u} G$, que convierte cada bloque mensaje $\vec{u} \in \mathbb{Z}_2^k$ (escrito en fila) en la palabra código $\vec{c} \in C$.

Así, $C$ es exactamente el espacio fila de $G$ (todas las combinaciones lineales de sus filas). Cuando colocamos la matriz identidad al principio de $G$, obtenemos la **forma sistemática**:

$$
G = [I_k \mid P] \in M_{k \times n}(\mathbb{Z}_2), \qquad \vec{c} = \vec{u} G = (\vec{u} \mid \vec{u} P)
$$

Aquí $I_k$ es la identidad $k \times k$ y $P$ es una matriz $k \times (n - k)$ que calcula los $n - k$ bits de paridad sumando bits del mensaje. En forma sistemática, los primeros $k$ bits de $\vec{c}$ copian intacto el mensaje $\vec{u}$.

### 2. Matriz de control de paridad $H$ y síndrome

Todo subespacio de $\mathbb{Z}_2^n$ de dimensión $k$ puede definirse también por $n - k$ ecuaciones lineales homogéneas independientes (como vimos en [[rango-y-teorema-de-rouche-frobenius]]). Sus coeficientes por filas forman la **matriz de control de paridad** $H \in M_{(n - k) \times n}(\mathbb{Z}_2)$ de rango $n - k$. Su núcleo ($\ker H$) coincide con $C$ (donde $^T$ traspone una fila a columna):

$$
\vec{c} \in C \quad \Longleftrightarrow \quad H \vec{c}^T = \vec{0} \quad \Longleftrightarrow \quad \vec{c}^T \in \ker H
$$

Para que toda fila de $G$ pertenezca a $\ker H$, ambas matrices cumplen $H G^T = O$, donde $O$ es la matriz nula de tamaño $(n - k) \times k$. Si $G = [I_k \mid P]$ es sistemática, sirve directamente $H = [P^T \mid I_{n - k}]$, pues en $\mathbb{Z}_2$ se cancelan los términos repetidos ($P^T I_k + I_{n-k} P^T = P^T + P^T = O$).

Supongamos que el canal añade un **vector de error** $\vec{e} \in \mathbb{Z}_2^n$ (con $1$ en los bits invertidos y $0$ en los intactos), recibiendo $\vec{r} = \vec{c} + \vec{e}$. Al multiplicar $\vec{r}^T$ por $H$ obtenemos el **síndrome** $\vec{s} \in \mathbb{Z}_2^{n - k}$, que guía la decisión para estimar el error $\hat{\vec{e}}$ y la palabra corregida $\hat{\vec{c}}$:

$$
\vec{s} = H \vec{r}^T = H(\vec{c}^T + \vec{e}^T) = H\vec{c}^T + H\vec{e}^T = \vec{0} + H\vec{e}^T = H\vec{e}^T
$$

**Pies en la tierra:** el síndrome borra el mensaje $\vec{c}$ y depende **únicamente del patrón de error $\vec{e}$**. Si falla un único bit en la posición $j$ ($\vec{e}$ vale $1$ solo en $j$), $\vec{s} = H\vec{e}^T$ copia la **columna $j$-ésima de $H$**.

```mermaid
flowchart LR
    U["Mensaje u ∈ ℤ₂ᵏ"] -- "Codificador lineal<br/>c = u G" --> C["Palabra válida c ∈ C<br/>(Espacio fila de G = Ker H)"]
    C -- "Canal con ruido<br/>r = c + e" --> R["Palabra recibida r ∈ ℤ₂ⁿ"]
    R -- "Control de paridad<br/>s = H rᵀ = H eᵀ" --> S{"¿Síndrome s = 0?"}
    S -- "Sí (sin fallo detectado)" --> OK["Aceptar ĉ = r"]
    S -- "No (error detectado)" --> DEC["Buscar patrón de error mínimo ê<br/>con H êᵀ = s y corregir ĉ = r + ê"]

    classDef data fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef ok fill:#064e3b,stroke:#34d399,color:#e2e8f0,stroke-width:1.5px;
    classDef warn fill:#78350f,stroke:#f59e0b,color:#e2e8f0,stroke-width:1.5px;
    class U,C,R data;
    class S warn;
    class OK,DEC ok;
```

### 3. Distancia de Hamming y capacidad detectora/correctora

> [!important] Peso, distancia mínima y capacidad de corrección
> - **Distancia de Hamming $d(\vec{x}, \vec{y})$:** número de posiciones en que difieren dos palabras de $\mathbb{Z}_2^n$. El **peso de Hamming** $w(\vec{x}) = d(\vec{x}, \vec{0})$ cuenta cuántos unos contiene $\vec{x}$.
> - **Distancia mínima $d_{\min}$:** menor distancia entre dos palabras válidas distintas. En todo código lineal iguala el peso mínimo no nulo: $d_{\min} = \min_{\vec{c} \in C \setminus \{\vec{0}\}} w(\vec{c})$, ya que $d(\vec{c}_1, \vec{c}_2) = w(\vec{c}_1 - \vec{c}_2)$ y $\vec{c}_1 - \vec{c}_2 \in C$.
> - **Criterio por columnas de $H$:** como $H\vec{c}^T = \vec{0}$ suma las columnas de $H$ donde $\vec{c}$ vale $1$, $d_{\min}$ iguala al **menor número de columnas linealmente dependientes de $H$**.
> - **Capacidad detectora y correctora:** el código **detecta** hasta $t_d = d_{\min} - 1$ errores y **corrige** hasta $t_c = \lfloor (d_{\min} - 1)/2 \rfloor$ errores (donde $\lfloor \cdot \rfloor$ redondea hacia abajo al entero inferior). Así cada bola de radio $t_c$ (conjunto de palabras que distan a lo sumo $t_c$ bits de una palabra válida) es disjunta. Contando las $\binom{n}{i}$ formas de elegir $i$ fallos entre $n$ bits, resulta la **cota de Hamming**: $2^k \sum_{i=0}^{t_c} \binom{n}{i} \le 2^n$.

**Ejemplo resuelto (código de Hamming $(7, 4)$):** tomamos $k = 4$ bits de datos y $n - k = 3$ bits de paridad ($n = 7$). Construimos $H = [P^T \mid I_3]$ colocando en las columnas de $P^T$ todas las tuplas binarias de peso $\ge 2$ en $\mathbb{Z}_2^3$:

$$
G = \left(\begin{array}{cccc|ccc}
1 & 0 & 0 & 0 & 1 & 1 & 0 \\
0 & 1 & 0 & 0 & 1 & 0 & 1 \\
0 & 0 & 1 & 0 & 0 & 1 & 1 \\
0 & 0 & 0 & 1 & 1 & 1 & 1
\end{array}\right), \qquad
H = \left(\begin{array}{cccc|ccc}
1 & 1 & 0 & 1 & 1 & 0 & 0 \\
1 & 0 & 1 & 1 & 0 & 1 & 0 \\
0 & 1 & 1 & 1 & 0 & 0 & 1
\end{array}\right)
$$

Las $7$ columnas de $H$ son todas las tuplas no nulas distintas de $\mathbb{Z}_2^3$. Ninguna es nula ($d_{\min} > 1$) ni hay dos iguales ($d_{\min} > 2$), pero las columnas $1$, $2$ y $3$ suman $(1,1,0)^T + (1,0,1)^T + (0,1,1)^T = (0,0,0)^T$. Por tanto $d_{\min} = 3$: detecta hasta $2$ errores o corrige $1$ error. Además, $2^4(1 + 7) = 128 = 2^7$, por lo que las bolas llenan $\mathbb{Z}_2^7$ sin huecos ni solapes (código **perfecto**).

1. **Codificación:** para $\vec{u} = (1, 0, 1, 1)$, sumamos tomando restos módulo $2$ ($\bmod 2$) las filas $1, 3, 4$ de $G$: $\vec{c} = \vec{u}G = (1, 0, 1, 1, 0, 1, 0)$.
2. **Transmisión con error:** si el canal invierte el segundo bit, $\vec{e} = (0, 1, 0, 0, 0, 0, 0)$ y llega $\vec{r} = (1, 1, 1, 1, 0, 1, 0)$.
3. **Síndrome y corrección:** calculamos $\vec{s} = H\vec{r}^T \bmod 2 = (1, 0, 1)^T$, que coincide con la **columna 2 de $H$**. Sumamos $(0, 1, 0, 0, 0, 0, 0)$ a $\vec{r}$ para obtener la palabra corregida $\hat{\vec{c}} = (1, 0, 1, 1, 0, 1, 0)$. Sus $4$ primeros bits devuelven $\vec{u} = (1, 0, 1, 1)$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes con códigos lineales
> - **Poner signos negativos al construir $H$ desde $G$:** en aritmética real la ortogonalidad de $[I_k \mid P]$ pediría $[-P^T \mid I_{n-k}]$. En $\mathbb{Z}_2$ vale $-1 = +1$, por lo que $H = [P^T \mid I_{n-k}]$ funciona sin signos menos.
> - **Creer que $\vec{s} = \vec{0}$ garantiza ausencia de errores:** si el ruido transforma la palabra enviada justo en otra palabra válida ($\vec{e} \in C \setminus \{\vec{0}\}$), entonces $H\vec{e}^T = \vec{0}$ y el error pasa desapercibido. Ocurre cuando aparecen $\ge d_{\min}$ fallos alineados con una palabra del código.
> - **Combinar simultáneamente las cotas máximas de detección y corrección:** un código con $d_{\min} = 3$ corrige $1$ error **o** detecta $2$, no ambos a la vez. Si intenta corregir siempre que $\vec{s} \neq \vec{0}$, un error doble imitará el síndrome de un fallo simple. Al «corregirlo», el receptor añadirá un tercer error.
> - **Confundir filas y columnas entre $G$ y $H$:** por convenio, los mensajes $\vec{u}$ multiplican por la izquierda a $G$ ($\vec{u}G$ en fila). En cambio, la paridad multiplica columnas por la derecha de $H$ ($H\vec{r}^T$).

Aumentar la capacidad correctora exige incrementar $d_{\min}$ añadiendo bits de paridad, lo que reduce la tasa útil $R = k/n$ y consume más ancho de banda. El diseño del código equilibra esa pérdida de velocidad frente a la probabilidad de error del canal físico.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** presenta los códigos lineales en el tema de aplicaciones lineales sobre $\mathbb{Z}_2^n$. Unifica la codificación como imagen ($\vec{u} \mapsto \vec{u}G$) y la verificación como núcleo ($\ker H$).
- **Teoría de la Información:** amplía esta base con decodificación óptima usando líderes de clase lateral (el error de menor peso para cada síndrome). También introduce códigos cíclicos descritos con polinomios binarios $\mathbb{Z}_2[x]$ y la capacidad límite del canal.
- **Redes y Arquitectura de Computadores:** la memoria con corrección ECC (*Error-Correcting Code*) y el código CRC (redundancia cíclica) ejecutan estas ecuaciones en $\mathbb{Z}_2$ mediante puertas XOR.

## Conceptos Relacionados

- [[grupos-anillos-y-cuerpos]] — Define el cuerpo finito $\mathbb{Z}_2 = \{0, 1\}$ cuya suma módulo $2$ (XOR) permite simplificar $H = [P^T \mid I_{n-k}]$ y cancelar pares de bits iguales.
- [[espacios-y-subespacios-vectoriales]] — Establece que todo código lineal $(n, k)$ es un subespacio de $\mathbb{Z}_2^n$ cerrado bajo suma binaria, igualando distancia y peso mínimos.
- [[independencia-lineal-bases-y-dimension]] — Fundamenta que $k$ filas independientes de $G$ forman una base de $2^k$ palabras y conecta $d_{\min}$ con el menor grupo de columnas dependientes de $H$.
- [[rango-y-teorema-de-rouche-frobenius]] — Explica que el núcleo $H\vec{c}^T = \vec{0}$ es un sistema homogéneo sobre $\mathbb{Z}_2$ con exactamente $2^{n - \operatorname{rn}(H)} = 2^k$ soluciones.
- [[aplicaciones-lineales-nucleo-e-imagen]] — Proporciona el marco teórico de imagen (codificación $\vec{u} \mapsto \vec{u}G$) y núcleo ($\ker H$ como subespacio de palabras válidas) junto al teorema de las dimensiones.
- [[map-algebra]] — Completa el quinto bloque del mapa de Álgebra conectando la teoría lineal abstracta con su aplicación directa en telecomunicación.

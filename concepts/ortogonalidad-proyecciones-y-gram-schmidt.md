---
area: matematicas
subarea: geometria-euclidea-y-espectral
secondary_areas:
  - senales-y-sistemas
  - fisica
sources: [algebra]
status: seed
aliases:
  - ortogonalidad
  - complemento ortogonal
  - proyección ortogonal
  - proyector ortogonal
  - mejor aproximación
  - conjunto ortogonal
  - conjunto ortonormal
  - base ortonormal
  - método de Gram-Schmidt
  - desigualdad de Bessel
  - identidad de Parseval
  - cambio de base ortonormal
prerequisites:
  - "[[producto-interno-norma-y-cauchy-schwarz]]"
  - "[[independencia-lineal-bases-y-dimension]]"
  - "[[espacios-y-subespacios-vectoriales]]"
updated: 2026-12-21
---

# Ortogonalidad, Proyecciones y Gram-Schmidt

El [[producto-interno-norma-y-cauchy-schwarz]] permite medir longitudes y ángulos, pero usar bases torcidas arrastra una tabla de productos entre ejes (matriz métrica) llena de términos cruzados. Si además queremos aproximar un vector o una señal dentro de un subespacio más pequeño, necesitamos encontrar su punto más cercano sin buscar a ciegas. Exigir que dos vectores tengan producto interno nulo (**ortogonalidad**) divide cualquier espacio en un subespacio y su **complemento ortogonal**. Sobre esa partición construimos la **proyección ortogonal** (la mejor aproximación posible) y el **proceso de Gram-Schmidt** para fabricar bases limpias. Así obtenemos la identidad de Parseval (conservación de la longitud total) y simplificamos cambios entre bases ortonormales (ejes perpendiculares de longitud uno). Estas herramientas sustentan las frecuencias de [[autofunciones-sli-y-series-de-fourier]] y abren paso a [[autovalores-autovectores-y-diagonalizacion]].

## Intuición e Invariante

Dos vectores son ortogonales cuando su producto interno vale cero, lo que equivale a formar un ángulo recto en el espacio real. Proyectar ortogonalmente un vector sobre un subespacio equivale a buscar el punto de ese subespacio que está a menor distancia suya. El proceso de Gram-Schmidt toma cualquier base inclinada y le resta sucesivamente sus sombras proyectadas para enderezarla en ejes perpendiculares de longitud uno.

Recuerda de [[producto-interno-norma-y-cauchy-schwarz]] que el producto interno $\langle \vec{u}, \vec{v} \rangle$ mide cuánto coinciden dos vectores, y que la norma $\|\vec{u}\| = \sqrt{\langle \vec{u}, \vec{u} \rangle}$ mide su longitud. Recuerda también de [[espacios-y-subespacios-vectoriales]] que una suma directa parte un espacio en piezas con descomposición única. En [[independencia-lineal-bases-y-dimension]] vimos que toda base tiene tantos vectores independientes como la dimensión del espacio.

Piensa en un foco de luz situado justo encima de un suelo plano horizontal apuntando perpendicularmente hacia abajo. Una varilla inclinada proyecta su sombra sobre el suelo justo en vertical. Para ir desde la punta de la varilla hasta el suelo con la menor distancia posible, baja en perpendicular, nunca en diagonal. Si además colocas tres reglas en ángulos rectos exactos y de longitud un metro, todo resulta más simple. Medir cualquier objeto se reduce a leer sus tres sombras por separado.

El invariante central es que **en toda base ortogonal cada coordenada depende únicamente de su propio eje**, sin acoplarse con los demás. Por eso añadir o quitar ejes perpendiculares nunca altera las coordenadas ya calculadas, y el error de aproximación queda siempre perpendicular al subespacio elegido.

![[assets/ortogonalidad-proyecciones-y-gram-schmidt-proyeccion.svg]]

## Formalismo Canónico

Formalizamos primero la ortogonalidad y el teorema del complemento ortogonal que parte el espacio en suma directa. Después deducimos la proyección sobre vectores y subespacios junto con las cotas de Bessel y Parseval. Cerramos con el algoritmo de Gram-Schmidt y la simplificación de los cambios de base ortonormales.

### 1. Ortogonalidad y complemento ortogonal

Dos vectores $\vec{u}, \vec{v}$ de un espacio con producto interno $V$ (euclídeo real o hermítico complejo) son **ortogonales** ($\vec{u} \perp \vec{v}$) si y solo si $\langle \vec{u}, \vec{v} \rangle = 0$. El vector nulo $\vec{0}$ es ortogonal a todo vector, y es el único vector ortogonal a sí mismo ($\langle \vec{u}, \vec{u} \rangle = 0 \iff \vec{u} = \vec{0}$).

> [!note] Complemento ortogonal y descomposición en suma directa
> Sea $S \subseteq V$ un conjunto cualquiera de vectores. Su **complemento ortogonal** (o suplemento ortogonal) reúne todos los vectores perpendiculares a todo elemento de $S$:
> - $S^\perp = \{ \vec{v} \in V \mid \langle \vec{u}, \vec{v} \rangle = 0,\; \forall \vec{u} \in S \}$.
> - Aunque $S$ no sea un subespacio, $S^\perp$ es **siempre un subespacio vectorial** de $V$. Si $W$ es un subespacio de base $\{\vec{w}_1, \dots, \vec{w}_p\}$, basta exigir $\langle \vec{w}_i, \vec{v} \rangle = 0$ para cada $i = 1, \dots, p$ (un sistema lineal homogéneo).
> - **Teorema de descomposición ortogonal:** si $\dim(V) = n$ es finita y $W \subseteq V$ es un subespacio, entonces $V$ se parte en suma directa ortogonal:

$$
V = W \oplus W^\perp, \qquad W \cap W^\perp = \{\vec{0}\}, \qquad \dim(W) + \dim(W^\perp) = \dim(V), \qquad (W^\perp)^\perp = W
$$

En dimensión finita, exigir ortogonalidad ante una base de $W$ (tamaño $p$) da un sistema homogéneo de $p$ ecuaciones con $n$ incógnitas. Su núcleo (conjunto de soluciones del sistema homogéneo) tiene dimensión $n - p$. Además, todo vector en $W \cap W^\perp$ cumple $\langle \vec{v}, \vec{v} \rangle = 0$, luego $\vec{v} = \vec{0}$. En dimensión infinita, como las funciones continuas, $W^\perp$ sigue siendo subespacio pero solo vale $W \subseteq (W^\perp)^\perp$.

### 2. Proyecciones ortogonales y mejor aproximación

Gracias a $V = W \oplus W^\perp$, todo vector $\vec{v} \in V$ admite una única descomposición $\vec{v} = \vec{v}_\parallel + \vec{v}_\perp$ con $\vec{v}_\parallel \in W$ y $\vec{v}_\perp \in W^\perp$. Llamamos a $\vec{v}_\parallel = \operatorname{proy}_W(\vec{v})$ la **proyección ortogonal** de $\vec{v}$ sobre $W$.

Cuando $W = \operatorname{lin}\{\vec{u}\}$ es la recta generada por un vector no nulo $\vec{u}$, escribimos $\vec{v}_\parallel = a\vec{u}$ y exigimos $\langle \vec{u}, \vec{v} - a\vec{u} \rangle = 0$. Despejamos $a = \frac{\langle \vec{u}, \vec{v} \rangle}{\|\vec{u}\|^2}$, llamado **componente** de $\vec{v}$ sobre $\vec{u}$. Así obtenemos la fórmula general y la forma matricial en $\mathbb{R}^n$ o $\mathbb{C}^n$ (donde $^T$ traspone y $^+$ traspone y conjuga):

$$
\vec{v}_\parallel = \frac{\langle \vec{u}, \vec{v} \rangle}{\|\vec{u}\|^2}\,\vec{u}, \qquad \vec{v}_\perp = \vec{v} - \vec{v}_\parallel, \qquad P_{\vec{u}} = \frac{\vec{u}\vec{u}^+}{\|\vec{u}\|^2} \;\; (\text{en }\mathbb{R}^n\text{, } \frac{\vec{u}\vec{u}^T}{\|\vec{u}\|^2})
$$

La matriz $P_{\vec{u}}$ es el **proyector ortogonal** sobre la recta de $\vec{u}$, y $(I - P_{\vec{u}})$ proyecta sobre $\{\vec{u}\}^\perp$ (donde $I$ es la matriz identidad). La aplicación $p_W: V \to V$ ($\vec{v} \mapsto \vec{v}_\parallel$) es lineal e **idempotente** ($p_W \circ p_W = p_W$: proyectar dos veces no cambia nada). Además cumple $\operatorname{Im}(p_W) = W$ (su imagen, las salidas posibles) y $\ker(p_W) = W^\perp$ (su núcleo, los vectores proyectados a cero). En base ortonormal, su matriz es hermítica o simétrica ($P_W^+ = P_W$).

> [!important] Teorema de la mejor aproximación, Bessel y Parseval
> Sea $W \subseteq V$ un subespacio de dimensión finita y $\vec{v} \in V$. Para cualquier $\vec{w} \in W$, descomponemos el error como $\vec{v} - \vec{w} = (\vec{v} - \vec{v}_\parallel) + (\vec{v}_\parallel - \vec{w})$. Como suma un término en $W^\perp$ y otro en $W$, ambos son ortogonales. Aplicando Pitágoras ($\|\vec{a}+\vec{b}\|^2 = \|\vec{a}\|^2 + \|\vec{b}\|^2$ si $\langle \vec{a}, \vec{b} \rangle = 0$):
> 1. **Mínima distancia:** $\|\vec{v} - \vec{v}_\parallel\| \le \|\vec{v} - \vec{w}\|$ para todo $\vec{w} \in W$, con igualdad solo si $\vec{w} = \vec{v}_\parallel$.
> 2. **Proyección con base ortogonal $\{\vec{e}_1, \dots, \vec{e}_p\}$ de $W$ (o normalizada $\hat{e}_i = \vec{e}_i/\|\vec{e}_i\|$):** la proyección suma independientemente las proyecciones sobre cada eje, acotando la norma (**desigualdad de Bessel**):

$$
\operatorname{proy}_W(\vec{v}) = \sum_{i=1}^p \frac{\langle \vec{e}_i, \vec{v} \rangle}{\|\vec{e}_i\|^2}\,\vec{e}_i = \sum_{i=1}^p \langle \hat{e}_i, \vec{v} \rangle\,\hat{e}_i, \qquad \sum_{i=1}^p \big|\langle \hat{e}_i, \vec{v} \rangle\big|^2 \le \|\vec{v}\|^2
$$

Cuando $W = V$, la base ortonormal $\{\hat{e}_1, \dots, \hat{e}_n\}$ cubre todo el espacio. Así $\operatorname{proy}_W(\vec{v})$ iguala a $\vec{v}$, y Bessel se vuelve la **identidad de Parseval**:

$$
\|\vec{v}\|^2 = \sum_{i=1}^n \big|\langle \hat{e}_i, \vec{v} \rangle\big|^2, \qquad \langle \vec{u}, \vec{v} \rangle = \sum_{i=1}^n \overline{\langle \hat{e}_i, \vec{u} \rangle}\,\langle \hat{e}_i, \vec{v} \rangle
$$

Si la base $\{\vec{w}_1, \dots, \vec{w}_p\}$ de $W$ **no** es ortogonal, $\operatorname{proy}_W(\vec{v}) = \sum_{j=1}^p \alpha_j \vec{w}_j$ se halla imponiendo $\langle \vec{w}_i, \vec{v} - \sum_j \alpha_j \vec{w}_j \rangle = 0$. Eso produce el sistema de ecuaciones normales $G_W \vec{\alpha} = \vec{b}$, donde $G_W$ es la matriz de Gram de $W$ (tabla de productos $g_{ij} = \langle \vec{w}_i, \vec{w}_j \rangle$) y $b_i = \langle \vec{w}_i, \vec{v} \rangle$.

### 3. Conjuntos ortonormales, Gram-Schmidt y cambios de base

Un conjunto $S = \{\vec{e}_1, \dots, \vec{e}_k\}$ es **ortogonal** si $\langle \vec{e}_i, \vec{e}_j \rangle = 0$ para todo $i \neq j$. Se dice **ortonormal** si además cada vector es unitario ($\|\vec{e}_i\| = 1$). Esto se resume con la delta de Kronecker $\delta_{ij}$ ($1$ si $i=j$, $0$ si $i\neq j$): $\langle \vec{e}_i, \vec{e}_j \rangle = \delta_{ij}$. Todo conjunto ortogonal de vectores no nulos es automáticamente **linealmente independiente**. En una base ortonormal $B$, la matriz de Gram es la identidad ($G = I_n$). Por tanto, el producto interno coincide con el producto estándar de las coordenadas: $\langle \vec{u}, \vec{v} \rangle = (\vec{u})_B^+ (\vec{v})_B$, y cada coordenada iguala a $v_i = \langle \hat{e}_i, \vec{v} \rangle$.

> [!tip] Algoritmo de ortogonalización de Gram-Schmidt y cambio de base ortonormal
> Dada cualquier familia de vectores independientes (**familia libre**) $\{\vec{u}_1, \dots, \vec{u}_p\}$ de $W$, fabricamos paso a paso una base ortogonal $\{\vec{e}_1, \dots, \vec{e}_p\}$. En cada paso $k$, ambas familias generan el mismo subespacio o **envolvente lineal** ($\operatorname{lin}\{\vec{e}_1,\dots,\vec{e}_k\} = \operatorname{lin}\{\vec{u}_1,\dots,\vec{u}_k\}$):
> 1. Fija el primer eje: $\vec{e}_1 = \vec{u}_1$.
> 2. A cada vector siguiente $\vec{u}_k$, réstale su proyección sobre el subespacio ya ortogonalizado:
>    - $\vec{e}_k = \vec{u}_k - \sum_{i=1}^{k-1} \frac{\langle \vec{e}_i, \vec{u}_k \rangle}{\|\vec{e}_i\|^2}\,\vec{e}_i$.
> 3. Si deseas una base **ortonormal**, divide al final cada eje por su norma: $\hat{e}_k = \frac{\vec{e}_k}{\|\vec{e}_k\|}$.
>
> Al pasar de una base ortonormal $B$ a otra base ortonormal $B'$, las columnas de la matriz de paso $P$ son vectores ortonormales. Por ello **$P$ es ortogonal en reales ($P^{-1} = P^T$) o unitaria en complejos ($P^{-1} = P^+$)**. Esto evita invertir matrices al cambiar coordenadas: $(\vec{v})_{B'} = P^+ (\vec{v})_B$.

Si la familia inicial $\{\vec{u}_1, \dots, \vec{u}_m\}$ contiene algún vector ligado, el algoritmo da $\vec{e}_k = \vec{0}$ en ese paso. Basta descartar el vector nulo y seguir con el resto. Además, puedes multiplicar un $\vec{e}_k$ intermedio por un entero antes del paso siguiente para evitar fracciones. Solo debes normalizar al final.

**Ejemplo resuelto (Gram-Schmidt y proyección sobre un plano de $\mathbb{R}^3$):** proyectamos $\vec{x} = (x, y, z)^T$ sobre el plano $W = \operatorname{lin}\{\vec{u}_1, \vec{u}_2\}$. Tomamos $\vec{u}_1 = (1, 0, -1)^T$ y $\vec{u}_2 = (1, 1, 0)^T$.

1. **Gram-Schmidt:** fijamos $\vec{e}_1 = \vec{u}_1 = (1, 0, -1)^T$, con $\|\vec{e}_1\|^2 = 2$. Calculamos $\langle \vec{e}_1, \vec{u}_2 \rangle = 1\cdot 1 + 0\cdot 1 + (-1)\cdot 0 = 1$, luego:

$$
\vec{e}_2 = (1, 1, 0)^T - \frac{1}{2}(1, 0, -1)^T = \left(\frac{1}{2}, 1, \frac{1}{2}\right)^T \quad \xrightarrow{\times 2 \text{ para enteros}} \quad \vec{e}_2' = (1, 2, 1)^T
$$

Comprobamos que $\langle \vec{e}_1, \vec{e}_2' \rangle = 1 - 1 = 0$ y $\|\vec{e}_2'\|^2 = 1 + 4 + 1 = 6$.

2. **Proyección ortogonal de $\vec{x}$:** sumamos las proyecciones sobre $\vec{e}_1$ y $\vec{e}_2'$:

$$
\operatorname{proy}_W(\vec{x}) = \frac{x - z}{2}(1, 0, -1)^T + \frac{x + 2y + z}{6}(1, 2, 1)^T = \frac{1}{3}(2x + y - z,\; x + 2y + z,\; -x + y + 2z)^T
$$

Verificamos ambos extremos: $(1, -1, 1)^T$ es perpendicular a $\vec{u}_1$ y $\vec{u}_2$, así que su proyección da $(0, 0, 0)^T$. En cambio, $(2, 1, -1)^T = \vec{u}_1 + \vec{u}_2 \in W$ vuelve intacto.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con proyecciones y Gram-Schmidt
> - **Sumar proyecciones $\sum \frac{\langle \vec{u}_i, \vec{v} \rangle}{\|\vec{u}_i\|^2}\vec{u}_i$ sobre una base NO ortogonal:** esa fórmula falla estrepitosamente si los vectores de la base no son perpendiculares dos a dos. Debes ortogonalizar primero con Gram-Schmidt o resolver el sistema con la matriz de Gram $G_W$.
> - **Olvidar el orden en el producto interno complejo dentro de Gram-Schmidt:** nuestra convención fija $\langle \vec{u}, a\vec{v} \rangle = a\langle \vec{u}, \vec{v} \rangle$. Por eso el numerador al proyectar sobre $\vec{e}_i$ debe ser $\langle \vec{e}_i, \vec{u}_k \rangle$, nunca $\langle \vec{u}_k, \vec{e}_i \rangle$.
> - **Normalizar en mitad de Gram-Schmidt y olvidar actualizar las normas:** si normalizas $\hat{e}_i$ sobre la marcha, su norma ya vale $1$. Si reescalas un $\vec{e}_k$ para quitar fracciones, actualiza su norma en los pasos siguientes y al proyectar.
> - **Decir «matriz ortonormal»:** una matriz cuyas columnas son ortonormales se denomina **matriz ortogonal** (en $\mathbb{R}$) o **matriz unitaria** (en $\mathbb{C}$), nunca «ortonormal».

En punto flotante, el Gram-Schmidt clásico acumula errores de redondeo cuando los vectores iniciales son casi paralelos. Por eso en cálculo numérico se usa **Gram-Schmidt modificado** (recalcula los productos usando el vector ya actualizado tras cada resta). Otra opción estable son las **reflexiones de Householder** (transformaciones espejo que anulan componentes sin perder precisión).

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** deduce el complemento ortogonal mediante sistemas homogéneos y caracteriza el proyector $P_{\vec{u}} = \frac{\vec{u}\vec{u}^T}{\|\vec{u}\|^2}$. Además distingue entre dimensión finita ($V = W \oplus W^\perp$) e infinita (espacios $L^2$ de funciones de energía finita).
- **Señales y Sistemas ([[autofunciones-sli-y-series-de-fourier]]):** las sinusoides armónicas $\{e^{jk\omega_0 t}\}_{k\in\mathbb{Z}}$ ($j$ unidad imaginaria, $\omega_0$ pulsación fundamental) forman un sistema ortogonal en un periodo. Truncar la serie de Fourier en $2N + 1$ armónicos calcula exactamente la proyección ortogonal de mínimo error cuadrático, cumpliendo Bessel y Parseval.
- **Comunicaciones Digitales y Estimación:** un receptor óptimo proyecta la señal recibida con ruido sobre las formas de onda ortonormales de la constelación. Así extrae las coordenadas suficientes sin perder información, aplicando el principio de mínima distancia.

## Conceptos Relacionados

- [[producto-interno-norma-y-cauchy-schwarz]] — Define el producto interno, la matriz de Gram y la norma inducida sobre los que se definen la ortogonalidad y las proyecciones.
- [[espacios-y-subespacios-vectoriales]] — Aporta el concepto de suma directa $V = W \oplus W^\perp$ y la caracterización de subespacios que satisface siempre $S^\perp$.
- [[independencia-lineal-bases-y-dimension]] — Justifica que todo conjunto ortogonal no nulo sea linealmente independiente y que $\dim(W) + \dim(W^\perp) = \dim(V)$.
- [[matrices-especiales-y-determinantes]] — Estudia las matrices ortogonales ($P^{-1} = P^T$) y unitarias ($P^{-1} = P^+$) que rigen los cambios entre bases ortonormales.
- [[autovalores-autovectores-y-diagonalizacion]] — Extiende la ortogonalidad a los ejes propios de matrices simétricas y hermíticas mediante la diagonalización ortogonal.
- [[autofunciones-sli-y-series-de-fourier]] — Aplica la mejor aproximación por proyección ortogonal, la desigualdad de Bessel y la identidad de Parseval a señales periódicas.
- [[teoria-de-errores-y-propagacion-de-incertidumbres]] — Usa la proyección ortogonal de mínima distancia cuadrática para deducir las ecuaciones normales del ajuste lineal por mínimos cuadrados.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Aplica la descomposición ortogonal única para separar la aceleración en sus componentes tangencial y normal sobre trayectorias curvas.
- [[multiplexacion-fdm-tdm-y-cdm]] — Aplica la condición de ortogonalidad ($\langle c_i, c_j \rangle = 0$) para separar varios transmisores que comparten a la vez tiempo y espectro en CDM.
- [[map-algebra]] — Conecta la geometría euclídea y las bases ortonormales con el análisis espectral en el último bloque de Álgebra.

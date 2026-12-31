---
area: matematicas
subarea: geometria-euclidea-y-espectral
secondary_areas:
  - senales-y-sistemas
  - circuitos-y-electronica
sources: [algebra]
status: seed
aliases:
  - autovalor
  - autovector
  - valor propio
  - vector propio
  - eigenvalue
  - eigenvector
  - subespacio propio
  - autoespacio
  - polinomio característico
  - ecuación característica
  - multiplicidad algebraica
  - multiplicidad geométrica
  - matriz diagonalizable
  - matriz defectiva
  - diagonalización ortogonal
  - teorema espectral
prerequisites:
  - "[[matrices-especiales-y-determinantes]]"
  - "[[aplicaciones-lineales-nucleo-e-imagen]]"
  - "[[representacion-matricial-y-cambio-de-base]]"
  - "[[ortogonalidad-proyecciones-y-gram-schmidt]]"
updated: 2026-12-21
---

# Autovalores, Autovectores y Diagonalización

En [[representacion-matricial-y-cambio-de-base]] vimos que cambiar de base transforma la matriz de una aplicación mediante semejanza ($M' = P^{-1}MP$). Sin embargo, falta elegir la base ideal para simplificar esa matriz al máximo. Cuando buscamos ejes donde cada dirección se estire o encoja por separado sin mezclarse, aparecen los **autovalores** y **autovectores** (factores y direcciones invariantes). Calcularlos usa el determinante de [[matrices-especiales-y-determinantes]] (indicador de reversibilidad) y el núcleo de [[aplicaciones-lineales-nucleo-e-imagen]] (vectores enviados a cero). Si reunimos una base de autovectores, la matriz se vuelve diagonal. En matrices simétricas siempre es posible con ejes perpendiculares gracias a [[ortogonalidad-proyecciones-y-gram-schmidt]]. Esto desacopla sistemas dinámicos y fundamenta los circuitos y las [[autofunciones-sli-y-series-de-fourier]].

## Intuición e Invariante

Un autovector es una dirección especial no nula que no gira al aplicar una transformación lineal. La salida apunta en la misma recta, solo estirada, invertida o aplastada por un factor llamado autovalor. Diagonalizar consiste en usar esas direcciones invariantes como ejes de coordenadas para que la transformación actúe multiplicando cada eje por separado.

Recuerda de [[representacion-matricial-y-cambio-de-base]] que un endomorfismo (o un operador) aplica un espacio sobre sí mismo. Al cambiar de base, la matriz pasa de $M$ a $P^{-1}MP$, donde $P$ guarda la nueva base por columnas. Recuerda también de [[matrices-especiales-y-determinantes]] que una matriz cuadrada no es invertible si y solo si su determinante vale cero. Además, en [[aplicaciones-lineales-nucleo-e-imagen]] vimos que el núcleo ($\ker$) agrupa los vectores enviados a $\vec{0}$. Finalmente, [[ortogonalidad-proyecciones-y-gram-schmidt]] aporta Gram-Schmidt para enderezar bases en ejes perpendiculares de longitud uno.

Imagina que estiras una lámina elástica cuadrada sujetándola de dos esquinas opuestas y de las otras dos a la vez. Casi cualquier flecha pintada en la goma cambia tanto de longitud como de orientación al deformarse. Sin embargo, las flechas pintadas justo sobre las dos diagonales de tiro mantienen su recta intacta. Una se estira al triple y la otra conserva su tamaño. Si giras tu regla para medir el dibujo siguiendo esas dos diagonales, el estiramiento acoplado se convierte en dos multiplicaciones independientes.

El invariante central es que **los autovalores y las dimensiones de sus rectas invariantes pertenecen a la transformación real, nunca a la base elegida**. Además, las direcciones propias correspondientes a factores de escala distintos nunca pueden fabricarse unas a partir de otras.

![[assets/autovalores-autovectores-y-diagonalizacion-geometria.svg]]

## Formalismo Canónico

Formalizamos primero los subespacios invariantes, los autovalores y el polinomio característico para hallar autovectores sin sistemas no lineales. Después establecemos el criterio completo de diagonalización mediante multiplicidades y cerramos con la diagonalización ortogonal de matrices simétricas y hermíticas.

### 1. Subespacios invariantes, autovalores y ecuación característica

Sea $f: V \to V$ un endomorfismo (aplicación lineal de un espacio $V$ sobre sí mismo) sobre un cuerpo $\mathbb{K}$ (usualmente $\mathbb{R}$ o $\mathbb{C}$). Un subespacio $W \subseteq V$ es **invariante** respecto de $f$ si $f(W) \subseteq W$ (todo vector de $W$ cae de nuevo dentro de $W$). Por ejemplo, $\{\vec{0}\}$, $V$, el núcleo $\ker(f)$ (vectores anulados) y la imagen $\operatorname{Im}(f)$ (conjunto de salidas) son invariantes. Las rectas invariantes de dimensión uno definen el análisis espectral:

> [!note] Autovectores, autovalores y subespacio propio
> Un vector no nulo $\vec{u} \in V$ ($\vec{u} \neq \vec{0}$) es un **autovector** (o **vector propio**) de $f$ asociado al **autovalor** (o **valor propio**) $\lambda \in \mathbb{K}$ si $f(\vec{u}) = \lambda\vec{u}$. De forma análoga, para una matriz cuadrada $M \in M_{n \times n}(\mathbb{K})$, $\vec{x} \in \mathbb{K}^n \setminus \{\vec{0}\}$ es autovector si $M\vec{x} = \lambda\vec{x}$.
>
> El escalar $\lambda$ sí puede valer cero, pero el vector nulo $\vec{0}$ nunca cuenta como autovector porque cumple $f(\vec{0}) = \lambda\vec{0}$ para todo $\lambda$. Si reunimos el vector nulo con todos los autovectores de un mismo $\lambda$, obtenemos el **subespacio propio** (o **autoespacio**) $S_\lambda$:

$$
f(\vec{u}) = \lambda\vec{u} \quad \Longleftrightarrow \quad (f - \lambda\mathrm{id})(\vec{u}) = \vec{0} \quad \Longleftrightarrow \quad S_\lambda = \ker(f - \lambda\mathrm{id}) = \ker(M - \lambda I_n)
$$

Aquí $\mathrm{id}$ es la aplicación identidad e $I_n$ la matriz identidad. Como $S_\lambda$ es un núcleo, forma siempre un subespacio invariante de dimensión $\ge 1$. Como buscamos $\vec{u} \neq \vec{0}$, el operador $M - \lambda I_n$ no puede ser invertible:

> [!important] Polinomio característico e invariantes bajo semejanza
> Un escalar $\lambda \in \mathbb{K}$ es autovalor de $M \in M_{n \times n}(\mathbb{K})$ **si y solo si** anula la **ecuación característica**, donde $p(\lambda)$ es el **polinomio característico** de grado $n$:
> - Todas las matrices semejantes ($M' = P^{-1}MP$) comparten exactamente el mismo polinomio característico y los mismos autovalores.
> - Si $M$ factoriza completamente sobre $\mathbb{K}$ (siempre ocurre en $\mathbb{C}$), la **traza** ($\operatorname{tr}(M) = \sum m_{ii}$) iguala la suma de autovalores y el **determinante** iguala su producto.
> - Además, $0$ es autovalor $\iff M$ no es invertible ($S_0 = \ker M$). Tanto $M$ como $M^T$ tienen los mismos autovalores (no los mismos autovectores). Si $M$ es invertible, los autovalores de $M^{-1}$ son $1/\lambda$ con idénticos autovectores.

$$
p(\lambda) = \det(M - \lambda I_n) = (-1)^n \lambda^n + a_{n-1}\lambda^{n-1} + \dots + a_1\lambda + a_0, \qquad p(\lambda) = 0
$$

**Independencia lineal de autovectores distintos:** sean $\lambda_1, \dots, \lambda_k$ autovalores distintos dos a dos con autovectores $\vec{u}_1, \dots, \vec{u}_k$. Entonces $\{\vec{u}_1, \dots, \vec{u}_k\}$ es **linealmente independiente**. Se prueba por inducción aplicando $f$ y restando $\lambda_{k+1}$ veces la combinación nula. Por ello la suma de subespacios propios distintos es directa: $S_{\lambda_i} \cap S_{\lambda_j} = \{\vec{0}\}$ si $\lambda_i \neq \lambda_j$.

### 2. Criterio de diagonalización y multiplicidades

Una matriz $M$ (o un endomorfismo $f$) es **diagonalizable** sobre $\mathbb{K}$ si existe una matriz invertible $P$ tal que $D = P^{-1}MP$ es diagonal ($\operatorname{diag}(\lambda_1, \dots, \lambda_n)$). Multiplicando $M P = P D$ por columnas sale el teorema básico. Así, **$M$ es diagonalizable si y solo si existe una base de $\mathbb{K}^n$ formada íntegramente por autovectores**. Las columnas de $P$ son precisamente esos autovectores en el mismo orden en que aparecen sus autovalores en $D$.

Cuando existen $n$ autovalores distintos en $\mathbb{K}$, reunir un autovector de cada uno da automáticamente una base diagonalizante. Si algún autovalor se repite como raíz del polinomio característico, comparamos dos contadores:

> [!tip] Multiplicidades y teorema de diagonalización
> Sea $\lambda_i \in \mathbb{K}$ raíz de $p(\lambda)$. Llamamos **multiplicidad algebraica** $m_a(\lambda_i)$ al exponente de $(\lambda - \lambda_i)$ al factorizar $p(\lambda)$. Llamamos **multiplicidad geométrica** a $m_g(\lambda_i) = \dim(S_{\lambda_i}) = n - \operatorname{rn}(M - \lambda_i I_n)$ (siendo $\operatorname{rn}$ el rango o filas independientes). Siempre vale $1 \le m_g(\lambda_i) \le m_a(\lambda_i) \le n$.
>
> El operador o matriz $M$ es **diagonalizable sobre $\mathbb{K}$** si y solo si se cumplen dos condiciones a la vez:
> 1. **Todas las raíces de $p(\lambda)$ pertenecen al cuerpo $\mathbb{K}$:** $\sum_{i=1}^k m_a(\lambda_i) = n$ (no queda ningún factor irreducible sin raíces, como ocurriría en $\mathbb{R}$ con raíces complejas).
> 2. **Ningún autovalor es defectivo:** $m_g(\lambda_i) = m_a(\lambda_i)$ para todo autovalor $\lambda_i$.
>
> Equivalente geométrico: el espacio completo se descompone en suma directa de sus autoespacios, $\mathbb{K}^n = S_{\lambda_1} \oplus \dots \oplus S_{\lambda_k}$.

```mermaid
flowchart LR
    M["Matriz M (n × n) sobre cuerpo 𝕂"] --> P["Calcular p(λ) = det(M - λI) = 0"]
    P --> R{"¿Tiene n raíces en 𝕂<br/>contando m_a?"}
    R -- "No (faltan raíces en 𝕂)" --> NO["No diagonalizable sobre 𝕂"]
    R -- "Sí" --> S["Para cada λᵢ hallar S_λᵢ = ker(M - λᵢI)<br/>y comprobar m_g(λᵢ) = m_a(λᵢ)"]
    S --> D{"¿m_g = m_a en todos?"}
    D -- "No (algún autovalor defectivo)" --> NO
    D -- "Sí" --> OK["Diagonalizable: P con bases de S_λᵢ<br/>D = P⁻¹ M P, Mᵏ = P Dᵏ P⁻¹"]

    classDef base fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef warn fill:#4c0519,stroke:#fb7185,color:#ffe4e6,stroke-width:1.5px;
    classDef ok fill:#064e3b,stroke:#34d399,color:#d1fae5,stroke-width:1.5px;
    class M,P,R,S,D base;
    class NO warn;
    class OK ok;
```

### 3. Diagonalización ortogonal de matrices simétricas y hermíticas

Las matrices reales simétricas ($A^T = A$) y complejas hermíticas ($A^+ = A$, donde $^+$ traspone y conjuga) poseen propiedades espectrales (de sus autovalores y autovectores) excepcionales:
1. **Autovalores siempre reales:** si $A\vec{u} = \lambda\vec{u}$ ($\vec{u}\neq\vec{0}$), vale $\lambda\langle\vec{u},\vec{u}\rangle = \langle\vec{u},A\vec{u}\rangle = \langle A\vec{u},\vec{u}\rangle = \bar{\lambda}\langle\vec{u},\vec{u}\rangle$. Como $\langle\vec{u},\vec{u}\rangle > 0$, resulta $\lambda = \bar{\lambda} \in \mathbb{R}$.
2. **Autovectores de autovalores distintos son ortogonales:** sean $A\vec{u} = \lambda\vec{u}$ y $A\vec{v} = \mu\vec{v}$ con $\lambda \neq \mu$ bajo $\langle \vec{u}, \vec{v} \rangle = \vec{u}^+ \vec{v}$. Como $\lambda \in \mathbb{R}$, vale $\lambda\langle\vec{u},\vec{v}\rangle = \bar{\lambda}\langle\vec{u},\vec{v}\rangle = \langle A\vec{u},\vec{v}\rangle = \langle\vec{u}, A\vec{v}\rangle = \mu\langle\vec{u},\vec{v}\rangle$, luego $\langle\vec{u},\vec{v}\rangle = 0$.
3. **Teorema espectral (diagonalizable ortogonalmente):** ningún autovalor es defectivo. Aplicamos Gram-Schmidt a cada autoespacio $S_{\lambda_i}$ para enderezar y normalizar sus vectores a longitud $1$. Reuniéndolos en una matriz ortogonal $Q$ ($Q^{-1} = Q^T$) o unitaria $U$ ($U^{-1} = U^+$), obtenemos:

$$
A = Q D Q^T \quad (A^T = A \text{ real}), \qquad A = U D U^+ \quad (A^+ = A \text{ compleja})
$$

**Ejemplo resuelto (diagonalización $3 \times 3$ y contraste defectivo):** analizamos la matriz real $M$ de $\mathbb{R}^3$ y la comparamos con una matriz $2 \times 2$ defectiva:

$$
M = \begin{pmatrix} 2 & 2 & -1 \\ 0 & 0 & 0 \\ -1 & -1 & 2 \end{pmatrix}, \qquad B = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}
$$

1. **Ecuación característica de $M$:** desarrollamos $\det(M - \lambda I_3)$ por la segunda fila (casi nula):

$$
\det(M - \lambda I_3) = -\lambda \begin{vmatrix} 2 - \lambda & -1 \\ -1 & 2 - \lambda \end{vmatrix} = -\lambda\big((2 - \lambda)^2 - 1\big) = -\lambda(\lambda^2 - 4\lambda + 3) = -\lambda(\lambda - 1)(\lambda - 3) = 0
$$

Salen tres autovalores reales distintos: $\lambda_1 = 0$, $\lambda_2 = 1$ y $\lambda_3 = 3$ (comprobación: suma $0 + 1 + 3 = 4 = \operatorname{tr}(M)$, producto $0 = \det(M)$). Como son tres raíces distintas en dimensión $3$, $M$ es diagonalizable automáticamente.
2. **Subespacios propios de $M$:** resolviendo $(M - \lambda I_3)\vec{x} = \vec{0}$ para cada valor:
   - Para $\lambda_1 = 0$: $2x + 2y - z = 0$ y $-x - y + 2z = 0$ dan $S_0 = \operatorname{lin}\{(1, -1, 0)^T\}$ ($S_0 = \ker M$).
   - Para $\lambda_2 = 1$: $x + 2y - z = 0$ y $-y = 0$ dan $S_1 = \operatorname{lin}\{(1, 0, 1)^T\}$.
   - Para $\lambda_3 = 3$: $-x + 2y - z = 0$ y $-3y = 0$ dan $S_3 = \operatorname{lin}\{(1, 0, -1)^T\}$.
3. **Cambio de base diagonal:** poniendo esos tres autovectores por columnas en $P$ obtenemos $D = P^{-1}MP = \operatorname{diag}(0, 1, 3)$.
4. **Contraste defectivo ($B$):** para $B$, el polinomio característico es $(2 - \lambda)^2 = 0$, luego $\lambda = 2$ tiene $m_a = 2$. Sin embargo, $B - 2I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ tiene rango $1$, así que $m_g = \dim S_2 = 2 - 1 = 1 < m_a$. Solo hay un autovector independiente $(1, 0)^T$, y **$B$ no es diagonalizable**.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con autovalores y diagonalización
> - **Confundir $M\vec{x} = \lambda\vec{x}$ con $M - \lambda I_n = 0$:** la condición para hallar autovalores es $\det(M - \lambda I_n) = 0$, nunca igualar la matriz a cero. Además, al resolver el sistema homogéneo $(M - \lambda I_n)\vec{x} = \vec{0}$, el vector nulo $\vec{0}$ pertenece a $S_\lambda$, pero **no** es autovector.
> - **Diagonalizar sobre $\mathbb{R}$ una matriz con autovalores complejos:** una rotación de $90^\circ$ en el plano, $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, tiene polinomio característico $\lambda^2 + 1 = 0$. No tiene autovalores reales (ninguna flecha real mantiene su recta al girar $90^\circ$). Sin embargo, sí diagonaliza sobre $\mathbb{C}$ con autovalores $\pm j$ ($j = \sqrt{-1}$ es la unidad imaginaria).
> - **Creer que $\det(M) \neq 0$ (invertible) equivale a diagonalizable:** ser invertible prohíbe el autovalor $\lambda = 0$, pero no garantiza que haya base de autovectores. La matriz defectiva $\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ tiene $\det = 4 \neq 0$ y no diagonaliza. Tampoco al revés: $M$ con $\lambda = 0$ puede ser perfectamente diagonalizable.
> - **Desordenar las columnas de $P$ respecto a la diagonal de $D$:** el autovalor en la posición $(i, i)$ de $D$ corresponde obligatoriamente al autovector colocado en la columna $i$ de $P$.

En matrices grandes ($n \gg 4$), hallar raíces de $\det(M - \lambda I) = 0$ es inestable por redondeo (pequeñas perturbaciones desplazan mucho las raíces). Por ello se calculan iterativamente mediante factorización QR (descomposición ortogonal-triangular) o el método de la potencia.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** define primero los autoespacios de un endomorfismo $f: V \to V$ y prueba que matrices semejantes comparten polinomio característico. Usa $m_j$ y $r_j$ para las multiplicidades y destaca la diagonalización ortogonal de matrices reales simétricas.
- **Señales y Sistemas ([[autofunciones-sli-y-series-de-fourier]]):** extiende los autovectores matriciales a **autofunciones** de sistemas lineales invariantes en el tiempo. Las exponenciales complejas $e^{st}$ y $e^{j\omega t}$ atraviesan cualquier filtro lineal escaladas por su autovalor complejo $H(s)$ o respuesta en frecuencia $H(j\omega)$.
- **Circuitos y Sistemas Dinámicos ([[circuitos-de-primer-orden-rc-y-rl]], [[resonancia-y-respuesta-en-frecuencia-rlc]]):** las redes RLC (resistencias, bobinas y condensadores) se escriben en espacio de estados $\dot{\vec{x}} = A\vec{x}$ (ecuaciones diferenciales de primer orden). Los autovalores de $A$ son sus **frecuencias naturales (polos)** y su parte real decide la estabilidad.

## Conceptos Relacionados

- [[matrices-especiales-y-determinantes]] — Aporta el determinante $\det(M - \lambda I) = 0$ para hallar autovalores y caracteriza las matrices simétricas, hermíticas, ortogonales y unitarias del teorema espectral.
- [[aplicaciones-lineales-nucleo-e-imagen]] — Proporciona el núcleo $\ker(f - \lambda\mathrm{id})$ que define cada subespacio propio $S_\lambda$ y calcula su multiplicidad geométrica.
- [[representacion-matricial-y-cambio-de-base]] — Establece la semejanza $M' = P^{-1}MP$ con la que una base de autovectores convierte un endomorfismo en una matriz diagonal $D$.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Suministra los conjuntos ortonormales y el proceso de Gram-Schmidt necesarios para diagonalizar matrices simétricas y hermíticas mediante matrices ortogonales o unitarias.
- [[autofunciones-sli-y-series-de-fourier]] — Generaliza autovectores y autovalores a operadores lineales sobre señales continuas y discretas, diagonalizando sistemas SLI en frecuencia.
- [[circuitos-de-primer-orden-rc-y-rl]] — Interpreta la constante de tiempo y los modos naturales exponenciales de redes RC y RL como autovalores de primer orden.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Conecta los polos complejos conjugados del circuito RLC de segundo orden con los autovalores del sistema en espacio de estados.
- [[dinamica-del-solido-rigido-y-rotacion]] — Identifica los ejes principales de inercia 3D con los autovectores del tensor simétrico de inercia. En ellos, momento angular y velocidad angular son paralelos.
- [[map-algebra]] — Culmina el recorrido de Álgebra conectando las transformaciones lineales y la geometría euclídea en el análisis espectral.

---
area: circuitos-y-electronica
subarea: analisis-temporal-y-fasorial
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - análisis por mallas
  - análisis por nudos
  - corrientes de malla
  - tensiones de nudo
  - matriz de impedancias
  - matriz de admitancias
  - supermalla
  - supernodo
prerequisites:
  - "[[leyes-de-kirchhoff-y-topologia-circuital]]"
  - "[[fuentes-y-amplificador-operacional-ideal]]"
  - "[[fasores-impedancia-y-admitancia]]"
updated: 2026-12-21
---

# Análisis por Mallas y Nudos

Aplicar una a una las leyes de conservación de [[leyes-de-kirchhoff-y-topologia-circuital]] genera muchas incógnitas redundantes cuando un circuito tiene ramas cruzadas. Al analizar ondas alternas estables con la oposición (impedancia) y facilidad de paso (admitancia) de [[fasores-impedancia-y-admitancia]], hace falta un método mecánico. Además debe aceptar fuentes controladas y amplificadores de [[fuentes-y-amplificador-operacional-ideal]]. El análisis por **corrientes de malla** y por **tensiones de nudo** elige el conjunto mínimo de variables independientes y escribe un sistema matricial por inspección. Esto resuelve cualquier red lineal compleja y sienta la base de los simuladores de circuitos.

## Intuición e Invariante

El análisis por mallas y por nudos reduce cualquier circuito lineal al menor número posible de ecuaciones algebraicas independientes. Según la estructura de la red, elegir corrientes circulantes o tensiones respecto a una referencia permite construir el sistema directamente en forma de matriz.

Recuerda de [[leyes-de-kirchhoff-y-topologia-circuital]] cómo se organiza cualquier red conectada. Sus componentes se dividen en un esqueleto mínimo sin bucles llamado **árbol** y en unos cables de **enlace** que cierran cada bucle o lazo. De [[fasores-impedancia-y-admitancia]] recuerda que, en régimen sinusoidal estable, cada elemento pasivo se modela por su oposición al paso o su inversa, la facilidad de paso.

Piensa en una red de tuberías urbanas dibujada como una cuadrícula de manzanas. Tienes dos maneras mínimas de conocer el flujo en todos los tubos sin medirlos uno a uno. La primera asigna una corriente de agua circulando alrededor de cada manzana cerrada (**corrientes de malla**). En un tubo compartido, el caudal real es la resta de ambos giros vecinos, así que nunca sobra agua en los cruces. La segunda elige una plaza como altura cero y mide la presión en cada cruce restante (**tensiones de nudo**). Así el flujo por cada tubo queda fijado por la diferencia de presión entre sus extremos.

Por ejemplo, toma una red con $4$ puntos de unión y $7$ componentes. Plantear corrientes y tensiones por separado exige $14$ incógnitas. Usando nudos bastan $3$ ecuaciones; usando mallas bastan $4$. Elegir nudos ahorra trabajo porque tiene menos variables independientes.

El invariante clave es que las corrientes de malla conservan automáticamente la corriente total en todos los puntos de unión. Por su parte, las tensiones de nudo aseguran automáticamente una suma nula de tensiones en todo recorrido cerrado. Así cada método solo plantea la mitad restante de las ecuaciones sin redundancias.

## Formalismo Canónico

Consideramos un circuito conexo (todo unido) con $N$ **nodos** (uniones de dos o más cables) y $R$ **ramas** (componentes). Los **grados de libertad** (mínimo de incógnitas independientes que determinan la red) valen $E = R - N + 1$ en corrientes de enlace y $A = N - 1$ en ramas de árbol. Elegimos el método con menos incógnitas, $\min(E, A)$. También influyen las fuentes ideales: las de tensión encajan mejor en mallas y las de corriente en nudos.

### 1. Análisis por corrientes de malla

En un circuito **plano** (dibujable en papel sin cruces de cables), los $E$ huecos interiores forman las **mallas**. Asignamos una corriente ficticia $I_k$ a cada malla $k = 1, \dots, E$, todas girando en el mismo sentido (horario por convenio). La corriente real de una rama compartida por las mallas $k$ y $m$ vale $I_k - I_m$, y la de una rama exterior vale $I_k$.

Aplicamos la Ley de Tensiones de Kirchhoff (LKV, suma nula de tensiones en un lazo) a cada malla. Si solo hay impedancias pasivas y fuentes independientes de tensión, obtenemos el sistema matricial $\mathbf{Z}\mathbf{I} = \mathbf{E}_m$ por inspección. Aquí $\mathbf{Z}$ es la **matriz de impedancias** (entradas $z_{km}$), $\mathbf{I}$ el vector de corrientes de malla y $\mathbf{E}_m$ el vector de fuentes de tensión:

> [!note] Sistema matricial por mallas ($\mathbf{Z}\mathbf{I} = \mathbf{E}_m$)
> - **Diagonal $z_{kk}$:** suma positiva de todas las impedancias del perímetro de la malla $k$.
> - **Fuera de la diagonal $z_{km}$ ($k \neq m$):** suma con **signo negativo** ($-\sum Z_{\text{común}}$) de las impedancias compartidas entre las mallas $k$ y $m$.
> - **Excitación $E_{mk}$:** suma algebraica de las fuentes de tensión en la malla $k$. Son positivas si impulsan la corriente en el sentido de $I_k$ (salen por $+$) y negativas si se oponen.

$$
\mathbf{Z}\,\mathbf{I} = \mathbf{E}_m \quad \Longleftrightarrow \quad \sum_{m=1}^{E} z_{km} I_m = E_{mk} \qquad (k = 1, \dots, E)
$$

### 2. Análisis por tensiones de nudo

Elegimos un nodo arbitrario como **referencia** o **tierra** ($V_{\text{ref}} = 0\text{ V}$). Conviene elegir el que conecta más ramas o el polo negativo de fuentes de tensión. Numeramos los $A = N - 1$ nodos restantes con sus tensiones $V_1, \dots, V_A$ medidas respecto a tierra. La tensión entre el nodo $k$ y el nodo $m$ vale $V_k - V_m$. Su corriente de $k$ hacia $m$ vale $(V_k - V_m)Y_{km}$, donde $Y_{km}$ es la admitancia conectada directamente entre ambos nodos.

Aplicamos la Ley de Corrientes de Kirchhoff (LKI, suma nula en un nodo) a cada nodo no referenciado. Con admitancias pasivas y fuentes independientes de corriente, escribimos el sistema $\mathbf{Y}\mathbf{V} = \mathbf{I}_n$ por inspección. Aquí $\mathbf{Y}$ es la **matriz de admitancias** (entradas $y_{km}$), $\mathbf{V}$ el vector de tensiones de nudo y $\mathbf{I}_n$ el vector de fuentes de corriente:

> [!note] Sistema matricial por nudos ($\mathbf{Y}\mathbf{V} = \mathbf{I}_n$)
> - **Diagonal $y_{kk}$:** suma positiva de todas las admitancias conectadas directamente al nodo $k$ (incluidas las que van a referencia).
> - **Fuera de la diagonal $y_{km}$ ($k \neq m$):** suma con **signo negativo** ($-\sum Y_{\text{común}}$) de las admitancias conectadas entre los nodos $k$ y $m$.
> - **Excitación $I_{nk}$:** suma algebraica de las fuentes independientes de corriente en el nodo $k$. Son positivas si inyectan corriente al nodo y negativas si la extraen.

$$
\mathbf{Y}\,\mathbf{V} = \mathbf{I}_n \quad \Longleftrightarrow \quad \sum_{m=1}^{N-1} y_{km} V_m = I_{nk} \qquad (k = 1, \dots, N - 1)
$$

![[assets/analisis-por-mallas-y-nudos-matricial.svg]]

### Simetría, fuentes dependientes y casos especiales

Consideremos componentes pasivos **bilaterales** (su respuesta no cambia al invertir sus dos terminales): resistencias $R$, bobinas $L$ y condensadores $C$. Sin dependencias ni acoplamientos asimétricos, las matrices $\mathbf{Z}$ e $\mathbf{Y}$ son siempre **simétricas** ($z_{km} = z_{mk}$ e $y_{km} = y_{mk}$). Si aparecen fuentes controladas o fuentes que fijan incógnitas, aplicamos cuatro reglas operativas:

> [!important] Fuentes dependientes, supermallas, supernodos y amplificador operacional
> - **Fuentes dependientes:** plantea el sistema tratando temporalmente cada fuente controlada como una fuente independiente. Después sustituye su variable de control por las incógnitas ($I_k$ o $V_k$) y pásala al lado izquierdo; esto suele hacer **asimétrica** a $\mathbf{Z}$ o $\mathbf{Y}$.
> - **Fuente de corriente en mallas (supermalla):** como su tensión es desconocida, si está en una rama exterior fija esa corriente de malla. Si comparte dos mallas, escribe la relación $I_2 - I_1 = I_g$ para la fuente $I_g$. Luego aplica LKV al lazo exterior combinado (**supermalla**) que esquiva la fuente.
> - **Fuente de tensión en nudos (supernodo):** como su corriente es desconocida, si un polo toca tierra fija esa tensión ($V_k = V_g$). Si une dos nodos $a$ y $b$ sin tierra, escribe $V_a - V_b = V_g$ para la fuente $V_g$ y aplica LKI al conjunto de ambos nodos (**supernodo**).
> - **Amplificador operacional ideal:** este bloque activo de ganancia enorme iguala sus entradas bajo realimentación negativa. En nudos, aplica LKI en ellas con corriente nula ($I_P = I_N = 0$) e impón $V_P = V_N$. Nunca escribas LKI en la salida, porque su corriente $I_o$ es libre.

**Ejemplo resuelto (análisis fasorial por nudos $2 \times 2$):** analizamos un circuito en régimen sinusoidal a frecuencia angular $\omega = 100\text{ rad/s}$ con $N = 3$ nodos (referencia $0$, nodo $1$ y nodo $2$). Entre el nodo $1$ y tierra conectamos en paralelo $R_1 = 10\,\Omega$ (conductancia $G_1 = 1/R_1 = 0.1\text{ S}$ en siemens). Allí inyecta corriente una fuente fasorial $I_g = 2\angle 0^\circ\text{ A}$ (amplitud $2\text{ A}$, fase $0^\circ$). Entre los nodos $1$ y $2$ hay una bobina $L = 0.1$ henrios ($\text{H}$) de admitancia $Y_L = \frac{1}{j\omega L} = -j0.1\text{ S}$. Entre el nodo $2$ y tierra van un condensador $C = 1$ milifaradio ($\text{mF}$, $Y_C = j\omega C = j0.1\text{ S}$) y una resistencia $R_2 = 10\,\Omega$ ($G_2 = 0.1\text{ S}$) en paralelo.

1. Construimos la matriz simétrica de admitancias $\mathbf{Y}$ por inspección ($A = 3 - 1 = 2$):

$$
y_{11} = G_1 + Y_L = 0.1 - j0.1\text{ S}, \qquad y_{12} = y_{21} = -Y_L = j0.1\text{ S}
$$

$$
y_{22} = Y_L + Y_C + G_2 = -j0.1 + j0.1 + 0.1 = 0.1\text{ S}
$$

2. Escribimos el sistema $\mathbf{Y}\mathbf{V} = \mathbf{I}_n$ con excitaciones $I_{n1} = 2\text{ A}$ e $I_{n2} = 0$:

$$
\begin{pmatrix} 0.1 - j0.1 & j0.1 \\ j0.1 & 0.1 \end{pmatrix} \begin{pmatrix} V_1 \\ V_2 \end{pmatrix} = \begin{pmatrix} 2 \\ 0 \end{pmatrix}
$$

3. Calculamos el determinante y despejamos por la regla de Cramer (determinantes para sistemas pequeños):

$$
\det(\mathbf{Y}) = (0.1 - j0.1)(0.1) - (j0.1)^2 = 0.01 - j0.01 + 0.01 = 0.02 - j0.01\text{ S}^2
$$

$$
V_1 = \frac{0.1 \cdot 2}{0.02 - j0.01} = \frac{20}{2 - j} = 8 + j4 = 4\sqrt{5}\angle 26.57^\circ\text{ V}
$$

$$
V_2 = \frac{-j0.1 \cdot 2}{0.02 - j0.01} = \frac{-j20}{2 - j} = 4 - j8 = 4\sqrt{5}\angle -63.43^\circ\text{ V}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores clásicos al plantear sistemas matriciales
> - **Equivocar el signo fuera de la diagonal:** si todas las mallas giran igual, todo elemento compartido en $\mathbf{Z}$ lleva signo negativo; en $\mathbf{Y}$ también es siempre negativo.
> - **Mezclar resistencias con admitancias:** la matriz $\mathbf{Z}$ usa exclusivamente impedancias en ohmios ($\Omega$) y la matriz $\mathbf{Y}$ usa exclusivamente admitancias en siemens ($\text{S}$).
> - **Usar mallas visuales en redes no planas:** si hay cruces imposibles de dibujar sin saltar cables, los huecos visuales fallan. Aplica entonces nudos o busca un árbol con sus $E$ enlaces independientes.
> - **Plantear LKI en la salida del amplificador operacional ideal:** añade la incógnita innecesaria $I_o$ sin aportar información. Calcúlala por LKI solo al final, si te la piden explícitamente.

Resolver mediante determinantes (regla de Cramer) solo sirve a mano para sistemas $2 \times 2$ o $3 \times 3$, pues su coste crece como el factorial $N!$. En redes de cientos o miles de nodos se resuelve $\mathbf{Y}\mathbf{V} = \mathbf{I}_n$ con **factorización LU dispersa**, que divide la matriz en dos triángulos aprovechando los ceros. Su coste crece como el cubo $\mathcal{O}(N^3)$ en el peor caso lleno, y casi linealmente en circuitos reales.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** deduce los grados de libertad $E$ y $A$ desde la topología de grafos. Formula $\mathbf{Z}\mathbf{I} = \mathbf{E}_m$ y $\mathbf{Y}\mathbf{V} = \mathbf{I}_n$ en fasores para RPS, resolviendo sistemas pequeños por determinantes.
- **Simulación de Circuitos (SPICE) y Electrónica:** estandariza el **análisis nodal modificado** (MNA, del inglés *Modified Nodal Analysis*) en simuladores estándar como SPICE. Amplía $\mathbf{Y}$ con filas y columnas extra para corrientes de fuentes de tensión y bobinas, evitando supernodos manuales.
- **Teoría de Redes y Cuadripolos:** utiliza las matrices $\mathbf{Z}$ e $\mathbf{Y}$ y la reducción de variables internas para caracterizar cuadripolos (bloques con dos puertos: entrada y salida).

## Conceptos Relacionados

- [[leyes-de-kirchhoff-y-topologia-circuital]] — Aporta la descomposición en árbol ($A = N-1$) y enlaces ($E = R-N+1$) que fija cuántas ecuaciones independientes tiene cada método.
- [[fuentes-y-amplificador-operacional-ideal]] — Explica las fuentes controladas y las reglas de entrada/salida del amplificador operacional usadas en mallas y nudos.
- [[teoremas-de-thevenin-y-norton]] — Permite convertir fuentes reales antes de elegir mallas o nudos, o reducir subredes antes de plantear el sistema completo.
- [[fasores-impedancia-y-admitancia]] — Define las impedancias $Z(j\omega)$ y admitancias $Y(j\omega)$ dependientes de la frecuencia angular $\omega$ con las que se rellenan las matrices.
- [[bobinas-acopladas-y-transformador-ideal]] — Incorpora la inductancia mutua $M$ ($\pm j\omega M$) en las entradas compartidas de $\mathbf{Z}$ y refleja impedancias a través de transformadores.
- [[matrices-especiales-y-determinantes]] — Fundamenta la simetría de $\mathbf{Z}$ y $\mathbf{Y}$ en redes pasivas. También explica el cálculo por regla de Cramer en sistemas pequeños frente a factorización LU.
- [[rango-y-teorema-de-rouche-frobenius]] — Explica por qué fijar un nodo de referencia elimina una ecuación redundante y garantiza rango completo ($\operatorname{rn}(\mathbf{Y}) = N - 1$) con solución única.
- [[map-circuitos-iacr]] — Completa el bloque de análisis sinusoidal y sistemático como herramienta previa al acoplamiento magnético y la potencia.

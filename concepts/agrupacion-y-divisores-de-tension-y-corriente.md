---
area: circuitos-y-electronica
subarea: fundamentos-de-circuitos
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - asociación serie y paralelo
  - divisor de tensión
  - divisor de corriente
  - transformación de fuentes
  - movilidad de generadores
  - teorema de Millman
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[leyes-de-kirchhoff-y-topologia-circuital]]"
  - "[[fuentes-y-amplificador-operacional-ideal]]"
updated: 2026-12-20
---

# Agrupación y Divisores de Tensión y Corriente

Plantear ecuaciones completas con [[leyes-de-kirchhoff-y-topologia-circuital]] resulta lento si varias piezas van en fila o comparten dos nodos (puntos de unión). Agrupar componentes pasivos (elementos que consumen o guardan energía) de [[variables-electricas-y-elementos-basicos]] simplifica el circuito sin alterar su respuesta exterior. También transformamos generadores reales (fuentes con resistencia interna) de [[fuentes-y-amplificador-operacional-ideal]] y repartimos señales con divisores. Estas reducciones preparan la simplificación de cualquier red lineal (ecuaciones proporcionales) en [[teoremas-de-thevenin-y-norton]].

## Intuición e Invariante

Reducir una red sustituye un grupo de componentes por uno solo que produce idéntica tensión y corriente en sus bornes (terminales exteriores de conexión). Los divisores reparten una fuente total en fracciones proporcionales sin resolver sistemas largos.

Recuerda de [[variables-electricas-y-elementos-basicos]] que la corriente mide el caudal de carga y la tensión mide el desnivel de presión eléctrica. De [[leyes-de-kirchhoff-y-topologia-circuital]], un nodo conserva la corriente total y un lazo cerrado suma cero en tensiones. Además, [[fuentes-y-amplificador-operacional-ideal]] muestra que un generador real combina una fuente ideal con una resistencia interna.

Imagina dos mangueras conectadas una tras otra (en serie) frente a dos conectadas lado a lado (en paralelo). En fila pasa la misma agua por ambas, así que su dificultad al paso suma. En paralelo el agua encuentra dos caminos a la vez, por lo que pasa mejor que por la manguera más ancha.

Por ejemplo, dos resistencias de $10$ ohmios ($\Omega$) en serie equivalen a una sola de $20\text{ }\Omega$. Conectadas en paralelo duplican los caminos disponibles y equivalen a $5\text{ }\Omega$. Si aplicas $12$ voltios ($\text{V}$) al montaje en serie, cada resistencia se lleva la mitad: $6\text{ V}$.

El invariante esencial es que toda reducción conserva íntegra la relación entre tensión y corriente en los terminales externos. Un medidor externo de tensión (voltímetro) o de corriente (amperímetro) no distingue el bloque original de su equivalente.

## Formalismo Canónico

Dos o más componentes adyacentes están en **serie** cuando forman un único camino sin desvíos y los recorre la misma corriente $i(t)$. Están en **paralelo** cuando comparten el mismo par de nodos y soportan la misma tensión $v(t)$ entre bornes.

### Agrupación de elementos pasivos lineales

Aplicamos la Ley de Tensiones de Kirchhoff (LKV, suma de tensiones nula en un camino cerrado) en serie. En paralelo aplicamos la Ley de Corrientes de Kirchhoff (LKI, suma de corrientes nula en un nodo).

Consideramos $N$ elementos indexados por $k = 1, \dots, N$. Cada elemento posee su parámetro constante: resistencia $R_k$ en ohmios ($\Omega$) o conductancia $G_k = 1/R_k$ en siemens ($\text{S}$, facilidad de paso de la corriente). Para almacenar energía en campos usamos la bobina de inductancia $L_k$ en henrios ($\text{H}$) y el condensador de capacidad $C_k$ en faradios ($\text{F}$). El subíndice $\text{eq}$ denota siempre el valor *equivalente*.

> [!note] Equivalentes serie y paralelo para $N$ elementos ($k = 1, \dots, N$)
> - **Resistencias:** en serie se suman resistencias; en paralelo se suman conductancias (inversas de resistencia).
> - **Bobinas (sin acoplamiento magnético ni influencia mutua):** se suman como resistencias. En serie exigimos corrientes iniciales nulas en $t = 0$ ($i_k(0) = 0$) para respetar la continuidad de corriente.
> - **Condensadores:** se comportan al revés que las resistencias. En paralelo exigimos tensiones iniciales nulas ($v_k(0) = 0$) para no violar LKV al cerrar el bucle.

| Elemento | Asociación en serie (misma $i(t)$) | Asociación en paralelo (misma $v(t)$) | Condición de estado inicial |
| :--- | :--- | :--- | :--- |
| **Resistencia** | $R_{\text{eq}} = \sum_{k=1}^{N} R_k$ | $\frac{1}{R_{\text{eq}}} = \sum_{k=1}^{N} \frac{1}{R_k},\quad G_{\text{eq}} = \sum_{k=1}^{N} G_k$ | Sin memoria ($R_{\text{eq}} < R_{\text{menor}}$ en paralelo) |
| **Bobina** | $L_{\text{eq}} = \sum_{k=1}^{N} L_k$ | $\frac{1}{L_{\text{eq}}} = \sum_{k=1}^{N} \frac{1}{L_k}$ | Serie: $i_k(0)=0 \Rightarrow i_{\text{eq}}(0)=0$; paralelo: $i_{\text{eq}}(0)=\sum i_k(0)$ |
| **Condensador** | $\frac{1}{C_{\text{eq}}} = \sum_{k=1}^{N} \frac{1}{C_k}$ | $C_{\text{eq}} = \sum_{k=1}^{N} C_k$ | Serie: $v_{\text{eq}}(0)=\sum v_k(0)$; paralelo: $v_k(0)=0 \Rightarrow v_{\text{eq}}(0)=0$ |

Para dos resistencias en paralelo ($R_1$ y $R_2$), la expresión se reduce al producto dividido por la suma:

$$
R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}
$$

### Transformación y agrupación de generadores

El subíndice $g$ identifica a los generadores. Un **generador ideal de tensión** solo se agrupa en serie mediante la suma algebraica (sumando con su signo según su polaridad $+$ o $-$): $V_g(t) = \sum_{k=1}^{N} V_{gk}(t)$. Un **generador ideal de corriente** solo se agrupa en paralelo sumando sus corrientes con su sentido: $I_g(t) = \sum_{k=1}^{N} I_{gk}(t)$.

Un **generador real de tensión** combina una fuente $V_g(t)$ en serie con su resistencia interna $R_g > 0$. Equivale por fuera a un **generador real de corriente** ($I_g(t)$ en paralelo con la misma $R_g$). Igualamos la relación de bornes $v(t) = V_g(t) - R_g i(t)$ con $i(t) = I_g(t) - v(t)/R_g$ para obtener la regla de conversión:

$$
I_g(t) = \frac{V_g(t)}{R_g} \quad \Longleftrightarrow \quad V_g(t) = R_g I_g(t)
$$

Por **dualidad** (simetría matemática al intercambiar tensión/corriente y serie/paralelo), agrupamos $N$ generadores reales de tensión en paralelo. Convertimos cada rama a corriente, sumamos corrientes y conductancias, y devolvemos el resultado a tensión (**teorema de Millman**). Simétricamente, agrupamos $N$ generadores reales de corriente en serie convirtiéndolos antes a tensión:

$$
V_{\text{eq}}(t) = R_{\text{eq}} \sum_{k=1}^{N} \frac{V_{gk}(t)}{R_k}, \quad R_{\text{eq}} = \left(\sum_{k=1}^{N} \frac{1}{R_k}\right)^{-1}
$$

$$
I_{\text{eq}}(t) = \frac{1}{R_{\text{eq}}} \sum_{k=1}^{N} R_k I_{gk}(t), \quad R_{\text{eq}} = \sum_{k=1}^{N} R_k
$$

### Divisores de tensión y corriente

![[assets/agrupacion-y-divisores-de-tension-y-corriente-reduccion-y-divisores.svg]]

Supón una fuente $V_g(t)$ conectada a $N$ resistencias en serie sin extraer corriente por los nodos intermedios (**sin carga**, es decir, sin circuito consumidor conectado). Todas comparten la corriente $i(t) = V_g(t) / \sum_{k=1}^{N} R_k$. Por la **ley de Ohm** ($v = R\,i$), la tensión en una resistencia elegida (índice $j$) es proporcional a $R_j$.

De forma dual, una fuente $I_g(t)$ alimenta $N$ ramas en paralelo que comparten la tensión $v(t) = I_g(t) / \sum_{k=1}^{N} G_k$. La corriente $i_j(t)$ de la rama $j$ es proporcional a su conductancia $G_j = 1/R_j$.

> [!important] Fórmulas de divisor de tensión y divisor de corriente
> Para $N$ resistencias en serie bajo $V_g(t)$ (**sin carga conectada**), y para $N$ ramas en paralelo bajo $I_g(t)$:

$$
v_j(t) = V_g(t)\,\frac{R_j}{\sum_{k=1}^{N} R_k}, \qquad i_j(t) = I_g(t)\,\frac{G_j}{\sum_{k=1}^{N} G_k}
$$

Para dos resistencias en paralelo ($R_1$ y $R_2$), la corriente se reparte de forma inversa a la resistencia de cada rama. Pasa más corriente por la rama con menor oposición:

$$
i_1(t) = I_g(t)\,\frac{R_2}{R_1 + R_2}, \qquad i_2(t) = I_g(t)\,\frac{R_1}{R_1 + R_2}
$$

### Movilidad de generadores ideales

Si un generador ideal queda sin elemento en serie ni en paralelo, no se transforma directamente. La **movilidad** desplaza ese generador sin cambiar corrientes ni tensiones de los componentes pasivos:
1. **Generador de corriente $I_g(t)$ entre nodos $A$ y $C$:** quítalo de su rama directa. Coloca copias en serie siguiendo otro camino entre $C$ y $A$ que cierre el lazo con la rama eliminada. Así LKI conserva cada corriente pasiva.
2. **Generador de tensión $V_g(t)$ entre nodos $C$ y $D$:** empújalo desde un extremo hacia todas las ramas conectadas a ese nodo tronco (unión compartida). Pon copias iguales con idéntica polaridad relativa. Así LKV conserva las tensiones externas.

**Ejemplo resuelto (reducción y divisor con carga):** dos fuentes reales en paralelo alimentan un par de bornes $(a, b)$. La rama $1$ tiene $V_{g1} = 12\text{ V}$ con $R_1 = 6\,\Omega$. La rama $2$ tiene $V_{g2} = 6\text{ V}$ con $R_2 = 3\,\Omega$. Hallamos la **tensión en vacío** $v_{\text{ab}}$ (tensión sin nada conectado) y la tensión sobre una carga $R_L = 4\,\Omega$ (del inglés *Load*).

1. Agrupamos ambas fuentes mediante Millman para hallar el equivalente en vacío:

$$
R_{\text{eq}} = \frac{6 \cdot 3}{6 + 3} = 2\,\Omega, \qquad v_{\text{ab}} = V_{\text{eq}} = 2 \left(\frac{12}{6} + \frac{6}{3}\right) = 2(2 + 2) = 8\text{ V}
$$

2. Al conectar la carga $R_L = 4\,\Omega$, queda en serie con $R_{\text{eq}} = 2\,\Omega$ bajo $V_{\text{eq}} = 8\text{ V}$. Aplicamos el divisor de tensión para hallar $v_L$:

$$
v_L = 8\,\frac{4}{2 + 4} = \frac{32}{6} \approx 5.33\text{ V}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en reducción y divisores
> - **Efecto de carga en divisores:** la fórmula del divisor de tensión falla si conectas otra resistencia en paralelo con $R_j$. Agrupa primero $R_j$ en paralelo con la carga y luego aplica el divisor.
> - **Generadores ideales incompatibles:** jamás conectes en paralelo dos fuentes ideales de tensión distinta ni en serie dos fuentes ideales de corriente distinta. Ambas configuraciones violan Kirchhoff.
> - **Potencia interna oculta:** reducir resistencias o transformar fuentes conserva la potencia entregada al resto del circuito. Sin embargo, la potencia disipada dentro del bloque equivalente no iguala a la interna original.

Ten especial cuidado con los **generadores dependientes** (fuentes cuyo valor depende de otra tensión o corriente de la red, vistas en [[fuentes-y-amplificador-operacional-ideal]]). Nunca elimines ni agrupes la rama que contiene la variable de control, porque perderías la referencia del circuito. Al aplicar movilidad de generadores, los nodos internos creados o suprimidos cambian de **potencial** (tensión respecto a una referencia) o de corriente. Solo los elementos pasivos externos permanecen inalterados.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** prioriza la simplificación elemental antes de plantear sistemas matriciales grandes. Incluye la movilidad de generadores ideales como herramienta para desbloquear redes que parecen irreducibles por serie o paralelo.
- **Electrónica Analógica y Diseño de Sensores:** usa el divisor de tensión para fijar el punto de reposo (**polarización**) de transistores y adaptar sensores resistivos. En ese contexto evalúa el compromiso entre bajo consumo y estabilidad frente al efecto de carga.

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define resistencia, conductancia, bobina, condensador, cortocircuito y circuito abierto que aquí se agrupan.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Justifica las sumas de tensiones en serie (LKV), corrientes en paralelo (LKI) y la invariancia de la movilidad de fuentes.
- [[fuentes-y-amplificador-operacional-ideal]] — Introduce los generadores reales e ideales y explica por qué las fuentes controladas exigen preservar su variable de control.
- [[teoremas-de-thevenin-y-norton]] — Generaliza la transformación de generadores reales a cualquier red lineal arbitraria vista desde un par de bornes.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Extiende las condiciones de estado inicial de bobinas y condensadores al análisis paso a paso de conmutaciones y continua estable.
- [[fasores-impedancia-y-admitancia]] — Generaliza las fórmulas serie, paralelo y divisores al régimen sinusoidal estable sustituyendo resistencias por impedancias complejas (oposición dependiente de la frecuencia).
- [[conductores-en-equilibrio-y-capacidad]] — Deduce desde la electrostática las reglas de asociación serie y paralelo de condensadores descargados.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Fundamenta la asociación serie y paralelo de resistencias desde la ley de Ohm macroscópica y el balance de corriente continua.
- [[map-circuitos-iacr]] — Integra las técnicas de reducción elemental y divisores dentro del bloque de simplificación de redes lineales.

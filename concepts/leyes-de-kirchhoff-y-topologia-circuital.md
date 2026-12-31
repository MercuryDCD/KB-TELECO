---
area: circuitos-y-electronica
subarea: fundamentos-de-circuitos
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - LKI
  - LKV
  - KCL
  - KVL
  - leyes de Kirchhoff
  - topología circuital
  - árbol y enlaces
  - límite cuasiestacionario
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
updated: 2026-12-20
---

# Leyes de Kirchhoff y Topología Circuital

Conocer la relación entre tensión y corriente en cada componente aislado de [[variables-electricas-y-elementos-basicos]] no basta para resolver una red completa. Necesitamos reglas que gobiernen cómo se reparten esas magnitudes al unir muchos terminales entre sí. La conservación impuesta por la forma de conexión (topología) aporta esas ecuaciones y conecta con [[fuentes-y-amplificador-operacional-ideal]].

## Intuición e Invariante

Las leyes de Kirchhoff garantizan que ni la carga eléctrica se acumule en las uniones ni la energía cambie tras recorrer un camino cerrado. La estructura de conexiones permite reducir el circuito a un número mínimo e independiente de incógnitas.

Recuerda de [[variables-electricas-y-elementos-basicos]] que la corriente mide el caudal de carga eléctrica y la tensión mide el desnivel energético por unidad de carga. Al unir varios componentes en una red, la física impone dos restricciones geométricas muy simples.

Imagina primero un cruce de carreteras sin aparcamientos. Si en un minuto entran $10$ coches por una calle y salen $4$ por otra, deben salir $6$ por la restante. De igual modo, si subes $3$ pisos en ascensor y luego $2$ por escalera, tendrás que bajar $5$ para volver al punto de partida.

El invariante fundamental es que ambas leyes solo dependen de la **forma de conexión**, nunca del material o ecuación interna de cada componente. Esta abstracción funciona mientras la señal eléctrica atraviese el circuito mucho más rápido de lo que tarda en oscilar.

## Formalismo Canónico

Modelamos cualquier circuito concentrado (componentes puntuales donde las señales llegan al instante a toda la red) como un **grafo**. Este mapa geométrico se compone de **ramas** (elementos de dos terminales), **nodos** (uniones de dos o más ramas) y **lazos** (caminos cerrados). Sobre él se cumplen siempre las dos leyes de Kirchhoff.

> [!note] Leyes de Kirchhoff (LKI / del inglés *KCL*, y LKV / del inglés *KVL*)
> - **Ley de Corrientes de Kirchhoff (LKI):** en cualquier nodo de un circuito concentrado, la suma algebraica de las corrientes entrantes y salientes es cero.
> - **Ley de Tensiones de Kirchhoff (LKV):** en cualquier lazo cerrado de un circuito concentrado, la suma algebraica de todas las tensiones es cero.

$$
\sum_{k=1}^{n} i_k(t) = 0 \quad (\text{en un nodo}), \qquad \sum_{k=1}^{n} v_k(t) = 0 \quad (\text{en un lazo})
$$

En ambas sumas, el índice $k$ recorre las $n$ ramas conectadas al nodo o incluidas en el lazo.

Un circuito con $R$ ramas tiene $2R$ incógnitas ($R$ corrientes y $R$ tensiones). Las ecuaciones propias de cada elemento aportan $R$ relaciones, así que faltan $R$ ecuaciones independientes de conexión. Para obtenerlas sin redundancias, extraemos un **árbol**: un conjunto de ramas que conecta todos los nodos sin cerrar lazos.

![[assets/leyes-de-kirchhoff-y-topologia-circuital-grafo-arbol.svg]]

Supongamos un grafo conexo (todos sus nodos unidos en una sola pieza) con $N$ nodos y $R$ ramas. Sus ramas se dividen exactamente entre **ramas de árbol** ($A$) y **ramas de enlace** o coárbol ($E$):

$$
A = N - 1, \qquad E = R - A = R - N + 1
$$

- **Grados de libertad en corriente ($E$):** son las variables independientes necesarias para determinar las demás. Si abrimos los $E$ enlaces, se rompen todos los lazos y toda corriente se anula. Bastan $E$ corrientes independientes (en grafos planos, dibujables sin cruces, equivalen a los huecos o **mallas**).
- **Grados de libertad en tensión ($A$):** si cortocircuitamos (unimos con cables ideales sin caída de tensión) las $A$ ramas del árbol, toda tensión se anula. Por tanto, bastan $A = N - 1$ **tensiones de nudo** independientes respecto a un nodo de referencia.

> [!important] Límite cuasiestacionario (validez de Kirchhoff)
> Asumir que la corriente entrante $i_1(t)$ iguala a la saliente $i_2(t)$ desprecia el tiempo de propagación $t_d = d/c$. Aquí $d$ es el tamaño del circuito y $c \approx 3 \times 10^8\text{ m/s}$ es la velocidad de la luz. La aproximación exige que $t_d$ sea mucho menor que el período $T = \lambda/c$ (duración de un ciclo). Aquí $\lambda$ es la longitud de onda (distancia de un ciclo) más corta.

$$
t_d \ll T \quad \Longrightarrow \quad d \ll \lambda \qquad (\text{criterio práctico: } d \lesssim \frac{\lambda}{10})
$$

**Ejemplo resuelto (validez en un cable de radio FM):** una antena de frecuencia modulada (FM) recibe una señal de frecuencia $f = 100\text{ MHz}$ ($100$ millones de ciclos por segundo). Su período vale $T = 10$ nanosegundos ($\text{ns}$) y su longitud de onda mide $\lambda = c/f = 3\text{ m}$. El desfase acumulado tras recorrer la distancia $d$ vale $\Delta\varphi = \omega t_d$ en radianes ($\text{rad}$), siendo $\omega = 2\pi f$ la frecuencia angular.

| Caso en el cable | Distancia $d$ | Retardo $t_d = d/c$ | Desfase $\Delta\varphi = \omega t_d$ | ¿Valen las leyes de Kirchhoff? |
| :--- | :--- | :--- | :--- | :--- |
| **Red de 50 Hz (referencia)** | Local ($\sim 1\text{ m}$) | $3.3\text{ ns}$ | $\sim 0^\circ$ ($\lambda = 6000\text{ km}$) | Sí, ampliamente ($d \ll \lambda$) |
| **Punto C (tramo corto FM)** | $3\text{ cm}$ | $0.1\text{ ns}$ ($T/100$) | $3.6^\circ$ ($0.0628\text{ rad}$) | Sí, $v_C(t) \approx v_A(t)$ |
| **Punto B (tramo largo FM)** | $1.5\text{ m}$ | $5\text{ ns}$ ($T/2$) | $180^\circ$ ($\pi\text{ rad}$) | No, $v_B(t) = -v_A(t)$ (onda propagada) |

## Trampas, Supuestos y Compromisos

> [!warning] Fallos típicos al plantear ecuaciones
> - **Lazos redundantes:** en un circuito de $4$ nodos y $5$ ramas solo hay $E = 2$ lazos independientes. Escribir una tercera ecuación LKV combina las anteriores y no aporta información nueva.
> - **Altas frecuencias:** en telefonía móvil ($1.8\text{ GHz}$, $\lambda = 16.7\text{ cm}$) o satélite ($12\text{ GHz}$, $\lambda = 2.5\text{ cm}$), cables de pocos centímetros fallan. Allí hace falta la teoría de líneas de transmisión (modelos que incluyen el retardo de la onda).

Otro error frecuente ocurre al olvidar la referencia en redes no conexas. Si el grafo tiene $P$ islas separadas sin unión eléctrica entre sí, el número de ramas de árbol baja a $A = N - P$. En esos casos conviene elegir un nodo de referencia distinto dentro de cada isla.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** introduce LKI y LKV en el bloque inicial junto con su límite físico. Más adelante usa árboles y enlaces en régimen sinusoidal (señales alternas en forma de onda seno) para justificar las matrices sistemáticas de mallas y nudos.
- **Campos y Líneas de Transmisión:** cuando falla la condición $d \ll \lambda$, abandona las ramas puntuales. Sustituye el esquema por parámetros distribuidos por metro (resistencia $R'$, inductancia $L'$, capacidad $C'$ y conductancia $G'$) y ecuaciones de onda.

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define la corriente y la tensión cuya conservación imponen estas leyes en nudos y lazos.
- [[fuentes-y-amplificador-operacional-ideal]] — Añade generadores activos y restricciones de tensión nula entre terminales que modifican cómo se plantean LKI y LKV.
- [[agrupacion-y-divisores-de-tension-y-corriente]] — Aplica LKI y LKV para justificar asociaciones serie/paralelo, divisores y movilidad de generadores ideales.
- [[teoremas-de-thevenin-y-norton]] — Usa las ecuaciones en nudos y lazos para comprimir cualquier red lineal vista desde dos bornes.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Aplica LKI y LKV sobre los circuitos resistivos equivalentes en el instante de conmutación $t = 0^+$ y en continua estable.
- [[circuitos-de-primer-orden-rc-y-rl]] — Plantea ecuaciones de malla resistencia-condensador ($RC$) o nudo resistencia-bobina ($RL$) con LKV y LKI para obtener la ecuación diferencial de primer orden.
- [[fasores-impedancia-y-admitancia]] — Traslada LKI y LKV sin cambios de forma al dominio fasorial (números complejos con amplitud y fase) para resolver redes en régimen sinusoidal estable.
- [[analisis-por-mallas-y-nudos]] — Convierte directamente los $E$ enlaces y los $A = N - 1$ nodos independientes en sistemas matriciales por inspección.
- [[bobinas-acopladas-y-transformador-ideal]] — Usa LKV para sumar las tensiones inducidas por acoplamiento magnético entre bobinas ($\pm M\,di/dt$, donde $M$ es la inductancia mutua).
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Plantea ecuaciones de segundo orden (con dos almacenes de energía) en circuitos $RLC$ (resistencia, bobina y condensador) mediante LKI y LKV.
- [[potencial-electrico-y-campo-conservativo]] — Explica el origen físico de la ley de tensiones de Kirchhoff (LKV): el carácter conservativo del campo electrostático ($\oint \vec{E}\cdot d\vec{l} = 0$).
- [[map-circuitos-iacr]] — Sitúa el análisis topológico y las leyes de conservación dentro del primer bloque estructural del curso.

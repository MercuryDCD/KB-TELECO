---
area: circuitos-y-electronica
subarea: fundamentos-de-circuitos
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - equivalente de Thévenin
  - equivalente de Norton
  - teorema de Thévenin
  - teorema de Norton
  - tensión de circuito abierto
  - corriente de cortocircuito
  - resistencia equivalente en bornes
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[leyes-de-kirchhoff-y-topologia-circuital]]"
  - "[[fuentes-y-amplificador-operacional-ideal]]"
  - "[[agrupacion-y-divisores-de-tension-y-corriente]]"
updated: 2026-12-20
---

# Teoremas de Thévenin y Norton

Simplificar componentes con [[agrupacion-y-divisores-de-tension-y-corriente]] falla cuando hay puentes cruzados (ramas que impiden reducir por serie/paralelo) o fuentes controladas de [[fuentes-y-amplificador-operacional-ideal]]. Si solo importa qué recibe una **carga** (circuito conectado a dos terminales), no hace falta arrastrar toda la malla interna. Thévenin y Norton comprimen cualquier red lineal (ecuaciones proporcionales) en un único generador real (fuente con resistencia interna). Esto prepara el estudio de **transitorios** (evolución antes de estabilizarse) y máxima transferencia de potencia.

## Intuición e Invariante

Cualquier red lineal observada desde dos terminales equivale a una fuente de tensión en serie con una resistencia (Thévenin). También equivale a una fuente de corriente en paralelo con la misma resistencia (Norton). Así puedes probar distintas cargas recalculando un circuito de solo dos componentes.

Recuerda de [[variables-electricas-y-elementos-basicos]] el significado de tensión, corriente y **convenio pasivo** (la corriente positiva entra por el terminal $+$). De [[leyes-de-kirchhoff-y-topologia-circuital]], recuerda que toda red lineal obedece ecuaciones proporcionales en nodos y lazos. De [[fuentes-y-amplificador-operacional-ideal]], recuerda qué es una fuente dependiente (su valor depende de otra variable de la red). Finalmente, [[agrupacion-y-divisores-de-tension-y-corriente]] permite transformar generadores reales entre tensión y corriente.

Imagina un enchufe en tu casa. Detrás del plástico hay kilómetros de cables, transformadores y centrales conectadas en malla. Sin embargo, al cargador del móvil solo le importan dos datos en los bornes (terminales de conexión). Necesita la tensión sin nada enchufado y cuánto cae esa tensión al pedir corriente.

Por ejemplo, una red compleja mide $10$ voltios ($\text{V}$) en bornes al aire. Al pedirle $2$ amperios ($\text{A}$) mediante una carga, la tensión cae a $6\text{ V}$. Para cualquier carga externa, toda la red actúa como una pila de $10\text{ V}$ con una resistencia serie de $2$ ohmios ($\Omega$).

El invariante fundamental radica en la relación entre tensión y corriente en el puerto de salida (par de terminales). Esa relación lineal caracteriza por completo a la red frente al exterior. Dos parejas de medidas en esos terminales fijan su respuesta ante cualquier carga, incluso **no lineal** (sin relación proporcional).

## Formalismo Canónico

Dividimos el sistema en un **Circuito Fuente** y un **Circuito Carga** unidos por un único par de bornes. El circuito fuente es una red lineal arbitraria con resistencias y generadores. Puede incluir **fuentes independientes** (fijan su señal desde fuera) y **fuentes dependientes** (controladas por otra variable). Llamamos $v(t)$ a la tensión entre bornes e $i(t)$ a la corriente que sale hacia la carga.

![[assets/teoremas-de-thevenin-y-norton-equivalencia-en-bornes.svg]]

Por linealidad y **superposición** (sumar el efecto separado de cada fuente independiente), la **característica externa** sigue una ley simple. Esta curva, que relaciona $v(t)$ con $i(t)$ en los bornes, forma siempre una recta en el plano $(i, v)$. Despejar $v(t)$ o $i(t)$ produce dos modelos equivalentes entre sí.

> [!note] Teorema de Thévenin y Teorema de Norton
> - **Equivalente de Thévenin:** el circuito fuente equivale a una fuente ideal de tensión $V_{\text{TH}}(t)$ en serie con una resistencia $R_{\text{TH}}$.
> - **Equivalente de Norton:** el circuito fuente equivale a una fuente ideal de corriente $I_{\text{N}}(t)$ en paralelo con una resistencia $R_{\text{N}} = R_{\text{TH}}$.

$$
v(t) = V_{\text{TH}}(t) - R_{\text{TH}}\,i(t), \qquad i(t) = I_{\text{N}}(t) - \frac{v(t)}{R_{\text{N}}}
$$

### Tres caminos para calcular los parámetros

Determinamos $V_{\text{TH}}$, $I_{\text{N}}$ y $R_{\text{TH}} = R_{\text{N}}$ mediante dos ensayos en bornes o anulando excitaciones internas:

1. **Tensión en circuito abierto ($v_{\text{OC}}$, del inglés *Open Circuit*):** desconectamos la carga para forzar $i(t) = 0$. En la ecuación de Thévenin desaparece la caída resistiva y la tensión en bornes iguala a $V_{\text{TH}}(t)$:

$$
V_{\text{TH}}(t) = v(t)\big|_{i(t)=0} = v_{\text{OC}}(t)
$$

2. **Corriente de cortocircuito ($i_{\text{SC}}$, del inglés *Short Circuit*):** unimos ambos bornes con un cable ideal para forzar $v(t) = 0$. En la ecuación de Norton la corriente por ese cable iguala a $I_{\text{N}}(t)$:

$$
I_{\text{N}}(t) = i(t)\big|_{v(t)=0} = i_{\text{SC}}(t)
$$

3. **Relación directa entre parámetros:** combinando ambos ensayos (con $i_{\text{SC}} \neq 0$ y $v_{\text{OC}}$ finito), la pendiente fija la resistencia equivalente:

$$
R_{\text{TH}} = R_{\text{N}} = \frac{v_{\text{OC}}}{i_{\text{SC}}}, \qquad V_{\text{TH}}(t) = R_{\text{N}}\,I_{\text{N}}(t), \qquad I_{\text{N}}(t) = \frac{V_{\text{TH}}(t)}{R_{\text{TH}}}
$$

> [!important] Métodos alternativos para calcular $R_{\text{TH}} = R_{\text{N}}$
> Si $v_{\text{OC}}$ o $i_{\text{SC}}$ son difíciles (o valen cero), apaga primero todas las **fuentes independientes** del circuito fuente:
> - **Generador independiente de tensión $\to$ cortocircuito** (tensión nula, $V_g = 0$).
> - **Generador independiente de corriente $\to$ circuito abierto** (corriente nula, $I_g = 0$).
> - **Sin fuentes dependientes:** reduce la red pasiva por serie y paralelo para hallar $R_{\text{eq}} = R_{\text{TH}}$.
> - **Con fuentes dependientes:** déjalas encendidas y aplica un **generador auxiliar** en bornes. Puedes poner $V_{\text{aux}}(t)$ y medir la corriente entrante $i(t)$, o poner $I_{\text{aux}}(t)$ y medir $v(t)$.

$$
R_{\text{TH}} = R_{\text{N}} = \frac{V_{\text{aux}}(t)}{i(t)} = \frac{v(t)}{I_{\text{aux}}(t)}
$$

En este ensayo auxiliar, la corriente $i(t)$ **entra** al circuito fuente por el terminal positivo ($+$). Así respetamos el convenio pasivo de [[variables-electricas-y-elementos-basicos]].

**Ejemplo resuelto (red con fuente dependiente):** un circuito fuente tiene $V_g = 12\text{ V}$ en serie con $R_1 = 4\,\Omega$ hasta el borne positivo $a$. Entre $a$ y el borne negativo de referencia o **tierra** ($0\text{ V}$), $b$, hay una fuente dependiente de corriente $2i_1$ entrando hacia $a$. La variable $i_1$ es la corriente que sale de $V_g$ hacia $a$ por $R_1$.

1. **Tensión en circuito abierto ($i = 0$):** por la Ley de Corrientes de Kirchhoff (LKI) en $a$, $i_1$ y $2i_1$ suman cero:

$$
i_1 + 2i_1 = 0 \quad \Longrightarrow \quad i_1 = 0 \quad \Longrightarrow \quad V_{\text{TH}} = v_{\text{OC}} = V_g - R_1 i_1 = 12 - 4(0) = 12\text{ V}
$$

2. **Resistencia con generador auxiliar:** anulamos $V_g = 0$ (cortocircuito a tierra) y aplicamos $V_{\text{aux}}$ en $(a, b)$. Entra una corriente $i$ por $a$, y por $R_1$ entra $i_1 = (0 - V_{\text{aux}})/R_1 = -V_{\text{aux}}/4$. Aplicamos LKI en el nudo $a$:

$$
i + i_1 + 2i_1 = 0 \quad \Longrightarrow \quad i = -3i_1 = -3\left(-\frac{V_{\text{aux}}}{4}\right) = \frac{3}{4}V_{\text{aux}}
$$

3. Despejamos la resistencia equivalente de Thévenin y la corriente de Norton:

$$
R_{\text{TH}} = R_{\text{N}} = \frac{V_{\text{aux}}}{i} = \frac{4}{3}\,\Omega, \qquad I_{\text{N}} = \frac{V_{\text{TH}}}{R_{\text{TH}}} = \frac{12}{4/3} = 9\text{ A}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores clásicos al aplicar Thévenin y Norton
> - **Apagar fuentes dependientes:** jamás anules una fuente controlada al buscar $R_{\text{TH}}$; esa fuente sigue respondiendo al generador auxiliar.
> - **Dependencia cruzada con la carga:** si una fuente controlada del bloque fuente depende de una variable situada en la carga, no puedes separarlos.
> - **Potencia interna falsa:** Thévenin entrega idéntica potencia a la carga que la red original. Sin embargo, la potencia disipada dentro de $R_{\text{TH}}$ **no** coincide con la disipada dentro del circuito fuente completo.
> - **Casos degenerados ($0/0$ o extremos):** sin excitación independiente tendrás $v_{\text{OC}} = 0$ e $i_{\text{SC}} = 0$; usa entonces el generador auxiliar. Si $R_{\text{TH}} = 0$ (fuente ideal de tensión) no hay Norton; si $R_{\text{N}} = \infty$ (fuente ideal de corriente) no hay Thévenin.

Además, las fuentes controladas pueden producir una **resistencia equivalente negativa** ($R_{\text{TH}} < 0$). Esto no viola la física: indica que el circuito fuente aporta energía extra al subir la corriente exterior. Este efecto aparece en **osciladores** (generadores de onda periódica) y circuitos con **realimentación positiva** (refuerzo de la señal devuelta).

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** introduce Thévenin y Norton en el dominio del tiempo con resistencias y fuentes dependientes. Más adelante generaliza el método a ondas sinusoidales. Cambia $R_{\text{TH}}$ por una **impedancia compleja** $Z_{\text{TH}}$ (oposición según la frecuencia) y $V_{\text{TH}}(t)$ por un **fasor** (número complejo con amplitud y fase).
- **Electrónica Analógica y Dispositivos:** aplica Thévenin a la **polarización** (tensión y corriente de reposo) en la **base o puerta** (terminal de control) de transistores. También permite calcular las impedancias de entrada y salida en **pequeña señal** (respuesta ante variaciones pequeñas).

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define el convenio pasivo, cortocircuito, circuito abierto y balance energético que delimitan la equivalencia externa.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Proporciona las leyes de corrientes (LKI) y de tensiones de Kirchhoff (LKV) para resolver $v_{\text{OC}}$, $i_{\text{SC}}$ y el ensayo auxiliar.
- [[fuentes-y-amplificador-operacional-ideal]] — Explica los generadores dependientes cuya conservación es obligatoria al reducir redes activas.
- [[agrupacion-y-divisores-de-tension-y-corriente]] — Aporta las reducciones serie/paralelo y la transformación de generadores reales de las que Thévenin y Norton son la generalización completa.
- [[circuitos-de-primer-orden-rc-y-rl]] — Comprime la red lineal vista desde el condensador o la bobina para calcular su constante de tiempo $\tau$ (escala de duración del transitorio).
- [[fasores-impedancia-y-admitancia]] — Extiende Thévenin y Norton al régimen sinusoidal con un fasor de tensión y una impedancia compleja $Z_{\text{TH}}$ según la frecuencia $\omega$.
- [[analisis-por-mallas-y-nudos]] — Usa las transformaciones entre fuentes reales y los equivalentes en bornes para simplificar la formulación sistemática por mallas o nudos.
- [[maxima-transferencia-de-potencia-y-everitt]] — Comprime la red fuente vista desde la carga en $(V_{\text{TH}}, Z_{\text{TH}})$ para hallar la carga óptima conjugada (misma resistencia, reactancia opuesta).
- [[sistemas-interconexion-y-propiedades]] — Formaliza la propiedad general de linealidad y superposición que sustenta la reducción de redes activas a equivalentes de Thévenin y Norton.
- [[map-circuitos-iacr]] — Ubica los teoremas de equivalencia en bornes como cierre del bloque de análisis elemental y puente hacia circuitos con memoria.

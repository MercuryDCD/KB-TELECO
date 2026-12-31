---
area: circuitos-y-electronica
subarea: fundamentos-de-circuitos
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - variables eléctricas
  - convenio pasivo
  - sentido de referencia asociado
  - elementos circuitales básicos
  - resistencia, bobina y condensador
prerequisites: []
updated: 2026-12-20
---

# Variables Eléctricas y Elementos Básicos

La teoría de circuitos reemplaza las ecuaciones tridimensionales del campo electromagnético por magnitudes escalares (números simples sin dirección espacial) que solo dependen del tiempo. Este enfoque define cuatro variables fundamentales y tres elementos pasivos lineales (componentes que consumen o guardan energía de forma proporcional). Dominar este lenguaje permite conectar piezas en [[leyes-de-kirchhoff-y-topologia-circuital]] e incorporar elementos activos (fuentes que aportan energía) en [[fuentes-y-amplificador-operacional-ideal]].

## Intuición e Invariante

Un circuito eléctrico modela el transporte y almacenamiento de energía mediante magnitudes simples del tiempo y tres componentes pasivos ideales. Fijar una convención única para las flechas garantiza que el signo del ritmo de energía distinga sin ambigüedad entre consumo y suministro.

Piensa en un circuito como un circuito de agua cerrado. La carga eléctrica equivale a los litros de agua que circulan por la tubería. La corriente mide cuántos litros pasan por segundo a través de una sección. La tensión o voltaje mide la diferencia de presión que impulsa cada litro de un punto a otro.

Por ejemplo, una bombilla conectada a una pila de $12$ voltios ($\text{V}$) deja entrar una corriente constante de $2$ amperios ($\text{A}$). En cada segundo recibe $24$ julios ($\text{J}$) de energía y los transforma en luz y calor. Su potencia instantánea (ritmo de intercambio de energía en ese instante) vale $24$ vatios ($\text{W}$). En $10$ segundos ($\text{s}$) consume $240\text{ J}$.

El invariante central distingue dos comportamientos físicos irreductibles. Un componente disipa energía en forma de calor o la guarda temporalmente en un campo eléctrico o magnético. Un elemento pasivo jamás puede entregar al circuito más energía acumulada de la que recibió previamente.

## Formalismo Canónico

Elegimos primero un sentido arbitrario de corriente para cada rama (componente de dos terminales). También fijamos su polaridad (qué terminal es positivo y cuál negativo). Si el cálculo final da negativo, el sentido físico real es el contrario al dibujado.

> [!note] Magnitudes fundamentales del circuito
> Sea $q(t)$ la carga eléctrica en culombios ($\text{C}$) y $w(t)$ la energía en julios ($\text{J}$).
> - **Corriente eléctrica $i(t)$ (amperios, $\text{A}$):** tasa temporal de desplazamiento neto de carga por una sección transversal.
> - **Tensión o voltaje $v(t)$ (voltios, $\text{V}$):** energía necesaria para trasladar la unidad de carga entre dos puntos.
> - **Potencia instantánea $p(t)$ (vatios, $\text{W}$):** ritmo de intercambio de energía en el instante $t$.

$$
i(t) = \frac{dq(t)}{dt}, \qquad v(t) = \frac{dw(t)}{dq(t)}, \qquad p(t) = \frac{dw(t)}{dt} = v(t)i(t)
$$

Para evitar errores de signo, se fija el **sentido de referencia asociado** (o convenio pasivo). En él, la flecha de corriente $i(t)$ entra por el terminal marcado con signo positivo ($+$) de $v(t)$. Bajo este criterio, $p(t) > 0$ indica potencia absorbida por la rama; si $p(t) < 0$, la rama entrega energía.

![[assets/variables-electricas-y-elementos-basicos-convenio-elementos.svg]]

La energía total transferida entre $t_0$ y $t$, y la potencia media $P_{\text{av}}$ (subíndice del inglés *average*), se calculan por integración temporal. Para señales periódicas (que se repiten igual cada período $T$), basta promediar sobre un ciclo completo.

$$
W(t_0, t) = \int_{t_0}^{t} v(\tau)i(\tau)\,d\tau, \qquad P_{\text{av}} = \lim_{t \to \infty} \frac{1}{t}\int_{0}^{t} v(\tau)i(\tau)\,d\tau = \frac{1}{T}\int_{0}^{T} v(t)i(t)\,dt
$$

Un circuito multipuerto (una red con $n$ pares de terminales o puertos) es **pasivo** si su energía neta acumulada nunca resulta negativa. El índice $k$ recorre del puerto $1$ al $n$. Es **bilateral** cuando su respuesta no cambia al invertir sus terminales.

$$
W(t) = \int_{-\infty}^{t} \sum_{k=1}^{n} v_k(\tau)i_k(\tau)\,d\tau \ge 0
$$

Los elementos pasivos básicos son lineales e invariantes en el tiempo (sus propiedades no cambian con el instante elegido). Relacionan las cuatro variables del mapa circuital: carga $q$, corriente $i$, tensión $v$ y **flujo magnético** $\phi(t)$ (medida del campo magnético en la bobina).

Los tres dispositivos ideales son la **resistencia** $R$ en ohmios ($\Omega$), la **bobina** $L$ en henrios ($\text{H}$) y el **condensador** $C$ en faradios ($\text{F}$). También usamos la inversa de $R$, la **conductancia** $G = 1/R$ en siemens ($\text{S}$). Estas constantes positivas fijan la pendiente de sus curvas lineales y su energía magnética $W_M$ o eléctrica $W_E$:

| Elemento (Símbolo, Unidad) | Fenómeno físico | Ley diferencial | Forma integral con memoria | Energía o potencia |
| :--- | :--- | :--- | :--- | :--- |
| **Resistencia** $R$ ($\Omega$) / $G=1/R$ ($\text{S}$) | Disipa potencia | $v(t) = R\,i(t)$ | Sin memoria ($i = G\,v$) | $p(t) = R\,i^2(t) = \frac{v^2(t)}{R} \ge 0$ |
| **Bobina** $L$ ($\text{H}$) ($\phi=L\,i$) | Almacena energía magnética | $v(t) = L\frac{di(t)}{dt}$ | $i(t) = i(0) + \frac{1}{L}\int_0^t v(\tau)\,d\tau$ | $W_M(t) = \frac{1}{2}L\,i^2(t) = \frac{\phi^2(t)}{2L}$ |
| **Condensador** $C$ ($\text{F}$) ($q=C\,v$) | Almacena energía eléctrica | $i(t) = C\frac{dv(t)}{dt}$ | $v(t) = v(0) + \frac{1}{C}\int_0^t i(\tau)\,d\tau$ | $W_E(t) = \frac{1}{2}C\,v^2(t) = \frac{q^2(t)}{2C}$ |

> [!important] Memoria y continuidad en bobinas y condensadores
> Bobina y condensador tienen **memoria**: su estado actual resume la historia previa en $i(0)$ o $v(0)$. Considera una tensión acotada ($|v(t)| \le M$ para alguna cota finita $M$). La corriente en la bobina es continua entre el instante justo anterior ($t^-$) y el posterior ($t^+$): $i(t^-) = i(t^+)$. Análogamente, con corriente acotada, la tensión del condensador es continua: $v(t^-) = v(t^+)$.

Dos casos extremos de la resistencia lineal modelan conexiones ideales frecuentes:
- **Cortocircuito ($R = 0$):** mantiene tensión nula $v(t) = 0$ para cualquier corriente $i(t)$.
- **Circuito abierto ($R = \infty$):** mantiene corriente nula $i(t) = 0$ para cualquier tensión $v(t)$.

**Ejemplo resuelto:** una resistencia $R = 4\,\Omega$ se conecta a una fuente sinusoidal $v(t) = 10\sin(\pi t)\text{ V}$. Su potencia instantánea y su potencia media valen:

$$
p(t) = \frac{v^2(t)}{R} = \frac{100\sin^2(\pi t)}{4} = 25\sin^2(\pi t)\text{ W}
$$

$$
P_{\text{av}} = \lim_{t \to \infty}\frac{1}{t}\int_0^t 25\frac{1 - \cos(2\pi\tau)}{2}\,d\tau = \frac{25}{2} = 12.5\text{ W}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos de convenio y modelado
> - **Signo de la potencia:** si la corriente entra por el terminal negativo ($-$), el producto $v(t)i(t)$ representa potencia **entregada** al circuito, no consumida.
> - **Sentido de la corriente eléctrica:** por convenio histórico de Benjamin Franklin, la corriente positiva fluye de $+$ a $-$, aunque los electrones reales viajen al revés.

El modelo lineal falla ante excitaciones extremas o semiconductores. Un diodo real sigue una resistencia no lineal exponencial: $i(t) = I_s\big(e^{v(t)/(n V_T)} - 1\big)$. Aquí $I_s$ es la corriente de saturación, $n$ el factor de idealidad y $V_T$ la tensión térmica. Su versión ideal actúa como un interruptor. Además, los componentes reales presentan efectos parásitos (resistencias, inductancias o capacidades no deseadas del cableado) a frecuencias altas.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** dibuja la flecha de tensión $v(t)$ apuntando hacia el terminal positivo ($+$), como vector de potencial creciente. En textos anglosajones suele marcarse solo con $+$ y $-$ o apuntando hacia el negativo.
- **Electromagnetismo y Electrónica:** IACR asume componentes puntuales sin retardo espacial. Asignaturas posteriores usan un modelo distribuido (propiedades repartidas a lo largo del cable) cuando el tamaño iguala la longitud de onda (distancia de un ciclo). También estudian dispositivos no lineales.

## Conceptos Relacionados

- [[leyes-de-kirchhoff-y-topologia-circuital]] — Establece las ecuaciones de conservación que restringen las tensiones y corrientes de los elementos aquí definidos al interconectarlos.
- [[fuentes-y-amplificador-operacional-ideal]] — Introduce los elementos activos que suministran energía y amplifican señales dentro del circuito.
- [[agrupacion-y-divisores-de-tension-y-corriente]] — Agrupa en serie y paralelo las resistencias, bobinas y condensadores definidos aquí para simplificar redes.
- [[teoremas-de-thevenin-y-norton]] — Usa el convenio pasivo, cortocircuito y circuito abierto para reducir cualquier red lineal vista desde dos bornes.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Desarrolla cómo la memoria de bobinas y condensadores impone continuidad justo al conmutar ($t = 0^+$) y equivale a cortocircuito o circuito abierto en continua estable.
- [[circuitos-de-primer-orden-rc-y-rl]] — Aplica las leyes diferenciales de $R$, $L$ y $C$ para resolver la evolución exponencial completa en el dominio del tiempo.
- [[fasores-impedancia-y-admitancia]] — Convierte las leyes de $R$, $L$ y $C$ en impedancias y admitancias (oposición y facilidad de paso según la frecuencia) en régimen sinusoidal.
- [[bobinas-acopladas-y-transformador-ideal]] — Generaliza el flujo magnético de una bobina al enlace mutuo entre dos devanados y al transformador ideal.
- [[potencia-compleja-y-valor-eficaz]] — Extiende la potencia instantánea y $P_{\text{av}}$ al dominio fasorial (números complejos de amplitud y fase) mediante la potencia compleja y el valor eficaz.
- [[maxima-transferencia-de-potencia-y-everitt]] — Usa la conservación de potencia en elementos pasivos para hallar la carga óptima y demostrar el teorema de Everitt en redes $LC$ sin pérdidas.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Combina $R$, $L$ y $C$ en un circuito de segundo orden (con dos almacenes de energía) para equilibrar sus energías en resonancia.
- [[energia-potencia-y-parametros-de-senal]] — Abstrae la potencia eléctrica física $p(t)=R\,i^2(t)$ al convenio normalizado de $1\,\Omega$ en señales continuas y discretas.
- [[derivabilidad-recta-tangente-y-reglas]] — Formaliza la tasa de variación instantánea usada para definir corriente, tensión inducida en bobinas y corriente en condensadores.
- [[trabajo-energia-y-fuerzas-conservativas]] — Conecta la potencia mecánica $P = \vec{F}\cdot\vec{v}$ y el almacenamiento de energía en muelles con la potencia eléctrica $p(t) = v(t)i(t)$ y la energía en condensadores y bobinas.
- [[carga-ley-de-coulomb-y-campo-electrico]] — Fundamenta la carga eléctrica y el campo que impulsa a los portadores al definir la corriente $i(t) = dq/dt$.
- [[potencial-electrico-y-campo-conservativo]] — Identifica la tensión eléctrica $v(t)$ entre dos bornes con la diferencia de potencial electrostático $V_A - V_B$.
- [[conductores-en-equilibrio-y-capacidad]] — Deduce la capacidad geométrica $C = Q/\Delta V$ y la energía electrostática $\frac{1}{2}Cv^2$ del condensador ideal.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Fundamenta microscópicamente la corriente $I = dq/dt$, la ley de Ohm ($R = \rho_e \ell/A$) y la disipación térmica de Joule.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Explica desde la física de la inducción electromagnética por qué la bobina cumple $v_L = L\,di_L/dt$ y almacena energía $\frac{1}{2}LI^2$.
- [[map-circuitos-iacr]] — Ubica esta nota como punto de partida del bloque de fundamentos en el mapa de la asignatura.

---
area: circuitos-y-electronica
subarea: analisis-temporal-y-fasorial
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - elementos dinámicos
  - elementos con memoria
  - condiciones iniciales
  - continuidad en bobina y condensador
  - función escalón unidad
  - régimen permanente en continua
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[leyes-de-kirchhoff-y-topologia-circuital]]"
  - "[[agrupacion-y-divisores-de-tension-y-corriente]]"
updated: 2026-12-20
---

# Elementos con Memoria y Condiciones Iniciales

Las redes puramente resistivas de [[agrupacion-y-divisores-de-tension-y-corriente]] responden al instante porque la resistencia no recuerda el pasado. Al introducir bobinas y condensadores de [[variables-electricas-y-elementos-basicos]], el circuito depende de la energía guardada antes de conmutar un interruptor. Fijar ese estado inicial y modelar cómo arranca y se estabiliza la red bajo [[leyes-de-kirchhoff-y-topologia-circuital]] permite resolver [[circuitos-de-primer-orden-rc-y-rl]].

## Intuición e Invariante

Las bobinas y los condensadores poseen memoria porque su estado actual resume toda la energía que almacenaron en el pasado. Sus variables de estado son la corriente en la bobina y la tensión en el condensador. Sin pulsos extremos, esas dos magnitudes nunca saltan de golpe al conmutar.

Recuerda de [[variables-electricas-y-elementos-basicos]] que la bobina guarda energía magnética y el condensador guarda energía eléctrica, mientras la resistencia solo disipa calor. De [[leyes-de-kirchhoff-y-topologia-circuital]], recuerda que un cortocircuito une dos puntos con tensión nula y un circuito abierto corta la corriente. Además, [[agrupacion-y-divisores-de-tension-y-corriente]] agrupa componentes en serie (mismo camino) o paralelo (mismo par de nodos).

Piensa en un volante pesado girando y en un depósito de agua con una tubería fina. No puedes frenar de golpe la rueda ni vaciar el tanque en cero segundos sin aplicar una fuerza o caudal infinitos. Justo después de abrir o cerrar una llave, la rueda conserva su velocidad y el depósito mantiene su nivel de agua.

Por ejemplo, un condensador cargado a $5$ voltios ($\text{V}$) se conecta de pronto a una batería de $12\text{ V}$ mediante una resistencia. En el primer instante tras cerrar el interruptor, el condensador sigue a $5\text{ V}$. Por eso la resistencia absorbe de inmediato la diferencia de $7\text{ V}$ y fija la corriente de arranque.

El invariante esencial es la **continuidad energética**: la corriente de la bobina y la tensión del condensador coinciden justo antes y justo después de conmutar. A largo plazo bajo corriente continua constante, ambos elementos dejan de cambiar y actúan como conexiones simples sin energía dinámica.

## Formalismo Canónico

Analizamos el circuito en el dominio del tiempo (estudiando cómo cambian sus señales segundo a segundo) en tres etapas. Primero hallamos el estado en $t = 0^-$ (instante justo antes del cambio). Luego modelamos $t = 0^+$ (instante justo después del cambio) y evaluamos el equilibrio final cuando $t \to \infty$.

Integrar acumula toda la tensión o corriente aplicada desde el instante inicial $0$ hasta el instante actual $t$. Las **condiciones iniciales** $i_L(0)$ y $v_C(0)$ resumen esa historia previa.

> [!note] Leyes con memoria y energía almacenada
> Sean $i_L(t)$ la corriente de la bobina en amperios ($\text{A}$) y $v_C(t)$ la tensión del condensador en voltios ($\text{V}$). Sea $L$ la inductancia en henrios ($\text{H}$) y $C$ la capacidad en faradios ($\text{F}$). Bajo el sentido de referencia asociado (corriente entrante por el terminal $+$):
> - **Bobina ($L$):** su flujo magnético vale $\phi(t) = L\,i_L(t)$ y almacena energía magnética $W_M(t)$.
> - **Condensador ($C$):** su carga eléctrica vale $q(t) = C\,v_C(t)$ y almacena energía eléctrica $W_E(t)$.

$$
v_L(t) = L\frac{di_L(t)}{dt}, \qquad i_L(t) = i_L(0) + \frac{1}{L}\int_{0}^{t} v_L(\tau)\,d\tau, \qquad W_M(t) = \frac{1}{2}L\,i_L^2(t) = \frac{\phi^2(t)}{2L}
$$

$$
i_C(t) = C\frac{dv_C(t)}{dt}, \qquad v_C(t) = v_C(0) + \frac{1}{C}\int_{0}^{t} i_C(\tau)\,d\tau, \qquad W_E(t) = \frac{1}{2}C\,v_C^2(t) = \frac{q^2(t)}{2C}
$$

Aquí la variable muda $\tau$ recorre el tiempo de integración entre $0$ y $t$.

### Continuidad en el instante de conmutación

Considera una conmutación en $t = 0$ (un interruptor que cambia de posición). Si $v_L(t)$ permanece acotada (sin picos infinitos), su integral entre $0^-$ y $0^+$ vale cero. Lo mismo ocurre en el condensador cuando su corriente $i_C(t)$ es finita.

$$
i_L(0^+) = i_L(0^-), \qquad v_C(0^+) = v_C(0^-)
$$

Cambiar $i_L$ o $v_C$ en un tiempo nulo $\Delta t \to 0$ exigiría una potencia infinita $p = dW/dt$. Por el contrario, $v_L(t)$ e $i_C(t)$ no están ligadas a la energía almacenada. Por ello, ambas pueden saltar de golpe en $t = 0$ al abrir o cerrar un interruptor.

![[assets/elementos-con-memoria-y-condiciones-iniciales-modelos-instante.svg]]

### Modelos equivalentes en $t = 0^+$ y en continua estable ($t \to \infty$)

Llamamos $I_0 = i_L(0^-)$ a la corriente inicial de la bobina y $V_0 = v_C(0^-)$ a la tensión inicial del condensador. En $t = 0^+$ reemplazamos cada elemento dinámico por una fuente ideal que fija su valor continuo. Además, en **régimen permanente de continua** (tras desaparecer todo cambio bajo fuentes constantes), las derivadas temporales se anulan.

> [!important] Sustituciones circuitales en $t = 0^+$ y $t \to \infty$ (fuentes constantes)
> | Elemento | En $t = 0^+$ sin energía ($I_0=0$ o $V_0=0$) | En $t = 0^+$ con energía ($I_0 \neq 0$ o $V_0 \neq 0$) | En continua estable ($t \to \infty$) |
> | :--- | :--- | :--- | :--- |
> | **Resistencia $R$** | Resistencia $R$ | Resistencia $R$ | Resistencia $R$ |
> | **Bobina $L$** | Circuito abierto ($i_L = 0$) | Fuente ideal de corriente $I_0$ | Cortocircuito ($v_L = L\frac{di_L}{dt} = 0$) |
> | **Condensador $C$** | Cortocircuito ($v_C = 0$) | Fuente ideal de tensión $V_0$ | Circuito abierto ($i_C = C\frac{dv_C}{dt} = 0$) |

Con las sustituciones de $t = 0^+$ reducimos la red dinámica a un circuito puramente resistivo con fuentes. Al resolverlo hallamos cualquier valor inicial $x(0^+)$, donde $x$ representa una tensión o corriente cualquiera. Si derivamos las ecuaciones de red y evaluamos en $t = 0^+$, obtenemos la pendiente inicial $\frac{dx(0^+)}{dt}$ y la curvatura $\frac{d^2x(0^+)}{dt^2}$:
- **Arranque plano con curvatura positiva:** $x(0^+) = 0$, $\frac{dx(0^+)}{dt} = 0$ y $\frac{d^2x(0^+)}{dt^2} = K > 0$ arranca horizontal y acelera hacia arriba.
- **Arranque en rampa:** $x(0^+) = 0$, $\frac{dx(0^+)}{dt} = K > 0$ y $\frac{d^2x(0^+)}{dt^2} = 0$ sube en línea recta.
- **Arranque exponencial típico:** $x(0^+) = 0$, $\frac{dx(0^+)}{dt} = K_1 > 0$ y $\frac{d^2x(0^+)}{dt^2} = -K_2 < 0$ sube rápido al principio y se aplana después.

### Interruptores, función escalón unidad e invarianza temporal

Los interruptores conectan o desconectan fuentes en un instante concreto $t_0$. En las ecuaciones podemos reemplazar el interruptor por la **función escalón unidad** $u(t)$, que vale cero antes del cambio y uno después:

$$
u(t) = \begin{cases} 1 & t > 0 \\ 0 & t < 0 \end{cases}, \qquad u(t - t_0) = \begin{cases} 1 & t > t_0 \\ 0 & t < t_0 \end{cases}
$$

Un circuito formado por resistencias, bobinas y condensadores constantes es **invariante en el tiempo** (sus leyes físicas no dependen de la hora). Supón una fuente de corriente constante de valor $I$, escrita como $I_g(t) = I\,u(t)$, que genera la salida $y(t)\,u(t)$. Si retrasamos la entrada a $I\,u(t - t_0)$, la salida simplemente se traslada a $y(t - t_0)\,u(t - t_0)$.

**Ejemplo resuelto (cálculo de $0^-$ a $0^+$ y derivadas):** una fuente de tensión constante $V_g = 12\text{ V}$ alimenta una resistencia $R_1 = 4$ ohmios ($\Omega$) en serie con un interruptor cerrado hasta $t = 0$. Tras el interruptor hay un punto de unión o nodo $a$ unido a tierra (referencia de $0\text{ V}$) por dos ramas en paralelo. Una rama lleva $R_2 = 2\,\Omega$ y la otra lleva $L = 2\text{ H}$ en serie con $C = 0.25\text{ F}$. En $t = 0$ se abre el interruptor y desconecta la fuente.

1. **Antes de abrir ($t = 0^-$ en continua estable):** la bobina es un cortocircuito y el condensador un circuito abierto, así que $i_L(0^-) = 0\text{ A}$. En el divisor en serie de $R_1$ y $R_2$, $R_2$ recibe su fracción de tensión respecto al total:

$$
v_C(0^-) = 12\,\frac{2}{4 + 2} = 4\text{ V}
$$

2. **Justo al abrir ($t = 0^+$):** por continuidad, $i_L(0^+) = 0\text{ A}$ y $v_C(0^+) = 4\text{ V}$. Con $i_L$ bajando de $a$ a tierra por la rama $LC$ (convenio pasivo), aplicamos LKV en ese camino cerrado (malla):

$$
v_L(0^+) + v_C(0^+) + R_2 i_L(0^+) = 0 \quad \Longrightarrow \quad v_L(0^+) = -4 - 2(0) = -4\text{ V}
$$

3. **Pendiente inicial de la corriente:** aplicamos la ley de la bobina $v_L = L\,\frac{di_L}{dt}$ en $t = 0^+$:

$$
\frac{di_L(0^+)}{dt} = \frac{v_L(0^+)}{L} = \frac{-4}{2} = -2\text{ A/s}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con condiciones iniciales y conmutación
> - **Confundir $t = 0^+$ con $t \to \infty$:** en continua estable la bobina es un **cortocircuito** y el condensador un **circuito abierto**. En $t = 0^+$ sin energía ocurre justo lo contrario: bobina abierta y condensador en corto.
> - **Suponer continuidad para $v_L$ o $i_C$:** solo $i_L$ y $v_C$ son obligatoriamente continuas. En cambio, $v_L(0^+)$ e $i_C(0^+)$ suelen dar un salto brusco al conmutar.
> - **Conflictos topológicos al conmutar:** cerrar un bucle o lazo de condensadores con distinta tensión o abrir una bobina con corriente genera un impulso ideal. Ese pico infinito rompe la continuidad ideal.

Si dos condensadores cargados a tensiones distintas se unen de golpe en paralelo, la teoría ideal predice una chispa instantánea para redistribuir la carga. En ese caso idealizado no se conserva $v_C(0^+) = v_C(0^-)$ por separado, sino la **carga total** $q_{\text{total}}(0^+) = q_{\text{total}}(0^-)$. De forma dual, al conectar en serie dos bobinas con corrientes distintas se conserva el **flujo magnético total** $\phi_{\text{total}}$. En componentes reales, la pequeña resistencia de los cables limita el pico y disipa parte de la energía en calor.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** presenta estos modelos de $t = 0^+$ y $t \to \infty$ antes de resolver ecuaciones diferenciales. Explica primero el caso sin energía inicial y luego añade fuentes equivalentes, derivadas en el origen y el escalón unidad $u(t)$.
- **Señales y Sistemas / Electrónica:** formaliza la conmutación impulsiva con la delta de Dirac $\delta(t)$ (un pulso ideal de duración nula y área unidad). También lleva las condiciones iniciales al dominio de Laplace (variable compleja $s$) para convertir derivadas en álgebra.

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define las leyes diferenciales, el sentido de referencia asociado y las expresiones de energía magnética y eléctrica.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Aporta las leyes de corrientes (LKI) y tensiones (LKV) para resolver los circuitos equivalentes de $t = 0^+$ y $t \to \infty$.
- [[agrupacion-y-divisores-de-tension-y-corriente]] — Explica cómo combinar múltiples bobinas o condensadores y las restricciones de estado inicial al asociarlos.
- [[circuitos-de-primer-orden-rc-y-rl]] — Utiliza las condiciones iniciales $v_C(0^+)$ o $i_L(0^+)$ y el escalón unidad aquí definidos para resolver la evolución exponencial completa en el tiempo.
- [[bobinas-acopladas-y-transformador-ideal]] — Extiende la energía magnética $W_M$ a pares de bobinas acopladas y muestra el límite del transformador ideal sin memoria.
- [[potencia-compleja-y-valor-eficaz]] — Relaciona el almacenamiento reversible de $W_M$ y $W_E$ con la potencia reactiva y las energías medias en régimen sinusoidal.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Muestra cómo la energía total entre bobina y condensador permanece constante durante la resonancia al intercambiar $W_E$ y $W_M$.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Formaliza mediante la delta de Dirac $\delta(t)$ y el escalón unidad $u(t)$ los saltos bruscos y conmutaciones instantáneas en bobinas y condensadores ideales.
- [[sistemas-interconexion-y-propiedades]] — Generaliza el concepto físico de memoria en $L$ y $C$ a la definición matemática de sistemas dinámicos, causales e invariantes.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Explica cómo $v_C(0^-)$ e $i_L(0^-)$ generan una respuesta propia y por qué anularlas garantiza linealidad en sistemas lineales e invariantes (SLI).
- [[continuidad-y-teoremas-sobre-intervalos]] — Fundamenta la continuidad temporal obligatoria de $v_C(t)$ e $i_L(t)$ durante conmutaciones frente a las discontinuidades de salto finito en $i_C$ o $v_L$.
- [[derivabilidad-recta-tangente-y-reglas]] — Formaliza $dv_C/dt$ y $di_L/dt$ en condensadores y bobinas, explicando por qué esas derivadas pueden saltar en $t = 0^+$.
- [[integral-de-riemann-y-aplicaciones]] — Garantiza que la integral acumulada de una corriente o tensión acotada es continua, evitando saltos bruscos en $v_C(t)$ e $i_L(t)$.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Respalda las formas integrales $v_C(t) = v_C(0^+) + \frac{1}{C}\int_0^t i_C(\tau)\,d\tau$ e $i_L(t) = i_L(0^+) + \frac{1}{L}\int_0^t v_L(\tau)\,d\tau$ mediante el Segundo TFC.
- [[dinamica-del-solido-rigido-y-rotacion]] — Comparte la misma forma cuadrática de energía almacenada ($\frac{1}{2}Li^2$ frente a $\frac{1}{2}I\omega^2$) como resistencia inercial a cambios bruscos.
- [[ley-de-biot-savart-y-ley-de-ampere]] — Deduce el campo magnético de solenoides y toroides que da origen físico a la bobina ideal y su inductancia.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Deduce la energía magnética $W_M = \frac{1}{2}LI^2$ y la oposición de la autoinducción a cambios bruscos de corriente que justifican la continuidad de $i_L$.
- [[map-circuitos-iacr]] — Sitúa los elementos con memoria y el método de evaluación inicial como puerta de entrada al bloque de régimen transitorio.

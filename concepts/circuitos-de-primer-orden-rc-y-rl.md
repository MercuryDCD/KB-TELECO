---
area: circuitos-y-electronica
subarea: analisis-temporal-y-fasorial
secondary_areas:
  - fisica
sources:
  - circuitos-iacr
  - fisica-fg1
status: seed
aliases:
  - circuitos de primer orden
  - circuito RC
  - circuito RL
  - constante de tiempo
  - respuesta natural y forzada
  - respuesta en estado de reposo y con excitación nula
  - régimen transitorio y permanente
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[leyes-de-kirchhoff-y-topologia-circuital]]"
  - "[[teoremas-de-thevenin-y-norton]]"
  - "[[elementos-con-memoria-y-condiciones-iniciales]]"
updated: 2026-12-30
---

# Circuitos de Primer Orden RC y RL

Tras modelar el instante inicial de conmutación en [[elementos-con-memoria-y-condiciones-iniciales]], necesitamos conocer cómo evoluciona la señal durante todo el intervalo posterior. Con [[teoremas-de-thevenin-y-norton]], cualquier red lineal (efecto proporcional a la causa) con un solo almacén de energía se reduce a un circuito básico. Queda así una pareja resistencia-condensador ($RC$) o resistencia-bobina ($RL$). Su dinámica sigue una única curva exponencial cuyo ritmo fija la **constante de tiempo**, antes de estudiar el régimen sinusoidal.

## Intuición e Invariante

Un circuito de primer orden contiene un único almacén de energía independiente y evoluciona desde su estado inicial hasta el equilibrio mediante una exponencial suave. El ritmo de esa transición depende de una sola escala de tiempo llamada constante de tiempo: cuanto mayor sea, más lento se adapta el circuito.

Recuerda de [[elementos-con-memoria-y-condiciones-iniciales]] que la tensión de un condensador y la corriente de una bobina no cambian de golpe al conmutar un interruptor. Recuerda también de [[teoremas-de-thevenin-y-norton]] que cualquier red lineal vista desde dos puntos de conexión (bornes) equivale a una fuente con una resistencia.

Piensa en una taza de café caliente dejada sobre la mesa a $20\text{ }^\circ\text{C}$. Si empieza a $80\text{ }^\circ\text{C}$, se enfría rápido al principio porque el salto térmico es grande. Luego avanza cada vez más despacio al acercarse a los $20\text{ }^\circ\text{C}$. Una taza térmica tarda más minutos en recorrer ese mismo salto, pero sigue exactamente la misma curva exponencial.

Por ejemplo, conecta un condensador descargado a una pila de $10$ voltios ($\text{V}$) mediante una resistencia. Al transcurrir una constante de tiempo alcanza unos $6.3\text{ V}$. Cuando pasan cuatro constantes de tiempo llega a $9.8\text{ V}$, prácticamente en su valor final.

El invariante fundamental es la **superposición de causas**: la respuesta total suma el efecto del estado inicial más el de la fuente externa. De forma equivalente, equivale siempre al valor final permanente más un término transitorio exponencial que desaparece con el tiempo.

## Formalismo Canónico

Un circuito es de **primer orden** si, tras agrupar elementos en serie o paralelo, queda un único elemento dinámico equivalente ($C$ o $L$). Vista desde el condensador $C$, la red lineal se comprime por **Thévenin** en una fuente de tensión $V_g(t)$ en serie con su resistencia equivalente $R_{\text{TH}}$. Vista desde una bobina $L$, se comprime por **Norton** en una fuente de corriente $I_g(t)$ en paralelo con $R_{\text{N}} = R_{\text{TH}}$.

### Ecuación diferencial de primer orden ($RC$ serie y $RL$ paralelo)

Denotamos $R$ a la resistencia equivalente en ohmios ($\Omega$), $C$ a la capacidad en faradios ($\text{F}$) y $L$ a la inductancia en henrios ($\text{H}$). Llamamos $v_C(t)$ a la tensión del condensador y $i_L(t)$ a la corriente de la bobina. Los instantes $0^-$ y $0^+$ indican el momento justo antes y justo después de conmutar.

Recordamos de [[variables-electricas-y-elementos-basicos]] la ley de Ohm ($v_R = R\,i_R$) y las leyes diferenciales $i_C = C\frac{dv_C}{dt}$ y $v_L = L\frac{di_L}{dt}$. Aplicamos la Ley de Tensiones de Kirchhoff (LKV, suma nula en un lazo) al circuito $RC$ serie. Aplicamos la Ley de Corrientes (LKI, suma nula en un nudo) al circuito $RL$ paralelo. En ambos casos surge la **constante de tiempo** $\tau$ en segundos ($\text{s}$):

> [!note] Ecuación canónica de primer orden y constante de tiempo $\tau$
> - **Circuito $RC$ serie:** resistencia $R = R_{\text{TH}}$ en serie con $C$ y fuente $V_g(t)$, con condición inicial $v_C(0^+) = V_0$.
> - **Circuito $RL$ paralelo:** resistencia $R = R_{\text{N}} = R_{\text{TH}}$ en paralelo con $L$ y fuente $I_g(t)$, con condición inicial $i_L(0^+) = I_0$.

$$
RC\,\frac{dv_C(t)}{dt} + v_C(t) = V_g(t) \qquad \left(\tau = R C\right)
$$

$$
\frac{L}{R}\,\frac{di_L(t)}{dt} + i_L(t) = I_g(t) \qquad \left(\tau = \frac{L}{R}\right)
$$

Ambos sistemas siguen la ecuación diferencial lineal de primer orden con coeficientes fijos $\tau\,\frac{df(t)}{dt} + f(t) = g(t)$ (o $a_1 \frac{df}{dt} + a_0 f = g(t)$). Aquí $f(t)$ es la incógnita (tensión o corriente) y $a_1, a_0$ son constantes del circuito. Como $g(t)$ representa la excitación exterior y puede ser distinta de cero, la ecuación es **no homogénea**.

### Dos descomposiciones equivalentes de la respuesta completa

Por linealidad (suma separada de causas), podemos partir la respuesta completa para $t \ge 0$ ante una excitación constante (por ejemplo $I_g(t) = I$ con $i_L(0^+) = I_0$) de dos maneras:

1. **Descomposición física (estado frente a excitación):**
   - **Respuesta en estado de reposo (*zero-state response*, ZSR):** todas las condiciones iniciales son nulas ($I_0 = 0$) y solo actúa la fuente externa ($I$). Para $t \ge 0$ vale $i_{\text{ZSR}}(t) = I\big(1 - e^{-t/\tau}\big)$.
   - **Respuesta con excitación nula (*zero-input response*, ZIR):** apagamos las fuentes externas ($g(t) = 0$) y solo actúa la energía inicial ($I_0$). Para $t \ge 0$ vale $i_{\text{ZIR}}(t) = I_0 e^{-t/\tau}$.

2. **Descomposición temporal (transitorio frente a permanente):**
   Agrupamos los términos que decaen frente al que sobrevive cuando $t \to \infty$. Considera cualquier magnitud $x(t)$ con excitación continua constante, valor inicial $x(0^+)$ y valor final estable $x(\infty)$. Su solución completa sigue una fórmula universal:

> [!important] Fórmula universal de primer orden (excitación constante para $t \ge t_0$)
> Si el interruptor conmuta en $t = 0$, la respuesta para $t \ge 0$ suma el régimen permanente $x(\infty)$ y el transitorio exponencial. Por invarianza temporal, si la conmutación ocurre en $t = t_0$, basta sustituir $t$ por $(t - t_0)$ para $t \ge t_0$. Si parte del reposo ($x(t_0^-) = 0$), multiplica por el escalón unidad $u(t - t_0)$ ($0$ si $t < t_0$, $1$ si $t > t_0$).

$$
x(t) = \underbrace{\big(x(0^+) - x(\infty)\big)e^{-t/\tau}}_{\text{Régimen transitorio}} + \underbrace{x(\infty)}_{\text{Régimen permanente}} \qquad (t \ge 0)
$$

$$
x(t) = \big(x(t_0^+) - x(\infty)\big)e^{-(t - t_0)/\tau} + x(\infty) \qquad (t \ge t_0)
$$

![[assets/circuitos-de-primer-orden-rc-y-rl-respuesta-tau.svg]]

### Significado físico de $\tau$ y excitaciones variables

La constante de tiempo $\tau$ fija el ritmo exponencial de cualquier variable del circuito:
- **En $t = \tau$:** una descarga cae a $e^{-1} \approx 0.368$ ($37\%$) del valor inicial, mientras una carga recorre $1 - e^{-1} \approx 0.632$ ($63\%$) del salto. Además, la recta tangente en el origen corta al valor final exactamente en $t = \tau$.
- **En $t = 4\tau$:** la variación restante baja a $e^{-4} \approx 0.018$ ($2\%$) y la carga alcanza el $98\%$. En la práctica de ingeniería, el transitorio se da por extinguido entre $4\tau$ y $5\tau$ ($e^{-5} \approx 0.7\%$).

Si la excitación $g(t)$ **no es constante**, resolvemos $a_1 \frac{df(t)}{dt} + a_0 f(t) = g(t)$ sumando dos partes. Añadimos a la **solución homogénea** $f_h(t)$ (respuesta libre con $g(t) = 0$) una **solución particular** $f_p(t)$ (respuesta forzada con la forma de $g(t)$). En $f_h(t)$, $K$ es una constante ajustable y $s_1$ es la raíz característica de la ecuación:

$$
f(t) = f_h(t) + f_p(t), \qquad f_h(t) = K e^{s_1 t} \quad \text{con } a_0 + a_1 s_1 = 0 \implies s_1 = -\frac{a_0}{a_1} = -\frac{1}{\tau}
$$

En la tabla siguiente, $B$ es la amplitud de la excitación y $q$ su ritmo exponencial. Asimismo, $\omega$ es la frecuencia angular y $P$, $N$ son constantes por despejar:

| Excitación $g(t)$ | Forma de prueba para $f_p(t)$ | Notas de cálculo |
| :--- | :--- | :--- |
| Constante $B$ | $P$ | Al derivar $P$ da cero; resulta $P = B/a_0$ |
| Polinomio $B t^n$ | $P_n t^n + P_{n-1} t^{n-1} + \dots + P_1 t + P_0$ | Iguala coeficientes potencia a potencia |
| Exponencial $B e^{qt}$ | $P e^{qt}$ | Si $q = s_1$, multiplica la prueba por $t$: $P t e^{qt}$ |
| Sinusoide $B\cos(\omega t)$ o $B\sin(\omega t)$ | $P\cos(\omega t) + N\sin(\omega t)$ | Requiere incluir seno y coseno a la vez |

Primero sustituimos $f_p(t)$ en la ecuación completa para hallar sus coeficientes. Luego evaluamos la suma $f(t) = K e^{-t/\tau} + f_p(t)$ en $t = 0^+$ usando $f(0^+)$ y despejamos $K$.

### Perspectiva física: carga $q(t)$, fuerza electromotriz $\varepsilon$ y balance energético

Desde la física, el condensador suele describirse mediante su **carga instantánea** $q(t) = C v_C(t)$ (en culombios, $\text{C}$). La bobina sigue la ley de Faraday-Lenz de [[ley-de-faraday-lenz-y-autoinduccion]], donde cualquier cambio de corriente induce una tensión opuesta $\varepsilon_L = -L\,\frac{dI}{dt}$. La pila o generador aporta la **fuerza electromotriz** (f.e.m.) constante $\varepsilon$, es decir, la energía por unidad de carga en voltios ($\text{V}$):

- **Carga de un condensador** (descargado inicialmente, $q(0) = 0$, con carga final máxima $Q_0 = C\varepsilon$): sumando caídas de tensión en el lazo ($\varepsilon = R\,\frac{dq}{dt} + \frac{q}{C}$), la carga y la corriente ($I = dq/dt$) para $t \ge 0$ son:

$$
q(t) = Q_0\big(1 - e^{-t/(RC)}\big), \qquad I(t) = \frac{\varepsilon}{R}\,e^{-t/(RC)}
$$

- **Descarga de un condensador** (carga inicial $q(0) = Q_0$ sin generador): la ecuación $R\,\frac{dq}{dt} + \frac{q}{C} = 0$ da la caída exponencial:

$$
q(t) = Q_0\,e^{-t/(RC)}, \qquad I(t) = -\frac{Q_0}{RC}\,e^{-t/(RC)}
$$

- **Establecimiento y extinción en un circuito $RL$ serie:** con el generador conectado ($I(0) = 0$), el equilibrio $\varepsilon = R I + L\,\frac{dI}{dt}$ produce la misma constante de tiempo que en el caso paralelo, aquí notada $\tau_L = L/R$. Al retirar la batería cuando ya circula la corriente inicial $I_0$, queda $R I + L\,\frac{dI}{dt} = 0$. Entonces la energía magnética de la bobina sostiene la corriente:

$$
\text{Establecimiento: } I(t) = \frac{\varepsilon}{R}\big(1 - e^{-t/\tau_L}\big) \qquad \bigg| \qquad \text{Extinción: } I(t) = I_0\,e^{-t/\tau_L}
$$

Multiplicando la ecuación del lazo $RL$ por $I$ aparece el **balance instantáneo de potencias**. La potencia entregada por el generador ($\varepsilon I$) se divide en dos partes. Una parte se disipa como calor por efecto Joule en la resistencia ($R I^2$). La otra incrementa la energía magnética almacenada en el campo de la bobina ($L I\,\frac{dI}{dt} = \frac{d}{dt}\big(\frac{1}{2}LI^2\big)$).

> [!tip] La mitad exacta se pierde al cargar un condensador
> Supón que cargas un condensador descargado desde una fuente ideal $\varepsilon$ mediante una resistencia $R$. La fuente entrega un trabajo total $W_{\text{fuente}} = \int_0^\infty \varepsilon I(t)\,dt = \varepsilon Q_0 = C\varepsilon^2$. El condensador almacena como energía eléctrica $W_E = \frac{1}{2}C\varepsilon^2$. La otra mitad ($W_R = \frac{1}{2}C\varepsilon^2$) se pierde **siempre** como calor en la resistencia, sea cual sea $R$.

**Ejemplo resuelto (descarga y recarga $RC$ con cambio de fuente):** un condensador $C = 2$ microfaradios ($\mu\text{F}$, $2 \times 10^{-6}\text{ F}$) tiene tensión previa $v_C(0^-) = 10\text{ V}$. En $t = 0$ se conecta en serie con $R_{\text{TH}} = 5$ kilohmios ($\text{k}\Omega$, $5000\,\Omega$) y $V_g = 2\text{ V}$.

1. **Constante de tiempo y valores extremos:** calculamos $\tau = R_{\text{TH}} C = 0.01\text{ s}$ ($10$ milisegundos). Por continuidad, $v_C(0^+) = 10\text{ V}$. En $t \to \infty$ cesan los cambios ($dv_C/dt = 0 \implies i_C = 0$), así que $v_C(\infty) = V_g = 2\text{ V}$.
2. **Respuesta completa para $t \ge 0$:** aplicamos la fórmula universal (observa que $v_C$ baja de $10\text{ V}$ hacia $2\text{ V}$):

$$
v_C(t) = (10 - 2)e^{-t/0.01} + 2 = 2 + 8e^{-100t}\text{ V} \qquad (t \ge 0)
$$

3. **Corriente en el condensador (discontinua en $t = 0$):** aplicamos $i_C = C\,\frac{dv_C}{dt}$ o la ley de Ohm $(V_g - v_C)/R_{\text{TH}}$ en miliamperios ($\text{mA}$):

$$
i_C(t) = (2 \times 10^{-6})(-800 e^{-100t}) = \frac{2 - (2 + 8e^{-100t})}{5000} = -1.6 e^{-100t}\text{ mA} \qquad (t > 0)
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos al resolver circuitos de primer orden
> - **Aplicar $K = x(0^+)$ en lugar de despejar $K$ con $f_p(0^+)$:** nunca iguales $K$ a la condición inicial cuando hay excitación externa. Primero suma $f_h(t) + f_p(t)$ y solo entonces evalúa en $t = 0^+$ para despejar $K = f(0^+) - f_p(0^+)$.
> - **Usar una $R$ equivocada en $\tau$:** usa la resistencia de **Thévenin vista desde los bornes de $L$ o $C$ tras conmutar**. Apaga las fuentes independientes (tensión en cortocircuito, corriente en circuito abierto) y conserva las dependientes.
> - **Mezclar ZIR/ZSR con transitorio/permanente:** la respuesta libre $f_h(t)$ comparte forma exponencial con la respuesta con excitación nula (ZIR). Sin embargo, su amplitud $K$ incluye a $f_p(0^+)$ y no coincide con $I_0$ o $V_0$.

Si una red incluye varios condensadores o bobinas que pueden agruparse en serie o paralelo (como $C_{\text{eq}} = C_1 + C_2$), el orden efectivo sigue siendo uno. Si no pueden reducirse a un único elemento ni quedan desconectados, aparecen raíces dobles o complejas. Ese sistema pasa a ser de segundo orden o superior. Por último, con fuentes dependientes, $R_{\text{TH}}$ puede volverse negativa ($\tau < 0$). Entonces la exponencial $e^{t/|\tau|}$ crece sin límite para $t \ge 0$ y el circuito es **inestable** hasta saturar su alimentación.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** deduce la respuesta completa por superposición física (reposo más excitación nula) y mediante ecuaciones diferenciales ($f_h + f_p$). Destaca la interpretación de $\tau$, $4\tau$ y la traslación temporal $u(t - t_0)$.
- **Física General 1 (ETSIT-UPM):** estudia la carga y descarga del condensador con $q(t)$ y $Q_0 = C\varepsilon$, incluida la práctica de laboratorio de carga y descarga. Deduce el circuito $RL$ serie desde Faraday-Lenz con $\tau_L = L/R$ y analiza el balance energético entre generador, calor Joule y campo almacenado.
- **Señales y Sistemas / Electrónica Analógica:** reinterpreta $RC$ y $RL$ como filtros paso bajo o paso alto cuya frecuencia de corte (donde la señal empieza a atenuarse) vale $\omega_c = 1/\tau$. En electrónica digital, $\tau = R C$ fija el retardo máximo de conmutación entre niveles lógicos en puertas y pistas de cobre.

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define las leyes de $R$, $L$ y $C$ que originan la ecuación diferencial de primer orden.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Aporta las ecuaciones de LKV y LKI necesarias para reducir el lazo $RC$ o el nudo $RL$.
- [[teoremas-de-thevenin-y-norton]] — Permite comprimir cualquier red lineal arbitraria vista desde el elemento dinámico para obtener $R_{\text{TH}}$, $V_g$ o $I_g$.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Proporciona los valores iniciales $v_C(0^+)$ e $i_L(0^+)$, el valor final en continua $x(\infty)$ y el escalón unidad $u(t)$.
- [[fasores-impedancia-y-admitancia]] — Sustituye el tanteo diferencial sinusoidal por el método de fasores (complejos con amplitud y fase) tras apagarse el transitorio.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Extiende las ecuaciones diferenciales de primer orden al caso de segundo orden con bobina y condensador simultáneos, donde aparecen oscilaciones y resonancia.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Fundamenta las señales exponenciales y el escalón unidad $u(t)$ que describen la respuesta natural y forzada de circuitos de primer orden.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Interpreta los circuitos $RC$ y $RL$ descargados como sistemas lineales e invariantes (SLI) causales y estables cuya respuesta al impulso decae exponencialmente.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Generaliza la ecuación de primer orden y la descomposición ZSR/ZIR a ecuaciones diferenciales y en diferencias de orden $N$ bajo reposo inicial.
- [[enventanado-temporal-y-filtros-continuos]] — Reinterpreta el circuito $RC$ en frecuencia como filtro paso bajo de Butterworth de primer orden con corte a $-3\text{ dB}$ en $\omega_c = 1/RC$.
- [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]] — Resuelve en el dominio $s$ la respuesta completa (ZSR y ZIR) de redes de primer orden incorporando directamente $v_C(0^-)$ o $i_L(0^-)$.
- [[autovalores-autovectores-y-diagonalizacion]] — Interpreta el polo $-1/\tau$ y el modo natural exponencial $e^{-t/\tau}$ como el autovalor único del sistema en espacio de estados.
- [[limites-de-funciones-y-entornos]] — Fundamenta los límites laterales iniciales ($t \to 0^+$) y asintóticos ($t \to +\infty$) usados para fijar el arranque y el régimen permanente de redes dinámicas.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Aporta las primitivas logarítmicas y la regla de Barrow que resuelven la ecuación diferencial separable $\tau\frac{dx}{dt} + x = x(\infty)$ en el dominio temporal.
- [[conductores-en-equilibrio-y-capacidad]] — Caracteriza geométricamente la capacidad $C$ y la energía electrostática $\frac{1}{2}CV^2$ del condensador que participa en la respuesta $RC$.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Aporta la fuente de f.e.m. $\varepsilon$ y la resistencia física $R$ que impulsan y frenan la carga o descarga del condensador.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Origina la f.e.m. autoinducida $\varepsilon_L = -L\,dI/dt$ y la energía magnética $\frac{1}{2}LI^2$ que gobiernan el transitorio del circuito $RL$.
- [[map-circuitos-iacr]] — Completa el bloque de análisis temporal en el dominio del tiempo y prepara la transición al régimen sinusoidal permanente.
- [[map-fisica-fg1]] — Cierra el estudio físico de la carga y descarga de condensadores, el circuito $RL$ y el balance energético en Física General 1.

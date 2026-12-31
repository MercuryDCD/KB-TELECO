---
area: circuitos-y-electronica
subarea: acoplamiento-potencia-y-resonancia
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - potencia compleja
  - potencia activa
  - potencia reactiva
  - potencia aparente
  - factor de potencia
  - valor eficaz
  - valor cuadrático medio
  - RMS
  - propiedad aditiva de la potencia media
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[elementos-con-memoria-y-condiciones-iniciales]]"
  - "[[fasores-impedancia-y-admitancia]]"
updated: 2026-12-20
---

# Potencia Compleja y Valor Eficaz

En [[variables-electricas-y-elementos-basicos]] definimos la potencia instantánea y su promedio en el tiempo. Calcular esa integral cada ciclo resulta lento al trabajar con **fasores** (números complejos que representan ondas) de [[fasores-impedancia-y-admitancia]] y almacenes de [[elementos-con-memoria-y-condiciones-iniciales]]. La **potencia compleja** y el **valor eficaz** condensan en álgebra directa cuánta potencia se disipa en calor y cuánta energía oscila sin consumirse. Estas magnitudes miden el rendimiento de las líneas, permiten sumar potencias entre frecuencias distintas y preparan la adaptación de cargas.

## Intuición e Invariante

En corriente alterna sinusoidal, la potencia compleja separa la energía consumida de la que oscila con los campos. El valor eficaz mide la señal continua equivalente que produciría exactamente el mismo calentamiento medio en una resistencia.

Recuerda de [[variables-electricas-y-elementos-basicos]] que una resistencia convierte la energía en calor sin devolverla. En cambio, las bobinas y condensadores de [[elementos-con-memoria-y-condiciones-iniciales]] almacenan energía temporalmente en sus campos. Recuerda también de [[fasores-impedancia-y-admitancia]] que toda onda sinusoidal estable queda descrita por su amplitud máxima y su ángulo de fase.

Piensa en empujar un carro pesado por un pasillo recto. Si empujas en la dirección del avance, toda tu fuerza realiza trabajo útil. Si empujas en diagonal contra la pared, solo la componente paralela mueve el carro. La fuerza lateral solo cansa tus brazos sin avanzar. Asimismo, para medir cuánto calienta una corriente oscilante, la comparamos con una batería continua fija que genere igual calor en la misma estufa.

Por ejemplo, un enchufe doméstico tiene picos cercanos a $325$ voltios ($\text{V}$), pero calienta igual que una pila continua de $230\text{ V}$ (su **valor eficaz**). Un radiador puro de $10$ amperios ($\text{A}$) eficaces consume $2300$ vatios ($\text{W}$) útiles. En cambio, un motor con bobinas devuelve parte de la energía cada cuarto de ciclo para vaciar su campo magnético. Así consume menos potencia media aunque circule la misma corriente por el cable.

Dos invariantes rigen este equilibrio energético. Primero, una red pasiva jamás produce potencia media neta, aunque en algunos tramos devuelva energía almacenada al generador. Segundo, cuando conviven varias frecuencias, las potencias instantáneas no pueden sumarse por separado (*superposición*), pero las potencias medias sí se suman con exactitud.

## Formalismo Canónico

Analizamos una red lineal en **régimen permanente sinusoidal (RPS)** (onda alterna estable) bajo convenio pasivo ($i$ entra por $+$ de $v$). Sea $T$ el periodo (duración de un ciclo) y $\omega = 2\pi/T$ la pulsación en radianes por segundo ($\text{rad/s}$). Representamos $v(t)$ e $i(t)$ mediante sus amplitudes máximas o de pico $V_m, I_m$ y fases iniciales $\varphi_V, \varphi_I$. Sus fasores valen $V = V_m e^{j\varphi_V}$ e $I = I_m e^{j\varphi_I}$, donde $j = \sqrt{-1}$ y $\operatorname{Re}[\cdot]$ toma la **parte real**:

$$
v(t) = V_m\cos(\omega t + \varphi_V) = \operatorname{Re}\big[V e^{j\omega t}\big], \qquad i(t) = I_m\cos(\omega t + \varphi_I) = \operatorname{Re}\big[I e^{j\omega t}\big]
$$

### Potencia instantánea, potencia media y factor de potencia

Aplicamos la identidad $2\cos\alpha\cos\beta = \cos(\alpha - \beta) + \cos(\alpha + \beta)$ al producto $p(t) = v(t)i(t)$. Así aparece un término constante y una onda a frecuencia doble ($2\omega$):

$$
p(t) = v(t)i(t) = \frac{1}{2}V_m I_m\cos(\varphi_V - \varphi_I) + \frac{1}{2}V_m I_m\cos(2\omega t + \varphi_V + \varphi_I)
$$

El término oscilante en $2\omega$ tiene integral nula en un ciclo completo $T$. Al promediar queda la **potencia media** $P_{\text{av}}$ (subíndice del inglés *average*), también llamada **potencia activa** $P$. Aquí $\theta = \varphi_V - \varphi_I$ es el ángulo de la **impedancia** $Z(j\omega) = R(\omega) + jX(\omega)$ (oposición compleja con parte real resistencia $R$ y parte imaginaria reactancia $X$):

$$
P = P_{\text{av}} = \frac{1}{T}\int_{0}^{T} p(t)\,dt = \frac{1}{2}V_m I_m\cos(\varphi_V - \varphi_I) = \frac{1}{2}V_m I_m\cos\theta
$$

El cociente $\cos\theta = \frac{R(\omega)}{|Z(j\omega)|}$ se llama **factor de potencia** (fp). Fija qué proporción de $V_m I_m$ se convierte en trabajo real. Variar la fase $\theta$ manteniendo fijo el módulo $|Z|$ cambia directamente la potencia media entregada.

### Potencia compleja $S$ y condiciones de pasividad

Definimos la **potencia compleja** $S$ multiplicando $V$ por el **complejo conjugado** $I^* = I_m e^{-j\varphi_I}$ (que invierte el signo de la fase o parte imaginaria). Esta conjugación hace que aparezca la diferencia $\varphi_V - \varphi_I$ en el exponente. Los operadores $\operatorname{Re}[\cdot]$ e $\operatorname{Im}[\cdot]$ extraen la parte real y la parte imaginaria respectivamente:

> [!note] Potencia compleja, activa, reactiva y aparente (fasores de pico)
> Para fasores de pico $V$ e $I$ con desfase $\theta = \varphi_V - \varphi_I$:
> - **Potencia compleja $S$** (voltamperios, $\text{VA}$): $S = P + jQ$, cuyo módulo $|S| = \frac{1}{2}V_m I_m$ es la **potencia aparente**.
> - **Potencia activa o media $P = P_{\text{av}} = \operatorname{Re}[S]$** (vatios, $\text{W}$): potencia neta consumida o disipada.
> - **Potencia reactiva $Q = \operatorname{Im}[S]$** (voltiamperios reactivos, $\text{var}$): amplitud del intercambio oscilante de energía con los campos.

$$
S = \frac{1}{2} V\,I^* = \frac{1}{2}V_m I_m e^{j(\varphi_V - \varphi_I)} = \underbrace{\frac{1}{2}V_m I_m\cos(\varphi_V - \varphi_I)}_{P = P_{\text{av}}\text{ (W)}} + j\,\underbrace{\frac{1}{2}V_m I_m\sin(\varphi_V - \varphi_I)}_{Q\text{ (var)}}
$$

Sustituyendo $V = Z(j\omega)I$ o $I = Y(j\omega)V$ (donde $Y = 1/Z = G + jB$ es la **admitancia** o facilidad de paso, con conductancia $G$ y susceptancia $B$), y usando $I I^* = I_m^2$, obtenemos:

$$
P = \operatorname{Re}[S] = \frac{1}{2}I_m^2\operatorname{Re}\big[Z(j\omega)\big] = \frac{1}{2}V_m^2\operatorname{Re}\big[Y(j\omega)\big], \qquad Q = \operatorname{Im}[S] = \frac{1}{2}I_m^2\operatorname{Im}\big[Z(j\omega)\big] = -\frac{1}{2}V_m^2\operatorname{Im}\big[Y(j\omega)\big]
$$

En cualquier red pasiva de resistencias, bobinas y condensadores ($RLC$), la potencia media cumple $P_{\text{av}} \ge 0$ para todo $\omega$. Esto equivale a exigir $\operatorname{Re}[Z(j\omega)] \ge 0$ y $\operatorname{Re}[Y(j\omega)] \ge 0$. Geométricamente, ambos ángulos quedan confinados al semiplano derecho: $|\angle Z(j\omega)| \le \frac{\pi}{2}$ y $|\angle Y(j\omega)| \le \frac{\pi}{2}$.

![[assets/potencia-compleja-y-valor-eficaz-triangulo-y-rms.svg]]

### Propiedad aditiva de la potencia media entre frecuencias

Consideremos dos frecuencias distintas ($\omega_1 \neq \omega_2$), con $i(t) = I_{1m}\cos(\omega_1 t + \varphi_1) + I_{2m}\cos(\omega_2 t + \varphi_2)$ y $v(t) = V_{1m}\cos(\omega_1 t + \phi_1) + V_{2m}\cos(\omega_2 t + \phi_2)$. Al multiplicar $v(t)i(t)$ surgen términos cruzados a frecuencias $\omega_1 + \omega_2$ y $\omega_1 - \omega_2$. Por esa razón, **la potencia instantánea no es aditiva**: $p(t) \neq p_1(t) + p_2(t)$.

Sin embargo, dichos términos cruzados se promedian siempre a cero. Si $\omega_1$ y $\omega_2$ son **armónicas** (múltiplos enteros con periodos $T_1, T_2$), existe un periodo común $T_c = \operatorname{mcm}(T_1, T_2) = n_1 T_1 = n_2 T_2$ (mínimo común múltiplo, con enteros positivos $n_1, n_2$). En $T_c$ todas las oscilaciones cruzadas completan ciclos exactos. Si no son armónicas ($n_1 T_1 \neq n_2 T_2$ para todo entero positivo $n_1, n_2$, es decir, cociente $\omega_1/\omega_2$ irracional), el promedio límite cuando $T \to \infty$ las anula igual:

$$
P_{\text{av}} = \frac{1}{T_c}\int_0^{T_c} p(t)\,dt \quad (\text{armónicas}), \qquad P_{\text{av}} = \lim_{T\to\infty}\frac{1}{T}\int_0^T p(t)\,dt \quad (\text{no armónicas}) \quad \Longrightarrow \quad P_{\text{av}} = P_{\text{av}1} + P_{\text{av}2} \quad (\omega_1 \neq \omega_2)
$$

### Valor eficaz o cuadrático medio (RMS)

El **valor eficaz** $A_{\text{ef}}$ (o **RMS**, del inglés *Root Mean Square*) equivale a una señal continua con igual calentamiento medio en $R$. Igualando $\frac{1}{T}\int_0^T R\,i^2(t)\,dt = R\,I_{\text{ef}}^2$, obtenemos la raíz cuadrada de la media del cuadrado:

$$
A_{\text{ef}} = A_{\text{rms}} = \sqrt{\frac{1}{T}\int_{0}^{T} a^2(t)\,dt}
$$

Si la señal no es periódica (o suma frecuencias no armónicas), sustituimos $\frac{1}{T}\int_0^T$ por el límite $\lim_{T\to\infty}\frac{1}{T}\int_0^T$. Llamamos $\tilde{V}_{\text{ef}} = V/\sqrt{2}$ e $\tilde{I}_{\text{ef}} = I/\sqrt{2}$ a los fasores eficaces complejos, cuyos módulos escalares son $V_{\text{ef}} = |\tilde{V}_{\text{ef}}|$ e $I_{\text{ef}} = |\tilde{I}_{\text{ef}}|$.

> [!tip] Valores eficaces habituales y potencia sin factor $1/2$
> - **Sinusoide** $A_m\cos(\omega t + \theta)$: $A_{\text{ef}} = \frac{A_m}{\sqrt{2}} \approx 0.707\,A_m$.
> - **Rampa o diente de sierra** $A_m\frac{t}{T}$ en $[0, T)$: $A_{\text{ef}} = \frac{A_m}{\sqrt{3}} \approx 0.577\,A_m$.
> - **Onda cuadrada simétrica** entre $+A_m$ y $-A_m$: $A_{\text{ef}} = A_m$.
> - **Suma de frecuencias distintas ($\omega_k$ diferentes):** por aditividad en $R$, $A_{\text{ef}} = \sqrt{\sum_k A_{k,\text{ef}}^2}$.
> - **Potencia con fasores eficaces:** $S = \tilde{V}_{\text{ef}}\,\tilde{I}_{\text{ef}}^*$, $P = V_{\text{ef}}I_{\text{ef}}\cos\theta = I_{\text{ef}}^2 R$ y $Q = V_{\text{ef}}I_{\text{ef}}\sin\theta$.

### Potencia y energía media en $R$, $L$ y $C$ en RPS

Evaluamos $p(t)$ y las energías almacenadas magnética $W_M(t) = \frac{1}{2}L\,i^2(t)$ y eléctrica $W_E(t) = \frac{1}{2}C\,v^2(t)$ sobre un periodo en régimen sinusoidal:

| Elemento | Potencia instantánea $p(t)$ | Potencia media $P_{\text{av}}$ | Potencia reactiva $Q$ | Energía media almacenada $W_{\text{av}}$ |
| :--- | :--- | :--- | :--- | :--- |
| **Resistencia $R$** | $\frac{1}{2}R I_m^2\big[1 + \cos(2\omega t + 2\varphi_I)\big]$ | $\frac{1}{2}I_m^2 R = \frac{1}{2}\frac{V_m^2}{R} = I_{\text{ef}}^2 R$ | $0$ | $0$ (no almacena) |
| **Bobina $L$** | $\frac{1}{2}\omega L I_m^2\cos\big(2\omega t + 2\varphi_I + \frac{\pi}{2}\big)$ | $0$ | $+\frac{1}{2}\omega L I_m^2 = \omega L I_{\text{ef}}^2 > 0$ | $W_{M,\text{av}} = \frac{1}{4}L I_m^2 = \frac{1}{2}L I_{\text{ef}}^2$ |
| **Condensador $C$** | $\frac{1}{2}\omega C V_m^2\cos\big(2\omega t + 2\varphi_V + \frac{\pi}{2}\big)$ | $0$ | $-\frac{1}{2}\omega C V_m^2 = -\omega C V_{\text{ef}}^2 < 0$ | $W_{E,\text{av}} = \frac{1}{4}C V_m^2 = \frac{1}{2}C V_{\text{ef}}^2$ |

Como $Q_L > 0$ y $Q_C < 0$ tienen signos opuestos, un condensador en paralelo compensa la potencia reactiva de una bobina sin alterar $P$.

**Ejemplo resuelto (cálculo de $S$, $P$, $Q$ y valores eficaces):** una fuente sinusoidal $v(t) = 100\cos(1000t)\text{ V}$ alimenta una impedancia inductiva $Z = 6 + j8\,\Omega$.

1. *Fasor de tensión, módulo de $Z$ y corriente:* tenemos $V = 100\angle 0^\circ\text{ V}$, $|Z| = \sqrt{6^2 + 8^2} = 10\,\Omega$ y $\theta = \arctan(8/6) \approx 53.13^\circ$. El fasor de corriente vale:

$$
I = \frac{V}{Z} = \frac{100\angle 0^\circ}{10\angle 53.13^\circ} = 10\angle -53.13^\circ\text{ A}
$$

2. *Potencia compleja con fasores de pico:* conjugamos $I$ ($I^* = 10\angle +53.13^\circ\text{ A}$):

$$
S = \frac{1}{2} V\,I^* = \frac{1}{2}(100\angle 0^\circ)(10\angle 53.13^\circ) = 500\angle 53.13^\circ\text{ VA} = 300 + j400\text{ VA}
$$

La potencia activa vale $P = 300\text{ W}$ y la reactiva $Q = 400\text{ var}$. El factor de potencia es $\cos(53.13^\circ) = 0.6$ (en retraso o inductivo).

3. *Verificación mediante valores eficaces:* sus módulos eficaces valen $V_{\text{ef}} = \frac{100}{\sqrt{2}}\text{ V}$ e $I_{\text{ef}} = \frac{10}{\sqrt{2}}\text{ A}$. En $R = 6\,\Omega$, resulta $P = I_{\text{ef}}^2 R = 50 \cdot 6 = 300\text{ W}$. En la reactancia $X = 8\,\Omega$, resulta $Q = I_{\text{ef}}^2 X = 50 \cdot 8 = 400\text{ var}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con potencia compleja y valor eficaz
> - **Olvidar el conjugado $I^*$ en $S$:** calcular $\frac{1}{2}VI$ suma las fases ($\varphi_V + \varphi_I$) en lugar de restarlas y arruina $P$ y $Q$.
> - **Mezclar fasores de pico y eficaces:** con amplitudes máximas $V_m, I_m$ el factor $\frac{1}{2}$ es obligatorio. Con fasores eficaces ese $\frac{1}{2}$ desaparece ($S = \tilde{V}_{\text{ef}}\tilde{I}_{\text{ef}}^*$).
> - **Sumar potencias medias a la misma frecuencia:** $P_{\text{av}} = P_{\text{av}1} + P_{\text{av}2}$ exige $\omega_1 \neq \omega_2$ (o **componentes ortogonales**, ondas cuyo producto medio en un ciclo es cero). Con igual $\omega$, suma primero tensiones o corrientes y calcula después $P$.
> - **Confundir $P_{\text{av}} \ge 0$ con $p(t) \ge 0$:** en una red pasiva de resistencia y bobina ($RL$), $p(t)$ se vuelve negativa dos veces por ciclo al devolver energía magnética al generador.

Aunque la potencia reactiva $Q$ tiene media nula y no realiza trabajo útil en la carga, tampoco es gratuita. Entregar igual $P$ con un factor de potencia $\cos\theta$ bajo exige mayor corriente eficaz: $I_{\text{ef}} = \frac{P}{V_{\text{ef}}\cos\theta}$. Ese exceso de corriente calienta la línea de distribución ($P_{\text{cable}} = I_{\text{ef}}^2 R_{\text{línea}}$) y obliga a sobredimensionar cables y transformadores.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** usa fasores de pico ($V_m, I_m$) y denota la **potencia compleja** con $P = \frac{1}{2}VI^*$. Llama $P_{\text{av}} = \operatorname{Re}[P]$ a la potencia activa y $\operatorname{Im}[P]$ a la reactiva (en $\text{VAr}$). Esta base usa $S = P + jQ$ ($P = P_{\text{av}}$ activa y $Q$ reactiva) para evitar ambigüedades entre potencia compleja y activa.
- **Electrotecnia y Máquinas Eléctricas:** trabaja directamente con fasores eficaces para escribir $S = \tilde{V}_{\text{ef}}\tilde{I}_{\text{ef}}^*$ sin factores $1/2$. Además aplica condensadores en paralelo ($Q_C < 0$) para compensar motores inductivos ($Q_L > 0$) y corregir el factor de potencia.
- **Señales y Sistemas:** interpreta $A_{\text{ef}}^2 = \frac{1}{T}\int_0^T a^2(t)\,dt$ como la potencia media normalizada sobre $1\,\Omega$. La aditividad entre frecuencias distintas corresponde al teorema de Parseval (descomposición en frecuencias independientes que no interfieren en la potencia media).

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Introduce la potencia instantánea $p(t) = v(t)i(t)$, el convenio pasivo, la potencia media $P_{\text{av}}$ y las energías $W_M, W_E$.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Explica cómo bobinas y condensadores almacenan energía temporalmente en sus campos, dando lugar a $Q \neq 0$ y $p(t) < 0$ en partes del ciclo.
- [[fasores-impedancia-y-admitancia]] — Define los fasores $V, I$, la impedancia $Z(j\omega) = R + jX$ y la admitancia $Y(j\omega) = G + jB$ sobre los que se calcula $S = P + jQ$.
- [[bobinas-acopladas-y-transformador-ideal]] — Muestra cómo un transformador ideal transfiere la potencia compleja sin pérdidas ni almacenamiento ($S_1 + S_2 = 0$).
- [[maxima-transferencia-de-potencia-y-everitt]] — Maximiza la potencia media entregada a la carga igualando resistencias y conjugando la impedancia del generador $Z_g$ ($Z_L = Z_g^*$).
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Usa la potencia media $P_{\text{av}}$ y las energías medias almacenadas para definir el factor de calidad $Q$ (distinto de la potencia reactiva).
- [[energia-potencia-y-parametros-de-senal]] — Generaliza la potencia media y el valor eficaz normalizados sobre $1\,\Omega$ para clasificar cualquier señal continua o discreta en el dominio del tiempo.
- [[producto-interno-norma-y-cauchy-schwarz]] — Explica el factor de potencia $\cos\varphi$ entre fasores de tensión y corriente como el ángulo inducido por el producto escalar en el plano real.
- [[map-circuitos-iacr]] — Ubica la potencia compleja y el valor eficaz dentro del bloque de acoplamiento, potencia y resonancia.

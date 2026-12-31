---
area: circuitos-y-electronica
subarea: acoplamiento-potencia-y-resonancia
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - resonancia eléctrica
  - circuito resonante serie
  - circuito resonante paralelo
  - factor de calidad
  - factor de amortiguamiento
  - respuesta en frecuencia
  - función de transferencia
  - ancho de banda a 3 dB
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[leyes-de-kirchhoff-y-topologia-circuital]]"
  - "[[elementos-con-memoria-y-condiciones-iniciales]]"
  - "[[circuitos-de-primer-orden-rc-y-rl]]"
  - "[[fasores-impedancia-y-admitancia]]"
  - "[[potencia-compleja-y-valor-eficaz]]"
updated: 2026-12-20
---

# Resonancia y Respuesta en Frecuencia RLC

Al unir una resistencia, una bobina y un condensador ($RLC$) de [[variables-electricas-y-elementos-basicos]], el circuito suma dos almacenes independientes de [[elementos-con-memoria-y-condiciones-iniciales]]. A diferencia de los sistemas exponenciales de [[circuitos-de-primer-orden-rc-y-rl]], aquí la energía rebota entre el campo magnético y el eléctrico. Ese vaivén alcanza el equilibrio en **resonancia** dentro de [[fasores-impedancia-y-admitancia]] (ondas alternas con complejos) y [[potencia-compleja-y-valor-eficaz]] (balance energético medio). Al barrer la frecuencia de entrada, la **función de transferencia** mide cómo filtra la red y habilita osciladores y receptores de telecomunicación.

## Intuición e Invariante

Un circuito resonante combina resistencia, bobina y condensador. Entra en resonancia cuando la bobina y el condensador compensan exactamente sus retrasos opuestos a una frecuencia propia. Ese equilibrio conecta directamente las oscilaciones amortiguadas en el tiempo con la selectividad estrecha de un filtro en frecuencia.

Recuerda de [[elementos-con-memoria-y-condiciones-iniciales]] que la bobina guarda energía magnética y el condensador eléctrica, mientras [[leyes-de-kirchhoff-y-topologia-circuital]] conserva corrientes y tensiones. De [[circuitos-de-primer-orden-rc-y-rl]], un único almacén de energía evoluciona sin oscilar. Además, [[fasores-impedancia-y-admitancia]] muestra que bobina y condensador giran la fase en sentidos opuestos, y [[potencia-compleja-y-valor-eficaz]] separa la energía disipada de la oscilante.

Imagina empujar a un niño en un columpio. El columpio tiene un ritmo propio al que sube y baja de forma natural, intercambiando altura y velocidad en cada vaivén. Si lo empujas justo a ese ritmo, cada pequeño impulso se suma y logra un balanceo enorme. Si empujas demasiado rápido o demasiado lento, desacompasas el movimiento y apenas sube. El rozamiento del aire decide cuántas oscilaciones da antes de pararse si dejas de empujar.

Por ejemplo, cuando sintonizas una emisora de radio a $100$ megahercios ($\text{MHz}$), la antena capta cientos de señales a la vez. Un circuito con bobina y condensador entra en resonancia solo alrededor de $100\text{ MHz}$ y deja pasar esa emisora casi íntegra. Al mismo tiempo, bloquea o atenúa las frecuencias vecinas para evitar interferencias.

Dos invariantes unen el tiempo, la frecuencia y la energía. Primero, la energía total guardada entre bobina y condensador permanece constante en resonancia: toda la que sale de uno entra en el otro. Segundo, cuanto menos frena la resistencia, más tarda la oscilación en apagarse en el tiempo. En paralelo, esa baja pérdida estrecha mucho la banda de frecuencias que deja pasar.

## Formalismo Canónico

Conectamos una resistencia $R$ en ohmios ($\Omega$) con una bobina $L$ en henrios ($\text{H}$) y un condensador $C$ en faradios ($\text{F}$). A veces usamos la conductancia inversa $G = 1/R$ en siemens ($\text{S}$). Definimos tres parámetros universales que resumen el circuito en el tiempo y en la frecuencia:
- **Pulsación natural no amortiguada ($\omega_0$, en radianes por segundo, $\text{rad/s}$):** vale $\omega_0 = \frac{1}{\sqrt{LC}}$ (o frecuencia natural $f_0 = \frac{\omega_0}{2\pi}$ en hercios, $\text{Hz}$).
- **Factor de calidad ($Q$, adimensional):** mide cuánta energía almacena el circuito frente a la que disipa en cada ciclo.
- **Factor de amortiguamiento ($\zeta$, letra griega zeta, adimensional):** mide cuánto frena la resistencia respecto al **umbral crítico** ($R_{\text{crítica}}$ o $G_{\text{crítica}}$). Ese umbral separa el retorno suave de la oscilación y cumple siempre $Q = \frac{1}{2\zeta}$.

### Dinámica en el dominio del tiempo y tipos de amortiguamiento

Aplicamos la Ley de Corrientes de Kirchhoff (LKI, suma nula en un nudo) al **circuito paralelo**. Este tiene fuente de corriente $I_g(t)$, corriente $i_L(t)$ en la bobina y tensión común $v(t) = L\frac{di_L}{dt}$. De forma simétrica (**dualmente**), aplicamos la Ley de Tensiones (LKV, suma nula en un lazo) de [[leyes-de-kirchhoff-y-topologia-circuital]] al **circuito serie**. Este tiene fuente $V_g(t)$, tensión $v_C(t)$ en el condensador y corriente común $i(t) = C\frac{dv_C}{dt}$:

$$
I_g(t) = i_L(t) + GL\frac{di_L(t)}{dt} + LC\frac{d^2 i_L(t)}{dt^2} \quad \Longleftrightarrow \quad \omega_0^2 I_g(t) = \frac{d^2 i_L(t)}{dt^2} + \frac{\omega_0}{Q}\frac{di_L(t)}{dt} + \omega_0^2 i_L(t)
$$

$$
V_g(t) = v_C(t) + RC\frac{dv_C(t)}{dt} + LC\frac{d^2 v_C(t)}{dt^2} \quad \Longleftrightarrow \quad \omega_0^2 V_g(t) = \frac{d^2 v_C(t)}{dt^2} + \frac{\omega_0}{Q}\frac{dv_C(t)}{dt} + \omega_0^2 v_C(t)
$$

> [!note] Parámetros canónicos de los circuitos resonantes paralelo y serie
> | Magnitud | Circuito $RLC$ paralelo ($G, L, C$) | Circuito $RLC$ serie ($R, L, C$) |
> | :--- | :--- | :--- |
> | **Pulsación de resonancia $\omega_0$** | $\frac{1}{\sqrt{LC}}$ | $\frac{1}{\sqrt{LC}}$ |
> | **Factor de amortiguamiento $\zeta$** | $\frac{G}{G_{\text{crítica}}} = \frac{G}{2}\sqrt{\frac{L}{C}} = \frac{1}{2R}\sqrt{\frac{L}{C}}$ | $\frac{R}{R_{\text{crítica}}} = \frac{R}{2}\sqrt{\frac{C}{L}}$ |
> | **Factor de calidad $Q = \frac{1}{2\zeta}$** | $\omega_0 \frac{C}{G} = \omega_0 R C = \frac{R}{\omega_0 L}$ | $\omega_0 \frac{L}{R} = \frac{1}{\omega_0 R C}$ |

Apagamos la fuente ($I_g = 0$ o $V_g = 0$) para estudiar la **respuesta libre** (evolución sin excitación externa) probando exponenciales $e^{st}$. Aquí $s = \sigma + j\omega$ es la frecuencia compleja: $\sigma$ mide el decaimiento exponencial, $\omega$ la pulsación y $j = \sqrt{-1}$ la unidad imaginaria. Ambas topologías comparten esta **ecuación característica**:

$$
s^2 + \frac{\omega_0}{Q}s + \omega_0^2 = s^2 + 2\zeta\omega_0 s + \omega_0^2 = 0
$$

Sus dos raíces $s_{1,2}$ (**frecuencias naturales** o **polos**, raíces del denominador) deciden cómo decae la energía en el tiempo:
1. **Amortiguamiento supercrítico o sobreamortiguado ($\zeta > 1$, $Q < \frac{1}{2}$):** dos raíces reales negativas distintas; vuelve al reposo sin oscilar mediante suma de dos exponenciales:

$$
s_{1,2} = -\zeta\omega_0 \pm \omega_0\sqrt{\zeta^2 - 1} = -\frac{\omega_0}{2Q} \pm \omega_0\sqrt{\frac{1}{4Q^2} - 1}
$$

2. **Amortiguamiento crítico ($\zeta = 1$, $Q = \frac{1}{2}$):** una raíz real doble $s_{1,2} = -\omega_0$; es el retorno más rápido posible al equilibrio sin llegar a rebasar ni oscilar.
3. **Amortiguamiento subcrítico o subamortiguado ($\zeta < 1$, $Q > \frac{1}{2}$):** dos raíces **complejas conjugadas** (igual parte real y parte imaginaria opuesta). En el **plano $s$** (ejes $\sigma$ y $\omega$) dibujan un semicírculo de radio $|s_1| = |s_2| = \omega_0$ y oscilan decreciendo:

$$
s_{1,2} = -\zeta\omega_0 \pm j\omega_0\sqrt{1 - \zeta^2} = -\frac{\omega_0}{2Q} \pm j\omega_0\sqrt{1 - \frac{1}{4Q^2}} \qquad \big(|s_1| = |s_2| = \omega_0\big)
$$

### Resonancia en el dominio de la frecuencia y equilibrio energético

Pasamos ahora al **régimen permanente sinusoidal (RPS)** (onda alterna estable tras extinguirse el transitorio). Representamos las ondas mediante **fasores de pico** $I_g, V, I$ (números complejos con amplitud máxima y ángulo de fase) y cambiamos derivadas por $j\omega$. En paralelo sumamos **admitancias** (facilidad de paso) $Y(j\omega) = G(\omega) + jB(\omega)$, con parte real $G$ y parte imaginaria **susceptancia** $B$. En serie sumamos **impedancias** (oposición compleja) $Z(j\omega) = R(\omega) + jX(\omega)$, con parte real $R$ y parte imaginaria **reactancia** $X$:

$$
Y_{\text{paralelo}}(j\omega) = G + j\left(\omega C - \frac{1}{\omega L}\right), \qquad Z_{\text{serie}}(j\omega) = R + j\left(\omega L - \frac{1}{\omega C}\right)
$$

La **resonancia** ocurre en $\omega_0$, donde las **partes imaginarias** $\operatorname{Im}[Z]$ y $\operatorname{Im}[Y]$ se anulan a la vez:

$$
\operatorname{Im}\big[Z_{\text{eq}}(j\omega_0)\big] = 0 \quad \Longleftrightarrow \quad \operatorname{Im}\big[Y_{\text{eq}}(j\omega_0)\big] = 0 \quad \Longrightarrow \quad \omega_0 = \frac{1}{\sqrt{LC}}
$$

En el circuito paralelo, la **parte real** $\operatorname{Re}[Y] = G$ es fija y $B(\omega) = \omega C - \frac{1}{\omega L}$ cruza cero en $\omega_0$. Su **lugar geométrico** (curva dibujada en el plano complejo $Y$) es una recta vertical a distancia $G$. Al invertir $Z(j\omega) = \frac{1}{Y(j\omega)} = \frac{G}{G^2 + B^2(\omega)} + j\frac{-B(\omega)}{G^2 + B^2(\omega)}$ y eliminar $B(\omega)$, la impedancia describe una circunferencia en el plano $Z$:

$$
\left(\operatorname{Re}[Z] - \frac{1}{2G}\right)^2 + \big(\operatorname{Im}[Z]\big)^2 = \left(\frac{1}{2G}\right)^2
$$

Su centro está en $\left(\frac{1}{2G}, 0\right)$ y su radio vale $\frac{1}{2G}$. Pasa por el origen cuando $\omega = 0$ o $\omega \to \infty$, y alcanza su máximo real $Z(j\omega_0) = R = 1/G$ en resonancia. Por dualidad, en el circuito serie la impedancia traza la recta vertical $\operatorname{Re}[Z] = R$, cuyo módulo mínimo ocurre en resonancia ($Z(j\omega_0) = R$).

Para entender físicamente $Q$, evaluamos las energías eléctrica $W_E(t) = \frac{1}{2}Cv_C^2(t)$ y magnética $W_M(t) = \frac{1}{2}Li_L^2(t)$ justo en $\omega = \omega_0$. En el paralelo con $V = V_m e^{j\varphi_V}$ (amplitud máxima $V_m$ y fase inicial $\varphi_V$), tenemos $v_C(t) = V_m\cos(\omega_0 t + \varphi_V)$. La corriente en la bobina vale $i_L(t) = \operatorname{Re}\big[\frac{V}{j\omega_0 L}e^{j\omega_0 t}\big] = \frac{V_m}{\omega_0 L}\sin(\omega_0 t + \varphi_V)$. Usando $\omega_0^2 L C = 1$ y $\cos^2 + \sin^2 = 1$, sumamos ambas energías:

$$
W(t) = W_E(t) + W_M(t) = \frac{1}{2}C V_m^2\cos^2(\omega_0 t + \varphi_V) + \frac{1}{2}L\frac{V_m^2}{\omega_0^2 L^2}\sin^2(\omega_0 t + \varphi_V) = \frac{1}{2}C V_m^2
$$

> [!important] Leyes energéticas universales en resonancia ($\omega = \omega_0$)
> - **Energía total constante:** $W(t)$ no cambia en el tiempo. Bobina y condensador intercambian energía sin pedir **potencia reactiva** (potencia oscilante sin consumo, $Q_{\text{reactiva}} = 0$) a la fuente.
> - **Equipartición de medias:** las medias temporales (subíndice $\text{av}$, de *average*) eléctrica y magnética son iguales ($W_{E,\text{av}} = W_{M,\text{av}} = \frac{1}{4}C V_m^2 = \frac{1}{2}W$).
> - **Definición energética de $Q$:** une la energía almacenada con la potencia media disipada $P_{\text{av}}$ ($\frac{1}{2}G V_m^2$ en paralelo o $\frac{1}{2}R I_m^2$ en serie, con amplitud de corriente $I_m$).
> - **Amplificación interna por $Q$:** sus módulos internos crecen $Q$ veces: $|I_L| = |I_C| = Q|I_g|$ en paralelo, y $|V_L| = |V_C| = Q|V_g|$ en serie.

$$
Q = \omega_0\,\frac{\text{Energía total almacenada}}{\text{Potencia media disipada}} = \omega_0\,\frac{2\,W_{E,\text{av}}}{P_{\text{av}}} = \omega_0\,\frac{2\,W_{M,\text{av}}}{P_{\text{av}}}
$$

### Función de transferencia $H(j\omega)$, respuesta en frecuencia y ancho de banda

Una **función de transferencia** $H(j\omega)$ es el cociente complejo entre un fasor de salida y uno de entrada en RPS. En el paralelo tomamos como salida $I_G = G V$ frente a $I_g$ (análogo a $\frac{V_R}{V_g} = R Y_{\text{serie}}(j\omega)$ en serie). Así resulta un **filtro paso banda** (deja pasar una franja de frecuencias y atenúa el resto) de ganancia unidad en $\omega_0$:

$$
H(j\omega) = \frac{I_G}{I_g} = G\,Z_{\text{paralelo}}(j\omega) = \frac{1}{1 + j\,Q\left(\frac{\omega}{\omega_0} - \frac{\omega_0}{\omega}\right)} = \frac{j\frac{\omega_0}{Q}\omega}{-\omega^2 + j\frac{\omega_0}{Q}\omega + \omega_0^2}
$$

Separamos su módulo $|H(j\omega)|$ y su ángulo de fase $\angle H(j\omega)$ (idéntico al ángulo de $Z_{\text{paralelo}}(j\omega)$, confinado entre $-\frac{\pi}{2}$ y $+\frac{\pi}{2}$):

$$
|H(j\omega)| = \frac{1}{\sqrt{1 + Q^2\left(\frac{\omega}{\omega_0} - \frac{\omega_0}{\omega}\right)^2}}, \qquad \angle H(j\omega) = -\arctan\left[Q\left(\frac{\omega}{\omega_0} - \frac{\omega_0}{\omega}\right)\right]
$$

![[assets/resonancia-y-respuesta-en-frecuencia-rlc-curvas.svg]]

La ganancia en **decibelios** ($\text{dB}$, escala logarítmica para comparar amplitudes) vale $|H(j\omega)|_{\text{dB}} = 20\log_{10}|H(j\omega)|$. El **ancho de banda a $-3\text{ dB}$** ($\text{BW}_{3\text{ dB}}$, del inglés *Bandwidth*) marca la franja donde la potencia útil supera la mitad del máximo. Eso ocurre cuando $|H(j\omega)| = \frac{1}{\sqrt{2}}$ ($20\log_{10}(1/\sqrt{2}) \approx -3.01\text{ dB}$), es decir, $Q^2\left(\frac{\omega}{\omega_0} - \frac{\omega_0}{\omega}\right)^2 = 1$.

Resolviendo la ecuación cuadrática para frecuencias positivas ($\omega > 0$) obtenemos las dos **frecuencias de corte** $\omega_1 < \omega_0 < \omega_2$:

$$
\omega_1 = \omega_0\left(\sqrt{1 + \frac{1}{4Q^2}} - \frac{1}{2Q}\right), \qquad \omega_2 = \omega_0\left(\sqrt{1 + \frac{1}{4Q^2}} + \frac{1}{2Q}\right)
$$

$$
\text{BW}_{3\text{ dB}} = \omega_2 - \omega_1 = \frac{\omega_0}{Q}, \qquad \omega_1\,\omega_2 = \omega_0^2
$$

> [!tip] Aproximación selectiva para $Q \gg 1$
> Cuando $Q$ es grande (por ejemplo $Q \ge 10$), se cumple $x = \frac{1}{4Q^2} \ll 1$ y la aproximación lineal $\sqrt{1 + x} \approx 1 + \frac{x}{2}$ deja la raíz muy cerca de $1$. Las frecuencias de corte quedan simétricas respecto a $\omega_0$ y los polos complejos se acercan al eje imaginario:
> - **Banda de corte:** $\omega_1 \approx \omega_0\left(1 - \frac{1}{2Q}\right)$ y $\omega_2 \approx \omega_0\left(1 + \frac{1}{2Q}\right)$, manteniendo $\omega_2 - \omega_1 = \frac{\omega_0}{Q}$.
> - **Polos aproximados:** $s_{1,2} \approx -\frac{\omega_0}{2Q} \pm j\omega_0$.

**Ejemplo resuelto (resonante paralelo fuera y dentro de sintonía):** un circuito paralelo tiene $R = 1\,\Omega$ ($G = 1\text{ S}$), $L = \frac{1}{4}\text{ H}$ y $C = 1\text{ F}$. Se alimenta con $i_g(t) = \cos(\omega t)\text{ A}$, cuyo fasor es $I_g = 1\angle 0^\circ\text{ A}$ (amplitud $1\text{ A}$, fase $0^\circ$). Su pulsación natural vale $\omega_0 = \frac{1}{\sqrt{(1/4)\cdot 1}} = 2\text{ rad/s}$ y su factor de calidad es $Q = \omega_0 R C = 2$.

1. *Fuera de resonancia ($\omega = 1\text{ rad/s}$):* la admitancia vale $Y(j1) = 1 + j(1 - 4) = 1 - j3 = \sqrt{10}\angle -71.57^\circ\text{ S}$, luego $Z(j1) = \frac{1}{\sqrt{10}}\angle +71.57^\circ\,\Omega$ y $V = Z(j1)I_g = \frac{1}{\sqrt{10}}\angle 71.57^\circ\text{ V}$. Las corrientes son $I_R = \frac{1}{\sqrt{10}}\angle 71.57^\circ\text{ A}$, $I_L = \frac{4}{\sqrt{10}}\angle -18.43^\circ\text{ A}$ e $I_C = \frac{1}{\sqrt{10}}\angle 161.57^\circ\text{ A}$.
2. *En resonancia ($\omega = \omega_0 = 2\text{ rad/s}$):* $Y(j2) = 1\text{ S}$, de modo que $V = 1\angle 0^\circ\text{ V}$ e $I_R = I_g = 1\text{ A}$. Mientras tanto, bobina y condensador intercambian corrientes opuestas de $2\text{ A}$ ($I_L = 2\angle -90^\circ\text{ A}$ e $I_C = 2\angle +90^\circ\text{ A}$). Se cumple exactamente $|I_L| = |I_C| = Q|I_g| = 2\text{ A}$.
3. *Efecto de subir $R$ a $250\,\Omega$:* manteniendo $L, C$ e $I_g = 1\text{ A}$ en $\omega_0 = 2\text{ rad/s}$, el factor de calidad sube a $Q = 500$. La resistencia sigue recibiendo $1\text{ A}$, pero entre $L$ y $C$ circulan $500\text{ A}$ internos.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en resonancia y respuesta en frecuencia
> - **Invertir $Q$ entre serie y paralelo:** en el circuito **serie**, reducir $R$ aumenta $Q$ ($Q = \frac{\omega_0 L}{R}$). En el circuito **paralelo**, aumentar $R$ (reducir $G$) es lo que aumenta $Q$ ($Q = \omega_0 R C$).
> - **Asumir $\omega_0 = (\omega_1 + \omega_2)/2$ siempre:** la media aritmética solo sirve si $Q \gg 1$. La relación exacta válida para todo $Q$ es siempre la **media geométrica**: $\omega_0 = \sqrt{\omega_1\omega_2}$.
> - **Ignorar sobretensiones o sobrecorrientes internas:** en resonancia el exterior solo ve $R$, pero dentro del circuito $V_L, V_C$ (en serie) o $I_L, I_C$ (en paralelo) quedan multiplicados por $Q$. Un $Q$ alto puede perforar condensadores o quemar bobinas aunque la fuente sea modesta.
> - **Confundir $\omega_0$ con la frecuencia de oscilación libre:** cuando $Q > 1/2$, la oscilación transitoria vibra a la pulsación amortiguada $\omega_d = \omega_0\sqrt{1 - \frac{1}{4Q^2}}$. Esta frecuencia es siempre menor que $\omega_0$.

Existe un compromiso directo entre **selectividad** ($\text{BW}_{3\text{ dB}}$ estrecho, $Q$ alto) y **velocidad transitoria** en el tiempo. Un circuito con $Q$ muy alto filtra canales muy juntos en frecuencia, pero su parte real $-\frac{\omega_0}{2Q}$ se acerca a cero. Eso alarga su **constante de tiempo** $\tau = \frac{2Q}{\omega_0}$ (escala de duración del transitorio) y hace que tarde mucho en estabilizarse.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** deduce la ecuación diferencial de segundo orden normalizada con $\omega_0$ y $Q$. Interpreta los tres regímenes ($\zeta > 1$, $\zeta = 1$, $\zeta < 1$), traza la circunferencia de $Z(j\omega)$, define $Q$ energéticamente y calcula el ancho de banda a $-3\text{ dB}$.
- **Señales y Sistemas:** generaliza $H(j\omega)$ a cocientes racionales $H(s)$ en el **plano complejo de Laplace** ($s = \sigma + j\omega$). Relaciona polos y **ceros** (raíces del numerador) con los diagramas de **Bode** (módulo en dB y fase frente a frecuencia logarítmica).
- **Electrónica Analógica y Comunicaciones:** emplea **circuitos tanque $LC$** (parejas resonantes bobina-condensador) en osciladores y amplificadores sintonizados. Estos seleccionan **portadoras** (ondas de radio que transportan señal) y rechazan ruido fuera de banda.

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define $R$, $L$, $C$ y sus expresiones de energía magnética $W_M$ y eléctrica $W_E$ cuyo equilibrio fija la resonancia.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Aporta LKI y LKV para plantear las ecuaciones diferenciales acopladas de los circuitos $RLC$ paralelo y serie.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Explica cómo la bobina y el condensador almacenan energía en sus campos y fijan el orden dos del sistema.
- [[circuitos-de-primer-orden-rc-y-rl]] — Contrasta la respuesta puramente exponencial de primer orden frente a las oscilaciones subcríticas de segundo orden.
- [[fasores-impedancia-y-admitancia]] — Introduce $Z(j\omega)$ e $Y(j\omega)$, cuya anulación imaginaria define la pulsación de resonancia $\omega_0$.
- [[potencia-compleja-y-valor-eficaz]] — Define la potencia media $P_{\text{av}}$ y las energías medias almacenadas que intervienen en la definición universal de $Q$.
- [[maxima-transferencia-de-potencia-y-everitt]] — Comparte la condición de cancelación de reactancias ($X_L + X_g = 0$) que da paso a los circuitos resonantes de adaptación.
- [[enventanado-temporal-y-filtros-continuos]] — Generaliza la respuesta en frecuencia $H(j\omega)$ y el corte a $-3\text{ dB}$ a filtros racionales continuos y su diagrama polo-cero.
- [[funcion-de-transferencia-polos-ceros-y-laplace-unilateral]] — Extiende el análisis frecuencial de redes de segundo orden a la función de transferencia $H(s)$ y diagnostica estabilidad y fase mínima en el plano $s$.
- [[autovalores-autovectores-y-diagonalizacion]] — Identifica los polos complejos conjugados del circuito RLC en el plano $s$ con los autovalores de su representación en espacio de estados.
- [[numeros-complejos-euler-y-raices]] — Fundamenta el cálculo de módulos y argumentos de $Z(j\omega)$ y $H(j\omega)$ para obtener curvas de ganancia y desfase.
- [[extremos-teoremas-del-valor-medio-y-lhopital]] — Explica cómo localizar los picos máximos de ganancia o impedancia y los puntos de corte mediante derivación y estudio de extremos.
- [[oscilaciones-amortiguadas-forzadas-y-resonancia]] — Presenta el análogo mecánico exacto del circuito RLC serie, contrastando resonancia en amplitud frente a velocidad/energía y el factor 2 en la constante de tiempo.
- [[map-circuitos-iacr]] — Cierra el recorrido de la asignatura conectando tiempo, energía, fasores y respuesta en frecuencia.

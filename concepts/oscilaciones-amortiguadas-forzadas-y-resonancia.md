---
area: fisica
subarea: oscilaciones-y-ondas
secondary_areas:
  - circuitos-y-electronica
  - matematicas
  - senales-y-sistemas
sources:
  - fisica-fg2
status: seed
aliases:
  - oscilador amortiguado
  - oscilador forzado
  - resonancia mecánica
  - resonancia en amplitud
  - resonancia en energía
  - decremento logarítmico
  - tiempo de relajación
  - factor de calidad mecánico
  - analogía electromecánica RLC
prerequisites:
  - "[[movimiento-armonico-simple-y-pendulos]]"
  - "[[resonancia-y-respuesta-en-frecuencia-rlc]]"
  - "[[fasores-impedancia-y-admitancia]]"
  - "[[trabajo-energia-y-fuerzas-conservativas]]"
updated: 2026-12-30
---

# Oscilaciones Amortiguadas, Forzadas y Resonancia

Esta nota cierra el bloque de oscilaciones de Física General 2. Añade dos efectos reales al [[movimiento-armonico-simple-y-pendulos]] (vaivén ideal sin pérdidas): el **rozamiento** que frena el cuerpo y una **fuerza externa periódica** que repone energía. Sin empuje externo, todo oscilador real acaba parándose. Al aplicar una fuerza sinusoidal, tras desaparecer el arranque inicial queda una vibración estable cuya amplitud se dispara a un ritmo concreto (**resonancia**). Esto reproduce exactamente la [[resonancia-y-respuesta-en-frecuencia-rlc]] de circuitos eléctricos (redes con resistencia, bobina y condensador).

## Intuición e Invariante

Un **oscilador amortiguado** pierde energía poco a poco por el rozamiento hasta detenerse. Si una fuerza externa periódica repone esa energía (**oscilador forzado**), la vibración se mantiene. Cuando el ritmo externo se acerca al ritmo propio del sistema, los empujes se acumulan y la oscilación crece bruscamente (**resonancia**).

Recuerda de [[movimiento-armonico-simple-y-pendulos]] que un sistema elástico sin pérdidas vibra a una frecuencia natural fija por su rigidez y su masa. De [[trabajo-energia-y-fuerzas-conservativas]], recuerda que el rozamiento no es conservativo: convierte energía mecánica en calor. Además, los circuitos resonantes de [[resonancia-y-respuesta-en-frecuencia-rlc]] obedecen la misma ley matemática, resoluble con los fasores (flechas giratorias) de [[fasores-impedancia-y-admitancia]].

Imagina tres puertas con muelle hidráulico tras soltarlas. Una puerta mal ajustada rebota varias veces antes de parar (**infraamortiguada**). Con un líquido muy espeso vuelve muy despacio sin rebotar (**sobreamortiguada**). La puerta bien calibrada vuelve en el menor tiempo posible sin rebasar ni rebotar (**amortiguamiento crítico**). Ahora imagina empujar a alguien en un columpio: al ritmo natural el balanceo crece mucho; a destiempo apenas se mueve.

El invariante central une tiempo y frecuencia mediante un número llamado **factor de calidad**, que mide cuántas oscilaciones sobrevive la energía frente al rozamiento. Cuanto menor es la fricción, más tarda en apagarse una vibración libre y más estrecho y alto es el pico de resonancia forzada.

## Formalismo Canónico

Primero añadimos el rozamiento viscoso para clasificar los tres regímenes libres y medir su pérdida energética. Después aplicamos una fuerza sinusoidal externa para separar la respuesta inicial (transitoria) del régimen estable. Terminamos distinguiendo las dos resonancias y comparando el sistema mecánico con un circuito serie de resistencia, bobina y condensador ($RLC$).

### 1. Oscilador amortiguado libre y sus tres regímenes

Además de la fuerza elástica $-kx$ (rigidez $k$ en $\text{N/m}$), añadimos un **rozamiento viscoso** (fricción suave proporcional a la velocidad, como en aceite): $F_d = -\lambda\dot{x}$. Aquí $\lambda > 0$ es la **constante de amortiguamiento** (en $\text{kg/s}$ o $\text{N}\cdot\text{s/m}$). Aplicando la segunda ley de Newton $m\ddot{x} = -kx - \lambda\dot{x}$ y dividiendo por la masa $m$:

$$
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0, \qquad \gamma = \frac{\lambda}{2m}, \qquad \omega_0 = \sqrt{\frac{k}{m}}
$$

Aquí $\gamma$ (en $\text{s}^{-1}$) es el **coeficiente de amortiguamiento reducido** (tasa de decaimiento) y $\omega_0$ es la **pulsación natural** sin rozamiento (con periodo natural $T_0 = \frac{2\pi}{\omega_0}$). Probamos soluciones exponenciales $x(t) = e^{zt}$ porque sus derivadas son proporcionales a ella misma. Al sustituir surge la **ecuación característica** $z^2 + 2\gamma z + \omega_0^2 = 0$, con raíces:

$$
z_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}
$$

El signo del discriminante $\Delta = \gamma^2 - \omega_0^2$ (el interior de la raíz cuadrada) separa tres regímenes:

1. **Infraamortiguado ($\gamma < \omega_0$, $\Delta < 0$):** dos raíces complejas conjugadas $z_{1,2} = -\gamma \pm j\omega'$, con $j = \sqrt{-1}$ y la **seudopulsación** $\omega' = \sqrt{\omega_0^2 - \gamma^2} < \omega_0$ (**seudoperiodo** $T' = \frac{2\pi}{\omega'} > T_0$). Por la fórmula de Euler ($e^{\pm j\omega' t} = \cos\omega' t \pm j\sin\omega' t$), la parte real oscila con amplitud exponencialmente decreciente:

$$
x(t) = A_0 e^{-\gamma t}\cos(\omega' t + \varphi_0)
$$

2. **Amortiguamiento crítico ($\gamma = \omega_0$, $\Delta = 0$):** raíz real doble $z = -\gamma$. Como falta una segunda solución independiente, aparece un factor lineal $t$: $x(t) = (c_1 + c_2 t)e^{-\gamma t}$ (con constantes reales $c_1, c_2$ fijadas por $x(0)$ y $\dot{x}(0)$). No oscila y vuelve al equilibrio en el **tiempo mínimo posible** sin rebasarlo.
3. **Sobreamortiguado ($\gamma > \omega_0$, $\Delta > 0$):** dos raíces reales negativas distintas $z_1, z_2 < 0$. La solución $x(t) = c_1 e^{z_1 t} + c_2 e^{z_2 t}$ tampoco oscila y vuelve más despacio que el caso crítico, frenada por la raíz más cercana a cero.

### 2. Decremento logarítmico, energía, potencia y factor de calidad

En el régimen infraamortiguado comparamos dos crestas consecutivas separadas un seudoperiodo $T'$. El factor $\cos(\omega' t + \varphi_0)$ vale lo mismo en ambas y se cancela. El logaritmo de ese cociente define el **decremento logarítmico** $\delta$ (adimensional):

$$
\delta = \ln\left(\frac{x_{\text{cresta}}(t)}{x_{\text{cresta}}(t + T')}\right) = \ln\left(\frac{A_0 e^{-\gamma t}}{A_0 e^{-\gamma(t + T')}}\right) = \gamma T' = \frac{2\pi\gamma}{\omega'}
$$

La potencia instantánea disipada por la fricción vale $P_{\text{dis}} = F_d \dot{x} = -\lambda\dot{x}^2 \le 0$. Así, la energía mecánica cae según $\frac{dE}{dt} = -\lambda\dot{x}^2$. Llamamos $E_0$ a la energía inicial en $t = 0$. Con **amortiguamiento débil** ($\gamma$ mucho menor que $\omega_0$, luego $\omega' \approx \omega_0$), la amplitud cambia poco por ciclo. Por ello, la energía media cae al **doble de ritmo** que la amplitud:

$$
A(t) = A_0 e^{-\gamma t}, \qquad E(t) \approx E_0 e^{-2\gamma t} = E_0 e^{-t/\tau}, \qquad \tau = \frac{1}{2\gamma} = \frac{m}{\lambda}
$$

El **tiempo de relajación** $\tau$ (en $\text{s}$) indica cuánto tarda la **energía** en caer por un factor $e \approx 2{,}718$ (al $36{,}8\,\%$ de $E_0$). La amplitud tarda el doble ($2\tau = \frac{1}{\gamma}$) en dividirse por $e$.

> [!important] Factor de calidad $Q$ (amortiguamiento débil)
> El **factor de calidad** $Q$ (adimensional) compara la energía guardada con la energía perdida en un ciclo. En amortiguamiento débil ($T_0 \ll \tau$), aproximamos $1 - e^{-T_0/\tau} \approx \frac{T_0}{\tau}$ y obtenemos:

$$
Q = \frac{2\pi}{|\Delta E / E_0|_{\text{ciclo}}} \approx \frac{2\pi\tau}{T_0} = \omega_0\tau = \frac{\omega_0}{2\gamma} = \frac{\sqrt{km}}{\lambda} \approx \frac{\pi}{\delta}
$$

En la notación de [[resonancia-y-respuesta-en-frecuencia-rlc]], el factor de amortiguamiento adimensional es $\zeta = \frac{\gamma}{\omega_0} = \frac{1}{2Q}$. Un $Q$ alto implica poca fricción y muchos ciclos antes de detenerse.

### 3. Oscilador forzado y las dos resonancias

Aplicamos ahora una fuerza externa sinusoidal $F_{\text{ext}}(t) = F_0\cos(\omega t)$ (amplitud $F_0$ en $\text{N}$, pulsación impulsora $\omega$ en $\text{rad/s}$):

$$
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = \frac{F_0}{m}\cos(\omega t)
$$

La solución general suma dos términos: $x(t) = x_h(t) + x_p(t)$. La **solución homogénea o transitoria** $x_h(t)$ es la respuesta libre amortiguada sin fuerza externa. Al decaer exponencialmente, desaparece tras unas pocas constantes de tiempo ($t \gg 2\tau$). Sobrevive solo la **solución particular o estacionaria** $x_p(t)$, respuesta permanente que vibra a la pulsación $\omega$ de la fuerza con retraso $\delta_{\text{fase}}$:

$$
x_p(t) = A(\omega)\cos\big(\omega t - \delta_{\text{fase}}(\omega)\big)
$$

Sustituyendo $x_p$ en la ecuación diferencial (o usando fasores que cambian derivadas por $j\omega$, como en [[fasores-impedancia-y-admitancia]]) obtenemos la **amplitud estacionaria** y el **desfase**:

$$
A(\omega) = \frac{F_0/m}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2}}, \qquad \tan\delta_{\text{fase}} = \frac{2\gamma\omega}{\omega_0^2 - \omega^2}
$$

El retraso $\delta_{\text{fase}}$ recorre continuamente $(0, \pi)$:
- **Baja frecuencia ($\omega \ll \omega_0$):** $A \to \frac{F_0}{k}$ (estiramiento estático) y $\delta_{\text{fase}} \to 0$ (la masa sigue a la fuerza en fase).
- **Frecuencia natural ($\omega = \omega_0$):** $A(\omega_0) = \frac{F_0}{2m\gamma\omega_0} = Q\frac{F_0}{k}$ y $\delta_{\text{fase}} = \frac{\pi}{2}$. La posición se retrasa $90^\circ$; como derivar adelanta otros $90^\circ$, la velocidad queda **en fase** con la fuerza.
- **Alta frecuencia ($\omega \gg \omega_0$):** $A \to 0$ y $\delta_{\text{fase}} \to \pi$ (la inercia domina y la masa se opone a la fuerza).

> [!important] Resonancia en amplitud frente a resonancia en velocidad/energía
> Con rozamiento no nulo, ambos máximos ocurren a frecuencias ligeramente distintas:
> - **Resonancia en amplitud:** minimizar $(\omega_0^2 - \omega^2)^2 + 4\gamma^2\omega^2$ respecto a $\omega$ sitúa el pico algo *por debajo* de $\omega_0$, en $\omega_{\text{res}} = \sqrt{\omega_0^2 - 2\gamma^2}$. Solo existe si $\gamma < \frac{\omega_0}{\sqrt{2}}$ ($Q > \frac{1}{\sqrt{2}} \approx 0{,}707$); con más fricción, $A(\omega)$ decrece siempre desde $\frac{F_0}{k}$.
> - **Resonancia en velocidad (energía y potencia):** la amplitud de velocidad $v_0(\omega) = \omega A(\omega) = \frac{F_0/m}{\sqrt{(\omega_0^2/\omega - \omega)^2 + 4\gamma^2}}$ alcanza su pico **exactamente en $\omega = \omega_0$**, con $v_{0,\max} = \frac{F_0}{\lambda}$. Allí fuerza y velocidad van en fase y la potencia media transferida $\langle P \rangle = \frac{1}{2}\lambda v_0^2$ (el $\frac{1}{2}$ proviene del promedio de $\cos^2$) es máxima.

![[assets/oscilaciones-amortiguadas-forzadas-y-resonancia-regimenes-resonancia.svg]]

### 4. Analogía electromecánica exacta con el circuito RLC serie

Considera un circuito serie formado por una resistencia $R$, una bobina $L$, un condensador $C$ y una tensión $v(t) = V_0\cos(\omega t)$. Al sumar las tensiones alrededor del lazo (**ley de mallas**) resulta $L\ddot{q} + R\dot{q} + \frac{1}{C}q = V_0\cos(\omega t)$, donde $q$ es la carga e $i = \dot{q}$ la corriente. Es la misma ecuación diferencial término a término:

| Sistema mecánico | Circuito $RLC$ serie | Papel físico |
| :--- | :--- | :--- |
| Elongación $x$ y velocidad $v = \dot{x}$ | Carga $q$ y corriente $i = \dot{q}$ | Variable de estado y flujo |
| Masa $m$ | Inductancia $L$ | Inercia (resistencia al cambio de flujo) |
| Constante elástica $k$ | Inversa de capacidad $1/C$ | Rigidez (fuerza o tensión restauradora) |
| Amortiguamiento $\lambda$ | Resistencia $R$ | Disipación de energía en calor |
| Fuerza externa $F_0\cos(\omega t)$ | Tensión externa $V_0\cos(\omega t)$ | Excitación periódica |
| $\omega_0 = \sqrt{k/m}$, $Q = \frac{\sqrt{km}}{\lambda}$ | $\omega_0 = \frac{1}{\sqrt{LC}}$, $Q = \frac{1}{R}\sqrt{\frac{L}{C}}$ | Frecuencia natural y selectividad |
| Resonancia en velocidad ($v_{0,\max} = F_0/\lambda$) | Resonancia en corriente ($I_{0,\max} = V_0/R$) | Máxima transferencia de potencia |

**Ejemplo resuelto (oscilador amortiguado y forzado):** una masa $m = 1{,}0\text{ kg}$ unida a un muelle $k = 100\text{ N/m}$ sufre un amortiguamiento $\lambda = 2{,}0\text{ kg/s}$ y recibe $F_{\text{ext}}(t) = 10\cos(\omega t)\text{ N}$.

1. *Parámetros libres:* $\omega_0 = \sqrt{\frac{100}{1{,}0}} = 10\text{ rad/s}$ y $\gamma = \frac{\lambda}{2m} = 1{,}0\text{ s}^{-1}$. Como $\gamma < \omega_0$, es **infraamortiguado** con $\omega' = \sqrt{99} \approx 9{,}95\text{ rad/s}$ y seudoperiodo $T' = \frac{2\pi}{\omega'} \approx 0{,}631\text{ s}$.
2. *Decaimiento y calidad:* el decremento logarítmico vale $\delta = \gamma T' \approx 0{,}631$ (la amplitud baja a $e^{-0{,}631} \approx 53{,}2\,\%$ por ciclo). El tiempo de relajación energética es $\tau = \frac{m}{\lambda} = 0{,}50\text{ s}$ y $Q = \frac{\omega_0}{2\gamma} = 5{,}0$. (La aproximación débil $\frac{\pi}{Q} \approx 0{,}628$ acierta al $0{,}5\,\%$.)
3. *Régimen forzado:* la amplitud estática es $\frac{F_0}{k} = 0{,}10\text{ m}$. El pico de amplitud surge en $\omega_{\text{res}} = \sqrt{100 - 2(1)^2} = \sqrt{98} \approx 9{,}90\text{ rad/s}$ con $A(\omega_{\text{res}}) = \frac{F_0/m}{2\gamma\sqrt{\omega_0^2 - \gamma^2}} \approx 0{,}503\text{ m}$. En $\omega = \omega_0 = 10\text{ rad/s}$, la amplitud vale $Q\frac{F_0}{k} = 0{,}500\text{ m}$. Allí la velocidad alcanza su máximo $v_{0,\max} = \frac{F_0}{\lambda} = 5{,}0\text{ m/s}$ y la potencia media absorbida es $\langle P \rangle = \frac{1}{2}\lambda v_{0,\max}^2 = 25\text{ W}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en oscilaciones amortiguadas y forzadas
> - **Confundir las tres frecuencias ($\omega_0$, $\omega'$ y $\omega_{\text{res}}$):** cuando hay pico de amplitud ($\gamma < \omega_0/\sqrt{2}$), siempre cumplen $\omega_{\text{res}} < \omega' < \omega_0$. Solo se acercan si el rozamiento es muy débil.
> - **Confundir el factor $2$ en $\tau$:** con $\tau = \frac{1}{2\gamma}$, la **energía** decae como $e^{-t/\tau}$ y la **amplitud** como $e^{-t/(2\tau)} = e^{-\gamma t}$.
> - **Creer que siempre existe pico de amplitud:** si $\gamma \ge \frac{\omega_0}{\sqrt{2}}$ ($Q \le \frac{1}{\sqrt{2}}$), la raíz $\omega_0^2 - 2\gamma^2$ no es positiva y $A(\omega)$ carece de máximo para $\omega > 0$.
> - **Usar $Q = \frac{\pi}{\delta}$ con amortiguamiento fuerte:** la fórmula $Q = \frac{\omega_0}{2\gamma}$ es exacta en régimen forzado, pero $|\Delta E/E| \approx \frac{T_0}{\tau}$ solo vale si $\gamma \ll \omega_0$.
> - **Suponer que todo rozamiento es lineal:** $F_d = -\lambda\dot{x}$ sirve en fluidos lentos sin turbulencias (flujo laminar). A velocidades altas el arrastre del aire es cuadrático ($\propto v^2$) y el roce sólido seco (**rozamiento de Coulomb**) es constante.

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** usa $\lambda$ para el rozamiento viscoso y $\gamma = \frac{\lambda}{2m}$. Otros manuales (Tipler o Serway) emplean $b$ en vez de $\lambda$ y definen el parámetro como $\frac{b}{m}$. *Aviso de signo:* si se escribe $x_p = A\sin(\omega t - \alpha)$ frente a $F_{\text{ext}} = F_0\cos(\omega t)$, resulta $\alpha = \delta_{\text{fase}} - \frac{\pi}{2}$. La tangente correcta es $\tan\alpha = \frac{\omega^2 - \omega_0^2}{2\gamma\omega}$, que da $\alpha \to -\frac{\pi}{2}$ cuando $\omega \to 0$.
- **Introducción al Análisis de Circuitos (IACR):** lleva los mismos parámetros a [[resonancia-y-respuesta-en-frecuencia-rlc]]. El **ancho de banda a $-3\text{ dB}$** (franja donde la potencia supera la mitad del pico) vale $\Delta\omega = \frac{\omega_0}{Q} = 2\gamma$. *Nota de notación:* en circuitos suele escribirse $\tau_{\text{env}} = \frac{2Q}{\omega_0} = \frac{1}{\gamma}$ para el decaimiento de la **amplitud** ($2\tau$ respecto al $\tau = \frac{1}{2\gamma}$ energético usado aquí).
- **Ingeniería Civil y Telecomunicaciones:** la resonancia es útil al sintonizar filtros de radio o antenas ($Q$ alto). En estructuras mecánicas como puentes o cristales resulta destructiva (p. ej., puente de Tacoma Narrows en 1940), y se evita añadiendo amortiguamiento.

## Conceptos Relacionados

- [[movimiento-armonico-simple-y-pendulos]] — Establece el caso ideal sin pérdidas ($\gamma = 0$, $F_0 = 0$) cuya frecuencia natural $\omega_0$ ordena todos los regímenes posteriores.
- [[superposicion-de-oscilaciones-y-figuras-de-lissajous]] — Explica cómo la solución general suma la respuesta libre transitoria y la oscilación estacionaria forzada.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Desarrolla la ecuación diferencial idéntica en circuitos serie y paralelo, definiendo impedancias, polos en el plano complejo y ancho de banda a $-3\text{ dB}$.
- [[fasores-impedancia-y-admitancia]] — Permite hallar $A(\omega)$ y $\delta_{\text{fase}}(\omega)$ del régimen estacionario sin resolver derivadas ni identidades trigonométricas largas.
- [[trabajo-energia-y-fuerzas-conservativas]] — Sustenta el balance energético $\frac{dE}{dt} = P_{\text{ext}} - \lambda\dot{x}^2$ que iguala la potencia media entregada con la disipada en régimen estacionario.
- [[interferencia-batidos-y-ondas-estacionarias]] — Extiende la idea de frecuencia de resonancia de un oscilador discreto a los infinitos modos normales discretos de cuerdas y tubos.
- [[map-fisica-fg2]] — Cierra el bloque de oscilaciones de Física General 2 antes de dar el salto hacia la propagación de ondas mecánicas.

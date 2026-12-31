---
area: fisica
subarea: electrostatica-y-corriente
secondary_areas:
  - circuitos-y-electronica
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - corriente eléctrica
  - intensidad de corriente
  - velocidad de deriva
  - densidad de corriente
  - ley de Ohm microscópica
  - conductividad y resistividad
  - efecto Joule
  - fuerza electromotriz
  - f.e.m.
  - resistencia interna
prerequisites:
  - "[[carga-ley-de-coulomb-y-campo-electrico]]"
  - "[[potencial-electrico-y-campo-conservativo]]"
  - "[[conductores-en-equilibrio-y-capacidad]]"
updated: 2026-12-30
---

# Corriente Eléctrica, Ley de Ohm y Fuerza Electromotriz

Esta nota rompe el reposo sin campo interno de [[conductores-en-equilibrio-y-capacidad]] permitiendo un movimiento sostenido de cargas por un metal. Conecta la fuerza del campo de [[carga-ley-de-coulomb-y-campo-electrico]] y el potencial de [[potencial-electrico-y-campo-conservativo]] con la resistencia y el calentamiento de un conductor (**efecto Joule**). Así explica físicamente las magnitudes y generadores usados en [[variables-electricas-y-elementos-basicos]] y [[fuentes-y-amplificador-operacional-ideal]].

## Intuición e Invariante

Una corriente eléctrica surge cuando un campo eléctrico dentro de un conductor impone un lento avance neto a cargas que ya vibraban al azar. Como el rozamiento interno disipa energía en calor, sostener esa corriente en un circuito cerrado exige una fuente de energía no electrostática llamada fuerza electromotriz.

Recuerda de [[conductores-en-equilibrio-y-capacidad]] que en un metal aislado en reposo el campo interno vale cero y no hay flujo neto de carga. Recuerda de [[carga-ley-de-coulomb-y-campo-electrico]] que el campo eléctrico empuja a cada carga. De [[potencial-electrico-y-campo-conservativo]], recuerda que un campo electrostático no aporta energía neta al recorrer un bucle cerrado.

Imagina un enjambre de mosquitos dentro de un túnel largo. Cada mosquito zigzaguea a toda velocidad sin ir a ninguna parte. Si sopla una brisa suave, el enjambre entero avanza despacio en una dirección. Así viajan los electrones en un cable de cobre. Aunque la luz se encienda al instante, cada electrón avanza apenas unas centésimas de milímetro por segundo.

El invariante central es un **balance continuo de energía**. La batería usa energía química o mecánica para bombear cada culombio (unidad de carga) contra la caída de potencial. Con corriente constante, toda la potencia generada se iguala exactamente al calor disipado en la propia batería y en la resistencia exterior.

![[assets/corriente-electrica-ley-de-ohm-y-fem-deriva-y-fuente.svg]]

## Formalismo Canónico

Primero relacionamos la intensidad macroscópica con la velocidad microscópica de deriva y la densidad de corriente. Después deducimos la ley de Ohm local y geométrica, la disipación de Joule y la necesidad física de la fuerza electromotriz.

### 1. Intensidad de corriente, velocidad de deriva y densidad de corriente

Considera un flujo neto de carga eléctrica $Q$ a través de la sección transversal $A$ de un cable en un tiempo $t$. Definimos la **intensidad de corriente** $I$ como la carga que cruza $A$ por unidad de tiempo:

$$
I_{\text{media}} = \frac{\Delta Q}{\Delta t}, \qquad I(t) = \frac{dQ}{dt} \qquad \text{(unidad SI: amperio, } 1\text{ A} = 1\text{ C/s)}
$$

En **corriente estacionaria** (continua constante), $I$ no cambia con el tiempo. Es una magnitud **escalar** (un número sin dirección de vector), aunque dibujemos una flecha de sentido. Por convenio histórico, $I > 0$ sigue el movimiento de **cargas positivas** (de mayor a menor potencial, igual que el campo eléctrico $\vec{E}$). En un metal, los electrones negativos viajan en sentido **opuesto** a $I$, con flujo neto equivalente.

Incluso si $\vec{E} = \vec{0}$, los electrones libres chocan al azar contra los átomos fijos del metal (iones de la red). Su rapidez caótica por temperatura (**velocidad térmica**, $\sim 10^6\text{ m/s}$) no produce desplazamiento neto. Si aplicamos un campo $\vec{E} \ne \vec{0}$ dentro del hilo, actúa una fuerza eléctrica $\vec{F} = q\vec{E}$ sobre cada partícula de carga $q$. Eso suma un lento avance medio llamado **velocidad de deriva** $\vec{v}_d$.

Supón portadores (partículas cargadas móviles) de carga $q$ y concentración $n$ (número por volumen, $\text{m}^{-3}$) en un tubo de área $A$. En un tiempo $\Delta t$, cruzan la sección los portadores de un cilindro de longitud $v_d \Delta t$ y volumen $A v_d \Delta t$:

$$
|\Delta Q| = (n A v_d \Delta t)|q| \quad \Longrightarrow \quad I = n |q| v_d A
$$

Para describir cómo se reparte la corriente punto a punto en un conductor grueso usamos un vector. La **densidad de corriente** $\vec{J}$ (amperios por metro cuadrado, $\text{A/m}^2$) se integra sobre cualquier superficie $S$ con parches perpendiculares infinitesimales $d\vec{S}$:

$$
\vec{J} = n q \vec{v}_d, \qquad I = \iint_S \vec{J}\cdot d\vec{S}
$$

Observa que $\vec{J}$ siempre apunta en el mismo sentido que $\vec{E}$. Si $q > 0$, $\vec{v}_d$ sigue a $\vec{E}$. Si $q < 0$, $\vec{v}_d$ va al revés, pero el signo negativo de $q$ invierte de nuevo $nq\vec{v}_d$.

### 2. Ley de Ohm, conductividad y resistencia geométrica

En muchos metales a temperatura fija, los choques generan una fricción media proporcional a $\vec{v}_d$. Así, la velocidad de deriva resulta proporcional a $\vec{E}$, originando la **ley de Ohm microscópica** (local):

$$
\vec{J} = \sigma \vec{E} \qquad \Longleftrightarrow \qquad \vec{E} = \rho_e \vec{J}
$$

Aquí $\sigma$ es la **conductividad eléctrica** (en siemens por metro, $\text{S/m} = (\Omega\cdot\text{m})^{-1}$). Su inversa $\rho_e = 1/\sigma$ es la **resistividad eléctrica** (en $\Omega\cdot\text{m}$), donde $\Omega$ (ohmio) se define justo debajo. Usamos el subíndice $e$ en $\rho_e$ para distinguirla de la densidad volumétrica de carga $\rho$.

Considera un hilo cilíndrico uniforme de longitud $\ell$, sección $A$, corriente $I$ y diferencia de potencial $V$ entre extremos. Al ser uniforme el campo a lo largo de $\ell$, el potencial cae linealmente: $E = V/\ell$. Sustituyendo además $J = I/A$ en $E = \rho_e J$:

$$
\frac{V}{\ell} = \rho_e \frac{I}{A} \quad \Longrightarrow \quad V = \left(\rho_e \frac{\ell}{A}\right) I = R I
$$

> [!important] Ley de Ohm macroscópica y resistencia geométrica
> En un conductor óhmico uniforme, la tensión $V$ es proporcional a la corriente $I$. La **resistencia eléctrica** $R$ (en ohmios, $1\,\Omega = 1\text{ V/A}$) depende del material y de la geometría.

$$
V = R I, \qquad R = \rho_e \frac{\ell}{A} = \frac{\ell}{\sigma A}
$$

Al asociar varias resistencias, si van **en serie** comparten $I$ y sus tensiones suman ($R_{\text{eq}} = \sum_{k=1}^N R_k$). Si van **en paralelo** comparten $V$ y sus corrientes suman ($\frac{1}{R_{\text{eq}}} = \sum_{k=1}^N \frac{1}{R_k}$). El estudio sistemático de estas agrupaciones y sus divisores se desarrolla en [[agrupacion-y-divisores-de-tension-y-corriente]].

### 3. Ley de Joule y disipación térmica

Considera una resistencia con caída de potencial $V$. Al cruzarla, cada carga $dq$ cede una energía $dU = V\,dq$ mediante choques con los iones de la red metálica. Esa energía aumenta la vibración térmica del metal y se disipa como calor (**efecto Joule**). Dividiendo entre $dt$ obtenemos la **potencia disipada** $P$ (en vatios, $1\text{ W} = 1\text{ J/s}$):

$$
P = \frac{dU}{dt} = V \frac{dq}{dt} = V I = I^2 R = \frac{V^2}{R}
$$

A escala local, toma un trozo de volumen infinitesimal $d\mathcal{V} = A\,d\ell$ (usamos $\mathcal{V}$ para no confundir volumen con tensión $V$). La potencia disipada por unidad de volumen vale $p_v = \frac{dP}{d\mathcal{V}} = \frac{E\,d\ell \cdot J A}{A\,d\ell} = \vec{J}\cdot\vec{E} = \sigma E^2 = \rho_e J^2$ ($\text{W/m}^3$).

### 4. Necesidad de la fuerza electromotriz y generador real

Un campo puramente electrostático $\vec{E}_e$ **no puede** mantener una corriente estacionaria en un lazo cerrado con resistencia. Por ser conservativo, al recorrer la vuelta completa (integral cerrada $\oint$ con pasos $d\vec{l}$) cumple $\oint \vec{E}_e\cdot d\vec{l} = 0$. En las resistencias el potencial baja y se pierde energía en calor. Sin un empuje externo, las cargas se frenarían hasta alcanzar el equilibrio electrostático.

Para sostener la corriente hace falta una fuente (pila química, panel solar o dinamo). Esta genera un campo **no electrostático** $\vec{E}_{\text{ne}}$ que sube las cargas de menor a mayor potencial. La **fuerza electromotriz (f.e.m.)** $\varepsilon$ mide el trabajo no electrostático $W_{\text{ne}}$ por unidad de carga en una vuelta completa:

$$
\varepsilon = \frac{dW_{\text{ne}}}{dq} = \oint \vec{E}_{\text{ne}}\cdot d\vec{l} \qquad \text{(unidad SI: voltio, } 1\text{ V} = 1\text{ J/C)}
$$

A pesar de su nombre histórico, la f.e.m. **no es una fuerza**, sino energía por unidad de carga (tensión). Una fuente real presenta una **resistencia interna** $r$ debida a su medio químico o cableado interno. Si alimenta una resistencia externa $R$ con corriente $I$, la tensión en sus terminales (**bornes**) $A$ ($+$) y $B$ ($-$) cae:

$$
V_A - V_B = \varepsilon - r I = R I \quad \Longrightarrow \quad I = \frac{\varepsilon}{R + r}
$$

Multiplicando la relación de tensiones por $I$ obtenemos el **balance energético** del circuito:

$$
\varepsilon I = r I^2 + R I^2, \qquad P_{\text{útil}} = (V_A - V_B)I = (\varepsilon - r I)I
$$

Aquí $\varepsilon I$ es la potencia total generada y $r I^2$ se pierde calentando la batería. El resto, $P_{\text{útil}} = R I^2$, se entrega a la resistencia exterior.

**Ejemplo resuelto (velocidad de deriva en un cable de cobre):** un hilo de cobre tiene área $A = 3{,}0\text{ mm}^2 = 3{,}0 \times 10^{-6}\text{ m}^2$ y conduce $I = 1{,}0\text{ A}$. Tiene un electrón libre por átomo, densidad $\rho_m = 8{,}96 \times 10^3\text{ kg/m}^3$ y masa molar $M = 63{,}55\text{ g/mol} = 0{,}06355\text{ kg/mol}$. Con el número de Avogadro $N_A = 6{,}022 \times 10^{23}\text{ mol}^{-1}$ (átomos por mol) y la carga elemental $e = 1{,}602 \times 10^{-19}\text{ C}$ (magnitud de la carga del electrón):

1. *Concentración de electrones libres:*

$$
n = \frac{\rho_m N_A}{M} = \frac{8{,}96 \times 10^3 \cdot 6{,}022 \times 10^{23}}{0{,}06355} \approx 8{,}49 \times 10^{28}\text{ m}^{-3}
$$

2. *Velocidad de deriva:*

$$
v_d = \frac{I}{n e A} = \frac{1{,}0}{8{,}49 \times 10^{28} \cdot 1{,}602 \times 10^{-19} \cdot 3{,}0 \times 10^{-6}} \approx 2{,}45 \times 10^{-5}\text{ m/s}
$$

3. *Tiempo para recorrer $1\text{ mm}$:* $t = \frac{10^{-3}\text{ m}}{2{,}45 \times 10^{-5}\text{ m/s}} \approx 40{,}8\text{ s}$. La señal viaja rápido porque el campo eléctrico empuja a *todos* los electrones a la vez. Ocurre igual que con el agua dentro de una manguera ya llena.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con corriente, ley de Ohm y f.e.m.
> - **Confundir velocidad de deriva con velocidad de la señal:** el electrón tarda unos $41\text{ s}$ en avanzar $1\text{ mm}$. En cambio, el frente de campo se propaga a una fracción apreciable de la velocidad de la luz.
> - **Creer que la ley de Ohm vale para todo componente:** $V = RI$ define solo a los materiales **óhmicos** a temperatura fija. Componentes semiconductores (diodos, transistores) y bombillas incandescentes (su resistencia crece al calentarse) no siguen una recta.
> - **Tratar la intensidad $I$ como vector:** aunque tenga flecha de sentido, $I$ es escalar porque la corriente sigue el hilo. Quien sí es un vector es la densidad $\vec{J}$.
> - **Pensar que la f.e.m. es una fuerza en newtons:** se mide en voltios ($\text{J/C}$) y coincide con $V_A - V_B$ únicamente en circuito abierto ($I = 0$).
> - **Confundir $\sigma$ y $\rho$ con las densidades de carga:** en electrostática $\sigma$ es densidad superficial ($\text{C/m}^2$) y $\rho$ volumétrica ($\text{C/m}^3$); en conducción $\sigma$ es conductividad ($\text{S/m}$) y $\rho_e$ resistividad ($\Omega\cdot\text{m}$).

En un generador real, pedir mucha corriente (resistencia $R$ pequeña) hunde la tensión en bornes por la caída interna $rI$. Gran parte de la energía calienta entonces la batería. La máxima potencia útil ocurre cuando $R = r$, entregando $P_{\text{máx}} = \frac{\varepsilon^2}{4r}$ con solo un $50\,\%$ de rendimiento.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** emplea $\rho$ sin subíndice para la resistividad eléctrica. Deduce la ley de Ohm microscópica antes de analizar la carga y descarga del condensador. Aquí escribimos $\rho_e$ para evitar ambigüedad con la densidad volumétrica de carga $\rho$.
- **Análisis de Circuitos (IACR):** llama $v(t)$ a la tensión, $i(t)$ a la corriente y $R_g$ a la resistencia interna del generador real ([[fuentes-y-amplificador-operacional-ideal]]). Define el **convenio pasivo de signos** en [[variables-electricas-y-elementos-basicos]] y generaliza $R = r$ a impedancias en alterna (caso complejo) en [[maxima-transferencia-de-potencia-y-everitt]].
- **Electrónica y Campos Electromagnéticos:** en semiconductores conducen electrones (concentración $n$) y **huecos** (ausencias de electrón con carga positiva efectiva, concentración $p$). Allí $\sigma = n e \mu_n + p e \mu_p$, siendo $\mu_n, \mu_p$ sus movilidades (rapidez de avance por unidad de campo). A alta frecuencia aparece además el **efecto pelicular**: la corriente se concentra en la periferia y sube la resistencia.

## Conceptos Relacionados

- [[carga-ley-de-coulomb-y-campo-electrico]] — Aporta la fuerza $\vec{F} = q\vec{E}$ que acelera los portadores libres entre choques con la red cristalina.
- [[potencial-electrico-y-campo-conservativo]] — Demuestra por qué un campo electrostático conservativo no sostiene corriente estacionaria y justifica la necesidad de una f.e.m.
- [[conductores-en-equilibrio-y-capacidad]] — Presenta el caso límite opuesto ($\vec{E} = \vec{0}$, $I = 0$) que se rompe aquí al conectar un generador.
- [[variables-electricas-y-elementos-basicos]] — Reutiliza $I = dq/dt$, $V = IR$ y $P = VI = I^2R$ como base del modelado de circuitos y del convenio pasivo.
- [[fuentes-y-amplificador-operacional-ideal]] — Abstrae la fuente de f.e.m. con resistencia interna $r$ como un generador real de tensión ($V_g$ en serie con $R_g$).
- [[agrupacion-y-divisores-de-tension-y-corriente]] — Generaliza la asociación serie y paralelo de resistencias a divisores de tensión, corriente y transformaciones de generadores.
- [[maxima-transferencia-de-potencia-y-everitt]] — Extiende la condición $R = r$ de máxima potencia útil de una batería real a impedancias en corriente alterna.
- [[circuitos-de-primer-orden-rc-y-rl]] — Combina una fuente de f.e.m., una resistencia y un condensador o bobina para estudiar el régimen transitorio dependiente del tiempo.
- [[campo-magnetico-y-fuerza-de-lorentz]] — Extiende la velocidad de deriva $\vec{v}_d$ para deducir la fuerza magnética $d\vec{F} = I\,d\vec{l}\times\vec{B}$ sobre cables con corriente.
- [[ley-de-biot-savart-y-ley-de-ampere]] — Usa la intensidad $I$ y la densidad $\vec{J}$ como fuentes estacionarias que generan el campo magnético alrededor de conductores y bobinas.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Introduce una f.e.m. no electrostática de origen magnético y cuantifica la disipación Joule de la potencia mecánica en una varilla móvil.
- [[map-fisica-fg1]] — Integra la corriente continua, la ley de Ohm, el efecto Joule y la fuerza electromotriz en Física General 1.

---
area: fisica
subarea: termodinamica
secondary_areas:
  - matematicas
sources:
  - fisica-fg2
status: seed
aliases:
  - primer principio de la termodinámica
  - calor y trabajo termodinámico
  - capacidad calorífica
  - calor específico
  - calor latente
  - equivalente mecánico del calor
  - energía interna
  - experimento de Joule
  - expansión libre
  - relación de Mayer
  - índice adiabático
  - entalpía
  - procesos termodinámicos elementales
  - proceso isócoro
  - proceso isóbaro
  - proceso isotermo
  - proceso adiabático reversible
prerequisites:
  - "[[temperatura-gas-ideal-y-teoria-cinetica]]"
  - "[[trabajo-energia-y-fuerzas-conservativas]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
updated: 2026-12-30
---

# Calor, Primer Principio y Procesos Termodinámicos

Esta nota formula el balance universal de energía en Termodinámica dentro de Física General 2. En [[temperatura-gas-ideal-y-teoria-cinetica]] definiste la temperatura absoluta, el gas ideal y la energía microscópica molecular. Ahora cuantificas cómo cambia esa energía al aportar calor o mover un émbolo. Uniendo el trabajo mecánico de [[trabajo-energia-y-fuerzas-conservativas]] (fuerza por desplazamiento) y el área bajo curvas de [[integral-de-riemann-y-aplicaciones]], resolverás los cuatro procesos básicos y los ciclos térmicos.

## Intuición e Invariante

El calor y el trabajo son dos formas de mover energía a través de la frontera de un sistema. El calor fluye por diferencia de temperatura; el trabajo actúa al empujar o deformar sus paredes. El Primer Principio fija el balance: la energía interna solo cambia por el saldo entre el calor entrante y el trabajo saliente.

Recuerda de [[temperatura-gas-ideal-y-teoria-cinetica]] que la temperatura mide la agitación media de las partículas. En un gas ideal, presión, volumen y temperatura cumplen una relación fija entre sí. De [[trabajo-energia-y-fuerzas-conservativas]], recuerda que hay trabajo cuando una fuerza produce desplazamiento. De [[integral-de-riemann-y-aplicaciones]], recuerda que la integral definida calcula el área bajo una curva.

Imagina una jeringa sellada llena de aire puesta sobre una mano tibia. Si empujas el émbolo hacia dentro deprisa, el aire se calienta sin acercar una llama. Tu trabajo mecánico pasó a energía microscópica guardada en el aire (**energía interna**). Si sujetas el émbolo quieto en agua caliente, la energía entra como calor y sube la presión sin desplazamiento.

El invariante central es la **conservación de la energía** como función de estado. Es decir, solo depende de la situación actual, no de cómo se llegó. Ni el calor ni el trabajo pertenecen al sistema: ambos cambian según la ruta elegida. Sin embargo, su resta neta produce siempre la misma variación de energía interna entre inicio y final.

![[assets/calor-primer-principio-y-procesos-termodinamicos-diagrama-pv.svg]]

## Formalismo Canónico

Primero definimos el calor, los cambios de fase y las vías de transmisión térmica. Luego calculamos el trabajo de expansión en diagramas de presión frente a volumen ($p$-$V$) y enunciamos el Primer Principio. Cerramos deduciendo la relación de Mayer y los cuatro procesos elementales reversibles de un gas ideal.

### 1. Calor, capacidad calorífica, cambios de fase y transmisión

El **calor** ($Q$) es energía en tránsito debida solo a una diferencia de temperatura. Su unidad en el Sistema Internacional (SI) es el julio ($\text{J}$). Por historia también se usa la **caloría** ($\text{cal}$): calor para subir $1\text{ g}$ de agua de $14{,}5\,^\circ\text{C}$ a $15{,}5\,^\circ\text{C}$ a $1\text{ atm}$. En el experimento de Joule, unas paletas movidas por pesas agitaban agua y la calentaban, fijando el **equivalente mecánico del calor**: $1\text{ cal} = 4{,}186\text{ J}$.

Supón que un cuerpo de masa $m$ (o $n$ moles de masa molar $M$) absorbe una pequeña cantidad de calor $\delta Q$ sin cambiar de fase. Usamos el símbolo $\delta$ (no $d$) para avisar de que ese aporte depende de cómo se caliente el cuerpo. Al variar su temperatura $T$ (en kelvin, $\text{K}$) en $dT$, definimos tres magnitudes que dependen del proceso seguido:
- **Capacidad calorífica del cuerpo:** $C_{\text{tot}} = \frac{\delta Q}{dT} = mc$ (en $\text{J/K}$).
- **Calor específico** (por unidad de masa): $c = \frac{1}{m}\frac{\delta Q}{dT}$ (en $\text{J/(kg}\cdot\text{K)}$; para el agua líquida, $c \approx 4186\text{ J/(kg}\cdot\text{K)}$).
- **Calor molar** (por mol): $C = \frac{1}{n}\frac{\delta Q}{dT} = Mc$ (en $\text{J/(mol}\cdot\text{K)}$).

Si $c$ o $C$ son casi constantes entre $T_1$ y $T_2$, resulta $Q = mc(T_2 - T_1) = nC(T_2 - T_1)$.

En un **cambio de fase** a presión constante (fusión, solidificación, vaporización, condensación o sublimación, paso directo de sólido a gas), $T$ permanece fija. El calor rompe o forma enlaces moleculares. El **calor latente** $L$ (en $\text{J/kg}$) mide la energía necesaria por kilogramo:

$$
Q = \pm mL
$$

El signo $+$ indica calor absorbido (fusión $L_f$, vaporización $L_v$) y $-$ calor cedido (solidificación, condensación).

El calor viaja por tres mecanismos:
- **Conducción:** transmisión de vibraciones entre átomos vecinos en un sólido o fluido quieto, sin arrastre global de masa.
- **Convección:** transporte de energía mediante el movimiento real de un fluido (el aire caliente menos denso asciende).
- **Radiación:** emisión y absorción de ondas electromagnéticas, único mecanismo que cruza el vacío.

### 2. Trabajo de expansión en diagramas $p$-$V$

Considera un gas en un cilindro con un émbolo móvil de área $A$ a presión $p$. Al avanzar una distancia diminuta $dx$, la fuerza $F = pA$ realiza un trabajo elemental $\delta W = F\,dx = pA\,dx = p\,dV$, siendo $dV$ el aumento de volumen.

Supón un proceso **cuasiestático** (tan lento que $p$ permanece uniforme y definida). Entonces el trabajo $W_{1\to 2}$ equivale al área bajo la curva $p$-$V$:

$$
W_{1\to 2} = \int_{V_1}^{V_2} p(V)\,dV
$$

Con este convenio físico de signos para el trabajo $W$:
- **Expansión** ($dV > 0$): $W > 0$, el gas realiza trabajo hacia fuera.
- **Compresión** ($dV < 0$): $W < 0$, el entorno comprime el gas.
- **Ciclo cerrado** (el estado final vuelve al inicial): $W_{\text{ciclo}} = \oint p\,dV$ (el círculo indica integral a la vuelta completa). Vale el área encerrada: positiva en sentido horario y negativa en antihorario.

Como curvas distintas entre $1$ y $2$ encierran áreas distintas, **el trabajo depende de la trayectoria**. Lo mismo sucede con el calor $Q$.

### 3. Energía interna, experimento de Joule y Primer Principio

Entre dos estados de equilibrio $1$ y $2$, $Q_{1\to 2}$ y $W_{1\to 2}$ cambian según la ruta. Sin embargo, su resta $Q_{1\to 2} - W_{1\to 2}$ siempre da el mismo valor. Eso define una función de estado **extensiva** (proporcional al tamaño del sistema) llamada **energía interna** $U$. Reúne toda la energía cinética y potencial microscópica del sistema (traslación, rotación, vibración y enlaces).

> [!important] Primer Principio de la Termodinámica
> El cambio $\Delta U$ (final menos inicial) iguala al calor absorbido menos el trabajo realizado por el sistema. Usamos $\delta Q$ y $\delta W$ (diferenciales inexactas, dependientes de la ruta), mientras $dU$ es exacta (solo importa inicio y final). En todo ciclo cerrado ($\Delta U_{\text{ciclo}} = 0$), el calor neto iguala al trabajo neto: $\oint \delta Q = \oint \delta W$.

$$
\Delta U = U_2 - U_1 = Q_{1\to 2} - W_{1\to 2}, \qquad dU = \delta Q - \delta W
$$

En 1843, **Joule** sumergió en agua aislada dos recipientes unidos por una llave: uno con gas y otro vacío. Así midió cómo depende $U$ de las variables. Al abrir la llave ocurre una **expansión libre** contra el vacío. No entra calor ($Q = 0$) ni se empuja ningún émbolo ($W = 0$), luego $\Delta U = 0$. Aunque $p$ y $V$ cambian bruscamente, la temperatura del agua no varió cuando el gas estaba suficientemente diluido.

> [!note] Ley de Joule para el gas ideal
> La energía interna de un gas ideal depende **únicamente de su temperatura absoluta**: $U = U(T)$. Aquí $C_V$ es el calor molar a volumen constante (calor para subir $1\text{ K}$ un mol con $V$ fijo). Si $C_V$ es constante, valen $dU = nC_V\,dT$ y $\Delta U = nC_V(T_2 - T_1)$ en *cualquier* proceso.

La **entalpía** $H = U + pV$ añade a la energía interna el trabajo necesario para hacer hueco al sistema frente a la presión exterior. Si solo hay trabajo de expansión $p\,dV$, diferenciar a presión constante da $dH = dU + p\,dV = (\delta Q_p - p\,dV) + p\,dV = \delta Q_p$. Aquí $\delta Q_p$ es el calor a presión constante. Para un gas ideal, $dH = nC_p\,dT$ vale siempre, donde $C_p$ es el calor molar a presión constante.

### 4. Relación de Mayer e índice adiabático

Calentamos $n$ moles de gas ideal en un mismo salto $dT$ por dos rutas distintas:
- **A volumen constante ($dV = 0$):** no hay trabajo, luego $\delta Q_V = dU = nC_V\,dT$.
- **A presión constante ($dp = 0$):** diferenciando la ecuación del gas ideal $pV = nRT$ (con $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$ la constante universal de los gases), el trabajo vale $\delta W = p\,dV = nR\,dT$. Por tanto, $\delta Q_p = dU + nR\,dT = nC_p\,dT$.

Como $dU$ solo depende de $dT$, coincide en ambas rutas. Igualando salen la **relación de Mayer** y el **índice adiabático** $\gamma$ (usado enseguida en procesos sin intercambio de calor):

$$
C_p - C_V = R, \qquad \gamma = \frac{C_p}{C_V} > 1
$$

Recordando los grados de libertad de [[temperatura-gas-ideal-y-teoria-cinetica]] ($3$ de traslación frente a $5$ al añadir $2$ rotaciones):
- **Gas monoatómico** ($\text{He}, \text{Ar}$): $C_V = \frac{3}{2}R$, $C_p = \frac{5}{2}R$, $\gamma = \frac{5}{3} \approx 1{,}67$.
- **Gas diatómico rígido** ($\text{N}_2, \text{O}_2$, aire a $\sim 300\text{ K}$): $C_V = \frac{5}{2}R$, $C_p = \frac{7}{2}R$, $\gamma = \frac{7}{5} = 1{,}40$.

Siempre se cumple $C_p > C_V$: a presión constante, parte del calor se gasta en expandirse y no en subir $T$.

### 5. Procesos elementales reversibles de un gas ideal

Estudiamos cuatro transformaciones cuasiestáticas de raíz griega: **isócoro** (mismo volumen) e **isóbaro** (misma presión). También **isotermo** (misma temperatura; su curva es una *isoterma*) y **adiabático** (sin calor, $\delta Q = 0$).

En un **proceso adiabático reversible**, el Primer Principio da $dU = -\delta W$, es decir $nC_V\,dT = -p\,dV$. Sustituyendo $p = \frac{nRT}{V}$ y separando variables:

$$
C_V \frac{dT}{T} = -R \frac{dV}{V} \implies \frac{dT}{T} = -(\gamma - 1)\frac{dV}{V}
$$

Suponemos $C_V$ y $\gamma$ constantes en el rango de temperaturas. Al integrar y usar $\frac{R}{C_V} = \frac{C_p - C_V}{C_V} = \gamma - 1$ nacen las **ecuaciones de Poisson**: $TV^{\gamma-1} = \text{cte}$. Combinando con $pV = nRT$ se obtienen $pV^\gamma = \text{cte}$ y $Tp^{(1-\gamma)/\gamma} = \text{cte}$ (o $p^{1-\gamma}T^\gamma = \text{cte}$). Como $\gamma > 1$, en el plano $p$-$V$ la adiabática baja **más empinada** que la isoterma que cruza el mismo punto ($\left|\frac{dp}{dV}\right|_{\text{adiab}} = \gamma\frac{p}{V} > \frac{p}{V} = \left|\frac{dp}{dV}\right|_{\text{isot}}$).

| Proceso (cuasiestático, gas ideal) | Condición y relación | $\Delta U = U_2 - U_1$ | Trabajo $W_{1\to 2}$ | Calor $Q_{1\to 2}$ | $\Delta H = H_2 - H_1$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Isócoro** | $V = \text{cte}$, $\frac{p}{T} = \text{cte}$ | $nC_V(T_2 - T_1)$ | $0$ | $nC_V(T_2 - T_1)$ | $nC_p(T_2 - T_1)$ |
| **Isóbaro** | $p = \text{cte}$, $\frac{V}{T} = \text{cte}$ | $nC_V(T_2 - T_1)$ | $p(V_2 - V_1) = nR(T_2 - T_1)$ | $nC_p(T_2 - T_1)$ | $nC_p(T_2 - T_1)$ |
| **Isotermo** | $T = \text{cte}$, $pV = \text{cte}$ | $0$ | $nRT\ln\frac{V_2}{V_1} = nRT\ln\frac{p_1}{p_2}$ | $W_{1\to 2}$ | $0$ |
| **Adiabático rev.** | $\delta Q = 0$, $pV^\gamma = \text{cte}$ | $nC_V(T_2 - T_1)$ | $-nC_V(T_2 - T_1) = \frac{p_1V_1 - p_2V_2}{\gamma - 1}$ | $0$ | $nC_p(T_2 - T_1)$ |

**Ejemplo resuelto (expansión isotérmica frente a adiabática):** tenemos $n = 1{,}0\text{ mol}$ de aire (diatómico ideal, $C_V = \frac{5}{2}R$, $\gamma = 1{,}40$) a $T_1 = 300\text{ K}$ y $V_1 = 10\text{ L}$. Se duplica su volumen hasta $V_2 = 20\text{ L}$ (en el cociente $V_2/V_1$ las unidades de volumen se cancelan).

1. *Expansión isotérmica ($T_2 = T_1 = 300\text{ K}$):* $\Delta U = 0$ porque $T$ no varía. El trabajo y el calor valen:

$$
W_{\text{isot}} = Q_{\text{isot}} = 1{,}0 \cdot 8{,}314 \cdot 300 \cdot \ln\left(\frac{20}{10}\right) \approx 1729\text{ J}
$$

2. *Expansión adiabática reversible ($Q = 0$):* hallamos $T_2$ con $T_2 V_2^{\gamma-1} = T_1 V_1^{\gamma-1}$:

$$
T_2 = 300 \cdot \left(\frac{10}{20}\right)^{0{,}40} \approx 227{,}36\text{ K}
$$

El aire se enfría porque gasta su propia energía interna al empujar el émbolo. El trabajo vale:

$$
W_{\text{adiab}} = -\Delta U = -1{,}0 \cdot \frac{5}{2} \cdot 8{,}314 \cdot (227{,}36 - 300) \approx 1510\text{ J}
$$

En el diagrama $p$-$V$, $W_{\text{isot}} > W_{\text{adiab}}$ porque el calor entrante sostiene la presión durante la expansión isoterma.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con el Primer Principio y los procesos
> - **Mezclar convenios de signos para $W$:** en Física e Ingeniería usamos $\Delta U = Q - W$, con $W > 0$ al expandirse. En Química suele escribirse $\Delta U = Q + W'$, donde $W' = -W$ es el trabajo *sobre* el gas. No mezcles fórmulas de ambos convenios.
> - **Confundir adiabático con isotermo:** en un proceso **adiabático** vale $Q = 0$, pero $\Delta U = -W \neq 0$ (cambia $T$). En un **isotermo** de gas ideal vale $\Delta U = 0$, pero $Q = W \neq 0$ (entra o sale calor).
> - **Aplicar Poisson a una expansión irreversible:** $pV^\gamma = \text{cte}$ exige proceso adiabático **y reversible**. En una expansión libre en vacío ($Q = 0$, $W = 0$), un gas ideal mantiene $T$ constante y *no* cumple $TV^{\gamma-1} = \text{cte}$.
> - **Confundir $\delta W = p\,dV$ con $W = p\Delta V$:** sacar $p$ fuera de la integral solo es válido a presión constante (proceso isóbaro).
> - **Limitar $\Delta U = nC_V\Delta T$ al proceso isócoro:** como $U = U(T)$ en un gas ideal, esa fórmula vale en **cualquier** proceso. En cambio, $Q = nC_V\Delta T$ sí exige volumen constante.
> - **Mezclar $\text{atm}\cdot\text{L}$ con julios:** fuera del SI usa $1\text{ atm}\cdot\text{L} = 101{,}325\text{ J}$.

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** usa $\Delta U = Q - W$ como base del ciclo de Carnot y de las máquinas térmicas. Las prácticas de calorimetría (medida experimental de calores) y del índice $\gamma$ comprueban directamente estas relaciones.
- **Acústica (bloque de Ondas):** las compresiones y rarefacciones (zonas de aire menos comprimido) de un sonido son tan rápidas que casi no intercambian calor. Siguen un proceso adiabático, lo que explica el factor $\gamma$ en la rapidez sonora $v = \sqrt{\gamma RT/M}$ (con masa molar $M$ en $\text{kg/mol}$).
- **Química y Termodinámica Técnica:** prefieren la entalpía $H = U + pV$ para reacciones a presión atmosférica constante y a menudo usan $\Delta U = Q + W_{\text{sobre}}$.

## Conceptos Relacionados

- [[temperatura-gas-ideal-y-teoria-cinetica]] — Aporta la ecuación del gas ideal, la temperatura absoluta y los valores microscópicos de $C_V$ por equipartición.
- [[trabajo-energia-y-fuerzas-conservativas]] — Esta nota amplía el balance mecánico de trabajo y energía de aquella añadiendo intercambios de calor y energía interna microscópica.
- [[integral-de-riemann-y-aplicaciones]] — Formaliza la integral definida que calcula el trabajo de expansión $W = \int p\,dV$ como área bajo la curva $p$-$V$.
- [[segundo-principio-maquinas-termicas-y-carnot]] — Continúa esta nota imponiendo el límite direccional al paso de calor en trabajo mediante motores, refrigeradores y el ciclo de Carnot.
- [[entropia-desigualdad-de-clausius-y-orden-microscopico]] — Usa el balance $\delta Q_{\text{rev}} = dU + p\,dV$ y los procesos elementales aquí deducidos para calcular variaciones de entropía.
- [[ecuacion-de-ondas-y-propagacion-en-medios]] — Aplica la compresión adiabática $pV^\gamma = \text{cte}$ e índice $\gamma$ para deducir la rapidez del sonido $v = \sqrt{\gamma RT/M}$ en un gas ideal.
- [[map-fisica-fg2]] — Completa el primer fundamento de Termodinámica en Física General 2 antes del Segundo Principio, las máquinas térmicas y la entropía.

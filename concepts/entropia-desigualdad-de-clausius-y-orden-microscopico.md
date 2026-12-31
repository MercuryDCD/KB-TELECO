---
area: fisica
subarea: termodinamica
secondary_areas:
  - matematicas
sources:
  - fisica-fg2
status: seed
aliases:
  - entropía
  - desigualdad de Clausius
  - teorema de Clausius
  - principio de aumento de la entropía
  - entropía del universo
  - degradación de la energía
  - diagrama entrópico
  - diagrama T-S
  - proceso isentrópico
  - entropía estadística
  - fórmula de Boltzmann
  - multiplicidad microscópica
  - expansión libre
prerequisites:
  - "[[segundo-principio-maquinas-termicas-y-carnot]]"
  - "[[calor-primer-principio-y-procesos-termodinamicos]]"
  - "[[temperatura-gas-ideal-y-teoria-cinetica]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
updated: 2026-12-30
---

# Entropía, Desigualdad de Clausius y Orden Microscópico

Esta nota convierte el Segundo Principio en una ley cuantitativa aplicable a cualquier proceso, no solo a motores cíclicos, dentro de Física General 2. En [[segundo-principio-maquinas-termicas-y-carnot]] vimos que la naturaleza prohíbe pasar calor espontáneamente del frío al caliente o transformar todo el calor en trabajo. Sin embargo, esos enunciados de máquinas térmicas describen mal otros fenómenos. Por ejemplo, una gota de tinta que se difunde o un choque inelástico (con pérdida de energía mecánica). Aquí definimos la **entropía** como función de estado, deducimos la desigualdad de Clausius y la ligamos con las configuraciones microscópicas del sistema.

## Intuición e Invariante

La entropía mide cuánta energía ha perdido utilidad para hacer trabajo. A escala microscópica, cuenta de cuántas formas distintas pueden ordenarse las moléculas manteniendo igual aspecto macroscópico. En todo proceso natural irreversible (que no puede deshacerse sin alterar el entorno), la entropía total del sistema más el entorno aumenta. Solo se mantiene constante en un proceso ideal perfectamente reversible.

Recuerda de [[segundo-principio-maquinas-termicas-y-carnot]] el ciclo ideal de Carnot entre dos focos. En él, el cociente entre calor y temperatura se compensa exactamente entre ambos focos. De [[calor-primer-principio-y-procesos-termodinamicos]], recuerda qué es una función de estado, como la energía interna. Su variación solo depende del inicio y del final, no del camino seguido. De [[temperatura-gas-ideal-y-teoria-cinetica]], recuerda que la temperatura absoluta refleja la agitación media de las partículas.

Imagina una caja dividida por un tabique con gas en una mitad y vacío en la otra. Al retirar el tabique, las moléculas se reparten solas por todo el volumen. Nadie las empuja ni entra calor, así que la energía total no cambia. Aun así la caja queda más "desordenada" porque hay muchísimas más formas de repartir las moléculas. Que todas vuelvan por azar a un solo lado es tan improbable que nunca se observa. Algo parecido pasa al inyectar calor en un cuerpo frío frente a uno caliente. En un sólido frío casi quieto el calor desordena mucho; en uno muy agitado apenas cambia el orden relativo.

El invariante central es el **principio de aumento de la entropía**: a diferencia de la energía, la entropía **no se conserva**. En un sistema aislado (universo igual a sistema más entorno), los procesos posibles solo pueden conservarla o hacerla crecer.

![[assets/entropia-desigualdad-de-clausius-y-orden-microscopico-diagrama-ts.svg]]

## Formalismo Canónico

Primero definimos la entropía desde el ciclo de Carnot y deducimos la desigualdad de Clausius. Después recopilamos su cálculo exacto en los procesos elementales, leemos el diagrama entrópico y cerramos con la fórmula microscópica de Boltzmann.

### 1. La entropía como función de estado

En [[segundo-principio-maquinas-termicas-y-carnot]] estudiamos el ciclo reversible de Carnot entre un foco caliente $T_1$ y uno frío $T_2$. En él se cumple $|Q_2|/Q_1 = T_2/T_1$. Aquí $Q_1 > 0$ es el calor absorbido del foco caliente y $Q_2 = -|Q_2| < 0$ el calor cedido al foco frío. Reescribiendo con esos signos:

$$
\frac{Q_1}{T_1} + \frac{Q_2}{T_2} = 0
$$

Cualquier ciclo cerrado reversible en el plano presión-volumen ($p$-$V$) puede descomponerse en una rejilla de infinitos ciclos de Carnot estrechos. Los tramos interiores se recorren en sentidos opuestos y se cancelan, quedando solo el contorno exterior. Al sumar todas las contribuciones aparece el **teorema de Clausius** para procesos reversibles:

$$
\oint \frac{\delta Q_{\text{rev}}}{T} = 0
$$

El círculo en $\oint$ indica una suma integral a lo largo de un ciclo cerrado. Usamos $\delta Q_{\text{rev}}$ (con $\delta$, no $d$) porque el calor elemental reversible depende del camino elegido; $T$ es la temperatura absoluta en kelvin ($\text{K}$). Cuando la integral cerrada vale siempre cero, el resultado entre dos estados $1$ y $2$ no depende de la ruta. Eso define una función de estado extensiva (proporcional a la cantidad de materia) llamada **entropía** $S$, medida en julios por kelvin ($\text{J/K}$).

> [!important] Definición termodinámica de entropía
> Aunque el calor $\delta Q_{\text{rev}}$ depende del camino, dividirlo por $T$ crea una diferencial exacta $dS$ (solo importa el inicio y el final). Queremos calcular $\Delta S = S_2 - S_1$ entre dos estados, incluso tras un proceso real irreversible. Basta imaginar un **camino reversible ficticio** que una el mismo inicio $1$ y final $2$.

$$
dS \equiv \frac{\delta Q_{\text{rev}}}{T}, \qquad \Delta S = S_2 - S_1 = \int_{1}^{2} \frac{\delta Q_{\text{rev}}}{T}
$$

### 2. Desigualdad de Clausius y principio de aumento de la entropía

En un ciclo irreversible (real), el primer teorema de Carnot impone un rendimiento térmico $\eta_{\text{irr}}$ menor que el de Carnot ($\eta_C$). Es decir, $1 - |Q_2|/Q_1 < 1 - T_2/T_1$. Reordenando con signos algebraicos resulta $Q_1/T_1 + Q_2/T_2 < 0$. Generalizando a cualquier ciclo obtenemos la **desigualdad de Clausius**:

$$
\oint \frac{\delta Q}{T} \le 0
$$

La igualdad vale únicamente para ciclos reversibles; el signo $<$ rige cuando hay alguna irreversibilidad. Aquí $T$ es la temperatura absoluta en la frontera donde entra o sale $\delta Q$.

Consideremos ahora un ciclo de dos tramos: un camino real cualquiera de $1$ a $2$, y un regreso *reversible* de $2$ a $1$. Aplicando la desigualdad de Clausius a la vuelta completa:

$$
\int_{1 \to 2} \frac{\delta Q}{T} + \int_{2 \to 1} \frac{\delta Q_{\text{rev}}}{T} \le 0
$$

La segunda integral equivale exactamente a $S_1 - S_2 = -(S_2 - S_1)$. Despejando resulta la desigualdad fundamental para cualquier cambio entre estados de equilibrio:

$$
\Delta S = S_2 - S_1 \ge \int_{1 \to 2} \frac{\delta Q}{T}
$$

Si el sistema está **aislado**, no entra ni sale calor ($\delta Q = 0$). La integral se anula y resulta $\Delta S_{\text{aislado}} \ge 0$. Puesto que todo sistema junto con su entorno forma un sistema aislado (**universo termodinámico**), se cumple siempre:

$$
\Delta S_{\text{univ}} = \Delta S_{\text{sist}} + \Delta S_{\text{ent}} \ge 0
$$

Esta desigualdad resume el Segundo Principio de forma universal:
- **$\Delta S_{\text{univ}} = 0$:** proceso reversible (límite ideal sin pérdidas).
- **$\Delta S_{\text{univ}} > 0$:** proceso irreversible (todo proceso espontáneo real).
- **$\Delta S_{\text{univ}} < 0$:** proceso imposible en la naturaleza.

Cuando $\Delta S_{\text{univ}} > 0$, la energía total se conserva pero **se degrada**. Parte de su capacidad para hacer trabajo útil se pierde para siempre al igualarse temperaturas o disiparse en calor.

### 3. Variación de entropía en procesos elementales y expansión libre

En esta sección los subíndices $1$ y $2$ designan el estado inicial y final del gas (no focos térmicos). Con $\Delta S = \int_1^2 \delta Q_{\text{rev}}/T$ y la integral definida de [[integral-de-riemann-y-aplicaciones]] calculamos $\Delta S$ para $n$ moles de gas ideal. Suponemos constantes sus calores molares $C_V$ y $C_p = C_V + R$ (calor para subir $1\text{ K}$ un mol a volumen o presión fijos), junto con $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$.

Por el Primer Principio, el calor elemental reversible vale $\delta Q_{\text{rev}} = dU + p\,dV$, donde $U$ es la energía interna, $p$ la presión y $V$ el volumen. En un gas ideal $dU = nC_V\,dT$ (porque $U$ solo depende de $T$) y $p = nRT/V$. Dividiendo por $T$ e integrando desde $(T_1, V_1)$ hasta $(T_2, V_2)$ resulta:

$$
\Delta S = nC_V \ln\left(\frac{T_2}{T_1}\right) + nR \ln\left(\frac{V_2}{V_1}\right)
$$

Usamos la ley del gas ideal ($p_1V_1/T_1 = p_2V_2/T_2$) y la relación de Mayer ($C_p - C_V = R$). Así obtenemos la fórmula equivalente en función de $T$ y $p$:

$$
\Delta S = nC_p \ln\left(\frac{T_2}{T_1}\right) - nR \ln\left(\frac{p_2}{p_1}\right)
$$

| Proceso | Fórmula de $\Delta S_{\text{sist}}$ | Signo típico / comentario |
| :--- | :--- | :--- |
| **Isotermo reversible ($T$ fija)** | $Q_{\text{rev}}/T$ | Positivo si absorbe calor, negativo si cede. |
| **Cambio de fase ($T$ fija)** | $\pm mL/T$ | $m$ es la masa y $L$ el calor latente; $+$ funde/vaporiza, $-$ solidifica/condensa. |
| **Expansión isoterma (gas ideal)** | $nR\ln(V_2/V_1) = nR\ln(p_1/p_2)$ | Positivo si se expande ($V_2 > V_1$). |
| **Isócoro ($V$ fijo, gas ideal)** | $nC_V\ln(T_2/T_1)$ | Aproxima infinitos focos separados por $dT$. |
| **Isóbaro ($p$ fija, gas ideal)** | $nC_p\ln(T_2/T_1)$ | Mayor en valor absoluto ($\|\Delta S\|$) que el isócoro para igual $\Delta T$ ($C_p > C_V$). |
| **Adiabático reversible ($\delta Q = 0$)** | $0$ | Sin paso de calor y reversible: llamado **isentrópico** ($S$ constante). |
| **Expansión libre (gas ideal)** | $nR\ln(V_2/V_1)$ | Irreversible ($Q=0$, trabajo $W=0$, $\Delta T=0$); $\Delta S_{\text{ent}} = 0$, luego $\Delta S_{\text{univ}} > 0$. |

En la **expansión libre** se ve clara la potencia de la entropía como función de estado. El proceso real no tiene calor ($Q = 0$) ni trabajo ($W = 0$), pero conecta $(V_1, T)$ con $(V_2, T)$. Sustituyéndolo por una expansión *isoterma reversible* entre los mismos extremos obtenemos $\Delta S_{\text{gas}} = nR\ln(V_2/V_1) > 0$. Como las paredes aislantes impiden cambiar el entorno ($\Delta S_{\text{ent}} = 0$), el universo gana exactamente esa entropía.

### 4. Diagrama entrópico $T$-$S$ del ciclo de Carnot

De $dS = \delta Q_{\text{rev}}/T$ se despeja inmediatamente $\delta Q_{\text{rev}} = T\,dS$. Por tanto, en una gráfica de temperatura absoluta $T$ frente a entropía $S$ (**diagrama entrópico**), el calor reversible intercambiado es el **área bajo la curva**.

El ciclo de Carnot entre los focos $T_1$ (caliente) y $T_2$ (frío) adopta la forma de un **rectángulo exacto**:
- **Isotermas ($1 \to 2$ y $3 \to 4$):** rectas horizontales a alturas $T_1$ y $T_2$.
- **Adiabáticas reversibles ($2 \to 3$ y $4 \to 1$):** rectas verticales a entropías constantes $S_2$ y $S_1$ (isentrópicas).

Si llamamos $\Delta S = S_2 - S_1$ al ancho del rectángulo, las tres áreas salen sin integrales:
- Calor absorbido arriba: $Q_1 = T_1 \Delta S$.
- Calor cedido abajo: $|Q_2| = T_2 \Delta S$.
- Trabajo neto (área interior del rectángulo): $W_{\text{neto}} = Q_1 - |Q_2| = (T_1 - T_2)\Delta S$.

Dividir el área interior entre el área total recupera al instante $\eta_C = \frac{(T_1 - T_2)\Delta S}{T_1 \Delta S} = 1 - \frac{T_2}{T_1}$.

### 5. Interpretación microscópica de Boltzmann

A escala atómica, un mismo estado macroscópico ($p, V, T$) admite millones de configuraciones internas distintas. Cada una fija las posiciones y velocidades concretas de todas las moléculas. Llamamos **multiplicidad** $\Omega$ (en muchos apuntes también $w$) a ese número de microestados compatibles.

En 1877, **Ludwig Boltzmann** ligó la entropía macroscópica con el logaritmo de la multiplicidad mediante la constante de Boltzmann $k_B = 1{,}381 \times 10^{-23}\text{ J/K}$:

$$
S = k_B \ln \Omega, \qquad \Delta S = S_2 - S_1 = k_B \ln\left(\frac{\Omega_2}{\Omega_1}\right)
$$

El logaritmo asegura que la entropía sea **extensiva** (aditiva). Al unir dos sistemas independientes $A$ y $B$, sus combinaciones posibles se multiplican ($\Omega_{AB} = \Omega_A \Omega_B$). Gracias al logaritmo, sus entropías se suman: $S_{AB} = k_B \ln(\Omega_A \Omega_B) = S_A + S_B$.

Además, como existe al menos una configuración ($\Omega \ge 1$), el valor mínimo es $S = k_B \ln 1 = 0$. Por tanto, la entropía absoluta **nunca es negativa**.

**Conexión con la expansión libre:** supón $N$ moléculas que pasan de ocupar un volumen $V_1$ a uno mayor $V_2$. La probabilidad de hallar una molécula en $V_1$ frente a $V_2$ es $V_1/V_2$. Por independencia, la relación de multiplicidades es $\Omega_2/\Omega_1 = (V_2/V_1)^N$. Aplicando Boltzmann y recordando $R = N_A k_B$ (donde $N_A \approx 6{,}022 \times 10^{23}\text{ mol}^{-1}$ es el número de Avogadro y $N = nN_A$):

$$
\Delta S = k_B \ln\left[\left(\frac{V_2}{V_1}\right)^N\right] = Nk_B \ln\left(\frac{V_2}{V_1}\right) = nR \ln\left(\frac{V_2}{V_1}\right)
$$

La fórmula estadística de Boltzmann coincide exactamente con el resultado macroscópico de Clausius. En un mol ($N \approx 6{,}022 \times 10^{23}$) que duplica su volumen, la probabilidad de regreso espontáneo es $(1/2)^N$. Ese número es indistinguible de cero en la práctica.

**Ejemplo resuelto (dos procesos irreversibles):**

1. *Flujo de calor entre dos focos:* pasan $Q = 1000\text{ J}$ (julios) desde un foco caliente a $T_1 = 500\text{ K}$ hacia uno frío a $T_2 = 250\text{ K}$. Como cada foco mantiene fija su temperatura, aplicamos $\Delta S = Q/T$ a cada uno:

$$
\Delta S_1 = \frac{-1000}{500} = -2{,}0\text{ J/K}, \qquad \Delta S_2 = \frac{+1000}{250} = +4{,}0\text{ J/K}
$$

$$
\Delta S_{\text{univ}} = \Delta S_1 + \Delta S_2 = +2{,}0\text{ J/K} > 0
$$

La energía total no cambió ($-1000 + 1000 = 0$), pero el universo ganó $2{,}0\text{ J/K}$ de entropía, confirmando un proceso espontáneo e irreversible. Si intentase ir en sentido inverso, $\Delta S_{\text{univ}} = -2{,}0\text{ J/K} < 0$, lo que resulta imposible.

2. *Expansión libre de un mol de gas ideal:* se expande de $V_1 = 5\text{ L}$ (litros) a $V_2 = 10\text{ L}$ en un recipiente aislado ($Q = 0$, $W = 0$).

$$
\Delta S_{\text{gas}} = 1{,}0 \cdot 8{,}314 \cdot \ln\left(\frac{10}{5}\right) \approx +5{,}76\text{ J/K}, \qquad \Delta S_{\text{ent}} = 0 \implies \Delta S_{\text{univ}} \approx +5{,}76\text{ J/K}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos al calcular y razonar con entropía
> - **Integrar el calor irreversible real $\int \delta Q_{\text{irr}}/T$:** en una expansión libre $Q = 0$, lo que haría pensar erróneamente que $\Delta S = 0$. Para hallar $\Delta S$ debes sustituir el tramo irreversible por un camino **reversible** entre los mismos extremos inicial y final.
> - **Creer que la entropía de un sistema nunca baja:** sí disminuye en sistemas no aislados que ceden calor, como al congelar agua o enfriar un foco. Lo que jamás disminuye es la suma **sistema más entorno** ($\Delta S_{\text{univ}} \ge 0$).
> - **Confundir adiabático con isentrópico:** todo proceso adiabático *reversible* es isentrópico ($\Delta S = 0$). En cambio, un proceso adiabático *irreversible* (como la expansión libre o la compresión brusca con fricción) tiene $Q = 0$ pero $\Delta S > 0$.
> - **Sacar $T$ fuera de la integral cuando cambia la temperatura:** $\Delta S = Q/T$ solo vale a temperatura constante (isotermas o cambios de fase). Al calentar un cuerpo sólido o líquido de calor específico $c$, hay que integrar $\Delta S = \int_{T_1}^{T_2} \frac{mc\,dT}{T} = mc\ln(T_2/T_1)$.
> - **Tratar la entropía como magnitud conservada:** la energía o la carga eléctrica se conservan siempre. En cambio, la entropía se *crea* en todo proceso irreversible.

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** usa la entropía como cierre cuantitativo del bloque de Termodinámica. En apuntes clásicos suele escribirse $w$ en vez de $\Omega$ para la multiplicidad. Muchos formularios resumen $dS = \delta Q/T$ dando por hecho un camino reversible.
- **Teoría de la Información:** en 1948, **Claude Shannon** midió la incertidumbre de mensajes con probabilidades $p_i$ como $H = -\sum p_i \log_2 p_i$ (en bits, usando logaritmo base $2$). Si los $\Omega$ estados son equiprobables ($p_i = 1/\Omega$), resulta $H = \log_2 \Omega$, con la misma forma matemática que Boltzmann salvo $k_B$ y la base.
- **Física Estadística y Tercer Principio:** cerca del cero absoluto ($T \to 0\text{ K}$), un cristal perfecto cae en un único estado de mínima energía ($\Omega = 1$). Por $S = k_B \ln \Omega$, su entropía tiende a cero (**Tercer Principio**).

## Conceptos Relacionados

- [[segundo-principio-maquinas-termicas-y-carnot]] — Aporta el ciclo de Carnot y la cota entre máquinas reales e ideales que originan la entropía.
- [[calor-primer-principio-y-procesos-termodinamicos]] — Proporciona el balance $\delta Q = dU + p\,dV$, la relación de Mayer y los cuatro procesos elementales cuyas entropías se deducen aquí.
- [[temperatura-gas-ideal-y-teoria-cinetica]] — Suministra la ecuación del gas ideal, la escala kelvin y la constante de Boltzmann $k_B$ presentes en $S = k_B \ln \Omega$.
- [[integral-de-riemann-y-aplicaciones]] — Formaliza las integrales definidas que calculan $\Delta S = \int \delta Q_{\text{rev}}/T$ y el área encerrada en el diagrama entrópico $T$-$S$.
- [[map-fisica-fg2]] — Cierra el bloque de Termodinámica dentro del mapa de Física General 2 antes de entrar en el estudio de las oscilaciones.

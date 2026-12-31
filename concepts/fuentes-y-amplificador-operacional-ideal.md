---
area: circuitos-y-electronica
subarea: fundamentos-de-circuitos
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - generadores independientes
  - generadores dependientes
  - fuentes controladas
  - amplificador operacional ideal
  - AO ideal
  - op-amp
  - cortocircuito virtual
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[leyes-de-kirchhoff-y-topologia-circuital]]"
updated: 2026-12-20
---

# Fuentes y Amplificador Operacional Ideal

Los elementos pasivos de [[variables-electricas-y-elementos-basicos]] solo disipan o guardan energía, así que hacen falta elementos activos que alimenten la red. Al conectar estos generadores bajo las leyes de conservación de [[leyes-de-kirchhoff-y-topologia-circuital]], modelamos baterías, transistores y circuitos integrados. En particular, una fuente cuya salida multiplica otra tensión por una ganancia enorme origina el amplificador operacional ideal.

## Intuición e Invariante

Las fuentes ideales fijan la tensión o la corriente de una rama sin importar qué haya conectado. Las fuentes reales, en cambio, limitan su entrega mediante una resistencia interna. El amplificador operacional ideal es un generador de tensión controlado. Iguala sus dos entradas cuando la salida se conecta hacia la entrada que resta (realimentación negativa).

Recuerda de [[variables-electricas-y-elementos-basicos]] que un elemento activo puede entregar potencia neta positiva (ritmo positivo de energía aportada). Por su parte, [[leyes-de-kirchhoff-y-topologia-circuital]] garantiza que cualquier corriente inyectada se reparte sin pérdidas entre los nodos.

Piensa en una batería de coche de $12\text{ V}$. Si fuera ideal, mantendría $12\text{ V}$ aunque conectaras un motor gigante; en la realidad su resistencia interna hace caer la tensión al pedirle mucha corriente. Un amplificador operacional con realimentación negativa actúa como un termostato rápido. Mide la diferencia entre la entrada deseada y la señal devuelta desde la salida, y ajusta su salida hasta anular ese error.

El invariante esencial es que la realimentación negativa intercambia una ganancia interna enorme e imprecisa por una relación exacta fijada solo por resistencias externas.

## Formalismo Canónico

Los generadores se dividen en **independientes** (imponen su señal desde fuera) y **dependientes** (su valor depende linealmente de otra tensión o corriente del circuito).

> [!note] Generadores independientes (ideales frente a reales)
> - **Generador ideal de tensión $V_g(t)$:** impone la tensión entre sus bornes (terminales de conexión) sin importar qué corriente $i(t)$ circule; puede entregar potencia ilimitada.
> - **Generador ideal de corriente $I_g(t)$:** impone la corriente de su rama sin importar qué tensión $v(t)$ aparezca en bornes.
> - **Generadores reales:** añaden una resistencia interna $R_g$ que limita la potencia entregable. Se conecta en serie (en cadena por el mismo camino) al generador de tensión. En el de corriente va en paralelo (camino alternativo entre los mismos nodos).

Los **generadores dependientes** modelan semiconductores como transistores y amplificadores. Existen cuatro variantes según la magnitud de control ($v(t)$ o $i(t)$) y la magnitud controlada:

| Tipo de fuente dependiente | Siglas habituales | Relación constitutiva | Unidades de la ganancia |
| :--- | :--- | :--- | :--- |
| Tensión controlada por tensión | VCVS (*Voltage-Controlled Voltage Source*) | $V_g(t) = \alpha\,v(t)$ | Adimensional (sin unidades, $\text{V/V}$) |
| Tensión controlada por corriente | CCVS (*Current-Controlled Voltage Source*) | $V_g(t) = \beta\,i(t)$ | Ohmios ($\Omega = \text{V/A}$) |
| Corriente controlada por tensión | VCCS (*Voltage-Controlled Current Source*) | $I_g(t) = \alpha\,v(t)$ | Siemens ($\text{S} = \text{A/V}$) |
| Corriente controlada por corriente | CCCS (*Current-Controlled Current Source*) | $I_g(t) = \beta\,i(t)$ | Adimensional (sin unidades, $\text{A/A}$) |

El **Amplificador Operacional (AO)** es una VCVS diferencial (amplifica la resta entre dos entradas). Posee una entrada **no inversora** $V_P(t)$ (marcada con $+$, conserva el signo) y una entrada **inversora** $V_N(t)$ (marcada con $-$, invierte el signo).

Su modelo lineal incluye una resistencia de entrada $R_{\text{IN}}$ (*input*), una ganancia $\beta$ y una resistencia de salida $R_O$ (*output*). Todo el chip se alimenta desde fuentes externas $\pm V_{cc}$. Así genera una tensión interna $V_o(t)$, que iguala a la salida terminal $V_{\text{out}}(t)$ si $R_O = 0$ o sin carga:

$$
V_o(t) = \beta\big(V_P(t) - V_N(t)\big)
$$

![[assets/fuentes-y-amplificador-operacional-ideal-modelo-ao.svg]]

> [!important] Las dos reglas de oro del AO ideal (con realimentación negativa)
> Al tomar el límite ideal $R_{\text{IN}} = \infty$, $R_O = 0$ y $\beta \to \infty$ en régimen lineal (sin chocar contra los límites de alimentación $\pm V_{cc}$), se cumplen dos restricciones simultáneas:
> 1. **Corriente de entrada nula:** $i_P(t) = i_N(t) = 0$ (no entra ni sale corriente por los terminales $+$ y $-$).
> 2. **Cortocircuito virtual:** $V_P(t) = V_N(t)$ (una salida finita con $\beta \to \infty$ exige diferencia nula en la entrada).

**Ejemplo resuelto (amplificador inversor):** en el circuito derecho de la figura, $V_P = 0\text{ V}$ está conectado a **tierra** (nodo de referencia de $0\text{ V}$). Usamos la tensión de entrada $V_{\text{in}} = 0.5\text{ V}$, resistencia $R_1 = 1\text{ k}\Omega$ (kiloohmio, mil ohmios) y resistencia de realimentación $R_f = 10\text{ k}\Omega$. Por cortocircuito virtual, $V_N = V_P = 0\text{ V}$ (**tierra virtual**, $0\text{ V}$ sin conexión física a tierra). Aplicamos en el nudo inversor la ley de corrientes de Kirchhoff (LKI, suma nula de corrientes). Con $i_N = 0$, despejamos así la tensión de salida $V_{\text{out}}$:

$$
\frac{V_{\text{in}} - 0}{R_1} + \frac{V_{\text{out}} - 0}{R_f} = 0 \quad \Longrightarrow \quad V_{\text{out}} = -\frac{R_f}{R_1}V_{\text{in}} = -\frac{10\text{ k}\Omega}{1\text{ k}\Omega}(0.5\text{ V}) = -5\text{ V}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con fuentes y amplificadores operacionales
> - **Sin realimentación negativa no hay cortocircuito virtual:** si falta el lazo desde la salida hacia la entrada inversora ($-$), no puedes igualar $V_P = V_N$. En ese caso, el AO satura cerca de $+V_{cc}$ o $-V_{cc}$.
> - **Nunca apliques LKI en la salida del AO:** la corriente de salida $i_{\text{out}}$ no es cero ni sale de $i_P + i_N$. La suministran las fuentes externas $\pm V_{cc}$ omitidas en el símbolo simplificado.
> - **Conflictos topológicos ideales:** cortocircuitar una fuente ideal de tensión o dejar abierta una fuente ideal de corriente genera una contradicción imposible.

En la práctica, un AO real posee ancho de banda finito (límite de frecuencia máxima) y una pequeña corriente de polarización en sus transistores internos. Además, si el resultado teórico supera $\pm V_{cc}$ (por ejemplo $\pm 12\text{ V}$), el modelo lineal falla. En esa situación el dispositivo recorta la señal contra la alimentación.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** dibuja los generadores dependientes con un círculo acompañado de su expresión ($\alpha v(t)$ o $\beta i(t)$). Denota la ganancia del AO como $\beta$ y sus tensiones de entrada como $V_P$ y $V_N$.
- **Electrónica Analógica y bibliografía internacional:** emplea un rombo (diamante) para distinguir las fuentes dependientes de las independientes. Suele llamar $A_{OL}$ (del inglés *open-loop*, en lazo abierto) o $A_d$ (ganancia diferencial) a la ganancia interna, y $v_+, v_-$ a las entradas.

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define potencia, tensión y corriente para entender cómo entregan energía los generadores activos.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Aporta la ley de corrientes en nudos (LKI) con la que se resuelven redes con fuentes controladas y amplificadores operacionales.
- [[agrupacion-y-divisores-de-tension-y-corriente]] — Transforma generadores reales entre tensión y corriente y desplaza fuentes ideales sin alterar el circuito pasivo.
- [[teoremas-de-thevenin-y-norton]] — Reduce redes con fuentes independientes y controladas a un único generador real equivalente en bornes.
- [[analisis-por-mallas-y-nudos]] — Incorpora fuentes independientes, fuentes controladas y el amplificador operacional ideal dentro de los sistemas matriciales de corrientes de malla y tensiones de nudo.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Explica el origen físico no electrostático de la fuerza electromotriz $\varepsilon$ y la resistencia interna $r$ de un generador real.
- [[map-circuitos-iacr]] — Integra los elementos activos y el amplificador operacional dentro del bloque inicial de fundamentos de circuitos.

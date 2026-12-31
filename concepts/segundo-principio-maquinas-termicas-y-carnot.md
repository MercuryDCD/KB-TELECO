---
area: fisica
subarea: termodinamica
secondary_areas:
  - matematicas
sources:
  - fisica-fg2
status: seed
aliases:
  - segundo principio de la termodinámica
  - segunda ley de la termodinámica
  - procesos reversibles e irreversibles
  - flecha del tiempo
  - máquina térmica
  - motor térmico
  - rendimiento térmico
  - máquina frigorífica
  - refrigerador térmico
  - bomba de calor
  - coeficiente de operación
  - COP
  - eficiencia frigorífica
  - enunciado de Kelvin-Planck
  - enunciado de Clausius
  - ciclo de Carnot
  - teoremas de Carnot
prerequisites:
  - "[[calor-primer-principio-y-procesos-termodinamicos]]"
  - "[[temperatura-gas-ideal-y-teoria-cinetica]]"
updated: 2026-12-30
---

# Segundo Principio, Máquinas Térmicas y Ciclo de Carnot

Esta nota impone la restricción de sentido que el balance de energía no recoge en Termodinámica dentro de Física General 2. En [[calor-primer-principio-y-procesos-termodinamicos]] viste que la energía se conserva al intercambiar calor y trabajo en un ciclo. Sin embargo, muchos procesos permitidos por esa conservación jamás ocurren al revés, como enfriarse un café sin calentarse solo después. Aquí aprendes por qué el calor no se convierte íntegro en trabajo y cómo medimos motores y frigoríficos. También verás qué límite impone el ciclo ideal de Carnot, preparando el paso a [[entropia-desigualdad-de-clausius-y-orden-microscopico]].

## Intuición e Invariante

El Segundo Principio marca en qué dirección evolucionan los procesos reales y limita cuánto calor puede convertirse en trabajo útil. Aunque el trabajo se transforma por completo en calor por rozamiento, el proceso inverso siempre exige ceder parte del calor a un entorno más frío. Por eso, todo motor térmico tiene un rendimiento estrictamente menor que el cien por cien.

Recuerda de [[temperatura-gas-ideal-y-teoria-cinetica]] que la temperatura absoluta mide la agitación térmica media de las moléculas y decide hacia dónde fluye el calor. De [[calor-primer-principio-y-procesos-termodinamicos]], recuerda que un ciclo cerrado devuelve el gas a su estado inicial. Por ello su energía interna (la energía térmica total guardada en sus moléculas) no cambia y el calor neto iguala al trabajo neto.

Imagina una taza de café caliente sobre una mesa fría. Nunca viola la conservación de la energía que el café se caliente aún más enfriando el aire de la sala. Sin embargo, en la naturaleza solo ocurre el paso inverso: la energía fluye de lo caliente a lo frío hasta igualar temperaturas. De forma parecida, una central eléctrica mueve una turbina con calor de una caldera. Sin embargo, necesita condensar el vapor y verter calor sobrante al río o al aire.

El invariante central es una **asimetría fundamental** entre calor y trabajo, conocida como la **flecha termodinámica del tiempo**. Un proceso real deja una huella permanente en el sistema o en su entorno. Para maximizar el rendimiento entre dos temperaturas fijas, la máquina debe evitar cualquier pérdida por rozamiento y cualquier salto brusco de temperatura al intercambiar calor.

```mermaid
flowchart LR
    subgraph Motor["Motor térmico (produce trabajo)"]
        direction TB
        HC1["Foco caliente"] -- "calor absorbido" --> M["Ciclo motor"]
        M -- "trabajo útil" --> W1["Exterior"]
        M -- "calor cedido" --> HF1["Foco frío"]
    end
    subgraph Frigo["Máquina frigorífica / Bomba de calor"]
        direction TB
        HC2["Foco caliente"]
        F["Ciclo inverso"] -- "calor expulsado" --> HC2
        W2["Trabajo aportado"] --> F
        HF2["Foco frío"] -- "calor extraído" --> F
    end
    classDef hot fill:#4c0519,stroke:#fb7185,color:#ffe4e6,stroke-width:1.5px;
    classDef cold fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef work fill:#064e3b,stroke:#34d399,color:#d1fae5,stroke-width:1.5px;
    classDef dev fill:#292524,stroke:#fbbf24,color:#fef3c7,stroke-width:1.5px;
    class HC1,HC2 hot;
    class HF1,HF2 cold;
    class W1,W2 work;
    class M,F dev;
```

![[assets/segundo-principio-maquinas-termicas-y-carnot-ciclo-pv.svg]]

## Formalismo Canónico

Primero distinguimos los procesos reversibles ideales de los irreversibles reales. Después formulamos el rendimiento de motores y la eficiencia de refrigeradores. Por último, probamos la equivalencia de los dos enunciados clásicos y deducimos el ciclo y los teoremas de Carnot.

### 1. Procesos reversibles e irreversibles

Un proceso es **reversible** si el sistema y su entorno vuelven a su estado inicial sin alterar el resto del universo. Es una idealización teórica que sirve como techo de eficiencia. Un proceso es **irreversible** cuando esa vuelta exacta resulta imposible sin alterar el entorno.

Para que una transformación sea reversible deben cumplirse tres condiciones a la vez:
- **Sin disipación:** no hay rozamiento, resistencia eléctrica ni turbulencias que degraden energía ordenada en calor.
- **Calor sin saltos bruscos:** el calor solo fluye entre cuerpos con una diferencia mínima (infinitesimal) de temperatura.
- **Evolución cuasiestática:** los cambios son tan lentos que el sistema sigue casi en equilibrio en todo momento. Su reajuste interno tarda mucho menos que el propio experimento.

Todos los fenómenos cotidianos son irreversibles. Ocurre con la fricción, al expandir un gas al vacío, al mezclar tinta en agua o al pasar calor entre dos cuerpos a distinta temperatura.

### 2. Motores térmicos, frigoríficos y bombas de calor

Un **foco térmico** es un cuerpo tan grande que absorbe o cede calor manteniendo fija su temperatura absoluta (en kelvin, $\text{K}$). Consideramos un foco caliente a temperatura $T_1$ y uno frío a temperatura $T_2$, con $T_1 > T_2$.

Una **máquina térmica** o **motor térmico** hace recorrer un ciclo cerrado a una sustancia de trabajo (gas, vapor de agua o aire). Absorbe un calor $Q_1 > 0$ del foco caliente y entrega un trabajo neto $W > 0$. Además cede calor $|Q_2| > 0$ al foco frío (con signo negativo $Q_2 = -|Q_2| < 0$ porque sale del motor). Como el ciclo regresa al inicio, la variación de su energía interna $U$ es nula ($\Delta U_{\text{ciclo}} = 0$). El Primer Principio fija $W = Q_1 + Q_2 = Q_1 - |Q_2|$.

Definimos el **rendimiento térmico** $\eta$ (letra griega eta) como lo que obtenemos dividido entre lo que gastamos:

$$
\eta = \frac{W}{Q_1} = \frac{Q_1 - |Q_2|}{Q_1} = 1 - \frac{|Q_2|}{Q_1}
$$

Como el calor nunca desaparece gratis hacia trabajo, $0 \le \eta < 1$. En un motor térmico real el rendimiento ronda el $30\,\%$–$45\,\%$ en automóviles o centrales de vapor convencionales.

Una **máquina frigorífica** (nevera o aire acondicionado) invierte el ciclo. Gasta trabajo exterior $|W| > 0$ para sacar calor $|Q_2|$ del foco frío y expulsar $|Q_1| = |Q_2| + |W|$ al foco caliente. Una **bomba de calor** usa el mismo equipo, pero aprovecha el calor $|Q_1|$ vertido al cuarto caliente para calefacción. En ambos casos evitamos la palabra rendimiento, acotada a $1$. Hablamos de **eficiencia** o **coeficiente de operación** ($\varepsilon$, o COP por *Coefficient of Performance* en inglés): $\varepsilon_f$ para frigorífico y $\varepsilon_b$ para bomba de calor.

$$
\varepsilon_f = \frac{|Q_2|}{|W|} = \frac{|Q_2|}{|Q_1| - |Q_2|}, \qquad \varepsilon_b = \frac{|Q_1|}{|W|} = \frac{|Q_1|}{|Q_1| - |Q_2|} = \varepsilon_f + 1
$$

La relación $\varepsilon_b = \varepsilon_f + 1$ tiene sentido físico directo. La bomba entrega al cuarto el calor robado al frío más todo el trabajo eléctrico gastado por el compresor. Por eso ambos coeficientes pueden superar claramente el valor $1$ sin violar la conservación de la energía.

### 3. Enunciados de Kelvin-Planck y Clausius

Las dos formas clásicas del Segundo Principio prohíben máquinas perfectas distintas y resultan lógicamente equivalentes:

> [!important] Enunciados clásicos del Segundo Principio
> - **Kelvin-Planck (K-P):** es imposible construir un motor cíclico cuyo único efecto sea tomar calor de un solo foco y volverlo todo trabajo. Esto prohíbe $Q_2 = 0$ y $\eta = 1$.
> - **Clausius (C):** es imposible construir un frigorífico cíclico cuyo único efecto sea pasar calor de un foco frío a uno caliente sin trabajo exterior. Esto prohíbe $|W| = 0$ y $\varepsilon_f = \infty$.

**Equivalencia (por contradicción o reducción al absurdo):** ambas afirmaciones caen juntas si una sola fuera falsa.
- *Si fallase Clausius*, habría un frigorífico mágico que devolviera $|Q_2|$ desde $T_2$ hasta $T_1$ sin trabajo. Si lo acoplamos a un motor ordinario que vierte ese mismo $|Q_2|$ al foco frío, este foco no sufre cambio neto. El conjunto absorbería $Q_1 - |Q_2| = W$ del foco caliente y lo volvería todo trabajo, violando Kelvin-Planck.
- *Si fallase Kelvin-Planck*, habría un motor mágico que convirtiera íntegramente un calor $Q'$ del foco caliente en trabajo $W' = Q'$. Usamos ese trabajo $W'$ para mover un frigorífico normal que saca $|Q_2|$ del foco frío y vierte $|Q_2| + W'$ al caliente. El saldo neto pasa $|Q_2|$ del frío al caliente sin trabajo externo, violando Clausius.

### 4. Ciclo de Carnot con gas ideal

Para acercar el rendimiento al máximo teórico hay que suprimir toda irreversibilidad. El **ciclo de Carnot** logra ese límite con cuatro etapas reversibles y $n$ moles de gas ideal (moléculas diluidas que casi no interactúan). Supondremos constantes sus calores molares $C_p$ y $C_V$ (calor para subir $1\text{ K}$ un mol a presión o volumen fijos). Su cociente es el **índice adiabático** $\gamma = C_p/C_V > 1$, también constante:

1. **$1 \to 2$ (Expansión isoterma a temperatura fija $T_1$):** el gas toca el foco caliente a $T_1$, absorbe calor y produce trabajo $W_{12}$ sin cambiar su energía interna ($\Delta U = 0$). Resulta $Q_1 = W_{12} = nRT_1 \ln(V_2/V_1) > 0$, con $R = 8{,}314\text{ J/(mol}\cdot\text{K)}$ (julios, $\text{J}$, por mol y kelvin) y volúmenes inicial $V_1$ y final $V_2$.
2. **$2 \to 3$ (Expansión adiabática reversible):** se aísla el gas térmicamente ($Q_{23} = 0$) y se expande hasta enfriarse de $T_1$ a $T_2$ en un volumen $V_3$.
3. **$3 \to 4$ (Compresión isoterma a temperatura fija $T_2$):** el gas toca el foco frío a $T_2$ y cede calor al comprimirse desde $V_3$ hasta $V_4$. Así, $Q_2 = W_{34} = nRT_2 \ln(V_4/V_3) < 0$, es decir $|Q_2| = nRT_2 \ln(V_3/V_4)$.
4. **$4 \to 1$ (Compresión adiabática reversible):** se aísla de nuevo el gas ($Q_{41} = 0$) y se comprime hasta recuperar $T_1$ y $V_1$.

Las dos etapas adiabáticas reversibles cumplen la ecuación de Poisson (ley que liga temperatura y volumen cuando no entra calor) deducida en [[calor-primer-principio-y-procesos-termodinamicos]]: $TV^{\gamma-1} = \text{constante}$.

$$
T_1 V_2^{\gamma-1} = T_2 V_3^{\gamma-1}, \qquad T_1 V_1^{\gamma-1} = T_2 V_4^{\gamma-1}
$$

Dividiendo la primera ecuación entre la segunda se cancelan $T_1$ y $T_2$, dando $(V_2/V_1)^{\gamma-1} = (V_3/V_4)^{\gamma-1}$, es decir $V_2/V_1 = V_3/V_4$. Así, los logaritmos de $Q_1$ y $|Q_2|$ son idénticos y se cancelan al dividir:

$$
\frac{|Q_2|}{Q_1} = \frac{T_2}{T_1}
$$

Sustituyendo este cociente en las definiciones de rendimiento y eficiencia aparecen los límites ideales de Carnot:

$$
\eta_C = 1 - \frac{T_2}{T_1}, \qquad \varepsilon_{f,C} = \frac{T_2}{T_1 - T_2}, \qquad \varepsilon_{b,C} = \frac{T_1}{T_1 - T_2}
$$

Para elevar $\eta_C$ conviene subir $T_1$ (foco caliente) o bajar $T_2$ (foco frío). Alcanzar $\eta_C = 1$ exigiría $T_2 = 0\text{ K}$ (el cero absoluto), inalcanzable en la práctica.

### 5. Teoremas de Carnot

Los dos teoremas de Carnot generalizan el resultado anterior a *cualquier* sustancia de trabajo (agua, gas real, mezcla química o imán):

1. **Primer teorema:** operando entre dos focos $T_1$ y $T_2$, ninguna máquina térmica tiene mayor rendimiento que una reversible ($\eta \le \eta_C$, con desigualdad estricta $\eta_{\text{irr}} < \eta_C$ para máquinas reales irreversibles). *Prueba:* si un motor hipotético lograra $\eta > \eta_C$, lo usaríamos para mover una máquina de Carnot invertida como refrigerador entre los mismos focos. Ajustamos el tamaño para que ambos intercambien el mismo trabajo $W$. Entonces el calor extraído del foco frío por el refrigerador sería mayor que el cedido allí por el motor ($|Q_{2,C}| > |Q_2|$). Eso crearía un flujo neto de calor de $T_2$ a $T_1$ sin trabajo exterior, violando Clausius.
2. **Segundo teorema:** toda máquina térmica reversible entre dos focos $T_1$ y $T_2$ tiene exactamente el mismo rendimiento. La sustancia de trabajo usada no influye. Basta aplicar el primer teorema dos veces intercambiando el papel de las dos máquinas reversibles.

Por eso el rendimiento reversible $\eta_{\text{rev}} = f(T_1, T_2)$ es una función que solo depende de las dos temperaturas. Esto permitió a Kelvin definir la **escala termodinámica absoluta** sin depender de ningún gas.

**Ejemplo resuelto (motor y refrigerador de Carnot):** un mol de aire ideal (gas diatómico de dos átomos por molécula, $n = 1{,}0\text{ mol}$, $\gamma = 1{,}40$) recorre un ciclo de Carnot entre $T_1 = 600\text{ K}$ y $T_2 = 300\text{ K}$. En la expansión isoterma caliente duplica su volumen de $V_1 = 2{,}0\text{ L}$ (litros) a $V_2 = 4{,}0\text{ L}$.

1. *Calor absorbido en $1 \to 2$:*

$$
Q_1 = 1{,}0 \cdot 8{,}314 \cdot 600 \cdot \ln\left(\frac{4{,}0}{2{,}0}\right) \approx 3458\text{ J}
$$

2. *Rendimiento máximo y calor cedido:*

$$
\eta_C = 1 - \frac{300}{600} = 0{,}50\;(50\,\%), \qquad |Q_2| = Q_1 \frac{T_2}{T_1} = 1729\text{ J}
$$

3. *Trabajo neto por ciclo:* $W_{\text{neto}} = Q_1 - |Q_2| = 1729\text{ J}$. Cualquier motor real entre $300\text{ K}$ y $600\text{ K}$ con el mismo $Q_1$ entregará menos de $1729\text{ J}$ (julios). Por ejemplo, con $\eta = 35\,\%$ rendiría apenas $1210\text{ J}$.

4. *Operación inversa entre esos focos:* como refrigerador ideal obtiene $\varepsilon_{f,C} = \frac{300}{600 - 300} = 1{,}0$. Como bomba de calor ideal alcanza $\varepsilon_{b,C} = \frac{600}{600 - 300} = 2{,}0$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con el Segundo Principio y Carnot
> - **Meter grados Celsius en $\eta_C = 1 - T_2/T_1$:** el cociente $T_2/T_1$ solo vale en **kelvin**. Entre $0\,^\circ\text{C}$ y $100\,^\circ\text{C}$, usar Celsius daría absurdamente $\eta_C = 100\,\%$, cuando en realidad $\eta_C = 1 - 273{,}15/373{,}15 \approx 26{,}8\,\%$.
> - **Confundir eficiencia mayor que $1$ con móvil perpetuo:** una nevera no crea energía de la nada. Solo traslada calor gastando menos trabajo que la energía movida, logrando $\varepsilon_f$ o $\varepsilon_b$ entre $2$ y $5$.
> - **Creer que $\eta < 1$ es fallo de ingeniería:** aunque quitáramos toda fricción y fuga térmica, el Segundo Principio obliga a ceder $|Q_2| > 0$ al foco frío.
> - **Creer que irreversible significa imposible de deshacer:** puedes recomprimir un gas expandido al vacío, pero gastarás trabajo y calentarás el entorno. Irreversible significa que sistema y entorno no regresan juntos.
> - **Aplicar $|Q_2|/Q_1 = T_2/T_1$ fuera de Carnot:** esa igualdad exige un ciclo reversible entre dos focos fijos. En ciclos reales siempre se cumple $|Q_2|/Q_1 > T_2/T_1$.
> - **Mezclar signos de $Q_2$:** recuerda si usas $Q_2 < 0$ (sumando $W = Q_1 + Q_2$) o el valor absoluto $|Q_2| > 0$ (restando $W = Q_1 - |Q_2|$).

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** usa Kelvin-Planck, Clausius y Carnot como puente hacia la entropía $S$ (medida de energía degradada) y el diagrama temperatura-entropía $T$-$S$.
- **Motores reales y centrales eléctricas:** los motores Otto y Diésel renuevan aire y combustible en cada vuelta, pero se aproximan con ciclos cerrados ideales para acotar su rendimiento. Las centrales de vapor usan el ciclo de Rankine, siempre acotado por $\eta_C$ entre caldera y foco frío.
- **Electrónica y centros de datos:** los procesadores disipan potencia eléctrica en calor a baja temperatura. Evacuarlo con refrigeración activa exige al menos el trabajo fijado por $\varepsilon_{f,C}$.

## Conceptos Relacionados

- [[calor-primer-principio-y-procesos-termodinamicos]] — Aporta el Primer Principio, el trabajo en el plano presión-volumen ($p$-$V$) y las leyes de Poisson usadas en Carnot.
- [[temperatura-gas-ideal-y-teoria-cinetica]] — Suministra la ecuación del gas ideal y la escala absoluta en kelvin indispensable para evaluar $\eta_C$ y $\varepsilon_C$.
- [[entropia-desigualdad-de-clausius-y-orden-microscopico]] — Continúa esta nota transformando el límite cualitativo del Segundo Principio en una función de estado cuantitativa (entropía) y su significado microscópico.
- [[map-fisica-fg2]] — Integra el Segundo Principio y las máquinas térmicas dentro del bloque de Termodinámica de Física General 2.

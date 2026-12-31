---
area: fisica
subarea: electrostatica-y-corriente
secondary_areas:
  - matematicas
  - circuitos-y-electronica
sources:
  - fisica-fg1
status: seed
aliases:
  - conductores en equilibrio electrostático
  - apantallamiento electrostático
  - jaula de Faraday
  - efecto punta
  - capacidad eléctrica
  - condensador
  - capacitor
  - asociación de condensadores
  - densidad de energía electrostática
prerequisites:
  - "[[carga-ley-de-coulomb-y-campo-electrico]]"
  - "[[potencial-electrico-y-campo-conservativo]]"
  - "[[ley-de-gauss-y-flujo-electrico]]"
updated: 2026-12-30
---

# Conductores en Equilibrio y Capacidad

Esta nota aplica la relación entre campo y carga encerrada de [[ley-de-gauss-y-flujo-electrico]] y el mapa de energía por carga de [[potencial-electrico-y-campo-conservativo]] a los metales. Al tener cargas libres móviles, un conductor alcanza rápido el reposo interno y moldea el campo cercano. Ese fenómeno permite blindar equipos frente a interferencias y fabricar **condensadores** (almacenes de energía eléctrica). Conectarlos con resistencias origina las respuestas temporales transitorias (cambios al cargar o descargar) de [[circuitos-de-primer-orden-rc-y-rl]].

## Intuición e Invariante

Un conductor en equilibrio electrostático anula el campo eléctrico en su interior y concentra toda su carga neta en la superficie exterior. Por eso puede aislar una cavidad de campos externos y, si se enfrenta a otro conductor, almacenar energía eléctrica de forma proporcional a su geometría.

Recuerda de [[carga-ley-de-coulomb-y-campo-electrico]] que las cargas iguales se repelen y que el campo indica la fuerza por unidad de carga positiva. Recuerda de [[potencial-electrico-y-campo-conservativo]] que el potencial eléctrico mide la energía potencial por carga. De [[ley-de-gauss-y-flujo-electrico]], recuerda que el flujo neto (líneas totales de campo que salen de una superficie cerrada) solo depende de la carga encerrada.

Imagina una piscina metálica llena de agua tranquila y una esponja cargada cerca de un borde. Mientras el agua pueda moverse, fluirá hasta quedar totalmente nivelada y sin corrientes internas. En un metal, los electrones libres se reordenan hasta que ningún punto empuja más que otro. Por ejemplo, en dos placas metálicas separadas un milímetro con cargas opuestas, duplicar su área duplica la carga guardada a igual diferencia de potencial (voltaje).

El invariante central es doble. Primero, un metal en reposo electrostático tiene potencial constante y campo interior nulo. Segundo, la **capacidad** de un conductor o par de placas no depende de cuánta carga tenga ni del voltaje aplicado. Solo depende de su forma, su tamaño y el aislante que los rodea.

![[assets/conductores-en-equilibrio-y-capacidad-apantallamiento-y-punta.svg]]

## Formalismo Canónico

Primero deducimos las cinco propiedades del equilibrio electrostático en un metal y sus dos efectos geométricos: el apantallamiento y el efecto punta. Después definimos la capacidad, resolvemos los tres condensadores clásicos, los agrupamos y localizamos dónde se guarda la energía.

### 1. Las cinco propiedades del equilibrio electrostático

En un **material aislante** (o dieléctrico), los electrones están muy ligados a sus átomos y no circulan libremente. En un **conductor** (como cobre o aluminio), parte de los electrones se mueven con libertad por toda la red metálica.

Si colocamos un conductor neutro en un campo eléctrico externo $\vec{E}_{\text{ext}}$, ese campo empuja las cargas libres. Los electrones se acumulan en una cara y dejan carga positiva descubierta en la opuesta. Esas cargas superficiales crean un campo interno $\vec{E}_{\text{int}}$ contrario al externo. El reordenamiento termina cuando se alcanza el **equilibrio electrostático** (ninguna carga neta se mueve ya).

> [!important] Cinco propiedades de todo conductor en equilibrio electrostático
> 1. **Campo nulo en el interior:** $\vec{E} = \vec{0}$ en todo el volumen metálico. Si no lo fuera, las cargas libres seguirían acelerándose.
> 2. **Carga solo en la superficie:** imagina una superficie cerrada de Gauss $S_G$ dentro del metal. Como $\vec{E} = \vec{0}$, su flujo es nulo y la ley de Gauss implica carga encerrada $Q_{\text{enc}} = 0$ en todo el interior.
> 3. **Potencial constante en el interior:** la diferencia de potencial integra el campo sobre un camino con pasos infinitesimales $d\vec{l}$. Así, $V_2 - V_1 = -\int_1^2 \vec{E}\cdot d\vec{l} = 0$, y todo el interior comparte el mismo potencial $V$.
> 4. **Campo superficial perpendicular:** justo fuera de la cara externa vale $\vec{E}_{\text{sup}} = \frac{\sigma}{\varepsilon_0}\hat{n}$. Aquí $\sigma$ es la carga por área ($\text{C/m}^2$) y $\hat{n}$ es el vector unitario saliente perpendicular. La constante $\varepsilon_0 \approx 8{,}854 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$ es la permitividad del vacío (mide la respuesta eléctrica del vacío).
> 5. **Superficie equipotencial:** la componente paralela del campo sobre la superficie es nula ($E_{\parallel} = 0$), pues movería cargas superficiales. Por tanto, toda la superficie mantiene el mismo potencial $V$.

En la propiedad 4, la pequeña caja cilíndrica de Gauss tiene una tapa dentro del metal (flujo cero) y otra justo fuera de área $A$. Su flujo neto es $E_{\text{sup}} A = \sigma A / \varepsilon_0$, así que sale $\sigma/\varepsilon_0$. En una lámina aislante delgada sale $\sigma/(2\varepsilon_0)$ porque las líneas de campo escapan por ambas caras.

### 2. Apantallamiento electrostático y efecto punta

Considera un conductor con una **cavidad interior vacía** (sin cargas dentro). Si rodeamos la cavidad con una superficie gaussiana $S_G$ trazada dentro del metal, el flujo vale cero. Por tanto, la carga neta interior a $S_G$ también es cero.

¿Podrían aparecer cargas positivas y negativas separadas en la pared interior cuya suma fuera cero? Para descartarlo, trazamos una curva cerrada $C$ que cruza la cavidad y vuelve por el metal. El campo electrostático es conservativo (al dar una vuelta cerrada el trabajo neto vale cero) y $\vec{E} = \vec{0}$ en el metal:

$$
0 = \oint_C \vec{E}\cdot d\vec{l} = \int_{\text{cavidad}} \vec{E}\cdot d\vec{l} + \int_{\text{metal}} \vec{0}\cdot d\vec{l} = \int_{\text{cavidad}} \vec{E}\cdot d\vec{l}
$$

Si hubiese campo dentro de la cavidad, podríamos elegir $C$ siguiendo una línea de campo desde la carga positiva hasta la negativa. Esa integral daría un valor distinto de cero, lo cual es imposible. Por tanto, **no hay carga en la pared interna y $\vec{E} = \vec{0}$ en toda la cavidad vacía**. Esta es la base de la **jaula de Faraday**: una carcasa metálica blinda su interior de campos electrostáticos externos.

El **efecto punta** aparece en conductores curvos. Imagina dos esferas conductoras de radios $R_1$ y $R_2$ ($R_1 > R_2$) muy alejadas y unidas por un hilo fino. Al conectarse comparten el potencial en superficie de una esfera cargada (con cero en el infinito): $V = \frac{Q_1}{4\pi\varepsilon_0 R_1} = \frac{Q_2}{4\pi\varepsilon_0 R_2}$, siendo $Q_1, Q_2$ sus cargas. Para $i = 1, 2$, sus densidades valen $\sigma_i = \frac{Q_i}{4\pi R_i^2}$ y sus campos superficiales $E_i = \frac{\sigma_i}{\varepsilon_0}$:

$$
\frac{Q_1}{Q_2} = \frac{R_1}{R_2}, \qquad \frac{\sigma_1}{\sigma_2} = \frac{E_1}{E_2} = \frac{R_2}{R_1}
$$

La esfera grande guarda más carga total, pero la **pequeña** (mayor curvatura) concentra una densidad $\sigma$ y un campo $E$ mucho mayores. En una punta muy fina, $E$ supera la rigidez dieléctrica del aire (campo máximo soportado antes de conducir, unos $3 \times 10^6\text{ V/m}$ en aire seco). Eso arranca electrones al aire (lo ioniza) y produce una descarga; así funcionan los pararrayos.

### 3. Capacidad eléctrica y tres condensadores clásicos

En un conductor aislado de forma fija, duplicar su carga $Q$ duplica su campo y también su potencial $V$ (tomando $V(\infty) = 0$). La razón entre ambas magnitudes es constante y se llama **capacidad** $C$:

$$
C = \frac{Q}{V} \qquad \text{(unidad SI: faradio, } 1\text{ F} = 1\text{ C/V)}
$$

El faradio es una unidad enorme. En electrónica abundan el microfaradio ($\mu\text{F} = 10^{-6}\text{ F}$), el nanofaradio ($\text{nF} = 10^{-9}\text{ F}$) y el picofaradio ($\text{pF} = 10^{-12}\text{ F}$). Para una **esfera conductora aislada** de radio $R$, $V = \frac{Q}{4\pi\varepsilon_0 R}$, por lo que $C = 4\pi\varepsilon_0 R$.

Un **condensador** (también llamado *capacitor*) consta de dos conductores (**armaduras**) separados por vacío o un aislante (**dieléctrico**). Cuando una armadura lleva $+Q$ y la otra $-Q$, se define $C = \frac{Q}{\Delta V}$. Aquí $\Delta V = V_1 - V_2 > 0$ es la diferencia de potencial entre placas. El cálculo sigue tres pasos:

1. Hallar el campo $\vec{E}$ entre placas mediante la ley de Gauss.
2. Integrar de la placa $1$ a la $2$ para obtener $\Delta V = V_1 - V_2 = \int_1^2 \vec{E}\cdot d\vec{l}$.
3. Dividir $C = Q/\Delta V$ y verificar que solo quedan factores geométricos y de medio.

Recuerda de [[carga-ley-de-coulomb-y-campo-electrico]] que un aislante ideal es uniforme y su respuesta es proporcional al campo (lineal, homogéneo e isótropo). Su permitividad relativa $\varepsilon_r \ge 1$ indica cuánto debilita el campo respecto al vacío, reemplazando $\varepsilon_0$ por $\varepsilon = \varepsilon_r\varepsilon_0$.

En la tabla siguiente (en el vacío, $\varepsilon_r = 1$), $r$ mide la distancia radial al centro o al eje y $\ell$ la longitud del cilindro. Los signos $\ll$ y $\gg$ significan *mucho menor que* y *mucho mayor que*:

| Geometría del condensador | Campo entre armaduras | Diferencia de potencial $\Delta V$ | Capacidad $C = Q/\Delta V$ |
| :--- | :--- | :--- | :--- |
| **Plano** (área $A$, separación $d \ll \sqrt{A}$) | $E = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}$ | $\frac{Q d}{\varepsilon_0 A}$ | $\frac{\varepsilon_0 A}{d}$ |
| **Esférico** (radios $R_1 < R_2$) | $E(r) = \frac{Q}{4\pi\varepsilon_0 r^2}$ | $\frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ | $4\pi\varepsilon_0 \frac{R_1 R_2}{R_2 - R_1}$ |
| **Cilíndrico** (radios $R_1 < R_2$, longitud $\ell \gg R_2$) | $E(r) = \frac{Q}{2\pi\varepsilon_0 \ell r}$ | $\frac{Q}{2\pi\varepsilon_0 \ell}\ln\left(\frac{R_2}{R_1}\right)$ | $\frac{2\pi\varepsilon_0 \ell}{\ln(R_2/R_1)}$ |

Si en el condensador esférico hacemos $R_2 \to \infty$, recuperamos la esfera aislada $C = 4\pi\varepsilon_0 R_1$. Si las placas están muy cerca ($R_2 - R_1 = d \ll R_1$), entonces $4\pi R_1 R_2 \approx 4\pi R_1^2 = A$. Así recuperamos el condensador plano $\varepsilon_0 A/d$.

```mermaid
flowchart LR
    A["1. Asignar +Q y -Q a las armaduras"] --> B["2. Hallar E entre ellas (ley de Gauss)"]
    B --> C["3. Integrar E de 1 a 2: ΔV = V₁ - V₂"]
    C --> D["4. Calcular C = Q / ΔV (solo geometría y ε)"]
```

### 4. Asociación de condensadores

Al conectar varios condensadores de capacidades $C_1, C_2, \dots, C_N$, buscamos una capacidad equivalente $C_{\text{eq}}$ que almacene la misma carga total bajo la misma diferencia de potencial $\Delta V$.

- **En paralelo:** las armaduras superiores comparten un punto de unión (**nudo**) y las inferiores otro. Todos soportan la **misma diferencia de potencial (tensión)** $\Delta V$. La carga total es la suma $Q_{\text{tot}} = \sum_{k=1}^N Q_k = \sum_{k=1}^N C_k \Delta V$, así que $C_{\text{eq}}$ supera siempre a la mayor conectada.
- **En serie:** van uno tras otro en un único camino. En las placas internas aisladas se inducen cargas iguales y opuestas, de modo que todos guardan la **misma carga** $Q$. Las tensiones se suman ($\Delta V = \sum_{k=1}^N \frac{Q}{C_k}$), y $C_{\text{eq}}$ resulta menor que la menor conectada.

$$
C_{\text{eq}}^{\text{paralelo}} = \sum_{k=1}^{N} C_k, \qquad \frac{1}{C_{\text{eq}}^{\text{serie}}} = \sum_{k=1}^{N} \frac{1}{C_k}
$$

Este comportamiento es opuesto (dual, intercambiando serie y paralelo) al de las resistencias de [[agrupacion-y-divisores-de-tension-y-corriente]]. Allí las resistencias se suman en serie y suman sus inversos en paralelo.

### 5. Energía electrostática y densidad de energía

Cargar un condensador desde cero hasta carga $Q$ exige trasladar pequeños paquetes $dq$ contra el campo ya creado. Cuando lleva carga intermedia $q$, su tensión instantánea vale $v = q/C$. El trabajo infinitesimal $dW$ para añadir $dq$ es $dW = v\,dq = \frac{q}{C}\,dq$. Integrando de $q = 0$ a $Q$ obtenemos la **energía potencial electrostática** $U$ almacenada (en julios, $\text{J}$):

$$
U = \int_0^Q \frac{q}{C}\,dq = \frac{1}{2}\frac{Q^2}{C} = \frac{1}{2}QV = \frac{1}{2}CV^2
$$

El factor $\frac{1}{2}$ surge porque la tensión crece linealmente desde $0$ hasta $V$ durante la carga. Geométricamente equivale al área de un triángulo de base $Q$ y altura $V$. Esta forma coincide con la energía elástica de un muelle ($\frac{1}{2}kx^2$, con constante elástica $k$ y estiramiento $x$).

Para $N$ cargas puntuales $q_1, \dots, q_N$ en el vacío, fijamos energía cero cuando están infinitamente lejos entre sí. El trabajo total para reunirlas vale:

$$
U = \frac{1}{2}\sum_{i=1}^{N}\sum_{j \ne i}^{N} \frac{1}{4\pi\varepsilon_0}\frac{q_i q_j}{r_{ij}}
$$

Aquí $r_{ij}$ es la distancia entre $q_i$ y $q_j$, y el factor $\frac{1}{2}$ evita contar cada pareja dos veces.

En un condensador plano de área $A$ y separación $d$ se cumple $Q = \varepsilon_0 A E$ y $V = E d$. Sustituyendo ambos valores en $U = \frac{1}{2}QV$:

$$
U = \frac{1}{2}(\varepsilon_0 A E)(E d) = \left(\frac{1}{2}\varepsilon_0 E^2\right)(A d)
$$

El producto $Ad$ es el volumen donde existe campo eléctrico. Esto se generaliza a todo campo electrostático en el vacío. La energía reside en el propio espacio donde hay campo, con **densidad de energía electrostática** $w_E$ (julios por metro cúbico, $\text{J/m}^3$):

$$
w_E = \frac{1}{2}\varepsilon_0 E^2, \qquad U = \iiint_{\text{todo el espacio}} \frac{1}{2}\varepsilon_0 E^2\,dV
$$

En un dieléctrico lineal de permitividad $\varepsilon = \varepsilon_r\varepsilon_0$, la densidad pasa a ser $w_E = \frac{1}{2}\varepsilon E^2$. Dentro de un conductor en equilibrio ($\vec{E} = \vec{0}$), no se almacena energía electrostática.

**Ejemplo resuelto (condensador esférico):** un condensador esférico en el vacío tiene radios $R_1 = 0{,}05\text{ m}$ y $R_2 = 0{,}10\text{ m}$, con carga $Q = 10\text{ nC}$ ($10 \times 10^{-9}\text{ C}$). Calculamos $C$ y verificamos $U$ por dos métodos (con $\frac{1}{4\pi\varepsilon_0} \approx 8{,}988 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$).

1. *Capacidad:*

$$
C = 4\pi\varepsilon_0 \frac{R_1 R_2}{R_2 - R_1} = \frac{0{,}05 \cdot 0{,}10}{8{,}988 \times 10^9 \cdot (0{,}10 - 0{,}05)} \approx 1{,}113 \times 10^{-11}\text{ F} = 11{,}13\text{ pF}
$$

2. *Energía desde $C$ y $Q$:*

$$
U = \frac{Q^2}{2C} = \frac{(10 \times 10^{-9})^2}{2 \cdot 1{,}113 \times 10^{-11}} \approx 4{,}49 \times 10^{-6}\text{ J} = 4{,}49\,\mu\text{J}
$$

3. *Energía integrando $w_E$ entre $R_1$ y $R_2$:* en capas esféricas $dV = 4\pi r^2\,dr$, y $E(r) = \frac{Q}{4\pi\varepsilon_0 r^2}$.

$$
U = \int_{R_1}^{R_2} \frac{1}{2}\varepsilon_0 \left(\frac{Q}{4\pi\varepsilon_0 r^2}\right)^2 4\pi r^2\,dr = \frac{Q^2}{8\pi\varepsilon_0}\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = \frac{Q^2}{2C} \approx 4{,}49\,\mu\text{J}
$$

Ambos métodos coinciden exactamente. Si el cascarón externo tuviera además una carga neta adicional, aparecería un campo extra **fuera** de $R_2$. Habría que sumar también la energía almacenada en esa región exterior.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con conductores y condensadores
> - **Creer que una carga *dentro* de una cavidad no afecta al exterior:** la cavidad solo blinda frente a campos externos. Si introduces $+q$ sin tocar la pared, se induce $-q$ en la cara interna. Así aparece $+q$ en la cara externa para mantener $\vec{E} = \vec{0}$ en el metal.
> - **Confundir efecto de punta con mayor carga total:** la punta acumula mayor *densidad* $\sigma$ y mayor campo $E$, no necesariamente más carga $Q$ que la zona ancha.
> - **Usar $\frac{\sigma}{2\varepsilon_0}$ junto a un conductor:** el factor $2$ solo vale para una lámina aislante delgada cuyas líneas salen por ambos lados. Junto a una superficie conductora en equilibrio vale $\frac{\sigma}{\varepsilon_0}$.
> - **Olvidar efectos de borde en el condensador plano:** $C = \varepsilon_0 A/d$ solo es exacto cuando $d \ll \sqrt{A}$. Si las placas están muy separadas, las líneas se curvan por los bordes y la capacidad real es algo mayor.
> - **Perder energía al conectar dos condensadores:** si conectas un condensador cargado a otro descargado, se conserva la carga total pero *baja* la energía electrostática final. La diferencia se disipa como calor en los cables y en radiación electromagnética.

Por último, no confundas $C$ con la carga máxima que soporta un condensador real. Si superas la **tensión de ruptura** del dieléctrico (cuando $E$ excede su rigidez dieléctrica), salta una chispa y perfora el aislante. Además, un condensador de $1\text{ F}$ con placas separadas $1\text{ mm}$ en el vacío exigiría unos $113\text{ km}^2$ de área. Para lograr faradios, los supercondensadores reales usan separaciones nanométricas y áreas porosas enormes.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** denota la energía electrostática como $E_{p_e}$, el campo junto a la superficie como $\vec{E}_{\text{exterior}}$ y el unitario normal como $\vec{u}_n$. Aquí unificamos a $U$ (energía potencial), $w_E$ (densidad de energía), $\vec{E}_{\text{sup}}$ y $\hat{n}$.
- **Análisis de Circuitos (IACR):** abstrae la geometría del condensador en el parámetro ideal $C$ con corriente $i(t) = C\frac{dv}{dt}$ y energía $W_E = \frac{1}{2}Cv^2$ ([[variables-electricas-y-elementos-basicos]]). También analiza su asociación con condiciones iniciales en [[agrupacion-y-divisores-de-tension-y-corriente]] y su respuesta temporal en [[circuitos-de-primer-orden-rc-y-rl]].
- **Campos Electromagnéticos y Líneas de Transmisión:** la geometría del condensador cilíndrico anticipa la capacidad por longitud ($C/\ell = \frac{2\pi\varepsilon}{\ln(R_2/R_1)}$) de un cable coaxial. El apantallamiento de la jaula de Faraday explica por qué la malla exterior protege la señal frente a ruidos externos.

## Conceptos Relacionados

- [[carga-ley-de-coulomb-y-campo-electrico]] — Aporta las leyes de interacción electrostática y permitividad $\varepsilon = \varepsilon_r\varepsilon_0$ que rigen la respuesta de conductores y dieléctricos.
- [[potencial-electrico-y-campo-conservativo]] — Explica por qué el metal es equipotencial, demuestra que $\vec{E} = \vec{0}$ en una cavidad vacía y da la diferencia de potencial $\Delta V$ para calcular $C$.
- [[ley-de-gauss-y-flujo-electrico]] — Permite probar que la carga reside solo en la superficie y obtener el campo $\vec{E}$ de conductores planos, cilíndricos y esféricos.
- [[variables-electricas-y-elementos-basicos]] — Traduce la capacidad geométrica $C = Q/\Delta V$ al elemento circuital condensador con ley $i(t) = C\,dv/dt$ y energía $\frac{1}{2}Cv^2$.
- [[agrupacion-y-divisores-de-tension-y-corriente]] — Extiende las reglas serie y paralelo de condensadores incluyendo condiciones iniciales de tensión en redes eléctricas.
- [[circuitos-de-primer-orden-rc-y-rl]] — Usa el condensador aquí caracterizado junto a una resistencia para estudiar su carga y descarga exponencial en el tiempo.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Rompe el equilibrio electrostático imponiendo $\vec{E} \ne \vec{0}$ dentro del conductor para sostener un flujo neto de carga.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Suma la densidad de energía magnética $w_B = \frac{B^2}{2\mu_0}$ a la electrostática $w_E = \frac{1}{2}\varepsilon_0 E^2$ para completar la energía electromagnética total.
- [[map-fisica-fg1]] — Integra los conductores, el apantallamiento, la capacidad y la densidad de energía electrostática en Física General 1.

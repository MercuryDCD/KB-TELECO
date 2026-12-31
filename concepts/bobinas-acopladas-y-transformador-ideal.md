---
area: circuitos-y-electronica
subarea: acoplamiento-potencia-y-resonancia
secondary_areas:
  - fisica
sources:
  - circuitos-iacr
  - fisica-fg1
status: seed
aliases:
  - bobinas acopladas
  - inductancia mutua
  - regla del punto
  - convenio del punto
  - coeficiente de acoplo
  - transformador ideal
  - reflexión de impedancias
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[leyes-de-kirchhoff-y-topologia-circuital]]"
  - "[[elementos-con-memoria-y-condiciones-iniciales]]"
  - "[[fasores-impedancia-y-admitancia]]"
  - "[[analisis-por-mallas-y-nudos]]"
updated: 2026-12-30
---

# Bobinas Acopladas y Transformador Ideal

En [[variables-electricas-y-elementos-basicos]] y [[elementos-con-memoria-y-condiciones-iniciales]] cada bobina respondía solo al cambio de su propia corriente. Cuando dos bobinas están cerca, el campo magnético de una cruza la otra e induce una tensión extra. La inductancia mutua y la regla del punto integran este efecto en [[leyes-de-kirchhoff-y-topologia-circuital]], [[fasores-impedancia-y-admitancia]] y [[analisis-por-mallas-y-nudos]]. En el límite sin fugas surge el **transformador ideal**, que adapta niveles de tensión y oposiciones aparentes (impedancias) entre un generador y su carga.

## Intuición e Invariante

Dos bobinas cercanas comparten parte de su campo magnético, de modo que variar la corriente en una induce tensión en la otra. En el límite ideal sin fugas y con oposición infinita al flujo propio, el transformador escala tensiones, corrientes y cargas sin pérdidas.

Recuerda de [[variables-electricas-y-elementos-basicos]] que una corriente crea flujo magnético en la bobina y su variación genera tensión. De [[elementos-con-memoria-y-condiciones-iniciales]] recuerda que una bobina almacena energía en su campo magnético. A su vez, [[fasores-impedancia-y-admitancia]] sustituye las derivadas por álgebra compleja en onda alterna estable. Por último, [[leyes-de-kirchhoff-y-topologia-circuital]] y [[analisis-por-mallas-y-nudos]] permiten sumar tensiones alrededor de cada lazo cerrado (malla).

Piensa en un cargador de inducción o en dos cables enrollados sobre el mismo anillo de hierro. Si envías corriente alterna por el primer arrollamiento, sus líneas magnéticas recorren el hierro y atraviesan el segundo. Así aparece una tensión inducida en el segundo circuito sin contacto eléctrico directo. El sentido en que se enrolló cada cable decide el signo de esa tensión.

Por ejemplo, imagina un transformador ideal con cien vueltas en el arrollamiento de entrada y una vuelta en el de salida. Si aplicas $100$ voltios ($\text{V}$) alternos a la entrada, la salida entrega $1\text{ V}$ con cien veces más corriente. Al conectar un altavoz de $8$ ohmios ($\Omega$) a la salida, la entrada entrega poca corriente. Por ello, el amplificador percibe desde la entrada una resistencia aparente cien veces mayor al cuadrado, es decir, $80\,000\,\Omega$.

El invariante central une pasividad energética y transformación sin pérdidas. En bobinas acopladas reales, la energía magnética conjunta nunca es negativa, lo que limita la intensidad máxima del enlace magnético. En el límite del transformador ideal desaparece toda memoria energética: toda la potencia que entra por un puerto sale íntegra por el otro.

## Formalismo Canónico

Consideramos dos bobinas con **autoinducción** (inductancia propia en henrios, $\text{H}$) $L_1 > 0$ y $L_2 > 0$. Por ellas circulan las corrientes $i_1(t)$ e $i_2(t)$ bajo tensiones en sus terminales $v_1(t)$ y $v_2(t)$. Respetamos el convenio pasivo: cada corriente entra por el terminal positivo ($+$) de su respectiva tensión.

El flujo magnético total $\phi_1(t)$ que cruza la primera bobina suma su flujo propio y el enlazado desde la segunda (análogamente para $\phi_2(t)$). Por reciprocidad electromagnética, el coeficiente cruzado de la bobina $2$ sobre la $1$ iguala al de la $1$ sobre la $2$: $M_{12} = M_{21} = M$. Esta constante $M$ (en $\text{H}$) es la **inductancia mutua**, cuyo signo depende del sentido de los devanados (arrollamientos).

> [!note] Ecuaciones en el tiempo y en régimen permanente sinusoidal (RPS)
> Para $\phi_1(t) = L_1 i_1(t) + M i_2(t)$ y $\phi_2(t) = L_2 i_2(t) + M i_1(t)$, derivar ($v = d\phi/dt$) da las tensiones en los terminales. En **régimen permanente sinusoidal (RPS)** (onda alterna estable a pulsación $\omega$ en $\text{rad/s}$), pasamos a **fasores** (complejos $V_1, V_2, I_1, I_2$). Así la derivada equivale a multiplicar por $j\omega$, donde $j = \sqrt{-1}$ es la unidad imaginaria.

$$
v_1(t) = L_1\frac{di_1(t)}{dt} + M\frac{di_2(t)}{dt}, \qquad v_2(t) = L_2\frac{di_2(t)}{dt} + M\frac{di_1(t)}{dt}
$$

$$
V_1 = j\omega L_1 I_1 + j\omega M I_2, \qquad V_2 = j\omega L_2 I_2 + j\omega M I_1
$$

### Energía magnética, regla del punto y coeficiente de acoplo

Supongamos dos bobinas inicialmente descargadas ($i_1(0) = i_2(0) = 0$ y energía magnética inicial nula $W_M(0) = 0$). Integramos la potencia instantánea total entregada a ambas desde $0$ hasta el instante $t$:

$$
W_M\big[i_1(t), i_2(t)\big] = \int_{0}^{t}\big[v_1(\tau)i_1(\tau) + v_2(\tau)i_2(\tau)\big]\,d\tau = \int_{0}^{t}\left[L_1 i_1\frac{di_1}{d\tau} + M\left(i_1\frac{di_2}{d\tau} + i_2\frac{di_1}{d\tau}\right) + L_2 i_2\frac{di_2}{d\tau}\right]d\tau
$$

Usando $\frac{d}{d\tau}(i_1 i_2) = i_1\frac{di_2}{d\tau} + i_2\frac{di_1}{d\tau}$, obtenemos la energía magnética almacenada $W_M$:

$$
W_M\big[i_1(t), i_2(t)\big] = \frac{1}{2}L_1 i_1^2(t) + M\,i_1(t)i_2(t) + \frac{1}{2}L_2 i_2^2(t)
$$

Esta fórmula da una prueba energética para el signo de $M$. Haz circular $1$ amperio ($\text{A}$) por cada bobina en el sentido de referencia. Si la energía supera la suma aislada $\big(\frac{1}{2}L_1 + \frac{1}{2}L_2\big)(1\text{ A})^2$, los flujos se suman y $M > 0$. Si es menor, los flujos se oponen y $M < 0$.

Los esquemas reemplazan el dibujo tridimensional del enrollado por la **regla del punto** ($\bullet$ en un extremo de cada bobina). Dos terminales con punto son magnéticamente equivalentes: corrientes entrando por ambos puntos crean flujos en el mismo sentido.

> [!important] Regla práctica del punto (tomando $M = |M| > 0$ al asignar signos)
> - **Polaridad inducida:** si $i_k$ entra por el punto de su bobina, induce $+M\frac{di_k}{dt}$ (o $+j\omega M I_k$) con signo $+$ en el terminal con punto de la otra bobina.
> - **Regla rápida de pares:** si ambas corrientes entran (o salen) por sus puntos, el término mutuo suma ($+M$). Si una entra por el punto y la otra sale por él, el término mutuo resta ($-M$).

![[assets/bobinas-acopladas-y-transformador-ideal-regla-punto-y-reflexion.svg]]

Medimos la intensidad del enlace magnético con el **coeficiente de acoplo** $k$ (adimensional). Es el cociente entre $|M|$ y la media geométrica de las autoinducciones:

$$
k = \frac{|M|}{\sqrt{L_1 L_2}} \ge 0
$$

Para hallar su cota superior, completamos un cuadrado en $W_M[i_1, i_2]$. Como un par de bobinas pasivas nunca cede energía neta negativa, se cumple $W_M[i_1, i_2] \ge 0$ para toda pareja de corrientes:

$$
W_M\big[i_1(t), i_2(t)\big] = \frac{1}{2}L_1\left(i_1(t) + \frac{M}{L_1}i_2(t)\right)^2 + \frac{1}{2}\left(L_2 - \frac{M^2}{L_1}\right)i_2^2(t) \ge 0
$$

El primer término es no negativo porque $L_1 > 0$. Al elegir $i_1 = -\frac{M}{L_1}i_2$, garantizar $W_M \ge 0$ exige $L_2 - \frac{M^2}{L_1} \ge 0$, es decir, $M^2 \le L_1 L_2$. Así queda acotado $k$:

$$
0 \le k = \frac{|M|}{\sqrt{L_1 L_2}} \le 1
$$

Si $k = 0$, no hay enlace ($M = 0$). Si $k = 1$, existe **acoplo perfecto**: todo el flujo creado por una bobina atraviesa la otra sin dispersión.

### Deducción geométrica de la inductancia mutua (solenoides coaxiales)

Recuerda de [[ley-de-faraday-lenz-y-autoinduccion]] que un cambio de flujo magnético induce una **fuerza electromotriz** (f.e.m.) opuesta. En esta deducción usamos mayúsculas $I_1, I_2$ para corrientes instantáneas en el tiempo (no fasores complejos). Llamamos $\Phi_{2,1} = M_{2,1} I_1$ al flujo que la corriente $I_1$ envía sobre la bobina $2$, y $\Phi_{1,2} = M_{1,2} I_2$ al caso inverso. Al variar ambas corrientes, la f.e.m. inducida total $\varepsilon_1$ (en voltios) en la bobina $1$ vale $\varepsilon_1 = -L_1\frac{dI_1}{dt} - M_{1,2}\frac{dI_2}{dt}$ (con convenio pasivo, $v_1 = -\varepsilon_1$).

![[assets/bobinas-acopladas-y-transformador-ideal-solenoides-coaxiales.svg]]

Un ejemplo clásico demuestra directamente la reciprocidad $M_{1,2} = M_{2,1}$. Imagina dos **solenoides coaxiales** largos: dos bobinas cilíndricas en hélice, una dentro de la otra y sobre el mismo eje. Comparten longitud $\ell$, tienen radios $r_1 < r_2$ y cuentan con $N_1, N_2$ espiras totales (densidades $n_1 = N_1/\ell$ y $n_2 = N_2/\ell$). Están en el vacío, con constante magnética o permeabilidad $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$. Según [[ley-de-biot-savart-y-ley-de-ampere]], cada solenoide largo crea un campo uniforme $B = \mu_0 n I$ solo en su interior, siendo $r$ la distancia radial desde el eje común:

- **Corriente $I_1 \neq 0$ y $I_2 = 0$:** el campo $B_1 = \mu_0 n_1 I_1$ solo existe para $r < r_1$. Aunque el solenoide exterior tiene sección mayor $\pi r_2^2$, solo la región interna $\pi r_1^2$ contiene flujo de $B_1$. Sustituyendo $N_2 = n_2 \ell$, resulta $\Phi_{2,1} = N_2 B_1 (\pi r_1^2) = (\mu_0 n_1 n_2 \ell \pi r_1^2) I_1$.
- **Corriente $I_1 = 0$ y $I_2 \neq 0$:** el campo $B_2 = \mu_0 n_2 I_2$ llena todo $r < r_2$. Sin embargo, el solenoide interior solo intercepta su propia sección $\pi r_1^2$. Sustituyendo $N_1 = n_1 \ell$, resulta $\Phi_{1,2} = N_1 B_2 (\pi r_1^2) = (\mu_0 n_1 n_2 \ell \pi r_1^2) I_2$.

Ambos cocientes coinciden exactamente sin depender del radio exterior $r_2$:

$$
M_{1,2} = M_{2,1} = M = \mu_0 n_1 n_2 \ell \pi r_1^2
$$

De [[ley-de-faraday-lenz-y-autoinduccion]] tomamos las autoinducciones individuales $L_1 = \mu_0 n_1^2 \ell \pi r_1^2$ y $L_2 = \mu_0 n_2^2 \ell \pi r_2^2$. Así el coeficiente de acoplo queda puramente geométrico:

$$
k = \frac{M}{\sqrt{L_1 L_2}} = \frac{\mu_0 n_1 n_2 \ell \pi r_1^2}{\mu_0 n_1 n_2 \ell \pi r_1 r_2} = \frac{r_1}{r_2} < 1
$$

Solo cuando $r_1 \to r_2$ (bobinas superpuestas sin fuga de flujo) se aproxima el acoplo perfecto $k = 1$.

### Transformador ideal y reflexión de impedancias

Un **transformador ideal** idealiza dos bobinas acopladas con $N_1$ vueltas en el **primario** (entrada) y $N_2$ en el **secundario** (salida) bajo dos límites:
1. **Acoplo perfecto ($k = 1$):** todo el flujo es compartido ($|M| = \sqrt{L_1 L_2}$).
2. **Autoinducciones infinitas ($L_1, L_2 \to \infty$):** la razón $L_1/L_2 = (N_1/N_2)^2$ permanece finita porque cada inductancia crece con el cuadrado de sus vueltas ($L_1 \propto N_1^2$, $L_2 \propto N_2^2$).

De $v_1 = L_1\frac{d}{dt}\big(i_1 + \frac{N_2}{N_1}i_2\big)$ con $v_1$ finita, hacer $L_1 \to \infty$ (con estado inicial nulo) fuerza $i_1 + \frac{N_2}{N_1}i_2 = \frac{\phi_1}{L_1} \to 0$. En particular, en circuito abierto ($i_2 = 0$) resulta $i_1 = 0$ (corriente de magnetización nula). Además, la energía magnética $W_M = \frac{\phi_1^2}{2L_1}$ tiende a cero. Sin memoria ni pérdidas, la suma de potencias instantáneas $p_1(t) = v_1(t)i_1(t)$ y $p_2(t) = v_2(t)i_2(t)$ es nula ($p_1 + p_2 = 0$), fijando la relación de tensiones.

> [!important] Relaciones del transformador ideal (relación de espiras $N_1 : N_2$)
> Con $v_1, v_2$ positivos arriba e $i_1, i_2$ entrando por arriba:
> - **Puntos arriba en ambos devanados:** las tensiones coinciden en polaridad y las corrientes se compensan en sentido opuesto.
> - **Puntos en extremos opuestos:** ambos cocientes invierten su signo respecto al caso concordante.
> - **Sin memoria:** no almacena energía ($W_M = 0$) ni disipa potencia ($p_1 + p_2 = 0$).

$$
\text{Puntos iguales: } \frac{v_1(t)}{v_2(t)} = \frac{N_1}{N_2}, \quad \frac{i_1(t)}{i_2(t)} = -\frac{N_2}{N_1} \qquad \bigg| \qquad \text{Puntos opuestos: } \frac{v_1(t)}{v_2(t)} = -\frac{N_1}{N_2}, \quad \frac{i_1(t)}{i_2(t)} = \frac{N_2}{N_1}
$$

Conecta ahora al secundario una **impedancia de carga** $Z_L(j\omega)$ (oposición compleja de la carga en $\Omega$, o una resistencia $R_L$). Como $I_2$ entra al devanado secundario, a la carga entra $-I_2$, luego $Z_L(j\omega) = -\frac{V_2}{I_2}$. La **impedancia de entrada reflejada** $Z_{\text{IN}}(j\omega)$ vista desde el primario queda:

$$
Z_{\text{IN}}(j\omega) = \frac{V_1}{I_1} = \frac{V_2\left(\frac{N_1}{N_2}\right)}{-I_2\left(\frac{N_2}{N_1}\right)} = \left(-\frac{V_2}{I_2}\right)\left(\frac{N_1}{N_2}\right)^2 = Z_L(j\omega)\left(\frac{N_1}{N_2}\right)^2
$$

Esta propiedad de **cambio de escala** vale con puntos iguales u opuestos, porque el signo se cancela al elevar al cuadrado. Así una carga pequeña parece grande desde el primario si $N_1 > N_2$.

**Ejemplo resuelto (mallas en RPS y adaptación en audio):**

1. *Circuito con inductancia mutua en RPS:* aplicamos una fuente sinusoidal $E_g = 10\angle 0^\circ\text{ V}$ (amplitud $10\text{ V}$, fase $0^\circ$) a $\omega = 100\text{ rad/s}$. El circuito tiene dos lazos cerrados (**mallas**) con corrientes horarias $I_1$ e $I_2$. La malla $1$ incluye la fuente $E_g$, la bobina $L_1 = 0.04\text{ H}$ (punto a la izquierda) y la bobina compartida $L_2 = 0.03\text{ H}$ (punto arriba). La malla $2$ sube por $L_2$ y cierra por una carga $Z = 5\,\Omega$. Sea $M = 0.02\text{ H}$, de modo que $j\omega L_1 = j4\,\Omega$, $j\omega L_2 = j3\,\Omega$ y $j\omega M = j2\,\Omega$.

Primero comprobamos la validez física: $k = \frac{0.02}{\sqrt{0.04 \cdot 0.03}} \approx 0.577 < 1$. Luego aplicamos la Ley de Tensiones de Kirchhoff (LKV, suma de tensiones nula en cada malla). La corriente $I_1$ entra por el punto de $L_1$ e induce $+j\omega M I_1$ en el punto superior de $L_2$. Por su parte, la corriente neta $(I_1 - I_2)$ baja entrando por el punto superior de $L_2$ e induce $+j\omega M(I_1 - I_2)$ en el punto de $L_1$:

$$
E_g = (j\omega L_1 + j\omega L_2)I_1 - j\omega L_2 I_2 + j\omega M(I_1 - I_2) + j\omega M I_1 = j11 I_1 - j5 I_2
$$

$$
0 = (j\omega L_2 + Z)I_2 - j\omega L_2 I_1 - j\omega M I_1 = (5 + j3)I_2 - j5 I_1
$$

Si el punto de $L_2$ estuviera abajo, los términos con $M$ cambiarían de signo. Despejando $I_2 = \frac{j5}{5 + j3}I_1$ y sustituyendo en $10 = j11 I_1 - j5 I_2$, obtenemos:

$$
I_1 = \frac{340}{125 + j299} \approx 0.40 - j0.97\text{ A}, \qquad I_2 = \frac{j50}{-8 + j55} \approx 0.89 - j0.13\text{ A}
$$

2. *Adaptación con transformador ideal:* un amplificador de audio requiere ver $R_{\text{amplificador}} = 80\,\text{k}\Omega$ (kiloohmios, miles de ohmios) frente a un altavoz de $R_{\text{altavoz}} = 8\,\Omega$. Con un transformador ideal de relación $N : 1$, igualamos la resistencia reflejada:

$$
R_{\text{amplificador}} = R_{\text{altavoz}}\left(\frac{N}{1}\right)^2 \quad \Longrightarrow \quad N = \sqrt{\frac{R_{\text{amplificador}}}{R_{\text{altavoz}}}} = \sqrt{\frac{80\,000}{8}} = 100
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en acoplamiento magnético y transformadores
> - **Signo mutuo según la rama, no según la malla:** decide si cada corriente real entra o sale del punto. Una rama compartida lleva $I_1 - I_2$, por lo que cambia de sentido al pasar de una malla a la otra.
> - **Olvidar el cuadrado al reflejar:** pasar una carga del secundario al primario multiplica por $(N_1/N_2)^2$. En sentido contrario (primario a secundario), multiplica por $(N_2/N_1)^2$.
> - **Usar transformadores en corriente continua (DC):** con tensión continua constante, un transformador ideal no transmite potencia en régimen estable. En la práctica, el núcleo magnético se satura y cortocircuita la fuente.
> - **Suponer $k > 1$:** si $|M| > \sqrt{L_1 L_2}$, la energía magnética $W_M$ puede volverse negativa. Eso resulta físicamente imposible en bobinas pasivas.

En componentes reales, ninguna hipótesis ideal se cumple al $100\,\%$. El cobre de los devanados disipa calor, el núcleo tiene pérdidas y parte del flujo se escapa ($k < 1$). Además, las autoinducciones finitas permiten una corriente de magnetización no nula, modelada como una bobina en paralelo en el primario. A frecuencias muy bajas esa rama en paralelo deja pasar mucha corriente y el modelo ideal falla.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** deduce $M_{12} = M_{21} = M$ y el límite $0 \le k \le 1$ a partir de la energía magnética $W_M \ge 0$. Presenta el transformador ideal como el límite $k = 1$, $L_1, L_2 \to \infty$ sin almacenamiento de energía, y resuelve la adaptación de un altavoz de $8\,\Omega$.
- **Física General 1 (ETSIT-UPM):** calcula la inductancia mutua directamente desde los flujos $\Phi_{2,1}$ y $\Phi_{1,2}$ en solenoides coaxiales. Comprueba la reciprocidad $M_{1,2} = M_{2,1} = \mu_0 n_1 n_2 \ell \pi r_1^2$ y escribe la fuerza electromotriz como $\varepsilon_1 = -L_1\frac{dI_1}{dt} - M\frac{dI_2}{dt}$.
- **Campos Electromagnéticos:** calcula $L$ y $M$ integrando el vector campo magnético $\vec{B}$ a través de una superficie $S$ ($\Phi_B = \iint_S \vec{B}\cdot d\vec{S}$). Demuestra que $L \propto N^2$ y que la inductancia es inversamente proporcional a la **reluctancia** (oposición del núcleo al paso del flujo).
- **Electrónica Analógica y de Potencia:** sustituye el modelo ideal por un equivalente con inductancia magnetizante finita y pérdidas en el cobre. Se emplea en fuentes conmutadas y para lograr **aislamiento galvánico** (separación eléctrica sin cable directo entre entrada y salida).

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define el flujo magnético $\phi = L\,i$, el convenio pasivo y la ley diferencial $v = L\,di/dt$ de la bobina aislada.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Aporta la Ley de Tensiones de Kirchhoff (LKV) para sumar caídas propias e inducidas en cada lazo cerrado.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Contrasta la energía magnética $W_M$ almacenada en bobinas reales frente al transformador ideal de memoria nula.
- [[fasores-impedancia-y-admitancia]] — Transforma las derivadas mutuas $M\,di/dt$ en reactancias mutuas algebraicas $j\omega M$ en régimen sinusoidal estable.
- [[analisis-por-mallas-y-nudos]] — Integra los términos mutuos $\pm j\omega M$ fuera de la diagonal en la matriz de impedancias $\mathbf{Z}$ por corrientes de malla.
- [[potencia-compleja-y-valor-eficaz]] — Cuantifica la potencia activa y reactiva que atraviesa bobinas acopladas y explica la conservación de potencia en el transformador ideal.
- [[maxima-transferencia-de-potencia-y-everitt]] — Usa el cambio de escala $(N_1/N_2)^2$ del transformador ideal para adaptar resistencias de carga distintas y lograr máxima potencia.
- [[ley-de-biot-savart-y-ley-de-ampere]] — Proporciona el campo interior uniforme $B = \mu_0 n I$ del solenoide largo usado para deducir $M$ en solenoides coaxiales.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Fundamenta las leyes de flujo propio y mutuo que originan tanto la autoinducción $L$ como la inductancia mutua $M$.
- [[map-circuitos-iacr]] — Sitúa el acoplamiento magnético y el transformador ideal dentro del bloque de acoplamiento, potencia y resonancia.
- [[map-fisica-fg1]] — Integra la deducción geométrica y la reciprocidad de la inductancia mutua en el bloque de inducción electromagnética de Física General 1.

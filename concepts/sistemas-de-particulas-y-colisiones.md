---
area: fisica
subarea: mecanica-y-metrologia
secondary_areas:
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - sistemas de partículas
  - centro de masas
  - fuerzas internas y externas
  - conservación del momento lineal
  - conservación de la cantidad de movimiento
  - colisiones
  - choques elásticos
  - choques inelásticos
  - choque perfectamente inelástico
  - coeficiente de restitución
  - teorema de König
  - momento angular
  - conservación del momento angular
prerequisites:
  - "[[leyes-de-newton-y-dinamica-de-la-particula]]"
  - "[[trabajo-energia-y-fuerzas-conservativas]]"
  - "[[cinematica-vectorial-y-movimientos-fundamentales]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
  - "[[producto-interno-norma-y-cauchy-schwarz]]"
updated: 2026-12-25
---

# Sistemas de Partículas y Colisiones

Esta nota extiende la mecánica de una sola partícula de [[leyes-de-newton-y-dinamica-de-la-particula]] (fuerzas, masa y aceleración en un punto) a muchos cuerpos interactuantes. Cuando dos objetos chocan o se separan, seguir cada fuerza interna resulta inviable. Para evitarlo, resumimos las masas en un punto (**centro de masas**) y aplicamos magnitudes totales que no cambian (**leyes de conservación**). Así resolvemos colisiones, explosiones y giros colectivos, y preparamos [[dinamica-del-solido-rigido-y-rotacion]].

## Intuición e Invariante

En un conjunto de cuerpos que interactúan, las fuerzas internas se cancelan por parejas. El movimiento global sigue entonces al **centro de masas**. Si ninguna fuerza externa neta empuja al sistema, la cantidad de movimiento total se conserva incluso en choques violentos. En cambio, parte de la energía de movimiento puede convertirse en calor o deformación.

Recuerda de [[leyes-de-newton-y-dinamica-de-la-particula]] que el momento lineal mide la masa por la velocidad. Además, dos cuerpos que se empujan sufren fuerzas iguales y opuestas sobre cuerpos distintos (acción y reacción). De [[trabajo-energia-y-fuerzas-conservativas]], recuerda que la energía cinética es la energía del movimiento. Solo se conserva si no hay pérdidas por calor, sonido o deformación. De [[cinematica-vectorial-y-movimientos-fundamentales]], recuerda que la derivada mide cambios instantáneos y el producto vectorial genera una flecha perpendicular a dos vectores.

Imagina una patinadora quieta sobre hielo que empuja a un compañero también quieto. Antes del empujón, ninguno se mueve y el momento total vale cero. Después, ella desliza hacia atrás y él hacia delante según sus masas. Sin embargo, el punto promedio ponderado por sus masas (su centro de masas) no se mueve ni un milímetro. El empujón fue una fuerza interna.

El invariante central es la **separación exacta entre movimiento global e interno**. Las fuerzas internas reparten energía y velocidad entre las piezas. Incluso transforman energía química en movimiento durante una explosión. Pero jamás alteran ni el momento lineal total ni la aceleración del centro de masas. Si las fuerzas externas tampoco generan giro neto, el giro total acumulado se conserva.

![[assets/sistemas-de-particulas-y-colisiones-choques.svg]]

## Formalismo Canónico

Primero definimos el centro de masas y anulamos las fuerzas internas al sumar la segunda ley de Newton. Luego separamos la energía cinética en traslación global e interna. Cerramos clasificando las colisiones y formulando el momento angular del sistema.

### 1. Centro de masas y ecuación del movimiento

Considera $N$ partículas con masas $m_i$ (en $\text{kg}$) y posiciones $\vec{r}_i$ (en $\text{m}$), cuya masa total es $M = \sum_{i=1}^N m_i$. El **centro de masas (CM)** promedia las posiciones ponderándolas por cada masa. En un cuerpo continuo lo troceamos en pedacitos diminutos de masa $dm$ y sumamos con una integral ([[integral-de-riemann-y-aplicaciones]]):

$$
\vec{r}_{\text{CM}} = \frac{1}{M}\sum_{i=1}^{N} m_i \vec{r}_i, \qquad \vec{r}_{\text{CM}} = \frac{1}{M}\int \vec{r}\,dm
$$

Cada partícula $i$ tiene velocidad $\vec{v}_i$ y aceleración $\vec{a}_i$. Derivando $\vec{r}_{\text{CM}}$ respecto al tiempo $t$ (masa constante) obtenemos la velocidad $\vec{v}_{\text{CM}}$ y aceleración $\vec{a}_{\text{CM}}$ del CM. Multiplicar $\vec{v}_{\text{CM}}$ por $M$ recupera el **momento lineal total** $\vec{P}$:

$$
\vec{P} = \sum_{i=1}^{N} m_i \vec{v}_i = M \vec{v}_{\text{CM}}, \qquad \vec{a}_{\text{CM}} = \frac{1}{M}\sum_{i=1}^{N} m_i \vec{a}_i
$$

Sobre cada partícula $i$ actúan **fuerzas externas** $\vec{F}_i^{\text{ext}}$ (desde fuera) y **fuerzas internas** $\vec{F}_{i/j}^{\text{int}}$ (sobre $i$, ejercida por $j$). Sumamos la segunda ley de Newton ($\vec{F} = \frac{d\vec{p}}{dt} = m\vec{a}$) sobre todas las partículas. Por la tercera ley ($\vec{F}_{i/j}^{\text{int}} = -\vec{F}_{j/i}^{\text{int}}$), cada pareja interna suma exactamente cero:

$$
\sum_{i=1}^{N} \vec{F}_i^{\text{ext}} = \vec{F}_{\text{ext}} = \frac{d\vec{P}}{dt} = M \vec{a}_{\text{CM}}
$$

Esta ecuación indica que el CM se mueve como una partícula de masa $M$ bajo $\vec{F}_{\text{ext}}$.

> [!important] Conservación del momento lineal total
> Si la fuerza externa neta es nula ($\vec{F}_{\text{ext}} = \vec{0}$), el momento lineal total permanece constante ($\vec{P} = \text{cte}$). En consecuencia, el centro de masas conserva velocidad constante ($\vec{v}_{\text{CM}} = \text{cte}$). Si $\vec{F}_{\text{ext}}$ solo se anula en un eje (por ejemplo, $X$), se conserva únicamente esa componente ($P_x = \text{cte}$).

### 2. Energía cinética interna y teorema de König

Fijamos ahora un origen móvil en el CM. Escribimos la posición y velocidad de cada partícula como $\vec{r}_i = \vec{r}_{\text{CM}} + \vec{r}_i'$ y $\vec{v}_i = \vec{v}_{\text{CM}} + \vec{v}_i'$. La prima ($'$) indica magnitudes medidas respecto al CM. Por definición del CM, valen $\sum_i m_i \vec{r}_i' = \vec{0}$ y $\sum_i m_i \vec{v}_i' = \vec{0}$.

De [[producto-interno-norma-y-cauchy-schwarz]], recuerda que la rapidez al cuadrado es un producto escalar: $v_i^2 = \vec{v}_i\cdot\vec{v}_i$. Al expandir $(\vec{v}_{\text{CM}} + \vec{v}_i')\cdot(\vec{v}_{\text{CM}} + \vec{v}_i')$ y sumar en $K = \sum_i \frac{1}{2} m_i v_i^2$, el término cruzado $\vec{v}_{\text{CM}} \cdot \sum_i m_i \vec{v}_i'$ se anula. Llamando $v_i' = \|\vec{v}_i'\|$ a la rapidez relativa al CM, nace el **teorema de König para la energía cinética**:

$$
K = \underbrace{\frac{1}{2} M v_{\text{CM}}^2}_{K_{\text{CM}}\text{ (traslación)}} + \underbrace{\sum_{i=1}^{N} \frac{1}{2} m_i (v_i')^2}_{K_{\text{int}}\text{ (interna)}}
$$

Las fuerzas internas nunca alteran $K_{\text{CM}}$. En cambio, **sí pueden cambiar $K_{\text{int}}$**, disipando calor en un choque o aportando energía en una explosión.

### 3. Colisiones en una dimensión y coeficiente de restitución

Una **colisión** (choque) es una interacción muy breve. Las fuerzas internas de contacto superan ampliamente cualquier fuerza externa. Como la duración $\Delta t \to 0$ es diminuta, las fuerzas externas apenas cambian el momento (**aproximación de impulso**). Así conservamos $\vec{P}_i = \vec{P}_f$. Aquí los subíndices $i$ y $f$ indican estado *inicial* y *final* (distinto del índice de partícula).

En una dimensión, el grado de elasticidad se mide con el **coeficiente de restitución** $e$ (adimensional, entre $0$ y $1$). Compara las velocidades relativas (con signo) tras el choque y antes del choque, exigiendo $v_{1i} \neq v_{2i}$:

$$
e = \frac{v_{2f} - v_{1f}}{v_{1i} - v_{2i}} \qquad (0 \le e \le 1,\; v_{1i} \neq v_{2i})
$$

Según el valor de $e$ y la energía cinética $K$, existen tres regímenes. Abajo, $K_{\text{int},f}$ denota la energía interna tras el choque:

| Tipo de choque | Coeficiente $e$ | Momento $\vec{P}$ | Energía cinética $K$ | Rasgo físico clave |
| :--- | :--- | :--- | :--- | :--- |
| **Elástico** | $e = 1$ | Se conserva | Se conserva ($K_f = K_i$) | Se invierte la velocidad relativa sin pérdidas |
| **Inelástico** | $0 < e < 1$ | Se conserva | Disminuye ($K_f < K_i$) | Parte de $K_{\text{int}}$ pasa a calor, sonido o deformación |
| **Perfectamente inelástico** | $e = 0$ | Se conserva | Pérdida máxima posible | Quedan pegados ($v_{1f} = v_{2f} = v_{\text{CM}}$) y $K_{\text{int},f} = 0$ |

Resolviendo $m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}$ junto con $e = 1$ (choque **elástico** en 1D), salen las velocidades finales exactas:

$$
v_{1f} = \frac{m_1 - m_2}{m_1 + m_2} v_{1i} + \frac{2 m_2}{m_1 + m_2} v_{2i}, \qquad v_{2f} = \frac{2 m_1}{m_1 + m_2} v_{1i} + \frac{m_2 - m_1}{m_1 + m_2} v_{2i}
$$

Supón que la partícula golpeada (el blanco $m_2$) está en reposo ($v_{2i} = 0$) y define $\rho = m_2 / m_1$:
- Si $\rho = 1$ ($m_1 = m_2$): resulta $v_{1f} = 0$ y $v_{2f} = v_{1i}$ (intercambio total de velocidades y $100\,\%$ de $K_i$ transferida).
- En choque elástico, la energía transferida a $m_2$ cumple $\frac{K_{2f}}{K_{1i}} = \frac{\frac{1}{2}m_2 v_{2f}^2}{\frac{1}{2}m_1 v_{1i}^2} = \frac{4\rho}{(1+\rho)^2}$.
- En choque perfectamente inelástico, la fracción de energía perdida vale $\frac{\rho}{1+\rho}$.

Cuando el choque es **perfectamente inelástico** ($e = 0$), ambas masas quedan pegadas y avanzan con el centro de masas:

$$
v_f = v_{\text{CM}} = \frac{m_1 v_{1i} + m_2 v_{2i}}{m_1 + m_2}
$$

### 4. Momento angular de un sistema de partículas

El **momento angular** (o cinético) de la partícula $i$ respecto a un origen fijo $O$ mide su giro alrededor de $O$. Usando el momento lineal individual $\vec{p}_i = m_i \vec{v}_i$ y el producto vectorial, vale $\vec{l}_i = \vec{r}_i \times \vec{p}_i$ (en $\text{kg}\cdot\text{m}^2/\text{s}$). El total del sistema es $\vec{L}_O = \sum_i \vec{r}_i \times \vec{p}_i$.

El **momento de una fuerza** (o torque) respecto a $O$ es $\vec{\tau}_i = \vec{r}_i \times \vec{F}_i$ (en $\text{N}\cdot\text{m}$). Al derivar $\vec{L}_O$ con la regla del producto, usamos $\frac{d\vec{r}_i}{dt} = \vec{v}_i$ y $\frac{d\vec{p}_i}{dt} = \vec{F}_i$. El término $\vec{v}_i \times m_i \vec{v}_i$ se anula porque todo vector es paralelo a sí mismo. Sobrevive únicamente $\sum_i \vec{r}_i \times \vec{F}_i$.

Cada pareja interna se agrupa en $(\vec{r}_i - \vec{r}_j) \times \vec{F}_{i/j}^{\text{int}}$. Supón que las fuerzas internas son **centrales** (forma fuerte de la tercera ley): apuntan por la recta que une $i$ y $j$. Como $\vec{r}_i - \vec{r}_j$ corre por esa misma recta, ambos vectores son paralelos y su producto vectorial vale cero. Solo quedan los torques externos:

$$
\frac{d\vec{L}_O}{dt} = \vec{\tau}_{\text{ext},O} = \sum_{i=1}^{N} \vec{r}_i \times \vec{F}_i^{\text{ext}}
$$

> [!important] Conservación del momento angular
> Si el momento externo neto respecto a $O$ (o al CM) es nulo ($\vec{\tau}_{\text{ext}} = \vec{0}$), el momento angular se conserva ($\vec{L} = \text{cte}$). Esta ley rige también las órbitas planetarias bajo gravedad central, donde $\vec{r}$ y $\vec{F}$ son paralelos y $\vec{\tau} = \vec{0}$.

El **teorema de König para el momento angular** suma el giro orbital del CM y el giro interno $\vec{L}_{\text{CM}} = \sum_i \vec{r}_i' \times m_i \vec{v}_i'$:

$$
\vec{L}_O = \vec{r}_{\text{CM}} \times M\vec{v}_{\text{CM}} + \vec{L}_{\text{CM}}
$$

**Ejemplo resuelto (choque elástico frente a perfectamente inelástico):** una bola de masa $m_1 = 2{,}0\text{ kg}$ avanza a $v_{1i} = 6{,}0\text{ m/s}$ por un carril liso. Golpea de frente a otra bola en reposo de masa $m_2 = 4{,}0\text{ kg}$ ($v_{2i} = 0\text{ m/s}$).

1. *Magnitudes iniciales y CM:* el momento inicial es $P_i = 2{,}0 \cdot 6{,}0 = 12{,}0\text{ kg}\cdot\text{m/s}$. La velocidad del CM vale $v_{\text{CM}} = \frac{12{,}0}{2{,}0 + 4{,}0} = 2{,}0\text{ m/s}$. La energía inicial vale $K_i = \frac{1}{2}(2{,}0)(6{,}0^2) = 36{,}0\text{ J}$. Por König, $K_{\text{CM}} = \frac{1}{2}(6{,}0)(2{,}0^2) = 12{,}0\text{ J}$, así que $K_{\text{int},i} = K_i - K_{\text{CM}} = 36{,}0 - 12{,}0 = 24{,}0\text{ J}$.

2. *Caso elástico ($e = 1$):* sustituimos en las fórmulas 1D:

$$
v_{1f} = \frac{2{,}0 - 4{,}0}{6{,}0} \cdot 6{,}0 = -2{,}0\text{ m/s}, \qquad v_{2f} = \frac{2 \cdot 2{,}0}{6{,}0} \cdot 6{,}0 = +4{,}0\text{ m/s}
$$

La bola ligera rebota hacia atrás. Comprobamos $P_f = 2{,}0(-2{,}0) + 4{,}0(4{,}0) = 12{,}0\text{ kg}\cdot\text{m/s}$. Cada energía final vale $K_{1f} = \frac{1}{2}(2{,}0)(-2{,}0)^2 = 4{,}0\text{ J}$ y $K_{2f} = \frac{1}{2}(4{,}0)(4{,}0)^2 = 32{,}0\text{ J}$. Sumadas dan $K_f = 36{,}0\text{ J}$, y $m_2$ recibe $\frac{32}{36} \approx 88{,}9\,\%$ de $K_i$.

3. *Caso perfectamente inelástico ($e = 0$):* quedan unidas moviéndose a $v_f = v_{\text{CM}} = 2{,}0\text{ m/s}$. La energía final vale $K_f = \frac{1}{2}(2{,}0 + 4{,}0)(2{,}0^2) = 12{,}0\text{ J}$. Se pierde toda la energía interna: $\Delta K = 12{,}0 - 36{,}0 = -24{,}0\text{ J}$. Con $\rho = 4{,}0 / 2{,}0 = 2$, coincide con $\frac{\rho}{1+\rho} = \frac{2}{3} \approx 66{,}7\,\%$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con sistemas de partículas y choques
> - **Confundir conservación de $\vec{P}$ con conservación de $K$:** casi todos los choques reales conservan $\vec{P}$ durante el impacto breve, pero pierden energía cinética en calor y sonido. Nunca plantees $K_i = K_f$ salvo que el choque sea elástico.
> - **Creer que una explosión viola la conservación de $\vec{P}$:** al estallar un proyectil en el aire, la energía cinética *aumenta* por energía química interna. Como las fuerzas son internas, el CM mantiene la misma parábola previa.
> - **Suponer que $\vec{P} = \vec{0}$ implica energía cero:** dos masas iguales en sentidos opuestos tienen $\vec{P} = \vec{0}$, pero $K > 0$. Si chocan pegándose, toda su energía cinética desaparece.
> - **Olvidar el signo de la velocidad en 1D:** en el ejemplo elástico, $v_{1f} = -2{,}0\text{ m/s}$ es negativo porque rebota. Usar solo rapideces positivas rompe el balance de momento lineal.
> - **Aplicar las fórmulas 1D fuera de colisiones frontales:** en 2D o 3D, $\vec{P}$ se conserva en cada eje ($P_x, P_y$). Sin embargo, no bastan las fórmulas de 1D: hace falta el ángulo de dispersión o la línea de impacto.

En sistemas de masa variable (como un cohete), no apliques $\vec{F}_{\text{ext}} = m\vec{a}$ al cohete solo. Conserva $\vec{P}$ en el sistema cerrado *(cohete + gas expulsado)* durante $dt$.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** usa el centro de masas y la conservación del momento lineal para introducir [[dinamica-del-solido-rigido-y-rotacion]]. También aplica choques elásticos en colisiones atómicas y dispersión de cargas.
- **Mecánica Clásica y Robótica:** el centro de masas generaliza la media ponderada. La misma idea localiza en estadística el centroide de una distribución o nube de datos.
- **Electromagnetismo:** si actúan fuerzas magnéticas no centrales entre cargas móviles, el momento total exige sumar el momento del campo electromagnético.

## Conceptos Relacionados

- [[leyes-de-newton-y-dinamica-de-la-particula]] — Aporta la segunda y tercera ley de Newton cuya suma cancela las fuerzas internas y da $\vec{F}_{\text{ext}} = M\vec{a}_{\text{CM}}$.
- [[trabajo-energia-y-fuerzas-conservativas]] — Permite contrastar la conservación del momento lineal con el balance energético y las pérdidas en choques inelásticos.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Proporciona las derivadas y el producto vectorial necesarios para definir el momento angular $\vec{r}\times\vec{p}$ y el torque $\vec{r}\times\vec{F}$.
- [[integral-de-riemann-y-aplicaciones]] — Extiende la suma discreta del centro de masas a distribuciones continuas de masa mediante $\frac{1}{M}\int \vec{r}\,dm$.
- [[producto-interno-norma-y-cauchy-schwarz]] — Fundamenta la expansión cuadrática que separa la energía cinética total en traslación del CM y energía interna (teorema de König).
- [[dinamica-del-solido-rigido-y-rotacion]] — Especializa estas leyes fijando las distancias internas, de modo que el giro interno vale momento de inercia por velocidad angular ($I\omega$).
- [[temperatura-gas-ideal-y-teoria-cinetica]] — Aplica el intercambio de impulso en choques elásticos de muchas partículas para deducir la presión y la temperatura de un gas ideal.
- [[map-fisica-fg1]] — Abre el estudio de sistemas de varios cuerpos dentro del bloque de mecánica avanzada de Física General 1.

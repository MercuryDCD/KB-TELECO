---
area: matematicas
subarea: fundamentos-del-analisis-real
secondary_areas:
  - circuitos-y-electronica
  - senales-y-sistemas
sources:
  - calculo
status: seed
aliases:
  - números complejos
  - unidad imaginaria
  - fórmula de Euler
  - fórmula de De Moivre
  - argumento principal
  - raíces n-ésimas complejas
  - forma polar y binómica
prerequisites:
  - "[[grupos-anillos-y-cuerpos]]"
  - "[[matrices-operaciones-y-eliminacion-gaussiana]]"
  - "[[numeros-reales-supremo-y-cardinalidad]]"
updated: 2026-12-21
---

# Números Complejos, Fórmula de Euler y Raíces

Aunque los números reales de [[numeros-reales-supremo-y-cardinalidad]] cierran todos los huecos de la recta, siguen sin resolver ecuaciones tan simples como $x^2 + 1 = 0$. Para lograr soluciones extendemos la recta al plano mediante el cuerpo (sistema con suma, producto y división) de los **números complejos**. Este conjunto une la estructura algebraica de [[grupos-anillos-y-cuerpos]] con las matrices de giro y escala de [[matrices-operaciones-y-eliminacion-gaussiana]]. Gracias a la **fórmula de Euler**, las potencias y raíces se convierten en giros simples que sostienen los [[fasores-impedancia-y-admitancia]] y las [[autofunciones-sli-y-series-de-fourier]].

## Intuición e Invariante

Los números complejos amplían la recta real a un plano bidimensional donde toda ecuación polinómica encuentra solución. Sumar equivale a encadenar desplazamientos en el plano, mientras que multiplicar combina un giro de ángulo con un estiramiento de longitud.

Recuerda de [[numeros-reales-supremo-y-cardinalidad]] que multiplicar un real positivo por $-1$ lo refleja al otro lado del cero, un giro de $180^\circ$. De [[grupos-anillos-y-cuerpos]] sabemos que un cuerpo permite sumar, restar, multiplicar y dividir por cualquier elemento no nulo. De [[matrices-operaciones-y-eliminacion-gaussiana]] conservamos las tablas $2 \times 2$ capaces de girar y escalar vectores del plano.

Imagina que girar $180^\circ$ en sentido antihorario equivale a multiplicar por $-1$. Pregúntate qué operación, aplicada dos veces seguidas, logra ese giro de media vuelta: girar un cuarto de vuelta ($90^\circ$). Si giras la unidad $1$ un cuarto de vuelta hacia arriba, aterrizas en un eje perpendicular llamado **unidad imaginaria**. Si aplicas ese mismo cuarto de giro una segunda vez, completas la media vuelta y llegas a $-1$.

Con un paso hemos pasado de una recta a todo un plano. Cada número queda fijado por dos coordenadas cartesianas (horizontal y vertical), o bien en forma polar por su distancia al origen y su ángulo.

El invariante clave separa ambas operaciones según su geometría natural. La **suma** resulta directa en forma cartesiana porque suma por separado desplazamientos horizontales y verticales. En cambio, el **producto, la potencia y las raíces** se vuelven inmediatos en forma polar porque multiplican distancias y suman o dividen ángulos.

## Formalismo Canónico

Construimos los **números complejos** ($\mathbb{C}$) como el plano $\mathbb{R}^2$ de pares ordenados de reales. Dotamos a esos pares de suma componente a componente y un producto que codifica rotaciones.

> [!note] Cuerpo $\mathbb{C}$, forma binómica, conjugado y módulo
> Un número complejo es un par $z = (x, y) \in \mathbb{R}^2$ escrito en **forma binómica** como $z = x + iy$, donde $i = (0, 1)$ satisface $i^2 = -1$. Llamamos $x = \operatorname{Re}(z)$ a su **parte real** e $y = \operatorname{Im}(z)$ a su **parte imaginaria** (ambas reales). Sus operaciones son:
> - **Suma:** $(x + iy) + (u + iv) = (x + u) + i(y + v)$.
> - **Producto:** $(x + iy)(u + iv) = (xu - yv) + i(xv + yu)$, operando como reales con $i^2 = -1$.
> - **Conjugado:** $\bar{z} = x - iy$ (reflejo respecto al eje real). Cumple $\overline{z + w} = \bar{z} + \bar{w}$, $\overline{zw} = \bar{z}\bar{w}$, $z + \bar{z} = 2\operatorname{Re}(z)$ y $z - \bar{z} = 2i\operatorname{Im}(z)$.
> - **Módulo:** $|z| = \sqrt{x^2 + y^2} \ge 0$ (distancia recta por Pitágoras). Cumple $z\bar{z} = |z|^2$, $|zw| = |z||w|$, $|\bar{z}| = |z|$, $\max(|\operatorname{Re} z|, |\operatorname{Im} z|) \le |z|$ y la **desigualdad triangular** (un lado del triángulo nunca supera la suma de los otros dos):
>   - $\big||z| - |w|\big| \le |z + w| \le |z| + |w|$.

Para dividir entre $w \neq 0$, multiplicamos arriba y abajo por el conjugado $\bar{w}$ para volver real el denominador ($w\bar{w} = |w|^2$):

$$
\frac{z}{w} = \frac{z\bar{w}}{w\bar{w}} = \frac{z\bar{w}}{|w|^2}
$$

Si $z \neq 0$, el vector normalizado $\frac{z}{|z|}$ (dividido por su longitud para que mida $1$) cae sobre la circunferencia unidad. Existe un ángulo $\theta \in \mathbb{R}$ en radianes (**argumento** de $z$, único salvo vueltas enteras de $2\pi$) con $\operatorname{Re}(z/|z|) = \cos\theta$ e $\operatorname{Im}(z/|z|) = \sin\theta$. Fijar un intervalo de vuelta única —como $(-\pi, \pi]$ (convención habitual) o $[0, 2\pi)$— define una **determinación** (o rama principal), cuyo valor llamamos **argumento principal**, $\operatorname{Arg}(z)$.

Multiplicar $z = r(\cos\theta + i\sin\theta)$ y $w = \rho(\cos\phi + i\sin\phi)$ aplica las identidades de suma de ángulos:

$$
zw = r\rho\big((\cos\theta\cos\phi - \sin\theta\sin\phi) + i(\sin\theta\cos\phi + \cos\theta\sin\phi)\big) = r\rho\big(\cos(\theta + \phi) + i\sin(\theta + \phi)\big)
$$

Multiplicar complejos suma sus ángulos igual que multiplicar potencias suma exponentes. Por eso, la **fórmula de Euler** introduce $e^{i\theta}$ para el giro unitario de ángulo $\theta$. A partir de ella se demuestra por inducción (desde $n=1$ hacia $n+1$) la **fórmula de De Moivre** y la ley de raíces.

> [!important] Fórmula de Euler, De Moivre y raíces $n$-ésimas
> - **Fórmula de Euler:** para todo $\theta \in \mathbb{R}$, $e^{i\theta} = \cos\theta + i\sin\theta$, con $|e^{i\theta}| = 1$ y $e^{i\pi} + 1 = 0$.
> - **Forma polar / exponencial:** $z = r e^{i\theta}$ con $r = |z|$ y $\theta = \arg(z)$. Invirtiendo Euler obtenemos:
>   - $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$, $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$.
> - **Fórmula de De Moivre:** para todo $n \in \mathbb{N}$ y $\theta \in \mathbb{R}$, $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$, es decir, $(r e^{i\theta})^n = r^n e^{in\theta}$.
> - **Raíces $n$-ésimas:** todo complejo $w = \rho e^{i\phi} \neq 0$ tiene exactamente $n$ raíces distintas ($z^n = w$), ubicadas sobre un círculo de radio $\rho^{1/n}$ separadas por $\frac{2\pi}{n}$:
>   - $z_k = \rho^{1/n} \exp\left(i\frac{\phi + 2k\pi}{n}\right), \qquad k = 0, 1, \dots, n - 1$.

![[assets/numeros-complejos-euler-y-raices-plano-y-raices.svg]]

Además, $(\mathbb{C}, +, \cdot)$ es **isomorfo** (estructuralmente idéntico) a un subcuerpo $\mathcal{M}$ de matrices reales $2 \times 2$ formadas como $aI + bJ$ y factorizadas con una matriz de giro $R(\theta)$:

$$
z = a + ib \;\longleftrightarrow\; A = aI + bJ = a\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + b\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} a & -b \\ b & a \end{pmatrix} = r\, R(\theta), \quad R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
$$

Aquí $J^2 = -I$ y el determinante $\det(A)$ (el factor de escala de área de [[matrices-operaciones-y-eliminacion-gaussiana]]) vale $a^2 + b^2 = |z|^2$. Multiplicar complejos equivale a multiplicar estas matrices escaladas: $\rho_1 R(\theta_1) \rho_2 R(\theta_2) = \rho_1 \rho_2 R(\theta_1 + \theta_2)$. La exponencial se extiende a $z = x + iy \in \mathbb{C}$ como $e^{x+iy} = e^x e^{iy}$.

**Ejemplo resuelto (división en binómica y raíces cuartas de $w = -4$):**

1. Simplificamos $u = \frac{3 + i}{1 - 2i}$ multiplicando por el conjugado $1 + 2i$ para separar parte real e imaginaria:

$$
u = \frac{(3 + i)(1 + 2i)}{(1 - 2i)(1 + 2i)} = \frac{3 + 6i + i + 2i^2}{1^2 + 2^2} = \frac{1 + 7i}{5} = \frac{1}{5} + \frac{7}{5}i
$$

2. Resolvemos $z^4 = -4$. Escribimos $w = -4 = 4 e^{i\pi}$ ($\rho = 4$, $\phi = \pi$). El radio común es $r = 4^{1/4} = \sqrt{2}$. Los cuatro ángulos $\theta_k = \frac{\pi}{4} + \frac{2k\pi}{4}$ ($k = 0, 1, 2, 3$) forman un cuadrado:

$$
z_0 = \sqrt{2}e^{i\pi/4} = 1 + i, \quad z_1 = \sqrt{2}e^{i3\pi/4} = -1 + i, \quad z_2 = \sqrt{2}e^{i5\pi/4} = -1 - i, \quad z_3 = \sqrt{2}e^{i7\pi/4} = 1 - i
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos al operar con números complejos
> - **Escribir desigualdades entre complejos:** $(\mathbb{C}, +, \cdot)$ no admite ningún orden compatible con sus operaciones. Si $i > 0$ resultaría $-1 = i^2 > 0$, y si $-i > 0$ también daría $-1 > 0$. Compara siempre módulos reales ($|z_1| < |z_2|$).
> - **Olvidar la periodicidad del argumento:** al resolver $z^n = w$ no basta igualar $\theta = \phi/n$. Suma primero $2k\pi$ antes de dividir por $n$ para obtener todas las $n$ raíces.
> - **Tratar $\sqrt{w}$ como valor único en $\mathbb{C}$:** en $\mathbb{R}$ tomamos $\sqrt{4} = 2$ por ser no negativo, pero en $\mathbb{C}$ ningún complejo es «positivo» y existen $n$ raíces de orden $n$.
> - **Suponer $\operatorname{Arg}(zw) = \operatorname{Arg}(z) + \operatorname{Arg}(w)$:** los ángulos se suman módulo $2\pi$, pero su suma puede salir de $(-\pi, \pi]$. En ese caso hay que sumar o restar $2\pi$ para volver a la rama principal (el intervalo elegido de ángulos).

Otras leyes reales también cambian en $\mathbb{C}$: $e^z$ es periódica con periodo $2\pi i$ ($e^{z + 2\pi i} = e^z$). Además, $\sin z$ y $\cos z$ dejan de estar acotadas en $[-1, 1]$ cuando $z$ tiene parte imaginaria no nula.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** construye $\mathbb{C}$ en $\mathbb{R}^2$, lo modela como el subcuerpo matricial $aI + bJ$, y usa $\operatorname{sen}$ junto a la unidad $i$.
- **Álgebra:** emplea $\mathbb{C}$ en espacios vectoriales hermíticos (con producto interno conjugado). También garantiza que todo polinomio tenga raíces y autovalores complejos (direcciones propias invariantes de una matriz).
- **Introducción al Análisis de Circuitos (IACR):** cambia $i$ por **$j$** para reservar $i(t)$ a la corriente eléctrica. Representa ondas mediante [[fasores-impedancia-y-admitancia]] ($X = A_m e^{j\phi} = A_m\angle\phi$) e impedancias $Z(j\omega)$.
- **Señales y Sistemas (SSIT):** usa Euler para convertir cosenos en pares conjugados en [[autofunciones-sli-y-series-de-fourier]]. Además extiende $e^{j\omega t}$ a los planos $s$ (Laplace) y $z$ (Transformada Z).

## Conceptos Relacionados

- [[numeros-reales-supremo-y-cardinalidad]] — Aporta el cuerpo ordenado completo $\mathbb{R}$ sobre cuyas coordenadas cartesianas y polares se construye el plano complejo $\mathbb{C}$.
- [[funciones-reales-y-propiedades-globales]] — Aporta el catálogo de exponenciales, logaritmos y funciones trigonométricas reales que Euler y la exponencial compleja generalizan a $\mathbb{C}$.
- [[grupos-anillos-y-cuerpos]] — Define la estructura algebraica de cuerpo conmutativo que conserva $(\mathbb{C}, +, \cdot)$, sacrificando la relación de orden total.
- [[matrices-operaciones-y-eliminacion-gaussiana]] — Explica la aritmética matricial con la que las matrices $2 \times 2$ de rotación escalada $aI + bJ$ realizan un modelo exacto de $\mathbb{C}$.
- [[fasores-impedancia-y-admitancia]] — Aplica $r e^{j\theta}$ con $j = \sqrt{-1}$ para congelar amplitud y fase de ondas sinusoidales en circuitos eléctricos lineales.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Usa módulo y argumento de números complejos para trazar la ganancia y el desfase en frecuencia de redes $RLC$.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Aprovecha la fórmula de Euler para unificar exponenciales crecientes/amortiguadas y oscilaciones sinusoidales en $c e^{at}$.
- [[autofunciones-sli-y-series-de-fourier]] — Descompone señales periódicas mediante exponenciales complejas ortogonales $e^{jk\omega_0 t}$ aprovechando sus simetrías de conjugación.
- [[series-de-potencias-y-analiticidad]] — Aporta el plano complejo donde el intervalo real de convergencia se generaliza a un disco o corona circular.
- [[map-calculo]] — Integra los números complejos en el primer bloque de fundamentos numéricos y funcionales de Cálculo.

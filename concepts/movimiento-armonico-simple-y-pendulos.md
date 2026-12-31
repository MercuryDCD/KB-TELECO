---
area: fisica
subarea: oscilaciones-y-ondas
secondary_areas:
  - matematicas
  - circuitos-y-electronica
sources:
  - fisica-fg2
status: seed
aliases:
  - movimiento armónico simple
  - MAS
  - oscilador armónico
  - péndulo simple
  - péndulo físico
  - péndulo compuesto
  - ley de Hooke
  - asociación de muelles
  - fasores mecánicos
prerequisites:
  - "[[leyes-de-newton-y-dinamica-de-la-particula]]"
  - "[[trabajo-energia-y-fuerzas-conservativas]]"
  - "[[dinamica-del-solido-rigido-y-rotacion]]"
  - "[[derivabilidad-recta-tangente-y-reglas]]"
  - "[[polinomio-de-taylor-e-infinitesimos]]"
updated: 2026-12-30
---

# Movimiento Armónico Simple y Péndulos

Esta nota abre el bloque de oscilaciones de Física General 2. Aplica la dinámica de [[leyes-de-newton-y-dinamica-de-la-particula]] (fuerza y aceleración) y el balance de [[trabajo-energia-y-fuerzas-conservativas]] (energía conservada) a cuerpos que vibran. Cualquier sistema físico apartado poco de un **equilibrio estable** (punto al que tiende a volver) sufre un empuje casi proporcional al desvío. El **movimiento armónico simple (MAS)** modela ese vaivén con una curva periódica suave (seno o coseno) y una flecha giratoria (**fasor**). Así unifica resortes, péndulos simples y cuerpos rígidos oscilantes ([[dinamica-del-solido-rigido-y-rotacion]]). Además, prepara la [[superposicion-de-oscilaciones-y-figuras-de-lissajous]] y las [[oscilaciones-amortiguadas-forzadas-y-resonancia]].

## Intuición e Invariante

Un **movimiento armónico simple** ocurre cuando un cuerpo oscila alrededor de un punto central. Una fuerza lo empuja siempre hacia ese equilibrio con intensidad proporcional a su separación. El resultado es una curva periódica suave (onda sinusoidal) de amplitud y ritmo constantes.

Recuerda de [[leyes-de-newton-y-dinamica-de-la-particula]] que la fuerza neta fija la aceleración instantánea. De [[trabajo-energia-y-fuerzas-conservativas]], recuerda que las fuerzas sin rozamiento conservan el total al cambiar entre energía de movimiento (cinética) y energía de posición (potencial). De [[dinamica-del-solido-rigido-y-rotacion]], recuerda que en un cuerpo que gira cambian dos papeles. El momento de inercia (resistencia al giro) reemplaza a la masa y el torque (eficacia para girar) reemplaza a la fuerza.

Imagina un peso sujeto a un muelle horizontal sobre hielo liso. Si lo estiras cinco centímetros y lo sueltas, acelera hacia el centro. Pasa por su marca natural con rapidez máxima y frena hasta comprimirse cinco centímetros en el lado opuesto. En los extremos se detiene un instante con fuerza máxima; en el centro lleva velocidad máxima con fuerza nula. Un péndulo poco abierto repite exactamente la misma coreografía.

El invariante central es doble. Primero, sin rozamiento, la **energía mecánica total** permanece constante y solo alterna entre energía de posición y de movimiento. Segundo, el tiempo de cada ida y vuelta (**periodo**) no depende de cuánto apartes el cuerpo (**isocronismo**), mientras la fuerza sea proporcional al desvío.

## Formalismo Canónico

Primero definimos la cinemática sinusoidal y su proyección fasorial. Después ligamos esa curva con la segunda ley de Newton y la energía conservada. Cerramos aplicando la misma ecuación a pozos de potencial, muelles verticales y péndulos.

### 1. Cinemática y representación con fasores rotatorios

Llamamos **elongación** $x(t)$ (en metros, $\text{m}$) a la posición medida desde el equilibrio en el instante $t$ (en segundos, $\text{s}$). Un cuerpo sigue un MAS si su elongación varía según un coseno (o un seno, cambiando únicamente la referencia del instante inicial):

> [!note] Ecuaciones cinemáticas del MAS
> Aquí $A > 0$ es la **amplitud** (separación máxima respecto al centro) y $\omega_0$ es la **pulsación o frecuencia angular** en radianes por segundo ($\text{rad/s}$). El símbolo $\varphi_0$ es la **fase inicial** en coseno y $\phi_0$ la **fase inicial** en seno (ambas en radianes, fijadas por $x(0)$ y $v(0)$). El argumento completo $(\omega_0 t + \varphi_0)$ se llama **fase**.

$$
x(t) = A\cos(\omega_0 t + \varphi_0) = A\sin(\omega_0 t + \phi_0), \qquad \varphi_0 = \phi_0 - \frac{\pi}{2}
$$

El **periodo** $T$ (en $\text{s}$) es el tiempo que tarda una oscilación completa en repetirse. La **frecuencia** $f$ (también escrita $\nu$, en hercios, $\text{Hz} = \text{s}^{-1}$) cuenta cuántas vueltas completas caben en un segundo:

$$
T = \frac{1}{f} = \frac{2\pi}{\omega_0}, \qquad \omega_0 = 2\pi f
$$

Calculamos la tasa de cambio instantánea respecto al tiempo (derivando con la regla de la cadena de [[derivabilidad-recta-tangente-y-reglas]]). Así obtenemos la velocidad $v(t) = \dot{x}(t)$ (en $\text{m/s}$) y la aceleración $a(t) = \ddot{x}(t)$ (en $\text{m/s}^2$). Cada punto sobre una letra indica una derivada temporal:

$$
v(t) = -\omega_0 A\sin(\omega_0 t + \varphi_0) = \omega_0 A\cos\left(\omega_0 t + \varphi_0 + \frac{\pi}{2}\right)
$$

$$
a(t) = -\omega_0^2 A\cos(\omega_0 t + \varphi_0) = \omega_0^2 A\cos(\omega_0 t + \varphi_0 + \pi) = -\omega_0^2 x(t)
$$

Los valores máximos sin signo (módulos máximos) valen $v_{\max} = \omega_0 A$ y $a_{\max} = \omega_0^2 A$. La relación $a(t) = -\omega_0^2 x(t)$ muestra que la aceleración apunta siempre hacia el centro. Eliminando $(\omega_0 t + \varphi_0)$ con la identidad $\cos^2 u + \sin^2 u = 1$, la velocidad en cada posición cumple $v = \pm \omega_0 \sqrt{A^2 - x^2}$.

Geométricamente, $x(t)$ coincide con la sombra horizontal de una flecha de longitud $A$ (**fasor**) que gira en sentido antihorario con velocidad angular $\omega_0$. La velocidad $v(t)$ es la sombra de un fasor de longitud $\omega_0 A$ adelantado un cuarto de vuelta ($\frac{\pi}{2}\text{ rad}$). La aceleración $a(t)$ es la sombra de un fasor de longitud $\omega_0^2 A$ adelantado media vuelta ($\pi\text{ rad}$). Esta idea coincide con los fasores eléctricos (flechas giratorias para corriente alterna) de [[fasores-impedancia-y-admitancia]].

![[assets/movimiento-armonico-simple-y-pendulos-cinematica-energia.svg]]

### 2. Dinámica y energía del oscilador armónico

Multiplicar $a(t) = -\omega_0^2 x(t)$ por la masa $m$ (en $\text{kg}$) revela la **ley de Hooke**: $F(x) = -kx$. Aquí $k$ es la **constante elástica** o rigidez (en $\text{N/m}$). Aplicando la segunda ley de Newton $F = m\ddot{x}$ aparece la **ecuación diferencial canónica del MAS**:

$$
m\ddot{x} + kx = 0 \quad \Longleftrightarrow \quad \ddot{x} + \omega_0^2 x = 0, \qquad \omega_0 = \sqrt{\frac{k}{m}}, \qquad T = 2\pi\sqrt{\frac{m}{k}}
$$

La fuerza $F(x) = -kx$ es conservativa y proviene de una energía potencial en forma de parábola ($F = -dU/dx$): $U(x) = \frac{1}{2}kx^2$, tomando $U = 0$ en el equilibrio $x = 0$. Llamamos $E_c(t) = \frac{1}{2}mv^2$ a la energía cinética y $E_p(t) = \frac{1}{2}kx^2$ a la potencial. Sustituyendo $x(t)$ y $v(t)$ con $m\omega_0^2 = k$ y abreviando la fase $u = \omega_0 t + \varphi_0$:

$$
E_c(t) = \frac{1}{2}mv^2 = \frac{1}{2}kA^2\sin^2 u, \qquad E_p(t) = \frac{1}{2}kx^2 = \frac{1}{2}kA^2\cos^2 u
$$

> [!important] Energía mecánica total y oscilación doble
> Sumando ambas energías con $\sin^2 u + \cos^2 u = 1$, la energía total permanece constante: $E = E_c(t) + E_p(t) = \frac{1}{2}kA^2 = \frac{1}{2}m\omega_0^2 A^2$. En la figura, $E_c$ y $E_p$ oscilan al **doble de la frecuencia** ($2\omega_0$). Esto ocurre porque $\cos^2 u = \frac{1 + \cos(2u)}{2}$ alcanza dos máximos por periodo $T$ (en $+A$ y en $-A$). Los corchetes $\langle \cdot \rangle$ indican el promedio en un periodo: $\langle E_c \rangle = \langle E_p \rangle = \frac{E}{2}$.

Cualquier energía potencial suave $U(x)$ con un mínimo local en $x = x_1$ ($U'(x_1) = 0$ y segunda derivada $U''(x_1) > 0$) genera un MAS para desvíos pequeños $\delta = x - x_1$. Aproximando la curva cerca del mínimo por una parábola ([[polinomio-de-taylor-e-infinitesimos]] hasta orden dos):

$$
U(x_1 + \delta) \approx U(x_1) + \frac{1}{2}U''(x_1)\delta^2 \quad \Longrightarrow \quad F(\delta) = -\frac{dU}{d\delta} \approx -k_{\text{eff}}\delta, \qquad k_{\text{eff}} = U''(x_1)
$$

Así, casi cualquier sistema físico (átomos en un cristal, moléculas diatómicas, circuitos o puentes) vibra armónicamente ante perturbaciones pequeñas.

### 3. Sistemas canónicos: resortes y péndulos

- **Muelle vertical bajo gravedad:** al colgar una masa $m$ de un muelle vertical de constante $k$, el peso $mg$ (con $g \approx 9{,}8\text{ m/s}^2$) estira el muelle hasta el nuevo equilibrio $y_0 = \frac{mg}{k}$. Si medimos $y' = y - y_0$ desde ese equilibrio, el peso se cancela con $ky_0$ y queda $m\ddot{y}' = -ky'$. La pulsación $\omega_0 = \sqrt{k/m}$ no cambia. Además, la energía potencial elástica más la gravitatoria respecto a $y' = 0$ se reduce a $\frac{1}{2}ky'^2$ (salvo la constante $-\frac{1}{2}ky_0^2$).
- **Asociación de muelles ideales:** dos muelles $k_1$ y $k_2$ en **paralelo** (mismo estiramiento, fuerzas sumadas) equivalen a $k_{\text{eq}} = k_1 + k_2$. En **serie** (misma fuerza, estiramientos sumados) cumplen $\frac{1}{k_{\text{eq}}} = \frac{1}{k_1} + \frac{1}{k_2}$.
- **Péndulo simple:** una masa puntual $m$ cuelga de un hilo inextensible de longitud $L$ sin masa, formando un ángulo $\theta$ con la vertical. A lo largo del arco circular $s = L\theta$, la aceleración tangencial vale $a_t = L\ddot{\theta}$ (siendo $\ddot{\theta}$ la aceleración angular). Descomponiendo el peso en esa dirección resulta $mL\ddot{\theta} = -mg\sin\theta$. Para **pequeñas oscilaciones** ($\theta$ mucho menor que $1\text{ rad}$, luego $\sin\theta \approx \theta$):

$$
\ddot{\theta} + \frac{g}{L}\theta = 0 \quad \Longrightarrow \quad \omega_0 = \sqrt{\frac{g}{L}}, \qquad T = 2\pi\sqrt{\frac{L}{g}}
$$

El periodo del péndulo simple ideal **no depende de la masa $m$**. En la dirección radial no hay desplazamiento ($\dot{L} = 0$). Por ello, la tensión del hilo $T_{\text{hilo}}$ aporta la aceleración centrípeta $\frac{mv^2}{L}$ para curvar la trayectoria. Si parte del reposo desde $\theta_0$, el descenso vertical es $\Delta h = L(\cos\theta - \cos\theta_0)$, de modo que $v^2 = 2g\Delta h = 2gL(\cos\theta - \cos\theta_0)$. Sustituyendo en la ecuación radial:

$$
T_{\text{hilo}}(\theta) = mg\cos\theta + \frac{mv^2}{L} = mg(3\cos\theta - 2\cos\theta_0)
$$

- **Péndulo físico (compuesto):** un sólido rígido de masa $M$ gira sobre un eje fijo a distancia $d$ de su centro de masas (CM). Su momento de inercia respecto al eje vale $I = I_{\text{CM}} + Md^2$, por el teorema de Steiner (que traslada la inercia a un eje paralelo en [[dinamica-del-solido-rigido-y-rotacion]]). El torque restaurador del peso cumple $\tau = -Mgd\sin\theta = I\ddot{\theta}$. Para ángulos pequeños ($\sin\theta \approx \theta$):

$$
\ddot{\theta} + \frac{Mgd}{I}\theta = 0 \quad \Longrightarrow \quad \omega_0 = \sqrt{\frac{Mgd}{I}}, \qquad T = 2\pi\sqrt{\frac{I}{Mgd}} = 2\pi\sqrt{\frac{L_{\text{eq}}}{g}}
$$

Aquí $L_{\text{eq}} = \frac{I}{Md} = \frac{I_{\text{CM}}}{Md} + d$ es la **longitud equivalente** de un péndulo simple con igual periodo. Para una masa puntual ($I_{\text{CM}} = 0$, $d = L$) recuperamos $L_{\text{eq}} = L$.

| Sistema oscilante | Variable | Pulsación natural $\omega_0$ | Periodo $T$ | Condición de MAS |
| :--- | :--- | :--- | :--- | :--- |
| Masa-muelle (horizontal o vertical) | $x$ o $y'$ | $\sqrt{k/m}$ | $2\pi\sqrt{m/k}$ | Ley de Hooke lineal ($F = -kx$) |
| Péndulo simple | $\theta$ | $\sqrt{g/L}$ | $2\pi\sqrt{L/g}$ | Hilo ideal y $|\theta|$ mucho menor que $1\text{ rad}$ |
| Péndulo físico | $\theta$ | $\sqrt{Mgd/I}$ | $2\pi\sqrt{I/(Mgd)}$ | Eje fijo, $d > 0$ y $|\theta|$ mucho menor que $1\text{ rad}$ |
| Pozo de potencial $U(x)$ | $\delta = x - x_1$ | $\sqrt{U''(x_1)/m}$ | $2\pi\sqrt{m/U''(x_1)}$ | Mínimo local y $|\delta|$ pequeño |

**Ejemplo resuelto (muelle vertical y péndulo equivalente):** colgamos una masa $m = 0{,}50\text{ kg}$ de un muelle vertical con $k = 50\text{ N/m}$ ($g = 9{,}8\text{ m/s}^2$). La bajamos $4{,}0\text{ cm}$ ($A = 0{,}040\text{ m}$) desde su nuevo equilibrio y la soltamos en reposo en $t = 0$.

1. *Equilibrio estático:* el muelle se estira $y_0 = \frac{mg}{k} = \frac{0{,}50 \cdot 9{,}8}{50} = 0{,}098\text{ m}$ ($9{,}8\text{ cm}$).
2. *Cinemática:* la pulsación es $\omega_0 = \sqrt{\frac{50}{0{,}50}} = 10\text{ rad/s}$. Así $T = \frac{2\pi}{10} \approx 0{,}628\text{ s}$ y $f \approx 1{,}59\text{ Hz}$. Al soltarla desde $y'(0) = +A$ con $v(0) = 0$, la fase inicial del coseno es $\varphi_0 = 0$:

$$
y'(t) = 0{,}040\cos(10t)\text{ m}, \qquad v_{\max} = 10 \cdot 0{,}040 = 0{,}40\text{ m/s}, \qquad a_{\max} = 10^2 \cdot 0{,}040 = 4{,}0\text{ m/s}^2
$$

3. *Energía y péndulo equivalente:* medida respecto a $y' = 0$, la energía mecánica vale $E = \frac{1}{2}kA^2 = \frac{1}{2}(50)(0{,}040)^2 = 0{,}040\text{ J}$. Un péndulo simple de igual periodo necesita $L = \frac{g}{\omega_0^2} = \frac{9{,}8}{100} = 0{,}098\text{ m}$, coincidiendo exactamente con el estiramiento estático $y_0$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes en MAS y péndulos
> - **Intercambiar $E_c$ y $E_p$ en la gráfica energética:** si $x(t) = A\cos(\omega_0 t)$, en $t = 0$ el cuerpo está quieto en $x = +A$ ($v = 0$). Por tanto, en $t = 0$ la energía potencial es máxima ($E_p = E$) y la cinética es nula ($E_c = 0$).
> - **Olvidar los radianes al aproximar $\sin\theta \approx \theta$:** la aproximación de pequeñas oscilaciones exige $\theta$ en **radianes**. A $10^\circ \approx 0{,}175\text{ rad}$, el error es del $0{,}5\,\%$. A $30^\circ$ supera el $4{,}7\,\%$ y el periodo real crece respecto a $2\pi\sqrt{L/g}$.
> - **Asumir que la tensión del péndulo vale $mg\cos\theta$:** falta sumar el término centrípeto $\frac{mv^2}{L}$. En el punto más bajo ($\theta = 0$), la tensión alcanza su máximo $mg(3 - 2\cos\theta_0) > mg$.
> - **Medir $U(x)$ desde el muelle sin estirar en vertical:** la forma limpia $\frac{1}{2}m\dot{y}'^2 + \frac{1}{2}ky'^2$ solo vale con $y'$ medido desde $y_0$. También exige fijar allí el cero gravitatorio.
> - **Confundir oscilatorio con armónico:** todo MAS es periódico y oscilatorio, pero un rebote elástico o un péndulo de ángulo grande oscilan sin seguir una sinusoide pura.

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** presenta el MAS desde el enfoque cinemático (seno/coseno y fasores) y dinámico ($\ddot{x} + \omega_0^2 x = 0$). Las diapositivas alternan $A\sin(\omega t + \phi)$ y $A\cos(\omega t + \theta)$ (con $\theta = \phi - \frac{\pi}{2}$); aquí adoptamos el coseno para alinear los fasores con circuitos. *Aviso editorial:* en algunas figuras de clase las etiquetas `Ec` y `Ep` aparecen intercambiadas para $x(t) = A\cos(\omega t)$; nuestra gráfica corrige esa correspondencia.
- **Introducción al Análisis de Circuitos (IACR):** la ecuación $\ddot{x} + \omega_0^2 x = 0$ es idéntica a la de un circuito ideal bobina-condensador ($LC$) sin resistencia, $\ddot{q} + \frac{1}{LC}q = 0$. La masa $m$ equivale a la inductancia $L$, y la inversa de la rigidez $1/k$ a la capacidad $C$. A su vez, la posición $x$ corresponde a la carga eléctrica $q$.
- **Señales y Sistemas (SSIT):** clasifica el MAS como una señal sinusoidal de energía infinita y potencia media finita ($P_x = \frac{A^2}{2}$). Su transformada de Fourier (descomposición en frecuencias) concentra toda la señal en dos picos estrechos (impulsos) en $\pm\omega_0$.

## Conceptos Relacionados

- [[leyes-de-newton-y-dinamica-de-la-particula]] — Aporta la segunda ley de Newton y la aceleración centrípeta usadas en el muelle y en la tensión radial del péndulo simple.
- [[trabajo-energia-y-fuerzas-conservativas]] — Sustenta la conservación de $E = E_c + E_p$ y la aproximación local de un mínimo de energía potencial mediante una parábola.
- [[dinamica-del-solido-rigido-y-rotacion]] — Proporciona el momento de inercia $I$, el teorema de Steiner y $\tau = I\alpha$ necesarios para modelar el péndulo físico compuesto.
- [[derivabilidad-recta-tangente-y-reglas]] — Fundamenta la obtención de velocidad $v(t)$ y aceleración $a(t)$ derivando la función sinusoidal de elongación.
- [[polinomio-de-taylor-e-infinitesimos]] — Justifica las dos aproximaciones clave: $\sin\theta \approx \theta$ en péndulos y $U(x_1+\delta) \approx U(x_1) + \frac{1}{2}U''(x_1)\delta^2$ en equilibrios estables.
- [[fasores-impedancia-y-admitancia]] — Reutiliza la flecha rotatoria proyectada sobre el eje real para sustituir derivadas sinusoidales por álgebra compleja.
- [[superposicion-de-oscilaciones-y-figuras-de-lissajous]] — Combina dos MAS simultáneos en la misma dirección (interferencia y batidos) o en direcciones perpendiculares (figuras de Lissajous).
- [[oscilaciones-amortiguadas-forzadas-y-resonancia]] — Añade rozamiento viscoso y fuerza periódica externa a $\ddot{x} + \omega_0^2 x = 0$ para estudiar el decaimiento y la resonancia.
- [[ecuacion-de-ondas-y-propagacion-en-medios]] — Acopla osciladores armónicos vecinos a lo largo de un medio elástico para propagar la vibración como onda viajera.
- [[energia-intensidad-sonido-y-efecto-doppler]] — Reutiliza la energía proporcional a $A^2\omega^2$ de cada elemento oscilante para definir densidad de energía e intensidad ondulatoria.
- [[map-fisica-fg2]] — Abre el bloque de oscilaciones de Física General 2 antes de avanzar hacia superposición, amortiguamiento y ondas mecánicas.

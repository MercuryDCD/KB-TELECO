---
area: fisica
subarea: mecanica-y-metrologia
secondary_areas:
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - sólido rígido
  - dinámica de rotación
  - momento de inercia
  - teorema de Steiner
  - teorema de ejes paralelos
  - momento de una fuerza
  - torque
  - par de fuerzas
  - conservación del momento angular
  - energía cinética rotacional
  - rodadura sin deslizamiento
prerequisites:
  - "[[sistemas-de-particulas-y-colisiones]]"
  - "[[leyes-de-newton-y-dinamica-de-la-particula]]"
  - "[[trabajo-energia-y-fuerzas-conservativas]]"
  - "[[cinematica-vectorial-y-movimientos-fundamentales]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
updated: 2026-12-25
---

# Dinámica del Sólido Rígido y Rotación

Esta nota especializa [[sistemas-de-particulas-y-colisiones]] (cuyos cuerpos se resumen en un centro de masas) al caso de un **sólido rígido** que no se deforma. Al rodar o girar, no basta una masa puntual porque distintos puntos tienen distinta velocidad. Con distancias fijas, la masa pasa a **momento de inercia** (resistencia al giro) y la fuerza a **torque** (eficacia para girar). Así cerramos la mecánica de Física General 1 y preparamos péndulos físicos (cuerpos extensos que oscilan) y máquinas eléctricas.

## Intuición e Invariante

Un **sólido rígido** mantiene fijas las distancias entre sus partículas, así que solo se traslada y gira sin deformarse. Su resistencia a cambiar de giro (**momento de inercia**) depende de la masa y de cuánto se aleja del eje. Al rodar sin deslizar, la energía disponible se reparte entre avanzar y girar.

Recuerda de [[sistemas-de-particulas-y-colisiones]] que las fuerzas internas se cancelan y el centro de masas sigue la fuerza externa neta. Además, el momento angular mide el giro total y solo varía ante un torque externo neto. De [[cinematica-vectorial-y-movimientos-fundamentales]], recuerda que la velocidad angular mide radianes por segundo y la aceleración angular su cambio. De [[trabajo-energia-y-fuerzas-conservativas]], recuerda que la energía cinética total suma el movimiento de cada parte.

Imagina dos ruedas de igual peso: un aro de bicicleta y un disco macizo. Cuesta mucho más hacer girar el aro porque su masa recorre círculos mayores. Si ambos bajan a la vez desde el reposo por una rampa, gana el disco. El aro gasta más energía en girar; el disco aprovecha más energía para avanzar.

El invariante central es la **analogía exacta entre traslación y rotación**, junto con la **conservación del momento angular**. Sin torques externos netos, el giro total no cambia. Por eso, cuando una patinadora recoge los brazos, reduce su inercia rotacional y acelera su giro al instante.

![[assets/dinamica-del-solido-rigido-y-rotacion-steiner-y-rodadura.svg]]

## Formalismo Canónico

Primero relacionamos el giro en eje fijo con el momento de inercia y el teorema de ejes paralelos. Después formulamos la ley dinámica rotacional, la energía y la conservación del momento angular. Cerramos combinando traslación y giro en la rodadura sin deslizamiento.

### 1. Momento de inercia y teorema de Steiner

Considera un sólido rígido que gira en torno a un **eje fijo** con velocidad angular $\omega$ (en $\text{rad/s}$). Cada partícula $i$ de masa $m_i$, a distancia perpendicular $r_i$ del eje, traza un círculo con rapidez $v_i = \omega r_i$. El **momento de inercia** $I$ (en $\text{kg}\cdot\text{m}^2$) pondera cada masa por $r_i^2$. En cuerpos continuos, troceamos el sólido en elementos $dm$ y sumamos con una integral ([[integral-de-riemann-y-aplicaciones]]):

$$
I = \sum_{i} m_i r_i^2, \qquad I = \int r^2\,dm
$$

Calcular $I$ desde cero para un eje descentrado es tedioso. El **teorema de Steiner (ejes paralelos)** evita repetir la integral. Si $I_{\text{CM}}$ es la inercia respecto a un eje por el centro de masas (CM), para otro eje paralelo a distancia $d$ vale:

$$
I = I_{\text{CM}} + M d^2
$$

Aquí $M$ es la masa total. Como $M d^2 \ge 0$, el eje por el CM tiene siempre el **menor momento de inercia** entre todos los ejes paralelos. Para cuerpos redondos de radio $R$, definimos el **factor geométrico adimensional** $\beta = I_{\text{CM}} / (MR^2)$. Mide qué proporción de la masa se sitúa lejos del eje:

| Cuerpo homogéneo (masa $M$) | Eje de rotación | Momento de inercia $I$ | Factor $\beta$ |
| :--- | :--- | :--- | :--- |
| Varilla delgada (longitud $L$) | Perpendicular por el centro | $\frac{1}{12} M L^2$ | — |
| Varilla delgada (longitud $L$) | Perpendicular por un extremo ($d = L/2$) | $\frac{1}{3} M L^2$ | — |
| Aro o cilindro hueco fino (radio $R$) | Eje de simetría | $M R^2$ | $1$ |
| Disco o cilindro macizo (radio $R$) | Eje de simetría | $\frac{1}{2} M R^2$ | $\frac{1}{2}$ |
| Cascarón esférico fino (radio $R$) | Diámetro | $\frac{2}{3} M R^2$ | $\frac{2}{3}$ |
| Esfera maciza (radio $R$) | Diámetro | $\frac{2}{5} M R^2$ | $\frac{2}{5}$ |

### 2. Momento de una fuerza y segunda ley rotacional

La eficacia de una fuerza $\vec{F}$ para hacer girar un cuerpo respecto a $O$ es su **torque** $\vec{\tau} = \vec{r} \times \vec{F}$ (en $\text{N}\cdot\text{m}$). Aquí $\times$ es el producto vectorial y $\vec{r}$ va desde $O$ hasta el punto donde actúa $\vec{F}$. Su módulo vale $\tau = r F \sin\varphi = r_\perp F$, siendo $\varphi$ el ángulo entre $\vec{r}$ y $\vec{F}$. El **brazo de palanca** $r_\perp = r\sin\varphi$ es la distancia perpendicular desde $O$ hasta la recta de la fuerza (línea de acción).

Supón un sólido simétrico que gira sobre un eje fijo con aceleración angular $\alpha = \frac{d\omega}{dt}$ (en $\text{rad/s}^2$). La simetría alinea el momento angular total con el eje, y su módulo resulta $L = \sum_i r_i m_i v_i = (\sum_i m_i r_i^2)\omega = I\omega$. Como $I$ no cambia en un sólido rígido con eje fijo, derivar la ley $\frac{dL}{dt} = \tau_{\text{ext}}$ de [[sistemas-de-particulas-y-colisiones]] produce la **segunda ley rotacional**:

$$
\tau_{\text{ext}} = \sum_i \tau_i^{\text{ext}} = I \alpha, \qquad L = I \omega
$$

> [!important] Conservación del momento angular en rotación
> Si el torque externo neto respecto al eje es nulo ($\tau_{\text{ext}} = 0$), el momento angular se conserva: $I_1 \omega_1 = I_2 \omega_2$. Si un sistema deformable reduce $I$ ($I_2 < I_1$), su giro se acelera ($\omega_2 > \omega_1$). En ese caso su energía de rotación aumenta porque el trabajo interno aporta energía.

### 3. Trabajo y energía cinética rotacional

Sumamos la energía cinética de cada partícula: $\sum_i \frac{1}{2} m_i v_i^2 = \sum_i \frac{1}{2} m_i r_i^2 \omega^2$. Sacando $\omega^2$ factor común obtenemos la **energía cinética de rotación** $K_{\text{rot}}$ (en julios). El trabajo de un torque al girar desde el ángulo $\theta_1$ hasta $\theta_2$ (en $\text{rad}$) y la potencia siguen la forma lineal:

$$
K_{\text{rot}} = \frac{1}{2} I \omega^2, \qquad W = \int_{\theta_1}^{\theta_2} \tau\,d\theta = \Delta K_{\text{rot}}, \qquad P = \tau \omega
$$

La tabla compara traslación rectilínea y rotación en eje fijo:

| Magnitud | Traslación rectilínea | Rotación en eje fijo |
| :--- | :--- | :--- |
| Posición / desplazamiento | $x$ ($\text{m}$) | $\theta$ ($\text{rad}$) |
| Velocidad / aceleración | $v = dx/dt$, $a = dv/dt$ | $\omega = d\theta/dt$, $\alpha = d\omega/dt$ |
| Inercia | Masa $m$ ($\text{kg}$) | Momento de inercia $I$ ($\text{kg}\cdot\text{m}^2$) |
| Causa dinámica | Fuerza neta $F = ma$ | Torque neto $\tau = I\alpha$ |
| Momento | $p = mv$ | $L = I\omega$ |
| Energía cinética | $K = \frac{1}{2} m v^2$ | $K_{\text{rot}} = \frac{1}{2} I \omega^2$ |
| Potencia | $P = F v$ | $P = \tau \omega$ |

### 4. Movimiento plano general y rodadura sin deslizamiento

Si un sólido rígido se traslada y gira a la vez, el teorema de König de [[sistemas-de-particulas-y-colisiones]] separa su energía cinética. Suma la traslación del CM más la rotación respecto al CM:

$$
K = K_{\text{tras}} + K_{\text{rot}} = \frac{1}{2} M v_{\text{CM}}^2 + \frac{1}{2} I_{\text{CM}} \omega^2
$$

Una rueda de radio $R$ **rueda sin deslizar** cuando su punto inferior de contacto $P$ tiene velocidad instantánea nula ($v_P = 0$). La traslación aporta $+v_{\text{CM}}$ y el giro hace retroceder la base en $-\omega R$. Al anularse ambas, surge la **condición cinemática de rodadura**:

$$
v_{\text{CM}} = \omega R, \qquad a_{\text{CM}} = \alpha R
$$

En la cima de la rueda ambos aportes se suman y la rapidez vale $2 v_{\text{CM}}$. Al no haber deslizamiento, actúa el **rozamiento estático** $f_s \le \mu_s N$. Aquí $\mu_s$ es el coeficiente estático y $N$ la fuerza normal perpendicular al suelo. Como $P$ no se desplaza, el trabajo de ese rozamiento es nulo ($W_{f_s} = 0$) y la energía mecánica se conserva.

Ahora baja desde el reposo un cuerpo redondo ($I_{\text{CM}} = \beta M R^2$) por una rampa de altura $h$ e inclinación $\theta$ (distinta del ángulo girado de §3). Llamando $g$ a la gravedad, la energía da $Mgh = \frac{1}{2}Mv_{\text{CM}}^2(1 + \beta)$. Combinando $\sum F = Mg\sin\theta - f_s = Ma_{\text{CM}}$ y $\tau_{\text{CM}} = f_s R = I_{\text{CM}}\alpha$ con $f_s \le \mu_s Mg\cos\theta$, resulta:

$$
a_{\text{CM}} = \frac{g\sin\theta}{1 + \beta}, \qquad v_{\text{CM}} = \sqrt{\frac{2gh}{1 + \beta}}, \qquad \mu_s \ge \frac{\beta}{1 + \beta}\tan\theta
$$

Cuanto menor es $\beta$, menos energía se gasta en girar y más rápido desciende el cuerpo.

**Ejemplo resuelto (cilindro macizo rodando por una rampa):** un cilindro macizo homogéneo ($M = 2{,}0\text{ kg}$, $R = 0{,}10\text{ m}$, $\beta = 1/2$) parte del reposo. Baja desde una altura $h = 1{,}5\text{ m}$ por una rampa de inclinación $\theta = 30^\circ$ ($g = 9{,}8\text{ m/s}^2$).

1. *Aceleración y rozamiento mínimo:* con $\beta = 0{,}5$, la aceleración del CM vale:

$$
a_{\text{CM}} = \frac{9{,}8 \sin 30^\circ}{1 + 0{,}5} = \frac{4{,}90}{1{,}5} \approx 3{,}27\text{ m/s}^2
$$

Ni el peso ni la normal generan torque respecto al CM porque sus líneas de acción pasan por él. Solo el rozamiento hace girar el cilindro: $f_s R = I_{\text{CM}}\alpha$. Sustituyendo $\alpha = a_{\text{CM}}/R$ resulta $f_s = \beta M a_{\text{CM}} = 0{,}5 \cdot 2{,}0 \cdot 3{,}27 \approx 3{,}27\text{ N}$. Como la normal vale $N = Mg\cos 30^\circ \approx 16{,}97\text{ N}$, evitar que patine exige $\mu_s \ge \frac{1}{3}\tan 30^\circ \approx 0{,}193$.

2. *Rapidez al llegar abajo y reparto energético:* la energía inicial vale $E_0 = Mgh = 2{,}0 \cdot 9{,}8 \cdot 1{,}5 = 29{,}40\text{ J}$. Sustituyendo $\omega = v_{\text{CM}}/R$ e $I_{\text{CM}} = \beta M R^2$ en $K$, obtenemos $\frac{1}{2}Mv_{\text{CM}}^2 + \frac{1}{2}\beta M v_{\text{CM}}^2 = \frac{1}{2}Mv_{\text{CM}}^2(1 + \beta) = E_0$:

$$
v_{\text{CM}} = \sqrt{\frac{2 \cdot 9{,}8 \cdot 1{,}5}{1{,}5}} = \sqrt{19{,}6} \approx 4{,}43\text{ m/s}
$$

Así $v_{\text{CM}}^2 = 19{,}6\text{ m}^2/\text{s}^2$, dando $K_{\text{tras}} = \frac{1}{2}(2{,}0)(19{,}6) = 19{,}60\text{ J}$ ($2/3$ del total). La energía rotacional es $K_{\text{rot}} = E_0 - K_{\text{tras}} = 9{,}80\text{ J}$ ($1/3$ del total). Ni $M$ ni $R$ afectan al resultado. Una esfera maciza ($\beta = 2/5$) bajaría a $4{,}58\text{ m/s}$ y un aro ($\beta = 1$) a $3{,}83\text{ m/s}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en sólido rígido y rotación
> - **Aplicar Steiner entre dos ejes cualesquiera sin pasar por el CM:** la fórmula $I_2 = I_1 + M d^2$ falla si el eje $1$ no cruza el CM. Pasa primero al CM ($I_{\text{CM}} = I_1 - M d_1^2$) y luego al eje $2$ ($I_2 = I_{\text{CM}} + M d_2^2$).
> - **Fijar $f_s = \mu_s N$ al rodar sin deslizar:** el rozamiento estático solo toma el valor exacto $f_s = \beta M a_{\text{CM}}$ para acoplar $a_{\text{CM}} = \alpha R$. Su límite $\mu_s N$ solo se alcanza justo antes de patinar.
> - **Olvidar $K_{\text{rot}}$ en balances de rodadura:** escribir $Mgh = \frac{1}{2}Mv_{\text{CM}}^2$ sobrestima la rapidez final porque ignora la energía gastada en girar.
> - **Mezclar unidades angulares con grados:** las leyes $v = \omega R$, $W = \tau \theta$ y $L = I\omega$ exigen radianes ($\text{rad}$), $\text{rad/s}$ y $\text{rad/s}^2$.
> - **Aplicar $\vec{\tau} = I\vec{\alpha}$ fuera de ejes de simetría:** en 3D general, $\vec{L}$ y $\vec{\omega}$ pueden no ser paralelos. Entonces la inercia deja de ser un escalar y pasa a ser una matriz $3\times 3$ (*tensor de inercia*).

Un **péndulo físico** (sólido rígido colgado a distancia $d$ de su CM) oscila suavemente con periodo $T = 2\pi\sqrt{\frac{I}{Mgd}}$. Aquí $I = I_{\text{CM}} + Md^2$ se mide respecto al eje de suspensión. Generaliza el péndulo simple (masa puntual en hilo ideal) de [[leyes-de-newton-y-dinamica-de-la-particula]].

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** aplica el péndulo físico en las prácticas de laboratorio. En magnetismo reutiliza el torque $\vec{\tau} = \vec{m}\times\vec{B}$ sobre una espira con corriente dentro de un campo magnético $\vec{B}$, donde $\vec{m}$ es el momento dipolar magnético.
- **Análisis de Circuitos y Sistemas:** el momento de inercia $I$ equivale a la inductancia eléctrica $L_{\text{ind}}$ en [[elementos-con-memoria-y-condiciones-iniciales]]. Así, la energía rotacional $\frac{1}{2}I\omega^2$ refleja la energía magnética $\frac{1}{2}L_{\text{ind}} i^2$ (siendo $i$ la corriente).
- **Álgebra Lineal y Espectral:** en 3D, un sólido irregular tiene ejes principales donde $\vec{L}$ y $\vec{\omega}$ son paralelos. Son los **autovectores** (direcciones que solo se escalan) del tensor de inercia ([[autovalores-autovectores-y-diagonalizacion]]).

## Conceptos Relacionados

- [[sistemas-de-particulas-y-colisiones]] — Aporta el teorema de König y $\frac{d\vec{L}}{dt} = \vec{\tau}_{\text{ext}}$, que aquí se especializan con distancias internas fijas.
- [[leyes-de-newton-y-dinamica-de-la-particula]] — Sustenta la analogía entre traslación ($\sum F = ma$) y rotación ($\sum \tau = I\alpha$), y extiende el péndulo simple al físico.
- [[trabajo-energia-y-fuerzas-conservativas]] — Permite formular la conservación de energía mecánica añadiendo $\frac{1}{2}I\omega^2$ cuando el rozamiento estático no trabaja.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Proporciona las magnitudes angulares ($\theta, \omega, \alpha$), el producto vectorial y el vínculo $v = |\omega| R$ entre borde y giro.
- [[integral-de-riemann-y-aplicaciones]] — Formaliza el cálculo continuo del momento de inercia $I = \int r^2\,dm$ y del trabajo rotacional $\int \tau\,d\theta$.
- [[autovalores-autovectores-y-diagonalizacion]] — Halla los ejes principales 3D donde la matriz de inercia se diagonaliza y $\vec{L}$ apunta igual que $\vec{\omega}$.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Comparte la energía cuadrática ($\frac{1}{2}I\omega^2$ frente a $\frac{1}{2}L_{\text{ind}} i^2$, inductancia y corriente) como resistencia inercial al cambio.
- [[campo-magnetico-y-fuerza-de-lorentz]] — Reutiliza el par de fuerzas (torque) para describir el giro de una espira con corriente mediante $\vec{\tau} = \vec{m}\times\vec{B}$.
- [[movimiento-armonico-simple-y-pendulos]] — Aplica el momento de inercia, el teorema de Steiner y $\tau = I\alpha$ para deducir el periodo del péndulo físico compuesto.
- [[map-fisica-fg1]] — Cierra el bloque de mecánica clásica de Física General 1 integrando traslación, colisiones y rotación de cuerpos extensos.

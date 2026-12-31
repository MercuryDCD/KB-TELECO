---
area: fisica
subarea: electrostatica-y-corriente
secondary_areas:
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - ley de Gauss
  - flujo eléctrico
  - ángulo sólido
  - estereorradián
  - superficie gaussiana
  - forma diferencial de Gauss
  - divergencia del campo eléctrico
prerequisites:
  - "[[carga-ley-de-coulomb-y-campo-electrico]]"
  - "[[potencial-electrico-y-campo-conservativo]]"
  - "[[producto-interno-norma-y-cauchy-schwarz]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
updated: 2026-12-30
---

# Ley de Gauss y Flujo Eléctrico

Esta nota cierra la electrostática en el vacío relacionando cargas y campos de una segunda forma. Integrar directamente la ley de [[carga-ley-de-coulomb-y-campo-electrico]] resulta largo incluso en esferas o cilindros. Usando el producto escalar (proyección de una flecha sobre otra) de [[producto-interno-norma-y-cauchy-schwarz]], la **ley de Gauss** cuenta cuántas líneas atraviesan una envoltura cerrada. En geometrías simétricas despeja el campo en tres líneas y facilita obtener el potencial de [[potencial-electrico-y-campo-conservativo]].

## Intuición e Invariante

La ley de Gauss afirma que las líneas netas que salen de una superficie cerrada solo dependen de la carga interior. Las cargas exteriores mandan líneas que entran y salen, con saldo neto cero.

Recuerda de [[carga-ley-de-coulomb-y-campo-electrico]] que las líneas nacen en cargas positivas y mueren en negativas. Su densidad refleja la fuerza del campo. Recuerda de [[producto-interno-norma-y-cauchy-schwarz]] que el producto escalar mide cuánto se alinean dos flechas y vale cero si son perpendiculares.

Imagina una bombilla encendida dentro de una pantalla cerrada de cualquier forma. Sea esférica, cúbica o arrugada, toda su luz cruza la pantalla hacia fuera. Si pones otra bombilla *fuera*, sus rayos entran por una cara y salen por la opuesta sin cambiar el saldo neto.

El invariante central es una **compensación geométrica exacta**. La intensidad del campo cae con el cuadrado de la distancia, pero el área de una esfera crece con ese mismo cuadrado. Al multiplicarlos se cancelan. Así, el saldo de líneas no cambia aunque deformes o agrandes la envoltura.

## Formalismo Canónico

Definimos el flujo eléctrico y el ángulo sólido tridimensional. De ellos deducimos la ley de Gauss integral y diferencial, y resumimos las seis distribuciones simétricas clásicas.

### 1. Flujo eléctrico y ángulo sólido

Para una superficie plana de área $A$ en un campo uniforme $\vec{E}$, el **flujo eléctrico** $\Phi_E$ mide cuántas líneas la cruzan perpendicularmente. Definimos el vector área $\vec{A} = A\,\hat{n}$, siendo $\hat{n}$ el vector unitario perpendicular a la superficie. Entonces $\Phi_E = \vec{E}\cdot\vec{A} = E A\cos\theta$, donde $\theta$ es el ángulo entre $\vec{E}$ y $\hat{n}$.

Si la superficie es curva o $\vec{E}$ varía, la dividimos en parches minúsculos $d\vec{S} = dS\,\hat{n}$ y sumamos con una integral de superficie:

$$
\Phi_E = \iint_S \vec{E}\cdot d\vec{S}
$$

En el Sistema Internacional (SI), la fuerza va en newtons ($\text{N}$) y la carga en culombios ($\text{C}$). Por ello, $\Phi_E$ se mide en $\text{N}\cdot\text{m}^2/\text{C}$. En una **superficie cerrada**, $\hat{n}$ apunta hacia el **exterior**. El flujo saliente es positivo ($\theta < 90^\circ$), el entrante negativo ($\theta > 90^\circ$) y el tangente nulo ($\theta = 90^\circ$).

Para evaluar ese flujo en cualquier forma cerrada usamos el **ángulo sólido** $\Omega$, la versión tridimensional del ángulo en radianes. Desde un punto $O$, un parche $d\vec{S}$ a distancia $r$ (unitario radial $\hat{u}_r$ desde $O$) subtiende el ángulo sólido:

$$
d\Omega = \frac{\hat{u}_r\cdot d\vec{S}}{r^2} = \frac{dS\cos\theta}{r^2} \qquad \text{(unidades SI: estereorradianes, sr)}
$$

En una esfera de radio $r$, el área total es $4\pi r^2$; al dividir por $r^2$ sale $4\pi\text{ sr}$. Esta propiedad no cambia al deformar la envoltura: en toda superficie cerrada vale $\Omega = 4\pi\text{ sr}$ si $O$ está **dentro**, y $\Omega = 0$ si está **fuera**.

### 2. Ley de Gauss integral y diferencial

Sea una carga puntual $Q$ en el origen $O$ rodeada por una superficie cerrada arbitraria $S$. El símbolo $\oint_S$ indica integrar sobre toda la superficie cerrada. Sustituyendo $\vec{E} = \frac{Q}{4\pi\varepsilon_0 r^2}\,\hat{u}_r$ (con $\varepsilon_0 \approx 8{,}854 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$, la permitividad del vacío) aparece $d\Omega$:

$$
\Phi_E = \oint_S \vec{E}\cdot d\vec{S} = \frac{Q}{4\pi\varepsilon_0}\oint_S d\Omega = \begin{cases} \frac{Q}{\varepsilon_0} & \text{si } Q \text{ está dentro} \\ 0 & \text{si } Q \text{ está fuera} \end{cases}
$$

Por el **principio de superposición** sumamos los efectos de cada carga. Así incluimos varias cargas o una densidad volumétrica $\rho$ (en $\text{C/m}^3$) dentro de $V$:

> [!important] Ley de Gauss en forma integral
> El flujo eléctrico neto por toda superficie cerrada $S$ (**superficie gaussiana**) iguala la carga encerrada $Q_{\text{enc}}$ dividida por $\varepsilon_0$ (permitividad del vacío).

$$
\oint_S \vec{E}\cdot d\vec{S} = \frac{Q_{\text{enc}}}{\varepsilon_0} = \frac{1}{\varepsilon_0}\iiint_V \rho\,dV
$$

El **teorema de la divergencia** convierte ese flujo cerrado en una integral volumétrica: $\oint_S \vec{E}\cdot d\vec{S} = \iiint_V (\nabla\cdot\vec{E})\,dV$. Al encoger el volumen $V$ hasta un punto obtenemos la **forma diferencial** (una de las ecuaciones de Maxwell):

$$
\nabla\cdot\vec{E} = \frac{\partial E_x}{\partial x} + \frac{\partial E_y}{\partial y} + \frac{\partial E_z}{\partial z} = \frac{\rho}{\varepsilon_0}
$$

La divergencia $\nabla\cdot\vec{E}$ indica si el punto actúa como manantial ($\rho > 0$) o sumidero ($\rho < 0$) de líneas de campo.

```mermaid
flowchart LR
    A["1. Identificar simetría (esfera, cilindro o plano)"] --> B["2. Elegir superficie gaussiana con E constante"]
    B --> C["3. Evaluar flujo neto Φ_E = E · A_útil"]
    C --> D["4. Igualar a Q_enc / ε₀ y despejar E(r)"]
```

![[assets/ley-de-gauss-y-flujo-electrico-perfiles-radiales.svg]]

### 3. Aplicaciones con alta simetría

Gauss permite despejar $\vec{E}$ fácilmente solo cuando la simetría vuelve constante a $E$ en los tramos donde $\vec{E} \parallel d\vec{S}$. En los demás tramos debe cumplirse $\vec{E} \perp d\vec{S}$ para que el flujo sea nulo.

Aquí $\lambda$ es la densidad lineal ($\text{C/m}$), $\sigma$ la superficial ($\text{C/m}^2$) y $\rho$ la volumétrica ($\text{C/m}^3$). La letra $r$ mide el radio y $h$ la altura del cilindro. Por su parte, $z$ mide la distancia al plano y $V$ el potencial (con referencia finita $r_0$):

| Geometría infinita o esférica | Superficie gaussiana | Campo eléctrico $E$ | Potencial $V$ |
| :--- | :--- | :--- | :--- |
| **Hilo infinito** ($\lambda$) | Cilindro coaxial ($r, h$) | $\frac{\lambda}{2\pi\varepsilon_0 r}$ | $\frac{\lambda}{2\pi\varepsilon_0}\ln\left(\frac{r_0}{r}\right) + V(r_0)$ |
| **Corteza esférica** ($R, Q$) | Esfera concéntrica ($r$) | $0$ ($r<R$); $\frac{Q}{4\pi\varepsilon_0 r^2}$ ($r>R$) | $\frac{Q}{4\pi\varepsilon_0 R}$ ($r\le R$); $\frac{Q}{4\pi\varepsilon_0 r}$ ($r>R$) |
| **Esfera maciza** ($R, \rho$, $Q=\frac{4}{3}\pi R^3\rho$) | Esfera concéntrica ($r$) | $\frac{\rho r}{3\varepsilon_0}$ ($r\le R$); $\frac{Q}{4\pi\varepsilon_0 r^2}$ ($r\ge R$) | $\frac{\rho}{6\varepsilon_0}(3R^2-r^2)$ ($r\le R$); $\frac{Q}{4\pi\varepsilon_0 r}$ ($r\ge R$) |
| **Corteza cilíndrica** ($R, \sigma$) | Cilindro coaxial ($r, h$) | $0$ ($r<R$); $\frac{\sigma R}{\varepsilon_0 r}$ ($r>R$) | constante ($r\le R$); $\frac{\sigma R}{\varepsilon_0}\ln\left(\frac{r_0}{r}\right)+V(r_0)$ |
| **Cilindro macizo** ($R, \rho$) | Cilindro coaxial ($r, h$) | $\frac{\rho r}{2\varepsilon_0}$ ($r\le R$); $\frac{\rho R^2}{2\varepsilon_0 r}$ ($r\ge R$) | Integrando $-E_r$ con $r_0$ finito |
| **Plano infinito** ($\sigma$) | Cilindro o caja (dos tapas $A$) | $\frac{\sigma}{2\varepsilon_0}$ (sale si $\sigma>0$) | $V(0) - \frac{\sigma}{2\varepsilon_0}|z|$ |

En la **corteza esférica**, fuera ($r > R$) el campo equivale a una carga puntual $Q$ en el centro. Dentro ($r < R$) se anula, así que el potencial interior queda constante e igual a $V(R)$.

En la **esfera maciza**, el campo crece linealmente hasta $r = R$ (donde vale $E_R = \frac{Q}{4\pi\varepsilon_0 R^2}$) y luego cae como $1/r^2$. El potencial en el centro vale $V(0) = \frac{3}{2}V(R)$.

**Ejemplo resuelto (esfera maciza aislante):** una esfera no conductora de radio $R = 0{,}10\text{ m}$ tiene densidad uniforme $\rho = 2{,}0\,\mu\text{C/m}^3$ ($\mu = 10^{-6}$). Calculamos $E$ en $r_1 = 0{,}05\text{ m}$ y en $r_2 = 0{,}20\text{ m}$ (usando $\varepsilon_0 \approx 8{,}854 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$ y $k = \frac{1}{4\pi\varepsilon_0} \approx 8{,}988 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$).

1. *Interior ($r_1 = 0{,}05\text{ m} < R$):* la esfera gaussiana encierra $Q_{\text{enc}} = \rho\frac{4}{3}\pi r_1^3$ y tiene flujo $E(r_1)\cdot 4\pi r_1^2$. Despejando:

$$
E(r_1) = \frac{\rho r_1}{3\varepsilon_0} = \frac{2{,}0 \times 10^{-6} \cdot 0{,}05}{3 \cdot 8{,}854 \times 10^{-12}} \approx 3{,}76 \times 10^3\text{ N/C}
$$

2. *Carga total:* $Q = \rho\frac{4}{3}\pi R^3 = 2{,}0 \times 10^{-6} \cdot \frac{4}{3}\pi(0{,}10)^3 \approx 8{,}38 \times 10^{-9}\text{ C} = 8{,}38\text{ nC}$ ($\text{n} = 10^{-9}$).

3. *Exterior ($r_2 = 0{,}20\text{ m} > R$):* toda la carga queda dentro de la superficie gaussiana:

$$
E(r_2) = k\frac{Q}{r_2^2} = \frac{8{,}988 \times 10^9 \cdot 8{,}378 \times 10^{-9}}{(0{,}20)^2} \approx 1{,}88 \times 10^3\text{ N/C}
$$

Comprobación rápida: en la superficie ($r = R$), $E_R = 2 E(r_1) \approx 7{,}53 \times 10^3\text{ N/C}$. Al duplicar la distancia a $2R$, el campo exterior cae cuatro veces hasta $1{,}88 \times 10^3\text{ N/C}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos al aplicar la ley de Gauss
> - **Confundir "siempre cierta" con "siempre útil":** Gauss vale también en un hilo finito, una espira (aro fino) o un disco. Sin simetría suficiente, $E$ varía sobre la superficie y no sale de la integral; entonces se vuelve a Coulomb.
> - **Creer que flujo nulo implica $\vec{E} = \vec{0}$:** sin carga interior el saldo es cero, pero $\vec{E}$ puede atravesar la caja entrando y saliendo por lados opuestos.
> - **Olvidar cargas exteriores al evaluar $\vec{E}$:** el *flujo* neto solo mira $Q_{\text{enc}}$, pero el vector $\vec{E}$ local depende de **todas** las cargas.
> - **Usar $Q$ total dentro de un cuerpo macizo:** para $r < R$, la carga encerrada crece como $(r/R)^3$ en la esfera y $(r/R)^2$ en el cilindro.
> - **Olvidar las dos tapas en un plano aislante:** el flujo sale por ambos lados ($2EA = \sigma A/\varepsilon_0$), dando $E = \frac{\sigma}{2\varepsilon_0}$. El valor $\frac{\sigma}{\varepsilon_0}$ solo vale sobre la cara externa de un conductor, donde las cargas internas se reordenan hasta anular el campo dentro.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** demuestra Gauss mediante el ángulo sólido y resuelve las seis geometrías canónicas antes de conductores y capacidad. En problemas de planos reales muy grandes, el campo $\frac{\sigma}{2\varepsilon_0}$ sirve cerca del centro.
- **Magnetostática:** como no existen cargas magnéticas aisladas (monopolos), la ley de Gauss magnética siempre da cero: $\oint_S \vec{B}\cdot d\vec{S} = 0$. Sus líneas de campo siempre se cierran sobre sí mismas.
- **Análisis Vectorial y Telecomunicación:** $\nabla\cdot\vec{E} = \rho/\varepsilon_0$ es la primera **ecuación de Maxwell**. En medios materiales se escribe $\nabla\cdot\vec{D} = \rho_{\text{libre}}$ (con desplazamiento eléctrico $\vec{D}$ y densidad de carga libre $\rho_{\text{libre}}$), base de guías de ondas y antenas.

## Conceptos Relacionados

- [[carga-ley-de-coulomb-y-campo-electrico]] — Aporta la ley de inversa del cuadrado ($1/r^2$) que cancela $r^2$ al integrar el ángulo sólido y demostrar la ley de Gauss.
- [[potencial-electrico-y-campo-conservativo]] — Se combina con $\vec{E}(r)$ obtenido por Gauss para hallar $V(r)$ integrando en una sola variable radial.
- [[producto-interno-norma-y-cauchy-schwarz]] — Formaliza la proyección $\vec{E}\cdot d\vec{S}$ en el flujo eléctrico y anula las caras tangentes al campo.
- [[integral-de-riemann-y-aplicaciones]] — Extiende la suma finita de flujos parciales a integrales sobre superficies curvas y volúmenes continuos de carga.
- [[conductores-en-equilibrio-y-capacidad]] — Aplica la ley de Gauss dentro y fuera de metales para probar la carga superficial, el apantallamiento y la capacidad de condensadores.
- [[campo-magnetico-y-fuerza-de-lorentz]] — Aplica el flujo cerrado al campo magnético, dando siempre cero ($\oint_S \vec{B}\cdot d\vec{S} = 0$) porque no existen monopolos magnéticos.
- [[ley-de-biot-savart-y-ley-de-ampere]] — Traslada la misma estrategia de simetría al magnetismo mediante la ley de Ampère y la circulación en lazos cerrados.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Reutiliza la noción de flujo superficial para definir el flujo magnético $\Phi_B$ y contrastarlo con la ley de Gauss magnética ($\oiint_S \vec{B}\cdot d\vec{S} = 0$).
- [[map-fisica-fg1]] — Completa el estudio de la electrostática en el vacío dentro de Física General 1, preparando conductores, capacidad y corriente.

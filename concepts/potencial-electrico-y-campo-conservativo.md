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
  - potencial eléctrico
  - energía potencial electrostática
  - diferencia de potencial
  - voltio
  - electrón-voltio
  - gradiente de potencial
  - superficies equipotenciales
prerequisites:
  - "[[carga-ley-de-coulomb-y-campo-electrico]]"
  - "[[trabajo-energia-y-fuerzas-conservativas]]"
  - "[[teorema-fundamental-y-tecnicas-de-integracion]]"
updated: 2026-12-30
---

# Potencial Eléctrico y Campo Conservativo

Esta nota traslada las ideas energéticas de [[trabajo-energia-y-fuerzas-conservativas]] al campo eléctrico de [[carga-ley-de-coulomb-y-campo-electrico]]. Sumar flechas en tres dimensiones resulta pesado. En cambio, el **potencial eléctrico** asigna a cada punto un escalar (un número simple sin dirección). Como la fuerza electrostática es conservativa, sumamos números y recuperamos el campo derivando ([[teorema-fundamental-y-tecnicas-de-integracion]]).

## Intuición e Invariante

El potencial eléctrico mide la energía potencial electrostática por unidad de carga positiva en cada punto. Permite sustituir sumas de flechas por sumas de números simples y señala hacia dónde empuja el campo.

Recuerda de [[carga-ley-de-coulomb-y-campo-electrico]] que el campo eléctrico es la fuerza por unidad de carga positiva. Recuerda de [[trabajo-energia-y-fuerzas-conservativas]] que el trabajo es la energía transferida al empujar por un camino. En una fuerza conservativa solo importan el inicio y el final, lo que define una energía potencial. De [[teorema-fundamental-y-tecnicas-de-integracion]], recuerda que derivar deshace el efecto de integrar.

Piensa en un mapa de montañas con curvas de nivel de igual altura. Si sueltas una canica, rueda cuesta abajo cruzando las curvas en ángulo recto. En electrostática, esas curvas son **superficies equipotenciales** y la pendiente descendente es el campo eléctrico.

El invariante central es el **carácter conservativo del campo electrostático**. Llevar una carga por un camino cerrado de vuelta al origen da trabajo neto nulo. Además, el valor absoluto del potencial es arbitrario: solo importan las **diferencias de potencial** entre dos puntos.

![[assets/potencial-electrico-y-campo-conservativo-equipotenciales.svg]]

## Formalismo Canónico

Conectamos primero el trabajo eléctrico con la energía potencial y definimos el potencial con sus unidades. Luego recuperamos el campo derivando el potencial, analizamos las superficies equipotenciales y calculamos distribuciones continuas clásicas.

### 1. Energía potencial, potencial eléctrico y unidades

El campo electrostático $\vec{E}$ es **conservativo**. El trabajo de la fuerza $\vec{F} = q_0\vec{E}$ sobre una carga de prueba positiva $q_0$ entre $1$ y $2$ no depende del camino. En todo bucle cerrado (indicado por el círculo en $\oint$, con producto escalar $\cdot$) se anula:

$$
\oint \vec{E}\cdot d\vec{l} = 0
$$

Aquí $d\vec{l}$ es un desplazamiento diminuto tangente a la ruta. El cambio de **energía potencial electrostática** $U$ es el negativo del trabajo $W_{1\to 2}$ hecho por el campo al ir de $1$ a $2$: $\Delta U = U_2 - U_1 = -W_{1\to 2}$.

Dividiendo entre la carga de prueba $q_0$ obtenemos el **potencial eléctrico** $V$:

> [!important] Diferencia de potencial eléctrico
> Entre los puntos $2$ y $1$ mide el trabajo del campo por unidad de carga, con signo opuesto, al ir de $1$ a $2$.

$$
V_2 - V_1 = \frac{U_2 - U_1}{q_0} = -\int_1^2 \vec{E}\cdot d\vec{l}
$$

Si el campo empuja una carga positiva de $1$ a $2$ ($W_{1\to 2} > 0$), la carga baja de potencial ($V_2 < V_1$).

En el Sistema Internacional (SI), la energía se mide en **julios** ($\text{J}$), la carga en **culombios** ($\text{C}$) y la fuerza en **newtons** ($\text{N}$). La unidad de potencial es el **voltio** ($1\text{ V} = 1\text{ J/C}$). Como $dV = -\vec{E}\cdot d\vec{l}$, las unidades $\text{N/C}$ y $\text{V/m}$ coinciden.

En física atómica y electrónica se usa el **electrón-voltio** ($\text{eV}$), que mide **energía**. Es la energía que cambia una carga elemental $e$ (la del protón o electrón) al cruzar $1\text{ V}$:

$$
1\text{ eV} = e \cdot 1\text{ V} \approx 1{,}602 \times 10^{-19}\text{ J}
$$

### 2. Relación diferencial: gradiente y superficies equipotenciales

Al invertir la integral en tres dimensiones recuperamos $\vec{E}$ derivando $V$. El **gradiente** $\nabla V$ (operador nabla) agrupa las derivadas parciales: derivar respecto a un eje dejando fijos los demás. En la posición $\vec{r}$:

$$
\vec{E}(\vec{r}) = -\nabla V = -\left(\frac{\partial V}{\partial x}\,\hat{i} + \frac{\partial V}{\partial y}\,\hat{j} + \frac{\partial V}{\partial z}\,\hat{k}\right)
$$

Aquí $\hat{i}, \hat{j}, \hat{k}$ son los vectores unitarios de los ejes $x, y, z$. En un **campo uniforme** ($\vec{E} = E\,\hat{i}$ constante), integrar entre $x_1$ y $x_2$ da $V(x_2) - V(x_1) = -E(x_2 - x_1)$. Así, su módulo vale $E = \frac{|\Delta V|}{d}$, siendo $d$ la distancia a lo largo del campo.

Una **superficie equipotencial** agrupa puntos donde $V(\vec{r})$ es constante. Desplazarse sobre ella implica $dV = -\vec{E}\cdot d\vec{l} = 0$, con tres consecuencias geométricas:
- Las líneas de campo son **perpendiculares** a las superficies equipotenciales.
- El vector $\vec{E}$ apunta hacia **potenciales decrecientes**.
- Mover una carga entre dos puntos de la misma equipotencial requiere trabajo neto nulo.

### 3. Potencial de cargas puntuales y distribuciones continuas

Para una carga puntual $Q$ en el origen, su campo es $\vec{E} = \frac{Q}{4\pi\varepsilon_0 r^2}\,\hat{u}_r$. Aquí $\varepsilon_0 \approx 8{,}854 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$ es la **permitividad del vacío** y $\hat{u}_r$ el unitario radial hacia fuera. Integrando desde un radio de referencia $r_0$ hasta $r$ sale $V(r) - V(r_0) = \frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{r} - \frac{1}{r_0}\right)$.

Para toda distribución de tamaño **finito**, se fija el cero de potencial en el infinito ($V(\infty) = 0$):

$$
V(r) = \frac{1}{4\pi\varepsilon_0}\,\frac{Q}{r} \qquad \text{(carga puntual)}
$$

Al ser un número escalar, la superposición suma valores ordinarios en vez de vectores. Para cargas discretas $q_i$ o elementos continuos $dq$ a distancias $r_i$ o $r$:

$$
V = \frac{1}{4\pi\varepsilon_0}\sum_{i=1}^{N}\frac{q_i}{r_i} \qquad \text{y} \qquad V = \frac{1}{4\pi\varepsilon_0}\int \frac{dq}{r}
$$

Dos cargas $q_1$ y $q_2$ separadas una distancia $r$ guardan energía potencial mutua $U = q_2 V_1 = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r}$. Aquí $V_1$ es el potencial que crea $q_1$ donde está $q_2$.

### 4. Potenciales de geometrías continuas típicas

- **Hilo recto infinito uniforme** (densidad lineal $\lambda$, carga por unidad de longitud): su componente radial del campo es $E_r = \frac{\lambda}{2\pi\varepsilon_0 r}$. Integrando desde un radio finito $r_0$ hasta $r$:

$$
V(r) - V(r_0) = -\frac{\lambda}{2\pi\varepsilon_0}\int_{r_0}^{r}\frac{dr'}{r'} = \frac{\lambda}{2\pi\varepsilon_0}\ln\left(\frac{r_0}{r}\right)
$$

  Como el hilo es infinito, **no** sirve $r_0 = \infty$ ni $r_0 = 0$, pues $\ln(r_0)$ diverge. Se elige siempre un radio finito $r_0 > 0$. Para $\lambda > 0$, $V(r)$ **baja** al alejarse del hilo.

- **Espira circular uniforme** (aro fino de radio $R$ y carga $Q$): en el eje axial $z$, cada trozo $dq$ dista $\sqrt{R^2 + z^2}$ del punto observado:

$$
V(z) = \frac{1}{4\pi\varepsilon_0}\,\frac{Q}{\sqrt{R^2 + z^2}}
$$

  Si $|z| \gg R$, recupera el potencial de una carga puntual $\frac{Q}{4\pi\varepsilon_0 |z|}$.

- **Disco circular uniforme** (radio $R$ y densidad superficial $\sigma$, carga por área): sumando anillos de radio $a$ con origen en el infinito:

$$
V(z) = \frac{\sigma}{2\varepsilon_0}\int_0^R \frac{a\,da}{\sqrt{a^2 + z^2}} = \frac{\sigma}{2\varepsilon_0}\left(\sqrt{R^2 + z^2} - |z|\right)
$$

  Derivando para $z > 0$ sale $E_z = -\frac{dV}{dz} = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{R^2 + z^2}}\right)$. Coincide exactamente con el cálculo por ley de Coulomb.

**Ejemplo resuelto (electrón acelerado en un campo uniforme):** un electrón ($q = -e$, masa $m_e \approx 9{,}109 \times 10^{-31}\text{ kg}$) parte del reposo en una placa a $V_1 = 0\text{ V}$. Se dirige a otra placa a $V_2 = +100\text{ V}$ situada a $d = 2{,}0\text{ cm}$.

1. *Campo uniforme:* $E = \frac{|V_2 - V_1|}{d} = \frac{100}{0{,}020} = 5{,}0 \times 10^3\text{ V/m}$, dirigido de $V_2$ hacia $V_1$.
2. *Energía ganada:* por ser negativo, el electrón avanza *contra* $\vec{E}$ hacia $+100\text{ V}$. Su energía potencial cambia en $\Delta U = (-e)(V_2 - V_1) = -100\text{ eV}$. Por conservación energética ($\Delta K = -\Delta U$), su **energía cinética** (de movimiento) final vale:

$$
K_f = 100\text{ eV} = 100 \times 1{,}602 \times 10^{-19}\text{ J} = 1{,}602 \times 10^{-17}\text{ J}
$$

3. *Rapidez final:* despejando de $K_f = \frac{1}{2}m_e v^2$:

$$
v = \sqrt{\frac{2 K_f}{m_e}} = \sqrt{\frac{2 \times 1{,}602 \times 10^{-17}}{9{,}109 \times 10^{-31}}} \approx 5{,}93 \times 10^6\text{ m/s}
$$

Esta rapidez es solo el $2\,\%$ de la luz ($c \approx 3 \times 10^8\text{ m/s}$), así que vale la mecánica clásica.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con el potencial eléctrico
> - **Confundir potencial $V$ con energía potencial $U$:** $V$ existe en el vacío ($\text{J/C} = \text{V}$). $U = qV$ exige situar una carga $q$ allí ($\text{J}$).
> - **Asumir que $V = 0$ implica $\vec{E} = \vec{0}$:** en el punto medio de un dipolo ($+q$ y $-q$), $V = 0$ pero $\vec{E}$ es grande. Al revés, si $\vec{E} = \vec{0}$ en una región, $V$ es **constante**, no necesariamente cero.
> - **Equivocar el sentido de una carga negativa:** una carga positiva va hacia potenciales *menores*; un electrón va hacia potenciales *mayores*. Ambos reducen $U = qV$.
> - **Derivar $E_x$ teniendo solo $V(z)$:** aplicar $-\nabla V$ exige conocer $V(x,y,z)$. Con $V(z)$ sobre un eje solo recuperas $E_z = -\frac{dV}{dz}$ (las componentes laterales suelen anularse por simetría).
> - **Fijar $V(\infty) = 0$ en distribuciones infinitas:** en hilos o planos infinitos la integral diverge. Usa siempre una referencia finita $r_0$ o $z_0$.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** llama $E_p$ a la energía potencial; aquí usamos $U$ como en mecánica. También conviene recordar que en el hilo infinito ($\lambda > 0$), $V(r) = \frac{\lambda}{2\pi\varepsilon_0}\ln(r_0/r) + V(r_0)$ **decrece** al crecer $r$ (pues $\frac{dV}{dr} = -E_r < 0$).
- **Análisis de Circuitos (IACR):** la tensión $v(t)$ entre dos nudos equivale a la diferencia de potencial $V_A - V_B$ entre bornes ([[variables-electricas-y-elementos-basicos]]). La integral cerrada $\oint \vec{E}\cdot d\vec{l} = 0$ origina la **ley de Kirchhoff de tensiones** ([[leyes-de-kirchhoff-y-topologia-circuital]]).
- **Inducción Electromagnética:** si el campo magnético cambia con el tiempo, el campo eléctrico inducido ya no es conservativo ($\oint \vec{E}\cdot d\vec{l} \ne 0$). Entonces no basta un único potencial escalar $V$.

## Conceptos Relacionados

- [[carga-ley-de-coulomb-y-campo-electrico]] — Define la fuerza de Coulomb y el campo $\vec{E}$ cuya integral de línea origina el potencial eléctrico.
- [[trabajo-energia-y-fuerzas-conservativas]] — Aporta el esquema mecánico de fuerza conservativa, integral de camino, energía potencial y gradiente negativo.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Justifica la relación inversa entre integrar $\vec{E}$ para hallar $V$ y derivar $V$ para recuperar $\vec{E}$.
- [[ley-de-gauss-y-flujo-electrico]] — Permite calcular primero $\vec{E}(r)$ rápidamente en esferas, cilindros y planos para luego integrar y hallar $V(r)$.
- [[variables-electricas-y-elementos-basicos]] — Traduce la diferencia de potencial electrostático a tensión eléctrica en bornes de resistencias, condensadores y bobinas.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Convierte el carácter conservativo $\oint \vec{E}\cdot d\vec{l} = 0$ en la ley de tensiones de Kirchhoff para mallas cerradas.
- [[conductores-en-equilibrio-y-capacidad]] — Usa la equipotencialidad metálica para probar el blindaje de cavidades vacías y definir la capacidad $C = Q/\Delta V$ de condensadores.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Muestra por qué un campo electrostático conservativo no basta para sostener una corriente continua y exige una fuerza electromotriz.
- [[ley-de-faraday-lenz-y-autoinduccion]] — Contrasta el campo electrostático conservativo ($\oint_C \vec{E}\cdot d\vec{l} = 0$) con el campo eléctrico inducido no conservativo creado por un flujo magnético variable.
- [[map-fisica-fg1]] — Sitúa el potencial escalar y las superficies equipotenciales dentro del bloque de electrostática de Física General 1.

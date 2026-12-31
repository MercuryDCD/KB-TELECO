---
area: fisica
subarea: electrostatica-y-corriente
secondary_areas:
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - carga eléctrica
  - ley de Coulomb
  - campo eléctrico
  - permitividad eléctrica
  - constante dieléctrica
  - principio de superposición electrostático
  - distribuciones continuas de carga
  - líneas de campo eléctrico
prerequisites:
  - "[[leyes-de-newton-y-dinamica-de-la-particula]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
  - "[[producto-interno-norma-y-cauchy-schwarz]]"
updated: 2026-12-30
---

# Carga, Ley de Coulomb y Campo Eléctrico

Esta nota abre el bloque de electromagnetismo de Física General 1 describiendo cómo interactúan cargas eléctricas en reposo (**electrostática**). Parte de la fuerza vectorial (con tamaño, dirección y sentido) de [[leyes-de-newton-y-dinamica-de-la-particula]]. También usa el cálculo integral (suma de infinitos aportes minúsculos) de [[integral-de-riemann-y-aplicaciones]]. Con ello construye el **campo eléctrico** y prepara el camino para [[potencial-electrico-y-campo-conservativo]] y [[ley-de-gauss-y-flujo-electrico]].

## Intuición e Invariante

Dos cargas eléctricas del mismo signo se repelen y dos de signo contrario se atraen. Esa fuerza disminuye con el cuadrado de la distancia. El campo eléctrico resume esa influencia en cada punto como la fuerza que sentiría allí una carga positiva de valor uno.

Recuerda de [[leyes-de-newton-y-dinamica-de-la-particula]] que una fuerza tiene tamaño (módulo), dirección y sentido. Varias fuerzas se combinan como flechas respetando su orientación. De [[producto-interno-norma-y-cauchy-schwarz]], recuerda que un vector unitario solo marca una dirección y mide uno. De [[integral-de-riemann-y-aplicaciones]], recuerda que integrar acumula trozos infinitesimales en una curva, superficie o volumen.

Imagina frotar un globo contra el pelo y acercarlo a trocitos de papel. El globo roba cargas negativas y atrae el papel sin tocarlo. Si duplicas la separación entre dos cargas, la fuerza cae a la cuarta parte.

El invariante central es doble. La carga total aislada ni se crea ni se destruye: solo se transfiere en paquetes indivisibles. Además, las influencias de varias fuentes se suman de forma independiente, sin estorbarse entre sí.

![[assets/carga-ley-de-coulomb-y-campo-electrico-lineas-campo.svg]]

## Formalismo Canónico

Cuantificamos la carga eléctrica y la ley de Coulomb entre cargas puntuales (concentradas en un punto sin tamaño apreciable). Después definimos el campo eléctrico, lo extendemos a objetos continuos y trazamos sus líneas de campo.

### 1. Propiedades de la carga eléctrica

La **carga eléctrica** $q$ mide cuánto interactúa un cuerpo de forma eléctrica. Su unidad en el Sistema Internacional (SI) es el **culombio** ($\text{C}$). Presenta tres reglas experimentales:
- **Dos signos:** existen cargas positivas ($+$) y negativas ($-$); signos iguales se repelen y signos opuestos se atraen.
- **Cuantización:** toda carga libre observada es múltiplo entero de la **carga elemental** $e \approx 1{,}602 \times 10^{-19}\text{ C}$. Es la magnitud de la carga del electrón y del protón.
- **Conservación:** en un sistema aislado, la suma algebraica de cargas permanece constante.

Un cuerpo neutro (sin carga neta) puede cargarse por **frotamiento** (paso de electrones por contacto). También por **inducción** (reordenar cargas acercando otro cuerpo cargado sin tocarlo).

### 2. Ley de Coulomb y permitividad del medio

Charles-Augustin de Coulomb midió con una balanza de torsión la fuerza entre dos cargas puntuales en reposo. La unidad SI de fuerza es el **newton** ($\text{N}$). La ley indica que la fuerza $\vec{F}_{12}$ ejercida por $q_1$ sobre $q_2$ sigue la recta que las une. En esta ley interviene la **permitividad del vacío**, $\varepsilon_0 \approx 8{,}854 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)$, que mide cuánto permite el vacío transmitir la interacción eléctrica.

> [!important] Ley de Coulomb en el vacío
> Para dos cargas puntuales $q_1$ y $q_2$ separadas por $r$, la fuerza sigue la recta entre ellas. Es proporcional a $q_1 q_2$ e inversamente proporcional a $r^2$.

$$
\vec{F}_{12} = k\frac{q_1 q_2}{r^2}\,\hat{u}_r = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}\,\hat{u}_r
$$

Aquí $\hat{u}_r$ es el vector unitario que apunta desde la fuente $q_1$ hacia $q_2$. La **constante de Coulomb** vale $k = \frac{1}{4\pi\varepsilon_0} \approx 8{,}988 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$ (suele redondearse a $9 \times 10^9$).

Si todo el espacio lo llena un medio aislante homogéneo (igual en todo punto) e isótropo (igual en toda dirección), reemplazamos $\varepsilon_0$ por $\varepsilon = \varepsilon_r\varepsilon_0$. Aquí $\varepsilon$ es la **permitividad del medio**. El número $\varepsilon_r \ge 1$ es la **permitividad relativa** o **constante dieléctrica**.

Para varias cargas puntuales, el **principio de superposición** suma vectorialmente cada fuerza individual sobre una pequeña carga receptora $q_0$ (carga de prueba):

$$
\vec{F} = \sum_{i=1}^{N} \vec{F}_i = \frac{q_0}{4\pi\varepsilon_0} \sum_{i=1}^{N} \frac{q_i}{r_i^2}\,\hat{u}_{r_i}
$$

Aquí $r_i$ es la distancia desde $q_i$ hasta $q_0$ y $\hat{u}_{r_i}$ el unitario de $q_i$ hacia $q_0$. Esta fuerza es **central** (sigue la línea entre cargas) y **conservativa** (el trabajo no depende del camino).

### 3. Campo eléctrico y distribuciones continuas

El **campo eléctrico** $\vec{E}(\vec{r})$ en la posición $\vec{r}$ separa las fuentes del detector. Se define dividiendo la fuerza eléctrica entre una pequeña carga de prueba positiva $q_0$:

$$
\vec{E} = \frac{\vec{F}}{q_0} \qquad \text{con unidades SI: } \frac{\text{N}}{\text{C}} = \frac{\text{V}}{\text{m}}
$$

La unidad $\text{V}$ es el voltio (julio por culombio), definida en detalle en [[potencial-electrico-y-campo-conservativo]]. En rigor se toma $q_0 \to 0$ para no alterar a las cargas fuente.

Una carga puntual $Q$ crea un campo radial (en línea recta desde o hacia la carga): $\vec{E} = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}\,\hat{u}_r$. Cualquier carga $q$ colocada en un campo $\vec{E}$ sufre una fuerza $\vec{F} = q\vec{E}$. Si $q > 0$, la fuerza sigue a $\vec{E}$; si $q < 0$, va en sentido opuesto.

En objetos macroscópicos hay tantos electrones que tratamos la carga como un continuo. Dividimos el cuerpo en trozos minúsculos $dq$ y sumamos sus campos con una integral vectorial:

$$
\vec{E} = \frac{1}{4\pi\varepsilon_0} \int \frac{dq}{r^2}\,\hat{u}_r
$$

| Tipo de distribución | Elemento de carga $dq$ | Densidad y unidades SI |
| :--- | :--- | :--- |
| **Lineal** (hilo fino, espira o aro fino) | $dq = \lambda\,dl$ | $\lambda$ ($\text{C/m}$), carga por longitud |
| **Superficial** (lámina, disco) | $dq = \sigma\,dS$ | $\sigma$ ($\text{C/m}^2$), carga por área |
| **Volumétrica** (esfera maciza) | $dq = \rho\,dV$ | $\rho$ ($\text{C/m}^3$), carga por volumen |

### 4. Resultados clásicos por integración directa

Cuando una distribución es simétrica alrededor de un eje, las componentes laterales se cancelan por parejas. Así obtenemos tres campos clásicos en el vacío. La coordenada $z$ mide la distancia sobre el eje y $r$ la distancia perpendicular a un hilo:

- **Hilo recto infinito uniforme** (densidad $\lambda$): sea $l$ la posición sobre el hilo y $\varphi$ el ángulo desde la perpendicular hasta el trozo $dl$. Con $l = r\tan\varphi$ y $dl = \frac{r}{\cos^2\varphi}\,d\varphi$, integramos $\varphi$ de $-\frac{\pi}{2}$ a $+\frac{\pi}{2}$:

$$
\vec{E}(r) = \frac{\lambda}{4\pi\varepsilon_0 r} \int_{-\pi/2}^{\pi/2} \cos\varphi\,d\varphi\,\hat{u}_r = \frac{\lambda}{2\pi\varepsilon_0 r}\,\hat{u}_r
$$

- **Espira circular uniforme** (aro fino de radio $R$ y carga total $Q = 2\pi R\lambda$): cada trozo dista $\sqrt{R^2 + z^2}$ del eje. Forma un ángulo $\alpha$ con él, con proyección $\cos\alpha = \frac{z}{\sqrt{R^2 + z^2}}$:

$$
E_z(z) = \frac{1}{4\pi\varepsilon_0}\,\frac{Q z}{(R^2 + z^2)^{3/2}}
$$

  En el centro ($z = 0$) el campo se anula por simetría. Lejos ($z \gg R$) tiende a $\frac{Q}{4\pi\varepsilon_0 z^2}$; para $z \ll -R$ cambia de signo, como una carga puntual.

- **Disco circular uniforme** (radio $R$, densidad $\sigma$): sumamos anillos de radio $a$ y carga $dq = \sigma(2\pi a\,da)$ desde $a = 0$ hasta $R$. Para $z > 0$:

$$
E_z(z) = \frac{\sigma z}{2\varepsilon_0} \int_0^R \frac{a\,da}{(a^2 + z^2)^{3/2}} = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{R^2 + z^2}}\right)
$$

  Si $z \gg R$, aproximar la raíz devuelve el campo de una carga puntual ($Q = \sigma\pi R^2$). Si $R \to \infty$ (plano infinito), el campo se vuelve constante: $E_z = \frac{\sigma}{2\varepsilon_0}$.

### 5. Líneas de campo eléctrico

Las **líneas de campo** son curvas imaginarias que visualizan $\vec{E}$ de un vistazo:
- Salen de las cargas positivas (o del infinito) y entran en las negativas (o en el infinito).
- El vector $\vec{E}$ es **tangente** a cada línea y sigue el sentido de la flecha.
- **Nunca se cruzan:** un cruce daría dos direcciones de fuerza distintas en el mismo punto.
- Su **densidad** (líneas por área perpendicular) crece con el módulo de $\vec{E}$.
- Lejos de un sistema finito con carga neta no nula, coinciden con las de una carga puntual.

**Ejemplo resuelto (punto medio entre dos cargas opuestas):** colocamos $q_1 = +2{,}0\,\mu\text{C}$ en $x = 0$ y $q_2 = -2{,}0\,\mu\text{C}$ en $x = 0{,}40\text{ m}$ (el prefijo $\mu$ indica $10^{-6}$). Un par de cargas iguales y opuestas forma un **dipolo eléctrico**. Hallamos $\vec{E}$ en $x = 0{,}20\text{ m}$ y la fuerza sobre un protón ($q_p = +1{,}602 \times 10^{-19}\text{ C}$). Aquí $\hat{i}$ es el vector unitario del eje $x$ positivo.

1. *Distancias:* ambas cargas están a $r_1 = r_2 = 0{,}20\text{ m}$ del punto medio.
2. *Aportes individuales:* con $k \approx 8{,}988 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$, cada carga aporta un módulo:

$$
E_1 = E_2 = 8{,}988 \times 10^9 \cdot \frac{2{,}0 \times 10^{-6}}{(0{,}20)^2} = 4{,}494 \times 10^5\text{ N/C}
$$

3. *Superposición:* el campo de $q_1 > 0$ apunta hacia $+\hat{i}$ (derecha). El campo de $q_2 < 0$ apunta hacia $q_2$, también $+\hat{i}$. Al coincidir, se suman:

$$
\vec{E} = (4{,}494 + 4{,}494) \times 10^5\,\hat{i} = 8{,}988 \times 10^5\,\hat{i}\text{ N/C}
$$

4. *Fuerza sobre el protón:* $F = q_p E \approx 1{,}602 \times 10^{-19} \cdot 8{,}988 \times 10^5 \approx 1{,}44 \times 10^{-13}\text{ N}$ hacia $+\hat{i}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con Coulomb y el campo eléctrico
> - **Sumar módulos en vez de vectores:** entre dos cargas opuestas los campos se suman. Entre dos cargas *iguales* ($+q$ y $+q$) se cancelan ($\vec{E} = \vec{0}$). Proyecta siempre sobre los ejes.
> - **Aplicar Coulomb a cargas rápidas:** la electrostática exige cargas **estacionarias**. Si se mueven aparecen campos magnéticos y retardos debidos a la velocidad finita de la luz.
> - **Confundir trayectoria con línea de campo:** $\vec{E}$ fija la **aceleración**, no la velocidad. Una partícula solo sigue una línea recta si parte del reposo; en curvas se desvía por inercia.
> - **Usar $\varepsilon_r$ fuera de medios ideales:** sustituir $\varepsilon_0$ por $\varepsilon_r\varepsilon_0$ solo vale en medios aislantes homogéneos, lineales (respuesta proporcional al campo) e isótropos.

Lejos de un **dipolo eléctrico** ($+q$ y $-q$ juntas), el campo decae como $1/r^3$ en vez de $1/r^2$. Esto ocurre porque ambas cargas se compensan parcialmente vistas desde lejos.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** escribe $\vec{u}_r$ para el unitario radial y $\varepsilon_R$ para la permitividad relativa. Aquí usamos $\hat{u}_r$ y $\varepsilon_r$ para unificar la notación con Mecánica y Telecomunicaciones.
- **Análisis de Circuitos:** cuando la carga fluye por cables aparece la corriente $i(t) = dq/dt$ ([[variables-electricas-y-elementos-basicos]]). Ese flujo lo empuja un campo $\vec{E}$ sostenido por una fuente.
- **Física General 2 y Campos Electromagnéticos:** extienden $\vec{E}$ a campos variables y medios heterogéneos (propiedades distintas en cada punto). Allí introducen el desplazamiento eléctrico $\vec{D} = \varepsilon\vec{E}$.

## Conceptos Relacionados

- [[leyes-de-newton-y-dinamica-de-la-particula]] — Aporta el marco de fuerza vectorial y la segunda ley ($\vec{F} = m\vec{a}$) para acelerar una carga dentro de un campo eléctrico.
- [[integral-de-riemann-y-aplicaciones]] — Formaliza la acumulación continua de pequeños aportes $dq$ usada para obtener el campo de hilos, espiras y discos.
- [[producto-interno-norma-y-cauchy-schwarz]] — Sustenta el uso de vectores unitarios $\hat{u}_r$, las proyecciones axiales por simetría y las normas en tres dimensiones.
- [[potencial-electrico-y-campo-conservativo]] — Aprovecha el carácter conservativo del campo electrostático para reemplazar integrales vectoriales por una función escalar más cómoda.
- [[ley-de-gauss-y-flujo-electrico]] — Reformula la ley de Coulomb en términos de flujo cerrado y despeja $\vec{E}$ rápidamente en geometrías simétricas.
- [[variables-electricas-y-elementos-basicos]] — Reutiliza la carga eléctrica en movimiento para definir la corriente $i(t) = dq/dt$ en teoría de circuitos.
- [[conductores-en-equilibrio-y-capacidad]] — Aplica la interacción de Coulomb y la permitividad del medio al reordenamiento superficial en metales y condensadores.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Usa la fuerza $\vec{F} = q\vec{E}$ dentro de un conductor para explicar la deriva neta de electrones y la ley de Ohm microscópica.
- [[campo-magnetico-y-fuerza-de-lorentz]] — Añade la parte magnética a $\vec{F} = q\vec{E}$ para obtener la fuerza de Lorentz completa sobre cargas en movimiento.
- [[map-fisica-fg1]] — Abre el bloque de electrostática en Física General 1, conectando la mecánica de fuerzas con los campos eléctricos.

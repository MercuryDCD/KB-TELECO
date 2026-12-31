---
area: fisica
subarea: magnetismo-e-induccion
secondary_areas:
  - circuitos-y-electronica
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - ley de Faraday
  - ley de Lenz
  - ley de Faraday-Lenz
  - inducción electromagnética
  - fuerza electromotriz inducida
  - fem de movimiento
  - autoinducción
  - inductancia
  - henrio
  - densidad de energía magnética
  - densidad de energía electromagnética
prerequisites:
  - "[[campo-magnetico-y-fuerza-de-lorentz]]"
  - "[[ley-de-biot-savart-y-ley-de-ampere]]"
  - "[[ley-de-gauss-y-flujo-electrico]]"
  - "[[potencial-electrico-y-campo-conservativo]]"
  - "[[corriente-electrica-ley-de-ohm-y-fem]]"
  - "[[conductores-en-equilibrio-y-capacidad]]"
updated: 2026-12-30
---

# Ley de Faraday-Lenz y Autoinducción

En [[ley-de-biot-savart-y-ley-de-ampere]] vimos cómo una corriente eléctrica estacionaria fabrica un campo magnético constante. El fenómeno inverso completa el electromagnetismo clásico: cuando cambia el campo magnético que atraviesa un circuito, nace una corriente sin pila. Esta **inducción electromagnética** origina los generadores y los sensores magnéticos. También explica la **autoinducción**, es decir, la oposición de una bobina a cambiar su propia corriente en [[circuitos-de-primer-orden-rc-y-rl]] y [[bobinas-acopladas-y-transformador-ideal]].

## Intuición e Invariante

Cuando varía la cantidad de campo magnético que cruza una vuelta o anillo conductor (espira), surge un empuje eléctrico llamado fuerza electromotriz inducida. Esa tensión inducida intenta siempre oponerse al cambio magnético que la provoca (regla conocida como **ley de Lenz**).

Recuerda de [[campo-magnetico-y-fuerza-de-lorentz]] que un campo magnético desvía cargas móviles perpendicularmente a su velocidad. Recuerda de [[ley-de-gauss-y-flujo-electrico]] que el flujo mide cuántas líneas de campo cruzan una superficie. De [[corriente-electrica-ley-de-ohm-y-fem]], recuerda que la fuerza electromotriz es la energía por unidad de carga que empuja las cargas. Asimismo, recuerda de [[potencial-electrico-y-campo-conservativo]] que el campo electrostático tiene un potencial único y trabajo nulo en lazo cerrado. Por último, [[conductores-en-equilibrio-y-capacidad]] muestra que un condensador guarda energía eléctrica proporcional al cuadrado de su tensión.

Imagina acercar un imán hacia un anillo de cobre conectado a un medidor sensible. Mientras acercas el imán, la aguja se desvía en un sentido. Si detienes el imán dentro del anillo, la aguja vuelve inmediatamente a cero. Al alejarlo, la aguja se desvía al revés porque el cambio magnético se invierte.

Un ejemplo numérico sencillo ilustra esta idea. Supón que el flujo magnético en una sola vuelta sube en $0{,}2$ weber durante $0{,}1$ segundos. Eso induce una tensión constante de $2$ voltios. Si enrollas diez vueltas iguales, el empuje total se multiplica por diez y alcanza $20$ voltios.

El invariante fundamental es la **conservación de la energía**: ningún campo magnético variable regala energía eléctrica gratis. La ley de Lenz obliga a la corriente inducida a crear un campo o una fuerza que se oponga a la causa. Por eso necesitas trabajo mecánico para mover una varilla o energía de una fuente para subir la corriente en una bobina.

## Formalismo Canónico

Para cuantificar la inducción, primero definimos cuántas líneas magnéticas atraviesan la superficie encerrada por un circuito. Después medimos qué tan rápido cambia ese conteo con el tiempo y traducimos su efecto a campos eléctricos y bobinas.

### Flujo magnético y ley de Faraday-Lenz

Sea $\vec{B}$ el campo magnético (en teslas, $\text{T}$) que cruza una superficie $S$ bordeada por un contorno cerrado $C$. Llamamos $dS$ a un trozo minúsculo de área y $\hat{n}$ al vector de longitud $1$ perpendicular a $S$ (unitario normal), de modo que $d\vec{S} = \hat{n}\,dS$. El **flujo magnético** $\Phi_B$ mide el paso neto de $\vec{B}$ a través de $S$ y se expresa en **weber** ($\text{Wb}$, donde $1\text{ Wb} = 1\text{ T}\cdot\text{m}^2$):

$$
\Phi_B = \iint_S \vec{B}\cdot d\vec{S} \qquad \text{y en superficie cerrada:} \qquad \oiint_S \vec{B}\cdot d\vec{S} = 0
$$

La segunda igualdad es la **ley de Gauss para el campo magnético** vista en [[campo-magnetico-y-fuerza-de-lorentz]]. Confirma que no existen cargas magnéticas aisladas y que toda línea magnética se cierra sobre sí misma. Si un solenoide (bobina en hélice) tiene $N$ espiras iguales con campo uniforme $\vec{B}$ perpendicular a cada sección $S$, su flujo magnético total enlazado es $\Phi_B = N B S$.

> [!important] Ley de Faraday-Lenz (forma integral)
> La **fuerza electromotriz inducida** $\varepsilon$ (abreviada **f.e.m.**, en voltios, $\text{V}$) es igual a menos la rapidez de cambio del flujo magnético. El signo menos expresa la **ley de Lenz**: el sentido inducido se opone a la variación de flujo que lo origina.

$$
\varepsilon = -\frac{d\Phi_B}{dt}
$$

Si $\Phi_B$ aumenta hacia la derecha, la f.e.m. genera una corriente cuyo campo propio apunta hacia la izquierda para compensar el aumento. Si $\Phi_B$ disminuye, la corriente inducida apunta en el sentido que intenta sostener el campo original.

Existen cuatro formas de variar $\Phi_B = B S \cos\theta$, donde $\theta$ es el ángulo entre $\vec{B}$ y $\hat{n}$:

1. **Mover un imán o una espira** en una región donde $\vec{B}$ no es uniforme.
2. **Cambiar la corriente** que crea $\vec{B}$ (por ejemplo, encender o apagar una bobina cercana).
3. **Girar la espira** variando el ángulo $\theta(t)$ (principio básico de los alternadores eléctricos).
4. **Deformar o desplazar un conductor** cambiando el área $S(t)$ encerrada por el circuito.

### Fuerza electromotriz por movimiento

Considera una varilla conductora de longitud $L$ que desliza con velocidad $\vec{v}$ (módulo $v$) perpendicular a un campo $\vec{B}$ uniforme. Si $\vec{v}$ también es perpendicular a la varilla, surgen dos situaciones equivalentes que arrojan la misma f.e.m.

![[assets/ley-de-faraday-lenz-y-autoinduccion-varilla-y-lenz.svg]]

- **Circuito cerrado (raíles con resistencia $R$ en ohmios, $\Omega$):** al avanzar la varilla una distancia $x(t)$, el área barrida es $S(t) = L x(t)$. El flujo crece como $\Phi_B(t) = B L x(t)$, por lo que $\left|\varepsilon_{\text{ind}}\right| = BL\,\frac{dx}{dt} = B L v$. La corriente inducida vale $I_{\text{ind}} = \frac{BLv}{R}$. La varilla sufre una fuerza magnética de frenado $\vec{F}_{\text{mag}} = I_{\text{ind}}\vec{L}\times\vec{B}$, siempre opuesta a $\vec{v}$ (con $\vec{L}$ dirigido en el sentido de $I_{\text{ind}}$), cuyo módulo es:

$$
\left|\vec{F}_{\text{mag}}\right| = I_{\text{ind}} L B = \frac{(BL)^2}{R}\,v
$$

Para mantener $v$ constante, un agente externo debe tirar con $\vec{F}_{\text{ext}} = -\vec{F}_{\text{mag}}$. La potencia mecánica entregada coincide exactamente con el calor disipado por efecto Joule (calentamiento de una resistencia):

$$
P_{\text{ext}} = F_{\text{ext}} v = \frac{(BLv)^2}{R} = R I_{\text{ind}}^2 = P_{\text{Joule}}
$$

- **Circuito abierto (varilla aislada):** no circula corriente sostenida, pero cada carga libre $q$ siente la fuerza magnética $\vec{F}_m = q\vec{v}\times\vec{B}$. Las cargas positivas se acumulan en un extremo y las negativas en el opuesto. Esa separación crea un campo eléctrico interno $\vec{E}_{\text{ind}}$ y una fuerza eléctrica $\vec{F}_e = q\vec{E}_{\text{ind}}$ opuesta a $\vec{F}_m$. En equilibrio ($\vec{F}_m + \vec{F}_e = \vec{0}$) se cumple $E_{\text{ind}} = v B$. Integrando a lo largo del desplazamiento elemental $d\vec{l}$ de la varilla, la diferencia de potencial entre extremos vuelve a ser:

$$
\left|\varepsilon_{\text{ind}}\right| = \int_0^L \vec{E}_{\text{ind}}\cdot d\vec{l} = E_{\text{ind}} L = B L v
$$

### Campo eléctrico inducido no conservativo

La f.e.m. es el trabajo por unidad de carga al recorrer un lazo cerrado $C$, donde $d\vec{l}$ es un desplazamiento elemental sobre $C$. Escribir $\varepsilon = \oint_C \vec{E}\cdot d\vec{l}$ revela que un flujo magnético variable genera un campo eléctrico $\vec{E}$ incluso en el vacío, sin cables:

$$
\oint_C \vec{E}\cdot d\vec{l} = -\frac{d}{dt}\iint_S \vec{B}\cdot d\vec{S}
$$

Este resultado marca una ruptura fundamental frente a la electrostática de [[potencial-electrico-y-campo-conservativo]]:

| Propiedad | Campo eléctrico electrostático | Campo eléctrico inducido |
| :--- | :--- | :--- |
| **Fuente física** | Cargas eléctricas en reposo | Flujo magnético variable en el tiempo |
| **Forma de las líneas** | Nacen en cargas $+$ y mueren en $-$ | Líneas cerradas sobre sí mismas |
| **Integral en lazo cerrado** | $\oint_C \vec{E}\cdot d\vec{l} = 0$ (conservativo) | $\oint_C \vec{E}\cdot d\vec{l} = -\frac{d\Phi_B}{dt}$ (no conservativo) |
| **Potencial escalar $V$** | Bien definido e independiente del camino | No existe un único $V$ global independiente del camino |

### Autoinducción y geometrías canónicas

Cuando cambia la corriente $I(t)$ de una misma bobina, cambia también su propio campo $\vec{B}$ y el flujo enlazado por sus espiras (**autoflujo** $\Phi_B$). En medios lineales (donde el material no se satura y responde de forma proporcional), $\Phi_B$ es proporcional a $I$. La constante geométrica $L$ (no confundir con la longitud de la varilla anterior) es el **coeficiente de autoinducción** o **inductancia**. Se mide en **henrios** ($\text{H}$, donde $1\text{ H} = 1\text{ Wb/A}$, weber por amperio $\text{A}$):

$$
\Phi_B = L I \qquad \Longrightarrow \qquad \varepsilon_L = -\frac{d\Phi_B}{dt} = -L\,\frac{dI}{dt}
$$

El signo menos indica que la bobina se opone a los cambios bruscos de corriente. Es análogo a la inercia mecánica de [[leyes-de-newton-y-dinamica-de-la-particula]], que frena cambios bruscos de velocidad.

> [!note] Autoinducción de las dos bobinas clásicas (en el vacío)
> - **Solenoide largo** de $N$ espiras, longitud $\ell$, sección $S$ y densidad de espiras $n = N/\ell$: por [[ley-de-biot-savart-y-ley-de-ampere]], su campo interior es $B = \mu_0 n I$. Aquí $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ es la **permeabilidad del vacío** (constante que mide cuánto permite el vacío formarse al campo magnético). El flujo total enlazado es $\Phi_B = N B S = \frac{\mu_0 N^2 S}{\ell} I$.
> - **Toroide** (bobina enrollada en forma de anillo o rosquilla) de sección rectangular con $N$ espiras, radio interior $a$, radio exterior $b$ y altura $h$: su campo a distancia radial $r$ del centro es $B(r) = \frac{\mu_0 N I}{2\pi r}$ (no uniforme). Integrando sobre la sección $dS = h\,dr$ entre $a$ y $b$ se obtiene el logaritmo natural.

$$
L_{\text{solenoide}} = \frac{\mu_0 N^2 S}{\ell} = \mu_0 n^2 \ell S \qquad \bigg| \qquad L_{\text{toroide}} = \frac{\mu_0 N^2 h}{2\pi}\ln\!\left(\frac{b}{a}\right)
$$

En ambos casos, $L$ depende **únicamente de la geometría** y del medio magnético, y crece con el cuadrado del número de espiras ($N^2$).

### Energía magnética y densidad de energía electromagnética

Al encender una bobina en serie con una resistencia $R$ y una fuente de f.e.m. $\varepsilon_{\text{fuente}}$, el equilibrio del lazo es $\varepsilon_{\text{fuente}} = R I + L\,\frac{dI}{dt}$. Multiplicando por $I$ obtenemos el balance de potencias: $\varepsilon_{\text{fuente}} I = R I^2 + L I\,\frac{dI}{dt}$. El último término es la potencia que se acumula en la bobina como **energía magnética** $W_M$ (en julios, $\text{J}$). Integrando desde corriente cero hasta una corriente final $I$ resulta:

$$
W_M = \int_0^I L i\,di = \frac{1}{2} L I^2
$$

Esta expresión es análoga a la energía electrostática de un condensador $W_E = \frac{1}{2} C V^2$ deducida en [[conductores-en-equilibrio-y-capacidad]], donde $C$ es su capacidad y $V$ su diferencia de potencial. Para saber dónde reside esa energía, dividimos $W_M$ por el volumen $\mathcal{V} = S\ell$ de un solenoide largo usando $L = \mu_0 n^2 \ell S$ y $B = \mu_0 n I$:

$$
w_B = \frac{W_M}{S\ell} = \frac{\frac{1}{2}(\mu_0 n^2 \ell S) I^2}{S\ell} = \frac{1}{2}\mu_0 n^2 I^2 = \frac{B^2}{2\mu_0}
$$

La **densidad de energía magnética** $w_B$ (en $\text{J/m}^3$) se generaliza a cualquier punto del espacio con campo $\vec{B}$. Sumándola a la densidad electrostática $w_E = \frac{1}{2}\varepsilon_0 E^2$ obtenemos la **densidad de energía electromagnética total** $w$. Aquí $E$ es el módulo del campo eléctrico y $\varepsilon_0 \approx 8{,}854 \times 10^{-12}\text{ F/m}$ (faradios por metro) es la permitividad del vacío:

$$
w = w_E + w_B = \frac{1}{2}\varepsilon_0 E^2 + \frac{1}{2\mu_0} B^2
$$

**Ejemplo resuelto (solenoide largo y varilla deslizante):**

1. *Autoinducción y energía de un solenoide:* un solenoide en aire tiene $N = 500$ espiras, longitud $\ell = 0{,}25\text{ m}$ y sección $S = 4{,}0 \times 10^{-4}\text{ m}^2$. Conduce $I = 2{,}0\text{ A}$.
   - Autoinducción:

$$
L = \frac{4\pi \times 10^{-7} \cdot 500^2 \cdot 4{,}0 \times 10^{-4}}{0{,}25} \approx 5{,}03 \times 10^{-4}\text{ H} = 0{,}503\text{ mH}
$$

   - Energía magnética almacenada: $W_M = \frac{1}{2} L I^2 = \frac{1}{2}(5{,}03 \times 10^{-4})(2{,}0)^2 \approx 1{,}01 \times 10^{-3}\text{ J} = 1{,}01\text{ mJ}$.
   - Comprobación por densidad: $B = \mu_0 (N/\ell) I \approx 5{,}03 \times 10^{-3}\text{ T}$. Multiplicando $w_B = \frac{B^2}{2\mu_0} \approx 10{,}05\text{ J/m}^3$ por el volumen $\mathcal{V} = S\ell = 1{,}0 \times 10^{-4}\text{ m}^3$ resulta $W_M \approx 1{,}01\text{ mJ}$. Ambos métodos coinciden.

2. *Varilla móvil:* una varilla de $L_v = 0{,}50\text{ m}$ se mueve a $v = 4{,}0\text{ m/s}$ perpendicular a $B = 0{,}30\text{ T}$ sobre raíles con $R = 2{,}0\,\Omega$. La f.e.m. vale $\left|\varepsilon_{\text{ind}}\right| = B L_v v = 0{,}60\text{ V}$ y la corriente $I_{\text{ind}} = 0{,}30\text{ A}$. La fuerza magnética que la frena es $F_{\text{mag}} = I_{\text{ind}} L_v B = 0{,}045\text{ N}$. Por último, la potencia mecánica exigida coincide con el calor Joule: $P = F_{\text{mag}} v = R I_{\text{ind}}^2 = 0{,}18\text{ W}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en inducción y autoinducción
> - **Confundir flujo nulo con f.e.m. nula:** un instante puede tener $\Phi_B = 0$ y cambiar muy rápido (como una espira paralela a $\vec{B}$). En ese instante $\frac{d\Phi_B}{dt}$ es máxima y la f.e.m. alcanza su pico.
> - **Creer que la ley de Lenz se opone al campo $\vec{B}$:** se opone al **cambio** del flujo $\Delta\Phi_B$, no al campo en sí. Si $\vec{B}$ disminuye, la corriente inducida *refuerza* el sentido de $\vec{B}$ para intentar mantenerlo.
> - **Olvidar el factor $N$ en el flujo total:** en una bobina de $N$ vueltas, el flujo enlazado es $N$ veces el flujo de una espira. Por eso la autoinducción crece como $N^2$, no como $N$.
> - **Usar un solo voltímetro en un campo inducido:** el campo $\vec{E}_{\text{ind}}$ no es conservativo. Dos voltímetros conectados a los mismos puntos con cables por lados distintos del flujo variable marcan lecturas diferentes.
> - **Cortar bruscamente la corriente de una bobina:** un cambio $dI/dt$ enorme genera un pico $\varepsilon_L = -L\,dI/dt$ de miles de voltios. Eso provoca arcos eléctricos y puede quemar interruptores.

En bobinas reales con núcleo de hierro, la permeabilidad pasa de $\mu_0$ a $\mu = \mu_r\mu_0$, donde $\mu_r$ es la **permeabilidad relativa** del material ($\mu_r \gg 1$), disparando $L$. Sin embargo, los materiales ferromagnéticos se saturan y sufren pérdidas por **corrientes parásitas** (remolinos de corriente inducida). Estas pérdidas se reducen laminando el núcleo en chapas aisladas.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** deduce la f.e.m. por movimiento en circuito cerrado y abierto. También distingue $\vec{E}$ electrostático frente a $\vec{E}$ inducido, calcula $L$ en solenoide y toroide y define $W_M = \frac{1}{2}LI^2$ y $w = w_E + w_B$.
- **Análisis de Circuitos (IACR):** abstrae la ley de Faraday en la tensión e intensidad de terminales $v_L = L\,\frac{di_L}{dt}$ ([[variables-electricas-y-elementos-basicos]]). Extiende la autoinducción al enlace mutuo $M$ entre dos bobinas ([[bobinas-acopladas-y-transformador-ideal]]) y estudia el transitorio $RL$ en [[circuitos-de-primer-orden-rc-y-rl]].
- **Campos Electromagnéticos y Telecomunicación:** reescribe Faraday-Lenz en forma diferencial como $\nabla\times\vec{E} = -\frac{\partial\vec{B}}{\partial t}$, una de las ecuaciones de Maxwell. Aquí $\nabla\times\vec{E}$ es el **rotacional** (tendencia del campo a girar localmente) y $\partial\vec{B}/\partial t$ la variación temporal parcial. Junto con Ampère-Maxwell, explica cómo $\vec{E}$ y $\vec{B}$ se regeneran para propagarse como ondas electromagnéticas.

## Conceptos Relacionados

- [[campo-magnetico-y-fuerza-de-lorentz]] — Aporta el campo $\vec{B}$, la fuerza de Lorentz que separa cargas en una varilla abierta y la ley de Gauss magnética $\oiint_S \vec{B}\cdot d\vec{S} = 0$.
- [[ley-de-biot-savart-y-ley-de-ampere]] — Proporciona los campos magnéticos del solenoide largo y del toroide necesarios para calcular sus autoinducciones $L$.
- [[ley-de-gauss-y-flujo-electrico]] — Introduce el concepto geométrico de flujo superficial que aquí se aplica al campo magnético para formular $\Phi_B$.
- [[potencial-electrico-y-campo-conservativo]] — Contrasta el campo electrostático conservativo ($\oint_C \vec{E}\cdot d\vec{l} = 0$) con el campo eléctrico inducido no conservativo.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Define la f.e.m. como trabajo por unidad de carga y el efecto Joule que disipa la potencia mecánica en la varilla móvil.
- [[conductores-en-equilibrio-y-capacidad]] — Aporta la densidad de energía electrostática $w_E = \frac{1}{2}\varepsilon_0 E^2$ que se suma a $w_B$ para obtener la energía electromagnética total.
- [[leyes-de-newton-y-dinamica-de-la-particula]] — Ofrece la analogía directa de la inercia mecánica frente a la oposición de la autoinducción ante cambios de corriente.
- [[variables-electricas-y-elementos-basicos]] — Traduce la autoinducción física $\varepsilon_L = -L\,dI/dt$ al componente ideal bobina con convenio pasivo $v_L = L\,di_L/dt$.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Retoma la energía magnética $W_M = \frac{1}{2}LI^2$ para explicar por qué la corriente de una bobina no puede saltar bruscamente.
- [[circuitos-de-primer-orden-rc-y-rl]] — Estudia el establecimiento y extinción exponencial de la corriente en un circuito $RL$ gobernado por Faraday-Lenz.
- [[bobinas-acopladas-y-transformador-ideal]] — Generaliza el flujo propio $\Phi = LI$ al flujo compartido entre dos circuitos cercanos mediante la inductancia mutua $M$.
- [[map-fisica-fg1]] — Abre y vertebra el bloque de inducción electromagnética, energía de campos y acoplamiento en Física General 1.

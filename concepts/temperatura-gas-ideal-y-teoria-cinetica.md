---
area: fisica
subarea: termodinamica
secondary_areas:
  - matematicas
sources:
  - fisica-fg2
status: seed
aliases:
  - principio cero de la termodinámica
  - equilibrio térmico
  - temperatura absoluta
  - escalas termométricas
  - termómetro de gas a volumen constante
  - dilatación térmica
  - ecuación de estado del gas ideal
  - ley de Boyle-Mariotte
  - ley de Gay-Lussac
  - ley de Charles
  - ecuación de Van der Waals
  - gas real
  - teoría cinética de los gases
  - teorema de equipartición de la energía
  - ley de Dulong-Petit
prerequisites:
  - "[[leyes-de-newton-y-dinamica-de-la-particula]]"
  - "[[trabajo-energia-y-fuerzas-conservativas]]"
  - "[[sistemas-de-particulas-y-colisiones]]"
  - "[[teoria-de-errores-y-propagacion-de-incertidumbres]]"
updated: 2026-12-30
---

# Temperatura, Gas Ideal y Teoría Cinética

Esta nota abre el bloque de Termodinámica de Física General 2. Conecta el mundo microscópico de átomos en movimiento con magnitudes que medimos en el laboratorio. En [[sistemas-de-particulas-y-colisiones]] viste que las fuerzas internas se cancelan en choques entre cuerpos, pero seguir trillones de moléculas una a una es inviable. Por eso definimos la temperatura, el equilibrio térmico y las leyes de los gases. Con estas bases abordarás el calor y el trabajo en [[calor-primer-principio-y-procesos-termodinamicos]].

## Intuición e Invariante

La temperatura mide cuán agitadas se mueven las partículas de un cuerpo. También decide hacia dónde fluye la energía térmica cuando dos objetos se tocan. El modelo de gas ideal describe partículas de tamaño despreciable que chocan sin perder energía de movimiento. Así liga presión, volumen y temperatura, y explica cuánta energía térmica almacena cada sustancia.

Recuerda de [[leyes-de-newton-y-dinamica-de-la-particula]] que la presión nace de una fuerza repartida sobre una superficie. De [[trabajo-energia-y-fuerzas-conservativas]], recuerda que la energía cinética mide la energía del movimiento de una masa. De [[sistemas-de-particulas-y-colisiones]], recuerda que en un choque elástico las partículas rebotan sin perder energía cinética. De [[teoria-de-errores-y-propagacion-de-incertidumbres]], recuerda que toda medida usa un instrumento calibrado con puntos de referencia conocidos.

Imagina una olla con agua hirviendo y una cuchara fría sumergida en ella. Al principio, las moléculas de agua golpean rápido y las del metal vibran más despacio. Esos choques pasan energía desde el agua hacia la cuchara hasta igualar su agitación. Si luego un termómetro calibrado marca lo mismo en dos recipientes separados, tampoco intercambiarían energía al tocarse.

El invariante central es la **equivalencia entre agitación microscópica y equilibrio térmico macroscópico**. La presión de un gas diluido surge del bombardeo continuo de sus moléculas contra las paredes. Cuanto más rápido golpean, mayor es la temperatura absoluta (medida desde el reposo térmico total).

![[assets/temperatura-gas-ideal-y-teoria-cinetica-escalas-y-cv.svg]]

## Formalismo Canónico

Primero clasificamos los sistemas, las variables y el Principio Cero junto con las escalas de temperatura y la dilatación. Luego construimos la ecuación de estado del gas ideal y la corrección de Van der Waals. Cerramos deduciendo la presión, la temperatura y la capacidad calorífica molar desde la mecánica molecular.

### 1. Sistemas, equilibrio y Principio Cero

En termodinámica se separa la porción de materia estudiada (**sistema**) del resto del universo (**entorno**) mediante una frontera:
- **Abierto / cerrado:** un sistema abierto intercambia materia y energía; uno cerrado mantiene su masa fija.
- **Aislado / en interacción:** un sistema aislado no intercambia ni materia ni energía con el entorno.
- **Homogéneo / heterogéneo:** uno homogéneo tiene una sola fase (mismo estado físico uniforme, como todo líquido); uno heterogéneo mezcla varias fases (hielo y agua).

El estado macroscópico queda fijado por **variables de estado** medibles. Son **intensivas** si no dependen del tamaño del sistema (presión $p$, temperatura $T$, densidad). Son **extensivas** si se suman al unir copias (volumen $V$, masa $m$). También entra la cantidad de materia $n$ en *moles* (paquetes definidos en la sección 3).

Un sistema alcanza el **equilibrio termodinámico** cuando sus variables dejan de cambiar con el tiempo. Una **ecuación de estado** es la relación matemática fija entre sus variables en equilibrio. Una **función de estado** depende solo del estado actual, no del camino seguido para alcanzarlo.

Un **proceso** une dos estados de equilibrio. Es **reversible** (cuasiestático y sin rozamientos) si avanza tan lento que pasa por equilibrios intermedios; si no, es **irreversible**. Cuando el estado final coincide con el inicial, el proceso forma un **ciclo**.

> [!important] Principio Cero de la Termodinámica
> Supón que el sistema $A$ está en equilibrio térmico con $C$. Si un sistema $B$ también lo está con $C$, entonces $A$ y $B$ lo están entre sí.

Este principio ofrece la **definición operativa de la temperatura**: $C$ actúa como termómetro. Todos los sistemas en equilibrio térmico mutuo comparten una misma variable intensiva escalar llamada temperatura $T$.

### 2. Escalas termométricas y dilatación térmica

Para medir $T$ se elige una propiedad física $X(T)$ que cambie de forma regular con la temperatura. Ejemplos habituales son la longitud de una varilla, el volumen de un líquido o la presión de un gas a volumen constante. Con variación lineal $X = aT + b$, bastan dos puntos fijos: fusión del hielo y ebullición del agua a una atmósfera ($1\text{ atm} = 1{,}01325\times 10^5\text{ Pa}$, pascales).

En un **termómetro de gas a volumen constante**, se registra la presión $p$ a distintas temperaturas. Al prolongar las rectas hasta $p = 0$ en gases diluidos distintos, todas convergen en $-273{,}15\,^\circ\text{C}$. Ese límite define el **cero absoluto** y la escala en **kelvin** ($\text{K}$), unidad del Sistema Internacional (SI).

> [!note] Conversión entre escalas de temperatura
> Sean $T_{\text{K}}$ en kelvin, $t_{\text{C}}$ en Celsius ($^\circ\text{C}$) y $t_{\text{F}}$ en Fahrenheit ($^\circ\text{F}$). Un salto de $1\text{ K}$ iguala a $1\,^\circ\text{C}$ ($\Delta T_{\text{K}} = \Delta t_{\text{C}}$) y $\Delta t_{\text{F}} = \frac{9}{5}\,\Delta t_{\text{C}}$.

$$
T_{\text{K}} = t_{\text{C}} + 273{,}15, \qquad t_{\text{F}} = \frac{9}{5}\,t_{\text{C}} + 32
$$

| Punto de referencia (a $1\text{ atm}$) | Kelvin ($\text{K}$) | Celsius ($^\circ\text{C}$) | Fahrenheit ($^\circ\text{F}$) |
| :--- | :--- | :--- | :--- |
| Cero absoluto | $0$ | $-273{,}15$ | $-459{,}67$ |
| Fusión del hielo | $273{,}15$ | $0$ | $32$ |
| Ebullición del agua | $373{,}15$ | $100$ | $212$ |

Al cambiar $T$, los sólidos y líquidos suelen variar su tamaño (**dilatación térmica**). Para cambios moderados, una varilla de longitud inicial $L_0$ y un cuerpo de volumen inicial $V_0$ cumplen:

$$
\Delta L = \alpha L_0 \Delta T, \qquad \Delta V = \beta V_0 \Delta T
$$

Aquí $\alpha$ es el coeficiente de dilatación lineal y $\beta$ el volumétrico (en $\text{K}^{-1}$). En un sólido isótropo (iguales propiedades en toda dirección), $\beta \approx 3\alpha$. Si además varía la presión en $\Delta p$, su volumen cumple $V \approx V_0\bigl(1 + \beta\Delta T - \kappa\Delta p\bigr)$. El coeficiente $\kappa$ (en $\text{Pa}^{-1}$) es la **compresibilidad isotérmica**: mide cuánto se encoge el sólido al comprimirlo a temperatura constante.

### 3. Ecuación de estado del gas ideal y gas real

Para contar partículas a escala cotidiana usamos el **mol**. Un mol contiene el número de Avogadro $N_A = 6{,}022\times 10^{23}\text{ moléculas/mol}$ (átomos en $12\text{ g}$ de carbono-12). Con $N$ moléculas, masa total $m_{\text{tot}}$ y masa molar $M$ (masa de un mol, en $\text{kg/mol}$ en el SI), resulta $n = \frac{N}{N_A} = \frac{m_{\text{tot}}}{M}$.

El modelo de **gas ideal** (o perfecto) supone moléculas puntuales sin fuerzas entre sí, salvo en choques instantáneos. Describe bien cualquier gas real cuando está **diluido** (baja densidad y lejos de condensarse en líquido).

> [!important] Ecuación de estado del gas ideal
> Para $n$ moles ($N$ moléculas) a presión $p$ ($\text{Pa}$), volumen $V$ ($\text{m}^3$) y temperatura absoluta $T$ ($\text{K}$), vale $pV = nRT = Nk_B T$. Aquí $k_B = 1{,}381\times 10^{-23}\text{ J/K}$ (julios por kelvin) es la **constante de Boltzmann**. La **constante de los gases** es $R = N_A k_B = 8{,}314\text{ J/(mol}\cdot\text{K)}$ (equivale a $0{,}08206\text{ atm}\cdot\text{L/(mol}\cdot\text{K)}$ o $1{,}986\text{ cal/(mol}\cdot\text{K)}$ con $1\text{ cal} = 4{,}186\text{ J}$).

Fijando $n$ y una de las tres variables, se recuperan las leyes experimentales clásicas:
- **Ley de Boyle-Mariotte ($T$ constante, proceso isotermo):** $pV = \text{cte}$ (hipérbolas en el plano $p$-$V$).
- **Ley de Charles ($p$ constante):** $\frac{V}{T} = \text{cte}$.
- **Ley de Gay-Lussac ($V$ constante):** $\frac{p}{T} = \text{cte}$.

En **condiciones normales** ($p = 1\text{ atm}$, $T = 273{,}15\text{ K}$), un mol de gas ideal ocupa un **volumen molar** $V_m = 22{,}41\text{ L}$.

Si el gas se comprime o enfría mucho, el modelo ideal falla. Las moléculas ocupan espacio propio y se atraen débilmente entre sí. La **ecuación de Van der Waals** corrige ambos efectos con dos constantes positivas propias de cada gas ($a$ y $b$):

$$
\left(p + \frac{an^2}{V^2}\right)(V - nb) = nRT
$$

El término $nb$ (**covolumen**) resta el espacio bloqueado por las propias moléculas. El término $\frac{an^2}{V^2}$ compensa la caída de presión causada por la atracción intermolecular. Cuando la densidad molar $\frac{n}{V}$ es muy pequeña, ambos ajustes se desvanecen y vuelve $pV = nRT$.

### 4. Teoría cinética molecular del gas ideal

Consideramos $N$ moléculas idénticas de masa $m$ en un cubo de volumen $V$ con paredes rígidas. Aplicamos las leyes de Newton con choques elásticos contra las paredes y sin fuerzas entre moléculas.

Tomemos una molécula cuya componente horizontal de velocidad es $v_x$. Al rebotar en la pared perpendicular al eje $X$, su velocidad pasa a $-v_x$. Su **momento lineal** (masa por velocidad; aquí lo llamamos $p_x$ para no confundirlo con la presión $p$) cambia en $\Delta p_x = -2mv_x$. Por [[sistemas-de-particulas-y-colisiones]], la pared recibe un impulso $+2mv_x$.

En un instante muy corto $dt$, solo llegan a la pared de área $A$ las moléculas del prisma $A|v_x|\,dt$. De ellas choca la mitad (las que se acercan). Para un grupo con rapidez horizontal $|v_x|$, el número de choques es $\frac{1}{2}\frac{N}{V}A|v_x|\,dt$. Calculamos la fuerza media $F_x$ (impulso entre $dt$), dividimos por $A$ y promediamos sobre todas las moléculas (indicado con barra):

$$
p = \frac{F_x}{A} = \frac{1}{A}\frac{\left(\frac{1}{2}\frac{N}{V} A |v_x|\,dt\right)(2m|v_x|)}{dt} = \frac{N}{V} m \overline{v_x^2}
$$

Como el movimiento no privilegia ninguna dirección, $\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2}$. La **rapidez** $v$ (tamaño o módulo de la velocidad) cumple $\overline{v^2} = \overline{v_x^2} + \overline{v_y^2} + \overline{v_z^2} = 3\overline{v_x^2}$, luego $\overline{v_x^2} = \frac{1}{3}\overline{v^2}$. Definimos la energía cinética media de traslación como $\overline{K}_{\text{tras}} = \frac{1}{2}m\overline{v^2}$. Sustituyendo:

$$
pV = \frac{1}{3} N m \overline{v^2} = \frac{2}{3} N \left(\frac{1}{2} m \overline{v^2}\right) = \frac{2}{3} N \overline{K}_{\text{tras}}
$$

Comparando con $pV = Nk_B T$ surge el significado microscópico de la temperatura absoluta:

> [!important] Temperatura y rapidez cuadrática media
> La energía cinética media de traslación de cada molécula es proporcional a $T$, sin importar su masa. En la rapidez cuadrática media $v_{\text{rms}}$ (del inglés *root-mean-square*), la masa molar $M$ debe ir en $\text{kg/mol}$ para obtener $\text{m/s}$.

$$
\overline{K}_{\text{tras}} = \frac{1}{2} m \overline{v^2} = \frac{3}{2} k_B T, \qquad v_{\text{rms}} = \sqrt{\overline{v^2}} = \sqrt{\frac{3k_B T}{m}} = \sqrt{\frac{3RT}{M}}
$$

Para un mol de gas ideal monoatómico, la energía total guardada en las moléculas (**energía interna** $U$) es solo traslación: $U = \frac{3}{2}RT$.

### 5. Equipartición de la energía y capacidad calorífica molar

Un **grado de libertad** es cada modo independiente en que una molécula guarda energía cuadrática. Puede ser traslación ($\frac{1}{2}mv_x^2$) o giro ($\frac{1}{2}I_y\omega_y^2$, con inercia $I_y$ y giro angular $\omega_y$). También vibración tipo muelle ($\frac{1}{2}kx^2$, constante $k$ y estiramiento $x$). El **teorema de equipartición de la energía** asigna $\frac{1}{2}k_B T$ por molécula ($\frac{1}{2}RT$ por mol) a cada grado de libertad clásico activo.

La **capacidad calorífica molar a volumen constante** $C_V$ mide el calor necesario para subir $1\text{ K}$ un mol a volumen fijo ($C_V = \frac{1}{n}\frac{dU}{dT}$). Cuantos más grados de libertad existan, más energía requiere el mismo $\Delta T$.

| Sistema ideal | Modos activos ($f$) | Energía interna molar $U/n$ | $C_V$ teórico |
| :--- | :--- | :--- | :--- |
| Gas monoatómico ($\text{He}, \text{Ar}$) | $3$ traslación | $\frac{3}{2}RT$ | $\frac{3}{2}R \approx 12{,}47\text{ J/(mol}\cdot\text{K)}$ |
| Gas diatómico rígido ($\text{N}_2, \text{O}_2$ a $\sim 300\text{ K}$) | $3$ trasl. + $2$ rotación | $\frac{5}{2}RT$ | $\frac{5}{2}R \approx 20{,}79\text{ J/(mol}\cdot\text{K)}$ |
| Gas diatómico con vibración (alta $T$) | $3$ trasl. + $2$ rot. + $2$ vibr. | $\frac{7}{2}RT$ | $\frac{7}{2}R \approx 29{,}10\text{ J/(mol}\cdot\text{K)}$ |
| Sólido cristalino (**ley de Dulong-Petit**) | $3$ cinét. + $3$ elásticos = $6$ | $3RT$ | $3R \approx 24{,}94\text{ J/(mol}\cdot\text{K)}$ |

En una molécula diatómica lineal, el giro sobre el eje que une ambos átomos presenta una resistencia al giro casi nula y no cuenta. Además, la mecánica cuántica impide activar un modo hasta que la energía térmica $k_B T$ supera su paquete mínimo de energía. Por eso, a temperatura ambiente, la vibración sigue apagada y el aire actúa con $f = 5$ ($C_V = \frac{5}{2}R$).

**Ejemplo resuelto (nitrógeno $\text{N}_2$ a $27\,^\circ\text{C}$):** usamos $M = 28{,}0\text{ g/mol} = 0{,}0280\text{ kg/mol}$ y $T = 27 + 273{,}15 = 300{,}15\text{ K}$.

1. *Rapidez cuadrática media:*

$$
v_{\text{rms}} = \sqrt{\frac{3 \cdot 8{,}314 \cdot 300{,}15}{0{,}0280}} \approx 517\text{ m/s}
$$

2. *Energía interna de $n = 2{,}0\text{ mol}$:* como el $\text{N}_2$ es diatómico a temperatura ambiente ($f = 5$),

$$
U = 2{,}0 \cdot \frac{5}{2} \cdot 8{,}314 \cdot 300{,}15 \approx 12{,}48\text{ kJ}
$$

3. *Gas ideal frente a Van der Waals:* en $V = 0{,}050\text{ m}^3$ ($50\text{ L}$), la presión ideal vale $p_{\text{id}} = \frac{2{,}0 \cdot 8{,}314 \cdot 300{,}15}{0{,}050} \approx 99{,}82\text{ kPa}$ ($\approx 0{,}985\text{ atm}$). Para el $\text{N}_2$, $a = 0{,}1408\text{ Pa}\cdot\text{m}^6/\text{mol}^2$ y $b = 3{,}913\times 10^{-5}\text{ m}^3/\text{mol}$. Despejando $p_{\text{VdW}} = \frac{nRT}{V - nb} - \frac{an^2}{V^2}$:

$$
p_{\text{VdW}} = \frac{4990{,}89}{0{,}050 - 7{,}83\times 10^{-5}} - \frac{0{,}1408 \cdot 4}{0{,}0025} \approx 99{,}974 - 0{,}225 \approx 99{,}75\text{ kPa}
$$

A presión atmosférica, la desviación es inferior al $0{,}1\,\%$, así que el modelo ideal funciona muy bien.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con temperatura, gases y teoría cinética
> - **Usar grados Celsius en $pV = nRT$ o $v_{\text{rms}}$:** siempre que $T$ multiplique o divida ($pV = nRT$, $p/T = \text{cte}$, $U \propto T$), **debe ir en kelvin**. Usar $0\,^\circ\text{C}$ daría presión nula o divisiones por cero absurdas.
> - **Confundir $\text{g/mol}$ con $\text{kg/mol}$:** en $v_{\text{rms}} = \sqrt{3RT/M}$ con $R$ en unidades del SI, olvidar pasar $M$ a $\text{kg/mol}$ multiplica el error por $\sqrt{1000} \approx 31{,}6$.
> - **Creer que $40\,^\circ\text{C}$ es el doble de agitación que $20\,^\circ\text{C}$:** en kelvin solo sube de $293\text{ K}$ a $313\text{ K}$ (apenas un $6{,}8\,\%$).
> - **Usar gas ideal a alta presión o cerca de la condensación:** si $V - nb$ se acerca a $nb$, o la atracción molecular iguala a la agitación térmica $k_B T$, usa Van der Waals o tablas experimentales.
> - **Ignorar efectos cuánticos en equipartición:** la teoría clásica predice $C_V = \frac{7}{2}R$ en diatómicos y $3R$ en sólidos a toda temperatura. En realidad, al enfriar se "congelan" modos de vibración o rotación y $C_V$ baja.

## Perspectivas del Grado y Archivo

- **Física General 2 (ETSIT-UPM):** abre el camino hacia [[calor-primer-principio-y-procesos-termodinamicos]] y las prácticas de Boyle-Mariotte y Gay-Lussac. Algunos textos escriben $p = \rho R_e T$, donde $\rho$ es la densidad del gas y $R_e = R/M$ la constante específica.
- **Ruido térmico en Telecomunicación:** la equipartición reaparece como **ruido térmico de Johnson-Nyquist**. Dentro de un rango de frecuencias de trabajo (ancho de banda $B$), la agitación electrónica genera una potencia de ruido $P_N = k_B T B$. Ese suelo térmico limita la **relación señal-ruido** (cuánto sobresale la señal útil frente al ruido) en receptores.
- **Física del Estado Sólido y Física General 1:** Dulong-Petit modela cada átomo de un cristal como tres muelles ideales independientes (osciladores armónicos), enlazando con la fuerza elástica de [[leyes-de-newton-y-dinamica-de-la-particula]].

## Conceptos Relacionados

- [[leyes-de-newton-y-dinamica-de-la-particula]] — Aporta el concepto de fuerza, presión y elasticidad usados en el modelo de choques y en los sólidos de Dulong-Petit.
- [[trabajo-energia-y-fuerzas-conservativas]] — Proporciona la energía cinética y la energía potencial elástica repartidas entre los modos de átomos y sólidos.
- [[sistemas-de-particulas-y-colisiones]] — Fundamenta los choques elásticos contra las paredes que deducen la presión microscópica del gas ideal.
- [[teoria-de-errores-y-propagacion-de-incertidumbres]] — Enmarca la calibración experimental de termómetros y la validez empírica de las leyes de Boyle y Gay-Lussac.
- [[calor-primer-principio-y-procesos-termodinamicos]] — Continúa esta nota combinando la energía interna $U(T)$ y $C_V$ con el calor, el trabajo de expansión o compresión y los procesos elementales.
- [[segundo-principio-maquinas-termicas-y-carnot]] — Usa la escala absoluta en kelvin y el gas ideal para fijar el rendimiento máximo del ciclo de Carnot.
- [[entropia-desigualdad-de-clausius-y-orden-microscopico]] — Reutiliza la constante de Boltzmann $k_B$ y el gas ideal para vincular la entropía con la multiplicidad microscópica.
- [[map-fisica-fg2]] — Abre el bloque de Termodinámica dentro del mapa de Física General 2.

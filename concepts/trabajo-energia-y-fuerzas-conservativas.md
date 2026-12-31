---
area: fisica
subarea: mecanica-y-metrologia
secondary_areas:
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - trabajo mecánico
  - energía cinética
  - teorema de la energía cinética
  - teorema de las fuerzas vivas
  - fuerzas conservativas
  - energía potencial
  - energía mecánica
  - conservación de la energía mecánica
  - potencia mecánica
  - velocidad de escape
  - gradiente de potencial
prerequisites:
  - "[[leyes-de-newton-y-dinamica-de-la-particula]]"
  - "[[cinematica-vectorial-y-movimientos-fundamentales]]"
  - "[[integral-de-riemann-y-aplicaciones]]"
  - "[[teorema-fundamental-y-tecnicas-de-integracion]]"
  - "[[producto-interno-norma-y-cauchy-schwarz]]"
updated: 2026-12-25
---

# Trabajo, Energía y Fuerzas Conservativas

Esta nota reformula la dinámica de Física General 1 mediante cantidades escalares (números sin dirección) en lugar de vectores. Cuando la fuerza cambia con la posición o el camino es curvo, resolver las leyes de Newton de [[leyes-de-newton-y-dinamica-de-la-particula]] se vuelve laborioso. Integrando la fuerza a lo largo del desplazamiento ([[integral-de-riemann-y-aplicaciones]], [[producto-interno-norma-y-cauchy-schwarz]]) obtenemos el trabajo y la energía cinética. Así desbloqueamos la conservación de la energía mecánica y preparamos el salto hacia los sistemas de partículas y el potencial eléctrico.

## Intuición e Invariante

El trabajo mide cuánta energía transfiere una fuerza al empujar un cuerpo a lo largo de un recorrido. La energía mecánica suma la energía del movimiento (cinética) y la energía almacenada por la posición (potencial). Cuando solo actúan fuerzas sin pérdida, ese total permanece constante.

Recuerda de [[leyes-de-newton-y-dinamica-de-la-particula]] que la fuerza neta acelera la masa en la dirección donde apunta. Recuerda de [[cinematica-vectorial-y-movimientos-fundamentales]] que la velocidad une un pequeño desplazamiento con el intervalo de tiempo transcurrido. De [[producto-interno-norma-y-cauchy-schwarz]], recuerda que el producto escalar mide cuánto se alinean dos flechas y vale cero si son perpendiculares. De [[integral-de-riemann-y-aplicaciones]] y [[teorema-fundamental-y-tecnicas-de-integracion]], recuerda que la integral acumula pequeños aportes y deshace la derivación.

Imagina sostener una maleta pesada inmóvil en el aire durante diez minutos, o caminar con ella por un pasillo perfectamente llano a velocidad constante. Tus músculos se cansan, pero en física la fuerza vertical sobre la maleta no hace ningún **trabajo mecánico**: no hay desplazamiento hacia arriba. En cambio, al subir la maleta por una escalera, vences su peso y almacenas energía gravitatoria que se liberaría de golpe si la soltaras.

El invariante central es el **balance escalar de energía**. En un sistema aislado con fuerzas **conservativas** (solo importan el punto inicial y el final, no el rodeo), la energía total no cambia. Solo alterna entre movimiento y posición almacenada. Si aparece rozamiento, la diferencia escapa como calor y deformación interna.

![[assets/trabajo-energia-y-fuerzas-conservativas-curva-potencial.svg]]

## Formalismo Canónico

Definimos el trabajo y la potencia para conectar después la segunda ley de Newton con la energía cinética. A continuación distinguimos las fuerzas conservativas, introducimos la energía potencial y demostramos cómo leer sus gráficas para hallar equilibrios y zonas accesibles.

### 1. Trabajo mecánico y potencia

Un desplazamiento diminuto $d\vec{r}$ bajo una fuerza $\vec{F}$ realiza un trabajo elemental $dW = \vec{F}\cdot d\vec{r}$ (producto escalar). Una **integral de línea** acumula estos aportes por la ruta curva $C$ desde $A$ hasta $B$:

$$
W_{A\to B} = \int_C \vec{F}\cdot d\vec{r}
$$

Si $\vec{F}$ (módulo $F$) es constante y el desplazamiento recto $\Delta\vec{r}$ (distancia $\Delta r$) forma ángulo $\theta$ con $\vec{F}$, resulta $W = \vec{F}\cdot\Delta\vec{r} = F\,\Delta r\cos\theta$. Su unidad en el Sistema Internacional es el **julio** ($\text{J} = \text{N}\cdot\text{m}$). Según el ángulo $\theta$:
- **$\theta < 90^\circ$:** la fuerza empuja a favor y aporta energía ($W > 0$).
- **$\theta = 90^\circ$:** la fuerza es perpendicular (como la normal lisa o la componente centrípeta) y no realiza trabajo ($W = 0$).
- **$\theta > 90^\circ$:** la fuerza se opone (como el rozamiento) y extrae energía ($W < 0$).

La rapidez con la que se transfiere trabajo es la **potencia** (en **vatios**, $\text{W} = \text{J/s}$). La potencia media en un intervalo $\Delta t$ vale $P_m = \frac{W}{\Delta t}$. Como $d\vec{r} = \vec{v}\,dt$ para una partícula con velocidad instantánea $\vec{v}$, la **potencia instantánea** se reduce al producto escalar:

$$
P(t) = \frac{dW}{dt} = \vec{F}\cdot\vec{v}
$$

### 2. Energía cinética y teorema trabajo-energía

Partimos de la segunda ley de Newton con masa constante ($\vec{F}_{\text{neta}} = m\frac{d\vec{v}}{dt}$) e integramos el trabajo neto. Como $\vec{v}\cdot\vec{v} = v^2$, la regla de la cadena da $\frac{d}{dt}(\vec{v}\cdot\vec{v}) = 2\vec{v}\cdot\frac{d\vec{v}}{dt}$. Esto permite cambiar la variable de integración de tiempo $t$ a rapidez $v$ entre los puntos $A$ y $B$:

$$
W_{\text{neto}} = \int_{t_A}^{t_B} m\frac{d\vec{v}}{dt}\cdot\vec{v}\,dt = \int_{v_A}^{v_B} m v\,dv = \frac{1}{2}m v_B^2 - \frac{1}{2}m v_A^2
$$

Definimos la **energía cinética** (en julios) como $K = \frac{1}{2}mv^2 \ge 0$, que depende únicamente del módulo de la velocidad.

> [!important] Teorema del trabajo y la energía cinética (o de las fuerzas vivas)
> El trabajo de la fuerza neta (todas las fuerzas sumadas, con o sin rozamiento) iguala la variación de energía cinética: $W_{\text{neto}} = \Delta K = K_B - K_A$. Se cumple en todo marco inercial, incluso con fuerzas variables.

### 3. Fuerzas conservativas y energía potencial

Una fuerza $\vec{F}_c$ es **conservativa** cuando su trabajo entre dos puntos $A$ y $B$ **no depende del camino elegido**, sino solo de los extremos. De forma equivalente, su trabajo neto en cualquier bucle cerrado (representado por el círculo en $\oint$) vale cero:

$$
\oint \vec{F}_c\cdot d\vec{r} = 0
$$

Esta propiedad permite asignar a cada posición una **energía potencial** $U(\vec{r})$ (en julios) definida salvo una constante aditiva de referencia. El cambio de energía potencial entre dos puntos es el negativo del trabajo realizado por la fuerza conservativa:

$$
\Delta U = U_B - U_A = -W_{c,A\to B} = -\int_A^B \vec{F}_c\cdot d\vec{r}
$$

El signo menos refleja la intuición: si dejas caer un objeto, la gravedad hace trabajo positivo ($W_c > 0$) y su energía potencial *baja* ($\Delta U < 0$). Invirtiendo la integral mediante el Teorema Fundamental del Cálculo, la fuerza recupera la pendiente descendente de $U$:

$$
F_x = -\frac{dU}{dx} \quad (\text{1 dimensión}), \qquad \vec{F}_c = -\nabla U = -\left(\frac{\partial U}{\partial x}\hat{i} + \frac{\partial U}{\partial y}\hat{j} + \frac{\partial U}{\partial z}\hat{k}\right) \quad (\text{3 dimensiones})
$$

Aquí $\hat{i}, \hat{j}, \hat{k}$ son vectores unitarios sobre los ejes $X, Y, Z$. El símbolo $\nabla U$ (**gradiente** de $U$) reúne las derivadas parciales (derivar respecto a una coordenada fijando las otras dos). Apunta hacia donde $U$ crece más rápido, por lo que $-\nabla U$ empuja siempre "cuesta abajo" en el mapa de potencial.

En la tabla siguiente, $g$ es la gravedad cerca del suelo y $G$ la constante de gravitación universal. Las masas $M$ y $m$ distan $r$, y $\hat{u}_r$ apunta radialmente de $M$ hacia $m$:

| Fuerza conservativa | Energía potencial $U$ | Punto de referencia habitual ($U = 0$) |
| :--- | :--- | :--- |
| Peso constante ($\vec{P} = -mg\hat{j}$) | $U_g(y) = mgy$ | Nivel del suelo ($y = 0$) |
| Gravitación universal ($\vec{F}_G = -G\frac{Mm}{r^2}\hat{u}_r$) | $U_G(r) = -G\frac{Mm}{r}$ | Separación infinita ($r \to \infty$) |
| Elástica de Hooke ($F_e = -kx$) | $U_e(x) = \frac{1}{2}kx^2$ | Longitud natural del muelle ($x = 0$) |

Las fuerzas como el **rozamiento cinético** o el arrastre del aire son **no conservativas** ($\vec{F}_{nc}$). Cuanto más largo es el recorrido, más trabajo negativo acumulan. En un bucle cerrado nunca se anulan ($\oint \vec{F}_{nc}\cdot d\vec{r} < 0$).

### 4. Conservación de la energía mecánica y curvas de potencial

Separamos el trabajo neto en aportes conservativos y no conservativos: $W_{\text{neto}} = W_c + W_{nc} = \Delta K$. Como $W_c = -\Delta U$, pasamos $\Delta U$ al otro lado y definimos la **energía mecánica total** $E = K + U$:

> [!important] Teorema de conservación y variación de la energía mecánica
> En todo trayecto de una partícula vale $\Delta E = \Delta K + \Delta U = W_{nc}$. Si no actúan fuerzas no conservativas (o no hacen trabajo, como la normal perpendicular), la energía mecánica se conserva: $E = K_A + U_A = K_B + U_B = \text{cte}$.

Fijamos $U_G(\infty) = 0$ para lanzar una masa $m$ desde un planeta de masa $M$ y radio $R$. Escapa al infinito con rapidez final nula cuando $E = \frac{1}{2}mv_e^2 - G\frac{Mm}{R} = 0$. Así nace la **velocidad de escape** $v_e = \sqrt{\frac{2GM}{R}}$ (en la Tierra, $v_e \approx 11{,}2\text{ km/s}$, independiente de $m$).

En una dimensión sin rozamiento, fijada $E$, la rapidez sale de $K(x) = E - U(x) \ge 0$. La gráfica de $U(x)$ describe todo el movimiento usando la primera y segunda derivada ($U'(x)$ y $U''(x)$):
- **Zonas permitidas y prohibidas:** la partícula solo accede donde $E \ge U(x)$; si alcanza $E = U(x)$, se frena ($v = 0$) y regresa (**punto de retorno**).
- **Equilibrio estable:** mínimo local de $U(x)$ ($U'(x) = 0$ y $U''(x) > 0$). Si la apartas un poco, la fuerza $F_x = -U'(x)$ la devuelve al fondo del "pozo".
- **Equilibrio inestable:** máximo local de $U(x)$ ($U'(x) = 0$ y $U''(x) < 0$). La menor perturbación la expulsa de la cima.
- **Equilibrio indiferente:** tramo plano de $U(x)$ ($U'(x) = 0$ en todo un entorno). La fuerza sigue siendo nula tras un desplazamiento pequeño.

**Ejemplo resuelto (plano con rozamiento y muelle):** un bloque de masa $m = 2{,}0\text{ kg}$ baja desde el reposo por una rampa de altura $h = 1{,}5\text{ m}$ e inclinación $\theta = 30^\circ$. Toman valores $g = 9{,}8\text{ m/s}^2$ (gravedad) y $\mu_k = 0{,}20$ (rozamiento cinético). Al pie de la rampa (tramo llano sin rozamiento), comprime un muelle ideal de constante $k = 400\text{ N/m}$.

1. *Energía inicial y longitud:* fijamos $U_g = 0$ en el suelo. Entonces $E_A = mgh = 2{,}0 \cdot 9{,}8 \cdot 1{,}5 = 29{,}40\text{ J}$. La rampa mide $d = \frac{h}{\sin 30^\circ} = 3{,}0\text{ m}$.

2. *Trabajo del rozamiento:* la normal vale $N = mg\cos 30^\circ \approx 16{,}974\text{ N}$. El rozamiento cinético es $f_k = \mu_k N \approx 3{,}3948\text{ N}$, opuesto al avance ($\theta = 180^\circ$):

$$
W_{nc} = -f_k d = -3{,}3948 \cdot 3{,}0 \approx -10{,}18\text{ J}
$$

3. *Rapidez al pie ($B$):* aplicamos $K_B - E_A = W_{nc}$. Resulta $K_B = 29{,}40 - 10{,}18 = 19{,}22\text{ J}$ y $v_B = \sqrt{\frac{2 K_B}{m}} \approx 4{,}38\text{ m/s}$.

4. *Compresión del muelle ($C$):* el tramo llano no tiene rozamiento. Toda $K_B$ se convierte en energía elástica $\frac{1}{2}k x_{\max}^2 = K_B$:

$$
x_{\max} = \sqrt{\frac{2 \cdot 19{,}22}{400}} \approx 0{,}31\text{ m}
$$

No hizo falta calcular la aceleración variable durante el frenado del muelle: los balances energéticos enlazan directamente el inicio y el final.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con trabajo y energía
> - **Confundir signo del trabajo con signo de la variación de potencial:** la fuerza conservativa realiza un trabajo $W_c = -\Delta U$, no $+\Delta U$. Si un muelle se estira, su energía elástica *sube*, porque la fuerza del muelle frena al estiramiento ($W_c < 0$).
> - **Mezclar $W_c$ y $\Delta U$ en la misma ecuación:** si ya incluiste la gravedad en $U_g = mgy$, no vuelvas a sumar $W_g$ en $W_{nc}$ o contarás dos veces la misma interacción.
> - **Olvidar el carácter no conservativo del rozamiento en bucles:** en un camino de ida y vuelta sobre una mesa áspera, $\Delta U = 0$ pero $W_{nc} < 0$; nunca asumas $\Delta E = 0$.
> - **Usar $U_g = mgy$ en órbitas espaciales:** $mgy$ supone gravedad $g$ constante cerca del suelo. A grandes altitudes cambia la distancia al centro terrestre y debe usarse $U_G = -G\frac{Mm}{r}$.
> - **Esperar que la energía dé el tiempo:** la conservación de $E$ calcula rapideces y compresiones al instante, pero borra la dirección de la velocidad y el tiempo empleado. Para conocer $t$, debes volver a la cinemática o integrar $dt = dx/v(x)$.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** aplica el mismo esquema de integral de línea y fuerza conservativa en Electrostática. Cambia la masa $m$ por carga $q$ y la energía potencial por el **potencial eléctrico** $V = U/q$. Así, el campo eléctrico $\vec{E}$ y el tramo de ruta $d\vec{l}$ cumplen $\vec{E} = -\nabla V$ y $\oint \vec{E}\cdot d\vec{l} = 0$.
- **Análisis de Circuitos:** extiende la potencia instantánea $P = \vec{F}\cdot\vec{v}$ a potencia eléctrica $p(t) = v(t)i(t)$ (tensión por corriente) en [[variables-electricas-y-elementos-basicos]]. Además, la energía en condensadores ($\frac{1}{2}Cv^2$, capacidad $C$) y bobinas ($\frac{1}{2}Li^2$, inductancia $L$) equivale a un muelle y una masa móvil.
- **Mecánica Analítica y Señales:** la idea de clasificar sistemas mediante su energía total enlaza con la clasificación de señales de energía y potencia en [[energia-potencia-y-parametros-de-senal]].

## Conceptos Relacionados

- [[leyes-de-newton-y-dinamica-de-la-particula]] — Aporta la segunda ley de Newton que, al integrarse sobre el recorrido, demuestra el teorema del trabajo y la energía cinética.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Proporciona el vector velocidad y la relación $d\vec{r} = \vec{v}\,dt$ usados en la potencia instantánea y en la energía cinética.
- [[integral-de-riemann-y-aplicaciones]] — Formaliza la integral definida y la acumulación de aportes infinitesimales que extienden $W = F\Delta x$ a fuerzas variables sobre curvas.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Justifica la equivalencia inversa entre integrar una fuerza conservativa y recuperar la fuerza como pendiente negativa de $U$.
- [[producto-interno-norma-y-cauchy-schwarz]] — Expresa el trabajo $dW = \vec{F}\cdot d\vec{r}$ y la potencia $P = \vec{F}\cdot\vec{v}$ como proyecciones escalares que se anulan cuando fuerza y movimiento son perpendiculares.
- [[variables-electricas-y-elementos-basicos]] — Traslada el trabajo por unidad de carga a tensión eléctrica y la potencia mecánica a $p(t) = v(t)i(t)$.
- [[energia-potencia-y-parametros-de-senal]] — Generaliza el balance entre energía total acumulada y potencia instantánea para clasificar señales continuas y discretas en telecomunicaciones.
- [[sistemas-de-particulas-y-colisiones]] — Contrasta la conservación de la energía mecánica con las pérdidas de energía cinética interna en choques inelásticos y el teorema de König.
- [[dinamica-del-solido-rigido-y-rotacion]] — Añade la energía cinética de rotación al balance energético total para estudiar sólidos rígidos que ruedan sin deslizar.
- [[potencial-electrico-y-campo-conservativo]] — Aplica exactamente el mismo esquema de integral de camino, energía potencial y gradiente negativo al campo electrostático para definir el potencial eléctrico $V = U/q$.
- [[temperatura-gas-ideal-y-teoria-cinetica]] — Conecta la energía cinética y la energía potencial elástica con el reparto térmico entre los grados de libertad de gases y sólidos.
- [[calor-primer-principio-y-procesos-termodinamicos]] — Amplía el balance mecánico de trabajo y energía incorporando el calor y la energía interna microscópica mediante el Primer Principio.
- [[movimiento-armonico-simple-y-pendulos]] — Aplica la conservación de la energía mecánica y la aproximación parabólica en torno a un mínimo de potencial para caracterizar osciladores armónicos.
- [[superposicion-de-oscilaciones-y-figuras-de-lissajous]] — Muestra el potencial radial $\frac{1}{2}kr^2$ de la fuerza central isótropa que aparece al combinar dos MAS perpendiculares de igual frecuencia.
- [[oscilaciones-amortiguadas-forzadas-y-resonancia]] — Usa el balance entre potencia externa aportada y potencia disipada por rozamiento para analizar el decaimiento y la resonancia en energía.
- [[energia-intensidad-sonido-y-efecto-doppler]] — Extiende el balance de energía y potencia mecánica al flujo de energía por unidad de área (intensidad) en ondas mecánicas y acústicas.
- [[map-fisica-fg1]] — Completa el estudio escalar de la partícula en Física General 1 antes de pasar a sistemas de partículas y sólido rígido.

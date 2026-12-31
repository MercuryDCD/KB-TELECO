---
area: matematicas
subarea: calculo-diferencial-e-integral
secondary_areas:
  - senales-y-sistemas
  - circuitos-y-electronica
  - fisica
sources:
  - calculo
status: seed
aliases:
  - integral de Riemann
  - integral definida
  - sumas de Darboux
  - suma inferior y suma superior
  - criterio de integrabilidad de Riemann
  - función de Dirichlet
  - longitud de arco
prerequisites:
  - "[[numeros-reales-supremo-y-cardinalidad]]"
  - "[[limites-de-funciones-y-entornos]]"
  - "[[continuidad-y-teoremas-sobre-intervalos]]"
  - "[[derivabilidad-recta-tangente-y-reglas]]"
updated: 2026-12-25
---

# Integral de Riemann y Aplicaciones

Esta nota abre el bloque de integración de Cálculo usando las cotas de [[numeros-reales-supremo-y-cardinalidad]] y la continuidad de [[continuidad-y-teoremas-sobre-intervalos]]. Al medir el área bajo una curva irregular o la energía de una señal, no basta multiplicar base por altura. La altura cambia en cada punto. La **integral de Riemann** resuelve ese límite encerrando el área entre rectángulos inferiores y superiores cada vez más estrechos. Con esta base decidimos qué funciones tienen área definida, medimos la **longitud de arco** de una curva y abrimos paso a [[teorema-fundamental-y-tecnicas-de-integracion]].

## Intuición e Invariante

La integral de Riemann mide el área con signo de una curva acotada (que no se dispara hacia infinito) cortando su base en franjas estrechas. En cada franja construye un rectángulo por debajo de la curva y otro por encima. Si al afinar los cortes el hueco entre ambos se reduce a cero, ese valor común es la integral definida.

Recuerda de [[numeros-reales-supremo-y-cardinalidad]] que el **supremo** es la menor cota superior de un conjunto acotado y el **ínfimo** su mayor cota inferior. De [[continuidad-y-teoremas-sobre-intervalos]], recuerda que una función continua no tiene saltos ni huecos en un tramo cerrado. De [[derivabilidad-recta-tangente-y-reglas]], recuerda que la derivada mide la pendiente instantánea de una curva suave.

Imagina que quieres hallar el área bajo una rampa recta. La rampa sube desde altura cero en el origen hasta altura uno en la posición uno. Si divides la base en cuatro franjas iguales, los rectángulos inferiores suman $0{,}375$ y los superiores suman $0{,}625$. El margen entre ambos es $0{,}25$. Con cien franjas, ese margen baja a $0{,}01$ y ambas sumas aprietan el área exacta $0{,}5$.

El invariante central es una **acotación en tenaza independiente de los cortes elegidos**. Cualquier suma por defecto queda siempre por debajo de cualquier suma por exceso. Además, cambiar la función en un número finito de puntos nunca altera el área acumulada.

## Formalismo Canónico

Sea $\mathbb{R}$ el conjunto de los números reales, $\in$ (*pertenece a*), $\forall$ (*para todo*), $\exists$ (*existe*) e $\implies$ (*implica*). Consideramos un intervalo cerrado y acotado $[a, b]$ (que incluye los extremos $a < b$ y tiene longitud finita). Sea $f: [a, b] \to \mathbb{R}$ una función **acotada** (asigna a cada $x$ entre $a$ y $b$ un valor real $f(x)$ atrapado entre dos topes $m$ y $M$).

Para trocear la base $[a, b]$, definimos una **partición** $P$ como cualquier conjunto finito de puntos ordenados que incluye ambos extremos:

$$
P = \{t_0, t_1, \dots, t_n\}, \qquad a = t_0 < t_1 < \dots < t_{n-1} < t_n = b
$$

La partición divide $[a, b]$ en $n$ subintervalos $[t_{i-1}, t_i]$ de anchura $\Delta t_i = t_i - t_{i-1}$ ($i = 1, \dots, n$). Las anchuras pueden variar; si todas valen $\Delta t_i = \frac{b - a}{n}$, la partición se llama **regular**. El símbolo $\sum_{i=1}^{n}$ indica sumar los términos desde $i = 1$ hasta $n$, y $\inf$ / $\sup$ denotan el ínfimo y el supremo.

> [!important] Sumas de Darboux e integral de Riemann
> En cada franja $[t_{i-1}, t_i]$, define la altura inferior $m_i = \inf_{t \in [t_{i-1}, t_i]} f(t)$ y la superior $M_i = \sup_{t \in [t_{i-1}, t_i]} f(t)$. La **suma inferior** $L(f, P)$ y la **suma superior** $U(f, P)$ (de *lower* y *upper*) suman las áreas de esos rectángulos:
> - **Integral inferior:** $\underline{\int}_a^b f = \sup_P L(f, P)$ sobre todas las particiones $P$ de $[a, b]$.
> - **Integral superior:** $\overline{\int}_a^b f = \inf_P U(f, P)$ sobre todas las particiones $P$ de $[a, b]$.
> - **Integrabilidad:** $f$ es **integrable Riemann** en $[a, b]$ si $\underline{\int}_a^b f = \overline{\int}_a^b f$. Ese valor común se escribe $\int_a^b f$ o $\int_a^b f(x)\,dx$.

$$
L(f, P) = \sum_{i=1}^{n} m_i (t_i - t_{i-1}), \qquad U(f, P) = \sum_{i=1}^{n} M_i (t_i - t_{i-1})
$$

En $\int_a^b f(x)\,dx$, $a$ y $b$ son los **límites de integración** y $f$ es el **integrando**. La letra $x$ es una **variable muda**: cambiarla por $t$ o $u$ no altera el valor.

### Refinamiento y criterio $\varepsilon$ de integrabilidad

Añade un punto nuevo $u$ dentro del intervalo abierto $(t_{k-1}, t_k)$ (sin incluir los bordes) de una partición $P$. Esa franja se parte en dos mitades con nuevos ínfimos $m', m''$ y nuevos supremos $M', M''$. En ambas mitades, el ínfimo solo puede subir ($m_k \le m', m''$) y el supremo solo puede bajar ($M', M'' \le M_k$). Repitiendo esto punto a punto obtenemos el **lema de refinamiento**: si $P \subset Q$ ($Q$ incluye todos los puntos de $P$), entonces:

$$
L(f, P) \le L(f, Q) \le U(f, Q) \le U(f, P)
$$

Dadas dos particiones $P_1$ y $P_2$, su unión $Q = P_1 \cup P_2$ (el conjunto que reúne los puntos de ambas) refina a las dos. Así resulta $L(f, P_1) \le L(f, Q) \le U(f, Q) \le U(f, P_2)$. Toda suma inferior queda por debajo de toda suma superior. Por eso siempre existen las integrales inferior y superior y cumplen $m(b - a) \le \underline{\int}_a^b f \le \overline{\int}_a^b f \le M(b - a)$.

Calcular supremos e ínfimos sobre todas las particiones es inviable. El siguiente criterio sustituye esa búsqueda por una única partición suficientemente fina.

> [!important] Criterio $\varepsilon$ de integrabilidad de Riemann
> Sea $f: [a, b] \to \mathbb{R}$ acotada. Entonces $f$ es integrable en $[a, b]$ si y solo si, para cualquier margen de error $\varepsilon > 0$, existe una partición $P$ con $U(f, P) - L(f, P) < \varepsilon$.

$$
U(f, P) - L(f, P) = \sum_{i=1}^{n} (M_i - m_i)(t_i - t_{i-1}) < \varepsilon
$$

El factor $(M_i - m_i)$ mide la **oscilación** (recorrido vertical de la curva) en la franja $i$-ésima. La función es integrable cuando la suma de áreas de esas bandas de error se hace arbitrariamente pequeña.

![[assets/integral-de-riemann-y-aplicaciones-darboux-y-arco.svg]]

### Clases de funciones integrables y contraejemplos

Tres casos básicos muestran qué permite y qué bloquea la integrabilidad en $[a, b]$ ($a < b$):
- **Función constante $f(x) = k$:** en cada franja $m_i = M_i = k$. Así $L(f, P) = U(f, P) = k(b - a)$ para toda partición, y $\int_a^b k\,dx = k(b - a)$.
- **Salto en un punto aislado:** sea $f(c) = 1$ en un punto $c \in [a, b]$ y $f(x) = 0$ si $x \neq c$. Encierra $c$ en subintervalos de anchura total menor que $\varepsilon$. Resulta $L(f, P) = 0$ y $U(f, P) < \varepsilon$, luego $f$ es integrable con $\int_a^b f(x)\,dx = 0$.
- **Función de Dirichlet (no integrable):** define $D(x) = 1$ si $x \in \mathbb{Q}$ (racional) y $D(x) = 0$ si $x \notin \mathbb{Q}$ (irracional). Como toda franja contiene racionales e irracionales (densidad de $\mathbb{Q}$), siempre vale $m_i = 0$ y $M_i = 1$. Luego $L(D, P) = 0$ y $U(D, P) = b - a$, así que $U - L = b - a > 0$ para toda partición.

> [!tip] Familias amplias de funciones integrables en $[a, b]$
> 1. **Continuas:** toda función continua en $[a, b]$ es integrable en $[a, b]$.
> 2. **Acotadas con discontinuidades finitas:** si $f$ es acotada en $[a, b]$ y falla la continuidad solo en un número finito de puntos, es integrable. Esto incluye cualquier función continua a trozos con saltos.
> 3. **Monótonas:** toda función creciente o decreciente en $[a, b]$ es integrable, aunque tenga infinitos saltos numerables (enumerables uno a uno como $1, 2, 3, \dots$). Con una partición regular de $n$ pasos, $U - L = \frac{b - a}{n}|f(b) - f(a)| \to 0$.

Para probar que toda $f$ continua en $[a, b]$ es integrable, define las áreas acumuladas $L(x) = \underline{\int}_a^x f$ y $U(x) = \overline{\int}_a^x f$ para $x \in [a, b]$. Dado $h > 0$ con $x + h \le b$, sean $m_h$ y $M_h$ el ínfimo y supremo de $f$ en $[x, x + h]$. Se cumple $m_h h \le L(x + h) - L(x) \le M_h h$, y lo mismo para $U$. Dividiendo por $h$ y tomando $h \to 0^+$ (acercando $h$ a $0$ por valores positivos), la continuidad de $f$ fuerza $m_h, M_h \to f(x)$. Con el lado izquierdo análogo, $L$ y $U$ son continuas en $[a, b]$ y cumplen $L'(x) = U'(x) = f(x)$ en $(a, b)$. Como $(U - L)' = 0$ en $(a, b)$ y $U(a) = L(a) = 0$, el teorema del valor medio garantiza $U(b) = L(b)$.

### Propiedades estructurales de la integral definida

Sean $f$ y $g$ integrables en $[a, b]$ y $\alpha, \beta \in \mathbb{R}$. La integral definida respeta cinco reglas clave:

- **Linealidad:** $\alpha f + \beta g$ es integrable y $\int_a^b (\alpha f(x) + \beta g(x))\,dx = \alpha \int_a^b f(x)\,dx + \beta \int_a^b g(x)\,dx$.
- **Aditividad y orientación:** si $f$ es integrable en el menor intervalo cerrado que contiene a $a, b, c$ ($[\min\{a, b, c\}, \max\{a, b, c\}]$), vale $\int_a^b f = \int_a^c f + \int_c^b f$ sin importar su orden. Por convenio, $\int_a^a f = 0$ y $\int_b^a f = -\int_a^b f$.
- **Monotonía y acotación:** si $a \le b$ y $f(x) \le g(x)$ en $[a, b]$, entonces $\int_a^b f \le \int_a^b g$. En particular, $m \le f(x) \le M$ implica $m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$.
- **Área con signo y valor absoluto:** si $A_+$ es el área donde $f \ge 0$ y $A_-$ donde $f < 0$, entonces $\int_a^b f(x)\,dx = A_+ - A_-$. Además, $|f|$ es integrable, mide el área total $A_+ + A_- = \int_a^b |f(x)|\,dx$ y cumple $\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx$.
- **Continuidad del acumulador:** aunque $f$ tenga saltos, $F(x) = \int_a^x f(t)\,dt$ es siempre **continua** en $[a, b]$. Si $|f(t)| \le M$, entonces $|F(x) - F(y)| = \left|\int_y^x f(t)\,dt\right| \le M|x - y|$.

### Aplicación geométrica: longitud de arco

Para medir una curva suave entre dos puntos, la aproximamos con una poligonal de segmentos rectos cortos. Por el teorema de Pitágoras, cada segmento mide $\Delta s = \sqrt{(\Delta x)^2 + (\Delta y)^2}$. Al afinar la partición, la suma de esos tramos converge a una integral de Riemann.

> [!note] Fórmulas de longitud de arco para curvas con derivada continua
> - **Gráfica explícita $y = f(x)$:** si $f$ tiene derivada continua en $[a, b]$ (se escribe $f \in C^1([a, b])$), su longitud entre $x = a$ y $x = b$ ($a \le b$) sigue la primera fórmula inferior.
> - **Curva paramétrica $\gamma(t) = (x(t), y(t))$:** exige derivadas continuas de $x(t)$ e $y(t)$ en $[t_1, t_2]$ ($t_1 \le t_2$). Además, la parametrización debe ser **simple**: inyectiva en $(t_1, t_2)$, sin recorrer tramos hacia atrás (aunque pueda cerrarse en $\gamma(t_1) = \gamma(t_2)$). Esta segunda integral engloba el caso anterior tomando $x(t) = t$.

$$
L_{\text{gráfica}} = \int_a^b \sqrt{1 + [f'(x)]^2}\,dx, \qquad L_{\text{param}} = \int_{t_1}^{t_2} \sqrt{[x'(t)]^2 + [y'(t)]^2}\,dt
$$

**Ejemplos resueltos (sumas de Darboux y longitud de arco):**

1. *Calcula $\int_0^1 x\,dx$ por Darboux:* toma la partición regular $P_n = \{0, \frac{1}{n}, \dots, \frac{n}{n}\}$ con anchura $\Delta t_i = \frac{1}{n}$. Como $f(x) = x$ crece, en $\left[\frac{i-1}{n}, \frac{i}{n}\right]$ vale $m_i = \frac{i - 1}{n}$ y $M_i = \frac{i}{n}$. Usando $\sum_{i=1}^{n} i = \frac{n(n + 1)}{2}$:

$$
L(f, P_n) = \frac{1}{n}\sum_{i=1}^{n}\frac{i - 1}{n} = \frac{n - 1}{2n}, \qquad U(f, P_n) = \frac{1}{n}\sum_{i=1}^{n}\frac{i}{n} = \frac{n + 1}{2n}
$$

Su diferencia vale $U - L = \frac{1}{n}$, menor que $\varepsilon$ eligiendo $n > 1/\varepsilon$. Al hacer $n \to \infty$, ambas sumas tienden a $\frac{1}{2}$, luego $\int_0^1 x\,dx = \frac{1}{2}$.

2. *Arco de circunferencia:* toma la circunferencia de radio $r > 0$ y centro $(x_0, y_0)$. La parametrizamos como $x(t) = x_0 + r\cos t$ e $y(t) = y_0 + r\sin t$. Recorremos $t \in [\theta_1, \theta_2]$ con $0 \le \theta_2 - \theta_1 \le 2\pi$. Sus derivadas son $x'(t) = -r\sin t$ e $y'(t) = r\cos t$. Aplicando $\sin^2 t + \cos^2 t = 1$:

$$
L = \int_{\theta_1}^{\theta_2} \sqrt{(-r\sin t)^2 + (r\cos t)^2}\,dt = \int_{\theta_1}^{\theta_2} r\,dt = r(\theta_2 - \theta_1)
$$

Para una vuelta completa ($\theta_2 - \theta_1 = 2\pi$) recuperamos el perímetro $2\pi r$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes al aplicar la integral de Riemann
> - **Olvidar la acotación o el tramo finito:** la definición de Darboux solo vale para funciones **acotadas** en un intervalo **cerrado y acotado** $[a, b]$. Si la curva se dispara a infinito (como $1/\sqrt{x}$ en $0$) o el intervalo es infinito, debes usar [[integrales-impropias-y-convergencia]].
> - **Confundir área geométrica con integral con signo:** en $[-1, 2]$, $\int_{-1}^2 x\,dx = 2 - \frac{1}{2} = \frac{3}{2}$ resta el área negativa de la positiva. Para el área geométrica total integra $|f(x)|$, que da $\frac{5}{2}$.
> - **Invertir límites sin cambiar el signo:** se cumple $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$. Además, la monotonía $f \le g \implies \int_a^b f \le \int_a^b g$ exige $a \le b$.
> - **Aplicar longitud de arco con derivada no acotada:** en $y = \sqrt{x}$ sobre $[0, 1]$, la derivada $f'(x) = \frac{1}{2\sqrt{x}}$ tiende a $+\infty$ en $x = 0$. El integrando $\sqrt{1 + \frac{1}{4x}}$ deja de ser acotado y exige una integral impropia. Como alternativa limpia, reparametriza la curva como $x = y^2$ ($y \in [0, 1]$), cuya derivada $2y$ sí es continua.

Si $f$ es integrable en $[a, b]$, entonces $|f|$ también es integrable, pero el recíproco falla. Toma $g(x) = 1$ si $x \in \mathbb{Q}$ y $g(x) = -1$ si $x \notin \mathbb{Q}$: entonces $|g(x)| = 1$ es integrable, mientras que $g$ no lo es.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** las diapositivas escriben $L(f, P)$ y $U(f, P)$ para las sumas inferior y superior, mientras otros apuntes usan $s_P$ y $S_P$. Aquí fijamos $L(f, P)$ y $U(f, P)$ para evitar choques con el área o con las sumas parciales de series.
- **Señales y Sistemas (SSIT):** la integral definida calcula valor medio y energía en ventanas finitas ([[energia-potencia-y-parametros-de-senal]]). También define la **convolución** (combinar una señal con la respuesta retardada de un filtro, en [[sistemas-sli-respuesta-al-impulso-y-convolucion]]). Como los puntos aislados no cambian la integral, alterar una señal continua en instantes sueltos no modifica su energía ni la salida del sistema.
- **Circuitos y Electrónica:** la carga de un condensador $q(t_2) - q(t_1) = \int_{t_1}^{t_2} i(t)\,dt$ integra la corriente eléctrica $i(t)$. Lo mismo ocurre con el flujo en una bobina, aunque sus derivadas salten al conmutar ([[elementos-con-memoria-y-condiciones-iniciales]]). La continuidad del acumulador $F(x)$ explica por qué la tensión del condensador no salta ante corrientes acotadas.

## Conceptos Relacionados

- [[numeros-reales-supremo-y-cardinalidad]] — Aporta el axioma del supremo, los ínfimos y la densidad de los racionales. Sobre ellos se construyen las sumas de Darboux y la función de Dirichlet.
- [[limites-de-funciones-y-entornos]] — Proporciona el lenguaje de $\varepsilon$ y el paso al límite con los que el criterio de integrabilidad controla el error de las particiones.
- [[continuidad-y-teoremas-sobre-intervalos]] — Garantiza la integrabilidad de toda función continua en un intervalo compacto y aporta los extremos locales usados en las acotaciones.
- [[derivabilidad-recta-tangente-y-reglas]] — Fundamenta las derivadas $f'(x)$, $x'(t)$ e $y'(t)$ que aparecen en la fórmula de longitud de arco y en la demostración con $L'(x) = U'(x)$.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Sustituye el cálculo laborioso por particiones por la regla de Barrow, enlazando el área acumulada con la derivación.
- [[integrales-impropias-y-convergencia]] — Extiende la integral de Riemann cuando el intervalo de integración es infinito o el integrando deja de estar acotado.
- [[convergencia-puntual-y-uniforme-de-funciones]] — Establece cuándo el límite de las integrales de una sucesión o serie de funciones coincide con la integral de la función límite.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Aplica la continuidad de la integral acumulada para explicar por qué $v_C$ e $i_L$ no saltan bajo señales acotadas.
- [[energia-potencia-y-parametros-de-senal]] — Usa la integral definida sobre ventanas finitas para calcular valor medio, energía y potencia eficaz de señales continuas.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Calcula la salida de sistemas continuos integrando el producto desplazado de la entrada y la respuesta al impulso sobre tramos finitos o infinitos.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Aplica la integral de longitud de arco para calcular la distancia real recorrida $s(t) = \int \|\vec{v}(\tau)\|\,d\tau$ a lo largo de trayectorias curvas.
- [[leyes-de-newton-y-dinamica-de-la-particula]] — Expresa el impulso mecánico como el área neta bajo la curva fuerza-tiempo durante una interacción.
- [[trabajo-energia-y-fuerzas-conservativas]] — Acumula el trabajo mecánico de fuerzas variables a lo largo de una trayectoria y justifica el balance escalar de energía.
- [[sistemas-de-particulas-y-colisiones]] — Extiende la suma discreta del centro de masas a cuerpos continuos mediante $\frac{1}{M}\int \vec{r}\,dm$.
- [[dinamica-del-solido-rigido-y-rotacion]] — Formaliza el cálculo continuo del momento de inercia $I = \int r^2\,dm$ y del trabajo rotacional $\int \tau\,d\theta$.
- [[carga-ley-de-coulomb-y-campo-electrico]] — Acumula el campo creado por elementos continuos de carga $dq$ en hilos, espiras y discos.
- [[ley-de-gauss-y-flujo-electrico]] — Extiende la suma de aportes diferenciales a integrales de superficie y de volumen para evaluar flujo eléctrico y carga encerrada.
- [[ley-de-biot-savart-y-ley-de-ampere]] — Acumula el campo magnético creado por tramos de corriente en hilos, espiras y discos girando, y fundamenta la circulación de Ampère.
- [[calor-primer-principio-y-procesos-termodinamicos]] — Interpreta el trabajo de expansión o compresión $W = \int p\,dV$ como el área bajo la curva del diagrama $p$-$V$.
- [[entropia-desigualdad-de-clausius-y-orden-microscopico]] — Formaliza las integrales definidas $\Delta S = \int \delta Q_{\text{rev}}/T$ y el área de calor en el diagrama entrópico $T$-$S$.
- [[map-calculo]] — Abre el sexto y último bloque de Cálculo (Integración y Teorema Fundamental), formalizando el concepto de área y longitud antes de las técnicas de cálculo.

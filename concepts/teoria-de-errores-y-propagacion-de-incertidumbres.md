---
area: fisica
subarea: mecanica-y-metrologia
secondary_areas:
  - matematicas
sources:
  - fisica-fg1
status: seed
aliases:
  - teoría de errores
  - propagación de incertidumbres
  - error sistemático y aleatorio
  - precisión y exactitud
  - cifras significativas
  - desviación típica experimental
  - error típico de la media
  - ajuste lineal por mínimos cuadrados
  - recta de regresión
prerequisites:
  - "[[derivabilidad-recta-tangente-y-reglas]]"
  - "[[polinomio-de-taylor-e-infinitesimos]]"
  - "[[ortogonalidad-proyecciones-y-gram-schmidt]]"
updated: 2026-12-25
---

# Teoría de Errores y Propagación de Incertidumbres

Esta nota abre la física experimental en el grado y sustenta toda medición de laboratorio. Las fórmulas ideales asumen valores exactos, pero ningún sensor ni cronómetro entrega un número perfecto. Aquí convertimos cada lectura en un intervalo fiable, trasladamos ese margen a magnitudes calculadas y ajustamos rectas a datos ruidosos. Para ello usamos la sensibilidad local de [[derivabilidad-recta-tangente-y-reglas]], la aproximación recta local (linealización) de [[polinomio-de-taylor-e-infinitesimos]] y la mínima distancia de [[ortogonalidad-proyecciones-y-gram-schmidt]]. Esta base habilita experimentos como medir la gravedad en [[cinematica-vectorial-y-movimientos-fundamentales]] y caracteriza los instrumentos de electrónica.

## Intuición e Invariante

Medir una magnitud física nunca devuelve un número exacto, sino un intervalo donde cabe razonablemente el valor verdadero. La teoría de errores separa los fallos fijos del aparato de las fluctuaciones al azar. También calcula cómo se combinan al meter esas medidas en una fórmula.

Recuerda de [[derivabilidad-recta-tangente-y-reglas]] que la derivada mide cuánto cambia la salida al mover ligeramente la entrada. De [[polinomio-de-taylor-e-infinitesimos]], recuerda que cerca de un punto toda curva suave se comporta casi como una recta. De [[ortogonalidad-proyecciones-y-gram-schmidt]], recuerda que proyectar ortogonalmente (trazar una sombra perpendicular sobre un plano o recta) minimiza la suma de distancias al cuadrado.

Imagina que cronometras cinco veces la caída de una bola y obtienes $1{,}02$, $0{,}99$, $1{,}01$, $0{,}98$ y $1{,}00$ segundos. Las lecturas bailan alrededor de $1{,}00$ segundo por tus reflejos; son fluctuaciones al azar que se atenúan al promediar. Si el cronómetro arrancara siempre con $0{,}20$ segundos de adelanto, las lecturas seguirían muy juntas pero todas desplazadas. Repetir mil veces el experimento nunca arreglaría ese desfase fijo.

El invariante central es doble. Primero, **las incertidumbres aleatorias independientes se suman como catetos en Pitágoras** (en cuadratura). Nunca se suman en línea recta porque unas veces se refuerzan y otras se cancelan. Segundo, **repetir una medida mejora la precisión como la raíz cuadrada del número de ensayos**, pero jamás corrige un fallo sistemático del aparato.

![[assets/teoria-de-errores-y-propagacion-de-incertidumbres-diana-y-regresion.svg]]

## Formalismo Canónico

Formalizamos primero cómo clasificar y cuantificar el error de una lectura directa. Después establecemos el redondeo con cifras significativas, la propagación a magnitudes calculadas y el ajuste lineal por mínimos cuadrados. En lo que sigue, $\sum_{i=1}^{N}$ suma desde $i = 1$ hasta $N$, y $|a|$ denota el valor absoluto de $a$.

### 1. Exactitud, precisión, error absoluto y error relativo

Toda medida $x$ se expresa como un valor central más su **incertidumbre** (o cota de error absoluto) $\delta x > 0$, escrita $x \pm \delta x$. Si conocemos un valor de referencia $x_{\text{ref}}$, distinguimos dos métricas básicas (el símbolo $\Delta$ indica diferencia):

> [!note] Error absoluto, error relativo y tipos de error
> - **Error absoluto:** diferencia con unidades, $\Delta x = |x - x_{\text{ref}}|$. Cuando $x_{\text{ref}}$ se desconoce, trabajamos con la incertidumbre estimada $\delta x$.
> - **Error relativo:** cociente sin unidades (adimensional) $\varepsilon_r = \frac{\delta x}{|x|}$ (con $x \neq 0$), expresado a menudo en porcentaje ($100\,\varepsilon_r\,\%$). Permite comparar medidas de escalas muy distintas.
> - **Errores sistemáticos (afectan a la exactitud):** sesgos repetibles en el mismo sentido por mala calibración, error de cero (el aparato no marca cero en vacío) o una hipótesis omitida. Se combaten calibrando o corrigiendo el modelo, nunca promediando.
> - **Errores aleatorios o accidentales (afectan a la precisión):** variaciones impredecibles en ambos sentidos por ruido térmico (agitación microscópica por temperatura), vibraciones o reflejos. Se reducen tomando múltiples lecturas.

La **exactitud** mide cuán cerca cae el resultado del valor verdadero (poco error sistemático). La **precisión** mide cuán agrupadas caen las lecturas repetidas entre sí (poco error aleatorio). Un instrumento descalibrado puede ser muy preciso pero inexacto.

### 2. Medidas directas: incertidumbre instrumental y estadística

Una lectura directa tiene dos fuentes principales de incertidumbre:

1. **Incertidumbre instrumental o de tipo B ($\delta_{\text{inst}}$):** nace de la **resolución** (sensibilidad $s$, menor división legible) y de la tolerancia del fabricante. En laboratorios introductorios se toma la cota conservadora $\delta_{\text{inst}} = s$ (o $s/2$ si se aprecia media división analógica). En el estándar metrológico formal (guía GUM, *Guide to the Expression of Uncertainty in Measurement*), todo valor dentro de $s$ es equiprobable. Para una distribución uniforme de anchura $s$ (semianchura $a = s/2$), su dispersión equivalente (incertidumbre típica) vale $u_B = \frac{a}{\sqrt{3}} = \frac{s}{\sqrt{12}} = \frac{s}{2\sqrt{3}}$.
2. **Incertidumbre estadística o de tipo A ($u_A$):** si repetimos $N \ge 2$ medidas independientes $x_1, \dots, x_N$, tomamos como valor central su **media aritmética** $\bar{x}$. Medimos cuánto se dispersa cada lectura individual con la **desviación típica muestral** $s_x$. La incertidumbre del promedio se reduce según el **error típico de la media** $u_A(\bar{x})$:

$$
\bar{x} = \frac{1}{N}\sum_{i=1}^{N} x_i, \qquad s_x = \sqrt{\frac{1}{N - 1}\sum_{i=1}^{N}(x_i - \bar{x})^2}, \qquad u_A(\bar{x}) = \frac{s_x}{\sqrt{N}}
$$

Dividir por $N - 1$ (los **grados de libertad**, datos independientes tras fijar $\bar{x}$) evita subestimar la dispersión. Ese sesgo ocurriría al comparar frente a $\bar{x}$ en vez de la media verdadera desconocida. La incertidumbre combinada suma ambas contribuciones independientes en cuadratura:

$$
\delta x = \sqrt{u_A(\bar{x})^2 + \delta_{\text{inst}}^2}
$$

Cuando $u_A(\bar{x})$ y $\delta_{\text{inst}}$ difieren en más de un factor tres, la mayor domina el resultado. Por eso, en prácticas básicas se usa a veces el atajo $\delta x \approx \max(u_A(\bar{x}), \delta_{\text{inst}})$. Sin embargo, la suma cuadrática es siempre más consistente.

### 3. Cifras significativas y reglas de redondeo

Las **cifras significativas** abarcan desde el primer dígito no nulo por la izquierda hasta el último dígito confiable. Los ceros a la izquierda (como en $0{,}0045$, con dos cifras) solo colocan la coma. En cambio, los ceros a la derecha tras la coma (como en $2{,}00$, con tres cifras) sí indican precisión real.

> [!tip] Protocolo estándar para reportar $x = \bar{x} \pm \delta x$
> 1. **Conserva precisión intermedia:** calcula con al menos $2$ o $3$ dígitos extra para evitar acumular redondeos.
> 2. **Redondea primero la incertidumbre $\delta x$:** déjala con **una sola cifra significativa** (por ejemplo, $0{,}309 \to 0{,}3$). Como excepción estándar, conserva **dos cifras** cuando la primera sea $1$ (o $2$ seguida de dígito menor que $5$). Así evitas distorsionar la incertidumbre en más de un $20\,\%$ (por ejemplo, $0{,}13$ en lugar de $0{,}1$).
> 3. **Alinea el valor central $\bar{x}$:** redondea $\bar{x}$ hasta la **misma posición decimal** que la última cifra de $\delta x$. Escribe ambos números con igual potencia de diez y unidades, como $(9{,}86 \pm 0{,}13)\text{ m/s}^2$.

### 4. Propagación de incertidumbres en medidas indirectas

A menudo medimos variables directas $x_1, \dots, x_k$ (como altura y tiempo) y calculamos una magnitud indirecta $y = f(x_1, \dots, x_k)$ (como la gravedad). Para medir cuánto influye cada entrada por separado, usamos su **derivada parcial** $\frac{\partial f}{\partial x_i}$. Consiste en derivar $f$ respecto a $x_i$ tratando las demás variables como números fijos.

Sustituimos $f$ por su aproximación lineal de Taylor en el punto medido. Así, pequeñas variaciones $\Delta x_i$ desplazan la salida en $\Delta y \approx \sum_{i=1}^{k} \frac{\partial f}{\partial x_i}\Delta x_i$. Según cómo se combinen los signos de los errores individuales, surgen dos fórmulas:

> [!important] Propagación lineal (cota máxima) frente a propagación cuadrática
> - **Propagación cuadrática (errores independientes, estándar experimental):** cuando $x_1, \dots, x_k$ no comparten causa común de error, sus desviaciones se combinan en cuadratura (como catetos perpendiculares).
> - **Cota máxima (peor caso):** suma las magnitudes directamente. Conviene si desconocemos la independencia de los errores o exigimos una garantía estricta en diseño.

$$
\delta y = \sqrt{\sum_{i=1}^{k} \left(\frac{\partial f}{\partial x_i}\,\delta x_i\right)^2}, \qquad \delta y_{\max} = \sum_{i=1}^{k} \left|\frac{\partial f}{\partial x_i}\right| \delta x_i
$$

En la fórmula cuadrática, cada sumando $\left|\frac{\partial f}{\partial x_i}\right|\delta x_i$ mide cuánto cambiaría $y$ si solo fallara $x_i$. De ahí nacen tres atajos clave (con constantes exactas $a, b, c, \alpha, \beta$; en el producto exigimos $c, x, w \neq 0$, y $x, w > 0$ si $\alpha, \beta$ no son enteros):

| Operación $y = f(x, w)$ | Propagación cuadrática (independientes) | Qué magnitud se suma en cuadratura |
| :--- | :--- | :--- |
| Suma o resta: $y = a x \pm b w$ | $\delta y = \sqrt{(a\,\delta x)^2 + (b\,\delta w)^2}$ | Incertidumbres **absolutas** ponderadas |
| Producto o cociente: $y = c\,x^\alpha w^\beta$ | $\frac{\delta y}{|y|} = \sqrt{\left(\alpha\frac{\delta x}{|x|}\right)^2 + \left(\beta\frac{\delta w}{|w|}\right)^2}$ | Errores **relativos** multiplicados por cada exponente |
| Función de una variable: $y = f(x)$ | $\delta y = |f'(x)|\,\delta x$ | Pendiente local por la incertidumbre de entrada |

Para comprobar la regla de potencias, toma logaritmos naturales $\ln|y| = \ln|c| + \alpha\ln|x| + \beta\ln|w|$. Al derivar respecto a $x$ queda $\frac{1}{y}\frac{\partial y}{\partial x} = \frac{\alpha}{x}$, luego $\frac{\partial y}{\partial x} = \alpha\frac{y}{x}$ y su contribución relativa es $\left|\alpha\frac{\delta x}{x}\right|$. Como un exponente $\beta = -2$ entra al cuadrado como $(-2)^2 = 4$, las variables con exponentes altos dominan el error final.

### 5. Ajuste lineal por mínimos cuadrados

Muchos experimentos miden pares $(x_i, y_i)$ ($i = 1, \dots, N$) que siguen una recta teórica $y = m x + b$ (pendiente $m$ y ordenada $b$). Si la ley original es curva (como la altura de caída $h = \frac{1}{2}g t^2$ en función del tiempo $t$), cambiamos de variable ($x = t^2$, $y = h$) para **linealizarla**.

Suponemos error despreciable en $x_i$ e igual dispersión (cuadrado de la desviación típica, llamado **varianza** $s_y^2$) en todo $y_i$. El **método de mínimos cuadrados** elige $m$ y $b$ minimizando la suma de **residuos** (distancias verticales entre dato y recta) al cuadrado:

$$
S(m, b) = \sum_{i=1}^{N} (y_i - m x_i - b)^2
$$

Igualar a cero $\frac{\partial S}{\partial m} = 0$ y $\frac{\partial S}{\partial b} = 0$ produce un sistema de dos ecuaciones lineales (**ecuaciones normales**). En geometría, equivale a lanzar la sombra perpendicular del vector $\vec{y}$ sobre el plano formado por $(1, \dots, 1)$ y $(x_1, \dots, x_N)$ ([[ortogonalidad-proyecciones-y-gram-schmidt]]). Definimos las medias $\bar{x}, \bar{y}$ y las sumas centradas $S_{xx} = \sum_{i=1}^N (x_i - \bar{x})^2$, $S_{yy} = \sum_{i=1}^N (y_i - \bar{y})^2$ y $S_{xy} = \sum_{i=1}^N (x_i - \bar{x})(y_i - \bar{y})$. Siempre que $S_{xx} > 0$ (no todos los $x_i$ coinciden) y $S_{yy} > 0$ para el coeficiente de correlación:

$$
m = \frac{S_{xy}}{S_{xx}}, \qquad b = \bar{y} - m\bar{x}, \qquad r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}}
$$

El **coeficiente de correlación lineal** $r \in [-1, 1]$ mide cuán alineados están los puntos. Por la cota del producto escalar (desigualdad de Cauchy-Schwarz en [[producto-interno-norma-y-cauchy-schwarz]]), $|r| = 1$ solo cuando todos los puntos caen exactos sobre la recta. Para **$N \ge 3$**, estimamos la dispersión vertical con $N - 2$ grados de libertad (se han fijado dos parámetros, $m$ y $b$). Con esa dispersión $s_y$ obtenemos las incertidumbres de pendiente y ordenada:

$$
s_y = \sqrt{\frac{1}{N - 2}\sum_{i=1}^{N}(y_i - m x_i - b)^2}, \qquad \delta m = \frac{s_y}{\sqrt{S_{xx}}}, \qquad \delta b = s_y\sqrt{\frac{\sum_{i=1}^{N} x_i^2}{N\,S_{xx}}}
$$

**Ejemplo resuelto (caída libre: medida indirecta y ajuste lineal):**

1. *Propagación cuadrática en $g = \frac{2h}{t^2}$:* dejamos caer una esfera desde una altura $h = (2{,}00 \pm 0{,}01)\text{ m}$ y medimos un tiempo $t = (0{,}64 \pm 0{,}01)\text{ s}$. El valor central es $g = \frac{2 \cdot 2{,}00}{0{,}64^2} = 9{,}7656\text{ m/s}^2$. Los errores relativos valen $\frac{\delta h}{h} = 0{,}0050$ ($0{,}5\,\%$) y $\frac{\delta t}{t} = 0{,}01563$ ($1{,}56\,\%$). Como $t$ lleva exponente $-2$, su contribución se duplica ($2\frac{\delta t}{t} = 0{,}03125$):

$$
\frac{\delta g}{g} = \sqrt{(0{,}0050)^2 + (0{,}03125)^2} = 0{,}03165 \implies \delta g = 9{,}7656 \cdot 0{,}03165 = 0{,}309\text{ m/s}^2
$$

Redondeamos $\delta g$ a una cifra significativa ($0{,}3\text{ m/s}^2$) y alineamos $g$, obteniendo $g = (9{,}8 \pm 0{,}3)\text{ m/s}^2$. El tiempo domina casi todo el error; mejorar la regla apenas cambiaría $\delta g$. Con la cota máxima habríamos obtenido $\delta g_{\max} = 9{,}7656(0{,}0050 + 0{,}03125) = 0{,}354 \to 0{,}4\text{ m/s}^2$.

2. *Linealización por mínimos cuadrados:* medimos cinco alturas $h$ frente a $x = t^2$: $(0{,}10;\,0{,}50)$, $(0{,}20;\,0{,}96)$, $(0{,}30;\,1{,}49)$, $(0{,}40;\,1{,}95)$ y $(0{,}50;\,2{,}47)$ en $\text{s}^2$ y $\text{m}$. Salen $\bar{x} = 0{,}30\text{ s}^2$, $\bar{y} = 1{,}474\text{ m}$, $S_{xx} = 0{,}100\text{ s}^4$ y $S_{xy} = 0{,}493\text{ m}\cdot\text{s}^2$. Así resultan $m = 4{,}930\text{ m/s}^2$ y $b = -0{,}005\text{ m}$. Con $N - 2 = 3$ obtenemos $s_y = 0{,}0202\text{ m}$, $\delta m = 0{,}064\text{ m/s}^2$, $\delta b = 0{,}021\text{ m}$ y $r = 0{,}9997$. Como $m = g/2$, multiplicamos por $2$ y reportamos $g = (9{,}86 \pm 0{,}13)\text{ m/s}^2$ (dos cifras en $0{,}13$ por empezar en $1$), con ordenada compatible con cero.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos en el análisis experimental de datos
> - **Creer que promediar elimina errores sistemáticos:** si una balanza marca $+5\text{ g}$ en vacío, cien pesadas reducen $u_A$ a una décima parte. Sin embargo, el sesgo de $+5\text{ g}$ permanece intacto.
> - **Tratar una variable repetida como si fuera independiente:** en la resistencia equivalente en paralelo $R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}$, nunca propagues cada aparición de $R_1$ por separado. Calcula la derivada parcial completa $\frac{\partial R_{\text{eq}}}{\partial R_1} = \frac{R_2^2}{(R_1 + R_2)^2}$ para respetar la correlación exacta.
> - **Confundir $s_x$ con $u_A(\bar{x})$:** $s_x$ mide cuánto se dispersa una lectura individual. En cambio, la incertidumbre del promedio siempre lleva el factor $1/\sqrt{N}$.
> - **Usar propagación lineal con $\delta x$ grande:** si $\frac{1}{2}|f''(x)|(\delta x)^2$ compite con $|f'(x)|\delta x$ (como en $\cos\theta$ cerca de $0$), la primera derivada subestima el error.
> - **Creer que $r \approx 1$ prueba linealidad exacta:** cinco puntos en un tramo corto de una parábola suave pueden dar $r > 0{,}99$. Revisa siempre los residuos $e_i = y_i - (m x_i + b)$ buscando tendencias curvas.

Cuando dos incertidumbres son muy desiguales en una suma cuadrática, centra el esfuerzo experimental en la variable dominante. En caída libre, reducir a la mitad $\delta t$ casi divide por dos $\delta g$. En cambio, medir $h$ con un láser micrométrico apenas movería la tercera cifra decimal.

## Perspectivas del Grado y Archivo

- **Física General 1 (ETSIT-UPM):** sigue el tratado de Sánchez del Río en las prácticas de caída libre, péndulos, polímetro y condensador. Algunos guiones escriben $\sigma$ para la desviación típica y $E_a, E_r$ para errores absoluto y relativo. Aquí usamos $\delta x$ y $\varepsilon_r$ para no chocar con conductividad ni permitividad eléctrica.
- **Electrónica e Instrumentación Básicas:** emplea el formalismo de incertidumbre tipo A y tipo B junto con especificaciones de multímetros y osciloscopios. Estas se dan como porcentaje de lectura más cuentas del último dígito.
- **Señales Aleatorias y Estimación:** modela $x_1, \dots, x_N$ como variables aleatorias independientes y justifica $N - 1$ como estimador sin sesgo de la varianza. Además generaliza la propagación añadiendo términos de **covarianza** (medida de cómo varían dos entradas a la par) cuando existe correlación.

## Conceptos Relacionados

- [[derivabilidad-recta-tangente-y-reglas]] — Aporta las derivadas y reglas de cálculo que miden la sensibilidad local $\frac{\partial f}{\partial x_i}$ en la propagación de incertidumbres.
- [[polinomio-de-taylor-e-infinitesimos]] — Justifica la aproximación lineal de primer orden que sustenta la propagación de errores y marca cuándo la curvatura exige términos cuadráticos.
- [[producto-interno-norma-y-cauchy-schwarz]] — Fundamenta la cota $|r| \le 1$ del coeficiente de correlación lineal mediante la desigualdad de Cauchy-Schwarz.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Proporciona la interpretación geométrica del ajuste por mínimos cuadrados como la proyección ortogonal que minimiza la distancia cuadrática.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Aporta las leyes de caída libre y trayectorias cuyas constantes (como la gravedad $g$) se determinan experimentalmente aplicando propagación y regresión lineal.
- [[temperatura-gas-ideal-y-teoria-cinetica]] — Aplica la calibración experimental de instrumentos a las escalas termométricas y a la validación empírica de las leyes de los gases.
- [[map-fisica-fg1]] — Abre el primer bloque de Física General 1 fijando el rigor cuantitativo común a todas las leyes y prácticas de laboratorio.

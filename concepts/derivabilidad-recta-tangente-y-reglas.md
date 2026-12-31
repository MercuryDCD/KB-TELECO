---
area: matematicas
subarea: calculo-diferencial-e-integral
secondary_areas:
  - circuitos-y-electronica
  - senales-y-sistemas
  - fisica
sources:
  - calculo
status: seed
aliases:
  - derivada en un punto
  - cociente incremental
  - recta tangente
  - diferenciabilidad
  - derivadas sucesivas
  - clase Ck
  - notación de Leibniz
  - regla de la cadena
  - derivada de la función inversa
prerequisites:
  - "[[limites-de-funciones-y-entornos]]"
  - "[[continuidad-y-teoremas-sobre-intervalos]]"
  - "[[funciones-reales-y-propiedades-globales]]"
updated: 2026-12-24
---

# Derivabilidad, Recta Tangente y Reglas de Cálculo

Este concepto abre el análisis diferencial en Cálculo tras [[limites-de-funciones-y-entornos]] (tendencias locales) y [[continuidad-y-teoremas-sobre-intervalos]] sobre las curvas de [[funciones-reales-y-propiedades-globales]] (reglas entrada-salida). Saber que una curva no tiene saltos ni huecos no indica cuán rápido sube o baja en cada punto. La **derivabilidad** mide esa velocidad de cambio instantánea y halla la recta que mejor imita la curva junto al punto. Dominarla desbloquea [[extremos-teoremas-del-valor-medio-y-lhopital]], [[polinomio-de-taylor-e-infinitesimos]] y los circuitos dinámicos de [[elementos-con-memoria-y-condiciones-iniciales]].

## Intuición e Invariante

La derivada de una función en un punto mide la rapidez instantánea con la que cambia su salida al mover ligeramente la entrada. Geométricamente coincide con la pendiente de la recta tangente que roza la curva sin quebrarse en ese punto.

Recuerda de [[limites-de-funciones-y-entornos]] que un límite observa hacia qué valor se acercan los puntos vecinos sin evaluar el centro prohibido. De [[continuidad-y-teoremas-sobre-intervalos]], recuerda que una función continua no presenta cortes ni saltos en el punto estudiado. De [[funciones-reales-y-propiedades-globales]], conservamos las familias de curvas elementales y cómo invertirlas o encadenarlas.

Imagina un coche que recorre $120$ kilómetros en dos horas: su velocidad media es de $60$ kilómetros por hora. Mira ahora el velocímetro en intervalos cada vez más cortos: un minuto, un segundo o una milésima. Al encoger la ventana de tiempo, la velocidad media se estabiliza en la lectura instantánea. De forma numérica, toma la función de elevar al cuadrado cerca de $3$, donde la salida vale $9$. Si avanzas $0{,}01$, la salida sube a $9{,}0601$, aumentando $0{,}0601$. Dividir ese aumento entre $0{,}01$ da pendiente $6{,}01$, que al encoger el paso converge exactamente a $6$.

El invariante central es la **linealidad local**: toda función derivable parece una línea recta al hacer suficiente aumento alrededor del punto. Para que esa recta única exista, la curva no puede tener saltos, ni esquinas afiladas, ni subidas verticales infinitas, ni oscilaciones frenéticas.

## Formalismo Canónico

Para transformar la velocidad media en tasa instantánea tomamos dos puntos de la gráfica y acercamos el segundo al primero. Reutilizamos $\operatorname{dom}(f)$ (entradas válidas), $\in \mathbb{R}$ (*pertenece a los reales*), $\lim$ (*límite cuando la distancia tiende a cero*), $\iff$ (*equivale a*) y $\implies$ (*implica*).

> [!note] Derivada puntual, derivadas laterales y recta tangente
> Sea $f$ definida en un intervalo abierto que contiene a $a$ (un **entorno** o vecindad abierta alrededor de $a$).
> - **Cociente incremental y derivada:** $f$ es **derivable en $a$** si existe y es finito el límite de la razón de cambio media (con desplazamiento $h$ o punto móvil $x$):
>   - $f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h} = \lim_{x \to a} \frac{f(x) - f(a)}{x - a} \in \mathbb{R}$.
> - **Derivadas laterales:** en los bordes de $[a, b]$ o funciones a trazos usamos solo la derecha ($f'_+(a)$, $h \to 0^+$) o la izquierda ($f'_-(a)$, $h \to 0^-$). Un **punto interior** tiene margen a ambos lados en el intervalo; allí $f$ es derivable si y solo si ambas laterales son finitas y coinciden.
> - **Recta tangente:** si $f$ es derivable en $a$, la recta por $(a, f(a))$ con pendiente $f'(a)$ es $y = f(a) + f'(a)(x - a)$.

Llamemos $L(x) = f(a) + f'(a)(x - a)$ a esa recta tangente. El error al sustituir $f(x)$ por $L(x)$ desaparece incluso al dividirlo por la distancia $(x - a)$. Esto motiva la **diferenciabilidad** (aproximación mediante una recta de grado uno):

> [!important] Diferenciabilidad en una variable y vínculo con la continuidad
> - **Diferenciabilidad:** $f$ es **diferenciable en $a$** si existen una constante real $c$ y una función resto $\varepsilon(x)$ con $\lim_{x \to a} \varepsilon(x) = 0$ tales que:
>   - $f(x) = f(a) + c(x - a) + (x - a)\varepsilon(x)$.
> - **Equivalencia en 1D:** en una variable real, $f$ es derivable en $a$ si y solo si es diferenciable en $a$. En ese caso, $c = f'(a)$ y el error $f(x) - L(x)$ tiende a cero más rápido que $(x - a)$.
> - **Derivabilidad implica continuidad:** si $f$ es derivable en $a$, entonces es continua en $a$.

La demostración de que derivar implica continuidad reescribe la diferencia para $x \neq a$:

$$
f(x) - f(a) = \frac{f(x) - f(a)}{x - a}(x - a)
$$

Al tomar límites cuando $x \to a$, el primer factor tiende al número finito $f'(a)$ y el segundo tiende a $0$. Por la aritmética de límites, $\lim_{x \to a} (f(x) - f(a)) = f'(a) \cdot 0 = 0$, luego $\lim_{x \to a} f(x) = f(a)$. El recíproco es falso: una curva continua puede fallar al derivar en esquinas o tangentes verticales.

![[assets/derivabilidad-recta-tangente-y-reglas-secante-tangente.svg]]

Cuando $f$ es derivable en todo punto de un conjunto $A$, aparece la **función derivada** $f'$, cuyo dominio nunca supera al de continuidad. Si volvemos a derivar $f'$ obtenemos la **derivada segunda** $f''$, y repitiendo $n$ veces obtenemos la **derivada $n$-ésima** $f^{(n)}$.

- **Notación de Leibniz:** escribe $\frac{df}{dx}(a)$ o $\left.\frac{df}{dx}\right|_{x=a}$ para la derivada primera, y $\frac{d^n f}{dx^n}$ para el orden $n$. El símbolo $\Delta$ indica variación o incremento; así esta fracción recuerda $\Delta f / \Delta x$ y agiliza cambios de variable.
- **Clases de regularidad $C^k$ y $C^\infty$:** $f$ es de **clase $C^k$** en un intervalo si existen sus derivadas hasta orden $k$ y $f^{(k)}$ es continua. Es de **clase $C^\infty$** (infinitamente derivable) si existen derivadas de todos los órdenes, como polinomios, exponenciales o senos.

En lugar de calcular límites cada vez, cinco reglas algebraicas derivan combinaciones de funciones conocidas. Suponemos $f$ y $g$ derivables en $a$ para sumar, multiplicar y dividir. Para la composición $g \circ f$ (aplicar $f$ y luego $g$), basta que $f$ sea derivable en $a$ y $g$ lo sea en $f(a)$:

> [!important] Álgebra de derivadas, regla de la cadena y función inversa
> - **Linealidad:** $(\alpha f + \beta g)'(a) = \alpha f'(a) + \beta g'(a)$ para constantes reales $\alpha, \beta$.
> - **Producto (regla de Leibniz):** $(f \cdot g)'(a) = f'(a)g(a) + f(a)g'(a)$.
> - **Cociente:** si $g(a) \neq 0$, entonces $\left(\frac{f}{g}\right)'(a) = \frac{f'(a)g(a) - f(a)g'(a)}{[g(a)]^2}$.
> - **Regla de la cadena (composición):** $(g \circ f)'(a) = g'(f(a))\,f'(a)$, es decir, $\frac{d(g(f(x)))}{dx} = \frac{dg}{du}\cdot\frac{du}{dx}$ con $u = f(x)$.
> - **Función inversa:** sea $f$ continua e inyectiva (sin salidas repetidas) en un intervalo alrededor de $a$, con $b = f(a)$. Si $f$ es derivable en $a$ y $f'(a) \neq 0$, su inversa $f^{-1}$ es derivable en $b$ y vale:
>   - $(f^{-1})'(b) = \frac{1}{f'(a)} = \frac{1}{f'(f^{-1}(b))}$.

La fórmula de la inversa refleja una simetría geométrica directa. Al reflejar la gráfica respecto a la recta $y = x$, la pendiente de la tangente se invierte de $\Delta y / \Delta x$ a $\Delta x / \Delta y$. Combinando estas reglas con **límites notables** (límites básicos conocidos, como $\frac{\sin h}{h} \to 1$) obtenemos la tabla siguiente. En ella $\mathbb{N} = \{1, 2, 3, \dots\}$ son los naturales, $\mathbb{Z}^-$ los enteros negativos, y $\sinh, \cosh, \tanh$ denotan seno, coseno y tangente hiperbólicos:

| Función $f(x)$ | Derivada $f'(x)$ | Dominio típico de derivabilidad |
| :--- | :--- | :--- |
| $c$ (constante) y $x^\alpha$ ($\alpha \in \mathbb{R}$) | $0$ y $\alpha x^{\alpha - 1}$ | $\mathbb{R}$ si $c$ o $\alpha \in \mathbb{N}$; $\mathbb{R} - \{0\}$ si $\alpha \in \mathbb{Z}^-$; $x > 0$ para $\alpha$ real general |
| $e^x$ y $a^x$ ($a > 0$) | $e^x$ y $a^x \ln a$ | Todo $\mathbb{R}$ |
| $\ln x$ y $\log_a x$ ($a > 0, a \neq 1$) | $\frac{1}{x}$ y $\frac{1}{x \ln a}$ | $(0, +\infty)$ |
| $\sin x$, $\cos x$ y $\tan x$ | $\cos x$, $-\sin x$ y $\frac{1}{\cos^2 x} = 1 + \tan^2 x$ | $\mathbb{R}$ para $\sin, \cos$; $x \neq \frac{\pi}{2} + k\pi$ para $\tan$ |
| $\arcsin x$, $\arccos x$ y $\arctan x$ | $\frac{1}{\sqrt{1 - x^2}}$, $-\frac{1}{\sqrt{1 - x^2}}$ y $\frac{1}{1 + x^2}$ | $(-1, 1)$ para $\arcsin, \arccos$; todo $\mathbb{R}$ para $\arctan$ |
| $\sinh x$, $\cosh x$ y $\tanh x$ | $\cosh x$, $\sinh x$ y $\frac{1}{\cosh^2 x} = 1 - \tanh^2 x$ | Todo $\mathbb{R}$ |

**Ejemplos resueltos (deducción desde el límite y derivada de una inversa):**

1. *Demuestra $(\sin x)' = \cos x$:* aplicamos $\sin(x + h) = \sin x \cos h + \cos x \sin h$ en el cociente incremental:

$$
\frac{\sin(x + h) - \sin x}{h} = \sin x \cdot \frac{\cos h - 1}{h} + \cos x \cdot \frac{\sin h}{h}
$$

Cuando $h \to 0$, $\frac{\sin h}{h} \to 1$. Además, multiplicando arriba y abajo por $\cos h + 1$ vemos que $\frac{\cos h - 1}{h} = \frac{-\sin^2 h}{h(\cos h + 1)} \to 0$. Así resulta $(\sin x)' = (\sin x)\cdot 0 + (\cos x)\cdot 1 = \cos x$.

2. *Deduce la derivada de $\arctan y$ y su recta tangente en $y = 1$:* en $(-\pi/2, \pi/2)$, $f(x) = \tan x$ es estrictamente creciente con $f'(x) = 1 + \tan^2 x > 0$. Si $y = \tan x$, su inversa $f^{-1}(y) = \arctan y$ tiene derivada:

$$
(\arctan y)' = \frac{1}{1 + \tan^2(\arctan y)} = \frac{1}{1 + y^2}
$$

En $y = 1$ vale $\arctan(1) = \pi/4$ y su pendiente es $1/(1 + 1^2) = 1/2$. Por tanto, la recta tangente es $z = \frac{\pi}{4} + \frac{1}{2}(y - 1)$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos sobre derivabilidad y reglas
> - **Asumir que continua implica derivable:** $f(x) = |x|$ es continua en $0$, pero tiene un pico con $f'_-(0) = -1 \neq 1 = f'_+(0)$. En $g(x) = x^{1/3}$, la secante tiende a $+\infty$, dando tangente vertical no derivable.
> - **Creer que si $\lim_{x \to a} f'(x)$ no existe, $f$ no es derivable en $a$:** toma $f(x) = x^2 \sin(1/x)$ con $f(0) = 0$. Su cociente incremental en $0$ es $x\sin(1/x) \to 0$, así que existe $f'(0) = 0$. Sin embargo, $f'(x) = 2x\sin(1/x) - \cos(1/x)$ oscila sin límite en $0$: es derivable allí, pero no de clase $C^1$.
> - **Invertir donde $f'(a) = 0$:** en $f(x) = x^3$ vale $f'(0) = 0$, por eso $f^{-1}(y) = y^{1/3}$ falla al derivar en $y = 0$ con pendiente vertical infinita.
> - **Olvidar el factor interno en la cadena o derivar la exponencial como potencia:** en $e^{u(x)}$ la derivada es $e^{u(x)} u'(x)$, nunca $u(x) e^{u(x)-1}$. Para $u(x)^{v(x)}$ con base positiva, reescribe primero como $e^{v(x)\ln u(x)}$.

Considera también $f(x) = x\sin(1/x)$ con $f(0) = 0$, cuya amplitud se encoge al acercarse a cero, pero oscila cada vez más rápido. Aunque es continua en $0$, su cociente incremental $\sin(1/x)$ oscila entre $-1$ y $1$ sin converger, impidiendo definir una tangente única.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** distingue derivabilidad (límite incremental) y diferenciabilidad (error lineal que tiende a cero más rápido que $x - a$). Demuestra que coinciden en una variable como antesala del caso multivariable, usando tanto $f'(a)$ (Lagrange) como $\frac{df}{dx}$ (Leibniz).
- **Circuitos y Electrónica:** las leyes de la bobina (inductancia $L$, $v_L = L\frac{di_L}{dt}$) y el condensador (capacidad $C$, $i_C = C\frac{dv_C}{dt}$) en [[variables-electricas-y-elementos-basicos]] y [[elementos-con-memoria-y-condiciones-iniciales]] son derivadas temporales directas. Si $v_C(t)$ tuviera una esquina, $i_C(t)$ daría un salto finito; un salto en $v_C(t)$ rompería la derivabilidad clásica y exigiría corriente infinita.
- **Señales y Sistemas (SSIT):** modela $\frac{dx(t)}{dt}$ como un sistema derivador lineal e invariante en el tiempo (respeta proporcionalidad y retardos) en [[senales-continuas-discretas-y-transformaciones]]. Extiende la derivada clásica a saltos mediante la delta de Dirac (impulso ideal de área uno) en [[senales-basicas-impulso-escalon-y-exponenciales]].

## Conceptos Relacionados

- [[limites-de-funciones-y-entornos]] — Aporta la definición exacta de límite puntual y lateral necesaria para formular el cociente incremental cuando $h \to 0$.
- [[continuidad-y-teoremas-sobre-intervalos]] — Condición necesaria de toda función derivable; sus contraejemplos (picos y tangentes verticales) separan continuidad de suavidad.
- [[funciones-reales-y-propiedades-globales]] — Proporciona las familias elementales, la composición y las funciones inversas sobre las que actúan la regla de la cadena y el teorema de la inversa.
- [[extremos-teoremas-del-valor-medio-y-lhopital]] — Explota el signo y los ceros de $f'$ y $f''$ para relacionar variación media e instantánea, optimizar funciones y resolver límites indeterminados.
- [[polinomio-de-taylor-e-infinitesimos]] — Generaliza la recta tangente (aproximación polinómica de grado $1$) a polinomios de grado $n$ usando derivadas sucesivas.
- [[convergencia-puntual-y-uniforme-de-funciones]] — Demuestra que derivar término a término una sucesión o serie de funciones exige convergencia uniforme en sus derivadas.
- [[integral-de-riemann-y-aplicaciones]] — Aporta las derivadas $f'(x)$, $x'(t)$ e $y'(t)$ necesarias para expresar la longitud de arco de curvas suaves mediante una integral.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Enlaza derivación e integración como operaciones inversas. Al invertir la regla de la cadena y la del producto nacen el cambio de variable y partes.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Aplica las leyes diferenciales $i_C = C\frac{dv_C}{dt}$ y $v_L = L\frac{di_L}{dt}$ y explica por qué $v_C$ e $i_L$ son continuas aunque sus derivadas salten al conmutar.
- [[variables-electricas-y-elementos-basicos]] — Introduce corriente, tensión y potencia instantánea como derivadas respecto al tiempo o a la carga eléctrica.
- [[senales-continuas-discretas-y-transformaciones]] — Modela el derivador continuo como operador básico sobre señales temporales $x(t)$.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Extiende la derivada ordinaria a señales con saltos discontinuos (como el escalón unitario) mediante la delta de Dirac.
- [[teoria-de-errores-y-propagacion-de-incertidumbres]] — Usa la derivada como sensibilidad local para propagar pequeñas incertidumbres experimentales a magnitudes calculadas.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Define la velocidad y la aceleración instantáneas como derivadas temporales de la posición y aplica la regla del producto a vectores unitarios móviles.
- [[leyes-de-newton-y-dinamica-de-la-particula]] — Expresa la fuerza neta como derivada temporal instantánea del momento lineal $\vec{p}(t)$.
- [[movimiento-armonico-simple-y-pendulos]] — Aplica la regla de la cadena para obtener la velocidad y la aceleración armónicas derivando la elongación sinusoidal.
- [[ecuacion-de-ondas-y-propagacion-en-medios]] — Extiende las derivadas a derivadas parciales temporales y espaciales para formular la ecuación de ondas y la velocidad de vibración.
- [[map-calculo]] — Abre el tercer bloque de Cálculo conectando límites y continuidad con el análisis diferencial local.

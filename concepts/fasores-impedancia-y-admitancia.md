---
area: circuitos-y-electronica
subarea: analisis-temporal-y-fasorial
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - fasor
  - régimen permanente sinusoidal
  - RPS
  - impedancia
  - admitancia
  - reactancia
  - susceptancia
  - inmitancia
  - superposición en RPS
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[leyes-de-kirchhoff-y-topologia-circuital]]"
  - "[[agrupacion-y-divisores-de-tension-y-corriente]]"
  - "[[teoremas-de-thevenin-y-norton]]"
  - "[[circuitos-de-primer-orden-rc-y-rl]]"
updated: 2026-12-20
---

# Fasores, Impedancia y Admitancia

En [[circuitos-de-primer-orden-rc-y-rl]], hallar la respuesta estable ante una onda sinusoidal exigía plantear ecuaciones diferenciales y tantear senos y cosenos. Cuando la red lleva tiempo encendida y su respuesta transitoria inicial ya desapareció (**régimen permanente sinusoidal**, RPS), ese cálculo se simplifica mucho. La transformada fasorial convierte cada onda en un número complejo fijo llamado **fasor**. Además, sustituye las derivadas por multiplicaciones mediante la **impedancia** (oposición compleja a la corriente alterna) y la **admitancia** (su inversa, facilidad de paso). Esto permite reutilizar las simplificaciones serie/paralelo de [[agrupacion-y-divisores-de-tension-y-corriente]] y los equivalentes de [[teoremas-de-thevenin-y-norton]], y desbloquea el [[analisis-por-mallas-y-nudos]].

## Intuición e Invariante

Un fasor representa una onda sinusoidal mediante un número complejo fijo que guarda su amplitud y su ángulo de fase a una frecuencia conocida. Con él, las derivadas e integrales se convierten en multiplicaciones y divisiones mediante la impedancia (oposición compleja) y la admitancia (facilidad de paso).

Recuerda de [[variables-electricas-y-elementos-basicos]] cómo responden los elementos con memoria. La bobina relaciona tensión y cambio de corriente. A su vez, el condensador relaciona corriente y cambio de tensión. Recuerda también de [[circuitos-de-primer-orden-rc-y-rl]] que tras unas pocas escalas temporales el arranque exponencial desaparece y solo queda la oscilación forzada.

Imagina la manecilla de un reloj girando a velocidad constante. Si la iluminas desde un lado, su sombra sobre la pared sube y baja describiendo una onda suave. Cuando dos sombras giran exactamente al mismo ritmo (misma frecuencia), no necesitas dibujar las ondas segundo a segundo para sumarlas. Basta con sacar una foto en el instante inicial. La longitud de cada flecha marca su amplitud máxima, y su ángulo marca el adelanto o atraso entre ellas.

Por ejemplo, en una resistencia de $10$ ohmios ($\Omega$), tensión y corriente alcanzan sus picos a la vez (desfase cero). En una bobina pura a $50$ hercios ($\text{Hz}$), la tensión alcanza su máximo un cuarto de ciclo ($90^\circ$) antes que la corriente. En un condensador ocurre al revés: la corriente se adelanta un cuarto de ciclo a la tensión.

El invariante clave aparece en cualquier circuito lineal (efecto proporcional a la causa) e invariante en el tiempo (componentes fijos). Alimentado a una sola frecuencia, toda tensión y corriente estable oscila exactamente a esa misma frecuencia. Solo cambian su amplitud y su fase, lo que convierte el cálculo diferencial en álgebra compleja.

## Formalismo Canónico

Para operar con desfases usamos **números complejos**, pares de coordenadas $(a, b)$ escritos como $z = a + jb = \rho e^{j\theta}$. Aquí $a$ es la parte real y $b$ la imaginaria. La letra $j = \sqrt{-1}$ marca la unidad imaginaria para no confundirla con la corriente $i$. Su módulo (longitud) vale $\rho = \sqrt{a^2 + b^2}$ y su argumento (ángulo) vale $\theta = \arg(z)$ en el rango $(-\pi, \pi]$. La fórmula de Euler (que une exponenciales complejas con senos y cosenos) conecta ambas formas mediante $e^{j\theta} = \cos\theta + j\sin\theta$.

Una señal sinusoidal en el tiempo sigue la forma $x(t) = A_m \cos(\omega t + \phi)$. Aquí $A_m$ es la **amplitud** (pico máximo). El símbolo $\omega = 2\pi f$ es la **pulsación** o frecuencia angular en radianes por segundo ($\text{rad/s}$), donde $f$ es la frecuencia en hercios ($\text{Hz}$). Por último, $\phi$ es la **fase inicial** en radianes ($\text{rad}$).

> [!note] Transformada fasorial y propiedades en RPS
> Tomamos el coseno como referencia estándar. Si aparece un seno, aplicamos $\sin(\alpha) = \cos(\alpha - \pi/2)$ o usamos la parte imaginaria $\operatorname{Im}[\cdot]$. El **fasor** $X$ asociado a $x(t) = A_m\cos(\omega t + \phi)$ es un número complejo fijo de módulo $A_m$ y fase $\phi$, escrito en forma polar abreviada como $A_m\angle\phi$. Para volver a la onda real tomamos la parte real mediante el operador $\operatorname{Re}[\cdot]$.

$$
x(t) = A_m\cos(\omega t + \phi) \quad \Longleftrightarrow \quad X = A_m e^{j\phi} = A_m\angle\phi
$$

$$
x(t) = \operatorname{Re}\big[X e^{j\omega t}\big] = \operatorname{Re}\big[A_m e^{j\phi} e^{j\omega t}\big]
$$

El operador parte real $\operatorname{Re}[\cdot]$ es lineal: saca constantes reales fuera y se reparte sobre sumas. Además cumple una propiedad de unicidad clave: si dos números complejos $A$ y $B$ cumplen $\operatorname{Re}[A e^{j\omega t}] = \operatorname{Re}[B e^{j\omega t}]$ para todo $t$, entonces $A = B$. Derivar o integrar respecto al tiempo se traduce directamente en multiplicar o dividir por $j\omega$:

$$
\frac{d}{dt}\operatorname{Re}\big[X e^{j\omega t}\big] = \operatorname{Re}\big[j\omega X\,e^{j\omega t}\big], \qquad \int \operatorname{Re}\big[X e^{j\omega t}\big]\,dt = \operatorname{Re}\left[\frac{X}{j\omega}\,e^{j\omega t}\right]
$$

El fasor $X$ es una flecha "congelada" en $t = 0$ que no contiene $\omega$. Al tachar el giro común $e^{j\omega t}$ de toda la ecuación, debemos conservar $\omega$ aparte para reconstruir $x(t)$ al final.

### Paso de ecuación diferencial al régimen permanente

Consideremos la ecuación diferencial lineal de primer orden vista en [[circuitos-de-primer-orden-rc-y-rl]] con excitación sinusoidal. Aquí $\alpha_1, \alpha_0$ son constantes reales del circuito y $A = A_m e^{j\phi}$ es el fasor de entrada:

$$
\alpha_1 \frac{dx(t)}{dt} + \alpha_0 x(t) = A_m\cos(\omega t + \phi)
$$

Sustituimos $x_p(t) = \operatorname{Re}[X e^{j\omega t}]$ y usamos la linealidad de $\operatorname{Re}[\cdot]$ para hallar la **solución particular** $x_p(t)$ (respuesta permanente con la forma de la entrada):

$$
\operatorname{Re}\big[(\alpha_1 j\omega + \alpha_0) X\,e^{j\omega t}\big] = \operatorname{Re}\big[A\,e^{j\omega t}\big] \quad \Longrightarrow \quad X = \frac{A}{\alpha_1 j\omega + \alpha_0}
$$

Su módulo y su fase quedan $X_m = \frac{A_m}{\sqrt{\alpha_0^2 + (\alpha_1\omega)^2}}$ y $\varphi = \phi - \arctan\left(\frac{\alpha_1\omega}{\alpha_0}\right)$. Supongamos un circuito estable, cuya tasa de decaimiento natural $s_1$ es negativa o tiene parte real negativa. Entonces el término transitorio $k_1 e^{s_1 t}$ (con amplitud inicial $k_1$) desaparece tras cuatro constantes de tiempo ($t \gtrsim 4\tau$, siendo $\tau$ la escala temporal). Solo sobrevive $x_p(t) = X_m \cos(\omega t + \varphi)$, que define el **régimen permanente sinusoidal (RPS)**.

![[assets/fasores-impedancia-y-admitancia-fasor-y-elementos.svg]]

### Impedancia $Z(j\omega)$ y Admitancia $Y(j\omega)$

Respetamos el **convenio pasivo**. El fasor corriente $I$ (amplitud $I_m$, fase $\varphi_I$) entra por el borne positivo del fasor tensión $V$ (amplitud $V_m$, fase $\varphi_V$). En un circuito lineal en RPS, definimos la **impedancia** $Z(j\omega)$ en ohmios ($\Omega$) y su inversa la **admitancia** $Y(j\omega)$ en siemens ($\text{S}$). Ambas reciben el nombre conjunto de **inmitancia**.

> [!important] Ley de Ohm generalizada e inmitancias
> Para una frecuencia angular $\omega$ dada, sus cocientes quedan en forma polar con ángulos $\theta_Z$ y $\theta_Y$:
> - **Impedancia:** $Z(j\omega) = \frac{V}{I} = R(\omega) + jX(\omega)$, con parte real **resistencia** $R(\omega)$ y parte imaginaria **reactancia** $X(\omega)$.
> - **Admitancia:** $Y(j\omega) = \frac{I}{V} = \frac{1}{Z(j\omega)} = G(\omega) + jB(\omega)$, con parte real **conductancia** $G(\omega)$ y parte imaginaria **susceptancia** $B(\omega)$.

$$
Z(j\omega) = |Z(j\omega)|e^{j\theta_Z}, \qquad |Z(j\omega)| = \frac{V_m}{I_m}, \qquad \theta_Z = \angle Z(j\omega) = \varphi_V - \varphi_I
$$

$$
Y(j\omega) = |Y(j\omega)|e^{j\theta_Y}, \qquad |Y(j\omega)| = \frac{I_m}{V_m}, \qquad \theta_Y = \angle Y(j\omega) = \varphi_I - \varphi_V
$$

Para pasar de $Z(j\omega)$ a $Y(j\omega)$ y viceversa, multiplicamos arriba y abajo por el complejo conjugado (cambiando el signo imaginario):

$$
G(\omega) = \frac{R(\omega)}{R^2(\omega) + X^2(\omega)}, \qquad B(\omega) = \frac{-X(\omega)}{R^2(\omega) + X^2(\omega)}
$$

$$
R(\omega) = \frac{G(\omega)}{G^2(\omega) + B^2(\omega)}, \qquad X(\omega) = \frac{-B(\omega)}{G^2(\omega) + B^2(\omega)}
$$

Al aplicar $\frac{d}{dt} \leftrightarrow j\omega$ sobre $R$, $L$ y $C$, obtenemos sus expresiones (usando subíndice $L$ para la bobina y $C$ para el condensador):

| Elemento | Dominio del tiempo | Dominio fasorial | Impedancia $Z(j\omega)$ ($\Omega$) | Admitancia $Y(j\omega)$ ($\text{S}$) | Desfase ($\text{rad}$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Resistencia $R$** | $v(t) = R\,i(t)$ | $V = R\,I$ | $R$ ($X=0$) | $G = \frac{1}{R}$ ($B=0$) | $\varphi_V = \varphi_I$ (en fase) |
| **Bobina $L$** | $v(t) = L\frac{di(t)}{dt}$ | $V = j\omega L\,I$ | $j\omega L$ ($X_L = \omega L > 0$) | $\frac{1}{j\omega L} = -\frac{j}{\omega L}$ ($B_L = -\frac{1}{\omega L} < 0$) | $\varphi_V = \varphi_I + \frac{\pi}{2}$ ($V$ adelanta $90^\circ$) |
| **Condensador $C$** | $i(t) = C\frac{dv(t)}{dt}$ | $I = j\omega C\,V$ | $\frac{1}{j\omega C} = -\frac{j}{\omega C}$ ($X_C = -\frac{1}{\omega C} < 0$) | $j\omega C$ ($B_C = \omega C > 0$) | $\varphi_V = \varphi_I - \frac{\pi}{2}$ ($I$ adelanta $90^\circ$) |

Las leyes de conservación de [[leyes-de-kirchhoff-y-topologia-circuital]] son lineales, así que mantienen su forma en fasores ($\sum I_k = 0$ en nudos y $\sum V_k = 0$ en lazos). También se extienden las asociaciones de [[agrupacion-y-divisores-de-tension-y-corriente]]: en serie se suman impedancias ($Z_{\text{eq}} = \sum Z_k$, donde $\text{eq}$ indica *equivalente*), y en paralelo se suman admitancias ($Y_{\text{eq}} = \sum Y_k$). Los equivalentes de [[teoremas-de-thevenin-y-norton]] también valen en RPS. Reemplazan cualquier red lineal por un fasor de tensión de Thévenin $V_{\text{TH}}$ en serie con una impedancia $Z_{\text{TH}}$.

### Superposición en RPS con múltiples frecuencias

Si una red lineal tiene dos fuentes con frecuencias distintas ($\omega_1 \neq \omega_2$), sus fasores giran a distinta velocidad y **no pueden sumarse como complejos**. Por superposición, apagamos todas las fuentes salvo las de frecuencia $\omega_1$, resolvemos el circuito usando $Z(j\omega_1)$ y recuperamos la onda temporal $x_1(t)$. Repetimos para $\omega_2$ usando $Z(j\omega_2)$ para hallar $x_2(t)$, y sumamos finalmente en el tiempo: $x(t) = x_1(t) + x_2(t)$.

**Ejemplo resuelto (circuito $RL$ serie en RPS):** aplicamos una fuente $v_g(t) = 10\cos(1000t + 30^\circ)\text{ V}$ con pulsación $\omega = 1000\text{ rad/s}$. La conectamos a una resistencia $R = 3\,\Omega$ en serie con una bobina $L = 4$ milihenrios ($\text{mH}$, $4 \times 10^{-3}\text{ H}$).

1. Pasamos la fuente a fasor y sumamos las impedancias en serie:

$$
V_g = 10\angle 30^\circ\text{ V}, \qquad Z(j1000) = R + j\omega L = 3 + j(1000)(0.004) = 3 + j4\,\Omega
$$

2. Convertimos $Z$ a forma polar (módulo y ángulo) para dividir con comodidad:

$$
|Z| = \sqrt{3^2 + 4^2} = 5\,\Omega, \qquad \theta_Z = \arctan\left(\frac{4}{3}\right) \approx 53.13^\circ \quad (0.927\text{ rad})
$$

3. Hallamos el fasor corriente y su onda temporal en RPS:

$$
I = \frac{V_g}{Z} = \frac{10\angle 30^\circ}{5\angle 53.13^\circ} = 2\angle -23.13^\circ\text{ A} \quad \Longrightarrow \quad i(t) = 2\cos(1000t - 23.13^\circ)\text{ A}
$$

4. Para hallar la admitancia total, invertimos $Z$: $Y = \frac{1}{3 + j4} = \frac{3 - j4}{3^2 + 4^2} = 0.12 - j0.16\text{ S}$. La conductancia vale $G = 0.12\text{ S}$, distinta de $1/R = 0.333\text{ S}$ porque hay reactancia.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con fasores e impedancias
> - **Sumar fasores de distinta frecuencia:** si $\omega_1 \neq \omega_2$, jamás sumes $X_1 + X_2$. Resuelve cada frecuencia por separado y suma sus expresiones reales en $t$.
> - **Mezclar senos y cosenos:** pasa todas las fuentes a la misma referencia antes de escribir los fasores ($\sin(\omega t) = \cos(\omega t - 90^\circ)$) y no mezcles grados con radianes.
> - **Suponer $G = 1/R$ o $B = 1/X$:** eso solo vale cuando la otra componente es cero; en una rama $RL$ o $RC$ real hay que invertir el número complejo completo.
> - **Tratar la impedancia como un fasor o usarla en transitorios:** $Z(j\omega)$ no es una sinusoide, sino un cociente complejo dependiente de $\omega$. Además, el método fasorial ignora el arranque transitorio y exige que el circuito sea estable.

Aquí cada fasor toma por módulo la amplitud de pico $A_m$. En redes de potencia se usa a menudo el **valor eficaz** o RMS (*Root Mean Square*, valor en continua que disipa igual potencia media) $A_{\text{ef}} = A_m/\sqrt{2}$. En ambos convenios se mantiene idéntica la relación $Z = V/I$.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** define los fasores con el valor máximo $A_m$ y la parte real $\operatorname{Re}[X e^{j\omega t}]$. Destaca que $Z$ e $Y$ dependen de $\omega$ y lleva Kirchhoff, serie/paralelo y Thévenin al dominio fasorial.
- **Señales y Sistemas:** identifica $Z(j\omega)$ y $Y(j\omega)$ como la **respuesta en frecuencia** $H(j\omega)$ de un sistema lineal e invariante en el tiempo (LTI). Se obtiene evaluando la función compleja del sistema (transformada de Laplace en la variable $s$) sobre el eje $s = j\omega$.
- **Campos Electromagnéticos y Líneas de Transmisión:** extiende los fasores a ondas dependientes de la posición espacial $z$, como $\operatorname{Re}[E_0 e^{-\gamma z} e^{j\omega t}]$. Aquí $E_0$ es la amplitud, $\gamma$ el factor de atenuación y desfase, y surge la impedancia característica $Z_0$ de los cables.

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define el convenio pasivo y las leyes temporales de $R$, $L$ y $C$ que se transforman en impedancias y admitancias.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Establece las leyes de Kirchhoff de corrientes y tensiones (LKI y LKV), cuya forma lineal permanece invariante en fasores complejos.
- [[agrupacion-y-divisores-de-tension-y-corriente]] — Sus reglas serie, paralelo y divisores se aplican sin cambios sustituyendo resistencias por impedancias $Z(j\omega)$.
- [[teoremas-de-thevenin-y-norton]] — Se generalizan en RPS sustituyendo la resistencia de Thévenin $R_{\text{TH}}$ por una impedancia compleja $Z_{\text{TH}}(j\omega)$ y los generadores por fasores.
- [[circuitos-de-primer-orden-rc-y-rl]] — Muestra la parte transitoria que desaparece tras $4\tau$ para dar paso a la solución particular calculada por fasores.
- [[analisis-por-mallas-y-nudos]] — Usa directamente impedancias y admitancias para construir sistemas matriciales sistemáticos de corrientes de malla o tensiones de nudo.
- [[bobinas-acopladas-y-transformador-ideal]] — Convierte la inducción entre bobinas en reactancias mutuas $j\omega M$ (donde $M$ es la inductancia mutua) y escala impedancias según la relación de espiras $(N_1/N_2)^2$.
- [[potencia-compleja-y-valor-eficaz]] — Calcula potencia activa, reactiva y aparente a partir de fasores de pico o valores eficaces (RMS).
- [[maxima-transferencia-de-potencia-y-everitt]] — Aplica la conjugación de impedancias ($Z_L = Z_g^*$, entre carga $Z_L$ y generador $Z_g$) para maximizar la potencia media entregada.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Estudia cómo varían $Z(j\omega)$ e $Y(j\omega)$ con la frecuencia en redes $RLC$ hasta anular su parte imaginaria en resonancia.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Generaliza las sinusoides en el tiempo mediante exponenciales complejas continuas y discretas antes de pasar al análisis frecuencial.
- [[autofunciones-sli-y-series-de-fourier]] — Extiende el análisis fasorial a excitaciones periódicas arbitrarias mediante la respuesta en frecuencia $H(j\omega)$ y la serie de Fourier.
- [[numeros-complejos-euler-y-raices]] — Aporta el cuerpo complejo, la forma polar y la fórmula de Euler que convierten derivadas sinusoidales en álgebra fasorial.
- [[movimiento-armonico-simple-y-pendulos]] — Reutiliza los fasores rotatorios para proyectar posición, velocidad y aceleración en osciladores mecánicos lineales.
- [[superposicion-de-oscilaciones-y-figuras-de-lissajous]] — Aplica la suma fasorial de igual frecuencia y refuerza por qué frecuencias distintas deben sumarse en el dominio temporal.
- [[oscilaciones-amortiguadas-forzadas-y-resonancia]] — Usa el método fasorial para deducir la amplitud y el desfase estacionarios de un oscilador mecánico forzado.
- [[map-circuitos-iacr]] — Sitúa el análisis fasorial como puerta de entrada al bloque de régimen permanente sinusoidal del curso.

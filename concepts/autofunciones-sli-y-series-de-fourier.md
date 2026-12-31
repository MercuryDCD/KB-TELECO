---
area: senales-y-sistemas
subarea: fourier-y-analisis-espectral
secondary_areas:
  - circuitos-y-electronica
sources:
  - ssit
status: seed
aliases:
  - autofunción SLI
  - respuesta en frecuencia
  - serie de Fourier
  - serie trigonométrica de Fourier
  - espectro discreto
  - espectro hermítico
  - condiciones de Dirichlet
  - fenómeno de Gibbs
  - teorema de Parseval en series
prerequisites:
  - "[[senales-basicas-impulso-escalon-y-exponenciales]]"
  - "[[energia-potencia-y-parametros-de-senal]]"
  - "[[sistemas-sli-respuesta-al-impulso-y-convolucion]]"
  - "[[fasores-impedancia-y-admitancia]]"
updated: 2026-12-20
---

# Autofunciones SLI y Series de Fourier

Calcular la salida de un filtro con la integral de convolución de [[sistemas-sli-respuesta-al-impulso-y-convolucion]] exige deslizar e integrar señales para cada entrada nueva. Existe un atajo algebraico si descomponemos la entrada en ondas que atraviesan el sistema sin cambiar de forma. Las **exponenciales complejas** (ondas con giro sinusoidal y envolvente exponencial) de [[senales-basicas-impulso-escalon-y-exponenciales]] son **autofunciones** de todo sistema lineal e invariante (SLI). Al cruzarlo, solo cambian de amplitud y fase. Generalizamos los **fasores** (números complejos que congelan una sinusoide) de [[fasores-impedancia-y-admitancia]] a infinitas frecuencias. Así, la **serie de Fourier** representa cualquier señal periódica de [[energia-potencia-y-parametros-de-senal]] y abre paso a la [[transformada-de-fourier-continua-y-propiedades]].

## Intuición e Invariante

Una exponencial compleja atraviesa cualquier sistema lineal e invariante en el tiempo conservando su frecuencia exacta. Únicamente cambia su amplitud y su fase mediante un factor fijo para cada frecuencia. La serie de Fourier aprovecha esta propiedad para descomponer cualquier señal periódica continua en una suma infinita de ondas elementales armónicas.

Recuerda de [[senales-basicas-impulso-escalon-y-exponenciales]] que una sinusoide compleja representa un giro uniforme y forma senos y cosenos. Recuerda de [[sistemas-sli-respuesta-al-impulso-y-convolucion]] que un sistema **lineal** respeta sumas y escalados, y uno **invariante** reacciona igual en cualquier instante. En [[fasores-impedancia-y-admitancia]] ya aplicaste este principio para una sola frecuencia en circuitos eléctricos.

Imagina una cuerda de guitarra tensa que vibra en el aire. Al pulsarla no suena un único tono puro, sino una nota grave principal junto con armónicos agudos a frecuencias dobles, triples y sucesivas. Si esa mezcla cruza un amplificador lineal, cada armónico conserva su frecuencia original. El amplificador solo ajusta el volumen y el retraso de cada componente por separado.

Por ejemplo, toma una onda cuadrada periódica que alterna entre cero y un voltio cada segundo. Aunque muestra esquinas rectas y saltos bruscos, puede reconstruirse sumando ondas suaves. Basta combinar un nivel fijo de medio voltio con infinitos cosenos impares cada vez más rápidos y pequeños.

Dos invariantes ordenan esta teoría. Primero, las piezas armónicas son **ortogonales** (su producto promediado en un periodo vale cero). Por eso el peso de una frecuencia nunca altera los demás. Segundo, el **error cuadrático medio** (promedio de la diferencia al cuadrado) entre señal y serie cae a cero. Cerca de un salto brusco sobrevive un sobrepico de altura fija cuya **energía** (área del error al cuadrado) tiende a cero.

```mermaid
flowchart LR
    X["Entrada sinusoidal compleja pura"] --> SLI["Sistema lineal e invariante en el tiempo"]
    SLI --> Y["Misma frecuencia, escalada y desfasada"]
    classDef primary fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef ok fill:#064e3b,stroke:#34d399,color:#d1fae5,stroke-width:1.5px;
    class X,SLI primary;
    class Y ok;
```

## Formalismo Canónico

Llamamos **autofunción** de un sistema $T\{\cdot\}$ a una entrada $x(t)$ cuya salida devuelve la misma señal escalada por una constante compleja $K_x$ (**autovalor**):

$$
y(t) = T\{x(t)\} = K_x\,x(t)
$$

### Exponenciales complejas como autofunciones SLI

Probamos una exponencial compleja $x(t) = e^{st}$ en un sistema SLI con **respuesta impulsiva** $h(t)$ (salida ante un pulso unitario ideal en $t = 0$). Aquí $s = \sigma + j\omega$ es la **frecuencia compleja**. La parte $\sigma$ fija el crecimiento o decaimiento exponencial. La pulsación $\omega$ marca la frecuencia angular en radianes por segundo ($\text{rad/s}$), y $j = \sqrt{-1}$ es la unidad imaginaria. Aplicando la integral de convolución y sacando $e^{st}$ fuera respecto a la variable muda $\tau$:

$$
y(t) = \int_{-\infty}^{\infty} h(\tau)\,e^{s(t - \tau)}\,d\tau = e^{st}\underbrace{\int_{-\infty}^{\infty} h(\tau)\,e^{-s\tau}\,d\tau}_{H(s)} = H(s)\,e^{st}
$$

El autovalor $H(s)$ solo depende de $s$ y de $h(\tau)$, nunca de $t$, siempre que la integral sea finita. Distinguimos dos casos esenciales según $\sigma = \operatorname{Re}\{s\}$ (la **parte real** de $s$):
- **Exponencial compleja general ($\sigma \neq 0$):** $H(s) = \int_{-\infty}^{\infty} h(t)e^{-st}dt$ es la **función de transferencia**. Coincide con la **Transformada de Laplace**, una herramienta que extiende el análisis a señales que crecen o decaen exponencialmente.
- **Sinusoide compleja pura ($\sigma = 0$, $s = j\omega$):** la exponencial $e^{j\omega t}$ oscila con amplitud constante, y su autovalor se llama **respuesta en frecuencia** del sistema:

$$
H(j\omega) = \int_{-\infty}^{\infty} h(t)\,e^{-j\omega t}\,dt
$$

Escribimos $H(j\omega)$ con $j\omega$ en vez de $\omega$ para indicar que evaluamos $H(s)$ sobre el eje imaginario $s = j\omega$. Si una entrada se descompone como $x(t) = \sum_k a_k e^{j\omega_k t}$, por linealidad la salida es $y(t) = \sum_k a_k H(j\omega_k)e^{j\omega_k t}$. Así sustituimos integrales de convolución por simples multiplicaciones.

### Serie de Fourier exponencial y trigonométrica

Sea $x(t)$ una señal periódica continua de **periodo fundamental** $T_0 > 0$, es decir, $x(t + T_0) = x(t)$ para todo $t$. Su pulsación fundamental vale $\omega_0 = \frac{2\pi}{T_0}$. Construimos una base con las sinusoides complejas armónicas $e^{jk\omega_0 t}$ ($k \in \mathbb{Z}$), todas ellas periódicas de periodo $T_0$.

> [!note] Par de síntesis y análisis de la Serie de Fourier exponencial
> Definimos el **producto escalar** multiplicando una señal por el **complejo conjugado** ($^*$, signo imaginario invertido) de otra e integrando en un periodo $\langle T_0 \rangle$. Gracias a la **ortogonalidad** de la base armónica, cada coeficiente $a_k$ se calcula con una integral independiente:

$$
x(t) = \sum_{k=-\infty}^{\infty} a_k\,e^{jk\omega_0 t} = \sum_{k=-\infty}^{\infty} a_k\,e^{j k \frac{2\pi}{T_0} t} \qquad \text{(Síntesis)}
$$

$$
a_k = \frac{1}{T_0}\int_{\langle T_0 \rangle} x(t)\,e^{-jk\omega_0 t}\,dt = \frac{1}{T_0}\int_{\langle T_0 \rangle} x(t)\,e^{-j k \frac{2\pi}{T_0} t}\,dt \qquad \text{(Análisis)}
$$

Para deducir $a_k$, formamos la serie truncada a $2N + 1$ términos $x_N(t) = \sum_{k=-N}^{N} c_k e^{jk\omega_0 t}$. Minimizamos la energía del error en un periodo, $\varepsilon = \int_{\langle T_0 \rangle} |x(t) - x_N(t)|^2 dt$. Al expandir $|x - x_N|^2$ aplicamos la ortogonalidad de dos armónicos distintos ($k \neq l$):

$$
\int_{\langle T_0 \rangle} e^{jk\omega_0 t}\,\big(e^{jl\omega_0 t}\big)^*\,dt = \int_{\langle T_0 \rangle} e^{j(k - l)\omega_0 t}\,dt = \begin{cases} T_0, & k = l \\ 0, & k \neq l \end{cases}
$$

Los términos cruzados se anulan exactamente cuando $c_k = a_k$. Porque los armónicos son ortogonales, cada $a_k$ depende solo de $x(t)$ y de su propio armónico. Por eso, añadir más términos ($N$ mayor) nunca modifica los coeficientes ya hallados. Para $k = 0$, $a_0 = \frac{1}{T_0}\int_{\langle T_0 \rangle} x(t)\,dt$ coincide con el **valor medio** de la señal.

Si además $x(t)$ es **real** ($x(t) = x^*(t)$), conjugar la síntesis demuestra que los armónicos simétricos forman pares complejos conjugados:

$$
a_{-k} = a_k^* \quad \text{y} \quad a_0 \in \mathbb{R} \qquad \Longleftrightarrow \qquad |a_{-k}| = |a_k|, \quad \arg(a_{-k}) = -\arg(a_k)
$$

Esta simetría significa que **el espectro de una señal real es hermítico** (módulo par y fase impar). Al sumar los dos fasores opuestos de cada pareja ($k$ y $-k$), sus partes imaginarias se cancelan: $a_k e^{jk\omega_0 t} + a_k^* e^{-jk\omega_0 t} = 2\operatorname{Re}\{a_k e^{jk\omega_0 t}\}$, donde $\operatorname{Re}\{\cdot\}$ es la parte real. Aplicando la **fórmula de Euler** ($e^{j\theta} = \cos\theta + j\sin\theta$) y escribiendo $a_k = |a_k|e^{j\theta_k} = \frac{1}{2}(B_k - jC_k)$ (con $B_k, C_k \in \mathbb{R}$), obtenemos las dos **formas trigonométricas** reales:

$$
x(t) = a_0 + \sum_{k=1}^{\infty} 2|a_k|\cos(k\omega_0 t + \theta_k) = a_0 + \sum_{k=1}^{\infty} \big(B_k\cos(k\omega_0 t) + C_k\sin(k\omega_0 t)\big)
$$

Aquí $B_k = 2\operatorname{Re}\{a_k\} = \frac{2}{T_0}\int_{\langle T_0 \rangle} x(t)\cos(k\omega_0 t)\,dt$, mientras $\operatorname{Im}\{\cdot\}$ denota la parte imaginaria y $C_k = -2\operatorname{Im}\{a_k\} = \frac{2}{T_0}\int_{\langle T_0 \rangle} x(t)\sin(k\omega_0 t)\,dt$. Si $x(t)$ es real y par, todos los $a_k$ son reales ($C_k = 0$). Si es real e impar, todos los $a_k$ son imaginarios puros ($B_k = 0$ y $a_0 = 0$).

### Espectro de frecuencias y Teorema de Parseval

Llamamos **espectro de frecuencias** a la gráfica de los coeficientes $a_k$ frente a la pulsación $\omega = k\omega_0$. Como solo aparecen múltiplos enteros de $\omega_0$, el espectro es **discreto en frecuencia**. Al ser $a_k$ complejo, se dibujan dos gráficas: **espectro de módulo** ($|a_k|$) y **espectro de fase** ($\arg(a_k)$ en $(-\pi, \pi]$). Las pulsaciones negativas $-k\omega_0$ representan giros horarios necesarios para formar senos y cosenos reales.

Al sustituir $c_k = a_k$ en el error $\varepsilon$ y hacer $N \to \infty$ cuando la energía del error se anula, igualamos potencia temporal y suma espectral:

> [!important] Teorema de Parseval para señales periódicas
> La **potencia media** normalizada $P_{\text{av}}$ (promedio de $|x(t)|^2$ en un periodo, vista en [[energia-potencia-y-parametros-de-senal]]) equivale a sumar las potencias medias $|a_k|^2$ de cada armónico complejo:

$$
P_{\text{av}} = \frac{1}{T_0}\int_{\langle T_0 \rangle} |x(t)|^2\,dt = \sum_{k=-\infty}^{\infty} |a_k|^2
$$

### Convergencia de Dirichlet y fenómeno de Gibbs

¿Cuándo reproduce $x_N(t)$ a $x(t)$ al hacer $N \to \infty$? Distinguimos dos tipos de convergencia:
1. **Convergencia en energía ($L^2$, funciones con energía finita en un periodo):** si $\int_{\langle T_0 \rangle}|x(t)|^2 dt < \infty$, los coeficientes $a_k$ son finitos. La energía del error $\int_{\langle T_0 \rangle}|x(t) - x_N(t)|^2 dt$ tiende a $0$. Dos señales que solo difieren en puntos aislados (área nula) comparten idénticos $a_k$.
2. **Convergencia puntual (Condiciones de Dirichlet):** garantizan $\lim_{N \to \infty} x_N(t) = x(t)$ en todo punto continuo si en un periodo se cumplen tres requisitos:
   - La señal es absolutamente integrable: $\int_{\langle T_0 \rangle}|x(t)|dt < \infty$.
   - Tiene un número finito de máximos y mínimos.
   - Tiene un número finito de saltos bruscos (discontinuidades de primera especie).

En un salto en $t_0$, la serie converge al promedio entre $x(t_0^-)$ (valor justo antes del salto) y $x(t_0^+)$ (valor justo después):

$$
\lim_{N \to \infty} x_N(t_0) = \frac{x(t_0^-) + x(t_0^+)}{2}
$$

Cuando $x(t)$ presenta saltos aparece el **fenómeno de Gibbs**. Cerca de la discontinuidad, la serie no converge de manera uniforme. Forma un sobrepico que rebasa siempre alrededor de un $9\%$ la altura total del salto (llega a $\approx 1.09$ en un salto de $0$ a $1$). Al sumar más términos $N$, el pico no baja, pero se estrecha hacia el salto y su energía tiende a cero. En un osciloscopio de ancho de banda limitado, ese rizado aparece junto a cada flanco de una onda cuadrada.

![[assets/autofunciones-sli-y-series-de-fourier-gibbs-y-espectro.svg]]

**Ejemplo resuelto (onda cuadrada periódica):** sea $x(t)$ periódica de periodo $T_0$, igual a $1$ en $(-T_1, T_1)$ y $0$ en el resto del periodo $[-T_0/2, T_0/2]$ (con $2T_1 < T_0$). Calculamos sus coeficientes para $k \neq 0$ y el límite en $k = 0$:

$$
a_k = \frac{1}{T_0}\int_{-T_1}^{T_1} 1 \cdot e^{-jk\omega_0 t}\,dt = \frac{1}{T_0}\left[\frac{e^{-jk\omega_0 t}}{-jk\omega_0}\right]_{-T_1}^{T_1} = \frac{2\sin(k\omega_0 T_1)}{k\omega_0 T_0} = \frac{\sin(k\omega_0 T_1)}{\pi k} \quad (k \neq 0)
$$

$$
a_0 = \lim_{k \to 0}\frac{\sin(k\omega_0 T_1)}{\pi k} = \frac{\omega_0 T_1}{\pi} = \frac{2T_1}{T_0}
$$

Con un **ciclo de trabajo** (fracción del periodo en que la señal vale $1$) del $50\%$, tenemos $2T_1 = T_0/2$ y $\omega_0 T_1 = \pi/2$. Entonces resulta $a_0 = 1/2$, los armónicos pares no nulos valen $0$ ($\sin(k\pi/2) = 0$) y los impares valen $a_k = \frac{(-1)^{(k-1)/2}}{\pi k}$. Como $x(t)$ es real y par, todos los $a_k$ son reales.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con autofunciones y series de Fourier
> - **Confundir convergencia en energía con convergencia puntual:** aunque el error medio caiga a cero, el sobrepico de Gibbs ($\approx 9\%$ del salto) nunca baja de amplitud al aumentar $N$; solo se estrecha horizontalmente.
> - **Olvidar el factor $1/2$ al convertir $a_k$ a cosenos:** la amplitud de cada $\cos(k\omega_0 t)$ ($k \ge 1$) vale $2|a_k|$ porque agrupa $+k$ y $-k$. Para $\cos(\omega_0 t) = \frac{1}{2}e^{j\omega_0 t} + \frac{1}{2}e^{-j\omega_0 t}$, se cumple $a_1 = a_{-1} = 1/2$.
> - **Aplicar series de Fourier a señales no periódicas:** integrar $e^{-t}u(t)$ en un intervalo finito calcula el espectro de su repetición periódica artificial, no su espectro continuo real.
> - **Suponer $H(j\omega)$ siempre finita:** converge si el sistema es estable BIBO (*Bounded-Input Bounded-Output*: entrada acotada genera salida acotada) o admite transformada generalizada. Esta última usa impulsos de Dirac en frecuencia. Los sistemas inestables exigen la Transformada de Laplace.

Las señales patológicas que violan Dirichlet (como $\sin(1/t)$ en $(0,1)$, con infinitos extremos, o $1/t$) no existen físicamente. Toda señal periódica física de potencia media finita admite una serie convergente.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** define la serie exponencial con $\omega_0 = 2\pi/T_0$ y coeficientes $a_k$ (en [[fasores-impedancia-y-admitancia]], cada armónico real equivale a un fasor de módulo $2|a_k|$). Expresa la envolvente del pulso rectangular con la función seno cardinal normalizada $\operatorname{sinc}(u) = \frac{\sin(\pi u)}{\pi u}$, dando $a_k = \frac{2T_1}{T_0}\operatorname{sinc}\left(\frac{k\omega_0 T_1}{\pi}\right)$.
- **Introducción al Análisis de Circuitos (IACR):** en [[fasores-impedancia-y-admitancia]] resuelve redes en régimen permanente usando un fasor $X = A_m e^{j\phi}$ para $A_m\cos(\omega t + \phi)$ con $\operatorname{Re}\{Xe^{j\omega t}\}$. Ante excitaciones periódicas no sinusoidales, descompone la fuente en serie de Fourier y aplica superposición multiplicando cada $a_k$ por $H(jk\omega_0)$.
- **Literatura clásica (Oppenheim y Willsky):** utiliza la misma notación $a_k$ y deduce la Transformada de Fourier continua llevando el periodo $T_0 \to \infty$.

## Conceptos Relacionados

- [[senales-basicas-impulso-escalon-y-exponenciales]] — Aporta las exponenciales complejas $c e^{at}$, sus propiedades de periodicidad y la fórmula de Euler empleadas aquí como base ortogonal.
- [[energia-potencia-y-parametros-de-senal]] — Define la potencia media $P_{\text{av}}$ y clasifica las señales periódicas como señales de potencia media finita conectadas mediante el teorema de Parseval.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Proporciona la integral de convolución con $h(t)$ de la que se deduce inmediatamente que $e^{st}$ y $e^{j\omega t}$ son autofunciones SLI.
- [[fasores-impedancia-y-admitancia]] — Conecta el caso particular de una única frecuencia $\omega$ en redes eléctricas lineales, donde $H(j\omega)$ adopta la forma de función de red o impedancia/admitancia.
- [[transformada-de-fourier-continua-y-propiedades]] — Extiende la serie de Fourier haciendo $T_0 \to \infty$ para analizar señales aperiódicas de energía finita y unifica ambos mundos mediante deltas de Dirac.
- [[transformada-de-fourier-en-tiempo-discreto-dtft]] — Adapta las autofunciones discretas $e^{j\Omega n}$ y la serie finita de $N_0$ armónicos al espectro periódico de las secuencias.
- [[representacion-matricial-y-cambio-de-base]] — Proporciona el análogo finito-dimensional mediante semejanza $P^{-1}MP$: cambiar a una base propia vuelve diagonal un operador lineal.
- [[producto-interno-norma-y-cauchy-schwarz]] — Formaliza en dimensión finita el producto interno hermítico que aquí se integra sobre un periodo entre armónicos complejos.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Demuestra el teorema de mejor aproximación, la desigualdad de Bessel y la identidad de Parseval que rigen las series de Fourier truncadas.
- [[autovalores-autovectores-y-diagonalizacion]] — Desarrolla en espacios finito-dimensionales la noción de autovalores y autovectores que se generaliza aquí a $H(j\omega)$ y $e^{j\omega t}$.
- [[numeros-complejos-euler-y-raices]] — Proporciona la fórmula de Euler y las propiedades del conjugado complejo sobre las que se construye el espectro armónico hermítico.
- [[convergencia-puntual-y-uniforme-de-funciones]] — Explica formalmente por qué las oscilaciones de Gibbs en ondas con saltos nacen de la falta de convergencia uniforme junto a cada discontinuidad.
- [[interferencia-batidos-y-ondas-estacionarias]] — Ofrece la interpretación física de los armónicos $f_n = n f_1$ como modos normales discretos en cuerdas tensas y tubos sonoros.
- [[map-ssit]] — Integra las autofunciones SLI y las series de Fourier como apertura del bloque de análisis espectral en tiempo continuo.

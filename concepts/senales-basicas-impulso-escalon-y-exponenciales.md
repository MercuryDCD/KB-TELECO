---
area: senales-y-sistemas
subarea: analisis-temporal-y-sistemas-sli
secondary_areas:
  - circuitos-y-electronica
sources: [ssit]
status: seed
aliases:
  - delta de Dirac
  - delta de Kronecker
  - impulso unitario
  - propiedad de tamizado
  - escalón unidad
  - función de Heaviside
  - rampa unitaria
  - exponencial compleja
  - derivada de discontinuidades
prerequisites:
  - "[[senales-continuas-discretas-y-transformaciones]]"
updated: 2026-12-20
---

# Señales Básicas: Impulso, Escalón, Rampa y Exponenciales

Para analizar señales complejas como la voz o los datos, las descomponemos en piezas elementales conocidas. Partimos de los operadores que acumulan o miden cambios de [[senales-continuas-discretas-y-transformaciones]] (integrador, derivador, acumulador y diferencia primera). Con ellos construimos la exponencial compleja (oscilación modulada), el impulso unitario, el escalón unidad y la rampa. Estas piezas permiten muestrear puntos, derivar saltos, modelar descargas en los almacenes de energía de [[elementos-con-memoria-y-condiciones-iniciales]] y preparar la convolución (combinación de impulsos).

## Intuición e Invariante

Las señales básicas forman el alfabeto mínimo para reconstruir cualquier señal continua o discreta como una suma ponderada de piezas simples. La exponencial compleja encapsula el crecimiento, el decaimiento y la oscilación sinusoidal. Por su parte, la familia impulso–escalón–rampa captura los cambios bruscos, los encendidos y las acumulaciones lineales.

Imagina una canción tocada al piano. Aunque la presión sonora parezca caótica, puede descomponerse en notas puras sostenidas (sinusoides que se apagan exponencialmente). También puede verse como una sucesión rapidísima de instantes de amplitud medida. El primer enfoque usa exponenciales complejas; el segundo usa impulsos unitarios.

Por ejemplo, supón que cierras un interruptor y conectas una pila ideal de cinco voltios a un condensador descargado. Su tensión salta al instante de cero a cinco voltios, formando un **escalón**. Para lograr ese cambio instantáneo de carga debe circular un pico brevísimo de corriente infinita pero de carga finita: eso es un **impulso de Dirac**.

Dos invariantes gobiernan este catálogo. Primero, integrar o acumular avanza un peldaño en la cadena $\text{impulso} \to \text{escalón} \to \text{rampa}$, y derivar o restar muestras contiguas la recorre al revés. Segundo, muestrear una sinusoide en instantes enteros cambia su periodicidad. Ritmos de oscilación distintos generan exactamente las mismas muestras. Además, la secuencia solo se repite si su ciclo encaja en una fracción entera del paso muestral.

## Formalismo Canónico

### Exponenciales complejas continuas y discretas

En tiempo continuo, la **exponencial compleja** general tiene la forma $x(t) = c\,e^{a t}$, donde $c, a \in \mathbb{C}$ son constantes complejas y $j = \sqrt{-1}$. Expresamos $c = |c|e^{j\arg(c)}$ en forma módulo-argumental y $a = \operatorname{Re}(a) + j\operatorname{Im}(a)$ en parte real e imaginaria. Al aplicar Euler ($e^{j\theta} = \cos\theta + j\sin\theta$), obtenemos una envolvente real multiplicada por una sinusoide compleja:

$$
x(t) = c\,e^{a t} = \underbrace{|c|\,e^{\operatorname{Re}(a)t}}_{\text{envolvente real}} \cdot \underbrace{e^{j\big(\operatorname{Im}(a)t + \arg(c)\big)}}_{\text{sinusoide compleja}}
$$

- **Exponencial real ($\operatorname{Im}(a) = 0$):** si $\operatorname{Re}(a) > 0$, la magnitud $|x(t)|$ crece hacia $+\infty$ (y $x(t) \to -\infty$ si $c < 0$ real). Si $\operatorname{Re}(a) < 0$, decae hacia cero; si $\operatorname{Re}(a) = 0$, da la constante $c$.
- **Sinusoide compleja continua ($\operatorname{Re}(a) = 0$):** llamamos $\omega_0 = \operatorname{Im}(a)$ a la **pulsación** ($\text{rad/s}$) y $\phi = \arg(c)$ a la fase inicial. Sus partes real e imaginaria son $\cos(\omega_0 t + \phi)$ y $\sin(\omega_0 t + \phi)$, desfasadas $\pi/2$. Para todo $\omega_0 \neq 0$, es **siempre periódica** porque $e^{j\omega_0(t + T_0)} = e^{j\omega_0 t}$ siempre tiene solución. Su **periodo fundamental** (tiempo mínimo tras el cual se repite idéntica) vale $T_0 = \frac{2\pi}{|\omega_0|}$, y su frecuencia en hercios es $f_0 = \frac{1}{T_0} = \frac{|\omega_0|}{2\pi}$.

En tiempo discreto, la señal análoga es $x[n] = c\,e^{a n}$ para índices enteros ($n \in \mathbb{Z}$). Su parte real de exponente genera una **sucesión geométrica** $|c|\,r^n$ con $r = e^{\operatorname{Re}(a)} > 0$ (creciente si $r > 1$, decreciente si $0 < r < 1$). Para la sinusoide discreta $x[n] = e^{j(\Omega_0 n + \phi)}$ (con **pulsación normalizada** $\Omega_0 = \operatorname{Im}(a)$ en radianes por muestra), surgen dos propiedades únicas:

> [!important] Doble propiedad diferencial de la sinusoide discreta $e^{j\Omega_0 n}$
> 1. **Periodicidad temporal condicionada:** exigir $x[n + N_0] = x[n]$ obliga a que $\Omega_0 N_0 = 2\pi k$ para enteros $k \in \mathbb{Z}$ y $N_0 \ge 1$. Por tanto, solo es periódica si $\frac{\Omega_0}{2\pi} = \frac{k}{N_0}$ es un número **racional** ($\mathbb{Q}$). Si $\Omega_0$ no es múltiplo de $2\pi$, su periodo fundamental $N_0$ es el denominador positivo de la fracción irreducible $\frac{|\Omega_0|}{2\pi} = \frac{k}{N_0}$ ($\gcd(k, N_0) = 1$). Si $\Omega_0 = 2\pi m$ ($m \in \mathbb{Z}$), la secuencia es constante y $N_0 = 1$.
> 2. **Periodicidad en frecuencia cada $2\pi$:** sumar múltiplos enteros de $2\pi$ a $\Omega_0$ da exactamente la **misma secuencia**, pues $2\pi k n$ son vueltas completas ($e^{j2\pi k n} = 1$). En consecuencia, todas las sinusoides discretas distintas caben dentro de un intervalo de anchura $2\pi$, típicamente $[0, 2\pi)$ o $[-\pi, \pi)$.

La identidad que explica la periodicidad espectral cada $2\pi$ se comprueba directamente factorizando el exponente:

$$
e^{j(\Omega_0 + 2\pi k)n} = e^{j\Omega_0 n}\,e^{j2\pi k n} = e^{j\Omega_0 n}
$$

### Impulso unitario: Delta de Dirac $\delta(t)$ y Delta de Kronecker $\delta[n]$

En tiempo discreto, el **impulso unitario** o **delta de Kronecker** $\delta[n]$ vale $1$ en el origen y $0$ fuera de él. En tiempo continuo, la **delta de Dirac** $\delta(t)$ es una **distribución** (un objeto definido por su efecto dentro de una integral). Se anula fuera del origen y extrae el valor en cero al integrarse con cualquier función continua en $t = 0$:

$$
\delta[n] = \begin{cases} 1, & n = 0 \\ 0, & n \neq 0 \end{cases} \qquad \qquad \delta(t) = 0 \text{ para } t \neq 0 \quad \text{tal que} \quad \int_{-\infty}^{\infty} x(t)\,\delta(t)\,dt = x(0)
$$

Haciendo $x(t) = 1$ obtenemos que el área total bajo $\delta(t)$ vale exactamente $1$ ($\int_{-\infty}^{\infty}\delta(t)dt = 1$). Para deducciones como aproximar integrales con rectángulos (sumas de Riemann), modelamos $\delta(t)$ con un pulso $\delta_\Delta(t)$ de anchura $\Delta$ y altura $1/\Delta$. Al hacer $\Delta \to 0$, el pulso se estrecha y crece manteniendo área unitaria. Gráficamente lo dibujamos como una flecha vertical de altura $1$ (su área).

> [!note] Propiedad de tamizado (muestreo) y descomposición en impulsos
> Multiplicar una señal por un impulso desplazado a un instante fijo $t_0$ (o índice $k$) aísla su amplitud en ese punto. Integrar o sumar todas esas muestras reconstruye la señal como suma ponderada de impulsos:
> - **Muestreo puntual:** $x(t)\,\delta(t - t_0) = x(t_0)\,\delta(t - t_0)$ y $\int_{-\infty}^{\infty} x(t)\,\delta(t - t_0)\,dt = x(t_0)$. En discreto: $x[n]\,\delta[n - k] = x[k]\,\delta[n - k]$.
> - **Escalado temporal de la delta:** al comprimir o reflejar el eje, conservar el área unitaria exige dividir por $|a|$. Por tanto, $\delta(at) = \frac{1}{|a|}\delta(t)$ con $a \neq 0$. En particular, $\delta(-t) = \delta(t)$ es par (simétrica respecto al origen).

A partir del muestreo por impulsos desplazados, cualquier señal continua o secuencia admite una **representación universal en impulsos**:

$$
x(t) = \int_{-\infty}^{\infty} x(\tau)\,\delta(t - \tau)\,d\tau, \qquad x[n] = \sum_{k=-\infty}^{\infty} x[k]\,\delta[n - k]
$$

### Escalón unidad, rampa y derivada de discontinuidades

El **escalón unidad** vale $0$ en tiempos negativos y $1$ en tiempos positivos. En discreto vale $1$ también en $n = 0$, mientras que en continuo suele dejarse indefinido en el salto $t = 0$. Sirve como "interruptor" para recortar señales a un intervalo. Por ejemplo, forma el pulso rectangular unitario $\Pi(t) = u(t + 1/2) - u(t - 1/2)$ o la exponencial causal (nula para $t < 0$) $e^{at}u(t)$:

$$
u(t) = \begin{cases} 0, & t < 0 \\ 1, & t > 0 \end{cases} \qquad \qquad u[n] = \begin{cases} 0, & n < 0 \\ 1, & n \ge 0 \end{cases}
$$

Al integrar o acumular el impulso obtenemos el escalón. Al integrar o acumular el escalón obtenemos la **rampa unitaria** ($r(t)$ y $r[n]$). Aplicar los operadores inversos (derivador o diferencia primera) devuelve la señal anterior:

$$
u(t) = \int_{-\infty}^{t} \delta(\tau)\,d\tau \;\Longleftrightarrow\; \delta(t) = \frac{du(t)}{dt}, \qquad u[n] = \sum_{m=-\infty}^{n} \delta[m] \;\Longleftrightarrow\; \delta[n] = u[n] - u[n-1]
$$

$$
r(t) = \int_{-\infty}^{t} u(\tau)\,d\tau = t\,u(t) = \begin{cases} 0, & t < 0 \\ t, & t \ge 0 \end{cases}, \qquad r[n] = \sum_{m=-\infty}^{n} u[m] = \begin{cases} 0, & n < 0 \\ n + 1, & n \ge 0 \end{cases}
$$

![[assets/senales-basicas-impulso-escalon-y-exponenciales-catalogo.svg]]

Supón que $x(t)$ tiene una **discontinuidad de primera especie** (salto finito) en $t = t_0$. Unimos su tramo izquierdo $x_i(t)$ y su tramo derecho $x_d(t)$ mediante escalones: $x(t) = x_i(t)\,u(-t + t_0) + x_d(t)\,u(t - t_0)$. Al derivar con la regla del producto, $\frac{d}{dt}u(-t + t_0) = -\delta(t - t_0)$ y $\frac{d}{dt}u(t - t_0) = \delta(t - t_0)$. Por tanto, el salto genera un impulso ponderado por su altura:

$$
\frac{dx(t)}{dt} = \left[\frac{dx_i(t)}{dt}\,u(-t + t_0) + \frac{dx_d(t)}{dt}\,u(t - t_0)\right] + \big(x_d(t_0^+) - x_i(t_0^-)\big)\,\delta(t - t_0)
$$

donde $x_d(t_0^+)$ y $x_i(t_0^-)$ son los límites laterales por la derecha y por la izquierda en $t_0$.

**Ejemplo resuelto (periodicidad discreta y derivada con salto):**
1. *Periodicidad de $x[n] = \cos(n) + \cos\big(\frac{4\pi}{7}n\big)$:* en el segundo término $\frac{\Omega_2}{2\pi} = \frac{2}{7} \in \mathbb{Q}$, por lo que es periódico con $N_2 = 7$. En cambio, $\frac{\Omega_1}{2\pi} = \frac{1}{2\pi}$ es irracional. Así, $\cos(n)$ **no** es periódica y la suma tampoco lo es.
2. *Derivada de $x(t) = e^{-2t}u(t - 1)$:* vale $0$ para $t < 1$ y $e^{-2t}$ para $t > 1$. En $t_0 = 1$ hay un salto de $0$ a $e^{-2}$. Aplicando la fórmula, $\frac{dx(t)}{dt} = -2e^{-2t}u(t - 1) + e^{-2}\delta(t - 1)$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes con impulsos y sinusoides discretas
> - **Olvidar el factor $1/|a|$ en $\delta(at - b)$:** al escribir $\delta(2t - 4) = \delta\big(2(t - 2)\big)$, el impulso se sitúa en $t = 2$. Sin embargo, su peso pasa a ser $\frac{1}{2}\delta(t - 2)$, no $1$.
> - **Dar por periódica cualquier sinusoide discreta:** aunque la envolvente continua de $\sin(n)$ tiene periodo $2\pi$, sus muestras en $n \in \mathbb{Z}$ nunca vuelven a repetirse exactamente porque $2\pi$ es irracional.
> - **Confundir frecuencia alta en discreto:** en continuo, $\cos(\omega t)$ oscila más rápido cuanto mayor es $\omega$. En discreto, $\Omega_0 = \pi$ es la oscilación máxima ($+1, -1, +1\dots$), mientras $\Omega_0 = 2\pi$ vuelve a ser constante igual a $1$.
> - **Multiplicar $\delta(t)$ por una función discontinua en $t = 0$:** la propiedad $\int x(t)\delta(t)dt = x(0)$ exige que $x(t)$ sea continua en el punto del impulso.

En circuitos ideales (como en [[elementos-con-memoria-y-condiciones-iniciales]]), $\delta(t)$ aparece al conmutar sin resistencia en serie. Eso fuerza un cambio instantáneo en la tensión de un condensador o en la corriente de una bobina. En la realidad, la resistencia parásita limita ese pico a un pulso muy estrecho y alto de carga o flujo finito.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** define la rampa discreta como el acumulador exacto de $u[n]$, es decir $r[n] = \sum_{m=-\infty}^n u[m] = (n + 1)u[n]$ (vale $1$ en $n = 0$). En el Capítulo 1 usa $\omega_0$ también para secuencias. Esta base reserva $\omega$ para continuo y $\Omega$ para discreto, evitando colisiones con la transformada de Fourier en tiempo discreto (DTFT) y la Transformada Z.
- **Literatura anglosajona (Oppenheim y Willsky):** define la rampa discreta desplazada un paso como $r[n] = n\,u[n]$ (vale $0$ en $n = 0$). Eso equivale a acumular $u[m-1]$ en lugar de $u[m]$, por lo que conviene verificar el convenio de cada tabla.
- **Análisis de Circuitos (IACR):** conecta las exponenciales complejas $c\,e^{at}$ con la respuesta libre exponencial $k e^{st}$ de [[circuitos-de-primer-orden-rc-y-rl]]. Cuando $\operatorname{Re}(a) = 0$, las vincula con los fasores (vectores fijos de amplitud y fase) de [[fasores-impedancia-y-admitancia]].

## Conceptos Relacionados

- [[senales-continuas-discretas-y-transformaciones]] — Define los operadores integrador, acumulador, derivador y diferencia primera que conectan impulso, escalón y rampa, así como el criterio de periodicidad.
- [[energia-potencia-y-parametros-de-senal]] — Clasifica estas señales básicas según su energía y potencia media ($u(t)$ tiene potencia media $1/2$ y $r(t)$ ninguna finita).
- [[fasores-impedancia-y-admitancia]] — Especializa las sinusoides complejas continuas ($\operatorname{Re}(a)=0$) en fasores congelados en $t=0$ para resolver redes lineales en régimen permanente.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Muestra físicamente por qué un salto de tensión en un condensador ideal o de corriente en una bobina ideal exige un impulso de Dirac.
- [[circuitos-de-primer-orden-rc-y-rl]] — Modela transitorios físicos mediante exponenciales reales unilaterales $K e^{-t/\tau}u(t)$ resueltas con el escalón unidad.
- [[sistemas-interconexion-y-propiedades]] — Usa el escalón $u[n]$ y las sinusoides como señales de prueba para diagnosticar inestabilidad (salidas no acotadas) y periodicidad en sistemas invariantes.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Usa los impulsos $\delta(t)$ y $\delta[n]$ junto con el tamizado para deducir la convolución en sistemas lineales e invariantes (SLI).
- [[autofunciones-sli-y-series-de-fourier]] — Emplea las sinusoides complejas armónicas como base ortogonal para descomponer señales periódicas y estudiar su paso por sistemas SLI.
- [[transformada-de-fourier-continua-y-propiedades]] — Aprovecha la delta de Dirac en frecuencia para construir la transformada generalizada de sinusoides, constantes y trenes de impulsos.
- [[teorema-de-muestreo-nyquist-y-aliasing]] — Modela el muestreo ideal mediante un tren de deltas de Dirac y conecta la periodicidad módulo $2\pi$ de las sinusoides discretas con el solapamiento espectral.
- [[transformada-de-fourier-en-tiempo-discreto-dtft]] — Usa las exponenciales discretas $e^{j\Omega n}$, la delta de Kronecker $\delta[n]$ y el escalón $u[n]$ como base de sus pares canónicos periódicos.
- [[transformada-de-laplace-bilateral-y-roc]] — Toma las exponenciales causales y anticausales junto con $\delta(t)$ y $u(t)$ como base de sus pares canónicos en $s$.
- [[transformada-z-bilateral-y-roc]] — Usa la delta de Kronecker $\delta[n]$, el escalón $u[n]$ y las exponenciales discretas $a^n u[n]$ y $-a^n u[-n-1]$ como pares fundamentales en el plano $z$.
- [[numeros-complejos-euler-y-raices]] — Aporta la fórmula de Euler y las raíces de la unidad que unen exponenciales complejas, senos, cosenos y periodicidad.
- [[limites-de-funciones-y-entornos]] — Fundamenta los límites laterales de señales y el paso al límite $\Delta \to 0$ de pulsos rectangulares hacia el impulso de Dirac.
- [[continuidad-y-teoremas-sobre-intervalos]] — Formaliza la discontinuidad de primera especie (salto finito) del escalón unitario y la extensión por continuidad frente a saltos físicos.
- [[derivabilidad-recta-tangente-y-reglas]] — Extiende la derivación clásica más allá de picos y saltos discontinuos mediante la delta de Dirac y su relación integral con el escalón.
- [[map-ssit]] — Integra el catálogo de señales elementales como cierre de la caja de herramientas previa al estudio de parámetros energéticos y sistemas SLI.

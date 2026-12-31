---
area: senales-y-sistemas
subarea: analisis-temporal-y-sistemas-sli
secondary_areas:
  - circuitos-y-electronica
sources: [ssit]
status: seed
aliases:
  - energía de una señal
  - potencia media
  - potencia instantánea normalizada
  - valor medio de una señal
  - valor eficaz
  - RMS
  - señal de energía finita
  - señal de potencia media finita
prerequisites:
  - "[[senales-continuas-discretas-y-transformaciones]]"
  - "[[potencia-compleja-y-valor-eficaz]]"
updated: 2026-12-20
---

# Energía, Potencia y Parámetros de Señal

Para decidir qué transformada (Fourier, Laplace o Z) analiza una señal sin que sus integrales diverjan, necesitamos medir su tamaño global. En [[potencia-compleja-y-valor-eficaz]] calculamos la potencia media y el **valor eficaz** (amplitud continua de igual calentamiento) sobre redes con oposición al paso de corriente alterna (impedancias). Aquí extendemos esas métricas a cualquier señal ininterrumpida o por muestras de [[senales-continuas-discretas-y-transformaciones]]. Normalizamos la carga a un ohmio ($1\,\Omega$) para aislar la forma de la señal y clasificarla en tres regímenes energéticos.

## Intuición e Invariante

El valor medio mide el nivel constante alrededor del cual oscila una señal. La energía total suma la intensidad de toda su historia, y la potencia media mide su ritmo promedio de entrega. Según si estas dos últimas métricas convergen o divergen, toda señal cae en uno de tres regímenes que fijan qué herramienta matemática permite estudiarla.

Imagina dos formas de emitir un sonido. Un chasquido breve con los dedos dura menos de un segundo y luego vuelve el silencio. Entrega una cantidad finita de energía acústica, pero su promedio a lo largo de toda la eternidad cae a cero. Por el contrario, una sirena encendida sin fin aporta un ritmo constante y finito de potencia cada segundo. Por ello, su energía acumulada durante tiempo infinito crece sin límite.

Por ejemplo, una exponencial decreciente que se apaga rápido tras encenderse acumula una energía normalizada finita de medio julio, con potencia media nula. Una onda sinusoidal de dos voltios de pico acumula energía infinita. Sin embargo, mantiene una potencia media finita de dos vatios sobre una carga de un ohmio. Por último, una rampa que crece sin techo tiene tanto energía como potencia media infinitas.

Dos invariantes ordenan este comportamiento. Primero, **energía finita y potencia media finita positiva son incompatibles**: si la energía total es finita, promediarla sobre un tiempo infinito siempre da cero. Segundo, desplazar o invertir el tiempo conserva intactas la energía y la potencia media. En cambio, comprimir o estirar el tiempo continuo cambia la energía pero **deja invariante la potencia media**.

## Formalismo Canónico

La teoría de señales se abstrae de si la onda representa tensión, corriente o presión sonora. Por ello define la **potencia instantánea normalizada** sobre una resistencia unidad ($R = 1\,\Omega$). Además usa el módulo al cuadrado $|x(\cdot)|^2 = x(\cdot)\,x^*(\cdot)$ para abarcar señales complejas, donde $x^*$ conjuga (invierte el signo imaginario) y $(\cdot)$ vale para $t$ o $[n]$:

$$
P_i\big(x(t)\big) = |x(t)|^2, \qquad P_i\big(x[n]\big) = |x[n]|^2
$$

Si la señal es una corriente $i(t)$ en una resistencia $R$, multiplica las métricas normalizadas por $R$. Así recuperas julios ($\text{J}$) y vatios ($\text{W}$). Si es una tensión $v(t)$, divídelas por $R$.

### Valor medio, energía total, potencia media y valor eficaz

Para señales infinitas, promediamos en una ventana simétrica centrada en el origen y luego tomamos el límite hacia infinito. En continuo tiene anchura $2T$ sobre $[-T, T]$; en discreto suma $2N + 1$ muestras sobre $[-N, N]$ ($N$ a cada lado más $n = 0$). Si la señal es periódica (se repite cada $T_0$ segundos o $N_0$ muestras), basta promediar en un periodo cualquiera ($t \in \langle T_0\rangle$ o $n \in \langle N_0\rangle$):

> [!note] Métricas globales en tiempo continuo y discreto
> Las siguientes ecuaciones definen cuatro parámetros clave en ambos dominios. Incluyen el nivel medio, la energía total, la potencia media y el valor eficaz (RMS, *Root Mean Square*).

**Valor medio** (componente continua, $x_{\text{av}}$ o $\langle x \rangle$), calculado en ventana simétrica o sobre un periodo ($t \in \langle T_0\rangle$, $n \in \langle N_0\rangle$) si la señal es periódica:

$$
x_{\text{av}} = \langle x(t)\rangle = \lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} x(t)\,dt \;\Big(\text{periódica: }\frac{1}{T_0}\int_{\langle T_0\rangle} x(t)\,dt\Big)
$$

$$
x_{\text{av}} = \langle x[n]\rangle = \lim_{N\to\infty}\frac{1}{2N+1}\sum_{n=-N}^{N} x[n] \;\Big(\text{periódica: }\frac{1}{N_0}\sum_{\langle N_0\rangle} x[n]\Big)
$$

**Energía total** ($E_x$), obtenida al integrar o sumar la potencia instantánea en todo el eje temporal:

$$
E_x = \int_{-\infty}^{\infty} |x(t)|^2\,dt, \qquad E_x = \sum_{n=-\infty}^{\infty} |x[n]|^2
$$

**Potencia media** ($P_{\text{av}}$) y **valor eficaz** ($x_{\text{ef}} = x_{\text{rms}} = \sqrt{P_{\text{av}}}$):

$$
P_{\text{av}}(x(t)) = \lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} |x(t)|^2\,dt \;\Big(\text{periódica: }\frac{1}{T_0}\int_{\langle T_0\rangle} |x(t)|^2\,dt\Big)
$$

$$
P_{\text{av}}(x[n]) = \lim_{N\to\infty}\frac{1}{2N+1}\sum_{n=-N}^{N} |x[n]|^2 \;\Big(\text{periódica: }\frac{1}{N_0}\sum_{\langle N_0\rangle} |x[n]|^2\Big)
$$

El **valor de pico** mide el máximo o cota mínima superior ($\sup_t |x(t)|$ o $\sup_n |x[n]|$) cuando la señal está acotada. Para cualquier señal con valor medio y potencia media definidos, el valor eficaz separa su componente continua y alterna: $x_{\text{rms}}^2 = |x_{\text{av}}|^2 + P_{\text{av},\text{AC}}$ ($= x_{\text{av}}^2 + P_{\text{av},\text{AC}}$ si es real). Aquí $P_{\text{av},\text{AC}}$ es la potencia media de la componente alterna centrada $x - x_{\text{av}}$.

### Clasificación energética de señales

Según si $E_x$ y $P_{\text{av}}$ convergen (dan valor finito) o divergen (crecen sin límite), dividimos las señales en tres clases disjuntas. Asumimos como mucho saltos finitos (discontinuidades de primera especie):

| Clase de señal | Energía total $E_x$ | Potencia media $P_{\text{av}}$ | Condición temporal típica | Herramienta frecuencial natural |
| :--- | :--- | :--- | :--- | :--- |
| **De energía finita** | $0 \le E_x < \infty$ | $P_{\text{av}} = 0$ | Duración finita o decaimiento rápido hacia $0$ | Transformada de Fourier clásica (espacio $L^2$, cuadrado integrable) |
| **De potencia media finita** | $E_x = \infty$ | $0 < P_{\text{av}} < \infty$ | Ilimitada pero acotada (periódicas, escalón $u(t)$) | Series de Fourier / Transformada de Fourier (TF) generalizada con impulsos de Dirac |
| **Ni energía ni potencia finitas** | $E_x = \infty$ | $P_{\text{av}} = \infty$ | Ilimitada y amplitud no acotada (rampa $r(t)$, $e^{at}$ con $a>0$) | Transformada de Laplace / Transformada Z con región de convergencia (ROC) |

![[assets/energia-potencia-y-parametros-de-senal-clasificacion.svg]]

La implicación $0 \le E_x < \infty \implies P_{\text{av}} = 0$ se deduce directamente de la definición. Como el numerador $\int_{-T}^T |x(t)|^2 dt \le E_x$ está acotado, dividirlo por $2T \to \infty$ produce cero.

### Efecto de las transformaciones temporales sobre $E_x$ y $P_{\text{av}}$

Sea $y(t) = x(a(t - t_0))$ con $a \neq 0$ una señal continua desplazada y escalada en el tiempo. Hacemos el cambio $\tau = a(t - t_0)$, con $d\tau = a\,dt$. Si $a < 0$, el signo negativo invierte los límites de integración y queda absorbido mediante $|a|$. Como el desplazamiento fijo $a t_0$ resulta despreciable frente a $2|a|T \to \infty$, la potencia media queda intacta:

$$
E_y = \int_{-\infty}^{\infty} |x(a(t - t_0))|^2\,dt = \frac{1}{|a|}\int_{-\infty}^{\infty} |x(\tau)|^2\,d\tau = \frac{E_x}{|a|}
$$

$$
P_{\text{av}}(y) = \lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} |x(a(t - t_0))|^2\,dt = \lim_{T\to\infty}\frac{1}{2|a|T}\int_{-|a|T - a t_0}^{|a|T - a t_0} |x(\tau)|^2\,d\tau = P_{\text{av}}(x)
$$

> [!important] Invariancias frente a transformaciones del eje temporal
> - **Desplazamiento $x(t - t_0)$ y reflexión $x(-t)$:** ($|a| = 1$) conservan tanto $E_x$ como $P_{\text{av}}$ (y en discreto $x[n - n_0]$ y $x[-n]$ también las conservan exactamente).
> - **Escalado continuo $x(at)$:** divide la energía por $|a|$ porque comprimir ($|a| > 1$) acorta la duración total. Sin embargo, **conserva idéntica la potencia media** al escalarse energía y duración en el mismo factor $|a|$.
> - **Diezmado discreto $x[Nn]$:** al descartar muestras, en general **no** conserva $E_x$ ni garantiza conservar $P_{\text{av}}$ salvo periodicidad o uniformidad adecuada.

**Ejemplo resuelto (escalón unidad y pulso escalado):**

- *Escalón continuo $u(t)$:* vale $0$ para $t < 0$ y $1$ para $t > 0$. Su energía diverge ($E_u = \int_0^\infty 1\,dt = \infty$), pero su potencia media converge a un valor finito:

$$
P_{\text{av}}(u) = \lim_{T\to\infty}\frac{1}{2T}\int_{0}^{T} 1^2\,dt = \lim_{T\to\infty}\frac{T}{2T} = \frac{1}{2}
$$

Así, $u(t)$ es una señal **no periódica** de **potencia media finita** ($P_{\text{av}} = 1/2$, $u_{\text{rms}} = 1/\sqrt{2}$).

- *Pulso comprimido y desplazado:* sea $x_1(t) = 3\Pi(t)$ (amplitud $3$ en $[-0.5, 0.5]$, energía $E_{x_1} = 9\cdot 1 = 9$) y sea $y_1(t) = x_1(2(t - 1))$. Al comprimir por $a = 2$, su soporte (intervalo donde no es nula) mide $0.5$. Así resulta $E_{y_1} = \frac{E_{x_1}}{2} = 4.5$ y $P_{\text{av}}(y_1) = 0$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores comunes al calcular energía, potencia y valor eficaz
> - **Usar la fórmula de un periodo en señales no periódicas:** aplicar $\frac{1}{T_0}\int_0^{T_0}$ en una señal aperiódica como $u(t)$ o $e^{-t}u(t)$ da resultados falsos. La integral en un periodo solo vale cuando $x(t + T_0) = x(t)$ para todo $t$.
> - **Olvidar el $+1$ en el promedio discreto simétrico:** el intervalo discreto $[-N, N]$ contiene $2N + 1$ muestras, no $2N$. En $N \to \infty$ la diferencia desaparece si la suma crece como $N$, pero olvidarlo en ventanas finitas altera el promedio exacto.
> - **Confundir valor eficaz de un coseno real y de una exponencial compleja:** para $x(t) = A\cos(\omega_0 t)$ (con $\omega_0 \neq 0$ y $A > 0$), la potencia media vale $\frac{A^2}{2}$ y $x_{\text{rms}} = \frac{A}{\sqrt{2}}$. En cambio, para la exponencial compleja $z(t) = A e^{j\omega_0 t}$, $|z(t)|^2 = A^2$ es constante en todo $t$, luego $P_{\text{av}}(z) = A^2$ y $z_{\text{rms}} = A$.
> - **Creer que toda señal acotada tiene potencia media definida:** aunque esté acotada, el límite de $P_{\text{av}}$ puede no existir si sus promedios en $[-T, T]$ oscilan sin límite. Ocurre, por ejemplo, con tramos exponencialmente más largos de unos y ceros.

Además, incluimos convencionalmente la señal nula ($x \equiv 0$) dentro de las señales de energía finita ($E_x = 0$ y $P_{\text{av}} = 0$). Por el contrario, una señal con $E_x = 0$ en sentido integral continuo puede valer distinto de cero en puntos aislados. En ingeniería, esos impulsos de medida nula carecen de contenido energético medible.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** usa $x_{\text{av}}$ y $\langle x(\cdot)\rangle$ para el valor medio, y $P_{\text{av}}$ (o $P_m$) para la potencia media. Denota el valor eficaz como $x_{\text{rms}}$ y normaliza siempre a $R = 1\,\Omega$.
- **Introducción al Análisis de Circuitos (IACR):** en [[potencia-compleja-y-valor-eficaz]], separa la potencia media real $P_{\text{av}} = \frac{1}{2}V_m I_m\cos\theta = I_{\text{ef}}^2 R$ (amplitudes $V_m, I_m$ y desfase $\theta$) de la potencia reactiva $Q$ que oscila sin consumirse. Además usa $A_{\text{ef}} = A_{\text{rms}}$ y el promedio unilateral $\lim_{T\to\infty}\frac{1}{T}\int_0^T$ para señales causales ($t \ge 0$). Este límite unilateral coincide en señales periódicas, pero difiere en señales bilaterales como $u(t)$ ($1$ frente a $1/2$). La suma de potencias medias entre frecuencias distintas adelanta el **teorema de Parseval** (igualdad entre potencia temporal y espectral).

## Conceptos Relacionados

- [[senales-continuas-discretas-y-transformaciones]] — Introduce la clasificación continua/discreta, las señales complejas y las transformaciones temporales cuyo impacto en $E_x$ y $P_{\text{av}}$ se demuestra aquí.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Aporta las señales prototipo de cada régimen energético: $e^{-at}u(t)$ (energía), $e^{j\omega_0 t}$ y $u(t)$ (potencia media), y $r(t)$ (ninguna finita).
- [[potencia-compleja-y-valor-eficaz]] — Conecta la potencia instantánea y el valor eficaz normalizados de SSIT con la potencia activa, reactiva y aparente en redes eléctricas reales con impedancia $Z$.
- [[variables-electricas-y-elementos-basicos]] — Define la potencia eléctrica física $p(t) = v(t)i(t) = R\,i^2(t)$ que sirve de origen al convenio normalizado $R = 1\,\Omega$.
- [[autofunciones-sli-y-series-de-fourier]] — Aplica el teorema de Parseval discreto en frecuencia para expresar la potencia media de una señal periódica como suma de $|a_k|^2$.
- [[transformada-de-fourier-continua-y-propiedades]] — Extiende Parseval al régimen aperiódico de energía finita mediante la densidad espectral $|X(j\omega)|^2$ y la transformada generalizada para potencia media finita.
- [[producto-interno-norma-y-cauchy-schwarz]] — Interpreta la energía de una señal continua o discreta como el cuadrado de la norma inducida por el producto interno $L^2$.
- [[integral-de-riemann-y-aplicaciones]] — Fundamenta la integración sobre ventanas finitas para calcular valor medio y energía local, explicando por qué puntos aislados no alteran la energía.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Identifica la componente continua de una señal periódica con el valor medio integral sobre un periodo $T_0$.
- [[integrales-impropias-y-convergencia]] — Formaliza la energía total $E_x = \int_{-\infty}^{+\infty} |x(t)|^2\,dt$ como una integral impropia de primera especie en toda la recta temporal.
- [[trabajo-energia-y-fuerzas-conservativas]] — Comparte la distinción física entre energía total acumulada y potencia instantánea al pasar de la mecánica clásica al procesado de señales.
- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Usa el cociente de potencias de entrada y salida para definir la atenuación en decibelios por kilómetro de un canal real.
- [[map-ssit]] — Sitúa los parámetros globales y la clasificación energética como cierre del primer bloque de fundamentos sobre señales en Señales y Sistemas.

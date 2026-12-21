---
area: senales-y-sistemas
subarea: laplace-z-y-muestreo
secondary_areas:
  - circuitos-y-electronica
sources:
  - ssit
status: seed
aliases:
  - muestreo natural
  - muestreo instantáneo
  - retenedor de orden cero
  - ZOH
  - secuencia asociada
  - conversor C/D
  - conversor D/C
  - procesado discreto de señales continuas
prerequisites:
  - "[[teorema-de-muestreo-nyquist-y-aliasing]]"
  - "[[transformada-de-fourier-continua-y-propiedades]]"
  - "[[enventanado-temporal-y-filtros-continuos]]"
updated: 2026-12-21
---

# Muestreo No Ideal y Procesado Discreto de Continuos

El [[teorema-de-muestreo-nyquist-y-aliasing]] idealiza la captura mediante impulsos de duración nula y área unitaria, y reconstruye con una función oscilante infinita (`sinc`) imposible de fabricar. En su lugar, los equipos reales emplean pulsos de duración finita (**muestreo natural**). Otra opción consiste en sostener cada valor en escalones mediante un **retenedor de orden cero** (**ZOH**, *Zero-Order Hold*). Además, los procesadores trabajan con listas de números sin unidades físicas de tiempo. Este concepto adapta el análisis de [[transformada-de-fourier-continua-y-propiedades]] a esos circuitos reales y traduce filtros de [[enventanado-temporal-y-filtros-continuos]] a algoritmos discretos equivalentes.

## Intuición e Invariante

Un circuito real reemplaza los impulsos ideales por pulsos breves o escalones mantenidos que atenúan las copias repetidas del espectro sin perder las muestras. Medimos el tiempo en pasos enteros ($1, 2, 3\dots$) en lugar de segundos. Así, un procesador digital filtra la secuencia y permite reconstruir la onda continua resultante.

Recuerda de [[teorema-de-muestreo-nyquist-y-aliasing]] que muestrear repite el espectro original cada frecuencia de muestreo y que un paso bajo aísla la copia central. Recuerda de [[transformada-de-fourier-continua-y-propiedades]] que estrechar o suavizar un pulso temporal ensancha o moldea la envolvente de su espectro. Además, en [[enventanado-temporal-y-filtros-continuos]] viste que un filtro real necesita una caída gradual para ser construible.

Piensa en un conversor digital-analógico de audio. En vez de emitir chispazos de duración nula, mantiene el voltaje de cada muestra constante hasta la siguiente medida, dibujando una escalera. Esa escalera atenúa por sí sola parte de las copias espectrales altas no deseadas. Sin embargo, también amortigua un poco los tonos agudos reales de la **banda base** (la copia central de bajas frecuencias). Un **ecualizador** (filtro compensador) posterior realza esos agudos para dejar el sonido plano.

Por ejemplo, en telefonía clásica varias llamadas viajan **multiplexadas en el tiempo**, compartiendo un cable por turnos. El conmutador cierra el paso brevemente en cada turno. Esa técnica, llamada **muestreo natural**, captura fragmentos reales de voz y deja huecos libres para otros canales. Como el pulso de paso es rectangular y regular, la copia central conserva intacta su forma original y un filtro sencillo la recupera entera.

Dos invariantes rigen la práctica electrónica y digital. Primero, **las imperfecciones del pulso modifican el espectro de forma predecible y reversible**. El muestreo natural reescala copias sin deformar la banda base, mientras el escalón retenido introduce una caída compensable. Segundo, **la tasa de muestreo la impone la señal con mayor ancho de banda de todo el sistema**, no solo la entrada. Si una etapa intermedia multiplica señales, su espectro se ensancha y exige muestrear más rápido desde el principio.

## Formalismo Canónico

Analizamos primero los dos modelos físicos en tiempo continuo y después el salto formal hacia secuencias numéricas discretas. Llamamos $T_s$ al **periodo de muestreo** (en segundos) y $f_s = 1/T_s$ a la **frecuencia de muestreo** (en $\text{Hz}$). Su forma angular es la **pulsación de muestreo** $\omega_s = 2\pi f_s = 2\pi/T_s$ (en $\text{rad/s}$).

Denotamos además por $\Pi(u)$ al pulso rectangular unitario ($1$ si $|u| < 1/2$, $0$ fuera) y por $\operatorname{sinc}(u) = \frac{\sin(\pi u)}{\pi u}$ al seno cardinal normalizado ($\operatorname{sinc}(0) = 1$). Suponemos la señal de entrada limitada en banda con pulsación máxima $W_{\max}$ ($X(j\omega) = 0$ para $|\omega| > W_{\max}$).

### Muestreo natural y muestreo instantáneo (retenedor de orden cero)

En el **muestreo natural**, multiplicamos $x(t)$ por un tren periódico de pulsos $p(t)$ de periodo $T_s$ y transformada $P(j\omega) = \mathcal{F}\{p(t)\}$. La señal resultante $x_n(t)$ copia exactamente a $x(t)$ durante cada pulso y vale cero en los huecos. Por ser periódico, la serie de Fourier del tren de pulsos tiene coeficientes $a_k = \frac{1}{T_s}P(jk\omega_s)$ (de [[transformada-de-fourier-continua-y-propiedades]]), lo que replica el espectro ponderado por $P(jk\omega_s)$.

En reconstrucción, el **muestreo instantáneo** o **retenedor de orden cero (ZOH)** mantiene constante cada muestra $x(nT_s)$ durante todo el intervalo $[nT_s, (n+1)T_s)$. Equivale a filtrar el tren ideal de deltas $x_p(t) = \sum_{n=-\infty}^{\infty} x(nT_s)\delta(t - nT_s)$ con un pulso rectangular **causal** (nulo para $t < 0$) de anchura $T_s$: $h_i(t) = \Pi\big(\frac{t - T_s/2}{T_s}\big)$, cuya transformada es $H_i(j\omega) = \mathcal{F}\{h_i(t)\}$.

> [!note] Espectros del muestreo natural y del retenedor de orden cero (ZOH)
> Si se cumple la condición de Nyquist ($\omega_s \ge 2W_{\max}$), ambos esquemas conservan recuperable la señal original $x(t)$:
> - **Muestreo natural (pulso rectangular de ancho $\tau$):** escala cada copia $k$ por $P(jk\omega_s)$ sin deformar la copia central ($k = 0$). Un filtro paso bajo ideal de ganancia $T_s / P(j0) = T_s/\tau$ recupera $x(t)$ exacta.
> - **Retención ZOH (escalón de ancho $T_s$):** multiplica el espectro ideal $X_p(j\omega)$ por $H_i(j\omega)$. Atenúa parcialmente las copias externas, pero deforma la banda central con una caída $\operatorname{sinc}$ y un retardo de medio periodo ($T_s/2$).

$$
x_n(t) = x(t)\sum_{n=-\infty}^{\infty} p(t - nT_s) \quad \stackrel{\mathcal{F}}{\longleftrightarrow} \quad X_n(j\omega) = \frac{1}{T_s}\sum_{k=-\infty}^{\infty} P(jk\omega_s)\,X\big(j(\omega - k\omega_s)\big)
$$

$$
p(t) = \Pi\left(\frac{t - \tau/2}{\tau}\right) \quad \stackrel{\mathcal{F}}{\longleftrightarrow} \quad P(j\omega) = \frac{2\sin(\omega\tau/2)}{\omega}\,e^{-j\omega\tau/2} = \tau\,\operatorname{sinc}\left(\frac{\omega\tau}{2\pi}\right)e^{-j\omega\tau/2}
$$

$$
x_i(t) = x_p(t) * \Pi\left(\frac{t - T_s/2}{T_s}\right) = \sum_{n=-\infty}^{\infty} x(nT_s)\,\Pi\left(\frac{t - T_s/2 - nT_s}{T_s}\right)
$$

$$
X_i(j\omega) = X_p(j\omega)\,H_i(j\omega) = \left[\frac{1}{T_s}\sum_{k=-\infty}^{\infty} X\big(j(\omega - k\omega_s)\big)\right] T_s\,\operatorname{sinc}\left(\frac{\omega T_s}{2\pi}\right)e^{-j\omega T_s/2}
$$

Observa dos casos límite claros. Cuando $\tau \to 0$ en el muestreo natural, todos los pesos $P(jk\omega_s)$ tienden a $\tau$ y recuperamos el muestreo ideal salvo ese factor de escala. En el retenedor ZOH, el factor $1/T_s$ de $X_p(j\omega)$ se cancela con $T_s$ de $H_i(j\omega)$, de modo que la banda central ($k = 0$) queda $X(j\omega)\operatorname{sinc}\big(\frac{\omega T_s}{2\pi}\big)e^{-j\omega T_s/2}$. En el borde $\omega = \omega_s/2$, la amplitud cae a $2/\pi \approx 0.637$ ($-3.92\text{ dB}$).

Para corregir esa atenuación y suprimir las copias residuales, colocamos en serie un **filtro compensador** (ecualizador) paso bajo adimensional ($|H_{\text{comp}}(j0)| = 1$):

$$
H_{\text{comp}}(j\omega) = \begin{cases} \left[\operatorname{sinc}\left(\frac{\omega T_s}{2\pi}\right)e^{-j\omega T_s/2}\right]^{-1} = \frac{\omega T_s/2}{\sin(\omega T_s/2)}\,e^{j\omega T_s/2}, & |\omega| < \frac{\omega_s}{2} \\[10pt] 0, & |\omega| > \frac{\omega_s}{2} \end{cases}
$$

Como el retenedor ZOH ya reduce las copias externas, este filtro posterior es más fácil de fabricar que el ideal. Admite una **banda de transición** (zona intermedia entre dejar pasar y bloquear) mucho más suave.

![[assets/muestreo-no-ideal-y-procesado-discreto-de-continuos-zoh-y-natural.svg]]

### Secuencia asociada y conversión C/D – D/C

Para operar en un microprocesador sobre una señal continua $x_c(t)$ (el subíndice $c$ distingue tiempo continuo) de espectro $X_c(j\omega)$, formamos su **secuencia asociada** $x[n] = x_c(nT_s)$ ($n \in \mathbb{Z}$). Esta conversión continuo-discreto ideal (**conversor C/D**) normaliza el paso entre muestras a la unidad ($T_s \to 1$). El bloque inverso (**conversor D/C**) desnormaliza ($1 \to T_s$) generando el tren $y_p(t) = \sum_n y[n]\delta(t - nT_s)$ y aplicándole el filtro reconstructor ideal $H_R(j\omega) = T_s\Pi(\omega/\omega_s)$.

Al normalizar el eje temporal a $n = t/T_s$, la pulsación continua $\omega$ se escala a la **pulsación discreta normalizada** $\Omega = \omega T_s = \omega / f_s$ (en $\text{rad/muestra}$). Como el espectro muestreado $X_p(j\omega)$ es periódico cada $\omega_s = 2\pi/T_s$, el espectro discreto (escrito como $X(e^{j\Omega})$ por convenio estándar de Fourier discreto) resulta periódico cada $2\pi$:

$$
X(e^{j\Omega}) = X_p\left(j\frac{\Omega}{T_s}\right) = \frac{1}{T_s}\sum_{k=-\infty}^{\infty} X_c\left(j\frac{\Omega - 2\pi k}{T_s}\right)
$$

Si no hubo solapamiento al muestrear, un periodo principal $-\pi \le \Omega < \pi$ reproduce exactamente $\frac{1}{T_s}X_c\big(j\frac{\Omega}{T_s}\big)$.

### Implementación discreta de filtros continuos

Encadenamos un conversor C/D, un sistema discreto y un conversor D/C para emular filtros continuos sin deriva térmica ni tolerancias analógicas. El bloque central es un **sistema lineal e invariante** (que suma respuestas y no cambia en el tiempo) de respuesta $H_d(e^{j\Omega})$:

```mermaid
flowchart LR
    XC["x_c(t)"] --> CD["C/D (paso T_s)"]
    CD -- "x[n] = x_c(nT_s)" --> HD["Filtro discreto H_d(e^{jΩ})"]
    HD -- "y[n]" --> DC["D/C (paso T_s)"]
    DC --> YC["y_c(t)"]
```

> [!important] Regla de equivalencia discreta para un filtro continuo $H_c(j\omega)$
> Supón que todas las señales internas del sistema continuo quedan dentro de $|\omega| < \omega_s/2$ (sin solapamiento). Igualar $Y(e^{j\Omega}) = H_d(e^{j\Omega})X(e^{j\Omega})$ con el espectro muestreado de $Y_c(j\omega) = H_c(j\omega)X_c(j\omega)$ fija el filtro discreto en tres pasos:
> 1. **Truncar** $H_c(j\omega)$ anulándola fuera del rango $|\omega| < \omega_s/2$.
> 2. **Escalar y repetir** sustituyendo $\omega = \Omega/T_s$ sobre $|\Omega| < \pi$, y extender el resultado periódicamente cada $2\pi$ ($H_d(e^{j(\Omega + 2\pi k)}) = H_d(e^{j\Omega})$).
> 3. **Invertir** mediante la fórmula de síntesis discreta (integral sobre un periodo) para obtener la respuesta al impulso $h_d[n]$.

$$
H_d(e^{j\Omega}) = H_c\left(j\frac{\Omega}{T_s}\right), \qquad |\Omega| < \pi \qquad \text{con } H_d\big(e^{j(\Omega + 2\pi k)}\big) = H_d(e^{j\Omega}) \;\; (k \in \mathbb{Z})
$$

$$
h_d[n] = \frac{1}{2\pi}\int_{-\pi}^{\pi} H_d(e^{j\Omega})\,e^{j\Omega n}\,d\Omega
$$

Si la entrada $x_c(t)$ sufre aliasing, sus copias externas invaden $[-\pi, \pi)$ y el filtro discreto las procesa como tonos graves falsos.

**Ejemplo resuelto (retardo fraccionario continuo mediante filtro discreto):**

Queremos simular un retardador ideal $y_c(t) = x_c(t - t_0)$ ($t_0 \in \mathbb{R}$) con $h_c(t) = \delta(t - t_0)$ y $H_c(j\omega) = e^{-j\omega t_0}$, muestreando sin solapamiento cada $T_s$.

1. *Periodo principal en $|\Omega| < \pi$:* sustituimos $\omega = \Omega/T_s$, obteniendo $H_d(e^{j\Omega}) = e^{-j(t_0/T_s)\Omega}$.
2. *Respuesta al impulso discreta:* integramos en $[-\pi, \pi]$ identificando el par inverso del pulso rectangular:

$$
h_d[n] = \frac{1}{2\pi}\int_{-\pi}^{\pi} e^{j\Omega(n - t_0/T_s)}\,d\Omega = \frac{\sin\big(\pi(n - t_0/T_s)\big)}{\pi\left(n - \frac{t_0}{T_s}\right)} = \operatorname{sinc}\left(n - \frac{t_0}{T_s}\right)
$$

3. *Interpretación física:* si $t_0/T_s = m \in \mathbb{Z}$ es entero, $h_d[n]$ se reduce a la **delta de Kronecker** $\delta[n - m]$. Esta vale $1$ en $n = m$ y $0$ fuera, desplazando $m$ posiciones en memoria. Si $t_0/T_s$ es fraccionario, $h_d[n]$ tiene cola infinita no causal e interpola exactamente entre muestras.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes en muestreo real y procesado discreto
> - **Olvidar el retardo y la caída en bordes del ZOH:** el retenedor ZOH introduce un retraso equivalente a medio periodo ($T_s/2$). Ese retardo reduce la estabilidad frente a oscilaciones en sistemas realimentados (**margen de fase**). Además, atenúa $-3.92\text{ dB}$ en $\omega_s/2$ si no se compensa.
> - **Fijar $f_s$ mirando solo la entrada en sistemas no lineales:** si el sistema continuo eleva al cuadrado ($x_c^2(t)$) o modula antes del filtro, el ancho de banda interno crece. Hay que aplicar Nyquist al mayor ancho de banda de cualquier señal del diagrama.
> - **Suponer causalidad al discretizar $H_c(j\omega)$:** truncar en $[-\pi, \pi)$ respuestas ideales como el retardo fraccionario o un derivador produce $h_d[n]$ infinitas y no causales ($n < 0$). En tiempo real deben enventanarse y retardarse, o aproximarse con ecuaciones en diferencias causales (**transformaciones racionales causales**).
> - **Confundir muestreo natural con ZOH en conversión C/D:** para formar $x[n] = x_c(nT_s)$, el muestreo ideal y el instantáneo toman el mismo valor en el arranque del pulso (**flanco de subida**). La forma en escalera del ZOH solo afecta a la reconstrucción D/C.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** deduce el espectro del muestreo natural y la compensación del retenedor ZOH en tiempo continuo. Después define la secuencia asociada $x[n] = x_c(nT_s)$ y usa $\Omega = \omega T_s$ para obtener $H_d(e^{j\Omega}) = H_c(j\Omega/T_s)$ junto con el retardo fraccionario y el derivador discreto.
- **Sistemas Electrónicos y Conversores:** implementa el muestreo instantáneo mediante circuitos de muestreo y retención (*Sample-and-Hold*) con condensador y conmutador de transistores (**CMOS**). Un **conversor analógico-digital (ADC)** cuantifica cada escalón. Después, un **conversor digital-analógico (DAC)** reconstruye con ZOH seguido de un filtro suavizador (**antiréplicas** o *anti-imaging*).
- **Procesado Digital de Señales (PDS):** extiende la equivalencia discreta a filtros causales definidos por ecuaciones en diferencias (invarianza al impulso y transformación bilineal) para evitar respuestas infinitas en $[-\pi, \pi)$.

## Conceptos Relacionados

- [[teorema-de-muestreo-nyquist-y-aliasing]] — Establece la condición de Nyquist ($\omega_s \ge 2W_{\max}$) y la reconstrucción ideal con `sinc` que aquí se adaptan a pulsos reales, ZOH y procesamiento digital.
- [[transformada-de-fourier-continua-y-propiedades]] — Aporta el espectro del tren periódico de pulsos para el muestreo natural y la transformada del pulso rectangular desplazado usada en la respuesta del ZOH.
- [[enventanado-temporal-y-filtros-continuos]] — Explica los filtros ideales frente a los realizables. Así aclara por qué el compensador del ZOH es más fácil de construir que el reconstructor ideal.
- [[senales-continuas-discretas-y-transformaciones]] — Define las secuencias discretas y los bloques de diezmado e interpolación discreta que complementan el retardo fraccionario obtenido aquí.
- [[transformada-de-fourier-en-tiempo-discreto-dtft]] — Formaliza la transformada de la secuencia asociada $x[n] = x_c(nT_s)$, su periodicidad $2\pi$ en $\Omega = \omega T_s$ y sus pares y propiedades operativas.
- [[enventanado-y-filtros-en-tiempo-discreto]] — Explica por qué el retardo fraccionario o los filtros ideales discretos exigen enventanado para implementarse de forma causal.
- [[map-ssit]] — Completa el bloque de muestreo y prepara el estudio sistemático de la Transformada de Fourier de secuencias y el plano $Z$.

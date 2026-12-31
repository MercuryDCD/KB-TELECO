---
area: senales-y-sistemas
subarea: laplace-z-y-muestreo
secondary_areas: []
sources:
  - ssit
status: seed
aliases:
  - teorema de muestreo
  - teorema de Nyquist-Shannon
  - tasa de Nyquist
  - frecuencia de Nyquist
  - aliasing
  - solapamiento espectral
  - muestreo ideal
  - interpolación ideal
prerequisites:
  - "[[transformada-de-fourier-continua-y-propiedades]]"
  - "[[senales-basicas-impulso-escalon-y-exponenciales]]"
  - "[[enventanado-temporal-y-filtros-continuos]]"
updated: 2026-12-21
---

# Teorema de Muestreo, Nyquist y Aliasing

Los ordenadores y procesadores digitales solo manejan listas de números, nunca ondas continuas en cada instante real. Para digitalizar una señal sin perder información, debemos saber cada cuánto medirla y cómo reconstruirla. Este concepto usa el espectro de [[transformada-de-fourier-continua-y-propiedades]], los pulsos ideales de [[senales-basicas-impulso-escalon-y-exponenciales]] y un filtro selectivo de [[enventanado-temporal-y-filtros-continuos]]. Muestra cómo se replica el espectro al muestrear, cuándo aparece el **solapamiento espectral** (*aliasing*) y cómo abre paso a [[muestreo-no-ideal-y-procesado-discreto-de-continuos]].

## Intuición e Invariante

Muestrear una señal continua anota su altura a intervalos regulares, lo que vuelve periódico su contenido de frecuencias. Si muestreamos más rápido que el doble de su frecuencia máxima, esas copias quedan separadas y un filtro recupera la onda exacta.

Recuerda de [[transformada-de-fourier-continua-y-propiedades]] que multiplicar señales en el tiempo desliza y superpone sus mapas de frecuencias (**convolución**). Recuerda también de [[senales-basicas-impulso-escalon-y-exponenciales]] que un impulso ideal extrae el valor exacto de una curva en un instante fijo. Finalmente, en [[enventanado-temporal-y-filtros-continuos]] viste que un **filtro paso bajo** deja pasar las frecuencias lentas por debajo de un corte y bloquea el resto.

Imagina grabar con una cámara la rueda de un coche girando hacia adelante. Si la cámara toma suficientes fotos por segundo, ves avanzar cada radio poco a poco y percibes el giro real. En cambio, si la rueda da casi una vuelta entera entre fotos, tu cerebro une cada posición con la más cercana. Entonces parece que la rueda gira al revés. Ese espejismo óptico es el **solapamiento espectral** (*aliasing*): una oscilación rápida se disfraza de oscilación lenta al observarla demasiado despacio.

Por ejemplo, supón una nota pura que completa 100 ciclos por segundo. Para distinguirla sin ambigüedad de una señal constante, necesitas tomar más de 200 muestras por segundo (más de dos puntos por ciclo). Si tomas solo 100 muestras por segundo, cada fotografía cae siempre en el mismo punto del ciclo y la onda parece plana.

Dos invariantes gobiernan todo muestreo uniforme. Primero, **muestrear en el tiempo vuelve periódico al espectro**: al espaciar más las muestras, las copias de frecuencia se acercan entre sí. Segundo, **reconstruir con un paso bajo elige la curva más lenta posible** que pasa por los puntos medidos. Por ello, toda frecuencia superior a la mitad del ritmo de muestreo se pliega hacia tonos graves de forma irreversible.

## Formalismo Canónico

Modelamos el **muestreo ideal** multiplicando la señal continua $x(t)$ por un tren periódico de **impulsos de Dirac** $\delta(t)$. Cada impulso tiene área unitaria y se concentra en $t = 0$. La separación fija entre impulsos es el **periodo de muestreo** $T_s$ (en segundos). Llamamos **frecuencia de muestreo** a $f_s = 1/T_s$ (en hercios, $\text{Hz}$) y **pulsación de muestreo** a $\omega_s = 2\pi f_s = 2\pi/T_s$ (en radianes por segundo).

### Espectro de la señal muestreada y Teorema de Nyquist-Shannon

La señal muestreada $x_p(t)$ existe en tiempo continuo, pero solo toma peso en los instantes $t = nT_s$ ($n \in \mathbb{Z}$). Su transformada de Fourier $X_p(j\omega)$ se obtiene aplicando la propiedad de modulación de [[transformada-de-fourier-continua-y-propiedades]] (donde $*$ denota convolución).

> [!note] Muestreo ideal y Teorema de muestreo (Nyquist-Shannon)
> Sea $x(t)$ una señal **limitada en banda** cuyo espectro se anula fuera de un **ancho de banda** máximo $W_{\max}$ ($X(j\omega) = 0$ si $|\omega| > W_{\max}$, con $f_{\max} = \frac{W_{\max}}{2\pi}$). Al multiplicarla por $p_\delta(t) = \sum_{n=-\infty}^{\infty} \delta(t - nT_s)$, su espectro $X_p(j\omega)$ repite $X(j\omega)/T_s$ cada $\omega_s$. La señal se recupera sin pérdidas si las réplicas no se superponen:
> - **Tasa mínima de Nyquist:** $\omega_{\text{Nyq}} = 2W_{\max}$ (en $\text{rad/s}$) o $f_{\text{Nyq}} = 2f_{\max}$ (en $\text{Hz}$).
> - **Condición de no solapamiento:** el ritmo de muestreo debe igualar o superar el doble de la frecuencia máxima presente en la señal.

$$
x_p(t) = x(t)\sum_{n=-\infty}^{\infty} \delta(t - nT_s) = \sum_{n=-\infty}^{\infty} x(nT_s)\,\delta(t - nT_s)
$$

$$
X_p(j\omega) = \frac{1}{2\pi}\left[X(j\omega) * \left(\frac{2\pi}{T_s}\sum_{k=-\infty}^{\infty}\delta(\omega - k\omega_s)\right)\right] = \frac{1}{T_s}\sum_{k=-\infty}^{\infty} X\big(j(\omega - k\omega_s)\big)
$$

$$
W_{\max} \le \frac{\omega_s}{2} \quad \Longleftrightarrow \quad \omega_s \ge 2W_{\max} \quad \Longleftrightarrow \quad f_s \ge 2f_{\max} \quad \Longleftrightarrow \quad T_s \le \frac{1}{2f_{\max}}
$$

El factor $1/T_s$ compensa la dimensión del tren de deltas y escala cada réplica según el ritmo de muestreo. Mientras $W_{\max}$ no alcance la cola izquierda de la primera réplica ($\omega_s - W_{\max}$), la banda $[-\omega_s/2, \omega_s/2]$ contiene una copia intacta de $X(j\omega)/T_s$.

### Reconstrucción ideal mediante interpolación sinc

Si se cumple la condición de Nyquist, aplicamos un **filtro reconstructor ideal** de respuesta en frecuencia $H_R(j\omega)$. Este paso bajo tiene corte en $\pm\omega_s/2$ y ganancia $T_s$ para aislar la copia central ($k = 0$) y compensar el factor $1/T_s$. Denotamos $\Pi(u)$ al pulso rectangular unitario ($1$ si $|u| < 1/2$, $0$ fuera) y $\operatorname{sinc}(u) = \frac{\sin(\pi u)}{\pi u}$ (con $\operatorname{sinc}(0) = 1$).

> [!important] Filtro reconstructor ideal e interpolación de banda estrecha
> Aplicar la transformada inversa $\mathcal{F}^{-1}\{\cdot\}$ al filtro $H_R(j\omega) = T_s\,\Pi\big(\frac{\omega}{\omega_s}\big)$ produce la respuesta al impulso $h_R(t)$ en forma de seno cardinal. Su convolución con el tren de muestras $x_p(t)$ reconstruye $x(t)$ conservando intactos todos los puntos medidos.

$$
h_R(t) = \mathcal{F}^{-1}\left\{T_s\,\Pi\left(\frac{\omega}{\omega_s}\right)\right\} = T_s\,\frac{\sin\left(\frac{\omega_s}{2}t\right)}{\pi t} = \frac{\sin\left(\frac{\pi t}{T_s}\right)}{\frac{\pi t}{T_s}} = \operatorname{sinc}\left(\frac{t}{T_s}\right)
$$

$$
x(t) = x_p(t) * h_R(t) = \sum_{n=-\infty}^{\infty} x(nT_s)\,h_R(t - nT_s) = \sum_{n=-\infty}^{\infty} x(nT_s)\,\operatorname{sinc}\left(\frac{t - nT_s}{T_s}\right)
$$

Cada función desplazada $h_R(t - nT_s)$ vale exactamente $1$ en su propio instante $t = nT_s$ y se anula en todos los demás múltiplos $t = mT_s$ ($m \neq n$). Entre muestras, la curva suma las colas de todas las $\operatorname{sinc}$ vecinas ponderadas por cada muestra.

![[assets/teorema-de-muestreo-nyquist-y-aliasing-espectros.svg]]

### Solapamiento espectral (aliasing) y plegado de frecuencias

Si muestreamos por debajo de la tasa mínima ($\omega_s < 2W_{\max}$), las réplicas vecinas invaden la banda $[-\omega_s/2, \omega_s/2]$ y se suman. El filtro reconstructor $H_R(j\omega)$ no puede separar las frecuencias superpuestas y entrega una onda distorsionada $x_r(t) \neq x(t)$.

Consideremos una sinusoide compleja pura $x(t) = R\,e^{j\omega_0 t}$, como un radio de longitud $R$ girando a pulsación $\omega_0$. Su transformada $X(j\omega) = 2\pi R\,\delta(\omega - \omega_0)$ genera réplicas en $\omega_0 + k\omega_s$ ($k \in \mathbb{Z}$). Si $\omega_s/2 < \omega_0 < \omega_s$, la frecuencia original queda fuera del filtro, pero la réplica $k = -1$ cae dentro con pulsación negativa:

$$
\omega_R = \omega_0 + k\,\omega_s \in \left(-\frac{\omega_s}{2},\, \frac{\omega_s}{2}\right) \qquad (k \in \mathbb{Z})
$$

En la frontera exacta $\pm\omega_s/2$, el filtro ideal salta bruscamente y las réplicas se tocan. Por ello, la recuperación única exige el intervalo abierto. En el tiempo, $\omega_s/2 < \omega_0 < \omega_s$ implica que la rueda gira más de media vuelta y menos de una entre capturas ($T_0/2 < T_s < T_0$). El radio siguiente queda más cerca yendo hacia atrás, invirtiendo el sentido de giro aparente. Para un coseno real $\cos(\omega_0 t)$, sus dos impulsos en $\pm\omega_0$ se pliegan dando un coseno real de pulsación $|\omega_R| = |\omega_0 + k\omega_s|$.

**Ejemplo resuelto (detección de aliasing y tasa de Nyquist compuesta):**

1. *Plegado de una suma de tonos:* sea $x(t) = \cos(2\pi \cdot 300\,t) + \cos(2\pi \cdot 800\,t)$ muestreada a $f_s = 1000\text{ Hz}$, con reconstrucción ideal hasta $f_s/2 = 500\text{ Hz}$.
   - El tono de $300\text{ Hz}$ cumple $300 < 500$ y sale intacto.
   - El tono de $800\text{ Hz}$ supera $500\text{ Hz}$. Con $k = -1$, su alias cae en $f_R = 800 - 1000 = -200\text{ Hz}$, reconstruyéndose como $\cos(2\pi \cdot 200\,t)$. La salida total vale $x_r(t) = \cos(2\pi \cdot 300\,t) + \cos(2\pi \cdot 200\,t)$.
2. *Tasa de Nyquist tras elevar al cuadrado:* sea $x(t)$ de ancho de banda $W_{\max}$ (tasa de Nyquist $\omega_{\text{Nyq}} = 2W_{\max}$). La señal $y(t) = x^2(t)$ convoluciona $X(j\omega)$ consigo mismo y duplica la banda a $2W_{\max}$. Muestrear $y(t)$ sin aliasing exige $\omega_s \ge 2(2W_{\max}) = 4W_{\max} = 2\omega_{\text{Nyq}}$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos y límites físicos del muestreo ideal
> - **Confundir tasa de Nyquist con frecuencia de Nyquist:** en teoría de señales, la *frecuencia (o tasa) de Nyquist* es $2f_{\max}$ (ritmo mínimo de muestreo). En hardware y procesado digital de señales (DSP), suele llamarse *frecuencia de Nyquist* a $f_s/2$ (límite superior antes del plegado). Verifica siempre qué convenio usa cada problema.
> - **Muestrear en el límite $\omega_s = 2W_{\max}$ con tonos puros en la frontera:** toma $x(t) = \sin(\omega_{\max} t)$ justo a $\omega_s = 2\omega_{\max}$. Todas las muestras valen cero ($\sin(\pi n) = 0$) y la señal desaparece. Si el espectro tiene impulsos en $\pm W_{\max}$, es obligatoria la desigualdad estricta $\omega_s > 2W_{\max}$.
> - **Omitir el filtro antisolapamiento antes de muestrear:** ninguna señal física acotada en el tiempo es estrictamente limitada en banda, y el ruido cubre todas las frecuencias. Coloca antes un filtro analógico paso bajo (**filtro antisolapamiento** o *antialiasing*) que atenúe las frecuencias sobre $f_s/2$. Sin él, el ruido agudo se pliega sobre la banda útil.
> - **Suponer realizable el interpolador `sinc`:** la respuesta $h_R(t) = \operatorname{sinc}(t/T_s)$ es no causal ($h_R(t) \neq 0$ para $t < 0$) y decae muy lento ($1/t$). Los equipos reales la aproximan con retenedores y filtros analógicos suaves.

En sistemas con etapas internas no lineales (como moduladores o multiplicadores), no basta mirar el ancho de banda de la entrada $x(t)$. Debes calcular el mayor ancho de banda de todas las señales intermedias antes de elegir $f_s$.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** deduce $X_p(j\omega)$ desde la propiedad de modulación continua y formula $H_R(j\omega)$ con ganancia $T_s$. Usa el fasor giratorio en cine (25 fotogramas por segundo) para explicar la inversión aparente de giro cuando $\omega_s/2 < \omega_0 < \omega_s$. En ejercicios de tipo Oppenheim escribe $W_{\max}$ o $\omega_m$ para el ancho de banda y $\omega_0 = 2\omega_m$ para la tasa de Nyquist.
- **Audio, Acústica y Sistemas Audiovisuales:** deja margen de guarda sobre los $20\text{ kHz}$ del oído humano fijando estándares como $44.1\text{ kHz}$ (CD) o $48\text{ kHz}$ (vídeo digital). Esa separación facilita construir filtros analógicos antisolapamiento sin atenuar los tonos agudos audibles.
- **Comunicaciones Digitales:** extiende el teorema al **muestreo paso banda**. Una señal modulada alrededor de una portadora $f_c$ tiene semiancho de banda $B$ y frecuencia máxima $f_c + B$. Puede muestrearse por debajo de $2(f_c + B)$ si sus réplicas encajan sin tocarse en los huecos libres.

## Conceptos Relacionados

- [[transformada-de-fourier-continua-y-propiedades]] — Aporta la modulación, el espectro del tren de deltas y la dualidad con `sinc`. Permite demostrar el teorema y la reconstrucción ideal.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Define la delta de Dirac usada para modelar el muestreador ideal y explica la periodicidad módulo $2\pi$ de las sinusoides discretas que origina el aliasing.
- [[enventanado-temporal-y-filtros-continuos]] — Caracteriza el filtro paso bajo ideal $H_R(j\omega)$ y explica por qué su respuesta `sinc` infinita y no causal impide construirlo exactamente en tiempo real.
- [[muestreo-no-ideal-y-procesado-discreto-de-continuos]] — Sustituye el tren ideal de deltas por pulsos reales y retenedores de orden cero. Introduce además la secuencia asociada $x[n] = x(nT_s)$ para procesado digital.
- [[map-ssit]] — Abre el bloque de discretización que conecta el análisis espectral continuo con Fourier y plano Z en tiempo discreto.
- [[extremos-teoremas-del-valor-medio-y-lhopital]] — Aporta el teorema del valor medio para acotar variaciones entre muestras y L'Hôpital para evaluar $\operatorname{sinc}(0) = 1$.
- [[transformada-de-fourier-en-tiempo-discreto-dtft]] — Normaliza la frecuencia repetida del tren muestreado en radianes por muestra para construir el espectro periódico de cualquier secuencia.
- [[digitalizacion-de-audio-e-imagenes]] — Aplica la condición de Nyquist a estándares reales de audio (telefonía a 8 kHz y CD a 44,1 kHz) y la combina con la cuantización en bits (redondeo de cada muestra).

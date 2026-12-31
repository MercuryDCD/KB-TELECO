---
area: senales-y-sistemas
subarea: analisis-temporal-y-sistemas-sli
secondary_areas:
  - circuitos-y-electronica
sources: [ssit]
status: seed
aliases:
  - interconexión de sistemas
  - sistemas en serie y paralelo
  - realimentación
  - sistema con memoria
  - causalidad
  - invertibilidad
  - estabilidad BIBO
  - invarianza temporal
  - linealidad y superposición
  - sistema incrementalmente lineal
prerequisites:
  - "[[senales-continuas-discretas-y-transformaciones]]"
  - "[[senales-basicas-impulso-escalon-y-exponenciales]]"
updated: 2026-12-20
---

# Sistemas: Interconexión y Propiedades

Para modelar equipos complejos como receptores de radio, redes eléctricas o procesadores de audio, los dividimos en bloques más simples llamados **subsistemas**. Partimos de las señales continuas y discretas de [[senales-continuas-discretas-y-transformaciones]] y del catálogo elemental de [[senales-basicas-impulso-escalon-y-exponenciales]]. Aquí clasificamos cómo se conectan los bloques entre sí y qué seis propiedades determinan si un sistema es realizable y fácil de analizar. Dominar la **linealidad** y la **invariancia temporal** abre la puerta a resolver cualquier circuito o filtro mediante [[sistemas-sli-respuesta-al-impulso-y-convolucion]].

## Intuición e Invariante

Un sistema transforma una entrada en una salida mediante una regla matemática fija. Podemos encadenar varios bloques en serie, en paralelo o con realimentación. Seis propiedades resumen su comportamiento práctico: recordar el pasado, no ver el futuro y recuperar la entrada. También evalúan si la salida queda acotada, si cambia con la hora y si respeta la superposición.

Recuerda de [[senales-continuas-discretas-y-transformaciones]] que una señal continua evoluciona sin cortes en el tiempo, mientras una secuencia discreta solo existe en pasos enteros. Recuerda también de [[senales-basicas-impulso-escalon-y-exponenciales]] que el escalón unidad vale cero antes del instante inicial y uno después, sirviendo de interruptor ideal.

Piensa en un sistema de megafonía en un salón de actos. El micrófono recoge tu voz, un amplificador multiplica el volumen al instante y el altavoz la emite a la sala. Sin embargo, parte del sonido rebota en las paredes, vuelve al micrófono y se suma a tu voz creando **realimentación**. Si la ganancia (factor de amplificación) es alta, ese bucle repite el eco sin parar. El resultado es un pitido ensordecedor que satura los altavoces.

El invariante clave distingue los sistemas manejables de los impredecibles. Cuando un sistema respeta la suma ponderada de entradas y responde igual hoy que mañana, una única prueba elemental basta para caracterizarlo por completo. Además, conectar subsistemas en serie o paralelo conserva estas buenas propiedades. En cambio, cerrar un lazo de realimentación puede volver inestable un conjunto de bloques que por separado eran estables.

## Formalismo Canónico

Modelamos cualquier sistema como un operador $T\{\cdot\}$ que asigna a una señal de entrada $x(\cdot)$ una única señal de salida $y(\cdot) = T\{x(\cdot)\}$. Como en [[senales-continuas-discretas-y-transformaciones]], el punto $(\cdot)$ indica que la relación vale tanto en tiempo continuo ($t \in \mathbb{R}$) como en tiempo discreto ($n \in \mathbb{Z}$).

### Interconexión básica de subsistemas

Componemos sistemas mayores enlazando la entrada y la salida de subsistemas $T_1\{\cdot\}$ y $T_2\{\cdot\}$ mediante tres topologías fundamentales:

- **Conexión en serie o cascada:** la salida intermedia $v(\cdot) = T_1\{x(\cdot)\}$ entra directamente en el segundo bloque, produciendo $y(\cdot) = T_2\{v(\cdot)\} = T_2\{T_1\{x(\cdot)\}\}$.
- **Conexión en paralelo:** la misma entrada $x(\cdot)$ alimenta ambos bloques a la vez y un sumador combina sus salidas: $y(\cdot) = T_1\{x(\cdot)\} + T_2\{x(\cdot)\}$.
- **Conexión realimentada (lazo cerrado):** devolvemos parte de la salida $y(\cdot)$ a través de un bloque de retorno $T_2\{\cdot\}$ y la sumamos o restamos en la entrada: $y(\cdot) = T_1\{x(\cdot) \pm T_2\{y(\cdot)\}\}$.

![[assets/sistemas-interconexion-y-propiedades-topologias.svg]]

En sistemas generales que dependen de la hora o no son lineales, intercambiar el orden de dos bloques en serie cambia el resultado. Por ejemplo, multiplicar por el tiempo $t$ y luego retrasar un segundo da $(t - 1)x(t - 1)$, pero retrasar primero y multiplicar por $t$ después da $t\,x(t - 1)$.

### Las seis propiedades fundamentales de un sistema

Evaluamos todo sistema mediante seis criterios analíticos independientes. Basta un único contraejemplo válido para demostrar que una propiedad no se cumple.

> [!note] Definiciones canónicas de las seis propiedades
> - **Memoria (dinámico frente a estático):** un sistema es **sin memoria** (estático) si la salida en $t_0$ (o $n_0$) depende solo de $x(t_0)$ (o $x[n_0]$). Es **con memoria** si depende de algún instante pasado o futuro distinto del actual.
> - **Causalidad (no anticipativo):** un sistema es **causal** si la salida en $t_0$ (o $n_0$) depende solo de la entrada en $t \le t_0$ (o $n \le n_0$). Nunca utiliza valores futuros.
> - **Invertibilidad:** un sistema es **invertible** si entradas distintas generan siempre salidas distintas (relación uno a uno). En tal caso existe un operador inverso $g(\cdot) = T^{-1}\{\cdot\}$ que recupera exactamente la entrada a partir de la salida.
> - **Estabilidad BIBO (*Bounded Input – Bounded Output*):** un sistema es **estable** si toda entrada acotada por $B_1$ produce una salida acotada. Es decir, existe una cota finita $B_2$ que limita la salida.
> - **Invariancia temporal:** un sistema es **invariante en el tiempo** si desplazar la entrada en $t_0 \in \mathbb{R}$ (o $n_0 \in \mathbb{Z}$) desplaza igual la salida. La forma de la respuesta no cambia.
> - **Linealidad:** un sistema es **lineal** si cumple el **principio de superposición** para cualquier par de escalares complejos $\alpha,\beta \in \mathbb{C}$. Combina aditividad (respuesta a una suma) y homogeneidad (escalado proporcional).

Las expresiones matemáticas siguientes fijan las cinco pruebas algebraicas en tiempo continuo (el caso discreto es idéntico sustituyendo $t$ por $n$ y $t_0 \in \mathbb{R}$ por $n_0 \in \mathbb{Z}$):

$$
\text{Causalidad: } x_1(t) = x_2(t) \;\forall\,t \le t_0 \implies T\{x_1(t)\} = T\{x_2(t)\} \;\forall\,t \le t_0
$$

$$
\text{Invertibilidad: } \exists\,g(\cdot) = T^{-1}\{\cdot\} \text{ tal que } g\big(T\{x(\cdot)\}\big) = x(\cdot) \quad \forall\,x(\cdot)
$$

$$
\text{Estabilidad BIBO: } |x(t)| \le B_1 < \infty \;\forall\,t \implies |y(t)| \le B_2 < \infty \;\forall\,t
$$

$$
\text{Invariancia temporal: } y(t) = T\{x(t)\} \implies T\{x(t - t_0)\} = y(t - t_0) \quad (\forall\,t_0 \in \mathbb{R})
$$

$$
\text{Linealidad: } T\{\alpha x_1(\cdot) + \beta x_2(\cdot)\} = \alpha T\{x_1(\cdot)\} + \beta T\{x_2(\cdot)\} \quad (\forall\,\alpha,\beta \in \mathbb{C})
$$

Si hacemos $\alpha = \beta = 0$, la linealidad exige necesariamente la **condición de entrada nula**: $T\{0\} = 0$ (si no entra señal, no puede salir señal).

> [!important] Consecuencia sobre entradas periódicas en sistemas invariantes
> Supón un sistema **invariante en el tiempo** con entrada periódica de periodo $T_0$ ($x(t + T_0) = x(t)$). Su salida repite el periodo $T_0$ o un submúltiplo. Lo mismo ocurre en discreto con periodo $N_0$.

La demostración continua sustituye el desplazamiento temporal en la entrada. El caso discreto es idéntico cambiando $t$ por $n$ y $T_0$ por $N_0$:

$$
y(t + T_0) = T\{x(t)\}\big|_{t \leftarrow t+T_0} = T\{x(t + T_0)\} = T\{x(t)\} = y(t)
$$

Para contrastar operadores, recuerda dos pares de [[senales-continuas-discretas-y-transformaciones]] y dos señales de [[senales-basicas-impulso-escalon-y-exponenciales]]. El **acumulador** suma la historia pasada, la **diferencia primera** resta la muestra previa, $u[n]$ vale $1$ desde $n=0$ y la rampa $r[n]=(n+1)u[n]$ crece sin cota. Un sistema con término independiente $b(t)$ se llama **incrementalmente lineal**:

| Sistema ejemplo | Memoria | Causal | Invertible | Estable BIBO | Invariante | Lineal | Motivo clave |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $y[n] = x[n]^2 + 1$ | Sin memoria | Sí | No | Sí | Sí | No | Pierde el signo de $x[n]$ y $y[n]\neq 0$ si $x=0$ |
| $y(t) = x(t+1) - x(t-1)$ | Con memoria | No | No | Sí | Sí | Sí | Usa valor futuro $t+1$ y anula señales constantes |
| $y[n] = \sum_{m=-\infty}^n x[m]$ | Con memoria | Sí | Sí | No | Sí | Sí | Ante $x[n]=u[n]$ (acotada), sale $r[n]\to\infty$ |
| $y[n] = x[n] - x[n-1]$ | Con memoria | Sí | No* | Sí | Sí | Sí | Resta dos muestras acotadas; elimina constante |
| $y(t) = a\,x(t) + b(t)$ | Sin memoria | Sí | Sí ($a\neq 0$) | Si $b$ acotada | No ($b$ variable) | No ($b\neq 0$) | Incrementalmente lineal; viola $T\{0\}=0$ |

*\*Nota:* la diferencia primera solo es invertible si fijamos un valor inicial de referencia. Si las señales se anulan en el pasado lejano ($t \to -\infty$), el acumulador recupera $x[n]$.

**Ejemplo resuelto (análisis paso a paso de un sistema con escalado y producto temporal):** sea el sistema continuo definido por $y(t) = t\,x(2t)$.

1. *Linealidad:* tomamos $x(t) = \alpha x_1(t) + \beta x_2(t)$. La salida vale $t\big(\alpha x_1(2t) + \beta x_2(2t)\big) = \alpha\,t x_1(2t) + \beta\,t x_2(2t) = \alpha y_1(t) + \beta y_2(t)$. **Sí es lineal.**
2. *Invariancia temporal:* sea $x_d(t) = x(t - t_0)$. El sistema evalúa $x_d$ en $2t$, dando $T\{x_d(t)\} = t\,x(2t - t_0)$. Sin embargo, la salida desplazada vale $y(t - t_0) = (t - t_0)\,x(2t - 2t_0)$. Como ambos difieren, **no es invariante en el tiempo**.
3. *Causalidad y memoria:* para $t = 1$, $y(1) = x(2)$ depende de la entrada en el instante futuro $t' = 2 > 1$. Por tanto, **tiene memoria y no es causal**.
4. *Estabilidad BIBO:* ante la entrada constante acotada $x(t) = 1$ ($|x(t)| \le 1$), la salida vale $y(t) = t$, que diverge cuando $t \to \infty$. **No es estable BIBO.**

## Trampas, Supuestos y Compromisos

> [!warning] Errores clásicos al verificar las seis propiedades
> - **Confundir sistema incrementalmente lineal con sistema lineal:** una relación afín como $y(t) = 3x(t) + 5$ parece lineal, pero al anular la entrada ($x = 0$) entrega $y = 5 \neq 0$. Viola la homogeneidad y debe separarse en parte lineal más término externo.
> - **Evaluar mal la invarianza temporal en desplazamientos:** construye primero $x_d(t) = x(t - t_0)$ y sustituye cada $x(\cdot)$ por $x_d(\cdot)$. Nunca desplaces los factores explícitos de $t$, como el $t$ externo en $t\,x(t)$ o el factor $2$ en $x(2t)$.
> - **Confundir causalidad con ausencia de memoria:** todo sistema sin memoria es causal porque solo mira el instante actual. Sin embargo, muchos sistemas causales sí tienen memoria (como un condensador o un promedio de muestras pasadas).
> - **Generalizar un solo ejemplo favorable para probar estabilidad BIBO:** demostrar que la salida queda acotada para un pulso o un coseno no prueba estabilidad. Hay que acotar $|y(\cdot)|$ para *toda* entrada acotada; para refutarla basta un único contraejemplo acotado cuya salida diverja.

En ingeniería física, ningún dispositivo en tiempo real puede responder antes de recibir el estímulo, por lo que todo sistema físico es causal. No obstante, en procesado digital fuera de línea (*offline*, sobre archivos ya grabados), los índices futuros $n + 1, n + 2$ ya están en memoria. Eso permite diseñar filtros **no causales** simétricos que evitan deformar los desfases de la señal.

Además, un acumulador de ventana finita (sumar solo las últimas $M$ muestras: $y[n] = \sum_{k=0}^{M-1} x[n - k]$) sí es estable BIBO porque $|y[n]| \le M B_1$. Solo el acumulador ideal de historia infinita ($m$ desde $-\infty$) es inestable ante entradas constantes no nulas.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** introduce las conexiones serie, paralelo y realimentada (centrando el Capítulo 1 en serie y paralelo) junto con las seis propiedades sobre operadores continuos y discretos. Marca la restricción a **sistemas lineales e invariantes (SLI)** como base para la convolución y el análisis espectral.
- **Análisis de Circuitos (IACR):** aplica la linealidad directamente en el principio de superposición y en [[teoremas-de-thevenin-y-norton]], reduciendo redes resistivas lineales a un equivalente en bornes. Además, en [[elementos-con-memoria-y-condiciones-iniciales]], las bobinas y condensadores con parámetros fijos forman modelos causales, con memoria e invariantes. Para conservar la linealidad deben partir descargados, o bien modelar su estado previo como fuente inicial.
- **Automática y Control / Electrónica Analógica:** retoma la **conexión realimentada** negativa ($x - T_2\{y\}$) para estabilizar sistemas inestables, fijar ganancias exactas en amplificadores operacionales y rechazar perturbaciones externas.

## Conceptos Relacionados

- [[senales-continuas-discretas-y-transformaciones]] — Define las señales continuas y discretas, las transformaciones temporales y los operadores básicos (integrador, derivador, acumulador, diferencia primera) cuyas propiedades se clasifican aquí.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Proporciona las señales de prueba clave (escalón unidad $u$, impulso unitario $\delta$ y sinusoides) usadas para detectar inestabilidad BIBO o falta de causalidad.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Restringe el estudio a sistemas lineales e invariantes en el tiempo, obtiene su salida por convolución y traduce estas propiedades a $h$.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Explica por qué las ecuaciones diferenciales y en diferencias lineales de coeficientes constantes solo forman sistemas lineales, invariantes y causales bajo reposo inicial.
- [[teoremas-de-thevenin-y-norton]] — Explota la linealidad de redes eléctricas constantes para comprimir circuitos arbitrarios en un único equivalente en bornes.
- [[elementos-con-memoria-y-condiciones-iniciales]] — Materializa físicamente el concepto de memoria mediante el almacenamiento de flujo magnético en bobinas y carga eléctrica en condensadores.
- [[aplicaciones-lineales-nucleo-e-imagen]] — Formaliza en álgebra lineal el principio de superposición como homomorfismo entre espacios vectoriales y caracteriza las entradas anuladas como núcleo.
- [[map-ssit]] — Integra la taxonomía de interconexiones y las seis propiedades de sistemas como apertura del bloque de sistemas SLI y convolución.

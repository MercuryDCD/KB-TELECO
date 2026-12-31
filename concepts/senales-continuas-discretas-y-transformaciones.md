---
area: senales-y-sistemas
subarea: analisis-temporal-y-sistemas-sli
secondary_areas: []
sources: [ssit]
status: seed
aliases:
  - señal continua
  - señal discreta
  - secuencia
  - señal digital
  - envolvente compleja
  - transformaciones temporales
  - diezmado e interpolación
  - simetría par e impar
  - simetría hermítica
  - integrador y acumulador
  - derivador y diferencia primera
  - plegado de fase
prerequisites: []
updated: 2026-12-20
---

# Señales Continuas, Discretas y Transformaciones

Para diseñar equipos de audio, radio o imagen necesitamos un lenguaje matemático común que describa variaciones físicas con información. La teoría de señales se abstrae del soporte concreto, como presión sonora, tensión o luz. Analiza únicamente cómo evoluciona esa magnitud en el tiempo. Dominar estas familias y sus transformaciones prepara el camino hacia [[senales-basicas-impulso-escalon-y-exponenciales]] y [[energia-potencia-y-parametros-de-senal]].

## Intuición e Invariante

Una señal describe cómo cambia una magnitud física respecto a una variable independiente, habitualmente el tiempo. Puede existir sin cortes en tiempo continuo o como una lista ordenada de muestras en tiempo discreto. Transformar el eje temporal reubica o estira la onda sin deformar sus alturas. En cambio, los operadores aritméticos o los que miden pendientes y áreas cambian directamente su amplitud.

Piensa en una grabación de voz. El micrófono convierte las vibraciones del aire en una tensión eléctrica que varía de forma suave e ininterrumpida cada instante. Sin embargo, si un ordenador guarda esa voz, solo anota el volumen en instantes separados por un paso fijo, formando una secuencia numerada de valores.

Por ejemplo, supón un pulso de luz que dura un segundo, centrado en el instante cero. Si retrasas la grabación tres segundos, el pulso mantiene exactamente su forma y altura, pero aparece centrado en el segundo tres. Si reproduces la cinta al doble de velocidad, el pulso se comprime a medio segundo, conservando su altura original.

El invariante fundamental distingue dos familias de manipulaciones. Mover, invertir o acelerar el tiempo reubica los mismos valores de amplitud en nuevas posiciones temporales. La única excepción ocurre cuando eliminamos o inventamos muestras en señales discretas. En cambio, operar amplitudes punto a punto o calcular pendientes y áreas acumuladas transforma el valor vertical de la señal.

## Formalismo Canónico

Una **señal** es una función matemática de una o varias variables independientes (aquí, una sola dimensión temporal). Como un transductor ideal (micrófono o altavoz) cambia el soporte físico sin alterar la forma, nos centramos en su evolución. Un **sistema** transforma una entrada $x$ en una salida $y$ mediante la regla $y = T\{x\}$. Llamamos **subsistema** a cada etapa que compone una transformación mayor.

### Clasificación según tiempo, amplitud y predictibilidad

Agrupamos cualquier señal bajo tres criterios independientes:

> [!note] Los tres ejes de clasificación de una señal
> - **Variable independiente (eje horizontal):** una **señal de tiempo continuo** $x(t)$ existe para todo instante real ($t \in \mathbb{R}$). Una **señal de tiempo discreto** o **secuencia** $x[n]$ solo existe en índices enteros ($n \in \mathbb{Z}$). Suele nacer al muestrear $x(t)$ cada cierto **periodo de muestreo** $T_s$ en segundos ($x[n] = x(nT_s)$). Cuando una propiedad vale en ambos dominios, usamos el marcador $x(\cdot)$.
> - **Amplitud (eje vertical):** es **analógica** (amplitud continua) si toma cualquier valor numérico continuo en un intervalo. Es **digital** (amplitud discreta) si solo admite un conjunto finito de niveles escalonados (cuantificados). En uso coloquial, "señal digital" suele aludir a una señal discreta tanto en tiempo como en amplitud.
> - **Evolución temporal:** es **determinista** si una fórmula o patrón exacto fija su valor en todo instante. Es **aleatoria** (gobernada por el azar) si solo podemos predecir sus valores futuros mediante probabilidades.

En comunicaciones y procesado agrupamos dos señales reales acopladas en una sola **señal de amplitud compleja**. Usamos la unidad imaginaria $j = \sqrt{-1}$ para evitar confusión con la corriente eléctrica $i(t)$. Geométricamente, cada valor complejo equivale a una flecha en el plano de longitud $|x(t)|$ y ángulo representado por el factor de giro $e^{j\theta}$. Así la descomponemos en **forma cartesiana** (partes real e imaginaria) o **forma módulo-argumental** (módulo $|x(t)|$ y ángulo de fase $\arg(x(t))$):

$$
x(t) = x_{\text{real}}(t) + j\,x_{\text{imag}}(t) = |x(t)|\,e^{j\arg(x(t))}
$$

Por convenio, plegamos $\arg(x(t))$ al intervalo $(-\pi, \pi]$ sumando o restando múltiplos enteros $2\pi k$ ($k \in \mathbb{Z}$, vueltas completas de $360^\circ$). Esto introduce saltos visuales de $2\pi$ sin que la señal física sea discontinua. En comunicaciones, una onda rápida portadora de pulsación (velocidad angular) $\omega_0$ transporta información variando su amplitud $\alpha(t)$ y fase $\varphi(t)$. Escribirla como $x(t) = \operatorname{Re}\big[\big(\alpha(t)e^{j\varphi(t)}\big)e^{j\omega_0 t}\big]$ (donde $\operatorname{Re}[\cdot]$ extrae la parte real) agrupa ambos mensajes en una **envolvente compleja** $\alpha(t)e^{j\varphi(t)}$.

### Operaciones aritméticas y diagrama de bloques

Las operaciones aritméticas básicas actúan instante a instante sobre las amplitudes de señales evaluadas en el mismo punto temporal:

```mermaid
flowchart LR
    X1["x(•)"] --> S(("+"))
    Y1["y(•)"] --> S
    S --> Z1["x(•) + y(•)"]

    X2["x(•)"] --> M(("×"))
    Y2["y(•)"] --> M
    M --> Z2["x(•) · y(•)"]

    X3["x(•)"] -- "ganancia a" --> Z3["a · x(•)"]
```

En diagramas de bloques, una resta coloca un signo $-$ junto a la rama del sustraendo entrando en el sumador. Una división usa el símbolo $\div$ con el dividendo entrando horizontalmente y el divisor por la parte inferior.

### Transformaciones de la variable independiente

Las tres transformaciones temporales elementales reasignan el eje horizontal. Para ello aplican un cambio de variable entre el eje original ($t'$ o $n'$) y el nuevo eje ($t$ o $n$):

> [!important] Reglas de transformación temporal y variante discreta
> - **Desplazamiento temporal:** $y(t) = x(t - t_0)$ ($t_0 \in \mathbb{R}$) y $y[n] = x[n - n_0]$ ($n_0 \in \mathbb{Z}$). Si $t_0 > 0$ (o $n_0 > 0$), la señal se mueve hacia la derecha (**retardo**, llega más tarde); si $t_0 < 0$, hacia la izquierda (**adelanto**). En discreto, $n_0$ debe ser entero para que $n - n_0$ siga perteneciendo a $\mathbb{Z}$.
> - **Reflexión o simetría temporal:** $y(t) = x(-t)$ y $y[n] = x[-n]$, que invierte la señal como un espejo respecto al origen $t = 0$ o $n = 0$.
> - **Escalado continuo:** $y(t) = x(a\,t)$ con $a > 0$ divide la duración temporal por $a$. Si $a > 1$ **comprime** la señal; si $0 < a < 1$ la **expande**. Un factor $a < 0$ combina escalado por $|a|$ y reflexión.
> - **Diezmado e interpolación en secuencias:** escalar una secuencia por un factor cualquiera sacaría índices fuera de los enteros. El **diezmado** con ritmo entero positivo $N \in \mathbb{Z}^+$ conserva una de cada $N$ muestras y descarta $N - 1$: $x_{(N)}[n] = x[N\,n]$ (compresión discreta). La **interpolación** (equivalente a expandir con factor $1/N$) inserta $N - 1$ muestras nuevas entre cada par original. Para rellenar esos huecos aplica una regla de promediado entre muestras vecinas (filtro interpolador).

Cuando combinamos varias operaciones, **no son conmutativas**. Para no equivocarte, iguala el eje original $t'$ al argumento interno completo y despeja $t$. Ejecuta primero la operación más externa al paréntesis (escalado o reflexión) y después el desplazamiento.

Sea la transformación $y(t) = x\big(a(t - t_0)\big)$ con $a \neq 0$. Igualamos $t' = a(t - t_0)$ y despejamos en dos pasos:

$$
\text{Paso 1 (escalado/reflexión): } t'' = \frac{t'}{a} = t - t_0 \qquad \Longrightarrow \qquad \text{Paso 2 (desplazamiento): } t = t'' + t_0 = \frac{t'}{a} + t_0
$$

A veces la transformación aparece expandida como $y(t) = x(at - b)$ con $a \neq 0$. Entonces factorizamos primero $a\big(t - \frac{b}{a}\big)$ para identificar el desplazamiento real $t_0 = \frac{b}{a}$. También podemos despejar directamente $t' = at - b \implies t = \frac{t' + b}{a}$. Eso equivale a desplazar primero $+b$ y luego escalar entre $a$, dando el mismo punto final.

![[assets/senales-continuas-discretas-y-transformaciones-operaciones.svg]]

**Ejemplo resuelto (orden combinado sobre el pulso rectangular):** sea $\Pi(t')$ el pulso rectangular que vale $1$ para $-0.5 < t' < 0.5$ y $0$ fuera. Queremos dibujar $y(t) = \Pi\big(2(t - 1.5)\big)$.

1. *Paso 1 (compresión $a = 2$):* dividimos los extremos entre $2$, obteniendo $t'' \in (-0.25, 0.25)$ (ancho total $0.5$).
2. *Paso 2 (retardo $t_0 = +1.5$):* sumamos $1.5$ a esos extremos, obteniendo $t \in (1.25, 1.75)$, centrado en $t = 1.5$.
3. *Comprobación directa:* evaluando el argumento en $t = 1.5$, tenemos $2(1.5 - 1.5) = 0$, justo el centro de $\Pi$. En los bordes $t = 1.25$ y $t = 1.75$ el argumento vale $-0.5$ y $+0.5$. Desplazar primero $+1.5$ y comprimir después entre $2$ habría centrado el pulso erróneamente en $t = 0.75$.

### Periodicidad y descomposición por simetrías

Una señal es **periódica** si se repite exactamente cada intervalo positivo mínimo $T_0$ (en continuo) o entero mínimo $N_0 \ge 1$ (en discreto), llamado **periodo fundamental**:

$$
x(t) = x(t + l\,T_0) \quad (\forall\,l \in \mathbb{Z}), \qquad x[n] = x[n + k\,N_0] \quad (\forall\,k \in \mathbb{Z})
$$

Podemos descomponer cualquier señal real o compleja en piezas independientes entre sí (ortogonales) aplicando reflexión y conjugación ($x^*(\cdot)$ invierte el signo imaginario):

| Simetría | Condición definitoria | Descomposición única de cualquier señal $x(\cdot)$ |
| :--- | :--- | :--- |
| **Par / Impar** | Par: $x(-\cdot) = x(\cdot)$ · Impar: $x(-\cdot) = -x(\cdot)$ | $x_{\text{par}}(\cdot) = \frac{x(\cdot)+x(-\cdot)}{2}$, $x_{\text{impar}}(\cdot) = \frac{x(\cdot)-x(-\cdot)}{2}$ |
| **Real / Imaginaria** | Real: $x^*(\cdot) = x(\cdot)$ · Imaginaria: $x^*(\cdot) = -x(\cdot)$ | $x_{\text{real}}(\cdot) = \frac{x(\cdot)+x^*(\cdot)}{2}$, $x_{\text{imag}}(\cdot) = \frac{x(\cdot)-x^*(\cdot)}{2j}$ |
| **Hermítica / Antihermítica** | Hermítica: $x^*(-\cdot) = x(\cdot)$ · Antihermítica: $x^*(-\cdot) = -x(\cdot)$ | $x_{\text{herm}}(\cdot) = \frac{x(\cdot)+x^*(-\cdot)}{2}$, $x_{\text{a-herm}}(\cdot) = \frac{x(\cdot)-x^*(-\cdot)}{2}$ |

Una señal **hermítica** tiene parte real par y parte imaginaria impar. En cambio, una señal **antihermítica** tiene parte real impar y parte imaginaria par. Esta propiedad explica el reparto de frecuencias (espectro) de señales reales en la transformada de Fourier.

### Operadores básicos que actúan sobre la evolución temporal

A diferencia de las transformaciones del eje temporal, cuatro operadores combinan amplitud y evolución. Con ellos formamos ecuaciones que relacionan la señal con su pendiente continua (diferenciales) o con muestras vecinas (en diferencias):

$$
\text{Integrador: } y(t) = \int_{-\infty}^{t} x(\tau)\,d\tau \qquad \Longleftrightarrow \qquad \text{Derivador: } y(t) = \frac{dx(t)}{dt}
$$

$$
\text{Acumulador: } y[n] = \sum_{m=-\infty}^{n} x[m] \qquad \Longleftrightarrow \qquad \text{Diferencia primera: } y[n] = x[n] - x[n-1]
$$

El integrador y el acumulador suman la historia pasada hasta el instante actual ($t$ o $n$). Por ello solemos calcularlos por **tramos**, intervalos donde la expresión analítica de la integral o suma no cambia. La diferencia primera aproxima la pendiente restando muestras contiguas (separación $\Delta n = 1$). Aplicarla dos veces produce la diferencia segunda $z[n] = x[n] - 2x[n-1] + x[n-2]$. En general, una diferencia de orden $k$ usa $k + 1$ muestras ($n, n-1, \dots, n-k$).

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con transformaciones y operadores
> - **Invertir el orden en $x(at - b)$:** si escalas primero por $a$, debes factorizar $x\big(a(t - b/a)\big)$ y desplazar $b/a$, no $b$ unidades (lo que daría $x(at - ab)$). Solo desplazas $b$ directamente si aplicas el desplazamiento *antes* del escalado.
> - **Aplicar escalado continuo a secuencias:** expresiones como $x[0.5\,n]$ o $x[n - 0.5]$ rompen la secuencia en índices impares. En discreto solo existen desplazamientos enteros ($n_0 \in \mathbb{Z}$), diezmado ($N \in \mathbb{Z}^+$) e interpolación.
> - **Olvidar que el diezmado no es invertible:** $x[Nn]$ descarta irreversiblemente $N - 1$ de cada $N$ muestras. Solo podemos reconstruir la señal original si cumplía límites previos en su frecuencia máxima (ancho de banda).
> - **Confundir discontinuidad de fase plegada con salto físico:** un salto de $2\pi$ en $\arg(x(t)) \in (-\pi, \pi]$ suele deberse al plegado periódico módulo $2\pi$. No implica una discontinuidad real de la señal compleja.

El integrador y el acumulador exigen que la cola pasada de la señal ($t \to -\infty$ o $n \to -\infty$) sea integrable o sumable. Además, como veremos al analizar sistemas, ambos operadores ideales resultan inestables ante entradas constantes porque su salida crece sin cota.

## Perspectivas del Grado y Archivo

- **Señales y Sistemas (SSIT):** usa el punto $x(\cdot)$ cuando una ecuación vale en continuo y en discreto. Normaliza el paso muestral a $1$ ($x[n] = x(nT_s)$) y emplea $x_{\text{even}}$/$x_{\text{odd}}$, aquí traducidas a $x_{\text{par}}$ y $x_{\text{impar}}$.
- **Teoría de la Comunicación:** explota la **envolvente compleja** $\alpha(t)e^{j\varphi(t)}$ para estudiar modulaciones de amplitud y fase en bajas frecuencias centradas en cero, sin arrastrar la portadora $\omega_0$.
- **Procesado Digital de Señales:** trata el diezmado y la interpolación como sistemas que cambian el ritmo de muestreo (multitasa). Los protege con filtros de frecuencias lentas (paso bajo) para evitar deformación espectral.

## Conceptos Relacionados

- [[senales-basicas-impulso-escalon-y-exponenciales]] — Construye el catálogo elemental (impulso, escalón, rampa y exponencial compleja) que se combina linealmente y se transforma con las operaciones aquí definidas.
- [[energia-potencia-y-parametros-de-senal]] — Cuantifica el tamaño de las señales mediante su energía y potencia media y demuestra cómo les afectan el desplazamiento, la reflexión y el escalado temporal.
- [[sistemas-interconexion-y-propiedades]] — Evalúa la memoria, causalidad, invertibilidad, estabilidad (entrada acotada frente a salida acotada), invarianza y linealidad sobre los operadores básicos aquí introducidos.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Reutiliza el orden de reflexión y desplazamiento temporal para calcular la convolución gráfica y generaliza los operadores básicos mediante su respuesta impulsiva.
- [[muestreo-no-ideal-y-procesado-discreto-de-continuos]] — Conecta las secuencias $x[n] = x(nT_s)$ y la interpolación discreta con la conversión continuo-discreto (C/D), discreto-continuo (D/C) y el retardo fraccionario.
- [[funciones-reales-y-propiedades-globales]] — Establece las simetrías par e impar, la composición, las inversas y el análisis de funciones reales antes de aplicarlas al eje temporal.
- [[derivabilidad-recta-tangente-y-reglas]] — Fundamenta el operador derivador continuo $\frac{dx(t)}{dt}$ como tasa de cambio instantánea sobre señales temporales.
- [[map-ssit]] — Ubica la taxonomía de señales, las transformaciones del eje temporal y los operadores básicos como punto de partida del bloque temporal en Señales y Sistemas.

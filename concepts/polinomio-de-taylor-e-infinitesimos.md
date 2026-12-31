---
area: matematicas
subarea: calculo-diferencial-e-integral
secondary_areas:
  - senales-y-sistemas
  - circuitos-y-electronica
  - fisica
sources:
  - calculo
status: seed
aliases:
  - polinomio de Taylor
  - polinomio de MacLaurin
  - resto de Lagrange
  - resto de Peano
  - infinitésimos equivalentes
  - orden de un infinitésimo
  - principio de sustitución
prerequisites:
  - "[[derivabilidad-recta-tangente-y-reglas]]"
  - "[[limites-de-funciones-y-entornos]]"
  - "[[extremos-teoremas-del-valor-medio-y-lhopital]]"
updated: 2026-12-24
---

# Polinomio de Taylor e Infinitésimos Equivalentes

Este concepto cierra el bloque diferencial de Cálculo. Une las derivadas de [[derivabilidad-recta-tangente-y-reglas]], la cercanía de [[limites-de-funciones-y-entornos]] y el valor medio (pendiente media igualada) de [[extremos-teoremas-del-valor-medio-y-lhopital]]. La recta tangente imita la altura y la pendiente en un punto, pero se separa pronto si la curva se dobla. El **polinomio de Taylor** ajusta además la curvatura y variaciones superiores, acotando con exactitud el error cometido. Así origina los **infinitésimos equivalentes** para simplificar límites, fundamenta la linealización en ingeniería y prepara las futuras series de potencias.

## Intuición e Invariante

Un polinomio de Taylor de orden $n$ aproxima una función suficientemente suave (con derivadas continuas, sin picos ni saltos) en torno a un punto. Es el único polinomio de grado $n$ que copia su altura y sus $n$ primeras derivadas allí. Cuantas más derivadas iguala, más rápido desaparece el error cerca del centro.

Recuerda de [[derivabilidad-recta-tangente-y-reglas]] que la recta tangente usa la altura y la primera derivada para imitar localmente la curva con una recta. De [[extremos-teoremas-del-valor-medio-y-lhopital]], recuerda que el teorema del valor medio expresa el salto entre dos puntos mediante la primera derivada en un punto intermedio.

Imagina que predices la posición de un cohete durante los próximos segundos. Con solo su posición inicial supones que está quieto; con su velocidad inicial trazas una trayectoria recta (orden uno). Si añades su aceleración dibujas una parábola mucho más fiel (orden dos). Por ejemplo, cerca de $x = 0$, la recta $x$ imita a $\sin x$, pero en $x = 0{,}5$ radianes el error ronda dos centésimas. Al restar el término cúbico $-x^3/6$, el error cae a unas pocas diezmilésimas.

El invariante central es el **acoplamiento por orden**: cada término adicional corrige la discrepancia en una potencia superior de la distancia al centro. El residuo restante resulta mucho menor que los términos ya capturados. Por eso dos expresiones con la misma parte dominante son intercambiables dentro de productos y cocientes.

## Formalismo Canónico

Construimos el polinomio centrando las potencias en un número real $a$ ($a \in \mathbb{R}$). Usamos el factorial $k! = 1 \cdot 2 \cdots k$ (con $0! = 1$) y el convenio $(x - a)^0 = 1$ incluso en $x = a$. Además denotamos por $f^{(k)}(a)$ la derivada de orden $k$ evaluada en $a$, con $f^{(0)} = f$.

> [!note] Polinomio de Taylor y fórmula de MacLaurin
> Sea $f$ derivable hasta orden $n$ en el punto $a \in \mathbb{R}$. Se llama **polinomio de Taylor de orden $n$ de $f$ centrado en $a$** al polinomio:
>
> - $T_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n$.
>
> Cuando el centro es el origen ($a = 0$), suele llamarse **polinomio de MacLaurin**: $T_n(x) = \sum_{k=0}^n \frac{f^{(k)}(0)}{k!} x^k$.

Dividir cada derivada $f^{(k)}(a)$ entre $k!$ tiene una razón precisa. Al derivar $T_n(x)$ exactamente $k$ veces y evaluar en $x = a$, los factores $k(k - 1)\cdots 1 = k!$ cancelan el denominador y devuelven $T_n^{(k)}(a) = f^{(k)}(a)$.

Llamamos **resto de orden $n$** a la diferencia $R_n(x) = f(x) - T_n(x)$. Medimos ese error de dos maneras: una cualitativa cerca del centro (**Peano**) y otra cuantitativa en todo un intervalo (**Lagrange**).

> [!important] Resto infinitesimal (Peano) y Resto de Lagrange
> - **Forma infinitesimal (Peano):** si $f$ es $n$ veces derivable en $a$, el error desaparece más deprisa que $(x - a)^n$:
>   - $\lim_{x \to a} \frac{f(x) - T_n(x)}{(x - a)^n} = 0$.
> - **Forma de Lagrange (error explícito):** sea $f$ derivable $n + 1$ veces en un intervalo $I$ que contiene a $a$ y a $x$, con $x \neq a$. Entonces existe algún punto intermedio $z$ estrictamente entre $a$ y $x$ tal que:
>   - $R_n(x) = f(x) - T_n(x) = \frac{f^{(n+1)}(z)}{(n+1)!}(x - a)^{n+1}$.

Para demostrar Lagrange aplicamos repetidamente Cauchy (razón de incrementos) o Rolle (anulación de derivada) de [[extremos-teoremas-del-valor-medio-y-lhopital]]. Se aprovecha que las $n$ primeras derivadas de $f(t) - T_n(t)$ valen cero en $t = a$. Aunque $z$ es desconocido, si acotamos $|f^{(n+1)}(z)| \le M$ en el tramo entre $a$ y $x$, obtenemos $|R_n(x)| \le \frac{M}{(n+1)!}|x - a|^{n+1}$.

![[assets/polinomio-de-taylor-e-infinitesimos-aproximacion.svg]]

Tres propiedades aceleran el cálculo sin derivar en exceso:
- **Simetría en $a = 0$:** si $f$ es par ($f(-x) = f(x)$), su MacLaurin solo tiene potencias pares (incluida la constante). Si $f$ es impar ($f(-x) = -f(x)$), solo contiene potencias impares.
- **Polinomios exactos:** si $P(x)$ es un polinomio de grado $m$, reordénalo en potencias de $(x - a)$. Para $k \le m$, $T_k(x)$ trunca esa expresión en grado $k$; para $k \ge m$, vale $T_k(x) = P(x)$.
- **Sustitución y álgebra:** podemos sustituir potencias (como $e^{-x^2}$ desde $e^u$), multiplicar polinomios truncando los términos de grado mayor a $n$, o derivar e integrar término a término.

La tabla siguiente reúne los desarrollos de MacLaurin ($a = 0$) básicos, usando el coeficiente binomial generalizado $\binom{\alpha}{k} = \frac{\alpha(\alpha - 1)\cdots(\alpha - k + 1)}{k!}$ para $\alpha \in \mathbb{R}$:

| Función | Polinomio de MacLaurin $T_n(x)$ | Primer término del resto ($a = 0$) |
| :--- | :--- | :--- |
| $e^x$ | $1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots + \frac{x^n}{n!}$ | $\frac{e^z}{(n+1)!}x^{n+1}$ |
| $\sin x$ | $x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots + (-1)^k \frac{x^{2k+1}}{(2k+1)!}$ | $(-1)^{k+1}\frac{\cos z}{(2k+3)!}x^{2k+3}$ (orden $2k+2$) |
| $\cos x$ | $1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots + (-1)^k \frac{x^{2k}}{(2k)!}$ | $(-1)^{k+1}\frac{\cos z}{(2k+2)!}x^{2k+2}$ (orden $2k+1$) |
| $\ln(1 + x)$ | $x - \frac{x^2}{2} + \frac{x^3}{3} - \dots + (-1)^{n-1}\frac{x^n}{n}$ | $\frac{(-1)^n}{(n+1)(1+z)^{n+1}}x^{n+1}$ ($x > -1$) |
| $(1 + x)^\alpha$ ($\alpha \in \mathbb{R}$) | $1 + \alpha x + \frac{\alpha(\alpha-1)}{2!}x^2 + \dots + \binom{\alpha}{n}x^n$ | $\binom{\alpha}{n+1}(1+z)^{\alpha-n-1}x^{n+1}$ ($x > -1$) |

El resto de Peano muestra que $f(x) - T_n(x)$ tiende a cero más rápido que $(x - a)^n$. Formalizamos esa pequeñez relativa para agilizar el cálculo de límites:

> [!tip] Infinitésimos, orden, equivalencia y principio de sustitución
> Sea $f$ definida en un **entorno reducido de $a$** (intervalo abierto alrededor de $a$ excluyendo el propio $a$).
> - **Infinitésimo y orden:** $f$ es un **infinitésimo en $a$** si $\lim_{x \to a} f(x) = 0$. Tiene **orden $p > 0$** respecto a $(x - a)$ si existe $\lim_{x \to a} \frac{f(x)}{(x - a)^p} = L \neq 0$ finito.
> - **Infinitésimos equivalentes ($f \sim g$):** dos infinitésimos en $a$ son equivalentes si $\lim_{x \to a} \frac{f(x)}{g(x)} = 1$. Esto indica que comparten el mismo **término principal no nulo** (la potencia dominante que gobierna la curva cerca de $a$).
> - **Principio de sustitución:** si $f \sim g$ en $a$ y $h$ existe en un entorno reducido de $a$, dentro de **productos y cocientes** vale:
>   - $\lim_{x \to a} f(x)\,h(x) = \lim_{x \to a} g(x)\,h(x)$ y $\lim_{x \to a} \frac{f(x)}{h(x)} = \lim_{x \to a} \frac{g(x)}{h(x)}$ (si existen los límites).

La prueba es directa escribiendo $f(x)h(x) = \frac{f(x)}{g(x)} g(x) h(x)$ y usando que el cociente tiende a $1$. Si una función compuesta $u(x) \to 0$ cuando $x \to a$ (con $u(x) \neq 0$ cerca de $a$), las equivalencias básicas de primer orden en $u \to 0$ son:
- $\sin u \sim u$, $\tan u \sim u$, $\arcsin u \sim u$, $\arctan u \sim u$
- $1 - \cos u \sim \frac{u^2}{2}$
- $e^u - 1 \sim u$, $\ln(1 + u) \sim u$, $a^u - 1 \sim u\ln a$ ($a > 0, a \neq 1$)
- $(1 + u)^\alpha - 1 \sim \alpha u$ ($\alpha \in \mathbb{R}, \alpha \neq 0$)

**Ejemplos resueltos (cota de error por Lagrange y límite con Taylor frente a infinitésimos):**

1. *Aproxima $e^x$ en $(0, 1)$ con grado $3$ y acota el error:* en $a = 0$ todas las derivadas de $e^x$ valen $1$, luego:

$$
T_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}, \qquad R_3(x) = \frac{e^z}{4!}x^4 \quad \text{con } z \in (0, x)
$$

Como $0 < z < x < 1$ y $e^z$ crece, vale $e^z < e$ y $x^4 < 1$. Por tanto, en todo $(0, 1)$ el error cumple $|R_3(x)| < \frac{e}{24} \approx 0{,}1133$.

2. *Calcula $\lim_{x \to 0} \frac{x - \sin x}{x^3}$:* si sustituyéramos $\sin x$ por $x$ en el numerador, obtendríamos $x - x = 0$ por cancelación. Desarrollamos $\sin x$ hasta grado $3$ con resto de Peano, $\sin x = x - \frac{x^3}{6} + R_3(x)$ con $\lim_{x \to 0} \frac{R_3(x)}{x^3} = 0$:

$$
\lim_{x \to 0} \frac{x - \left(x - \frac{x^3}{6} + R_3(x)\right)}{x^3} = \lim_{x \to 0} \left(\frac{1}{6} - \frac{R_3(x)}{x^3}\right) = \frac{1}{6}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores críticos con Taylor e infinitésimos equivalentes
> - **Sustituir infinitésimos equivalentes en sumas o restas:** nunca reemplaces $f \sim g$ dentro de $f \pm k$ si los términos principales se cancelan. En $\frac{\tan x - \sin x}{x^3}$, usar $x - x$ daría $0$, pero $\tan x = x + \frac{x^3}{3} + R_3$ y $\sin x = x - \frac{x^3}{6} + \tilde{R}_3$ revelan el límite real $\frac{1}{2}$.
> - **Usar infinitésimos cuando el argumento no tiende a cero:** $\sin(u(x)) \sim u(x)$ exige $u(x) \to 0$. Para $x \to 1$, $\sin x$ no es un infinitésimo, pero $\sin(x^2 - 1) \sim x^2 - 1$ sí lo es porque $x^2 - 1 \to 0$.
> - **Fijar el punto $z$ de Lagrange antes de evaluar $x$:** el punto intermedio $z$ depende de $x$. Para acotar globalmente en $[a, b]$, busca el máximo de $|f^{(n+1)}(z)|$ en todo el intervalo y nunca fijes $z = a$.
> - **Creer que aumentar $n$ siempre reconstruye $f(x)$:** el polinomio solo mira las derivadas en $a$. La función $e^{-1/x^2}$ con $f(0) = 0$ es infinitamente derivable, pero su **serie de Taylor** (suma infinita) vale cero en $a = 0$ y falla fuera.

Para resolver un límite $\frac{0}{0}$ con Taylor sin encadenar L'Hôpital, sigue dos pasos:
1. Identifica el grado $p$ dominante del denominador (por ejemplo $x^3$).
2. Desarrolla cada sumando del numerador al menos hasta el grado $p$ para que todo resto dividido entre $(x - a)^p$ tienda a cero.

## Perspectivas del Grado y Archivo

- **Cálculo (ETSIT-UPM):** presenta primero el polinomio de Taylor con restos de Peano y Lagrange como cierre diferencial. Más tarde retoma estas ideas en series de potencias y **funciones analíticas** (iguales a su serie de Taylor en un tramo).
- **Circuitos y Electrónica:** usa $T_1(x)$ como **linealización en pequeña señal** (sustituir una curva no lineal por su recta tangente para variaciones pequeñas). Alrededor de un **punto de trabajo en continua ($Q$)** (valores fijos de polarización en reposo), reemplaza diodos y transistores por resistencias y fuentes lineales.
- **Señales y Sistemas (SSIT):** emplea desarrollos de grado $1$ y $2$ para estudiar **distorsiones armónicas débiles** (frecuencias espurias por no linealidad). También justifica **diferencias finitas** (aproximar derivadas restando muestras cercanas).

## Conceptos Relacionados

- [[derivabilidad-recta-tangente-y-reglas]] — Proporciona la recta tangente ($T_1$) y las derivadas sucesivas $f^{(k)}$ que construyen los coeficientes de Taylor.
- [[limites-de-funciones-y-entornos]] — Define la noción de tendencia local y el contexto de entorno reducido donde operan el resto de Peano y los infinitésimos equivalentes.
- [[extremos-teoremas-del-valor-medio-y-lhopital]] — Aporta el teorema de Cauchy y criterios de orden superior; Taylor extiende Lagrange al orden $n$ y evita encadenar L'Hôpital.
- [[funciones-reales-y-propiedades-globales]] — Aporta la paridad par e impar que anula la mitad de los coeficientes de MacLaurin y las funciones elementales aproximadas en la tabla.
- [[series-numericas-y-criterios-de-convergencia]] — Extiende los desarrollos polinómicos finitos a sumas infinitas convergentes como $\sum_{n=0}^{\infty} 1/n! = e$ y aprovecha la equivalencia asintótica al comparar series.
- [[series-de-potencias-y-analiticidad]] — Pasa al límite $n \to \infty$ en el polinomio y el resto de Lagrange. Construye series de Taylor y separa funciones analíticas ($C^\omega$) de las meramente $C^\infty$.
- [[teoria-de-errores-y-propagacion-de-incertidumbres]] — Emplea la aproximación lineal de Taylor de primer orden para propagar errores en medidas indirectas y acotar cuándo la curvatura exige términos cuadráticos.
- [[movimiento-armonico-simple-y-pendulos]] — Sustenta la linealización $\sin\theta \approx \theta$ en péndulos y la aproximación parabólica de cualquier mínimo suave de energía potencial.
- [[map-calculo]] — Cierra el tercer bloque de Cálculo preparando el salto hacia las sucesiones y las series de potencias infinitas.

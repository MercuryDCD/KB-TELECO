---
area: circuitos-y-electronica
subarea: acoplamiento-potencia-y-resonancia
secondary_areas: []
sources: [circuitos-iacr]
status: seed
aliases:
  - máxima transferencia de potencia
  - adaptación conjugada de impedancias
  - potencia disponible del generador
  - teorema de Everitt
  - rendimiento energético
prerequisites:
  - "[[variables-electricas-y-elementos-basicos]]"
  - "[[teoremas-de-thevenin-y-norton]]"
  - "[[fasores-impedancia-y-admitancia]]"
  - "[[bobinas-acopladas-y-transformador-ideal]]"
  - "[[potencia-compleja-y-valor-eficaz]]"
updated: 2026-12-20
---

# Máxima Transferencia de Potencia y Teorema de Everitt

Tras calcular el consumo medio de una red en [[potencia-compleja-y-valor-eficaz]], surge una pregunta práctica de diseño. Dada una fuente real reducida por [[teoremas-de-thevenin-y-norton]] con su oposición compleja interna de [[fasores-impedancia-y-admitancia]], ¿qué **carga** (dispositivo conectado a la salida) extrae más potencia? La **adaptación conjugada** cancela la energía que oscila sin consumirse e iguala resistencias, cediendo la mitad de la potencia en calor interno. El **teorema de Everitt** extiende esta propiedad a etapas intermedias sin pérdidas con bobinas y condensadores. Esto prepara los circuitos selectivos en frecuencia de [[resonancia-y-respuesta-en-frecuencia-rlc]].

## Intuición e Invariante

Para extraer la máxima potencia media de un generador real en alterna, la carga debe igualar su resistencia interna. Además, debe compensar con signo contrario su oposición oscilante sin consumo neto. En cualquier cadena de etapas sin pérdidas, lograr esa adaptación en un punto de conexión garantiza que toda la cadena quede adaptada.

Recuerda de [[teoremas-de-thevenin-y-norton]] que todo circuito proporcional (**red lineal**) equivale en dos terminales a una fuente en serie con una oposición interna. De [[fasores-impedancia-y-admitancia]] recuerda que esa oposición en alterna suma una parte resistiva real y otra reactiva que almacena energía temporalmente. Además, [[potencia-compleja-y-valor-eficaz]] muestra que solo la resistencia disipa potencia media útil.

Piensa en pedalear una bicicleta con marchas frente a una cuesta. Si pones una marcha demasiado suave, tus piernas giran muy deprisa, pero casi no empujas la rueda. Si pones una marcha durísima, haces mucha fuerza, pero apenas avanzas y la velocidad cae. El punto de máxima potencia entregada aparece en un equilibrio intermedio exacto.

Por ejemplo, conecta un altavoz a un amplificador de audio que presenta una resistencia interna de $8$ ohmios ($\Omega$). Si el altavoz es de $0.1\,\Omega$, pasa mucha corriente, pero casi todo el calor se pierde dentro del amplificador. Si es de $1000\,\Omega$, apenas pasa corriente. El altavoz recibe la máxima potencia útil justo cuando vale $8\,\Omega$.

El invariante fundamental distingue entre **potencia máxima** y **rendimiento máximo**. Cuando adaptas la carga para exprimir la máxima potencia del generador, la mitad de la energía total calienta la fuente interna. Por el contrario, si buscas eficiencia eléctrica cercana al cien por cien, debes hacer la carga mucho mayor que la resistencia del generador.

## Formalismo Canónico

Analizamos un generador real en **régimen permanente sinusoidal (RPS)** (onda alterna estable a frecuencia angular $\omega$ en radianes por segundo, $\text{rad/s}$). Según [[teoremas-de-thevenin-y-norton]], lo modelamos mediante su **fasor** (número complejo fijo con amplitud y fase) de tensión en circuito abierto $V_g$. Su amplitud de pico vale $|V_g|$ en voltios ($\text{V}$), y llamamos $j = \sqrt{-1}$ a la unidad imaginaria. La impedancia interna del generador es $Z_g = R_g + jX_g$, donde $R_g > 0$ es la resistencia interna y $X_g$ su reactancia. Conectamos una carga **pasiva** (que no aporta energía propia) de impedancia $Z_L = R_L + jX_L$ con $R_L \ge 0$.

### Condición de adaptación conjugada y potencia disponible

La corriente fasorial $I$ que circula por el lazo vale $I = \frac{V_g}{Z_g + Z_L}$, con amplitud de pico $|I|$. Según [[potencia-compleja-y-valor-eficaz]], la **potencia media** $P_{\text{av}}$ (subíndice de *average*) disipada en la carga usa la **parte real** $\operatorname{Re}[Z_L] = R_L$:

$$
P_{\text{av}}(R_L, X_L) = \frac{1}{2}|I|^2 \operatorname{Re}[Z_L] = \frac{1}{2}|V_g|^2 \frac{R_L}{(R_g + R_L)^2 + (X_g + X_L)^2}
$$

Buscamos el par $(R_L, X_L)$ con $R_L \ge 0$ que maximiza $P_{\text{av}}$. En el denominador solo aparece la suma $(X_g + X_L)^2 \ge 0$. Por tanto, para cualquier $R_L$, reducimos al mínimo el denominador anulando la reactancia total mediante $X_L = -X_g$. Con ello desaparecen los intercambios reactivos en el lazo y queda:

$$
P_{\text{av}}(R_L)\big|_{X_L = -X_g} = \frac{1}{2}|V_g|^2 \frac{R_L}{(R_g + R_L)^2}
$$

Derivamos ahora respecto a $R_L$ e igualamos a cero para hallar el extremo:

$$
\frac{dP_{\text{av}}}{dR_L} = \frac{1}{2}|V_g|^2 \frac{(R_g + R_L)^2 - 2R_L(R_g + R_L)}{(R_g + R_L)^4} = \frac{1}{2}|V_g|^2 \frac{R_g - R_L}{(R_g + R_L)^3} = 0 \quad \Longrightarrow \quad R_L = R_g
$$

Como la derivada es positiva si $R_L < R_g$ y negativa si $R_L > R_g$, el punto $R_L = R_g$ es el máximo global único. Uniendo ambas condiciones ($R_L = R_g$ y $X_L = -X_g$), la carga óptima resulta el **complejo conjugado** $Z_g^*$ (misma parte real y parte imaginaria opuesta).

> [!note] Teorema de máxima transferencia de potencia y potencia disponible $P_{\text{dg}}$
> Con fasores de pico ($V_g$) o con valores eficaces ($V_{g,\text{ef}} = |V_g|/\sqrt{2}$, continua equivalente de igual calentamiento medio):
> - **Adaptación conjugada de impedancias:** $Z_L = Z_g^* \iff R_L = R_g \;\text{ y }\; X_L = -X_g$.
> - **Potencia disponible del generador ($P_{\text{dg}}$):** potencia media máxima entregable por el generador real $(V_g, Z_g)$.

$$
P_{\text{dg}} = P_{\text{av}}\big|_{Z_L = Z_g^*} = \frac{1}{8}\frac{|V_g|^2}{R_g} = \frac{V_{g,\text{ef}}^2}{4 R_g}
$$

### Rendimiento energético y variantes restringidas

Definimos el **rendimiento** $\eta$ (letra griega eta) como la fracción entre la potencia útil $P_L$ disipada en la carga y la potencia total entregada. Esta suma reúne $P_L$ y la potencia $P_g$ perdida en calor dentro de $R_g$. Como ambos comparten la corriente $I$, sus potencias son proporcionales a sus resistencias:

$$
\eta = \frac{P_L}{P_g + P_L} = \frac{\frac{1}{2}|I|^2 R_L}{\frac{1}{2}|I|^2 (R_g + R_L)} = \frac{R_L}{R_g + R_L}
$$

En adaptación conjugada ($R_L = R_g$), el rendimiento vale exactamente $\eta = \frac{1}{2} = 50\,\%$: la mitad de la energía calienta la resistencia interna del generador. Si se intercala un **transformador ideal** (pareja de bobinas acopladas sin pérdidas) de [[bobinas-acopladas-y-transformador-ideal]] con espiras $N_1 : N_2$, refleja $(N_1/N_2)^2 R_L$. Eligiendo $N_1/N_2 = \sqrt{R_g / R_L}$ se logra máxima transferencia entre resistencias distintas.

> [!important] Casos particulares frecuentes con restricciones en la carga
> - **Corriente continua (DC, del inglés *Direct Current*, $\omega = 0$):** no hay reactancias ($X_g = X_L = 0$) ni factor $\frac{1}{2}$. El máximo ocurre en $R_L = R_g$ y vale $P_{\max} = \frac{V_g^2}{4 R_g}$.
> - **Carga puramente resistiva ($X_L = 0$ fijo con $X_g \neq 0$):** derivar $\frac{R_L}{(R_g + R_L)^2 + X_g^2}$ respecto a $R_L$ exige igualar el módulo total: $R_L = \sqrt{R_g^2 + X_g^2} = |Z_g|$.
> - **Carga de ángulo $\theta_L = \angle Z_L$ fijo y módulo $|Z_L|$ variable:** al derivar $P_{\text{av}}(|Z_L|)$ respecto al módulo $|Z_L|$, el máximo ocurre siempre al igualar módulos: $|Z_L| = |Z_g|$.

![[assets/maxima-transferencia-de-potencia-y-everitt-adaptacion.svg]]

### Teorema de Everitt

En radiofrecuencia o audio, suele haber varias **redes de adaptación** pasivas conectadas en cascada entre el generador y la carga. Estas redes intermedias se construyen con bobinas ($L$) y condensadores ($C$) ideales sin resistencias. Como vimos en [[potencia-compleja-y-valor-eficaz]], ni $L$ ni $C$ disipan potencia media ($P_{\text{av}} = 0$).

> [!note] Enunciado del Teorema de Everitt
> Conecta un circuito $LC$ sin pérdidas entre un generador real y una carga. Si existe adaptación conjugada en una sección cualquiera, existe también en **todas** las demás secciones.

La demostración procede por **reducción al absurdo** (suponer lo contrario y llegar a una contradicción imposible):
1. Supón que existe adaptación conjugada en la **sección 1** (entre el generador y la primera red $LC$): la impedancia vista hacia la derecha vale $Z_g^*$. Entonces el generador entrega su potencia máxima disponible $P_{\text{dg}}$.
2. Como todas las etapas $LC$ intermedias son ideales sin pérdidas, toda la potencia $P_{\text{dg}}$ atraviesa cada corte y se disipa íntegramente en $Z_L$.
3. Imagina ahora que en otra **sección 2** no hubiera adaptación conjugada ($Z_{\text{der},2} \neq Z_{\text{izq},2}^*$, impedancias vistas hacia derecha e izquierda). Comprime por [[teoremas-de-thevenin-y-norton]] la parte izquierda de esa sección en un generador equivalente. Su potencia disponible superaría la potencia que cruza ahora ese corte.
4. Por tanto, podríamos modificar la parte derecha de la sección 2 para adaptarla conjugadamente y hacer llegar más potencia de la actual a la carga. Sin embargo, el generador original ya entrega su tope absoluto $P_{\text{dg}}$. Esa contradicción obliga a que toda sección esté adaptada conjugadamente.

**Ejemplo resuelto (adaptación conjugada frente a carga resistiva pura):** un generador sinusoidal entrega $V_g = 20\angle 0^\circ\text{ V}$ (pico $20\text{ V}$ y fase $0^\circ$) con $Z_g = 4 + j3\,\Omega$. Comparamos la carga óptima conjugada frente a una resistencia pura óptima.

1. *Potencia disponible con adaptación conjugada:* elegimos $Z_L = Z_g^* = 4 - j3\,\Omega$. La reactancia total se anula ($Z_g + Z_L = 8\,\Omega$), la corriente sube a $I = 20/8 = 2.5\text{ A}$ y la potencia media vale:

$$
P_{\text{dg}} = \frac{1}{8}\frac{|V_g|^2}{R_g} = \frac{1}{8}\cdot\frac{20^2}{4} = \frac{400}{32} = 12.5\text{ W} \qquad (\eta = 50\,\%)
$$

2. *Comparación con carga puramente resistiva ($X_L = 0$):* elegimos $R_L = |Z_g| = \sqrt{4^2 + 3^2} = 5\,\Omega$. La impedancia total vale $Z_{\text{total}} = 9 + j3\,\Omega$ ($|Z_{\text{total}}|^2 = 90\,\Omega^2$), por lo que $P_{\text{av}}$ cae:

$$
P_{\text{av}}\big|_{R_L = 5\,\Omega} = \frac{1}{2}(20)^2 \frac{5}{90} = \frac{1000}{90} \approx 11.11\text{ W} < 12.5\text{ W}
$$

## Trampas, Supuestos y Compromisos

> [!warning] Errores clásicos en máxima transferencia y adaptación
> - **Confundir $Z_L = Z_g$ con $Z_L = Z_g^*$:** si igualas $X_L = +X_g$ en lugar de invertir el signo ($-X_g$), duplicas la reactancia total y reduces la potencia entregada.
> - **Aplicar máxima transferencia en distribución eléctrica:** buscar $R_L = R_g$ en una red de suministro desperdiciaría el $50\,\%$ de la energía dentro de los cables y transformadores. En potencia eléctrica interesa $\eta > 95\,\%$, haciendo $R_L \gg R_g$.
> - **Olvidar el factor $1/2$ entre alterna de pico y continua:** con fasores de pico $P_{\text{dg}} = \frac{|V_g|^2}{8R_g}$. Con valores eficaces o corriente continua aparece el factor $4$ en el denominador ($\frac{V_{\text{ef}}^2}{4R_g}$).
> - **Suponer Everitt con redes intermedias con pérdidas:** si las etapas intermedias incluyen resistencias o bobinas reales con pérdidas, disipan potencia. En ese caso el teorema deja de cumplirse.

La adaptación conjugada vale solo a la frecuencia exacta donde $X_L(\omega) = -X_g(\omega)$. Como las reactancias cambian con $\omega$, una red $LC$ solo adapta bien cerca de su **frecuencia de sintonía** (frecuencia de ajuste). Además, en amplificadores reales de radiofrecuencia o audio, la resistencia interna $R_g$ puede limitar la potencia máxima disipable antes de dañar el transistor por temperatura.

## Perspectivas del Grado y Archivo

- **Introducción al Análisis de Circuitos (IACR):** deduce $Z_L = Z_g^*$ mediante derivación parcial de $P_{\text{av}}(R_L, X_L)$ con fasores de pico. Define la potencia disponible $P_{\text{dg}}$ y demuestra el teorema de Everitt por reducción al absurdo sobre cascadas $LC$.
- **Campos Electromagnéticos y Líneas de Transmisión:** exige igualar una carga a la **impedancia característica $Z_0$** (impedancia propia de un cable largo, $Z_L = Z_0$). Así evita **ondas reflejadas** (energía que rebota hacia el transmisor) en cables largos o guías de onda.
- **Sistemas de Telecomunicación y Radiofrecuencia:** aplica el teorema de Everitt al diseñar **redes de adaptación en L, $\pi$ o T** hechas con $L$ y $C$. Usa la **carta de Smith** (mapa gráfico de impedancias) para llevar antenas de $50\,\Omega$ hacia la impedancia óptima de entrada de un amplificador.

## Conceptos Relacionados

- [[variables-electricas-y-elementos-basicos]] — Define la potencia instantánea y media disipada en resistencias y la propiedad ideal sin pérdidas de bobinas y condensadores.
- [[teoremas-de-thevenin-y-norton]] — Reduce cualquier red lineal con fuentes vista desde la carga a un generador real $(V_g, Z_g)$ sobre el que se calcula $P_{\text{dg}}$.
- [[fasores-impedancia-y-admitancia]] — Introduce las impedancias complejas $Z = R + jX$ y el cambio de signo de reactancias inductiva y capacitiva al conjugar.
- [[bobinas-acopladas-y-transformador-ideal]] — Muestra cómo un transformador ideal escala la resistencia de carga por $(N_1/N_2)^2$ para lograr adaptación sin pérdidas.
- [[potencia-compleja-y-valor-eficaz]] — Proporciona la fórmula de potencia media $P_{\text{av}} = \frac{1}{2}|I|^2\operatorname{Re}[Z_L]$ y la relación entre fasores de pico y eficaces.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Explica el fenómeno de anulación de reactancias ($X_{\text{total}} = 0$) que aparece en la adaptación conjugada y define su ancho de banda.
- [[extremos-teoremas-del-valor-medio-y-lhopital]] — Fundamenta la optimización por anulación de la derivada primera respecto a la resistencia o módulo de carga para hallar la potencia máxima transferida.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Presenta el caso base en corriente continua donde una batería con resistencia interna $r$ entrega su potencia máxima $\varepsilon^2/(4r)$ a una carga $R = r$.
- [[map-circuitos-iacr]] — Sitúa la máxima transferencia de potencia y el teorema de Everitt dentro del bloque final de potencia, acoplamiento y resonancia.

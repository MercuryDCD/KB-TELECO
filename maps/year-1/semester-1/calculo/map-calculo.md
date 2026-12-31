---
subject: "Cálculo"
source: "[[calculo]]"
status: completed
updated: 2026-12-25
---
# Cálculo

Esta asignatura construye las herramientas del análisis real y complejo que describen cómo varían, se aproximan y se acumulan magnitudes continuas en ingeniería. Empieza cerrando los huecos de la recta numérica y extendiendo el plano complejo, y avanza hacia límites, derivación y aproximación polinómica. Culmina conectando las sumas infinitas con la integral definida y el teorema fundamental del cálculo.

```mermaid
flowchart LR
    A["1. Reales, complejos y funciones"] --> B["2. Límites y continuidad"]
    B --> C["3. Derivación y Taylor"]
    C --> D["4. Sucesiones y series"]
    D --> E["5. Series funcionales y potencias"]
    E --> F["6. Integración y TFC"]
```

> [!tip] Cómo usar este mapa
> - **¿Empiezas de cero?** Sigue los bloques en orden; cada etapa formaliza las herramientas que usa la siguiente.
> - **¿Buscas un tema concreto?** Salta directamente al bloque correspondiente.

## 1. Fundamentos Numéricos y Funciones Elementales

Antes de medir variaciones instantáneas o áreas bajo curvas, hace falta una recta numérica sin huecos y un lenguaje preciso para describir dependencias entre magnitudes. Este bloque fija los axiomas de los reales, compara infinitos y extiende los números al plano complejo mediante giros y raíces. Cierra ordenando las funciones reales elementales, sus simetrías y cuándo pueden invertirse.

- [[numeros-reales-supremo-y-cardinalidad]] — Empieza aquí para entender el axioma del supremo, el valor absoluto, la inducción completa, la diagonal de Cantor y los conjuntos abiertos y cerrados.
- [[numeros-complejos-euler-y-raices]] — Continúa con este concepto para operar en el plano complejo con Euler, De Moivre, raíces n-ésimas y matrices de giro.
- [[funciones-reales-y-propiedades-globales]] — Cierra este bloque dominando el dominio, la composición, las inversas, la paridad, la convexidad y el catálogo de funciones elementales.

## 2. Límites y Continuidad en Una Variable

Al acercarnos a puntos problemáticos o al infinito, evaluar una fórmula directamente suele fallar por divisiones entre cero u oscilaciones. Este bloque introduce el lenguaje de cercanía por entornos para precisar cuándo existe una tendencia local. Luego explica cómo operarla y qué ocurre cuando la curva no presenta cortes ni huecos sobre un tramo cerrado.

- [[limites-de-funciones-y-entornos]] — Domina entornos, puntos de acumulación, definición épsilon-delta, límites laterales, indeterminaciones y el teorema del encajonamiento.
- [[continuidad-y-teoremas-sobre-intervalos]] — Conecta la tendencia local con el valor en el punto, clasifica discontinuidades y desbloquea Bolzano, valores intermedios, Weierstrass y función inversa continua.

## 3. Derivación, Extremos y Aproximación de Taylor

Saber que una curva no tiene saltos ni huecos no basta para medir cuán rápido cambia ni dónde alcanza sus picos. Este bloque construye la derivada como pendiente de la recta tangente y desarrolla las reglas algebraicas para calcularla. Luego conecta los valores medios con la optimización y cierra aproximando curvas suaves mediante polinomios con error acotado.

- [[derivabilidad-recta-tangente-y-reglas]] — Formaliza el cociente incremental, la recta tangente, la diferenciabilidad en una variable, la regla de la cadena y la derivada de la función inversa.
- [[extremos-teoremas-del-valor-medio-y-lhopital]] — Enlaza variaciones globales e instantáneas mediante Rolle, Lagrange y Cauchy, clasifica extremos y curvatura, y resuelve indeterminaciones con L'Hôpital.
- [[polinomio-de-taylor-e-infinitesimos]] — Aproxima funciones suaves mediante polinomios de grado arbitrario con restos de Peano y Lagrange, e introduce los infinitésimos equivalentes.

## 4. Sucesiones y Series Numéricas

Al avanzar índice a índice en lugar de forma continua, toca saber si una lista o una suma infinita se estabilizan. Este bloque traduce la completitud de la recta real a sucesiones monótonas, subsucesiones y el criterio de Cauchy. Luego extiende esas ideas a las sumas infinitas, distinguiendo la convergencia absoluta de las cancelaciones delicadas en series alternadas.

- [[sucesiones-numericas-cauchy-y-bolzano-weierstrass]] — Formaliza la convergencia secuencial, la monotonía acotada, Bolzano-Weierstrass, Cauchy, los límites superior e inferior, el criterio de Stolz y la fórmula de Stirling.
- [[series-numericas-y-criterios-de-convergencia]] — Estudia las series mediante sumas parciales, familias exactas, criterios para términos positivos, Leibniz y el teorema de reordenación de Riemann.

## 5. Sucesiones Funcionales y Series de Potencias

Cuando cada término depende de la posición, hace falta controlar la aproximación en todo un intervalo. Este bloque separa la convergencia puntual de la uniforme, que protege la continuidad y permite derivar e integrar término a término. Luego aplica esa garantía a polinomios infinitos para hallar su radio de convergencia. Por último distingue las curvas infinitamente suaves de las analíticas.

- [[convergencia-puntual-y-uniforme-de-funciones]] — Contrasta la convergencia puntual con la uniforme mediante la norma del supremo, el criterio de Cauchy, Weierstrass y los teoremas de paso al límite.
- [[series-de-potencias-y-analiticidad]] — Determina el radio de convergencia con Cauchy-Hadamard, establece derivación e integración término a término, unicidad, series de Taylor y el contraejemplo no analítico.

## 6. Integración de Riemann, Teorema Fundamental e Integrales Impropias

Para cerrar el análisis en una variable, toca medir el total acumulado bajo una curva y conectar ese proceso con la derivación. Este bloque define primero el área con signo mediante particiones y sumas de Darboux y la aplica a longitudes de curvas. Después enlaza derivación e integración con el teorema fundamental del cálculo y sus técnicas de cálculo de primitivas. Finalmente extiende la integral a intervalos infinitos y funciones no acotadas, uniendo integrales y series mediante el criterio integral.

- [[integral-de-riemann-y-aplicaciones]] — Construye la integral definida con particiones, sumas inferior y superior de Darboux, el criterio épsilon de integrabilidad, las clases integrables y la longitud de arco.
- [[teorema-fundamental-y-tecnicas-de-integracion]] — Demuestra los teoremas fundamentales del cálculo, define el logaritmo natural y formula el valor medio integral. También desarrolla cambio de variable, fracciones simples y partes.
- [[integrales-impropias-y-convergencia]] — Extiende la integración a dominios infinitos y asíntotas verticales mediante integrales de primera y segunda especie, criterios de comparación, convergencia absoluta y criterio integral.

---

Con este recorrido de seis bloques, Cálculo enlaza reales y complejos con límites, derivación, series e integración. Ofrece así la base analítica común de Física, Circuitos y Señales y Sistemas.

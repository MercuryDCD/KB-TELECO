---
subject: "Introducción al Análisis de Circuitos"
source: "[[circuitos-iacr]]"
status: completed
updated: 2026-12-20
---
# Introducción al Análisis de Circuitos

Esta asignatura explica cómo modelar, simplificar y resolver redes eléctricas lineales desde las leyes físicas básicas hasta su respuesta en frecuencia. Recorre la transición desde el dominio del tiempo y los transitorios hasta el análisis fasorial, la potencia compleja y la resonancia.

```mermaid
flowchart LR
    A["1. Fundamentos y leyes topológicas"] --> B["2. Reducción y equivalentes de red"]
    B --> C["3. Respuesta transitoria en el tiempo"]
    C --> D["4. Régimen sinusoidal y sistemas matriciales"]
    D --> E["5. Acoplamiento, potencia y resonancia"]
```

> [!tip] Cómo usar este mapa
> - **¿Empiezas de cero?** Sigue los bloques en orden; cada bloque resuelve un límite del anterior.
> - **¿Buscas un tema concreto?** Salta directamente al bloque correspondiente.

## 1. Fundamentos, Topología y Elementos Activos

Antes de calcular corrientes o tensiones en una red compleja, hace falta un lenguaje común para las magnitudes eléctricas y los bloques ideales. Este bloque fija el convenio de signos y establece las leyes de conservación en nudos y lazos. Luego incorpora generadores independientes, dependientes y el amplificador operacional ideal.

- [[variables-electricas-y-elementos-basicos]] — Empieza aquí para entender carga, corriente, tensión, potencia, convenio pasivo y los tres elementos lineales básicos.
- [[leyes-de-kirchhoff-y-topologia-circuital]] — Continúa con este concepto para plantear ecuaciones independientes en nudos y lazos y conocer su límite físico de validez.
- [[fuentes-y-amplificador-operacional-ideal]] — Cierra este primer bloque incorporando generadores reales, fuentes controladas y las reglas de oro del amplificador operacional ideal.

## 2. Reducción Elemental y Equivalentes en Bornes

Plantear ecuaciones completas en una red grande resulta lento cuando muchos componentes se conectan en cadena o comparten dos nodos. Este bloque simplifica bloques pasivos y generadores sin alterar lo que ocurre hacia el exterior. Cierra comprimiendo cualquier circuito fuente lineal en un único equivalente en dos terminales.

- [[agrupacion-y-divisores-de-tension-y-corriente]] — Úsalo para asociar elementos en serie o paralelo, repartir señales con divisores, transformar fuentes reales y mover generadores ideales.
- [[teoremas-de-thevenin-y-norton]] — Aplícalo para sustituir una red lineal arbitraria vista desde dos bornes por un único generador equivalente, incluso con fuentes dependientes.

## 3. Régimen Transitorio en el Dominio del Tiempo

Al añadir bobinas y condensadores, el circuito ya no responde al instante porque estos componentes conservan energía previa. Este bloque fija cómo evaluar el instante de conmutación y el equilibrio final en continua estable. Después deduce la curva exponencial completa de cualquier red de primer orden usando su constante de tiempo.

- [[elementos-con-memoria-y-condiciones-iniciales]] — Empieza aquí para entender por qué la corriente en bobinas y la tensión en condensadores son continuas al conmutar un interruptor.
- [[circuitos-de-primer-orden-rc-y-rl]] — Continúa con este concepto para reducir redes con un único almacén de energía y calcular su evolución exponencial completa.

## 4. Régimen Sinusoidal y Análisis Sistemático

Una vez extinguida la respuesta transitoria bajo excitaciones alternas, resolver ecuaciones diferenciales en cada lazo resulta innecesario. Este bloque sustituye las ondas sinusoidales por números complejos fijos y convierte bobinas y condensadores en impedancias y admitancias algebraicas. Cierra formulando sistemas matriciales mínimos por corrientes de malla y tensiones de nudo aplicables a cualquier red lineal.

- [[fasores-impedancia-y-admitancia]] — Empieza aquí para transformar ondas sinusoidales en fasores, extender las reducciones al régimen permanente sinusoidal y aplicar superposición entre frecuencias.
- [[analisis-por-mallas-y-nudos]] — Continúa con este concepto para construir por inspección las matrices de impedancias y admitancias con fuentes controladas y amplificadores operacionales.

## 5. Acoplamiento Magnético, Potencia y Resonancia

Cuando dos devanados comparten flujo magnético, la corriente de una rama induce tensión en la otra y exige ampliar las ecuaciones fasoriales. Este bloque modela primero la inducción mutua y el transformador ideal, y cuantifica después la potencia compleja y el valor eficaz. Luego maximiza la potencia entregada a la carga mediante adaptación conjugada y etapas sin pérdidas. Cierra el curso unificando el dominio del tiempo y la frecuencia con la resonancia, el factor de calidad y la función de transferencia.

- [[bobinas-acopladas-y-transformador-ideal]] — Estudia la inductancia mutua, la regla del punto, el coeficiente de acoplo y la reflexión de impedancias en el transformador ideal.
- [[potencia-compleja-y-valor-eficaz]] — Separa la potencia activa consumida de la potencia reactiva oscilante, define el valor eficaz (RMS) y formula la superposición de potencias medias.
- [[maxima-transferencia-de-potencia-y-everitt]] — Deduce la condición de adaptación conjugada, calcula la potencia disponible del generador y extiende el acoplo sin pérdidas mediante el teorema de Everitt.
- [[resonancia-y-respuesta-en-frecuencia-rlc]] — Cierra la asignatura conectando amortiguamiento temporal, equilibrio energético en resonancia, factor de calidad y ancho de banda de la función de transferencia.

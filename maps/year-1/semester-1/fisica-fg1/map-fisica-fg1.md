---
subject: "Física General 1"
source: "[[fisica-fg1]]"
status: completed
updated: 2026-12-30
---
# Física General 1

Esta asignatura construye las bases físicas clásicas de la ingeniería de telecomunicación, desde el rigor experimental y la mecánica hasta el electromagnetismo fundamental. Arranca cuantificando incertidumbres de medida y describiendo trayectorias en el espacio antes de explicar sus causas mediante fuerzas, energía y rotaciones. Culmina unificando campos eléctricos, corrientes, campos magnéticos e inducción electromagnética en los dispositivos de circuitos.

```mermaid
flowchart LR
    A["1. Metrología y cinemática"] --> B["2. Dinámica, energía y sólido rígido"]
    B --> C["3. Electrostática, conductores y corriente"]
    C --> D["4. Magnetostática e inducción"]
```

> [!tip] Cómo usar este mapa
> - **¿Empiezas de cero?** Sigue los bloques en orden; cada etapa aporta herramientas físicas usadas en la siguiente.
> - **¿Buscas un tema concreto?** Salta directamente al bloque correspondiente.

## 1. Metrología Experimental y Cinemática de la Partícula

Antes de formular leyes físicas o validar experimentos, conviene expresar cada medida con su margen de error y describir trayectorias en el espacio. Este bloque fija cómo separar errores sistemáticos de fluctuaciones aleatorias, propagar incertidumbres en fórmulas y ajustar rectas por mínimos cuadrados. Después construye la cinemática vectorial para descomponer cualquier aceleración en cambios de rapidez y giros de trayectoria.

- [[teoria-de-errores-y-propagacion-de-incertidumbres]] — Empieza aquí para cuantificar precisión y exactitud, redondear con cifras significativas, propagar incertidumbres y realizar ajustes lineales por mínimos cuadrados.
- [[cinematica-vectorial-y-movimientos-fundamentales]] — Continúa aquí para describir posición, velocidad y aceleración en tres dimensiones, descomponer componentes intrínsecas y resolver el tiro parabólico y el movimiento circular.

## 2. Dinámica de Newton y Teoremas Energéticos

Una vez descritas las trayectorias, el siguiente paso consiste en explicar qué interacciones las modifican y cómo traducirlas en balances de energía. Este bloque introduce las leyes de Newton, el impulso, el catálogo habitual de fuerzas y los marcos acelerados mediante diagramas de cuerpo libre. Después sustituye las ecuaciones vectoriales por el trabajo, la potencia y la conservación de la energía mecánica para analizar sistemas conservativos y disipativos.

- [[leyes-de-newton-y-dinamica-de-la-particula]] — Explica cómo las fuerzas externas determinan la aceleración y el cambio de momento lineal, e incluye rozamiento, elasticidad, péndulos y sistemas no inerciales.
- [[trabajo-energia-y-fuerzas-conservativas]] — Reformula la dinámica mediante trabajo, potencia, energía cinética y energía potencial, y enseña a leer equilibrios y puntos de retorno en curvas de potencial.

## 3. Sistemas de Partículas y Sólido Rígido

Cuando varios cuerpos interactúan o un objeto extenso gira sobre sí mismo, el modelo de partícula puntual deja de bastar. Este bloque extiende las leyes de Newton mediante el centro de masas, la conservación del momento lineal y la clasificación de colisiones elásticas e inelásticas. Después impone distancias internas fijas para construir la dinámica rotacional, el momento de inercia, la conservación del momento angular y la rodadura sin deslizamiento.

- [[sistemas-de-particulas-y-colisiones]] — Cancela las fuerzas internas por parejas, separa traslación global y energía interna, y resuelve choques en una dimensión.
- [[dinamica-del-solido-rigido-y-rotacion]] — Traduce masa y fuerza a inercia rotacional y torque, aplica Steiner y resuelve la rodadura sin deslizamiento.

## 4. Electrostática en el Vacío

Tras dominar la mecánica clásica, la asignatura da el salto a las cargas eléctricas en reposo. Este bloque presenta la interacción de Coulomb y el campo eléctrico para cargas puntuales y continuas. Después sustituye las sumas vectoriales por el potencial escalar y las superficies equipotenciales. Culmina usando flujo cerrado y simetría para hallar campos rápidamente con la ley de Gauss.

- [[carga-ley-de-coulomb-y-campo-electrico]] — Introduce las propiedades de la carga, la ley de Coulomb, la permitividad y las líneas de campo. También calcula el campo en hilo, espira y disco.
- [[potencial-electrico-y-campo-conservativo]] — Explota el carácter conservativo del campo electrostático para definir el potencial eléctrico, el gradiente, el electrón-voltio y las superficies equipotenciales.
- [[ley-de-gauss-y-flujo-electrico]] — Formula el flujo eléctrico y el ángulo sólido para deducir la ley de Gauss integral y diferencial y resolver las seis geometrías simétricas canónicas.

## 5. Conductores, Capacidad y Corriente Eléctrica

Una vez comprendida la electrostática en el vacío, la materia conductora introduce dos escenarios opuestos. En equilibrio electrostático, las cargas libres anulan el campo interior, blindan cavidades y permiten construir condensadores que guardan energía en el campo. Si una fuente no electrostática rompe ese equilibrio, aparece una corriente continua regulada por la ley de Ohm y la disipación térmica.

- [[conductores-en-equilibrio-y-capacidad]] — Deduce el equilibrio electrostático en metales, la jaula de Faraday y el efecto punta. Calcula condensadores clásicos y la densidad de energía electrostática.
- [[corriente-electrica-ley-de-ohm-y-fem]] — Conecta la velocidad de deriva microscópica con la intensidad y la ley de Ohm. Incluye el efecto Joule y la fuerza electromotriz con resistencia interna.

## 6. Magnetostática: Fuerzas y Fuentes de Campo Magnético

Cuando las cargas eléctricas se mueven, además del campo eléctrico generan un campo magnético cuyas líneas siempre se cierran sobre sí mismas. Este bloque primero define el campo magnético por la fuerza transversal que ejerce sobre cargas móviles, corrientes y espiras. Después determina cómo las corrientes estacionarias crean ese campo, ya sea integrando tramo a tramo o explotando la simetría en lazos cerrados.

- [[campo-magnetico-y-fuerza-de-lorentz]] — Define el campo magnético y la fuerza de Lorentz. Resuelve órbitas en campo uniforme, selector, espectrómetro, ciclotrón, botella magnética y el par sobre espiras.
- [[ley-de-biot-savart-y-ley-de-ampere]] — Calcula campos de hilos, espiras y discos girando con Biot-Savart. Deduce la fuerza entre cables paralelos y aplica Ampère a cilindros, solenoides y toroides.

## 7. Inducción Electromagnética, Energía de Campos y Circuitos Transitorios

Cuando un campo magnético varía o un conductor barre sus líneas, la electricidad y el magnetismo se unifican. Este bloque deduce la fuerza electromotriz inducida, el campo eléctrico inducido no conservativo y la autoinducción en bobinas reales. Finalmente conecta la física de los campos con los circuitos transitorios y la inductancia mutua.

- [[ley-de-faraday-lenz-y-autoinduccion]] — Formula el flujo magnético, la ley de Faraday-Lenz, la fuerza electromotriz por movimiento y el campo eléctrico inducido no conservativo. Calcula la autoinducción en solenoides y toroides y la densidad de energía electromagnética.
- [[circuitos-de-primer-orden-rc-y-rl]] — Integra la carga y descarga física de condensadores y el transitorio en bobinas. Incluye el balance energético entre generador, calor Joule y campo almacenado.
- [[bobinas-acopladas-y-transformador-ideal]] — Añade la deducción geométrica de la inductancia mutua y la reciprocidad en solenoides coaxiales. Une así las leyes de Faraday y Ampère con la teoría de circuitos.

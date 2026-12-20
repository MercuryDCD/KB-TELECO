---
subject: "Señales y Sistemas"
source: "[[ssit]]"
status: in-progress
updated: 2026-12-20
---
# Señales y Sistemas

Esta asignatura estudia cómo representar, transformar y analizar señales continuas y discretas junto con los sistemas que las procesan. Recorre el camino desde el dominio del tiempo y la convolución hasta los espectros de Fourier, Laplace, el muestreo y la Transformada Z.

```mermaid
flowchart LR
    A["1. Señales y operaciones temporales"] --> B["2. Sistemas SLI y convolución"]
    B --> C["3. Fourier y Laplace continuos"]
    C --> D["4. Muestreo y discretización"]
    D --> E["5. Fourier discreto y plano Z"]
```

> [!tip] Cómo usar este mapa
> - **¿Empiezas de cero?** Sigue los bloques en orden; cada etapa aporta el lenguaje necesario para la siguiente.
> - **¿Buscas un tema concreto?** Salta directamente al bloque correspondiente.

## 1. Señales Elementales, Operaciones y Métricas

Antes de estudiar cómo responde un equipo eléctrico o acústico, hace falta un vocabulario preciso para describir las ondas y secuencias de entrada. Este bloque distingue tiempo continuo y discreto, ordena las transformaciones temporales y presenta las piezas básicas de cualquier señal. Cierra clasificando las señales según su energía y potencia media para saber qué herramienta espectral admite cada familia.

- [[senales-continuas-discretas-y-transformaciones]] — Empieza aquí para distinguir señales continuas y secuencias, operar amplitudes, invertir o escalar tiempos en orden correcto y aplicar simetrías y operadores básicos.
- [[senales-basicas-impulso-escalon-y-exponenciales]] — Continúa con este concepto para dominar las exponenciales complejas, los impulsos de Dirac y Kronecker, el escalón unidad, la rampa y la derivada de saltos.
- [[energia-potencia-y-parametros-de-senal]] — Cierra este primer bloque midiendo el valor medio, la energía total, la potencia media y el valor eficaz para clasificar señales en tres regímenes.

## 2. Sistemas SLI, Convolución y Ecuaciones

Con el alfabeto de señales definido, pasamos a estudiar cómo se conectan y comportan los sistemas que las procesan. Este bloque clasifica las seis propiedades fundamentales de cualquier operador. Muestra cómo linealidad e invarianza reducen todo el sistema a su respuesta al impulso mediante convolución. Cierra formulando modelos físicos y digitales por ecuaciones diferenciales y en diferencias bajo reposo inicial.

- [[sistemas-interconexion-y-propiedades]] — Comienza aquí para dominar las interconexiones serie, paralelo y realimentada junto con memoria, causalidad, invertibilidad, estabilidad BIBO, invarianza temporal y linealidad.
- [[sistemas-sli-respuesta-al-impulso-y-convolucion]] — Continúa caracterizando todo sistema lineal e invariante por su respuesta al impulso, suma e integral de convolución, soporte temporal y criterios de causalidad y estabilidad.
- [[ecuaciones-diferenciales-y-en-diferencias-sli]] — Cierra el dominio temporal conectando las ecuaciones diferenciales y en diferencias con el reposo inicial y los filtros FIR e IIR.

## 3. Análisis de Fourier en Tiempo Continuo

Para sustituir la convolución por productos sencillos, este bloque descompone las señales en ondas que atraviesan un sistema lineal e invariante conservando su frecuencia. Empieza con la serie de Fourier periódica y salta al dominio continuo mediante la transformada directa, sus propiedades y los impulsos generalizados. Cierra analizando las restricciones físicas reales: la pérdida de resolución por ventanas finitas y el diseño causal de filtros racionales e inversos.

- [[autofunciones-sli-y-series-de-fourier]] — Empieza aquí para ver las autofunciones de sistemas SLI y descomponer señales periódicas con series de Fourier, Parseval y fenómeno de Gibbs.
- [[transformada-de-fourier-continua-y-propiedades]] — Continúa llevando el periodo a infinito para obtener espectros continuos, transformadas generalizadas con deltas, dualidad, modulación y conservación energética.
- [[enventanado-temporal-y-filtros-continuos]] — Cierra el bloque analizando el enventanado temporal y los filtros ideales frente a filtros causales por ecuaciones diferenciales, polos y ceros y filtro inverso.

---

Este mapa irá incorporando la Transformada de Laplace continua, el muestreo y el análisis discreto conforme avancen los lotes de extracción.

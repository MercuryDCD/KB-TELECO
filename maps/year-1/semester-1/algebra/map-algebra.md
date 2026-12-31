---
subject: "Álgebra"
source: "[[algebra]]"
status: completed
updated: 2026-12-21
---
# Álgebra

Esta asignatura construye las herramientas algebraicas y geométricas que sustentan el análisis de circuitos, señales y datos en telecomunicación. Empieza por la lógica y las estructuras discretas y avanza hasta los sistemas lineales y espacios vectoriales. Cierra con los códigos lineales, la ortogonalidad y la diagonalización espectral.

```mermaid
flowchart LR
    A["1. Lógica, conjuntos y funciones"] --> B["2. Boole y estructuras algebraicas"]
    B --> C["3. Matrices, rango y sistemas"]
    C --> D["4. Espacios vectoriales y bases"]
    D --> E["5. Aplicaciones lineales y códigos"]
    E --> F["6. Espacios euclídeos y autovalores"]
```

> [!tip] Cómo usar este mapa
> - **¿Empiezas de cero?** Sigue los bloques en orden; cada etapa formaliza las piezas que usa la siguiente.
> - **¿Buscas un tema concreto?** Salta directamente al bloque correspondiente.

## 1. Lenguaje Lógico, Conjuntos y Funciones

Antes de operar con matrices o vectores, hace falta un lenguaje exacto que impida razonamientos ambiguos y colecciones contradictorias. Este bloque establece las reglas de verdad, los cuantificadores, las estrategias de demostración y los árboles de refutación. Después traduce esas condiciones lógicas a conjuntos, aplicaciones y criterios de invertibilidad.

- [[logica-proposicional-predicados-y-demostracion]] — Empieza aquí para dominar conectivos lógicos, cuantificadores, demostraciones por inducción o absurdo y árboles de refutación.
- [[teoria-de-conjuntos-y-funciones]] — Continúa con este concepto para evitar paradojas en conjuntos, operar colecciones y caracterizar aplicaciones inyectivas, sobreyectivas y biyectivas.

## 2. Álgebra de Boole y Estructuras Algebraicas

Con los conjuntos y la lógica ya fijados, el siguiente paso consiste en abstraer sus reglas operativas en estructuras reutilizables. Aquí se unifica el álgebra booleana de proposiciones, partes de un conjunto y bits mediante axiomas simétricos y dualidad. A continuación se clasifican las leyes de composición interna en grupos, anillos y cuerpos, distinguiendo cuándo existen inversos y divisores de cero en aritmética modular.

- [[algebra-de-boole]] — Abstrae las leyes lógicas, conjuntistas y binarias bajo cuatro axiomas simétricos, el principio de dualidad y las leyes de De Morgan y absorción.
- [[grupos-anillos-y-cuerpos]] — Clasifica las estructuras algebraicas de una y dos operaciones internas hasta llegar a los cuerpos reales, complejos y finitos necesarios para el álgebra lineal.

## 3. Matrices, Rango y Sistemas Lineales

Una vez fijadas las reglas de los cuerpos numéricos, pasamos a resolver sistemas de muchas ecuaciones e incógnitas de forma mecánica. Las matrices agrupan coeficientes en tablas ordenadas, las operaciones elementales desacoplan variables sin perder soluciones y las simetrías estructurales aceleran los cálculos. Finalmente, los determinantes y el rango deciden si un sistema carece de solución, tiene una única respuesta o deja variables libres.

- [[matrices-operaciones-y-eliminacion-gaussiana]] — Empieza aquí para dominar la aritmética matricial, la trasposición, las operaciones elementales por filas, Gauss-Jordan y el cálculo de la inversa por bloques.
- [[matrices-especiales-y-determinantes]] — Clasifica matrices triangulares, simétricas, ortogonales, hermíticas y unitarias, e introduce inversas laterales, determinantes por Laplace, adjunto clásico y regla de Cramer.
- [[rango-y-teorema-de-rouche-frobenius]] — Usa el número de pivotes tras escalonar para definir el rango y clasificar sistemas mediante Rouché-Frobenius. También enlaza el cuerpo binario y los circuitos eléctricos.

## 4. Espacios Vectoriales, Bases y Coordenadas

Tras dominar las matrices y los sistemas homogéneos, abstraemos sus reglas en espacios vectoriales donde coexisten flechas, listas de bits, matrices y polinomios. En este bloque aprendes a aislar subespacios válidos y a combinarlos mediante intersección, suma y suma directa. Después eliminas redundancias con la independencia lineal y mides grados de libertad mediante bases y dimensión. Por último, traduces cualquier vector a coordenadas que cambian de referencia con matrices invertibles.

- [[espacios-y-subespacios-vectoriales]] — Define los axiomas de un espacio vectorial sobre reales, complejos o bits, caracteriza los subespacios mediante cierre lineal y distingue suma de suma directa.
- [[independencia-lineal-bases-y-dimension]] — Traduce la ausencia de redundancias a sistemas homogéneos, demuestra que toda base comparte tamaño fijo (dimensión) y relaciona subespacios con la fórmula de Grassmann.
- [[coordenadas-espacio-fila-y-cambio-de-base]] — Traduce vectores abstractos a tuplas mediante coordenadas, extrae bases por espacio fila y cambia referencias con la matriz de paso.

## 5. Aplicaciones Lineales, Matrices Asociadas y Códigos

Con los espacios vectoriales y las coordenadas dominados, estudiamos reglas que transforman vectores de un espacio a otro conservando sumas y escalados. El núcleo agrupa lo que colapsa a cero y la imagen describe las salidas alcanzables, repartiendo exactamente la dimensión de partida. Al fijar bases, cada aplicación se vuelve una matriz cuya tabla cambia con transformaciones semejantes. Esto permite además construir códigos binarios capaces de detectar y corregir errores.

- [[aplicaciones-lineales-nucleo-e-imagen]] — Define las aplicaciones lineales, caracteriza inyectividad y sobreyectividad mediante núcleo e imagen y demuestra el teorema de las dimensiones.
- [[representacion-matricial-y-cambio-de-base]] — Traduce aplicaciones lineales a matrices por columnas, convierte la composición en producto matricial y deduce la equivalencia y semejanza al cambiar de base.
- [[codigos-lineales-detectores-y-correctores]] — Aplica subespacios binarios, imagen de la matriz generadora y núcleo de paridad para detectar y corregir errores mediante el síndrome y la distancia de Hamming.

## 6. Espacios Euclídeos, Ortogonalidad y Análisis Espectral

Para cerrar la asignatura, dotamos de longitud, distancia y ángulos a los espacios vectoriales mediante el producto interno y la matriz de Gram. Exigir que dos vectores tengan producto nulo permite descomponer espacios en subespacios perpendiculares, hallar la mejor aproximación y enderezar bases mediante Gram-Schmidt. Finalmente, buscamos las direcciones invariantes de cada transformación lineal para diagonalizar matrices. Así desacoplamos ejes independientes, especialmente mediante bases ortonormales en matrices simétricas y hermíticas.

- [[producto-interno-norma-y-cauchy-schwarz]] — Introduce el producto interno real y hermítico, la matriz métrica de Gram, la norma inducida, el ángulo y la desigualdad de Cauchy-Schwarz.
- [[ortogonalidad-proyecciones-y-gram-schmidt]] — Desarrolla la descomposición ortogonal, el teorema de la mejor aproximación, la identidad de Parseval, el proceso de Gram-Schmidt y los cambios de base ortonormales.
- [[autovalores-autovectores-y-diagonalizacion]] — Define autovalores, autovectores y polinomio característico, caracteriza cuándo una matriz es diagonalizable y culmina con el teorema espectral simétrico y hermítico.

---
subject: "<Nombre de la Asignatura>"
source: "[[<slug-asignatura>]]"
status: in-progress   # in-progress | completed
updated: YYYY-MM-DD
---
# <Nombre de la Asignatura>

<!-- Gancho inicial (2–3 frases claras, <= 25 palabras, sin jerga): resume la pregunta central que responde la asignatura y su arco de principio a fin. El visor web usa este párrafo como resumen de la tarjeta de ruta. -->

```mermaid
flowchart LR
    A["1. Bloque inicial<br/>en lenguaje llano"] --> B["2. Bloque intermedio<br/>en lenguaje llano"]
    B --> C["3. Bloque final<br/>en lenguaje llano"]
```
<!-- Mantén el diagrama en 4–6 nodos de alto nivel alineados con los bloques ## de abajo. Prohibido usar <--. -->

> [!tip] Cómo usar este mapa
> - **¿Empiezas de cero?** Sigue los bloques 1 a N en orden; cada bloque resuelve un límite del anterior.
> - **¿Buscas un tema concreto?** Salta directamente al bloque correspondiente.

## 1. <Título conceptual del Bloque 1>
<!-- Un párrafo breve en texto plano (2–4 frases, sin [[wikilinks]] ni $math$ para mantener limpia la tarjeta web): plantea el problema de esta etapa y la idea que lo resuelve. -->

- [[concepto-1]] — Empieza aquí para entender [capacidad en palabras simples] y por qué importa.
- [[concepto-2]] — Continúa con este concepto para [acción concreta] y conectar con la siguiente etapa.

## 2. <Título conceptual del Bloque 2>
<!-- Retoma directamente el cierre del Bloque 1 en lenguaje llano. Mantén los checkpoints como viñetas limpias "- [[slug]] — ...". -->

- [[concepto-3]] — Ve aquí cuando necesites [objetivo o caso práctico].

---

<!-- Síntesis final (sin encabezado ## para no crear un bloque vacío en el visor web): conecta todo el recorrido con la pregunta inicial. -->


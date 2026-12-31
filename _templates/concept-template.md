---
area: ""               # macro-área primaria registrada en kb.config.yaml
subarea: ""            # subdivisión temática en kebab-case dentro de area
secondary_areas: []    # macro-áreas relacionadas opcionales para conceptos puente
sources: []            # slugs de planes en sources/ (p. ej. [senales-y-sistemas])
status: seed           # seed | consolidated
aliases: []            # siglas, sinónimos y equivalentes EN/ES
prerequisites: []      # p. ej. ["[[transformada-de-fourier]]"]
updated: YYYY-MM-DD
---

# Título del Concepto

<!-- Mini-introducción (3–4 frases claras sin encabezado): ubica el concepto en el grado, explica qué problema de [[prerrequisitos]] lo motiva (con recordatorio breve en lenguaje llano), qué hace en palabras cotidianas y qué capacidad o [[nota]] desbloquea. -->

## Intuición e Invariante
<!-- Alta comprensibilidad (writing-standard-core.md + style-es.md): orden FÁCIL PRIMERO -> TÉCNICO DESPUÉS, cero términos/símbolos sin definir y <=1 paréntesis breve por párrafo. Estructura: (1) 1 párrafo fácil y cotidiano para ubicarse desde cero (su primera frase la usa kb-index.md), (2) 1 párrafo introduciendo el mecanismo simple, (3) recordatorio breve de prerrequisitos + ejemplo concreto (y diagrama/SVG si es visual o iterativo), y (4) invariante central en palabras llanas (sin adelantar símbolos). -->

## Formalismo Canónico
<!-- Cadencia de 4 tiempos por mecanismo: (1) puente de motivación, (2) explicación mecánica llana, (3) ecuación limpia ($inline$ sin espacios; $$ en líneas raíz independientes; callouts > [!note], > [!important], > [!tip]) seguida de lista de símbolos debajo (no en paréntesis inline), y (4) frase "En resumen, ..." o micro-ejemplo de 2–3 pasos. Apunta a 1.200–2.000 palabras de prosa en total. -->

## Trampas, Supuestos y Compromisos
<!-- Hipótesis que se rompen en la práctica, límites físicos/computacionales y heurísticas rápidas. Usa > [!warning] para modos de fallo críticos. -->

## Perspectivas del Grado y Archivo
<!-- Enfoque de distintas asignaturas o libros y cambios de notación. Nunca incluyas rutas locales ni líneas Reference:. -->
- **<Asignatura>:** énfasis, contexto y notas de notación alternativa.

## Conceptos Relacionados
<!-- 1–2 frases claras por enlace explicando el puente concreto. Incluye siempre los [[map-...]] donde aparece este concepto y revisa retroenlaces en notas vecinas. -->
- [[prerrequisito-o-extension]] — 1–2 frases explicando qué pieza aporta o qué problema siguiente resuelve.
- [[map-asignatura]] — Papel de este concepto dentro del mapa de la asignatura.


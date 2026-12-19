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
<!-- Autosuficiencia en frío (Cold-Start): cero términos, siglas ni símbolos sin definir antes. Estructura: (1) 1–2 frases limpias (usadas por kb-index.md), (2) breve recordatorio de prerrequisitos si hace falta, (3) ejemplo cotidiano o numérico mínimo ANTES del formalismo, y (4) invariante central en palabras llanas (sin adelantar símbolos de Formalismo Canónico). -->

## Formalismo Canónico
<!-- Cadencia: (1) anticipo operativo en prosa, (2) definiciones/ecuaciones unificadas ($inline$ sin espacios internos; $$ en líneas raíz independientes; callouts > [!note], > [!important], > [!tip]) explicando cada símbolo junto a su notación, (3) 1–2 frases intuitivas solo si la fórmula es densa, (4) pasos clave de derivación y propiedades (estabilidad, complejidad, límites), y (5) un ejemplo resuelto mínimo o código limpio. -->

## Trampas, Supuestos y Compromisos
<!-- Hipótesis que se rompen en la práctica, límites físicos/computacionales y heurísticas rápidas. Usa > [!warning] para modos de fallo críticos. -->

## Perspectivas del Grado y Archivo
<!-- Enfoque de distintas asignaturas o libros y cambios de notación. Nunca incluyas rutas locales ni líneas Reference:. -->
- **<Asignatura>:** énfasis, contexto y notas de notación alternativa.

## Conceptos Relacionados
<!-- 1–2 frases claras por enlace explicando el puente concreto. Incluye siempre los [[map-...]] donde aparece este concepto y revisa retroenlaces en notas vecinas. -->
- [[prerrequisito-o-extension]] — 1–2 frases explicando qué pieza aporta o qué problema siguiente resuelve.
- [[map-asignatura]] — Papel de este concepto dentro del mapa de la asignatura.


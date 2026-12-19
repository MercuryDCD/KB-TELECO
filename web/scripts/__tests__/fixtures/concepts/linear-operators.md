---
area: foundations
subarea: calculus
secondary_areas:
  - systems
sources:
  - calc-1
  - signals-2
status: consolidated
aliases:
  - Linear Maps
  - Operadores lineales
prerequisites:
  - "[[vector-spaces]]"
updated: 2026-01-12
---

# Linear Operators

## Intuition & Invariant

A linear operator transforms inputs while preserving addition and scalar scaling.

## Canonical Formalism

```mermaid
flowchart LR
  A["Input x"] --> B["Operator T"] --> C["Output T(x)"]
```

```python
def apply_scale(x, a):
    return [a * v for v in x]
```

## Related Concepts

- [[vector-spaces]] — Underlying space.
- [[feedback-control]] — Uses linear state operators.
- [[map-calc-1]] — Course map.
- [[map-signals-2]] — Signals course map.

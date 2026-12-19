---
area: systems
subarea: control
sources:
  - signals-2
status: seed
aliases:
  - Closed-Loop Control
  - Control realimentado
prerequisites:
  - "[[linear-operators]]"
updated: 2026-01-15
---

# Feedback Control

## Canonical Formalism

```prolog
stable(System) :- poles_left_half(System).
```

## Intuition & Invariant

Feedback compares Zero-reference error Z-transform output against the setpoint to keep systems stable.

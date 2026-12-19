# KB-TELECO

Base de conocimiento interactiva y autocontenida para **ETSIT-UPM · Ingeniería de Telecomunicación (Sistemas Audiovisuales)**. **Obsidian** sirve como entorno local de consulta y edición, acompañado de un **visor web estático de solo lectura (`web/`)** publicado en GitHub Pages.

## Estructura del repositorio
- `kb.config.yaml` — Fuente única de configuración: identidad, idioma (`es`), taxonomía de áreas/subáreas, rutas de solo lectura (`sources.readonlyRoots`), jerarquía de periodos (`two-level`) y reglas del validador.
- `concepts/` — Notas conceptuales atómicas transversales (`kebab-case.md`, Markdown + LaTeX + Mermaid).
- `maps/` — Rutas guiadas por asignatura (`maps/year-<C>/semester-<S>/<asignatura>/map-<asignatura>.md`), mapas temáticos (`maps/thematic/`), catálogo compacto autogenerado `kb-index.md` y tablero Obsidian Bases (`kb-dashboard.base`).
- `sources/` — Planes de extracción por asignatura (`<asignatura>.md`), historial append-only `log.md` e `inbox/`.
- `_templates/` — Plantillas oficiales de conceptos, mapas y planes de extracción.
- `assets/` — Figuras y diagramas en carpeta plana (`SVG` vectorial preferido; `PNG` ≥300 DPI si es raster).
- `scripts/validate_kb.py` — Validador determinista autocontenido (esquema YAML, wikilinks, assets, lint, sincronización de colores `.obsidian/graph.json` y métricas topológicas `--graph-report`).
- `web/` y `dev-web.cmd` — Visor web estático (Vite + Preact + `d3-force` + KaTeX + Mermaid + MiniSearch + PWA offline).
- `.github/workflows/{ci,deploy}.yml` — Integración continua y despliegue automático a GitHub Pages.

## Uso rápido en local
```powershell
# 1. Validar integridad, lint y sincronizar colores de Obsidian
python scripts/validate_kb.py --lint --sync-obsidian

# 2. Arrancar el visor web local (http://localhost:5173/)
.\dev-web.cmd

# 3. Tests y build de producción
cd web
npm test
npm run build
```

## Flujo de actualización desde `kb-platform`
Este repositorio se mantiene sincronizado con la plantilla compartida `kb-platform` mediante Copier:
```powershell
uvx copier update --defaults --pretend   # vista previa sin escribir
uvx copier update --defaults             # aplicar mejoras del motor (3-way merge)
```


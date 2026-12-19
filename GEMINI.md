# KB-TELECO — Reglas Locales de la Knowledge Base

Base de conocimiento independiente y autocontenida para **ETSIT-UPM · Ingeniería de Telecomunicación (Sistemas Audiovisuales)**. Las reglas editoriales transversales, skills (`/kb-curator`, `/kb-ingest-pdf`, `/kb-figure-extractor`, `/kb-batch`, `/kb-health`, `/kb-sync`) y hooks de seguridad provienen del plugin global `kb-kit` (`kb-platform`).

## 1. Configuración y alcance local
- **Configuración única:** [`kb.config.yaml`](kb.config.yaml) define idioma (`es`), `storagePrefix` (`kb-teleco:`), jerarquía de periodos (`two-level`), secciones obligatorias y taxonomía.
- **Alcance curricular (cohorte 2021–2026):** quedan fuera de la KB únicamente las asignaturas no técnicas o de gestión (`INGLES`, `empresa/FGST`, `ORGE`). Las asignaturas técnicas obligatorias sin apuntes en `TELECOBBDD` (`INEL`, `CELT`, `SDG2`, `CORE`) y los temas incompletos de cualquier materia se completan usando su guía oficial en `sources/inbox/guias-aprendizaje/`.
- **Taxonomía evolutiva:** las áreas y subáreas de `taxonomy.areas` se crean y auditan sobre la marcha al incorporar nuevas asignaturas; tras registrarlas en `kb.config.yaml`, ejecuta `python scripts/validate_kb.py --sync-obsidian`.
- **Idioma del contenido:** toda la prosa en `concepts/`, `maps/`, `sources/` y `README.md` se redacta en **español claro (Cold-Start)**.

## 2. Frontera de solo lectura (fuentes externas / PDFs)
- **Ruta de fuentes externas:** `C:/Users/Dani/Desktop/Carpetas/TELECOBBDD` (registrada en `sources.readonlyRoots` de [`kb.config.yaml`](kb.config.yaml)), estructurada como `year-<C>/semester-<S>/<asignatura>/{01-apuntes-propios,02-slides-profe,03-referencias}/`.
- **Prioridad editorial de fuentes:** usa `01-apuntes-propios` y `02-slides-profe` como columna vertebral de temario, `03-referencias` para ampliar intuición o ejemplos, y `sources/inbox/guias-aprendizaje/` (`temarios-oficiales.md`, `temarios-oficiales.json` y PDFs `GA_09TT_*`) como checklist oficial en Fase A para detectar y rellenar temas faltantes *(nota: en `cmav` y `dsre` existen además dos `.docx` de preguntas de estudio legibles con `uvx docling`)*.
- **Prohibido escribir** fuera de este repositorio. Todo texto extraído por `uvx docling`, `triage.json` y páginas PNG temporales se guardan exclusivamente en `.cache/` (gitignored).

## 3. Estructura y validación
- `concepts/`: notas atómicas en `kebab-case.md` (plano al inicio; agrupar por macro-áreas al superar ~80 notas, nunca por asignaturas).
- `maps/`: `maps/year-<C>/semester-<S>/<asignatura>/map-<asignatura>.md`, mapas transversales en `maps/thematic/`, índice autogenerado `maps/kb-index.md` y tablero `maps/kb-dashboard.base`.
- `sources/`: planes de extracción `<asignatura>.md`, registro cronológico `log.md` e `inbox/`.
- `assets/`: carpeta plana de diagramas SVG/PNG (`assets/<slug>-<fig>.svg|png`).
- **Validación obligatoria tras cada lote o cierre:**
  ```powershell
  python scripts/validate_kb.py --lint
  ```
- **Visor web (`web/`):** `dev-web.cmd` para vista local; `cd web; npm test; npm run build` tras cambios en `web/` o `kb.config.yaml`.
- **Sincronización con `kb-platform`:** usa `/kb-sync` para revisar *drift* o aplicar actualizaciones con `uvx copier update --defaults`. Nunca ejecutes `git commit`, `git tag` ni `git push` sin confirmación explícita.

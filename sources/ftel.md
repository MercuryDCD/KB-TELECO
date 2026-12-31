---
subject: "Fundamentos de los Sistemas Telemáticos"
status: completed
map_note: "[[map-ftel]]"
updated: 2026-12-30
---

# Plan de Extracción — Fundamentos de los Sistemas Telemáticos (FTEL)

## Alcance y Auditoría de Fuentes
- **PDFs convertidos a `.cache/ftel/` (`uvx docling --no-ocr`, 13/13 `docling=ok`, 438 páginas totales):**
  - `01-apuntes-propios`: `FTEL_APUNTES_GLOBAL_CONEXPLICACIÓN.pdf` (15 págs.).
  - `02-slides-profe`:
    - Tema 1: `ftel-t1_1a-transp-Sist_Informatico_y_Entorno_2021v1.pdf` (24 págs.), `ftel-t1_1b-transp-intro_SO_UNIX-2022v1.pdf` (63 págs.), `ftel-t1_2_transp_ JavaScript_node_2022.pdf` (43 págs.).
    - Tema 2: `ftel-t2-transp-info-2.1a.pdf` (13 págs.), `ftel-t2-transp-info-2.1b.pdf` (21 págs.), `ftel-t2-transp-info-2.2a.pdf` (15 págs.), `ftel-t2-transp-info-2.2b.pdf` (18 págs.).
    - Tema 3: `ftel-t3_1a_HTML_CSS_JS_JQ_2020_alumnos_moodle.pdf` (34 págs.), `ftel-t3_1b_HTML_CSS_JS_JQ_2020_alumnos.pdf` (25 págs.), `ftel-t3_2_ARM_transp_JQ_2020.pdf` (35 págs.).
    - Tema 4: `ftel-t4-transp-BD-2021v1.pdf` (41 págs.).
    - Tema 5: `ftel-t5-transp-internet-2020v1.pdf` (91 págs.).
- **Páginas marcadas en `triage-summary.json` e inspeccionadas visualmente (muestreo multimodal a 250 DPI):**
  - Los 13 PDFs son digitales; las páginas marcadas responden sobre todo a diapositivas con diagramas, capturas de terminal o símbolos de fuente no estándar (`garbled_math_or_ocr` / `low_text_possible_scan`): `GLOBAL` (p. 2), `t1_1a` (p. 1), `t1_1b` (10 págs.), `t1_2` (16 págs.), `t2-2.1b` (p. 17), `t2-2.2a` (5 págs.), `t2-2.2b` (14 págs.), `t3_1a` (3 págs.), `t3_1b` (4 págs.), `t3_2` (2 págs.), `t4` (10 págs.) y `t5` (6 págs.).
  - Muestras verificadas: `t2-2.2a` (p010–p013: literales numéricos en JS, IEEE 754 doble precisión de 64 bits, métodos de `Number` y módulo `Math`), `t1_1b` (p032: comandos de directorios UNIX), `t2-2.2b` (p010: índice de ficheros), `t3_2` (p031: tabla completa de sentencias JS), `t4` (p013, p030: SQL/MySQL e índice ER) y `t5` (p026, p034, p070: topología RedIRIS/ESpanix, ecuación de retardo nodal $d_{\text{nodal}}$ y HTTP persistente secuencial frente a *pipelining*).
  - **Atención para Fase B:** `t5` contiene marcadores `<!-- formula-not-decoded -->` en el ejemplo de retardo total y retardo extremo a extremo, y `t2-2.2a` en sumas binarias/IEEE 754; conviene consultar las páginas correspondientes del PDF con `kb-figure-extractor` o PyMuPDF antes de redactar esos lotes.
  - **Figuras candidatas a Mermaid / SVG Dark Mode en Fase B:** arquitecturas de virtualización (hipervisor tipo 1 vs. tipo 2), estructura de nodo-i y directorio UNIX, formato de instrucción ARM de 32 bits, caja visual CSS (`margin`/`border`/`padding`/`content`), diagrama ER `pelicula-director-actor` y su paso a tablas, periferia/acceso/núcleo de Internet, almacenamiento y reenvío con cronograma, curva de retardo en cola frente a $aL/R$, comparación TCP/IP vs. OSI, cronograma HTTP no persistente ($2\text{RTT}+t_{\text{tx}}$) vs. persistente y resolución iterativa DNS.
- **Cotejo con guía oficial (`95000005`, `temarios-oficiales.json`):**
  - Cobertura prácticamente íntegra de los bloques **1** (*Introducción a la computación*), **2** (*Representación de la información*), **3** (*La Web*), **4** (*Bases de datos*) y **5** (*Internet*).
  - **Hueco menor detectado:** el epígrafe **3.1** incluye **XML** además de HTML y CSS, pero en las diapositivas de `t3_1a` solo se desarrollan HTML y CSS (XML aparece citado en la tabla comparativa de `t3_2`). Se incorpora una explicación concisa de XML como lenguaje de marcado extensible/datos en el Lote 5.
  - **Contenido adicional en `TELECOBBDD`:** `t3_2_ARM_transp_JQ_2020.pdf` añade arquitectura von Neumann, procesador ARM de 32 bits, ensamblador, codificación binaria y compiladores frente a intérpretes; se integra como nota propia en el Lote 2.
- **Nuevas macro-áreas y subáreas registradas en `kb.config.yaml` (sincronizadas con `.obsidian/graph.json`):**
  - `area`: `computacion-y-software` (`label`: `"Computación y Software"`, `color`: `"#ec4899"`, `order`: `5`)
    - `subareas`:
      - `sistemas-operativos-y-arquitectura`
      - `representacion-de-la-informacion`
      - `programacion-y-web`
      - `bases-de-datos`
  - `area`: `redes-y-telematica` (`label`: `"Redes y Telemática"`, `color`: `"#84cc16"`, `order`: `6`)
    - `subareas`:
      - `arquitectura-internet-y-prestaciones`
      - `protocolos-y-aplicaciones-de-red`
  - *(Tras aprobarlas y registrarlas en `kb.config.yaml`, ejecutar `python scripts/validate_kb.py --sync-obsidian`.)*
- **Cruce con `maps/kb-index.md`:** no hay notas previas en computación ni redes (las 75 notas actuales pertenecen a `circuitos-y-electronica`, `matematicas`, `senales-y-sistemas` y `fisica`). Las 20 entradas de la cola son **CREATE** y enlazarán con `[[teorema-de-muestreo-nyquist-y-aliasing]]`, `[[algebra-de-boole]]` y `[[logica-proposicional-predicados-y-demostracion]]` donde proceda.
- **Excluido a propósito:** ejercicios de test repetitivos sin teoría nueva, instrucciones administrativas de Moodle/VirtualBox, referencias a años concretos de laboratorio y detalles de configuración de clientes de correo antiguos.

## Cola de Extracción (Lotes de 2–3 notas)

### Lote 1 — Sistemas Informáticos, Entornos y UNIX
- [x] `concepts/sistemas-informaticos-so-y-entornos.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t1_1a-transp-Sist_Informatico_y_Entorno_2021v1.md`, `FTEL_APUNTES_GLOBAL_CONEXPLICACIÓN.md` (hardware frente a software, CPU/buses/RAM volátil frente a memoria secundaria, programa frente a proceso, multitarea/multiprogramación, núcleo/shell/GUI, entornos tradicional, móvil, virtualización con hipervisor y nube pública/privada/híbrida)
- [x] `concepts/sistema-operativo-unix-ficheros-y-permisos.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t1_1b-transp-intro_SO_UNIX-2022v1.md`, `ftel-t2-transp-info-2.2b.md` (filosofía UNIX multiusuario/multitarea, usuarios y `/etc/passwd`, ficheros regulares frente a especiales, árbol de directorios y rutas absolutas/relativas, nodos-i y metadatos frente a FAT/NTFS, permisos `rwx` en `user/group/others` y `chmod`, identificación por extensión, cabecera/número mágico y MIME)
- [x] `concepts/shell-unix-redireccion-y-pipelines.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t1_1b-transp-intro_SO_UNIX-2022v1.md`, `FTEL_APUNTES_GLOBAL_CONEXPLICACIÓN.md` (sintaxis de comandos, variables de entorno, canales `stdin`/`stdout`/`stderr`, código de retorno, metacaracteres `*`/`?`/`[...]`, redirecciones `>`, `>>`, `<`, `<<`, `>&2`, secuencia `;`, encadenamiento `|` y utilidades básicas `ls`, `cat`, `wc`, `grep`, `file`)

### Lote 2 — Arquitectura de Procesadores y JavaScript Básico
- [x] `concepts/arquitectura-von-neumann-arm-y-traductores.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t3_2_ARM_transp_JQ_2020.md` (máquina de von Neumann, UCP/MP/bus/periféricos, arquitectura ARM de 32 bits, registros R0–R15/CP/RI/UAL/UC/CPSR, lenguaje máquina frente a ensamblador y directivas, formato binario de instrucciones, procesadores software: compiladores frente a intérpretes, fases léxico/sintáctico/ejecutor y precedencia)
- [x] `concepts/javascript-tipos-variables-y-control.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t1_2_transp_ JavaScript_node_2022.md`, `ftel-t2-transp-info-2.1b.md`, `ftel-t2-transp-info-2.2a.md` (Node.js en modo interactivo y script, tipos `number`/`string`/`boolean`/`undefined`, sobrecarga y coerción del operador `+`, plantillas de string, métodos de `String`/`Number`/`Math`, estado y variables `let`, funciones/parámetros/`return`, comparaciones estrictas `===`, `if/else` y bucles `while`)

### Lote 3 — Representación Binaria de Números y Texto
- [x] `concepts/bases-de-numeracion-y-endianness.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t2-transp-info-2.1a.md` (bit/byte/octeto, caudal frente a volumen, prefijos SI frente a binarios `KiB`/`MiB`, sistemas posicionales dec/bin/oct/hex y parte fraccionaria, conversiones entre bases, convenio *little-endian* frente a *big-endian* y *network byte order* `htonl()`)
- [x] `concepts/representacion-de-enteros-y-coma-flotante.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t2-transp-info-2.2a.md`, `ftel-t2-transp-info-2.2a-p011.png` (precisión arbitraria frente a limitada, enteros sin signo, signo-magnitud, complemento a 1 y a 2, suma/resta modular y flags `Z/N/C/V`, operaciones lógicas y desplazamientos, norma IEEE 754 simple/doble y valores especiales `NaN`/`Infinity` en JS; enlace con `[[algebra-de-boole]]`)
- [x] `concepts/codificacion-de-caracteres-ascii-y-unicode.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t2-transp-info-2.1b.md`, `ftel-t2-transp-info-2.2b.md` (ASCII de 7 bits, extensiones de 8 bits ISO 8859-1/-15 y Windows-1252, Unicode y planos BMP/SMP/SIP, codificaciones UTF-8, UCS-2/UTF-16 y UTF-32, desacuerdos de codificación en correo y web, finales de línea CR/LF frente a LF y escapes `\xXX`/`\uXXXX` en JS)

### Lote 4 — Digitalización Multimedia, Compresión y Contenedores
- [x] `concepts/digitalizacion-de-audio-e-imagenes.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t2-transp-info-2.2b.md` (muestreo y cuantización de sonido, telefonía 8 kHz frente a CD 44,1 kHz, tamaño y tasa sin comprimir, imágenes matriciales/resolución/profundidad RGB frente a gráficos vectoriales escalables, metadatos EXIF; puente con `[[teorema-de-muestreo-nyquist-y-aliasing]]`)
- [x] `concepts/compresion-codecs-y-contenedores-multimedia.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t2-transp-info-2.2b.md` (eliminación de redundancia estadística y perceptual, factor `k:1` y porcentaje `C`, sin pérdidas LZW/deflate/FLAC frente a con pérdidas psicoacústico MP3, submuestreo cromático y DCT JPEG/MPEG, compromiso calidad-tamaño, GIF/PNG/JPEG/TIFF, códecs frente a formatos contenedor)

### Lote 5 — Plataforma Web: Marcado, DOM y Arquitectura MVC
- [x] `concepts/html-css-xml-y-dom.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t3_1a_HTML_CSS_JS_JQ_2020_alumnos_moodle.md`, `ftel-t3_2_ARM_transp_JQ_2020.md` y epígrafe oficial 3.1 de `95000005` (lenguajes de marcado HTML5 y XML frente a estilos CSS, separación estructura-presentación, caja visual `margin`/`border`/`padding`/`content`, selectores por etiqueta/clase/id, modelo DOM `getElementById`/`innerHTML`/`outerHTML`/`value` y eventos `onclick`/`onkeypress`/`onload`)
- [x] `concepts/patron-mvc-y-primitivas-crud.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t3_1b_HTML_CSS_JS_JQ_2020_alumnos.md` (literales de objeto y arrays de objetos en JS, separación Modelo-Vista-Controlador en cliente, ciclo evento → controlador → modelo → vista, manipulación de listas con `push`/`splice` y las 7 primitivas CRUD web: *Index, Show, New, Create, Edit, Update, Delete*)

### Lote 6 — Bases de Datos Relacionales, Modelo ER y SQL
- [x] `concepts/modelo-relacional-y-claves.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t4-transp-BD-2021v1.md` (sistemas de información frente a ficheros planos y hojas de cálculo, SGBD/DBMS, modelo relacional de Codd: relación, esquema, instancia, tupla, atributo, dominio, grado y cardinalidad de tabla; claves candidata, primaria, alternativa y ajena; unicidad, atomicidad, `NULL` y `DEFAULT`; enlace con `[[logica-proposicional-predicados-y-demostracion]]`)
- [x] `concepts/modelo-entidad-relacion-y-transformacion.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t4-transp-BD-2021v1.md` (modelado conceptual ER: entidades, atributos, claves y relaciones n-arias; cardinalidades `1:1`, `1:N` y `N:M` frente a cardinalidad de tabla; fases A/B/C y reglas de transformación de diagramas ER a esquemas relacionales con claves ajenas y tablas puente)
- [x] `concepts/lenguaje-sql-definicion-y-consultas.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t4-transp-BD-2021v1.md`, `FTEL_APUNTES_GLOBAL_CONEXPLICACIÓN.md` (tipos SQL `INT`/`REAL`/`CHAR`/`VARCHAR`/`DATE`/`TIME`/`DATETIME`, `CHARSET`/`COLLATION`; DDL: `CREATE`/`DROP`/`DESCRIBE`; DML: `INSERT`/`REPLACE`/`UPDATE`/`DELETE`; consultas `SELECT ... FROM ... WHERE ... ORDER BY`, agregaciones `SUM`/`COUNT`/`MAX`/`MIN`/`AVG` y cruce multitabla por claves)

### Lote 7 — Internet: Estructura, Conmutación de Paquetes y Prestaciones
- [x] `concepts/arquitectura-de-internet-y-conmutacion-de-paquetes.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t5-transp-internet-2020v1.md` (sistemas finales, paquetes y MTU típica de 1500 octetos, routers y encaminamiento frente a reenvío, periferia/acceso/núcleo, redes de acceso ADSL/FTTH/4G-5G/Ethernet/Wi-Fi, jerarquía de ISPs niveles 1-2-3, RedIRIS y conmutación de almacenamiento y reenvío)
- [x] `concepts/retardos-perdida-y-caudal-en-redes.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t5-transp-internet-2020v1.md`, `ftel-t5-transp-internet-2020v1-p034.png` (descomposición del retardo nodal $d_{\text{proc}}$, $d_{\text{cola}}$, $d_{\text{trans}} = L/R$ y $d_{\text{prop}} = \text{long}/v$, intensidad de tráfico $aL/R$, congestión y pérdida de paquetes, retardo extremo a extremo, `traceroute`/RTT y caudal eficaz limitado por cuello de botella)

### Lote 8 — Protocolos de Red, Aplicaciones, HTTP y DNS
- [x] `concepts/arquitectura-de-protocolos-y-capas.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t5-transp-internet-2020v1.md` (protocolos y estándares RFC/IETF, diseño modular por capas, pila TCP/IP de 5 capas frente al modelo OSI de 7 capas, encapsulación y captura/análisis de paquetes con Wireshark)
- [x] `concepts/aplicaciones-de-red-sockets-tcp-y-udp.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t5-transp-internet-2020v1.md` (arquitecturas cliente/servidor, P2P e híbrida; procesos y sockets como frontera aplicación-SO, identificación por dirección IPv4 y puerto de 16 bits; requisitos de fiabilidad/caudal/retardo y servicios de TCP frente a UDP)
- [x] `concepts/protocolo-http-y-sistema-dns.md` — **CREATE** | Fuentes: `.cache/ftel/ftel-t5-transp-internet-2020v1.md`, `ftel-t5-transp-internet-2020v1-p070.png` (HTTP petición/respuesta sobre TCP/80, conexiones no persistentes $2\text{RTT}+t_{\text{tx}}$ frente a persistentes secuencial y *pipelining*, métodos `GET`/`HEAD`/`POST`, códigos de estado, `GET` condicional `304`, *cookies*; y DNS sobre UDP/53: registros `A`/`CNAME`/`NS`/`MX`, TTL, caché y resolución jerárquica raíz → TLD → autoritativo)

## Checklist de Cierre de Archivo
- [x] Crear/actualizar `maps/year-1/semester-1/ftel/map-ftel.md` organizado por bloques conceptuales (nunca `Lote N` ni `Tema/Clase N`)
- [x] Eliminar `source_root` y cualquier ruta absoluta de este plan al cerrar la asignatura
- [x] Cambiar `status` a `completed` y actualizar `updated`

---
subject: "Introducción a la Ingeniería de Telecomunicación"
status: completed
map_note: "[[map-init]]"
updated: 2026-12-30
---

# Plan de Extracción — Introducción a la Ingeniería de Telecomunicación (INIT)

## Alcance y Auditoría de Fuentes
- **PDFs convertidos a `.cache/init/` (`uvx docling --no-ocr`, 2/2 `docling=ok`, 26 páginas totales):**
  - `01-apuntes-propios`:
    - `Apuntes INIT TEMAS 1-4.pdf` (16 págs., 16 974 caracteres Markdown).
    - `Apuntes INIT TEMAS 5-7.pdf` (10 págs., 12 553 caracteres Markdown).
  - No existen ficheros en `02-slides-profe` ni en `03-referencias` para esta asignatura.
- **Triage por página (`triage-summary.json`) e inspección visual directa:**
  - `flagged_pages = []` en ambos documentos (texto digital limpio, sin páginas escaneadas ni glifos rotos).
  - Todas las páginas (`1..16` y `1..10`) aparecen en `figure_pages` porque los apuntes integran esquemas, tablas e infografías incrustadas como imágenes (`<!-- image: Image -->` en Markdown).
  - **Páginas clave inspeccionadas visualmente** (`Apuntes INIT TEMAS 1-4`: págs. 5–6, 11–16; `Apuntes INIT TEMAS 5-7`: págs. 2–5, 7–10):
    - `TEMAS 1-4`: p. 5 (topologías PtP/PtM/MtM), p. 6 (tabla SI vs. prefijos binarios, 4 niveles de apps TIC, curva de Gompertz y *take-up*), p. 11 (regeneración TTL, formatos de pantalla HD/4K y ppi), p. 12–13 (modelo $Y(f)=X(f)H(f)$, condición de ancho de banda y cadena de modulación), p. 14 (AM, FM, ASK, FSK, PSK), p. 15 (FDM, trama TDM con ecuaciones y CDM con códigos ortogonales) y p. 16 (encaminamiento vs. conmutación, circuitos vs. paquetes y QoS/RSVP).
    - `TEMAS 5-7`: p. 2–3 (par de cobre, trenzado, coaxial, fibra óptica con reflexión interna total y tabla comparativa, $\lambda=c/f$ y bandas del espectro radioeléctrico), p. 4 (bandas óptimas 100 MHz–3 GHz, dipolo, Yagi y antenas fractales), p. 5 (tabla de bandas satelitales C/Ku/Ka), p. 7 (arquitectura GSM, clasificación por velocidad y tecnologías de acceso), p. 8–9 (RTC, tabla 1G–5G con velocidades y modulaciones, *roaming*/HLR, *handover* y tabla Wi-Fi IEEE 802.11), p. 10 (espectro ADSL, *splitter*/DSLAM, FTTx/GPON y 5G).
  - **Erratas detectadas en los apuntes originales (corregir al redactar en Fase B):**
    - `TEMAS 1-4` p. 11: CD-A figura `2*707 Mbps = 1,411 Mbps` (son $2 \times 705{,}6\text{ kbps} = 1{,}4112\text{ Mbps}$ y $22{,}05\text{ kHz}$ es $f_m/2$, no el ancho de banda útil de audio $\approx 20\text{ kHz}$).
    - `TEMAS 1-4` p. 13: frecuencia auditiva indicada como «0 a 22 MHz» (son **kHz**).
    - `TEMAS 1-4` p. 14: figura de PSK rotula fases `0°` y `-90°` (el BPSK estándar usa `0°` y `180°`; aclarar la convención al redactar).
    - `TEMAS 5-7` p. 2: «fibra de video» (errata por *fibra de vidrio*) y «tubo de refracción infinita» (en realidad *reflexión interna total* con $n_1 > n_2$). También «IES» (interferencia entre símbolos, habitualmente ISI).
    - `TEMAS 5-7` p. 8–9: la tabla resumen atribuye multiplexación `CDM` a 4G (LTE) y 5G, mientras que la propia tabla detallada de p. 9 indica correctamente **OFDMA** para 4G LTE (y 5G NR emplea OFDMA/CP-OFDM).
    - `TEMAS 5-7` p. 10: mezcla especificaciones de 5G (`+1 Gbps`, `< 5 ms`, *edge computing*, `3400–3800 MHz`) dentro de la viñeta de FTTH GPON.
  - **Figuras candidatas a Mermaid / SVG Dark Mode en Fase B:** topologías PtP/PtM/MtM, curva de Gompertz, traslación espectral por modulación (AM/FM y ASK/FSK/PSK), trama TDM y diagrama FDM/TDM/CDM, reflexión interna total en fibra monomodo/multimodo, bandas del espectro radioeléctrico, reparto espectral ADSL (`voz` / `subida` / `bajada`) y jerarquía FTTx (`FTTN`/`FTTC`/`FTTB`/`FTTH`).
- **Cotejo con guía oficial (`95000004`, `temarios-oficiales.json`):**
  - Cobertura amplia de los Temas **1–7** entre apuntes y esquemas incrustados.
  - **Huecos oficiales a completar en Fase B desde la guía `95000004` y conocimiento estándar:**
    - `1.3` (emprendimiento: metodologías de *startups* y presentaciones *pitch*) y `1.5` (Objetivos de Desarrollo Sostenible de la ONU y *Green TIC*).
    - `6.4` (redes de difusión de radio y televisión: difusión tradicional terrestre TDT, IPTV y *streaming* por Internet).
    - `7.4` (redes híbridas fibra-coaxial HFC/DOCSIS, apenas nombradas en la tabla de p. 7).
    - `8` completo (innovaciones disruptivas: *Big Data* e IA, drones y Bitcoin/*blockchain*).
- **Taxonomía registrada en `kb.config.yaml` (y sincronizada con `--sync-obsidian`):**
  - Nueva macro-área **`comunicaciones-y-transmision`** (`label`: `"Comunicaciones y Transmisión"`, `color`: `"#06b6d4"`, `order`: `7`), reutilizable en `TECM`, `TINF`, `STRA`, `RDPR`, `COPT` y `TV`:
    - `modulacion-multiplexacion-y-canales`
    - `medios-de-transmision-y-radio`
  - Nuevas subáreas dentro de la macro-área existente **`redes-y-telematica`**:
    - `redes-de-acceso-y-telecomunicacion`
    - `ecosistema-y-tendencias-tic`
- **Cruce con `maps/kb-index.md` (*merge-before-create*, 95 conceptos existentes):**
  - 4 solapamientos claros marcados como **MERGE**: `[[bases-de-numeracion-y-endianness]]`, `[[digitalizacion-de-audio-e-imagenes]]`, `[[compresion-codecs-y-contenedores-multimedia]]` y `[[arquitectura-de-internet-y-conmutacion-de-paquetes]]`.
  - 13 conceptos nuevos marcados como **CREATE** (enlazando además con `[[transformada-de-fourier-continua-y-propiedades]]`, `[[teorema-de-muestreo-nyquist-y-aliasing]]`, `[[ley-de-faraday-lenz-y-autoinduccion]]` y `[[retardos-perdida-y-caudal-en-redes]]` donde corresponda).
- **Excluido a propósito:** recordatorios de estudio de diapositivas (*"Mirar diapositivas sobre..."*), referencias internas a anexos ausentes y detalles administrativos de Moodle.

## Cola de Extracción (Lotes de 2–3 notas)

### Lote 1 — Ecosistema TIC, Leyes Empíricas y Velocidad de Símbolos
- [x] `concepts/ecosistema-tic-innovacion-y-etica.md` — **CREATE** (`redes-y-telematica` / `ecosistema-y-tendencias-tic`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 1-4.md` (Temas 1–2) y guía oficial `95000004` (`1.1–1.5`, `2.1–2.3`, `2.5–2.6`: ciencia, tecnología, ingeniería, técnica, proyecto vs. operación, 4 tipos de innovación, emprendimiento/startups, código ético IEEE, ODS/Green TIC, componentes TIC, 4 niveles de apps digitales y cadena de valor/ecosistema)
- [x] `concepts/leyes-empiricas-adopcion-y-tecnologias-disruptivas-tic.md` — **CREATE** (`redes-y-telematica` / `ecosistema-y-tendencias-tic`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 1-4.md` (p. 6), `Apuntes INIT TEMAS 5-7.md` (inicio Temas 6+7) y guía oficial `95000004` (`2.4`, `8.1–8.3`: ley de Moore, ley de Metcalfe, curvas en S, curva de Gompertz, ratio de adopción/*take-up*, evolución *Anytime/Anywhere/Anything/Everybody* y panorama conceptual de *Big Data*/IA, drones y *blockchain*)
- [x] `concepts/bases-de-numeracion-y-endianness.md` — **MERGE** (añadir perspectiva de `init`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 1-4.md` (Tema 2, págs. 5–6: símbolos $M = 2^n$, $n = \log_2 M$, periodos y velocidades de símbolo frente a bit $V_s = 1/T_s$, $T_s = nT_b$, $V_t = nV_s$, comunicación síncrona/asíncrona y topologías PtP, PtM y MtM)

### Lote 2 — Digitalización, Compresión y Canales de Comunicación
- [x] `concepts/digitalizacion-de-audio-e-imagenes.md` — **MERGE** (añadir perspectiva de `init`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 1-4.md` (Tema 3, págs. 9–11: ventajas de la digitalización —regeneración por umbral TTL, multiplexado, cifrado y flexibilidad software—, estándares CVT/CD-A corregidos, resoluciones SD/HD/Full HD/4K y geometría de pantalla/ppi)
- [x] `concepts/compresion-codecs-y-contenedores-multimedia.md` — **MERGE** (añadir perspectiva de `init`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 1-4.md` (Tema 3, p. 11: ratios típicos JPEG ~10:1, MP3 ~11:1 y MPEG-2 ~33:1 e impacto en ancho de banda de transmisión)
- [x] `concepts/canal-de-comunicaciones-espectro-y-ancho-de-banda.md` — **CREATE** (`comunicaciones-y-transmision` / `modulacion-multiplexacion-y-canales`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 1-4.md` (Temas 3–4, págs. 7–8 y 12) y `Apuntes INIT TEMAS 5-7.md` (p. 1) + guía `95000004` (`3.1–3.6`: fuentes de información, dominio temporal vs. frecuencial como suma de tonos, $Y(f)=X(f)H(f)$, condición $BW_{\text{canal}}$ vs. $BW_{\text{señal}}$, atenuación en dB/km dependiente de $f$, distorsión, ruido y capacidad vs. eficiencia espectral; enlace con `[[transformada-de-fourier-continua-y-propiedades]]`)

### Lote 3 — Modulación, Multiplexación y Conmutación
- [x] `concepts/modulacion-analogica-y-digital-basica.md` — **CREATE** (`comunicaciones-y-transmision` / `modulacion-multiplexacion-y-canales`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 1-4.md` (Tema 4, págs. 13–14: necesidad de traslación espectral, portadora $p(t)=A\operatorname{sen}(2\pi f_p t + \varphi)$, modulador/demodulador/módem, AM/FM/PM, ASK/FSK/PSK con BPSK `0°`/`180°` corregido, espectro centrado en $f_p$ y ancho de banda modulado $BW_m$)
- [x] `concepts/multiplexacion-fdm-tdm-y-cdm.md` — **CREATE** (`comunicaciones-y-transmision` / `modulacion-multiplexacion-y-canales`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 1-4.md` (Tema 4, p. 15: FDM, TDM con trama y relaciones $T_{\text{trama}}$, $T_{\text{canal}}$, $V_{\text{línea}} = NV_{\text{canal}}$, $T_{\text{bit}}$, y CDM con códigos ortogonales)
- [x] `concepts/arquitectura-de-internet-y-conmutacion-de-paquetes.md` — **MERGE** (añadir perspectiva de `init`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 1-4.md` (Tema 4, p. 16: contraste con conmutación de circuitos, encaminamiento frente a conmutación, entrega garantizada frente a *best-effort*, tráfico en ráfagas frente a tiempo real y papel de QoS/RSVP)

### Lote 4 — Medios de Transmisión Guiados y Radio
- [x] `concepts/medios-de-transmision-guiados-y-fibra-optica.md` — **CREATE** (`comunicaciones-y-transmision` / `medios-de-transmision-y-radio`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 5-7.md` (Tema 5, págs. 1–3: costes de canalización/cableado/operación, par de cobre, par trenzado/diafonía/RJ45, coaxial, fibra óptica —reflexión interna total $n_1>n_2$, dispersión/ISI, multimodo de índice abrupto/gradual frente a monomodo— y comparativa de atenuación, capacidad, ventajas e inconvenientes)
- [x] `concepts/espectro-radioelectrico-y-propagacion.md` — **CREATE** (`comunicaciones-y-transmision` / `medios-de-transmision-y-radio`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 5-7.md` (Tema 5, págs. 3–4: $\lambda=c/f$, bandas ELF–EHF/IR/visible, propagación ionosférica, onda de superficie/troposférica, onda directa e interiores, y compromiso entre ganancia directiva, potencia y atenuación que privilegia `100 MHz–3 GHz`)
- [x] `concepts/antenas-radioenlaces-y-comunicaciones-satelitales.md` — **CREATE** (`comunicaciones-y-transmision` / `medios-de-transmision-y-radio`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 5-7.md` (Tema 5, págs. 4–5: diagrama de radiación, ganancia directiva en dBi, dipolo/Yagi/fractales, radioenlaces con visión directa y satélites GEO —latencia, cobertura y tabla de bandas C, Ku y Ka con interferencias y lluvia—)

### Lote 5 — Redes de Telecomunicación, Telefonía y Radiodifusión
- [x] `concepts/arquitectura-de-redes-de-telecomunicacion-y-rtc.md` — **CREATE** (`redes-y-telematica` / `redes-de-acceso-y-telecomunicacion`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 5-7.md` (Temas 6+7, págs. 6–9: red de acceso/bucle de abonado, conmutación, central local, núcleo/troncal, señalización, hora cargada HC, clasificación por velocidad de banda estrecha a gigabit, convergencia IP, RTC fija con circuitos alquilados/fibra oscura y VoIP)
- [x] `concepts/redes-celulares-y-evolucion-movil.md` — **CREATE** (`redes-y-telematica` / `redes-de-acceso-y-telecomunicacion`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 5-7.md` (Temas 6+7, págs. 7–10: células, reutilización de frecuencias, arquitectura GSM/3G BTS-BSC-MSC-HLR/VLR, *roaming*, *handover* y evolución 1G–5G con corrección de OFDMA en LTE/5G NR, *edge computing* y baja latencia)
- [x] `concepts/difusion-de-radio-television-iptv-y-streaming.md` — **CREATE** (`redes-y-telematica` / `redes-de-acceso-y-telecomunicacion`) | Fuentes: guía oficial `95000004` (`6.4`: difusión tradicional de radio y TV terrestre/satélite TDT unidireccional, IPTV gestionada con *multicast* y QoS frente a *streaming* OTT/*unicast* sobre Internet)

### Lote 6 — Redes Multiservicio de Acceso de Banda Ancha (NGA)
- [x] `concepts/redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx.md` — **CREATE** (`redes-y-telematica` / `redes-de-acceso-y-telecomunicacion`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 5-7.md` (Temas 6+7, págs. 7 y 10) y guía oficial `95000004` (`7.1–7.4`, `7.7`: *multiple play*, redes NGA `> 30 Mbps`, ADSL/VDSL con espectro, *splitter* y DSLAM, HFC/DOCSIS y FTTx `FTTN`/`FTTC`/`FTTB`/`FTTH` con GPON TDM 1:32)
- [x] `concepts/redes-inalambricas-wifi-ieee-802-11.md` — **CREATE** (`redes-y-telematica` / `redes-de-acceso-y-telecomunicacion`) | Fuentes: `.cache/init/Apuntes INIT TEMAS 5-7.md` (Temas 6+7, p. 9: WLAN IEEE 802.11, bandas ISM `2,4 GHz` y `5 GHz`, canales de 22 MHz, compromiso penetración/velocidad, seguridad WEP/EAP/WPA/WPA2 y evolución `802.11b/a/g/n/ac/ax` Wi-Fi 4/5/6 con precisión sobre OFDM/OFDMA)

## Checklist de Cierre de Archivo
- [x] Crear/actualizar `maps/year-1/semester-1/init/map-init.md` organizado por bloques conceptuales (nunca `Lote N` ni `Tema/Clase N`)
- [x] Eliminar `source_root` y cualquier ruta absoluta de este plan al cerrar la asignatura
- [x] Cambiar `status` a `completed` y actualizar `updated`

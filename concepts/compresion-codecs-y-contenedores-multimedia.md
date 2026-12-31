---
area: computacion-y-software
subarea: representacion-de-la-informacion
secondary_areas:
  - senales-y-sistemas
sources: [ftel, init]
status: seed
aliases:
  - compresión de datos
  - factor de compresión
  - porcentaje de compresión
  - compresión sin pérdidas
  - compresión con pérdidas
  - códec
  - formato contenedor
  - LZW
  - deflate
  - FLAC
  - MP3
  - JPEG
  - MPEG
  - submuestreo cromático
  - DCT
prerequisites:
  - "[[bases-de-numeracion-y-endianness]]"
  - "[[digitalizacion-de-audio-e-imagenes]]"
updated: 2026-12-30
---

# Compresión, Códecs y Contenedores Multimedia

En [[digitalizacion-de-audio-e-imagenes]] vimos que una foto *Full HD* RGB (rojo, verde y azul) supera los $6\text{ MB}$. Un minuto de Audio CD pasa de $10\text{ MB}$. Guardar o enviar señales multimedia en bruto saturaría discos y redes. Esta nota explica cómo los algoritmos de compresión eliminan repeticiones y detalles imperceptibles para reducir su tamaño. También aclara la diferencia entre el **códec** que codifica cada pista y el **formato contenedor** que las empaqueta juntas en un mismo archivo.

## Intuición e Invariante

Comprimir un archivo significa reescribir su información con menos bits. Si no se pierde ni un bit, el proceso es reversible (**sin pérdidas**). Si se descartan detalles que el oído o la vista apenas notan, el ahorro es mucho mayor (**con pérdidas**).

Imagina describir un cielo azul uniforme de mil píxeles seguidos. En vez de repetir la palabra «azul» mil veces, basta escribir «$1000 \times \text{azul}$». Al leer esa regla recuperas la misma fila exacta de píxeles sin perder nada. Así funciona la compresión **sin pérdidas** en archivos ZIP, texto o gráficos planos.

En fotos, música y vídeo casi nunca hay filas idénticas al bit, pero la percepción humana tiene límites claros. Un golpe de tambor fuerte tapa un susurro cercano; además, el ojo distingue peor los cambios bruscos de color que los de brillo. La compresión **con pérdidas** descarta esos detalles poco perceptibles para encoger el archivo diez, veinte o cincuenta veces.

Además, una película combina varios datos distintos: vídeo, pistas de audio y subtítulos. El **códec** es el traductor que comprime o descomprime cada pista por separado. El **contenedor** es la caja que guarda todas juntas junto con marcas de tiempo para mantenerlas sincronizadas.

> [!important] Invariante central
> La compresión **sin pérdidas** solo elimina **redundancia estadística** (patrones repetidos), por lo que tiene un límite y es totalmente reversible. La compresión **con pérdidas** elimina también **información irrelevante para los sentidos**: logra tamaños mucho menores, pero nunca recupera el original bit a bit.

## Formalismo Canónico

Para comparar algoritmos con rigor hacen falta métricas independientes del contenido y una visión clara de qué elimina cada familia.

### 1. Métricas de eficiencia: factor y porcentaje de compresión

Sea $S_{\text{orig}}$ el tamaño original sin comprimir y $S_{\text{comp}}$ el tamaño comprimido (ambos en la misma unidad, bytes o bits). Se definen dos indicadores:

- **Factor de compresión ($k$):** cuántas veces se reduce el tamaño, escrito habitualmente como razón $k{:}1$.
- **Porcentaje de compresión ($C$, convenio de tamaño restante):** fracción del tamaño original que **permanece** tras comprimir.

$$
k = \frac{S_{\text{orig}}}{S_{\text{comp}}}
\qquad \text{y} \qquad
C = \frac{S_{\text{comp}}}{S_{\text{orig}}} \cdot 100\,\% = \frac{100}{k}\,\%
$$

Cuanto **mayor** es $k$, más pequeño queda el archivo y menos memoria o ancho de banda exige. En cambio, en este convenio, un valor **menor** de $C$ indica una compresión más fuerte.

> [!note] Aclaración sobre el término «porcentaje de compresión»
> En telecomunicación conviven dos convenios opuestos. El convenio anterior mide el **tamaño final restante** ($C = 100/k\,\%$; p. ej. $k = 10 \Rightarrow C = 10\,\%$). Otros libros miden el **ahorro porcentual** ($A = 100 - C = 100\,(1 - 1/k)\,\%$; p. ej. $k = 10 \Rightarrow A = 90\,\%$). Verifica siempre qué fórmula usa cada problema.

### 2. Compresión sin pérdidas frente a con pérdidas

Los algoritmos **sin pérdidas** conservan cada bit exacto. Por ejemplo, `deflate` (ZIP/GZIP/PNG) y `LZW` (GIF) sustituyen secuencias repetidas por referencias cortas; en audio destacan FLAC y WMAL. Los algoritmos **con pérdidas** (como JPEG, WebP, MP3, AAC, Vorbis, H.264 o VP9) se usan en foto, música y emisión continua en directo (*streaming*).

| Propiedad | Sin pérdidas (*lossless*) | Con pérdidas (*lossy*) |
|---|---|---|
| **Recuperación exacta** | Sí, bit a bit idéntico al original | No, introduce distorsión irreversible |
| **Qué elimina** | Redundancia estadística (repeticiones) | Redundancia estadística y perceptual |
| **Reducción típica** | Moderada ($k \approx 1,5\text{--}3{:}1$ en multimedia) | Muy alta ($k \approx 10\text{--}50{:}1$ o más) |
| **Uso obligatorio** | Texto, código, ejecutables, datos, archivo médico | Fotografía, música de consumo, vídeo en directo |
| **Ejemplos comunes** | ZIP, GZIP (`deflate`), GIF (`LZW`), PNG, FLAC, WMAL | JPEG, WebP, MP3, AAC, Vorbis, H.264, VP9 |

Un ejecutable o una hoja de cálculo no toleran un solo bit alterado: fallarían o falsearían cifras. En cambio, una foto o una canción admiten diferencias mínimas si el usuario no las percibe.

### 3. Fundamentos perceptuales: audio, imagen y vídeo

La compresión con pérdidas aprovecha la fisiología del oído y de la vista humanos:

- **Audio (psicoacústica):** el oído humano oye entre $20\text{ Hz}$ y $20\text{ kHz}$, pero la voz telefónica es inteligible entre $300$ y $3\,400\text{ Hz}$. Algunas diapositivas redondean el límite superior a $3\,500\text{ Hz}$. Además, un sonido fuerte **enmascara** sonidos débiles de frecuencias cercanas. **MP3** divide el espectro en **subbandas** (franjas estrechas de frecuencia) y gasta menos bits en las zonas enmascaradas, llegando a $k \approx 12{:}1$.
- **Imágenes fijas:** la retina distingue mejor el brillo (**luminancia**) que el color (**crominancia**). Por eso muchos métodos reducen la resolución espacial del color (**submuestreo cromático**, *chroma subsampling*). Además, el ojo nota menos las variaciones muy rápidas de intensidad (altas frecuencias espaciales). **JPEG** divide la imagen en bloques y aplica la **transformada discreta del coseno (DCT)** para separar tonos suaves de bordes bruscos. Después redondea (**cuantiza**) los coeficientes de alta frecuencia, logrando hasta $k \approx 30{:}1$.
- **Vídeo:** por persistencia visual en la retina ($\approx 1/25\text{ s}$), mostrar entre $24$ y $30$ fotogramas por segundo (fps) crea movimiento fluido (**principio Lumière**). Además, dos fotogramas consecutivos comparten casi todo el fondo. Estándares como **MPEG** guardan pocos fotogramas completos y codifican los intermedios como **diferencias o predicciones** respecto a los vecinos. Esta compresión interfotograma alcanza factores de $k \approx 50{:}1$ o más.

### 4. Formatos de imagen comprimida y compromiso calidad-tamaño

En la tabla siguiente, **bpp** significa *bits por píxel* (profundidad de color). Recuerda de [[digitalizacion-de-audio-e-imagenes]] que el **canal alfa** guarda la transparencia de cada píxel.

| Formato | Tipo de compresión | Profundidad habitual | Uso y características clave |
|---|---|---|---|
| **GIF** | Sin pérdidas (`LZW` sobre la paleta) | Hasta $8\text{ bpp}$ ($256$ colores) | Iconos y animaciones simples; inadecuado para fotos (fijar la paleta ya descarta tonos) |
| **PNG** | Sin pérdidas (`deflate`) | $1, 8, 16$ o $32\text{ bpp}$ (con alfa) | Alternativa libre a GIF; comprime mejor salvo en imágenes diminutas |
| **TIFF** | Sin compresión o `LZW` sin pérdidas | Variable (alta precisión) | Edición profesional, imprenta e imagen médica |
| **JPEG** | Con pérdidas (DCT + cuantización) | $24\text{ bpp}$ típico | Fotografías; ajusta el compromiso mediante la **calidad $Q$** ($0\text{--}100$) |

**Ejemplo resuelto (compromiso calidad-tamaño en JPEG):** una foto `sandstone.tiff` sin comprimir ocupa $S_{\text{orig}} = 17\text{ MiB}$ ($17\,408\text{ KiB}$). Recuerda de [[bases-de-numeracion-y-endianness]] que `KiB` y `MiB` usan potencias de $2$ ($1\text{ MiB} = 1024\text{ KiB}$), frente a las potencias de $10$ de `MB`. Al bajar la calidad $Q$ en JPEG obtenemos:

![[assets/compresion-codecs-y-contenedores-multimedia-calidad-tamano.svg]]

- **Con $Q = 100$ ($3,4\text{ MiB}$):** $k = 17 / 3,4 = 5{,}0{:}1$ y $C = 100 / 5{,}0 = 20{,}0\,\%$ (ahorro del $80\,\%$).
- **Con $Q = 50$ ($2,0\text{ MiB}$):** $k = 17 / 2,0 = 8{,}5{:}1$ y $C \approx 11{,}8\,\%$ (ahorro del $88{,}2\,\%$).
- **Con $Q = 10$ ($1,1\text{ MiB}$):** $k = 17 / 1,1 \approx 15{,}5{:}1$ y $C \approx 6{,}5\,\%$ (ahorro del $93{,}5\,\%$).
- **Con $Q = 1$ ($649\text{ KiB}$):** $k = 17\,408 / 649 \approx 26{,}8{:}1$ y $C \approx 3{,}7\,\%$ (ahorro del $96{,}3\,\%$), pero ya con degradación visual severa.

La gráfica muestra **rendimiento decreciente**: pasar de `TIFF` a `Q=50` ahorra algo más del $88\,\%$ del tamaño con gran calidad. Bajar hasta `Q=1` solo ahorra $1,37\text{ MiB}$ más, pero destroza bordes y colores.

### 5. Códecs y formatos contenedor multimedia

Un **códec** (*codificador-decodificador*) transforma señales digitales entre su forma cruda y una versión comprimida. Así pueden guardarse en disco o enviarse por emisión continua en directo:

- **Audio sin pérdidas:** **FLAC** o **WMAL** ($C \approx 54\text{--}58\,\%$, es decir, $k \approx 1{,}7\text{--}1{,}9{:}1$). Un minuto de Audio CD ($10,58\text{ MB}$ según [[digitalizacion-de-audio-e-imagenes]]) baja a unos $5,7\text{--}6,1\text{ MB}$ sin perder muestras.
- **Audio con pérdidas:** **MP3**, **AAC** o **Vorbis** ($C \approx 8\text{--}10\,\%$, es decir, $k \approx 10\text{--}12,5{:}1$). Un MP3 estándar a $128\text{ kbps}$ (kilobits por segundo) reduce el CD ($1\,411,2\text{ kbps}$) con $k = 11{,}0{:}1$ ($C = 9{,}1\,\%$), ocupando menos de $1\text{ MB}$ por minuto.

Una película rara vez es un único flujo comprimido. Es un archivo envoltorio o **metafichero** llamado **formato contenedor** (p. ej. `.mp4`, `.mkv`, `.avi`, `.ogv` o `.webm`). El contenedor agrupa varias pistas junto con **metadatos** de estructura y sincronización temporal.

```mermaid
flowchart LR
    CONT["Contenedor multimedia<br/>(p. ej. .mp4 / .webm / .mkv)<br/>metadatos + sincronización"] --> DEM["Desmultiplexor<br/>(demuxer)"]
    DEM --> V["Pista de vídeo<br/>(códec H.264 / VP9)"]
    DEM --> A["Pista de audio<br/>(códec AAC / Vorbis)"]
    DEM --> SUB["Subtítulos<br/>(texto UTF-8)"]
    V --> PLAY["Reproductor<br/>(VLC, navegador)"]
    A --> PLAY
    SUB --> PLAY
```

El reproductor abre primero el contenedor y usa un **desmultiplexor** (*demuxer*) para separar sus pistas. Después invoca el **códec** adecuado para vídeo y audio. También lee los subtítulos en texto **UTF-8** (codificación en bytes vista en [[codificacion-de-caracteres-ascii-y-unicode]]). Por ejemplo, un contenedor WebM (`.webm`) puede empaquetar vídeo `VP9` y audio `Vorbis` (u `Opus`).

El grupo **MPEG** (*Moving Picture Experts Group*, dentro de los organismos de normalización **ISO/IEC**) publica estándares multimedia. De ahí nacieron MPEG-1 (base de MP3 y del antiguo disco compacto de vídeo VideoCD), MPEG-2 y MPEG-4/H.264. Como algunas versiones implican patentes cerradas, surgieron alternativas abiertas como **Theora** (`.ogv`) y **VP8/VP9** (`.webm`). Por su parte, **MJPEG** comprime cada fotograma como un JPEG independiente. Ocupa más espacio, pero permite cortar fotogramas exactos al editar vídeo.

### 6. Factores típicos e impacto en el ancho de banda de transmisión

Cada reducción en bits disminuye la velocidad binaria exigida al canal de red. Así encaja mejor en su **ancho de banda** (capacidad en frecuencias del canal, estudiada en [[canal-de-comunicaciones-espectro-y-ancho-de-banda]]). En la tabla, **Mpx** significa megapíxeles (millones de píxeles), **Mbps** megabits por segundo y **Gbps** gigabits por segundo:

| Estándar | Medio | Factor típico ($k{:}1$) | Tamaño restante ($C$) | Efecto práctico en red o disco |
|---|---|---:|---:|---|
| **JPEG** | Fotografía | $\approx 10{:}1$ | $\approx 10\,\%$ | Una foto de $8\text{ Mpx}$ en color real RGB ($24\text{ MB}$ crudos) baja a unos $2{,}4\text{ MB}$ |
| **MP3** | Audio | $\approx 11{:}1$ | $\approx 9{,}1\,\%$ | De $1\,411{,}2\text{ kbps}$ (Audio CD estéreo) baja a $128\text{ kbps}$ |
| **MPEG-2** | Vídeo estándar (SD) | $\approx 33{:}1$ | $\approx 3{,}0\,\%$ | De $\approx 166\text{ Mbps}$ ($720\times 576$, $25$ fps, `4:2:2`, $16\text{ bpp}$) a unos $5\text{ Mbps}$ |

Gracias a estos factores, un enlace doméstico o un canal de televisión transporta varias emisoras y vídeos a la vez. Sin compresión, una sola emisión de alta definición **Full HD** ($1920\times 1080$ píxeles a $1{,}49\text{ Gbps}$) desbordaría la mayoría de accesos residenciales.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes con compresión, códecs y contenedores
> - **Confundir contenedor con códec:** dos archivos `.mp4` o `.avi` pueden fallar en un mismo reproductor. El contenedor solo define la «caja»; dentro puede viajar un códec que el equipo no sabe decodificar.
> - **Recomprimir repetidamente con pérdidas (*generation loss*):** abrir y volver a guardar un JPEG o MP3 varias veces acumula distorsión. Para editar, guarda siempre un original sin compresión o sin pérdidas (TIFF, PNG, audio sin comprimir WAV o FLAC).
> - **Creer que JPEG con $Q = 100$ es sin pérdidas:** incluso en $Q = 100$, JPEG sigue aplicando redondeos en la conversión de color y en la DCT. Además, suele aplicar submuestreo cromático. Nunca recupera la imagen original bit a bit.
> - **Comprimir dos veces archivos ya comprimidos:** aplicar ZIP o GZIP sobre un MP3, un JPEG o un PDF apenas ahorra espacio. A veces incluso añade unos bytes por la cabecera del comprimido.

- **Compresión intrafotograma (*intraframe*) frente a interfotograma (*interframe*):** guardar cada fotograma por separado (como MJPEG) ocupa mucho más, pero permite editar o saltar a cualquier instante. La compresión entre fotogramas (H.264, VP9) logra tamaños mínimos, pero obliga a decodificar fotogramas vecinos de referencia.
- **Interoperabilidad y patentes:** códecs con patentes estrictas cuentan con soporte masivo en chips dedicados, pero complican su uso en proyectos abiertos. Alternativas libres (FLAC, Vorbis, Theora, VP8/VP9, WebM) evitan licencias, aunque tardan más en llegar a equipos antiguos.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** define el factor $k{:}1$ y el porcentaje restante $C = 100/k\,\%$, y clasifica los algoritmos sin o con pérdidas. También presenta la percepción humana (enmascaramiento, submuestreo cromático, DCT y persistencia visual) y los formatos contenedor.
- **Introducción a la Ingeniería de Telecomunicación (INIT):** destaca los factores típicos de JPEG ($10{:}1$), MP3 ($11{:}1$) y MPEG-2 ($33{:}1$). Estos permiten reducir la velocidad binaria necesaria al transmitir multimedia.
- **Sistemas Audiovisuales y Teoría de la Información:** formalizan la **entropía de Shannon** (límite teórico de compresión sin pérdidas). Además, desarrollan la DCT bidimensional, la codificación Huffman o aritmética y la estimación de movimiento en vídeo.
- **Redes y emisión en directo:** aplican estos factores de compresión para ajustar tasas binarias adaptativas. Así sirven vídeo a distintas calidades según la velocidad real del enlace de red.
- **Nota de precisión sobre el material de origen:** la tabla resumen de vídeo de FTEL mezcla códecs (MJPEG, H.264, DivX, XviD, Theora, VP8/VP9) con extensiones de contenedor (`.ogv`, `.webm`, `.wmv`). Además, escribe `12.1` por `12:1` en MP3. En los apuntes de INIT, el ejemplo JPEG reduce una foto de `8 Mpx` en `10:1` hasta `3.2 Mb`. Esto confunde megabits (`Mb`) y megabytes (`MB`), donde $1\text{ B} = 8\text{ b}$. En realidad, $8 \times 10^6\text{ píxeles} \times 3\text{ B} = 24\text{ MB}$. Con un factor `10:1` quedan $2{,}4\text{ MB}$ ($19{,}2\text{ Mb}$), mientras que $3{,}2\text{ MB}$ equivalen a `7,5:1`.

## Conceptos Relacionados

- [[bases-de-numeracion-y-endianness]] — Aporta las unidades de volumen y caudal y diferencia prefijos decimales (`MB`) de binarios (`MiB`) para calcular $k$ y $C$.
- [[digitalizacion-de-audio-e-imagenes]] — Explica cómo se obtienen las señales digitales sin comprimir y por qué su peso bruto exige algoritmos de compresión.
- [[sistema-operativo-unix-ficheros-y-permisos]] — Detalla cómo los metadatos internos y los números mágicos identifican formatos comprimidos como GIF (`GIF87a`/`GIF89a`) o JPEG (`0xFFD8`).
- [[codificacion-de-caracteres-ascii-y-unicode]] — Aporta el texto plano (`UTF-8`) que suelen emplear las pistas de subtítulos dentro de un contenedor multimedia.
- [[aplicaciones-de-red-sockets-tcp-y-udp]] — Relaciona la tasa binaria que fijan los códecs de audio y vídeo con el caudal requerido por llamadas y *streaming* en red.
- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Explica por qué reducir la tasa binaria con compresión permite encajar vídeo y audio en canales con ancho de banda limitado.
- [[difusion-de-radio-television-iptv-y-streaming]] — Aplica la compresión de vídeo (MPEG-2, H.264 y HEVC) a los múltiplex TDT, la televisión IP gestionada y el *streaming* adaptativo por Internet.
- [[map-ftel]] — Sitúa esta nota como quinto nodo del bloque de representación binaria y multimedia en Fundamentos de los Sistemas Telemáticos.
- [[map-init]] — Relaciona los factores JPEG, MP3 y MPEG-2 con la capacidad de transmisión en Introducción a la Ingeniería de Telecomunicación.

---
area: computacion-y-software
subarea: representacion-de-la-informacion
secondary_areas:
  - senales-y-sistemas
sources: [ftel, init]
status: seed
aliases:
  - digitalización de audio
  - digitalización de imágenes
  - frecuencia de muestreo
  - cuantización
  - profundidad de color
  - bitmap
  - pixmap
  - imagen matricial
  - gráfico vectorial
  - RGB
  - truecolor
  - EXIF
  - regeneración digital
  - TTL
  - ppi
  - UHD 4K
prerequisites:
  - "[[bases-de-numeracion-y-endianness]]"
  - "[[teorema-de-muestreo-nyquist-y-aliasing]]"
updated: 2026-12-30
---

# Digitalización de Audio e Imágenes

En [[bases-de-numeracion-y-endianness]] vimos que un ordenador solo guarda secuencias finitas de bytes (grupos de 8 ceros o unos). Sin embargo, el sonido que llega a un micrófono y la luz que entra en una cámara varían de forma continua. Esta nota explica cómo cortar el tiempo, el espacio y la intensidad en escalones finitos para crear archivos digitales. Para fijar cuántas medidas tomar por segundo se apoya en [[teorema-de-muestreo-nyquist-y-aliasing]]. Además, prepara el terreno para reducir el gran peso de estos datos en [[compresion-codecs-y-contenedores-multimedia]].

## Intuición e Invariante

Digitalizar consiste en medir una magnitud continua en instantes o puntos separados y redondear cada medida a un número de una lista finita. Así, una onda sonora o una fotografía se convierten en una tabla de números binarios manejables por un ordenador.

Imagina que grabas la altura de un columpio mientras oscila sin parar. Como no puedes anotar infinitas alturas por segundo, tomas una foto cada décima de segundo (**muestreo**). Además, tu regla solo marca centímetros enteros, así que redondeas cada altura a la rayita más cercana (**cuantización**). Con esa lista de enteros dibujas luego una escalera aproximada de la curva original.

Para una fotografía se repite la idea en dos dimensiones. Una rejilla rectangular corta la escena en cuadritos mínimos llamados **píxeles** (imagen **matricial**), guardando su color con luz roja, verde y azul. En cambio, un dibujo geométrico (como un icono o un plano) admite recetas matemáticas («dibuja un círculo de cierto radio»). Eso produce una imagen **vectorial** que nunca se emborrona al ampliarla.

> [!important] Invariante central
> Digitalizar impone dos discretizaciones independientes: en **posición** (cuándo o dónde se mide) y en **amplitud** (con cuántos niveles se redondea cada medida). La primera limita el detalle más rápido o pequeño que se puede capturar. La segunda fija el error máximo de redondeo y los bits por muestra o por píxel.

## Formalismo Canónico

Antes de comprimir datos multimedia conviene calcular cuánta memoria y qué velocidad exige una señal sin comprimir. A continuación formalizamos el audio digital, las imágenes matriciales y los gráficos vectoriales.

### 1. Procesado digital del sonido: muestreo y cuantización

En [[teorema-de-muestreo-nyquist-y-aliasing]] vimos que una señal continua se recupera sin solapamiento si se muestrea más rápido que el doble de su frecuencia máxima. En audio, la captura y la reproducción forman una cadena simétrica:

```mermaid
flowchart LR
    M["Micrófono<br/>(onda analógica)"] --> ADC["Conversor A/D<br/>(analógico a digital)"]
    ADC --> B["Secuencia binaria<br/>(fichero o red)"]
    B --> DAC["Conversor D/A<br/>(digital a analógico)"]
    DAC --> A["Altavoz<br/>(onda sonora)"]
```

Cada etapa digital queda fijada por tres parámetros:

- **Tiempo de muestreo ($t_m$):** intervalo constante en segundos entre dos medidas consecutivas.
- **Frecuencia de muestreo ($f_m = 1 / t_m$):** número de muestras por segundo, en hercios ($\text{Hz}$). Sea $f_{\max}$ la frecuencia más alta de la señal. Para evitar que los agudos se disfracen de graves (solapamiento o *aliasing*), debe cumplirse $f_m \ge 2 f_{\max}$ (en la práctica, $f_m > 2 f_{\max}$).
- **Resolución o profundidad ($n$):** bits asignados a cada muestra. Fija $2^n$ escalones posibles: $n = 8$ bits ofrece $256$ niveles y $n = 16$ bits ofrece $2^{16} = 65\,536$ niveles.

![[assets/digitalizacion-de-audio-e-imagenes-muestreo-cuantizacion.svg]]

Sea $C_a$ el número de canales ($1$ en monofónico, $2$ en estereofónico) y $T$ la duración en segundos. El **caudal binario** $R_b$ (en bits por segundo) y el tamaño total $S_{\text{bytes}}$ sin comprimir valen:

$$
R_b = f_m \cdot n \cdot C_a
\qquad \text{y} \qquad
S_{\text{bytes}} = \frac{R_b \cdot T}{8}
$$

Dividir por $8$ pasa de bits a bytes (octetos). Recuerda de [[bases-de-numeracion-y-endianness]] que los prefijos decimales **SI** (`kB`, `MB`) usan potencias de $10$, mientras los binarios **IEC** (`KiB`, `MiB`) usan potencias de $2$. En la tabla, **PCM** (*Pulse Code Modulation*) indica muestras crudas sin comprimir y **kbps** significa kilobits por segundo.

| Aplicación | Banda útil aprox. | $f_m$ | $n$ (bits/muestra) | Canales ($C_a$) | Caudal $R_b$ | Tamaño por minuto (SI / IEC) |
|---|---|---:|---:|---:|---:|---:|
| **Telefonía clásica** | $300\text{--}3\,400\text{ Hz}$ | $8\text{ kHz}$ | $8$ | $1$ (mono) | $64\text{ kbps}$ | $480\text{ kB}$ ($468,8\text{ KiB}$) |
| **Audio CD (PCM)** | $20\text{ Hz--}20\text{ kHz}$ | $44,1\text{ kHz}$ | $16$ | $2$ (estéreo) | $1\,411,2\text{ kbps}$ | $10,58\text{ MB}$ ($10,09\text{ MiB}$) |

> [!tip] Lectura física del margen en Audio CD
> El oído humano percibe hasta unos $20\text{ kHz}$, cuyo doble es $40\text{ kHz}$, pero el CD muestrea a $44,1\text{ kHz}$. Eso deja un margen de $2,05\text{ kHz}$ hasta la **frecuencia de plegado** ($f_m/2 = 22,05\text{ kHz}$, límite a partir del cual los agudos se disfrazan de graves). La primera **réplica espectral** (copia repetida del espectro que aparece al muestrear) empieza a $4,1\text{ kHz}$ de la banda útil ($24,1\text{ kHz}$). Así es viable construir filtros reales que bloqueen ultrasonidos sin recortar los agudos.

En la reproducción se invierte el camino. Un conversor digital-analógico (D/A) reconstruye una tensión escalonada. Después, un filtro paso bajo (que suaviza cambios bruscos) entrega la onda continua al altavoz.

### 2. Imágenes matriciales (mapas de bits o *bitmaps*/*pixmaps*)

Una **imagen matricial** aplica el mismo muestreo en dos dimensiones (horizontal y vertical). Divide la escena en una rejilla de $W \times H$ puntos mínimos llamados **píxeles** (*picture elements*):

- **Resolución:** píxeles de ancho por píxeles de alto ($W \times H$). Por ejemplo, la alta definición estándar (*Full HD*) tiene $1920 \times 1080 = 2\,073\,600$ píxeles.
- **Profundidad de color ($n$):** bits que codifican cada píxel. Permite distinguir hasta $2^n$ colores distintos.

| Profundidad ($n$) | Colores posibles ($2^n$) | Interpretación habitual |
|---:|---:|---|
| $1\text{ bit}$ | $2$ | Blanco y negro puro (documentos binarios o faxes) |
| $2\text{ bits}$ | $4$ | 4 niveles de gris o 4 colores (antiguo modo gráfico de PC CGA) |
| $4\text{ bits}$ | $16$ | 16 colores (antiguo modo gráfico de PC VGA) |
| $8\text{ bits}$ | $256$ | Escala de grises o paleta indexada de 256 colores (p. ej. formato de imagen GIF) |
| $24\text{ bits}$ | $16\,777\,216$ | **Color real (*truecolor*) RGB** (rojo, verde y azul): 8 bits por canal |
| $32\text{ bits}$ | $16\,777\,216$ + opacidad | **RGBA**: RGB de 24 bits más 8 bits de transparencia (*canal alfa*) |

El tamaño sin comprimir en bytes multiplica el total de píxeles por los bytes de cada píxel:

$$
S_{\text{bytes}} = \frac{W \cdot H \cdot n}{8}
$$

**Ejemplo resuelto (fotografía y vídeo sin comprimir):** una foto *Full HD* ($1920 \times 1080$) en color real RGB ($n = 24\text{ bits} = 3\text{ bytes/píxel}$) ocupa:

$$
S_{\text{foto}} = 1920 \times 1080 \times 3 = 6\,220\,800\text{ bytes} \approx 6,22\text{ MB} \;(5,93\text{ MiB})
$$

Si grabamos vídeo con esa calidad a $30$ fotogramas por segundo (fps) sin comprimir, el flujo sube mucho. Exige $6\,220\,800 \times 30 = 186\,624\,000\text{ B/s}$ (bytes por segundo), es decir, unos **$1,49\text{ Gbps}$** (gigabits por segundo). Una película de dos horas superaría $1,3\text{ TB}$ (terabytes). Por eso la compresión resulta indispensable en multimedia.

Entre los formatos matriciales hay opciones **sin compresión** (BMP, XBM, XPM o TIFF sin compresión adicional) para edición o sistemas clásicos. Otros formatos aplican **compresión** (GIF, PNG, JPEG o WebP) para ahorrar espacio en la web y en fotografía.

En pantallas reales, cada píxel se forma con tres diminutos emisores de luz (**subpíxeles**) rojo, verde y azul tan juntos que el ojo los mezcla. La **relación de aspecto** mide la proporción entre ancho y alto. Así, $16{:}9$ equivale a $16$ unidades de ancho por $9$ de alto. Tomemos un portátil de $15{,}6$ pulgadas ($1\text{ pulgada} = 2{,}54\text{ cm}$) con relación de aspecto $16{:}9$ y resolución de alta definición **HD** ($1366 \times 768 = 1\,049\,088$ píxeles). Por Pitágoras, su diagonal mide $\sqrt{1366^2 + 768^2} \approx 1567{,}1$ píxeles. Al dividirla entre $15{,}6$ pulgadas obtenemos **$100{,}5\text{ ppi}$** (*pixels per inch*, píxeles por pulgada lineal). Cada píxel mide unos $0{,}253\text{ mm}$ de lado ($25{,}4 / 100{,}5$).

Para transmitir vídeo digital por redes reales, los estándares habituales emplean compresión. En los nombres siguientes, **SD**, **HD** y **UHD** indican definición estándar, alta y ultra alta. La letra **p** señala exploración **progresiva** (el fotograma se dibuja línea a línea) y **Mbps** significa megabits por segundo. La tabla resume resoluciones típicas y tasas binarias orientativas **ya comprimidas** (su compresión se estudia en [[compresion-codecs-y-contenedores-multimedia]]):

| Estándar de vídeo | Resolución ($W \times H$) | Píxeles por fotograma | Tasa comprimida orientativa |
|---|---|---:|---:|
| **SD 576p** | $720 \times 576$ | $414\,720$ | $\approx 2\text{ Mbps}$ |
| **HD 720p** | $1280 \times 720$ | $921\,600$ | $\approx 9\text{ Mbps}$ |
| **Full HD 1080p** | $1920 \times 1080$ | $2\,073\,600$ | $\approx 15\text{ Mbps}$ |
| **UHD 4K 2160p** | $3840 \times 2160$ | $8\,294\,400$ | $\approx 23\text{ Mbps}$ |

### 3. Gráficos vectoriales

Un **gráfico vectorial** no guarda una matriz de píxeles. Almacena **objetos geométricos primitivos** definidos por coordenadas, grosores y colores. Estos incluyen líneas, círculos, polígonos, texto y curvas de Bézier (curvas suaves trazadas mediante puntos de control).

El formato **SVG** (*Scalable Vector Graphics*) usa **XML** (*Extensible Markup Language*, lenguaje de texto estructurado con etiquetas). Este ejemplo dibuja un círculo azul de centro `(50, 50)` y radio `40`:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="40" fill="#0284c7" stroke="#38bdf8" stroke-width="4" />
</svg>
```

![[assets/digitalizacion-de-audio-e-imagenes-matricial-vs-vectorial.svg]]

El programa lector vuelve a trazar cada figura al tamaño de la pantalla o del papel. Por eso los gráficos vectoriales **se escalan sin pixelarse**. Además, suelen ocupar mucho menos en diagramas, logotipos, iconos, mapas y tipografías. Otros formatos vectoriales conocidos son PDF (documentos portables), FIG (dibujos técnicos) y el antiguo SWF (animaciones web Flash).

| Criterio | Imagen matricial (*bitmap*) | Gráfico vectorial |
|---|---|---|
| **Representación interna** | Rejilla fija de $W \times H$ píxeles | Primitivas geométricas y atributos |
| **Comportamiento al ampliar** | Aparecen bloques (pixelado) | Bordes siempre nítidos a cualquier escala |
| **Uso óptimo** | Fotografías, texturas y vídeo | Diagramas, iconos, planos y fuentes de texto |
| **Tamaño típico** | Proporcional a $W \cdot H \cdot n$ | Proporcional al número de objetos geométricos |
| **Formatos representativos** | BMP, TIFF, PNG, GIF, JPEG, WebP | SVG, PDF, FIG, SWF |

### 4. Metadatos incrustados en ficheros multimedia

Como vimos en [[sistema-operativo-unix-ficheros-y-permisos]], el sistema de archivos no conoce el contenido de una foto. Por eso cada formato incluye una **cabecera** al inicio con su **número mágico** (bytes identificadores) y metadatos propios.

Las fotos JPEG de cámaras o móviles empiezan con los bytes `0xFFD8` (el prefijo `0x` indica base hexadecimal). Además, suelen incrustar metadatos **EXIF** (*Exchangeable Image File Format*). Estos guardan fecha, hora, modelo, resolución, tiempo de exposición, apertura y coordenadas **GPS** (posicionamiento por satélite) si el equipo las registra.

### 5. Ventajas de la digitalización y regeneración frente al ruido

Convertir señales continuas a ceros y unos ofrece seis ventajas prácticas frente a los sistemas puramente analógicos:

- **Procesado con circuitos digitales:** sumadores y unidades aritmético-lógicas (**ALU**, bloques del procesador que operan con bits) procesan cualquier señal convertida en números binarios.
- **Flexibilidad por software:** un mismo equipo físico puede añadir funciones nuevas actualizando sus programas, lo que reduce costes de diseño y fabricación.
- **Multiplexado en un mismo medio:** intercalar bits o muestras de varias fuentes permite compartir un único cable o fibra óptica entre muchos usuarios.
- **Cifrado y seguridad:** los datos binarios se protegen aplicando operaciones lógicas con una clave secreta. Un ejemplo básico es la suma exclusiva **XOR**, que devuelve `1` solo cuando dos bits difieren. En redes reales se usan protocolos como **TLS** (*Transport Layer Security*, seguridad de la capa de transporte, sucesor del antiguo **SSL**). También se emplea **firma digital de clave pública**, que demuestra el autor del mensaje sin revelar su clave secreta.
- **Reutilización económica:** los mismos circuitos y protocolos sirven para voz, música, fotos, vídeo y texto.
- **Regeneración frente al ruido:** una señal analógica amplificada arrastra todo el ruido que recogió en el camino. En cambio, la lógica clásica **TTL** (*Transistor-Transistor Logic*) usa un modelo idealizado de $5\text{ V}$: `0` vale $0\text{ V}$ y `1` vale $5\text{ V}$. El receptor compara la tensión recibida con un **umbral** de $2{,}5\text{ V}$. (En chips reales `74xx`, los umbrales rondan $1{,}4\text{ V}$ y son asimétricos). Si el ruido no cruza ese umbral, el receptor reconstruye la onda rectangular limpia antes de reenviarla.

![[assets/digitalizacion-de-audio-e-imagenes-regeneracion-ttl.svg]]

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes al digitalizar audio e imágenes
> - **Confundir resolución con tamaño impreso:** una foto de $1920 \times 1080$ píxeles no tiene tamaño fijo en centímetros. Su nitidez depende de los puntos por pulgada al imprimir (**dpi** o **ppp**). En pantalla depende de los píxeles por pulgada (**ppi**, *pixels per inch*).
> - **Creer que más bits por muestra elimina el solapamiento:** aumentar $n$ (de $8$ a $16$ bits) reduce el ruido de redondeo (error de cuantización). Sin embargo, **no** evita el *aliasing* si $f_m$ es demasiado baja.
> - **Usar gráficos vectoriales para fotografías:** describir millones de tonos irregulares con polígonos ocuparía mucho más que una matriz de píxeles y se procesaría más lento.
> - **Publicar fotos sin limpiar EXIF:** compartir un JPEG directo desde el teléfono puede revelar dónde y cuándo se tomó la imagen.

- **Compromiso de almacenamiento:** duplicar $f_m$ o $n$ duplica el tamaño del archivo de audio. Sin embargo, el oído y la vista humanos tienen límites claros. Por ello se captura con alta fidelidad y después se comprime antes de almacenar o transmitir.
- **Ruido de cuantización y linealidad:** en cuantización uniforme, cada bit extra duplica los escalones y divide a la mitad el paso entre niveles. En telefonía clásica se usa cuantización no uniforme. Así las señales débiles emplean escalones más finos que las fuertes, manteniendo la voz clara con solo 8 bits.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** introduce la digitalización de audio ($f_m$, $n$, telefonía frente a CD) y los metadatos EXIF. También compara imágenes matriciales y vectoriales junto con su tabla de profundidades de color.
- **Introducción a la Ingeniería de Telecomunicación (INIT):** destaca la regeneración TTL por umbral, el cifrado (XOR y TLS/SSL) y el multiplexado. Además, introduce la geometría de pantalla (`ppi` y relación de aspecto) y los estándares SD/HD/Full HD/UHD 4K. En INIT, los niveles de cuantización suelen escribirse $K = 2^n$ (mientras que en teoría de símbolos se usa $M = 2^n$).
- **Señales y Sistemas (SSIT):** demuestra con Fourier las réplicas espectrales y el filtro antisolapamiento en [[teorema-de-muestreo-nyquist-y-aliasing]]. También desarrolla la reconstrucción ideal usando la función `sinc` (seno cardinal).
- **Sistemas Audiovisuales y Multimedia:** estudian el ruido de cuantización (relación señal-ruido en decibelios) y el vídeo en alta definición. Además, introducen espacios de color como `YCbCr`, que separan brillo (*luminancia*) y color (*crominancia*).
- **Correcciones sobre el material de origen:** las diapositivas de FTEL redondean el Audio CD a $44\text{ kHz}$ (el estándar exacto es $44,1\text{ kHz}$). También escriben $65\,526$ niveles para $16$ bits (el valor correcto es $2^{16} = 65\,536$). En GIF asignan 16 colores a $n = 8$ bits (lo correcto son $2^8 = 256$ colores). En los apuntes de INIT figura `2*707 Mbps = 1,411 Mbps` para **CD-A** (Audio CD, *Compact Disc Digital Audio*). El cálculo exacto es $2 \times 705{,}6\text{ kbps} = 1\,411{,}2\text{ kbps} \approx 1{,}411\text{ Mbps}$. Además, $22{,}05\text{ kHz}$ es $f_m/2$, no el ancho de banda útil de audio ($\approx 20\text{ kHz}$). También se corrigen las erratas `RBG` (por `RGB`) y la unidad de resolución indicada como `[píxeles²]` (son dimensiones $W \times H$ en píxeles).

## Conceptos Relacionados

- [[bases-de-numeracion-y-endianness]] — Aporta las definiciones de bit, byte, caudal, volumen y prefijos decimales (`kB`/`MB`) frente a binarios (`KiB`/`MiB`) usados al calcular tamaños multimedia.
- [[teorema-de-muestreo-nyquist-y-aliasing]] — Formaliza por qué la frecuencia de muestreo debe superar el doble de la frecuencia máxima para evitar el solapamiento espectral.
- [[sistema-operativo-unix-ficheros-y-permisos]] — Explica los números mágicos y las cabeceras con metadatos (como EXIF en JPEG) que permiten identificar el formato de un fichero binario.
- [[compresion-codecs-y-contenedores-multimedia]] — Resuelve el enorme peso de los datos digitales sin comprimir aprovechando redundancias matemáticas y límites de la percepción humana.
- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Conecta el caudal binario generado al digitalizar con el ancho de banda y la capacidad exigidos al canal de transmisión.
- [[map-ftel]] — Sitúa esta nota como cuarto nodo del bloque de representación binaria y multimedia en Fundamentos de los Sistemas Telemáticos.
- [[map-init]] — Sitúa el muestreo, la cuantización, la regeneración TTL y las pantallas en el bloque de señales de Introducción a la Ingeniería de Telecomunicación.

---
subject: "Introducción a la Ingeniería de Telecomunicación"
source: "[[init]]"
status: completed
updated: 2026-12-30
---
# Introducción a la Ingeniería de Telecomunicación

¿Cómo viaja una idea humana convertida en bits, ondas o luz hasta conectar millones de personas en una red moderna? Esta asignatura traza el mapa completo del sector desde el papel del ingeniero hasta las redes de banda ancha actuales.

```mermaid
flowchart LR
    B1["1. Ecosistema TIC,<br/>leyes y símbolos"] --> B2["2. Señales, digitalización<br/>y canales"]
    B2 --> B3["3. Modulación, multiplexación<br/>y conmutación"]
    B3 --> B4["4. Medios guiados,<br/>radio y satélites"]
    B4 --> B5["5. Telefonía fija, móvil<br/>y radiodifusión"]
    B5 --> B6["6. Acceso banda ancha<br/>y Wi-Fi"]
```

> [!tip] Cómo usar este mapa
> - **¿Empiezas de cero?** Sigue los seis bloques en orden; cada etapa resuelve un límite físico o de red de la anterior.
> - **Recorrido completo:** los seis bloques cubren íntegramente el temario oficial de la asignatura, desde la economía digital y la ética hasta la fibra óptica GPON, 5G y Wi-Fi 6.

## 1. Ecosistema Digital, Leyes Empíricas y Símbolos

Antes de estudiar ondas o cables conviene entender cómo encajan la ingeniería, la innovación, la ética y el medio ambiente en el sector digital. También hace falta anticipar cómo crecen y se adoptan las tecnologías y cómo se empaquetan los datos en símbolos. Este bloque reúne los cimientos conceptuales y cuantitativos de la asignatura.

- [[ecosistema-tic-innovacion-y-etica]] — Empieza aquí para distinguir ciencia, ingeniería e innovación, revisar el código ético IEEE y ubicar los cuatro niveles y la cadena de valor TIC.
- [[leyes-empiricas-adopcion-y-tecnologias-disruptivas-tic]] — Continúa aquí para aplicar las leyes de Moore y Metcalfe, las curvas de adopción (Gompertz), el *take-up* y las tecnologías disruptivas.
- [[bases-de-numeracion-y-endianness]] — Cierra este bloque dominando bits, bytes, prefijos decimales y binarios, símbolos, velocidades de transmisión y topologías básicas de comunicación.

## 2. Señales, Digitalización y Canales

Una vez empaquetada la información en bits y símbolos, conviene entender cómo nacen y viajan esos datos. Primero vemos cómo digitalizar sonido e imagen y por qué comprimirlos reduce la tasa binaria exigida. Después analizamos cómo un canal real atenúa, filtra y limita la transmisión en frecuencia.

- [[digitalizacion-de-audio-e-imagenes]] — Muestra cómo muestrear, cuantizar y regenerar señales digitales frente al ruido, junto con la geometría de pantalla y resoluciones de vídeo habituales.
- [[compresion-codecs-y-contenedores-multimedia]] — Cuantifica cuánto se reduce la velocidad binaria con JPEG, MP3 y MPEG-2 para hacer viable la transmisión audiovisual en redes reales.
- [[canal-de-comunicaciones-espectro-y-ancho-de-banda]] — Compara el espectro de la señal con la respuesta del canal, mide pérdidas en decibelios por kilómetro y define la eficiencia espectral.

## 3. Modulación, Multiplexación y Conmutación

Una señal en banda base no encaja directamente en canales de alta frecuencia ni resulta rentable reservar un cable para cada usuario. Este bloque muestra cómo trasladar el espectro con una portadora y cómo compartir un medio por frecuencia, tiempo o código. También compara caminos dedicados con redes de paquetes compartidas.

- [[modulacion-analogica-y-digital-basica]] — Explica cómo AM, FM, PM, ASK, FSK y BPSK desplazan el mensaje a la banda útil del canal mediante una onda portadora continua.
- [[multiplexacion-fdm-tdm-y-cdm]] — Compara el reparto por frecuencia, por turnos en tramas periódicas y por códigos ortogonales para transportar varias señales a la vez.
- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Contrasta la conmutación de circuitos con los paquetes compartidos de Internet, diferencia conmutación de encaminamiento y motiva la calidad de servicio en tiempo real.

## 4. Medios Guiados, Radio y Satélites

Una vez modulada y multiplexada la señal, hay que elegir el soporte físico que la transportará hasta el destino. Los cables confinan la energía para reducir pérdidas y ruido, mientras que la radio la lanza al aire para dar movilidad y cobertura amplia. Este bloque compara los cuatro medios guiados principales, ordena el espectro radioeléctrico y analiza antenas, radioenlaces terrestres y satélites geoestacionarios.

- [[medios-de-transmision-guiados-y-fibra-optica]] — Contrasta par de cobre, par trenzado, coaxial y fibra óptica, explica la reflexión interna total y la dispersión modal y compara costes, atenuación y capacidad.
- [[espectro-radioelectrico-y-propagacion]] — Relaciona frecuencia y longitud de onda, recorre las bandas radioeléctricas, distingue los cuatro mecanismos de propagación y justifica la ventana óptima terrestre.
- [[antenas-radioenlaces-y-comunicaciones-satelitales]] — Define diagrama de radiación y ganancia directiva, compara dipolo, Yagi y antenas fractales y contrapone radioenlaces terrestres con satélites geoestacionarios en bandas C, Ku y Ka.

## 5. Redes de Telecomunicación, Telefonía y Radiodifusión

Con los medios guiados y radioeléctricos dominados, toca ensamblar redes completas para millones de hogares y usuarios móviles. Este bloque organiza cualquier red en acceso local, núcleo troncal y señalización. Además recorre la telefonía fija tradicional, la evolución móvil hasta 5G y los modelos de reparto audiovisual.

- [[arquitectura-de-redes-de-telecomunicacion-y-rtc]] — Define acceso, núcleo troncal, señalización y Hora Cargada, clasifica redes por velocidad y explica RTC, fibra oscura, convergencia IP y VoIP.
- [[redes-celulares-y-evolucion-movil]] — Explica la reutilización celular, la arquitectura GSM y el contraste entre *roaming* y *handover*. Recorre también la evolución 1G–5G con OFDMA y *edge computing*.
- [[difusion-de-radio-television-iptv-y-streaming]] — Contrasta la difusión tradicional por aire y satélite (TDT), la televisión IP gestionada con multidifusión y el *streaming* OTT apoyado en CDN.

## 6. Redes Multiservicio de Acceso de Banda Ancha (NGA)

El recorrido culmina acercando la fibra óptica y la radio sin licencia al interior de cada vivienda y oficina. Primero vemos cómo evolucionan los accesos fijos multiservicio desde el par de cobre heredado hasta los árboles ópticos pasivos gigabit. Por último analizamos la red inalámbrica local que reparte esa capacidad en el último salto doméstico.

- [[redes-de-acceso-banda-ancha-xdsl-hfc-y-fttx]] — Compara las redes multiservicio y de nueva generación sobre cobre (ADSL y VDSL con *splitter* y DSLAM), cable híbrido fibra-coaxial (HFC/DOCSIS) y fibra óptica FTTx con arquitectura pasiva GPON.
- [[redes-inalambricas-wifi-ieee-802-11]] — Explica las bandas abiertas de 2,4 y 5 GHz, el solapamiento de canales, el acceso compartido CSMA/CA, los protocolos de seguridad (WEP, WPA2, WPA3 y EAP) y la evolución desde 802.11b hasta Wi-Fi 6.

---

Este mapa conecta el contexto económico, ético y regulatorio del sector con la física de las señales, los medios de transmisión y las redes convergentes de banda ancha actuales.

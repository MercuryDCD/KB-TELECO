---
subject: "Fundamentos de los Sistemas Telemáticos"
source: "[[ftel]]"
status: completed
updated: 2026-12-30
---
# Fundamentos de los Sistemas Telemáticos

¿Cómo pasa una tecla pulsada a convertirse en ceros y unos, páginas web, datos guardados y mensajes viajando por Internet? Esta asignatura recorre esa pila completa de abajo arriba para construir una visión operativa de los sistemas telemáticos modernos.

```mermaid
flowchart LR
    B1["1. Sistemas informáticos,<br/>UNIX y shell"] --> B2["2. Procesadores y<br/>programación básica"]
    B2 --> B3["3. Representación binaria<br/>y multimedia"]
    B3 --> B4["4. Web y bases<br/>de datos relacionales"]
    B4 --> B5["5. Internet, capas<br/>y protocolos de aplicación"]
```

> [!tip] Cómo usar este mapa
> - **¿Empiezas de cero?** Sigue los bloques 1 a 5 en orden; cada bloque resuelve un límite del anterior.
> - **¿Buscas un tema concreto?** Salta directamente al bloque correspondiente.

## 1. Sistemas Informáticos, Entorno UNIX y Shell

Antes de programar o estudiar redes hace falta entender qué piezas físicas forman un ordenador y cómo el sistema operativo reparte sus recursos. También conviene ver cómo se organiza la información en ficheros. Este bloque cubre los distintos tipos de equipos, el sistema multiusuario UNIX y cómo encadenar órdenes escritas en texto.

- [[sistemas-informaticos-so-y-entornos]] — Empieza aquí para distinguir hardware y software, memoria volátil frente a permanente, procesos frente a programas, virtualización y nube.
- [[sistema-operativo-unix-ficheros-y-permisos]] — Continúa aquí para entender el árbol único de carpetas, las fichas internas (nodos-i), los permisos de acceso y el formato real de cada fichero.
- [[shell-unix-redireccion-y-pipelines]] — Cierra este bloque aprendiendo a redirigir canales de entrada, salida y error y a encadenar utilidades mediante tuberías.

## 2. Arquitectura de Procesadores y Programación Básica

Una vez entendido el sistema operativo toca abrir la caja negra del procesador y escribir programas reales. Este bloque muestra cómo una CPU lee y ejecuta instrucciones binarias guardadas en memoria junto con los datos. También compara cómo traducir lenguajes humanos a binario y presenta las piezas mínimas para programar lógica interactiva.

- [[arquitectura-von-neumann-arm-y-traductores]] — Empieza aquí para comprender la máquina de von Neumann, los registros ARM de 32 bits, el lenguaje máquina, el ensamblador y la diferencia entre compilar e interpretar.
- [[javascript-tipos-variables-y-control]] — Continúa aquí para dominar los tipos primitivos, las variables con estado, las funciones, los booleanos y los bucles en JavaScript ejecutado con Node.js.

## 3. Representación Binaria y Multimedia

Todo dato que procesa un ordenador o cruza una red acaba codificado como una secuencia finita de ceros y unos. Este bloque explica cómo medir y escribir números y texto en distintas bases y en qué orden se guardan sus bytes. También muestra cómo convertir sonido e imágenes en listas de números, cómo comprimirlos aprovechando la percepción humana y cómo empaquetarlos en archivos multimedia.

- [[bases-de-numeracion-y-endianness]] — Empieza aquí para dominar bits, bytes, prefijos decimales frente a binarios, conversiones entre bases y el orden de bytes en memoria y en red.
- [[representacion-de-enteros-y-coma-flotante]] — Continúa aquí para comprender el complemento a 2, los indicadores de estado, las máscaras lógicas, los desplazamientos y el estándar IEEE 754 de coma flotante.
- [[codificacion-de-caracteres-ascii-y-unicode]] — Profundiza aquí en la evolución desde ASCII y las extensiones de ocho bits hasta Unicode, UTF-8, UTF-16 y las secuencias de escape en JavaScript.
- [[digitalizacion-de-audio-e-imagenes]] — Sigue aquí para entender el muestreo y la cuantización de sonido, la diferencia entre imágenes matriciales y gráficos vectoriales y los metadatos EXIF.
- [[compresion-codecs-y-contenedores-multimedia]] — Cierra este bloque explicando el factor y el porcentaje de compresión, los métodos sin y con pérdidas y los códecs frente a contenedores.

## 4. Plataforma Web y Bases de Datos Relacionales

Con los datos codificados y la lógica básica lista toca construir aplicaciones interactivas en el navegador y guardar su información de forma permanente. Este bloque separa la estructura de una página, su aspecto visual y su comportamiento dinámico. Luego organiza las operaciones de gestión sobre colecciones de objetos antes de dar el salto a las bases de datos.

- [[html-css-xml-y-dom]] — Empieza aquí para separar estructura (HTML5), datos (XML), estilo y modelo de caja (CSS) y manipulación en vivo mediante DOM y eventos.
- [[patron-mvc-y-primitivas-crud]] — Continúa aquí para organizar objetos y listas con el patrón Modelo-Vista-Controlador y las siete primitivas CRUD en cliente.
- [[modelo-relacional-y-claves]] — Da el salto a datos persistentes organizados en tablas, tuplas, atributos, dominios, claves y valores especiales.
- [[modelo-entidad-relacion-y-transformacion]] — Aprende a diseñar escenarios en diagramas Entidad-Relación y a transformarlos en esquemas relacionales según su cardinalidad.
- [[lenguaje-sql-definicion-y-consultas]] — Cierra este bloque creando tablas, modificando filas y haciendo consultas con filtros, agregaciones y cruces en SQL sobre MySQL.

## 5. Internet, Capas y Protocolos de Aplicación

Una vez creadas aplicaciones y bases de datos locales toca conectarlas a escala planetaria. Este bloque explica cómo se divide un mensaje en paquetes que comparten la red de proveedores. También muestra por qué surgen demoras, descartes y cuellos de botella. Por último, ordena las reglas en capas y conecta *sockets*, TCP/UDP, la Web y los nombres DNS.

- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Empieza aquí para entender periferia, acceso y núcleo, almacenamiento y reenvío y los proveedores junto con RedIRIS.
- [[retardos-perdida-y-caudal-en-redes]] — Continúa aquí para descomponer retardos, analizar colas y pérdidas, interpretar medidas RTT y calcular el cuello de botella.
- [[arquitectura-de-protocolos-y-capas]] — Sigue aquí para comparar TCP/IP (cinco capas) y OSI (siete), entender la encapsulación y leer capturas en Wireshark.
- [[aplicaciones-de-red-sockets-tcp-y-udp]] — Continúa aquí para distinguir cliente/servidor, P2P e híbrida, comprender *sockets*, direcciones IPv4 y puertos, y elegir entre TCP y UDP.
- [[protocolo-http-y-sistema-dns]] — Cierra el recorrido aprendiendo cómo HTTP descarga recursos web con conexiones persistentes, caché condicional y *cookies*, y cómo DNS traduce nombres en direcciones IP.

---

Este recorrido conecta el funcionamiento básico de una máquina local con las abstracciones de software, datos y comunicación que sostienen los servicios en red.

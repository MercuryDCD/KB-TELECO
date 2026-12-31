---
area: redes-y-telematica
subarea: protocolos-y-aplicaciones-de-red
secondary_areas: []
sources:
  - ftel
status: seed
aliases:
  - arquitectura de protocolos
  - pila de protocolos
  - modelo TCP/IP
  - modelo OSI
  - encapsulación
  - RFC
  - IETF
  - Wireshark
prerequisites:
  - "[[arquitectura-de-internet-y-conmutacion-de-paquetes]]"
updated: 2026-12-30
---

# Arquitectura de Protocolos y Capas

Esta nota explica cómo se organiza la red para enviar datos sin convertir cada programa en un bloque inmanejable. Tras ver en [[arquitectura-de-internet-y-conmutacion-de-paquetes]] que los mensajes se trocean en paquetes y cruzan equipos que los reparten (enrutadores o *routers*), toca ordenar esas reglas. Dividir el trabajo en niveles independientes (capas) permite cambiar un cable, una antena o una aplicación sin reescribir el resto. Esta pila modular prepara los canales de software llamados *sockets* y el transporte en [[aplicaciones-de-red-sockets-tcp-y-udp]].

## Intuición e Invariante

En vez de gobernar Internet con un único manual gigante, los ingenieros reparten el trabajo en capas apiladas. Cada capa cumple una tarea concreta, sirve a la capa superior y se apoya en la inferior. Al enviar un mensaje, cada nivel lo mete en su propio sobre de control. Al recibirlo, cada nivel abre solo su sobre.

Recuerda dos ideas previas de [[arquitectura-de-internet-y-conmutacion-de-paquetes]]. Un **paquete** es un trozo de datos con una cabecera de control. Un **protocolo** es el conjunto de reglas acordadas entre dos equipos.

Piensa en enviar una carta certificada de Madrid a Tokio. Tú redactas el texto en un idioma común (capa de aplicación). Un asistente la mete en un sobre con el nombre del destinatario (transporte). La oficina postal añade la dirección del edificio y el país (red). El transportista agrupa sobres en un camión o avión según el tramo siguiente (enlace). Por último, el motor o la pista mueven ese vehículo (físico). Tú no necesitas saber si cruzó en barco o en avión.

El invariante clave es la **independencia entre capas**. Cada nivel ofrece un servicio claro hacia arriba y oculta cómo lo logra por debajo. Gracias a ello, una web funciona igual sobre fibra óptica, cobre o radio Wi-Fi.

## Formalismo Canónico

Primero fijamos cómo se acuerdan las reglas con estándares abiertos. Luego comparamos la pila real de Internet con el modelo clásico y detallamos cómo se envuelven los datos al bajar.

### 1. Protocolos y estándares abiertos

Un **protocolo** fija tres aspectos entre dos interlocutores: el formato de los mensajes y su orden de envío. También fija qué hacer al recibir cada mensaje o cuando se agota un tiempo.

> [!note] Organismos y documentos estándar de Internet
> - **IETF** (*Internet Engineering Task Force*): comunidad internacional abierta que diseña y mantiene los protocolos de Internet.
> - **RFC** (*Request for Comments*): documentos públicos que especifican cada estándar técnico de Internet.
> - **ISO** (*International Organization for Standardization*): organismo que estandarizó en 1984 el modelo de referencia **OSI** (*Open Systems Interconnection*).

Un protocolo humano sigue la misma lógica: alguien saluda, pregunta la hora y recibe la respuesta. Si no se respetan los turnos o el idioma, la comunicación falla. En red ocurre igual entre programas, *routers* y tarjetas de red.

### 2. Pila TCP/IP (5 capas) frente al modelo OSI/ISO (7 capas)

Una **pila de protocolos** reúne los protocolos de todas las capas en un sistema. Cada nivel da servicio al superior y añade su cabecera al bajar. Internet usa la pila **TCP/IP** (*Transmission Control Protocol / Internet Protocol*), presentada normalmente con 5 capas. Como referencia teórica, el modelo **OSI** (*Open Systems Interconnection*) divide la comunicación en 7 capas.

| Capa TCP/IP (5 capas) | Función principal | Protocolos o tecnologías típicas | Equivalente OSI (7 capas) |
| :--- | :--- | :--- | :--- |
| **5. Aplicación** | Permite dialogar a los programas de usuario | HTTP (web), SMTP (correo), FTP (ficheros), DNS (nombres) | **7. Aplicación**, **6. Presentación** y **5. Sesión** |
| **4. Transporte** | Entrega datos entre programas en ejecución (procesos) | TCP (fiable), UDP (rápido sin conexión) | **4. Transporte** |
| **3. Red** | Lleva paquetes (datagramas) entre extremos por *routers* | IPv4 e IPv6 (versiones 4 y 6 de IP) | **3. Red** |
| **2. Enlace** | Mueve bloques (tramas) entre dos nodos vecinos | Ethernet (cable local), Wi-Fi, PPP (punto a punto) | **2. Enlace** |
| **1. Físico** | Transmite bits (`0` y `1`) como señal eléctrica, luz o radio | Cobre, fibra óptica, ondas | **1. Físico** |

Aquí **UDP** (*User Datagram Protocol*) es la alternativa ligera a TCP sin acuerdo previo. **PPP** (*Point-to-Point Protocol*) enlaza directamente dos equipos por un mismo medio.

En el modelo OSI aparecen dos capas adicionales sobre transporte. La capa de **sesión** coordina el diálogo y recupera intercambios largos. La capa de **presentación** traduce formatos, comprime o cifra datos. En TCP/IP esas funciones no son capas aparte del sistema operativo. Si una aplicación las necesita, las resuelve ella misma en la capa de aplicación.

![[assets/arquitectura-de-protocolos-y-capas-tcpip-osi-encapsulacion.svg]]

### 3. Encapsulación y unidades de datos por capa

Al enviar información, los datos bajan por la pila desde la capa 5 hasta la capa 1. Cada salto hacia abajo añade una **cabecera** de control. En el enlace se añade además una **cola** para detectar errores. Este proceso se llama **encapsulación**.

Cada bloque recibe un nombre según su capa (**PDU**, *Protocol Data Unit*, unidad de datos de protocolo):

1. **Mensaje** (aplicación): los datos creados por el programa, como una petición web.
2. **Segmento** (transporte): mensaje más cabecera de transporte ($H_T$). Incluye los **puertos** origen y destino (números que distinguen cada programa dentro del equipo). En UDP suele llamarse datagrama de usuario.
3. **Datagrama o paquete IP** (red): segmento más cabecera de red ($H_R$), con las direcciones IP origen y destino.
4. **Trama** (enlace): datagrama más cabecera de enlace ($H_E$, direcciones locales) y cola de comprobación.
5. **Bits** (físico): la trama convertida en ceros y unos que viajan por el medio.

En el destino ocurre el proceso inverso (**desencapsulación**). Cada capa lee su cabecera, actúa y entrega el interior hacia arriba. Un *router* intermedio no suele ejecutar las capas 4 y 5. Solo sube hasta la capa 3 (Red) para leer la IP destino y reenviar el paquete.

### 4. Inspección real de paquetes con Wireshark

**Wireshark** es un analizador de protocolos (*sniffer*) que captura las tramas de una interfaz de red. No modifica el tráfico: lee los bytes reales, reconoce cada cabecera y las muestra ordenadas por capas.

**Ejemplo mínimo de lectura encapsulada:** un navegador descarga una web por HTTP sobre TCP, IPv4 y Ethernet. Wireshark muestra una sola captura con cuatro capas anidadas de fuera hacia dentro:

- Cabecera Ethernet (enlace): identifica la tarjeta de red vecina (por ejemplo, el *router* doméstico).
- Cabecera IPv4 (red): guarda la IP del ordenador y la IP del servidor web final.
- Cabecera TCP (transporte): señala qué programa habla con cuál usando puertos y garantiza orden.
- Carga HTTP (aplicación): contiene el texto legible de la petición web.

> [!tip] Regla de oro para depurar redes
> Leer una captura de abajo arriba responde una pregunta por capa. Comprueba si hay enlace físico (1–2), si la ruta IP llega (3), si el puerto escucha (4) y qué pide la app (5).

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes sobre capas y modelos
> - **Creer que TCP/IP tiene un número fijo de capas:** la literatura usa 4 capas si fusiona enlace y físico en «acceso a la red». Este curso usa 5 capas para separarlos. Los protocolos reales no cambian; solo cambia cómo se dibujan.
> - **Confundir nodo vecino con sistema final:** la capa de **enlace** mueve tramas entre dos equipos vecinos directos, como tu portátil y el *router* Wi-Fi. La capa de **red** mueve paquetes de principio a fin cruzando varios *routers*.
> - **Olvidar el sobrecoste de las cabeceras:** si el mensaje útil mide pocos bytes, las cabeceras Ethernet, IP y TCP pesan más que el dato. Eso reduce el **caudal útil** (velocidad efectiva de datos).
> - **Suponer que los *routers* leen la aplicación:** un *router* clásico solo procesa hasta la capa de red (IP). Que un paquete lleve HTTP, correo o voz no altera cómo lo encamina.

- **Modularidad frente a rendimiento:** dividir en capas facilita diseñar y evolucionar cada pieza por separado. A cambio, repite ciertas tareas (enlace y transporte pueden detectar errores) y añade tamaño y **latencia** (retardo).
- **Límite del modelo estricto:** en redes reales, algunos equipos intermedios sí leen capas superiores. Por ejemplo, un cortafuegos (*firewall*) o un traductor doméstico revisan también los puertos de capa 4.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** adopta el modelo TCP/IP de 5 capas de Kurose y Ross y lo contrasta con las 7 capas de OSI/ISO (1984). Usa Wireshark en laboratorio para observar cabeceras reales de la pila.
- **Asignaturas de redes posteriores:** detallan cada capa por separado (Ethernet/Wi-Fi, subredes y encaminamiento IP, control de congestión TCP). También matizan la equivalencia histórica con las RFC originales. Aquel esquema usaba 4 capas: acceso a red, Internet, transporte y aplicación.

## Conceptos Relacionados

- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Describe los sistemas finales, *routers*, enlaces y el servicio básico de paquetes que la pila de capas organiza.
- [[aplicaciones-de-red-sockets-tcp-y-udp]] — Abre la frontera entre la capa 5 (Aplicación) y la capa 4 (Transporte), explicando procesos, *sockets*, puertos y la elección entre TCP y UDP.
- [[protocolo-http-y-sistema-dns]] — Muestra dos protocolos concretos de la capa de aplicación apoyados respectivamente sobre TCP y UDP.
- [[retardos-perdida-y-caudal-en-redes]] — Cuantifica cómo el tamaño total del paquete (incluidas las cabeceras de cada capa) afecta al retardo de transmisión y al caudal eficaz.
- [[map-ftel]] — Pertenece al bloque de Internet, capas y protocolos de aplicación dentro del mapa de Fundamentos de los Sistemas Telemáticos.
- [[ecosistema-tic-innovacion-y-etica]] — Introduce de forma intuitiva en cuatro niveles la estructura de las aplicaciones TIC dentro del panorama inicial del grado.

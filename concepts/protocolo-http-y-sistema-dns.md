---
area: redes-y-telematica
subarea: protocolos-y-aplicaciones-de-red
secondary_areas:
  - computacion-y-software
sources:
  - ftel
status: seed
aliases:
  - HTTP
  - DNS
  - Domain Name System
  - GET condicional
  - cookies
  - pipelining
  - conexión persistente
  - registros de recursos
  - RR
  - registro A
  - CNAME
  - NS
  - MX
  - TTL
prerequisites:
  - "[[aplicaciones-de-red-sockets-tcp-y-udp]]"
  - "[[retardos-perdida-y-caudal-en-redes]]"
  - "[[html-css-xml-y-dom]]"
updated: 2026-12-30
---

# Protocolo HTTP y Sistema DNS

Esta nota cierra la pila de Internet uniendo dos protocolos que actúan cada vez que abres una web. El navegador conoce el nombre legible del sitio (como `www.etsit.upm.es`), pero la red necesita una dirección **IP** (*Internet Protocol*) numérica. Primero consulta al directorio **DNS** (sobre **UDP**, puerto `53`). Luego pide la página y sus imágenes con el protocolo web **HTTP** (sobre **TCP**, puerto `80`). Ambos usan los canales de software (*sockets*) y servicios de transporte de [[aplicaciones-de-red-sockets-tcp-y-udp]], miden su demora con el tiempo de ida y vuelta de [[retardos-perdida-y-caudal-en-redes]]. Al final entregan documentos web como los de [[html-css-xml-y-dom]].

## Intuición e Invariante

Cada visita web encadena dos conversaciones distintas. Primero, DNS traduce un nombre fácil de recordar en la dirección numérica que entienden los enrutadores (*routers*). Después, HTTP intercambia mensajes de petición y respuesta en texto plano para descargar el archivo HTML base y sus imágenes o recursos.

Recuerda tres ideas previas. **TCP** abre una conexión previa y entrega los bytes en orden y sin pérdidas. **UDP** envía consultas cortas sin saludo previo (ver [[aplicaciones-de-red-sockets-tcp-y-udp]]). El **RTT** (*Round Trip Time*) es el tiempo que tarda un mensaje pequeño en ir y volver (ver [[retardos-perdida-y-caudal-en-redes]]). Un documento **HTML** estructura la página y referencia otros archivos como imágenes (ver [[html-css-xml-y-dom]]).

Piensa en llamar por teléfono a un museo. Primero miras su nombre en la guía para obtener el número (**DNS**). Luego lo anotas en tu agenda para no buscarlo otra vez hasta el mes que viene (**caché con caducidad**). Después marcas el número (**conexión TCP**) y pides el folleto principal y el mapa (**HTTP**). Colgar y volver a marcar por cada papel (**no persistente**) malgasta tiempo en tonos. Mantener la llamada abierta (**persistente**) entrega todo mucho antes.

El invariante clave de ambos protocolos es **ahorrar viajes de ida y vuelta (RTT)**. HTTP reduce los RTT manteniendo abierta la conexión TCP y comprobando si su copia en caché sigue vigente. DNS los evita repartiendo la guía en una jerarquía de servidores y guardando respuestas recientes en cachés locales.

## Formalismo Canónico

Primero detallamos cómo HTTP organiza las descargas, sus mensajes, las cachés y las *cookies*. Luego explicamos cómo DNS estructura sus registros, su jerarquía mundial y la resolución paso a paso.

### 1. HTTP: petición/respuesta y persistencia TCP

**HTTP** (*HyperText Transfer Protocol*) es el protocolo de la Web. Sus versiones clásicas son HTTP/1.0 (1996), HTTP/1.1 (1997) y HTTP/2 (2015). Funciona por pares petición/respuesta sobre **TCP en el puerto `80`**. El cliente abre la conexión, pide objetos (archivos HTML o imágenes JPG), recibe respuestas y cierra.

Según cuántas peticiones reutilicen una misma conexión TCP, hay dos modos:

- **Conexión no persistente:** se abre una conexión TCP nueva por cada objeto (el HTML base más sus $N$ recursos adicionales, como imágenes o estilos). El servidor envía un solo objeto y cierra la conexión.
- **Conexión persistente:** la misma conexión TCP sirve para varios objetos del mismo servidor. En modo **secuencial**, espera cada respuesta antes de enviar la siguiente petición. Con ***pipelining***, envía todas las peticiones seguidas sin esperar.

> [!important] Tiempo de respuesta de un objeto en HTTP no persistente
> Incluso si los mensajes son diminutos, abrir TCP cuesta $1\,\text{RTT}$ y pedir/recibir cuesta otro $1\,\text{RTT}$. Por tanto, cada objeto tarda $2 \cdot \text{RTT}$ más su tiempo de transferencia ($t_{\text{tx}}$).

$$
t_{\text{resp}} = 2 \cdot \text{RTT} + t_{\text{tx}}
$$

donde $\text{RTT}$ es el retardo de ida y vuelta entre cliente y servidor (en segundos o ms). Por su parte, $t_{\text{tx}}$ es el tiempo extra para volcar el objeto completo a la red.

**Pies en la tierra:** para un HTML base y $2$ imágenes en un servidor, el modo no persistente **en serie** (sin conexiones paralelas) gasta $3 \times 2 = 6\,\text{RTT}$ más las transferencias. El persistente secuencial baja a $1\,\text{RTT}$ de apertura más $3\,\text{RTT}$ de peticiones ($4\,\text{RTT}$). Con *pipelining* ideal, ambas imágenes viajan en una sola vuelta tras el HTML ($3\,\text{RTT}$). *(La figura asume el mismo $t_{\text{tx}}$ en los tres objetos para simplificar.)*

![[assets/protocolo-http-y-sistema-dns-http-persistencia.svg]]

### 2. Formato de mensajes HTTP, métodos y códigos de estado

Los mensajes HTTP/1.x son líneas de texto en caracteres **ASCII** (código estándar básico de texto en inglés). Una **URL** (*Uniform Resource Locator*), como `www.rediris.es/lared/mapa.html`, une servidor (`www.rediris.es`) y ruta (`/lared/mapa.html`).

Una **petición HTTP** (*request*) incluye una línea inicial (método, ruta y versión), varias cabeceras y una **línea en blanco** final que marca su cierre:

```http
GET /lared/mapa.html HTTP/1.1
Host: www.rediris.es
Connection: keep-alive
User-agent: Mozilla/5.0...
Accept: text/html...
Accept-Language: es-ES...

```

Los tres métodos básicos son:
- **`GET`:** solicita el objeto identificado por la ruta.
- **`HEAD`:** pide solo cabeceras del objeto (como fecha o tamaño), sin su contenido.
- **`POST`:** envía datos al servidor destinados a esa ruta (por ejemplo, un formulario).

Una **respuesta HTTP** (*response*) lleva línea de estado, cabeceras, una línea en blanco y, si aplica, el cuerpo con el objeto:

```http
HTTP/1.1 200 OK
Date: Fri, 13 Dec 2019 09:35:04 GMT
Server: Apache/2.2.3 (RedHat)
Last-Modified: Wed, 23 Oct 2019 12:26:14 GMT
Content-Length: 7390
Connection: close
Content-Type: text/html; charset=UTF-8

<html><head>...
```

El **código de estado** de tres dígitos indica el resultado. Su primera cifra fija la familia: `1xx` (información), `2xx` (éxito), `3xx` (redirección), `4xx` (error en el cliente) y `5xx` (error en el servidor).

| Código | Significado habitual | Efecto práctico |
| :--- | :--- | :--- |
| **`200 OK`** | Éxito | El objeto pedido viaja en el cuerpo de la respuesta. |
| **`301 Moved Permanently`** | Redirección permanente | El objeto cambió de sitio; la nueva ruta va en `Location:`. |
| **`304 Not Modified`** | Copia vigente (caché) | La respuesta no repite el cuerpo del objeto. |
| **`404 Not Found`** | No encontrado | El servidor no localiza la ruta solicitada. |
| **`505 HTTP Version Not Supported`** | Versión no soportada | El servidor no admite esa versión de HTTP. |

### 3. `GET` condicional y *cookies*

Para ahorrar tráfico y retardos, navegadores y servidores intermedios guardan copias en **caché**. Con un **`GET` condicional**, el cliente envía la cabecera `If-modified-since: <fecha>` con la fecha de su copia local. Si no ha cambiado, el servidor responde `HTTP/1.1 304 Not Modified` **sin enviar el cuerpo**. Si cambió, responde `200 OK` con la versión nueva.

HTTP en sí no recuerda peticiones anteriores. Para mantener sesiones, carritos o preferencias se usan ***cookies*** (identificadores cortos que marcan al cliente):

1. El servidor envía una etiqueta en su respuesta: `Set-cookie: 5678`.
2. El navegador guarda ese valor asociado a ese dominio.
3. En futuras peticiones al mismo sitio, el navegador añade `Cookie: 5678`. Así el servidor reconoce al cliente en su base de datos.

### 4. DNS: servicio, alias y registros de recursos

**DNS** (*Domain Name System*) es el directorio distribuido de Internet. Traduce nombres legibles (ej.: `www.upm.es` $\to$ `138.100.200.6`) a direcciones IP. Normalmente usa consultas **UDP en el puerto `53`** (o TCP si hace falta). Un servidor IP puede tener varios **alias** fáciles de recordar apuntando a un **nombre canónico**. A la inversa, un nombre puede tener varias IPs para repartir carga.

La base de datos de DNS guarda **registros de recursos** (**RR**, *Resource Records*) con cinco campos: `name`, `ttl`, `class`, `type` y `value`. El campo **`class`** vale `IN` (*Internet*). El campo **`ttl`** (*Time To Live*, en segundos) indica cuánto puede guardarse el registro en caché antes de caducar.

| `type` | Qué contiene `value` | Ejemplo real |
| :--- | :--- | :--- |
| **`A`** (*Address*) | Dirección IPv4 (32 bits) del dominio `name` | `eecs.mit.edu  1800  IN  A  18.25.0.23` |
| **`CNAME`** (*Canonical Name*) | Nombre canónico del alias `name` | `cs.mit.edu  1800  IN  CNAME  eecs.mit.edu` |
| **`NS`** (*Name Server*) | Servidor DNS oficial (*autoritativo*) de `name` | `mit.edu  172800  IN  NS  usw2.akam.net` |
| **`MX`** (*Mail eXchange*) | Prioridad y servidor de correo de `name` | `upm.es  42108  IN  MX  10 relay.upm.es` |

### 5. Jerarquía DNS y resolución paso a paso

Una sola máquina no puede guardar todos los dominios del planeta. DNS reparte sus servidores en tres niveles jerárquicos, apoyados por un servidor local cercano:

- **Servidores raíz:** existen 13 identidades raíz (`a.root-servers.net` hasta `m.root-servers.net`). Conocen los servidores de cada dominio de primer nivel.
- **Servidores TLD** (*Top Level Domain*, primer nivel): gestionan terminaciones genéricas (`.com`, `.edu`, `.org`, `.net`) o de país (`.es`, `.de`, `.uk`).
- **Servidores autoritativos:** mantenidos por cada organización o proveedor de Internet (**ISP**). Guardan la información oficial de sus propios nombres.
- **Servidor DNS local (predeterminado):** cada organización o ISP ofrece uno con IP conocida por los terminales. Actúa de intermediario (*proxy*) y mantiene una **caché** con respuestas recientes.

Al pedir una IP se combinan dos estilos de consulta. En una consulta **recursiva**, el cliente delega en su servidor local para que averigüe la IP final. En una consulta **iterativa**, el servidor consultado no busca la IP por ti; solo devuelve la referencia (`NS`) al siguiente nivel de la jerarquía.

**Ejemplo resuelto (`eecs.mit.edu`):** combinamos el flujo clásico del servidor local (`dns.dit.upm.es`, `138.4.2.10:53`) con los servidores reales observados mediante la orden de diagnóstico `dig +trace`:

1. El terminal pide `eecs.mit.edu` de forma recursiva a `dns.dit.upm.es` (paso 1).
2. El local pregunta a un raíz (`c.root-servers.net`) y recibe los `NS` de `.edu` con sus IPs (pasos 2–3).
3. El local pregunta a un servidor `.edu` (`h.edu-servers.net`) y recibe los `NS` de `mit.edu` con sus IPs (pasos 4–5).
4. El local pregunta al autoritativo de `mit.edu` (`ns1-173.akam.net`) y obtiene `A` `18.25.0.23` con `TTL = 1800` s (pasos 6–7).
5. El local devuelve `18.25.0.23` al terminal (paso 8). Ambos guardan el resultado en caché durante su `TTL`.

![[assets/protocolo-http-y-sistema-dns-dns-resolucion.svg]]

La resolución de `www.dit.upm.es` añade un paso intermedio: raíz (`j.root-servers.net`) $\to$ TLD `.es` (`ns1.cesca.es`) $\to$ `upm.es` (`chico.rediris.es`) $\to$ autoritativo `dit.upm.es` (`dir.etsit.upm.es`) $\to$ `138.4.2.56`. Con la orden **`dig`** (ej.: `dig +noall +answer +identify elpais.com`), ves cómo baja el `TTL` cada segundo en caché. También observas cómo rotan las IPs para repartir carga. *(Nota: `dig +trace` lanza las consultas iterativas directamente desde el terminal para mostrar cada salto.)*

## Trampas, Supuestos y Compromisos

> [!warning] Errores clásicos en HTTP y DNS
> - **Olvidar el `RTT` de apertura TCP en HTTP no persistente:** pedir un objeto no cuesta solo `1 RTT + t_tx`. Debes sumar el `RTT` previo del saludo inicial TCP, dando `2·RTT + t_tx` por objeto.
> - **Confundir `pipelining` con conexiones paralelas:** *pipelining* envía varias peticiones seguidas por **una sola** conexión TCP. Abrir varias conexiones TCP a la vez es otra técnica distinta usada también por navegadores.
> - **Suponer que «13 servidores raíz» son 13 máquinas físicas:** son solo 13 direcciones lógicas (`a`–`m`). En la red real, cada una se replica en decenas o cientos de máquinas mundiales.
> - **Creer que DNS guarda respuestas para siempre:** cada registro tiene un `TTL`. Un `TTL` largo acelera la navegación pero retrasa ver un cambio de IP. Un `TTL` corto actualiza antes a costa de más consultas.

- **Compromiso de la persistencia TCP:** mantener abierta la conexión reduce mucho la demora al cargar páginas con decenas de recursos. A cambio, el servidor reserva memoria por cada conexión inactiva hasta cerrarla.
- **Texto plano frente a seguridad actual:** el curso usa HTTP clásico (puerto `80`) porque permite leer cabeceras en Wireshark. Hoy casi toda la Web usa **HTTPS** (HTTP cifrado con el protocolo **TLS** en el puerto `443`) para proteger privacidad y *cookies*.
- **Límite de las *cookies*:** resuelven el inicio de sesión y los carritos sin estado en HTTP. A cambio, permiten rastrear la navegación entre visitas al mismo sitio o a terceros.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** cubre HTTP y DNS del capítulo 2 de Kurose y Ross. Incluye ejemplos reales de la UPM (`www.dit.upm.es`, `dns.dit.upm.es`) y trazas con `dig`. Trata persistencia, *pipelining* y `GET` condicional de forma conceptual. Deja fuera las cabeceras binarias de HTTP/2 y **DNSSEC** (seguridad criptográfica para DNS).
- **Desarrollo web y redes posteriores:** añaden estado en servidor, interfaces web (**APIs REST**) y cifrado TLS/HTTPS. También cubren la multiplexación de flujos en HTTP/2 y **HTTP/3** (sobre el transporte rápido **QUIC**/UDP). En DNS amplían la gestión de zonas y **cachés recursivas** (servidores que resuelven la ruta completa por el cliente).

## Conceptos Relacionados

- [[aplicaciones-de-red-sockets-tcp-y-udp]] — Explica los *sockets*, los puertos bien conocidos (`80` y `53`) y por qué HTTP elige TCP mientras DNS suele elegir UDP.
- [[retardos-perdida-y-caudal-en-redes]] — Define el `RTT` y el tiempo de transmisión usados para comparar HTTP no persistente, persistente secuencial y *pipelining*.
- [[html-css-xml-y-dom]] — Describe el documento HTML base y los recursos referenciados (imágenes, estilos y scripts) que el navegador descarga usando HTTP.
- [[arquitectura-de-protocolos-y-capas]] — Enmarca HTTP y DNS dentro de la capa de aplicación de la pila TCP/IP y explica cómo observar sus mensajes en Wireshark.
- [[difusion-de-radio-television-iptv-y-streaming]] — Aprovecha HTTP/HTTPS para descargar segmentos de vídeo adaptativo y DNS para encaminar a cada espectador hacia el nodo CDN más cercano.
- [[map-ftel]] — Cierra el bloque de Internet, capas y protocolos de aplicación dentro del mapa de Fundamentos de los Sistemas Telemáticos.

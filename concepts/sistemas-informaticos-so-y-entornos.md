---
area: computacion-y-software
subarea: sistemas-operativos-y-arquitectura
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - sistema informático
  - sistema operativo
  - kernel
  - hipervisor
  - virtualización
  - computación en la nube
  - cloud computing
prerequisites: []
updated: 2026-12-30
---

# Sistemas Informáticos, Sistema Operativo y Entornos de Computación

Un sistema informático es la puerta de entrada a la ingeniería telemática. Combina piezas físicas que ejecutan cálculos con reglas lógicas que ordenan qué debe hacerse y cuándo. El sistema operativo actúa como árbitro entre ambos mundos para repartir tiempo de cálculo, memoria y dispositivos sin choques. Comprender esta base desbloquea el uso de [[sistema-operativo-unix-ficheros-y-permisos]], la automatización en [[shell-unix-redireccion-y-pipelines]] y el despliegue de servicios en red.

## Intuición e Invariante

Un ordenador une componentes físicos (hardware) y programas intangibles (software) para almacenar y procesar información. El sistema operativo reparte los recursos limitados de la máquina entre varios programas a la vez y oculta la complejidad del hardware.

Piensa en una cocina con una sola hornilla, una encimera pequeña y una despensa grande. La despensa guarda ingredientes durante meses aunque apagues la luz. La encimera solo sostiene los ingredientes de la receta que cocinas ahora mismo. Si apagas la cocina y alguien la vacía por completo al cerrar, se parece a la memoria principal del ordenador.

Un libro de recetas cerrado es un **programa**. Cuando un cocinero lee esa receta y empieza a prepararla, nace un **proceso**. Si llegan tres pedidos distintos, el jefe de cocina no espera a terminar un guiso entero para picar la verdura del siguiente. Va turnando la hornilla entre los tres pedidos para no dejar nada parado. Ese jefe de cocina cumple el mismo papel que el sistema operativo.

> [!important] Invariante central
> La ejecución segura y eficiente de múltiples tareas depende de una frontera clara de intermediación. Ninguna aplicación habla directamente con el hardware compartido; todas piden tiempo de cálculo, memoria y acceso a dispositivos a través de la capa central del sistema operativo (llamada núcleo).

## Formalismo Canónico

Para describir cómo funciona un equipo moderno, conviene separar tres capas que colaboran entre sí: el hardware, el software de sistema y las aplicaciones de usuario.

### 1. Arquitectura física básica (hardware)

El hardware agrupa los elementos físicos del computador conectados mediante caminos eléctricos llamados **buses**, por los que viajan datos, direcciones y señales de control:

- **Unidad central de procesamiento (CPU, *Central Processing Unit*):** uno o más procesadores que ejecutan instrucciones y coordinan operaciones.
- **Memoria principal (RAM, *Random Access Memory*):** secuencia ordenada de celdas de 1 byte (un grupo de 8 bits, donde cada bit es una unidad mínima que vale `0` o `1`), cada una con su propia dirección numérica. Es muy rápida y **volátil**: pierde su contenido al cortar la alimentación eléctrica. Guarda los programas activos y los datos en uso.
- **Memoria secundaria:** almacenamiento permanente (**no volátil**) de gran capacidad y menor velocidad que la RAM. Incluye discos duros magnéticos, unidades de estado sólido (SSD, almacenamiento rápido en chips sin piezas móviles), memorias flash y unidades ópticas.
- **Controladores de entrada/salida (E/S):** circuitos que gestionan teclados, pantallas, discos y tarjetas de red.

Los procesadores y los controladores de E/S operan de forma **concurrente** (varias actividades avanzan en el mismo intervalo de tiempo). Como todos compiten por leer o escribir en la memoria principal, el sistema necesita reglas de arbitraje.

### 2. Software, programas y procesos

El software engloba todo lo intangible: instrucciones, datos, reglas y documentación. Se divide en dos grandes familias:

| Categoría | Propósito principal | Ejemplos típicos |
|---|---|---|
| **Software de sistema** | Controlar, coordinar y abstraer el hardware | Sistema operativo, gestores de arranque (inician el equipo al encender), traductores de lenguajes (compiladores e intérpretes) |
| **Software de aplicación** | Resolver problemas concretos para el usuario | Navegadores web, procesadores de texto, hojas de cálculo, juegos |

Conviene distinguir dos conceptos cercanos que suelen confundirse:

> [!note] Programa frente a proceso
> Un **programa** es una entidad pasiva: un conjunto fijo de instrucciones y datos guardado en memoria secundaria. Un **proceso** es una entidad activa: un programa en ejecución que consume tiempo de CPU, espacio en RAM, ficheros abiertos y dispositivos de E/S.

Un solo programa puede originar varios procesos independientes a la vez, por ejemplo dos ventanas distintas del mismo editor. Para aprovechar el hardware, los sistemas operativos modernos aplican dos técnicas complementarias:

- **Multiprogramación:** mantiene varios procesos cargados en memoria principal. Cuando uno espera a un disco lento o al teclado, la CPU pasa enseguida a ejecutar otro.
- **Multitarea:** reparte el tiempo de CPU en fracciones muy cortas entre varios procesos activos. Así, el usuario percibe que avanzan simultáneamente incluso con un solo procesador.

### 3. Componentes del sistema operativo

El **sistema operativo (SO)** es el software de sistema central. Gestiona recursos compartidos con criterios de equidad y eficiencia, y aísla a los programas entre sí para evitar errores graves. Consta de dos bloques principales:

- **Núcleo (*kernel*):** parte interna que vive en memoria y controla directamente el hardware. Se encarga de planificar la CPU, gestionar la memoria, controlar los dispositivos de E/S y organizar el sistema de ficheros.
- **Interfaz de usuario:** vía mediante la cual las personas y los guiones automáticos de órdenes (*scripts*) envían órdenes al sistema operativo.
  - **Interfaz textual (*shell* o intérprete de comandos):** lee órdenes escritas, busca el programa correspondiente, lo ejecuta y devuelve el resultado. Ejemplos habituales son `sh`, `bash`, `ksh` o `csh` en UNIX/Linux, y `cmd.exe` en Windows.
  - **Interfaz gráfica (GUI, *Graphical User Interface*):** usa ventanas, menús, ratón o gestos táctiles. Facilita el uso cotidiano, aunque la *shell* sigue siendo esencial para administración precisa y automatización.

### 4. Entornos de computación y virtualización

El mismo esquema de hardware y sistema operativo se despliega en cuatro entornos principales:

1. **Tradicional:** ordenadores de escritorio, portátiles y servidores conectados en red local e Internet (Windows, macOS, Linux). Combina aplicaciones locales con acceso vía web y clientes ligeros (equipos sencillos que delegan el cálculo a un servidor).
2. **Móvil:** teléfonos inteligentes y tabletas (Android, iOS). Añade sensores integrados como cámara, GPS, acelerómetro y giroscopio, pero cuenta con menor capacidad térmica, batería limitada y hardware más compacto.
3. **Virtualización:** permite ejecutar varios sistemas operativos independientes sobre una misma máquina física. Un software llamado **hipervisor** (gestor de máquinas virtuales) simula hardware completo para cada **máquina virtual (VM, *Virtual Machine*)**. El sistema que corre sobre la máquina real se llama **anfitrión (*host*)**, y cada sistema operativo dentro de una VM se llama **invitado (*guest*)**.
4. **Computación en la nube (*cloud computing*):** extensión natural de la virtualización que ofrece cálculo, almacenamiento o aplicaciones como servicio a través de la red, normalmente bajo pago por uso.
   - **Nube pública:** infraestructura compartida y abierta a cualquier cliente por Internet.
   - **Nube privada:** infraestructura dedicada exclusivamente a una sola organización.
   - **Nube híbrida:** combinación coordinada de recursos privados y públicos.

```mermaid
flowchart LR
    subgraph T1["Hipervisor tipo 1 (nativo)"]
        direction BT
        HW1["Hardware físico"] --> H1["Hipervisor"]
        H1 --> G1A["SO invitado 1"]
        H1 --> G1B["SO invitado 2"]
    end
    subgraph T2["Hipervisor tipo 2 (alojado)"]
        direction BT
        HW2["Hardware físico"] --> HO["SO anfitrión"]
        HO --> H2["Hipervisor"]
        H2 --> G2A["SO invitado 1"]
        H2 --> G2B["SO invitado 2"]
    end
```

En un hipervisor de tipo 1 (nativo), el gestor se ejecuta directamente sobre el hardware para maximizar rendimiento y aislamiento en centros de datos. En uno de tipo 2 (alojado), el hipervisor funciona como una aplicación más dentro de un sistema anfitrión, útil para laboratorios y pruebas locales.

## Trampas, Supuestos y Compromisos

> [!warning] Errores y confusiones frecuentes
> - **Confundir memoria principal con almacenamiento:** cerrar un documento sin guardarlo borra su estado porque solo existía en la RAM volátil. La memoria secundaria retiene los datos sin energía, pero es órdenes de magnitud más lenta.
> - **Creer que multitarea significa paralelismo físico real:** en un único núcleo físico de cálculo (unidad de procesamiento dentro del chip de la CPU, sin multihilo simultáneo) solo avanza un proceso o hilo a la vez. La sensación de simultaneidad nace de alternar tareas muy rápido. Si el equipo tiene varios núcleos físicos, entonces sí hay paralelismo físico (varios flujos ejecutándose al mismo instante) además de concurrencia.
> - **Suponer que la virtualización es gratuita:** cada capa extra de abstracción consume CPU, memoria y acceso a disco. Un hipervisor tipo 2 añade el coste del sistema operativo anfitrión, mientras que uno tipo 1 reduce esa sobrecarga.

- **Equidad frente a rendimiento total:** priorizar siempre los procesos largos mejora el uso bruto de CPU, pero bloquea a las tareas interactivas. Un planificador equilibrado sacrifica algo de rendimiento máximo para mantener buena respuesta al usuario.
- **GUI frente a *shell*:** la interfaz gráfica reduce la curva de aprendizaje para tareas puntuales. Sin embargo, automatizar cien acciones repetitivas resulta frágil con ratón y trivial con comandos de texto.
- **Nube pública frente a privada:** la nube pública ahorra inversión inicial y escala con rapidez. La privada ofrece mayor control sobre datos sensibles y menor retardo (latencia) local, a cambio de asumir el mantenimiento físico.
- **Dependencia de los sensores y la batería en móvil:** el software móvil no puede asumir suministro eléctrico continuo ni memoria ilimitada. Los sistemas móviles suspenden procesos en segundo plano de forma mucho más agresiva que un ordenador de escritorio.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** introduce estos conceptos como mapa general antes de pasar a la práctica en UNIX, la programación en JavaScript y la arquitectura de Internet. Se enfatiza el contraste entre RAM volátil y memoria secundaria, así como la diferencia entre programa y proceso. También se destaca la virtualización como base de la nube.
- **Sistemas operativos y arquitectura posteriores:** amplían el interior del núcleo, como el reparto de CPU, la memoria virtual, los hilos de ejecución y los sistemas de archivos. También detallan la memoria de solo lectura (ROM) usada al arrancar frente a la RAM.

## Conceptos Relacionados

- [[sistema-operativo-unix-ficheros-y-permisos]] — Concreta el diseño de un sistema operativo multiusuario real, detallando usuarios, archivos, nodos índice (fichas internas de cada archivo) y permisos sobre memoria secundaria.
- [[shell-unix-redireccion-y-pipelines]] — Profundiza en la interfaz textual (*shell*) mencionada aquí, explicando sus canales de entrada/salida, redirecciones y composición de órdenes.
- [[arquitectura-von-neumann-arm-y-traductores]] — Abre el interior de la unidad central de procesamiento (CPU) con la máquina de von Neumann, pequeñas memorias internas (registros) ARM y traductores.
- [[bases-de-numeracion-y-endianness]] — Explica cómo se miden tamaños y caudales, cómo se representan datos en distintas bases y en qué orden se colocan los bytes en la memoria principal.
- [[arquitectura-de-internet-y-conmutacion-de-paquetes]] — Conecta estos equipos locales (sistemas finales) mediante enlaces, enrutadores (*routers*) y envío troceado de datos (conmutación de paquetes) para formar Internet.
- [[aplicaciones-de-red-sockets-tcp-y-udp]] — Explica cómo dos procesos en máquinas distintas dialogan mediante puertas de software (*sockets*) del sistema operativo usando transporte fiable (TCP) o rápido (UDP).
- [[map-ftel]] — Es el primer nodo del bloque de sistemas informáticos y UNIX en el mapa conceptual de Fundamentos de los Sistemas Telemáticos.
- [[ecosistema-tic-innovacion-y-etica]] — Sitúa el hardware digital y el software junto a las redes dentro de los tres pilares y la cadena de valor de las tecnologías digitales.

---
area: computacion-y-software
subarea: bases-de-datos
secondary_areas:
  - matematicas
sources: [ftel]
status: seed
aliases:
  - modelo relacional
  - base de datos relacional
  - SGBD
  - DBMS
  - sistema de información
  - tupla
  - atributo
  - dominio
  - grado y cardinalidad
  - clave candidata
  - clave primaria
  - clave alternativa
  - clave ajena
  - clave foránea
  - foreign key
  - primary key
  - "NULL"
  - DEFAULT
prerequisites:
  - "[[logica-proposicional-predicados-y-demostracion]]"
  - "[[teoria-de-conjuntos-y-funciones]]"
  - "[[patron-mvc-y-primitivas-crud]]"
updated: 2026-12-30
---

# Modelo Relacional y Claves

En [[patron-mvc-y-primitivas-crud]] los datos vivían en listas de memoria que se borran al cerrar la pestaña. Para conservarlos de forma permanente y compartirlos entre varias aplicaciones hace falta un sistema de almacenamiento estructurado. El **modelo relacional**, propuesto por Edgar Frank Codd en 1970, organiza esos datos en tablas. Se apoya en la lógica de predicados ([[logica-proposicional-predicados-y-demostracion]]) y en la teoría de conjuntos ([[teoria-de-conjuntos-y-funciones]]). Sobre esta base se construyen el diseño gráfico [[modelo-entidad-relacion-y-transformacion]] y las consultas de [[lenguaje-sql-definicion-y-consultas]].

## Intuición e Invariante

El modelo relacional guarda los hechos del mundo real en tablas enlazadas entre sí. Cada fila describe un objeto o suceso concreto y cada columna fija una de sus características. Unas columnas especiales llamadas **claves** evitan duplicados y conectan una tabla con otra sin repetir información innecesaria.

Antes de usar tablas, recuerda dos ideas previas. En [[logica-proposicional-predicados-y-demostracion]], un predicado es una frase con huecos que resulta verdadera o falsa al rellenar sus datos. En [[teoria-de-conjuntos-y-funciones]], un conjunto es una colección sin orden ni elementos repetidos. Una tabla junta ambas ideas: reúne filas distintas que cumplen una misma descripción.

Imagina una secretaría universitaria con miles de alumnos. Si guardas todo en ficheros sueltos o en una sola hoja gigante, cada cambio de aula obliga a corregir decenas de filas. En cambio, si separas una tabla para alumnos y otra para grupos, cada dato se escribe una sola vez. Cuando un alumno pertenece a un grupo, su fila solo anota el código de ese grupo y apunta a la tabla de clases.

> [!important] Invariante central
> Toda fila de una tabla debe poder distinguirse de las demás por un identificador único que nunca quede vacío. Además, cada casilla guarda un único dato elemental, y las tablas se vinculan únicamente mediante coincidencias de valores entre claves.

## Formalismo Canónico

Para decidir qué herramienta conviene usar antes de diseñar tablas, conviene distinguir entre tres niveles de organización de datos.

### 1. Sistemas de información y gestores de bases de datos

Un **sistema de información** es software que organiza, almacena y procesa los datos que manipulan las aplicaciones. Según el tamaño y el número de programas que acceden a ellos, existen tres opciones habituales:

| Enfoque | Dónde encaja | Límite principal |
|---|---|---|
| **Ficheros del sistema operativo** | Pocos datos usados por un único programa | Cada aplicación debe programar su propia lectura, búsqueda y control de errores |
| **Hojas de cálculo** | Tablas sencillas, sobre todo cálculos numéricos | Se vuelven lentas y propensas a incoherencias al compartir datos complejos |
| **Base de datos con gestor** | Grandes volúmenes compartidos entre usuarios y servicios | Exige diseñar antes la estructura y aprender un lenguaje de consulta |

- **Base de datos (BD):** colección integrada de datos estructurados e interrelacionados, almacenados en soporte informático. Es independiente de los usuarios y de las aplicaciones que la consultan.
- **Base de datos relacional:** base de datos que organiza toda la información como un conjunto de tablas según el modelo relacional.
- **Sistema de Gestión de Bases de Datos (SGBD o DBMS, *Database Management System*):** programa intermedio que permite actualizar y recuperar datos. Al mismo tiempo protege su **integridad** (que los datos sean válidos y coherentes), seguridad y confidencialidad. Ejemplos conocidos son MySQL, PostgreSQL y Oracle.
- **Modelo de datos:** colección de notaciones (tablas o diagramas) que representa un escenario real y separa la estructura lógica de cómo se graban los bytes en disco.

### 2. Estructura formal de una relación

Edgar Frank Codd formuló el modelo relacional sobre el producto cartesiano de conjuntos (todas las combinaciones ordenadas posibles entre sus elementos, vista en [[teoria-de-conjuntos-y-funciones]]).

> [!note] Definición de esquema, relación, tupla, atributo y dominio
> Sea una lista de $n$ columnas llamadas **atributos** ($A_1, A_2, \dots, A_n$). Cada columna tiene un conjunto de valores permitidos llamado **dominio** $D_i$ (enteros, texto, etc.).
> - **Esquema:** parte fija de la tabla que nombra la relación (con una letra o nombre $R$) y enumera sus atributos con sus dominios. Se escribe $R(A_1: D_1, \dots, A_n: D_n)$.
> - **Relación (o tabla):** subconjunto del producto cartesiano $D_1 \times D_2 \times \dots \times D_n$ cuyas filas cumplen las reglas del mundo real (un predicado).
> - **Tupla (fila o registro):** elemento concreto $(v_1, v_2, \dots, v_n)$ con un valor $v_i$ tomado de su dominio $D_i$ (escrito $v_i \in D_i$) para cada atributo.
> - **Instancia:** conjunto actual de tuplas almacenadas en la tabla en un momento dado. Cambia al insertar, modificar o borrar filas.
> - **Grado:** número de atributos $n$ de la tabla. Permanece fijo salvo que se redefina el esquema.
> - **Cardinalidad (de tabla):** número de tuplas actuales de la instancia. Varía con cada alta o baja.

En la práctica, un esquema se escribe en una línea subrayando su identificador principal, como `asignatura(codigo: entero, siglas: texto, nombre: texto, curso: entero)`. La tabla siguiente muestra una instancia con grado $4$ y cardinalidad $5$:

| `codigo` | `siglas` | `nombre` | `curso` |
|---:|---|---|---:|
| 95000001 | ALGE | Algebra | 1 |
| 95000002 | CALC | Calculo | 1 |
| 95000003 | FIS1 | Fisica General 1 | 1 |
| 95000004 | IING | Introd. a la Ingenieria de Teleco | 1 |
| 95000005 | FTEL | Fund. de los Sistemas Telematicos | 1 |

Una sola fila, por ejemplo `(95000002, CALC, Calculo, 1)`, es una tupla. Si se añade una sexta asignatura, la cardinalidad pasa a $6$, pero el grado sigue siendo $4$.

### 3. Reglas de integridad y valores especiales

Por ser un conjunto matemático de tuplas, toda tabla relacional obedece tres reglas básicas:

1. **Sin tuplas duplicadas:** no puede haber dos filas idénticas; cada tupla representa un hecho distinto.
2. **Sin orden inherente:** el orden en que aparecen las filas es irrelevante para el significado de los datos.
3. **Atomicidad:** cada casilla almacena un único valor del dominio correspondiente. No se admiten listas ni conjuntos dentro de una celda.

Además, el modelo contempla dos valores especiales al dar de alta o modificar una fila:

- **`NULL`:** marca la ausencia de valor conocido o aplicable (ningún valor del dominio). Permite insertar una fila aunque se ignore un dato, por ejemplo la edad de un alumno. No se admite en una clave primaria ni en columnas marcadas como obligatorias.
- **`DEFAULT`:** asigna automáticamente un valor por defecto fijado al crear la tabla cuando no se aporta otro dato (por ejemplo, el grupo inicial `"G11"`).

### 4. Claves y vinculación entre esquemas

Las **claves** identifican filas sin ambigüedad y enlazan tablas entre sí.

> [!important] Tipos de claves en una relación
> - **Clave candidata:** atributo o grupo **mínimo** de atributos que identifica de forma única cada tupla de la relación. Es mínimo porque, si quitas cualquiera de sus atributos, podrían aparecer repeticiones.
> - **Clave primaria (*primary key*, PK):** clave candidata elegida por el diseñador como identificador oficial de la tabla. Se representa subrayada y nunca admite `NULL`.
> - **Clave alternativa:** cualquier otra clave candidata que no fue elegida como primaria.
> - **Clave ajena o foránea (*foreign key*, FK):** atributo o grupo de $R_1$ que apunta a la clave primaria de $R_2$ (o de sí misma). Cada valor no vacío debe existir en esa clave primaria; si es opcional, también admite `NULL`.

En la base académica, `alumno(dni, nom_apell, grupo)` usa `dni` como clave primaria. Además, su columna `grupo` es clave ajena hacia `clase(grupo, aula)`:

```mermaid
flowchart LR
    subgraph A["Tabla alumno (PK: dni, FK: grupo)"]
        A1["12345678 | Juan Perez | G11"]
        A2["98765432 | Maria Sanz | G13"]
        A3["12345123 | Ana Gomez | G11"]
    end
    subgraph C["Tabla clase (PK: grupo)"]
        C1["G11 | A-133"]
        C2["G12 | A-134"]
        C3["G21 | A-136"]
        C4["G13 | B-4"]
    end
    A1 -->|"grupo"| C1
    A2 -->|"grupo"| C4
    A3 -->|"grupo"| C1
```

Fíjate en una propiedad clave: dos alumnos distintos pueden compartir el valor `"G11"` en su clave ajena, pero `"G11"` solo aparece una vez en `clase`. Si mañana la clase `G11` cambia del aula `A-133` a la `A-201`, basta modificar una única fila en `clase`.

Una misma tabla puede contener varias claves ajenas, incluso apuntando a la **misma** clave primaria. En un esquema de liga de fútbol, `Partido(id_partido, fecha, hora, arbitro, id_campo, id_eq_l, id_eq_v, resultado)` enlaza `id_campo` con `Campo(id_campo, ...)`. Además, incluye dos claves ajenas distintas (`id_eq_l` para equipo local e `id_eq_v` para visitante) que apuntan ambas a `Equipo(id_equipo, ...)`. Una tabla puente como `Alineacion(id_jugador, id_partido, min_inic, min_final)` usa una clave primaria **compuesta** por dos claves ajenas `(id_jugador, id_partido)`.

### 5. Ejemplo resuelto: elegir claves en `alumno`

Supón la instancia `alumno(dni, nom_apell, login, edad, grupo)` con estos cuatro registros:

| `dni` | `nom_apell` | `login` | `edad` | `grupo` |
|---|---|---|---|---|
| `52123123` | Ana Sanz | `asanz` | `20` | `G16` |
| `36781234` | Ivan Ruiz | `iruiz` | `19` | `G11` |
| `76543218` | Juan Saez | `jsaez` | `NULL` | `G17` |
| `12345678` | Sol Diaz | `sdiaz` | `18` | `G12` |

1. **Comprobar unicidad e invariancia:** `edad` y `grupo` se pueden repetir y `edad` contiene `NULL`; `nom_apell` puede coincidir entre dos personas homónimas. En cambio, tanto `dni` como `login` son únicos por estudiante.
2. **Clasificar claves candidatas:** `{dni}` y `{login}` son las dos claves candidatas mínimas. El par `{dni, grupo}` también identifica cada fila, pero **no** es clave candidata porque sobra `grupo`.
3. **Elegir primaria y alternativa:** si escogemos `dni` como clave primaria, `login` pasa a ser clave alternativa. Ningún alumno puede insertarse sin `dni`.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes con claves, `NULL` y cardinalidad
> - **Confundir `NULL` con `0` o texto vacío (`""`):** `NULL` significa «dato desconocido o inexistente». Un `0` es un número conocido y `""` es una cadena válida de longitud cero.
> - **Creer que una clave candidata es cualquier conjunto único:** añadir columnas extra a una clave única forma una *superclave*, pero deja de ser **mínima** y por tanto no es clave candidata.
> - **Mezclar cardinalidad de tabla con cardinalidad ER:** aquí, cardinalidad es el **número de filas** de una tabla. En [[modelo-entidad-relacion-y-transformacion]], la misma palabra designa cuántos ejemplares se asocian entre entidades (`1:1`, uno a uno; `1:N`, uno a muchos; `N:M`, muchos a muchos).
> - **Romper la atomicidad:** meter una lista como `"ALGE, FTEL, CALC"` en una única columna impide cruzar tablas con claves ajenas y complica las búsquedas.

- **Unicidad real frente a muestra pequeña:** en cuatro filas quizá ningún alumno repita nombre, pero eso no convierte `nom_apell` en clave candidata. Una clave se define según las reglas del problema para cualquier instancia futura, no solo mirando unas pocas filas.
- **Límite del modelo tabular frente a NoSQL:** el modelo relacional sobresale en integridad estricta y consultas flexibles cruzando tablas. Si predominan datos sin estructura fija o escrituras masivas distribuidas, se suelen usar bases **NoSQL** (no relacionales, como documentos o clave-valor). A cambio, sacrifican parte de las restricciones tabulares.
- **Rendimiento frente a redundancia:** evitar datos repetidos impide contradicciones al actualizar. Sin embargo, reconstruir información repartida en muchas tablas exige cruzar filas por sus claves, una operación más costosa en grandes volúmenes.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** presenta el modelo relacional como paso previo inmediato al lenguaje de consultas SQL y al diseño gráfico Entidad-Relación (ER). Subraya la distinción entre esquema (fijo) e instancia (cambiante) y la vinculación mediante claves ajenas.
- **Álgebra y Matemática Discreta:** formaliza la base matemática subyacente mediante predicados ([[logica-proposicional-predicados-y-demostracion]]) y productos cartesianos de conjuntos ([[teoria-de-conjuntos-y-funciones]]). Lo que en FTEL se llama *relación* es exactamente una relación matemática $n$-aria finita (entre $n$ conjuntos finitos).
- **Ingeniería de bases de datos avanzada:** introduce el concepto de **superclave** y la integridad referencial (qué ocurre si borras una fila referenciada por otra tabla). También aplica la **normalización** (dividir tablas para eliminar datos repetidos y evitar incoherencias).

## Conceptos Relacionados

- [[logica-proposicional-predicados-y-demostracion]] — Proporciona los predicados y la lógica de verdad que permiten entender cada fila de una tabla como un hecho verdadero sobre el dominio.
- [[teoria-de-conjuntos-y-funciones]] — Define los conjuntos sin orden ni duplicados y el producto cartesiano sobre los que Codd construyó formalmente una relación.
- [[patron-mvc-y-primitivas-crud]] — Motiva pasar de listas volátiles en memoria del navegador a una base de datos persistente gestionada por un SGBD.
- [[modelo-entidad-relacion-y-transformacion]] — Añade un nivel gráfico previo para descubrir qué entidades, claves y cardinalidades acabarán convertidas en esquemas relacionales.
- [[lenguaje-sql-definicion-y-consultas]] — Traduce los esquemas, claves primarias, claves ajenas, `NULL` y `DEFAULT` en sentencias ejecutables de MySQL y SQL estándar.
- [[map-ftel]] — Sitúa el modelo relacional y las claves como la base conceptual del bloque de bases de datos en Fundamentos de los Sistemas Telemáticos.

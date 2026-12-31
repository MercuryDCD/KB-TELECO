---
area: computacion-y-software
subarea: bases-de-datos
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - modelo ER
  - modelo entidad-relación
  - diagrama ER
  - entity-relationship model
  - relación n-aria
  - cardinalidad 1:1 1:N N:M
  - tabla puente
  - transformación ER a relacional
prerequisites:
  - "[[modelo-relacional-y-claves]]"
updated: 2026-12-30
---

# Modelo Entidad-Relación y Transformación

Al empezar un proyecto desde cero, saltar directamente de una descripción cotidiana a un conjunto de tablas suele provocar errores y datos duplicados. El **modelo Entidad-Relación (ER)** ofrece un dibujo intermedio fácil de discutir con cualquier persona antes de escribir código. Una vez acordado ese diagrama, unas reglas mecánicas lo convierten en los esquemas del [[modelo-relacional-y-claves]]. Después, [[lenguaje-sql-definicion-y-consultas]] crea las tablas reales en un gestor como MySQL.

## Intuición e Invariante

El modelo Entidad-Relación dibuja un escenario real mediante cajas para los objetos importantes, óvalos para sus propiedades y rombos para los vínculos entre ellos. A partir de ese plano, tres reglas fijas deciden cuántas tablas hacen falta y dónde colocar cada enlace.

Antes de avanzar, repasa [[modelo-relacional-y-claves]]. Allí cada tabla usa una **clave primaria** (identificador único que nunca falta). Las tablas se enlazan copiando esa clave en otra tabla como **clave ajena**.

Imagina diseñar el catálogo de una plataforma de cine. Cada película tiene un solo director, aunque un mismo director puede rodar muchas películas. En cambio, en una película actúan varios actores y cada actor participa en varias películas interpretando un personaje distinto. Guardar una columna «actor» dentro de la tabla de películas no funciona porque solo cabe un valor por casilla. El diagrama ER hace visible ese patrón y señala al instante cuándo crear una tabla intermedia.

> [!important] Invariante central
> La forma de una relación en las tablas finales depende de cuántas copias máximas se conecten entre sí. Un vínculo «uno a muchos» se resuelve añadiendo una clave ajena en el lado de «muchos». En cambio, un vínculo «muchos a muchos» exige siempre una tabla nueva propia.

## Formalismo Canónico

El diseño completo de una base de datos relacional mediante el modelo ER se divide en tres fases secuenciales:

- **Fase A (análisis):** estudiar el problema real para decidir qué son objetos independientes (**entidades**), qué son características (**atributos**) y qué son asociaciones (**relaciones**).
- **Fase B (diagrama ER):** dibujar el esquema gráfico con notación estándar, indicando claves y cardinalidades.
- **Fase C (transformación):** aplicar reglas fijas al diagrama ER para obtener los esquemas de tablas del modelo relacional, especificando luego el tipo de dato (**dominio**) de cada atributo.

### 1. Piezas del diagrama Entidad-Relación

En la notación clásica propuesta por Peter Chen (cajas, óvalos y rombos) usada en el curso, cada símbolo tiene un papel preciso:

- **Entidad (rectángulo):** objeto o concepto distinguible del mundo real, por ejemplo `alumno`, `asignatura` o `pelicula`.
- **Atributo (óvalo):** propiedad que describe una entidad o una relación, por ejemplo `titulo`, `fecha` o `nota`. Solo se incluyen los atributos relevantes. En cada entidad se subraya su **clave** (conjunto mínimo que la identifica de forma única). Aunque no siempre se dibuje, cada atributo tiene un dominio definido (entero, texto, año).
- **Relación ER (rombo; en inglés *relationship*, distinta de la tabla o *relation*):** asociación entre dos o más entidades. A diferencia de [[modelo-relacional-y-claves]], aquí «relación» no significa «tabla», sino el vínculo entre cajas. Puede tener atributos propios, como `nota` y `nc` (número de convocatorias) en `cursa` entre `alumno` y `asignatura`.

Según cuántas entidades une un rombo, la relación es:
- **Binaria** (2 entidades), como `cursa` entre `alumno` y `asignatura`.
- **Ternaria** (3 entidades), como `se_matricula` entre `alumno`, `titulacion` y `centro`.
- **$n$-aria** ($n$ entidades) en el caso general.

Una misma entidad puede participar en varios rombos. Además, entre dos entidades pueden existir relaciones distintas (por ejemplo, un alumno `cursa` una asignatura y también `usa_moodle` de esa asignatura).

### 2. Cardinalidad en el modelo ER

> [!note] Tipos de cardinalidad binaria
> En el modelo ER, la **cardinalidad** fija cuántos ejemplares de una entidad $B$ se asocian como máximo con uno de $A$. Se usan $N$ y $M$ para indicar «varios»:
> - **`1:1` (uno a uno):** cada ejemplar de $A$ se asocia como máximo con uno de $B$, y viceversa. Ejemplo: un `centro` universitario `esta_en` una única `sede`, y esa `sede` aloja un único `centro`.
> - **`1:N` o `N:1` (uno a muchos):** un ejemplar de $A$ puede asociarse con varios de $B$, pero cada ejemplar de $B$ se asocia como máximo con uno de $A$. Ejemplo: una `titulacion` `tiene` muchas `asignaturas` (`1:N`), o muchas `peliculas` las `dirige` un único `director` (`N:1`).
> - **`N:M` (muchos a muchos):** un ejemplar de $A$ se asocia con varios de $B$, y cada ejemplar de $B$ también puede asociarse con varios de $A$. Ejemplo: muchos `alumnos` están `matriculados` en muchas `asignaturas`, y muchos `actores` `actuan` en muchas `peliculas`.

### 3. Reglas de transformación al esquema relacional (Fase C)

Una vez validado el diagrama ER, la conversión a tablas sigue tres pasos ordenados:

1. **Entidades a tablas:** cada rectángulo se transforma en una tabla con sus atributos como columnas.
2. **Asegurar claves primarias:** toda tabla debe tener una clave primaria. Si una entidad no tiene atributo único natural, se añade un código numérico artificial (como `id_p`). Así distinguimos dos películas con igual título.
3. **Relaciones según cardinalidad:** cada rombo se traduce aplicando la tabla siguiente:

| Cardinalidad ER | Tablas resultantes | Dónde van las claves ajenas | Dónde van los atributos propios del rombo |
|---|---|---|---|
| **`1:N` (o `N:1`)** | Solo las dos tablas de las entidades | En la tabla del lado **`N`**, apuntando a la clave primaria del lado `1` | En la tabla del lado **`N`** |
| **`N:M`** | Las dos tablas de entidades **más una tabla puente** nueva | En la tabla puente, una clave ajena hacia cada entidad participante | En la **tabla puente** |
| **`1:1`** | Opción A: dos tablas (como caso particular de `1:N`). Opción B: **una sola tabla** fusionada | En A, clave ajena en una de las dos tablas; en B no hace falta clave ajena | En la tabla elegida (opción A) o en la tabla única (opción B) |

En una tabla puente `N:M`, las claves ajenas juntas suelen formar la clave primaria compuesta. Esto funciona siempre que una misma pareja no pueda repetirse.

### 4. Ejemplo resuelto: de cine ER a cuatro tablas relacionales

Partimos del escenario de cine con tres entidades (`pelicula`, `actor`, `director`). Tiene dos relaciones: `dirige` (`N:1`, un director dirige varias películas) y `actua` (`N:M`, con el atributo propio `personaje`).

```mermaid
flowchart LR
    P["pelicula"] ---|"N"| D_REL{"dirige (N:1)"}
    D_REL ---|"1"| DIR["director"]
    P ---|"N"| A_REL{"actua (N:M)"}
    A_REL ---|"M"| ACT["actor"]
    PERS(["personaje"]) --- A_REL
    T(["titulo"]) --- P
    F(["fecha"]) --- P
    NOM(["nom_ap"]) --- ACT
    GEN(["genero"]) --- ACT
    ND(["nombre"]) --- DIR
    NAC(["nacionalidad"]) --- DIR

    classDef ent fill:#1e293b,stroke:#ec4899,color:#f8fafc,stroke-width:2px;
    classDef rel fill:#3b0764,stroke:#c084fc,color:#f8fafc,stroke-width:1.5px;
    classDef attr fill:#0f172a,stroke:#64748b,color:#e2e8f0,stroke-width:1px;
    class P,DIR,ACT ent;
    class D_REL,A_REL rel;
    class PERS,T,F,NOM,GEN,ND,NAC attr;
```

Aplicando los tres pasos de la Fase C:

1. **Entidades a tablas:** obtenemos `pelicula(titulo, fecha)`, `actor(nom_ap, genero)` y `director(nombre, nacionalidad)`.
2. **Claves primarias:** como los nombres o títulos pueden repetirse, añadimos claves artificiales enteras: `id_p`, `id_a` e `id_d`.
3. **Transformar `dirige` (`N:1`):** el lado `N` es `pelicula`, así que añadimos `id_d` como clave ajena dentro de `pelicula`.
4. **Transformar `actua` (`N:M`):** creamos la tabla puente `actua` con las claves ajenas `id_a` e `id_p` y el atributo propio `personaje`.

Los esquemas finales con dominios quedan así (con claves primarias subrayadas en la práctica y claves ajenas apuntando a ellas):

- `pelicula(id_p: entero, titulo: texto, fecha: año, id_d: entero)` — `id_d` es clave ajena a `director.id_d`.
- `actor(id_a: entero, nom_ap: texto, genero: texto)`.
- `director(id_d: entero, nombre: texto, nacionalidad: texto)`.
- `actua(id_a: entero, id_p: entero, personaje: texto)` — `id_a` referencia a `actor.id_a` e `id_p` a `pelicula.id_p`.

Este extracto muestra las cinco películas enlazadas a sus directores y parte de la tabla puente `actua`. Ben Affleck aparece tanto en `actor` como en `director` con sus propios identificadores. Leonardo DiCaprio figura dos veces en `actua` porque participa en dos películas:

| `pelicula`: `id_p` | `titulo` | `fecha` | `id_d` |
|---:|---|---:|---:|
| 1 | Ocho apellidos vascos | 2014 | 5 (`E. Martinez-Lazaro`) |
| 2 | El lobo de Wall Street | 2013 | 2 (`M. Scorsese`) |
| 3 | Argo | 2012 | 4 (`Ben Affleck`) |
| 4 | El gran Gatsby | 2013 | 3 (`Baz Luhrmann`) |
| 5 | Lo imposible | 2012 | 1 (`J.A. Bayona`) |

| `actua`: `id_a` | `id_p` | `personaje` |
|---:|---:|---|
| 2 (`DiCaprio`) | 2 (`El lobo de Wall Street`) | Jordan Belfort |
| 2 (`DiCaprio`) | 4 (`El gran Gatsby`) | Jay Gatsby |
| 5 (`Ben Affleck`) | 3 (`Argo`) | Tony Mendez |

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes al diseñar y transformar diagramas ER
> - **Colocar la clave ajena en el lado `1`:** en la relación `N:1` entre `pelicula` y `director`, poner `id_p` en `director` obligaría a guardar una lista en una casilla. O bien obligaría a duplicar la fila del director. La clave ajena siempre viaja al lado **`N`**.
> - **Confundir los dos significados de *relación* y *cardinalidad*:** en ER, *relación* es un rombo y *cardinalidad* es `1:1`, `1:N` o `N:M`. En el modelo relacional, *relación* es una tabla y *cardinalidad* es su número de filas.
> - **Omitir atributos propios en el rombo:** en `actua`, `personaje` no pertenece solo al actor (cambia de película) ni solo a la película (tiene muchos personajes). Debe colgar del rombo para acabar en la tabla puente.
> - **Fusionar sin pensar una relación `1:1`:** agrupar dos entidades en una sola tabla ahorra cruces, pero solo conviene si ambas coexisten siempre. Si una es opcional, aparecen muchos valores `NULL` (casillas vacías o sin dato).

- **Entidad frente a atributo (decisión de la Fase A):** si un dato tiene propiedades propias o se repite en varias filas (como `director`), conviene modelarlo como **entidad** separada. Si es un rasgo simple y único (como `fecha`), basta un **atributo**.
- **Supuesto de la clave compuesta en `N:M`:** si un mismo actor interpreta **dos personajes distintos** en la misma película, `(id_a, id_p)` dejaría de ser único. Habría que añadir `personaje` a la clave primaria `(id_a, id_p, personaje)` o crear un identificador propio.
- **Límite del diagrama simplificado:** la notación básica usada aquí indica solo cardinalidades máximas (`1` o `N`). Los diseños profesionales añaden **cardinalidades mínimas** (`0` opcional o `1` obligatoria). También incluyen jerarquías de especialización (subtipos que heredan datos de una entidad general, como alumno de grado o de máster).
- **Relaciones ternarias:** si un rombo une tres entidades (como `alumno`, `titulacion` y `centro` en `se_matricula`), no siempre equivale a tres relaciones binarias separadas. En la transformación genera una tabla puente con tres claves ajenas.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** usa el modelo ER como puente didáctico entre el enunciado en lenguaje natural y las sentencias SQL para crear tablas (`CREATE TABLE`). Recalca la notación clásica de Chen (rectángulos, óvalos y rombos) y la regla de transformación en tres pasos.
- **Ingeniería del Software y diseño UML:** suele sustituir los diagramas ER de Chen por **diagramas de clases UML** (Lenguaje Unificado de Modelado) o notación *pata de gallo* (*crow's foot*). Estas notaciones expresan multiplicidades exactas (`0..1`, `1..*`, donde `*` significa «muchos») de forma más compacta.
- **Bases de datos avanzadas:** completa este paso con **normalización** (primera, segunda y tercera forma normal: 1FN, 2FN y 3FN). Estas reglas comprueban si un esquema relacional sufre anomalías al insertar, actualizar o borrar datos.

## Conceptos Relacionados

- [[modelo-relacional-y-claves]] — Define las tablas, tuplas, claves primarias, claves ajenas y la regla de atomicidad que constituyen el destino de la transformación ER.
- [[lenguaje-sql-definicion-y-consultas]] — Convierte los esquemas obtenidos tras la Fase C en tablas ejecutables con `CREATE TABLE`, `PRIMARY KEY` y `FOREIGN KEY`, y permite cruzarlas con las consultas `SELECT`.
- [[map-ftel]] — Ubica el diseño conceptual ER y su paso al modelo relacional dentro del bloque de bases de datos de Fundamentos de los Sistemas Telemáticos.

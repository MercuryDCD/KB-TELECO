---
area: computacion-y-software
subarea: bases-de-datos
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - SQL
  - Structured Query Language
  - MySQL
  - DDL
  - DML
  - CREATE TABLE
  - SELECT
  - INSERT
  - UPDATE
  - DELETE
  - CHARSET
  - COLLATION
  - funciones de agregación SQL
prerequisites:
  - "[[modelo-relacional-y-claves]]"
  - "[[codificacion-de-caracteres-ascii-y-unicode]]"
updated: 2026-12-30
---

# Lenguaje SQL: Definición y Consultas

Una vez diseñados los esquemas ([[modelo-entidad-relacion-y-transformacion]]) y las reglas del [[modelo-relacional-y-claves]], hace falta un lenguaje para dar órdenes al gestor. **SQL** (*Structured Query Language*) es el estándar oficial para ello (ANSI, Instituto Nacional Estadounidense de Estándares). Funciona en gestores como MySQL, PostgreSQL u Oracle. Además, traduce las operaciones básicas de crear, leer, actualizar y borrar datos vistas en [[patron-mvc-y-primitivas-crud]] a almacenamiento permanente.

## Intuición e Invariante

SQL permite definir la forma de las tablas, modificar sus filas y hacer preguntas combinando datos de varias tablas a la vez. A diferencia de un lenguaje de programación tradicional, en SQL dices **qué** resultado quieres obtener, no qué bucles debe ejecutar la máquina para encontrarlo.

Antes de escribir SQL conviene recordar dos piezas previas. Del [[modelo-relacional-y-claves]] heredamos que cada tabla tiene columnas con tipo fijo y una **clave primaria** (identificador único que nunca queda vacío). También hereda **claves ajenas** (columnas que apuntan a la clave primaria de otra tabla). De [[codificacion-de-caracteres-ascii-y-unicode]] recordamos que las letras se guardan como números según una tabla acordada (como ASCII o UTF-8).

Imagina pedir un listado en una biblioteca con tres archivadores: alumnos, asignaturas y matrículas. En lugar de detallar pasos («abre el primer cajón, apunta el DNI, abre el segundo…»), entregas una ficha con condiciones. Pides: «los nombres de quienes cursan asignaturas del segundo semestre, ordenados alfabéticamente». El gestor decide internamente cómo leer los archivos y devolverte la tabla exacta.

> [!important] Invariante central
> SQL es un lenguaje **declarativo**: separa la descripción lógica de los datos que necesitas de la estrategia física de búsqueda. Toda consulta de lectura devuelve una nueva tabla virtual formada por filas y columnas, sin modificar las tablas almacenadas.

## Formalismo Canónico

Las sentencias SQL no distinguen entre mayúsculas y minúsculas en sus palabras clave y terminan en punto y coma (`;`). Por costumbre se escriben en mayúsculas para facilitar la lectura. Las cadenas de texto y fechas van entre comillas simples (`'...'`) o dobles (`"..."`), mientras que los números van sin comillas.

Usaremos la base de datos académica de ejemplo con tres esquemas: `alumno(dni, nom_apell, login, edad, grupo)`, `asignatura(siglas, nombre, creditos, semestre)` y `matriculado(dni, siglas, nota, nc)` (donde `nc` es el número de convocatorias).

### 1. Tipos de datos y codificación de texto

Cada columna declara un **dominio** (tipo SQL) que acota sus valores válidos. Los tipos básicos más habituales en MySQL son:

| Tipo SQL | Qué almacena | Ejemplo de literal |
|---|---|---|
| `INT` | Números enteros | `23`, `-509` |
| `FLOAT`, `REAL`, `DOUBLE` | Números con parte decimal o notación científica | `49.95`, `-0.0015`, `1.5E-3` |
| `CHAR(n)` | Texto de longitud **fija** de `n` caracteres (rellena con espacios si sobra); `CHAR` equivale a `CHAR(1)` | `'FTEL'`, `'A'` |
| `VARCHAR(n)` | Texto de longitud **variable** hasta `n` caracteres | `'Ana Sanz'` |
| `YEAR` | Año de cuatro dígitos | `'2012'` |
| `DATE` | Fecha en formato `aaaa-mm-dd` | `'2015-12-31'` |
| `TIME` | Hora en formato `hh:mm` o `hh:mm:ss` | `'16:30'`, `'23:59:59'` |
| `DATETIME` | Fecha y hora juntas | `'2015-12-31 23:59:59'` |

Al guardar y comparar texto, MySQL distingue dos ajustes independientes (relacionados con [[codificacion-de-caracteres-ascii-y-unicode]]):

- **`CHARACTER SET` (`CHARSET`):** juego de caracteres para guardar textos y enviarlos entre servidor y cliente. Ejemplos habituales son ASCII, Latin-1 (lenguas de Europa occidental) o UTF-8.
- **`COLLATION`:** reglas concretas para comparar y ordenar cadenas dentro de ese juego. Resuelve preguntas como si `'Jose Garcia'` equivale a `'JOSE GARCIA'` o a `'José García'`, y si `'Charo'` va antes o después de `'Clara'`.

Si no se especifican al crear la base de datos o la tabla, MySQL aplica sus valores por defecto.

### 2. Definición de datos (DDL): crear, inspeccionar y borrar tablas

El subconjunto **DDL** (*Data Definition Language*, lenguaje de definición de datos) gestiona la estructura de bases de datos y tablas:

```sql
SHOW DATABASES;              -- Lista las bases de datos existentes
CREATE DATABASE ejemplo;     -- Crea una base de datos nueva
USE ejemplo;                 -- Selecciona sobre qué base de datos trabajar
DROP DATABASE ejemplo;       -- Borra la base de datos completa
```

Para crear tablas se usa `CREATE TABLE` indicando columnas, clave primaria y claves ajenas. También admite restricciones opcionales: `NOT NULL` (prohíbe casillas vacías) y `DEFAULT` (asigna un valor automático si falta el dato). Las tablas referenciadas deben existir **antes** que la tabla que las referencia:

```sql
CREATE TABLE alumno (
  dni CHAR(9),
  nom_apell VARCHAR(50) NOT NULL,
  login CHAR(10),
  edad INT,
  grupo CHAR(3) DEFAULT 'G11',
  PRIMARY KEY (dni)
);

CREATE TABLE asignatura (
  siglas CHAR(4),
  nombre VARCHAR(50) NOT NULL,
  creditos REAL,
  semestre INT,
  PRIMARY KEY (siglas)
);

CREATE TABLE matriculado (
  dni CHAR(9),
  siglas CHAR(4),
  nota REAL,
  nc INT,
  PRIMARY KEY (dni, siglas),
  FOREIGN KEY (dni) REFERENCES alumno(dni),
  FOREIGN KEY (siglas) REFERENCES asignatura(siglas)
);
```

Aquí `matriculado` usa una clave primaria **compuesta** `(dni, siglas)` para impedir que un mismo alumno tenga dos filas para la misma asignatura. Otras sentencias DDL útiles para inspeccionar o cambiar estructuras son:

| Sentencia DDL | Efecto |
|---|---|
| `SHOW TABLES;` | Lista las tablas de la base de datos seleccionada |
| `DESCRIBE alumno;` | Muestra columnas, tipos, si permite valores vacíos, claves y valores por defecto |
| `ALTER TABLE t ADD ...` / `DROP c` / `CHANGE ...` | Añade columnas o claves ajenas, elimina columnas o cambia su nombre y tipo |
| `TRUNCATE t;` | Vacía todas las filas de `t` pero conserva su estructura |
| `DROP TABLE t1, t2;` | Elimina por completo las tablas indicadas y sus datos |

### 3. Manipulación de datos (DML): insertar, actualizar y borrar filas

El subconjunto **DML** (*Data Manipulation Language*, lenguaje de manipulación de datos) altera los datos actuales (las *instancias*) sin cambiar la estructura fija (el *esquema*). Equivale a crear, editar y borrar en el patrón [[patron-mvc-y-primitivas-crud]]. Aquí `NULL` indica un dato desconocido o ausente:

```sql
-- Insertar filas respetando el orden de columnas del esquema
INSERT INTO alumno VALUES ('76543218', 'Juan Saez', 'jsaez', NULL, 'G17');
INSERT INTO alumno VALUES ('36781234', 'Ivan Ruiz', 'iruiz', 19, DEFAULT);

-- Reemplazar: si la clave primaria ya existe la sustituye; si no, inserta
REPLACE INTO matriculado VALUES ('76543218', 'FTEL', 6.6, 1);

-- Actualizar filas que cumplan una condición
UPDATE alumno SET edad = 21 WHERE dni = '76543218';
UPDATE alumno SET grupo = 'G11' WHERE grupo = 'G16';

-- Borrar filas que cumplan una condición
DELETE FROM alumno WHERE nom_apell = 'Eva Alba';
```

> [!note] Diferencia entre `INSERT` y `REPLACE`
> Si ya existe una fila con la misma clave primaria, `INSERT` falla para proteger la unicidad. En cambio, `REPLACE` (propio de MySQL) borra la fila previa e inserta la nueva en un solo paso.

### 4. Consultas con `SELECT`, filtros, orden y agregación

La sentencia `SELECT` lee información sin alterar las tablas originales. Su sintaxis básica es:

```sql
SELECT columnas_o_expresiones
FROM tabla1 [, tabla2, ...]
[WHERE condicion]
[ORDER BY campo1 [, campo2, ...]];
```

El carácter `*` selecciona todas las columnas. Con `WHERE` se filtran filas usando comparaciones (`=`, `<`, `>`, etc.) y operadores lógicos (`AND`, `OR`). Con `ORDER BY` se ordena el resultado:

```sql
-- Todas las filas y columnas de alumno
SELECT * FROM alumno;

-- Proyección de columnas y ordenación por dos criterios
SELECT semestre, nombre, creditos
FROM asignatura
ORDER BY creditos, semestre;

-- Filtro con operadores lógicos
SELECT dni FROM alumno
WHERE grupo = 'G11' OR grupo = 'G12';
```

SQL incluye además **funciones de agregación**, que resumen una columna entera en un único número:

| Función | Resultado | Ejemplo |
|---|---|---|
| `SUM(col)` | Suma de los valores de `col` | `SELECT SUM(creditos) FROM asignatura;` |
| `COUNT(col)` | Número de valores no `NULL` en `col` | `SELECT COUNT(dni) FROM alumno;` |
| `MAX(col)` / `MIN(col)` | Valor máximo o mínimo de `col` | `SELECT MAX(nota) FROM matriculado;` |
| `AVG(col)` | Media aritmética de los valores no `NULL` | `SELECT AVG(nota) FROM matriculado;` |

### 5. Consultas multitabla (cruce por claves)

Cuando el dato buscado está repartido en varias tablas, se listan todas en `FROM`. Luego se exige en `WHERE` que cada clave ajena coincida con su clave primaria correspondiente (**reunión** o *join* por igualdad). Si dos tablas comparten nombre de columna (como `dni` o `siglas`), se antepone el nombre de la tabla con un punto (`alumno.dni`).

**Ejemplo resuelto:** obtener en orden alfabético los nombres de los alumnos matriculados en asignaturas del segundo semestre, y luego calcular cuántos créditos cursa `Ana Sanz`.

```sql
SELECT nom_apell
FROM alumno, matriculado, asignatura
WHERE semestre = 2
  AND asignatura.siglas = matriculado.siglas
  AND matriculado.dni = alumno.dni
ORDER BY nom_apell;

SELECT SUM(creditos)
FROM alumno, matriculado, asignatura
WHERE nom_apell = 'Ana Sanz'
  AND matriculado.dni = alumno.dni
  AND asignatura.siglas = matriculado.siglas;
```

Según los datos de ejemplo, `Ana Sanz` cursa `ALGE` (6 créditos, semestre 1) e `INEL` (4,5 créditos, semestre 2). Por su parte, `Sol Diaz` cursa `PRG` (6 créditos, semestre 2). La primera consulta devuelve `Ana Sanz` y `Sol Diaz`, y la segunda devuelve `10.5`.

## Trampas, Supuestos y Compromisos

> [!warning] Fallos peligrosos al ejecutar SQL
> - **Olvidar la cláusula `WHERE` en `UPDATE` o `DELETE`:** ejecutar `DELETE FROM alumno;` o `UPDATE alumno SET grupo = 'G11';` sin `WHERE` afecta a **todas** las filas sin pedir confirmación.
> - **Olvidar la condición de cruce en consultas multitabla:** listar dos tablas en `FROM` sin igualar sus claves en `WHERE` genera el **producto cartesiano** completo. Esto mezcla cada fila de la primera tabla con cada fila de la segunda, creando parejas sin sentido.
> - **Usar `=` con `NULL`:** comparar `WHERE edad = NULL` no devuelve las filas vacías porque lo desconocido no equivale a nada. En SQL se usa `IS NULL` o `IS NOT NULL`.

- **Orden de creación y borrado con claves ajenas:** no puedes crear `matriculado` antes que `alumno` y `asignatura`. Tampoco puedes borrar `alumno` con `DROP TABLE` ni vaciarla con `TRUNCATE TABLE` si `matriculado` apunta a ella. En MySQL (motor InnoDB), `DELETE FROM alumno` también falla si existen filas dependientes, salvo que se declare borrado en cascada (`ON DELETE CASCADE`).
- **`CHAR(n)` frente a `VARCHAR(n)`:** `CHAR(n)` ocupa siempre el mismo espacio y resulta útil para códigos fijos como `dni` o `siglas`. `VARCHAR(n)` ahorra espacio si la longitud varía mucho.
- **Comillas y portabilidad:** el estándar ANSI SQL reserva las comillas simples (`'...'`) para cadenas de texto. Aunque MySQL admite comillas dobles en su configuración básica, otros gestores (como PostgreSQL) las interpretan como nombres de columnas.
- **Inyección SQL en aplicaciones web:** construir una consulta concatenando texto del usuario directamente dentro de la cadena SQL permite alterar la orden y leer o borrar datos ajenos. En programas reales se usan consultas parametrizadas (el gestor separa orden y dato).

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** introduce SQL sobre MySQL para pasar de catálogos en memoria ([[patron-mvc-y-primitivas-crud]]) a aplicaciones web conectadas a una base de datos real. El cruce multitabla se formula con `FROM t1, t2 WHERE t1.clave_primaria = t2.clave_ajena`.
- **SQL estándar moderno y cursos avanzados:** suele preferir la sintaxis explícita `INNER JOIN ... ON` para separar los enlaces de los filtros. También añade `GROUP BY` (agrupar filas antes de agregar), `HAVING` (filtrar grupos), consultas anidadas (subconsultas) e índices (estructuras de búsqueda rápida).

## Conceptos Relacionados

- [[modelo-relacional-y-claves]] — Establece las definiciones de tabla, tupla, dominio, clave primaria, clave ajena, `NULL` y `DEFAULT` que SQL implementa de forma ejecutable.
- [[modelo-entidad-relacion-y-transformacion]] — Produce los esquemas de tablas y sus claves que luego se declaran con `CREATE TABLE`.
- [[patron-mvc-y-primitivas-crud]] — Conecta las operaciones básicas de una aplicación web (crear, leer, actualizar y borrar) con `INSERT`, `SELECT`, `UPDATE` y `DELETE`.
- [[codificacion-de-caracteres-ascii-y-unicode]] — Explica los juegos de caracteres (ASCII, Latin-1, UTF-8) que configuran `CHARSET` y condicionan la ordenación `COLLATION` en MySQL.
- [[map-ftel]] — Sitúa el lenguaje SQL como el cierre práctico del bloque de bases de datos en Fundamentos de los Sistemas Telemáticos.

---
area: computacion-y-software
subarea: programacion-y-web
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - MVC
  - Modelo-Vista-Controlador
  - Model-View-Controller
  - CRUD
  - primitivas CRUD
  - literales de objeto
  - arrays de objetos
prerequisites:
  - "[[html-css-xml-y-dom]]"
  - "[[javascript-tipos-variables-y-control]]"
updated: 2026-12-30
---

# Patrón MVC y Primitivas CRUD

En [[html-css-xml-y-dom]] vimos cómo cambiar una página web desde un evento usando el DOM (el árbol en memoria que representa el HTML). Si mezclas datos, etiquetas y lógica en el mismo bloque, el programa se vuelve difícil de ampliar. El patrón **MVC** (**Modelo-Vista-Controlador**) ordena ese código usando objetos y listas de JavaScript ([[javascript-tipos-variables-y-control]]). Sobre esa separación se construyen las siete operaciones básicas para crear, leer, actualizar y borrar datos (**CRUD**).

## Intuición e Invariante

El patrón MVC divide una aplicación interactiva en tres papeles. El **Modelo** guarda los datos, la **Vista** prepara la pantalla y el **Controlador** coordina cada acción del usuario. Las operaciones elementales (**primitivas**) CRUD estandarizan cómo consultar, añadir, editar y borrar elementos de ese modelo.

Imagina una biblioteca pequeña. El fichero de tarjetas con título, autor y año es el **modelo**. El cartel impreso que muestra la lista al público es la **vista**. El bibliotecario que recibe tu petición, consulta o cambia una tarjeta y actualiza el cartel es el **controlador**.

Cuando el bibliotecario añade una ficha nueva, no corrige la estantería a ojo: guarda el dato y rehace el cartel desde las tarjetas actuales. Así la pantalla nunca contradice a los datos.

> [!important] Invariante central
> La **fuente única de verdad** es el modelo. La vista nunca modifica datos por su cuenta; solo recibe datos y devuelve HTML. El controlador coordina cada evento: actualiza el modelo si hace falta y vuelve a pintar la vista.

## Formalismo Canónico

El patrón MVC fue propuesto por Trygve Reenskaug en 1979 para interfaces gráficas y se aplica igual en el navegador o en un servidor.

### 1. Datos estructurados en JavaScript: objetos y listas

Para representar colecciones reales (como un catálogo de películas), JavaScript combina dos estructuras:

- **Objeto literal (`{ clave: valor, ... }`):** objeto escrito directamente entre llaves para agrupar variables relacionadas (**propiedades**). Se leen y modifican con el operador punto (`.`).
- **Lista o *array* (`[e0, e1, ...]`):** colección ordenada e indexada (numerada por posición) desde `0` hasta `array.length - 1`, donde `length` es el total de elementos. Puede guardar objetos.

```js
let peliculas = [
  { titulo: "Superlópez", director: "Javier Ruiz Caldera", estreno: 2018 },
  { titulo: "E.T.", director: "Steven Spielberg", estreno: 1982 }
];
peliculas[1].titulo;                       // "E.T."
peliculas[1].titulo = "E.T. el extraterrestre";
```

Para gestionar una lista `a` usando una posición `i` y un elemento `e` se emplean cuatro operaciones:

| Operación | Sintaxis en JavaScript | Efecto sobre `a` |
|---|---|---|
| Leer o actualizar | `a[i]` / `a[i] = e` | Accede o sustituye el elemento en la posición `i` |
| Añadir al final | `a.push(e)` | Inserta `e` al final y aumenta `a.length` en `1` |
| Insertar en medio | `a.splice(i, 0, e)` | Inserta `e` en `i` (`0` = no borra nada) y desplaza los siguientes |
| Eliminar en `i` | `a.splice(i, 1)` | Borra `1` elemento en `i` y compacta los índices posteriores |

### 2. Ciclo MVC en el cliente

Cuando ocurre un evento en el navegador (cargar la página o pulsar un botón), el flujo sigue un orden fijo:

```mermaid
flowchart LR
    EVT["Evento del navegador<br/>(onload, onclick)"] --> CTRL["Controlador<br/>(coordina la respuesta)"]
    CTRL <-->|"lee / modifica"| MOD["Modelo<br/>(lista de objetos)"]
    CTRL <-->|"pasa datos /<br/>recibe HTML"| VIEW["Vista<br/>(genera HTML)"]
    CTRL -->|"escribe innerHTML"| DOM["DOM de la página<br/>(contenedor principal)"]
```

- **Modelo:** almacena los datos actuales de la aplicación (su **estado**, por ejemplo `peliculas`). No sabe nada de botones ni colores.
- **Vista:** función pura (solo transforma datos recibidos sin tocar nada fuera) que devuelve HTML usando plantillas entre acentos graves `` `...` `` con `${...}` ([[javascript-tipos-variables-y-control]]).
- **Controlador:** manejador de eventos que consulta o cambia el modelo y llama a la vista. Luego busca el bloque destino en el DOM y reemplaza su contenido con `document.getElementById("main").innerHTML` ([[html-css-xml-y-dom]]).

### 3. Las 7 primitivas CRUD de una interfaz web

Las siglas **CRUD** resumen cuatro familias sobre datos en memoria o permanentes (**persistentes**). Son **Create** (crear), **Read** (leer), **Update** (actualizar) y **Delete** (borrar). En una interfaz web de listas, tres familias se dividen en dos pasos: mostrar un formulario o detalle y aplicar el cambio. Esto produce **siete primitivas**:

| Familia | Primitiva | Acción sobre el recurso | Evento típico | Controlador | Vista |
|---|---|---|---|---|---|
| Read | **Index** | Muestra la lista completa | `onload`, botón *Volver* | `indexContr()` | `indexView(pelis)` |
| Read | **Show** | Muestra el detalle de un elemento | Clic en un título | `showContr(i)` | `showView(peli)` |
| Create | **New** | Muestra el formulario vacío de alta | Botón *Crear* | `newContr()` | `newView()` |
| Create | **Create** | Añade el nuevo elemento al modelo | Botón *Añadir* | `createContr()` | Redirige a *Index* o *Show* |
| Update | **Edit** | Muestra el formulario con datos actuales | Botón *Editar* | `editContr(i)` | `editView(i, peli)` |
| Update | **Update** | Guarda los cambios en el modelo | Botón *Actualizar* | `updateContr(i)` | Redirige a *Index* o *Show* |
| Delete | **Delete** | Elimina el elemento del modelo | Botón *Borrar* | `deleteContr(i)` | Redirige a *Index* |

Las primitivas **Create**, **Update** y **Delete** no suelen tener vista propia. Tras modificar el modelo, el controlador llama a `indexContr()` o `showContr(i)` para redibujar la pantalla con el estado al día.

### 4. Ejemplo resuelto mínimo: catálogo «Mis películas»

Este programa reúne modelo, vistas y controladores para listar, inspeccionar, añadir, editar y borrar películas en `<div id="main"></div>`.

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <title>Mis películas</title>
    <script>
      // MODELO (en memoria)
      let peliculas = [
        { titulo: "Superlópez", director: "Javier Ruiz Caldera", estreno: 2018 },
        { titulo: "E.T.", director: "Steven Spielberg", estreno: 1982 },
        { titulo: "Interstellar", director: "Christopher Nolan", estreno: 2014 }
      ];

      // VISTAS (reciben datos, devuelven HTML)
      function indexView(pelis) {
        let html = "<ul>";
        let i = 0;
        while (i < pelis.length) {
          html = html + `<li>
            <button onclick="showContr(${i})">${pelis[i].titulo}</button>
            <button onclick="editContr(${i})">Editar</button>
            <button onclick="deleteContr(${i})">Borrar</button>
          </li>`;
          i = i + 1;
        }
        return html + '</ul><button onclick="newContr()">Crear</button>';
      }

      function showView(peli) {
        return `<p><b>${peli.titulo}</b> (${peli.estreno}), dirigida por <b>${peli.director}</b>.</p>
          <button onclick="indexContr()">Volver</button>`;
      }

      function newView() {
        return `<p>Título: <input type="text" id="t"> Director: <input type="text" id="d"> Año: <input type="number" id="e"></p>
          <button onclick="createContr()">Añadir</button>
          <button onclick="indexContr()">Cancelar</button>`;
      }

      function editView(i, peli) {
        return `<p>Título: <input type="text" id="t" value="${peli.titulo}">
          Director: <input type="text" id="d" value="${peli.director}">
          Año: <input type="number" id="e" value="${peli.estreno}"></p>
          <button onclick="updateContr(${i})">Actualizar</button>
          <button onclick="indexContr()">Cancelar</button>`;
      }

      // CONTROLADORES (atienden eventos, actualizan modelo y vuelcan vista)
      function indexContr() {
        document.getElementById("main").innerHTML = indexView(peliculas);
      }
      function showContr(i) {
        if (i < 0 || i >= peliculas.length) return indexContr();
        document.getElementById("main").innerHTML = showView(peliculas[i]);
      }
      function newContr() {
        document.getElementById("main").innerHTML = newView();
      }
      function createContr() {
        peliculas.push({
          titulo: document.getElementById("t").value,
          director: document.getElementById("d").value,
          estreno: Number(document.getElementById("e").value)
        });
        indexContr();
      }
      function editContr(i) {
        if (i < 0 || i >= peliculas.length) return indexContr();
        document.getElementById("main").innerHTML = editView(i, peliculas[i]);
      }
      function updateContr(i) {
        if (i < 0 || i >= peliculas.length) return indexContr();
        peliculas[i] = {
          titulo: document.getElementById("t").value,
          director: document.getElementById("d").value,
          estreno: Number(document.getElementById("e").value)
        };
        showContr(i);
      }
      function deleteContr(i) {
        if (i < 0 || i >= peliculas.length) return indexContr();
        peliculas.splice(i, 1);
        indexContr();
      }
    </script>
  </head>
  <body onload="indexContr()">
    <h1>Mis películas</h1>
    <div id="main"></div>
  </body>
</html>
```

Cada controlador de cambio termina invocando un controlador de lectura (`indexContr` o `showContr`). Así el usuario nunca ve una lista desfasada.

## Trampas, Supuestos y Compromisos

> [!warning] Fallos típicos al implementar MVC con listas
> - **Índices desplazados tras `splice`:** si borras `peliculas[1]` con `splice(1, 1)`, el antiguo índice `2` pasa a ser `1`. Si no vuelves a dibujar `indexContr()` de inmediato, los botones existentes apuntarán a películas equivocadas.
> - **Datos volátiles en memoria:** una lista en JavaScript vive solo en la memoria temporal (**RAM**) de la pestaña. Al recargar la página se pierden todas las altas, ediciones y borrados.
> - **Mezclar vista y modelo:** leer `document.getElementById` dentro de una vista o modificar `peliculas` desde el HTML rompe la separación y complica reutilizar funciones.

- **Validación y campos vacíos:** el ejemplo mínimo no comprueba si el título está vacío ni si el año falta. Como `Number("")` devuelve `0`, un año vacío se guarda como `0` y no lo detecta `Number.isNaN` (comprobación de número inválido).
- **Inyección HTML y comillas:** escribir texto de usuario directo en `innerHTML` abre riesgo de **XSS** (ejecución de código malicioso en el navegador, vista en [[html-css-xml-y-dom]]). Además, un título con `"` rompe el atributo `value="..."` en `editView`.
- **Simplicidad frente a escalado:** usar el índice de la lista como identificador sirve en ejemplos de prueba. En sistemas reales se asignan identificadores únicos y estables que no cambian al borrar elementos.
- **Borrado accidental:** en aplicaciones reales, la primitiva *Delete* suele pedir confirmación antes de modificar el modelo para evitar pérdidas irreversibles.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** construye MVC entero en el navegador sin librerías externas. El siguiente bloque resuelve la volatilidad de la memoria usando bases de datos relacionales y **SQL** (lenguaje estándar para gestionar tablas). Sus equivalentes CRUD son `INSERT`, `SELECT`, `UPDATE` y `DELETE`.
- **Desarrollo web avanzado y servicios REST:** **REST** (estilo para exponer datos web con rutas y verbos estándar) lleva CRUD al protocolo web **HTTP** (`GET`, `POST`, `PUT`, `DELETE`). Por su parte, los navegadores modernos usan componentes reactivos (bloques que se actualizan solos al cambiar sus datos).

## Conceptos Relacionados

- [[html-css-xml-y-dom]] — Explica las etiquetas HTML, el árbol DOM (`getElementById`, `innerHTML`, `value`) y los eventos (`onload`, `onclick`) que usa cada controlador.
- [[javascript-tipos-variables-y-control]] — Define tipos básicos (números, texto y booleanos), variables con `let`, plantillas, funciones y bucles `while` usados en vistas y controladores.
- [[modelo-relacional-y-claves]] — Sustituye las listas volátiles en memoria por tablas persistentes con claves primarias y ajenas gestionadas por un SGBD.
- [[lenguaje-sql-definicion-y-consultas]] — Traduce las primitivas CRUD de una aplicación web a sentencias `INSERT`, `SELECT`, `UPDATE` y `DELETE` sobre bases de datos relacionales.
- [[map-ftel]] — Sitúa el patrón MVC y las operaciones CRUD dentro del bloque de plataforma web y bases de datos en Fundamentos de los Sistemas Telemáticos.

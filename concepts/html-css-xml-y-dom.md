---
area: computacion-y-software
subarea: programacion-y-web
secondary_areas: []
sources: [ftel]
status: seed
aliases:
  - HTML
  - HTML5
  - CSS
  - XML
  - DOM
  - Document Object Model
  - modelo de caja CSS
  - selectores CSS
  - eventos DOM
prerequisites:
  - "[[codificacion-de-caracteres-ascii-y-unicode]]"
  - "[[javascript-tipos-variables-y-control]]"
updated: 2026-12-30
---

# HTML, CSS, XML y el Modelo DOM

Las páginas web nacen como texto sin formato visual escrito con el estándar universal de caracteres Unicode ([[codificacion-de-caracteres-ascii-y-unicode]]). Un navegador necesita saber qué papel cumple cada parte, cómo dibujarla y cómo reaccionar a un clic. Para responder usa JavaScript (el lenguaje que ejecutan los navegadores, [[javascript-tipos-variables-y-control]]). Esta nota separa cuatro piezas. **HTML** estructura el contenido y **XML** ordena datos propios. **CSS** aplica el estilo y el **DOM** representa la página viva en memoria. Con ellas podrás construir aplicaciones interactivas organizadas con [[patron-mvc-y-primitivas-crud]].

## Intuición e Invariante

Un documento HTML describe qué es cada trozo de texto mediante marcas, como etiquetas pegadas en un guion. CSS actúa como un maquetador que decide colores, fuentes y espacios sin tocar ese texto. El DOM es el plano vivo en memoria que usa JavaScript para leer y cambiar lo que ves en pantalla.

Piensa en la ficha técnica de un libro impreso. El contenido dice qué texto es el título, qué párrafo va primero y qué nota es un enlace. Una plantilla de diseño aparte indica que los títulos van en negrita y en azul. Si un editor cambia el texto en la página abierta, actualiza un árbol de fichas en memoria.

Cuando dos programas distintos intercambian esa misma información —sin dibujarla para personas—, convienen etiquetas propias de cada ámbito o aplicación. Ese papel lo cumple XML.

> [!important] Invariante central
> La web separa **estructura** (HTML), **presentación** (CSS) y **comportamiento** (JavaScript mediante el DOM). Si un cambio afecta solo al aspecto visual, no debería exigir reescribir el contenido.

## Formalismo Canónico

Un **lenguaje de marcado** delimita partes de un texto plano usando **etiquetas** (marcas entre `<` y `>`). El navegador lee esas marcas junto con hojas de estilo y guiones (*scripts*) para dibujar cajas visuales interactivas.

### 1. HTML5: estructura y marcas básicas

En **HTML** (*HyperText Markup Language*), la mayoría de elementos abren con `<marca>` y cierran con `</marca>`. Pueden llevar **atributos** (`nombre="valor"`) en la marca de apertura para añadir opciones.

El siguiente esqueleto muestra la estructura mínima de una página **HTML5** (la versión actual del lenguaje):

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <title>Ejemplo</title>
    <link rel="stylesheet" href="estilo.css">
  </head>
  <body>
    <h1>Título principal</h1>
    <p>Texto con <a href="https://es.wikipedia.org">enlace</a>.</p>
  </body>
</html>
```

- `<!DOCTYPE html>` activa el modo estándar HTML5; omitirlo puede activar modos antiguos de compatibilidad.
- `<head>` guarda datos invisibles sobre el documento (**metadatos**). Incluye el título (`<title>`), la codificación **UTF-8** (Unicode en bytes) y los enlaces a hojas CSS (`<link>`).
- `<body>` contiene todo lo visible en la ventana.

Las etiquetas HTML no distinguen mayúsculas de minúsculas (`<body>` equivale a `<BODY>`). Además, varios espacios seguidos o saltos de línea cuentan como un único espacio al mostrarse. Los comentarios se escriben como `<!-- comentario -->`.

| Grupo | Marcas frecuentes | Función principal |
|---|---|---|
| Texto y jerarquía | `<h1>`–`<h6>`, `<p>`, `<b>`, `<i>` | Títulos (de mayor a menor nivel), párrafos, negrita y cursiva |
| Listas | `<ul>`, `<ol>`, `<li>` | Lista con viñetas (`ul`), numerada (`ol`) y cada elemento (`li`) |
| Recursos y enlaces | `<a href="URL">`, `<img src="URL" alt="...">` | Hiperenlace e imagen con dirección web (URL) absoluta o relativa |
| Agrupación genérica | `<div>`, `<span>` | Contenedor en bloque (nueva línea) o en línea (sin salto) |
| Interacción | `<input type="text">`, `<button>`, `<script>` | Caja de texto, botón pulsable y código JavaScript incrustado |

- **Direcciones web (URL):** una URL **absoluta** incluye el camino completo (por ejemplo, empezando por `https://`). Una **relativa** parte de la carpeta donde está la página actual. En `<img>`, el atributo `alt` aporta un texto alternativo si la imagen falla o la lee un lector de pantalla.
- **Agrupación limpia:** `<div>` y `<span>` no cambian el aspecto por sí solos. Se combinan con `class` (etiqueta reutilizable en varios elementos) o `id` (identificador **único** en toda la página).
- **Preferencia semántica:** hoy se evita usar `<b>` o `<i>` solo para decorar. Conviene marcar la función del texto con `<span>` o etiquetas con significado y dar el estilo en CSS.

### 2. XML: marcado extensible para datos

Mientras HTML usa etiquetas fijas pensadas para dibujar páginas, **XML** (*eXtensible Markup Language*) permite inventar etiquetas propias para describir datos estructurados. Cada sistema decide qué nombres representan sus campos.

```xml
<?xml version="1.0" encoding="utf-8"?>
<catalogo>
  <pelicula id="1">
    <titulo>E.T.</titulo>
    <estreno>1982</estreno>
  </pelicula>
</catalogo>
```

| Rasgo | HTML5 | XML |
|---|---|---|
| Objetivo principal | Estructurar documentos que dibuja un navegador | Representar e intercambiar datos estructurados |
| Vocabulario de etiquetas | Fijo (`<p>`, `<img>`, `<div>`, ...) | Definido por cada usuario o estándar |
| Mayúsculas / minúsculas | Insensible (`<p>` = `<P>`) | Sensible (`<titulo>` ≠ `<Titulo>`) |
| Cierre y raíz | Admite marcas sin cierre (`<img>`, `<meta>`) | Exige cerrar todo (o usar `<et/>`, etiqueta autocerrada) y **una sola raíz** |
| Comillas en atributos | Flexibles en casos simples | Siempre obligatorias (`id="1"`) |

Una **raíz** es la única etiqueta exterior que envuelve a todas las demás (en el ejemplo, `<catalogo>`). Un fichero XML que cumple todas esas reglas sintácticas se llama **bien formado**. Cualquier programa puede leerlo como un árbol sin adivinar dónde termina cada campo.

### 3. CSS: estilo separado y modelo de caja

**CSS** (*Cascading Style Sheets*, hojas de estilo en cascada) define el aspecto visual de los elementos HTML. Conviene escribirlo en un fichero `.css` externo, aunque también admite bloques `<style>` en `<head>` o el atributo `style` en una etiqueta.

> [!note] Sintaxis y selectores básicos de CSS
> ```css
> selector { propiedad1: valor1; propiedad2: valor2; }
> ```
> - **Universal (`*`):** aplica a todos los elementos de la página.
> - **Por etiqueta (`h1`, `img`, `a`):** selecciona todas las marcas de ese tipo.
> - **Por clase (`.texto`):** selecciona todos los elementos con `class="texto"`.
> - **Por identificador (`#i1`):** selecciona el único elemento con `id="i1"`.
> - **Agrupación (`html, body`):** comparte la misma regla entre varios selectores.

Las propiedades visuales más frecuentes usan tres ingredientes sencillos:

- **Colores RGB:** mezclan rojo, verde y azul en **hexadecimal** (base 16 con dígitos `0–9` y letras `A–F`). `#RGB` usa un dígito por color primario (16 niveles, como `#FF0` amarillo). `#RRGGBB` usa dos dígitos (256 niveles, como `#65ced2` azul verdoso o `#e1e1e1` gris claro).
- **Medidas:** `px` fija píxeles exactos y `%` mide respecto al contenedor. `em` escala con el tamaño de fuente. En `font-size` toma la fuente del padre; en `padding`, `margin` o `width` usa la del propio elemento.
- **Tipografía y disposición:** `font-family: sans-serif` elige letra sin remates, `font-weight: bold` pone negrita, `font-style: italic` pone cursiva y `text-align: justify` justifica el párrafo. `display: block`, `width: 90%` y `margin: auto` centran horizontalmente un bloque más estrecho que su contenedor.

En CSS, **todo elemento HTML ocupa una caja rectangular** con cuatro capas concéntricas. De fuera hacia dentro son el margen exterior transparente (`margin`), el borde visible (`border`), el relleno interior (`padding`) y el contenido (`content`):

![[assets/html-css-xml-y-dom-modelo-caja.svg]]

### 4. El modelo DOM y los eventos en el navegador

Un **objeto** en JavaScript agrupa datos (**propiedades**) y funciones (**métodos**) accesibles con punto (`.`). Al leer una página HTML, el navegador construye en memoria un árbol de objetos llamado **DOM** (*Document Object Model*). Cada caja visual CSS corresponde a un nodo de ese árbol.

```mermaid
flowchart TD
    DOC["document"] --> HTML["html"]
    HTML --> HEAD["head"]
    HTML --> BODY["body"]
    HEAD --> TITLE["title"]
    HEAD --> META["meta"]
    BODY --> H2["h2 (id='titulo')"]
    BODY --> P["p"]
    P --> INPUT["input (id='n1')"]
    BODY --> BTN["button (onclick='cuadrado()')"]
```

La tabla resume las herramientas mínimas del objeto global `document` para leer y modificar la página cargada:

| Expresión DOM | Qué devuelve o modifica |
|---|---|
| `document.getElementById("titulo")` | Devuelve el objeto DOM del elemento con `id="titulo"` |
| `nodo.innerHTML` | Texto HTML **interno** (entre `<marca>` y `</marca>`) |
| `nodo.outerHTML` | Texto HTML **completo** (incluye las marcas de apertura y cierre) |
| `input.value` | Cadena de texto escrita actualmente en un cajetín `<input>` |

Un **evento** avisa de acciones externas: clic (`onclick`), tecla (`onkeypress`) o carga completa (`onload`, habitual en `<body>`). Al escribir `onclick="funcion()"` en una etiqueta, el navegador ejecuta esa función como **manejador de evento**.

### 5. Ejemplo resuelto mínimo: mini-calculadora

Este documento HTML une estructura, DOM y eventos para elevar al cuadrado o invertir un número. Usa `Number(...)` para convertir la cadena leída del cajetín en un número (también se logra con el operador unario `+` visto en [[javascript-tipos-variables-y-control]]).

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <title>Mini-calculadora</title>
    <script>
      function vaciar() {
        document.getElementById("n1").value = "";
      }
      function cuadrado() {
        let caja = document.getElementById("n1");
        if (caja.value.trim() === "") return;
        let x = Number(caja.value);
        caja.value = x * x;
      }
      function inverso() {
        let caja = document.getElementById("n1");
        if (caja.value.trim() === "") return;
        let x = Number(caja.value);
        caja.value = x === 0 ? "Error: división por cero" : 1 / x;
      }
    </script>
  </head>
  <body>
    <p>Número: <input type="text" id="n1" onclick="vaciar()"></p>
    <button onclick="cuadrado()">x²</button>
    <button onclick="inverso()">1/x</button>
  </body>
</html>
```

Al pulsar **x²** con `"16"` en la caja, `cuadrado()` lee `caja.value` y lo convierte al número `16`. Luego calcula `16 * 16` y escribe `256` de vuelta en la propiedad `value`.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes al combinar HTML, CSS y DOM
> - **Confundir `margin` con `padding`:** `padding` agranda el espacio **interior** y comparte el fondo del elemento; `margin` separa por **fuera** de forma transparente. Los navegadores añaden un margen por defecto a `body` que suele limpiarse con `html, body { margin: 0; }`.
> - **Repetir un `id` en la página:** el atributo `id` debe ser único; si se repite, `getElementById` solo devuelve el primero. Para estilos repetidos usa `class` y el selector `.nombre`.
> - **Tratar `input.value` como número:** `.value` devuelve **siempre** una cadena de texto (`string`). Con `*` o `/` JavaScript convierte automáticamente (coerción), pero con `+` concatena (`"5" + 1` da `"51"`). Además, `Number("")` devuelve `0` (no `NaN`); usa `trim()` para detectar cajas vacías y `type="number"` si deseas restringir la entrada en el navegador.
> - **Acceder al DOM antes de que exista:** si un `<script>` en `<head>` llama a `getElementById("fecha")` antes de leerse `<body>`, obtiene `null` (valor que indica «no encontrado»). Ejecuta ese código tras `onload` o mueve el `<script>` al final de `<body>`.

- **Seguridad con `innerHTML`:** insertar sin filtrar texto de usuarios en `innerHTML` permite ejecutar código ajeno en el navegador (*Cross-Site Scripting* o **XSS**). Para texto plano resulta más seguro `textContent`, que inserta caracteres literales sin interpretarlos como HTML.
- **Usabilidad de `onclick="vaciar()"`:** vaciar la caja al hacer clic impide editar una cifra errónea colocando el cursor en medio. En interfaces reales conviene un botón *Limpiar* separado.
- **HTML tolerante frente a XML estricto:** los navegadores intentan adivinar cierres faltantes en HTML, lo que oculta errores estructurales. Un analizador XML, en cambio, detiene la lectura al primer fallo de cierre o mayúsculas.

## Perspectivas del Grado y Archivo

- **Fundamentos de los Sistemas Telemáticos (FTEL):** introduce HTML5, CSS y el DOM separando contenido y maquetación junto con una mini-calculadora interactiva. Prepara la base para organizar aplicaciones cliente en JavaScript antes de abordar arquitectura y bases de datos.
- **Sistemas web y protocolos de red:** el navegador pide estos ficheros mediante **HTTP** (protocolo de comunicación web), que también transporta XML o **JSON** (formato ligero de texto para datos). En código moderno, los eventos suelen registrarse desde JavaScript con `addEventListener` (método para escuchar eventos sin mezclar código en atributos HTML).

## Conceptos Relacionados

- [[codificacion-de-caracteres-ascii-y-unicode]] — Explica la codificación UTF-8 declarada en `<meta charset="utf-8">` para mostrar acentos, eñes y símbolos sin caracteres rotos.
- [[javascript-tipos-variables-y-control]] — Detalla variables, funciones, conversión automática de tipos y consola interactiva sobre los que se apoyan los manejadores del navegador.
- [[arquitectura-von-neumann-arm-y-traductores]] — Clasifica HTML, XML y CSS como lenguajes declarativos de marcado y estilo frente a lenguajes de programación interpretados o compilados.
- [[patron-mvc-y-primitivas-crud]] — Usa el DOM y los eventos para separar datos, generación de HTML y control de interacciones en una aplicación web completa.
- [[protocolo-http-y-sistema-dns]] — Explica cómo el navegador traduce el nombre del servidor con el directorio DNS y descarga el HTML base junto con sus recursos mediante HTTP.
- [[map-ftel]] — Ubica esta nota dentro del bloque de plataforma web y bases de datos en el mapa de Fundamentos de los Sistemas Telemáticos.

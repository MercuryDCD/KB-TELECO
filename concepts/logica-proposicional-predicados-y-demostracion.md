---
area: matematicas
subarea: logica-y-estructuras-discretas
secondary_areas: []
sources: [algebra]
status: seed
aliases:
  - lógica proposicional
  - lógica de predicados
  - cuantificadores
  - métodos de demostración
  - árboles de refutación
  - reducción al absurdo
prerequisites: []
updated: 2026-12-20
---

# Lógica Proposicional, Predicados y Demostración

En el arranque de Matemáticas y Álgebra del grado necesitamos un lenguaje sin ambigüedades para expresar afirmaciones y deducir conclusiones seguras. La lógica formal cumple ese papel al separar la verdad de una frase de la estructura que la conecta con otras. Sobre esta base se construyen los conjuntos y las funciones en [[teoria-de-conjuntos-y-funciones]], paso previo a las estructuras algebraicas y al álgebra de Boole.

## Intuición e Invariante

Un razonamiento es válido cuando resulta imposible que todas sus premisas sean verdaderas y su conclusión sea falsa a la vez. La lógica formal garantiza esa solidez usando conectivos de verdad, expresiones de cantidad sobre un dominio y recetas ordenadas de prueba.

Imagina una alarma conectada a dos sensores: puerta y ventana. La frase «suena la alarma si se abre la puerta o se abre la ventana» combina dos hechos elementales. Cada hecho solo puede ser verdadero o falso, y la estructura funciona igual con afirmaciones matemáticas.

Considera la regla cotidiana: «si llueve, la calle se moja». Solo queda desmentida si llueve y la calle permanece seca. Si no llueve, la regla no se rompe aunque la calle esté mojada por un riego o siga seca. En matemáticas, toda implicación sigue exactamente esa tabla de cuatro casos.

El invariante central consiste en preservar la verdad de principio a fin. Cualquier paso válido transforma verdades conocidas en verdades nuevas sin dejar rendijas para un caso que las desmienta.

## Formalismo Canónico

Para formalizar enunciados partimos de frases indivisibles llamadas proposiciones y las combinamos mediante operadores de verdad. Cuando las afirmaciones hablan de individuos concretos, añadimos variables y expresiones de cantidad («para todo» o «existe»).

> [!note] Proposición y conectivos lógicos elementales
> Una **proposición** es un enunciado con contexto definido que solo puede ser verdadero ($\text{V}$, $\top$ o $1$) o falso ($\text{F}$, $\bot$ o $0$). Dadas dos proposiciones $P$ y $Q$:
> - **Negación ($\neg P$):** invierte el valor de verdad de $P$.
> - **Conjunción ($P \land Q$):** verdadera únicamente si $P$ y $Q$ son ambas verdaderas.
> - **Disyunción inclusiva ($P \lor Q$):** verdadera si al menos una de las dos es verdadera.
> - **Disyunción exclusiva ($P \veebar Q$ o $P \oplus Q$):** verdadera si exactamente una de las dos es verdadera.
> - **Implicación ($P \Rightarrow Q$):** solo es falsa si $P$ es verdadera y $Q$ es falsa. Aquí $P$ es condición **suficiente** (basta con $P$ para asegurar $Q$) y $Q$ es condición **necesaria** (no ocurre $P$ sin $Q$).
> - **Bicondicional ($P \Leftrightarrow Q$):** verdadera cuando $P$ y $Q$ comparten el mismo valor de verdad.

| $P$ | $Q$ | $\neg P$ | $P \land Q$ | $P \lor Q$ | $P \veebar Q$ | $P \Rightarrow Q$ | $P \Leftrightarrow Q$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\text{V}$ | $\text{V}$ | $\text{F}$ | $\text{V}$ | $\text{V}$ | $\text{F}$ | $\text{V}$ | $\text{V}$ |
| $\text{V}$ | $\text{F}$ | $\text{F}$ | $\text{F}$ | $\text{V}$ | $\text{V}$ | $\text{F}$ | $\text{F}$ |
| $\text{F}$ | $\text{V}$ | $\text{V}$ | $\text{F}$ | $\text{V}$ | $\text{V}$ | $\text{V}$ | $\text{F}$ |
| $\text{F}$ | $\text{F}$ | $\text{V}$ | $\text{F}$ | $\text{F}$ | $\text{F}$ | $\text{V}$ | $\text{V}$ |

Con dos proposiciones existen $4$ filas de entrada y $2$ salidas posibles por fila, es decir, $2^{2^2} = 2^4 = 16$ operadores binarios. Todos se expresan usando solo $\{\neg, \land, \lor\}$. Incluso basta un único operador universal: la barra de Sheffer ($P \mid Q \equiv \neg(P \land Q)$, puerta NAND o *No-Y*). Otro operador universal es la flecha de Peirce ($P \downarrow Q \equiv \neg(P \lor Q)$, puerta NOR o *No-O*).

Una fórmula es una **tautología** (ley lógica, $\top$) si siempre vale $\text{V}$, y una **contradicción** ($\bot$) si siempre vale $\text{F}$. En cualquier otro caso se llama **contingente**. Dos fórmulas son lógicamente equivalentes ($P \equiv Q$) cuando $P \Leftrightarrow Q$ es tautología, permitiendo sustituir una por otra.

> [!tip] Equivalencias y leyes lógicas esenciales
> Las siguientes identidades convierten expresiones complejas y validan los pasos deductivos clásicos:
> - **Involución y De Morgan:** $\neg(\neg P) \equiv P$, $\neg(P \land Q) \equiv \neg P \lor \neg Q$ y $\neg(P \lor Q) \equiv \neg P \land \neg Q$.
> - **Reducción y negación del condicional:** $(P \Rightarrow Q) \equiv (\neg P \lor Q)$ y $\neg(P \Rightarrow Q) \equiv P \land \neg Q$.
> - **Contraposición:** $(P \Rightarrow Q) \equiv (\neg Q \Rightarrow \neg P)$.
> - **Tercio excluso y no contradicción:** $P \lor \neg P \equiv \top$ («algo es cierto o su opuesto lo es») y $\neg(P \land \neg P) \equiv \top$.
> - **Modus ponens y modus tollens:** $\big((P \land (P \Rightarrow Q)) \Rightarrow Q\big) \equiv \top$ (afirmar $P$ fuerza $Q$) y $\big((\neg Q \land (P \Rightarrow Q)) \Rightarrow \neg P\big) \equiv \top$ (negar $Q$ fuerza negar $P$).

Un **argumento** con premisas $P_1, \dots, P_n$ y conclusión $Q$ es **válido** si toda **asignación** (elección de valores $\text{V}/\text{F}$) que cumple las premisas cumple $Q$. Formalmente, la implicación global debe ser una tautología:

$$
\big((P_1 \land P_2 \land \dots \land P_n) \Rightarrow Q\big) \equiv \top
$$

Si las premisas son incompatibles entre sí, su conjunción siempre vale $\bot$ y el argumento parte de **premisas inconsistentes**. Aunque la implicación global sigue siendo tautología (de una contradicción se deduce cualquier frase), no aporta información útil. Si todas las premisas pueden ser verdaderas mientras $Q$ resulta falsa, el argumento es una **falacia**.

La **lógica de predicados** fija primero un conjunto no vacío llamado **universo del discurso** $D$. Un **predicado** $P(x)$ asigna a cada objeto $x$ que pertenece a $D$ ($x \in D$) una proposición cuyo valor depende de $x$. Una variable sin cuantificar se llama **libre**; al ligarla con **cuantificadores** obtenemos una **proposición cerrada**:
- **Universal ($\forall x \in D,\, P(x)$):** verdadero si $P(x)$ se cumple para todo elemento de $D$.
- **Existencial ($\exists x \in D,\, P(x)$):** verdadero si al menos un elemento de $D$ satisface $P(x)$.
- **Existencia y unicidad ($\exists! x \in D,\, P(x)$):** verdadero si existe exactamente un elemento que cumple $P(x)$.

Al negar una sentencia cuantificada, el cuantificador cambia de tipo y la negación entra al predicado:

$$
\neg(\forall x\,P(x)) \equiv \exists x\,\neg P(x), \qquad \neg(\exists x\,P(x)) \equiv \forall x\,\neg P(x)
$$

$$
\neg(\exists! x\,P(x)) \equiv (\forall x\,\neg P(x)) \lor \big(\exists x,y\,(x \neq y \land P(x) \land P(y))\big)
$$

Cuando se anidan cuantificadores de distinto tipo, el orden importa: $\exists y\,\forall x\,P(x,y) \Rightarrow \forall x\,\exists y\,P(x,y)$ siempre es verdadera. Sin embargo, su **recíproca** (invertir antecedente y consecuente) falla: que cada persona cumpla años un día no implica que todos cumplan el mismo día.

Para probar teoremas sobre $\mathbb{N} = \{1, 2, 3, \dots\}$ u otros dominios se combinan ocho **estrategias de demostración**:
1. **Directa (hacia adelante):** parte de la hipótesis $A$ y encadena implicaciones hasta la tesis $B$.
2. **Analítica (hacia atrás):** parte de $B$ y retrocede con equivalencias hasta una verdad conocida.
3. **Por contraposición:** prueba la contrarrecíproca $\neg B \Rightarrow \neg A$ en lugar de $A \Rightarrow B$.
4. **Por reducción al absurdo:** supone $A \land \neg B$ y deriva una contradicción $R \land \neg R$.
5. **Por distinción de casos:** divide el dominio en casos finitos exhaustivos y verifica cada uno.
6. **Por contraejemplo:** refuta $\forall x\,P(x)$ exhibiendo un objeto $a \in D$ donde $\neg P(a)$ sea verdadero.
7. **Inducción simple:** prueba $P(1)$ y demuestra $P(m) \Rightarrow P(m+1)$ para concluir $\forall n \in \mathbb{N},\,P(n)$.
8. **Inducción fuerte:** prueba $P(1)$ y demuestra $\big(P(1) \land \dots \land P(m)\big) \Rightarrow P(m+1)$.

En lógica de predicados hay infinitos universos posibles y las tablas de verdad no bastan. El **método de refutación** (árboles semánticos) intenta construir un contraejemplo suponiendo que la fórmula raíz es **falsa** ($\text{F}$):
- **Reglas lineales:** expanden dentro de la misma rama. Por ejemplo, $P \land Q$ es $\text{V}$ añade $P$ es $\text{V}$ y $Q$ es $\text{V}$; $P \Rightarrow Q$ es $\text{F}$ añade $P$ es $\text{V}$ y $Q$ es $\text{F}$.
- **Reglas bifurcadas:** abren dos ramas alternativas. Por ejemplo, $P \lor Q$ es $\text{V}$ separa $P$ es $\text{V}$ de $Q$ es $\text{V}$. Del mismo modo, $P \Leftrightarrow Q$ es $\text{F}$ separa ($P$ V, $Q$ F) de ($P$ F, $Q$ V).
- **Reglas de instanciación:** $\exists x\,P(x)$ es $\text{V}$ o $\forall x\,P(x)$ es $\text{F}$ exigen un testigo concreto **nuevo** $a$. En cambio, $\forall x\,P(x)$ es $\text{V}$ o $\exists x\,P(x)$ es $\text{F}$ aplican a todo objeto **ya existente** en la rama.

Una proposición es **atómica** si no contiene conectivos ni cuantificadores. Si todas las ramas chocan en alguna atómica ($A$ es $\text{V}$ y $\text{F}$), la fórmula raíz es tautología. Si queda al menos una rama abierta tras agotar las reglas, sus valores atómicos forman un **contraejemplo explícito**.

```mermaid
flowchart TD
    R["Raíz (suponer F): ∃x(P(x)∧Q(x)) ⇔ (∃x P(x)) ∧ (∃x Q(x)) es F"] --> L["Rama 1: ∃x(P(x)∧Q(x)) es V<br/>y (∃x P(x)) ∧ (∃x Q(x)) es F"]
    R --> D["Rama 2: ∃x(P(x)∧Q(x)) es F<br/>y (∃x P(x)) ∧ (∃x Q(x)) es V"]
    L --> L1["Nuevo objeto a: P(a) es V, Q(a) es V"]
    L1 --> L2["∃x P(x) es F → P(a) es F"]
    L1 --> L3["∃x Q(x) es F → Q(a) es F"]
    L2 --> C1["Contradicción: P(a) V y F"]
    L3 --> C2["Contradicción: Q(a) V y F"]
    D --> D1["Nuevos objetos a y b: P(a) es V, Q(b) es V"]
    D1 --> D2["Instanciar ¬∃ en a y b:<br/>P(a)∧Q(a) es F y P(b)∧Q(b) es F"]
    D2 --> D3["Única rama abierta: P(a)=V, Q(a)=F,<br/>P(b)=F, Q(b)=V → Contraejemplo"]

    classDef primary fill:#1e293b,stroke:#38bdf8,color:#e2e8f0,stroke-width:1.5px;
    classDef warn fill:#4c0519,stroke:#fb7185,color:#ffe4e6,stroke-width:1.5px;
    classDef ok fill:#064e3b,stroke:#34d399,color:#d1fae5,stroke-width:1.5px;
    class R,L,D,L1,L2,L3,D1,D2 primary;
    class C1,C2 warn;
    class D3 ok;
```

**Ejemplo resuelto (desigualdad de Bernoulli):** sea $h > -1$. Probamos por inducción simple que $(1+h)^n \ge 1 + nh$ para todo $n \in \mathbb{N}$:
1. **Caso base ($n=1$):** se cumple $(1+h)^1 = 1 + 1\cdot h$, luego vale la igualdad.
2. **Paso inductivo:** suponemos $(1+h)^m \ge 1 + mh$ para un $m \ge 1$. Como $1+h > 0$, multiplicamos ambos lados sin invertir la desigualdad:

$$
(1+h)^{m+1} = (1+h)^m(1+h) \ge (1+mh)(1+h) = 1 + (m+1)h + mh^2 \ge 1 + (m+1)h
$$

El último paso es válido porque $mh^2 \ge 0$, cerrando la prueba para todo $n \ge 1$.

## Trampas, Supuestos y Compromisos

> [!warning] Errores frecuentes de razonamiento e inducción
> - **Falacia del recíproco y del inverso:** de $P \Rightarrow Q$ no se deduce la recíproca ($Q \Rightarrow P$) ni la inversa ($\neg P \Rightarrow \neg Q$). Solo equivale la contrarrecíproca $\neg Q \Rightarrow \neg P$.
> - **Implicación con premisa falsa:** si $P$ es falso, $P \Rightarrow Q$ siempre vale $\text{V}$ (de una falsedad sigue cualquier cosa). Para tener contenido real, verifica que la hipótesis pueda cumplirse.
> - **Distribución ilícita de cuantificadores:** $\forall x\,(P(x) \lor Q(x))$ **no** equivale a $(\forall x\,P(x)) \lor (\forall x\,Q(x))$, y $\exists x\,(P(x) \land Q(x))$ **no** equivale a $(\exists x\,P(x)) \land (\exists x\,Q(x))$.
> - **Caso base omitido en inducción:** demostrar $P(m) \Rightarrow P(m+1)$ sin probar $P(1)$ no demuestra nada (permite «probar» falsedades como $n = n+1$).

Otro fallo habitual en inducción ocurre al ampliar el rango en la transición de $m$ a $m+1$. Si el paso inductivo supone $m \ge 2$, debes verificar también $n = 2$ como base. En el método de refutación, introducir un objeto nuevo cuando toca reutilizar uno existente (o viceversa) invalida el árbol completo.

## Perspectivas del Grado y Archivo

- **Álgebra (ETSIT-UPM):** distingue implicación material ($A \Rightarrow B$), equivalencia lógica ($A \equiv B$) e inferencia sintáctica ($A \vdash B$, «de $A$ se deduce $B$»). Usa los árboles de refutación para decidir tautologías predicativas.
- **Cálculo y Análisis Real:** aplica la negación de cuantificadores anidados en definiciones $\varepsilon\text{-}\delta$ de límites y continuidad. También separa la dependencia $\forall\varepsilon\,\exists\delta$ de la uniformidad $\exists\delta\,\forall\varepsilon$.
- **Electrónica Digital y Arquitectura:** interpreta $\top/\bot$ como bits $1/0$. Los conectivos de Sheffer ($\mid$) y Peirce ($\downarrow$) corresponden a puertas universales NAND y NOR capaces de sintetizar cualquier circuito combinacional.

## Conceptos Relacionados

- [[teoria-de-conjuntos-y-funciones]] — Traduce los predicados y conectivos lógicos en pertenencia, especificación de subconjuntos e igualdad mediante doble inclusión.
- [[algebra-de-boole]] — Abstrae las leyes de conjunción, disyunción y negación (De Morgan y dualidad, entre otras) en una estructura válida también para conjuntos y bits.
- [[numeros-reales-supremo-y-cardinalidad]] — Aplica la inducción completa, los cuantificadores $\forall, \exists$ y su negación al axioma del supremo y los entornos reales.
- [[modelo-relacional-y-claves]] — Traslada la lógica de predicados al modelado de bases de datos, donde cada fila de una tabla representa un hecho verdadero sobre el dominio.
- [[map-algebra]] — Ubica esta nota como punto de partida del bloque de lenguaje matemático y fundamentos discretos en Álgebra.

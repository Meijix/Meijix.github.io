# Página personal — Natalia Edith Mejía Bautista

Sitio académico personal, estático y bilingüe (español / inglés). Sin dependencias, sin
proceso de compilación, sin CDN: se abre con doble clic y funciona igual sin conexión.

El sitio es **un cuaderno de campo abierto sobre una ladera**: acuarela de estética Ghibli
—cielo, colina, papel crema y bellota— con ilustraciones dibujadas a mano en SVG. Por
debajo conserva los huesos de un artículo: bloque de título, resumen, secciones y figuras
numeradas automáticamente, bibliografía con marcas `[1]` y una tabla de resultados.

```text
index.html          contenido (los bloques ES/EN conviven en el mismo HTML) y los dibujos
styles.css          diseño, paleta, ilustraciones de fondo y animaciones
main.js             idioma, tema, fecha \today, sección activa, entradas y el árbol que crece
cv/                 fuente LaTeX del CV; de aquí sale el PDF que descarga la portada
assets/CV_*.pdf     el CV compilado (ver assets/README.txt para regenerarlo)
assets/og-card.*    vista previa al compartir el enlace (.svg es la fuente, .png lo publicado)
assets/apple-touch-icon.*   icono al guardar la página en la pantalla de inicio de iOS
assets/fonts/       Computer Modern en woff2, licencia SIL OFL
```

## La dirección del sitio

El repositorio se llama `P-gina-Personal`, así que el sitio vive en
**`https://meijix.github.io/P-gina-Personal/`**. Esa dirección aparece en seis sitios del
`<head>` y en el JSON-LD, todos marcados con un comentario. Si no coinciden con la dirección
real, la vista previa al compartir el enlace da 404 y Google indexa una página que no existe.
Ver también el pendiente de renombrar el repositorio.

## Ver el sitio en local

Abre `index.html` en el navegador. Si prefieres servirlo:

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## Publicar en GitHub Pages

1. Sube el repositorio a GitHub.
2. En **Settings → Pages**, elige *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
3. En un par de minutos el sitio queda en `https://meijix.github.io/<nombre-del-repo>/`.

Para usar `meijix.github.io` a secas, el repositorio debe llamarse `Meijix.github.io`.
Para un dominio propio, añade un archivo `CNAME` con el dominio y configura el DNS.

## Cómo editar

### El resumen — léelo primero

El párrafo bajo **Resumen**, en la portada, es un **borrador** escrito a partir de tu CV.
Está marcado con un comentario en `index.html`. Es lo primero que lee cualquiera que llegue
al sitio: reescríbelo con tus palabras. No tiene que sonar a CV; ese es justamente el punto.

### El CV en PDF

Colócalo en `assets/CV_Natalia_Mejia.pdf`. Es la ruta exacta a la que apunta el botón
«Descargar CV»; si prefieres otro nombre, cámbialo también en `index.html`.

### Texto bilingüe

Cada fragmento traducible aparece dos veces, marcado con `data-lang-block`:

```html
<p data-lang-block="es">Texto en español.</p>
<p data-lang-block="en">Text in English.</p>
```

El CSS oculta el bloque del idioma que no está activo. Funciona igual dentro de un SVG, que
es como están hechas las etiquetas de las figuras. Al añadir contenido escribe siempre las
dos versiones; si sólo existe una, se verá en ambos idiomas (útil para nombres propios y
títulos de artículos).

### Numeración automática

No escribas números de sección, de subsección ni de figura a mano: los pone el CSS con
contadores (`counter-increment`). Si insertas una figura en medio, todo lo demás se
renumera solo, igual que en LaTeX.

- Secciones: `<h2 class="section-title">`
- Subsecciones: `<h3 class="subhead">`
- Figuras: `<figure class="figura">` con su `<figcaption>` (el «Figura N:» lo pone el CSS).
  Si insertas una figura antes del árbol, éste deja de ser la 6 y se renumera solo; el pie
  del árbol no menciona su propio número, así que no hay que tocarlo.
- Cuadros: `<div class="cuadro">` con el `<caption>` de la tabla dentro. Son dos —las cifras
  del trabajo de licenciatura y los cursos impartidos— y también se numeran solos.
- Un cuarto nivel sin número, `<h4 class="subsubhead">`, para partir una lista larga sin
  añadir una subsección al índice (se usa en 7.5, entre escuelas de posgrado y
  preuniversitarias).
- Bibliografía: `<li class="pub">` dentro de `<ol class="pubs">` (la marca `[n]` es del CSS)

### Las figuras

Son seis, dibujadas a mano en SVG dentro de `index.html`:

| Figura | Sección | Qué muestra |
| --- | --- | --- |
| 1 | Perfil | Trayectoria de un cohete y dos mundos pegados por la arista `{b, c}` |
| 2 | Investigación | Diagrama espacio-tiempo de dos rondas de comunicación |
| 3 | Publicaciones | Fragmentación con solapamiento (el objeto del artículo [1]) |
| 4 | Software | Curva de empuje de motor híbrido; el área sombreada es el impulso |
| 5 | Docencia | Código de Hamming (7,4) en tres círculos |
| 6 | Trayectoria | El alcanfor: una rama por año, y crece al desplazarte |

Las cinco primeras usan las clases de `.dia` en `styles.css` (`.curve`, `.edge`, `.node`,
`.fill-a`…), así que heredan el color del tema y funcionan en claro y en oscuro sin tocarlas.
Si dibujas una nueva, reutiliza esas clases en vez de poner colores fijos. Sus etiquetas
siguen compuestas en Computer Modern: los dibujos son de acuarela, pero la matemática
conserva su letra de imprenta.

### La escena de portada

Es un dibujo original de homenaje —no hay ningún fotograma copiado— dentro de
`<svg class="escena">`, arriba del todo del `<main>`. Reúne los tres asuntos del sitio: el
bosque, ella y el vuelo. Se compone de cielo, tres planos de colina, la parada con su cartel
bilingüe, el espíritu con una hoja por sombrilla, la figura con paraguas, la lluvia y un
cohete que sube con su estela punteada.

Todos sus colores salen de las variables del tema (`.escena .cuerpo`, `.escena .colina-a`…),
así que la escena amanece y anochece con la página. Se recorta por los lados en pantallas
estrechas gracias a `preserveAspectRatio="xMidYMax slice"`, nunca se encoge. Las animaciones
son cuatro: el parpadeo, la lluvia, la respiración del espíritu y el cohete.

### El árbol que crece

`main.js` escribe la variable `--crecer` (de 0 a 1) en `#arbolFig` según cuánto se ha
recorrido de la sección *Trayectoria*, y el CSS reparte ese número entre el trazo de las
ramas, la escala de las copas y la aparición de las bellotas. Los caminos llevan
`pathLength="1"`, así que el `stroke-dasharray` es 1 sin importar su longitud real: si mueves
una rama no hay que recalcular nada.

Con `prefers-reduced-motion` el árbol aparece ya crecido, y al imprimir también.

### El aire alrededor: nubes, hojas y duendes

En `index.html`, justo después de `<body>`, hay un `<div class="escenografia">`; su CSS es la
sección 11 de `styles.css`. Pone tres **nubes** que derivan muy despacio, cuatro **hojas** que
caen por los márgenes y cinco **duendes del hollín**. Desaparecen por debajo de 1180 px, donde
el cuaderno ya ocupa todo el ancho y se cruzarían con el texto.

Los duendes se dibujan una sola vez (`<g id="duende">`) y se reutilizan con `<use>`. Sus
colores van como atributos, no como clases: lo que clona `<use>` vive en un *shadow tree* y
los selectores de la hoja de estilos no entran ahí. Lo que sí entra es la herencia, así que
todo cuelga de `currentColor` y basta con dar `color` a cada `.susuwatari`.

En el pie cruza un **autobús-gato** cada 34 segundos, sobre una franja de hierba. Con
`prefers-reduced-motion` se queda estacionado a la izquierda.

Todo esto es ornamental: no toca la retícula ni el contraste del texto, y se apaga al
imprimir.

### Colores

Todo el color vive en las variables CSS del inicio de `styles.css`:

```css
--cielo-alto: #9cc6e0;   /* arriba del cielo */
--bosque:     #2f4a38;   /* verde oscuro: títulos, trazos, botones */
--hoja:       #6e9a62;   /* verde medio: numeración de figuras y subsecciones */
--bellota:    #a9713f;   /* acento: números de sección, años, paraguas de las viñetas */
--paper:      #fbf7ec;   /* el cuaderno */
--hollin:     #232830;   /* los duendes */
```

El bloque `html[data-theme="dark"]` define los mismos tokens de noche: el cielo se vuelve
azul marino, el papel verde muy oscuro y la bellota se aclara para mantener el contraste.

Hay además dos tokens **de tinta**, y conviene entender por qué existen:

```css
--bellota-txt: #906136;   /* etiquetas, años, números de sección */
--verde-txt:   #527349;   /* «Figura N:», «Cuadro 1:», números de subsección */
```

Una hoja verde clara sobre el papel es bonita; un epígrafe del mismo verde no se lee. Medido
contra WCAG AA (4.5 para texto normal), `--hoja` sobre las tarjetas daba **2.78**. Estos dos
son las mismas tintas oscurecidas conservando el tono hasta pasar de 4.5 sobre el papel *y*
sobre las tarjetas. **Los dibujos siguen usando `--bellota` y `--hoja`**: un trazo de acuarela
no tiene que cumplir el contraste de un texto. De noche el contraste ya sobra (6.4 el peor),
así que allí las dos tintas vuelven a ser el color del dibujo.

Si añades texto en color, úsalos a ellos y no los de dibujo.

### Novedades

La sección 1. Un sitio académico sin fechas recientes parece abandonado aunque no lo esté.
Al añadir una entrada, ponla **arriba** y borra la más vieja si ya pasan de cinco: una lista
larga deja de ser novedad. Cada entrada enlaza a la sección donde está el detalle.

### Citas en BibTeX

Tres bloques `<details class="cita">` plegados: el artículo (en *Publicaciones*), la tesis de
licenciatura (en *Trayectoria*, subsección 7.1) y el simulador (en *Software*). Llevan botón
de copiar; si el navegador no da acceso al portapapeles, al pulsarlo selecciona el bloque
para que baste con Cmd+C. En papel se imprimen desplegados.

La tesis usa `@mastersthesis` con `type = {Tesis de licenciatura}`: es el modo estándar de
citar una tesis de grado, porque `type` sustituye la etiqueta «Master's thesis» que BibTeX
pondría por su cuenta.

### La red de seguridad del JavaScript

El script del `<head>` añade `js-reveal`, la clase que deja los bloques en `opacity: 0` a la
espera de que `main.js` los vaya destapando al desplazar. Si `main.js` no llega —404, error
de sintaxis, un bloqueador— nadie quitaría la clase y **media página se quedaría en blanco**.

Por eso el script del `<head>` arma un temporizador de 4 segundos: si `main.js` no ha puesto
`data-js="listo"` en el `<html>`, se quita `js-reveal`, se añade `sin-js` y el árbol aparece
ya crecido. Está probado apuntando el `<script>` a un archivo inexistente.

Si algún día añades bloques nuevos a la lista de `revealables` en `main.js`, añádelos también
a la lista equivalente de `styles.css` (sección 12); son dos listas que deben coincidir.

### Tipografía

Tres familias, ninguna descargada de fuera:

- `--serif` — Iowan Old Style / Palatino / Georgia según el sistema: humanista y cálida, es
  la del cuerpo del texto y los títulos.
- `--sans` — la redonda del sistema (SF Pro Rounded, Quicksand, Avenir…), sólo en etiquetas,
  navegación, años y epígrafes.
- `--mono` — CMU Typewriter, alojada en `assets/fonts/` bajo la SIL Open Font License, para
  enlaces técnicos y direcciones.

CMU Serif sigue en `assets/fonts/` y se usa en `--math`, sólo dentro de los diagramas.

## Las diez secciones

El sitio sigue el CV completo (`MejiaBautista_Natalia_CV.pdf`, agosto de 2026). La
numeración la ponen los contadores CSS; esta tabla es sólo para orientarte al editar.

| # | Sección | Subsecciones |
| --- | --- | --- |
| 1 | Novedades | — |
| 2 | Perfil | — |
| 3 | Investigación | — |
| 4 | Publicaciones | 4.1 Charlas en congresos · 4.2 Carteles |
| 5 | Software | — |
| 6 | Docencia | — |
| 7 | Trayectoria | 7.1 Formación · 7.2 Becas y apoyos · 7.3 Experiencia en investigación · 7.4 Experiencia profesional · 7.5 Formación avanzada y escuelas · 7.6 Certificaciones · 7.7 Habilidades técnicas · 7.8 Idiomas |
| 8 | Distinciones | 8.1 Premios y reconocimientos · 8.2 Competencias aeroespaciales |
| 9 | Divulgación | 9.1 Servicio y divulgación · 9.2 Cobertura en medios |
| 10 | Contacto | — |

## Lo que no aparece en el sitio, y por qué

El CV lleva **teléfono, ubicación y una lista de referencias con sus correos**. Nada de eso
está en la página, por decisión de Natalia. Si alguna vez quieres recuperarlo, ten en cuenta
lo que hace que sea delicado:

- un **teléfono** en una página abierta atrae llamadas y mensajes automatizados;
- los **correos de las personas referidas** son datos de terceros, y el propio CV marca su
  consentimiento como pendiente de confirmar.

Los nombres y adscripciones de esas personas sí son públicos; lo que no debería publicarse
sin permiso escrito es su dirección de contacto.

## La regla de aparición: cuidado al tocarla

Los bloques entran con una animación al desplazar. La regla que los oculta vive en la
sección 12 de `styles.css` y **su lista de selectores va dentro de `:where()`**. No es
cosmética: escrita como selectores sueltos, los que terminan en un elemento —`.awards li`,
`.schools li`, `.talks li`…— pesan (0,2,1), mientras que la regla que los destapa,
`html.js-reveal .is-visible`, sólo pesa (0,2,0). Ganaba la que oculta, y esas listas **no
aparecían nunca**: subsecciones enteras que se veían con su título y el cuerpo en blanco.

`:where()` aporta especificidad cero, así que el bloque entero pesa (0,1,1) y la regla que
destapa siempre puede con él. Si añades un selector nuevo, ponlo **dentro** del `:where()`.

Recuerda que son dos listas que deben coincidir: la de `styles.css` y la de `revealables`
en `main.js`.

## Pendientes

**Sólo tú puedes hacerlos:**

- [ ] **Publicar el CV nuevo.** El PDF de agosto de 2026 que está en tu carpeta de descargas
      **todavía muestra las notas rojas `[TBC: …]`** —entre ellas «confirm referees' consent
      and current e-mail addresses»— en las páginas 3, 8, 9 y 10. Por eso el sitio sigue
      sirviendo el PDF anterior, que está limpio pero desactualizado. Genera una versión sin
      esas marcas y cópiala a `assets/CV_Natalia_Mejia.pdf`.
- [ ] **Reescribir el resumen de la portada con tus palabras.** Sigue siendo un borrador
      escrito desde tu CV, y es lo primero que lee un comité. Es la mejora de mayor
      rendimiento que le queda al sitio.
- [ ] **Una foto tuya.** Es el hueco más visible: quien te busca antes de un congreso quiere
      ponerte cara. Colócala en `assets/` y dime dónde la quieres.
- [ ] Enlazar la ficha de la tesis de licenciatura en **TESIUNAM** (subsección 7.1). Hay un
      hueco `% url = {}` esperándola en el BibTeX de la tesis.
- [ ] **Archivar Rocket-Sim UNAM en Zenodo** y descomentar el `doi` de su BibTeX. Con DOI el
      simulador se cita; sin él, se menciona en un pie de página.
- [ ] Medio y número del artículo por invitación de la SMCCA cuando se confirmen: la entrada
      [2] de la sección 4 está a propósito **sin línea de publicación**, y su etiqueta dice
      «en preparación».
- [ ] Nombres completos de los coautores del artículo [1] en su BibTeX (ahora van con
      inicial, que es como aparecen en la revista).
- [ ] Fechas y contribución concreta en **Matemáticas a Distancia**, y año, sede y papel en
      **Noche de las Estrellas** y **Día de Pi** (subsección 9.1). Las tres entradas están
      publicadas con lo confirmado y su año aparece como «—».
- [ ] Año de *Círculos Matemáticos* (subsección 7.5): es la única fila sin fecha.
- [ ] Enlazar el repositorio del visualizador de protocolos de creencia cuando sea público.
- [ ] **Renombrar el repositorio a `Meijix.github.io`** (recomendado). La URL pasaría a ser
      `https://meijix.github.io/` a secas y desaparecería ese `P-gina-Personal` con la ñ
      estropeada. Si lo haces, quita `/P-gina-Personal` de las seis líneas marcadas en el
      `<head>` y del JSON-LD.

**Ya hechos:**

- [x] ~~Corregir la URL del sitio~~ — apuntan a `https://meijix.github.io/P-gina-Personal/`,
      que es donde vive hoy.
- [x] ~~Regenerar la tarjeta de vista previa~~ — era del diseño azul marino anterior.
- [x] ~~Contraste WCAG AA~~ — ver *Colores*.
- [x] ~~Sección de Novedades, citas BibTeX y `apple-touch-icon`.~~
- [x] ~~Clave del proyecto PAPIIT~~ — es **IN111823**, en la subsección 7.2.
- [x] ~~Volcar el CV completo de agosto de 2026~~ — el sitio contiene ya sus diez páginas:
      becas, dos charlas y un cartel nuevos, el detalle de los cinco cursos, las escuelas con
      su descripción y enlace, certificaciones, cobertura en medios y referencias.

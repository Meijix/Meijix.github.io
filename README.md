# Página personal — Natalia Edith Mejía Bautista

Sitio académico personal, estático y bilingüe (español / inglés). Sin dependencias, sin
proceso de compilación, sin CDN: se abre con doble clic y funciona igual sin conexión.

El sitio usa la **marca Naty Meijix** llevada a lo académico: es la plantilla de
«documento de estudio» de la marca hecha página. Arriba, la noche con un complejo simplicial vivo;
el papel rasgado; y debajo, interior de revista en blanco con Fraunces,
etiquetas en mono (`// 03`) y el trazo de marcador lima sobre lo que hay que recordar. Por
debajo conserva los huesos de un artículo: secciones y figuras numeradas automáticamente,
bibliografía con marcas `[1]` y cuadros.

```text
index.html          contenido (los bloques ES/EN conviven en el mismo HTML) y los dibujos
styles.css          diseño, paleta, ilustraciones de fondo y animaciones
main.js             idioma, tema, sección activa, entradas y la línea de tiempo que se dibuja
cv/                 fuente LaTeX del CV; de aquí sale el PDF que descarga la portada
assets/CV_*.pdf     el CV compilado (ver assets/README.txt para regenerarlo)
assets/og-card.*    vista previa al compartir el enlace (.svg es la fuente, .png lo publicado)
assets/apple-touch-icon.*   icono al guardar la página en la pantalla de inicio de iOS
assets/fonts/       las cuatro letras de la marca en woff2, licencia SIL OFL
assets/glifos.svg   mosaico de glifos de lógica para las tarjetas de noche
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

Las figuras de Perfil, Investigación, Publicaciones y Software usan la **estética del simulador
de Propulsión UNAM**: un `.panel` blanco en modo claro y negro (`#141414`) en oscuro, con retícula fina, curvas en amarillo
`#F5E63B`, azul `#5B8CFF`, rojo `#FF6A5A`, verde `#3DDC4A` y naranja `#FF8A3A`, marcadores
con aro blanco y etiquetas en mono (clases `.p-tit`, `.p-eje`, `.p-nota`, `.p-et`). La paleta
sale de `Simulador/GUI/propulsion/tema.py`. Se ven iguales en modo claro y oscuro.

| Figura | Sección | Qué muestra | Tipo |
| --- | --- | --- | --- |
| 1 | Perfil | El cohete sube con su llama, marca fin de quemado y apogeo; los dos mundos se alternan | animada |
| 2 | Investigación | Dos rondas de información completa, un color por agente | estática |
| 3 | Publicaciones | El documento como fila de bloques; cada fragmento es un corchete (artículo [4]) | estática |
| 4 | Software | Curva de empuje; el impulso se llena con un cursor | animada |
| 5 | Trayectoria | Línea de tiempo en seis hitos, al estilo de la marca | se dibuja al desplazarte |

Las animadas van en SMIL dentro del SVG (`svg.dia-viva`); `main.js` las pausa fuera de pantalla
y, con movimiento reducido, las deja quietas en el segundo que indica `data-quieto`.

### Capturas de los proyectos

En `assets/proyectos/`, en JPEG de 1500 px. Las del simulador vienen de
`RocketTrajectorySimulator-PropulsionUnam/docs/images/`; las de SimulationsBelief, de la
presentación del coloquio; las de la plataforma y DGTIC-Cursos se tomaron de sus sitios
publicados en GitHub Pages. Cada captura abre en grande al hacer clic.

### La portada y el pie

**La portada** es un complejo simplicial vivo: `main.js` dibuja en `<canvas id="malla">` una
triangulación que se aparta del cursor. El triángulo bajo el cursor se vuelve lima con sus
agentes *a, b, c* (en lavanda si queda detrás del nombre, para que se lea), los vecinos que
comparten arista se tiñen de lavanda y los vértices cercanos se rotulan con fórmulas
(□, ◇, φ, Kₐ…). La etiqueta `// matemática · …` se descifra en glifos al cargar y el trazo lima
se dibuja detrás de «Mejía». Debajo va el rasgado con su borde de fibra.

**La cabecera y el pie** llevan un campo de glifos de lógica (`<canvas class="glifos">`) que
recorre una ola y se enciende cerca del cursor; en la cabecera va más tenue para que el menú
se lea. Sus colores salen de `--g-base`, `--g-cerca` y `--g-tema`, que cambian con el tema. Las tarjetas de noche (la tesis, el puesto docente, el canal) usan el
mosaico estático `assets/glifos.svg`.

Los dos lienzos se pausan fuera de pantalla. Con `prefers-reduced-motion` quedan como imagen
quieta, y sin JavaScript la portada es azul liso.

### Modo claro y oscuro

El botón de la cabecera alterna los dos, y la primera vez se respeta la preferencia del sistema.
En **claro**, el interior es blanco puro (`#FFFFFF`, tarjetas `#F5F5F7`) bajo una portada azul
`#0C1322`. En **oscuro**, el interior pasa a `#0C1322` y la portada, la cabecera y el pie se
hunden a `#070B15` (token `--hondo`) para que el rasgado se siga leyendo.

### La línea de tiempo que se dibuja

`main.js` escribe `--crecer` (de 0 a 1) en `#rutaFig` según cuánto se ha recorrido; el trazo
lleva `pathLength="1"` y cada hito tiene `style="--i:N"` para aparecer cuando la flecha lo
alcanza. Con `prefers-reduced-motion`, sin JavaScript y al imprimir aparece ya dibujada.

### Colores

Los tokens de `styles.css` son los del `tokens.json` de la marca: `--noche` #121A2B,
`--crema` #F3ECDF, `--lima` #CCFF3A, `--lavanda` #C9B8FF, `--lila-letra` #5440AD (notas a
mano sobre papel) y, en papel, `--tinta` #121A2B y `--tinta-suave` #4F5460. Ver «Modo claro y oscuro».

Reglas de la marca que conviene no romper: sobre papel, lima y lavanda **sólo como
resaltador detrás de la tinta** (clase `.marca` y `.marca-lavanda`), nunca como letra; nunca
lima y lavanda en la misma frase; sin degradados, brillos ni neón; Caveat sólo en notas de
dos a cuatro palabras.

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

Las cuatro familias de la marca, alojadas en `assets/fonts/` (ver `README-fuentes.md`):
**Fraunces** para títulos (900) y texto corrido, **Inter Tight** para navegación y botones,
**JetBrains Mono** para etiquetas, fechas y pies de figura, y **Caveat** para las notas a mano.

## Las diez secciones

El sitio sigue el CV completo (`CV Natalia Mejía.pdf`, noviembre de 2026). La
numeración la ponen los contadores CSS; esta tabla es sólo para orientarte al editar.

| # | Sección | Contenido |
| --- | --- | --- |
| 1 | Perfil | figura 1 y cuadro de cifras |
| 2 | Investigación | tesis de maestría y cuatro líneas |
| 3 | Publicaciones | 4.1 Lógica y cómputo distribuido · 4.2 Simulación numérica · 4.3 Otros trabajos (IA aplicada). La numeración `[n]` corre a lo largo de los tres grupos |
| 4 | Pláticas y carteles | 5.1 Carteles · 5.2 Pláticas |
| 5 | Software | — |
| 6 | Docencia | cuadro de cursos |
| 7 | Trayectoria | formación, experiencia, escuelas (lo preuniversitario plegado), e idiomas con habilidades y certificaciones plegadas |
| 8 | Distinciones | premios (lo previo a la licenciatura plegado) y competencias |
| 9 | Divulgación y medios | canal de TikTok, notas de prensa y servicio |
| 10 | Contacto | lo que busca, botón de CV y enlaces |

Lo secundario va en bloques `<details class="plegable">`: se abre con un clic y se imprime
desplegado.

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

- [ ] **Reescribir el resumen de la portada con tus palabras.** Sigue siendo un borrador
      escrito desde tu CV, y es lo primero que lee un comité. Es la mejora de mayor
      rendimiento que le queda al sitio.
- [ ] Enlazar la ficha de la tesis de licenciatura en **TESIUNAM** (subsección 7.1). Hay un
      hueco `% url = {}` esperándola en el BibTeX de la tesis.
- [ ] **Archivar Rocket-Sim UNAM en Zenodo** y descomentar el `doi` de su BibTeX. Con DOI el
      simulador se cita; sin él, se menciona en un pie de página.
- [ ] Volumen, páginas y DOI del artículo en el *Boletín de la SMM* cuando salga (entrada [2]).
- [ ] Nombres completos de los coautores del artículo [1] en su BibTeX (ahora van con
      inicial, que es como aparecen en la revista).
- [ ] Fechas y contribución concreta en **Matemáticas a Distancia**, y año, sede y papel en
      **Noche de las Estrellas** y **Día de Pi** (subsección 9.1). Las tres entradas están
      publicadas con lo confirmado y su año aparece como «—».
- [ ] Año de *Círculos Matemáticos* (subsección 7.5): es la única fila sin fecha.
- [ ] **Renombrar el repositorio a `Meijix.github.io`** (recomendado). La URL pasaría a ser
      `https://meijix.github.io/` a secas y desaparecería ese `P-gina-Personal` con la ñ
      estropeada. Si lo haces, quita `/P-gina-Personal` de las seis líneas marcadas en el
      `<head>` y del JSON-LD.

**Ya hechos:**

- [x] ~~Publicar el CV nuevo~~ — `assets/CV_Natalia_Mejia.pdf` (ES) y `_EN.pdf`, versión pública del CV de noviembre de 2026: sin teléfono y con referencias «disponibles a solicitud». Fuentes en `cv/CV_web_*.tex`.

- [x] ~~Corregir la URL del sitio~~ — apuntan a `https://meijix.github.io/P-gina-Personal/`,
      que es donde vive hoy.
- [x] ~~Regenerar la tarjeta de vista previa~~ — era del diseño azul marino anterior.
- [x] ~~Contraste WCAG AA~~ — ver *Colores*.
- [x] ~~Sección de Novedades, citas BibTeX y `apple-touch-icon`.~~
- [x] ~~Clave del proyecto PAPIIT~~ — es **IN111823**, en la subsección 7.2.
- [x] ~~Volcar el CV completo de agosto de 2026~~ — el sitio contiene ya sus diez páginas:
      becas, dos charlas y un cartel nuevos, el detalle de los cinco cursos, las escuelas con
      su descripción y enlace, certificaciones, cobertura en medios y referencias.

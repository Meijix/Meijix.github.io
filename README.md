# Página personal — Natalia Edith Mejía Bautista

Sitio académico personal, estático y bilingüe (español / inglés). Sin dependencias, sin
proceso de compilación, sin CDN: se abre con doble clic y funciona igual sin conexión.

El sitio está **tipografiado como un artículo**: Computer Modern, bloque de título al modo
de `\maketitle`, resumen, secciones y figuras numeradas automáticamente, bibliografía con
marcas `[1]`, y una tabla con reglas al estilo *booktabs*. La hoja de papel flota sobre un
escritorio azul marino.

```text
index.html          contenido (los bloques ES/EN conviven en el mismo HTML)
styles.css          diseño y las cinco figuras (los diagramas son SVG dentro del HTML)
main.js             idioma, tema, fecha \today, sección activa, animaciones de entrada
cv/                 fuente LaTeX del CV; de aquí sale el PDF que descarga la portada
assets/CV_*.pdf     el CV compilado (ver assets/README.txt para regenerarlo)
assets/og-card.png  imagen de vista previa al compartir el enlace
assets/fonts/       Computer Modern en woff2, licencia SIL OFL
```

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
- Figuras: `<figure class="figura">` con su `<figcaption>` (el «Figura N:» lo pone el CSS)
- Bibliografía: `<li class="pub">` dentro de `<ol class="pubs">` (la marca `[n]` es del CSS)

### Las figuras

Son cinco, una por sección de contenido, dibujadas a mano en SVG dentro de `index.html`:

| Figura | Sección | Qué muestra |
| --- | --- | --- |
| 1 | Perfil | Trayectoria de un cohete y dos mundos pegados por la arista `{b, c}` |
| 2 | Investigación | Diagrama espacio-tiempo de dos rondas de comunicación |
| 3 | Publicaciones | Fragmentación con solapamiento (el objeto del artículo [1]) |
| 4 | Software | Curva de empuje de motor híbrido; el área sombreada es el impulso |
| 5 | Docencia | Código de Hamming (7,4) en tres círculos |

Todas usan las clases de `.dia` en `styles.css` (`.curve`, `.edge`, `.node`, `.fill-a`…),
así que heredan el color del tema y funcionan en claro y en oscuro sin tocarlas. Si dibujas
una nueva, reutiliza esas clases en vez de poner colores fijos.

### Colores

Todo el color vive en las variables CSS del inicio de `styles.css`:

```css
--desk:   #1b2c44;   /* el escritorio bajo la hoja */
--paper:  #fbf9f4;   /* la hoja */
--gold:   #c6a15b;   /* acento: números de sección, reglas, aristas destacadas */
```

El bloque `html[data-theme="dark"]` define los mismos tokens en modo oscuro.

### Los toques Ghibli

Al final de `styles.css` hay un bloque marcado **«Ghibli — toques de escenografía»**, y en
`index.html`, justo después de `<body>`, un `<div class="escenografia">`. Entre los dos ponen:

- el **cielo**: el escritorio azul deja de ser plano y toma un degradado con rescoldo cálido
  abajo y azul de mediodía arriba;
- tres **nubes** que asoman por detrás de la hoja, en los márgenes, con una deriva de vaivén
  muy lenta;
- cinco **duendes del hollín** flotando en los márgenes exteriores (desaparecen por debajo de
  1100 px, donde la hoja ya ocupa todo el ancho y se cruzarían con el texto);
- una **aguada** tenue en las esquinas de la hoja, como papel ya pintado;
- el **filete de sección** trazado a mano en vez de la regla recta;
- un **brote de hierba** en el pie.

Tres tokens nuevos: `--sage` (verde de ladera), `--sky` y `--dawn`. El verde es el único que
entra en la tipografía, en los números de subsección y de figura.

Todo es aditivo y ornamental: no toca la retícula, la tipografía ni el contraste del texto.
**Para volver al sitio sobrio basta con borrar ese bloque del CSS y el `<div>` del HTML**; nada
más depende de ellos. Se apaga al imprimir y deja de moverse con `prefers-reduced-motion`.

### Tipografía

Computer Modern (CMU Serif y CMU Typewriter), alojada en `assets/fonts/` bajo la SIL Open
Font License; no se pide nada a ningún servidor externo. Si alguna vez quieres cambiarla,
basta con sustituir `--serif` y `--mono`.

## Pendientes

- [ ] Reescribir el resumen de la portada con tus palabras.
- [ ] **Corregir la URL del sitio** en el `<head>` (`canonical`, `og:url`, `og:image`) y en el
      `@id` del JSON-LD. Ahora dicen `https://meijix.github.io/`, que sólo será correcto si el
      repositorio se llama `Meijix.github.io`.
- [ ] Clave del proyecto PAPIIT (formato `IN1_____`) en la subsección 6.3.
- [ ] Coautores y número del *Boletín* SMCCA cuando salga.
- [ ] Archivar Rocket-Sim UNAM en Zenodo y enlazar el DOI en la sección *Software*.
- [ ] Enlazar la ficha de la tesis de licenciatura en TESIUNAM (subsección 6.1).
- [ ] Fechas y contribución concreta en Matemáticas a Distancia: la entrada está **comentada**
      en la subsección 6.6 hasta que haya algo que contar.
- [ ] Año de *Círculos Matemáticos* (subsección 6.5): es la única fila sin fecha.
- [ ] Enlazar el repositorio del visualizador de protocolos de creencia cuando sea público.

- [x] ~~Añadir `assets/CV_Natalia_Mejia.pdf`~~ — hecho; se genera desde `cv/`.

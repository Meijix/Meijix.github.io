Contenido de esta carpeta
=========================

CV_Natalia_Mejia.pdf
    El CV que descarga el botón de la portada.
    NO lo edites aquí: se genera desde ../cv/CV_Natalia_Mejia_Academic.tex.

    Para regenerarlo después de editar el .tex:

        cd cv
        sed 's/^\\drafttrue/\\draftfalse/' CV_Natalia_Mejia_Academic.tex > _web.tex
        pdflatex _web.tex
        cp _web.pdf ../assets/CV_Natalia_Mejia.pdf
        rm -f _web.*

    El paso del `sed` es el que oculta los pendientes en rojo. Sin él
    publicarías el PDF de trabajo, con los [TBC: ...] a la vista.

og-card.png  (1200x630)   +   og-card.svg
    Imagen de vista previa al compartir el enlace en redes o mensajería.
    El .svg es la fuente; el .png es lo que se publica (las redes no
    aceptan SVG). Si cambias el nombre o el subtítulo, edita el .svg y
    vuelve a generar el .png.

apple-touch-icon.png  (180x180)   +   apple-touch-icon.svg
    Icono para cuando alguien guarda la página en la pantalla de inicio
    de un iPhone o iPad. iOS no acepta data: URI, por eso es un archivo
    de verdad y no va incrustado en el HTML como el favicon.
    Sin margen redondeado a propósito: iOS lo redondea por su cuenta.

    Para regenerar cualquiera de las dos imágenes hace falta un navegador
    (usa las tipografías del sistema, así que el resultado depende de la
    máquina; en un Mac sale la Iowan Old Style del sitio):

        CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
        "$CHROME" --headless=new --disable-gpu --force-device-scale-factor=1 \
                  --window-size=1200,630 --screenshot=assets/og-card.png \
                  "file://$PWD/assets/og-card.svg"
        "$CHROME" --headless=new --disable-gpu --force-device-scale-factor=1 \
                  --window-size=180,180 --screenshot=assets/apple-touch-icon.png \
                  "file://$PWD/assets/apple-touch-icon.svg"

fonts/
    Computer Modern en woff2. Ver README-fuentes.md.

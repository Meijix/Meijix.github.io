Contenido de esta carpeta
=========================

CV_Natalia_Mejia.pdf (español)  +  CV_Natalia_Mejia_EN.pdf (inglés)
    Los CV que descarga el botón de la portada, según el idioma activo.
    Son la versión pública de tus CV de noviembre de 2026: SIN teléfono y con
    las referencias como «disponibles a solicitud». Fuentes: ../cv/CV_web_ES.tex
    y ../cv/CV_web_EN.tex. Para regenerarlos:

        cd cv
        xelatex CV_web_ES.tex && xelatex CV_web_ES.tex
        cp CV_web_ES.pdf ../assets/CV_Natalia_Mejia.pdf
        (igual con CV_web_EN.tex -> CV_Natalia_Mejia_EN.pdf)

    Si editas tu CV original, vuelve a quitar teléfono y correos de referencias
    antes de copiarlo aquí: este PDF es público.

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
    (el .svg carga las letras de fonts/, así que sale igual en cualquier máquina):

        CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
        "$CHROME" --headless=new --disable-gpu --force-device-scale-factor=1 \
                  --window-size=1200,630 --screenshot=assets/og-card.png \
                  "file://$PWD/assets/og-card.svg"
        "$CHROME" --headless=new --disable-gpu --force-device-scale-factor=1 \
                  --window-size=180,180 --screenshot=assets/apple-touch-icon.png \
                  "file://$PWD/assets/apple-touch-icon.svg"

glifos.svg
    Mosaico de glifos de lógica (□ ◇ ¬ → ⊢ φ…) que texturiza las tarjetas de noche.

fonts/
    Las cuatro letras de la marca en woff2. Ver README-fuentes.md.

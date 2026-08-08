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

og-card.png  (1200x630)
    Imagen de vista previa al compartir el enlace en redes o mensajería.
    Si cambias el título o el subtítulo del sitio, vuelve a generarla.

fonts/
    Computer Modern en woff2. Ver README-fuentes.md.

#!/bin/bash
# Vignettes de la page « Jeux à imprimer », à partir de tmp/o-*.pdf (voir scripts/vignettes.tsx pour la méthode)
set -e
mkdir -p public/images/outils
v() { pdftoppm -r 130 -png -f "$3" -l "$3" -singlefile "tmp/o-$1.pdf" tmp/v/o; convert tmp/v/o.png -gravity "$5" -crop "$4" +repage -resize 640x420^ -gravity north -extent 640x420 -quality 82 "public/images/outils/$2.webp"; }
v mots mots 2 1075x705+0+30 north
v laby laby 1 1075x705+0+10 north
v code1 code 1 1000x656+0+20 north
v inv invitation 1 1060x696+0+0 north
v carte2 carte 1 1300x853+0+80 north

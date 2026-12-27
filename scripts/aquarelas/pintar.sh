#!/usr/bin/env bash
# Transforma as fotos das cenas 3D em aquarela, com borda transparente para assentar
# nos três papéis da leitura (Marfim, Sálvia e Noturno).
# bash scripts/aquarelas/pintar.sh <pasta das fotos> <pasta de saída> [id ...]
set -euo pipefail
fotos=$1; saida=$2; shift 2
export OMP_NUM_THREADS=1 MAGICK_THREAD_LIMIT=1
export fotos saida S=1152x700
t=$(mktemp -d); export t; trap 'rm -rf "$t"' EXIT
mkdir -p "$saida"
convert -size $S xc:gray50 -seed 7 +noise Gaussian -colorspace Gray -blur 0x1.2 -auto-level +level 42%,58% "$t/grao.png"
pinta() {
  n=$1; p="$t/$n"
  semente=$(printf '%s' "$n" | cksum | cut -c1-6)
  # O texto da cena ocupa a parte de baixo do palco; por isso o assunto está na de cima.
  convert "$fotos/$n.png" -filter Lanczos -resize 1152x -gravity north -crop "$S"+0+34 +repage "$p-a.png"
  # Massa de cor: o kuwahara tira a textura de render e junta o tom em manchas.
  convert "$p-a.png" -kuwahara 4 -modulate 108,120 -level 0%,90%,1.22 "$p-c.png"
  # Traço: diferença de dois borrões sobre a imagem já limpa, para o piso não virar hachura.
  convert "$p-a.png" -kuwahara 1.6 -colorspace Gray \( -clone 0 -blur 0x1 \) \( -clone 0 -blur 0x3 \) -delete 0 \
    -compose Divide_Src -composite -negate -level 5%,36% -negate -blur 0x.5 +level-colors '#5a3d2a',white "$p-t.png"
  # Aguada: a água acumula pigmento em manchas largas e desiguais.
  convert -size 288x175 -seed "$semente" plasma:gray30-gray70 -colorspace Gray -blur 0x7 -auto-level +level 40%,66% -resize "$S!" "$p-g.png"
  # O chão se dissolve no papel antes da borda; em cima a mancha vai até o céu.
  convert -size $S xc:black -fill white -draw 'roundrectangle 66,56 1086,640 120,120' -blur 0x34 \
    \( -size 288x175 -seed "$semente" plasma:gray30-gray70 -colorspace Gray -blur 0x3 -auto-level -resize "$S!" \) -compose Overlay -composite \
    \( -size ${S/x*/}x440 xc:white \( -size ${S/x*/}x260 gradient:white-gray38 \) -append \) -compose Multiply -composite -level 24%,60% -blur 0x2 "$p-m.png"
  convert "$p-c.png" "$p-t.png" -compose Multiply -composite "$p-g.png" -compose SoftLight -composite "$t/grao.png" -compose SoftLight -composite \
    "$p-m.png" -alpha off -compose CopyOpacity -composite -depth 8 -define webp:method=6 -define webp:alpha-quality=70 -quality 74 "$saida/$n.webp"
  rm -f "$p"-*.png; echo "$n"
}
export -f pinta
if [ $# -gt 0 ]; then printf '%s\n' "$@"; else basename -a -s .png "$fotos"/*.png; fi | xargs -P 4 -I{} bash -c 'pinta {}'

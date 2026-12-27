# Relevo 3D das ilustrações

Cada ilustração das cenas imersivas de Biologia tem, ao lado, um mapa de
profundidade com o mesmo nome e o sufixo `-depth.webp`. Por exemplo,
`anatomy-atlas/lungs.webp` tem ao lado `anatomy-atlas/lungs-depth.webp`. A cena
desloca a pintura por esse mapa e a gira em 3D. O desenho não muda.

- **Modelo:** Depth Anything V2 Small, licença Apache 2.0 —
  https://huggingface.co/depth-anything/Depth-Anything-V2-Small. Os pesos ONNX
  estão em https://huggingface.co/onnx-community/depth-anything-v2-small.
- **Formato:** WebP sem perda, com o lado maior de até 512 px. São 16 bits em
  dois canais: R é o byte alto e G o baixo. Com 8 bits, a luz rasante mostrava
  degraus nas paredes.
- **Contorno:** fora da silhueta, o mapa repete o valor do vizinho de dentro
  mais próximo, com erosão de 4 px. Assim o relevo não dobra para trás na borda.
  Partes finas, como a fita de DNA, o axônio e o túbulo, guardam o próprio valor.
  Uma cúpula leve pela distância à borda arredonda a silhueta.
- **Geometria e luz:** `src/views/visual-immersive/atlasRelief.ts` (puro, com
  teste) e `atlasReliefRenderer.ts` (WebGL, um contexto por cena).

Ao acrescentar uma ilustração a uma cena de atlas, gere o mapa dela.
`scripts/gerar-relevo-atlas.py` faz isso no formato acima. Os pesos ONNX não
ficam no repositório: baixe `onnx/model.onnx` do endereço acima e passe o
caminho em `--modelo`. Comparado aos mapas já publicados, o script dá
correlação entre 0,79 e 0,97. Sem o
mapa, a cena mostra a ilustração como lâmina em perspectiva. Isso funciona, mas
fica plano.

## Ilustrações esculpidas

As de `cell-atlas/` vêm de cenas 3D em `scripts/blender/`, e o mapa delas é a
distância real de cada ponto à câmera. `scripts/blender/publicar.py` grava no
mesmo formato, sem a cúpula na borda: a escultura já é arredondada.

## Peças móveis

Algumas ilustrações têm peças que se movem sobre o fundo: cromátides,
hemácias, flores, ramos da forquilha do DNA. Cada uma fica em
`<pasta>/pieces/<ilustração>/`, gerada por `scripts/recortar-pecas-atlas.py` a
partir de `scripts/pecas-atlas.json`:

- `plate.webp`: a ilustração sem as peças. O buraco é preenchido quando havia
  pintura atrás, como o citoplasma em volta dos cromossomos.
- `<peça>.webp`: o recorte de cada peça.
- `plate-depth.webp`: o relevo do fundo sem as peças. A cena monta o relevo de
  cada quadro com este fundo mais o relevo original de cada peça, levado até
  onde ela está e com a borda esfumada. Com o mapa fixo, a luz desenhava o
  contorno da peça no lugar de onde ela saiu, e o degrau na borda esticava a
  pintura em riscos.

Ao recortar uma ilustração nova, gere o mapa de profundidade dela antes, porque
o `plate-depth.webp` sai dele.

O relevo da peça se soma ao do fundo para onde ela vai. Quando a peça passa por
cima de outra pintura com relevo próprio (a enzima sobre as fitas de RNA), use
`solid: true` no movimento: a peça tapa o relevo de baixo, e não herda as cristas.

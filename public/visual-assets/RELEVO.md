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

Ao acrescentar uma ilustração a uma cena de atlas, gere o mapa dela. Sem o
mapa, a cena mostra a ilustração como lâmina em perspectiva. Isso funciona, mas
fica plano.

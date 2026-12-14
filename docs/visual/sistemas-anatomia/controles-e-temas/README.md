# Controles e temas das cenas imersivas

Na cena publicada de Respiração, o primeiro seletor de etapa começava a
aproximadamente 1.220 px do topo em um celular de 390 × 844 px. A troca do tema
ficava abaixo desse seletor e exigia voltar ao desenho para ver o resultado.

A faixa acima do desenho reúne etapas, tema e pausa. Na etapa Gradiente de
Respiração, ela também reúne o controle de PO₂ e a leitura da diferença de
pressão. A troca de tema preserva a etapa e o valor escolhido.

O tema escuro de anatomia usa uma família de cores por sistema, com azul na
Respiração e bordô no Coração. O fundo da faixa termina no tom de base da cena.
O desenho usa um degradê radial entre tons próximos. Os rótulos e os controles
preservam o contraste de leitura e as cores fisiológicas da ilustração.

## Capturas

- [Respiração a 390 px, tema escuro e ajuste de PO₂](respiracao-390-noite.jpg)
- [Gradiente em uso, com a faixa e o alvéolo à vista no celular](respiracao-390-gradiente-em-uso.jpg)
- [Coração a 834 px, tema escuro](coracao-834-noite.jpg)
- [Digestão a 1.440 px, tema caderno](digestao-1440-caderno.jpg)

O teste em Chromium na rota do Visual verifica se a faixa entra no primeiro
viewport, se teclado troca a etapa e o tema sem deslocar a página, e se o
controle de PO₂ permanece ao alcance. O teste das paletas verifica o contraste
de texto e botões, a transição entre os fundos e a correspondência entre a
moldura e o Canvas.

As verificações no build local incluíram Respiração e PCR a 390 px, Locomoção
a 360 px, Coração a 834 px e Digestão a 1.440 px. Os controles da faixa
atingiram pelo menos 44 × 44 px e permaneceram acima da navegação fixa.

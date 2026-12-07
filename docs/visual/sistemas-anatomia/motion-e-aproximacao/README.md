# Aproximação e seleção nas cenas imersivas

Na cena de respiração, a ilustração da nova etapa entra com mudança de escala e opacidade. A etapa selecionada conserva o destaque de fundo e borda nos dois temas. No tema noite, o botão de afastar também mantém o contraste no estado ativo. Com movimento reduzido, a escala muda imediatamente e o botão da etapa continua indicando a seleção.

A referência usa áreas de zoom no Heart Atlas e enquadra estruturas profundas no Brain Atlas preservando parte da silhueta. Nas cenas do Crivo, a aproximação dirige o enquadramento e o foco para a estrutura ativa, dentro dos limites da ilustração. No corte cardíaco, selecionar uma câmara ou valva também aciona a aproximação. [Heart Atlas](https://github.com/SampleSize1/Anatomy-Atlas/blob/6d0db00899de2b4d75684f6d2f85e775190184d9/heart-atlas/index.html#L380) · [Brain Atlas](https://github.com/SampleSize1/Anatomy-Atlas/blob/6d0db00899de2b4d75684f6d2f85e775190184d9/brain-atlas/views.js#L160-L194)

Na etapa Gradiente, o Chromium mediu a largura da ilustração no canvas antes e depois de acionar a aproximação por teclado.

| Largura da janela | Vista geral | Vista aproximada | Aumento |
| --- | ---: | ---: | ---: |
| 390 px | 240 px | 306 px | 28% |
| 834 px | 368 px | 513 px | 39% |
| 1440 px | 368 px | 524 px | 42% |

A conferência incluiu voltar à vista geral, trocar o tema no tablet com movimento reduzido e verificar a largura da página. A inspeção da mitral no celular manteve os 310 px do corte dentro do canvas de 354 px.

- [Respiração em 390 px, vista geral](respiracao-390-geral.jpg)
- [Respiração em 390 px, vista aproximada](respiracao-390-aproximada.jpg)
- [Respiração em 834 px, tema noite e movimento reduzido](respiracao-834-noite.jpg)
- [Respiração em 1440 px, vista aproximada](respiracao-1440-aproximada.jpg)
- [Inspeção da mitral em 390 px](coracao-390-mitral.jpg)

## Segunda rodada: paridade com a PCR (07/12/2026)

A referência passou a ser a cena de Biotecnologia, em que o botão de aproximar aplica os 25% inteiros do zoom à molécula. Nas cenas desenhadas em canvas plano (células, ondas, movimento, aritmética, atualidades e membrana) o fator era amortecido para `.39` ou `.5`: com o mesmo clique, a figura crescia cerca de 10%. Agora `focusedDiagram`, em `immersiveLayout.ts`, aumenta o palco junto com a escala, como a anatomia já fazia, e a aproximação leva cerca de meio segundo, em vez de terminar num salto.

| Cena | Largura | Antes | Depois (calculado pela escala) |
| --- | ---: | ---: | ---: |
| Divisão celular | 1440 px | +11% | +42% |
| Som | 390 px | +11% | ocupa a largura útil (+31%) |
| Membrana | 834 px | +15% | +45% |

A seleção também passou a aparecer na cena. Com o detalhe aberto, o ponto comentado recebe um anel e duas ondas que saem dele (`paintSelectionHalo`); a etiqueta ganha borda e ponto na cor da matéria, e o ponto pulsa duas vezes. Vale para todas as cenas imersivas, PCR incluída. Com pausa ou movimento reduzido, fica só o anel fixo, e a etiqueta não pulsa. Nenhuma das capturas tem rolagem horizontal.

- [Som em 390 px, vista aproximada com seleção](som-390-aproximada.jpg)
- [Divisão celular em 1440 px, vista aproximada](divisao-1440-aproximada.jpg)
- [Membrana em 834 px, tema noite](membrana-834-noite.jpg)
- [Núcleo em 390 px, movimento reduzido](nucleo-390-reduzido.jpg)

## Profundidade 3D da PCR, com os desenhos de cada cena

Pedido da Ana Júlia: a inspiração é a biotecnologia, mas os desenhos permanecem os que estão. O que vem da PCR é a câmera, não o traço.

- **Desenhos em canvas** (células, ondas, movimento, aritmética, atualidades e membrana): `plateCamera`, em `immersiveStage.tsx`, acrescenta à projeção que cada desenho já tinha a perspectiva da PCR (distância de câmera 800) e uma deriva lenta do giro e da inclinação. A deriva oscila, em vez de girar sem fim, porque o desenho tem frente. O arraste continua girando a cena.
- **Ilustrações do atlas** (anatomia, divisão celular, embriologia, ácidos nucleicos, Mendel, nitrogênio, fotossíntese): `paintAtlasTurned`, em `atlasArtwork.ts`, trata a imagem como uma lâmina que gira em torno do eixo vertical. A imagem é redesenhada em tiras com a escala da sua profundidade, porque o canvas 2D não tem transformação de perspectiva. O giro fica contido em ±0,3 rad além da deriva, e a lâmina se endireita na vista aproximada. O ponto de interesse e o anel de seleção acompanham o giro.
- **Fundo:** essas cenas recebem a poeira da PCR, com paralaxe. A mais próxima corre mais quando a câmera gira.

Com pausa ou movimento reduzido, o tempo da cena não anda: não há deriva, e a ilustração do atlas fica de frente. O coração não entrou nesta rodada, porque o corte cardíaco tem enquadramento próprio, ajustado na PR #536, e a vista em volume já é 3D.

As tiras do atlas encostam em pixel inteiro do dispositivo. Uma primeira versão sobrepunha meio pixel entre elas, e na vista aproximada, em que a máscara deixa a ilustração translúcida, a sobreposição aparecia como listras verticais.

- [Som em 390 px: três momentos da deriva e o arraste](profundidade-som-390.jpg)
- [Divisão celular em 390 px: deriva, arraste e vista aproximada](profundidade-divisao-390.jpg)
- [Membrana em 1440 px: repouso e arraste](profundidade-membrana-1440.jpg)

### Coração

O corte anatômico do coração recebe a mesma lâmina em perspectiva (`cutYaw`, em `heartDrawing.ts`): deriva lenta, arraste contido em ±0,3 rad a partir do giro inicial da câmera do coração e lâmina de frente na vista aproximada. Vale para o corte do atlas (câmaras e valvas) e para o corte das demais etapas. A etiqueta, o anel de seleção e a área de toque da mitral são recalculados sobre a lâmina girada: sem isso, tocar na valva com o corte inclinado cairia ao lado dela. O modelo em volume já era 3D e continua igual.

- [Coração em 390 px: deriva, arraste e mitral aproximada](profundidade-coracao-390.jpg)

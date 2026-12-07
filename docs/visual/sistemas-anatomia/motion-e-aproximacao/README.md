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

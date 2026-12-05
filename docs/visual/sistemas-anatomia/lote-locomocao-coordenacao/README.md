# Locomoção e coordenação nervosa I e II

Auditoria técnica das três cenas na aba Visual, sobre a `main` em `4c0bfa10`, após a integração de coração, digestão e excreção. IDs, chaves de progresso e evidências de estudo preservados.

| Cena | Observação antes do ajuste | Ajuste |
| --- | --- | --- |
| Locomoção | Na Flexão, em 390 px, o glifo diagonal foi renderizado como um quadrado. A leitura também exigia buscar no texto o nome do músculo destacado. | A leitura identifica o bíceps na flexão e o tríceps na extensão. As etiquetas permitem inspecionar a região de cada músculo e o botão anuncia a comparação. |
| Coordenação Nervosa I | Na Condução, em 390 e 834 px, os pontos de destaque eram distribuídos em intervalos regulares ao longo da trajetória, inclusive sobre as bainhas. Em 834 px, o título ocupava uma terceira linha e encobria a leitura de Na⁺. | Os pontos azuis coincidem com os nós desenhados entre as bainhas. Com movimento reduzido, todos permanecem visíveis. Os títulos mais longos foram encurtados para deixar a leitura do cabeçalho livre. |
| Coordenação Nervosa II | Na Entrada e na Resposta, em 390, 834 e 1440 px, a seta do cabeçalho invertia o sentido do fluxo desenhado. Na Entrada, parte da trilha também passava fora da raiz. | As setas apontam para a medula na via aferente e para a periferia na via eferente. Cada trajetória acompanha o ramo periférico e a raiz correspondente. |

O enquadramento do cotovelo e as relações entre músculo, tendão e osso foram conferidos com o escopo do Muscle Atlas e do Joint Atlas. O Nerve Atlas serve de referência para as relações da medula com as raízes. Os mecanismos e desenhos didáticos são os da cena do My Crivo. [Muscle Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/muscle-atlas) · [Joint Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/joint-atlas) · [Nerve Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/nerve-atlas)

## Capturas

As capturas mostram a cena em Chromium, com movimento reduzido. As barras móveis foram ocultadas somente nas imagens.

| Janela | Antes | Depois |
| --- | --- | --- |
| Celular, 390 × 844 | [Flexão](antes-celular-locomocao-1.jpg) · [Entrada sensitiva](antes-celular-nervosa-ii-1.jpg) | [Flexão](depois-celular-locomocao-1.jpg) · [Extensão](depois-celular-locomocao-2.jpg) · [Entrada sensitiva](depois-celular-nervosa-ii-1.jpg) |
| Tablet, 834 × 1112 | [Condução](antes-tablet-nervosa-i-1.jpg) | [Condução](depois-tablet-nervosa-i-1.jpg) · [Sinapse](depois-tablet-nervosa-i-2.jpg) |
| Desktop, 1440 × 900 | [Resposta motora](antes-desktop-nervosa-ii-2.jpg) | [Resposta motora](depois-desktop-nervosa-ii-2.jpg) |

## Validação técnica

- No build final, as seis etapas foram abertas nas três rotas reais em celular, tablet e desktop. Confira as capturas para ver a separação entre títulos e indicadores. Os controles de zoom, a troca para o Esquema e os temas claro e escuro foram conferidos, sem rolagem horizontal.
- As seis etiquetas responderam ao toque em 390 px, e o retorno pelo teclado levou o foco à etiqueta correspondente. Em 360 px, a pausa congelou o Canvas, a retomada voltou a animar e a cena respondeu à preferência de movimento reduzido.
- O Chromium carregou os recursos locais das três cenas sem falhas HTTP nem exceções JavaScript.

- Lint, build e `git diff --check` passaram. A suíte completa passou com Chromium configurado em `CHROMIUM_PATH`.

## Continuidade

A aprovação editorial permanece pendente. Conforme a ordem do guia de sistemas, o próximo lote começa por Coordenação Endócrina I e II. A auditoria deve verificar se a relação entre hipotálamo e hipófise permanece legível durante o feedback e se refeição e jejum podem ser distinguidos pela ação dos hormônios.

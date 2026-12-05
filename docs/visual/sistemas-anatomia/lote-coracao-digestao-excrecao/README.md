# Coração e circulação, digestão e excreção

Revisão visual em 05/12/2026, sobre a revisão `e1d8c913` da `main`, após a integração do piloto de respiração.

| Cena | Como reproduzir na base | Ajuste |
| --- | --- | --- |
| Coração e vasos sanguíneos | No Corte anatômico, selecione Ventrículo esquerdo em Câmaras. O detalhe abre, mas o botão de retorno só aparece na inspeção da mitral. Reproduzido a 390, 834 e 1440 px. | Toda inspeção tem um botão de retorno. No corte, voltar também limpa a seleção e devolve o foco ao ponto de inspeção. O Modelo 3D mantém o retorno próprio ao exterior. |
| Fisiologia da Digestão | Na etapa Secreções, avance para Absorção. O botão genérico e a troca de escala não indicam de qual região sai o detalhe. Na vilosidade, é preciso deduzir qual trajetória visual corresponde ao sangue e qual corresponde à linfa. | O intestino delgado recebe uma marca de região, o botão nomeia a vilosidade e o texto associa cada trajetória a seu destino. |
| Fisiologia da Excreção | Na etapa Rim, avance para Filtração. A vista do rim dá lugar ao néfron sem indicar a origem cortical do glomérulo. Em Ajuste, as setas não têm uma correspondência explícita com os dois sentidos de transporte no texto. | O círculo identifica uma região do córtex, o botão nomeia o néfron e o texto associa a reabsorção e a secreção às respectivas setas e sentidos. |

As três cenas usam o mesmo destaque de etapa ativa do piloto. O enquadramento do coração em corte continua com os ventrículos e vasos de referência no campo durante a inspeção da mitral. As marcas de região indicam a origem das ampliações em escala didática. [Heart Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/heart-atlas) · [Organ Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/organ-atlas)

## Capturas

As capturas são da moldura em Chromium com movimento reduzido. As barras fixas externas foram ocultadas somente nas imagens. A página completa foi usada nos testes de interação.

| Janela | Antes | Depois |
| --- | --- | --- |
| Celular, 360 × 800 | — | [Mitral](depois-celular-mitral.jpg) · [Câmara selecionada](depois-celular-camara.jpg) |
| Celular, 390 × 844 | [Mitral](antes-celular-mitral.jpg) · [Intestino](antes-celular-digestao-origem.jpg) · [Rim](antes-celular-excrecao-origem.jpg) | [Intestino](depois-celular-digestao-origem.jpg) · [Rim](depois-celular-excrecao-origem.jpg) |
| Tablet, 834 × 1112 | [Vilosidade](antes-tablet-digestao-detalhe.jpg) · [Filtração](antes-tablet-excrecao-detalhe.jpg) | [Vilosidade](depois-tablet-digestao-detalhe.jpg) · [Filtração](depois-tablet-excrecao-detalhe.jpg) |
| Desktop, 1440 × 900 | [Mitral](antes-desktop-mitral.jpg) | [Mitral](depois-desktop-mitral.jpg) |

## Validação técnica

- Nas três rotas da aba Visual, foram conferidos toque, movimento reduzido e a troca para o Esquema em 390 e 834 px, com as mesmas etapas conferidas por clique em 1440 px. Os dois temas foram abertos, sem rolagem horizontal nos tamanhos testados.
- A inspeção da mitral mantém os ventrículos e os vasos no campo. O retorno desmarca a câmara; em 360 px, o teclado devolveu o foco ao botão da mitral, pausa e retomada responderam e os cinco rótulos do trilho ficaram inteiros.
- As ampliações de vilosidade e néfron responderam aos controles de zoom, e a etapa nova ficou indicada no trilho. No desktop, o coração abriu o Modelo 3D e voltou ao Corte anatômico.
- O piloto de respiração manteve o destaque da etapa Gradiente e mostrou 0 mmHg de diferença em 40 mmHg no build final.
- Os recursos locais carregaram sem falhas HTTP, e o Chromium não reportou exceções JavaScript nas verificações das três rotas.

- `npm run lint`, `npm test`, `npm run build` e `git diff --check` passaram. O teste de paginação, pulado na execução padrão, passou isoladamente com `CHROMIUM_PATH=/usr/bin/chromium`.

## Estado editorial

A avaliação deste lote é técnica. A revisão editorial pode conferir a distinção entre absorção sanguínea e linfática, a origem cortical da filtração e a leitura das duas setas no ajuste do néfron.

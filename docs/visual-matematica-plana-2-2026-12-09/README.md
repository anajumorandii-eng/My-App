# Matemática M-C2: geometria plana imersiva, semelhança, áreas e simetrias (09/12/2026)

Este documento reúne a evidência visual dos oito capítulos que completam a
geometria plana, segundo a regra de entrega de
`docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`. Com o M-C1
(`docs/visual-matematica-plana-2026-12-09/`), os dezesseis capítulos de
geometria plana passam a ter cena 3D imersiva em movimento contínuo.

As demonstrações acontecem movendo placas com espessura: setores que se
desmontam em faixa, a cópia que gira e completa o paralelogramo, a metade da
figura que dobra sobre o eixo e sai da lousa para assentar do outro lado.

## Capítulos (`mathAreaModels.ts`)

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-semelhanca-de-triangulos` | `semelhanca` | O triângulo menor gira, dobra de tamanho e assenta sobre o maior. Com 50° e 70° travados, a base do segundo cresce e encolhe, e o terceiro ângulo segue 60°. Lados 4 e 6 com 40° crescem até 6 e 9, e o terceiro lado confere × 1,5. Os lados 3, 4, 5 e 6, 8, 10 acendem em pares por tamanho. No cenário A, ADE cresce 1,5 vez a partir de A até cobrir ABC: BC = 9. No cenário B, ABC se enche de nove triângulos de lado 1/3, e ADE cobre quatro deles: 9/4. |
| `summary-matematica-razoes-entre-areas-de-figuras-planas` | `razoesAreas` | O triângulo de lado k se enche com k² peças, de 1 a 16. O de 27 cm² tem 9 peças de 3; o semelhante de razão 4/3 tem 16, e 48 cm². Com o ângulo A comum, AD vai de 6 a 9 e AE de 8 a 4, e a razão das áreas chega a 36/48 = 3/4. D desliza sobre BC, e as áreas de ABD e ADC seguem BD : DC. No cenário A, os quatro triângulos do triângulo medial sobem um a um, 1/4 cada. No cenário B, as medianas cortam seis triângulos de 1/6. |
| `summary-matematica-area-do-circulo-e-de-suas-partes` | `areaCirculo` | Dezesseis setores saem do círculo e deitam alternados numa faixa de base πr e altura r. O setor de raio 8 abre até 90°, e a área sobe até 16π. O triângulo dos raios sai do setor e deixa o segmento, 16π − 32 ≈ 18,27. O disco de raio 6 sobe e deixa a coroa de 64π. No cenário A, um dos seis setores de 60° da coroa sobe: 32π/3 ≈ 33,51. No cenário B, a coroa inteira é contornada: 64π ≈ 201,06. |
| `summary-matematica-areas-de-figuras-planas` | `areasFiguras` | O L se separa em 8 × 3 e 4 × 3, 24 + 12 = 36. O canto 4 × 3 que falta desliza para completar 8 × 6 = 48, e sai de novo: 36. Porta e janela saem da parede de 15 m², sobram 11,52 m². A piscina de raio 3 sobe do terreno de 300 m², sobram 271,73 m². No cenário A, o círculo inscrito sai do quadrado de lado 10: 100 − 25π ≈ 21,46. No cenário B, os quatro quartos de círculo dos cantos sobem e deixam a região central com a mesma área. |
| `summary-matematica-areas-de-poligonos` | `areasPoligonos` | A cópia do triângulo de base 6 e altura 4 gira 180° sobre o ponto médio de um lado e fecha o paralelogramo: 12. O mesmo com o trapézio 8, 4 e 3: 18. Os quatro cantos do retângulo 6 × 4 dobram sobre os lados do losango e o cobrem: 12. O hexágono de lado 6 se abre em seis triângulos, que formam um paralelogramo de base 18 e altura 5,2: 93,6. No cenário A, a fórmula do cadarço soma os triângulos da origem a cada lado: 0 + 12 + 17 + 0 = 29, e 29/2 = 14,5. No cenário B, os três cantos do retângulo 5 × 4 sobem: 20 − 5,5 = 14,5. |
| `summary-matematica-identificacao-de-simetrias-i` | `simetriasI` | A metade esquerda da casa gira 180° em torno do eixo, sai da lousa e assenta sobre a direita. A metade do quadrado dobra sobre cada um dos quatro eixos, um por vez. O hexágono gira de 60° em 60° sobre o contorno fixo. O paralelogramo gira 180° em torno do centro e coincide, sem ter eixo. No cenário A, os seis eixos do hexágono acendem. No cenário B, o quadrado com uma marca num lado gira 90° e a marca muda de lugar: sobra um eixo. |
| `summary-matematica-identificacao-de-simetrias-ii` | `simetriasII` | A bandeira dobra no primeiro eixo e depois no segundo, paralelo a 2 de distância, e acaba transladada de 4. Com eixos a 30°, as duas dobras dão um giro de 60° em torno de O. Na colmeia, os três ângulos de 120° acendem em volta do vértice comum. P(3, −5) visita (3, 5), (−3, −5), (−3, 5) e (−5, 3), com o espelho de cada uma aceso. No cenário A, eixo x e depois eixo y levam P a (−3, 5), um giro de 180°. No cenário B, eixo x e depois y = x levam P a (5, 3), um giro de 90°. |
| `summary-matematica-simetrias-e-congruencias` | `congruencias` | O triângulo 3-4-5 gira, desliza e assenta sobre a cópia: k = 1. Translação, rotação e reflexão acontecem uma depois da outra, e os lados 3, 4 e 5 continuam escritos em cada imagem. ABC desliza 5 unidades, e AA′, BB′ e CC′ crescem juntos. O triângulo equilátero dobra sobre cada um dos três eixos. No cenário A, o giro de 90° em torno de O preserva 3, 4 e 5. No cenário B, a ampliação de 1,5 vez dá 4,5, 6 e 7,5: semelhante, não congruente. |

As áreas escritas na cena saem das funções puras de `mathAreaModels.ts`
(`parallelCut`, `commonAngleRatio`, `scaledArea`, `sectorAreaDeg`,
`segmentArea`, `annulusArea`, `regularPolygonArea`, `shoelaceTerms`) e da
fórmula do cadarço aplicada ao próprio polígono desenhado. As reflexões e o
giro saem de `reflectAcross` e `rotateAbout`, em `mathPlaneKit.ts`.
`mathImmersion.test.tsx` confere BC = 9 e 9/4, 48 cm² e 3/4, 16π, 18,27, 64π
e 33,51, 11,52, 271,73 e 21,46, os termos 0, 12, 17 e 0 com 14,5, 93,6, as
imagens (3, 5), (−3, 5) e (5, 3), a composição de duas reflexões a 30° como
giro de 60° e a dobra de 180° que assenta a metade espelhada.

## `mathPlaneKit.ts`

Lousa ajustada à figura, rótulos, segmentos, arcos, cunhas e placas passaram
a um módulo comum, junto com a dobra em 3D (`foldPoints`) e o recorte de meia
figura pelo eixo (`halfOf`). O M-C1 mantém as cópias locais que já tinha:
trocá-las agora mudaria um arquivo já auditado sem necessidade.

## Correções feitas depois da leitura das capturas

- O deslocamento vertical dos rótulos foi escrito pensando na tela (positivo
  desce), mas o `lab` do kit soma ao y do mundo, que sobe. Nas primeiras
  capturas, "27 = 9 × 3", "BD = …", "meio perímetro 18" e "BC = 6 · 6/4 = 9"
  caíam dentro das figuras. Um invólucro local inverte o sinal, e o rótulo de
  lado (`sideLabel`) continua empurrando para fora da figura.
- Os ângulos de 50°, 70° e 60° do critério AA foram para a bissetriz de cada
  vértice. Antes o 70° do triângulo pequeno caía no meio da figura.
- Na composição de reflexões a 30°, a bandeira ficava perto dos dois eixos, e
  a imagem intermediária atravessava o de 30°. A bandeira foi para −100°: a
  intermediária fica a 100° e a final a −40°.
- A translação da etapa 3 de congruências ia na direção (4, 3). O texto diz
  "5 unidades para a direita", e o vetor passou a (5, 0).
- O texto do hexágono falava em "faixa de base 36". Seis triângulos
  alternados formam um paralelogramo de base 18, meio perímetro, que é o que
  a cena mostra. O texto foi corrigido para bater com a figura; a área é a
  mesma.
- A coroa passou a ser desenhada em seis setores de 60°, as emendas do próprio
  problema. Em trapézios de 15°, as 24 emendas pareciam parte da figura.
- O guia tracejado do setor de 90° passou a cobrir só o que falta abrir. Antes
  era o círculo inteiro, e três quartos dele saíam da lousa.
- Números inteiros sem casa decimal ("9", não "9,0") e "1 eixo" no singular.

O resumo do setor dá "32π" para raio 8 e 90°. O valor correto é 16π
(64π · 90/360), e é o que a cena e o texto do capítulo usam.

## Como foi conferido

Playwright com o Chromium do ambiente (swiftshader), servidor local e
`/visual?summary=…`.

Os oito capítulos foram abertos em três combinações:

- 834×1112 no tema caderno, com as cinco etapas e o cenário B da etapa 5;
- 834×1112 no tema noite, com a etapa 1 e a etapa 5 no cenário B;
- 390×844 no tema caderno, com a etapa 1 e a etapa 5 no cenário B.

As 24 combinações estão registradas em `browser-evidence.json`. Todas deram
`changed: true`, `badChecks: []` e `errors: []`.

Em `capturas/` há uma folha por capítulo. A linha de cima traz as cinco etapas
e o cenário B. A linha de baixo traz o tema noite e o celular.

Com movimento reduzido, foram conferidos o hexágono desmontado (paralelogramo
de base 18), os dezesseis setores já deitados com "πr · r = πr²" e as três
isometrias de congruências já aplicadas, cada uma com 3, 4 e 5.

## Limites conhecidos

- A primeira captura de cada etapa é feita logo depois do clique. Por isso,
  várias aparecem no meio da construção: setores em voo, cópia a meio giro,
  peças ainda subindo. Com movimento reduzido, cada cena abre com a construção
  completa.
- Na etapa 2 de congruências, as três isometrias se revezam. No início de cada
  uma, a imagem coincide com o original, e por um instante a lousa mostra um
  triângulo só.

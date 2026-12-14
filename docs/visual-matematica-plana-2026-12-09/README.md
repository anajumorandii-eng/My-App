# Matemática M-C1: geometria plana imersiva, ângulos e medidas (09/12/2026)

Este documento reúne a evidência visual dos oito primeiros capítulos de
geometria plana, segundo a regra de entrega de
`docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`. Cada capítulo ganhou uma cena 3D
imersiva em movimento contínuo, desenhada sobre uma lousa com espessura. As
peças que a demonstração move saem da lousa e voltam a ela: cunhas de ângulo,
triângulos, quadrados de área e a placa do baricentro.

## Capítulos (`mathPlaneModels.ts`)

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-introducao-a-geometria-plana` | `introPlana` | Uma reta gira em torno de A e só acende quando passa por B. Uma semirreta divide o ângulo raso, e os dois lados somam sempre 180°. Duas retas se cruzam, e os opostos mudam juntos. A semirreta assenta em 25°, onde 3x − 10 dá 65°. No cenário A, a cunha de 65° viaja pela transversal até o alterno interno. No cenário B, a cunha de 115° desce e fecha o raso com a de 65°. |
| `summary-matematica-angulos-em-triangulos` | `angTriangulos` | As cunhas de 50° e 70° sobem pela paralela e encaixam ao lado do ângulo de 60°. As mesmas cunhas preenchem o externo de 120°. O vértice anda, e o triângulo passa de obtusângulo a retângulo e a acutângulo. Varetas de 3 e 4 só fecham sobre base entre 1 e 7. No cenário A, a base 6 fecha o triângulo. No cenário B, a base 8 deixa faltar 1. |
| `summary-matematica-angulos-em-poligonos` | `angPoligonos` | Do mesmo vértice, o octógono se divide em 6 triângulos, que somam 1.080°. Os arcos de 135° acendem vértice a vértice. As oito cunhas externas de 45° se juntam no centro e fecham 360°. As diagonais são traçadas a partir de cada vértice. As repetidas aparecem tracejadas: 40 traços para 20 diagonais. No cenário A, o externo de 24° dá 15 lados e 90 diagonais. No cenário B, 72° dá o pentágono com 5 diagonais. |
| `summary-matematica-angulos-e-circunferencias` | `angCircunferencia` | O vértice inscrito anda pelo arco maior, e o ângulo continua 40°, metade do arco de 80°. Apoiado no diâmetro, o inscrito fica reto. As cordas cruzadas giram, e o ângulo continua (100° + 60°)/2 = 80°. As secantes externas dão (120° − 40°)/2 = 40°. No cenário A, o quadrilátero inscrito tem 75°, 95°, 105° e 85°. No cenário B, D sai do círculo, e A + C deixa de dar 180°. |
| `summary-matematica-a-geometria-metrica-plana` | `metricaPlana` | Uma roda de raio 3 rola e deixa no chão o próprio contorno, 6π ≈ 18,85. Um fio do tamanho do raio se dobra sobre o círculo e abre 1 rad ≈ 57,3°. O setor de raio 6 se abre até 60°, com L = 2π e A = 6π. O ponteiro mostra os pares grau/radiano. No cenário A, uma fatia de pizza (50π ≈ 157,08 cm²) sai do disco. No cenário B, as oito bordas somam 40π, o contorno inteiro. |
| `summary-matematica-triangulo-retangulo` | `relacoesMetricas` | A altura corta o triângulo 15-20-25 em dois semelhantes, que se separam. O quadrado de 12 e o retângulo 9 × 16 sobem juntos com 144. O quadrado do cateto 20 e o retângulo 25 × 16 sobem com 400. Os quadrados de 225 e 400 escoam para o de 625. No cenário A, os retângulos 25 × 9 e 25 × 16 dão os catetos 15 e 20. No cenário B, o menor ângulo tem tg = 0,75, ≈ 36,87°. |
| `summary-matematica-o-ponto-medio-e-o-baricentro-de-um-triangulo` | `baricentro` | Duas pontas caminham até se encontrar no ponto médio (3, 0). As três medianas são traçadas e se cruzam em G. Um ponto percorre a mediana de C, que se divide em CG = 6 e GM = 3. Os três vértices convergem para a média (3, 3). No cenário A, a placa apoiada em G balança e para. No cenário B, apoiada no ponto médio de AB, ela tomba para o lado de C. |
| `summary-matematica-a-geometria-da-proporcionalidade` | `proporcionalidade` | A transversal gira sobre três paralelas, e a razão dos segmentos continua 2/3. O triângulo cresce até k = 2, com a área multiplicada por k². A régua da proporção sobe junto ao prédio até 16 m, enquanto os raios paralelos descem. Nove ladrilhos de lado 2 caem no quadrado de lado 6. No cenário A, o terreno maior sobe com 500 m². No cenário B, a cerca é percorrida e cresce só 5/3. |

Os ângulos escritos na cena são medidos na figura desenhada (`angleAt`), não
copiados do texto. Por isso o inscrito continua 40° enquanto o vértice anda, e
a soma A + C sai de 180° quando D deixa a circunferência. As demais funções
puras são `apexFromAngles`, `apexFromSides`, `triangleExists`,
`polygonAngleSum`, `diagonals`, `sidesFromExterior`, `secantVertex`,
`quadAngles`, `arcLength`, `sectorArea`, `fromProjections`, `centroid` e
`heightByShadow`. `mathImmersion.test.tsx` confere 25° e 65°, o alterno de
65° e o colateral de 115°, o ápice de 60°, as varetas 3-4-6 e 3-4-8, 1.080°,
135°, 20, 15 e 90, 5 e 5, os ângulos de 40°, 90°, 80° e 40°, o quadrilátero
75-95-105-85, 2π e 6π, 50π e 40π, h = 12 com catetos 20 e 15, G(3, 3) com 6
e 3, 16 m e 500 m².

## Chave repetida entre famílias

A primeira versão usou a chave `trianguloRetangulo`, que já existia na
trigonometria. Em `MATH_CHAPTERS` a chave nova sobrescreveu a antiga sem
aviso. A busca da família parava na trigonometria, então
`summary-matematica-triangulo-retangulo` abria a cena do prédio de 35 m. O
teste de registro não pegou o erro, porque lê o mesmo objeto já mesclado. A
chave passou a ser `relacoesMetricas`. Um teste novo compara a soma das
chaves das famílias com o tamanho de `MATH_CHAPTERS`.

## Câmera e lousa

A família usa a câmera quase frontal (inclinação −0,2), como a geometria
analítica. x e y têm a mesma escala, porque um ângulo reto precisa parecer
reto. A lousa se ajusta à figura, e a câmera amplia na mesma razão, com teto
de 1,45×. Grade e eixos só aparecem no baricentro, o único capítulo dado em
coordenadas.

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

Correções feitas depois da leitura das capturas:

- A chave `trianguloRetangulo` foi trocada por `relacoesMetricas`, como
  descrito acima.
- A transversal fixa do teorema de Tales ficou vertical, para os segmentos
  medirem exatamente os 2 e 3 escritos ao lado (inclinada, mediam 2,09 e 3,13).
- O prédio da sombra aparece inteiro desde o início. O que sobe é a régua da
  proporção. Antes o raio de sol saía do topo de um prédio que ainda não
  existia.
- As somas A + C e B + D saíram de dentro do quadrilátero, onde cobriam os
  rótulos dos ângulos.
- Os arcos das cordas e das secantes passaram a se chamar "arco 100°",
  "arco 40°" e assim por diante. "40°" sozinho, dentro do círculo, se
  confundia com o ângulo de 40° no vértice externo.
- Quatro legendas saíram de cima de retas: "retas por A", a conta de
  3x − 10, o 65° de cima e "diâmetro: arco 180°".

## Limites conhecidos

- A primeira captura de cada capítulo é feita logo após o carregamento. Por
  isso, várias etapas aparecem no meio da construção: cunha a caminho, base
  crescendo, triângulos ainda unidos. Com movimento reduzido, cada cena abre
  com a construção completa.
- A roda da etapa 1 da métrica precisa de uma janela larga (o contorno
  desenrolado mede 18,85 para um raio de 3). Por isso a figura ocupa menos
  altura que nas outras etapas.

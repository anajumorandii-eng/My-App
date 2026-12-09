# Matemática M-B — geometria espacial imersiva — 09/12/2026

Este documento reúne a evidência visual dos seis capítulos de geometria
espacial, segundo a regra de entrega de
`docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`. Cada um tem cena 3D imersiva em
movimento contínuo e usa a base de Matemática que entrou no bloco M-A
(trigonometria).

## Capítulos (`mathSpaceModels.ts`)

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-o-universo-tridimensional` | `universo` | O cubo de aresta 6 gira e mostra arestas paralelas, com o plano diagonal comum, arestas concorrentes num vértice e arestas reversas. Mostra também a reta perpendicular a um plano, conferida por duas retas concorrentes que giram a 70° uma da outra, e o desenho em perspectiva com as arestas ocultas tracejadas. No cenário B, as mesmas duas direções num único plano se cruzam. |
| `summary-matematica-cubos-e-paralelepipedos` | `paralelepipedo` | Camadas de 12 cubinhos empilhadas até 144 cm³. As seis faces se afastam em três pares (192 cm²). A diagonal da base mede 5 e a diagonal do bloco mede 13. O quadrado de lado 19 se decompõe em 169 + 192. No cenário B, √135 ≈ 11,6 contra o quadrado de 9, tracejado. |
| `summary-matematica-prismas` | `prismas` | A base hexagonal sobe e deixa as faces. Dez fatias de 12 cm² dão 120 cm³, retas ou empurradas de lado (Cavalieri). A planificação mostra 24 × 15 + 2 bases. O hexágono aparece em seis triângulos (≈ 623,5 cm³). No cenário B, as arestas se inclinam 30° (h ≈ 13, ≈ 540 cm³). |
| `summary-matematica-piramides` | `piramides` | As três pirâmides que montam o cubo se separam. A pirâmide de 48 cm³ aparece dentro do prisma de 144, com o triângulo 3-4-5 do apótema. As quatro faces se abrem até ficarem planas (60 cm²). O tronco de 42 cm³ aparece com a pirâmide de cima levantada. No cenário B, o corte fica a 1 cm do topo (k = 1/4, tronco de 47,25 cm³). |
| `summary-matematica-solidos-de-revolucao` | `revolucao` | O retângulo gira e deixa o cilindro como rastro, com o ângulo ao vivo. Um disco percorre a altura (300π). A lateral desenrola num retângulo de 10π por 12. O triângulo gira e gera o cone de 100π. A esfera inscrita mostra a razão 3 : 2, com um anel de corte que sobe e desce. No cenário B, o cone inscrito completa 3 : 2 : 1. |
| `summary-matematica-razoes-entre-volumes-de-solidos` | `razoesVolumes` | 8 e 27 cubinhos montados um a um. Um cubo cresce de k = 1 a 1,5, com aresta, face e volume escalando ao vivo (k, k², k³). No cone de volume 300 cortado a 8 do vértice, o de cima tem ≈ 88,9 e o tronco ≈ 211,1. No cenário B, a razão tomada com a altura do tronco (4 de 12) é marcada como erro. |

As medidas exibidas saem de funções puras de `mathSpaceModels.ts`, que
`mathImmersion.test.tsx` confere: 144, 192, 13, 623,5, 540, 48, 42, 47,25,
300π, 170π, 432 : 288 : 144, 88,9, 211,1 e 288,9.

## Sólidos com arestas ocultas (`mathSolids.ts`)

Os sólidos são malhas de vértices e faces, desenhadas face a face. A cada
quadro, a visibilidade de cada aresta é decidida pela câmera: uma aresta só
fica tracejada quando todas as faces que a tocam estão de costas. Por isso o
tracejado continua certo quando a estudante gira o sólido. Fixar no código
quais arestas são ocultas daria um desenho errado assim que a câmera saísse
do ângulo de projeto.

Nas superfícies curvas (cilindro, cone e tronco de cone), só os anéis das
bases e o contorno aparente ganham traço. Sem isso, o cilindro viraria um
prisma de 28 lados.

O teste confere que um cubo visto de quatro ângulos diferentes mostra
exatamente três faces.

## Câmera

Gráficos e figuras planas são lidos de frente: inclinação −0,2. Os sólidos
pedem inclinação −0,38 para mostrar o topo. Sem ela, o cubo vira um quadrado
com uma faixa e a aresta escondida não se distingue da visível. Por isso a
câmera passou a ser escolhida por família em `MathImmersion.tsx`.

A caixa de sondas do kit Q5 foi medida para cenas de ±110 em x. Com ela, os
sólidos ocupavam um terço do palco. A câmera da família espacial é ampliada
em 1,4×. Medidas e proporções do mundo não mudam.

## Como foi conferido

- Playwright com o Chromium do ambiente (swiftshader), servidor local, `/visual?summary=…`.
- Os seis capítulos foram abertos em três combinações:
  - 834×1112 no tema caderno, com as cinco etapas e o cenário B da etapa 5;
  - 834×1112 no tema noite, com a etapa 1 e a etapa 5 no cenário B;
  - 390×844 no tema caderno, com a etapa 1 e a etapa 5 no cenário B.
- Nas 18 combinações registradas em `browser-evidence.json`:
  - `changed: true`;
  - `badChecks: []`;
  - `errors: []`.
- Em `capturas/`, há uma folha por capítulo:
  - na linha de cima, as cinco etapas e o cenário B;
  - na linha de baixo, o tema noite e o celular.
- Correções feitas depois da leitura das capturas:
  - Câmera ampliada em 1,4×, porque os sólidos ocupavam um terço do palco.
  - Paralelepípedo passou de 8 para 10 unidades por cm. A base 3 × 4 da
    diagonal da face ficava espremida.
  - A abertura das faces da pirâmide foi ampliada.
  - O prisma da etapa 1 parte de uma altura maior. Antes começava achatado
    e as duas legendas se sobrepunham.
  - Duas legendas saíram de cima das figuras:
    - "pé (projeção de P)", que estava sobre as retas do plano;
    - "k = 3/2 → k³ = 27/8", que estava sobre o cubo menor.
  - Dois títulos foram encurtados para caber nos limites de tipografia:
    - "Nem cruza, nem paralela" virou "Sem plano comum.";
    - a unidade "432π / 288π" virou "Cilindro / esfera".

## Limites conhecidos

- No prisma oblíquo, a altura tracejada desce do centro da base de cima e
  chega ao plano da base fora do hexágono. É a altura correta de um prisma
  oblíquo, mas o pé não fica sobre a figura.
- Na lateral desenrolada do cilindro, as bases aparecem só como contorno
  tracejado, para não cobrir o retângulo que se abre.

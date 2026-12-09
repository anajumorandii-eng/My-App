# Matemática M-A — trigonometria imersiva — 09/12/2026

Este documento reúne a evidência visual do bloco M-A de Matemática
(trigonometria), seguindo a regra de entrega de
`docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`. São sete capítulos com cena 3D
imersiva em movimento contínuo, no mesmo padrão das cenas de Química Q5 e
Física F5. É o primeiro bloco da série que leva a cena imersiva aos 72
capítulos de Matemática que ainda abriam o suplemento espacial genérico.

## Capítulos (`mathTrigModels.ts`)

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-trigonometria-no-triangulo-retangulo` | `trianguloRetangulo` | Seno, cosseno e tangente como razões de lados de um triângulo que gira no espaço. Prédio de 35 m visto a 30°: distância de 61,03 m. No cenário B, o ângulo de depressão medido a partir da horizontal. |
| `summary-matematica-relacoes-trigonometricas-em-poligonos` | `poligonos` | Lei dos senos com 2R ≈ 18,7 e lei dos cossenos com c = √79 ≈ 8,89. Pitágoras como caso de C = 90°, área ≈ 98 com b ≈ 16,9 e o caso ambíguo: com a = 6 o arco corta a base duas vezes; no cenário B, com a = 12, uma só. |
| `summary-matematica-a-trigonometria-dos-numeros-reais` | `numerosReais` | O ciclo trigonométrico, o radiano como arco igual ao raio e os quadrantes. 1.000° tem primeira determinação 280°. No cenário B, −1.000° dá 80°. |
| `summary-matematica-outras-razoes-trigonometricas` | `outrasRazoes` | Tangente, secante, cossecante e cotangente como segmentos do ciclo, com tg = 3/4, sec = 5/4 e cossec = 5/3. Quadrados de área mostram tg² + 1 = sec²; no cenário B, 1 + cotg² = cossec². |
| `summary-matematica-a-relacao-fundamental-da-trigonometria` | `relacaoFundamental` | sen² + cos² = 1 como Pitágoras no ciclo. Com sen = 3/5 no 2º quadrante, cos = −4/5. Diferença de quadrados (1 − cos)(1 + cos) = sen². No cenário B, ângulos diferentes (40° e 70°) quebram a identidade: a soma vale ≈ 0,53. |
| `summary-matematica-transformacoes-trigonometricas` | `transformacoes` | sen 75° = (√6 + √2)/4 pela soma de arcos, sen 2a = 24/25 e cos 2a = −7/25. Uma régua de −1 a 1 mostra que somar senos não é seno da soma. No arco metade, a = 60° e, no cenário B, a = 300° dão sinais opostos (±0,866). |
| `summary-matematica-funcoes-trigonometricas` | `funcoesTrig` | A senoide nascendo do ponto que gira no ciclo. Período T = 4π para sen(x/2) e T = π para sen 2x; amplitude e deslocamento. Modelo de temperatura com 25,2 °C. No cenário B, o cosseno é o seno adiantado de 90°. |

As contas exibidas saem de funções puras de `mathTrigModels.ts`, que
`mathImmersion.test.tsx` confere. O mesmo teste confere os limites de
tipografia de cada etapa:

- título com até 11 caracteres por linha;
- trilho com até 6;
- rótulo com até 20;
- nenhuma letra grega minúscula no kicker ou na unidade.

As primitivas de desenho em lousa (`mathKit.ts`) também ficam disponíveis
para os blocos seguintes:

- lousa, grade, eixos e curva amostrada (a curva é cortada nas assíntotas);
- placa extrudada, barra 3D, arco de ângulo, marca de ângulo reto e ciclo
  trigonométrico.

## Como foi conferido

- Playwright com o Chromium do ambiente (swiftshader), servidor local, `/visual?summary=…`.
- Os sete capítulos foram abertos em três combinações:
  - 834×1112 no tema caderno, com as cinco etapas e o cenário B da etapa 5;
  - 834×1112 no tema noite, com a etapa 1 e a etapa 5 no cenário B;
  - 390×844 no tema caderno, com a etapa 1 e a etapa 5 no cenário B.
- O resultado está em `browser-evidence.json`. Para cada combinação:
  - `changed: true`, ou seja, duas capturas do canvas com 700 ms de intervalo
    diferem e a cena está em movimento;
  - `badChecks: []`, sem rolagem horizontal e sem marcador fora do canvas;
  - `errors: []`, sem erro de console nem de página.
  O resultado vale para as 21 combinações.
- Em `capturas/`, uma folha por capítulo:
  - na linha de cima, as cinco etapas e o cenário B em 834 px;
  - na linha de baixo, o tema noite e o celular.
- Correções feitas depois da leitura das capturas:
  - Antes, o marcador de toque cobria peças. Agora estas ficam reservadas:
    - o prédio;
    - o círculo circunscrito;
    - a barra ingênua de transformações;
    - o ciclo do arco metade.
  - Na lei dos cossenos, o triângulo girava o ângulo C, e c chegava a 8,97
    com o texto dizendo 8,89. C ficou fixo em 60°.
  - No caso ambíguo, o arco de raio a era desenhado abaixo da base. Agora só
    a parte que pode cortar a reta aparece.
  - "Somar não é somar" virou uma régua de −1 a 1 com três barras em camadas.
    Antes, as barras se sobrepunham no mesmo plano.
  - O fundo da lousa, opacidade 0,5 no tema caderno, deixava a cena cinzenta.
    Caiu para 0,3.
- Os E2E `visual-refinement-continuation.spec.ts` e `visual-recovery.spec.ts`
  usavam o capítulo de trigonometria no triângulo retângulo, que agora abre
  a cena imersiva. Ele foi trocado por `summary-matematica-estatistica-descritiva`,
  que ainda abre o suplemento espacial. Esse capítulo é do bloco M-F e
  precisará ser trocado de novo quando M-F chegar.

## Limites conhecidos

- No triângulo retângulo, o prédio e a distância usam escala própria para
  caber no palco. As medidas valem pelos rótulos, não pela régua do chão.
- Nas funções, os eixos mostram poucos marcos (0, π, 2π…) para não disputar
  espaço com a curva.

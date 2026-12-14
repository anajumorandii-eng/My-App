# Matemática M-B2: geometria analítica imersiva (09/12/2026)

Este documento reúne a evidência visual dos oito capítulos de geometria
analítica, segundo a regra de entrega de
`docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`. Cada capítulo tem uma cena 3D
imersiva em movimento contínuo, desenhada sobre uma lousa cartesiana. Regiões,
retas e pontos ficam em alturas diferentes acima da lousa, para que a camada
de cima não esconda a de baixo.

## Capítulos (`mathAnalyticModels.ts`)

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-introducao-a-geometria-analitica` | `introAnalitica` | Um ponto anda x na horizontal e depois y na vertical até A(1, 2) e B(4, 6). O triângulo de catetos 3 e 4 dá d = 5. O ponto C desliza até alinhar (1, 1), (3, 5) e (5, 9), e a área cai a 0. Os quadrantes acendem conforme o sinal do ponto que gira. A simetria pelo eixo x leva P(3, 2) a (3, −2). No cenário B, pela origem, a imagem é (−3, −2). |
| `summary-matematica-lugar-geometrico-e-equacao-da-circunferencia` | `circunferencia` | Os pontos a 4 de C(2, −3) vão se acendendo. Os catetos (x − 2) e (y + 3) mudam enquanto o raio gira. A forma geral corta o eixo x em 2 ± √7. Ao completar quadrados com +13, o raio encolhe até sobrar o ponto (3, −2). Com +4, k = 9 e r = 3. No cenário B, +17 dá k = −4: o conjunto é vazio e a cena mostra só um contorno fantasma. |
| `summary-matematica-estudo-analitico-da-reta` | `reta` | Um degrau de 1 por 2 percorre a reta de A(1, 2) a B(4, 8), e a razão não muda em nenhum trecho. O ângulo com o eixo é ≈ 63,4°. O coeficiente linear desce até y = 2x. A reta gira 90° até m₁ · m₂ = −1 com 3x + 4y − 12 = 0. A cena termina na perpendicular 4x − 3y + 7 = 0 por (2, 5). No cenário B, a paralela é 3x + 4y − 26 = 0. |
| `summary-matematica-posicoes-relativas-entre-duas-retas` | `duasRetas` | Entre as paralelas, a distância vertical fica sempre 8. 4x − 2y + 6 = 0 desce até coincidir com y = 2x + 3. As concorrentes se cortam em (6/7, 25/7), com tg θ = 7 (≈ 81,9°). No cenário B, m₂ = −1/3 e o ângulo é reto. |
| `summary-matematica-distancia-entre-um-ponto-e-uma-reta` | `distanciaPR` | Um segmento varre a reta a partir de P(2, 3), e o menor comprimento é 1,2, no pé da perpendicular. A fórmula aparece como \|6\| / 5. O vértice do triângulo desliza com altura 5, e a área fica 15. Os semiplanos se colorem pelo sinal: +6 em P, −12 na origem. O círculo tangente tem r = 1,2. No cenário B, P(4, 0) está na reta e d = 0. |
| `summary-matematica-posicoes-relativas-entre-uma-reta-e-uma-circunferencia` | `retaCirc` | A reta 3x + 4y = c desliza diante de x² + y² = 25 e passa de secante a tangente e a externa (d = c/5). Na tangência, Δ = 0 e há uma raiz dupla. O raio até (3, 4) é perpendicular à tangente. No cenário B, c = 20 corta a circunferência em (0, 5) e (4,8; 1,4). |
| `summary-matematica-introducao-ao-estudo-analitico-das-conicas` | `conicas` | Um plano de inclinação variável corta o cone duplo. A curva é calculada como a interseção real do plano com o cone, e o nome muda com tg α · tg φ (< 1 elipse, = 1 parábola, > 1 hipérbole). Na elipse, os fios até os focos (±√5, 0) somam 6. Na hipérbole, a diferença até (±√13, 0) é 6. Na parábola y² = 12x, as distâncias ao foco e à diretriz x = −3 crescem iguais. No cenário B, o sinal de menos abre a hipérbole. |
| `summary-matematica-representacao-geometrica-de-inequacoes` | `inequacoes` | O semiplano 2x + y − 4 ≤ 0 se ergue da lousa. A origem dá −4 ≤ 0 e (3, 3) dá 5 > 0. Os pontos da borda entram na solução. Um ponto entra e sai do disco x² + y² < 9 e da faixa \|x\| < 2. O sistema x, y ≥ 0 e x + y ≤ 10 recorta um triângulo de área 50. No cenário B, x + y ≥ 10 deixa a região aberta. |

Os números escritos na cena saem de funções puras aplicadas à mesma geometria
desenhada: `distance`, `triangleAreaPts`, `completeSquares`, `slope`,
`footOf`, `pointLineDistance`, `meet`, `angleBetween`, `tangentDelta`,
`lineCircleXs`, `ellipseFocus`, `hyperbolaFocus` e `conicKind`.
`mathImmersion.test.tsx` confere 5, área 0, C(2, −3) com r² = 16, k = 0, 9 e
−4, m = 2, (6/7, 25/7), tg θ = 7, 90°, 1,2, pé sobre a reta, +6 e −12, área
15, Δ = 0 em (3, 4), cortes em (0, 5) e (4,8; 1,4), √5, √13, a soma 6 em três
pontos da elipse e a área 50 do sistema.

As regiões são recortadas pelo algoritmo de Sutherland–Hodgman (`clipHalf`),
e o teste mede a área do triângulo que sai dele. Assim, a placa desenhada é a
mesma região que a inequação descreve.

## Câmera e lousa

A família usa a câmera quase frontal dos gráficos (inclinação −0,2). x e y
usam a mesma escala, porque um ângulo reto precisa parecer reto.

O kit ajusta a câmera pela largura do palco. Com uma janela alta (a reta vai
de 0 a 9 em y), a lousa ocupava só um terço da tela. Por isso a lousa passou
a ter o tamanho da janela de dados, e a câmera amplia na mesma razão, com
teto de 1,45×.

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

- Lousa ajustada à janela de dados e câmera ampliada, porque as cenas ocupavam
  um terço do palco.
- Janelas estreitas foram alargadas (reta, duas retas, introdução, parábola),
  para as legendas terem lado livre.
- Treze legendas saíram de cima das retas e curvas que nomeiam, entre elas
  "y = 2x + 3", "3x + 4y − 26 = 0", "m₁ · m₂ = −3/2", "d = 5 = r" e
  "(±√13, 0)".
- Os semiplanos da distância ponto-reta trocaram de cor. O lado da origem
  (−12) tinha a cor de alerta, enquanto o ponto da origem tinha a cor de
  acerto.
- A etapa "Delta decide" deixou de varrer c. O texto lê "Δ = 0, uma raiz
  dupla" e a cena mostrava Δ = 10.346 e duas raízes.
- O rótulo do ponto que percorre os quadrantes saiu, porque caía sobre o do
  quadrante aceso, que já diz o sinal.

## Limites conhecidos

- A primeira captura de cada capítulo é feita logo após o carregamento. Por
  isso, na etapa 1 da circunferência, aparecem só os primeiros pontos do
  lugar geométrico. Com o tempo a volta se completa. Com movimento
  reduzido, a cena já abre com os 36 pontos.
- O corte do cone fica fora da lousa: é a única etapa da família com sólido.
  Ela usa a mesma câmera frontal, que mostra o cone de lado e o plano de
  corte inclinado.

# Matemática M-E1: exponencial e logaritmos (10/12/2026)

Quatro capítulos ganham cena 3D imersiva em movimento contínuo (`mathLogChapters.ts` e `mathLogModels.ts`):

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-introducao-ao-modelo-exponencial` | `expModelo` | Colunas que somam 100 contra colunas que dobram, com o acréscimo pintado na ponta. Juros de 8% levam R$ 2.000 a R$ 2.519,42. 2ᵗ alcança 10t perto de t = 5,9. 80 g perdem metade a cada 10 anos até 10 g. As colunas de 1,5ᵗ contrastam com as de (2/3)ᵗ, que têm assíntota. |
| `summary-matematica-introducao-aos-logaritmos` | `logIntro` | Uma escada de dobros até 32 (log₂ 32 = 5) e uma régua de cálculo em 3D. Deslizar a régua soma log 2 e log 3 e cai no 6. Três segmentos de log 2 terminam no 8. Cinco segmentos de log 2 cabem em log 32. 72 = 2³ · 3² aparece na régua, e a regra falsa log(2 + 3) erra o alvo. |
| `summary-matematica-equacoes-e-funcoes-logaritmicas` | `logFuncoes` | 2ˣ gira em torno de y = x e vira log₂ x. A base varia e a curva sobe ou desce, sempre por (1, 0). log₂(x + 3) = log₂(2x − 1) se cruza em x = 4. A curva juntada de log x + log(x − 3) mostra de onde vem a raiz espúria −2. A inequação de base 1/2 vale em 2/3 < x < 3, e a de base 2 em x > 3. |
| `summary-matematica-modelagem-exponencial-de-problemas` | `expModelagem` | A colônia dobra a cada 3 h até 8.000. Uma placa perde metade a cada meia-vida. As fileiras "+10" e "+10%" chegam a 200 e 259,37. A reta y = 0,2 corta (1/2)^(t/8) em 18,58 anos. 10.000 bactérias chegam em 12,97 h; no modelo afim, só em 57 h. |

A régua de cálculo é o objeto que dá corpo à propriedade: o número v fica a uma distância log v do 1, e por isso enfileirar segmentos multiplica.

Os números escritos nas cenas saem de funções puras testadas em `mathImmersion.test.tsx`:
- `compound`, `decay`, `halvings` e `expBeatsLinear`;
- `logEquationValid` e `logIneqHolds`;
- `timeToFraction`, `timeToReach` e `linearTime`.

A raiz −2 é marcada como espúria porque `logEquationValid` a recusa.

## Escolhas que não são óbvias

- O cruzamento de 2ᵗ com 10t não tem fórmula fechada. Ele sai por bisseção e dá t ≈ 5,88.
- Valores de ordens de grandeza diferentes (R$, bactérias, frações de 0 a 1) usam a lousa com o eixo y comprimido das cenas de funções (`sheetQ`). Esses quadros não têm grade quadrada, e as marcas dos eixos dão os valores reais.

## Verificação

- Auditoria em Chromium real:
  - iPad em retrato (834 × 1112), tema caderno: todas as etapas e o cenário B;
  - iPad em retrato, tema noite: etapa 1 e 5B;
  - celular (390 × 844): etapa 1 e 5B.
- Resultado nas 12 combinações (`browser-evidence.json`): a cena se move, não há rolagem horizontal, o rótulo de foco fica dentro do canvas e o console fica sem erros. As pranchas estão em `capturas/`.
- Movimento reduzido (`capturas/movimento-reduzido.webp`): a etapa 5 mostra a construção completa.
- Correções feitas a partir das capturas:
  - rótulos das colunas empilhados uns sobre os outros;
  - valores em reais sem separador de milhar;
  - a régua deslizante, pequena numa lousa larga demais;
  - a notação `log_{1/2}` e `log_a`, trocada por log₁/₂ e logₐ.
- `npm run lint` limpo e `npm test` verde antes do envio.

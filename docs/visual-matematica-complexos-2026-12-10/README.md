# Matemática M-E2: módulo, complexos e polinômios (10/12/2026)

Cinco capítulos ganham cena 3D imersiva em movimento contínuo (`mathComplexChapters.ts` e `mathComplexModels.ts`):

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-modulo-de-um-numero-real` | `moduloReal` | Uma barra com corpo liga o ponto ao zero (\|x\|) e depois liga dois pontos (\|−2 − 5\| = 7). A reta 2x − 3 gira em torno do eixo x a parte negativa e forma o V. A linha y = 7 corta o V em −2 e 5. A linha y = k desce até não haver solução. \|3x − 6\| ≥ 9 dá duas regiões; < 9 dá um intervalo. |
| `summary-matematica-numeros-complexos` | `cxIntro` | Multiplicar por i gira a seta 90°: 1 → i → −1. A soma (3 + 2i) + (1 − 4i) = 4 − 2i aparece com as setas em fila. O produto é um quadro de quatro casas, em que −8i² vira +8 e o resultado é 11 − 10i. Na divisão, o conjugado leva o denominador para o eixo real (5), e 7 + 11i encolhe até 1,4 + 2,2i. As raízes de x² + c sobem para o eixo imaginário quando c passa de 0. |
| `summary-matematica-a-geometria-dos-numeros-complexos` | `cxGeometria` | 3 + 4i gira na circunferência de raio 5 com os catetos. 1 + i ganha o arco de 45°. O produto por √3 + i gira 30° e estica 2 vezes. As potências de 1 + i formam uma espiral até −4. As raízes cúbicas de 8 formam um triângulo e as quartas de 16 um quadrado. |
| `summary-matematica-polinomios` | `polinomios` | Um ponto percorre P(x) = x³ − 2x² − 5x + 6. A tabela de Briot-Ruffini se preenche casa a casa: resto 0 por (x − 1) e resto −4 = P(2) por (x − 2). As raízes 1, 3 e −2 acendem uma a uma. P + 8 corta o eixo uma vez só. |
| `summary-matematica-equacoes-polinomiais` | `polEquacoes` | Três barras de fator e a barra do produto zeram juntas em 1, 2 e 3. A soma de Girard é uma régua de segmentos 1 + 2 + 3 = 6. O produto é uma caixa de seis cubos. Duas raízes se juntam em uma raiz dupla. 3 − 2i é o reflexo dobrado de 3 + 2i no eixo real. |

Os números escritos nas cenas saem de funções puras testadas em `mathImmersion.test.tsx`:
- `solveAbsEq`, `absGeHolds` e `absLtHolds`;
- `cmul`, `cdiv`, `cpow` e `nthRoots`;
- `ruffini`, `evalPoly` e `realRoots`;
- `girard` e `conjugateQuadratic`.

O resto −4 da tabela é o mesmo `evalPoly(P3, 2)`, e é por isso que a cena pode afirmar que os dois coincidem.

## Escolhas que não são óbvias

- **O gráfico do módulo nasce de uma dobra 3D.** A parte da reta abaixo do eixo gira 180° em torno dele, com `foldGraph`. A regra "|f| = f ou −f" vira o movimento que a produz.
- **A raiz conjugada também é uma dobra.** 3 − 2i não aparece pronta: é 3 + 2i girando em torno do eixo real.
- **O produto de Girard é volume.** 1 · 2 · 3 vira uma caixa de seis cubos com profundidade de um cubo. Um retângulo plano mostraria só 1 · 2 ou 2 · 3.
- **P(x) + 8 continua tendo três raízes.** O texto diz que duas são complexas, para não sugerir que a curva "perdeu" raízes.

## Verificação

- Auditoria em Chromium real:
  - iPad em retrato (834 × 1112), tema caderno: todas as etapas e o cenário B;
  - iPad em retrato, tema noite: etapa 1 e 5B;
  - celular (390 × 844): etapa 1 e 5B.
- Resultado nas 15 combinações (`browser-evidence.json`): a cena se move, não há rolagem horizontal, o rótulo de foco fica dentro do canvas e o console fica sem erros. As pranchas estão em `capturas/`.
- Movimento reduzido (`capturas/movimento-reduzido.webp`): a tabela do teorema do resto aparece completa.
- Correções feitas a partir das capturas:
  - o quociente escrito "x² − 1x − 6", agora `polyStr`;
  - "1 de 1 cortes";
  - o rótulo do fator x² − 6x + 13, que ficava em cima da curva.
- `npm run lint` limpo e `npm test` verde antes do envio.

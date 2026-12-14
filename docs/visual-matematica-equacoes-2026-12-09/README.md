# Matemática M-D1: equações, inequações, técnicas algébricas e modelagem (09/12/2026)

Seis capítulos ganham cena 3D imersiva em movimento contínuo (`mathEquationChapters.ts` e `mathEquationModels.ts`):

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-igualdades` | `igualdades` | A balança de 2x + 3 = 11: três unidades saem dos dois pratos e cada prato se divide ao meio, até x = 4. Tirar 3 de um prato só desequilibra a balança. A raiz espúria de √(x + 3) = x − 3 (x = 1) aparece no gráfico. O furo de (x² − 4)/(x − 2) em (2, 4) dá S = ∅. O sistema se resolve por substituição, com as retas cruzando em (6, 4), ou por adição, quando y e −y saem juntos da balança. |
| `summary-matematica-desigualdades` | `desigualdades` | Somar 3 desloca os dois pontos juntos. Multiplicar por −1 gira a reta real 180° no espaço. A semirreta de x < −3 vai até a bolinha vazia. O quadro de sinais tem um ponto que varre a reta. (x − 1)/(x² − 4) ≤ 0 aparece na reta ou no gráfico com assíntotas. |
| `summary-matematica-equacoes-do-2-grau` | `segundoGrau` | Δ = 1 com raízes 2 e 3. O c varia e a parábola passa por duas raízes, raiz dupla (6,25) e nenhuma. Soma e produto aparecem em barras e num retângulo 2 × 3. As raízes 2 e 5 caem no eixo e montam x² − 7x + 10. O vértice (2,5; −0,25) contrasta com x² − 2x + 5 (1 ± 2i). |
| `summary-matematica-tecnicas-algebricas` | `tecnicasAlgebricas` | Placas que voam e se encaixam: (a + b)² = 9 + 12 + 4. a² − b² vira um retângulo 7 × 3 quando a tira gira. Em (a − b)², o canto sai duas vezes e volta uma. x² + 5x + 6 vira o retângulo (x + 2)(x + 3). Para cancelar, o lado comum x + 2 sobe; o outro cenário mostra a assíntota x = −2. |
| `summary-matematica-modelagem-algebrica-de-problemas-i` | `modelagemLinear` | Barras de 2x + 3 contra 2(x + 3). As barras de x + (x + 1) = 47 dão 23 e 24, e as de x + (x + 2) = 46 dão 22 e 24. 3x = 50 cai entre 16 e 17. 100 → 120 → 96 e 100 → 80 → 96 dão o mesmo −4%. |
| `summary-matematica-modelagem-algebrica-de-problemas-ii` | `modelagemQuadratica` | A placa de perímetro 40 se deforma enquanto a parábola da área é desenhada (máx. 100). O retângulo da receita (50 − 4x)(200 + 30x) tem vértice ≈ 2,92, e entre 2 e 3 o inteiro vencedor é 3 (R$ 11.020). Na cerca x(40 − 2x), o domínio x ≤ 8 deixa o vértice fora. A bola h = 20t − 5t² chega a 20 m em t = 2 ou volta ao chão em t = 4. |

Os números escritos nas cenas saem de funções puras testadas em `mathImmersion.test.tsx`:
- `solveLinear`, `quadraticRoots`, `sqrtCandidates` e `satisfiesSqrtEquation`;
- `quotientIneq`, `vertexX`, `revenue`, `bestInteger`, `boundedArgmax` e `ballHeight`.

A raiz espúria é marcada porque `satisfiesSqrtEquation` a recusa, não por rótulo fixo.

## Dado inconsistente do resumo

O resumo de Equações do 2º grau propõe "soma 7, produto 10, uma é o dobro da outra". Soma 7 e produto 10 dão as raízes 2 e 5, e 5 não é o dobro de 2. A cena usa 2 e 5, que satisfazem a soma e o produto, e não reproduz a condição contraditória.

## Verificação

- Capturas em Chromium real (1366 px), com duas rodadas de leitura. Correções feitas a partir delas:
  - rótulos brancos sobre placas, ilegíveis, agora em tinta escura;
  - curvas distintas que tinham a mesma cor no tema caderno (`curve` e `accent` são iguais);
  - a proporção das lousas das parábolas;
  - cores translúcidas passadas a peças sombreadas.
- `npm run lint` limpo e testes de Matemática verdes (132).
- Por pedido da estudante (limite de uso), a auditoria formal em três viewports e a suíte completa local ficaram para o CI.

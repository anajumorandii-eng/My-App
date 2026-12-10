# Matemática M-F3: matrizes (10/12/2026)

Três capítulos de matrizes ganham cena 3D imersiva em movimento contínuo, definidos em `mathMatrixChapters.ts` e `mathMatrixModels.ts`. Com eles, todos os capítulos de Matemática passam a abrir cena imersiva.

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-multiplicacao-de-matrizes` | `mxProduto` | A linha de A e a coluna de B se acendem. Uma ficha percorre cada par e a casa de A · B se preenche com 19, 22, 43 e 50. Os blocos 2 × 3 e 3 × 2 encaixam pelo 3 do meio e deixam 2 × 2. AB e BA saem lado a lado sem nenhuma casa igual. Duas matrizes não nulas têm produto nulo. S · R gira e depois estica. O cenário B, R · S, estica antes e deixa o retângulo em pé. |
| `summary-matematica-determinantes` | `mxDet` | As diagonais 2 · 5 e 3 · 4 dão −2. O quadrado unitário se deforma no paralelogramo das colunas (2, 4) e (3, 5), de área 2. A troca de linhas leva o ponteiro de −2 a +2. A segunda coluna gira até ficar proporcional à primeira, e a área murcha até 0. Cramer leva ao ponto (2, 1). O cenário B troca a coluna e chega a (1, 2), que não está em nenhuma das retas. |
| `summary-matematica-discussao-de-sistemas-lineares` | `mxSistemas` | Uma reta gira e passa pelos três desfechos. Com D = −2 há um único cruzamento em (2, 1). A paralela se afasta enquanto Dₓ vai de 0 a −9. A escada de três degraus zera os coeficientes abaixo da diagonal e chega a (1, 2, 3). As retas 2x + 3y = 6 e 4x + 6y = 12 se sobrepõem. O cenário B, "D = 0 ⇒ impossível", inventa uma paralela onde a reta é uma só. |

Os valores escritos nas cenas saem de funções puras testadas em `mathImmersion.test.tsx`: `matMul`, `det2`, `det3` (Sarrus), `replaceCol`, `cramer2`, `classify2` e `solve3`.

## Escolhas que não são óbvias

- **A ficha do produto não leva número.** Na primeira captura, o número em trânsito disputava espaço com os rótulos parados. A conta aparece por extenso abaixo das matrizes.
- **O rótulo dos três desfechos lê a geometria, não o relógio.** Se o rótulo seguisse o tempo, ele diria "paralelas" enquanto a reta ainda cruzava a outra.
- **A paralela mostra o termo inteiro mais próximo.** Valores intermediários como "4x + 6y = 13,3" pareciam dados do enunciado.
- **As coordenadas do determinante só aparecem no fim do giro.** Antes disso, a coluna em movimento mostrava pares decimais que não estão no resumo.
- **Os erros viram o cenário B:** a ordem trocada do produto, a coluna errada em Cramer e a conclusão de "impossível" tirada só de D = 0.

## Verificação

- Auditoria em Chromium real:
  - iPad em retrato (834 × 1112), tema caderno: todas as etapas e o cenário B;
  - iPad em retrato, tema noite: etapa 1 e 5B;
  - celular (390 × 844): etapa 1 e 5B.
- O resultado das combinações está em `browser-evidence.json`: a cena se move, não há rolagem horizontal, o rótulo de foco fica dentro do canvas e o console fica sem erros. As pranchas estão em `capturas/`.
- Movimento reduzido (`capturas/movimento-reduzido.webp`): a etapa 5 de determinantes mostra as duas retas e o ponto (2, 1) já marcados.
- `npm run lint` limpo e `npm test` verde antes do envio.

# Matemática M-D2: funções (10/12/2026)

Oito capítulos ganham cena 3D imersiva em movimento contínuo (`mathFunctionChapters.ts` e `mathFunctionModels.ts`):

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-introducao-as-funcoes` | `fnIntro` | Setas de A para B pela regra 2x + 1, até o 2 tentar uma segunda seta. As sombras de x² nos eixos são o domínio [−2, 2] e a imagem [0, 4]. Uma reta vertical varre a circunferência (dois pontos) e a parábola (um ponto). 1/(x − 3) tem um furo no domínio. √(x − 2)/(x − 5) aparece no gráfico ou como faixas na reta que se combinam. |
| `summary-matematica-funcao-constante-e-funcao-afim` | `fnAfim` | O ponto anda sobre y = 3 com Δy = 0. O degrau de 2x + 1 desliza e estica de Δx = 1 para 3. O táxi 5 + 2,5x custa R$ 25 em 8 km. b = −4 e a raiz 2 são cruzamentos separados. As tarifas empatam em 4 km e R$ 14, ou a reta diferença 2 − 0,5x zera em 4. |
| `summary-matematica-funcao-quadratica` | `fnQuadratica` | A parábola ax² abre e vira com a. Os degraus 1, 3, 5, 7 de x² aparecem. Pares simétricos andam em torno de x = 2. O terreno da cerca muda de forma enquanto a parábola da área chega a 800 m². x² − 4x + 3 gira em torno do eixo x e vira −x² + 4x − 3, mínimo virando máximo. |
| `summary-matematica-estudo-do-sinal-de-funcoes` | `fnSinal` | A faixa de sinal é pintada enquanto o ponto passa. A reta gira na raiz e troca as cores. −x² + 4x − 3 dá − + −. (x − 2)² só toca o eixo. O quadro de (x − 2)²(x + 1)/(x − 5) tem um cursor, e o gráfico tem o eixo y comprimido. |
| `summary-matematica-funcoes-bijetoras` | `fnBijetora` | Setas de 3x − 2 sem sobra. Uma reta horizontal toca x² duas vezes. A sombra no eixo y não chega aos negativos. O ramo x < 0 sai da lousa. 3x − 2 dá sempre um toque em x = (y + 2)/3, e x² em ℝ falha nos dois testes. |
| `summary-matematica-composicao-de-funcoes` | `fnComposicao` | Duas máquinas em sequência: 2 → 3 → 9, ou na ordem trocada 2 → 7 → 48. 2x² + 1 e 4x² + 12x + 8 passam por 1 e 8. A peça 4 trava em 1/(x − 2). √(x² + 1) mostra a camada de dentro e a de fora, ou a raiz achatando cada altura. |
| `summary-matematica-inversao-de-funcoes` | `fnInversa` | A máquina ×3, +5 e a volta −5, ÷3. O gráfico de 3x + 5 gira 180° em torno de y = x. A parábola inteira deitada falha no teste vertical. (13, 3) e (3, 13) se espelham. √(x − 4) vira a metade direita de x² + 4. Inversa e recíproco aparecem juntos. |
| `summary-matematica-transformacoes-em-graficos-de-funcoes` | `fnTransformacoes` | x² desliza até (3, 2). O vértice segue h. √x gira em torno do eixo x e do eixo y. Em \|x² − 4\| só o trecho negativo dobra para cima. −2f(x + 1) − 3 vai em três etapas até (−1, −3), e a ordem trocada leva a (−1, 6). |

As reflexões são movimentos, não imagens prontas. A curva gira 180° em torno do eixo (`foldPoints`), sai da lousa e assenta do outro lado.

Os números escritos nas cenas saem de funções puras testadas em `mathImmersion.test.tsx`:
- `crossing`, `taxiA`, `taxiB`, `taxiCost` e `fenceArea`;
- `inDomainIntro`, `signExpr` e `squareHits`;
- `afimInverse`, `compose`, `fInv`, `gRoot` e `gRootInv`;
- `transformRight` e `transformWrong`.

## Escolhas que não são óbvias

- **Eixo y comprimido.** Táxi, cerca e parábolas altas usam `sheetQ`, que comprime o eixo y. Sem isso, a lousa vira uma faixa estreita. Esses quadros não têm grade, porque uma grade quadrada mentiria a escala. As marcas dos eixos dão os valores reais.
- **Gráfico do quadro de sinais.** Os valores de (x − 2)²(x + 1)/(x − 5) vão de −20 a mais de cem. O gráfico usa sinal × log(1 + |v|), que guarda sinal e zeros, e a cena diz isso na lousa ("eixo y comprimido: só o sinal").

## Verificação

- Auditoria em Chromium real nas três configurações do padrão visual:
  - iPad em retrato (834 × 1112), tema caderno: todas as etapas e o cenário B;
  - iPad em retrato, tema noite: etapa 1 e 5B;
  - celular (390 × 844): etapa 1 e 5B.
- Resultado nas 24 combinações (`browser-evidence.json`): a cena se move entre duas capturas, não há rolagem horizontal, o rótulo de foco fica dentro do canvas e o console fica sem erros. As pranchas estão em `capturas/`.
- Movimento reduzido (`capturas/movimento-reduzido.webp`): a etapa 5 mostra a construção completa, e não um instante qualquer da animação.
- Correções feitas a partir das capturas:
  - barras de sombra grossas demais;
  - a parábola girada, que saía da lousa;
  - as linhas do quadro de sinais, apertadas;
  - as máquinas de composição, pequenas, com rótulos maiores que a caixa.
- Correção da revisão: no gráfico comprimido do quadro de sinais, o ramo à direita da assíntota nunca desce de log(1 + 99,8) ≈ 4,61 e ficava todo acima da janela. A janela foi até 6,6, e um teste confere que o ramo tem pontos dentro dela.
- `npm run lint` limpo e `npm test` verde antes do envio.

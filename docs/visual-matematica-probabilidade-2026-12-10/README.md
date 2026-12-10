# Matemática M-F2: probabilidade e estatística (10/12/2026)

Cinco capítulos de probabilidade e estatística ganham cena 3D imersiva em movimento contínuo (`mathProbChapters.ts` e `mathProbModels.ts`):

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `mat-probabilidade-contagem` | `pbIntro` | As faces pares do dado se acendem e a barra de 0 a 1 enche até 3/6. O pedaço 1/6 do "sair 6" se descola da barra de 5/6. Na união de par com maior que 3, as faces 4 e 6 ficam nos dois eventos, e o pedaço 2/6 sai da soma. Uma bola azul deixa a urna, que fica com 4 vermelhas em 9. No exame, só 95 dos 1.085 positivos estão doentes (≈ 8,8%); o cenário B troca a condicional e mostra 95 de 100. |
| `summary-matematica-eventos-disjuntos-e-eventos-independentes` | `pbEventos` | A moeda gira e cai num de dois compartimentos que não se tocam. A árvore de duas moedas abre 4 pontas, e CK vale 1/4. A urna de 5 vermelhas e 3 azuis enche a barra até 1. No quadro 2 × 2, as casas CK e KC sobem: 1/2. Os eventos {1, 2} e {5, 6} se afastam: P(A∩B) = 0 ≠ 1/9. O cenário B desenha esse 1/9 que não existe. |
| `summary-matematica-operacoes-com-probabilidades` | `pbOperacoes` | Os 10 pares de vermelhas entre 28 dão 5/14. No quadrado unitário, o canto de 0,3 × 0,4 se descola e sobra 0,88. A árvore sem reposição multiplica 5/8 · 4/7. As faixas 0,7 e 0,6 se cruzam num retângulo de 0,42 contado duas vezes. A coluna para em 0,357; com a reposição imaginada do cenário B, vai a 0,391. |
| `summary-matematica-estatistica-descritiva` | `esDescritiva` | As colunas 4, 8, 6, 5, 3 e 7 deslizam até ficar em ordem. A linha da média desce até 5,5 e corta o que sobra. O par central 5 e 6 se acende. As hastes dos desvios se anulam. Os quadrados nascem colados a cada haste e somam 17,5, e a variância é ≈ 2,92. A soma direta do cenário B volta a 0. |
| `summary-matematica-medias` | `esMedias` | O apoio da balança corre de 7 até 6,8, onde ela fica nivelada. O marcador do divisor errado escapa do intervalo [6, 8] até 17. O carro faz 180 km em 3 h e mais 180 km em 2 h. A coluna de 36 puxa a média até 8 enquanto a mediana e a moda ficam em 3. O velocímetro para em 72 km/h, e o cenário B, em 75. |

Os valores escritos nas cenas saem de funções puras testadas em `mathImmersion.test.tsx`:
- `frac`, `unionProb`, `redAfterBlue`, `twoReds`, `atLeastOneIndep` e `screening`;
- `mean`, `median`, `mode`, `deviations`, `variance` e `stdev`;
- `weightedMean` e `harmonicSpeed`.

## Escolhas que não são óbvias

- **O capítulo de introdução usa o id `mat-probabilidade-contagem`.** O catálogo exclui "Introdução às Probabilidades" da geração automática e o expõe por esse resumo ampliado. O conteúdo profundo entra por matéria e tópico. Registrar `summary-matematica-introducao-as-probabilidades` abriria "Capítulo indisponível", e foi isso que a primeira captura mostrou.
- **O exame é contado em pessoas, não em porcentagens.** As barras de 100 doentes e de 1.085 positivos usam escalas próprias. É a diferença de denominador que separa P(doente | +) de P(+ | doente).
- **Os quadrados da variância nascem nas hastes.** Na primeira versão, os quadrados ficavam numa fileira à parte e cobriam a coluna mais alta. Presos ao desvio, eles mostram que a área vem do mesmo segmento.
- **Os erros viram o cenário B.** O cenário B de cada capítulo é o erro que o resumo aponta: condicional trocada, produto em eventos disjuntos, reposição imaginada, desvios sem quadrado e média simples de velocidades.

## Verificação

- Auditoria em Chromium real:
  - iPad em retrato (834 × 1112), tema caderno: todas as etapas e o cenário B;
  - iPad em retrato, tema noite: etapa 1 e 5B;
  - celular (390 × 844): etapa 1 e 5B.
- Resultado nas 15 combinações (`browser-evidence.json`): a cena se move, não há rolagem horizontal, o rótulo de foco fica dentro do canvas e o console fica sem erros. As pranchas estão em `capturas/`.
- Movimento reduzido (`capturas/movimento-reduzido.webp`): a etapa 5 de estatística descritiva mostra os seis quadrados completos.
- `npm run lint` limpo e `npm test` verde antes do envio.

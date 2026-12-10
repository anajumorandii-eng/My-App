# Matemática M-F1: contagem (10/12/2026)

Quatro capítulos de análise combinatória ganham cena 3D imersiva em movimento contínuo (`mathCountChapters.ts` e `mathCountModels.ts`):

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-matematica-introducao-as-tecnicas-de-contagem` | `ctIntro` | Uma árvore de 3 camisas × 2 calças abre 6 pontas. A fileira "ônibus ou trem" (3 + 2) aparece ao lado do quadro "ônibus e trem" (3 × 2). Sete vagas de placa acendem até 175.760.000. O bloco AB anda pelas 4 posições e gira para BA, somando 48 filas. A barra de 120 perde essas 48 e sobram 72; o erro do bloco fixo dá 96. |
| `summary-matematica-o-problema-da-fila` | `ctFila` | As fichas A e B trocam de lugar. Quatro de sete fichas caem nas vagas: 7 · 6 · 5 · 4 = 840. Colunas mostram 5! crescendo. Em BANANA, A₁A₂A₃ e N₁N₂ trocam de lugar e a palavra não muda: 60. O bloco AAA com B, N e N dá 12; sem dividir por 2!, daria 24. |
| `summary-matematica-o-problema-do-grupo` | `ctGrupo` | Seis filas de A, B e C deslizam até uma placa só. A barra de 336 se parte em 6 e sobram 56. Presidente e vice trocam (56), membros comuns não (28). Sorteios paralelos dão 20 · 6 = 120. A reservado dá 21; A removido dá 35. |
| `summary-matematica-tecnicas-de-contagem` | `ctTecnicas` | Três cartas saem de um baralho de 52: 22.100 mãos. Seis ordens viram uma mão. As barras 40 + 60 + 20 + 1 se empilham até 121, e a barra de 126 perde 5. Os dois caminhos ficam do mesmo tamanho, e o atalho "uma mulher garantida" transborda até 224. |

Os totais escritos nas cenas saem de funções puras testadas em `mathImmersion.test.tsx`:
- `fact`, `arr`, `comb` e `permRep`;
- `adjacentPairs` e `notAdjacent`;
- `womenCases`, `atLeastOne` e `overlapShortcut`.

As barras de casos e de complemento medem esses mesmos números. É isso que permite à cena mostrá-las com o mesmo comprimento.

## Escolhas que não são óbvias

- **Fichas com índice nas letras repetidas.** A₁, A₂ e A₃ trocam de lugar à vista, mas a leitura da palavra ("lê-se BANANA") não muda. Sem os índices, a troca entre fichas iguais seria invisível, e é ela que justifica a divisão por 3!.
- **Os erros viram o cenário B.** O cenário B de três capítulos é o erro que o resumo aponta: o bloco que não gira, o N repetido contado duas vezes e a sobreposição do atalho. A barra errada aparece ao lado da certa.
- **Rótulo por cabeçalho no quadro 3 × 2.** Um rótulo por casa empurrava os vizinhos para fora do quadro. Linhas e colunas ganharam cabeçalho.

## Verificação

- Auditoria em Chromium real:
  - iPad em retrato (834 × 1112), tema caderno: todas as etapas e o cenário B;
  - iPad em retrato, tema noite: etapa 1 e 5B;
  - celular (390 × 844): etapa 1 e 5B.
- Resultado nas 12 combinações (`browser-evidence.json`): a cena se move, não há rolagem horizontal, o rótulo de foco fica dentro do canvas e o console fica sem erros. As pranchas estão em `capturas/`.
- Movimento reduzido (`capturas/movimento-reduzido.webp`): a etapa 5 mostra os casos e o complemento completos.
- `npm run lint` limpo e `npm test` verde antes do envio.

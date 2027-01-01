# Física em tela inteira: Eletrodinâmica

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-fisica-corrente-eletrica` | 5 | O interruptor · O metal · A medida · O sentido · A deriva |
| `summary-fisica-resistores` | 5 | O esbarrão · A lei de Ohm · O fio · Em série · Em paralelo |
| `summary-fisica-potencia-eletrica` | 5 | O chuveiro · A etiqueta · Três fórmulas · O limite · A conta de luz |
| `summary-fisica-medidores-eletricos` | 4 | Amperímetro · Voltímetro · O engano · Ohmímetro |
| `summary-fisica-geradores` | 5 | Por dentro · Mais lâmpadas · A reta · O curto · O rendimento |
| `summary-fisica-receptores` | 4 | O destino · As duas retas · Travado · Carregando |
| `summary-fisica-circuitos-de-malha-unica` | 4 | Um caminho · O relevo · Duas baterias · De A até B |
| `summary-fisica-eletrodinamica-as-leis-de-kirchhoff` | 4 | O nó · A malha · O método · O sinal |
| `summary-fisica-capacitores` | 5 | As placas · A forma · A energia · Associar · A descarga |

## Capturas

- `computador.webp`: os 41 atos em 1366×900.
- `ipad-e-celular.webp`: cada capítulo em 834×1112 e em 390×844, em atos diferentes.

## O que foi conferido no navegador

`evidencia.json` guarda o resultado de 36 aberturas no Chromium, quatro por
capítulo: 1366×900 e 390×844 no fundo Caderno, 834×1112 no tema noturno, todas
com movimento reduzido, e 834×1112 com movimento.

| Critério | Como foi medido | Resultado |
| --- | --- | --- |
| Movimento | duas capturas da cena com 1,6 s de intervalo | muda em 9 de 9 |
| Movimento reduzido | a mesma medida | parada em 27 de 27 |
| Interação | clicar no segundo ponto do trilho | troca de ato em 27 de 27 |
| Modos | abrir Testar, Reconstruir e voltar a Explorar | funcionam em 27 de 27, sem remontar a cena |
| Responsividade | largura do documento contra a da janela | 0 vazam de lado, nas 27 medidas |
| Console | erros e exceções | 0 |
| Rede | respostas locais com status 400 ou maior | 0 |

Navegação por teclado não faz parte dessa medição. TypeScript, testes e build
rodam no commit final e no CI da PR.

## Limite conhecido

No celular, o texto cobre a parte de baixo da cena. Já era assim nos capítulos
de Biologia no mesmo formato. O botão Entrar amplia a cena.

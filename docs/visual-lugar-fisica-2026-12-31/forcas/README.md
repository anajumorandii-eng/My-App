# Física: Forças em tela inteira

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-fisica-forca-e-seus-tipos` | 6 | A interação · O peso · A normal · A tração · A elástica · Massa e peso |
| `summary-fisica-resultante-de-um-sistema-de-forcas` | 4 | O efeito líquido · O método · Em repouso · Em cruzeiro |
| `summary-fisica-as-leis-de-newton` | 5 | Inércia · Força e massa · Ação e reação · Corpos diferentes · O elevador |
| `summary-fisica-a-forca-de-contato` | 5 | Duas partes · O que se ajusta · O pico · O coeficiente · A normal muda |
| `summary-fisica-sistema-de-corpos-interagindo-e-os-elementos-transmissores-de-forca` | 5 | Um corpo só · A outra ponta · Na beirada · Atwood · A polia móvel |
| `summary-fisica-plano-inclinado` | 5 | Duas partes · A massa some · O ângulo · Com atrito · A troca |
| `summary-fisica-dinamica-do-movimento-circular` | 5 | Quem puxa · O limite · Pista inclinada · Pêndulo cônico · Globo da morte |
| `summary-fisica-analisando-movimentos-contidos-em-um-plano-vertical` | 5 | Embaixo · A lombada · A depressão · O looping · O mínimo |
| `summary-fisica-estatica` | 6 | Duas condições · O braço · A alavanca · Dois apoios · A grua · O tombo |

## Capturas

- `computador.webp`: os 46 atos em 1366×900.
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

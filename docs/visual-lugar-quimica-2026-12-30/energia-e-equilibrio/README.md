# Química na tela inteira: energia, velocidade e equilíbrio

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-quimica-termoquimica-i` | 5 | Fogueira · Gelo · Sistema · O gráfico · Hess |
| `summary-quimica-termoquimica-ii` | 5 | Ligações · Formação · Entropia · Gibbs · O gelo |
| `summary-quimica-cinetica-quimica` | 7 | O risco · A batida · Superfície · Temperatura · A lei · Catalisador · No carro |
| `qui-equilibrio-acidificacao` | 7 | A cor · Por dentro · O encontro · Kc · O sólido · O mar · A rocha |
| `summary-quimica-deslocamento-de-equilibrio` | 5 | A garrafa · Concentração · Pressão · Temperatura · Catalisador |
| `summary-quimica-equilibrios-ionicos` | 6 | O visor · Forte e fraco · A escala · Diluir · Tampão · No sangue |
| `summary-quimica-equilibrios-ionicos-ii` | 6 | pH e pOH · Hidrólise · Três sais · Kps · A pedra · Íon comum |
| `summary-quimica-equacoes-ionicas-e-outras-teorias-para-acidos-e-bases` | 6 | Arrhenius · A plateia · O sólido · Brønsted · Lewis · O ovo |
| `summary-quimica-acidez-e-basicidade-pka` | 6 | Força · pKa · O átomo · Ressonância · Indução · Basicidade |

## Capturas

- `computador.webp`: os 53 atos em 1366×900.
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

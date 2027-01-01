# Física em tela inteira: Magnetismo

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-fisica-imas-campo-de-inducao-magnetico-devido-a-imas-e-campo-magnetico-terrestre` | 5 | O corte · Por dentro · As linhas · A bússola · O escudo |
| `summary-fisica-campo-magnetico-devido-a-corrente-em-fio-reto-e-espira-descricao-vetorial-e-aplicacoes` | 6 | A descoberta · Em círculos · A distância · A espira · O eletroímã · A ressonância |
| `summary-fisica-forca-magnetica-e-analise-de-lancamentos-de-cargas-em-um-campo-magnetico-uniforme` | 5 | Parada, nada · Três direções · O círculo · A hélice · A balança |
| `summary-fisica-analise-de-forca-magnetica-em-fios-percorridos-por-correntes-continuas` | 5 | O salto · O ângulo · Dois fios · A espira · O motor |
| `summary-fisica-inducao-eletromagnetica-lei-de-lenz` | 5 | O movimento · O fluxo · A oposição · O freio · O fogão |
| `summary-fisica-inducao-eletromagnetica-analise-da-corrente-induzida-em-geradores` | 5 | O dínamo · A espira · A senoide · O transformador · O caminho |

## Capturas

- `computador.webp`: os 31 atos em 1366×900.
- `ipad-e-celular.webp`: cada capítulo em 834×1112 e em 390×844, em atos diferentes.

## O que foi conferido no navegador

`evidencia.json` guarda o resultado de 24 aberturas no Chromium, quatro por
capítulo: 1366×900 e 390×844 no fundo Caderno, 834×1112 no tema noturno, todas
com movimento reduzido, e 834×1112 com movimento.

| Critério | Como foi medido | Resultado |
| --- | --- | --- |
| Movimento | duas capturas da cena com 1,6 s de intervalo | muda em 6 de 6 |
| Movimento reduzido | a mesma medida | parada em 18 de 18 |
| Interação | clicar no segundo ponto do trilho | troca de ato em 18 de 18 |
| Modos | abrir Testar, Reconstruir e voltar a Explorar | funcionam em 18 de 18, sem remontar a cena |
| Responsividade | largura do documento contra a da janela | 0 vazam de lado, nas 18 medidas |
| Console | erros e exceções | 0 |
| Rede | respostas locais com status 400 ou maior | 0 |

Navegação por teclado não faz parte dessa medição. TypeScript, testes e build
rodam no commit final e no CI da PR.

## Limite conhecido

No celular, o texto cobre a parte de baixo da cena. Já era assim nos capítulos
de Biologia no mesmo formato. O botão Entrar amplia a cena.

`avisosDoServidorDeTeste` guarda avisos do canal de atualização do servidor de
desenvolvimento: havia outro servidor de captura aberto na mesma porta (24678).
Não são erros do app, por isso ficam fora de `errosNoConsole`.

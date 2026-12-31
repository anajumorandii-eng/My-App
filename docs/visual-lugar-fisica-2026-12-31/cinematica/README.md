# Física em tela inteira: Cinemática

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-fisica-cinematica-escalar-conceitos-fundamentais` | 6 | O referencial · A posição · Ida e volta · Velocidade média · Aceleração média · Os sinais |
| `summary-fisica-movimento-uniforme` | 5 | As fotos · Função horária · A área · O encontro · O trem na ponte |
| `summary-fisica-movimento-uniformemente-variado` | 6 | As fotos · O trapézio · A parábola · A frenagem · Torricelli · A bola no alto |
| `summary-fisica-o-movimento-circular` | 5 | A roda-gigante · Período · Duas velocidades · A corrente · A curva |
| `summary-fisica-grandezas-fisicas-e-operacoes-com-vetores` | 5 | Dois tipos · O paralelogramo · O ângulo · Decompor · Subtrair |
| `summary-fisica-velocidade-vetorial` | 5 | A tangente · A volta · A variação · Relativa · A chuva |
| `summary-fisica-composicao-de-movimentos` | 6 | A favor e contra · A travessia · Correnteza dobrada · Mirar contra · Vento de lado · A roda |
| `summary-fisica-aceleracao-vetorial` | 5 | Dois jeitos · Tangencial · Centrípeta · Resultante · O mapa |

## Capturas

- `computador.webp`: os 43 atos em 1366×900.
- `ipad-e-celular.webp`: cada capítulo em 834×1112 e em 390×844, em atos diferentes.

## O que foi conferido no navegador

`evidencia.json` guarda o resultado de 32 aberturas no Chromium, quatro por
capítulo: 1366×900 e 390×844 no fundo Caderno, 834×1112 no tema noturno, todas
com movimento reduzido, e 834×1112 com movimento.

| Critério | Como foi medido | Resultado |
| --- | --- | --- |
| Movimento | duas capturas da cena com 1,6 s de intervalo | muda em 8 de 8 |
| Movimento reduzido | a mesma medida | parada em 24 de 24 |
| Interação | clicar no segundo ponto do trilho | troca de ato em 24 de 24 |
| Modos | abrir Testar, Reconstruir e voltar a Explorar | funcionam em 24 de 24, sem remontar a cena |
| Responsividade | largura do documento contra a da janela | 0 vazam de lado, nas 24 medidas |
| Console | erros e exceções | 0 |
| Rede | respostas locais com status 400 ou maior | 0 |

Navegação por teclado não faz parte dessa medição. TypeScript, testes e build
rodam no commit final e no CI da PR.

## Limite conhecido

No celular, o texto cobre a parte de baixo da cena. Já era assim nos capítulos
de Biologia no mesmo formato. O botão Entrar amplia a cena.

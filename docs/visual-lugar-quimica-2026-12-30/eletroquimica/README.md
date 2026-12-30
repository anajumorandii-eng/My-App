# Química na tela inteira: eletroquímica e inorgânica

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega") para os seis capítulos da PR #747. Cada capítulo deixou de
ser um cartão e passou a ocupar a janela, com um lugar próprio por ato.

| Capítulo | Atos | O que a cena mostra |
| --- | --- | --- |
| Introdução ao Estudo das Pilhas e Baterias | 5 | contato direto, dois copos, pilha por dentro, pilha gasta, recarga |
| Aspectos Quantitativos da Eletroquímica e Metalurgia | 6 | carga e tempo, elétrons por íon, três íons, siderúrgica, alto-forno, alumínio |
| Processos de Oxirredução | 5 | zinco no sulfato de cobre, troca de elétrons, régua do Nox, ferrugem, combustão |
| Eletroquímica de Processos Espontâneos | 6 | pilha de Daniell, lâminas, potenciais, corrosão, ânodo de sacrifício, revestimento |
| Eletroquímica de Processos não Espontâneos | 5 | sal fundido, polos trocados, salmoura, cuba de alumínio, banho de prata |
| Química Inorgânica | 5 | ácidos, bases, sais, óxidos, chuva ácida |

## Capturas

- `computador.webp`: os 32 atos em 1366×900.
- `ipad-e-celular.webp`: cada capítulo em 834×1112 e em 390×844, em atos diferentes.

As capturas foram feitas na árvore que já continha os lotes seguintes de
Química. Os roteiros destes seis capítulos são os mesmos desta PR.

## O que foi conferido no navegador

`evidencia.json` guarda o resultado de 24 aberturas no Chromium, quatro por
capítulo: 1366×900 e 390×844 no fundo Caderno, 834×1112 no tema noturno, todas
com movimento reduzido, e 834×1112 com movimento.

| Critério | Como foi medido | Resultado |
| --- | --- | --- |
| Movimento | duas capturas da cena com 1,6 s de intervalo | muda nas 6 com movimento |
| Movimento reduzido | a mesma medida | parada nas 18 |
| Interação | clicar no segundo ponto do trilho | troca de ato nas 18 |
| Modos | abrir Testar, Reconstruir e voltar a Explorar | funcionam nas 18, sem remontar a cena |
| Responsividade | largura do documento contra a da janela | nenhuma vaza de lado |
| Console | erros e exceções | nenhum |
| Rede | respostas locais com status 400 ou maior | nenhuma |

TypeScript, testes e build rodam no commit final e no CI da PR.

## Limite conhecido

No celular, o texto cobre a parte de baixo da cena. Já era assim nos capítulos
de Biologia no mesmo formato. O botão Entrar amplia a cena.

# Química na tela inteira: orgânica, combustíveis e ambiente

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-quimica-introducao-a-quimica-organica` | 6 | O café · Quatro ligações · Cadeias · Mesma fórmula · Funções · O nome |
| `summary-quimica-isomeria` | 6 | A conta · Plana · Cis e trans · As mãos · Carbono quiral · A luz |
| `summary-quimica-nomenclatura-de-compostos-organicos` | 5 | A frase · A principal · Os números · A dupla · Na bomba |
| `summary-quimica-nomenclatura-de-compostos-organicos-oxigenados-e-nitrogenados` | 6 | Os finais · Ponta ou meio · Ésteres · Aminas · Amidas · Prioridade |
| `summary-quimica-reconhecimento-de-funcoes-organicas-e-algumas-de-suas-propriedades` | 5 | Três oxigênios · Fervura · Na água · O espelho · A aspirina |
| `summary-quimica-interpretando-reacoes-organicas` | 5 | O método · Dois tipos · Eliminação · Papéis · O intermediário |
| `summary-quimica-reacoes-de-adicao` | 6 | Abrir a dupla · Água de bromo · Markovnikov · O porquê · Hidratação · Na carbonila |
| `summary-quimica-reacoes-de-substituicao` | 5 | A troca · O radical · No anel · Onde entra · Nucleófilo |
| `summary-quimica-reacoes-de-oxidacao-em-hidrocarbonetos` | 5 | Duas chamas · A conta · Branda · Enérgica · A regra |
| `summary-quimica-alcoois` | 6 | O grau · As pontes · Na água · Oxidação · O teste · O veneno |
| `summary-quimica-acidos-graxos-e-esterificacao` | 6 | Duas caudas · Banha ou óleo · Esterificação · A gordura · Saponificação · A micela |
| `summary-quimica-transesterificacao-alcoolise` | 5 | A troca · No óleo · Duas camadas · No motor · O ciclo |
| `summary-quimica-polimeros` | 6 | A corrente · Adição · Os primos · Condensação · No calor · Os naturais |
| `summary-quimica-combustiveis-fosseis` | 5 | O poço · A torre · Craqueamento · O escape · A comparação |
| `summary-quimica-quimica-ambiental` | 5 | Chuva ácida · Poeira fina · Mercúrio · Eutrofização · Química verde |

## Capturas

- `computador.webp`: os 82 atos em 1366×900.
- `ipad-e-celular.webp`: cada capítulo em 834×1112 e em 390×844, em atos diferentes.

## O que foi conferido no navegador

`evidencia.json` guarda o resultado de 60 aberturas no Chromium, quatro por
capítulo: 1366×900 e 390×844 no fundo Caderno, 834×1112 no tema noturno, todas
com movimento reduzido, e 834×1112 com movimento.

| Critério | Como foi medido | Resultado |
| --- | --- | --- |
| Movimento | duas capturas da cena com 1,6 s de intervalo | muda em 15 de 15 |
| Movimento reduzido | a mesma medida | parada em 45 de 45 |
| Interação | clicar no segundo ponto do trilho | troca de ato em 45 de 45 |
| Modos | abrir Testar, Reconstruir e voltar a Explorar | funcionam em 45 de 45, sem remontar a cena |
| Responsividade | largura do documento contra a da janela | 0 vazam de lado, nas 45 medidas |
| Console | erros e exceções | 0 |
| Rede | respostas locais com status 400 ou maior | 0 |

Navegação por teclado não faz parte dessa medição. TypeScript, testes e build
rodam no commit final e no CI da PR.

## Limite conhecido

No celular, o texto cobre a parte de baixo da cena. Já era assim nos capítulos
de Biologia no mesmo formato. O botão Entrar amplia a cena.

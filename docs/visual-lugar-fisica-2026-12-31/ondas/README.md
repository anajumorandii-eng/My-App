# Física em tela inteira: Ondas e Física Quântica

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-fisica-conceitos-basicos` | 5 | A gaivota · Duas direções · O vazio · As medidas · A relação |
| `summary-fisica-equacao-fundamental-da-ondulatoria` | 5 | Uma volta · Três notas · A emenda · O raso · Foto ou filme |
| `summary-fisica-ondulatoria-ondas-eletromagneticas` | 5 | Os campos · O espectro · A corrida · O forno · O limite |
| `summary-fisica-ondulatoria-som-e-suas-propriedades` | 5 | O aperto · A campânula · Os meios · Altura e volume · O timbre |
| `summary-fisica-intensidade-sonora` | 4 | O espalhamento · O decibel · A soma · A distância |
| `summary-fisica-reflexao-eco-reverberacao-e-refracao-de-ondas` | 5 | O eco · A sala · O sonar · O ângulo · A dobra |
| `summary-fisica-fenomenos-ondulatorios-analise-de-refracao-e-reflexao-em-cordas` | 5 | A velocidade · Ponta presa · Ponta solta · Fina na grossa · Grossa na fina |
| `summary-fisica-fenomenos-ondulatorios-difracao-polarizacao-e-ressonancia` | 4 | A fenda · O muro · Os filtros · A taça |
| `summary-fisica-interferencia-de-ondas-analise-quantitativa-aplicacoes-e-batimento` | 5 | A soma · Duas fontes · A diferença · O fone · O batimento |
| `summary-fisica-um-caso-particular-de-interferencia-onda-estacionaria` | 4 | O encontro · Nós e ventres · O que cabe · O queijo |
| `summary-fisica-ondas-estacionarias-em-cordas` | 5 | A corda solta · Os harmônicos · O dedo · O ajuste · No ar |
| `summary-fisica-ondas-estacionarias-em-tubos` | 5 | Aberto · Fechado · Só ímpares · Os furos · A régua |
| `summary-fisica-efeito-doppler-descricao-e-estudo-quantitativo` | 5 | Parada · Em movimento · A conta · O estrondo · A estrela |
| `summary-fisica-nocoes-basicas-de-fisica-quantica` | 5 | Os pacotes · O preço · O gráfico · A intensidade · As duas faces |

## Capturas

- `computador.webp`: os 67 atos em 1366×900.
- `ipad-e-celular.webp`: cada capítulo em 834×1112 e em 390×844, em atos diferentes.

## O que foi conferido no navegador

`evidencia.json` guarda o resultado de 56 aberturas no Chromium, quatro por
capítulo: 1366×900 e 390×844 no fundo Caderno, 834×1112 no tema noturno, todas
com movimento reduzido, e 834×1112 com movimento.

| Critério | Como foi medido | Resultado |
| --- | --- | --- |
| Movimento | duas capturas da cena com 1,6 s de intervalo | muda em 14 de 14 |
| Movimento reduzido | a mesma medida | parada em 42 de 42 |
| Interação | clicar no segundo ponto do trilho | troca de ato em 42 de 42 |
| Modos | abrir Testar, Reconstruir e voltar a Explorar | funcionam em 42 de 42, sem remontar a cena |
| Responsividade | largura do documento contra a da janela | 0 vazam de lado, nas 42 medidas |
| Console | erros e exceções | 0 |
| Rede | respostas locais com status 400 ou maior | 0 |

Navegação por teclado não faz parte dessa medição. TypeScript, testes e build
rodam no commit final e no CI da PR.

## Limite conhecido

No celular, o texto cobre a parte de baixo da cena. Já era assim nos capítulos
de Biologia no mesmo formato. O botão Entrar amplia a cena.

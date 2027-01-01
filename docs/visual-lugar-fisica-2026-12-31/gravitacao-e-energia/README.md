# Gravitação, Trabalho, Energia, Impulso e Hidrostática em tela inteira

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-fisica-leis-da-gravitacao` | 6 | A maçã · A Lua · O inverso · O quadrado · As áreas · Os períodos |
| `summary-fisica-orbitas` | 5 | O canhão · A queda · Flutuar · A velocidade · Geoestacionária |
| `summary-fisica-balistica` | 5 | As sombras · Juntas · As componentes · Os números · Os ângulos |
| `summary-fisica-movimento-harmonico-simples-mhs` | 6 | A volta · O período · A amplitude · A energia · A sombra · O pêndulo |
| `summary-fisica-impulso-e-quantidade-de-movimento` | 5 | O embalo · O chute · O airbag · O ovo · O quique |
| `summary-fisica-sistemas-isolados-e-a-conservacao-da-quantidade-de-movimento` | 5 | O recuo · Os pedaços · A jangada · A carga · O estouro |
| `summary-fisica-colisoes` | 6 | A troca · O berço · O engate · O quique · Dois tempos · De lado |
| `summary-fisica-trabalho-e-energia-trabalho-de-uma-forca` | 5 | O que conta · Os sinais · Parado · O caminho · A área |
| `summary-fisica-trabalho-e-energia-teorema-da-energia-cinetica` | 5 | A entrega · O quadrado · A freada · A soma · De lado |
| `summary-fisica-trabalho-e-energia-o-teorema-da-energia-potencial` | 5 | A altura · O zero · A mola · O desconto · O pedágio |
| `summary-fisica-sistemas-conservativos-e-sistemas-nao-conservativos` | 5 | A troca · As rampas · O atrito · A mola · O limite |
| `summary-fisica-potencia-maquina-e-rendimento` | 5 | O tempo · F vezes v · O rendimento · As unidades · Em fila |
| `summary-fisica-a-fisica-por-tras-da-obtencao-de-energia-eletrica-das-quedas-d-agua-aos-reatores-nucleares` | 6 | O miolo · A queda · O vapor · O vento · O núcleo · A exceção |
| `summary-fisica-equivalencia-massa-energia` | 5 | Um grama · O que falta · A fissão · A fusão · O pico |
| `summary-fisica-hidrostatica-densidade-e-pressao` | 6 | A coluna · Os vasos · A prensa · O empuxo · As densidades · O navio |

## Capturas

- `computador.webp`: os 80 atos em 1366×900.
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

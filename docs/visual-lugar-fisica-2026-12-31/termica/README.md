# Termologia e Termodinâmica em tela inteira

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `fis-termologia-calor` | 7 | Temperatura · O calor · As escalas · Condução · Convecção · Irradiação · A fusão |
| `summary-fisica-gases-ideais-variaveis-de-estado-e-as-transformacoes-gasosas` | 6 | O estado · Isotérmica · Isobárica · Isocórica · O kelvin · A equação geral |
| `summary-fisica-trabalho-da-forca-de-pressao-do-gas` | 5 | O empurrão · O retângulo · A área · Os caminhos · O ciclo |
| `summary-fisica-calor-sensivel-e-calor-latente` | 5 | Em trânsito · Calor sensível · Calor latente · As etapas · A mistura |
| `summary-fisica-dilatacao-ou-contracao-termica-dos-solidos-e-liquidos` | 6 | Afastar · O trilho · Três contas · O furo · O aparente · O lago |
| `summary-fisica-primeira-lei-da-termodinamica` | 5 | A conta · Os sinais · Só a temperatura · A bomba · O ciclo |
| `summary-fisica-primeira-lei-da-termodinamica-aplicada-a-algumas-transformacoes-particulares` | 5 | Volume parado · Temperatura parada · Pressão parada · Sem calor · O mapa |
| `summary-fisica-maquinas-termicas-e-ciclo-de-carnot` | 6 | A locomotiva · O fluxo · O teto · O ciclo · As temperaturas · A geladeira |

## Capturas

- `computador.webp`: os 45 atos em 1366×900.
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

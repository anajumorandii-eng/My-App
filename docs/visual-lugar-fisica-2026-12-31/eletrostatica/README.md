# Física em tela inteira: Eletrostática

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-fisica-eletrostatica-processos-de-eletrizacao-e-aplicacoes` | 6 | Os fios · Atrito · Contato · Indução · Onde fica · A gaiola |
| `summary-fisica-forca-eletrica-lei-de-coulomb` | 5 | O par · A distância · A soma · O meio · A gravidade |
| `summary-fisica-campo-eletrico` | 5 | O espaço · A prova · O alcance · O sentido · A soma |
| `summary-fisica-energia-potencial-e-potencial-eletrico` | 5 | O relevo · Só somar · O trabalho · Para onde · Sem custo |
| `summary-fisica-mapeamento-do-campo-eletrico-linhas-de-forca-e-superficies-equipotenciais` | 5 | As linhas · A contagem · As cascas · O cruzamento · As três |
| `summary-fisica-campo-eletrico-uniforme-abordagem-escalar-e-abordagem-vetorial` | 5 | As placas · A tensão · Por energia · Por vetores · A gota |
| `summary-fisica-dinamica-das-cargas-eletricas` | 5 | Carga e massa · O pêndulo · O ponto · O tubo · Os estágios |

## Capturas

- `computador.webp`: os 36 atos em 1366×900.
- `ipad-e-celular.webp`: cada capítulo em 834×1112 e em 390×844, em atos diferentes.

## O que foi conferido no navegador

`evidencia.json` guarda o resultado de 28 aberturas no Chromium, quatro por
capítulo: 1366×900 e 390×844 no fundo Caderno, 834×1112 no tema noturno, todas
com movimento reduzido, e 834×1112 com movimento.

| Critério | Como foi medido | Resultado |
| --- | --- | --- |
| Movimento | duas capturas da cena com 1,6 s de intervalo | muda em 7 de 7 |
| Movimento reduzido | a mesma medida | parada em 21 de 21 |
| Interação | clicar no segundo ponto do trilho | troca de ato em 21 de 21 |
| Modos | abrir Testar, Reconstruir e voltar a Explorar | funcionam em 21 de 21, sem remontar a cena |
| Responsividade | largura do documento contra a da janela | 0 vazam de lado, nas 21 medidas |
| Console | erros e exceções | 0 |
| Rede | respostas locais com status 400 ou maior | 0 |

Navegação por teclado não faz parte dessa medição. TypeScript, testes e build
rodam no commit final e no CI da PR.

## Limite conhecido

No celular, o texto cobre a parte de baixo da cena. Já era assim nos capítulos
de Biologia no mesmo formato. O botão Entrar amplia a cena.

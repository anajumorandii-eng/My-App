# Física em tela inteira: Óptica

Validação visual pedida por `docs/visual/PADRAO-VISUAL-OBRIGATORIO.md` (seção
"Regra de entrega"). Cada capítulo deixou de ser um cartão e passou a ocupar a
janela, com um lugar próprio por ato.

| Capítulo | Atos | Sequência |
| --- | --- | --- |
| `summary-fisica-fundamentos-da-optica-geometrica` | 4 | O furo · A sombra · O eclipse · As cores |
| `summary-fisica-reflexao-em-superficies-planas` | 6 | A lei · O papel · A imagem · Meio corpo · O giro · A roda |
| `summary-fisica-reflexao-em-superficies-esfericas` | 5 | O côncavo · O convexo · Os três raios · O passeio · A garagem |
| `summary-fisica-refracao-fundamentos-leis-e-aplicacoes` | 6 | A freada · O desvio · O peixe · O limite · A fibra · O prisma |
| `summary-fisica-lentes-esfericas-estudo-grafico` | 5 | As duas lentes · Os três raios · O passeio · A lupa · A divergente |
| `summary-fisica-estudo-analitico-das-lentes-esfericas` | 5 | A conta · O negativo · O f negativo · O grau · A curva |
| `summary-fisica-equacao-do-fabricante-de-lentes-e-associacao-de-lentes` | 5 | A curvatura · O material · Na água · O sumiço · As juntas |
| `summary-fisica-optica-da-visao` | 5 | A câmera viva · O ajuste · A miopia · A hipermetropia · Os outros dois |
| `summary-fisica-microscopio-e-luneta-astronomica-ou-telescopio-refrator-nocoes-basicas` | 5 | O microscópio · As duas imagens · A luneta · O telescópio · O binóculo |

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

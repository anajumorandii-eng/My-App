# Entrega P — Redação R2

Base: `origin/main` em `cc8a7fe`. Trata os 15 capítulos R2 de Redação:
banca, competências, organização das ideias, projeto de texto, repertório,
eixos temáticos, adequação, tangenciamento, gênero, estrutura clássica, os
dois de introdução, os dois de conclusão e redações nota mil. Não promove
aprovação editorial.

## Texto

Os quinze estavam em revisão 1, com cerca de 300 caracteres por seção. Agora
são 75 seções de 900 a 1.100 caracteres, em `rev: 2`, aplicadas por
`scripts/aprofundar-resumo.py`. Cada capítulo tem casos e trechos autorais
declarados, seis armadilhas com correção e dois problemas resolvidos. O
primeiro problema continua respondendo à pergunta de recuperação que já
existia, e o segundo pede diagnóstico ou reescrita de um trecho.

Fatos conferidos, entre outros:
- Enem: cinco competências, de 0 a 200 em níveis de 40; terceiro corretor
  quando a diferença passa de 100 pontos no total ou de 80 numa competência;
  texto com até sete linhas recebe zero; 30 linhas.
- Temas oficiais do Enem: 2019 (cinema), 2021 (registro civil) e 2023
  (trabalho de cuidado), citados com o enunciado literal.
- Leis: 8.213/1991, art. 93 (cotas de 2% a 5% em empresas com cem ou mais
  empregados); 12.711/2012; 12.527/2011; 10.216/2001; 8.080/1990; Lei
  Brasileira de Inclusão (2015).
- Constituição, art. 5º: registro civil gratuito aos reconhecidamente pobres.
- Outras referências: Lefebvre, *O direito à cidade* (1968); Federici,
  *Salários contra o trabalho doméstico* (1975).

Nenhum trecho foi copiado de redação premiada. O capítulo de nota mil usa um
trecho escrito para o exercício e diz isso no próprio texto.

## Representação

As cenas antigas desses capítulos repetiam "quem lê / voz / função / efeito"
ou cartões que só acendiam, e a fila pedia ver o efeito de uma decisão num
texto concreto. Os quinze entraram na oficina do R1
(`src/views/visual-instruments/WritingOperations.tsx`), que ganhou oito formas
de cena:

- **versões:** o mesmo trecho em duas ou três versões, cada uma com o efeito
  que produz: fuga, tangência e adequação; carta, artigo e dissertação; três
  finais de conclusão.
- **conferência:** um trecho checado cláusula a cláusula ou competência a
  competência.
- **notas:** as cinco competências em barras; corrigir um defeito devolve os
  pontos só da competência dele, sem compensação entre elas.
- **sequência:** partes do plano ou do parágrafo; em Estrutura Clássica, dá
  para retirar a explicação e ver a vaga vazia.
- **corte:** a matéria-prima do brainstorm; o critério risca as ideias com o
  motivo e ordena os ramos que ficam.
- **deriva:** as frases que sobem do recorte ao eixo.
- **proporção:** quanto da introdução é contexto e quanto sobra para a tese.
- **marcas:** o trecho-modelo com tese, repertório e conectivo marcados.

**Projeto de Texto** saiu do experimento exato `argument`, uma lista de
parágrafos que só mudava o destaque, e passou para a oficina. O componente
`Argument` ficou sem uso e foi removido. Na matriz, os experimentos passaram
de 8 para 7 e os instrumentos de 375 para 376.

As configurações antigas de `writingInstrumentLab.ts` para esses capítulos
ficaram sem uso no registro, como as do R1; os 27 do R3 seguem nelas.

## Contenção móvel de Competências

A fila registrava `scrollWidth` 392 px em viewport de 390 px. Depois desta
entrega, a medição deu 0 px a 360, 390 e 834 px, nos dois temas e nas duas
vistas (Cena 3D padrão e Esquema). Não isolei se a correção veio da troca de
cena ou de alteração anterior na `main`; o achado não se reproduz mais.

## Conferência no navegador

Servidor de desenvolvimento, Chromium. Foram 120 configurações: 15 capítulos ×
360/390/834/1366 × claro/escuro. Em cada uma, os três estados e todos os
controles internos de cada cena foram acionados e medidos. Resultado: nenhuma
rolagem horizontal da página, nenhum texto do SVG fora do viewBox ou da
própria caixa, nenhuma sobreposição de textos e nenhum erro de console
(`browser-evidence.json`). A primeira rodada achou rodapés encostados na borda
inferior e uma colisão a 1366 px em Competências, corrigidos antes deste
registro. As capturas estão em `capturas/`: o primeiro estado de cada
capítulo a 390 px no tema claro e a 1366 px no escuro.

Não certificados: Safari ou iPad físico, estados autenticados, movimento
reduzido e axe, que não rodaram nesta entrega.

Testes: lint limpo; `WritingOperations.test.tsx` cobre os 31 capítulos da
oficina (âncoras literais, desenho diferente por estado, padrão de
aprofundamento) e acrescenta testes para notas, corte, retirada da explicação,
versões que não vazam entre estados e a saída de Projeto de Texto do
experimento.

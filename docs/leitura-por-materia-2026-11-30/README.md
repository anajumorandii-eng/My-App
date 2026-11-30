# Leitura Crivo por matéria

Pedido da Ana Júlia em 30/11/2026: a Leitura Crivo abria igual para todas as
matérias. Antes, toda capa tinha a vinheta de caderno, a frase "Seu caderno de
leitura.", os verbos "Recordar · Conectar · Aplicar" e o destaque vinho; só
Literatura trocava a imagem.

## O que muda por matéria

| Matéria | Verbos da capa | Vinheta |
| --- | --- | --- |
| Matemática | Definir · Calcular · Conferir | compasso e parábola |
| Física | Observar · Modelar · Prever | lente convergente e raios |
| Química | Identificar · Equacionar · Proporcionar | balão volumétrico e anel aromático |
| Biologia | Estrutura · Função · Evolução | folha e dupla hélice |
| História | Contexto · Processo · Permanência | coluna, pergaminho e ampulheta |
| Geografia | Escala · Fluxo · Território | curvas de nível, rota e rosa dos ventos |
| Filosofia | Conceito · Argumento · Objeção | balança |
| Sociologia | Fato social · Estrutura · Ação | rede de pessoas |
| Redação | Recorte · Argumento · Proposta | folha pautada e caneta |
| Gramática / Língua Portuguesa | Forma · Função · Sentido | árvore sintática |
| Entendimento de Texto | Tese · Evidência · Inferência | lupa sobre linha destacada |
| Língua Inglesa | Contexto · Pista · Inferência | dois balões de fala |
| Atualidades | Fato · Atores · Consequência | globo e jornal |
| Literatura | Contexto · Forma · Sentido | arte aprovada (`literature.png`) |
| Sem matéria (manual) | Recordar · Conectar · Aplicar | caderno neutro (`notebook.png`) |

Cada matéria tem ainda uma cor de destaque, que aparece no selo, na barra de
progresso, nos verbos, na capitular, nas citações e no foco. Tem também uma
frase de abertura e uma nota do índice. As regras estão em
`src/lib/readingIdentity.ts`, e as vinhetas, desenhadas em SVG, em
`src/components/ReadingVignette.tsx`. A capa preparada para o material
continua com prioridade.

## Defeito corrigido no caminho

A arte da capa fica em posição absoluta. Com título de uma ou duas linhas, a
linha dos verbos passava por baixo dela, e isso já acontecia nas artes de
Literatura e do caderno: o fundo da arte ficava em 404 px e os verbos em
334 px, a 1366 px de largura. A capa agora tem altura mínima. Medido de novo a
1366, 1024 e 834 px, com e sem índice, e a 390 px: nenhuma colisão.

## Conferência

Chromium, servidor de desenvolvimento: 15 leituras (14 matérias e o manual),
abertas pela tela de Resumos e pela Ajuda. Foram 44 aberturas: as 13 primeiras
matérias e o manual em 1366 px no Marfim, 1024 px no Sálvia e 390 px no
Noturno, e Atualidades, conferida depois, em 1366 px no Marfim e 390 px no
Noturno. Nenhuma sobreposição da arte
com o título ou a frase, nenhuma rolagem horizontal e nenhum erro de console
(`relatorio.json`). As capturas estão em `capas-1366-marfim.png` e
`capas-390-noturno.png`.

Testes: `readingIdentity.test.ts` confere o contraste de 4,5:1 de cada
destaque nas três páginas, a falta de repetição entre matérias e o
reconhecimento dos nomes usados nos materiais. `StudyReaderButton.test.tsx`
cobre a identidade aplicada, as artes mantidas e a prioridade da capa
preparada.

Não certificados: Safari ou iPad físico e a impressão em papel.

# Inspeção completa — 17/12/2026

Escopo: as 39 rotas do app em 390 px (celular) e 1366 px (desktop), sem conta,
com Chromium. Para cada tela: captura, erros de página, links quebrados,
transbordo horizontal e botões sem nome acessível.

## Resultado bruto

- Nenhuma tela quebrou nem transbordou na horizontal nas duas larguras.
- Os "links quebrados" (`/study-guide.html`, `/analises/fuvest/*.csv`) são
  falsos positivos: os arquivos existem em `public/`.
- Os "botões sem nome" são botões dentro de `<details>` fechados.
- Os tempos esgotados de `networkidle` vêm da conexão longa do Firestore, não
  de travamento: todas as capturas renderizaram.

## Achados reais, por prioridade

| # | Tela | Defeito | Situação |
| --- | --- | --- | --- |
| 1 | Evolução | "domínio geral: 33%" calculado dos dados de demonstração, ao lado do aviso de que nada foi sincronizado | corrigido: sem dados, diz "sem dados ainda" |
| 2 | Obra (detalhe) | sem conta, só "Não foi possível carregar… recarregue", que não resolve | corrigido: explica a conta e aponta Flashcards de Obras, como a lista de obras já fazia |
| 3 | Questões | aviso vermelho de falha do banco compartilhado para quem só está sem conta | corrigido: recusa por permissão não gera aviso; o banco local é o banco inteiro |
| 4 | Provas e bancas | "dia 1 (a confirmar): 17/12/2026 (é amanhã), a confirmar" | corrigido: o sufixo não se repete |

## Para decidir (não alterado)

- As datas da Unifesp em `src/data/examCalendar.ts` estão com confiança
  baixa. Não foram trocadas: confirmar no edital antes.
- Visual e `/resumos-revisao` não têm `h1`; vale um título de página para
  leitor de tela.
- Jornada de estudo (Resumo → Visual → Questões → Erros) foi ligada na PR
  #636; conferir com conta real os números que dependem do Firestore.

# Coordenação Endócrina I e II

Auditoria técnica e visual das duas cenas endócrinas na aba Visual, sobre a `main` em `158610a1` somada à aproximação de controles e temas suaves por sistema (`02b60d9b`). IDs, chaves de progresso e evidências de estudo preservados.

| Cena | Observação antes do ajuste | Ajuste |
| --- | --- | --- |
| Coordenação Endócrina I | Em 834 px, os títulos de Comando e Feedback ocupavam três linhas e cobriam o indicador numérico. A curva da hipófise para a circulação cruzava a ponte e o cerebelo, as duas etapas repetiam o símbolo `↓` e o sinal de retorno não deixava clara a atenuação do eixo hipotálamo–hipófise. | Títulos encurtados para duas linhas sem colisão; leituras nomeadas (`TSH ↑` e `TSH ↓`); circulação saindo pelo espaço livre abaixo da hipófise sem cruzar o tronco encefálico; arco de feedback negativo alcançando hipófise e hipotálamo enquanto o fluxo descendente pela haste fica atenuado. |
| Coordenação Endócrina II | Refeição e Jejum compartilhavam a mesma âncora e um único traço descendente, sem nomear o hormônio no indicador principal (`↓` e `↑`) e com brilho difuso sobre o pâncreas. | Leituras nomeadas (`Insulina` e `Glucagon`) com célula e efeito sobre a glicemia; ilhotas pontuadas em proporção circular; duas trajetórias azuis divergentes na Refeição (tecidos periféricos) e trajetórias âmbar ascendentes no Jejum (rumo ao fígado), com etiquetas próprias para células beta e células alfa. |

O enquadramento encefálico e pancreático segue o escopo do [Brain Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/brain-atlas) e do [Organ Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/organ-atlas). Ambas as cenas usam o destaque de etapa ativa no trilho, a faixa superior de controles e a paleta noturna suave do sistema endócrino.

## Capturas

As capturas mostram a moldura em Chromium com movimento reduzido. As barras fixas externas foram ocultadas somente nas imagens.

| Janela | Antes | Depois |
| --- | --- | --- |
| Tablet, 834 × 1112 | [Comando](antes-tablet-endocrina-i-1.jpg) · [Feedback](antes-tablet-endocrina-i-2.jpg) · [Refeição](antes-tablet-endocrina-ii-1.jpg) · [Jejum](antes-tablet-endocrina-ii-2.jpg) | [Comando](depois-tablet-endocrina-i-1.jpg) · [Feedback](depois-tablet-endocrina-i-2.jpg) · [Refeição](depois-tablet-endocrina-ii-1.jpg) · [Jejum](depois-tablet-endocrina-ii-2.jpg) |
| Celular noite, 360 × 800 | — | [Feedback no escuro](depois-celular-noite-endocrina-i-2.jpg) · [Jejum no escuro](depois-celular-noite-endocrina-ii-2.jpg) |

## Validação técnica

- As quatro etapas das duas rotas foram abertas no build final em `360 × 800`, `390 × 844`, `834 × 1112` e `1440 × 900`, nos temas caderno e noite, sem rolagem horizontal nem sobreposição entre título e indicador.
- A faixa superior de etapas, tema e pausa entrou inteira no primeiro viewport, sem deslocamento de rolagem ao trocar o tema.
- As quatro etiquetas responderam ao toque em `390 px`, com retorno de foco pelo teclado ao fechar o detalhe; em `360 px`, pausa congelou o Canvas e retomada voltou a animar.
- Nenhum erro HTTP ou exceção JavaScript foi registrado nas rotas locais.

## Estado editorial

A validação deste lote é técnica e visual em Chromium; a aprovação editorial permanece pendente.

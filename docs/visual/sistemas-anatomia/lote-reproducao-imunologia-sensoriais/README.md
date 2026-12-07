# Reprodução Humana, Sangue e Imunologia e Sistemas Sensoriais

Auditoria técnica e visual dos três capítulos finais do palco de anatomia na aba Visual, encerrando a série dos onze sistemas humanos com a faixa superior de controles e temas noturnos suaves por sistema (sem tom verde nas cenas anatômicas). IDs, chaves de progresso e evidências de estudo preservados.

| Cena | Observação antes do ajuste | Ajuste |
| --- | --- | --- |
| Reprodução Humana e Métodos Contraceptivos | Em 834 px, o título de Fecundação invadia `01`. O trajeto dos gametas usava amarelo claro de baixo contraste no tema caderno e cruzava a parede uterina; na Implantação, o embrião parado não mostrava o trajeto desde a tuba. | Título encurtado (`Encontro / na tuba.`); leituras `Ampola` e `Nidação`; trajeto em dois segmentos acompanhando a cavidade uterina e a luz da tuba com contraste adequado; trilha tracejada e anel no endométrio na Implantação. |
| Sangue e Imunologia | Em 834 px, os títulos de Linfa e Memória atropelavam `→` e `2º`. A trajetória da linfa entrava fora dos vasos aferentes da cápsula e a diferença entre resposta primária e memória era pouco marcada. O tema escuro linfático ainda puxava para verde. | Títulos encurtados; leituras `Filtração`, `1º contato` e `2º contato`; três fluxos aferentes entrando pelos vasos superiores desenhados e saindo pelo vaso eferente no hilo; folículos destacados diferenciando resposta primária (4 anticorpos em Y) e memória (3 folículos e 12 anticorpos em Y); paleta noturna ajustada para azul-ardósia suave (`#15222c`). |
| Sistemas Sensoriais: Visão e Audição | Em 834 px, o título de Visão atropelava `→`. Os raios luminosos convergiam antes da retina (no humor vítreo) e as setas ficavam desalinhadas dos segmentos retos. Na Audição, o sinal parava no tímpano sem atravessar os ossículos, e o destaque da cóclea ficava deslocado. | Títulos encurtados (`A luz / na retina.` e `O som / na cóclea.`); leituras `Retina` e `Cóclea`; raios refratando no cristalino e convergindo exatamente sobre a retina (`[.745, .49]`) com setas alinhadas aos raios; na Audição, onda pelo canal auditivo até o tímpano, transmissão pelos ossículos em âmbar e anel centrado na espiral da cóclea (`[.84, .47]`). |

O enquadramento segue o [Organ Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/organ-atlas), o [Lymph Atlas](https://github.com/SampleSize1/Anatomy-Atlas/tree/6d0db00899de2b4d75684f6d2f85e775190184d9/lymph-atlas) e a referência do [olho no Anatomy Atelier](https://github.com/thebuggeddev/anatomy/tree/8c0e6f3/public/models).

## Capturas

As capturas mostram a moldura em Chromium com movimento reduzido. As barras fixas externas foram ocultadas somente nas imagens.

| Janela | Antes | Depois |
| --- | --- | --- |
| Tablet, 834 × 1112 | [Fecundação](antes-tablet-reproducao-1.jpg) · [Linfa](antes-tablet-imunologia-1.jpg) · [Memória](antes-tablet-imunologia-3.jpg) · [Visão](antes-tablet-sensoriais-1.jpg) | [Fecundação](depois-tablet-reproducao-1.jpg) · [Implantação](depois-tablet-reproducao-2.jpg) · [Linfa](depois-tablet-imunologia-1.jpg) · [Resposta](depois-tablet-imunologia-2.jpg) · [Visão](depois-tablet-sensoriais-1.jpg) |
| Celular noite, 360 × 800 | — | [Memória no escuro](depois-celular-noite-imunologia-3.jpg) |
| Desktop noite, 1440 × 900 | [Audição](antes-desktop-sensoriais-2.jpg) | [Visão no escuro](depois-desktop-noite-sensoriais-1.jpg) · [Audição no escuro](depois-desktop-noite-sensoriais-2.jpg) |

## Validação técnica

- Todas as sete etapas dos três capítulos foram verificadas no build final em `360 × 800`, `390 × 844`, `834 × 1112` e `1440 × 900`, nos temas caderno e noite, sem rolagem horizontal nem colisão de cabeçalho.
- Todas as etiquetas responderam ao toque em `390 px` com retorno de foco pelo teclado; zoom, troca de tema sem pulo de rolagem e pausa/retomada do Canvas em `360 px` passaram sem falhas HTTP nem exceções JavaScript.

## Estado editorial

Com este lote, todos os onze sistemas humanos e o coração compartilham a faixa superior de controles, temas noturnos suaves por sistema e inspeção técnica em Chromium. A aprovação editorial permanece pendente.

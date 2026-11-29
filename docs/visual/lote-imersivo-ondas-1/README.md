# Ondas e som · primeiro lote imersivo

O lote abre oito cenas em **Visual → Física → capítulo → Cena 3D**. Cada cena tem um desenho próprio, uma previsão com retorno e dois cenários para comparar. A moldura, os controles e a passagem para leitura, Testar e Reconstruir seguem as cenas de PCR, Lenz e Geometria Molecular.

| Capítulo | Fenômeno desenhado | O que a estudante compara |
| --- | --- | --- |
| Som e suas propriedades | Membrana e compressões que avançam pelo ar | Mesmo ar a 340 e 680 Hz |
| Reflexão, eco, reverberação e refração de ondas | Pulso no percurso de ida e volta e atraso observado | Paredes a 34 m e 8,5 m |
| Refração e reflexão em cordas | Pulso incidente e retorno na extremidade de uma corda | Ponta fixa e ponta livre |
| Difração, polarização e ressonância | Frentes de onda que passam por uma fenda | Abertura de 4λ e de λ |
| Interferência de ondas | Duas ondas e o deslocamento resultante em cada ponto | Em fase e em oposição de fase |
| Ondas estacionárias em cordas | Corda presa e nós de deslocamento | Primeiro e terceiro harmônicos |
| Ondas estacionárias em tubos | Tubo, coluna de ar e perfil de deslocamento | Duas pontas abertas e uma ponta fechada |
| Efeito Doppler | Frentes emitidas das posições sucessivas da fonte | Fonte aproximando e afastando, observador parado |

As cenas focam os recortes da tabela. A leitura completa desenvolve os outros tópicos de cada capítulo, como reverberação, refração na junção de cordas, polarização, ressonância e batimentos. A sequência foi confrontada com as seções dos capítulos correspondentes no catálogo. As figuras mostram relações e direções em escala didática, com movimento desacelerado. A cena Doppler usa a geometria de frentes já calculada em `src/lib/wavesLab.ts`.

## Como conferir

Com o build de produção servido na porta 3049 e o Chrome instalado:

```powershell
$env:CRIVO_WAVE_BATCH = '1'
$env:CHROMIUM_PATH = '<caminho do Chrome>'
node scripts/verify-immersive-comparison.mjs
```

O roteiro abre os oito capítulos pelo ID e mede as caixas da cena antes e depois da previsão e da inspeção. Confere a mudança de leitura e de desenho no cenário alternativo, movimento ativo, pausa, giro pelo teclado, foco, controles alcançáveis e a passagem para leitura, Testar e Reconstruir. O perfil mobile usa largura e toque emulados.

As 48 combinações passaram no Chromium. Para cada capítulo, foram testados 360 px com movimento reduzido, 390 px em claro e escuro, 834 px em claro e 1440 px em claro e escuro. A primeira rodada encontrou dois títulos sobre a leitura em 834 px. Os títulos foram encurtados e a rodada final confirmou a separação das caixas. As medidas estão em [medidas.json](medidas.json).

As 24 capturas incluem a etapa intermediária de cada cena em claro no celular e escuro no desktop, além do cenário alternativo no celular em escuro. Alguns exemplos:

- [Compressões no tubo de ar](som-390-light-etapa-2.png) e [eco com a parede próxima](eco-390-dark-comparacao.png).
- [Pulso invertido](pulsos-390-light-etapa-2.png) e [frentes espalhadas após a fenda](difracao-390-light-etapa-2.png).
- [Soma de ondas em oposição de fase](interferencia-1440-dark-etapa-2.png) e [nós do segundo harmônico](corda-390-light-etapa-2.png).
- [Tubo fechado em uma ponta](tubo-390-light-etapa-2.png) e [Doppler com fonte afastando](doppler-390-dark-comparacao.png).

A conferência no Safari de um iPad físico e a revisão editorial permanecem pendentes.

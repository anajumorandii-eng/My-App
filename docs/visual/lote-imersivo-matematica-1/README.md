# Matemática 01 · Aritmética, sequências e sistemas

Os onze recortes seguem a ordem do lote registrado no catálogo. Cada comparação altera um dado e mantém explícito o que serve de referência. As escalas e as unidades aparecem no desenho quando afetam a conclusão.

| Capítulo | Desenho | Previsão e comparação |
| --- | --- | --- |
| O Sistema de Numeração Decimal | Painel posicional e materiais de contagem. Dez peças na coluna das unidades são substituídas por uma peça na coluna das dezenas. | Prever o valor de um mesmo algarismo quando muda de coluna. Comparar 204 e 240 com centenas e dígitos iguais. |
| Introdução à Teoria dos Números Inteiros | Faixas com 24 e 25 marcas, divididas em grupos completos de 6 e resto destacado. | Prever o resto de 25 dividido por 6. Verificar que quatro grupos completos permanecem e uma unidade sobra. |
| Razão e Proporção | Painel de pintura com três células para uma de pigmento e duas de base. Um segundo painel repete os grupos ou acrescenta só base. | Prever quais quantidades preservam a mistura quando se duplica o volume. Comparar 2:4 e 1:5 com mesmo volume final. |
| Porcentagem | Faixas sobrepostas mostram 100, 120 e 96 unidades, com os 20% sobre a base vigente em cada etapa. | Prever quanto sobra depois de aumentar e reduzir 20%. Comparar a redução sobre 120 com uma dedução fixa de 20 sobre 100. |
| Potências e Radicais | Mosaico de quadrados unitários e medida de um lado. Comparar quadrados com áreas 9 e 36 na mesma escala. | Prever o que muda na área ao dobrar o lado. Conferir a raiz quadrada como comprimento não negativo. |
| Introdução às Sequências | Cartões numerados registram quatro observações e espaço para o próximo termo. Duas regras explícitas coincidem nos quatro valores e divergem no quinto. | Comparar sequência de pares com uma regra que muda após a quarta posição. Mostrar que a lista finita admite mais de uma continuação. |
| Sequências | Máquina de recorrência liga termos por setas de operação. A forma explícita marca cada termo diretamente a partir de sua posição. | Conferir, com o mesmo termo inicial, se duas descrições da mesma regra geram o mesmo termo na posição 5. |
| Progressão Aritmética | Barras alinhadas mostram a diferença fixa entre alturas consecutivas. | Prever o quinto termo partindo de 3 e somando 2 em cada etapa. Comparar r = +2 e r = +1 com a₁ fixo. |
| Progressão Geométrica | Árvore de ramificação dá origem a 1, 2, 4 e 8 grupos. As gerações são alinhadas. | Prever o total na quarta geração e comparar ramificações de fator 2 e 3 sem misturar contagem da geração com o total acumulado. |
| Tabelas e Matrizes | Dois painéis 2 × 2 e uma matriz de saída destacam a entrada na segunda linha e segunda coluna. | Comparar a soma após alterar somente A₂₂. Conferir que as outras entradas permanecem. |
| Sistemas de Equações | Plano cartesiano marca cada equação e o ponto que satisfaz as duas. Na comparação, a segunda reta fica paralela à primeira. | Conferir a interseção (6, 4) das duas condições originais. Identificar por que duas paralelas distintas não produzem par comum. |

A sequência dos resumos foi conferida em `src/data/deepSummaryContent.json`. Consulte também os instrumentos já presentes em `src/views/visual-instruments/registry.ts`, `src/lib/sequenceLab.ts` e `src/lib/matrixLab.ts`.

## Validação no aplicativo

As onze cenas passaram nas 66 verificações em Chromium. Cada capítulo abriu pelo ID em 360 px com movimento reduzido, 390 px nos temas claro e escuro, 834 px em claro e 1440 px nos dois temas. O roteiro conferiu previsão, teclado, foco, pausa, mudança de cenário, leitura e os modos Explorar, Testar e Reconstruir. Também mediu a separação das legendas e verificou erros de console e de rede.

Na primeira rodada, sete marcadores se moviam em saltos que podiam deixar o quadro igual durante a medição. Os deslocamentos passaram a ser contínuos em movimento ativo. A captura para o relatório espera o navegador ajustar a altura antes de registrar a cena. As oito rotas de Cinemática passaram na checagem de integração.

[Medidas e resultados](medidas.json)

- [Valor posicional](decimal-390-dark-comparacao.png) e [divisão com resto](inteiros-390-dark-comparacao.png).
- [Mistura de pigmento e base](razao-390-dark-comparacao.png) e [desconto sobre a nova base](porcentagem-390-light-etapa-2.png).
- [Quadrado de lado seis](potencias-390-dark-comparacao.png) e [mais de uma continuação](inicio-390-dark-comparacao.png).
- [Recorrência](recorrencia-390-light-etapa-2.png), [PA](pa-1440-dark-etapa-2.png) e [PG](pg-390-dark-comparacao.png).
- [Soma de matrizes](matrizes-390-dark-comparacao.png) e [sistema de duas equações](sistemas-390-light-etapa-2.png).

Para repetir a conferência, sirva o build de produção e informe a URL e o caminho do Chrome.

```powershell
$env:CRIVO_URL = 'http://127.0.0.1:3065'
$env:CHROMIUM_PATH = '<caminho do Chrome>'
$env:CRIVO_ARITHMETIC_BATCH = '1'
node scripts/verify-immersive-comparison.mjs
```

A revisão editorial e a conferência no Safari de um iPad físico permanecem pendentes.

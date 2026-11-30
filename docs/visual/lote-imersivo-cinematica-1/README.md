# Física 02 · Cinemática

Oito cenas imersivas que confrontam o movimento desenhado com a leitura de eixos, gráficos e vetores. As interações partem dos capítulos do catálogo. A estudante faz uma previsão, abre a anotação de um elemento e compara outra situação com a mesma referência.

| Capítulo | Relação observada | Cenários para comparar |
| --- | --- | --- |
| Cinemática escalar | Uma régua mantém as posições inicial −4 m e final +2 m. O retorno acrescenta caminho. | Ida e volta de 14 m ou trajeto direto de 6 m. |
| Movimento uniforme | Um carrinho e o gráfico posição × tempo usam o mesmo `s = s₀ + vt`. | Velocidades de +2 m/s e −2 m/s com a mesma posição inicial. |
| Movimento uniformemente variado | A área triangular no gráfico velocidade × tempo dá a distância da frenagem até a parada. | −2 m/s² por 3 s ou −1 m/s² por 6 s, com os mesmos 6 m/s iniciais. |
| Movimento circular | A correia acompanha a borda de cada polia sem deslizamento. O raio altera a velocidade angular. | Polia movida de 10 cm ou 20 cm com correia a 3 m/s. |
| Grandezas e vetores | Uma seta parte da ponta da anterior e a diagonal liga o começo ao fim. | 4 unidades para leste ou oeste, com 3 para norte. |
| Velocidade vetorial | Uma trajetória curva permite comparar a secante de A a B e a tangente em B. | Velocidade média no intervalo ou velocidade instantânea em B. |
| Composição de movimentos | A trajetória do barco combina velocidade relativa à água com a correnteza. | Deriva de 9 m ou nula, com a mesma travessia de 3 s. |
| Aceleração vetorial | A seta de aceleração aponta para o centro na curva de rapidez constante. Na reta do exemplo, aponta no sentido da velocidade. | Mudança de direção ou crescimento da rapidez. |

Os casos foram confrontados com os capítulos em `src/data/deepSummaryContent.json` e com os instrumentos encontrados pelos mesmos IDs. O desenho de vetores e a travessia reutilizam as componentes de `vectorSpatial`. Os gráficos de posição e velocidade, e a condição da correia sem deslizamento, seguem os modelos dos instrumentos de Cinemática.

- [Movimento uniforme e variado](../../../src/lib/kinematicsLab.ts)
- [Componentes e composição vetorial](../../../src/lib/vectorSpatial.ts)
- [Movimento circular com polias](../../../src/lib/physicsRemainingLab.ts)

## Validação no aplicativo

As oito cenas passaram em 48 verificações no Chromium com o build de produção. Cada capítulo foi aberto pelo ID em 360 px com movimento reduzido, 390 px em claro e escuro, 834 px em claro e 1440 px em claro e escuro. A conferência inclui previsão, teclado, foco, pausa, troca de cenários, acesso à leitura e separação das legendas dentro dos desenhos.

Depois da inspeção das imagens, a anotação de Aceleração foi encurtada e os seus seis perfis foram repetidos. A captura da travessia foi refeita após conferir a estabilidade do quadro parado. As dez rotas de Biologia passaram na checagem de integração. [Medidas e resultados](medidas.json)

- [Distância com ida e volta](posicao-390-light-etapa-2.png) e [velocidade negativa](uniforme-390-dark-comparacao.png).
- [Área do gráfico de frenagem](frenagem-390-dark-comparacao.png) e [comparação de polias](polias-390-dark-comparacao.png).
- [Resultante para noroeste](vetores-390-dark-comparacao.png) e [velocidade instantânea em B](velocidade-390-dark-comparacao.png).
- [Travessia sem corrente](travessia-390-dark-comparacao.png) e [aceleração na reta](aceleracao-390-dark-comparacao.png).

Para repetir a conferência, sirva o build de produção e informe a URL e o caminho do Chrome.

```powershell
$env:CRIVO_URL = 'http://127.0.0.1:3063'
$env:CHROMIUM_PATH = '<caminho do Chrome>'
$env:CRIVO_MOTION_BATCH = '1'
node scripts/verify-immersive-comparison.mjs
```

A revisão editorial e a conferência no Safari de um iPad físico permanecem pendentes.

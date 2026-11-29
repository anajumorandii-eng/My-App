# Biologia 01 · Estrutura celular e metabolismo

Dez recortes para a frente de Biologia. A ordem segue a trilha curricular. Cada palco inclui uma previsão, um efeito observável, uma comparação e uma descrição equivalente ao desenho. A leitura completa permanece acessível após a cena.

| Capítulo e ID | Desenho e mudança de etapa | Previsão e comparação |
| --- | --- | --- |
| Origem da Vida e as Primeiras Células · `summary-biologia-origem-da-vida-e-as-primeiras-celulas` | Um corte de dois compartimentos em água torna visível a diferença entre material concentrado numa gota e material delimitado por uma membrana. A animação acompanha a distribuição de uma partícula nos dois cenários. | Prever qual limite pode separar interior e exterior de modo seletivo. Comparar separação física e troca. Apresentar os modelos como hipóteses e analogias didáticas. |
| Compostos Inorgânicos · `summary-biologia-composicao-quimica-celular-compostos-inorganicos` | Uma rede de dipolos de água muda de orientação nas vizinhanças de um cátion e de um ânion. Mostrar o afastamento dos íons da superfície esquemática de um cristal. | Prever qual extremidade da água se orienta para cada carga. Comparar as duas vizinhanças sob a mesma escala. |
| Carboidratos e Lipídios · `summary-biologia-composicao-quimica-celular-carboidratos-e-lipidios` | Dois cortes de reserva energética apresentam um grânulo de glicogênio e uma gotícula lipídica. Uma aproximação mostra ramificações de glicose no primeiro e triacilgliceróis no segundo. | Prever qual estrutura apresenta cadeias ramificadas de unidades de glicose. Comparar arquitetura e interação com a água. Manter as dimensões do palco como esquemáticas. |
| Proteínas e sua Função Estrutural · `summary-biologia-composicao-quimica-celular-proteinas-e-sua-funcao-estrutural` | Uma cadeia passa do colar de resíduos a superfícies dobradas. Três cadeias de colágeno se associam em hélice tripla. A tela mantém visível a diferença entre dobra de uma cadeia e associação de cadeias. | Prever em qual nível ocorre a associação. Comparar uma cadeia isolada e a hélice tripla sem apresentar a cadeia fictícia como sequência real. |
| Citoplasma I · `summary-biologia-citoplasma-estrutura-e-componentes-i` | Corte de uma célula com pilhas do retículo e do Golgi. Uma proteína de secreção segue produção, transporte em vesícula e passagem pelo Golgi. | Prever onde aparece a carga após o retículo. Alternar o destino esquemático de uma proteína citosólica e de uma proteína de secreção. |
| Citoplasma II · `summary-biologia-citoplasma-estrutura-e-componentes-ii` | Corte comparativo de lisossomo e peroxissomo. Num deles, a entrega de uma vesícula muda o conteúdo a degradar. No outro, o destaque é a decomposição do peróxido. | Prever qual organela recebe a carga vesicular do exemplo. Comparar processos com marcadores de origem e destino para a matéria. |
| Núcleo Celular · `summary-biologia-nucleo-celular` | Um corte mostra o envoltório e seu conteúdo. A mesma extensão do DNA é visualizada em duas organizações de cromatina. O tamanho e a acessibilidade do trecho se alteram no desenho. | Prever onde um trecho fica mais acessível nas condições do modelo. Comparar compactação mantendo o segmento representado. |
| Proteínas: Enzimas · `summary-biologia-proteinas-enzimas` | Enzima e substrato se aproximam no palco, ligado a um perfil de energia da reação. A curva catalisada passa por uma barreira menor, com os mesmos níveis inicial e final. | Prever qual grandeza muda com a catálise. Comparar perfis com e sem enzima sob as mesmas condições. |
| Fermentação e Respiração · `summary-biologia-bioenergetica-fermentacao-e-respiracao` | A glicólise é a passagem compartilhada. A partir do piruvato, o fluxo segue o ramo láctico ou a respiração aeróbia. O palco acompanha o destino do carbono e sinaliza a regeneração de NAD⁺. | Prever o papel da regeneração de NAD⁺. Comparar os ramos pelo destino do carbono e pela etapa de obtenção de ATP mostrada em cada caso. |
| Fotossíntese e Quimiossíntese · `summary-biologia-bioenergetica-fotossintese-e-quimiossintese` | Uma rota de fixação de carbono recebe energia de duas origens. O palco distingue luz no caso fotossintético e reações de oxidação no caso quimiossintético. | Prever qual parte muda quando se altera a fonte de energia. Comparar a alimentação energética dos dois diagramas com o carbono entrando em ambos. |

Recortes confrontados com `summaryCurriculum.ts` e as seções dos dez capítulos em `deepSummaryContent.json`. As fontes adicionais e as evidências de navegador acompanham a implementação.

## Validação no aplicativo

As dez cenas passaram em 60 verificações no Chromium com o build de produção. Cada capítulo foi aberto pelo ID em 360 px com movimento reduzido, 390 px em claro e escuro, 834 px em claro e 1440 px em claro e escuro. O verificador conferiu câmera pelo teclado, foco, pausa, previsão com retorno, anotação, mudança de desenho entre cenários e acesso a Explorar, Testar e Reconstruir.

A revisão das capturas levou ao reposicionamento de anotações em Organelas de degradação e Fermentação e respiração. Os 12 perfis desses dois capítulos foram repetidos no build atualizado. As medições combinam os resultados atualizados com os 48 perfis dos demais capítulos. As oito rotas de Ondas e as oito de Atualidades passaram na checagem de integração. [Medidas e resultados](medidas.json)

As 30 capturas mostram, para cada capítulo, a etapa intermediária em claro no celular e escuro no desktop, além do cenário alternativo no celular em escuro.

- [Vesícula em corte](origem-390-light-etapa-2.png) e [hidratação de um ânion](agua-390-dark-comparacao.png).
- [Reserva em uma gotícula](reservas-390-dark-comparacao.png) e [hélice tripla do colágeno](proteinas-1440-dark-etapa-2.png).
- [Rota do retículo ao Golgi](secrecao-390-light-etapa-2.png) e [catalase no peroxissomo](organelas-390-dark-comparacao.png).
- [Cromatina em uma organização mais aberta](nucleo-390-dark-comparacao.png) e [curvas de energia da reação](enzimas-390-light-etapa-2.png).
- [Carbono na respiração aeróbia](fermentacao-390-dark-comparacao.png) e [energia na quimiossíntese](fixacao-1440-dark-etapa-2.png).

Para repetir, sirva o build de produção e informe a URL e o caminho do Chrome.

```powershell
$env:CRIVO_URL = 'http://127.0.0.1:3061'
$env:CHROMIUM_PATH = '<caminho do Chrome>'
$env:CRIVO_CELL_BATCH = '1'
node scripts/verify-immersive-comparison.mjs
```

A revisão editorial e a conferência no Safari de um iPad físico permanecem pendentes.

# Física F5 imersiva — 09/12/2026

Este documento reúne a evidência visual do Bloco F5 de Física (magnetismo e
óptica geométrica), conforme a regra de entrega de
`docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`. São 14 capítulos com cena 3D
imersiva em movimento contínuo, no mesmo padrão das cenas de Química Q5.

## Capítulos

### F5a — eletromagnetismo (`physicsMagnetismModels.ts`)

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-fisica-imas-campo-de-inducao-magnetico-devido-a-imas-e-campo-magnetico-terrestre` | `imas` | Linhas de campo integradas a partir dos dois polos, saindo do N e entrando no S; o ímã quebrado em dois ímãs completos; bússolas tangentes à linha; repulsão entre polos iguais. No cenário B, a Terra com o S magnético perto do N geográfico. |
| `summary-fisica-campo-magnetico-devido-a-corrente-em-fio-reto-e-espira-descricao-vetorial-e-aplicacoes` | `campoCorrente` | Anéis de campo em volta do fio (1 × 10⁻⁵ T a 10 cm, 5 × 10⁻⁶ T a 20 cm), espira e solenoide, e a superposição de 5 A e 8 A a 20 cm. Mesmo sentido: 6 × 10⁻⁶ T no ponto médio; sentidos opostos: 2,6 × 10⁻⁵ T. |
| `summary-fisica-forca-magnetica-e-analise-de-lancamentos-de-cargas-em-um-campo-magnetico-uniforme` | `forcaCarga` | Próton a 2 × 10⁶ m/s em 0,5 T: F = 1,6 × 10⁻¹³ N perpendicular a v e B, F = 0 com v paralela, órbita de 4,2 cm e hélice no lançamento oblíquo. No cenário B, o elétron gira ao contrário em 0,023 mm. |
| `summary-fisica-analise-de-forca-magnetica-em-fios-percorridos-por-correntes-continuas` | `forcaFio` | F = BiL = 3 N (0,3 T, 5 A, 2 m), 1,5 N a 30°, fios paralelos que se atraem ou se repelem (4 × 10⁻⁵ N/m) e a espira do motor. No cenário B, sem comutador, a espira só oscila. |
| `summary-fisica-inducao-eletromagnetica-analise-da-corrente-induzida-em-geradores` | `geradores` | Espira girando entre polos, com Φ = B·A·cos θ e a senoide da fem a 60 Hz desenhada ao lado; transformador de 200 para 1.000 espiras elevando 110 V a 550 V. No cenário B, em corrente contínua, o fluxo fica constante e o secundário marca 0 V. |

### F5b — óptica (`physicsOpticsModels.ts`)

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-fisica-fundamentos-da-optica-geometrica` | `fundamentos` | Raios retilíneos, sombra por semelhança (r = 0,3 m, d = 2 m, D = 5 m → R = 0,75 m), sombra e penumbra com fonte extensa e o eclipse solar. No cenário B, a maçã sob luz azul fica escura. |
| `summary-fisica-reflexao-em-superficies-planas` | `espelhoPlano` | i = r a 40°, imagem virtual por prolongamentos, simetria p = p' e o espelho mínimo de 0,85 m para 1,70 m. No cenário B, o espelho gira 10° e o raio refletido gira 20°. |
| `summary-fisica-reflexao-em-superficies-esfericas` | `espelhoEsferico` | Raios notáveis, f = R/2 = 20 cm e o objeto a 30 cm: p' = 60 cm, A = −2. No cenário B, o convexo de mesmo raio: p' = −12 cm, A = +0,4. |
| `summary-fisica-refracao-fundamentos-leis-e-aplicacoes` | `refracao` | Pulsos que freiam no vidro (2 × 10⁸ m/s), Snell de 60° para 35° com n = 1,5, desvio de 25° e o prisma separando as cores. No cenário B, a 60° no vidro, acima do limite de 42°, há reflexão total. |
| `summary-fisica-lentes-esfericas-estudo-grafico` | `lentesGrafico` | Três raios notáveis com f = 10 cm e o objeto em 3f, em 2F e dentro de F (lupa). No cenário B, a divergente dá imagem virtual, direita e menor (A = +0,25). |
| `summary-fisica-estudo-analitico-das-lentes-esfericas` | `lentesGauss` | f = 20 cm, p = 30 cm → p' = 60 cm, A = −2, vergência de 5 di. No cenário B, f = −20 cm → p' = −12 cm, A = +0,4. |
| `summary-fisica-equacao-do-fabricante-de-lentes-e-associacao-de-lentes` | `fabricante` | Lente biconvexa com R₁ = +20 cm, R₂ = −30 cm e n = 1,5 → f = 24 cm (≈ 4,2 di); +5 di com −2 di encostadas → +3 di. No cenário B, a mesma lente na água: o foco vai a 96 cm. |
| `summary-fisica-optica-da-visao` | `visao` | Olho emétrope, miopia com o foco antes da retina e a correção por lente de −2 di, hipermetropia com o foco depois da retina e a correção por +2 di. A etapa 5 compara as duas correções: miopia no cenário A, hipermetropia no B. |
| `summary-fisica-microscopio-e-luneta-astronomica-ou-telescopio-refrator-nocoes-basicas` | `instrumentos` | Objetiva com imagem real 20×, ocular como lupa de 10× e o prolongamento até a imagem final, 200× invertida. No cenário B, a luneta com objetiva de 100 cm e ocular de 5 cm (G = 20×). |

As contas exibidas saem de funções puras (`physicsMagnetismModels.ts` e
`physicsOpticsModels.ts`), conferidas em `physicsF5Immersion.test.tsx`. O
traçado de raios de lentes e espelhos usa um único traçador
(`traceImaging`): quando a imagem é real, os raios de saída vão até a ponta
dela; quando é virtual, eles se afastam e os prolongamentos tracejados
voltam até a imagem. O mesmo teste confere os limites de tipografia de cada
etapa:

- título com até 11 caracteres por linha;
- trilho com até 6;
- rótulo com até 20;
- nenhuma letra grega minúscula no kicker ou na unidade.

## Como foi conferido

- Playwright com o Chromium do ambiente (swiftshader), servidor local, `/visual?summary=…`.
- Os 14 capítulos foram abertos em três combinações:
  - 834×1112 no tema caderno, com as cinco etapas e o cenário B da etapa 5;
  - 834×1112 no tema noite (botão "Ver em noite"), com a etapa 1 e a etapa 5 no cenário B;
  - 390×844 no tema caderno, com a etapa 1 e a etapa 5 no cenário B.
- O resultado está em `browser-evidence.json`. Para cada combinação:
  - `changed: true`, ou seja, duas capturas do canvas com 700 ms de intervalo
    diferem e a cena está em movimento;
  - `badChecks: []`, sem rolagem horizontal e sem marcador fora do canvas;
  - `errors: []`, sem erro de console nem de página.
  O resultado vale para as 42 combinações.
- Em `capturas/`, uma folha por capítulo:
  - na linha de cima, as cinco etapas e o cenário B em 834 px;
  - na linha de baixo, o tema noite e o celular.
- Correções feitas depois da leitura das capturas:
  - As linhas do ímã saíam do centro da barra, como as de um dipolo pontual.
    Passaram a ser integradas a partir dos dois polos.
  - A câmera do magnetismo girou para −0,62 rad. Na frontal, os vetores B
    apontados para a tela sumiam.
  - Algumas peças agora são reservadas contra o marcador de toque, que as cobria:
    - a senoide da fem (geradores);
    - a Terra no eclipse;
    - a imagem atrás do espelho plano.
  - "30° com B" (força em fio) saiu de cima do polo sul.
  - "Sombra" (penumbra) era texto branco sobre o halo creme e virava uma mancha
    no anteparo. Agora fica abaixo do disco.
  - O prolongamento tracejado da ocular invadia o texto da etapa. Foi encurtado.
- Correções da revisão da PR, depois reauditadas no Chromium:
  - Força em fio: com a corrente em +x e B em −y, F = iL × B aponta para −z.
    A seta apontava para +z.
  - Microscópio: os raios chegam à ocular perto de y = −58, e a lente tinha
    meia altura 34. Eles se dobravam fora dela; agora a ocular os alcança.
- Os E2E `visual-refinement-continuation.spec.ts` e `visual-recovery.spec.ts`
  usavam o capítulo de refração, que agora abre a cena imersiva. Ele foi
  trocado pelo de trigonometria no triângulo retângulo, de Matemática. Os dois
  arquivos passaram: 14 de 14. O projeto mobile usou Chromium, porque o WebKit
  não está instalado no ambiente.

## Limites conhecidos

- Em Força magnética, o raio do elétron (0,023 mm) aparece ampliado para ser
  visível. A legenda diz "(ampliado)".
- Em Microscópio, a imagem final virtual fica muito à esquerda, fora do
  palco. Só o começo do prolongamento aparece.
- Em Lentes (cenário B) e Gauss (cenário B), um raio divergente sai do palco
  pela direita. Ele segue a direção física e não foi encurtado.

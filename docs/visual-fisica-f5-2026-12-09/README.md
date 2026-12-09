# Física F5 imersiva — 09/12/2026

Este documento reúne a evidência visual do Bloco F5 de Física (magnetismo e
óptica geométrica), conforme a regra de entrega de
`docs/visual/PADRAO-VISUAL-OBRIGATORIO.md`. Os cinco de eletromagnetismo têm cena 3D
imersiva em movimento contínuo, no mesmo padrão das cenas de Química Q5; os
nove de óptica foram refeitos como laboratório 2D (seção F5b).

## Capítulos

### F5a — eletromagnetismo (`physicsMagnetismModels.ts`)

| Capítulo | Chave | O que a cena mostra |
| --- | --- | --- |
| `summary-fisica-imas-campo-de-inducao-magnetico-devido-a-imas-e-campo-magnetico-terrestre` | `imas` | Linhas de campo integradas a partir dos dois polos, saindo do N e entrando no S; o ímã quebrado em dois ímãs completos; bússolas tangentes à linha; repulsão entre polos iguais. No cenário B, a Terra com o S magnético perto do N geográfico. |
| `summary-fisica-campo-magnetico-devido-a-corrente-em-fio-reto-e-espira-descricao-vetorial-e-aplicacoes` | `campoCorrente` | Anéis de campo em volta do fio (1 × 10⁻⁵ T a 10 cm, 5 × 10⁻⁶ T a 20 cm), espira e solenoide, e a superposição de 5 A e 8 A a 20 cm. Mesmo sentido: 6 × 10⁻⁶ T no ponto médio; sentidos opostos: 2,6 × 10⁻⁵ T. |
| `summary-fisica-forca-magnetica-e-analise-de-lancamentos-de-cargas-em-um-campo-magnetico-uniforme` | `forcaCarga` | Próton a 2 × 10⁶ m/s em 0,5 T: F = 1,6 × 10⁻¹³ N perpendicular a v e B, F = 0 com v paralela, órbita de 4,2 cm e hélice no lançamento oblíquo. No cenário B, o elétron gira ao contrário em 0,023 mm. |
| `summary-fisica-analise-de-forca-magnetica-em-fios-percorridos-por-correntes-continuas` | `forcaFio` | F = BiL = 3 N (0,3 T, 5 A, 2 m), 1,5 N a 30°, fios paralelos que se atraem ou se repelem (4 × 10⁻⁵ N/m) e a espira do motor. No cenário B, sem comutador, a espira só oscila. |
| `summary-fisica-inducao-eletromagnetica-analise-da-corrente-induzida-em-geradores` | `geradores` | Espira girando entre polos, com Φ = B·A·cos θ e a senoide da fem a 60 Hz desenhada ao lado; transformador de 200 para 1.000 espiras elevando 110 V a 550 V. No cenário B, em corrente contínua, o fluxo fica constante e o secundário marca 0 V. |

### F5b — óptica: laboratório 2D (`src/views/visual-optics/`)

A primeira versão destes nove capítulos era um banco óptico 3D inclinado, com
traço fino e fórmula fantasma ao fundo. A Ana Júlia recusou as cenas e
escolheu, entre dois exemplos, o B (a vela recua pelo trilho, os três raios
chegam ao anteparo como borrão até coincidirem e a chama aparecer nítida e
invertida), na linguagem de simulador: perfil plano sobre quadriculado, objeto
que se arrasta, controles deslizantes e leitura numérica ao lado. Daí o
laboratório:

- `opticsLabModel.ts` é puro: fórmulas, traçador (raios notáveis exatos,
  refração vetorial de Snell, Cauchy para a dispersão) e os 18 experimentos,
  cada um com controles, "Como funciona" e "Experimente". `OpticsLab.tsx` só
  desenha; a tela troca o rótulo "Cena 3D" por "Laboratório".
- O mecanismo do exemplo B está na lente convergente: o anteparo é um controle,
  os raios terminam nele, o borrão mostra o espalhamento dos três toques e a
  imagem só aparece quando o anteparo está em p′. **Animar** faz a varredura
  do objeto que o exemplo B fazia com a vela.
- O teste confere que os três raios (ou seus prolongamentos) passam pela ponta
  da imagem dada por Gauss, em lentes e espelhos, e que nenhum experimento
  produz `NaN` nos extremos dos controles.
- Exageros declarados: no olho, a inclinação dos raios externos (×12) e o erro
  de foco (×6) são ampliados só no desenho; as leituras usam o valor real.

| Capítulo | Experimentos |
| --- | --- |
| `fundamentos` | Sombra e penumbra (0,3 m, 2 m, 5 m → 0,75 m), câmara escura, cor dos corpos |
| `espelhoPlano` | Leis da reflexão com giro do espelho (α → 2α), imagem no espelho plano, espelho mínimo (H/2) |
| `espelhoEsferico` | Espelho côncavo e convexo, com a equação de Gauss |
| `refracao` | Refração e reflexão total (Fresnel e ângulo limite), profundidade aparente, dispersão no prisma |
| `lentesGrafico` | Lente convergente com anteparo, lente divergente; legenda dos três raios notáveis |
| `lentesGauss` | As mesmas lentes, com a equação de Gauss preenchida pelos números da tela |
| `fabricante` | Equação de Halley (R₁ = 20, R₂ = −30, n = 1,5 → 24 cm; ≈ 94 cm na água com n = 1,33), associação de lentes |
| `visao` | Olho emétrope, míope e hipermétrope, com e sem lente corretora (−2 di e +2 di) |
| `instrumentos` | Microscópio (A = A_ob · A_oc) e luneta (G = f_ob/f_oc) |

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

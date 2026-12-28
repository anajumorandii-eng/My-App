# Pranchas de atlas em Biologia

Capítulos de Biologia em **pranchas autorais em corte com fundo transparente** (`public/visual-assets/biology-atlas/*.webp`) renderizadas em **relevo 3D WebGL** a partir de mapas de profundidade de 16 bits (`*-depth.webp`, ver `public/visual-assets/RELEVO.md`), no mesmo palco `AnatomyImmersion` dos onze sistemas humanos, com rotação interativa por arraste, controles no topo e tema escuro em degradê suave por área (`genetica`, `embriologia`, `circulatorio`, `bioenergetica` e `ecologia`).

## O que foi construído e verificado

| Capítulo | Pranchas e movimento | Evidências |
| --- | --- | --- |
| Divisão Celular | `mitosis.webp`: fibras do fuso puxando cromátides irmãs na anáfase (`2n → 2n`), plano equatorial e foco no centrômero. `meiosis.webp`: sinapse e quiasmas de crossing-over com tração dos homólogos (`2n → n`). | [Mitose (834 px · noite)](divisao-mitose-noite-834.jpg), [Meiose I (834 px · noite)](divisao-meiose-noite-834.jpg) |
| Embriologia Animal | `blastula.webp`: corte da blástula com destaque da blastocele e fluxo de clivagem na blastoderme. `gastrula.webp`: invaginação pelo blastóporo formando o arquêntero (endoderme), bolsas laterais da mesoderme e ectoderme externa. | [Blástula (834 px · noite)](embrio-blastula-noite-834.jpg), [Gástrula (390 px · noite)](embrio-gastrula-noite-390.jpg) |
| Ácidos Nucleicos | `dna-replication.webp`: dupla hélice abrindo-se na forquilha de replicação semiconservativa (`A–T · C–G`). `rna-transcription.webp`: RNA polimerase abrindo a bolha de transcrição e sintetizando a fita simples de RNAm (`A–U · C–G`). | [Replicação do DNA (834 px · noite)](acidos-dna-noite-834.jpg), [Transcrição de RNAm (834 px · noite)](acidos-rna-noite-834.jpg) |
| Primeira Lei de Mendel | `mendel-cross.webp`: polinização cruzada entre ervilha púrpura e branca gerando F1 uniforme (`100% Aa`). `mendel-f2.webp`: segregação fenotípica `3 : 1` na F2 com destaque no fenótipo recessivo (`aa`). | [Geração F2 3 : 1 (834 px · noite)](mendel-f2-noite-834.jpg) |
| Ciclo do Nitrogênio | `nitrogen-soil.webp`: leguminosa em perfil de solo com fixação em nódulos de *Rhizobium* (`N₂ → NH₃`) e desnitrificação anaeróbia (`NO₃⁻ → N₂`). `nitrogen-nodule.webp`: corte ampliado de raiz com nódulo simbiótico e rizosfera nitrificante (`NH₄⁺ → NO₃⁻`). | [Fixação nos nódulos (834 px · noite)](nitrogenio-fixacao-noite-834.jpg), [Nitrificação na rizosfera (390 px · noite)](nitrogenio-nitrificacao-noite-390.jpg) |
| Fotossíntese e Quimiossíntese | `photosynthesis-atlas.webp`: cloroplasto em corte separando fase fotoquímica nos tilacoides (`H₂O → O₂`) e Ciclo de Calvin no estroma (`CO₂ → Glicose`), substituindo o esquema geométrico plano anterior. | [Fase clara (834 px · noite)](foto-clara-noite-834.jpg), [Ciclo de Calvin (834 px · noite)](foto-calvin-noite-834.jpg) |
| Ciclo do Carbono | `carbon-biosphere.webp`: ecossistema florestal em corte mostrando captura fotossintética (`CO₂ → Orgânico`) e retorno por respiração/decomposição (`Orgânico → CO₂`). `carbon-ocean-fossil.webp`: absorção oceânica e queima de camadas fósseis (`Fósseis → CO₂`). | [Captura na biomassa (834 px · noite)](carbono-captura-noite-834.jpg), [Oceanos e fósseis (834 px · noite)](carbono-fosseis-noite-834.jpg) |
| Eutrofização e Fluxo de Energia | `eutrophication-clear.webp`: lago oligotrófico transparente com luz no fundo, macrófitas e O₂ alto. `eutrophication-bloom.webp`: floração densa de algas bloqueando a luz, decomposição bentônica e hipóxia (`DBO ↑ · O₂ ↓`). | [Lago equilibrado (834 px · caderno)](eutrofizacao-limpo-caderno-834.jpg), [Floração e hipóxia (390 px · noite)](eutrofizacao-floracao-noite-390.jpg) |
| Segunda Lei de Mendel | `mendel2-assortment.webp`: dois pares de cromossomos não homólogos segregando-se independentemente na meiose I (`1 : 1 : 1 : 1`). `mendel2-dihybrid.webp`: matriz botânica 4×4 das 16 combinações di-híbridas (`9 : 3 : 3 : 1`) com destaque no duplo recessivo `vvrr`. | [Meiose I independente (834 px · noite)](mendel2-meiose-noite-834.jpg), [Di-híbrido 9:3:3:1 (834 px · caderno)](mendel2-dihibrido-caderno-834.jpg) |
| Herança Sexual | `sex-linked-xy.webp`: comparação estrutural entre cromossomo X (região exclusiva) e Y (SRY e região pseudoautossômica) explicando a hemizigose masculina. `sex-linked-inheritance.webp`: transmissão do alelo ligado ao X de mãe portadora para 50% dos filhos XY. | [Par X e Y (834 px · noite)](heranca-xy-noite-834.jpg), [Transmissão ligada ao X (390 px · noite)](heranca-transmissao-noite-390.jpg) |
| Ligação Gênica | `linkage-coupled.webp`: loci próximos no mesmo cromossomo migrando juntos sem permuta (`50% · 50%`). `linkage-recombination.webp`: quiasma no paquíteno trocando segmentos nas cromátides internas e gerando gametas recombinantes (`UR ≤ 50%`). | [Genes ligados (834 px · noite)](ligacao-sem-permuta-noite-834.jpg), [Quiasma e recombinação (390 px · noite)](ligacao-recombinacao-noite-390.jpg) |
| Biomagnificação | `biomagnification-tissue.webp`: corte anatômico de peixe retendo poluente lipossolúvel no tecido adiposo (`Absorção > saída`). `biomagnification-chain.webp`: amplificação `×10 por nível` do plâncton ao predador de topo. | [Bioacumulação no tecido (834 px · noite)](biomagnificacao-tecido-noite-834.jpg), [Cadeia trófica (390 px · noite)](biomagnificacao-cadeia-noite-390.jpg) |
| Sucessão Ecológica | `succession-pioneer.webp`: bloco de rocha basáltica colonizado por liquens e musgos (`Rocha → solo`). `succession-climax.webp`: floresta clímax estratificada sobre solo profundo com húmus e micorrizas (`PPB ≈ R`). | [Pioneiras na rocha (834 px · noite)](sucessao-pioneira-noite-834.jpg), [Floresta em clímax (834 px · caderno)](sucessao-climax-caderno-834.jpg) |
| Ciclo Hidrológico e Poluição da Água | `water-cycle-forest.webp`: bacia florestada com chuva, infiltração e recarga do lençol freático (`Solo permeável`). `water-cycle-urban.webp`: asfalto impermeável, enxurrada rápida, rebaixamento do aquífero e lançamento de esgoto (`Escoamento ↑`). | [Bacia preservada (834 px · noite)](agua-floresta-noite-834.jpg), [Impermeabilização e DBO (390 px · noite)](agua-urbano-noite-390.jpg) |
| Protozoários e Protozooses | `protozoa-malaria.webp`: fêmea de *Anopheles* e esquizogonia eritrocitária com lise de hemácias liberando merozoítos (`Plasmodium`). `protozoa-chagas.webp`: barbeiro (*Triatoma*) e flagelados *Trypanosoma cruzi* entre hemácias (`T. cruzi`). | [Malária nas hemácias (834 px · noite)](protozoa-malaria-noite-834.jpg), [Doença de Chagas (390 px · noite)](protozoa-chagas-noite-390.jpg) |
| Platelmintos e Nematódeos | `worms-body-plans.webp`: corte comparativo lado a lado entre platelminto achatado acelomado (parênquima maciço e difusão direta) e nematódeo cilíndrico pseudocelomado (cavidade fluida e tubo completo). | [Platelminto acelomado (834 px · noite)](vermes-acelomado-noite-834.jpg), [Nematódeo pseudocelomado (834 px · caderno)](vermes-pseudoceloma-caderno-834.jpg) |
| Vírus | `virus-retrovirus.webp`: retrovírus envelopado (HIV) em corte 3D destacando adsorção pelas espículas `gp120` (`Acelular`) e síntese `RNA → DNA` pela transcriptase reversa no capsídeo cônico interno. | [Adsorção e espículas gp120 (834 px · noite)](virus-adsorcao-noite-834.jpg), [Transcriptase reversa (390 px · noite)](virus-retrovirus-noite-390.jpg) |

Todas as etapas foram verificadas em Chromium nas rotas reais (`/visual?summary=...`) em 834 px (claro e escuro) e 390 px (escuro), com `overflowX === 0`, sem colisão entre título e leitura e sem salto de rolagem na alternância de tema.

## Separação e junção nas próprias ilustrações

As vinte pranchas em que o fenômeno é uma separação, uma junção ou um deslocamento agora movem as
peças da pintura, como as fitas na PCR, em vez de só passar brilhos e setas por
cima de um desenho parado:

| Prancha | Movimento | Ciclo |
| --- | --- | --- |
| `mitosis.webp` | Cromátides irmãs encostadas na placa equatorial são levadas para polos opostos. | Segura e dissolve |
| `dna-replication.webp` | A forquilha abre: os dois ramos giram em torno do ponto de abertura. | Segura e dissolve |
| `mendel-cross.webp` | As duas plantas se inclinam uma para a outra e só depois a vagem da F1 aparece. | Vaivém |
| `mendel2-assortment.webp` | Os homólogos de cada par vão para polos opostos; a cada volta o par menor troca de lado (`1 : 1 : 1 : 1`). | Segura e dissolve |
| `sex-linked-xy.webp` | O Y vem parear com o X pelas pontas claras e volta. | Vaivém |
| `sex-linked-inheritance.webp` | Os espermatozoides nadam em direção ao ovócito e os quatro filhos surgem um a um. | Segura e dissolve |
| `linkage-coupled.webp` | Os homólogos se separam inteiros, cada um levando as duas faixas ligadas. | Segura e dissolve |
| `biomagnification-chain.webp` | Os peixes pequenos sobem e entram no predador, e ele na ave: a presa leva o poluente junto. | Segura e dissolve |
| `water-cycle-forest.webp` | A nuvem se forma sobre o mar, o vento a leva à floresta e só então chove. | Segura e dissolve |
| `biomagnification-tissue.webp` | As gotículas de poluente incham uma a uma na gordura: entra mais do que sai. | Segura e dissolve |
| `succession-pioneer.webp` | A rocha começa nua; os liquens crostosos colonizam, depois os foliosos, e por último o musgo. | Segura e dissolve |
| `succession-climax.webp` | O tronco caído se desfaz rente ao chão e deixa húmus no lugar. | Segura e dissolve |
| `water-cycle-urban.webp` | A pluma de esgoto sai do cano e se espalha pelo rio limpo. | Segura e dissolve |
| `meiosis.webp` | Os homólogos pareados se soltam no quiasma e vão inteiros a polos opostos, cada um levando o segmento trocado no crossing-over. | Segura e dissolve |
| `rna-transcription.webp` | A fita de RNAm cresce a partir da saída da RNA polimerase. | Segura e dissolve |
| `nitrogen-nodule.webp` | Na rizosfera, os bastões de *Nitrosomonas* se ativam primeiro e só depois os de *Nitrobacter*, que dependem do nitrito. | Segura e dissolve |
| `protozoa-malaria.webp` | Lise: os merozoítos soltos saem, um depois do outro, pela boca da hemácia rompida e se espalham. | Segura e dissolve |
| `protozoa-chagas.webp` | Os dois tripomastigotas livres nadam com o flagelo à frente, ondulando a membrana. | Segura e dissolve |
| `virus-retrovirus.webp` | Na transcrição reversa, cada enzima percorre a própria fita de RNA, uma descendo e outra subindo. | Segura e dissolve |

"Segura e dissolve" é para o que não volta atrás na biologia: desfazer a anáfase
ensinaria o processo ao contrário. O vaivém fica para o que é de fato ida e
volta, ou onde as peças já se tocam no desenho e a dissolução sobreporia duas
cópias. Os brilhos e anéis de destaque acompanham a peça que destacam. Em
movimento reduzido, cada etapa mostra o estado que o texto descreve.

Os recortes saem de `scripts/recortar-pecas-atlas.py`; o método está em
`public/visual-assets/RELEVO.md`. Na meiose, parada, a cena fica no
pareamento, onde existe o quiasma que é a âncora da etapa. Os homólogos se
entrelaçam ali, então o corte segue o contorno de cada um, e não uma linha
central: a ponta trocada no crossing-over vai com o braço que a carrega
(`drop`), e o trecho do braço paterno que o materno cobria é completado com o
próprio tubo (`bridge`), só na peça. A cauda do RNAm
estava sobre o vazio, então sai sem remendo (`"inpaint": false`); os bastões
do nódulo só crescem no lugar (`keep`), porque o solo pontilhado remendado
deixava fantasmas dos bastões. Ficou parado, por ora, o tripomastigota
sobreposto à hemácia em Chagas, que exigiria pintar o que está atrás dele. Os
cortes transversais de platelminto e nematódeo também ficaram parados: nada se
separa neles, e mover um pedaço seria enfeite, não conteúdo.

Três recursos do recorte saíram do lote 6. As gotículas só incham a partir do
próprio lugar (`keep`), então cobrem sempre a cópia parada e a gordura não
precisa de remendo: o remendo pela vizinhança deixava manchas lisas onde elas
estavam. No lugar do tronco e da pluma o fundo é uma cor escolhida (`fill`),
húmus e água limpa, porque o preenchimento pela vizinhança sobre folhagem e
sobre o redemoinho saía como chuvisco. Liquens, musgo e gotículas são recortados
pela cor (`hue`) e separados mancha a mancha (`split`).

No vírus, `fill` vale por peça: cada transcriptase reversa estava sobre um
marrom diferente do capsídeo, e uma cor única deixava uma das duas como mancha.
As enzimas andam com `solid` no movimento: o relevo delas tapa o das fitas de
RNA em vez de se somar a ele, porque somado a esfera herdava as cristas das
fitas e a malha a riscava. As setas que corriam pelas fitas saíram da cena,
porque passavam por cima da esfera em movimento.
Para recortar uma prancha nova: entrada em `scripts/pecas-atlas.json`, o
script, e os movimentos na função que pinta a cena.

![Quatro momentos de cada uma das oito pranchas](pecas-moveis-quadros.jpg)

## Lote 8 — Ecologia

| Capítulo | Prancha em relevo | Movimento  Capturas |
| --- | --- | ---  --- |
| Introdução à Ecologia | `ecology-levels-web.webp` | Os gafanhotos se agrupam para mostrar uma população. Na etapa trófica, um gafanhoto aproxima-se da gramínea, a rã aproxima-se do gafanhoto e a serapilheira ganha destaque. | [834 px](lote8-introducao-noite-834.jpg) · [390 px](lote8-introducao-noite-390.jpg) |
| Dinâmica de populações | `ecology-population-k.webp` | A população de lebres ganha destaque durante o crescimento. Na etapa de predação, a raposa aproxima-se e o grupo se afasta. | [834 px](lote8-dinamica-populacoes-noite-834.jpg) · [390 px](lote8-dinamica-populacoes-noite-390.jpg) |
| Espécies invasoras e controle biológico | `ecology-invasive-control.webp` | A mancha de cactos cresce. Na etapa seguinte, o detalhe das cochonilhas aproxima-se da mancha, que recua enquanto o campo ganha destaque. | [834 px](lote8-invasoras-controle-biologico-noite-834.jpg) · [390 px](lote8-invasoras-controle-biologico-noite-390.jpg) |
| Poluição do ar | `ecology-air-pollution.webp` | A camada de poluentes adensa-se no vale. Na deposição ácida, a pluma se dispersa e as gotas descem até a vegetação. | [834 px](lote8-poluicao-ar-noite-834.jpg) · [390 px](lote8-poluicao-ar-noite-390.jpg) |
| Aquecimento global, POPs e biorremediação | `ecology-climate-bioremediation.webp` | As trajetórias acompanham a radiação infravermelha. Na etapa do solo, os micro-organismos ampliados aproximam-se da mancha de óleo. | [834 px](lote8-aquecimento-global-pops-biorremediacao-noite-834.jpg) · [390 px](lote8-aquecimento-global-pops-biorremediacao-noite-390.jpg) |

## Lote 9

| Capítulo | Prancha | Movimento | Capturas |
| --- | --- | --- | --- |
| Segunda Lei de Mendel e interação gênica | `genetics-epistasis.webp` | As pelagens se afastam para comparar as classes, e a faixa de pigmentação ganha destaque na poligenia. | [834 px](lote9-epistasia-noite-834.jpg) · [390 px](lote9-epistasia-noite-390.jpg) |
| Evolução biológica: construção histórica | `evolution-darwin-selection.webp` | Mariposas claras e escuras pousam em cascas diferentes para comparar camuflagem. | [834 px](lote9-selecao-natural-noite-834.jpg) · [390 px](lote9-selecao-natural-noite-390.jpg) |
| Mecanismos da evolução biológica | `evolution-speciation-drift.webp` | Grupos de peixes são destacados como amostras e se afastam em direção a áreas separadas. | [834 px](lote9-deriva-especiacao-noite-834.jpg) · [390 px](lote9-deriva-especiacao-noite-390.jpg) |

## Lote 10

As pranchas trazem cada bioma ou animal isolado sobre fundo transparente. As
peças são os próprios organismos e não deixam buraco no fundo. Os mapas de
profundidade saíram de `scripts/gerar-relevo-atlas.py`.

| Capítulo | Prancha | Movimento | Capturas |
| --- | --- | --- | --- |
| Biomas brasileiros | `ecology-brazilian-biomes.webp` | Na etapa da água, Amazônia, Mata Atlântica e Caatinga sobem e os outros biomas recuam. Na etapa seguinte, sobem Cerrado, Pantanal e Pampa. | [834 px](lote10-biomas-noite-834.jpg) · [390 px](lote10-biomas-noite-390.jpg) |
| Classificação biológica e sistemática filogenética | `evolution-cladogram-nodes.webp` | O lagarto e a ave se juntam no clado dos amniotas, com a salamandra de fora. Depois a salamandra se junta aos dois em Tetrapoda. | [834 px](lote10-sistematica-noite-834.jpg) · [390 px](lote10-sistematica-noite-390.jpg) |
| Poríferos e cnidários | `zoology-porifera-cnidaria.webp` | A água entra pelos óstios da esponja e sai pelo ósculo. Na etapa dos cnidários, a medusa vira de cabeça para baixo ao lado do pólipo. | [834 px](lote10-poriferos-cnidarios-noite-834.jpg) · [390 px](lote10-poriferos-cnidarios-noite-390.jpg) |
| Moluscos | `zoology-mollusca-cutaway.webp` | O caramujo desliza sobre o pé e o mexilhão se aproxima. Na etapa dos cefalópodes, a lula avança com o manto à frente enquanto o jato sai pelo sifão. | [834 px](lote10-moluscos-noite-834.jpg) · [390 px](lote10-moluscos-noite-390.jpg) |
| Anelídeos | `zoology-annelida-cutaway.webp` | Os seis metâmeros do corte longitudinal se separam nos septos e voltam a se juntar. Na etapa do celoma, a minhoca avança e o corte transversal se aproxima. | [834 px](lote10-anelideos-noite-834.jpg) · [390 px](lote10-anelideos-noite-390.jpg) |
| Artrópodes: insetos, crustáceos e miriápodes | `zoology-arthropods-insect.webp` | Gafanhoto, lagostim e lacraia se destacam um de cada vez. Na metamorfose, a lagarta entra na pupa e a borboleta abre por último. | [834 px](lote10-artropodes-noite-834.jpg) · [390 px](lote10-artropodes-noite-390.jpg) |

## Lote 11

| Capítulo | Prancha | Movimento | Capturas |
| --- | --- | --- | --- |
| Artrópodes: aracnídeos | `zoology-arachnid-cutaway.webp` | A aranha se destaca e os detalhes recuam. Na etapa da filotraqueia, o ar entra pela abertura e passa entre as lâminas. | [834 px](lote11-aracnideos-noite-834.jpg) · [390 px](lote11-aracnideos-noite-390.jpg) |
| Equinodermos | `zoology-echinoderm-cutaway.webp` | A água corre do centro pelos cinco canais radiais e desce pelos pés ambulacrários. Na etapa da simetria, a estrela gira um quinto de volta e volta a coincidir consigo, ao lado da larva bilateral. | [834 px](lote11-equinodermos-noite-834.jpg) · [390 px](lote11-equinodermos-noite-390.jpg) |
| Introdução aos cordados e os peixes | `zoology-chordates-fish.webp` | A água entra pela boca do anfioxo e sai pelas fendas da faringe. Na etapa dos peixes, a água atravessa os filamentos e o sangue venoso passa pelo coração de duas cavidades. | [834 px](lote11-cordados-peixes-noite-834.jpg) · [390 px](lote11-cordados-peixes-noite-390.jpg) |
| Cordados tetrápodes | `zoology-amniote-egg-heart.webp` | O vitelo alimenta o embrião e a alantoide troca gases. Na etapa do coração, as correntes venosa e arterial chegam ao mesmo ventrículo no coração de três cavidades e seguem separadas no de quatro. | [834 px](lote11-tetrapodes-noite-834.jpg) · [390 px](lote11-tetrapodes-noite-390.jpg) |

O pé ambulacrário não é peça móvel: recortado acima da rocha, ao girar ele
abria uma fresta clara na linha do corte. A água descendo pelo pé mostra o
mesmo mecanismo. Na aranha, o abdome não foi separado do cefalotórax porque o
último par de patas encosta nele e sairia cortado.

## Lote 12

| Capítulo | Prancha | Movimento | Capturas |
| --- | --- | --- | --- |
| Procariotos | `micro-prokaryote-cutaway.webp` | A bactéria em corte se destaca: parede, membrana, nucleoide e ribossomos. Na etapa da bipartição, as duas células-filhas, ainda encostadas, se afastam. | [834 px](lote12-procariotos-noite-834.jpg) · [390 px](lote12-procariotos-noite-390.jpg) |
| Fungos | `micro-fungi-mycelium.webp` | Os esporos saem das lamelas e se espalham. Na etapa da micorriza, o alimento digerido corre pelas hifas, a água e o fósforo entram na raiz e o açúcar sai para o fungo. | [834 px](lote12-fungos-noite-834.jpg) · [390 px](lote12-fungos-noite-390.jpg) |
| Algas | `micro-algae-diversity.webp` | Diatomáceas e dinoflagelados flutuam, cada um no seu ritmo. Na etapa do talo, a alga parda balança presa pelo apressório. | [834 px](lote12-algas-noite-834.jpg) · [390 px](lote12-algas-noite-390.jpg) |
| Ciclos de vida | `biology-life-cycles.webp` | Os esporos saem dos soros da fronde. Na etapa do gametófito, o anterozoide nada até a oosfera e o novo esporófito cresce sobre o protalo. | [834 px](lote12-ciclos-de-vida-noite-834.jpg) · [390 px](lote12-ciclos-de-vida-noite-390.jpg) |

Os grupos de microalgas e de esporos foram recortados com `split`: cada
diatomácea, dinoflagelado e esporo é uma peça e se move com fase própria.
Todas as pinturas do lote têm fundo transparente, então o recorte não deixa
placa a reconstruir.

## Lote 13

| Capítulo | Prancha | Movimento | Capturas |
| --- | --- | --- | --- |
| Plantas terrestres I: briófitas e pteridófitas | `botany-bryo-pterido.webp` | O musgo e a cápsula se destacam e os esporos saem pelo perístoma. Na etapa das pteridófitas, a seiva sobe pela fronde e o anterozoide nada até a oosfera no protalo. | [834 px](lote13-briofitas-pteridofitas-noite-834.jpg) · [390 px](lote13-briofitas-pteridofitas-noite-390.jpg) |
| Plantas terrestres II: gimnospermas e angiospermas | `botany-gymno-angio.webp` | As sementes caem de entre as escamas da pinha. Na etapa das angiospermas, o pólen vai das anteras ao estigma, ao lado da maçã em corte. | [834 px](lote13-gimnospermas-angiospermas-noite-834.jpg) · [390 px](lote13-gimnospermas-angiospermas-noite-390.jpg) |
| Morfofisiologia vegetal: caules e folhas | `botany-leaf-cross-section.webp` | A luz entra pelo paliçádico e o CO₂ sobe dos estômatos para o lacunoso. Na etapa dos estômatos, a água entra nas células-guarda do estômato aberto. | [834 px](lote13-caules-folhas-noite-834.jpg) · [390 px](lote13-caules-folhas-noite-390.jpg) |
| Traqueófitas: transpiração e reposição rápida de água | `botany-xylem-cohesion.webp` | O vapor sai pelos estômatos e a água sobe pelos três vasos. Na etapa da raiz, a água atravessa o córtex até o cilindro central. | [834 px](lote13-transpiracao-noite-834.jpg) · [390 px](lote13-transpiracao-noite-390.jpg) |
| Fisiologia vegetal: hormônios vegetais | `botany-plant-hormones.webp` | A luz chega por um lado e a auxina desce pelo lado sombreado da plântula curvada. Na etapa do etileno, o gás passa do fruto maduro ao verde. | [834 px](lote13-hormonios-noite-834.jpg) · [390 px](lote13-hormonios-noite-390.jpg) |

Cada órgão destas pinturas é uma mancha separada no fundo transparente, então
todas as peças foram recortadas por semente (`seed`), sem polígono. Com o lote
13, o atlas de biologia cobre os 72 capítulos previstos.

## Lote 14: citologia e bioquímica esculpidas

Referência aprovada em 27/12/2026: tecido com textura real, corte em camadas,
peça que abre e rótulo curto com ponto e linha. Estas ilustrações são esculturas 3D
escritas em `scripts/blender/`, e o relevo é a distância medida na escultura.

| Capítulo | Esculturas | O que se vê |
| --- | --- | --- |
| Núcleo celular | `nucleo`, `cromatina-aberta`, `cromatina-compacta` | Envelope duplo com poros, nucléolo e a cromatina frouxa ou compactada. |
| Citoplasma I | `celula`, `reticulo`, `ribossomos`, `golgi` | Célula em corte, cisternas do retículo, ribossomos e a rota até o Golgi. |
| Citoplasma II | `lisossomo`, `peroxissomo` | Digestão dentro da célula e o cristal do peroxissomo. |
| Membranas | `membrana` | Bicamada, canais e a mesma bomba com e sem ATP. |
| Respiração | `mitocondria`, `crista` | Membrana interna em cristas e a passagem de H⁺ pela ATP sintase. |
| Origem da vida | `coacervado`, `protocelula` | Gota sem membrana ao lado de um compartimento com bicamada. |
| Água e sais | `agua-cation`, `agua-anion`, `osso` | A água vira o oxigênio para o cátion e o hidrogênio para o ânion. |
| Carboidratos e lipídios | `glicogenio`, `celulose`, `adiposo` | A mesma glicose em ramos ou em feixes; a gota que empurra o núcleo. |
| Proteínas | `proteina-cadeia`, `proteina-dobrada`, `hemoglobina`, `colageno` | Da sequência às quatro cadeias. |
| Enzimas | `enzima-aberta`, `enzima-ajustada`, `enzima-produtos`, `enzima-desnaturada` | Encaixe induzido e a perda da forma pelo calor. |
| Fisiologia da Digestão (absorção) | `vilosidade` | Epitélio, vasos sanguíneos e vaso linfático no corte. Substitui o desenho plano. |

Capturas em 834 px no claro e 390 px no escuro: [lote 14](lote14-esculturas.jpg).

## Lote 15: divisão celular, bactérias, vermes, folha e vasos

| Capítulo | Esculturas | O que se vê |
| --- | --- | --- |
| Divisão celular | `mitose-anafase`, `meiose-pares`, `meiose-separa` | Cromátides e homólogos se separam na tela. A meiose I ganhou o pareamento, com o quiasma, antes da separação. |
| Procariotos | `bacteria`, `bacteria-divisao` | Cápsula, parede e membrana em degraus; nucleoide, plasmídeos e o septo da bipartição. |
| Platelmintos e nematódeos | `verme-chato`, `verme-cilindrico` | Corpo maciço ao lado do corpo com cavidade. |
| Caules e folhas | `folha-corte`, `estomato-aberto`, `estomato-fechado` | As camadas da folha e o mesmo estômato nos dois estados. |
| Transpiração | `xilema`, `raiz-corte` | Coluna de água dentro dos vasos e o caminho até o cilindro central. |

Na enzima, o substrato agora desce até o sítio e os produtos saem dele. As seis
pinturas anteriores e seus recortes foram removidos. [Lote 15](lote15-esculturas.jpg).

## Lote 16: mutações, sangue, tronco e floema

| Capítulo | Esculturas | O que se vê |
| --- | --- | --- |
| Mutações gênicas | `dna-troca`, `hemacia-falciforme`, `quadro-leitura` | O par de bases sai e outro entra; as fibras de hemoglobina S dentro da foice; a letra a mais empurra as trincas e troca os aminoácidos. |
| Mutações cromossômicas e gametogênese | `nao-disjuncao`, `gametas` | Um par se separa e o outro vai inteiro para um polo. Gameta feminino em corte ao lado de quatro espermatozoides. |
| Sistema ABO | `abo-antigenos`, `abo-aglutinacao` | O açúcar da ponta decide o tipo; cada anticorpo segura duas hemácias. |
| Histologia vegetal | `meristema`, `tronco-aneis` | Ponta do caule célula a célula e o câmbio entre a madeira e a casca. |
| Transporte no floema | `floema-tubo`, `anelamento` | Tubos crivados com mais açúcar perto da fonte e a casca inchada acima do anel. |

As seis pinturas anteriores e seus recortes foram removidos. [Lote 16](lote16-esculturas.jpg).

## Lote 17: ácidos nucleicos e genética

| Capítulo | Esculturas | O que se vê |
| --- | --- | --- |
| Ácidos nucleicos | `dna-replica`, `rna-transcreve` | A helicase abre a fita e as polimerases montam as novas, uma contínua e outra em fragmentos; o RNA sai da bolha com uracila. |
| Primeira lei de Mendel | `ervilha-cruza`, `ervilha-f2` | O pólen passa de uma flor à outra; três roxas e uma branca na F2. |
| Segunda lei de Mendel | `pares-livres`, `ervilha-vagens` | As duas orientações dos pares na meiose I e as quatro classes 9:3:3:1. |
| Ligação gênica | `genes-ligados`, `genes-permutados` | Alelos vizinhos no mesmo cromossomo e as pontas trocadas. |
| Herança sexual | `par-xy`, `heranca-x` | O tamanho do Y ao lado do X e o alelo passando da mãe aos filhos. |
| Interação gênica | `pelo-pigmento`, `pele-melanina` | O grão de pigmento dentro do pelo e a gradação da melanina na epiderme. |

## Lote 18: vírus, protozoários e embriologia

| Capítulo | Esculturas | O que se vê |
| --- | --- | --- |
| Vírus | `hiv-corte`, `transcriptase` | Envelope, matriz e capsídeo abertos; o RNA virando DNA dentro da enzima. |
| Protozooses | `malaria-hemacias`, `chagas-coracao` | A hemácia do anel até romper e o ninho de amastigotas na fibra cardíaca. |
| Embriologia animal | `blastula-corte`, `gastrula-corte`, `neurula-corte` | A cavidade, os três folhetos e o tubo neural, com a mesma cor por folheto. |

Os lotes 17 e 18 removeram as pinturas e os recortes que substituem. Capturas:
[claro, 834 px](lote17-esculturas.jpg) e [escuro, 390 px](lote17-noite.jpg).

### Ordem e recorte das peças

Cada peça é renderizada sozinha, e a tela as desenhava em ordem alfabética: o
mesoderma da gástrula cobria o endoderma, que está na frente dele, e a ervilha
cobria a borda da vagem. `publicar.py` agora compara com a cena inteira e grava
no manifesto a ordem que a reproduz. O que o fundo cobre sai da peça pela
distância à câmera, e não pela cor, porque a sombra morderia a própria peça.

### Rótulos em todas as ilustrações

`atlasLabels.ts` dá a cada ilustração do atlas os nomes das estruturas, com ponto, linha e
texto de até 24 caracteres. Uma etapa pode trazer os próprios (`marks`), que
têm precedência. O ponto acompanha a peça móvel (`followPieces`), e a
etiqueta desvia do número da cena e das outras (`separateMarks`). No
coração, os nomes saem do modelo 3D e seguem o giro.

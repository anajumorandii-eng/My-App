# Esculturas de Biologia

Os 72 capítulos de Biologia abrem uma cena própria em relevo, no palco
`AnatomyImmersion`: ilustração em corte com fundo transparente, nomes das
estruturas com ponto e linha, peças que se movem e uma pergunta por etapa. A
direção veio de uma gravação de anatomia aprovada pela Ana Júlia em 27/12/2026:
textura de tecido real, camadas em corte, peças que abrem e ampliações. Beleza
é critério de aprovação: peça que só cumpre o didático volta para a bancada.

As esculturas são feitas no Blender por `scripts/blender/*.py` e publicadas em
`public/visual-assets/cell-atlas/` por `publicar.py`, com a distância à câmera
como relevo. A primeira geração, pintada (`biology-atlas`, lotes 1 a 13), foi
substituída por inteiro e removida; o histórico está no Git.

"Segura e dissolve" é para o que não volta atrás na biologia: desfazer a anáfase
ensinaria o processo ao contrário. O vaivém fica para o que é de fato ida e
volta. Em movimento reduzido, cada etapa mostra o estado que o texto descreve.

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

## Lote 19: invertebrados

| Capítulo | Esculturas | O que se vê |
| --- | --- | --- |
| Poríferos e cnidários | `esponja-corte`, `polipo-medusa` | Os coanócitos por dentro da parede; a mesma cavidade no pólipo e na medusa. |
| Moluscos | `caracol-partes`, `mexilhao-aberto`, `lula-corte` | Pé, massa visceral e manto em três formas de vida. |
| Anelídeos | `minhoca-metameros`, `minhoca-corte` | Os segmentos afastados e o celoma em volta do intestino. |
| Artrópodes | `gafanhoto`, `lagostim-lacraia`, `metamorfose` | A divisão do corpo em cada grupo e a troca de forma na pupa. |
| Aracnídeos | `aranha`, `pulmao-foliaceo` | Quelíceras e o ar entre as lâminas. |
| Equinodermos | `estrela-canais`, `pe-ambulacrario`, `larva-estrela` | Do canal circular à ventosa, e a larva bilateral. |

## Lote 20: vertebrados, fungos, algas e plantas

| Capítulo | Esculturas | O que se vê |
| --- | --- | --- |
| Cordados e peixes | `anfioxo`, `peixe-corte` | Notocorda, tubo nervoso e faringe; coração e brânquias do peixe. |
| Tetrápodes | `ovo-amniotico`, `coracoes` | Os anexos do ovo e os corações de duas, três e quatro cavidades. |
| Fungos | `cogumelo-corte`, `basidio`, `micorriza` | Do micélio aos esporos e as hifas dentro da raiz. |
| Algas | `fitoplancton`, `alga-parda` | A caixinha de sílica que abre e o talo com flutuadores. |
| Ciclos de vida | `soro-corte`, `protalo` | O esporângio e o gametófito com a planta nova. |
| Briófitas e pteridófitas | `musgo`, `samambaia` | Sem vasos e com vasos. |
| Gimnospermas e angiospermas | `pinha-corte`, `flor-corte`, `fruto-corte` | A semente nua, o tubo polínico até o óvulo e o fruto. |
| Hormônios vegetais | `fototropismo`, `etileno-frutos` | A plântula que curva e o gás que passa de um fruto ao outro. |

## Lote 21: fotossíntese, ecologia e evolução

O solo aparece sempre cortado, porque é nele que está metade da explicação.
Quando o capítulo compara dois estados, as duas maquetes têm a mesma forma.

| Capítulo | Esculturas |
| --- | --- |
| Fotossíntese e quimiossíntese | `cloroplasto-corte`, `tilacoide-membrana` |
| Ciclo do nitrogênio | `leguminosa-nodulos`, `nodulo-corte`, `solo-bacterias` |
| Ciclo do carbono | `floresta-carbono`, `costa-fossil` |
| Eutrofização | `lago-limpo`, `lago-eutrofizado` |
| Biomagnificação | `adiposo`, `cadeia-toxica` |
| Sucessão ecológica | `rocha-liquens`, `floresta-climax` |
| Ciclo hidrológico | `bacia-mata`, `bacia-asfalto` |
| Introdução à Ecologia | `campo-niveis` |
| Dinâmica de populações | `lebres-campo`, `raposa-lebres` |
| Invasoras e controle biológico | `cactos-invasores`, `cochonilhas-cacto` |
| Poluição do ar | `vale-inversao`, `chuva-acida` |
| Aquecimento global e biorremediação | `terra-estufa`, `solo-petroleo` |
| Construção histórica da evolução | `mariposas-claro`, `mariposas-escuro` |
| Mecanismos da evolução | `gargalo-besouros`, `lagos-separados` |
| Biomas brasileiros | `biomas-umidos`, `biomas-secos`, `biomas-abertos` |
| Sistemática filogenética | `cladograma-tetrapodes` |

Capturas dos lotes 19 a 21: [claro, 834 px](lote19-21-esculturas.jpg) e
[escuro, 390 px](lote19-21-noite.jpg).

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

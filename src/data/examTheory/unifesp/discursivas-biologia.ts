// Biologia nas discursivas da Unifesp (questões 01 a 05 do 2º dia), por
// tema recorrente nos cadernos de 2021 a 2026. A Unifesp abre quase toda
// questão com notícia ou artigo e pede, em cada item, duas coisas curtas:
// um conceito nomeado e uma explicação de mecanismo. Os exemplos e treinos
// são autorais; as questões citadas em "questions" estão em provas.ts.

import type { DiscursiveTheme } from '../types';

const md = String.raw;

export const unifespBiologia: DiscursiveTheme[] = [
  {
    id: 'unifesp-bio-genetica',
    subject: 'Biologia',
    title: 'Genética: heredogramas, 2ª lei, probabilidade e meiose',
    years: [2021, 2022, 2023, 2024, 2025],
    howItFalls: md`É o tema mais estável da Biologia da Unifesp: caiu em **todos os anos de 2021 a 2025**. O formato se repete — dois genes em cromossomos diferentes (albinismo e polidactilia; cor e forma do pelo; formato e cor do fruto), um heredograma ou um sistema sanguíneo, e no item b uma **probabilidade** que mistura fenótipo e sexo ("fêmea com pelos marrons e lisos"). Em 2025 a banca pediu para **desenhar os cromossomos** no núcleo em G1. Meiose e cromossomos sexuais entram pela reprodução assistida (2022) e pelo DNA de Leonardo da Vinci (2023).`,
    explanation: md`### 1ª lei: um gene, dois alelos
Cada indivíduo tem dois alelos de cada gene autossômico, um de cada genitor. Na meiose eles **se separam** (anáfase I), e cada gameta leva um só. Cruzamento $Aa \times Aa$: genótipos $1\,AA : 2\,Aa : 1\,aa$; fenótipos $3:1$ se há dominância completa.

**Dominância incompleta** muda só a leitura: o heterozigoto tem fenótipo intermediário (liso × crespo → ondulado), e a proporção fenotípica vira $1:2:1$. A Unifesp de 2025 usou letras diferentes para os dois alelos (L e B) justamente para não sugerir dominância.

### 2ª lei: dois genes em cromossomos diferentes
Se os genes estão em **cromossomos não homólogos**, segregam de forma independente: o diíbrido $AaBb$ forma $2^2 = 4$ gametas ($AB, Ab, aB, ab$), cada um com $1/4$. Regra geral: número de gametas $= 2^n$, com $n$ = número de genes em heterozigose. $AaBB$ forma só **2** gametas.

Para probabilidade com dois genes, **calcule cada gene separado e multiplique**: em $AaLB \times AaLB$ (marrom $A\_$, liso $LL$), $P(\text{marrom e liso}) = P(A\_) \cdot P(LL) = \tfrac{3}{4}\cdot\tfrac{1}{4}$. Se o enunciado também pede o sexo, multiplique por $1/2$.

### Genes ligados
Se os dois dominantes estão no **mesmo cromossomo** ($AB/ab$), sem crossing-over o indivíduo forma só $AB$ e $ab$, e as proporções da 2ª lei desaparecem. É o item "e se estivessem no mesmo cromossomo?" de 2022.

### Heredograma
Pai e mãe iguais com filho diferente: o caráter do filho é **recessivo** e os pais são heterozigotos. Pais afetados com filho normal: o caráter é **dominante**. Indivíduo normal filho de pais heterozigotos tem $2/3$ de chance de ser portador — o erro clássico é usar $1/2$.

### Grupos sanguíneos
ABO: alelos $I^A$, $I^B$ (codominantes) e $i$ (recessivo). Rh: $R\_$ positivo, $rr$ negativo. A **eritroblastose fetal** exige mãe Rh⁻ já sensibilizada e feto Rh⁺.

### Meiose e cromossomos
Célula somática humana: $2n = 46$ (44 autossomos + XX ou XY). Na **meiose I** os homólogos se separam — é aí que os gametas com X se diferenciam dos gametas com Y. O cromossomo **Y** passa só de pai para filho homem, e o **DNA mitocondrial** passa só da mãe para todos os filhos: por isso cada um rastreia uma linhagem.`,
    formulas: [
      { tex: md`n_{\text{gametas}} = 2^{n}`, meaning: md`$n$ é o número de genes em heterozigose, com segregação independente.` },
      { tex: md`P(A \text{ e } B) = P(A)\cdot P(B)`, meaning: md`Eventos independentes: um gene e outro, ou um gene e o sexo.` },
    ],
    applications: [
      md`**Heredogramas de doenças**: AME (2026) e anemia falciforme (2024) são autossômicas recessivas (só o homozigoto $aa$ é afetado); a hipercolesterolemia familiar (2025) é autossômica **dominante**: o heterozigoto já tem metade dos receptores de LDL e é afetado, e o homozigoto tem a forma grave.`,
      md`**Biotecnologia**: identificar parentesco por Y ou DNA mitocondrial.`,
      md`**Matemática do 2º dia**: a probabilidade é a mesma regra do produto das questões 16 a 20.`,
      md`**Evolução**: frequência de alelo que dá vantagem (falciforme e malária).`,
    ],
    strategy: [
      md`Escreva a legenda dos alelos antes de tudo: letra, fenótipo e tipo de dominância.`,
      md`Monte os genótipos possíveis de cada pessoa do heredograma, começando pelos homozigotos recessivos (são os únicos certos à primeira vista).`,
      md`Separe os genes e multiplique as probabilidades. Só use o quadro 4 × 4 para conferir.`,
      md`Leia de novo o que se pede: "fêmea", "menino", "segundo filho", "já sabendo que é normal" mudam o cálculo.`,
    ],
    examples: [
      {
        title: 'Dominância incompleta com sexo',
        prompt: md`Em coelhos, $C$ (pelo cinza) domina $c$ (branco); o tamanho da orelha tem dominância incompleta: $GG$ longa, $GP$ média, $PP$ curta. Cruzam-se dois $CcGP$. Qual a probabilidade de nascer um macho branco de orelha média?`,
        steps: [
          md`Cor: $Cc \times Cc$ dá $P(cc) = 1/4$.`,
          md`Orelha: $GP \times GP$ dá $P(GP) = 1/2$.`,
          md`Sexo: $P(\text{macho}) = 1/2$.`,
          md`Produto: $\tfrac{1}{4}\cdot\tfrac{1}{2}\cdot\tfrac{1}{2} = \tfrac{1}{16}$.`,
        ],
      },
      {
        title: 'Portador com informação prévia',
        prompt: md`Um casal normal tem uma filha com fibrose cística (autossômica recessiva). Qual a chance de o filho normal deles ser portador?`,
        steps: [
          md`Filha afetada $aa$ ⇒ pais $Aa \times Aa$.`,
          md`Filhos normais: $AA$ (1 parte) ou $Aa$ (2 partes).`,
          md`Sabendo que é normal, o espaço é de 3 partes: $P(Aa) = 2/3$.`,
        ],
      },
    ],
    discursive: {
      prompt: md`Em uma planta, $R$ (flor vermelha) domina $r$ (branca) e $T$ (caule alto) domina $t$ (baixo), em cromossomos diferentes. a) Quantos tipos de gameta forma uma planta $RrTT$? Que lei explica o resultado do cruzamento $RrTt \times RrTt$? b) Qual a probabilidade de uma planta branca e alta nesse cruzamento? Represente, num núcleo em G1, os cromossomos de uma planta $RrTt$.`,
      modelAnswer: [
        md`a) Dois gametas ($RT$ e $rT$), porque só o gene da cor está em heterozigose ($2^1 = 2$). A 2ª lei de Mendel (segregação independente), porque os genes estão em cromossomos não homólogos.`,
        md`b) $P(rr) \cdot P(T\_) = \tfrac{1}{4}\cdot\tfrac{3}{4} = \tfrac{3}{16}$. Desenho: dois pares de homólogos, cada cromossomo com **uma** cromátide (G1 é antes da duplicação), um par com $R$ e $r$ e o outro com $T$ e $t$, em posições correspondentes.`,
      ],
      scoring: [
        md`Número de gametas com a justificativa da heterozigose.`,
        md`Lei nomeada e ligada aos cromossomos diferentes.`,
        md`Probabilidade montada pelo produto, com resultado.`,
        md`Desenho com cromossomos não duplicados e alelos em loci correspondentes dos homólogos.`,
      ],
    },
    traps: [
      { trap: md`Desenhar cromossomos duplicados (em X) para a fase G1.`, fix: md`A duplicação ocorre na fase S; em G1 cada cromossomo tem uma só cromátide.` },
      { trap: md`Usar $1/2$ para "normal ser portador" quando os pais são heterozigotos.`, fix: md`Condicionado a ser normal, o espaço tem 3 partes: $2/3$.` },
      { trap: md`Esquecer o $1/2$ do sexo quando a pergunta diz "fêmea" ou "menino".`, fix: md`Sexo é um evento independente: multiplique por $1/2$.` },
      { trap: md`Escrever proporção $3:1$ para dominância incompleta.`, fix: md`Com heterozigoto intermediário, a proporção fenotípica é $1:2:1$.` },
    ],
    patterns: [
      {
        title: 'Dois genes independentes: gametas, lei e probabilidade combinada',
        questions: ['2022 q04', '2024 q04', '2025 q05'],
        asks: md`Dois caracteres em cromossomos não homólogos. Item a: número de gametas de um genótipo dado e qual lei de Mendel explica. Item b: heredograma ou cruzamento de diíbridos com probabilidade de um fenótipo combinado, às vezes com sexo e com desenho dos cromossomos.`,
        solve: [
          md`Gametas: $2^n$ com $n$ = genes em heterozigose.`,
          md`Cite a 2ª lei e diga por quê: genes em cromossomos diferentes segregam independentemente.`,
          md`Probabilidade: um gene de cada vez e o produto, multiplicando por $1/2$ se o sexo for pedido.`,
          md`Se o item muda para genes no mesmo cromossomo, diga que só se formam os gametas parentais (sem permutação).`,
        ],
        distractors: md`Não há alternativas, mas a correção desconta resposta numérica sem justificativa e a lei citada sem o motivo (cromossomos não homólogos).`,
      },
      {
        title: 'Heredograma com sistema sanguíneo',
        questions: ['2021 q05'],
        asks: md`Tipos ABO e Rh de uma família, com pedido de genótipo de um parente e da característica que impede uma doença hemolítica no bebê.`,
        solve: [
          md`Comece por quem é $O$ ($ii$) ou $Rh^-$ ($rr$): os genótipos certos.`,
          md`Deduza os alelos que cada filho recebeu de cada genitor.`,
          md`Para eritroblastose: mãe $Rh^-$ sensibilizada e filho $Rh^+$; filho $Rh^-$ não corre risco.`,
        ],
        distractors: md`O erro corrigido é confundir aglutinogênio (antígeno na hemácia) com aglutinina (anticorpo no plasma).`,
      },
      {
        title: 'Meiose, cromossomos sexuais e linhagens',
        questions: ['2022 q03', '2023 q04'],
        asks: md`Gametogênese (gônada, fase da meiose em que X e Y se separam) e rastreamento de parentesco por cromossomo Y e DNA mitocondrial.`,
        solve: [
          md`Espermatogênese: testículos (túbulos seminíferos).`,
          md`X e Y separam-se na anáfase I, quando os homólogos vão para polos opostos.`,
          md`Linha paterna: cromossomo Y, só entre homens. Linha materna: DNA mitocondrial, herdado só da mãe.`,
          md`Genoma nuclear humano: 46 cromossomos na célula somática.`,
        ],
        distractors: md`Respostas que trocam meiose I por meiose II, ou que dizem que o pai transmite DNA mitocondrial, perdem o item.`,
      },
    ],
  },

  {
    id: 'unifesp-bio-ecologia',
    subject: 'Biologia',
    title: 'Ecologia: espécies exóticas, fluxo de energia e relações',
    years: [2021, 2023, 2024, 2026],
    howItFalls: md`Sempre a partir de notícia brasileira: incêndio no Pantanal e a arara-azul (2021), paulistinha transgênico solto em rios (2023), fluxo de energia com PPB e PPL e a volta dos guarás ao manguezal (2024), javaporco invasor (2026). Os pedidos se repetem: **nível trófico**, **tipo de relação ecológica**, **por que uma espécie é exótica**, **efeito sobre populações nativas** e **o que acontece com a energia entre níveis**.`,
    explanation: md`### Fluxo de energia
A energia entra pela fotossíntese e **sai como calor** em cada nível: a respiração celular de cada organismo libera parte da energia que ele assimilou, e essa energia não volta ao ecossistema. Por isso o fluxo é **unidirecional** e as cadeias são curtas.

- **PPB** (produtividade primária bruta): toda a matéria orgânica que os produtores fazem.
- **PPL** = PPB − respiração dos produtores. É o que **fica disponível** para os consumidores primários: o alimento que sustenta a cadeia.
- **PSL**: o mesmo raciocínio aplicado aos consumidores.

Em média cerca de 10% passa de um nível ao seguinte; o resto vira calor, fezes e matéria não consumida (que vai para os decompositores).

### Ciclo da matéria
Ao contrário da energia, a matéria **circula**: decompositores devolvem nutrientes ao solo e à água.

### Espécie exótica e invasora
**Exótica** é a que não ocorria naturalmente na região e foi trazida pelo ser humano. Vira **invasora** quando se estabelece, cresce e prejudica nativas — sem predadores e parasitas naturais, com alta taxa reprodutiva e alimentação generalista (o javaporco come ovos, raízes, filhotes e lavouras).

**Espécie** biológica: indivíduos que se cruzam e deixam descendentes **férteis**. Javali e porco doméstico são subespécies da mesma espécie (*Sus scrofa*), por isso o híbrido é fértil.

### Relações ecológicas
- **Competição**: mesmo recurso limitado; prejudica as duas (−/−). Exótica competindo com nativa é o caso mais cobrado.
- **Predação** e **herbivoria** (+/−); **parasitismo** (+/−) sem matar de imediato.
- **Mutualismo** (+/+) e **comensalismo** (+/0): o gado comia a polpa do acuri e deixava o coquinho para a arara.

### Nível trófico
Conte a partir do produtor (1º nível). Peixe que come inseto que come planta está no **3º nível** (consumidor secundário). A mesma espécie pode ocupar níveis diferentes em cadeias diferentes.

### Pigmentos na cadeia
Carotenoides são feitos por algas e plantas e **passam pela cadeia** (alga → crustáceo → guará). Ave longe dos crustáceos perde a cor.`,
    formulas: [
      { tex: md`\text{PPL} = \text{PPB} - R`, meaning: md`$R$ é a energia gasta na respiração dos próprios produtores.` },
    ],
    applications: [
      md`**Saúde**: javaporco e outras exóticas como reservatório de doenças.`,
      md`**Biotecnologia**: risco ecológico de organismos transgênicos soltos.`,
      md`**Química**: ciclos do carbono e do nitrogênio aparecem na mesma lógica de circulação da matéria.`,
      md`**Redação**: desastres ambientais (Pantanal, mangues) como repertório.`,
    ],
    strategy: [
      md`Identifique quem come quem no texto e escreva a cadeia em uma linha antes de responder.`,
      md`Nomeie a relação e diga quem ganha e quem perde.`,
      md`Para energia, cite a respiração e a perda como calor; nunca diga que a energia é "reciclada".`,
    ],
    examples: [
      {
        title: 'PPL a partir de dados',
        prompt: md`Um campo tem PPB de 20 000 kcal/m²/ano e os produtores gastam 12 000 kcal/m²/ano na respiração. Qual a PPL e o que ela representa?`,
        steps: [
          md`$\text{PPL} = 20\,000 - 12\,000 = 8\,000$ kcal/m²/ano.`,
          md`É a energia armazenada em biomassa dos produtores, a única disponível para os herbívoros.`,
        ],
      },
      {
        title: 'Exótica sem predador',
        prompt: md`O caramujo-africano se espalhou por cidades brasileiras. Explique por que sua população cresce tanto.`,
        steps: [
          md`Foi trazido pelo ser humano: é exótico.`,
          md`Aqui não tem os predadores e parasitas que o controlavam na África.`,
          md`Com alta fecundidade e alimento abundante, a resistência ambiental é baixa e a população cresce.`,
        ],
      },
    ],
    discursive: {
      prompt: md`O peixe-leão, do Indo-Pacífico, invadiu o litoral brasileiro e come pequenos peixes de recife. a) Por que ele é uma espécie exótica? Que relação ecológica tem com os peixes que come? b) Explique por que a energia disponível para o peixe-leão é menor que a disponível para suas presas.`,
      modelAnswer: [
        md`a) Não ocorria naturalmente no Brasil e foi introduzido pela ação humana (aquariofilia). Com os pequenos peixes estabelece predação (+/−).`,
        md`b) Em cada nível trófico parte da energia é gasta na respiração e liberada como calor, e parte não é assimilada; o peixe-leão está num nível acima das presas e recebe só uma fração (cerca de 10%) da energia delas.`,
      ],
      scoring: [
        md`Exótica definida pela introdução humana.`,
        md`Relação nomeada com sinal correto.`,
        md`Perda de energia explicada por respiração e calor.`,
      ],
    },
    traps: [
      { trap: md`Dizer que a energia "volta" pelos decompositores.`, fix: md`Volta a matéria; a energia é perdida como calor e o fluxo é unidirecional.` },
      { trap: md`Confundir exótica com invasora.`, fix: md`Toda invasora é exótica; a exótica só vira invasora quando se expande e causa dano.` },
      { trap: md`Contar o nível trófico a partir do herbívoro.`, fix: md`O produtor é o 1º nível.` },
    ],
    patterns: [
      {
        title: 'Espécie introduzida e efeito sobre nativas',
        questions: ['2023 q05', '2026 q01'],
        asks: md`Um animal levado pelo ser humano (peixe transgênico, javaporco) e a pergunta sobre conceito de espécie, por que é exótico, que relação estabelece e que efeito causa nas populações nativas.`,
        solve: [
          md`Espécie: cruzamento com descendência fértil. Exótica: introduzida por ação humana.`,
          md`Relação: competição pelo alimento, predação de ovos e filhotes.`,
          md`Efeito: redução das nativas, porque a exótica não tem inimigos naturais.`,
          md`Nível trófico: conte a partir do produtor da cadeia descrita.`,
        ],
        distractors: md`Perde ponto a resposta que diz "não é nativa" sem a ação humana, ou que cita relação sem dizer quem é prejudicado.`,
      },
      {
        title: 'Fluxo de energia e cadeias com pigmento',
        questions: ['2024 q01', '2024 q05'],
        asks: md`Esquema de produtividade com um nível faltando e cálculo de PPL; ou a cor dos guarás explicada pela cadeia alimentar do manguezal.`,
        solve: [
          md`Nível que falta costuma ser o dos decompositores ou o dos produtores.`,
          md`Energia perdida como calor pela respiração em cada passagem.`,
          md`$\text{PPL} = \text{PPB} - R$ e o significado: alimento disponível para os consumidores.`,
          md`Carotenoides: feitos por algas, acumulados por crustáceos e passados ao guará.`,
        ],
        distractors: md`A correção não aceita "a energia é reciclada" nem PPL descrita como "toda a energia do produtor".`,
      },
      {
        title: 'Relações entre espécies num ambiente atingido',
        questions: ['2021 q04'],
        asks: md`Incêndio que afeta uma espécie ameaçada e a relação indireta dela com o gado e com uma palmeira.`,
        solve: [
          md`Descreva a relação (gado come a polpa e dispersa o coquinho, que alimenta a arara).`,
          md`Explique o efeito do fogo em cadeia: menos palmeiras, menos alimento, menos ninhos.`,
        ],
        distractors: md`Respostas genéricas sobre "desequilíbrio" sem citar a cadeia descrita no texto perdem a pontuação.`,
      },
    ],
  },

  {
    id: 'unifesp-bio-celula',
    subject: 'Biologia',
    title: 'Célula: membrana, colesterol, organelas e citoesqueleto',
    years: [2021, 2023, 2025],
    howItFalls: md`Cai pela medicina: síndrome de Kartagener (dineína dos cílios e do flagelo, 2021), hemácia que perde núcleo e mitocôndrias (2021), fusão de células humana e de camundongo (2023), receptor de LDL e hipercolesterolemia (2025). A banca pede o **componente químico** de uma estrutura e o **porquê** funcional.`,
    explanation: md`### Membrana plasmática
**Bicamada de fosfolipídios** com proteínas inseridas (modelo do **mosaico fluido**). O fosfolipídio é **anfipático**: cabeça polar voltada para a água, caudas apolares para dentro. A camada apolar barra íons e moléculas polares, o que ajuda a reter a água e os solutos no lado certo.

A fusão de duas células com proteínas marcadas de cores diferentes mostra as cores se **misturando** em minutos: as proteínas se deslocam lateralmente, prova da fluidez.

### Colesterol
Esteroide presente na membrana dos **animais**. Encaixa-se entre os fosfolipídios e **regula a fluidez**: impede que a membrana fique rígida no frio e fluida demais no calor. Também é precursor de hormônios esteroides (testosterona, estrógeno, cortisol) e da vitamina D.

**LDL** não é colesterol: é uma **lipoproteína**, partícula de proteína com fosfolipídios que **transporta** colesterol no sangue. Entra na célula por **endocitose mediada por receptor** — o receptor é uma proteína da membrana. Sem receptor, o LDL fica no sangue, deposita-se na parede das artérias (aterosclerose) e pode obstruir as coronárias: **infarto**.

### Organelas que caem
- **Ribossomo**: síntese de proteína (a hemoglobina do eritroblasto).
- **Mitocôndria**: respiração aeróbica. A hemácia madura **não tem**: faz só fermentação lática, e por isso não consome o oxigênio que transporta.
- **Lisossomo**: digestão intracelular.

### Citoesqueleto
Microtúbulos formam cílios e flagelos (padrão 9 + 2). A **dineína** é a proteína motora que faz os microtúbulos deslizarem. Sem ela, os **cílios das vias respiratórias** não varrem o muco (infecções) e o **flagelo do espermatozoide** não bate (infertilidade). Na mulher, os cílios da **tuba uterina** não levam o embrião ao útero: risco de gravidez **ectópica**.

### Hemácia
Produzida na **medula óssea vermelha** do adulto (ossos chatos), a partir do eritroblasto, que sintetiza hemoglobina e depois perde núcleo e organelas para caber mais hemoglobina.`,
    applications: [
      md`**Fisiologia**: colesterol e hormônios esteroides; vitamina D e cálcio (2026).`,
      md`**Química**: polaridade e anfipatia explicam a bicamada e a solubilidade.`,
      md`**Saúde**: aterosclerose, infarto e estatinas.`,
    ],
    strategy: [
      md`Para "que substância compõe", responda a classe bioquímica (proteína, fosfolipídio, esteroide).`,
      md`Para o "por quê", ligue a estrutura à função perdida e à consequência no corpo.`,
    ],
    examples: [
      {
        title: 'Membrana e temperatura',
        prompt: md`Por que o colesterol é importante para uma célula animal que passa por variações de temperatura?`,
        steps: [md`No frio, os fosfolipídios se compactam e a membrana enrijece; no calor, fica fluida demais.`, md`O colesterol entre eles amortece os dois extremos e mantém a fluidez estável.`],
      },
      {
        title: 'Cílio parado',
        prompt: md`Um fumante tem os cílios da traqueia paralisados. Por que tem mais bronquite?`,
        steps: [md`Os cílios empurram o muco com partículas e microrganismos para a faringe.`, md`Parados, o muco acumula, e os microrganismos se instalam.`],
      },
    ],
    discursive: {
      prompt: md`Algumas pessoas nascem sem a proteína receptora de LDL na membrana das células do fígado. a) Qual o modelo de membrana que explica a presença dessa proteína entre os fosfolipídios? Por que o LDL não é uma molécula de colesterol? b) Por que essas pessoas têm colesterol alto no sangue e maior risco de infarto?`,
      modelAnswer: [
        md`a) Mosaico fluido: bicamada de fosfolipídios com proteínas inseridas que se movem lateralmente. O LDL é uma lipoproteína, partícula que transporta colesterol no plasma, formada por proteínas e lipídios.`,
        md`b) Sem receptor, o LDL não entra na célula por endocitose e permanece no sangue. Ele se deposita nas artérias formando placas (aterosclerose), que estreitam ou obstruem as coronárias e podem causar infarto.`,
      ],
      scoring: [
        md`Mosaico fluido nomeado.`,
        md`LDL como lipoproteína transportadora.`,
        md`Endocitose mediada por receptor.`,
        md`Placa de ateroma ligada às coronárias.`,
      ],
    },
    traps: [
      { trap: md`Dizer que o LDL "é o colesterol ruim" e parar aí.`, fix: md`É uma lipoproteína que transporta colesterol; essa é a distinção que a banca pede.` },
      { trap: md`Atribuir à hemácia respiração aeróbica.`, fix: md`Sem mitocôndrias, ela só fermenta.` },
      { trap: md`Citar parede celular ou cloroplasto em célula animal.`, fix: md`Animal tem colesterol na membrana e não tem parede.` },
    ],
    patterns: [
      {
        title: 'Composição da membrana e transporte',
        questions: ['2023 q01', '2025 q02'],
        asks: md`Composição química da bicamada e da proteína receptora, a propriedade que retém água ou deixa as proteínas se moverem, e a doença causada pela falta de um receptor.`,
        solve: [
          md`Bicamada de fosfolipídios (anfipáticos); proteínas inseridas e móveis.`,
          md`Receptor = proteína; LDL = lipoproteína.`,
          md`Colesterol: fluidez da membrana animal.`,
          md`Consequência: LDL no sangue → placa → infarto.`,
        ],
        distractors: md`Resposta que diz "lipídios e proteínas" sem nomear fosfolipídio, ou que chama LDL de colesterol, perde parte do item.`,
      },
      {
        title: 'Organela ou proteína que falta',
        questions: ['2021 q02', '2021 q03'],
        asks: md`Uma doença ou célula sem uma estrutura (dineína, mitocôndria) e o efeito disso no corpo.`,
        solve: [
          md`Nomeie a estrutura afetada (cílio, flagelo, ribossomo, mitocôndria).`,
          md`Ligue à função: batimento ciliar, síntese de hemoglobina, respiração.`,
          md`Diga a consequência específica (gravidez ectópica, infertilidade, metabolismo anaeróbio).`,
        ],
        distractors: md`A banca desconta quem cita só "a célula não funciona" sem nomear a estrutura.`,
      },
    ],
  },

  {
    id: 'unifesp-bio-fisiologia',
    subject: 'Biologia',
    title: 'Fisiologia humana: digestão, hormônios e músculo',
    years: [2022, 2023, 2025, 2026],
    howItFalls: md`Enzimas digestivas no desmame de suínos (2022), gel anticoncepcional masculino com progestina e testosterona (2023), camadas do intestino delgado e doença celíaca (2025), vitamina D, cálcio e contração muscular (2026). São questões de **leitura de figura ou gráfico + mecanismo**.`,
    explanation: md`### Digestão
- **Boca**: amilase salivar (amido).
- **Estômago**: pepsina (proteínas) em pH ácido.
- **Intestino delgado**: suco pancreático (amilase, lipase, tripsina), bile (emulsiona gorduras) e enzimas da mucosa (lactase, sacarase, peptidases). É o órgão em que **todas as classes de nutrientes são digeridas juntas** (carboidratos, proteínas e lipídios) e onde ocorre quase toda a absorção.
- A lactase cai após o desmame em muitos mamíferos, enquanto enzimas para amido e proteína vegetal sobem com a ração.

### Parede do intestino
Mucosa com **vilosidades**, e cada célula com **microvilosidades** (borda em escova): aumentam a superfície de absorção. Por fora, músculo liso **circular** (ao contrair, **estreita o lúmen**) e **longitudinal** (encurta o tubo); juntos fazem o **peristaltismo**.

**Doença celíaca**: reação autoimune ao **glúten** (proteína do trigo, cevada e centeio). A inflamação **achata as vilosidades**, a superfície de absorção diminui e os nutrientes passam sem ser absorvidos: perda de peso, diarreia e anemia (menos ferro e B12 absorvidos).

### Hormônios
Testosterona e progesterona são **esteroides**, derivados do **colesterol**. Lipossolúveis, atravessam a pele (gel) e são levados pelo **sistema circulatório** ao órgão-alvo. O anticoncepcional masculino usa **retroalimentação negativa**: hormônio sexual alto no sangue inibe a hipófise (FSH e LH), e sem eles os testículos param a espermatogênese.

### Vitamina D e músculo
A pele produz o precursor da vitamina D com **radiação UV**; fígado e rim a ativam. Ela aumenta a absorção intestinal de **cálcio**. O cálcio é o íon que, liberado no músculo, permite a ligação **actina–miosina** e a contração. Com a idade a pele afina e se expõe menos ao sol: menos vitamina D, menos cálcio disponível, músculo mais fraco e marcha mais lenta.`,
    applications: [
      md`**Química**: lipídios e ésteres (trilinoleína, 2025) e o que a lipase faz com eles.`,
      md`**Célula**: colesterol como precursor de esteroides.`,
      md`**Saúde**: osteoporose, sarcopenia e anemia como consequência de absorção falha.`,
    ],
    strategy: [
      md`Em gráfico de enzimas, nomeie a curva pelo substrato (lactase cai, amilase sobe) e cite o valor do eixo.`,
      md`Em doença, siga a cadeia: causa → estrutura lesada → função perdida → sintoma.`,
    ],
    examples: [
      {
        title: 'Retroalimentação',
        prompt: md`Por que um atleta que usa anabolizante (testosterona sintética) pode ficar com testículos menores?`,
        steps: [md`Testosterona alta no sangue inibe a hipófise.`, md`Sem LH e FSH, os testículos deixam de ser estimulados e atrofiam.`],
      },
      {
        title: 'Superfície de absorção',
        prompt: md`Por que uma lesão que achata as vilosidades causa desnutrição mesmo com dieta adequada?`,
        steps: [md`A absorção depende da área da mucosa.`, md`Sem vilosidades e microvilosidades, a área cai e o alimento digerido sai nas fezes.`],
      },
    ],
    discursive: {
      prompt: md`Uma pessoa com doença celíaca não tratada tem anemia. a) Que nutriente desencadeia a doença? Que especialização das células da mucosa intestinal aumenta a absorção? b) Explique a anemia e o emagrecimento dessa pessoa.`,
      modelAnswer: [
        md`a) O glúten, proteína do trigo, da cevada e do centeio. As microvilosidades da membrana das células da mucosa.`,
        md`b) A reação autoimune inflama a mucosa e achata as vilosidades, reduzindo a superfície de absorção. Menos nutrientes são absorvidos (emagrecimento), incluindo ferro e vitamina B12, necessários à formação das hemácias (anemia).`,
      ],
      scoring: [
        md`Glúten como proteína.`,
        md`Microvilosidades.`,
        md`Achatamento das vilosidades e menor área.`,
        md`Ligação entre má absorção, peso e anemia.`,
      ],
    },
    traps: [
      { trap: md`Dizer que o músculo circular, ao contrair, alarga o tubo.`, fix: md`Circular estreita o lúmen; longitudinal encurta.` },
      { trap: md`Chamar a doença celíaca de alergia ou intolerância à lactose.`, fix: md`É autoimune e o gatilho é o glúten.` },
      { trap: md`Dizer que a vitamina D "dá força" ao músculo diretamente.`, fix: md`Ela aumenta a absorção de cálcio, íon necessário à contração.` },
    ],
    patterns: [
      {
        title: 'Digestão e absorção',
        questions: ['2022 q02', '2025 q04'],
        asks: md`Gráfico de concentração de enzimas com a idade ou figura das camadas do intestino, e uma doença ou mudança de dieta que altera a digestão.`,
        solve: [
          md`Identifique a enzima pelo substrato e use um dado do gráfico como justificativa.`,
          md`Intestino delgado: órgão onde as enzimas digestivas do gráfico atuam juntas (e onde carboidratos, proteínas e lipídios são digeridos).`,
          md`Camadas: mucosa (microvilosidades), músculo circular e longitudinal.`,
          md`Doença celíaca: glúten, vilosidades achatadas, menor absorção.`,
        ],
        distractors: md`Justificativa sem dado do gráfico e "estômago" como órgão de todas as enzimas são os erros mais descontados.`,
      },
      {
        title: 'Hormônio, transporte e efeito no órgão',
        questions: ['2023 q03', '2026 q04'],
        asks: md`Substância aplicada na pele ou produzida nela, o sistema que a transporta, sua origem química e o efeito no órgão-alvo (testículo, músculo).`,
        solve: [
          md`Transporte pelo sistema circulatório.`,
          md`Esteroides vêm do colesterol.`,
          md`Anticoncepcional: retroalimentação negativa sobre a hipófise.`,
          md`Vitamina D → absorção de cálcio → contração (actina e miosina).`,
        ],
        distractors: md`Respostas que citam "sistema endócrino" como transportador ou cálcio sem ligar à contração perdem o item.`,
      },
    ],
  },

  {
    id: 'unifesp-bio-saude',
    subject: 'Biologia',
    title: 'Saúde: parasitas, vírus, bactérias e imunidade',
    years: [2021, 2022, 2024, 2026],
    howItFalls: md`Ameba (2021), filariose e a bactéria que vive dentro do verme (2022), dengue e covid (2024), bactéria geneticamente modificada que carrega vírus contra o câncer (2026). A banca pergunta **grupo do agente**, **forma de transmissão**, **por que um vírus é parasita obrigatório** e **por que o sistema imune destrói** o que é estranho.`,
    explanation: md`### Vírus
Acelular: material genético (DNA ou RNA) dentro de cápsula proteica. Não tem ribossomos nem metabolismo próprio, por isso só se reproduz **dentro de uma célula**, usando a maquinaria dela: é **parasita intracelular obrigatório**. Covid e dengue são vírus de RNA.

### Transmissão por vetor
A dengue é transmitida pela fêmea do *Aedes aegypti*. A doença chega a regiões novas quando o **vetor** chega e encontra **temperatura e chuva** adequadas — aquecimento global e viagens explicam a dengue nos Estados Unidos. Sem o mosquito, o doente que viaja não inicia transmissão.

### Parasitas que caem
- **Ameba** (*Entamoeba histolytica*): protozoário parasita intestinal; ingerida como **cisto** em água ou alimento contaminado. Em água do mar (meio hipertônico), a célula **perde água por osmose** e morre.
- **Filariose** (*Wuchereria bancrofti*): verme transmitido pelo mosquito *Culex*; o ser humano é o **hospedeiro definitivo**. O verme depende de uma bactéria endossimbionte (*Wolbachia*): o antibiótico que mata a bactéria enfraquece o verme.
- **Hospedeiro definitivo** abriga a forma adulta/sexuada; o **intermediário**, as larvas.

### Imunidade
O sistema imune reconhece **antígenos** estranhos. Anticorpos e células de defesa destroem vírus livres no sangue. Esconder o vírus dentro de uma bactéria que já se instala no tumor protege o vírus até ele chegar às células-alvo. **Vacina** é imunização ativa (memória); **soro** é passiva (anticorpos prontos).

### Saneamento
Doenças de veiculação hídrica (amebíase, cólera, hepatite A) caem com água tratada e esgoto; doenças de vetor caem com eliminação de criadouros.`,
    applications: [
      md`**Biotecnologia**: bactérias e vírus modificados como terapia.`,
      md`**Ecologia**: clima e distribuição de vetores.`,
      md`**Química**: osmose explicada por concentração de solutos.`,
      md`**Redação**: saúde pública como eixo de argumentação.`,
    ],
    strategy: [
      md`Nomeie o grupo (vírus, bactéria, protozoário, verme) e a característica que o define.`,
      md`Para transmissão, diga o agente, o vetor ou veículo e a condição ambiental.`,
    ],
    examples: [
      {
        title: 'Febre amarela urbana',
        prompt: md`Por que a febre amarela pode voltar às cidades se o vírus circula nas matas?`,
        steps: [md`O vírus passa ao ser humano por mosquitos silvestres.`, md`Se uma pessoa infectada chega à cidade e é picada pelo *Aedes*, o vetor urbano passa a transmitir.`],
      },
      {
        title: 'Antibiótico contra vírus',
        prompt: md`Por que antibiótico não trata gripe?`,
        steps: [md`Antibióticos atingem estruturas bacterianas (parede, ribossomo bacteriano).`, md`O vírus não as tem: é acelular e usa a célula do hospedeiro.`],
      },
    ],
    discursive: {
      prompt: md`A chikungunya, transmitida pelo *Aedes aegypti*, se espalhou por países onde não existia. a) A que grupo pertence o agente da doença? Por que ele só se reproduz dentro de células? b) Explique como a doença pode se estabelecer num país novo.`,
      modelAnswer: [
        md`a) Vírus. Não tem metabolismo nem ribossomos próprios e usa a maquinaria da célula hospedeira para produzir suas proteínas e replicar o genoma: é parasita intracelular obrigatório.`,
        md`b) É preciso que o vetor esteja presente e encontre clima favorável (calor e chuva). Uma pessoa infectada chega ao país, é picada pelo mosquito, que se infecta e passa a transmitir a outras pessoas.`,
      ],
      scoring: [
        md`Grupo correto.`,
        md`Ausência de metabolismo/ribossomos.`,
        md`Papel do vetor e do clima na transmissão.`,
      ],
    },
    traps: [
      { trap: md`Dizer que o vírus "se alimenta" da célula.`, fix: md`Ele usa a maquinaria de síntese; não tem metabolismo.` },
      { trap: md`Citar o mosquito como causador da dengue.`, fix: md`O causador é o vírus; o mosquito é o vetor.` },
      { trap: md`Inverter hospedeiro definitivo e intermediário.`, fix: md`Definitivo abriga o adulto (reprodução sexuada).` },
    ],
    patterns: [
      {
        title: 'Agente, grupo e transmissão',
        questions: ['2021 q01', '2022 q01', '2024 q02'],
        asks: md`Doença descrita em notícia: grupo do agente, hospedeiro, forma de transmissão e por que se espalhou para outra região, com um mecanismo (osmose, endossimbiose, vetor).`,
        solve: [
          md`Grupo e característica definidora.`,
          md`Ciclo: forma infectante (cisto, larva, vírus) e via (água, vetor).`,
          md`Expansão geográfica: vetor + clima + circulação de pessoas.`,
        ],
        distractors: md`Respostas que confundem vetor com agente, ou que citam "falta de higiene" sem a via de transmissão, perdem a parte do item.`,
      },
      {
        title: 'Defesa do corpo e terapia com microrganismos',
        questions: ['2026 q02'],
        asks: md`Por que o sistema imune destrói um vírus terapêutico e como escondê-lo numa bactéria resolve, com a classificação dos agentes.`,
        solve: [
          md`Antígenos do vírus livre são reconhecidos e neutralizados por anticorpos.`,
          md`Dentro da bactéria, o vírus fica fora do alcance até ser liberado no tumor.`,
          md`Bactéria: procarionte; vírus: acelular.`,
        ],
        distractors: md`A banca desconta "o vírus é eliminado pelo antibiótico" e classificação de bactéria como eucarionte.`,
      },
    ],
  },

  {
    id: 'unifesp-bio-molecular',
    subject: 'Biologia',
    title: 'Biologia molecular: mutação, síntese de proteína e splicing',
    years: [2024, 2026],
    howItFalls: md`Anemia falciforme pela troca de um aminoácido e a vantagem contra a malária (2024), atrofia muscular espinhal com splicing, éxon 7 e oligonucleotídeo antissenso (2026). Questões de **ler o esquema da sequência** e explicar a cadeia DNA → RNA → proteína.`,
    explanation: md`### Do gene à proteína
1. **Transcrição** (núcleo): o DNA serve de molde para um RNA pré-mensageiro.
2. **Splicing**: os **íntrons** são retirados e os **éxons** unidos. O mesmo gene pode gerar RNAm diferentes conforme os éxons incluídos.
3. **Tradução** (ribossomo): cada códon de 3 bases no RNAm corresponde a um aminoácido, levado pelo RNAt.

### Mutação
- **Pontual por substituição**: troca uma base. Pode trocar o aminoácido (anemia falciforme: ácido glutâmico → valina na posição 6 da hemoglobina beta) ou não trocar nada (código **degenerado**: vários códons para o mesmo aminoácido).
- A troca muda a forma da hemoglobina, que polimeriza com pouco oxigênio e deixa a hemácia em **foice**.
- **Vantagem do heterozigoto**: o portador ($HbA\,HbS$) é mais resistente à malária, porque o plasmódio se reproduz mal em suas hemácias. Onde há malária, a seleção natural mantém o alelo $S$ frequente.

### Splicing e terapia
Na AME, o gene $SMN1$ não funciona. O $SMN2$ difere em uma base, que faz o splicing **excluir o éxon 7** e gera proteína truncada. O **antissenso** é uma fita curta de nucleotídeos complementar ao pré-RNAm: ao se ligar a ele, impede a exclusão do éxon 7, e mais proteína funcional é produzida. Não muda o DNA: age no RNA.

### Complementaridade
DNA: A–T, C–G. RNA: A–U, C–G. O antissenso pareia com o pré-RNAm pela mesma regra.`,
    applications: [
      md`**Genética**: alelos recessivos de doenças.`,
      md`**Evolução**: seleção que mantém um alelo prejudicial.`,
      md`**Biotecnologia**: terapias de RNA e vacinas de RNAm.`,
    ],
    strategy: [
      md`Compare as duas sequências do esquema e aponte a posição e o aminoácido trocado.`,
      md`Diga em que etapa (transcrição, splicing, tradução) age a terapia ou a mutação.`,
    ],
    examples: [
      {
        title: 'Mutação silenciosa',
        prompt: md`Um códon $GAA$ (ácido glutâmico) muda para $GAG$ (também ácido glutâmico). Qual o efeito?`,
        steps: [md`O código genético é degenerado.`, md`A proteína não muda: mutação silenciosa.`],
      },
    ],
    discursive: {
      prompt: md`Na talassemia, uma mutação altera o splicing do RNA da globina. a) O que é removido no splicing? Onde ele ocorre? b) Por que uma alteração no splicing pode produzir proteína não funcional mesmo sem mudar o códon de nenhum aminoácido dos éxons?`,
      modelAnswer: [
        md`a) Os íntrons, sequências não codificantes. Ocorre no núcleo, no RNA pré-mensageiro, antes da tradução.`,
        md`b) Se um éxon é excluído ou um íntron é mantido, a sequência do RNAm muda: faltam aminoácidos, entram aminoácidos extras ou a leitura sai de fase, e a proteína fica truncada ou com forma diferente.`,
      ],
      scoring: [
        md`Íntrons e local.`,
        md`Ligação entre RNAm alterado e proteína diferente.`,
      ],
    },
    traps: [
      { trap: md`Dizer que o antissenso "corrige o gene".`, fix: md`Ele age no pré-RNAm (durante o splicing); o DNA continua mutado.` },
      { trap: md`Dizer que o portador da falciforme tem malária menos grave por "ter mais hemácias".`, fix: md`É o plasmódio que se desenvolve mal em hemácias com HbS.` },
    ],
    patterns: [
      {
        title: 'Da sequência à doença',
        questions: ['2024 q03', '2026 q05'],
        asks: md`Esquema de sequência de aminoácidos ou descrição de gene e terapia: nomear o tipo de alteração, a etapa da síntese afetada e a consequência, às vezes com o porquê da frequência do alelo.`,
        solve: [
          md`Aponte a mudança (aminoácido trocado, éxon excluído).`,
          md`Diga a etapa (transcrição, splicing, tradução).`,
          md`Explique a consequência na forma da proteína.`,
          md`Para frequência alta do alelo: vantagem do heterozigoto contra a malária.`,
        ],
        distractors: md`Descontam: "mutação cromossômica" para troca de uma base e terapia que "muda o DNA".`,
      },
    ],
  },

  {
    id: 'unifesp-bio-plantas-evolucao',
    subject: 'Biologia',
    title: 'Plantas, evolução e experimentos',
    years: [2022, 2023, 2025, 2026],
    howItFalls: md`Plantas que se comunicam por voláteis e produzem taninos (2022), pneumatóforos do mangue (2023), bromélia epífita que absorve ureia e a excreção do embrião (2025), seleção direcional no bico de percevejos (2025), potencial hídrico e transpiração (2026). Cobra **leitura de gráfico e de experimento** e o porquê adaptativo.`,
    explanation: md`### Adaptações de raiz e de hábito
- **Pneumatóforos**: raízes que crescem para cima e saem da lama do mangue para **captar oxigênio** do ar, porque o solo encharcado é pobre em O₂. Não fixam a planta: quem fixa são as raízes-escora ou raízes horizontais.
- **Epífita**: vive **sobre** outra planta sem parasitá-la, só como apoio para chegar à luz. A bromélia-tanque absorve a água e os nutrientes que caem nas folhas; da **ureia** tira nitrogênio para fazer **aminoácidos, proteínas e ácidos nucleicos**.

### Água na planta
A água vai do maior para o menor **potencial hídrico**: solo → raiz → folha → ar. Célula com mais água tem potencial mais alto e fica **túrgida**. A **transpiração** pelos estômatos puxa a coluna de água no xilema (coesão-tensão). Planta de deserto mantém alguma transpiração mesmo com potencial muito negativo, porque concentra solutos e tem adaptações (cutícula, estômatos fechados de dia).

### Excreção do embrião
Anfíbio (ovo sem âmnio, na água): excreta **amônia**, tóxica mas solúvel, que se dilui na água. Embrião em **ovo amniótico** (répteis, aves): excreta **ácido úrico**, pouco tóxico e insolúvel, guardado no **alantoide** sem envenenar o embrião.

### Seleção natural
Variação na população + herança + reprodução diferencial. Quando um ambiente novo favorece um extremo, a média se desloca: **seleção direcional** (bico mais curto ou mais longo conforme a profundidade das sementes no fruto da planta introduzida). **Estabilizadora** favorece a média; **disruptiva**, os dois extremos. Comparar com espécimes de museu (antes) prova que houve **evolução** (mudança na frequência de alelos ao longo do tempo). O fruto vem do **ovário** da flor.

### Ler experimento
Hipótese, grupo controle e variável medida. Resultado que difere do controle na direção prevista **corrobora** a hipótese; igual ao controle, refuta.`,
    applications: [
      md`**Química**: ureia como composto nitrogenado; solutos e osmose.`,
      md`**Ecologia**: mangue e espécies introduzidas.`,
      md`**Matemática**: média e distribuição em gráfico de frequência.`,
    ],
    strategy: [
      md`Ligue sempre a estrutura ao ambiente: o que falta ali (O₂, água, nitrogênio, luz)?`,
      md`Em experimento, cite um número do gráfico e compare com o controle.`,
    ],
    examples: [
      {
        title: 'Cacto e estômatos',
        prompt: md`Por que cactos abrem os estômatos à noite?`,
        steps: [md`De dia, abrir os estômatos perderia muita água por transpiração.`, md`À noite capturam CO₂ e guardam como ácido, usado de dia na fotossíntese.`],
      },
    ],
    discursive: {
      prompt: md`Num experimento, beija-flores de uma ilha onde só há flores de tubo longo foram comparados com os do continente, onde há flores variadas. Os da ilha têm bico, em média, mais longo. a) Que tipo de seleção atuou? Por quê? b) Por que se pode dizer que houve evolução?`,
      modelAnswer: [
        md`a) Seleção direcional: o ambiente favoreceu um extremo (bico longo), que alcança o néctar das flores de tubo longo, e a média da população se deslocou.`,
        md`b) Houve mudança na frequência das características hereditárias da população ao longo das gerações, comparada à população de origem.`,
      ],
      scoring: [
        md`Tipo de seleção com justificativa.`,
        md`Evolução como mudança de frequência ao longo do tempo.`,
      ],
    },
    traps: [
      { trap: md`Dizer que o animal "desenvolveu o bico porque precisava".`, fix: md`A variação já existia; o ambiente selecionou quem a tinha.` },
      { trap: md`Chamar epífita de parasita.`, fix: md`Epífita só usa o suporte; não retira seiva.` },
      { trap: md`Dizer que água vai do menor para o maior potencial.`, fix: md`Vai do maior para o menor potencial hídrico.` },
    ],
    patterns: [
      {
        title: 'Adaptação de planta ao ambiente',
        questions: ['2023 q02', '2025 q01', '2026 q03'],
        asks: md`Uma estrutura ou modo de vida (pneumatóforo, epífita, plantas sob estresse hídrico) e o porquê adaptativo, às vezes com composto produzido ou comparação com animais.`,
        solve: [
          md`Diga o fator limitante do ambiente (O₂, água, nutrientes).`,
          md`Ligue a estrutura à solução.`,
          md`Use potencial hídrico e turgescência para água.`,
          md`Para nitrogênio: aminoácidos, proteínas, nucleotídeos.`,
        ],
        distractors: md`Respostas finalistas ("para sobreviver") sem o fator do ambiente perdem a nota.`,
      },
      {
        title: 'Experimento e seleção natural',
        questions: ['2022 q05', '2025 q03'],
        asks: md`Gráfico de experimento com plantas ou de medidas de insetos antes e depois, e se a hipótese é corroborada, qual o tipo de seleção e se houve evolução.`,
        solve: [
          md`Compare com o controle ou com os dados de museu e cite um valor.`,
          md`Desvio da média para um lado: direcional.`,
          md`Evolução: mudança da frequência de característica hereditária na população.`,
        ],
        distractors: md`A banca desconta resposta sem dado do gráfico e explicação lamarckista.`,
      },
    ],
  },
];

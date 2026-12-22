// Unesp 2019, 2ª fase (VNSP1803): as 36 discursivas dos dois dias, com
// respostas-modelo escritas e calculadas do zero. Canção, poema, charge e
// tradução protegidos entram só com os trechos de que a pergunta depende; o
// resto é descrito, e o link leva ao caderno.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unesp/2019/2fase/UNESP2019_2fase_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unesp-2019/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unesp / Vunesp', year: 2019, sourceUrl: SRC } as const;

const joao = 'Considere o “Poema tirado de uma notícia de jornal”, de Manuel Bandeira (1886-1968). O texto integral está no caderno oficial, no link da fonte; aqui vão a descrição e os versos de que a questão depende.\n\nO 1º verso apresenta a personagem: “João Gostoso era carregador de feira livre e morava no morro da Babilônia num barracão sem número.” O 2º situa a ação: “Uma noite ele chegou no bar Vinte de Novembro”. Vêm então três versos de uma só palavra, um verbo em cada: ele bebeu, cantou e dançou. O último verso conta que depois ele se atirou na Lagoa Rodrigo de Freitas e morreu afogado. (Libertinagem & Estrela da manhã, 1993.)';

const freud = 'Considere o trecho do ensaio “A transitoriedade”, de Sigmund Freud (Introdução ao narcisismo, 2010). O texto integral está no caderno oficial, no link da fonte; aqui vão a descrição e os trechos de que a questão depende.\n\n[1º parágrafo] Em um passeio de verão, um jovem poeta admirava a paisagem, mas não se alegrava com ela. “Era incomodado pelo pensamento de que toda aquela beleza estava condenada à extinção, pois desapareceria no inverno”, assim como tudo de belo que os homens criaram. “Tudo o mais que, de outro modo, ele teria amado e admirado, [lhe] parecia despojado de valor pela transitoriedade que era o destino de tudo.”\n\n[2º parágrafo] Essa preocupação pode gerar duas tendências na psique. “Uma conduz ao doloroso cansaço do mundo mostrado pelo jovem poeta; a outra, à rebelião contra o fato constatado.” A segunda recusa que as maravilhas da natureza e da arte venham a se desfazer.\n\n[3º parágrafo] Para Freud, essa exigência de imortalidade é produto dos nossos desejos. Ele não nega que tudo passe, mas contesta que “a transitoriedade do belo implica sua desvalorização”.\n\n[4º parágrafo] “Pelo contrário, significa maior valorização! Valor de transitoriedade é valor de raridade no tempo.” A natureza volta depois do inverno. “Vemos desaparecer a beleza do rosto e do corpo humanos no curso de nossa vida, mas essa brevidade [lhes] acrescenta mais um encanto.” Uma flor que dura uma noite não é menos formosa, e o valor do belo depende do significado para a nossa vida emocional, não da duração.\n\n(Os pronomes entre colchetes aparecem sublinhados no caderno.)';

const ateneu = 'Leia o trecho inicial do romance O Ateneu, de Raul Pompeia (1863-1895).\n\n[1º parágrafo] “‘Vais encontrar o mundo, disse-me meu pai, à porta do Ateneu. Coragem para a luta.’\n\n[2º parágrafo] Bastante experimentei depois a verdade deste aviso, que me despia, num gesto, das ilusões de criança educada exoticamente na estufa de carinho que é o regime do amor doméstico; diferente do que se encontra fora, tão diferente, que parece o poema dos cuidados maternos um artifício sentimental, com a vantagem única de fazer mais sensível a criatura à impressão rude do primeiro ensinamento, têmpera brusca da vitalidade na influência de um novo clima rigoroso. Lembramo-nos, entretanto, com saudade hipócrita dos felizes tempos; como se a mesma incerteza de hoje, sob outro aspecto, não nos houvesse perseguido outrora, e não viesse de longe a enfiada das decepções que nos ultrajam.\n\n[3º parágrafo] Eufemismo, os felizes tempos, eufemismo apenas, igual aos outros que nos alimentam, a saudade dos dias que correram como melhores. Bem considerando, a atualidade é a mesma em todas as datas. Feita a compensação dos desejos que variam, das aspirações que se transformam, alentadas perpetuamente do mesmo ardor, sobre a mesma base fantástica de esperanças, a atualidade é uma. Sob a coloração cambiante das horas, um pouco de ouro mais pela manhã, um pouco mais de púrpura ao crepúsculo – a paisagem é a mesma de cada lado, beirando a estrada da vida.\n\nEu tinha onze anos. [...]\n\nApesar deste ensaio da vida escolar a que me sujeitou a família, antes da verdadeira provação, eu estava perfeitamente virgem para as sensações novas da nova fase. O internato! Destacada do conchego placentário da dieta caseira, vinha próximo o momento de se definir a minha individualidade.” (O Ateneu, 1999.)\n\nO trecho omitido narra os meses em que o menino frequentou, como externo, uma escola familiar.';

const monsters = 'Texto “Medieval Monsters: Terrors, Aliens, Wonders”.\n\n[1º parágrafo] “Monsters captivated the imagination of medieval men and women, just as they continue to fascinate us today. Drawing on the Morgan’s superb collection of illuminated manuscripts, this major exhibition, the first of its kind in North America, will explore the complex social role of monsters in the Middle Ages.\n\n[2º parágrafo] Medieval Monsters will lead visitors through three sections based on the ways monsters functioned in medieval societies. ‘Terrors’ explores how monsters enhanced the aura of those in power, be they rulers, knights, or saints. A second section on ‘Aliens’ demonstrates how marginalized groups in European societies – such as Jews, Muslims, women, the poor, and the disabled – were further alienated by being figured as monstrous. The final section, ‘Wonders’, considers a group of strange beauties and frightful anomalies that populated the medieval world. Whether employed in ornamental, entertaining, or contemplative settings, these fantastic beings were meant to inspire a sense of marvel and awe in their viewers.” (www.themorgan.org. Adaptado.)';

const medievil = 'Texto “Medi-evil: the monstrous middle ages”.\n\n[1º parágrafo] Os monstros continuam por toda parte: “Godzilla keeps stomping through silver-screen cities, zombies lurch through eight seasons of the TV series ‘The Walking Dead’ and the vampires of ‘Twilight’ nibble necks” ao longo da série de livros de Stephanie Meyer.\n\n[2º parágrafo] Quem busca contexto histórico deve ir à Morgan Library and Museum, em Nova York, “to see around 70 works (such as illuminated manuscripts) from the 9th to the 16th century that show how ogres of the imagination have always inspired terror and wonder. In a time when the distant was unknowable, they filled the gaps. Almost always from afar, the monster was a substitute for those perceived to stray from the norm.”\n\n[3º parágrafo] Um favorito medieval são os Blemmyae: “disgusting headless humanoids with their faces transplanted onto their chests. These were quite possibly the inspiration for Guillermo Del Toro’s Pale Man in the film Pan’s Labyrinth (2006) – a horrifying fellow whose eyeballs peer out abjectly from his clawed hands.” (https://espresso.economist.com, 09.06.2018. Adaptado.)';

export const unesp2019Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unesp_2019_q01', topicId: 'his_idade_antiga', subject: 'História',
    topic: 'Mulheres de Atenas: mito e condição feminina',
    prompt: 'Considere a letra da canção “Mulheres de Atenas”, de Chico Buarque e Augusto Boal, composta em 1976. A letra está no caderno oficial, no link da fonte; aqui vão a descrição e os versos de que a questão depende.\n\nA canção convida, com ironia, a mirar-se no exemplo dessas mulheres. Elas “Vivem pros seus maridos”; quando castigadas, “Se ajoelham, pedem, imploram”. Quando os maridos embarcam como soldados, “Elas tecem longos bordados”. Eles procuram outras mulheres, mas voltam aos braços “De suas pequenas / Helenas”. Elas “Geram pros seus maridos os novos filhos de Atenas” e “não têm gosto ou vontade”. Têm medo e presságios: o seu homem, mares, naufrágios, “Lindas sirenas”.',
    subItems: [
      { letter: 'a', prompt: 'Cite duas referências míticas presentes na canção.' },
      { letter: 'b', prompt: 'Identifique duas características da condição da mulher na Atenas antiga, citando o trecho da canção que as menciona.' },
    ],
    modelAnswer: [
      'Item a: duas entre: Helena (“Helenas”), cuja fuga ou rapto teria causado a Guerra de Troia; as sereias (“sirenas”), que atraíam navegantes com o canto na Odisseia; Penélope, sugerida em “Elas tecem longos bordados”, que tecia e desfazia uma mortalha enquanto esperava Ulisses.',
      'Item b: duas entre: submissão ao marido, em “Vivem pros seus maridos” ou “Se ajoelham, pedem, imploram”; função reprodutora, de gerar cidadãos, em “Geram pros seus maridos os novos filhos de Atenas”; confinamento ao espaço e às tarefas domésticas, em “Elas tecem longos bordados”; falta de autonomia e de voz, em “não têm gosto ou vontade”. Fora da canção, elas não tinham direitos políticos.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2019_q02', topicId: 'his_primeira_republica_vargas', subject: 'História',
    topic: 'Tiradentes esquartejado e a construção do herói republicano',
    prompt: 'Observe a tela Tiradentes esquartejado, de Pedro Américo, pintada em 1893. (www1.folha.uol.com.br)',
    figures: fig(2, 'Pintura do corpo esquartejado de Tiradentes sobre o cadafalso: cabeça barbada ao alto, tronco de braço pendente, perna à frente, tecidos branco e azul, corda da forca e crucifixo'),
    subItems: [
      { letter: 'a', prompt: 'Indique o momento histórico em que a tela foi pintada e cite uma dificuldade política, social ou econômica vivida naquele momento.' },
      { letter: 'b', prompt: 'Identifique, através da análise da imagem, um elemento visual que acentue seu caráter dramático e um elemento visual que enfatize a caracterização de Tiradentes como mártir.' },
    ],
    modelAnswer: [
      'Item a: os primeiros anos da República, na chamada República da Espada, durante o governo de Floriano Peixoto. O regime buscava legitimidade e fez de Tiradentes seu herói. Dificuldade (basta uma): a Revolução Federalista no Sul; a Revolta da Armada; a contestação à permanência de Floriano no poder; a inflação e as falências deixadas pelo Encilhamento.',
      'Item b: caráter dramático (basta um): o corpo despedaçado e exposto em primeiro plano; o sangue; a corda da forca; o contraste entre o corpo claro e a madeira escura. Mártir (basta um): a semelhança com Cristo, no rosto com barba e cabelos longos e no braço pendente, como em cenas da Pietà; o crucifixo ao lado da cabeça; o cadafalso, que lembra um altar ou a cruz.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2019_q03', topicId: 'his_imperialismo_guerras', subject: 'História',
    topic: 'New Deal: crescimento econômico e democracia',
    prompt: '“No livro The Moral Consequences of Economic Growth, Benjamin Friedman, professor de economia política [da Universidade] de Harvard, parte de vasta evidência histórica para defender que o crescimento econômico não é um facilitador apenas de melhorias materiais, mas também da liberdade, da tolerância, da justiça e da democracia. [...]\n\nNos anos 1930, os Estados Unidos conseguiram fortalecer os valores democráticos em meio à Grande Depressão. O autor atribui essa sorte ao New Deal do presidente Roosevelt, que qualifica como uma tentativa de ‘disseminar a oportunidade econômica o mais amplamente possível’. Considera que [...] o caminho escolhido foi ‘deliberadamente pluralista e inclusivo’, com o objetivo não somente de restaurar a prosperidade econômica, mas de criar maior igualdade de oportunidades.” (Laura Carvalho. Valsa brasileira: do boom ao caos econômico, 2018.)',
    subItems: [
      { letter: 'a', prompt: 'Indique duas características do New Deal.' },
      { letter: 'b', prompt: 'Identifique e explique a ideia central do primeiro parágrafo do texto.' },
    ],
    modelAnswer: [
      'Item a: duas entre: intervenção do Estado na economia, com abandono do liberalismo clássico; grandes obras públicas para gerar empregos; controle e fiscalização de bancos e da bolsa; controle de preços e da produção agrícola e industrial; direitos sociais, como seguro-desemprego, previdência, salário mínimo e redução da jornada.',
      'Item b: a ideia central é que o crescimento econômico tem efeitos morais e políticos, não só materiais. Quando a vida da maioria melhora, há mais segurança e perspectiva de futuro, e as pessoas tendem a aceitar a diversidade, a justiça social e as instituições democráticas. A estagnação e a crise, ao contrário, alimentam ressentimento, intolerância e saídas autoritárias, como ocorreu na Alemanha nos anos 1930.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2019_q04', topicId: 'his_republica_liberal_atual', subject: 'História',
    topic: 'Henfil e o AI-5: o “pedido de divórcio” da nação',
    prompt: 'Considere o texto de Henfil publicado em Cartas da mãe (1980) e datado de 15 de julho de 1977, descrito aqui e reproduzido no caderno oficial, no link da fonte. Em forma de documento jurídico, o “sr. ATO cinco” e a “sra. NAÇÃO BRASILEIRA” pedem divórcio litigioso, por incompatibilidade de gênios. O documento tem quatro artigos:\n\n1. Os dois são casados há 9 anos, “pelo regime de exceção de bens, conforme certidão inconstitucional anexa”.\n2. O casal tem 110 milhões de filhos.\n3. Os filhos ficarão com a mãe, e o pai não poderá visitá-los nunca mais.\n4. A mulher abre mão da pensão alimentícia, por ter meios próprios de subsistência, como proprietária de milhões de quilômetros quadrados.',
    subItems: [
      { letter: 'a', prompt: 'Identifique e explique o que é o “sr. ATO cinco”.' },
      { letter: 'b', prompt: 'Escolha dois dos quatro artigos do “pedido de divórcio” e justifique as afirmações neles apresentadas.' },
    ],
    modelAnswer: [
      'Item a: é o Ato Institucional nº 5 (AI-5), decretado em dezembro de 1968, no governo Costa e Silva. Foi o instrumento mais duro da ditadura militar: permitiu ao presidente fechar o Congresso, intervir em estados e municípios, cassar mandatos e suspender direitos políticos e o habeas corpus para crimes políticos. Abriu o período de maior censura e repressão. Vigorou até o fim de 1978.',
      'Item b: dois entre: (1) os 9 anos vão de 1968 a 1977; “regime de exceção” é trocadilho com regime de bens e nomeia a ditadura, e “inconstitucional” lembra que o AI-5 se impôs acima da Constituição. (2) Os 110 milhões de filhos são a população brasileira da época, submetida ao Ato. (3) A guarda com a mãe e o pai sem visitas expressam o desejo de que o autoritarismo saia para sempre da vida dos brasileiros. (4) A Nação não precisa da ditadura para viver: tem território imenso, com riquezas próprias.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2019_q05', topicId: 'geo_globalizacao_economica', subject: 'Geografia',
    topic: 'Globalização: conquista do espaço e do tempo',
    prompt: '“Aquilo que hoje chamamos ‘globalização’ esteve na mira da classe capitalista o tempo todo.\n\nSe o desejo de conquistar o espaço e a natureza é uma manifestação de algum anseio humano universal ou um produto específico das paixões da classe capitalista, jamais saberemos. O que pode ser dito com certeza é que a conquista do espaço e do tempo, assim como a busca incessante para dominar a natureza, há muito tempo tem um papel central na psique coletiva das sociedades capitalistas. Apesar de todos os tipos de críticas, acusações, repulsas e movimentos políticos de oposição, [...] ainda prevalece a crença de que a conquista do espaço e do tempo, bem como da natureza (incluindo até mesmo a natureza humana), está de algum modo a nosso alcance.” (David Harvey. O enigma do capital, 2011.)',
    subItems: [
      { letter: 'a', prompt: 'Explique como a conquista do espaço e do tempo se realizou na globalização.' },
      { letter: 'b', prompt: 'Mencione, sob o ponto de vista ambiental, duas críticas ao processo de globalização.' },
    ],
    modelAnswer: [
      'Item a: pelo avanço técnico dos transportes e das comunicações, com aviões, contêineres, satélites, fibra óptica e internet. As distâncias passaram a ser vencidas em menos tempo e a informação e o dinheiro circulam quase instantaneamente: é a compressão do espaço-tempo. Isso permitiu às empresas dividir a produção entre países, integrar mercados e operar finanças em tempo real.',
      'Item b: duas entre: consumo e produção em massa, que esgotam recursos naturais; mais emissão de gases do efeito estufa por indústrias e transportes; mais lixo, inclusive eletrônico, muitas vezes enviado a países pobres; transferência de indústrias poluentes para países com leis ambientais fracas; desmatamento e perda de biodiversidade para produzir commodities.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2019_q06', topicId: 'geo_economica_brasil', subject: 'Geografia',
    topic: 'Sementes crioulas e agronegócio',
    prompt: '“A Bayer se converteu, no dia 07.06.2018, em líder mundial de sementes, fertilizantes e pesticidas – o grupo farmacêutico e agroquímico alemão anunciou a compra da americana Monsanto. A fusão deve criar uma empresa com o controle de mais de um quarto do mercado mundial de sementes e pesticidas. Na resistência a esse tipo de produção estão aqueles que empregam sementes crioulas, diferentes daquelas que resultam de um processo caro e que só pode ser feito em laboratório.” (Katarine Flor. www.brasildefato.com.br, 08.06.2018. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'O que são sementes “crioulas” e quem as utiliza?' },
      { letter: 'b', prompt: 'Cite dois motivos pelos quais o agronegócio emprega sementes não crioulas.' },
    ],
    modelAnswer: [
      'Item a: são sementes tradicionais, selecionadas, guardadas e trocadas por agricultores ao longo de gerações, sem modificação genética em laboratório e adaptadas às condições locais. São usadas por agricultores familiares, camponeses, indígenas, quilombolas e produtores agroecológicos.',
      'Item b: dois entre: maior produtividade; resistência a pragas, herbicidas ou seca; uniformidade da lavoura, que facilita a mecanização e atende à indústria e à exportação; ciclo mais curto; pacote tecnológico integrado de semente, fertilizante e agrotóxico, ligado ao crédito e às grandes empresas.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2019_q07', topicId: 'geo_fisica_brasil', subject: 'Geografia',
    topic: 'Estrutura interna da Terra e correntes de convecção',
    prompt: 'Analise o “Perfil esquemático da estrutura interna da Terra (valores médios)”. De fora para dentro: litosfera; astenosfera, a partir de 75-100 km; mesosfera, de 670 km a 2 900 km; núcleo externo, até 5 120 km; núcleo interno, até o centro, a 6 378 km. (Eustáquio de Sene e João C. Moreira. Geografia geral e do Brasil, 2012.)',
    figures: fig(7, 'Corte em cunha da Terra com litosfera, astenosfera, mesosfera, núcleo externo, zona de transição e núcleo interno, com as profundidades'),
    subItems: [
      { letter: 'a', prompt: 'Defina litosfera e astenosfera.' },
      { letter: 'b', prompt: 'Considerando a dinâmica interna do planeta, explique o funcionamento das correntes de convecção no interior da Terra e identifique a sua manifestação superficial.' },
    ],
    modelAnswer: [
      'Item a: litosfera é a camada externa, rígida, formada pela crosta e pela parte superior do manto, e dividida em placas tectônicas. Astenosfera é a camada do manto logo abaixo, de material sólido, mas plástico e parcialmente fundido, que se deforma e flui lentamente e sobre a qual as placas se movem.',
      'Item b: o calor do interior aquece o material do manto, que fica menos denso e sobe. Perto da litosfera, ele se desloca para os lados, esfria, fica mais denso e desce, formando ciclos. Esse movimento participa do deslocamento das placas tectônicas. Manifestação na superfície: a tectônica de placas, com terremotos, vulcanismo, dorsais oceânicas, fossas e cadeias de montanhas nos limites entre elas.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2019_q08', topicId: 'geo_climatologia_socioambiental', subject: 'Geografia',
    topic: 'Plástico nos oceanos e giros oceânicos',
    prompt: 'Analise o mapa “‘Oceanos’ de plástico”. As cores indicam a quantidade de resíduos mal administrados por país, de 0 a mais de 5 milhões de toneladas; só a China está na cor mais escura. Círculos tracejados marcam cinco áreas (Pacífico Norte, Pacífico Sul, Atlântico Norte, Atlântico Sul e Oceano Índico) em que redemoinhos de água aprisionam grandes quantidades de resíduos nas correntes marítimas. (www.bbc.com. Adaptado.)',
    figures: fig(8, 'Mapa-múndi com países em tons de rosa a preto conforme os resíduos mal administrados, a China no tom mais escuro, e cinco giros oceânicos marcados'),
    subItems: [
      { letter: 'a', prompt: 'O combate à poluição por plástico foi um dos principais problemas debatidos pela ONU em 2018. Mencione uma consequência da poluição dos oceanos por plástico e o país que mais tem contribuído para esse problema.' },
      { letter: 'b', prompt: 'Identifique os dois mecanismos responsáveis pela concentração de plásticos nos cinco giros oceânicos destacados.' },
    ],
    modelAnswer: [
      'Item a: consequência (basta uma): morte de tartarugas, aves e peixes por ingestão ou enroscamento; entrada de microplásticos na cadeia alimentar, até o ser humano; prejuízos à pesca e ao turismo; danos a recifes. O país que mais contribui, segundo o mapa, é a China.',
      'Item b: as correntes marítimas superficiais, que circulam em grandes redemoinhos em cada bacia oceânica, e os ventos dominantes (alísios e ventos de oeste), que movem essas águas. O giro, influenciado pela rotação da Terra, empurra a água para o centro, onde o plástico se acumula em área de pouco movimento.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2019_q09', topicId: 'fil_contratualismo_iluminismo', subject: 'Filosofia',
    topic: 'Voltaire e Pascal: razão, dogma e religião',
    prompt: 'Texto 1: “Qual seria a [religião] menos má? Não seria a mais simples? Não seria a que ensinasse muita moral e poucos dogmas? A que se empenhasse em tornar os homens justos sem os tornar absurdos? A que não ordenasse a crença em coisas impossíveis, contraditórias, injuriosas para a Divindade e perniciosas para o gênero humano e não se atrevesse a ameaçar com penas eternas quem quer que tivesse um juízo normal? Não seria a que não sustentasse a sua crença com carrascos e não inundasse a terra com sangue por causa de sofismas ininteligíveis? […] A que unicamente ensinasse a adoração de um só Deus, a justiça, a tolerância e a humanidade?” (François M. A. de Voltaire. Dicionário filosófico, 1984.)\n\nTexto 2: “[A religião cristã] ensina […] aos homens estas duas verdades: tanto que há um Deus de que os homens são capazes, quanto que há uma corrupção na natureza que os torna indignos dele. Importa igualmente aos homens conhecer um e outro desses pontos; e é igualmente perigoso para o homem conhecer a Deus sem conhecer a própria miséria, e conhecer a própria miséria sem conhecer o Redentor que pode curá-lo dela. Um só desses conhecimentos faz ou a soberba dos filósofos que conheceram a Deus, e não a sua miséria, ou o desespero dos ateus, que conhecem a sua miséria sem o Redentor.” (Blaise Pascal. Pensamentos, 2015.)',
    subItems: [
      { letter: 'a', prompt: 'Com base no texto 1, justifique por que Voltaire foi um pensador que defendeu a emancipação do gênero humano. Explique por que o caráter dogmático da religião é irracionalista.' },
      { letter: 'b', prompt: 'Justifique por que o texto 2 apresenta um olhar positivo sobre a religião, quando comparado ao texto 1. Explique por que Pascal pode ser considerado um teólogo.' },
    ],
    modelAnswer: [
      'Item a: Voltaire, iluminista, quer livrar as pessoas do medo, do fanatismo e da perseguição religiosa, para que ajam pela própria razão, com justiça, tolerância e humanidade. O dogma é irracionalista porque deve ser aceito sem exame nem prova, mesmo quando é impossível ou contraditório, e é mantido pela ameaça e pela violência, não por argumentos.',
      'Item b: o texto 1 critica as religiões por dogmatismo e violência e imagina uma “menos má”. O texto 2 trata a religião cristã como portadora de verdades necessárias: ela mostra a grandeza e a miséria humanas e oferece a cura, no Redentor. Pascal pode ser visto como teólogo porque reflete sobre Deus, o pecado e a salvação a partir da verdade revelada e defende a fé cristã contra filósofos soberbos e ateus.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2019_q10', topicId: 'fil_etica_politica_contemporanea', subject: 'Filosofia',
    topic: 'Iluminismo e Walter Benjamin: progresso e barbárie',
    prompt: 'Texto 1: “O Iluminismo não é somente uso crítico da razão; é também o compromisso de utilizar a razão e os resultados que ela pode obter nos vários campos de pesquisa para melhorar a vida individual e social do homem. O compromisso de transformação, próprio do Iluminismo, leva à concepção da história como progresso, ou seja, como possibilidade de melhoria do ponto de vista do saber e dos modos de vida do homem. Por outro lado, na cultura contemporânea, a crença no progresso foi muito abalada pela experiência das duas guerras mundiais e pelas mudanças que elas produziram no campo da história.” (Nicola Abbagnano. Dicionário de filosofia, 2000. Adaptado.)\n\nTexto 2: Walter Benjamin comenta o quadro Angelus Novus, de Paul Klee. O anjo da história tem o rosto voltado para o passado: “Onde nós vemos uma cadeia de acontecimentos, ele vê uma catástrofe única, que acumula incansavelmente ruína sobre ruína e as dispersa a nossos pés.” Ele gostaria de parar para acordar os mortos, mas uma tempestade prende suas asas. “Essa tempestade o impele irresistivelmente para o futuro, ao qual ele vira as costas, enquanto o amontoado de ruínas cresce até o céu. Essa tempestade é o que chamamos progresso.” (“Sobre o conceito de história”. In: Magia e técnica, arte e política, 1987.)',
    subItems: [
      { letter: 'a', prompt: 'De acordo com o texto 1, qual é a relação entre razão e progresso? Explique o papel contraditório da ciência para a realização do progresso na história.' },
      { letter: 'b', prompt: 'Cite as informações do texto 1 que justificam a concepção de Walter Benjamin sobre o progresso. Explique por que, segundo Benjamin, a história pode ser entendida como progresso da barbárie.' },
    ],
    modelAnswer: [
      'Item a: para o Iluminismo, a razão é o motor do progresso: o saber que ela produz deve melhorar a vida individual e social, e por isso a história é vista como melhoria. O papel da ciência é contraditório porque o mesmo conhecimento que cura, alimenta e facilita a vida também criou armas químicas e nucleares, a morte em escala industrial e novas formas de dominação.',
      'Item b: a informação é que a crença no progresso “foi muito abalada pela experiência das duas guerras mundiais” e pelas mudanças que elas trouxeram. Para Benjamin, o que se chama progresso avança deixando ruínas e vítimas. A história não é uma linha de melhorias, e sim uma catástrofe que se acumula: cada avanço dos vencedores se apoia na opressão e no esquecimento dos vencidos, e o progresso técnico pode ser o progresso da própria barbárie.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2019_q11', topicId: 'fil_moderna_racionalismo_empirismo', subject: 'Filosofia',
    topic: 'Descartes e Schopenhauer: razão, vontade e consciência',
    prompt: 'Texto 1: “Para René Descartes, o que fundamenta o método universal para conhecer o mundo é a reta razão, que pertence a todos os homens, sendo ‘a coisa mais bem distribuída do mundo’. Mas o que é essa reta razão? ‘A faculdade de julgar bem e distinguir o verdadeiro do falso é propriamente aquilo que se chama bom senso ou razão, que é naturalmente igual em todos os homens’. A unidade das ciências remete à unidade da razão. E a unidade da razão remete à unidade do método. O saber deve basear-se na razão e repetir sua clareza e distinção, que são os únicos pressupostos irrenunciáveis do novo saber.” (Giovanni Reale e Dario Antiseri. História da filosofia, 1990. Adaptado.)\n\nTexto 2: “Quase sem exceção, os filósofos colocaram a essência da mente no pensamento e na consciência. O homem era o animal consciente, o animal racional. Mas, para Schopenhauer, a consciência é a simples superfície da nossa mente. Sob o intelecto consciente está a vontade inconsciente, uma força vital, persistente, uma vontade de desejo imperioso. [...] Nós não queremos uma coisa porque encontramos motivos para ela, encontramos motivos para ela porque a queremos; chegamos até a elaborar filosofias e teologias para disfarçar os nossos desejos. [...]” (Will Durant. A história da filosofia, 1996. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Com base no texto 1, justifique por que o método de Descartes aspira à universalidade. Explique a importância da matemática para a produção de conhecimentos dotados de clareza e distinção.' },
      { letter: 'b', prompt: 'Em que consiste a ruptura filosófica estabelecida por Schopenhauer na relação entre razão e emoção? Explique a diferença entre Descartes e Schopenhauer quanto ao papel da consciência na relação com a realidade.' },
    ],
    modelAnswer: [
      'Item a: o método aspira à universalidade porque se apoia na razão, igual em todos os seres humanos. Se a razão é uma só, o método também é, e serve a todas as ciências. A matemática é o modelo: parte de noções evidentes, avança por dedução, em ordem, do simples ao complexo, e chega a resultados que não dependem de opinião nem dos sentidos. Por isso exemplifica as ideias claras e distintas.',
      'Item b: a tradição punha a razão no comando das emoções. Schopenhauer inverte a relação: a vontade inconsciente, feita de impulso e desejo, comanda, e a razão cria motivos para justificar o que já se quer. Para Descartes, a consciência é o fundamento: o “penso, logo existo” é a primeira certeza, e por ela se conhece a realidade. Para Schopenhauer, ela é só a superfície da mente, instrumento de uma força que ela não controla.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2019_q12', topicId: 'fil_moderna_racionalismo_empirismo', subject: 'Filosofia',
    topic: 'Revolução científica: Copérnico e o experimento',
    prompt: '“Copérnico tira a Terra do centro do Universo e, com ela, o homem. A revolução científica não consistiu somente em adquirir teorias novas e diferentes das anteriores sobre a astronomia, o corpo humano e o planeta. A revolução científica foi uma revolução da ideia de saber e de ciência. A ciência não é mais a intuição privilegiada do mago ou astrólogo iluminado, mas sim investigação e discurso sobre o mundo da natureza. Tratou-se de um processo verdadeiramente complexo que encontra seu resultado mais claro na autonomia da ciência em relação às proposições de fé. O discurso qualifica-se porque procede com base nas experiências sensatas e nas demonstrações necessárias. A ciência é ciência experimental. É através do experimento que os cientistas tendem a obter proposições verdadeiras sobre o mundo.” (Giovanni Reale e Dario Antiseri. História da filosofia, 1990. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'A qual tese de Copérnico o texto faz referência? Explique a diferença entre a “intuição do mago” e a “ciência experimental”.' },
      { letter: 'b', prompt: 'Justifique, com base no texto, por que a revolução científica implicou a superação do teocentrismo. Explique a importância do experimento para a superação de concepções dogmáticas de mundo.' },
    ],
    modelAnswer: [
      'Item a: ao heliocentrismo: o Sol, e não a Terra, ocupa o centro, e a Terra gira ao seu redor. A intuição do mago é um saber privado, privilégio de um iluminado, que não pode ser conferido. A ciência experimental é investigação pública, com observação, experimentos e demonstrações que outras pessoas podem repetir e contestar.',
      'Item b: segundo o texto, o resultado mais claro da revolução foi a autonomia da ciência em relação às proposições de fé. O mundo passou a ser explicado por investigação e demonstração, sem depender da autoridade religiosa, e a Terra perdeu o lugar central que a visão religiosa lhe dava. O experimento é importante porque submete as afirmações ao teste dos fatos: uma tese vale se resiste à prova, não porque uma autoridade a afirma, e pode ser corrigida. O dogma não admite essa revisão.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2019_q13', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Fungo quitrídio e a ameaça aos anfíbios',
    prompt: '“O Batrachochytrium dendrobatidis é um fungo aquático considerado uma iminente ameaça aos anfíbios nas regiões tropicais. Esse fungo vive somente na pele dos anfíbios adultos e na boca dos girinos, alimentando-se de queratina e causando hiperqueratose, que é o espessamento da camada de queratina na pele. Porém, o B. dendrobatidis é capaz de sobreviver sem causar a doença em outras duas espécies, a rã-touro e a rã aquática africana.” (Vanessa K. Verdade et al. Estudos avançados, 2010. Adaptado.)\n\nA figura mostra o ciclo de vida do fungo que tem os anfíbios como hospedeiros: zoósporos móveis nadam na água, penetram na pele e formam zoosporângios; estes crescem em diâmetro e complexidade; formam-se orifícios de saída; a tampa dos orifícios se abre e os zoósporos fogem pela pele. A morte do animal ocorre em cerca de 2 semanas. (www.pnas.org. Adaptado.)',
    figures: fig(13, 'Ciclo do fungo em cinco etapas: zoósporos móveis na água, zoosporângio na pele, crescimento, formação de orifícios de saída e fuga dos zoósporos'),
    subItems: [
      { letter: 'a', prompt: 'Que tipo de reprodução assexuada ocorre no ciclo de vida do B. dendrobatidis? Qual o papel ecológico da rã-touro ao abrigar o fungo na pele?' },
      { letter: 'b', prompt: 'Que condição abiótica na pele dos anfíbios propicia a instalação e o crescimento do B. dendrobatidis? Por que o espessamento da camada de queratina na pele compromete a sobrevivência dos anfíbios?' },
    ],
    modelAnswer: [
      'Item a: esporulação: os zoosporângios produzem zoósporos, esporos móveis com flagelo. A rã-touro é um reservatório do parasita: hospeda o fungo sem adoecer e o dissemina para espécies sensíveis.',
      'Item b: a umidade: a pele dos anfíbios é úmida, e o fungo é aquático. A pele fina, úmida e vascularizada realiza trocas gasosas e de água e sais. Com a queratina espessa, ela fica menos permeável: a respiração cutânea cai e o equilíbrio de água e sais se desfaz, o que pode matar o animal.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2019_q14', topicId: 'bio_biotecnologia', subject: 'Biologia',
    topic: 'Vacina de DNA: plasmídeos e expressão do antígeno',
    prompt: 'A vacina de DNA é composta por um plasmídeo que carrega um gene de interesse que codifica um antígeno. A administração da vacina pode ser com seringa, via intramuscular, ou pelo sistema gene gun, que consiste no disparo sobre a pele de microesferas metálicas recobertas com os plasmídeos modificados. Uma vez na célula, o gene é expresso no plasmídeo. (http://pontobiologia.com.br. Adaptado.)',
    figures: fig(14, 'Gene retirado de um patógeno e inserido em um plasmídeo; o plasmídeo modificado é aplicado com seringa no músculo ou com gene gun na pele'),
    subItems: [
      { letter: 'a', prompt: 'De quais organismos os plasmídeos são obtidos? Que moléculas biológicas são empregadas no corte dos plasmídeos para a inserção do gene de interesse?' },
      { letter: 'b', prompt: 'Por que é necessário que o plasmídeo modificado entre no núcleo da célula para que a vacina funcione e promova a resposta imunológica?' },
    ],
    modelAnswer: [
      'Item a: de bactérias. O corte é feito por enzimas de restrição (endonucleases de restrição).',
      'Item b: porque a transcrição do gene ocorre no núcleo, onde estão a RNA polimerase e os outros fatores necessários. O RNA mensageiro formado vai ao citoplasma e é traduzido nos ribossomos, o que produz o antígeno. É o antígeno que o sistema imunológico reconhece, produzindo anticorpos, linfócitos ativados e células de memória. Sem entrar no núcleo, não há RNA, antígeno nem resposta.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2019_q15', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'Peixe-boi-da-amazônia: homologia e especiação',
    prompt: 'O Pezosiren portelli foi um mamífero quadrúpede terrestre, ancestral das espécies de peixe-boi atuais, que viveu há 50 milhões de anos. Há 23 milhões de anos, havia na Amazônia um braço de mar, o Lago Pebas, habitado por peixes-boi de água salgada. Há 8 milhões de anos, este braço de mar fechou-se e confinou os animais em um ambiente de água doce. Ao longo da evolução, estes animais originaram o atual peixe-boi-da-amazônia. (http://revistaepoca.globo.com. Adaptado.)',
    figures: fig(15, 'Esqueletos do Pezosiren portelli, com quatro patas, e do peixe-boi-da-amazônia, com nadadeiras, e três mapas do fechamento do braço de mar na Amazônia'),
    subItems: [
      { letter: 'a', prompt: 'Comparando-se os esqueletos do P. portelli e do peixe-boi-da-amazônia, há semelhança na organização anatômica dos membros anteriores. Como são classificados estes órgãos quanto à origem embrionária? Por que esta comparação evidencia a divergência evolutiva entre o P. portelli e as espécies de peixe-boi atuais?' },
      { letter: 'b', prompt: 'Justifique como o fechamento do braço de mar e o novo ambiente de água doce levaram à formação da espécie de peixe-boi na bacia do Rio Amazonas.' },
    ],
    modelAnswer: [
      'Item a: são órgãos homólogos, com mesma origem embrionária. A comparação mostra divergência porque a mesma estrutura herdada do ancestral assumiu formas e funções diferentes em ambientes diferentes: patas para andar em terra e nadadeiras para nadar.',
      'Item b: por especiação alopátrica. O fechamento do braço de mar isolou geograficamente a população e interrompeu o fluxo gênico com os peixes-boi do mar. Mutações e recombinação geraram variabilidade em cada grupo, e a seleção natural na água doce favoreceu os indivíduos mais adaptados a ela. As diferenças se acumularam até haver isolamento reprodutivo, isto é, uma nova espécie.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2019_q16', topicId: 'qui_modelos_atomicos', subject: 'Química',
    topic: 'Dalton e a amônia: equação e razão entre massas',
    prompt: 'De acordo com a teoria atômica de Dalton, os átomos eram considerados maciços e indestrutíveis, sendo preservados intactos nas transformações químicas. Além disso, o que diferenciava um elemento químico de outro era o peso de seus átomos. Em sua teoria, Dalton não admitia a união entre átomos de um único elemento químico. Átomos de elementos químicos diferentes poderiam se unir, formando o que Dalton denominava “átomos compostos”.\n\nA imagem mostra os símbolos criados por Dalton para representar os elementos hidrogênio (círculo com um ponto) e nitrogênio (círculo com um traço vertical) e a substância amônia (os dois círculos encostados). Ao lado, há uma tabela com os pesos atômicos relativos estimados por Dalton: hidrogênio, 1; nitrogênio, 4,2. (James R. Partington. A short history of chemistry, 1957. Adaptado.)\n\nDados: massas atômicas atuais, H = 1 e N = 14.',
    figures: fig(16, 'Símbolos de Dalton para hidrogênio, nitrogênio e amônia, e tabela com pesos atômicos 1 para hidrogênio e 4,2 para nitrogênio'),
    subItems: [
      { letter: 'a', prompt: 'Escreva a equação da reação de formação da amônia a partir de hidrogênio e nitrogênio, de acordo com a teoria de Dalton. Escreva a equação dessa reação de acordo com os símbolos e conhecimentos atuais.' },
      { letter: 'b', prompt: 'Calcule a razão entre os pesos de nitrogênio e de hidrogênio na amônia, tal como considerada por Dalton, e compare esse resultado com a razão entre as massas desses elementos na molécula de amônia, tal como conhecemos hoje. Admitindo como correta a razão calculada com base nos conhecimentos atuais, indique a diferença percentual, aproximadamente, entre as duas razões calculadas.' },
    ],
    modelAnswer: [
      'Item a: Dalton: ⊙ + ⦶ → ⊙⦶, isto é, um átomo de hidrogênio mais um de nitrogênio formam um “átomo composto” de amônia (equivale a H + N → NH), pois ele não admitia H₂ nem N₂. Atual: N₂ (g) + 3 H₂ (g) → 2 NH₃ (g).',
      'Item b: para Dalton, N/H = 4,2/1 = 4,2. Hoje, em NH₃, N/H = 14/(3 × 1) ≈ 4,67. Diferença: (4,67 − 4,2)/4,67 ≈ 0,10, ou seja, a razão de Dalton é cerca de 10% menor que a atual.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2019_q17', topicId: 'qui_organica_fundamentos', subject: 'Química',
    topic: 'Vitamina D₃: carbono quiral, função e solubilidade',
    prompt: 'A vitamina D₃ é lipossolúvel e opticamente ativa. Certo laboratório produz e comercializa suplementos dessa vitamina na forma de cápsulas contendo diferentes quantidades de colecalciferol. Essas quantidades são comumente indicadas por Unidades Internacionais (U.I.) de vitamina D₃, que têm sua equivalência em unidades de massa. A tabela foi construída com base em informações da bula desse suplemento, que deve ser usado somente com indicação de profissional de saúde.\n\nQuantidade (U.I.) e massa de colecalciferol (mg): 1 000 e 1,00; 7 000 e 7,00; 50 000 e 50,00.\n\nNa fórmula, o colecalciferol tem anéis de carbono, três ligações duplas C=C, uma cadeia lateral ramificada só de carbono e hidrogênio e um único grupo −OH, ligado a um dos anéis. (www.merckmillipore.com)',
    figures: fig(17, 'Fórmula estrutural do colecalciferol, com um grupo HO ligado ao anel inferior, e tabela que relaciona U.I. de vitamina D₃ e massa em mg'),
    subItems: [
      { letter: 'a', prompt: 'A partir dos dados da tabela, calcule quanto vale cada U.I. de vitamina D₃, em mg de colecalciferol. Indique, na fórmula do colecalciferol, um átomo de carbono quiral responsável pela atividade óptica observada na molécula.' },
      { letter: 'b', prompt: 'Qual é a função orgânica oxigenada presente na estrutura da vitamina D₃? Justifique, com base na estrutura molecular do colecalciferol, por que essa vitamina é lipossolúvel.' },
    ],
    modelAnswer: [
      'Item a: 1,00 mg / 1 000 U.I. = 1,0 × 10⁻³ mg por U.I. Atenção: este é o valor da tabela da prova; a equivalência farmacológica usual é outra (1 U.I. = 0,025 μg), então não use a tabela para dose real. Carbono quiral (basta um): o carbono ligado ao −OH, que tem quatro ligantes diferentes: −OH, −H e os dois lados, diferentes, do anel. Também servem o carbono da cadeia lateral ligado a −CH₃, −H, anel e cadeia, e os carbonos da junção dos anéis.',
      'Item b: álcool (hidroxila em carbono saturado). A molécula tem um único grupo polar, o −OH, e uma cadeia carbônica muito grande, apolar. A parte apolar predomina: a vitamina interage por forças de London com lipídios, também apolares, e quase não se dissolve em água.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...base, id: 'disc_unesp_2019_q18', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Oxigênio dissolvido e lei de Henry na truticultura',
    prompt: '“Para se criar truta... A água é o principal fator para a instalação de uma truticultura. Para a truta arco-íris, entre as principais características da água, estão: 1. Temperatura: os valores compreendidos entre 10 ºC e 20 ºC são indicados para o cultivo, sendo 0 ºC e 25 ºC os limites de sobrevivência. 2. Teor de oxigênio dissolvido (OD): o teor de OD na água deve ser o de saturação. A solubilidade do oxigênio na água varia com a temperatura e a pressão atmosférica, conforme a tabela.”\n\nSolubilidade do oxigênio na água (mg/L), para pressões de 680, 700, 720, 740 e 760 mmHg:\n10 ºC: 9,8; 10,0; 10,5; 10,5; 11,0\n12 ºC: 9,4; 9,6; 9,9; 10,0; 10,5\n14 ºC: 8,9; 9,2; 9,5; 9,7; 10,0\n16 ºC: 8,6; 8,8; 9,1; 9,3; 9,6\n18 ºC: 8,2; 8,5; 8,7; 8,9; 9,2\n20 ºC: 7,9; 8,1; 8,4; 8,8; 8,8\n\n(Yara A. Tabata. “Para se criar truta”. www.aquicultura.br. Adaptado.)\n\nDado: massa molar do O₂ = 32 g/mol.',
    subItems: [
      { letter: 'a', prompt: 'O que acontece com o teor de OD em uma dada estação de truticultura à medida que a temperatura da água aumenta? Mantida a temperatura constante, o que acontece com o teor de OD à medida que a altitude em que as trutas são criadas aumenta?' },
      { letter: 'b', prompt: 'A constante da lei de Henry (K_H) para o equilíbrio da solubilidade do oxigênio em água é dada pela expressão K_H = [O₂ (aq)]/p(O₂), em que [O₂ (aq)] corresponde à concentração de oxigênio na água, em mol/L, e p(O₂) é a pressão parcial de oxigênio no ar atmosférico, em atm. Sabendo que a participação em volume de oxigênio no ar atmosférico é 21%, calcule o valor da constante K_H, a 16 ºC e pressão de 1 atm.' },
    ],
    modelAnswer: [
      'Item a: com o aumento da temperatura, o teor de OD diminui (a 760 mmHg, cai de 11,0 mg/L a 10 ºC para 8,8 mg/L a 20 ºC). Com o aumento da altitude, a pressão atmosférica diminui, a pressão parcial do oxigênio também, e o teor de OD diminui.',
      'Item b: 1 atm = 760 mmHg; a 16 ºC, a tabela dá 9,6 mg/L. [O₂] = 9,6 × 10⁻³ / 32 = 3,0 × 10⁻⁴ mol/L. p(O₂) = 0,21 × 1 = 0,21 atm. K_H = 3,0 × 10⁻⁴ / 0,21 ≈ 1,4 × 10⁻³ mol·L⁻¹·atm⁻¹.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2019_q19', topicId: 'fis_energia', subject: 'Física',
    topic: 'Pêndulo no caminhão: tração e conservação de energia',
    prompt: 'Um caminhão de brinquedo move-se em linha reta sobre uma superfície plana e horizontal com velocidade constante. Ele leva consigo uma pequena esfera de massa m = 600 g presa por um fio ideal vertical de comprimento L = 40 cm a um suporte fixo em sua carroceria.\n\nEm um determinado momento, o caminhão colide inelasticamente com um obstáculo fixo no solo, e a esfera passa a oscilar atingindo o ponto mais alto de sua trajetória quando o fio forma um ângulo θ = 60º em relação à vertical. O caminhão fica parado após a colisão.\n\nAdote g = 10 m/s², cos 60º = 1/2 e despreze a resistência do ar.',
    figures: fig(19, 'Caminhão de brinquedo com esfera pendurada, antes da colisão com um obstáculo, e depois, com o fio inclinado de um ângulo θ e a esfera com v = 0'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a intensidade da tração no fio, em N, no instante em que a esfera para no ponto mais alto de sua trajetória.' },
      { letter: 'b', prompt: 'Calcule a velocidade escalar do caminhão, em m/s, no instante em que ele se choca contra o obstáculo.' },
    ],
    modelAnswer: [
      'Item a: no ponto mais alto v = 0, então a resultante na direção do fio é nula: T = mg cos 60º = 0,6 × 10 × 0,5 = 3 N.',
      'Item b: no choque o caminhão para e a esfera segue com a velocidade que tinha, igual à do caminhão. A altura que ela sobe é h = L − L cos 60º = 0,40 − 0,20 = 0,20 m. Pela conservação da energia mecânica, mv²/2 = mgh, logo v = √(2 × 10 × 0,20) = √4 = 2 m/s.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2019_q20', topicId: 'fis_ondulatoria', subject: 'Física',
    topic: 'Onda estacionária na corda e empuxo',
    prompt: 'Uma corda elástica, de densidade linear constante μ = 0,125 kg/m, tem uma de suas extremidades presa a um vibrador que oscila com frequência constante. Essa corda passa por uma polia, cujo ponto superior do sulco alinha-se horizontalmente com o vibrador, e, na outra extremidade, suspende uma esfera de massa 1,8 kg, em repouso. A configuração da oscilação da corda é mostrada pela figura 1: dois ventres completos em 2,4 m.\n\nEm seguida, mantendo-se a mesma frequência de oscilação constante no vibrador, a esfera é totalmente imersa em um recipiente contendo água, e a configuração da oscilação na corda se altera, conforme figura 2: seis ventres completos nos mesmos 2,4 m.\n\nAdote g = 10 m/s². A velocidade de propagação de uma onda em uma corda de densidade linear μ, submetida a uma tração T, é dada por v = √(T/μ).',
    figures: fig(20, 'Figura 1: corda de 2,4 m com dois ventres e esfera pendurada no ar. Figura 2: mesma corda com seis ventres e a esfera imersa em água'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a frequência de oscilação, em Hz, do vibrador.' },
      { letter: 'b', prompt: 'Calcule a intensidade do empuxo, em N, exercido pela água sobre a esfera, na situação da figura 2.' },
    ],
    modelAnswer: [
      'Item a: cada ventre mede λ/2; dois ventres em 2,4 m dão λ₁ = 2,4 m. Tração: T₁ = mg = 18 N. v₁ = √(18/0,125) = √144 = 12 m/s. f = v₁/λ₁ = 12/2,4 = 5 Hz.',
      'Item b: seis ventres em 2,4 m: λ₂/2 = 0,4 m, λ₂ = 0,8 m. Com a mesma frequência, v₂ = 0,8 × 5 = 4 m/s. T₂ = μv₂² = 0,125 × 16 = 2 N. No equilíbrio da esfera, T₂ + E = P, logo E = 18 − 2 = 16 N.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...base, id: 'disc_unesp_2019_q21', topicId: 'fis_eletromagnetismo', subject: 'Física',
    topic: 'Partícula acelerada por campo elétrico e desviada por campo magnético',
    prompt: 'Em um equipamento utilizado para separar partículas eletrizadas atuam dois campos independentes, um elétrico, E, e um magnético, B, perpendiculares entre si. Uma partícula de massa m = 4 × 10⁻¹⁵ kg e carga q = 8 × 10⁻⁶ C parte do repouso no ponto P, é acelerada pelo campo elétrico e penetra, pelo ponto Q, na região onde atua o campo magnético, passando a descrever uma trajetória circular de raio R, conforme a figura. A distância entre as placas, de P a Q, é 0,2 m.\n\nEntre os pontos P e Q existe uma diferença de potencial de 40 V, e a intensidade do campo magnético é B = 10⁻³ T. Despreze ações gravitacionais sobre a partícula eletrizada.',
    figures: fig(21, 'Duas placas horizontais a 0,2 m, com campo elétrico para cima entre elas; a partícula vai de P a Q e, acima, descreve um semicírculo de raio R em campo magnético que sai do plano'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a intensidade do campo elétrico E, em N/C.' },
      { letter: 'b', prompt: 'Calcule o raio R, em m, da trajetória circular percorrida pela partícula na região em que atua o campo magnético B.' },
    ],
    modelAnswer: [
      'Item a: em campo uniforme, U = E·d, logo E = 40/0,2 = 200 V/m = 200 N/C.',
      'Item b: velocidade em Q: qU = mv²/2, logo v² = 2 × 8 × 10⁻⁶ × 40 / (4 × 10⁻¹⁵) = 1,6 × 10¹¹ e v = 4 × 10⁵ m/s. A força magnética é a centrípeta: qvB = mv²/R, logo R = mv/(qB) = (4 × 10⁻¹⁵ × 4 × 10⁵)/(8 × 10⁻⁶ × 10⁻³) = 1,6 × 10⁻⁹/(8 × 10⁻⁹) = 0,2 m.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2019_q22', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Paralelogramo entre faixas: perímetro e área mínima',
    prompt: 'Na figura, as retas AB e CD são paralelas, assim como as retas AD e BC. A distância entre as retas AB e CD é 3 cm, mesma distância entre as retas AD e BC. O ângulo α, com vértice em D, é formado pelas retas CD e AD.',
    figures: fig(22, 'Duas retas horizontais cortadas por duas retas oblíquas paralelas, formando o paralelogramo ABCD, com o ângulo α marcado em D'),
    subItems: [
      { letter: 'a', prompt: 'Calcule o perímetro do paralelogramo ABCD, formado pelas intersecções das retas, na situação em que α = 60º.' },
      { letter: 'b', prompt: 'Considere que S seja a área do paralelogramo ABCD representado na figura. Determine S em função de α e determine a área mínima do paralelogramo ABCD.' },
    ],
    modelAnswer: [
      'Item a: a altura relativa a CD é 3 cm, então AD sen α = 3. A altura relativa a AD também é 3 cm, então CD sen α = 3. Os lados são iguais (é um losango): AD = CD = 3/sen 60º = 3/(√3/2) = 2√3 cm. Perímetro: 4 × 2√3 = 8√3 cm.',
      'Item b: S = base × altura = CD × 3 = (3/sen α) × 3 = 9/sen α, com 0º < α < 180º. S é mínima quando sen α é máximo: sen α = 1, com α = 90º. A área mínima é 9 cm², a do quadrado de lado 3 cm.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2019_q23', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Funções exponenciais: lei, eixo y e assíntota',
    prompt: 'Os gráficos a seguir referem-se às funções exponenciais f e g, de ℝ em ℝ, definidas por f(x) = a·bˣ e g(x) = c + c·dˣ, com a, b, c e d sendo números reais, 0 < b ≠ 1 e 0 < d ≠ 1.\n\nO gráfico de f passa por (−1, 4) e (1, 9/4). O gráfico de g corta o eixo y em −4 e passa por (log₃ 2, −6).',
    figures: fig(23, 'Gráficos de f, decrescente e acima do eixo x, por (−1, 4) e (1, 9/4), e de g, decrescente e abaixo do eixo x, por (0, −4) e (log₃ 2, −6)'),
    subItems: [
      { letter: 'a', prompt: 'Determine a função f e as coordenadas do ponto de intersecção do seu gráfico com o eixo y.' },
      { letter: 'b', prompt: 'Determine a função g e a equação da assíntota do seu gráfico.' },
    ],
    modelAnswer: [
      'Item a: f(−1) = a/b = 4 e f(1) = a·b = 9/4. Multiplicando: a² = 9. Como o gráfico está acima do eixo x, a = 3, e b = 3/4. Então f(x) = 3·(3/4)ˣ. Em x = 0, f(0) = 3: o ponto é (0, 3).',
      'Item b: g(0) = c + c = −4, logo c = −2. g(log₃ 2) = −2 − 2·d^(log₃ 2) = −6, logo d^(log₃ 2) = 2. Como 3^(log₃ 2) = 2, d = 3. Então g(x) = −2 − 2·3ˣ. Quando x tende a −∞, 3ˣ tende a 0, e g tende a −2: a assíntota é y = −2.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...base, id: 'disc_unesp_2019_q24', topicId: 'mat_combinatoria', subject: 'Matemática',
    topic: 'Saquinhos de balas e pirulitos: combinações',
    prompt: 'Bianca está preparando saquinhos com balas e pirulitos para os convidados da festa de aniversário de sua filha. Cada saquinho irá conter 5 balas e 3 pirulitos, ou 3 balas e 4 pirulitos, já que ambas as combinações resultam no mesmo preço. Para fazer os saquinhos, ela dispõe de 7 sabores diferentes de balas (limão, menta, morango, framboesa, caramelo, canela e tutti-frutti) e 5 sabores diferentes de pirulito (chocolate, morango, uva, cereja e framboesa). Cada bala custou 25 centavos e cada pirulito custou x centavos, independentemente dos sabores.',
    subItems: [
      { letter: 'a', prompt: 'Quantos tipos diferentes de saquinhos Bianca pode fazer se ela não quer que haja balas de um mesmo sabor nem pirulitos de um mesmo sabor em cada saquinho? Qual o preço de cada pirulito?' },
      { letter: 'b', prompt: 'Quantos tipos diferentes de saquinhos Bianca pode fazer se ela não quer que haja sabores repetidos em cada saquinho?' },
    ],
    modelAnswer: [
      'Item a: com 5 balas e 3 pirulitos: C(7,5) × C(5,3) = 21 × 10 = 210. Com 3 balas e 4 pirulitos: C(7,3) × C(5,4) = 35 × 5 = 175. Total: 385 tipos. Preço: 5 × 25 + 3x = 3 × 25 + 4x, logo x = 50 centavos.',
      'Item b: morango e framboesa existem em bala e em pirulito; há 5 sabores só de bala e 3 só de pirulito. Separe pelo número de sabores comuns usados nas balas. Com 5 balas e 3 pirulitos: nenhum comum, C(5,5) × C(5,3) = 10; um comum, 2 × C(5,4) × C(4,3) = 40; dois comuns, C(5,3) × C(3,3) = 10. Soma: 60. Com 3 balas e 4 pirulitos: nenhum comum, C(5,3) × C(5,4) = 50; um comum, 2 × C(5,2) × C(4,4) = 20; dois comuns, impossível, pois sobrariam só 3 sabores de pirulito. Soma: 70. Total: 60 + 70 = 130 tipos.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...base, id: 'disc_unesp_2019_q25', topicId: 'por_lit_classica_barroca', subject: 'Português',
    topic: 'Vanitas e memento mori: pintura e Barroco',
    prompt: 'Examine a pintura do artista holandês Pieter Claesz (1597-1661) (Vanitas, 1625. www.franshalsmuseum.nl) e a tradução da expressão latina Memento mori: “Lembra-te de que morrerás.” (Renzo Tosi (org.). Dicionário de sentenças latinas e gregas, 2010.)',
    figures: fig(25, 'Natureza-morta escura com caveira, vela acesa e gasta em um castiçal, papéis, relógio de bolso aberto, flor caída e noz sobre uma mesa'),
    subItems: [
      { letter: 'a', prompt: 'Além da caveira, que outro elemento retratado na pintura de Pieter Claesz alude à expressão Memento mori? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Tendo em vista o contexto de sua produção, a temática explorada pela pintura remete mais diretamente a qual escola literária? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: basta um: a vela, que se consome e vai se apagar, como a vida; a flor cortada, cuja beleza logo murcha; o relógio, que marca a passagem do tempo rumo à morte.',
      'Item b: ao Barroco, do século XVII, época da pintura. A escola explora a brevidade da vida, a vaidade dos bens terrenos e a consciência da morte, em tensão com o desejo de aproveitar o mundo, em um contexto marcado pela religiosidade da Reforma e da Contrarreforma. O contraste de claro e escuro também é barroco. Em português, o tema aparece em Gregório de Matos.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2019_q26', topicId: 'por_lit_modernismo', subject: 'Português',
    topic: 'Bandeira, “Poema tirado de uma notícia de jornal”: lírica e narrativa', prompt: joao,
    subItems: [
      { letter: 'a', prompt: 'Cite uma característica distintiva da poesia lírica que não se encontra nesse poema.' },
      { letter: 'b', prompt: 'Cite três elementos que evidenciam o caráter narrativo desse poema.' },
    ],
    modelAnswer: [
      'Item a: a subjetividade: não há um eu lírico em 1ª pessoa que expresse emoções. O poema conta o fato em 3ª pessoa, de modo objetivo.',
      'Item b: três entre: personagem (João Gostoso); narrador em 3ª pessoa; espaço (morro da Babilônia, bar, Lagoa Rodrigo de Freitas); tempo (“Uma noite”, “depois”); enredo, com ações em sequência no pretérito perfeito (chegou, bebeu, cantou, dançou, atirou-se, morreu) e desfecho.',
    ],
    suggestedMinutes: 7,
  },
  {
    ...base, id: 'disc_unesp_2019_q27', topicId: 'por_texto', subject: 'Português',
    topic: 'Bandeira, “Poema tirado de uma notícia de jornal”: linguagem jornalística', prompt: joao,
    subItems: [
      { letter: 'a', prompt: 'De que modo o fato de morar “num barracão sem número” contribui para a caracterização de João Gostoso?' },
      { letter: 'b', prompt: 'Cite dois elementos da linguagem jornalística presentes no poema.' },
    ],
    modelAnswer: [
      'Item a: reforça a pobreza e a exclusão social da personagem, que vive em moradia precária, e também seu anonimato: sem endereço formal, João é uma pessoa invisível para a cidade, conhecida só pelo apelido.',
      'Item b: dois entre: relato objetivo, em 3ª pessoa, sem comentário nem emoção; as informações básicas da notícia (quem, o quê, quando, onde); nomes precisos de lugares; ocupação e moradia da personagem; linguagem direta e concisa; título que indica a origem jornalística.',
    ],
    suggestedMinutes: 7,
  },
  {
    ...base, id: 'disc_unesp_2019_q28', topicId: 'por_norma_culta', subject: 'Português',
    topic: 'Bandeira: regência e ruptura modernista', prompt: joao,
    subItems: [
      { letter: 'a', prompt: 'Em que verso se verifica um desvio em relação à norma-padrão da língua escrita (mas recorrente na língua oral)? Reescreva o verso, corrigindo esse desvio.' },
      { letter: 'b', prompt: 'Cite duas características, uma de natureza temática e outra de natureza formal, que afastam esse poema da tradição parnasiano-simbolista.' },
    ],
    modelAnswer: [
      'Item a: no 2º verso, “Uma noite ele chegou no bar Vinte de Novembro”. Correção: “Uma noite ele chegou ao bar Vinte de Novembro”. Na norma-padrão, o verbo “chegar” rege a preposição “a” para indicar destino.',
      'Item b: temática: o cotidiano e uma personagem popular e pobre, em vez de temas elevados, clássicos ou espirituais. Formal (basta uma): versos livres, sem métrica regular; versos brancos, sem rima; linguagem coloquial e prosaica, em vez de vocabulário raro e formas fixas como o soneto.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2019_q29', topicId: 'por_texto', subject: 'Português',
    topic: 'Freud, “A transitoriedade”: tese e elipse verbal', prompt: freud,
    subItems: [
      { letter: 'a', prompt: 'Explique sucintamente a diferença entre a visão de Freud e a visão do jovem poeta sobre a transitoriedade do belo.' },
      { letter: 'b', prompt: 'Transcreva do segundo parágrafo uma oração em que a ocorrência de vírgula indica a supressão de um verbo. Identifique o verbo suprimido nessa oração.' },
    ],
    modelAnswer: [
      'Item a: para o jovem poeta, o fato de o belo acabar tira o seu valor e impede a alegria. Para Freud, é o contrário: por ser passageiro, o belo é raro e precioso, e a brevidade aumenta seu encanto.',
      'Item b: “a outra, à rebelião contra o fato constatado”. A vírgula marca a supressão do verbo “conduz” (forma de “conduzir”), presente na oração anterior: a outra conduz à rebelião.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2019_q30', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Freud, “A transitoriedade”: referentes e voz ativa', prompt: freud,
    subItems: [
      { letter: 'a', prompt: 'Identifique os referentes dos pronomes sublinhados (entre colchetes nos trechos citados) no primeiro e no quarto parágrafos.' },
      { letter: 'b', prompt: 'Reescreva o trecho “Era incomodado pelo pensamento de que toda aquela beleza estava condenada à extinção” (1º parágrafo) na voz ativa.' },
    ],
    modelAnswer: [
      'Item a: no 1º parágrafo, “lhe” refere-se ao jovem poeta (parecia a ele). No 4º parágrafo, “lhes” refere-se ao rosto e ao corpo humanos (acrescenta a eles mais um encanto).',
      'Item b: “O pensamento de que toda aquela beleza estava condenada à extinção incomodava-o.” Ou “... o incomodava” ou “... incomodava o poeta”. O agente da passiva vira sujeito, e “era incomodado”, no imperfeito, vira “incomodava”.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2019_q31', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'O Ateneu: família, internato e memória', prompt: ateneu,
    subItems: [
      { letter: 'a', prompt: 'Que relação o narrador estabelece entre a vida familiar e a vida no internato? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Por que razão o narrador chama de “eufemismo” os “felizes tempos”?' },
    ],
    modelAnswer: [
      'Item a: uma relação de oposição. A vida familiar é protegida e afetuosa, uma “estufa de carinho”, um “conchego placentário”. O internato é o mundo real, hostil e competitivo: exige “coragem para a luta” e é “um novo clima rigoroso”, a “verdadeira provação”. A passagem de um a outro destrói as ilusões da criança.',
      'Item b: porque a expressão suaviza uma realidade que não foi feliz. O passado também teve incertezas e decepções, e a saudade, “hipócrita”, o embeleza. Para o narrador, “a atualidade é a mesma em todas as datas”: mudam os desejos, não a condição humana.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2019_q32', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'O Ateneu: sujeitos e discurso indireto', prompt: ateneu,
    subItems: [
      { letter: 'a', prompt: 'Identifique os sujeitos dos verbos “houvesse” e “viesse”, sublinhados no segundo parágrafo.' },
      { letter: 'b', prompt: 'Transcreva o trecho “Vais encontrar o mundo, disse-me meu pai, à porta do Ateneu.” (1º parágrafo) para o discurso indireto.' },
    ],
    modelAnswer: [
      'Item a: o sujeito de “houvesse” (em “houvesse perseguido”) é “a mesma incerteza de hoje”. O sujeito de “viesse” é “a enfiada das decepções que nos ultrajam”, posposto ao verbo.',
      'Item b: “Meu pai disse-me, à porta do Ateneu, que eu iria encontrar o mundo.” Também se aceitam “ia encontrar” e “encontraria”. A 2ª pessoa (“vais”) passa à 1ª, porque o narrador é quem ouve, e o presente passa ao imperfeito ou ao futuro do pretérito.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2019_q33', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Medieval Monsters: proposta da exposição e seção “Aliens”', prompt: `Leia o texto para responder em português.\n\n${monsters}`,
    subItems: [
      { letter: 'a', prompt: 'De acordo com o primeiro parágrafo, qual é a justificativa para uma exposição de iluminuras de monstros da Idade Média atualmente? Qual é a proposta da exposição?' },
      { letter: 'b', prompt: 'O que os grupos sociais retratados na seção “Aliens” têm em comum? Qual era a consequência, na Idade Média, de se retratar esses grupos sociais como monstros?' },
    ],
    modelAnswer: [
      'Item a: os monstros cativavam a imaginação das pessoas na Idade Média e continuam a nos fascinar hoje. A proposta é explorar o complexo papel social dos monstros na Idade Média, com a coleção de manuscritos iluminados da Morgan.',
      'Item b: eram grupos marginalizados nas sociedades europeias (judeus, muçulmanos, mulheres, pobres e pessoas com deficiência). Retratá-los como monstros aumentava ainda mais sua exclusão: eles eram mais afastados e vistos como estranhos à sociedade.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2019_q34', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Medieval Monsters: seção “Wonders” e a sereia', prompt: `Leia o texto e observe a imagem para responder em português. A imagem é “Siren”, de Abus du monde (The abuses of the world), França, Rouen, c. 1510.\n\n${monsters}`,
    figures: fig(34, 'Iluminura de uma sereia com corpo de mulher, asas vermelhas, pernas de ave e cauda de peixe, com uma harpa, cercada por homens no mar'),
    subItems: [
      { letter: 'a', prompt: 'Com que função eram empregadas as iluminuras da seção “Wonders” na Idade Média? Qual era o efeito produzido sobre o público?' },
      { letter: 'b', prompt: 'Em que seção da exposição a imagem “Siren”, apresentada no texto, poderia estar localizada? Justifique sua resposta com base nas características dos grupos representados em cada seção.' },
    ],
    modelAnswer: [
      'Item a: tinham função ornamental (decorativa), de entretenimento ou de contemplação. O efeito era despertar no público maravilhamento e admiração reverente, com espanto (“marvel and awe”).',
      'Item b: na seção “Wonders”, que reúne belezas estranhas e anomalias assustadoras: a sereia é bela e, ao mesmo tempo, mistura mulher, ave e peixe e ameaça os homens. Também se justifica a seção “Aliens”, porque as mulheres estão entre os grupos marginalizados retratados como monstros, e a sereia é uma figura feminina perigosa.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2019_q35', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Medi-evil: monstros contemporâneos e os Blemmyae', prompt: `Leia o texto para responder em português. A imagem é “Blemmyae”, da Nurenberg Chronicle (1493).\n\n${medievil}`,
    figures: fig(35, 'Gravura de um ser humanoide sem cabeça, sentado, com olhos, nariz e boca no peito'),
    subItems: [
      { letter: 'a', prompt: 'De acordo com o texto, cite dois exemplos de monstros que ocorrem em obras contemporâneas.' },
      { letter: 'b', prompt: 'De acordo com o texto, que tipo de sensação os monstros Blemmyae despertam? Por que os Blemmyae podem ter sido a inspiração para a criação do Homem Pálido no filme O labirinto do fauno (2006)?' },
    ],
    modelAnswer: [
      'Item a: dois entre: Godzilla, no cinema; os zumbis da série The Walking Dead; os vampiros da série de livros Twilight (Crepúsculo). O Homem Pálido, de O labirinto do fauno, também serve.',
      'Item b: despertam repulsa, nojo (“disgusting”). Podem ter inspirado o Homem Pálido porque ambos são humanoides com partes do rosto fora do lugar: os Blemmyae não têm cabeça e trazem o rosto no peito; o Homem Pálido tem os olhos nas mãos, que são garras.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2019_q36', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Medi-evil: período, obras e quem “foge da norma”', prompt: `Leia os dois textos para responder em português.\n\n${medievil}\n\n${monsters}`,
    subItems: [
      { letter: 'a', prompt: 'De acordo com o texto “Medi-evil”, a exposição no Morgan Library and Museum abrange qual período histórico? Quantas obras compõem a exposição?' },
      { letter: 'b', prompt: 'No trecho do segundo parágrafo “Almost always from afar, the monster was a substitute for those perceived to stray from the norm”, os trechos sublinhados no caderno (“Almost always from afar” e “those perceived to stray from the norm”) podem se referir a que grupos sociais identificados no texto “Medieval Monsters: Terrors, Aliens, Wonders”? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: do século IX ao século XVI. São cerca de 70 obras.',
      'Item b: aos grupos da seção “Aliens”: judeus, muçulmanos, mulheres, pobres e pessoas com deficiência. “Almost always from afar” (quase sempre de longe) combina com judeus e muçulmanos, vistos como povos de fora, de outra origem e religião. “Those perceived to stray from the norm” (os que pareciam fugir da norma) vale para todos eles, marginalizados por não corresponder ao padrão da sociedade cristã europeia da época.',
    ],
    suggestedMinutes: 9,
  },
];

// Unesp 2025, 2ª fase (VNSP2404): as 36 discursivas dos dois dias, com
// respostas-modelo escritas e calculadas do zero. Do cartum e do poema de João
// Cabral, ainda protegidos, o enunciado traz só os trechos cobrados.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unesp/2025/2fase/UNESP2025_2fase_';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unesp-2025/q${String(n).padStart(2, '0')}.webp`), alt }];
const dia1 = { board: 'Unesp / Vunesp', year: 2025, sourceUrl: `${SRC}prova.pdf` } as const;
const dia2 = { board: 'Unesp / Vunesp', year: 2025, sourceUrl: `${SRC}2dia_prova.pdf` } as const;

const ferrageiro = 'A questão se baseia no poema “O ferrageiro de Carmona”, de João Cabral de Melo Neto, publicado em Crime na Calle Relator (1987). O poema completo está no caderno oficial. Nele, um ferrageiro da cidade espanhola de Carmona fala de um balcão com o eu lírico. A 1ª estrofe começa assim: “Um ferrageiro de Carmona / que me informava de um balcão: / ‘Aquilo? É de ferro fundido, / foi a fôrma que fez, não a mão.’” Ele diz que só trabalha em ferro forjado, “corpo a corpo com ele”, até dobrá-lo; o fundido “é sem luta, / é só derramá-lo na fôrma”. 4ª estrofe: “Existe grande diferença / do ferro forjado ao fundido; / é uma distância tão enorme / que não pode medir-se a gritos.” Depois, cita as flores de ferro da torre Giralda, em Sevilha. 6ª estrofe: “Pois aquilo é ferro forjado. / Flores criadas numa outra língua. / Nada têm das flores de fôrma / moldadas pelas das campinas.” 7ª estrofe: “Dou-lhe aqui humilde receita, / ao senhor que dizem ser poeta: / o ferro não deve fundir-se / nem deve a voz ter diarreia.”';
const marton = 'Trecho do ensaio “O eterno retorno do mesmo: tese cosmológica ou imperativo ético?”, da filósofa brasileira Scarlett Marton, que cita Nietzsche. [1º parágrafo, citação] “E se um dia ou uma noite um demônio se esgueirasse em tua mais solitária solidão e te dissesse: ‘Esta vida, assim como tu a vives agora e como a viveste, terás de vivê-la ainda uma vez e ainda inúmeras vezes; [...] e do mesmo modo este instante e EU próprio. A eterna ampulheta da existência será sempre virada outra vez — e tu com ela, poeirinha da poeira!’ — Não te lançarias ao chão e rangerias os dentes e amaldiçoarias o demônio que te falasse assim? Ou viveste alguma vez um instante descomunal, em que lhe responderias: ‘TU és um deus, e nunca ouvi nada mais divino!’.” [2º parágrafo, citação] “Se esse pensamento adquirisse poder sobre ti, assim como tu és, ele te transformaria e talvez te triturasse; a pergunta, diante de tudo e de cada coisa: ‘Quero isto ainda uma vez e ainda inúmeras vezes?’ pesaria como o mais pesado dos pesos sobre teu agir! [...]” [3º parágrafo, da filósofa] “Assim escreve Nietzsche na Gaia ciência. [...] Afinal, o que ele provocaria em nós? Constituiria motivo de júbilo ou razão de desespero? Diante dele, como nos comportaríamos? Nós nos lançaríamos ao chão e rangeríamos os dentes? Ou abençoaríamos como portador da boa nova quem dele nos falasse? Mas qualquer atitude que viéssemos a adotar não nos libertaria do fardo que, desde então, pesaria sobre nosso agir.” (Adauto Novaes (org.). Ética, 2007. Adaptado.)';
const quincas = 'Leia os dois primeiros capítulos do romance Quincas Borba, de Machado de Assis.\n\nCapítulo I\nRubião fitava a enseada, — eram oito horas da manhã. Quem o visse, com os polegares metidos no cordão do chambre, à janela de uma grande casa de Botafogo, cuidaria que ele admirava aquele pedaço de água quieta; mas, em verdade, vos digo que pensava em outra coisa. Cotejava o passado com o presente. Que era, há um ano? Professor. Que é agora? Capitalista. Olha para si, para as chinelas (umas chinelas de Túnis, que lhe deu recente amigo, Cristiano Palha), para a casa, para o jardim, para a enseada, para os morros e para o céu; e tudo, desde as chinelas até o céu, tudo entra na mesma sensação de propriedade.\n— Vejam como Deus escreve direito por linhas tortas, pensa ele. Se mana Piedade tem casado com Quincas Borba, apenas me daria uma esperança colateral. Não casou; ambos morreram, e aqui está tudo comigo; de modo que o que parecia uma desgraça...\n\nCapítulo II\nQue abismo que há entre o espírito e o coração! O espírito do ex-professor, vexado daquele pensamento, arrepiou caminho, buscou outro assunto, uma canoa que ia passando; o coração, porém, deixou-se estar a bater de alegria. Que lhe importa a canoa nem o canoeiro, que os olhos de Rubião acompanham, arregalados? Ele, coração, vai dizendo que, uma vez que a mana Piedade tinha de morrer, foi bom que não casasse; podia vir um filho ou uma filha... — Bonita canoa! — Antes assim! — Como obedece bem aos remos do homem! — O certo é que eles estão no céu!';
const clima = 'Leia o texto para responder em português. “[1º parágrafo] In 2022, the United Nations High Commissioner for Refugees reported that weather-related events had displaced approximately 21.5 million people worldwide each year between 1999 and 2019, more than twice the number of people displaced by conflict and violence. These extreme weather events affect substantially the ability of low-income, rural, and Indigenous individuals to remain in their homes, which can compel them to migrate. [2º parágrafo] Extreme weather events also damage ecological and social systems and affect water availability, food access, and rates of endemic diseases (such as acute respiratory tract infections, diarrhea, measles, and malaria) for people who do not migrate. The World Health Organization estimates that by 2050, global climate change will cause approximately 250 000 additional deaths per year due to malnutrition, heat-related illness, and malaria. It is anticipated that in under-resourced countries, adequate health care and infrastructure will be most adversely affected.” (Michael Méndez et al. https://jamanetwork.com, 05.02.2024. Adaptado.)';
const caravaggio = 'Leia o texto “Caravaggio’s lost masterpiece” para responder em português. “[1º parágrafo] In 2024, on May 27, ‘Ecce Homo’ — Latin for ‘watch the man’ — is shown in public for the first time since Michelangelo Merisi, better known as Caravaggio, painted it four centuries ago. The painting, of Christ being exhibited before his crucifixion, spent all those years in private hands, and was eventually misattributed to an obscure artist rather than to the Italian Baroque master. [2º parágrafo] Only in 2021, when an auction house in Madrid put the scratched and worn-out work under the hammer with a starting bid of just €1,500 (US$1,627), did the city’s Prado National Museum call in experts to check its provenance. They were unanimous: this was a lost work by Caravaggio, whose paintings are prized for their rarity — barely 60 have survived — as much as for their quality. A British art collector bought ‘Ecce Homo’ for €36 million and has loaned the now-restored painting to the Prado until October 2024.” (Brooke Unger. https://view.e.economist.com, 27.05.2024. Adaptado.)';

export const unesp2025Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unesp_2025_q01', topicId: 'his_idade_antiga', subject: 'História',
    topic: 'Rômulo e Remo: mito e história em Roma',
    prompt: 'A imagem da prova mostra a escultura de bronze da Loba Capitolina, que amamenta os gêmeos Rômulo e Remo. (www.museicapitolini.org) “Mesmo hoje, a imagem de uma loba amamentando o bebê Rômulo e seu irmão gêmeo Remo simboliza as origens de Roma. A famosa estátua de bronze da cena é uma das obras mais copiadas e instantaneamente reconhecíveis da arte romana [...]. [2º parágrafo] Com essa imagem tão familiar, é fácil aceitar sem quaisquer restrições a história de Remo e Rômulo [...], e esquecer que se trata de uma das mais antigas ‘lendas históricas’ da fundação de qualquer cidade em qualquer era e em qualquer lugar do mundo. E, sem dúvida, trata-se de um mito ou de uma lenda, mesmo que os romanos a vejam, em termos amplos, como história.” (Mary Beard. SPQR: uma história da Roma Antiga, 2017.)',
    subItems: [
      { letter: 'a', prompt: 'Como um mito ou uma lenda se relacionam ao estudo da história?' },
      { letter: 'b', prompt: 'A partir da imagem e do excerto, explique a frase “trata-se de um mito ou de uma lenda, mesmo que os romanos a vejam, em termos amplos, como história” (2º parágrafo).' },
    ],
    modelAnswer: [
      'Item a: são fontes históricas. Não provam que os fatos narrados aconteceram, mas mostram valores, crenças, identidade e modo de explicar a origem da sociedade que os criou e transmitiu. O historiador os analisa criticamente e os compara com outras fontes, como a arqueologia.',
      'Item b: a narrativa tem elementos fantásticos, como a loba que amamenta os gêmeos, e não pode ser comprovada: para o historiador, é mito. Os romanos, porém, a tratavam como parte do próprio passado, porque ela explicava a fundação da cidade e legitimava sua grandeza. A repetição da imagem na arte e nos símbolos da cidade mantém viva essa versão.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q02', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'Independência na América hispânica: grupos e frustrações',
    prompt: '“Como uma caixa de Pandora, as lutas pela independência [na América hispânica] espalharam desejos e aspirações sociais que pediam soluções imediatas, mas que nem sempre eram fáceis de ser alcançadas. [...] Se, portanto, a independência aparece como uma frustração, como proclamaram tantos de seus protagonistas, é porque, antes de tudo, abriu a possibilidade de um desenlace diferente e despertou os sonhos adormecidos de muitos. [...] Os poderosos queriam tudo organizar e controlar. Os letrados, desencantados com a incapacidade de realizar seus sonhos, esqueceram que os processos históricos eram lentos, que o ritmo das mudanças não acompanhava a pressa dos atores sociais [...]. Os humildes também se desesperaram, pois sua vida continuava dominada pela pobreza e opressão e tratada com desdém e desrespeito.” (Maria Ligia Coelho Prado. América Latina no século XIX: tramas, telas e textos, 1999.)',
    subItems: [
      { letter: 'a', prompt: 'No contexto dos movimentos de independência na América hispânica, caracterize dois dos grupos citados no excerto: os “poderosos” e os “letrados”.' },
      { letter: 'b', prompt: 'Relacione e justifique duas afirmações do excerto: “a independência aparece como uma frustração” e “Os humildes também se desesperaram, pois sua vida continuava dominada pela pobreza e opressão”.' },
    ],
    modelAnswer: [
      'Item a: poderosos: a elite criolla, de grandes proprietários de terras, donos de minas e comerciantes, além de chefes militares. Queria autonomia política e liberdade de comércio, sem mudar a ordem social. Letrados: intelectuais, advogados, jornalistas e padres, influenciados pelo Iluminismo e pelo liberalismo, que projetavam repúblicas, cidadania e educação.',
      'Item b: a luta mobilizou indígenas, mestiços e negros com promessas de liberdade, terra e igualdade. Vencida a metrópole, o poder ficou com os criollos: o latifúndio e a exploração do trabalho continuaram, a escravidão durou décadas em vários países, e os pobres ficaram sem voto. A independência mudou o governo, mas não a estrutura social, e por isso frustrou quem esperava transformação.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q03', topicId: 'his_primeira_republica_vargas', subject: 'História',
    topic: 'Estado Novo: queima das bandeiras estaduais',
    prompt: '“Cerimônias cívicas foram realizadas a partir de meados da década [de 1930] e forneceram importantes pistas a respeito das questões políticas e ideológicas em jogo. Uma delas, a cerimônia cívica referente ao Dia da Bandeira após a decretação do Estado Novo [1937], foi exemplar. [...] Logo após a chegada do chefe da nação ao evento, teve lugar uma missa campal celebrada pelo cardeal Leme com a presença de irmandades e congregações católicas [...]. [2º parágrafo] As bandeiras estaduais hasteadas em 21 mastros foram retiradas por crianças das escolas públicas e substituídas pela bandeira nacional. As bandeiras estaduais foram queimadas em uma grande pira sob o som do Hino Nacional, entoado por coro de canto orfeônico regido por [Heitor] Villa-Lobos.” (Lúcia Maria Lippi Oliveira. “Os caminhos da centralização”. In: Edmar Bacha et al. (orgs.). 130 anos: em busca da República, 2019.)',
    subItems: [
      { letter: 'a', prompt: 'Cite dois elementos da cerimônia relatada no excerto que podem ser considerados característicos do Estado Novo (1937-1945).' },
      { letter: 'b', prompt: 'Identifique a simbologia do ritual mencionado no segundo parágrafo do excerto e explique sua relação com as mudanças políticas que o Brasil viveu após a chegada de Getúlio Vargas ao poder, em 1930.' },
    ],
    modelAnswer: [
      'Item a: bastam dois. Nacionalismo, com culto à bandeira e ao hino; grandes cerimônias cívicas como propaganda; exaltação do chefe da nação; aproximação com a Igreja Católica; mobilização de crianças e da escola na formação patriótica; uso do canto orfeônico e de artistas.',
      'Item b: queimar as bandeiras estaduais e erguer só a nacional simbolizava a vitória da unidade nacional sobre os regionalismos. Depois de 1930, Vargas centralizou o poder: enfraqueceu as oligarquias da República Velha, nomeou interventores nos estados e, em 1937, fechou o Congresso, extinguiu os partidos e reduziu a autonomia estadual.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q04', topicId: 'his_guerra_fria_contemporaneo', subject: 'História',
    topic: 'Afro-pessimismo e renascimento africano',
    prompt: '“No geral, a década de 1990 foi marcada por grande instabilidade no continente africano. Fora da África, inclusive no Brasil, o sentimento propagado pela mídia internacional [...] foi o de um ‘afro-pessimismo’ absurdo. Praticamente tudo o que se referia à África era abordado de forma negativa. [...] Ou seja, prevalecia a ideia de que os africanos eram incapazes de resolver seus próprios problemas. [...] Alguns aspectos que chamam a atenção no ‘renascimento africano’ são os seguintes: a) os problemas africanos só podem ser resolvidos pelos próprios africanos; b) é imperativo que se faça uma mudança cultural com valorização dos elementos culturais e civilizacionais africanos; c) é imperativo que seja realizada uma verdadeira transformação na perspectiva da política de gênero, com a necessária emancipação das mulheres; d) a mobilização da juventude africana é essencial para os destinos do continente; e) sem democracia dificilmente o continente avançará [...]; e f) a África deve buscar o desenvolvimento econômico de forma sustentável.” (Pio Penna Filho. “A África no século XXI”. CEBRI-Revista, nº 6, 2023.)',
    subItems: [
      { letter: 'a', prompt: 'Com base no excerto, cite dois motivos para ter havido, no plano internacional, um período de “afro-pessimismo” na década de 1990.' },
      { letter: 'b', prompt: 'Apresente dois pontos em comum entre os aspectos do “renascimento africano” citados no excerto e as propostas do movimento pan-africanista.' },
    ],
    modelAnswer: [
      'Item a: (1) a grande instabilidade do continente, com guerras civis e crises políticas, como o genocídio de Ruanda em 1994; (2) a cobertura da mídia internacional, que mostrava quase só o lado negativo e difundia a ideia, preconceituosa, de que os africanos não eram capazes de resolver seus problemas.',
      'Item b: (1) autonomia: os problemas africanos devem ser resolvidos por africanos, como o pan-africanismo defendia contra o colonialismo e a tutela externa. (2) valorização da cultura e das civilizações africanas, contra o racismo. Também vale a união dos povos africanos em torno do desenvolvimento do continente.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q05', topicId: 'geo_globalizacao_economica', subject: 'Geografia',
    topic: 'Cabo submarino Umoja: redes, espaços luminosos e opacos',
    prompt: '“O Google divulgou, em 23.05.2024, que criará o primeiro cabo submarino de fibra óptica ligando a África e a Oceania, batizado de Umoja — ‘unidade’, no idioma suaíli, língua falada por habitantes de alguns dos países por onde o cabo passará. A infraestrutura irá abranger uma distância de mais de 12.000 km, com a sua parte submarina instalada na porção sul do oceano Índico.” (https://tecnoblog.net. Adaptado.) No mapa, o cabo sai do Quênia, passa por Uganda, Ruanda, República Democrática do Congo, Zâmbia e Zimbábue até a África do Sul e, dali, cruza o Índico até a Austrália.',
    figures: fig(5, 'Mapa do cabo Umoja, do Quênia à África do Sul, por terra, e dali à Austrália, pelo oceano Índico'),
    subItems: [
      { letter: 'a', prompt: 'Identifique o que o projeto do Google busca oferecer ao ligar os continentes com um cabo de fibra óptica. Considerando aspectos socioeconômicos, escreva o nome do continente mais beneficiado por esse projeto.' },
      { letter: 'b', prompt: 'No contexto das redes geográficas, defina os conceitos de “espaços luminosos” e de “espaços opacos”.' },
    ],
    modelAnswer: [
      'Item a: conexão de internet mais rápida, estável e com maior capacidade para a transmissão de dados. O mais beneficiado é a África, onde o acesso à internet e a infraestrutura são mais precários.',
      'Item b: conceitos de Milton Santos. Espaços luminosos: áreas com alta densidade de técnica, informação e capital, bem conectadas às redes e atraentes para atividades modernas. Espaços opacos: áreas em que esses elementos são escassos ou ausentes, pouco integradas aos fluxos globais.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q06', topicId: 'geo_populacao_urbana_brasil', subject: 'Geografia',
    topic: 'Imigração japonesa, diáspora e xenofobia',
    prompt: '“O curta-metragem ‘Amarela’, escrito e dirigido pelo nipo-brasileiro André Hayato Saito, passa-se em São Paulo e é estabelecido durante a final da Copa do Mundo de 1998, entre Brasil e França. A protagonista é [...] uma adolescente nipo-brasileira que rejeita as tradições de sua família japonesa. A luta contra o sentimento de não pertencimento se aflora quando é confrontada por uma violência despercebida pela maioria. ‘Eu costumo falar sobre a questão de ser japonês demais para ser brasileiro e brasileiro demais para ser japonês. Sofri muito bullying sendo afirmado como ‘japinha’, ‘samurai’, ‘ninja’; e me sentia só, não me sentia visto’, diz Saito. ‘[...] O famoso ‘japonês é tudo igual’ é imensamente ofensivo e esses traumas reverberam até hoje.’” (https://bravo.abril.com.br, 14.05.2024. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Apresente o interesse econômico do Brasil pela migração japonesa no século XX e cite uma contribuição cultural dos imigrantes japoneses à sociedade brasileira.' },
      { letter: 'b', prompt: 'Defina “diáspora” e explique como ela pode se relacionar com episódios de xenofobia, como os relatados no excerto.' },
    ],
    modelAnswer: [
      'Item a: obter mão de obra para a lavoura, sobretudo a de café em São Paulo, a partir de 1908, depois do fim da escravidão e com a queda da imigração italiana. Contribuição (basta uma): culinária, como sushi e sashimi; artes marciais, como o judô; mangás e animês; técnicas de cultivo de hortaliças e frutas; festas como o Tanabata.',
      'Item b: é a dispersão de um povo para fora do território de origem, por motivos econômicos, políticos ou religiosos, com a manutenção de laços culturais. Por traços físicos ou costumes diferentes, seus descendentes podem ser tratados como estrangeiros mesmo no país em que nasceram e virar alvo de estereótipos e exclusão, como os apelidos relatados pelo diretor.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q07', topicId: 'geo_populacao_urbana_brasil', subject: 'Geografia',
    topic: 'Cidade de 15 minutos e rodoviarismo no Brasil',
    prompt: '“Em seu livro A revolução da proximidade, o urbanista colombiano Carlos Moreno define ‘a cidade policêntrica e multifuncional’ como a de ‘15 minutos’, ‘na qual os serviços essenciais estão acessíveis a um quarto de hora’, e lamenta ‘a onipresença de construções por todas as partes’, assim como ‘o espaço cedido ao automóvel como vetor fundamental do planejamento urbano há quase um século’. [...] A ideia é que os habitantes das cidades ‘possam satisfazer as suas seis necessidades essenciais (moradia, cuidado, educação, lazer, trabalho e suprimentos) em um espaço de tempo aceitável para a maioria das pessoas’.” (https://checamos.afp.com, 14.03.2023. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Sob o ponto de vista ambiental, cite e explique a contribuição que as cidades de “15 minutos” podem oferecer ao reduzir o uso de automóveis.' },
      { letter: 'b', prompt: 'Identifique e caracterize a política adotada na segunda metade do século XX que deu centralidade ao automóvel no território brasileiro.' },
    ],
    modelAnswer: [
      'Item a: menos emissão de poluentes. Com serviços perto de casa, os deslocamentos são feitos a pé ou de bicicleta; queima-se menos combustível fóssil, e caem as emissões de CO₂, que intensificam o efeito estufa, e de poluentes que prejudicam o ar. Também diminuem o ruído e a área asfaltada, o que atenua as ilhas de calor.',
      'Item b: o rodoviarismo, reforçado no governo de Juscelino Kubitschek (1956-1961), com o Plano de Metas. O Estado investiu na construção de rodovias, muitas a partir de Brasília, e atraiu montadoras estrangeiras. O transporte por caminhões e automóveis virou prioridade, enquanto ferrovias e transporte coletivo perderam investimento.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q08', topicId: 'geo_economica_brasil', subject: 'Geografia',
    topic: 'Patrimônio genético, conhecimento tradicional e Protocolo de Nagoia',
    prompt: '“O Brasil assinou um tratado que resguarda o patrimônio genético e os conhecimentos dos povos indígenas e das comunidades tradicionais. Com o tratado, adotado consensualmente por 176 países-membros da Organização Mundial de Propriedade Intelectual (OMPI), solicitantes de patentes são obrigados a divulgar o acesso a recursos genéticos e a conhecimentos tradicionais associados necessários a suas invenções. É o caso das indústrias farmacêuticas, que terão de informar, durante o processo de patente de um novo medicamento, que aquela fórmula foi elaborada, por exemplo, a partir de substância extraída de uma planta típica de uma região amazônica ou de qualquer outro bioma do mundo. [...]” (www.cartacapital.com.br, 24.05.2024. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Cite um exemplo de recurso genético e apresente a característica territorial do Brasil a qual explica o interesse do país em ser signatário do tratado referido no excerto.' },
      { letter: 'b', prompt: 'Mencione um dos objetivos relacionados à proposta de resguardar recursos genéticos e conhecimentos tradicionais na fabricação de produtos. Identifique o acordo internacional — estabelecido em 2010, na 10ª Conferência das Partes das Nações Unidas (COP 10) da Convenção sobre Diversidade Biológica (CDB) — que guarda relação com a problemática discutida pelo excerto.' },
    ],
    modelAnswer: [
      'Item a: exemplo (basta um): sementes, plantas medicinais, microrganismos, o veneno da jararaca, frutos como o cupuaçu e o açaí. O Brasil tem território extenso, em grande parte tropical, com vários biomas e uma das maiores biodiversidades do planeta.',
      'Item b: objetivo (basta um): combater a biopirataria; repartir de forma justa os lucros com os povos que detêm o conhecimento; reconhecer a origem do recurso. O acordo é o Protocolo de Nagoia.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q09', topicId: 'fil_origem_pre_socraticos', subject: 'Filosofia',
    topic: 'Origem da filosofia: Grécia ou condição humana',
    prompt: 'Texto 1: “Quando nasce em Mileto, a filosofia está enraizada nesse pensamento político cujas preocupações fundamentais traduz e do qual tira uma parte de seu vocabulário. [...] Desde Parmênides, encontrou seu caminho próprio; explora um domínio novo, coloca problemas que só a ela pertencem. [...] Para resolver as dificuldades teóricas, [...] que o próprio progresso de seus processos fazia surgir, a filosofia teve de forjar para si uma linguagem, elaborar seus conceitos, edificar uma lógica, construir sua própria racionalidade.” (Jean-Pierre Vernant. As origens do pensamento grego, 2002.) Texto 2: “[...] ‘Quem ou que povo ‘inventou’ a filosofia?’ Fenômenos como música, filosofia ou arquitetura nascem em regiões particulares, mas, devido ao caráter pluriversal da realidade, as produções humanas ocorrem em diversas regiões do mundo enfrentando problemas e demandas comuns. [...] O meu ponto de vista é que as reflexões filosóficas são, em certa medida, ‘congênitas’ à própria ‘condição humana’.” (Renato Noguera. O ensino de filosofia e a lei 10.639, 2014.)',
    subItems: [
      { letter: 'a', prompt: 'Qual é a temática filosófica que relaciona os textos 1 e 2? Como essa temática é abordada em cada um desses textos?' },
      { letter: 'b', prompt: 'Explique o seguinte ponto de vista de Renato Noguera: “as reflexões filosóficas são, em certa medida, ‘congênitas’ à própria ‘condição humana’”. Como esse ponto de vista do texto 2 se reflete no texto 1?' },
    ],
    modelAnswer: [
      'Item a: a origem da filosofia. O texto 1 a situa na Grécia, em Mileto, ligada ao pensamento político da pólis, e mostra como ela criou linguagem e lógica próprias. O texto 2 recusa a ideia de um único povo inventor: a filosofia surge em várias regiões do mundo.',
      'Item b: “congênitas” quer dizer que nascem com o ser humano: em toda sociedade, as pessoas se perguntam sobre a vida, o mundo, a morte e a justiça. Visto assim, o texto 1 descreve uma das formas da filosofia, a grega: ela também nasceu de problemas concretos de uma comunidade, os da vida política, e ali ganhou conceitos e racionalidade próprios, sem ser a única possível.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q10', topicId: 'fil_etica_politica_contemporanea', subject: 'Filosofia',
    topic: 'Virada linguística e jogos de linguagem em Wittgenstein',
    prompt: 'Texto 1: “Designa-se ‘virada linguística’ o paradigma pelo qual a investigação dos problemas filosóficos é indissociável de um exame da estrutura lógica ou discursiva que os enuncia. A tradição filosófica poderia ser dividida em três grandes períodos: (i) um primeiro, dedicado ao estudo de questões sobre o Ser [...]; (ii) um segundo, no qual a pergunta pela essência da realidade deveria ser precedida por uma crítica da certeza e da extensão de nosso conhecimento; (iii) com a virada linguística, um terceiro momento, pelo qual o exame do real e da maneira que o conhecemos exigiria antes uma análise lógico-linguística.” (Evaldo Sampaio. “A virada linguística e os dados imediatos da consciência”, 2017. Adaptado.) Texto 2: “A linguagem — diz o ‘segundo Wittgenstein’ — funciona em seus usos, não cabendo, portanto, indagar sobre os significados das palavras, mas sobre suas funções práticas. Estas são múltiplas e variadas [...]. O correntemente chamado linguagem é, na verdade, um conjunto de ‘jogos de linguagem’, entre os quais poderiam ser citados seus empregos para indagar, consolar, indignar-se, ou descrever. [...] O que se pode dizer que existe são certas semelhanças, ou, nas palavras do próprio Wittgenstein, certo ‘ar de família’.” (Armando Mora D’Oliveira. “Vida e obra”. In: Ludwig Wittgenstein. Investigações filosóficas, 1999.)',
    subItems: [
      { letter: 'a', prompt: 'De acordo com a “virada linguística” citada no texto 1, como a linguagem se relaciona à filosofia? Qual a implicação filosófica da “virada linguística”?' },
      { letter: 'b', prompt: 'A partir do texto 2, o que são os “jogos de linguagem” formulados por Wittgenstein? Como os “jogos de linguagem” contribuem para a “virada linguística”?' },
    ],
    modelAnswer: [
      'Item a: a linguagem deixa de ser só instrumento e passa a ser o centro da filosofia: não há como tratar um problema filosófico sem examinar a linguagem que o formula. Implicação: antes de perguntar o que é a realidade ou como a conhecemos, é preciso fazer uma análise lógico-linguística dessas perguntas.',
      'Item b: são os diferentes usos da linguagem em situações concretas, cada um com suas regras: perguntar, consolar, descrever. Não têm uma essência comum, só semelhanças, um “ar de família”. Contribuem ao mostrar que o significado depende do uso: os problemas filosóficos devem ser examinados a partir de como as palavras funcionam na prática.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q11', topicId: 'fil_etica_politica_contemporanea', subject: 'Filosofia',
    topic: 'Walter Benjamin: reprodutibilidade técnica e IA na arte',
    prompt: 'Texto 1: “Com a invenção da fotografia no século XIX, a relação entre arte e técnica entra numa nova fase, pois se até então o processo de reprodução da imagem se dava por meios artesanais, com a fotografia eles se tornam essencialmente mecânicos. [...] A fotografia abala um a um os pressupostos da autoridade da tradição: no lugar da existência única do original, possibilita a reprodução serial da imagem, substituindo a autenticidade pela repetibilidade da cópia. Ao conquistar para si um lugar próprio entre os procedimentos artísticos, com a fotografia e sobretudo com o cinema, a reprodutibilidade técnica engendra um novo tipo de arte.” (Taisa Palhares. “Walter Benjamin: teoria da arte e reprodutibilidade técnica”, 2008. Adaptado.) Texto 2: “[...] Na arte, a IA tem sido usada para criar novas formas de expressão, gerar conteúdo e até mesmo ajudar artistas a automatizar o processo de criação. A tecnologia está sendo usada para criar novas formas de arte e aumentar a eficiência na produção [...], em um ritmo mais rápido e com menos esforço físico.” (Paulo Varella. “Como inteligência artificial pode dominar o mercado de arte?”, 2023. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'O que é a noção de reprodutibilidade técnica, apresentada no texto 1? Qual área da filosofia discute essa noção?' },
      { letter: 'b', prompt: 'Como a noção apresentada no texto 1 é atualizada pela Inteligência Artificial? Qual é o impacto dessa atualização na reflexão filosófica sobre arte?' },
    ],
    modelAnswer: [
      'Item a: é a possibilidade de copiar a obra em série por meios mecânicos, como a fotografia e o cinema. A existência única do original, sua autenticidade, dá lugar à repetição da cópia; Benjamin chama isso de perda da aura. A área é a estética, a filosofia da arte.',
      'Item b: a IA não só copia imagens: gera obras novas de forma automática, a partir de um grande volume de obras já existentes. A técnica avança da reprodução para a própria criação. Isso reabre questões como: quem é o autor, a pessoa ou a máquina? O que é originalidade e criatividade? O que faz de algo uma obra de arte?',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q12', topicId: 'fil_aristoteles', subject: 'Filosofia',
    topic: 'Aristóteles: ética das virtudes e justo meio',
    prompt: 'Texto 1: “Segundo o próprio Aristóteles, ‘nosso objetivo é tornar-nos homens bons, ou alcançar o grau mais elevado do bem humano. Este bem é a felicidade; e a felicidade consiste na atividade da alma de acordo com a virtude’ (Ética a Nicômaco, I). Uma das principais contribuições da ética aristotélica é sua famosa tese, segundo a qual a virtude está no meio.” (Danilo Marcondes. Iniciação à história da filosofia, 2010. Adaptado.) Texto 2: “A excelência moral, então, é uma disposição da alma relacionada com a escolha de ações e emoções, disposição esta consistente num meio termo (o meio termo relativo a nós) determinado pela razão [...]. Trata-se de um estado intermediário, porque nas várias formas de deficiência moral há falta ou excesso do que é conveniente tanto nas emoções quanto nas ações, enquanto a excelência moral encontra e prefere o meio termo.” (Aristóteles. Ética a Nicômacos, 1985.)',
    subItems: [
      { letter: 'a', prompt: 'Como é denominada a ética desenvolvida por Aristóteles? Qual é o objetivo dessa ética?' },
      { letter: 'b', prompt: 'Com base no texto 2, explique a noção aristotélica de justo meio. Como o indivíduo pode usar essa noção na avaliação de sua própria conduta moral?' },
    ],
    modelAnswer: [
      'Item a: ética das virtudes, também chamada eudaimônica ou teleológica (voltada para um fim). O objetivo é a felicidade (eudaimonia), o bem mais alto do ser humano, alcançada pela prática das virtudes.',
      'Item b: é o ponto de equilíbrio, indicado pela razão, entre dois vícios: a falta e o excesso. A coragem, por exemplo, fica entre a covardia e a temeridade. A pessoa pode examinar se, naquela situação, agiu ou sentiu de menos ou de mais e corrigir a conduta. O meio termo é relativo a cada um e às circunstâncias, e vira hábito com o exercício.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q13', topicId: 'bio_codigo_genetico_sintese', subject: 'Biologia',
    topic: 'Código genético: transcrição, tradução e mutação silenciosa',
    prompt: 'A figura ilustra uma parte do diagrama do código genético, que indica a correspondência entre alguns códons de RNA mensageiro e alguns aminoácidos. Os sentidos das setas, do centro para a periferia, indicam a sequência de leitura da primeira para a última base nitrogenada que compõem um códon no RNA mensageiro. Correspondências mostradas: UUU e UUC, fenilalanina; UUA e UUG, leucina; UCU, UCC, UCA e UCG, serina; UAU e UAC, tirosina; UAA e UAG, parada; UGU e UGC, cisteína; UGA, parada; UGG, triptofano. (www.genome.gov)',
    figures: fig(13, 'Quarto de círculo do código genético com os códons iniciados por U e os aminoácidos correspondentes'),
    subItems: [
      { letter: 'a', prompt: 'Em que local de uma célula procariótica ocorre a transcrição do RNA mensageiro? Qual estrutura celular realiza a tradução de uma molécula de RNA mensageiro?' },
      { letter: 'b', prompt: 'Um gene é constituído pela sequência de bases nitrogenadas ATAAGGAAGACAACT. Qual sequência de aminoácidos na proteína é expressada por esse gene? Por que uma mutação gênica por substituição de uma única base nitrogenada pode não ser detectada pela simples análise da sequência de aminoácidos na proteína expressa por esse gene mutante?' },
    ],
    modelAnswer: [
      'Item a: no citoplasma, na região do nucleoide, porque não há núcleo delimitado. A tradução é feita pelo ribossomo.',
      'Item b: RNAm: UAU UCC UUC UGU UGA. Sequência: tirosina, serina, fenilalanina, cisteína; UGA é códon de parada. O código genético é degenerado: um mesmo aminoácido pode ser codificado por mais de um códon. Se a troca gerar um códon sinônimo (UAU por UAC, por exemplo), a proteína continua igual: é uma mutação silenciosa.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q14', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Imunidade: célula dendrítica, linfócitos T e B',
    prompt: '“Em termos simplificados, quando o seu corpo é invadido por um organismo estranho, as células dendríticas tomam um pedaço dele e o exibem aos linfócitos T auxiliares. Se um antígeno for percebido como estranho, isso estimulará uma reação mista de leucócitos que resulta em uma inflamação envolvendo os linfócitos T, os linfócitos B e outras células do sistema imunológico. Pouco a pouco, porém, evidências mostraram que os linfócitos T e os linfócitos B recebem um tremendo auxílio de outras células, das quais dependem.” (Matt Richtel. Imune: a extraordinária história de como o organismo se defende das doenças, 2019. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Em qual tecido humano os linfócitos têm origem? Em que estrutura da célula dendrítica o “pedaço” de um antígeno é exibido aos linfócitos T?' },
      { letter: 'b', prompt: 'Por que o estímulo dos linfócitos T auxiliares (ou CD4) sobre os linfócitos B permite o combate efetivo ao antígeno? Por que a ativação desses linfócitos B confere uma imunidade prolongada contra o antígeno?' },
    ],
    modelAnswer: [
      'Item a: no tecido hematopoiético, na medula óssea vermelha. O fragmento é exibido na membrana plasmática da célula dendrítica, ligado a proteínas do complexo de histocompatibilidade (MHC).',
      'Item b: estimulados, os linfócitos B se multiplicam e se diferenciam em plasmócitos, que produzem anticorpos específicos; estes se ligam ao antígeno, o neutralizam e facilitam a fagocitose. Parte dos linfócitos B vira célula de memória, que dura anos e responde mais rápido e com mais anticorpos em um novo contato.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q15', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Genes ligados: crossing-over e mapa genético',
    prompt: 'A figura mostra o mapa genético de um roedor macho em que os genes autossômicos para a cor e a forma do pelo encontram-se ligados. Os alelos B e b condicionam que o pelo seja preto e branco, respectivamente. Os alelos L e ℓ condicionam que o pelo seja ondulado e liso, respectivamente. Um dos cromossomos homólogos tem B e ℓ; o outro, b e L. A distância entre os genes é de 32 UR (unidades de recombinação).',
    figures: fig(15, 'Par de cromossomos homólogos: um com os alelos B e ℓ, outro com b e L, separados por 32 UR'),
    subItems: [
      { letter: 'a', prompt: 'Quantos espermatozoides com genótipos diferentes podem ser formados a partir de uma célula germinativa nesse macho? Em qual fase da meiose se inicia o crossing-over em uma célula em divisão?' },
      { letter: 'b', prompt: 'Qual a porcentagem esperada de gametas com genótipo bL produzidos por esse macho? Qual a probabilidade de o cruzamento desse roedor macho com uma fêmea duplo-homozigota recessiva gerar um filhote macho de pelos brancos e lisos?' },
    ],
    modelAnswer: [
      'Item a: quatro, se houver crossing-over entre os genes: Bℓ, bL (parentais), BL e bℓ (recombinantes). Sem ele, seriam só dois. O crossing-over ocorre na prófase I (paquíteno).',
      'Item b: 32 UR correspondem a 32% de recombinantes: 16% BL e 16% bℓ. Os parentais somam 68%: 34% Bℓ e 34% bL. Resposta: 34%. Para nascer bbℓℓ, o macho deve fornecer bℓ: 16%. A chance de ser macho é 1/2: 0,16 × 0,5 = 0,08 = 8%.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q16', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Sal leve: densidade, solubilidade e fórmula centesimal',
    prompt: 'Informações sobre dois sais de metais alcalinos. NaCl: massa molar 58,5 g/mol; densidade 2,17 g/cm³ a 20 ºC; solubilidade 358 g/L a 20 ºC. KCl: massa molar 74,5 g/mol; densidade 1,98 g/cm³ a 20 ºC; solubilidade 347 g/L a 20 ºC. O “sal leve” ou “sal light” é uma mistura constituída por 50% de NaCl e 50% de KCl, porcentagens expressas em massa. As informações nutricionais sobre esse “sal leve” indicam que uma porção de 1 g da mistura contém 196 mg de sódio e 260 mg de potássio. Massas molares (g/mol): Cl = 35,5; K = 39.',
    subItems: [
      { letter: 'a', prompt: 'Calcule a densidade do “sal leve”. Com base nos dados de solubilidade apresentados, mostre por cálculos se uma solução preparada pela dissolução de 20 g desse sal em água a 20 ºC, com o volume completado até 50 mL, apresentará ou não corpo de fundo.' },
      { letter: 'b', prompt: 'Escreva a fórmula centesimal do cloreto de potássio. Demonstre, apresentando os cálculos, que a massa de potássio presente em 1 g de “sal leve” é aproximadamente igual a 260 mg, como consta de suas informações nutricionais.' },
    ],
    modelAnswer: [
      'Item a: em 1 g há 0,5 g de cada sal. Volume: 0,5/2,17 + 0,5/1,98 ≈ 0,230 + 0,253 = 0,483 cm³. d = 1/0,483 ≈ 2,07 g/cm³. Em 20 g há 10 g de cada sal em 0,050 L: 200 g/L de NaCl (menos que 358) e 200 g/L de KCl (menos que 347). Pelos dados da tabela, tudo se dissolve: não há corpo de fundo.',
      'Item b: K: 39/74,5 ≈ 52,3%; Cl: 35,5/74,5 ≈ 47,7%. Fórmula centesimal: K 52,3% Cl 47,7%. Em 1 g de sal leve há 0,5 g de KCl: 0,5 × 0,523 ≈ 0,26 g = 260 mg de potássio.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q17', topicId: 'qui_oxirreducao', subject: 'Química',
    topic: 'Dicromato e tiossulfato: oxirredução e balanceamento',
    prompt: 'Resíduos de laboratório contendo íons dicromato (Cr₂O₇²⁻) são muito prejudiciais ao ambiente por serem extremamente tóxicos. Um caminho para remover esse íon dos efluentes envolve sua transformação em óxido de cromo(III), substância pouco tóxica, que pode ser purificada, armazenada e utilizada em outras aplicações. Etapa 1: reação de íons dicromato com íons tiossulfato em meio ácido, equação não balanceada: _ Cr₂O₇²⁻(aq) + _ S₂O₃²⁻(aq) + _ H⁺(aq) → _ Cr³⁺(aq) + _ SO₄²⁻(aq) + _ H₂O(l). Etapa 2: precipitação dos íons Cr³⁺ sob a forma de Cr(OH)₃(s), por adição de solução básica. Etapa 3: filtração e secagem do hidróxido de cromo(III), seguido da decomposição do sólido, por aquecimento em forno a 600 ºC, formando óxido de cromo(III) sólido, Cr₂O₃(s), e água no estado gasoso.',
    subItems: [
      { letter: 'a', prompt: 'Determine a variação do número de oxidação do elemento enxofre na reação da etapa 1. Com base nessa variação, identifique se esse elemento atuou como oxidante ou redutor.' },
      { letter: 'b', prompt: 'Escreva as equações químicas balanceadas da reação que ocorre na etapa 1 e da reação que ocorre na etapa 3, utilizando os menores números inteiros possíveis para os coeficientes estequiométricos.' },
    ],
    modelAnswer: [
      'Item a: no S₂O₃²⁻, o Nox médio do S é +2; no SO₄²⁻, +6. Aumento de 4 unidades: o enxofre perdeu elétrons, sofreu oxidação e atuou como redutor.',
      'Item b: cada Cr₂O₇²⁻ recebe 6 elétrons (2 Cr de +6 a +3) e cada S₂O₃²⁻ cede 8: proporção 4 : 3. Etapa 1: 4 Cr₂O₇²⁻ + 3 S₂O₃²⁻ + 26 H⁺ → 8 Cr³⁺ + 6 SO₄²⁻ + 13 H₂O. Conferência das cargas: –8 – 6 + 26 = +12 e +24 – 12 = +12. Etapa 3: 2 Cr(OH)₃(s) → Cr₂O₃(s) + 3 H₂O(g).',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q18', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Geranial, neral e geraniol: isomeria e esterificação',
    prompt: 'Analise as fórmulas estruturais. O geranial e o neral têm a mesma cadeia, (CH₃)₂C=CH–CH₂–CH₂–C(CH₃)=CH–CHO, e diferem na posição dos grupos em torno da dupla ligação vizinha ao grupo –CHO. O geraniol tem a cadeia do geranial, com –CH₂OH no lugar de –CHO.',
    figures: fig(18, 'Fórmulas estruturais do geranial, do neral e do geraniol'),
    subItems: [
      { letter: 'a', prompt: 'Identifique o tipo de isomeria existente entre o geranial e o neral e cite a função orgânica oxigenada presente nessas duas substâncias.' },
      { letter: 'b', prompt: 'Escreva a fórmula estrutural que representa o produto orgânico formado pela reação do geraniol com um ácido carboxílico genericamente representado por R-COOH. Identifique o tipo de reação que ocorre entre o geraniol e o ácido carboxílico R-COOH.' },
    ],
    modelAnswer: [
      'Item a: isomeria geométrica (cis-trans, ou E-Z), por causa da dupla ligação C=C com grupos diferentes em cada carbono. A função é aldeído.',
      'Item b: R–CO–O–CH₂–CH=C(CH₃)–CH₂–CH₂–CH=C(CH₃)₂, um éster. A reação é a esterificação, uma condensação que também forma água.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q19', topicId: 'fis_cinematica', subject: 'Física',
    topic: 'Avião: aceleração na decolagem e consumo em cruzeiro',
    prompt: 'Em aviação há algumas velocidades típicas. Velocidade V₁: velocidade máxima, durante a corrida para decolagem, para a decisão do piloto de decolar ou desistir da decolagem. Velocidade de cruzeiro (V_cruz): velocidade constante em que uma aeronave opera durante a maior parte do voo. Considere que, para uma aeronave de grande porte com dois motores decolar de um aeroporto, cuja pista de decolagem tem 1.750 m de comprimento, os valores de V₁ e de V_cruz sejam, respectivamente, 140 nós e 500 nós, e que o consumo médio dessa aeronave seja de 1.100 kg de querosene de aviação, por hora e por motor, durante um voo com velocidade de cruzeiro. Sabendo que 1 m/s = 3,6 km/h = 2 nós e que, para atingir a velocidade V₁, essa aeronave tem de percorrer 70% do comprimento da pista, partindo do repouso e com aceleração escalar constante, calcule:',
    subItems: [
      { letter: 'a', prompt: 'a intensidade da aceleração da aeronave, em m/s², em sua corrida para decolagem, até atingir a velocidade V₁.' },
      { letter: 'b', prompt: 'o consumo de querosene da aeronave, em kg, em um voo em que ela tenha permanecido com a velocidade de cruzeiro por 3.600 km.' },
    ],
    modelAnswer: [
      'Item a: V₁ = 140/2 = 70 m/s. Distância: 0,7 × 1.750 = 1.225 m. v² = 2·a·d: 4.900 = 2.450a, logo a = 2 m/s².',
      'Item b: V_cruz = 500/2 = 250 m/s = 900 km/h. Tempo: 3.600/900 = 4 h. Consumo: 2 motores × 1.100 × 4 = 8.800 kg.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q20', topicId: 'fis_optica_geometrica', subject: 'Física',
    topic: 'Lente divergente: imagem virtual de uma vela',
    prompt: 'A figura mostra uma vela acesa diante de uma lente esférica feita de vidro, com centro óptico O, imersa no ar, e alguns raios de luz emitidos pela chama dessa vela, antes e depois de incidirem sobre a lente. A chama está a 18√3 cm do eixo principal, e a vela, a 45 cm da lente. Um dos raios chega à lente inclinado de 30º em relação à horizontal, descendo, e emerge paralelo ao eixo principal; outro passa por O sem desvio; os raios que emergem da lente se afastam uns dos outros. Considere tg 30º = √3/3 e admita que essa lente obedeça às condições de nitidez de Gauss.',
    figures: fig(20, 'Vela a 45 cm de uma lente, com três raios que saem da chama: um pelo centro óptico, um que emerge paralelo ao eixo e um que se desvia para cima'),
    subItems: [
      { letter: 'a', prompt: 'Essa lente apresenta comportamento óptico convergente ou divergente? A imagem dessa vela, conjugada por essa lente, pode ser projetada sobre um anteparo? Responda e justifique suas respostas com base nas trajetórias dos raios mostradas na figura e no fato de a imagem conjugada ser real ou virtual.' },
      { letter: 'b', prompt: 'Qual a distância, em cm, da imagem dessa vela, conjugada por essa lente, ao centro óptico da lente?' },
    ],
    modelAnswer: [
      'Item a: divergente: os raios se afastam mais entre si depois de atravessar a lente. Não pode ser projetada: os raios emergentes não se cruzam, só seus prolongamentos. A imagem é virtual, e só imagens reais se projetam em anteparo.',
      'Item b: o raio a 30º desce 45 × tg 30º = 15√3 cm até a lente e a atinge a 18√3 – 15√3 = 3√3 cm do eixo. Como emerge paralelo ao eixo, a imagem da chama tem essa altura. Aumento: 3√3/18√3 = 1/6. p′ = 45/6 = 7,5 cm, do mesmo lado da vela. Conferência: f = –9 cm, e 1/45 – 1/7,5 = –1/9.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q21', topicId: 'fis_eletrostatica', subject: 'Física',
    topic: 'Impressora a jato de tinta: gota em campo elétrico',
    prompt: 'Em uma impressora para computadores, gotas de tinta eletrizadas, ao serem submetidas a um campo elétrico uniforme, são desviadas e guiadas para posições específicas de uma folha de papel. Considere que uma gota de massa m = 2 × 10⁻¹¹ kg e carga elétrica q = 4 × 10⁻¹⁴ C penetra, com velocidade horizontal v₀, pelo ponto P, em uma região em que atuam apenas um campo elétrico uniforme E de intensidade 8 × 10⁴ N/C, na direção do eixo y e em seu sentido positivo (para cima), e o campo gravitacional g, para baixo. P está na origem dos eixos. Adotando g = 10 m/s² e sabendo que essa gota atinge o ponto Q de coordenadas (x_Q, y_Q = 0,03 cm) sobre a folha de papel, calcule:',
    figures: fig(21, 'Eixos x e y com a gota saindo da origem P com velocidade horizontal e atingindo o ponto Q na folha de papel, com E para cima e g para baixo'),
    subItems: [
      { letter: 'a', prompt: 'a aceleração dessa gota de tinta, em m/s², no trajeto entre P e Q.' },
      { letter: 'b', prompt: 'a diferença de potencial, em V, entre os pontos P e Q, e o trabalho realizado pela força elétrica, em J, no trajeto entre P e Q.' },
    ],
    modelAnswer: [
      'Item a: força elétrica: q·E = 4 × 10⁻¹⁴ × 8 × 10⁴ = 3,2 × 10⁻⁹ N, para cima. Peso: 2 × 10⁻¹⁰ N, para baixo. Resultante: 3,0 × 10⁻⁹ N. a = 3,0 × 10⁻⁹/(2 × 10⁻¹¹) = 150 m/s², vertical para cima.',
      'Item b: só conta o deslocamento na direção do campo: 0,03 cm = 3 × 10⁻⁴ m. U = E·d = 8 × 10⁴ × 3 × 10⁻⁴ = 24 V, com P em potencial maior. Trabalho: q·U = 4 × 10⁻¹⁴ × 24 = 9,6 × 10⁻¹³ J.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q22', topicId: 'mat_equacoes', subject: 'Matemática',
    topic: 'Notas de 30 estudantes: sistema com restrições inteiras',
    prompt: 'Cada um de 30 estudantes de determinada escola obteve, em uma prova de matemática, ou nota 2, ou nota 3, ou nota 4, ou nota 5. Sobre as notas dos estudantes, considere que: 1) a soma de todas as trinta notas foi 93; 2) a quantidade de notas 3 foi maior do que a de notas 5, e menor do que a de notas 4; 3) o número de estudantes que tiraram nota 4 é divisível por 10; 4) um número par de estudantes tirou nota 5. Sejam x, y, z e w os números, não nulos, de estudantes que tiraram notas 2, 3, 4 e 5, respectivamente.',
    subItems: [
      { letter: 'a', prompt: 'Apresente argumentos matemáticos que justifiquem que z é diferente de 20.' },
      { letter: 'b', prompt: 'Determine x, y, z e w.' },
    ],
    modelAnswer: [
      'Item a: se z = 20, essas notas somam 80, e as outras 10 pessoas somariam 93 – 80 = 13. Mas cada nota é no mínimo 2, e 10 notas somam pelo menos 20. Contradição: z ≠ 20.',
      'Item b: z é múltiplo de 10 e menor que 30 (os outros não são nulos); como z ≠ 20, z = 10. Restam x + y + w = 20 e 2x + 3y + 5w = 53. Subtraindo o dobro da primeira: y + 3w = 13. Com w par: w = 2 dá y = 7; w = 4 dá y = 1, que não é maior que w. Logo x = 11, y = 7, z = 10 e w = 2. Conferência: 22 + 21 + 40 + 10 = 93.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q23', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Círculo inscrito, triângulo isósceles e setor',
    prompt: 'O centro do círculo branco indicado na figura divide a altura relativa à base BC do triângulo isósceles ABC, com AB = AC, em dois segmentos de reta: um de 5 cm e outro de 3 cm. O círculo é tangente aos três lados do triângulo. Na figura há, ainda, um setor circular de centro A e arco BC. A região em amarelo é a parte do setor que fica fora do círculo.',
    figures: fig(23, 'Setor circular de centro A e arco BC, com o triângulo ABC e o círculo inscrito em branco'),
    subItems: [
      { letter: 'a', prompt: 'Calcule o perímetro do triângulo ABC, que circunscreve o círculo branco.' },
      { letter: 'b', prompt: 'Adotando sen 53,13º = 0,8 e π = 3,14, calcule, em cm², a melhor aproximação inteira da medida da área da região indicada em amarelo na figura.' },
    ],
    modelAnswer: [
      'Item a: o raio é a distância do centro à base, 3 cm; o centro dista 5 cm de A, e a altura é 8 cm. A tangente de A ao círculo mede √(5² – 3²) = 4 cm. Por semelhança, (metade de BC)/8 = 3/4: metade de BC = 6 cm. AB = √(8² + 6²) = 10 cm. Perímetro: 10 + 10 + 12 = 32 cm.',
      'Item b: sen B = 8/10 = 0,8, logo B = 53,13º e A = 180º – 2 × 53,13º = 73,74º. Setor: (73,74/360) × 3,14 × 10² ≈ 64,3 cm². Círculo: 3,14 × 3² = 28,26 cm². Diferença: ≈ 36 cm².',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2025_q24', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Parábola: reta pelo vértice e pontos inteiros',
    prompt: 'Considere V sendo o vértice da parábola descrita pela função g(x) = 4x – x²/2, definida de ℝ em ℝ, e r sendo a reta que passa pelos pontos A(–2, 2) e V.',
    subItems: [
      { letter: 'a', prompt: 'Determine a medida do ângulo agudo que a reta r forma com o eixo das abscissas.' },
      { letter: 'b', prompt: 'Determine todos os pontos (x, y), pertencentes ao gráfico de y = g(x), tais que x e y sejam números inteiros positivos.' },
    ],
    modelAnswer: [
      'Item a: x do vértice: –4/(2 × (–1/2)) = 4; g(4) = 16 – 8 = 8. V = (4, 8). Coeficiente angular: (8 – 2)/(4 + 2) = 1. O ângulo é de 45º.',
      'Item b: g(x) = x(8 – x)/2 é positiva para 0 < x < 8. Para y ser inteiro, x²/2 precisa ser inteiro: x é par. x = 2 dá 6; x = 4 dá 8; x = 6 dá 6. Pontos: (2, 6), (4, 8) e (6, 6).',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q25', topicId: 'por_texto', subject: 'Português',
    topic: 'Cartum de Will Leite: duplo sentido de “simpatia”',
    prompt: 'O cartum de Will Leite, publicado na conta do Instagram @dona.anesia em 26.11.2023, mostra uma neta que lê um livro à mesa e a avó, que varre o chão. A neta pergunta: “Acredita em simpatia, vó?”. A avó responde: “Sim, mas os antipáticos costumam ser mais sinceros.”',
    subItems: [
      { letter: 'a', prompt: 'Que recurso expressivo é mobilizado por Will Leite na construção do sentido deste cartum? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Transponha a fala da neta para o discurso indireto.' },
    ],
    modelAnswer: [
      'Item a: a ambiguidade, pela polissemia de “simpatia”. A neta usa a palavra no sentido de ritual popular para conseguir algo; a avó a entende como a qualidade de quem é simpático, por isso a opõe a “antipáticos”. O desencontro dos sentidos produz o humor.',
      'Item b: A neta perguntou à avó se ela acreditava em simpatia. (O verbo passa do presente para o pretérito imperfeito, e a pergunta direta é introduzida por “se”.)',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q26', topicId: 'por_lit_modernismo', subject: 'Português',
    topic: 'João Cabral: ferro forjado, ferro fundido e poema narrativo', prompt: ferrageiro,
    subItems: [
      { letter: 'a', prompt: 'Que oposição é explorada pelo ferrageiro em sua fala?' },
      { letter: 'b', prompt: 'A respeito do livro Crime na Calle Relator em que foi publicado o poema, o crítico Alcides Villaça assim se manifestou: “Trata-se de uma coletânea de poemas narrativos, de ‘casos’ saborosos cuja matéria [...] é filtrada pela expressão do estilo de Cabral, ganhando com isso o costumeiro tensionamento.” Em que medida “O ferrageiro de Carmona” pode ser considerado um poema narrativo?' },
    ],
    modelAnswer: [
      'Item a: entre o ferro forjado e o ferro fundido. O forjado exige luta, trabalho manual e domínio do material, e cada peça é única. O fundido é só despejado na fôrma: sem esforço, em série, sem marca de quem fez.',
      'Item b: na medida em que conta um caso. Há um narrador, o eu lírico, que relata um encontro; uma personagem, o ferrageiro; um lugar, o balcão em Carmona; e a fala dessa personagem, reproduzida em discurso direto.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q27', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'João Cabral: marca do eu lírico e voz passiva', prompt: ferrageiro,
    subItems: [
      { letter: 'a', prompt: 'Transcreva o verso em que o eu lírico se manifesta explicitamente no poema. Justifique sua resposta.' },
      { letter: 'b', prompt: 'Reescreva o verso “que não pode medir-se a gritos.” (4ª estrofe) na voz passiva analítica.' },
    ],
    modelAnswer: [
      'Item a: “que me informava de um balcão:”. O pronome “me”, de 1ª pessoa, refere-se ao eu lírico, que recebe a informação. Nas demais estrofes, quem fala é o ferrageiro, que o trata por “senhor”.',
      'Item b: que não pode ser medida a gritos. (A passiva sintética, com “se”, vira analítica: verbo “ser” + particípio, no feminino, porque o sujeito retoma “uma distância”.)',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q28', topicId: 'por_lit_modernismo', subject: 'Português',
    topic: 'João Cabral: a poesia como forja e a elipse', prompt: ferrageiro,
    subItems: [
      { letter: 'a', prompt: 'Na sétima estrofe, o ferrageiro estabelece uma comparação entre a ferraria (ou seja, a arte de manusear e modelar o ferro) e a poesia. Nesse contexto, o que significa dizer que “nem deve a voz [da poesia] ter diarreia”?' },
      { letter: 'b', prompt: 'Transcreva um verso da sexta estrofe em que ocorre a elipse de um substantivo. Que substantivo foi suprimido?' },
    ],
    modelAnswer: [
      'Item a: que a poesia não deve ser um derramamento sem controle, com excesso de palavras e de sentimento. Como o ferro forjado, o poema pede trabalho, contenção e precisão: é a concepção de poesia do próprio João Cabral, que recusa a inspiração fácil.',
      'Item b: “moldadas pelas das campinas.” Foi suprimido o substantivo “flores”: moldadas pelas [flores] das campinas.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q29', topicId: 'por_texto', subject: 'Português',
    topic: 'Eterno retorno: referentes e perguntas retóricas', prompt: marton,
    subItems: [
      { letter: 'a', prompt: 'Quais são os referentes do pronome “eu” e do pronome “Tu”, em destaque (maiúsculas) no primeiro parágrafo?' },
      { letter: 'b', prompt: 'Que recurso retórico é empregado reiteradamente pela filósofa brasileira no final do terceiro parágrafo? Com qual finalidade ela o emprega?' },
    ],
    modelAnswer: [
      'Item a: os dois se referem ao demônio. O “eu” está na fala do próprio demônio; o “Tu”, na resposta que a pessoa daria a ele (“Tu és um deus”).',
      'Item b: a pergunta retórica (interrogação). Ela não espera resposta: envolve o leitor, com a 1ª pessoa do plural, e o leva a refletir sobre como reagiria à ideia do eterno retorno.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q30', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Eterno retorno: hipérbole e derivação imprópria', prompt: marton,
    subItems: [
      { letter: 'a', prompt: 'Que verbo empregado no segundo parágrafo pode ser considerado uma hipérbole? Justifique sua resposta.' },
      { letter: 'b', prompt: '“As palavras podem mudar de classe gramatical sem sofrer modificação na forma. A este processo de enriquecimento vocabular pela mudança de classe das palavras dá-se o nome de ‘derivação imprópria’.” (Celso Cunha. Gramática essencial, 2013. Adaptado.) Cite um exemplo de derivação imprópria que ocorre no segundo parágrafo. Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: “triturasse”. Um pensamento não reduz ninguém a pedaços: o verbo exagera para expressar a força devastadora que a ideia teria sobre a pessoa.',
      'Item b: “agir”, em “sobre teu agir”. É um verbo empregado como substantivo: vem determinado pelo possessivo “teu” e significa “ação”, “conduta”.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q31', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Quincas Borba: espírito, coração e narrador machadiano', prompt: quincas,
    subItems: [
      { letter: 'a', prompt: 'Que embate é narrado no segundo capítulo? De que pensamento o espírito de Rubião se envergonha?' },
      { letter: 'b', prompt: 'Que procedimento estilístico, característico da prosa madura de Machado de Assis, é empregado no primeiro capítulo? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: o embate entre o espírito (a razão, a consciência moral) e o coração (o desejo, a satisfação íntima) de Rubião. O espírito se envergonha do pensamento de que foi bom a irmã, Piedade, não ter se casado com Quincas Borba e ambos terem morrido, porque assim a herança ficou toda com ele.',
      'Item b: a conversa do narrador com o leitor. Em “mas, em verdade, vos digo que pensava em outra coisa”, ele interrompe a narração, se dirige diretamente a quem lê e revela o que está por trás da aparência. Também vale citar a ironia do contraste entre a contemplação e o interesse.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q32', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Quincas Borba: discurso indireto livre e sujeito', prompt: quincas,
    subItems: [
      { letter: 'a', prompt: 'Considere os trechos do primeiro capítulo: I. “Rubião fitava a enseada, — eram oito horas da manhã.” II. “Cotejava o passado com o presente. Que era, há um ano? Professor. Que é agora? Capitalista.” III. “— Vejam como Deus escreve direito por linhas tortas, pensa ele. Se mana Piedade tem casado com Quincas Borba, apenas me daria uma esperança colateral.” IV. “Não casou; ambos morreram, e aqui está tudo comigo; de modo que o que parecia uma desgraça...” Em qual desses trechos ocorre o chamado discurso indireto livre? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Identifique os sujeitos dos verbos “visse” e “cuidaria”, no primeiro capítulo.' },
    ],
    modelAnswer: [
      'Item a: no trecho II. As perguntas e respostas (“Que era, há um ano? Professor.”) são pensamentos de Rubião, mas aparecem na voz do narrador, em 3ª pessoa, sem travessão nem verbo de dizer. Em III e IV, há discurso direto, com travessão, “pensa ele” e 1ª pessoa (“me”, “comigo”); em I, só narração.',
      'Item b: o sujeito de “visse” é o pronome “quem”. O sujeito de “cuidaria” é a oração “Quem o visse, com os polegares metidos no cordão do chambre, à janela de uma grande casa de Botafogo”.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q33', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Extreme weather: deslocados climáticos', prompt: clima,
    subItems: [
      { letter: 'a', prompt: 'De acordo com o primeiro parágrafo, o número de cerca de 21,5 milhões refere-se a quais pessoas? Por que esse número é apresentado como expressivo?' },
      { letter: 'b', prompt: 'Conforme as informações do primeiro parágrafo, que grupos de pessoas sofrem mais os efeitos de eventos climáticos extremos em suas moradias? O que essas pessoas tendem a fazer?' },
    ],
    modelAnswer: [
      'Item a: às pessoas deslocadas, no mundo, por eventos ligados ao clima, a cada ano, entre 1999 e 2019. É expressivo porque supera o dobro do número de deslocados por conflitos e violência.',
      'Item b: pessoas de baixa renda, moradores da zona rural e indígenas. Como têm dificuldade de permanecer em suas casas, tendem a migrar.',
    ],
    suggestedMinutes: 6,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q34', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Extreme weather: efeitos sobre a saúde', prompt: clima,
    subItems: [
      { letter: 'a', prompt: 'Conforme as informações do segundo parágrafo, os eventos climáticos extremos prejudicam quais necessidades básicas de sobrevivência das pessoas que não migram? Cite dois exemplos, mencionados nesse mesmo parágrafo, de doenças endêmicas cuja incidência é afetada por eventos climáticos extremos.' },
      { letter: 'b', prompt: 'De acordo com o segundo parágrafo: qual a estimativa da Organização Mundial da Saúde até 2050 e qual a previsão feita para países com poucos recursos?' },
    ],
    modelAnswer: [
      'Item a: a disponibilidade de água e o acesso a alimentos. Doenças (bastam duas): infecções respiratórias agudas, diarreia, sarampo e malária.',
      'Item b: a OMS estima cerca de 250 mil mortes a mais por ano, por desnutrição, doenças ligadas ao calor e malária, causadas pela mudança climática. Nos países com poucos recursos, o atendimento de saúde e a infraestrutura adequados serão os mais prejudicados.',
    ],
    suggestedMinutes: 6,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q35', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Caravaggio: a exposição de Ecce Homo', prompt: caravaggio,
    subItems: [
      { letter: 'a', prompt: 'De acordo com o primeiro parágrafo, o que ocorreu no dia 27 de maio de 2024? Quando o quadro mencionado no texto foi pintado?' },
      { letter: 'b', prompt: 'Conforme as informações do primeiro parágrafo, o que a pintura representa? Qual a controvérsia que envolveu a autoria do quadro?' },
    ],
    modelAnswer: [
      'Item a: o quadro “Ecce Homo”, de Caravaggio, foi mostrado ao público pela primeira vez desde que foi pintado. A pintura é de quatro séculos atrás.',
      'Item b: representa Cristo exibido ao público antes da crucificação. O quadro foi atribuído, por engano, a um artista pouco conhecido, e não a Caravaggio, mestre do Barroco italiano.',
    ],
    suggestedMinutes: 6,
  },
  {
    ...dia2, id: 'disc_unesp_2025_q36', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Caravaggio: o leilão e a valorização da obra', prompt: caravaggio,
    subItems: [
      { letter: 'a', prompt: 'De acordo com o segundo parágrafo, qual foi o lance inicial estabelecido pelo leiloeiro em Madri em 2021? O que fez o Museu Nacional do Prado com relação ao quadro colocado em leilão?' },
      { letter: 'b', prompt: 'Cite dois fatores, mencionados no segundo parágrafo, que contribuem para a valorização das obras de Caravaggio. O que fez o colecionador de arte britânico após arrematar a obra no leilão por 36 milhões de euros?' },
    ],
    modelAnswer: [
      'Item a: 1.500 euros (1.627 dólares). O museu chamou especialistas para verificar a origem do quadro, e eles foram unânimes: era uma obra perdida de Caravaggio.',
      'Item b: a raridade (restaram só cerca de 60 pinturas) e a qualidade. O colecionador emprestou o quadro, já restaurado, ao Museu do Prado até outubro de 2024.',
    ],
    suggestedMinutes: 6,
  },
];

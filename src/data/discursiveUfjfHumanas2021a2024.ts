// PISM, Módulo III, caderno de Humanas (o do Direito): edições de 2021 a 2024.
// Continuação de discursiveUfjfHumanas2025a2027.ts, com as mesmas regras.
import type { Entrada } from './discursiveUfjf';

const SEM_IMAGEM = 'A imagem original não foi reproduzida; a descrição entre colchetes traz o que é preciso para responder.';
const TRECHO = 'O texto literário aparece só nos trechos necessários à resposta; o caderno oficial traz a passagem maior.';

const QUERERES = '[Texto I: “O quereres”, de Caetano Veloso. A canção repete a estrutura “Onde queres X, sou Y”.]\n“Onde queres revólver, sou coqueiro / E onde queres dinheiro, sou paixão / Onde queres descanso, sou desejo”';

export const h2024: Entrada[] = [
  {
    code: 'lit01', topicId: 'por_lit_contemporanea', topic: 'Antítese e metáfora em “O quereres”',
    prompt: QUERERES,
    items: [[
      'A canção de Caetano Veloso é estruturada a partir do emprego predominante da antítese combinada com outra figura de linguagem. Explique em que consiste a antítese e indique qual a outra figura presente, a partir de um exemplo do texto.',
      'A antítese é a aproximação de palavras ou ideias de sentido oposto, para realçar o contraste entre elas. A outra figura é a metáfora. As duas aparecem em “Onde queres revólver, sou coqueiro”: revólver e coqueiro se opõem como violência e paz, e o eu se identifica com um coqueiro sem usar “como”, isto é, por metáfora. A canção inteira repete esse desencontro entre o que um quer e o que o outro é.',
      ['Antítese: oposição de palavras ou ideias.', 'A outra figura é a metáfora.', 'Dá um exemplo do texto, como “Onde queres revólver, sou coqueiro”.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit02', topicId: 'por_lit_classica_barroca', topic: 'Barroco em Gregório, Caetano e Raul Seixas',
    prompt: `${QUERERES}\n\nTexto II: “Inconstância dos bens do mundo”, de Gregório de Matos.\n\n“Nasce o Sol, e não dura mais que um dia,\nDepois da Luz se segue a noite escura,\nEm tristes sombras morre a formosura,\nEm contínuas tristezas a alegria.\n[...]\nComeça o mundo enfim pela ignorância,\nE tem qualquer dos bens por natureza\nA firmeza somente na inconstância.”\n\n[Texto III: “Metamorfose ambulante”, de Raul Seixas. O eu prefere mudar sempre a “ter aquela velha opinião formada sobre tudo”.]\n“Se hoje eu te odeio / Amanhã lhe tenho amor”`,
    items: [[
      'Qual relação pode ser feita entre a poesia de Gregório de Matos e as letras de Caetano Veloso e Raul Seixas, considerando a estética e a cultura do Barroco?',
      'Os três textos giram em torno da oposição e da mudança, que são centrais no Barroco. Em Gregório de Matos, luz e noite, alegria e tristeza se sucedem, e o paradoxo final resume a ideia: a única firmeza é a inconstância. Raul Seixas retoma esse tema ao se definir como “metamorfose ambulante”, que hoje odeia e amanhã ama. Caetano constrói a letra inteira com antíteses, mostrando um eu em conflito com o desejo do outro. O homem dividido e instável do século XVII, expresso por antíteses e paradoxos, reaparece nas canções. A diferença é que no Barroco a inconstância angustia, e em Raul Seixas ela é celebrada como liberdade.',
      ['Os três exploram oposição, conflito, dualidade ou inconstância, marcas do Barroco.', 'Uso de antíteses ou paradoxos nos textos.', 'Apoia a relação em exemplo do poema e de ao menos uma das letras.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit03', topicId: 'por_lit_classica_barroca', topic: 'Carta de Caminha e literatura de viagens',
    prompt: 'Texto IV (Alfredo Bosi, História concisa da literatura): “O que para a nossa história significou uma autêntica certidão de nascimento, a Carta, de Caminha a D. Manuel, dando notícia da terra achada, insere-se em um gênero copiosamente representado durante o século XV em Portugal e Espanha: a literatura de viagens. Espírito observador, ingenuidade (no sentido de um realismo sem pregas) e uma transparente ideologia mercantilista batizada pelo zelo missionário de uma cristandade ainda medieval: eis os caracteres que saltam à primeira leitura da Carta e dão sua medida como documento histórico.”\n\nTexto V (Carta de Pero Vaz de Caminha): “A feição deles é serem pardos, maneira de avermelhados, de bons rostos e bons narizes, bem-feitos. Andam nus, sem nenhuma cobertura. [...] Mostraram-lhes uma galinha, quase tiveram medo dela: não lhe queriam pôr a mão; e depois a tomaram como que espantados [...]\nAo domingo de Pascoela pela manhã, determinou o Capitão de ir ouvir missa e pregação naquele ilhéu. [...] A qual missa, segundo meu parecer, foi ouvida por todos com muito prazer e devoção. [...] E pregou uma solene e proveitosa pregação da história do Evangelho, ao fim da qual tratou da nossa vinda e do achamento desta terra, conformando-se com o sinal da Cruz, sob cuja obediência viemos [...].”',
    items: [[
      'A partir das características da literatura de viagens apresentadas por Alfredo Bosi, qual delas encontra-se no trecho do Texto 5? Justifique.',
      'O “zelo missionário de uma cristandade ainda medieval”. Metade do trecho narra a missa e a pregação no ilhéu: monta-se o altar, a missa é ouvida “com muito prazer e devoção”, e a chegada à terra é explicada como obediência ao “sinal da Cruz”. A viagem aparece, assim, como missão religiosa. O espírito observador também se vê na descrição minuciosa dos indígenas, dos traços do rosto à reação diante da galinha.',
      ['Identifica o zelo missionário (ou religiosidade), característica citada por Bosi.', 'Justifica com o texto: a missa, a pregação ou o sinal da Cruz.'],
    ]],
    note: 'A banca indica o zelo missionário. O espírito observador também está no trecho e pode complementar a resposta, sem substituí-la.',
  },
  {
    code: 'lit04', topicId: 'por_lit_classica_barroca', topic: 'O indígena em Caminha e em Victor Meirelles',
    prompt: 'Texto V (Carta de Pero Vaz de Caminha): “Andam nus, sem nenhuma cobertura. Nem estimam de cobrir ou de mostrar suas vergonhas; e nisso têm tanta inocência como em mostrar o rosto [...] Mostraram-lhes uma galinha, quase tiveram medo dela: não lhe queriam pôr a mão; e depois a tomaram como que espantados [...] Ali andavam entre eles três ou quatro moças, bem moças e bem gentis, com cabelos muito pretos, compridos pelas espáduas, e suas vergonhas tão altas, tão cerradinhas e tão limpas das cabeleiras que, de as muito bem olharmos, não tínhamos nenhuma vergonha [...]”\n\nTexto VI: tela A Primeira Missa no Brasil, de Victor Meirelles (figura).\n\nTexto VII: segundo Couto (2008), o quadro, inspirado na Carta de Pero Vaz de Caminha, apresenta uma “cena interessante, onde os personagens principais são os indígenas. Suas características exprimem a surpresa, a emoção, que lhes causa o espetáculo imposto onde são as testemunhas.”',
    items: [[
      'Considerando os textos apresentados, descreva como o indígena é representado no quadro e na carta de Pero Vaz de Caminha.',
      'Nos dois, o indígena é visto pelo olhar do europeu: inocente, curioso e passivo. Na Carta, ele anda nu com a “inocência” de quem mostra o rosto e se espanta com uma galinha. As moças são descritas pelo corpo, exposto ao olhar dos portugueses, o que as transforma em objeto. No quadro, os indígenas formam a plateia em volta do altar iluminado: sentados no chão ou subindo em árvores, assistem admirados a uma cerimônia que não é deles. O conflito desaparece, e a colonização parece um encontro pacífico, aceito com surpresa e reverência.',
      ['Indígena inocente ou ingênuo.', 'Indígena passivo ou espectador, curioso com a cultura do colonizador.', 'Menciona a objetificação do corpo das mulheres na Carta ou o olhar europeu que idealiza o encontro.'],
    ]],
    figures: [['lit04', 'Pintura em preto e branco: ao centro, uma grande cruz de madeira e um altar sobre degraus, onde um padre celebra a missa de costas para a cena. Soldados e religiosos portugueses estão ajoelhados perto do altar. Em volta, à sombra de árvores altas, muitos indígenas assistem, sentados no chão, de pé ou subindo nos galhos.']],
  },
  {
    code: 'soc01', topicId: 'soc_movimentos_sociais', topic: 'Crise das democracias contemporâneas',
    prompt: '[Figura 1: multidão com bandeiras dos Estados Unidos e de Donald Trump toma as escadarias e os terraços do Capitólio, em Washington.]\n\n[Figura 2: pessoas de verde e amarelo sobem e descem a rampa de um palácio em Brasília, com vidros quebrados, grades caídas e fumaça, em 2023.]\n\nOs acontecimentos retratados nas Figuras 1 e 2 expressam o que muitos cientistas sociais consideram como uma crise das democracias contemporâneas.',
    items: [[
      'O ataque à sede dos poderes no Brasil e nos Estados Unidos viola um princípio básico das eleições democráticas. Identifique esse princípio.',
      'O princípio de que quem perde a eleição aceita o resultado, o que permite a troca pacífica de poder. Nos dois casos, apoiadores do candidato derrotado tentaram reverter pela força a decisão das urnas.',
      ['Os perdedores devem aceitar o resultado da eleição (respeito às urnas ou alternância pacífica do poder).'],
    ], [
      'Aponte dois fatores, dentre questões políticas, sociais, econômicas e culturais, que explicam por que no Brasil e nos Estados Unidos milhares de pessoas se voltaram contra as instituições democráticas.',
      'Primeiro, a difusão de notícias falsas sobre fraude eleitoral, espalhadas por redes sociais e repetidas por líderes políticos, que convenceram muita gente de que a eleição fora roubada. Segundo, a desconfiança nas instituições, alimentada por insatisfação com as condições de vida e por discursos que apresentam a política como corrupta. A polarização e o discurso de ódio completam o quadro, porque transformam o adversário em inimigo.',
      ['Primeiro fator válido, como desinformação sobre as eleições, lideranças autoritárias, polarização, discurso de ódio ou desconfiança nas instituições.', 'Segundo fator válido, diferente do primeiro.'],
    ]],
    note: `${SEM_IMAGEM} A legenda do caderno data a foto de Washington de 2022, mas a invasão do Capitólio foi em 6 de janeiro de 2021; a de Brasília foi em 8 de janeiro de 2023.`,
  },
  {
    code: 'soc02', topicId: 'soc_durkheim', topic: 'Anomia e saúde mental na pandemia',
    prompt: '“Problemas de saúde mental têm se tornado cada vez mais comuns em todo o mundo. No Brasil não é diferente, tanto que o País é considerado a nação mais ansiosa do mundo e a quinta mais depressiva, segundo a Organização Mundial de Saúde (OMS). [...] Quando se olha para os estudantes, os números também são preocupantes: 45% dos alunos foram diagnosticados com ansiedade generalizada e 17% com depressão durante o primeiro ano da pandemia. Além disso, mais de 60% relataram crises de ansiedade e dificuldade para dormir.” (Portal SBPC.)\n\nQuestões de saúde mental se intensificaram durante e após o período de pandemia motivando debates na esfera pública e propostas de políticas de prevenção.',
    items: [[
      'EXPLIQUE como Émile Durkheim, considerado um dos pais fundadores da Sociologia, analisaria essa situação a partir do conceito de anomia.',
      'Para Durkheim, anomia é o enfraquecimento das normas e dos laços que regulam a vida em sociedade, comum em momentos de mudança brusca. Sem referência do que esperar, o indivíduo perde o rumo e sofre. Ele mostrou, em O Suicídio, que até um ato tão pessoal tem causa social. Olharia, portanto, para a pandemia como um choque desse tipo: escola, trabalho, religião e convívio, que integram e dão rotina às pessoas, foram interrompidos; vieram o isolamento, o medo da morte e a incerteza sobre renda e futuro. O aumento da ansiedade e da depressão seria um fato social, efeito do enfraquecimento da coesão, e não só um problema de cada um. A prevenção passaria por reconstruir esses laços.',
      ['Anomia: enfraquecimento ou ausência de normas e de laços que regulam a sociedade.', 'A pandemia enfraqueceu instituições ou laços sociais (escola, trabalho, religião, convívio) ou trouxe incerteza.', 'Relaciona essa situação ao aumento do sofrimento mental, como fenômeno social.'],
    ]],
  },
  {
    code: 'geo01', topicId: 'geo_climatologia_socioambiental', topic: 'Petrolíferas e transição energética',
    prompt: '“A relação entre multinacionais petrolíferas e ambientalistas nunca foi das melhores, mas os atritos entre a anglo-holandesa Shell e ONGs de proteção do meio ambiente ganharam escalas cinematográficas na semana passada. Durante assembleia de acionistas na terça-feira (23), ativistas do clima invadiram o centro de convenções da companhia, em Londres, e forçaram a suspensão da reunião. A revolta começou depois que 20% dos acionistas votaram contra a estratégia de descarbonização e transição energética da Shell para fontes limpas [...]. No Brasil, as petrolíferas — incluindo a Shell — também estão no alvo de ambientalistas [...]. Isso porque o governo concedeu, em abril de 2022, 59 áreas para exploração de petróleo no País, em leilão que arrecadou R$ 422,4 milhões.” (IstoÉ, 26/05/2023.)',
    items: [[
      'Cite três motivos que explicam a resistência de empresas petrolíferas em assumir compromissos de investimentos nas chamadas “energias limpas”.',
      'A demanda por petróleo continua alta e muito lucrativa; a infraestrutura de poços, refinarias e dutos já está pronta, e trocá-la custa caro; e o retorno das fontes limpas pode ser menor ou mais demorado, o que desagrada aos acionistas. Também pesam a oscilação do preço do barril e o hábito de consumo ligado ao carro a combustão.',
      ['Primeiro motivo válido, como demanda e lucro do petróleo, infraestrutura já instalada, custo das fontes limpas, preço do barril ou hábito de consumo.', 'Segundo motivo válido, diferente do primeiro.', 'Terceiro motivo válido, diferente dos anteriores.'],
    ], [
      'No mundo globalizado, mesmo com o avanço na transição energética de países como a Alemanha e a Dinamarca, o movimento ambientalista continua exigindo esforços dos países com maior PIB no investimento e promoção de energia limpa nos países pobres. Explique as motivações dessa exigência.',
      'A cobrança se apoia na responsabilidade histórica: os países ricos se industrializaram queimando combustível fóssil e estão entre os maiores emissores de gases de efeito estufa. Suas empresas também transferem etapas poluentes para países pobres, onde a lei ambiental é mais fraca, de modo que a emissão só muda de endereço. Os países pobres, por sua vez, precisam gastar o pouco que têm com fome, saúde e educação e não conseguem pagar sozinhos a transição. Como o clima é um só, a redução na Europa não resolve se o resto do mundo ficar para trás.',
      ['Responsabilidade dos países ricos: maiores emissões, atuais ou históricas, ou transferência da poluição por suas empresas.', 'Os países pobres têm poucos recursos ou outras prioridades sociais.'],
    ]],
  },
  {
    code: 'geo02', topicId: 'geo_climatologia_socioambiental', topic: 'Turismo e conflito com indígenas em Maricá',
    prompt: '“Alvo de resistência do movimento ambientalista e de cientistas que atuam, há décadas, com estudos em várias áreas do conhecimento na Área de Proteção Ambiental (APA) de Maricá, o Projeto Maraey amanheceu nesta segunda-feira (17) com o canteiro de obras bloqueado por um grupo da comunidade Mata Verde Bonita, onde vivem indígenas Guarani. Com cartazes expressando a oposição ao megaempreendimento turístico-residencial nessa unidade de conservação estadual, eles garantem que vão continuar em mobilização para barrar a construção. [...] Com a proposta de ocupar 6,6% de uma área de 840 hectares com infraestrutura residencial, de hotelaria e lazer, investindo R$ 11 bilhões de capital privado, em 14 anos, o Projeto Maraey já anunciou grandes parcerias [...].” (((o))eco, 20 de abril de 2023.)\n\nO turismo relacionado ao uso e contemplação das belezas naturais de determinada área (como o turismo de aventura, o turismo ecológico, o turismo rural etc.) está intimamente ligado às características do meio físico. Enquanto uma das atividades econômicas que mais cresce no Brasil e no mundo, tem levantado diversas e complexas questões sobre o meio ambiente e a vida social, cultural e econômica das áreas receptoras.',
    items: [[
      'Cite dois impactos positivos da atividade turística para o desenvolvimento local.',
      'Geração de emprego e renda para os moradores e aumento da arrecadação do município. Também servem a melhoria da infraestrutura, como estradas e saneamento, e o estímulo à educação ambiental e à proteção de áreas naturais.',
      ['Primeiro impacto positivo válido, como emprego, renda, arrecadação, infraestrutura ou educação ambiental.', 'Segundo impacto positivo válido, diferente do primeiro.'],
    ], [
      'Explique dois aspectos que justificam a emergência de conflitos socioambientais entre comunidades indígenas e empreendimentos turísticos, como o citado na reportagem.',
      'O primeiro é a disputa pela terra: as áreas de grande beleza que interessam ao turismo são, muitas vezes, as conservadas e usadas por comunidades tradicionais. Como a demarcação de terra indígena demora muito mais que o licenciamento de uma obra, o empreendimento chega antes do reconhecimento do direito. O segundo é a diferença no modo de ver o território: para os Guarani, ele é base da vida, da cultura e da espiritualidade; para a empresa, é mercadoria a ser loteada. Construir ali restringe a pesca, a coleta e as práticas culturais e traz desmatamento e pressão sobre a água.',
      ['Primeiro aspecto explicado, como sobreposição entre áreas de interesse turístico e áreas de uso indígena, ou demora na demarcação.', 'Segundo aspecto explicado, como incompatibilidade entre a relação indígena com a natureza e a lógica do empreendimento.'],
    ]],
  },
  {
    code: 'geo03', topicId: 'geo_populacao_urbana_brasil', topic: 'Memória negra e direito à cidade',
    prompt: 'Texto 1: “A historiadora Beatriz Nascimento denuncia, em seus escritos, o cruel alijamento da existência negra e de sua historiografia no Brasil. Para ela, existe ainda aqui uma cultura própria, uma forma de vida específica, que não emerge como pauta relevante (sobretudo academicamente), a não ser pelo viés da subalternidade. [...] A presença negra na cidade não pode ser compreendida apenas pela ótica do ‘problema’ [...].” (Gabriela Leandro, Direito à cidade e questões raciais, 2019.)\n\nTexto 2: “Praça da Liberdade, em São Paulo, muda nome para ‘Liberdade África-Japão’ em homenagem à resistência negra. A Liberdade hoje é muito conhecida por ser um dos principais lugares que preserva a cultura japonesa em São Paulo. [...] Mas nem sempre foi um lugar sobre a imigração japonesa, mas sim sobre a resistência negra. Na época da escravidão, a praça era conhecida como Largo da Forca, por ser o lugar onde negros escravizados acusados de algum crime ou fugitivos eram levados para sofrer enforcamento público.” (Mundo Negro, 02/06/2023, adaptado.)\n\n[Foto de uma rua do bairro, com postes decorados com lanternas japonesas.]',
    items: [[
      'Explique de que maneira a população negra diaspórica é pautada “pelo viés da subalternidade” no período atual e indique duas possíveis abordagens contra-hegemônicas a essa narrativa.',
      'Ela costuma aparecer no debate público como problema: a periferia, onde é maioria, é mostrada pela violência, pela pobreza e pela falta, e seus moradores são tratados como suspeitos. Isso apaga o que essa população cria e pensa. Uma abordagem contrária é valorizar a cultura e a economia dos territórios negros, como o samba, o rap, os terreiros, as redes de solidariedade e os negócios locais. Outra é reconhecer e ensinar a produção intelectual e científica de autores negros e dos povos africanos, como a própria Beatriz Nascimento.',
      ['Viés da subalternidade: a população negra é associada a crime, pobreza ou problema, ou seus territórios são criminalizados.', 'Primeira abordagem contra-hegemônica, como valorizar a cultura negra ou a vida econômica e social das periferias.', 'Segunda abordagem, diferente da primeira, como reconhecer a produção de conhecimento negra e africana.'],
    ], [
      'Explique de que maneira a alteração do nome da Praça para Liberdade África-Japão pode ampliar os direitos da população negra brasileira.',
      'O nome de um lugar diz quem é lembrado nele. A praça era conhecida só pela imigração japonesa, e a história dos negros enforcados ali, e da resistência deles, tinha sido apagada. A mudança recupera essa memória no espaço público e reconhece a população negra como parte da formação da cidade. O direito à memória fortalece a identidade e dá base a outras reivindicações, como a preservação de lugares históricos, o ensino dessa história e o próprio direito à cidade. Sozinha, a mudança não resolve a desigualdade, mas combate o apagamento que ajuda a mantê-la.',
      ['Resgata ou valoriza a memória e a história negra, contra o apagamento.', 'Relaciona esse reconhecimento a direitos, identidade ou ao papel da população negra na formação do país.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'geo04', topicId: 'geo_geopolitica_regional', topic: 'Reino Unido, DIT e a guerra de Biafra',
    prompt: '[Charge de 2022: um guarda real britânico, com uma mochila em que se lê “Colonialismo britânico”, bate continência diante do túmulo de Elizabeth II (1926-2022).]\n\n“Muitos nas antigas colônias britânicas saudaram abertamente a memória da rainha [...]. Mas a admiração não é unânime. Para alguns, sua morte reacendeu memórias da sangrenta história colonial britânica. Tuítes postados pela professora americana de origem nigeriana Uju Anya horas após a morte da rainha geraram um grande debate. Ela escreveu: ‘Se alguém espera que eu expresse qualquer coisa além de desprezo pela monarca que orientou um governo que patrocinou o genocídio que massacrou e deslocou metade da minha família e cujas consequências aqueles ainda vivos ainda tentam superar, pode ficar desejando uma estrela.’” (BBC, adaptado.)\n\nConsiderando o processo de constituição do modo de produção capitalista e o papel do Reino Unido na Divisão Internacional do Trabalho, responda:',
    items: [[
      'Cite duas funções importantes do Reino Unido na origem da organização da Divisão Internacional do Trabalho.',
      'Foi berço da Revolução Industrial, passando a vender manufaturados para o mundo, e foi potência colonial, que organizou colônias na América, na África e na Ásia para fornecer matérias-primas e comprar seus produtos. Também teve papel central no tráfico atlântico de pessoas escravizadas.',
      ['Primeira função válida: Revolução Industrial, colonização ou tráfico atlântico de escravizados.', 'Segunda função válida, diferente da primeira.'],
    ], [
      'Qual é o nome do conflito nigeriano mencionado no texto? Indique um motivador do conflito e qual a implicação da Coroa Britânica nele.',
      'É a Guerra de Biafra, ou Guerra Civil da Nigéria (1967-1970). O motivador foi a tensão entre os povos reunidos no país: os igbos, do sudeste, perseguidos em massacres no norte, proclamaram a república independente de Biafra, em uma região rica em petróleo. A responsabilidade britânica vem da colonização, que juntou em um só território povos com línguas, religiões e formas de governo diferentes, sem respeitar suas identidades. Na guerra, já com a Nigéria independente, o governo britânico apoiou o governo central com armas, e o bloqueio a Biafra provocou uma fome que matou centenas de milhares de pessoas.',
      ['Guerra de Biafra ou Guerra Civil da Nigéria.', 'Motivador: tensões étnicas ou de identidade, separatismo igbo ou disputa pelo petróleo.', 'Implicação britânica: fronteiras coloniais que juntaram povos distintos, ou apoio ao governo central na guerra.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'his01', topicId: 'his_primeira_republica_vargas', topic: 'Frente Negra Brasileira e a Lei 10.639',
    prompt: 'Texto I: “Para a população negra, nesse contexto deveras adverso, ser cidadão significava ter direitos iguais – e não ser vista como inferior. Porém, diante da inclusão marginal e das práticas de discriminação racial e tratamento diferenciado em relação à população branca, a cidadania plena continuava sendo um sonho. Para transformá-lo em realidade, um grupo de ‘pessoas de cor’ logo percebeu que era necessário unir-se e lutar coletivamente [...]. Dessas bandeiras de luta, uma das prioritárias foi a defesa da educação.” (Petrônio Domingues, 2008.)\n\nTexto II: Lei nº 10.639, de 9 de janeiro de 2003. “Art. 26-A. Nos estabelecimentos de ensino fundamental e médio, oficiais e particulares, torna-se obrigatório o ensino sobre História e Cultura Afro-Brasileira. § 1º O conteúdo programático a que se refere o caput deste artigo incluirá o estudo da História da África e dos Africanos, a luta dos negros no Brasil, a cultura negra brasileira e o negro na formação da sociedade nacional [...].”\n\nA Frente Negra Brasileira (FNB) foi uma associação que existiu entre 1931 e 1937 e mobilizou milhares de negros e negras para lutarem por seus direitos.',
    items: [[
      'Explique de que forma a noção de cidadania hegemonizada naquele período do Varguismo mostrava-se excludente em relação às demandas da população negra.',
      'Na Era Vargas, ser cidadão era, sobretudo, ser trabalhador com carteira assinada, em uma profissão regulamentada. Essa ideia, o trabalhismo, falava em um povo unido e não admitia que houvesse racismo. A população negra, porém, saída havia poucas décadas da escravidão, era barrada nos empregos formais e na escola e ficava em ocupações sem direitos, como o serviço doméstico. O discurso da igualdade entre trabalhadores escondia, portanto, a discriminação que a impedia de ser tratada como igual. O fechamento da FNB pelo Estado Novo, em 1937, mostra o limite: não se aceitava organização própria.',
      ['A cidadania varguista estava ligada ao trabalho ou à identidade de trabalhador (trabalhismo).', 'Ela ignorava ou escondia a discriminação racial, deixando de fora demandas da população negra.'],
    ], [
      'Ainda que a FNB tenha existido apenas até 1937, a luta da população negra, com foco na educação, teve continuidade através de outros movimentos sociais. Explique a importância da Lei 10639/2003 para a conquista da cidadania desejada pela FNB.',
      'A FNB via na educação o caminho para o respeito e a igualdade. A lei leva essa luta para dentro de todas as escolas: em vez de aparecer só como escravizado, o negro passa a ser estudado como sujeito da história, com a África, a resistência e a contribuição cultural e política. Isso combate o imaginário racista desde a infância e fortalece a identidade dos alunos negros, o que é condição para exercer direitos de fato. É também uma conquista do movimento negro, e não uma concessão do Estado.',
      ['A lei valoriza a história e a cultura afro-brasileira na escola.', 'Isso ajuda a combater o racismo e, assim, a conquistar direitos ou cidadania plena.'],
    ]],
  },
  {
    code: 'his02', topicId: 'his_imperialismo_guerras', topic: 'Mulheres e a Revolução Russa',
    prompt: 'Texto I: “Os bolcheviques acreditavam que o capitalismo havia criado uma nova contradição, sentida de forma mais dura pelas mulheres, entre as demandas do trabalho e as necessidades da família. [...] As mulheres haviam ingressado na força de trabalho, mas ainda eram responsáveis por criar os filhos, cozinhar, limpar, costurar, remendar [...]. O capitalismo, de acordo com os bolcheviques, jamais seria capaz de fornecer uma solução sistemática para a dupla carga que as mulheres carregavam.” (Wendy Goldman, Mulher, Estado e Revolução, 2013.)\n\nTexto II: “Com o início da Primeira Guerra Mundial em 1914, as manifestações femininas durante o mês de março se tornaram também uma forma de protestar pelo término do conflito e pela paz. [...] A Revolução Russa, evento que transformou o mundo em 1917, teve nas mobilizações do Dia Internacional da Mulher um dos seus primeiros atos propulsores. Naquele 8 de março, mulheres saíram às ruas de São Petersburgo para pedir por pão, melhores condições de vida e pela saída da Rússia da Primeira Guerra Mundial.” (Liz Batista, O Estado de S. Paulo.)\n\nCom base nos textos, responda sobre as demandas femininas e a revolução russa de Outubro de 1917.',
    items: [[
      'Qual a relação entre as mobilizações das mulheres russas em 1914 e a revolução russa em 1917?',
      'Desde 1914 as mulheres protestavam contra a guerra e a carestia, e essas mobilizações cresceram até virar o estopim da revolução. Em 8 de março de 1917 (23 de fevereiro no calendário russo da época), operárias de Petrogrado saíram às ruas por pão e pelo fim da guerra. Outras fábricas aderiram, os soldados se recusaram a reprimir, e em poucos dias o czar abdicou. A Revolução de Fevereiro derrubou a monarquia e abriu a crise que levou os bolcheviques ao poder em outubro, com o lema “paz, terra e pão”, que retomava aquelas demandas.',
      ['As mobilizações femininas pediam pão, melhores condições de vida ou o fim da guerra.', 'Elas foram um dos primeiros impulsos da revolução ou da queda da monarquia em 1917.'],
    ], [
      'Na perspectiva dos bolcheviques, de que maneira as reivindicações das mulheres russas se enquadravam no contexto da revolução russa de 1917?',
      'Para os bolcheviques, a opressão das mulheres era fruto do capitalismo, que as explorava na fábrica e ainda deixava com elas todo o trabalho da casa. A dupla carga não teria solução dentro desse sistema; por isso, a libertação feminina fazia parte da revolução socialista. A proposta era assumir coletivamente as tarefas domésticas, com creches, refeitórios e lavanderias públicas, e garantir igualdade na lei. Após outubro de 1917, vieram o divórcio facilitado, a igualdade no casamento e, em 1920, a legalização do aborto, parte disso revertida sob Stalin.',
      ['A condição das mulheres era vista como resultado do capitalismo (dupla jornada, exploração).', 'A solução dependia da revolução socialista, que incorporava essas reivindicações.'],
    ]],
    note: 'O item (a) fala em 1914, mas a manifestação decisiva narrada no Texto II é a de 8 de março de 1917; convém citar as duas datas. São Petersburgo se chamava Petrogrado naquele ano.',
  },
  {
    code: 'his03', topicId: 'his_guerra_fria_contemporaneo', topic: 'Justiça de transição no Brasil e na Argentina',
    prompt: 'Texto I: “Objetivamente, justiça de transição pode ser considerada como o conjunto de mecanismos que um país que tenha passado por um regime autoritário e/ou por um período de grandes violações de direitos humanos instrumentaliza, implementa, para fortalecer o novo regime democrático e reconstruir seu Estado Democrático de Direito.” (Carlos Artur Gallo.)\n\nTexto II: “Era sábado, 30 de abril de 1977, quando 14 mulheres vestiram um lenço branco na cabeça e foram à Praça de Maio, no centro de Buenos Aires. Elas buscavam informações sobre seus filhos, desaparecidos durante a ditadura militar instaurada na Argentina no ano anterior. Não demorou até que mais mulheres se juntassem. [...] Com chuva ou sol, a partir daquele 30 de abril, as ‘Mães da Praça de Maio’ estariam lá toda quinta-feira, às 15h30.” (Revista Galileu, 2021.)\n\nSobre o fim das ditaduras militares e a Justiça de Transição, responda:',
    items: [[
      'Apresente um dispositivo jurídico que possa ser enquadrado como mecanismo de justiça de transição no caso brasileiro',
      'A lei que criou a Comissão Nacional da Verdade (Lei 12.528, de 2011), encarregada de investigar violações de direitos humanos, sobretudo as da ditadura; o relatório final saiu em 2014. A Lei da Anistia, de 1979, também é aceita, com a ressalva de que ela perdoou inclusive os agentes do Estado que torturaram, o que limitou a justiça no Brasil.',
      ['Cita um mecanismo brasileiro válido, como a Comissão Nacional da Verdade, a Lei da Anistia ou a reparação às vítimas da ditadura.'],
    ], [
      'Que relação pode ser estabelecida entre o movimento “Mães da Praça de Maio” e a justiça de transição no caso argentino?',
      'As Mães denunciaram, ainda durante a ditadura, o desaparecimento de seus filhos e exigiram saber a verdade. Essa pressão manteve o tema vivo depois da volta da democracia, em 1983, e ajudou a produzir a comissão que investigou os desaparecimentos (Conadep) e o julgamento dos comandantes militares, em 1985. Houve recuos, com leis e indultos, mas os processos foram retomados nos anos 2000. O movimento liga, portanto, memória, verdade e punição, e a Argentina foi bem mais longe que o Brasil em responsabilizar os culpados.',
      ['As Mães denunciavam violações de direitos humanos da ditadura (desaparecimentos).', 'Essa reivindicação de verdade e justiça alimentou a justiça de transição argentina, como investigações ou julgamento de militares.'],
    ]],
  },
  {
    code: 'his04', topicId: 'his_guerra_fria_contemporaneo', topic: 'Política externa dos EUA: continuidades',
    prompt: 'Texto I: “Em 1904, o presidente Theodore Roosevelt elaborou um corolário, uma reinterpretação da Doutrina Monroe (...) o Corolário Roosevelt afirmava o direito norte-americano de intervir nos negócios dos países latino-americanos. Em 1932, Franklin Delano Roosevelt foi eleito presidente dos Estados Unidos. [...] As novas práticas consolidaram o pleno domínio de Washington sobre os territórios da América Latina, debaixo da aparência de relação cordial entre amigos. Entretanto, após a Segunda Guerra Mundial, foi sepultada a política de boa vizinhança. A América Latina não tardaria a sentir os efeitos dessas alterações da política externa dos Estados Unidos durante a Guerra Fria.” (Mota e Braick, 1998.)\n\nTexto II: “A política externa de Trump foi marcada por um isolacionismo arrogante. [...] No entanto, foi na administração Trump que se iniciou a nominada ‘Guerra Comercial à China’. [...] formou-se um consenso no Departamento de Estado (...) de que o grande desafio dos EUA não é mais o ‘terrorismo’ e, sim, a China, e que é preciso contê-la tenazmente. O governo Biden, após a desastrosa retirada dos EUA do Afeganistão, começou finalmente a realizar o outrora esboçado pivô para o Pacífico, a fim de conter a expansão da China.” (Pedro Costa Junior, Jornal da USP.)\n\nO primeiro texto refere-se à política externa dos Estados Unidos no século XX e o segundo analisa a política externa dos Estados Unidos no século XXI.',
    items: [[
      'Indique um traço de continuidade na política externa norte-americana desde o início do século XX até os dias atuais.',
      'A busca de manter a hegemonia, isto é, a posição de potência dominante. Mudam os meios e os adversários: intervenção militar na América Latina, boa vizinhança, contenção da União Soviética e, hoje, contenção da China. O objetivo permanece.',
      ['Afirmação ou manutenção da hegemonia dos Estados Unidos como potência mundial.'],
    ], [
      'Explique uma dimensão política dos efeitos a que se refere o autor na frase: “A América Latina não tardaria a sentir os efeitos das alterações da política externa dos Estados Unidos durante a Guerra Fria”.',
      'O apoio dos Estados Unidos a golpes e ditaduras. Para impedir governos de esquerda ou reformistas, vistos como porta de entrada do comunismo, sobretudo depois da Revolução Cubana (1959), Washington financiou opositores, treinou militares na doutrina de segurança nacional e apoiou a derrubada de governos eleitos, como no Brasil, em 1964, e no Chile, em 1973. Esses regimes suspenderam garantias democráticas, censuraram, prenderam, torturaram e mataram opositores.',
      ['Apoio dos Estados Unidos a golpes ou a grupos autoritários na América Latina.', 'Justificativa da Guerra Fria: conter o comunismo ou a esquerda.', 'Efeito: ditaduras com suspensão de garantias democráticas ou repressão.'],
    ]],
  },
  {
    code: 'fil01', topicId: 'fil_etica_politica_contemporanea', topic: 'Popper: objeto científico e objeto filosófico',
    prompt: '“(1) É fácil obter confirmações ou verificações para quase toda teoria – desde que as procuremos. (2) As confirmações só devem ser consideradas se resultarem de predições arriscadas. (3) Toda teoria científica “boa” é uma proibição: ela proíbe certas coisas de acontecer. Quanto mais uma teoria proíbe, melhor ela é. (4) A teoria que não for refutada por qualquer acontecimento concebível não é científica. A irrefutabilidade não é uma virtude, como frequentemente se pensa, mas um vício.” (Karl Popper, Conjecturas e refutações, 1982, adaptado.)',
    items: [[
      'Para que um discurso seja reconhecido como conhecimento é preciso que tenha um objeto de conhecimento definido, método adequado ao objeto de conhecimento e critério de verdade, também, adequado ao objeto de conhecimento. Qual a diferença entre o objeto de conhecimento científico e o objeto de conhecimento filosófico?',
      'O objeto da ciência é empírico: fatos e fenômenos que podem ser observados e medidos, como a queda dos corpos ou a ação de um remédio. Por isso suas teorias podem ser testadas e, como diz Popper, refutadas pela experiência. O objeto da filosofia não se dá aos sentidos: são conceitos e fundamentos, como justiça, liberdade, o ser e o próprio conhecimento. Dele se trata pela razão, com argumentos, e o que se exige é coerência e boa justificação, pois nenhum experimento prova ou refuta o que é o bem.',
      ['Objeto científico: empírico, observável ou testável (verificável ou falseável).', 'Objeto filosófico: conceitual ou metafísico, conhecido pela razão e pela argumentação, não falseável pela experiência.'],
    ]],
  },
  {
    code: 'fil02', topicId: 'fil_etica_politica_contemporanea', topic: 'Critério de verdade, ciência e moral',
    prompt: '“(3) Toda teoria científica “boa” é uma proibição: ela proíbe certas coisas de acontecer. Quanto mais uma teoria proíbe, melhor ela é. (4) A teoria que não for refutada por qualquer acontecimento concebível não é científica.” (Karl Popper, Conjecturas e refutações, 1982, adaptado.)\n\n[A questão anterior lembra que um discurso, para ser reconhecido como conhecimento, precisa de objeto definido, método adequado e critério de verdade adequado a esse objeto.]',
    items: [[
      'Explique sucintamente o que é critério de verdade, como ele garante a objetividade da ciência e da moralidade (ex: direitos humanos), e a diferença entre a objetividade do conhecimento científico e a objetividade dos princípios morais.',
      'Critério de verdade é a regra que permite decidir se uma afirmação deve ser aceita. Ele funciona como ideal que orienta a busca, e não como verdade pronta, o que seria dogmatismo. Garante objetividade porque vale para todos: o resultado não depende de quem fala, e sim de passar pelo mesmo exame. Sem ele, ciência e moral virariam opinião. A diferença está no que cada uma avalia. A objetividade científica é factual, trata do que é, e se apoia na experiência: a água ferve a tal temperatura. A objetividade moral é normativa, trata do que deve ser, e se apoia em razões que qualquer pessoa pode aceitar: ninguém deve ser torturado, ainda que a tortura exista.',
      ['Critério de verdade: parâmetro ou ideal que permite julgar a validade de uma afirmação.', 'Garante a objetividade por ser universal ou comum a todos, e não relativo a cada um.', 'Objetividade científica: factual, diz o que é.', 'Objetividade moral: normativa ou valorativa, diz o que deve ser.'],
    ]],
  },
];

const SONETO_BAHIA_2023 = 'Texto 1: “À cidade da Bahia”, de Gregório de Matos.\n\n“Triste Bahia! ó quão dessemelhante\nEstás e estou do nosso antigo estado!\nPobre te vejo a ti, tu a mi já empenhado,\nRica te vejo eu, tu a mi abundante.\n\nA ti tocou-te a máquina mercante,\nQue em tua larga barra tem entrado,\nA mim foi-me trocando, e tem trocado,\nTanto negócio e tanto negociante.\n\nDeste em tanto açúcar excelente\nPelas drogas inúteis, que abelhuda\nSimples aceitas do sagaz brichote.”';

const CARTAS_CHILENAS = 'Texto 2: trecho da 2ª das Cartas Chilenas, de Tomás Antônio Gonzaga.\n\n“[...] Apenas, Doroteu, o nosso chefe\nas rédeas manejou do seu governo,\nfingir-nos intentou que tinha uma alma\namante da virtude. Assim foi Nero.\nGovernou aos Romanos pelas regras\nda formosa justiça, porém logo\ntrocou o cetro de ouro em mão de ferro.\n[...]\nAquele, Doroteu, que não é santo,\nmas quer fingir-se santo aos outros homens,\npratica muito mais do que pratica\nquem segue os sãos caminhos da verdade.”';

const VERSAO_SONETO = 'O caderno traz uma versão do soneto com pequenas diferenças em relação às edições mais conhecidas e sem o último terceto; o enunciado segue o caderno.';

export const h2023: Entrada[] = [
  {
    code: 'lit01', topicId: 'por_lit_classica_barroca', topic: 'Gregório de Matos: crítica ao mercantilismo',
    prompt: SONETO_BAHIA_2023,
    items: [[
      'O soneto de Gregório de Matos tece uma forte crítica ao Mercantilismo, ao modelo econômico do século XVII e ao comércio da cana-de-açúcar na Bahia desse período. Cite uma passagem do texto em que podemos perceber essa crítica.',
      '“A ti tocou-te a máquina mercante, / Que em tua larga barra tem entrado, / A mim foi-me trocando, e tem trocado, / Tanto negócio e tanto negociante.” A “máquina mercante” é o navio, e com ele todo o comércio que entra no porto e transforma a cidade para pior. A crítica continua no terceto: a Bahia troca açúcar excelente por “drogas inúteis” do “sagaz brichote”, o comerciante estrangeiro.',
      ['Cita a passagem da “máquina mercante” (segunda estrofe) ou a do açúcar trocado por “drogas inúteis”.'],
    ]],
    note: VERSAO_SONETO,
  },
  {
    code: 'lit02', topicId: 'por_lit_classica_barroca', topic: 'Gregório de Matos: o eu e a cidade',
    prompt: SONETO_BAHIA_2023,
    items: [[
      'É possível afirmar que há no poema uma comparação entre o eu-lírico e a cidade da Bahia? Em quais versos?',
      'Sim. Ela está na primeira estrofe, sobretudo em “Pobre te vejo a ti, tu a mi já empenhado, / Rica te vejo eu, tu a mi abundante”. O eu e a cidade se olham como em um espelho: os dois mudaram para pior em relação ao “antigo estado”. O verso anterior já os une, em “Estás e estou”.',
      ['Responde que sim.', 'Indica os versos da primeira estrofe (“Estás e estou...” ou “Pobre te vejo a ti... / Rica te vejo eu...”).'],
    ]],
    note: VERSAO_SONETO,
  },
  {
    code: 'lit03', topicId: 'por_lit_classica_barroca', topic: 'Cartas Chilenas: sátira no Arcadismo',
    prompt: CARTAS_CHILENAS,
    items: [[
      'Tomás Antônio Gonzaga é um dos maiores poetas do Arcadismo brasileiro. A escola arcádica ficou conhecida pela poesia bucólica e a busca da harmonia entre o eu-lírico e locus amoenus. No entanto, Cartas Chilenas apresenta uma característica que foge à escola arcádica. Qual é ela?',
      'A sátira política. Em vez de pastores e paisagens serenas, o poema ataca e ridiculariza um governante, comparado a Nero, e denuncia seus abusos de poder.',
      ['O tom satírico, de crítica política.'],
    ]],
  },
  {
    code: 'lit04', topicId: 'por_lit_classica_barroca', topic: 'Cartas Chilenas: hipocrisia do governante',
    prompt: CARTAS_CHILENAS,
    items: [[
      'Nos versos “Aquele Doroteu, que não é santo, mas quer fingir-se santo aos outros homens”, qual é a crítica de Tomás Antônio Gonzaga aos governantes retratados nas Cartas Chilenas?',
      'Ele critica a hipocrisia e a corrupção: o governante finge virtude para esconder o abuso de poder. No início faz gestos de justiça, como soltar presos, só para ganhar confiança, e depois governa com “mão de ferro”. Sob o disfarce do Chile, o alvo é o governador de Minas, Luís da Cunha Meneses, chamado no poema de Fanfarrão Minésio, em Vila Rica.',
      ['Crítica à corrupção ou à hipocrisia dos governantes, que fingem virtude.'],
    ]],
  },
  {
    code: 'soc01', topicId: 'soc_estratificacao_desigualdade', topic: 'Fome, agronegócio e desigualdade',
    prompt: 'Texto 1: “São 61 milhões de brasileiros que enfrentaram dificuldades para se alimentar entre 2019 e 2021; 15 milhões deles passaram fome. [...] Desde 2018, o país está de volta ao Mapa da Fome. Um país entra no Mapa da Fome da ONU quando mais de 2,5% da população enfrentam falta crônica de alimentos. E a fome crônica no Brasil atingiu agora 4,1%.” (G1, 2022, adaptado.)\n\nTexto 2: “Em junho de 2021, o agronegócio bateu mais um recorde ao faturar 12,11 bilhões de dólares com a venda de produtos agropecuários para o exterior. [...] Atualmente, o Brasil é o maior exportador de carne bovina e o segundo maior exportador de grãos no mundo.” (DW, 2021, adaptado.)\n\n[Gráficos 1 e 2: segurança e insegurança alimentar (IA) por raça/cor e por sexo da pessoa de referência do domicílio.]\n\nOs textos 1 e 2 apontam duas tendências recentes no Brasil: os recordes na produção e exportação de grãos e carne bovina e a volta do país para o Mapa da Fome da Organização das Nações Unidas.',
    items: [[
      'IDENTIFIQUE a característica da economia brasileira que permite explicar essa aparente contradição.',
      'O modelo agroexportador, que põe o Brasil na divisão internacional do trabalho como fornecedor de commodities. A produção de soja, milho e carne segue o preço do mercado externo e o lucro dos produtores, e não a necessidade de comida da população. Por isso o país pode bater recorde de exportação e, ao mesmo tempo, ter fome: falta renda para comprar alimento, não capacidade de produzir.',
      ['Economia voltada à exportação de commodities ou posição subordinada na divisão internacional do trabalho.', 'A produção segue o lucro ou o mercado externo, e não a necessidade alimentar da população.'],
    ], [
      'Os gráficos mostram que a insegurança alimentar não afeta todas as pessoas e grupos da mesma forma. APONTE DUAS CARACTERÍSTICAS da sociedade brasileira que permitem explicar as disparidades apresentadas nos gráficos',
      'A desigualdade racial e a desigualdade de gênero. A insegurança grave atinge 18,1% dos domicílios com pessoa de referência preta ou parda, contra 10,6% dos chefiados por brancos: reflexo do racismo estrutural, que reduz renda e acesso a bons empregos. E atinge 19,3% dos chefiados por mulheres, contra 11,9% dos chefiados por homens, porque elas ganham menos e muitas vezes sustentam os filhos sozinhas.',
      ['Desigualdade racial ou racismo.', 'Desigualdade de gênero, machismo ou sexismo.'],
    ]],
    figures: [
      ['soc01-1', 'Gráfico 1, por raça/cor, em porcentagem. Branca: segurança alimentar 53,2; IA leve 25,9; IA moderada 10,3; IA grave 10,6. Preta/parda: segurança alimentar 35,0; IA leve 29,2; IA moderada 17,7; IA grave 18,1.'],
      ['soc01-2', 'Gráfico 2, por sexo da pessoa de referência do domicílio, em porcentagem. Homem: segurança alimentar 46,4; IA leve 28,5; IA moderada 13,2; IA grave 11,9. Mulher: segurança alimentar 35,9; IA leve 27,4; IA moderada 17,4; IA grave 19,3.'],
    ],
  },
  {
    code: 'soc02', topicId: 'soc_cultura_identidade', topic: 'Etnocentrismo e relativismo cultural',
    prompt: '[Charge: junto à placa “Aldeia Kaiowá”, um indígena, ao lado de uma criança, ouve ao telefone uma gravação de atendimento ao consumidor: “para ter suas terras inundadas por uma gigantesca hidrelétrica, digite 1; para suas terras serem invadidas por fazendeiros desmatadores [...], disque 2; para levar tiros de jagunços, disque 3; para ir morar na cidade embaixo da ponte, disque 4!”.]\n\nTexto 3: “Essa perspectiva é importante para a Antropologia principalmente por ter elaborado a primeira teoria social da cultura. No entanto, ela também é responsável pela construção de outro postulado, hoje já ultrapassado, segundo a qual as sociedades têm início num estado primitivo e se tornam civilizadas com o passar dos tempos.” (Sociologia em movimento, 2016, adaptado.)',
    items: [[
      'Os povos indígenas têm sua cultura frequentemente subjugada por outros grupos étnicos, a partir de uma visão preconceituosa. Essa subjugação é fundamentada por um conceito utilizado na Antropologia, que traduz este julgamento de outras culturas. IDENTIFIQUE e EXPLIQUE o conceito.',
      'É o etnocentrismo: julgar as outras culturas tomando a própria como medida, vista como superior e correta. No século XIX, o evolucionismo cultural deu a isso aparência de ciência, ao colocar os povos em uma linha que ia do “primitivo” ao “civilizado”, com a Europa no ponto mais alto. Essa visão justificou a colonização e continua por trás da ideia de que os indígenas são atrasados e atrapalham o progresso, o que a charge denuncia ao mostrar suas terras sempre prestes a ser tomadas.',
      ['Etnocentrismo.', 'Explica: um grupo toma a própria cultura como superior ou como referência para julgar as outras.'],
    ], [
      'Na Antropologia, o relativismo cultural é uma perspectiva que se desenvolveu de forma significativa a partir das pesquisas de Franz Boas realizadas entre o final do século XIX e o princípio do século XX. EXPLIQUE o que é relativismo cultural e de que forma ele se contrapõe à prática de subjugação de culturas tratada na questão anterior.',
      'Relativismo cultural é o princípio de compreender cada cultura por seus próprios valores, história e contexto. Boas mostrou que as culturas têm trajetórias próprias e não são degraus de uma mesma escada. Isso se opõe ao etnocentrismo: se não há uma cultura que sirva de medida para todas, não há base para chamar um povo de inferior nem para dominá-lo em nome da civilização. O modo de vida indígena passa a ser visto como diferente, com lógica própria, e não como etapa atrasada.',
      ['Relativismo cultural: entender cada cultura em seu próprio contexto ou por seus próprios valores.', 'Contrapõe-se ao etnocentrismo: nega a hierarquia entre culturas e, com ela, a justificativa da dominação.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'geo01', topicId: 'geo_geopolitica_regional', topic: 'Importância estratégica da Crimeia',
    prompt: '“No início de 2014, a Crimeia se tornou foco de uma das piores crises entre a Rússia e países como EUA e Reino Unido desde a Guerra Fria, depois que o ex-presidente da Ucrânia, o líder pró-russo Viktor Yanukovych, foi deposto após uma série de protestos. O povo ucraniano estava dividido entre aqueles que queriam uma maior integração com a Rússia e aqueles que apoiavam uma aliança com a União Europeia. E Moscou decidiu intervir. Ao longo de fevereiro de 2014, o presidente russo estava enviando discretamente milhares de tropas adicionais para as bases que a Rússia tinha na Crimeia.” (BBC News Brasil, 1 de março de 2022.)',
    items: [[
      'Com relação à disputa pela Península da Crimeia envolvendo Ucrânia e Rússia, no contexto atual da guerra entre os dois países aponte TRÊS razões pelas quais essa região se reveste de importância para os envolvidos nesse conflito.',
      '1) Posição militar: a península domina o norte do Mar Negro e abriga em Sebastopol a base da frota russa, de onde se controla a circulação de navios. 2) Apoio à guerra: anexada em 2014, serve de rota para levar tropas e suprimentos russos ao sul da Ucrânia. 3) Economia: seus portos e os do entorno escoam grãos e outros produtos, e a área é passagem de rotas de energia. Também conta o valor histórico e simbólico, já que grande parte da população é de língua russa.',
      ['Primeira razão válida, como a posição estratégica ou a base naval no Mar Negro.', 'Segunda razão válida, diferente, como o abastecimento das tropas russas no sul da Ucrânia ou a expansão territorial.', 'Terceira razão válida, diferente, como portos, escoamento de grãos, gasodutos ou população de origem russa.'],
    ]],
  },
  {
    code: 'geo02', topicId: 'geo_economica_brasil', topic: 'Criação de novos estados',
    prompt: '“Você certamente cresceu sabendo que o Brasil tem apenas 26 estados, além do Distrito Federal. Mas algumas propostas que tramitam há tempos no Congresso querem ampliar esse número e criar novas unidades dentro da federação. A depender dessas ideias, Tapajós, Carajás, Maranhão do Sul, Pampa, Guanabara e tantos outros territórios virariam novas estrelas na constelação da bandeira brasileira.” (Gazeta do Povo, 17 de agosto de 2022.)\n\nAcerca da criação de novos estados e territórios federais, responda:',
    items: [[
      'Cite DUAS razões que são apresentadas como justificativas para a criação de novos estados da federação.',
      'A grande distância entre algumas regiões e a capital do estado, que dificulta o acesso a serviços públicos, e a busca de melhor distribuição dos recursos, já que essas regiões dizem receber menos do que arrecadam. Também se alegam diferenças culturais.',
      ['Primeira razão válida, como distância da capital, distribuição de recursos, diferenças culturais ou interesse de grupos políticos locais.', 'Segunda razão válida, diferente da primeira.'],
    ], [
      'Apresente UM argumento desfavorável à criação de novos estados.',
      'O custo: um novo estado exige governador, assembleia, tribunais, secretarias e sedes, e muitos não arrecadariam o bastante para se manter, dependendo de repasses da União.',
      ['Argumento contrário válido, como o alto custo da máquina pública ou o acirramento da disputa por recursos federais.'],
    ]],
  },
  {
    code: 'geo03', topicId: 'geo_economica_brasil', topic: 'O trabalhador just-in-time',
    prompt: '“No início de 2019, segundo dados da Pesquisa Nacional por Amostra de Domicílios (PNAD), 3,8 milhões de brasileiros tinham no trabalho por aplicativo sua principal fonte de renda. [...] Estamos acompanhando em ato uma nova forma de controle, gerenciamento e organização do trabalho, que está amplamente relacionada ao trabalho mediado por plataformas digitais mas não se restringe a ele [...]. É possível também conceituá-la como um amplo processo de informalização do trabalho, processo que traz mudanças qualitativas para a própria definição de trabalho informal.” (Ludmila Costhek Abílio, Estudos Avançados, 2020.)\n\n[Charge: a mochila vermelha de um entregador, enorme, flutua quase toda submersa, como um iceberg. No topo, minúsculo, um homem ergue uma placa: “SOS”.]\n\nDe acordo com o texto e a charge acima, responda:',
    items: [[
      'A qual processo o texto e a charge se referem?',
      'À uberização do trabalho.',
      ['Uberização (do trabalho).'],
    ], [
      'Cite e explique DOIS fatores que caracterizam esse tipo de ocupação e levam à precarização do trabalho.',
      'Primeiro, a falta de garantias trabalhistas: sem vínculo reconhecido, o trabalhador não tem férias, décimo terceiro, descanso pago nem amparo da empresa se adoecer ou se acidentar. Segundo, a renda baixa e incerta: ele recebe por tarefa, paga do próprio bolso veículo, combustível e celular e, para compensar, estica a jornada, o que aumenta o cansaço e o risco de acidente.',
      ['Primeiro fator, com explicação, como ausência de direitos, falta de regulamentação, baixa remuneração, jornada extensa ou risco de acidentes.', 'Segundo fator, com explicação, diferente do primeiro, como renda instável ou custos assumidos pelo trabalhador.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'geo04', topicId: 'geo_climatologia_socioambiental', topic: 'Turismo predatório e turismo sustentável',
    prompt: 'Texto 1: uma antropóloga documentou, ao longo de 14 anos, as transformações que a chegada em massa de turistas provoca em lugarejos de países como Tailândia, Butão, Mali e Bolívia. Ela identifica uma dinâmica que se repete, a “globalização do turismo”: um lugar remoto é “descoberto” por algum aventureiro estrangeiro, a notícia se espalha, guias passam a escrever sobre o local e uma onda de viajantes começa a ir para lá. (G1, 31/01/2014, resumido.)\n\nTexto 2: “O Turismo Sustentável surge como resposta para o turismo em massa que tem como impacto a degradação dos destinos visitados. [...] ‘Se por um lado o turismo predatório pode levar ao esgotamento dos recursos naturais, assim como à descaracterização cultural e desequilíbrio social, o turismo sustentável é composto pelos mesmos pilares do desenvolvimento sustentável – eficiência econômica, justiça social e prudência ecológica.’ – ICMBio.” (Envolverde, 30/06/2020.)\n\nComo se pode ver nos textos acima, o turismo é uma atividade econômica relevante, mas que pode trazer tanto benefícios quanto malefícios para a sociedade e o meio ambiente. Sobre a atividade turística no Brasil e no mundo, responda:',
    items: [[
      'Por que os países pobres e emergentes são os que mais sofrem com o turismo predatório e a degradação ambiental provocada por esta atividade?',
      'Porque dependem mais da renda do turismo e têm menos meios de controlá-lo. Com desemprego e desigualdade, a população aceita trabalhos precários, e os governos aceitam empreendimentos sem exigir muito. A lei ambiental costuma ser frágil, a fiscalização é pequena, e faltam esgoto, coleta de lixo e planejamento para receber tanta gente. O lucro fica em grande parte com empresas de fora, e o dano fica no lugar.',
      ['Dependência econômica, pobreza ou desemprego, que levam a aceitar o turismo a qualquer custo.', 'Fragilidade do Estado: pouca regulação, fiscalização, planejamento ou infraestrutura.'],
    ], [
      'Apresente TRÊS argumentos que atestem que o turismo sustentável pode ajudar na conservação do meio ambiente?',
      '1) A natureza preservada é o próprio atrativo, o que dá motivo econômico para conservá-la. 2) A renda de ingressos e taxas pode manter parques e outras unidades de conservação. 3) A visita bem orientada educa o turista e a comunidade para o cuidado com o ambiente. Além disso, oferece renda no lugar de atividades mais degradantes, como o desmatamento para pasto.',
      ['Primeiro argumento válido, como a dependência de um ambiente preservado ou a criação de unidades de conservação.', 'Segundo argumento válido, diferente, como a arrecadação reinvestida em proteção.', 'Terceiro argumento válido, diferente, como a educação ambiental ou a substituição de atividades mais degradantes.'],
    ]],
    note: 'O primeiro texto foi resumido a partir da reportagem.',
  },
  {
    code: 'his01', topicId: 'his_imperialismo_guerras', topic: 'Primeira Guerra: uma nova visão de mundo',
    prompt: 'Trecho I: “Em 1916, em meio à guerra, Marcel Duchamp (1887-1968) produzia a obra Roda de Bicicleta. Nem a roda servia para andar, nem o banco servia para sentar. [...] Depois de sua Roda de Bicicleta, o mundo das artes não seria mais o mesmo. Depois da Primeira Guerra Mundial, o mundo não seria mais o mesmo.” (Campos e Miranda, 2005.)\n\nTrecho II: “A humanidade sobreviveu. Contudo, o grande edifício da civilização do século XX desmoronou nas chamas da guerra mundial, quando suas colunas ruíram. Não há como compreender o Breve Século XX sem ela. Ele foi marcado pela guerra. Viveu e pensou em termos de guerra mundial, mesmo quando os canhões se calavam e as bombas não explodiam.” (Eric Hobsbawm, A Era dos Extremos, 1995.)',
    items: [[
      'Aponte UMA razão para que a Primeira Guerra Mundial seja apontada como marco de uma nova forma de ver o mundo.',
      'A guerra destruiu a confiança no progresso. No século XIX, muitos europeus acreditavam que ciência e técnica levariam a humanidade sempre para a frente; entre 1914 e 1918, essa mesma técnica produziu metralhadoras, tanques e gás venenoso e cerca de dez milhões de soldados mortos. A Europa, que se dizia modelo de civilização, passou a ser questionada, e a arte de Duchamp expressa esse absurdo.',
      ['Aponta uma razão válida, como a mortalidade em massa, a tecnologia a serviço da destruição, a descrença no progresso, o questionamento da civilização europeia ou o fim de impérios.'],
    ], [
      'Explique como, a partir da Primeira Guerra Mundial, o temor de uma nova guerra passou a fazer parte do cotidiano.',
      'A guerra terminou sem resolver os conflitos que a causaram. O Tratado de Versalhes humilhou a Alemanha, impérios desfeitos deixaram fronteiras disputadas, e a crise econômica alimentou nacionalismos agressivos. A paz parecia um intervalo, e de fato veio a Segunda Guerra. Depois de 1945, o medo mudou de forma: na Guerra Fria, as armas nucleares faziam de qualquer crise a ameaça do fim do mundo. É o que diz Hobsbawm: o século “pensou em termos de guerra mundial” mesmo quando não havia combate.',
      ['O desfecho da guerra deixou tensões que preparavam novos conflitos, como Versalhes, fronteiras ou nacionalismos.', 'A possibilidade de uma guerra destrutiva permaneceu ao longo do século, como na Segunda Guerra ou na Guerra Fria.'],
    ]],
    note: 'A primeira versão da Roda de Bicicleta é de 1913; a de 1916 é uma réplica feita pelo artista em Nova York.',
  },
  {
    code: 'his02', topicId: 'his_primeira_republica_vargas', topic: 'Semana de 22 e modernismo',
    prompt: 'Trecho I: “[...] a Semana de Arte Moderna, de fevereiro de 1922, tem sido considerada o marco inaugural do modernismo. Em 1922, já estavam firmadas as duas preocupações centrais do movimento em sua primeira fase (1917-1924). A primeira tinha a ver com a necessidade de atualizar a produção artística feita no país a um novo tempo, o que justificava a polêmica com os chamados ‘passadistas’. A segunda dizia respeito ao ingresso do país no concerto das nações cultas, isto é, no universo moderno.” (Eduardo Jardim, 2022.)\n\nTrecho II: “[...] uma nova perspectiva de atuação, a propor um duplo caminho: a) romper com a arte de importação; b) pesquisar o popular. Ou seja, através do dado popular, restaurar a dignidade da língua e das manifestações populares a influir na literatura.” (Aracy Amaral, 2012.)\n\nSobre o movimento modernista, oficialmente inaugurado com a Semana de Arte Moderna de 1922:',
    items: [[
      'Cite UMA crítica do movimento modernista às expressões de arte desenvolvidas no Brasil dos anos 1920.',
      'A crítica à cópia de modelos europeus antigos, vista no parnasianismo, com seus versos rígidos e linguagem rebuscada, e no academicismo das artes visuais. Para os modernistas, essa arte “passadista” não falava do Brasil nem do seu tempo.',
      ['Crítica válida, como a imitação de padrões europeus, o parnasianismo, o academicismo ou a falta de arte genuinamente brasileira.'],
    ], [
      'Explique UMA característica do movimento modernista, levando em consideração o contexto sociocultural do Brasil naquele momento.',
      'A busca de uma identidade nacional a partir da cultura popular. Em 1922 o país comemorava cem anos de independência, e São Paulo crescia com a indústria e os imigrantes, mas a arte oficial ainda seguia a Europa. Os modernistas passaram a usar a fala do dia a dia, as lendas, a música e o folclore como matéria de criação. Oswald de Andrade resumiu o método na antropofagia, em 1928: devorar o que vem de fora e transformá-lo em algo brasileiro.',
      ['Característica do modernismo, como valorização do popular, linguagem coloquial, nacionalismo, antropofagia ou revisão do passado.', 'Relaciona ao contexto brasileiro da época, como o centenário da independência, a urbanização, a diversidade cultural ou a influência europeia.'],
    ]],
  },
  {
    code: 'his03', topicId: 'his_imperialismo_guerras', topic: 'Ascensão do fascismo italiano',
    prompt: '“Em 1919 e 1920, a Itália foi varrida por greves e movimentos sociais diversos, que culminaram com um fato que muito impressionou os contemporâneos: a ocupação das fábricas pelos operários, o que para muitos pareceu o início de uma nova revolução bolchevique. [...] Foi nesse contexto que o fascismo começou a aparecer [...]. Partindo de várias regiões da Itália, milhares de milicianos fascistas (os camisas negras) invadiram a capital, ocupando prédios públicos e estações ferroviárias. O Exército poderia tê-los dispersado com facilidades, mas o rei Vittorio Emanuele III recusou-se a decretar o estado de sítio. Ao contrário, convidou Mussolini a integrar o governo.” (João Fábio Bertonha, Fascismo, nazismo, integralismo, 2006.)\n\nSobre a ascensão do fascismo, oficialmente ocorrida em 1922, responda:',
    items: [[
      'Cite DUAS características do fascismo italiano.',
      'Ultranacionalismo e autoritarismo, com um Estado forte concentrado no líder, o Duce. Também servem militarismo, anticomunismo, culto ao chefe, uso da violência por milícias e corporativismo.',
      ['Primeira característica válida, como ultranacionalismo, autoritarismo, militarismo, anticomunismo ou culto ao líder.', 'Segunda característica válida, diferente da primeira.'],
    ], [
      'Explique a relação entre o temor de uma revolução comunista (bolchevique) e a Marcha sobre Roma (1922) que dá início ao governo fascista na Itália.',
      'As greves e a ocupação das fábricas, logo depois da Revolução Russa, assustaram industriais, donos de terra e classe média. Os fascistas se ofereceram como barreira: seus camisas negras atacavam sindicatos e partidos de esquerda, e por isso receberam dinheiro e tolerância das elites e das autoridades. Na Marcha sobre Roma, esse apoio decidiu o resultado. O rei poderia ter usado o Exército, mas preferiu entregar o governo a Mussolini, visto como garantia de ordem contra o comunismo. A marcha funcionou menos por força própria do que pelo medo da revolução.',
      ['Greves e ocupação de fábricas criaram o medo de uma revolução comunista.', 'O fascismo se apresentou como força anticomunista ou de ordem e ganhou apoio.', 'Esse apoio permitiu a chegada de Mussolini ao poder com a Marcha sobre Roma.'],
    ]],
  },
  {
    code: 'his04', topicId: 'his_guerra_fria_contemporaneo', topic: 'Glasnost, perestroika e o fim da URSS',
    prompt: 'Trecho I: “Em 1985, Mikhail Gorbachov [...] assumiu o poder no Kremlin, lançando as políticas reformistas da glasnost (transparência) e da perestroika (reestruturação). A nova liderança desencadeou, no plano interno, uma política de descentralização e abertura política e econômica. Fomentou-se a ampliação de um setor mercantil e maior associação ao capital estrangeiro.” (Paulo Fagundes Vizentini, História do século XX.)\n\nTrecho II: “Entre 1985 e 1991, a União Soviética, tentando enfrentar desafios internos e externos que se acumulavam, passou por um período de profundas turbulências: a perestroika e a glasnost. [...] Diante dos impasses, num jogo político cerrado e exacerbado por tensões crescentes, a segunda superpotência mundial desintegrou-se.” (Daniel Aarão Reis Filho, 2003.)\n\nSobre a crise e desintegração da União Soviética, responda:',
    items: [[
      'Indique UMA diferença entre a glasnost e a perestroika.',
      'A glasnost foi a abertura política: menos censura e mais transparência e liberdade de expressão. A perestroika foi a reforma econômica: descentralização, espaço para negócios privados e capital estrangeiro.',
      ['Glasnost: abertura política ou transparência.', 'Perestroika: reestruturação ou reforma econômica.'],
    ], [
      'Qual foi o principal resultado do fracasso dessas políticas reformistas para os países do bloco soviético?',
      'A desintegração da União Soviética, em dezembro de 1991, e o fim do bloco socialista. A economia piorou com a reforma, enquanto a liberdade de expressão deu voz às críticas e aos nacionalismos. Os países do Leste Europeu derrubaram seus governos comunistas a partir de 1989, e as quinze repúblicas soviéticas se tornaram independentes, passando em geral ao capitalismo, em meio à crise.',
      ['Desintegração da União Soviética ou do bloco socialista.', 'Relaciona ao aumento das tensões políticas, aos nacionalismos ou à independência das repúblicas.'],
    ]],
    note: 'O caderno grafa “glasnot”; aqui está a forma corrente, glasnost.',
  },
  {
    code: 'fil01', topicId: 'fil_aristoteles', topic: 'As quatro causas e o telescópio James Webb',
    prompt: 'Considere a noção de Aristóteles de que o ser das coisas se estrutura a partir de quatro causas (material, formal, eficiente e final).',
    items: [[
      'Considerando a noção de Aristóteles de que o ser das coisas se estrutura a partir de quatro causas (material, formal, eficiente e final), quais são as razões de ser do novo telescópio espacial da NASA, o James Webb?',
      'Causa material, aquilo de que é feito: metais, espelhos de berílio cobertos de ouro, circuitos. Causa formal, o que ele é, sua estrutura: um telescópio espacial, com espelho, instrumentos e escudo solar dispostos para captar infravermelho. Causa eficiente, quem o produziu: os cientistas e engenheiros da NASA e de suas parceiras, as agências europeia e canadense. Causa final, para que existe: observar as estrelas e galáxias mais distantes e entender a origem do universo. Para Aristóteles, a final é a mais importante, porque explica as outras: os materiais e a forma foram escolhidos em função dela.',
      ['Causa material: do que é feito (metal, espelhos, circuitos).', 'Causa formal: a forma ou essência de telescópio espacial.', 'Causa eficiente: quem o fez (NASA, engenheiros).', 'Causa final: a finalidade, observar o universo distante.'],
    ]],
  },
  {
    code: 'fil02', topicId: 'fil_medieval', topic: 'Agostinho: fé, razão e verdade',
    prompt: 'Nas Confissões, capítulo XXIII, Felicidade e verdade, Agostinho escreve: “encontrei muitos que gostam de enganar, mas ninguém que quisesse ser enganado”. Considera-se que uma pessoa alcançou a maioridade quando consegue discernir, por seus próprios meios, entre o verdadeiro e o falso. Assim, a pessoa deve manter seu compromisso com a verdade e se livrar do engano.',
    items: [[
      'Para Agostinho, quais são os caminhos para alcançar a verdade? São compatíveis entre si?',
      'Os caminhos são a fé e a razão. E são compatíveis, porque a verdade é uma só e vem de Deus: o que a razão descobre corretamente não pode contradizer o que a fé revela. Os dois se ajudam, como resume a fórmula “crê para que entendas, entende para que creias”. A fé orienta a busca, e a razão aprofunda o que se crê. Agostinho ensina ainda que a verdade se encontra voltando-se para o interior, onde Deus ilumina o entendimento.',
      ['Os caminhos são a fé (ou religião) e a razão (ou ciência).', 'São compatíveis.', 'Justifica: há uma única verdade, à qual os dois levam.'],
    ]],
  },
];

const SONETO_XCVIII = 'Soneto XCVIII, de Cláudio Manuel da Costa.\n\n“Destes penhascos fez a natureza\nO berço em que nasci: oh! quem cuidara\nQue entre penhas tão duras se criara\nUma alma terna, um peito sem dureza.\n\nAmor, que vence os tigres, por empresa\nTomou logo render-me; ele declara\nContra o meu coração guerra tão rara,\nQue não me foi bastante a fortaleza.\n\nPor mais que eu mesmo conhecesse o dano,\nA que dava ocasião minha brandura,\nNunca pude fugir ao cego engano:\n\nVós, que ostentais a condição mais dura,\nTemei, penhas, temei, que Amor tirano,\nOnde há mais resistência, mais se apura.”\n\nGlossário. Penha: massa rochosa, saliente e isolada, localizada na encosta ou no dorso de uma serra.';

export const h2022: Entrada[] = [
  {
    code: 'lit01', topicId: 'por_lit_classica_barroca', topic: 'Carta de Caminha: “salvar esta gente”',
    prompt: 'A Carta de Pero Vaz de Caminha é apontada por Alfredo Bosi como uma das principais manifestações de uma literatura de viagens, que se tornou típica no período da Literatura Brasileira denominada de Quinhentista. Leia um trecho a seguir:\n\n“Esta terra, Senhor, parece-me que, da ponta que mais contra o sul vimos, até à outra ponta que contra o norte vem, de que nós deste porto houvemos vista, será tamanha que haverá nela bem vinte ou vinte e cinco léguas de costa. [...] Até agora não pudemos saber se há ouro ou prata nela, ou outra coisa de metal, ou ferro; nem lha vimos. Contudo a terra em si é de muito bons ares frescos e temperados como os de Entre-Douro-e-Minho [...]. Águas são muitas; infinitas. Em tal maneira é graciosa que, querendo-a aproveitar, dar-se-á nela tudo; por causa das águas que tem! Contudo, o melhor fruto que dela se pode tirar parece-me que será salvar esta gente. E esta deve ser a principal semente que Vossa Alteza em ela deve lançar.”\n\nNeste trecho, é possível compreender de que modo os recém-chegados ao território que hoje é chamado de Brasil avaliavam as pessoas que aqui encontraram.',
    items: [[
      'Qual passagem do texto permite identificar essa avaliação?',
      '“Contudo, o melhor fruto que dela se pode tirar parece-me que será salvar esta gente.” Dizer que é preciso “salvar” os indígenas supõe que lhes falta algo, a fé cristã, e que cabe aos portugueses levá-la. É um juízo de superioridade religiosa e cultural, que serviu de justificativa para a colonização.',
      ['Cita a passagem “o melhor fruto que dela se pode tirar parece-me que será salvar esta gente”.'],
    ]],
  },
  {
    code: 'lit02', topicId: 'por_texto', topic: 'O sentido de “terra” na tirinha e na Carta',
    prompt: 'Trecho da Carta de Caminha: “Em tal maneira é graciosa que, querendo-a aproveitar, dar-se-á nela tudo; por causa das águas que tem!”\n\n[Tirinha do Armandinho. Uma criança indígena conta a Armandinho: “Perguntaram se a terra era nossa... e minha avó disse que não! Por isso expulsaram a gente!”. No quadro seguinte, explica: “Aquela terra nunca foi ‘nossa’... nós que somos daquela terra!”.]\n\nNa tirinha, Armandinho escuta uma criança indígena, que reflete acerca da noção de “terra”.',
    items: [[
      'Qual a diferença de sentido atribuído à “terra” em relação ao sentido da mesma palavra na Carta da Caminha?',
      'Na Carta, terra é recurso: algo a ser possuído e “aproveitado”, avaliado pelo que pode render em colheitas, água ou metais. Na tirinha, terra é pertencimento: a criança inverte a relação de posse, pois não é a terra que é “nossa”, “nós que somos daquela terra”. O choque entre as duas ideias explica a expulsão narrada: quem não se declara dono, na lógica do colonizador, perde o lugar.',
      ['Na Carta, a terra é recurso, propriedade ou fonte de proveito econômico.', 'Na tirinha, a terra é lugar de pertencimento, identidade ou origem.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'lit03', topicId: 'por_lit_classica_barroca', topic: 'Cláudio Manuel da Costa: a pedra mineira',
    prompt: SONETO_XCVIII,
    items: [[
      'Nas poesias do Arcadismo, a natureza e o homem são, em geral, alçados a uma universalidade abstrata cujo modelo é a tradição mitológica e pastoril greco-latina. No entanto, há momentos em que a “cor local” se infiltra na poesia árcade. Isso ocorre, por exemplo, em alguns poemas de Cláudio Manuel da Costa nos quais encontramos uma intensa incorporação da paisagem mineira articulada em sua “imaginação da pedra”. Qual elemento da “paisagem local” foi incorporado ao Soneto e como o narrador se relaciona com ele?',
      'O elemento é a montanha rochosa de Minas Gerais, nos “penhascos” e nas “penhas” em que o eu lírico diz ter nascido. A relação é de contraste: entre pedras “tão duras” criou-se “uma alma terna, um peito sem dureza”. O lugar é seu berço, mas o temperamento é o oposto dele, e essa ternura o deixa indefeso diante do Amor.',
      ['Elemento: penhascos, penhas ou a paisagem rochosa e montanhosa de Minas.', 'Relação de contraste ou oposição: pedra dura e alma terna.'],
    ]],
  },
  {
    code: 'lit04', topicId: 'por_lit_classica_barroca', topic: 'Personificação das penhas',
    prompt: SONETO_XCVIII,
    items: [[
      'Há, em uma passagem do poema, uma “personificação” do “elemento local” e uma interlocução do narrador do poema com ele. Aponte tal passagem indicando os versos em que ela ocorre.',
      'É o último terceto: “Vós, que ostentais a condição mais dura, / Temei, penhas, temei, que Amor tirano, / Onde há mais resistência, mais se apura.” O eu lírico se dirige às pedras com o pronome “vós”, o vocativo “penhas” e o imperativo “temei”, como se elas pudessem ouvir e sentir medo.',
      ['Indica o último terceto (“Vós, que ostentais... / Temei, penhas, temei... / Onde há mais resistência...”).'],
    ]],
  },
  {
    code: 'soc01', topicId: 'soc_trabalho_sociedade', topic: 'O que é uberização do trabalho',
    prompt: '[Charge: um entregador de bicicleta, com mochila de aplicativo, cercado de setas com frases: “Ele não é empregado do restaurante”, “Ele não é empregado de quem encomenda”, “Ele não é empregado da empresa de entrega”, “Ele aluga a bicicleta para trabalhar”, “Ele não tem férias”, “Ele não folga no fim de semana”, “Ele não tem plano de saúde”, “Ele não vai se aposentar”.]',
    items: [[
      'Segundo a literatura sociológica, as dinâmicas do trabalho contemporâneo podem ser compreendidas a partir de uma comparação com a forma de trabalho dos aplicativos de serviços. Nesse sentido, explique o que é “uberização do trabalho”.',
      'É a organização do trabalho em que uma plataforma digital intermedeia o serviço e trata quem o executa como autônomo, e não como empregado. Resulta das transformações recentes do capitalismo, com tecnologia, terceirização e leis mais flexíveis. A empresa define preço, distribui as tarefas e avalia, mas não assume obrigação. O trabalhador arca com veículo, combustível, manutenção e risco de acidente, ganha só quando há chamado e, por isso, faz jornadas longas e irregulares, sem férias, folga paga ou aposentadoria garantida. A charge resume: ele não é empregado de ninguém, embora trabalhe para todos. O termo vem da Uber, mas o modelo se espalhou por muitos outros setores.',
      ['Trabalho mediado por plataformas ou forma recente de organização do trabalho no capitalismo.', 'Precarização: ausência de vínculo, direitos ou regulação.', 'Consequência para o trabalhador: custos por conta própria, jornadas longas ou trabalho intermitente.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'soc02', topicId: 'soc_cultura_identidade', topic: 'Redes sociais e construção da identidade',
    prompt: '[Tirinha: um personagem vê “todo mundo sendo cancelado” e decide: “pra evitar errar vou ficar deitado... pra sempre...”. Mesmo imóvel, é julgado por quem passa: “Decepção”, “Vou te expor!”.]\n\n“(...) a popularidade nesses ambientes é disputada moldando interações competitivas que tendem a premiar os mais bem sucedidos em angariar apoio a suas postagens, as quais agregam seguidores ao usuário, conferindo-lhe o grau máximo de sucesso online: a condição de influenciador digital, ‘protagonismo’ ou apenas satisfação de tornar-se o centro momentâneo das atenções. Nesse meio, explicações simplistas com apelos morais encontram potencial de difusão.” (Machado e Miskolci, Sociologia & Antropologia, 2019.)',
    items: [[
      'A sociologia entende que as identidades pessoais são construídas socialmente, como parte dos processos de socialização. Explique como a ampliação das comunicações digitais e das redes sociais podem afetar esses processos.',
      'A identidade se forma na convivência: com família, escola e amigos, a pessoa aprende normas e valores e descobre como é vista. As redes ampliam muito esse círculo. De um lado, oferecem contato com grupos e modos de vida que não existem no lugar onde se vive, o que dá mais liberdade para se definir, caso, por exemplo, de jovens que encontram ali apoio para sua identidade. De outro, criam um novo controle: tudo é exposto, medido em curtidas e julgado depressa, às vezes com cancelamento. A pessoa passa a se moldar à aprovação do público, o que pode gerar ansiedade, depressão ou o medo de agir mostrado na tirinha. A velocidade ainda favorece julgamentos simplistas e notícias falsas.',
      ['A identidade se constrói na interação com os outros (socialização).', 'As redes ampliam ou aceleram os contatos e as referências para formar a identidade.', 'As redes trazem pressão, controle social ou exposição, com efeitos como ansiedade, julgamento ou busca de aprovação.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'geo01', topicId: 'geo_populacao_urbana_brasil', topic: 'Marco temporal das terras indígenas',
    prompt: '“O território é um conceito essencial para a ciência geográfica, sobretudo quando estuda as formas como o Estado ordena e organiza o seu espaço. [...] Recentemente o Governo, o Congresso Nacional e o Supremo Tribunal de Justiça, além da própria sociedade e dos movimentos indígenas, têm debatido a adoção do Marco Temporal (data de promulgação da Constituição de 1988) para a demarcação de terras indígenas no território nacional.”\n\n[Charge: um homem de terno, com chapéu de fazendeiro, abocanha a borda de um território verde onde está de pé um grupo de indígenas.]',
    items: [[
      'Quem seriam os grandes beneficiados pela aprovação do marco temporal para a demarcação das terras indígenas no território nacional? (cite três grupos)',
      'Grandes proprietários e empresas do agronegócio, mineradoras e madeireiras. Também se beneficiariam grileiros, a indústria de insumos agrícolas e fundos que investem em terras e commodities.',
      ['Primeiro grupo válido, como agronegócio, ruralistas ou grandes proprietários.', 'Segundo grupo válido, diferente, como mineradoras.', 'Terceiro grupo válido, diferente, como madeireiras, grileiros ou indústria de insumos.'],
    ], [
      'Comente dois motivos pelos quais os povos indígenas brasileiros são contrários à instituição do marco temporal para os processos de demarcação das terras indígenas no Brasil.',
      'Primeiro, muitos povos não estavam em suas terras em 5 de outubro de 1988 porque tinham sido expulsos à força, inclusive durante a ditadura. Exigir a presença naquela data premia quem os expulsou. Segundo, a Constituição reconhece os direitos indígenas como originários, isto é, anteriores ao próprio Estado, e fixar uma data os restringe. Na prática, povos que se deslocaram, ou cujas terras ainda estão em processo de demarcação, perderiam o reconhecimento.',
      ['Primeiro motivo comentado, como a expulsão de povos de suas terras antes de 1988.', 'Segundo motivo comentado, diferente, como o caráter originário do direito ou a perda de áreas ocupadas ou em demarcação depois dessa data.'],
    ]],
    note: `${SEM_IMAGEM} O julgamento do tema cabe ao Supremo Tribunal Federal (STF), e não ao “Supremo Tribunal de Justiça” do texto. Em 2023 o STF rejeitou a tese, e o Congresso a recolocou em lei (Lei 14.701/2023), o que reabriu a disputa.`,
  },
  {
    code: 'geo02', topicId: 'geo_populacao_urbana_brasil', topic: 'Segurança alimentar entre 2004 e 2020',
    prompt: 'Observe o gráfico “Geografia da Fome”.\n\nNele se percebe que de 2004 a 2013 os índices de Segurança Alimentar subiram de 64,8% para 77,1% na população brasileira. Já a soma dos diferentes índices de Insegurança Alimentar baixou, no mesmo período, de 35,3% em 2004 para 22,9% da população em 2013. Revertendo as tendências anteriormente retratadas, o período de 2013 a 2020 foi marcado por um decréscimo da Segurança Alimentar (de 77,1% em 2013 para 44,8% em 2020) e um aumento da Insegurança Alimentar (de 22,9% em 2013 para 55,2% em 2020).\n\nApós ler o gráfico e o texto acima, responda:',
    items: [[
      'Apresente três justificativas para o aumento da Segurança Alimentar no Brasil no período de 2004 a 2013.',
      '1) O Bolsa Família, que deu renda às famílias mais pobres. 2) O crescimento da economia, com mais emprego formal e reajuste do salário mínimo acima da inflação. 3) Programas de alimentação e de apoio à agricultura familiar, como a merenda escolar (PNAE) e o Programa de Aquisição de Alimentos (PAA).',
      ['Primeira justificativa válida, como o Bolsa Família.', 'Segunda justificativa válida, diferente, como crescimento econômico, emprego ou aumento real do salário mínimo.', 'Terceira justificativa válida, diferente, como PNAE, PAA ou outras políticas de alimentação.'],
    ], [
      'Apresente duas justificativas para o crescimento da Insegurança Alimentar no Brasil no período de 2013 a 2020.',
      '1) A crise econômica iniciada em meados da década, com desemprego, informalidade e corte de gastos em políticas sociais. 2) A pandemia de covid-19, em 2020, que tirou renda de milhões de pessoas enquanto o preço dos alimentos subia.',
      ['Primeira justificativa válida, como crise econômica, desemprego, corte de gastos sociais ou reforma trabalhista e informalidade.', 'Segunda justificativa válida, diferente, como a pandemia ou salários abaixo da inflação.'],
    ]],
    figures: [['geo02', 'Gráfico de linhas, de 2004 a 2020. Segurança alimentar: 64,8%, 69,6%, 77,1%, 63,3% e 44,8%. Insegurança alimentar leve: 13,8%, 15,8%, 12,6%, 20,7% e 34,7%. Moderada: 12,0%, 8,0%, 6,1%, 10,1% e 11,5%. Grave: 9,5%, 6,6%, 4,2%, 5,8% e 9,0%. Os anos são 2004, 2009, 2013, 2018 e 2020.']],
    note: 'O caderno repete 35,3% como a insegurança de 2013. Pelo gráfico, e pelo próprio texto uma linha antes, o valor é 22,9%; o enunciado aqui foi corrigido.',
  },
  {
    code: 'geo03', topicId: 'geo_populacao_urbana_brasil', topic: 'Quilombolas e conflito por terra',
    prompt: 'Exclusão social\n\n“Comunidade quilombola do Espírito Santo faz retomada para impedir novo avanço do monocultivo. A comunidade quilombola do Angelim 1 abriu uma nova retomada nesse sábado (23 de outubro) para impedir que a Suzano [...] expanda os monocultivos de eucalipto em áreas já demarcadas como Território Quilombola Tradicional do Sapê do Norte. Moradores do Angelim 1 se revezam desde então, plantando alimentos e árvores nativas, de forma a iniciar a recuperação do solo degradado por décadas de deserto verde (monoculturas de eucalipto). A ideia é priorizar a recuperação de nascentes e lagoas [...].” (Século Diário, 25/10/2021.)',
    items: [[
      'Porque as terras ocupadas por povos quilombolas e demais populações tradicionais no Brasil (como seringueiros, castanheiros, pescadores artesanais, caiçaras, apanhadores de flores, etc.) são constantemente invadidas por agentes capitalistas diversos? Cite dois motivos.',
      'Porque são terras bem conservadas, com água, madeira, solo e minérios que interessam às empresas, e ficam na rota de expansão de commodities, como soja, eucalipto e minério. O racismo contra esses povos e a demora em titular os territórios facilitam a invasão.',
      ['Primeiro motivo válido, como a conservação e os recursos naturais dessas terras.', 'Segundo motivo válido, diferente, como a expansão das commodities, o preconceito contra esses povos ou a falta de titulação.'],
    ], [
      'Qual é a importância de conhecermos e reconhecermos os povos tradicionais do Brasil, como as comunidades quilombolas e os povos originários (indígenas), e seus direitos territoriais? Cite três fatores.',
      '1) Respeito à diversidade cultural e aos direitos de quem ocupa essas terras há séculos ou milênios. 2) Conservação da biodiversidade, pois seu modo de vida mantém florestas e nascentes. 3) Valorização dos seus conhecimentos, como o uso medicinal e alimentar das plantas.',
      ['Primeiro fator válido, como respeito aos direitos ou à diversidade cultural.', 'Segundo fator válido, diferente, como a conservação da biodiversidade.', 'Terceiro fator válido, diferente, como os conhecimentos tradicionais ou a ocupação histórica.'],
    ]],
  },
  {
    code: 'geo04', topicId: 'geo_geopolitica_regional', topic: 'Tribunais de Haia',
    prompt: 'Muitas Instituições Intergovernamentais Internacionais, como ONU, FAO, UNESCO, BIRD – Banco Mundial, FMI e GATT – OMC, foram criadas no pós-guerra (sobretudo pós 1945) com o objetivo de intermediar as relações diplomáticas, políticas, econômicas, sociais e culturais entre os diferentes países do planeta. Obviamente muitas delas seguem as normas ditadas pelos países mais ricos dentro da economia capitalista.\n\nO Tribunal de Haia (Corte Internacional de Justiça, sediado na cidade de Haia, Países Baixos) e o Tribunal Penal de Haia foram criados respectivamente nos anos de 1945 e 2002. Enquanto o Tribunal de Haia tem a função de julgar os Estados suspeitos de cometer crimes, o Tribunal Penal de Haia tem o papel de julgar indivíduos suspeitos de cometerem determinados crimes.',
    items: [[
      'Que tipos de crimes esses tribunais têm competência para julgar (cite três)?',
      'Genocídio, crimes contra a humanidade e crimes de guerra. O Tribunal Penal Internacional julga ainda o crime de agressão.',
      ['Primeiro crime válido, como genocídio.', 'Segundo crime válido, diferente, como crimes contra a humanidade (extermínio, escravidão, tortura, deportação forçada).', 'Terceiro crime válido, diferente, como crimes de guerra ou de agressão.'],
    ], [
      'Em novembro de 2021 no Brasil, o Congresso Nacional, através da Comissão Parlamentar de Inquérito da COVID 19 (CPI da Pandemia) decidiu enviar o relatório final produzido pela mesma ao Tribunal Penal de Haia, acusando o presidente do Brasil de ter cometido crime contra a Humanidade. Cite dois argumentos elencados no relatório redigido e aprovado pela CPI para sustentar tal acusação.',
      'O relatório sustentou que o presidente ajudou a espalhar a doença, ao incentivar aglomerações e desrespeitar medidas sanitárias, o que enquadrou como crime de epidemia e infração de medida sanitária. Também o acusou de charlatanismo, por promover remédios sem eficácia comprovada, como a cloroquina. Outros pontos foram incitação ao crime, uso irregular de verba pública, prevaricação e, no crime contra a humanidade, o tratamento dado aos povos indígenas.',
      ['Primeiro argumento do relatório, como crime de epidemia, infração de medida sanitária ou incentivo a aglomerações.', 'Segundo argumento, diferente, como charlatanismo, incitação ao crime, emprego irregular de verbas ou prevaricação.'],
    ]],
    note: 'Dois cuidados. A Corte Internacional de Justiça resolve disputas entre Estados e não julga crimes no sentido penal; quem julga pessoas é o Tribunal Penal Internacional. E o item (b) pede o que o relatório alegou: são acusações da CPI, não condenações.',
  },
  {
    code: 'his01', topicId: 'his_primeira_republica_vargas', topic: 'Voto de cabresto e coronelismo',
    prompt: '[Charge de época intitulada “As próximas eleições... ‘de cabresto’”. Um homem identificado como “Político” puxa pelo cabresto uma figura com cabeça de burro e corpo de gente, identificada como “Eleitor”, e a conduz até a urna. Do outro lado, uma mulher identificada como “Soberania” observa com ar de espanto.]',
    items: [[
      'Explique UMA prática típica do contexto eleitoral da Primeira República que justifique a alcunha de “eleições de cabresto”.',
      'O voto controlado pelos coronéis. Como o voto era aberto, o grande proprietário sabia em quem cada um votava e obrigava empregados e moradores da região a apoiar seu candidato, com ameaça de violência ou perda de trabalho, ou em troca de favores. O eleitor era levado à urna como um animal puxado pelo cabresto, que é a imagem da charge.',
      ['Prática correta, como pressão ou violência dos coronéis, voto aberto, compra de votos ou fraude nos resultados.', 'Explica como ela tirava do eleitor a liberdade de escolha.'],
    ], [
      'Indique UMA medida adotada no Brasil após esse período que tenha contribuído para que as eleições deixassem de ser vistas como “eleições de cabresto”.',
      'O voto secreto, instituído pelo Código Eleitoral de 1932, que impediu o coronel de conferir o voto. O mesmo código criou a Justiça Eleitoral.',
      ['Medida válida, como voto secreto, Código Eleitoral, Justiça Eleitoral ou urna eletrônica.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'his02', topicId: 'his_republica_liberal_atual', topic: 'Direitos indígenas e a Constituição de 1988',
    prompt: 'I. “Art. 231. São reconhecidos aos índios sua organização social, costumes, línguas, crenças e tradições, e os direitos originários sobre as terras que tradicionalmente ocupam, competindo à União demarcá-las, proteger e fazer respeitar todos os seus bens. [...] § 2º As terras tradicionalmente ocupadas pelos índios destinam-se a sua posse permanente, cabendo-lhes o usufruto exclusivo das riquezas do solo, dos rios e dos lagos nelas existentes.” (Constituição Federal de 1988.)\n\nII. “Na verdade, são os Três Poderes da nossa República Federativa que vêm costurando uma ofensiva criminosa contra os direitos indígenas, conquistados a duras penas ao longo da década entre 1978, ano do ‘Projeto de emancipação’ da ditadura [...], e 1988, ano da ‘Constituição cidadã’ que reconheceu os direitos originários dos povos indígenas sobre suas terras [...]. Chovem, de todas as instâncias e níveis dos poderes constituídos, tentativas de desfigurar a Constituição que os constituiu [...].” (A queda do céu, 2020, p. 19-20.)\n\nSobre os movimentos indígenas no Brasil, responda:',
    items: [[
      'Cite UMA demanda histórica dos povos indígenas frente ao Estado brasileiro que permanece no tempo presente.',
      'O direito à terra, com a demarcação e a proteção dos territórios que tradicionalmente ocupam.',
      ['Demanda válida, como posse e demarcação da terra, uso de seus recursos naturais ou respeito à cultura e às crenças.'],
    ], [
      'Explique de que maneira Constituição de 1988 tem sido problematizada na defesa dos direitos dos povos indígenas.',
      'A Constituição é ao mesmo tempo a principal arma e o alvo da disputa. Ela reconhece direitos originários à terra e manda a União demarcá-la, mas esse direito não se cumpre por inteiro: há territórios ainda sem demarcação, e áreas demarcadas são invadidas por garimpeiros, madeireiros e fazendeiros. Além disso, setores dos próprios poderes tentam reduzir o alcance do texto, como na tese do marco temporal, que só reconheceria terras ocupadas em 1988. Por isso os movimentos cobram que a Constituição seja cumprida e denunciam as tentativas de desfigurá-la, como faz o texto II.',
      ['A Constituição garante os direitos, sobretudo à terra, mas eles não são plenamente cumpridos.', 'Dá exemplo de ameaça, como invasão por garimpo ou agronegócio, demora na demarcação ou marco temporal.'],
    ]],
    note: 'O caderno credita o texto II a Davi Kopenawa, mas as páginas citadas de A queda do céu são do prefácio, assinado pelo antropólogo Eduardo Viveiros de Castro.',
  },
  {
    code: 'his03', topicId: 'his_imperialismo_guerras', topic: 'Belle Époque e vanguardas artísticas',
    prompt: 'No final do século XIX e início do século XX, os países do mundo ocidental vivenciaram o ápice da Belle Époque. [...] Foi o período em que se assistiu à diminuição radical das distâncias entre os países do globo pela difusão acelerada do telégrafo, das ferrovias e das rotas marítimas comerciais a vapor. Foi também a época da aceleração do avanço científico em áreas como a física, a química e a genética, e do avanço tecnológico, com o surgimento dos automóveis movidos a gasolina e dos aviões. [...] A velocidade das transformações e a euforia por elas causada produziram uma espécie de vertigem coletiva retratada de maneira vanguardista nas artes. (Adaptado de Philipp Blom, Anos vertiginosos, 2015.)',
    items: [[
      'Nesse contexto, qual o papel assumido pelas vanguardas artísticas modernistas?',
      'O de romper com a arte acadêmica e suas regras e buscar formas novas de representar um mundo que mudava depressa. Em vez de copiar a realidade, os artistas experimentaram cores, ângulos e estruturas que expressassem a velocidade, a máquina, a cidade e também a angústia do tempo.',
      ['Romper com a arte acadêmica ou tradicional.', 'Criar formas novas de representar um mundo em transformação.'],
    ], [
      'Cite e analise UM dos movimentos artísticos típicos da Belle Époque na Europa.',
      'O futurismo, lançado na Itália pelo manifesto de Marinetti, em 1909. Ele exaltava a velocidade, a máquina, a indústria e a cidade grande e desprezava museus e tradições. Na pintura, repetia formas para sugerir movimento. Traduz a euforia tecnológica da época, mas também seu lado sombrio, porque glorificava a guerra, e parte de seus membros se aproximou depois do fascismo.',
      ['Cita um movimento válido, como futurismo, impressionismo, expressionismo, cubismo ou art nouveau.', 'Analisa uma característica correta dele, relacionada ao contexto da época.'],
    ]],
  },
  {
    code: 'his04', topicId: 'his_guerra_fria_contemporaneo', topic: 'Origem do conflito na Palestina',
    prompt: 'I. “‘Trinta e três a favor. Treze contra. Dez abstenções e uma ausência. A resolução está aprovada.’ [...] a voz do brasileiro Oswaldo Aranha, na época presidente da Assembleia Geral das Nações Unidas (ONU), acabava assim de anunciar a 29 de Novembro de 1947 a aprovação do Plano de Partilha da Palestina prevendo a criação de dois Estados independentes: um Estado Judaico e um Estado Árabe.” (Esther Mucznik, Público, 2017.)\n\nII. “A limpeza étnica é um crime contra a humanidade [...]. Pode ser difícil, na esfera legal, decidir como denunciar ou lidar com aqueles que iniciaram e perpetraram a limpeza étnica na Palestina em 1948, mas é possível reconstruir seus crimes e chegar a um relato historiográfico que se mostrará mais preciso do que o realizado até o momento [...].” (Ilan Pappé, A limpeza étnica da Palestina, 2016.)\n\nOs textos se referem ao conflito que teve início na Palestina há mais de 70 anos e que se desenvolve até hoje. Sobre a questão palestina:',
    items: [[
      'Cite e analise UM dos motivos históricos para a deflagração do conflito na Palestina.',
      'A criação do Estado de Israel, em maio de 1948, com base na partilha aprovada pela ONU. A imigração judaica vinha crescendo desde o fim do século XIX, com o movimento sionista, e aumentou com a perseguição nazista e o Holocausto. A partilha dava pouco mais da metade do território ao Estado judeu, embora os árabes fossem cerca de dois terços da população. Eles a rejeitaram, e a guerra começou. Israel venceu e ampliou sua área, e mais de 700 mil palestinos perderam suas casas. A ausência de um Estado palestino mantém o conflito.',
      ['Motivo válido, como a criação do Estado de Israel, a partilha da ONU ou a imigração judaica para a Palestina.', 'Analisa o efeito: disputa pelo território com a população árabe que ali vivia.'],
    ], [
      'Cite DOIS Estados ou populações envolvidas no início do conflito em 1948.',
      'Israel e Egito. Também servem palestinos, Síria, Líbano e Jordânia (então Transjordânia).',
      ['Primeiro Estado ou população válida: israelenses, palestinos, Egito, Síria, Líbano ou Jordânia.', 'Segundo Estado ou população válida, diferente da primeira.'],
    ]],
    note: 'O caderno traz “1848” no item (b), erro de digitação: o conflito é de 1948. A banca também aceita os Estados Unidos, que apoiaram a criação de Israel mas não combateram em 1948.',
  },
  {
    code: 'fil01', topicId: 'fil_socrates_platao', topic: 'Sócrates contra o relativismo sofístico',
    prompt: '[Os sofistas, mestres de retórica na Atenas do século V a.C., ensinavam a convencer em qualquer assunto. É de Protágoras a frase “o homem é a medida de todas as coisas”.]',
    items: [[
      'De que modo as propostas de Sócrates resolveram o problema do relativismo sofístico?',
      'Para os sofistas, a verdade dependia de quem falava e de seu poder de convencer. Sócrates aceitou que as opiniões variam, mas não que todas valham o mesmo. Propôs o diálogo: por perguntas, a ironia mostra as contradições de quem julga saber, e a maiêutica ajuda a chegar a uma definição melhor. Ao perguntar “o que é a justiça?”, ele busca o que há de comum em todos os casos justos, um conceito que sirva para qualquer um. O critério deixa de ser a persuasão e passa a ser a razão examinada em conjunto, sem que Sócrates precise dizer que já possui a verdade final.',
      ['Os sofistas relativizavam a verdade, tratada como opinião ou persuasão.', 'Sócrates propõe um método racional: diálogo, ironia ou maiêutica.', 'Busca definições ou critérios comuns, que permitem avaliar as opiniões.'],
    ]],
    note: 'O caderno traz só a pergunta; a apresentação dos sofistas, entre colchetes, foi acrescentada como contexto.',
  },
  {
    code: 'fil02', topicId: 'fil_kant_idealismo', topic: 'Kant: uso público da razão',
    prompt: 'Kant define Esclarecimento [Aufklärung] como “a saída do homem de sua menoridade, da qual ele próprio é culpado. [...] Para este esclarecimento, porém, nada mais se exige senão liberdade.”',
    items: [[
      'Para Kant, o que favorece o esclarecimento? Como deve ser o uso da liberdade?',
      'O que favorece o esclarecimento é a liberdade de fazer uso público da razão, ou seja, de expor e debater ideias diante de todos, como faz quem escreve para leitores. Sozinho é difícil sair da menoridade; em um público livre para discutir, uns ajudam os outros a pensar. A liberdade deve ser usada com a própria razão e voltada ao interesse comum. Kant a distingue do uso privado, no exercício de um cargo: um oficial cumpre a ordem em serviço, mas, como cidadão, pode criticá-la publicamente.',
      ['O esclarecimento é favorecido pela liberdade ou pelo uso público da razão.', 'A liberdade deve ser exercida com a própria razão, em favor da comunidade ou de fins públicos.'],
    ]],
  },
];

const TRISTE_BAHIA = 'Texto VI: “Triste Bahia”, de Gregório de Matos.\n\n“Triste Bahia! Ó quão dessemelhante\nEstás e estou do nosso antigo estado!\nPobre te vejo a ti, tu a mi empenhado,\nRica te vi eu já, tu a mi abundante.\n\nA ti trocou-te a máquina mercante,\nQue em tua larga barra tem entrado,\nA mim foi-me trocando, e tem trocado,\nTanto negócio e tanto negociante.\n\nDeste em dar tanto açúcar excelente\nPelas drogas inúteis, que abelhuda\nSimples aceitas do sagaz Brichote.\n\nOh se quisera Deus que de repente\nUm dia amanheceras tão sisuda\nQue fora de algodão o teu capote!”';

const TRISTE_BAHIA_CAETANO = '[Texto VII: “Triste Bahia”, de Caetano Veloso (Transa). A canção começa com versos do soneto e depois os mistura a cantos de capoeira, ao afoxé, a uma invocação à Virgem e a um refrão de despedida.]';

export const h2021: Entrada[] = [
  {
    code: 'lit01', topicId: 'por_lit_classica_barroca', topic: 'Triste Bahia: riqueza e pobreza',
    prompt: TRISTE_BAHIA,
    items: [[
      'O soneto de Gregório de Matos apresenta uma crítica ao Brasil seiscentista, marcado pela desigualdade e colonialidade. A partir da leitura deste poema, responda: qual contradição é denunciada no poema?',
      'A contradição entre a riqueza produzida e a pobreza que ficou. A Bahia dá ao comércio “tanto açúcar excelente” e, mesmo assim, está “pobre” e “empenhado” está o poeta, isto é, endividado. Quem lucra são os negociantes; a terra que produz empobrece, porque troca o que tem de valor por “drogas inúteis”.',
      ['Contradição entre a riqueza gerada (açúcar, comércio) e a pobreza da cidade ou de sua população.'],
    ]],
  },
  {
    code: 'lit02', topicId: 'por_lit_classica_barroca', topic: 'Triste Bahia: quem é o culpado',
    prompt: TRISTE_BAHIA,
    items: [[
      'Ainda considerando o poema de Gregório de Matos, que ou quem se atribui a responsabilidade pela situação do país?',
      'Ao comércio colonial e aos estrangeiros que o exploram: a “máquina mercante” que entra na barra, “tanto negócio e tanto negociante” e, em especial, o “sagaz Brichote”, nome depreciativo para o comerciante estrangeiro. O poeta também repreende a própria cidade, “abelhuda” e “simples”, por aceitar a troca desvantajosa.',
      ['Responsabiliza os comerciantes, a “máquina mercante” ou os estrangeiros (“sagaz Brichote”) que exploram a cidade.'],
    ]],
  },
  {
    code: 'lit03', topicId: 'por_lit_classica_barroca', topic: 'O Barroco na “Triste Bahia” de Caetano',
    prompt: `${TRISTE_BAHIA}\n\n${TRISTE_BAHIA_CAETANO}\n\n“Bandeira branca enfiada em pau forte… / Afoxé leî, leî, leô…”\n“Oh, virgem mãe puríssima…”\n“Arriba a saia e vamo-nos embora…”`,
    items: [[
      'Considerando os textos de Gregório de Matos e de Caetano, observa-se que duas características do Barroco se mantêm no texto de Caetano. Uma é a crítica à condição do Brasil. Qual é a outra?',
      'A união de opostos, sobretudo do sagrado e do profano. A invocação à “virgem mãe puríssima” divide a letra com o afoxé, ligado ao candomblé, com a roda de capoeira e com a sensualidade de “arriba a saia”. Fé e corpo convivem sem se anular, como na poesia barroca.',
      ['Outra característica barroca presente: sagrado e profano, corporalidade, sensualidade, paradoxo ou religiosidade.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit04', topicId: 'por_lit_contemporanea', topic: '“Triste Bahia”: versos de exílio',
    prompt: `${TRISTE_BAHIA_CAETANO}\n\n[Versos da letra:]\n“Triste Bahia, oh, quão dessemelhante”\n“Pastinha já foi à África / Pra mostrar capoeira do Brasil”\n“Eu já vivo tão cansado / De viver aqui na Terra / Minha mãe, eu vou pra lua”\n“ê, vamo-nos embora, ê vamo-nos embora camará”\n“O vapor da cachoeira não navega mais no mar…”`,
    items: [[
      'No texto de Caetano Veloso, o enunciador sugere possibilidades de exílio para lidar com o cenário criticado na letra. Indique um verso que justifique essa afirmativa.',
      '“Minha mãe, eu vou pra lua”: cansado “de viver aqui na Terra”, o enunciador imagina partir para o lugar mais distante possível. Também servem “vamo-nos embora camará” e “Pastinha já foi à África”. O tema tem peso biográfico: a canção foi gravada em Londres, onde Caetano vivia exilado pela ditadura.',
      ['Indica verso que sugere partida, como “Minha mãe, eu vou pra lua”, “vamo-nos embora camará” ou “Pastinha já foi à África”.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'soc01', topicId: 'soc_cultura_identidade', topic: 'Resistência à vacina, ideologia e xenofobia',
    prompt: '“[...] uma fração dos cidadãos, sob influência de argumentos errôneos ou fake news, está a um passo de negligenciar as vacinas para seus entes mais queridos.” (Saúde, 16 dez. 2019, adaptado.)\n\n“A adesão à vacinação contra a Covid-19 caiu em quatro grandes capitais brasileiras, como mostra pesquisa Datafolha [...]. A vacina chinesa recebeu menos confiança entre os eleitores do Recife, com 42% de aceitação, seguida de Rio de Janeiro e Belo Horizonte, ambas com 52%. [...] Já a vacina desenvolvida e aprovada pelos EUA é a que tem melhor aceitação entre todos os entrevistados.” (Folha de S. Paulo, 7 nov. 2020.)\n\n“Quando a vacina Coronavac, desenvolvida pelo Instituto Butantan, em São Paulo, em parceria com o laboratório chinês Sinovac, começou a ser testada em voluntários [...], a secretária Aparecida [...] tomou uma decisão: ‘Não tomo essa vacina nem que me paguem’ [...] ‘Eles querem dominar tudo. A internet, o 5G e, agora, até a vacinação. Não vou entrar nessa’.” (UOL, 17 ago. 2020.)',
    items: [[
      'Com base em seus conhecimentos sobre a cultura e ideologia, explique a resistência de parte da população brasileira em aderir ao tipo de imunização descrita nos fragmentos.',
      'A recusa não se apoia em dados sobre a vacina, mas em quem a produziu. A pesquisa mostra isso: a mesma população aceita bem mais a vacina dos Estados Unidos que a chinesa. O motivo é ideológico: a oposição ao regime político da China, visto como ameaça comunista que “quer dominar tudo”. Soma-se o etnocentrismo, que trata o que vem de lá como inferior ou perigoso e alimenta a xenofobia contra chineses e descendentes. As redes sociais reforçam essas crenças com notícias falsas e teorias da conspiração, que circulam entre conhecidos e parecem confiáveis.',
      ['A resistência tem base ideológica ou política (rejeição à China), e não científica.', 'Aponta preconceito, xenofobia ou etnocentrismo.', 'Aponta o papel das notícias falsas ou das redes sociais.'],
    ]],
  },
  {
    code: 'soc02', topicId: 'soc_movimentos_sociais', topic: 'Vacinação e direito à saúde',
    prompt: '[A questão retoma as reportagens da anterior, sobre a queda na adesão às vacinas no Brasil em 2019 e 2020, com hesitação ligada à falta de confiança e a notícias falsas.]\n\nSegundo o artigo 196 da Constituição Federal de 1988, a saúde é um direito dos cidadãos e um dever do estado, com fins à “redução de risco de doenças e outros agravos”.',
    items: [[
      'Nesse sentido, como os debates em torno do tema da vacinação obrigatória se relacionam com as garantias universais do direito à saúde?',
      'O debate opõe duas ideias: a liberdade individual de recusar a vacina e o direito de todos à saúde. A Constituição faz da saúde um direito social, que o Estado garante com políticas públicas, e a vacina é uma delas. Como seu efeito é coletivo, a recusa de muitos reduz a proteção geral, traz de volta doenças já controladas e põe em risco quem não pode se vacinar. Por isso o Estado pode exigi-la em nome do bem comum, desde que ofereça as doses de graça a todos. E não basta obrigar: é preciso também informar a população e combater as notícias falsas.',
      ['A saúde é direito de todos e dever do Estado, garantido por políticas públicas como a vacinação.', 'A baixa adesão é um problema coletivo, com risco de volta de doenças.', 'O Estado deve agir, com vacinação ampla ou campanhas de informação, equilibrando a escolha individual e o bem coletivo.'],
    ]],
  },
  {
    code: 'geo01', topicId: 'geo_geopolitica_regional', topic: 'Eleição de Biden e a geopolítica',
    prompt: '[Charge de novembro de 2020 em dois quadros. No azul, a Estátua da Liberdade põe na urna um voto escrito “Biden”. No vermelho, um coronavírus sorridente põe na urna um voto escrito “Trump”.]\n\nNo dia 03 de novembro de 2020, terminou o prazo para os eleitores americanos escolherem o presidente dos EUA pelos próximos quatro anos. Foi uma eleição disputada, que resultou na vitória do candidato democrata, Joe Biden. Este resultado acarreta significativas transformações e impactos para os EUA e o mundo.',
    items: [[
      'Cite TRÊS prováveis consequências desse resultado para a geopolítica mundial.',
      'Volta dos Estados Unidos ao Acordo de Paris, sobre o clima; valorização do multilateralismo e de órgãos como a OMS; e retomada da negociação nuclear com o Irã. Também cabia prever um tom menos agressivo na guerra comercial com a China e a reaproximação com Cuba.',
      ['Primeira consequência válida, como o retorno ao Acordo de Paris.', 'Segunda consequência válida, diferente, como a valorização do multilateralismo.', 'Terceira consequência válida, diferente, como o acordo com o Irã, a relação com a China ou com Cuba.'],
    ], [
      'Cite DOIS impactos desse resultado nas relações entre EUA e o atual governo brasileiro.',
      'Fim do alinhamento político que havia entre Bolsonaro e Trump e mais pressão sobre a política ambiental brasileira, sobretudo o desmatamento na Amazônia. Também servem o maior isolamento do Brasil e a revisão do apoio à entrada na OCDE.',
      ['Primeiro impacto válido, como menor alinhamento entre os governos.', 'Segundo impacto válido, diferente, como pressão ambiental, isolamento do Brasil ou revisão do apoio à OCDE.'],
    ]],
    note: `${SEM_IMAGEM} A prova é do início de 2021: “atual governo brasileiro” é o de Jair Bolsonaro, e as consequências eram previsões. O retorno ao Acordo de Paris se confirmou; o acordo com o Irã, não.`,
  },
  {
    code: 'geo02', topicId: 'geo_economica_brasil', topic: 'Commodities, água e terra no Brasil',
    prompt: 'A imagem abaixo representa o quantitativo de águas e terras disponíveis em diferentes países do mundo, segundo dados fornecidos pela FAO. Observe a imagem atentamente e responda às questões abaixo:',
    items: [[
      'Cite DOIS tipos de produção de commodities que são favorecidas mediante a disponibilidade de águas e terras existentes no Brasil e no seu comparativo com o quadro mundial, conforme demonstrado na imagem.',
      'Grãos, como a soja e o milho, e carne bovina. Também servem frutas, madeira e celulose.',
      ['Primeiro tipo válido, como grãos (soja, milho, trigo, arroz).', 'Segundo tipo válido, diferente, como proteína animal, frutas ou madeira.'],
    ], [
      'Comente TRÊS consequências na inserção do Brasil no Mercado Global (Divisão Internacional do Trabalho) a partir da sua especialização na produção de commodities.',
      '1) O país se firma como agroexportador: vende produto primário, de preço definido no exterior, e fica vulnerável às suas oscilações. 2) Importa bens de maior valor, como máquinas, eletrônicos e fertilizantes, o que mantém a dependência tecnológica e desestimula a indústria. 3) A riqueza se concentra: a produção em grandes propriedades mecanizadas emprega pouco e reforça a desigualdade, além de pressionar o ambiente.',
      ['Primeira consequência comentada, como o papel de agroexportador ou a dependência do mercado externo.', 'Segunda consequência comentada, diferente, como a importação de produtos de maior valor ou o baixo desenvolvimento industrial e tecnológico.', 'Terceira consequência comentada, diferente, como a desigualdade socioeconômica.'],
    ]],
    figures: [['geo02', 'Mapa-múndi “Água e terras disponíveis por país”. Quanto mais escuro o país, mais terra arável; quanto maior o círculo, mais água. O Brasil tem tom muito escuro e o maior círculo do mapa. Estados Unidos e Rússia também são escuros, com círculos grandes; Canadá, China, Indonésia e República Democrática do Congo aparecem em destaque menor. Partes do norte da África e do Oriente Médio têm pouca terra e pouca água.']],
  },
  {
    code: 'geo03', topicId: 'geo_geopolitica_regional', topic: 'Retorno de Evo Morales à Bolívia',
    prompt: '“O ex-presidente Evo Morales retornou à Bolívia nesta segunda-feira (09/11), depois de 11 meses de exílio na Argentina. [...] Estava acompanhado pelo presidente argentino, Alberto Fernández, que chegou à fronteira após participar, neste domingo, da posse do novo presidente boliviano, Luis Arce. A vitória do candidato do Movimento ao Socialismo (MAS), partido fundado por Morales, permitiu a volta do ex-presidente.” (El País, 2020.)\n\nAs eleições presidenciais na Bolívia em 2019 reelegeram o Presidente Evo Morales para mais um mandato. Entretanto, a Organização dos Estados Americanos (OEA) denunciou como fraudulentas as eleições de outubro de 2019, vencidas pelo MAS, o que desencadeou a crise política que culminaria na derrubada de Morales. A vitória de Luis Arce, ex-ministro de Evo Morales, nas eleições de 2020, colocou um fim ao que muitos analistas políticos classificaram como “golpe de estado”. Em seu discurso de retorno à Bolívia, Morales agradeceu a Chefes de Estado de alguns países como Argentina, México, Cuba, Paraguai e Venezuela.\n\nTendo visto este panorama, responda às questões abaixo:',
    items: [[
      'Cite DOIS motivos que esclareçam porque o Chefe de Estado brasileiro não foi citado nos agradecimentos do retorno de Evo Morales à Bolívia.',
      'Jair Bolsonaro comemorou a renúncia de Morales em 2019 e rejeitou a tese de golpe, e seu governo se opunha a governos de esquerda na região, em alinhamento com os Estados Unidos de Trump.',
      ['Primeiro motivo válido, como o presidente brasileiro ter apoiado ou comemorado a saída de Morales.', 'Segundo motivo válido, diferente, como a oposição a governos de esquerda ou o alinhamento aos Estados Unidos.'],
    ], [
      'Cite TRÊS fatores que explicam o apoio popular ao retorno de Evo Morales do exílio para a Bolívia.',
      '1) Crescimento da economia durante seus governos, com a nacionalização do gás. 2) Redução da pobreza e melhora dos indicadores sociais. 3) Identificação da maioria indígena com o primeiro presidente de origem indígena do país. Conta ainda a percepção de que ele tinha sido vítima de um golpe.',
      ['Primeiro fator válido, como o crescimento econômico.', 'Segundo fator válido, diferente, como a redução da pobreza ou a melhora social.', 'Terceiro fator válido, diferente, como a identidade indígena, a liderança pessoal ou a percepção de golpe.'],
    ]],
  },
  {
    code: 'geo04', topicId: 'geo_climatologia_socioambiental', topic: 'Internacionalização da Amazônia',
    prompt: 'O desmatamento na Amazônia foi o tema que levou o Brasil a ser citado em um debate eleitoral entre os candidatos à Presidência norte-americana Joe Biden e Donald Trump. Biden disse que, se eleito, “começaria imediatamente a organizar o hemisfério e o mundo para prover US$ 20 bilhões para a Amazônia, para o Brasil não queimar mais a Amazônia. (...) E se não parar, vai enfrentar consequências econômicas significativas”. A declaração reacendeu uma velha discussão: a de que potências globais teriam planos de internacionalizar a Amazônia. [...] Dentre tantos outros exemplos, uma falsificação de um livro didático norte-americano, no qual a Amazônia seria um território internacional, circulou no Brasil como se fosse verdadeira no início da década de 2000. Por outro lado, igualmente não faltam apelos ao reconhecimento da Amazônia como um patrimônio da humanidade. (Adaptado de BBC.)',
    items: [[
      'Apresente DOIS argumentos que reforcem a tese segundo a qual a internacionalização da Amazônia fere a soberania nacional.',
      '1) A floresta está em território brasileiro, em sua maior parte, e cabe ao país decidir sobre ela; o discurso ambiental pode encobrir o interesse de potências em sua água, seus minérios e sua biodiversidade, usada pela indústria farmacêutica. 2) Investidores estrangeiros disputam terras e o mercado de carbono, e decisões tomadas fora do país poderiam limitar o uso da região pela própria população.',
      ['Primeiro argumento válido, como o interesse estrangeiro em recursos hídricos, minerais, energéticos ou genéticos.', 'Segundo argumento válido, diferente, como o interesse por terras, o mercado de carbono ou o direito do país de decidir sobre seu território.'],
    ], [
      'Apresente TRÊS motivos que reforçam a tese segundo a qual a Amazônia é um patrimônio da humanidade, devendo ser colocada, portanto, acima de interesses nacionais.',
      '1) O desmatamento e as queimadas liberam carbono e afetam o clima do planeta todo. 2) A floresta tem uma das maiores biodiversidades do mundo, e a perda de espécies é irreversível. 3) É o lar de centenas de povos indígenas e comunidades tradicionais, cujas línguas e saberes são patrimônio cultural.',
      ['Primeiro motivo válido, como o efeito sobre o clima global.', 'Segundo motivo válido, diferente, como a biodiversidade.', 'Terceiro motivo válido, diferente, como os povos e as culturas tradicionais ou o alcance mundial dos problemas ambientais.'],
    ]],
    note: 'A questão pede argumentos para os dois lados do debate; isso não significa aderir a eles.',
  },
  {
    code: 'his01', topicId: 'his_primeira_republica_vargas', topic: 'Higienismo e reformas urbanas',
    prompt: '“A higiene é a arte de conservar a saúde, de prevenir a moléstia e de afastar a hora da morte. [...] As mãos que tocam em tudo, devem ser objeto de cidadãos de asseio constantes. É preciso ensaboá-las muitas vezes ao levantar, antes e depois da refeição, e toda a vez que se toca um objeto sujo, contaminado ou um indivíduo doente. [...] O escarro é uma sujidade das mais perigosas. Serve de veículo ao micróbio da tuberculose. [...] Abstenhamo-nos, pois, de escarrar no chão. Esta medida é de boa higiene tanto quanto de bom tom [...].” (Manual de Higiene elementar, publicado no jornal O Pharol, Juiz de Fora, 1908.)\n\n[Foto de abril de 2020: pessoas lavam as mãos em pias instaladas pela prefeitura do Guarujá em uma via pública, sob um painel com os dizeres “Lave as mãos! Previna-se!” e o passo a passo da lavagem.]\n\nA partir das leituras do texto e da imagem, responda às questões abaixo:',
    items: [[
      'Estabeleça uma relação entre os trechos do Manual de Higiene elementar com os projetos de modernização urbana vivenciados pelo Brasil no início do século XX.',
      'O manual faz parte do mesmo projeto das reformas urbanas da Belle Époque brasileira. As cidades cresciam sem saneamento, e epidemias de febre amarela, varíola e tuberculose assustavam as elites e prejudicavam os negócios. Modernizar significava alargar ruas, demolir cortiços e vacinar, como no Rio de Janeiro de Pereira Passos e Oswaldo Cruz, e também educar os corpos, ensinando a lavar as mãos e a não cuspir no chão. A expressão “de bom tom” mostra que higiene era também sinal de civilização, o que servia para julgar e controlar os pobres.',
      ['As cidades cresciam com doenças ou epidemias, e o poder público buscava saneá-las.', 'O manual, com regras de higiene, integra esse projeto de modernização ou civilização das cidades.'],
    ], [
      'Compare as medidas sanitárias da Primeira República com as ações adotadas por prefeituras de cidades como Guarujá.',
      'Semelhança: nos dois casos o poder público intervém no espaço e nos hábitos para conter uma doença, e lavar as mãos é a recomendação central. Diferença: no começo do século XX, muitas medidas foram impostas com autoritarismo, com demolições e vacinação forçada, o que levou à Revolta da Vacina, em 1904. Em 2020, a prefeitura ofereceu pias e informação, facilitando a adesão, em um país em que a saúde já é direito constitucional.',
      ['Semelhança: intervenção no espaço público ou nos hábitos para conter doenças.', 'Dá exemplo dos dois momentos, como o manual ou as reformas sanitárias e as pias públicas.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'his02', topicId: 'his_imperialismo_guerras', topic: 'Fascismo, mentira e poder',
    prompt: '“Como foi que os nazistas e outros fascistas chegaram ao poder e assassinaram milhões de pessoas? Eles fizeram isso espalhando mentiras ideológicas. O poder político fascista derivou significativamente da cooptação da verdade e da ampla propagação de mentiras. Atualmente, testemunhamos uma onda de líderes populistas de direita em todo o mundo. E, bem semelhante aos líderes fascistas do passado, uma grande parte do seu poder político é erigida questionando a realidade; endossando mito, ódio e paranoia; e promovendo mentiras. [...] Os líderes fascistas proeminentes do século XX – de Mussolini a Hitler – consideravam as mentiras como sendo verdades encarnadas por eles. [...]” (Federico Finchelstein, Uma breve história das mentiras fascistas, 2020.)\n\n[O texto é precedido por três epígrafes em que Donald Trump (2018), Adolf Hitler (1941) e Benito Mussolini (1924) se apresentam como donos da verdade.]',
    items: [[
      'Caracterize o fascismo do período entreguerras, destacando o papel dos líderes para a propagação do poder.',
      'O fascismo foi um movimento autoritário, ultranacionalista, militarista e anticomunista, que cresceu na crise posterior à Primeira Guerra. Defendia um Estado forte, sem oposição, com partido único, censura e violência contra inimigos. O líder, Duce ou Führer, era o centro: apresentava-se como encarnação da nação e da verdade, e a obediência a ele substituía o debate. A propaganda, com rádio, cinema, comícios e símbolos, espalhava essa imagem e transformava mentiras em fé coletiva, o que mobilizava as massas e legitimava a perseguição.',
      ['Características do fascismo, como autoritarismo, ultranacionalismo, militarismo ou perseguição a opositores.', 'Papel do líder: figura cultuada, que concentra o poder e a verdade.', 'Uso da propaganda ou da mentira para mobilizar as massas.'],
    ], [
      'A partir do texto e de seus conhecimentos, indique duas características de convergência ou divergência entre os atuais líderes de extrema direita com os históricos líderes fascistas.',
      'Convergência: o uso sistemático da mentira, hoje como fake news, e a construção de inimigos, como imigrantes ou a esquerda, contra os quais se mobiliza o ódio. Divergência: os líderes atuais em geral chegam ao poder e governam dentro de regimes eleitorais, com oposição e imprensa em funcionamento, enquanto Hitler e Mussolini aboliram as eleições livres e instalaram ditaduras de partido único.',
      ['Primeira característica de convergência ou divergência correta, como o uso de mentiras ou fake news.', 'Segunda característica correta, diferente da primeira, como o discurso de ódio, o culto ao líder ou a atuação dentro de regimes eleitorais.'],
    ]],
    note: 'As frases das epígrafes foram resumidas.',
  },
  {
    code: 'his03', topicId: 'his_guerra_fria_contemporaneo', topic: 'Strange Fruit, direitos civis e BLM',
    prompt: '[Trechos da tradução de “Strange Fruit”, canção de 1939 gravada por Billie Holiday:] “Árvores do sul produzem uma fruta estranha / Sangue nas folhas e sangue nas raízes / Corpos negros balançando na brisa do sul”\n\nA música Strange Fruit, de 1939, foi interpretada por vários artistas. Em 1965, a canção foi gravada nos EUA pela cantora, ativista e mulher negra, Nina Simone. Atualmente voltou a ser lembrada no contexto do movimento Black Lives Matter (“Vidas Negras Importam”), que eclodiu no país e no mundo em 2020, após a morte do cidadão afro-americano, George Floyd.',
    items: [[
      'A partir da leitura da letra da música, identifique e explique o contexto histórico em que se deu a gravação de Strange Fruit por Nina Simone.',
      'O contexto é o do movimento pelos direitos civis nos Estados Unidos. A letra fala de negros linchados e pendurados em árvores no Sul, violência que acompanhava a segregação legal, as leis Jim Crow, com escolas, ônibus e banheiros separados e o voto negado na prática. Nos anos 1950 e 1960, boicotes, marchas e líderes como Martin Luther King e Malcolm X enfrentaram esse sistema. Vieram a Lei dos Direitos Civis, em 1964, e a do Direito ao Voto, no mesmo ano da gravação, 1965. Ao cantar Strange Fruit, Nina Simone punha sua voz nessa luta.',
      ['Movimento pelos direitos civis dos negros nos Estados Unidos, na década de 1960.', 'Explica a luta contra a segregação, a discriminação ou a violência racial, como os linchamentos da letra.'],
    ], [
      'Estabeleça uma relação entre os movimentos da década de 1960 nos EUA e os protestos do Black Lives Matter.',
      'Os dois são mobilizações amplas contra o racismo e a violência sofrida pela população negra. Nos anos 1960 o alvo principal era a segregação prevista em lei; ela caiu, mas o racismo continuou nas instituições. O Black Lives Matter, surgido em 2013, denuncia sobretudo a violência policial, como no assassinato de George Floyd, em 2020. A permanência das mortes mostra que a igualdade na lei não bastou, e a luta seguiu com novas formas, como a organização pelas redes sociais.',
      ['Ambos lutam contra o racismo ou a violência contra a população negra.', 'Mostra a continuidade histórica do racismo ou da luta até a atualidade.'],
    ]],
    note: 'A letra aparece só em versos curtos.',
  },
  {
    code: 'his04', topicId: 'his_republica_liberal_atual', topic: 'Saúde como direito: das ruas ao SUS',
    prompt: '[Imagem 1: passeata por uma nova Constituição Federal, datada no caderno da década de 1970. Manifestantes levam faixas, e a maior traz a palavra “SAÚDE”.]\n\n[Imagem 2: campanha virtual do Conselho Nacional de Saúde, de 2020: “O SUS merece mais em 2021. Assine a petição pública”.]\n\nTexto: “Art. 196. A saúde é direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas que visem à redução do risco de doença e de outros agravos e ao acesso universal e igualitário às ações e serviços para sua promoção, proteção e recuperação. (...) Art. 198. As ações e serviços públicos de saúde integram uma rede regionalizada e hierarquizada e constituem um sistema único (...).” (Constituição da República Federativa do Brasil de 1988.)',
    items: [[
      'Identifique e explique UM aspecto de continuidade entre a petição pública de 2020 (Imagem 2) e a passeata da década de 1970 (Imagem 1).',
      'A mobilização popular em defesa da saúde pública como direito. Na passeata, a população pedia que o Estado garantisse atendimento a todos; em 2020, a petição pede recursos para manter o sistema que nasceu dessa luta. Mudam os meios, da rua para a internet, mas permanece a ideia de que a saúde é dever do Estado e de que o direito precisa ser defendido pela sociedade.',
      ['Continuidade: mobilização social ou popular.', 'A pauta comum é a defesa da saúde como direito e dever do Estado.'],
    ], [
      'Explique de que maneira a Imagem 1 pode ser relacionada com a Constituição de 1988 (Texto).',
      'A passeata expressa as lutas que chegaram ao texto constitucional. Durante a ditadura, o atendimento público era, em geral, restrito a quem tinha carteira assinada. O movimento sanitário, com profissionais, sindicatos e moradores, passou a exigir saúde para todos, junto com a volta da democracia. Essa pauta foi organizada na 8ª Conferência Nacional de Saúde, em 1986, e levada à Constituinte. O resultado são os artigos 196 e 198, que fazem da saúde direito de todos e criam o sistema único, o SUS.',
      ['A imagem mostra lutas sociais pela saúde no contexto da redemocratização.', 'Essas mobilizações influenciaram a Constituição de 1988, que tornou a saúde direito de todos ou criou o SUS.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'fil01', topicId: 'fil_moderna_racionalismo_empirismo', topic: 'Descartes: dúvida e certeza',
    prompt: '[Nas Meditações metafísicas (1641), René Descartes decide pôr em dúvida tudo o que não for inteiramente certo.]',
    items: [[
      'Relacione dúvida e certeza conforme as duas primeiras meditações metafísicas de René Descartes.',
      'Em Descartes, a dúvida é o caminho para a certeza. Ela é metódica, porque serve para achar um fundamento seguro, e hiperbólica, porque recusa tudo o que tenha a menor chance de ser falso. Na primeira meditação, ele duvida dos sentidos, que às vezes enganam; depois do mundo inteiro, pois pode estar sonhando; e até da matemática, imaginando um gênio maligno que o iluda. Na segunda, encontra o limite: mesmo enganado, ele precisa existir para ser enganado. Duvidar é pensar, e quem pensa existe. A certeza é forte porque resistiu à dúvida mais radical, e parte do próprio sujeito, já que a dúvida é um ato dele.',
      ['A dúvida é metódica ou hiperbólica: põe tudo em questão para achar algo certo.', 'Dá exemplo da dúvida, como os sentidos, o sonho ou o gênio maligno.', 'A certeza que resiste é a do sujeito que pensa e existe (cogito).', 'Relaciona as duas: a certeza se firma por resistir à dúvida ou nasce do próprio ato de duvidar.'],
    ]],
    note: 'O caderno traz só a pergunta; a frase entre colchetes foi acrescentada como contexto.',
  },
  {
    code: 'fil02', topicId: 'fil_contratualismo_iluminismo', topic: 'Hobbes: do estado de natureza ao contrato',
    prompt: '[Thomas Hobbes, filósofo inglês do século XVII, trata da origem do Estado em obras como o Leviatã (1651).]',
    items: [[
      'Segundo Hobbes, por que as pessoas saem de um estado de natureza e constituem uma sociedade civil?',
      'Por medo da morte violenta e desejo de segurança. Para Hobbes, o ser humano busca antes de tudo o próprio interesse. No estado de natureza não há poder comum: todos têm direito a tudo, e qualquer um pode atacar para ganhar ou para se defender. O resultado é a “guerra de todos contra todos”, em que “o homem é o lobo do homem”. A razão mostra que é melhor abrir mão dessa liberdade. Pelo contrato, cada um transfere seu direito a um soberano, com força para impor leis, julgar os conflitos e garantir a paz.',
      ['Natureza humana egoísta ou “o homem é o lobo do homem”.', 'O estado de natureza é de guerra, insegurança ou medo.', 'Pelo contrato, as pessoas entregam sua liberdade a um soberano que garante a paz ou arbitra os conflitos.'],
    ]],
    note: 'O caderno traz só a pergunta; a frase entre colchetes foi acrescentada como contexto.',
  },
];

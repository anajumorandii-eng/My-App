// Unicamp 2020, 2ª fase: o 1º dia (comum) e o 2º dia de Ciências Biológicas /
// Saúde, com 22 questões. Respostas escritas para o CRIVO e conferidas com a
// prova comentada da Comvest, item por item, sem copiar o texto. Poemas e
// canções com direitos entram descritos, só com os trechos de que a questão
// depende; Casimiro de Abreu e Júlia Lopes de Almeida estão em domínio público.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const fig = (nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/unicamp-2020/${nome}.webp`), alt });
// O caderno do 1º dia não está mais no endereço dos outros anos; a Comvest só
// mantém a prova comentada, que traz os enunciados completos.
const dia1 = { board: 'Unicamp / Comvest', year: 2020, sourceUrl: 'https://www.comvest.unicamp.br/wp-content/uploads/2020/10/prova_comentada_F2_Dia_1_Todos.pdf' } as const;
const bio = { board: 'Unicamp / Comvest', year: 2020, sourceUrl: 'https://www.comvest.unicamp.br/vest2020/F2/provas/2020F2CB.pdf' } as const;

export const unicamp2020Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q01', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Ana Cristina César: aliteração e “instruções” ao leitor',
    prompt: 'A questão parte do poema em prosa “este livro”, de Ana Cristina César (A teus pés. São Paulo: Companhia das Letras, 2019, p. 29), que apresenta o próprio livro a quem vai lê-lo. O texto completo está na prova oficial. Trechos de que a questão depende:\n\n[abertura] “Meu filho. Não é automatismo. Juro. É jazz do coração.”\n[meio] “Um tea for two total, tilintar de verdade (...)”\n[fecho] “Enfie a carapuça. / E cante. / Puro açúcar branco e blue.”',
    subItems: [
      { letter: 'a', prompt: 'No poema “este livro” usa-se um recurso poético chamado aliteração. Explique o que é aliteração e identifique um exemplo de aliteração presente nesse texto poético.' },
      { letter: 'b', prompt: 'O poema propõe uma definição do próprio livro e inclui algumas “instruções” para o provável leitor. Identifique dois verbos que instruem o leitor e explique a frase “Não é automatismo”, com base no conjunto do poema.' },
    ],
    modelAnswer: [
      'Item a: aliteração é a repetição de um mesmo som consonantal, ou de sons parecidos, em palavras próximas, para criar um efeito sonoro. Exemplo: o som de “t” em “tea for two total, tilintar”, que lembra o próprio tilintar das xícaras. Também há “b” em “branco e blue”.',
      'Item b: “enfie” e “cante”, no imperativo. “Não é automatismo” avisa que o livro não foi escrito de modo mecânico, sem pensar: há trabalho com a linguagem. A imagem do “jazz do coração” completa a ideia, porque o jazz parece solto, mas o improviso exige técnica e parte de um tema conhecido. O leitor é chamado a participar desse jogo de razão e emoção.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q02', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Carolina Maria de Jesus e Casimiro de Abreu: duas infâncias',
    prompt: 'Texto I\n“(...) Contemplava extasiada o céu cor de anil. E eu fiquei compreendendo que eu adoro o meu Brasil. O meu olhar posou nos arvoredos que existe no início da rua Pedro Vicente. As folhas movia-se. Pensei: elas estão aplaudindo este meu gesto de amor a minha Pátria. (...) Toquei o carrinho e fui buscar mais papeis. A Vera ia sorrindo. E eu pensei no Casemiro de Abreu, que disse: ‘Ri criança. A vida é bela’. Só se a vida era boa naquele tempo. Porque agora a época está apropriada para dizer: ‘Chora criança. A vida é amarga’.”\n(Carolina Maria de Jesus, Quarto de despejo. São Paulo: Ática, 2014, p. 35-36.)\n\nTexto II – RISOS\n\nRi, criança, a vida é curta,\nO sonho dura um instante.\nDepois... o cipreste esguio\nMostra a cova ao viandante!\n\nA vida é triste – quem nega?\n– Nem vale a pena dizê-lo.\nDeus a parte entre seus dedos\nQual um fio de cabelo!\n\nComo o dia, a nossa vida\nNa aurora – é toda venturas,\nDe tarde – doce tristeza,\nDe noite – sombras escuras!\n\nA velhice tem gemidos,\n– A dor das visões passadas –\nA mocidade – queixumes,\nSó a infância tem risadas!\n\nRi, criança, a vida é curta,\nO sonho dura um instante.\nDepois... o cipreste esguio\nMostra a cova ao viandante!\n\n(Casemiro J. M. de Abreu, As primaveras. Rio de Janeiro: Tipografia de Paula Brito, 1859, p. 237-238.)',
    subItems: [
      { letter: 'a', prompt: 'Nas três linhas iniciais do texto I, a autora estabelece uma relação entre o sujeito da ação e o espaço em que ele se encontra. Mencione e explique dois recursos poéticos que compõem a cena narrativa.' },
      { letter: 'b', prompt: 'A representação da infância no texto I se aproxima e, ao mesmo tempo, difere daquela que se encontra no texto II. Considerando que o texto I é um excerto do diário de Carolina Maria de Jesus e o texto II é um poema romântico, identifique e explique essa diferença na representação da infância, com base nos períodos literários.' },
    ],
    modelAnswer: [
      'Item a: 1) personificação: as folhas “estão aplaudindo” a narradora; a natureza ganha ação humana e responde ao amor dela pela pátria. 2) rima interna: “anil” e “Brasil”; o som une o azul do céu ao país e dá à prosa um tom de hino, coerente com o estado de quem olha “extasiada”.',
      'Item b: no poema romântico, a infância é idealizada: é a “aurora” da vida, tempo de inocência, riso e “venturas”, em contraste com a dor da velhice. No diário, do século XX, ela é vista de modo realista e crítico, a partir da favela: a criança acompanha a mãe que cata papel e já conhece a fome e a pobreza. Por isso, Carolina inverte o verso: “Ri, criança” vira “Chora criança”.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q03', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'A falência: Francisco Teodoro, tipo social e voz narrativa',
    prompt: '“Resumindo seus pensamentos de vencido, Francisco Teodoro disse alto, num suspiro:\nTrabalhei, trabalhei, trabalhei, e aqui estou como Jó!\n(...)\nComo Jó! Repetiu ele furioso, arrancando as barbas e unhando as faces. Não lhe bastava o arrependimento, a dor moral, queria o castigo físico, a maceração da carne, para completa punição da sua inépcia.\nNão saber guardar a felicidade, depois de ter sabido adquiri-la, é sinal de loucura. Ele era um doido? Sim, ele era um doido. Tal qual o avô. Riu alto; ele era um doido!”\n(Júlia Lopes de Almeida, A Falência. Campinas: Editora da Unicamp, 2018, p. 296.)',
    subItems: [
      { letter: 'a', prompt: 'O protagonista de A Falência encarna um tipo representativo da sociedade brasileira do século XIX. Aponte quatro características desse tipo social constatadas na trajetória de Francisco Teodoro.' },
      { letter: 'b', prompt: 'No excerto acima, o narrador se detém no momento em que o protagonista, atormentado, revê sua trajetória e se recorda do avô. Caracterize a voz narrativa nesse excerto e explique seu funcionamento.' },
    ],
    modelAnswer: [
      'Item a: é o imigrante português que enriquece no Brasil: 1) chegou jovem e pobre; 2) tinha pouca instrução; 3) trabalhou muito e poupou, até ser um comerciante rico do café; 4) ascendeu à burguesia do Rio de Janeiro e passou a valorizar prestígio e luxo, até perder tudo na especulação do Encilhamento.',
      'Item b: o narrador é de terceira pessoa e onisciente: vê de fora os gestos e conhece os pensamentos. Primeiro, dá a fala diretamente ao personagem (“Trabalhei, trabalhei...”), em discurso direto. Depois, usa o discurso indireto livre: em “Ele era um doido? Sim, ele era um doido”, a voz do narrador e o pensamento de Teodoro se misturam, sem verbo de dizer nem travessão. O leitor acompanha por dentro o desespero e a perda do controle.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q04', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Angélica Freitas: gênero, coletivos e ironia',
    prompt: 'O poema de Angélica Freitas (Um útero é do tamanho de um punho. São Paulo: Companhia das Letras, 2017, p. 14) está completo na prova oficial. Ele começa como conto de fadas:\n\n[1ª estrofe] “era uma vez uma mulher / e ela queria falar de gênero”\n[2ª estrofe] outra mulher “queria falar de coletivos”\n\nUma terceira mulher, “especialista em declinações”, junta-se a elas, porque “a união faz a força”. Os três últimos versos:\n\n“então as três se juntaram\ne fundaram o grupo de estudos\ncelso pedro luft”\n\nImagem (descrição): a capa do livro Gramática Resumida, de Celso Pedro Luft.',
    subItems: [
      { letter: 'a', prompt: 'Considerando o poema e a imagem, explique as ambiguidades presentes nas duas primeiras estrofes do poema.' },
      { letter: 'b', prompt: 'Que figura de linguagem é usada nos três últimos versos do poema? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: “gênero” pode ser a categoria gramatical (masculino e feminino) ou a identidade social de homens e mulheres. “Coletivos” pode ser a classe de substantivos que nomeiam conjuntos ou os grupos organizados de militância. As duas palavras têm, assim, um sentido gramatical e outro político.',
      'Item b: ironia. As palavras “gênero”, “coletivos” e “a união faz a força” criam a expectativa de um grupo feminista. O desfecho a quebra: as mulheres fundam um grupo de estudos de gramática, com o nome de um homem, o gramático Celso Pedro Luft. O contraste gera humor e crítica: até para falar de si, elas ficam sob uma autoridade masculina.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q05', topicId: 'por_texto', subject: 'Português',
    topic: 'Gambiarra: indisciplina, criatividade e táticas do cotidiano',
    prompt: '“Voltou à moda o velho ‘faça você mesmo’ ou bricolagem. A ideia de que às vezes é melhor trabalhar com a mão na massa, engajando os cidadãos, se tornou uma metáfora para práticas pedagógicas, ações políticas, retórica empreendedora. Mas poucos usam, no Brasil, o termo que melhor representa essa potência criativa de que as pessoas são capazes: gambiarra. Palavra menos nobre, gambiarra existe, no Brasil e em outros países de língua portuguesa, quase sempre como um termo popular, dialetal ou depreciativo. Porque é um faça-você-mesmo rebelde que recombina peças já existentes, no interior de regras dadas, para inventar novas funções e afirmar novas regras.\nEscolhi cinco livros que mostram as gambiarras em ação, entre eles, A invenção do cotidiano: Artes de fazer, de Michel de Certeau. Nesse livro, o historiador e teólogo francês apresenta um estudo analítico e um elogio político da criatividade do ‘cidadão comum’. Ao traçar uma distinção entre estratégias (as regras do jogo formuladas pelos que têm o poder de estabelecer regras) e táticas (os gestos, ações, invenções dos subjugados, que tentam lidar com as regras, mas também achar um jeitinho de driblá-las), Certeau revela as gambiarras que fazem com que o cotidiano se invente e reinvente.”\n(Adaptado de Yurij Castelfranchi, Livros para imaginar, apreciar e fazer gambiarras. Nexo Jornal, 2019.)',
    subItems: [
      { letter: 'a', prompt: 'Explique por que a gambiarra é, ao mesmo tempo, indisciplinada e criativa.' },
      { letter: 'b', prompt: 'Segundo Castelfranchi, como Michel de Certeau associa a ideia de gambiarra às ações políticas do cidadão comum? Responda com base em dois exemplos citados no texto.' },
    ],
    modelAnswer: [
      'Item a: é indisciplinada porque não segue a regra de uso das coisas: é um “faça-você-mesmo rebelde”, que contorna o que estava previsto. É criativa porque, com peças que já existem, faz combinações inesperadas e inventa novas funções e novas regras.',
      'Item b: Certeau opõe estratégias, regras feitas por quem tem poder, a táticas, respostas de quem é subjugado. As táticas são as gambiarras do cidadão comum. Dois exemplos do texto: os gestos (ou ações) com que ele lida com as regras impostas e as invenções, o “jeitinho”, com que as dribla. São atos políticos porque, sem ter o poder, ele resiste e reinventa o cotidiano.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q06', topicId: 'por_texto', subject: 'Português',
    topic: 'Nei Lopes: dicionário banto como tarefa política',
    prompt: 'O dicionarista e historiador Nei Lopes, autor do Dicionário banto do Brasil, afirmou, em entrevista à Revista Fapesp:\n\n“Resolvi elaborar um dicionário para identificar os vocábulos da língua portuguesa com origem no universo dos povos bantos, denominação que engloba centenas de línguas e dialetos africanos. Palavras como babá, baia, banda, caçapa, cachimbo, dengo, farofa, fofoca e minhoca, por exemplo, têm origem provável ou comprovada em línguas bantas e o quimbundo pode ter sido o idioma que mais contribuiu à formação de nosso vocabulário. Ao constatar tal quantidade de palavras originárias de idiomas bantos que circulam pelo país, quis comprovar a importância dessas culturas para o contexto nacional. Assim, escrever dicionários, para mim, também é uma tarefa política. Percebi que dicionários funcionam como um meio didático eficaz para disseminar conhecimento.\nOs currículos costumam começar a abordagem sobre a África a partir da escravidão, partindo do princípio de que os nossos ancestrais foram todos escravos. Nos ensinamentos sobre o assunto, é preciso descolonizar o pensamento brasileiro, deixando evidente como os grandes centros europeus espoliaram o continente e que, hoje, a realidade africana é fruto dessas ações.”\n(Adaptado de Nei Lopes, O dicionário heterodoxo. Entrevista a Cristina Queiroz. Revista Fapesp, ed. 275, jan. 2019.)',
    subItems: [
      { letter: 'a', prompt: 'Explique, com base em dois argumentos presentes no texto, por que, para o autor, escrever dicionários é uma tarefa política.' },
      { letter: 'b', prompt: 'Que crítica o autor faz aos currículos escolares e que abordagem propõe para o assunto?' },
    ],
    modelAnswer: [
      'Item a: 1) o dicionário comprova a importância das culturas bantas na formação do Brasil, ao mostrar que palavras comuns, como “farofa” e “fofoca”, vêm de suas línguas. 2) o dicionário é um meio didático eficaz, que espalha esse conhecimento. Dar visibilidade a povos que foram apagados e valorizá-los é intervir na sociedade: por isso é um ato político.',
      'Item b: critica o fato de a África só aparecer a partir da escravidão, como se os antepassados dos brasileiros negros tivessem sido sempre escravos. Propõe descolonizar o pensamento: abandonar o olhar europeu e mostrar que as potências da Europa saquearam o continente e que a situação africana de hoje resulta disso.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q07', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Caetano e Gil: “O Havaí, seja aqui” e “O Haiti é aqui”',
    prompt: 'As letras estão na prova oficial; aqui, só os versos de que a questão depende.\n\nTexto I – “Menino do Rio” (Caetano Veloso, Cinema Transcendental, 1979), canção que celebra um jovem surfista e o desejo que ele desperta:\n“O Havaí, seja aqui / Tudo o que sonhares”\n\nTexto II – “Haiti” (Caetano Veloso e Gilberto Gil, Tropicália 2, 1993), canção que denuncia a chacina de 111 presos em São Paulo, “quase todos pretos”, ou tratados como pretos “de tão pobres”:\n“Pense no Haiti, reze pelo Haiti / O Haiti é aqui / O Haiti não é aqui”\n\n• Havaí é uma ilha do Pacífico, um Estado norte-americano conhecido pelo turismo e por suas praias paradisíacas que atraem surfistas do mundo inteiro.\n• Haiti é uma ilha do Caribe, atualmente sob intervenção da ONU; é o país mais pobre das Américas, com mais de 60% da população subnutrida. (Informação da prova, de 2020.)',
    subItems: [
      { letter: 'a', prompt: 'O verso “O Havaí, seja aqui” (texto I), de Caetano Veloso, e o verso “O Haiti é aqui” (texto II), de Caetano e Gilberto Gil, refletem diferentes posições em relação aos lugares a que se referem. Explique como o uso do verbo “ser” define cada uma dessas posições.' },
      { letter: 'b', prompt: 'Explicite as duas visões dos compositores ao dizerem: “O Haiti é aqui” / “O Haiti não é aqui” (texto II).' },
    ],
    modelAnswer: [
      'Item a: “seja” está no presente do subjuntivo e exprime desejo: o eu lírico quer que o Rio se torne um paraíso como o Havaí. “É” está no presente do indicativo e exprime um fato, uma constatação: o racismo, a pobreza e a violência associados ao Haiti já existem no Brasil.',
      'Item b: “O Haiti é aqui” é metáfora: o Brasil se iguala ao Haiti na miséria e na violência contra negros e pobres. “O Haiti não é aqui” pode ser lido ao pé da letra, pois são países diferentes, com histórias e condições distintas; pode também ser recusa: o Brasil não precisa ser assim. Juntos, os versos mostram um país dividido entre a semelhança e a negação dela.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q08', topicId: 'por_norma_culta', subject: 'Português',
    topic: '“Bacuralizar”: neologismo, derivação e uso',
    prompt: 'Texto I. “Em Bacurau, vilarejo fictício no meio do nada que recebe o nome de um pássaro ‘brabo’ de hábitos noturnos, o sertão é também o centro do país. (...) No povoado isolado, mas hiperconectado à internet, os moradores, com uma grande variedade de gêneros, raças e sexualidades, vivem sem água e escondem-se quando o prefeito em campanha pela reeleição chega para distribuir mantimentos vencidos, e despejar livros velhos em frente à escola local. Aí já começa a resistência: em meio à penúria, os moradores organizam-se e ajudam-se entre si. Quando o vilarejo literalmente desaparece dos mapas digitais e a comunidade perde a conexão com a internet, a presença de forasteiros coincide com o misterioso aparecimento de cadáveres crivados à bala e Bacurau vive uma carnificina.”\n(Adaptado de Joana Oliveira, Em ‘Bacurau’, é lutar ou morrer no sertão que espelha o Brasil. El País, 20/08/2019.)\n\nTexto II. BACURALIZAR, verbo transitivo direto\n1. autogovernar-se em comunidade, fazer a própria gestão dos recursos e serviços que deveriam ser oferecidos pelo estado, sem a ajuda de empresas ou de parcerias público-privadas.\n2. entricheirar-se em suas comunidades como forma de defesa à máquina de matar do estado.\n(Adaptado do Instagram de Lia de Itamaracá.)',
    subItems: [
      { letter: 'a', prompt: 'Explique por que “bacuralizar” é um neologismo e qual é o processo de formação dessa palavra.' },
      { letter: 'b', prompt: 'Considere as informações sobre o enredo do filme Bacurau presentes no texto I e sobre o papel do Estado na vida da comunidade no texto II. A partir dessas informações, crie um exemplo do uso de “bacuralizar” para cada acepção da palavra registrada no texto II.' },
    ],
    modelAnswer: [
      'Item a: é neologismo porque é uma palavra nova, criada a partir do filme e ainda ausente dos dicionários. Forma-se por derivação sufixal: ao substantivo “Bacurau” junta-se o sufixo “-izar”, que cria verbos (como em “realizar”). Na junção, o “u” final passa a “l”.',
      'Item b: acepção 1: “Sem água e sem ajuda da prefeitura, os moradores bacuralizaram o abastecimento e passaram a administrar juntos o poço.” Acepção 2: “Quando os forasteiros armados chegaram, o povoado se bacuralizou: fechou a estrada e se protegeu dentro da escola.”',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q09', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Planetary boundaries: limites em alto risco e termorregulação',
    prompt: 'An international group proposed a framework of nine planetary boundaries that underpin the stability of the global ecosystem. Since the mid-1950s, many elements that ensure the habitability of the planet are degrading at an accelerating pace. The latest research indicates that, as a result of human activity, we have now exceeded the “safe” levels for four planetary boundaries.\n\nConsidering these changes, some people believe that human beings can adapt with the help of technology, but that’s not based on fact. “There is no convincing evidence that a large mammal, with a core body temperature of 37°C, will be able to evolve that quickly,” said Prof. Will Steffen of the Australian National University and the Stockholm Resilience Centre.\n(Fonte: K. L. Nash e outros, Planetary boundaries for a blue planet. Nature Ecology & Evolution, v. 1, 2017. Adaptado de theguardian.com, 15/01/2015.)\n\nAs respostas devem ser apresentadas em português.',
    figures: [fig('d1-q09', 'Roda dos limites planetários. Alto risco, em preto: genetic diversity (biosphere integrity) e biogeochemical flows, phosphorus e nitrogen. Risco crescente, hachurado: climate change e earth surface change. Seguros: stratospheric ozone depletion, ocean acidification e freshwater use. Ainda não medidos: novel entities, atmospheric aerosol loading e functional diversity')],
    subItems: [
      { letter: 'a', prompt: 'Considerando as informações da figura, cite um dos limites planetários que apresenta alto risco. Explique como podemos associá-lo à atividade humana no planeta.' },
      { letter: 'b', prompt: 'A afirmação do Prof. Will Steffen se refere a um processo biológico para manter a homeostase corporal nos seres humanos. Que processo é esse e qual a sua importância para os seres humanos?' },
    ],
    modelAnswer: [
      'Item a: os fluxos biogeoquímicos de nitrogênio e fósforo. A agricultura usa muito fertilizante com esses elementos; o excesso é levado pela chuva a rios, lagos e mares, onde causa eutrofização e falta de oxigênio na água. (Também serve a diversidade genética: o desmatamento e a caça reduzem as populações e, com elas, a variedade de genes.)',
      'Item b: a termorregulação, que mantém a temperatura do corpo perto de 37 °C, por exemplo com suor, tremor e dilatação ou contração dos vasos da pele. É vital porque as enzimas funcionam bem numa faixa estreita: muito acima dela, as proteínas perdem a forma e a função; abaixo, o metabolismo fica lento demais.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2020_d1_q10', topicId: 'ing_01', subject: 'Inglês',
    topic: '9/11 Memorial: homenagem e consequências geopolíticas',
    prompt: 'O texto descreve um importante monumento associado a um evento histórico ocorrido nos Estados Unidos. Leia-o e responda às questões, em português.\n\nThis Memorial is a tribute of remembrance and honor to the 2,977 people killed in the terrorist attacks near the turn of the 21st century. The Memorial’s twin reflecting pools feature the largest manmade waterfalls in North America. The pools sit within the footprints where the Twin Towers once stood. The names of every person who died in the attacks are inscribed into bronze panels edging the Memorial pools, a powerful reminder of the largest loss of life resulting from a foreign attack on American soil and the greatest single loss of rescue personnel in American history.\n(Fonte: 911memorial.org/mission-statement.)',
    subItems: [
      { letter: 'a', prompt: 'Por que o memorial foi construído? Cite, em português, uma passagem do texto que destaca a importância do evento descrito para a história dos EUA.' },
      { letter: 'b', prompt: 'Aponte um impacto geopolítico para os EUA do acontecimento descrito no texto e identifique um país do Oriente Médio posteriormente envolvido no acontecimento.' },
    ],
    modelAnswer: [
      'Item a: para homenagear e lembrar as 2.977 pessoas mortas nos ataques de 11 de setembro de 2001, no lugar onde ficavam as Torres Gêmeas. Passagem: foi “a maior perda de vidas resultante de um ataque estrangeiro em solo americano” (ou “a maior perda de equipes de resgate, em um único evento, na história americana”).',
      'Item b: a “guerra ao terror”: os EUA passaram a intervir militarmente em outros países e endureceram a segurança e a entrada de estrangeiros. País: o Iraque, invadido em 2003 sob a alegação, não comprovada, de ter armas de destruição em massa. A Comvest também aceitou o Afeganistão, invadido em 2001, que fica na Ásia Central ou no Sul da Ásia, conforme a classificação.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q01', topicId: 'his_brasil_colonia', subject: 'História',
    topic: 'Ventos alísios e o Atlântico Sul do tráfico negreiro',
    prompt: '“Um dos eixos da bipolaridade escravista que unia a África à América portuguesa girava, justamente, na rota aberta entre as duas margens do mar por correntezas e ventos complementares. Na ida, a rota principal seguia o inverso dos ponteiros do relógio, no sentido dos ventos oeste-leste, entre o Trópico de Capricórnio e 30° S. Na volta, a rota principal seguia no sentido dos alísios de sudeste, abaixo da linha do Equador. Na medida em que se zarpava com facilidade de Pernambuco, da Bahia e do Rio de Janeiro até Luanda ou a Costa da Mina, e vice-versa, a navegação luso-brasileira que se desenvolveu naquelas rotas foi transatlântica e negreira. Vários tipos de trocas uniam as duas margens do oceano.”\n(Adaptado de Luiz Felipe de Alencastro, O trato dos viventes: formação do Brasil no Atlântico Sul. São Paulo: Companhia das Letras, 2000, p. 61-63.)',
    subItems: [
      { letter: 'a', prompt: 'Com base no excerto e em seus conhecimentos, explique a direção dos ventos alísios no Atlântico Sul e a sua funcionalidade no transporte marítimo da África para o Brasil.' },
      { letter: 'b', prompt: 'Com base no excerto e em seus conhecimentos, cite e explique um exemplo de relação estabelecida entre o Brasil e a África na época da colonização portuguesa na América.' },
    ],
    modelAnswer: [
      'Item a: no Atlântico Sul, os alísios sopram de sudeste para noroeste, da zona de alta pressão dos 30° S para a de baixa pressão do Equador, desviados pela rotação da Terra. Os navios eram movidos a vela: saindo de Luanda, recebiam esse vento de popa e eram empurrados, junto com a corrente, até a costa do Brasil. A viagem ficava mais rápida e segura.',
      'Item b: o tráfico de pessoas escravizadas: africanos eram trazidos à força, sobretudo de Angola e da Costa da Mina, para trabalhar nos engenhos, nas minas e nas cidades; em troca, iam para a África produtos como o tabaco e a cachaça. Com as pessoas vieram línguas, religiões, técnicas e alimentos, que formaram a cultura brasileira.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q02', topicId: 'geo_economica_brasil', subject: 'Geografia',
    topic: 'CLT, desindustrialização e enfraquecimento da democracia',
    prompt: '“Até hoje, a formação das classes médias esteve ligada à expansão da indústria e à elevação de seus níveis de produtividade. Historicamente, a indústria permitiu estruturar a representação política e sindical das categorias mais desfavorecidas da população em torno dos interesses que afetavam as grandes massas de trabalhadores. Já no contexto atual, marcado por um mundo menos industrializado e orientado para uma economia em que os serviços tendem a ser mais fragmentados e frequentemente artesanais ou informais, os interesses comuns dos trabalhadores são evidentemente muito mais difíceis de emergir. Considerando este quadro, a desindustrialização prematura dos países do Hemisfério Sul (com exceção do Leste Asiático) não é muito favorável a uma consolidação democrática.”\n(Adaptado de Pierre Veltz, La société hyper-industrielle. Le nouveau capitalisme productif. Paris: Éditions du Seuil, 2017, p. 16.)',
    subItems: [
      { letter: 'a', prompt: 'Com base no texto e em seus conhecimentos, que decreto-lei garantiu os principais direitos trabalhistas na Era Vargas e por que a menor presença de uma classe trabalhadora na indústria enfraquece os processos democráticos na contemporaneidade?' },
      { letter: 'b', prompt: 'Com base no texto e em seus conhecimentos, indique e explique qual foi a principal mudança estrutural ocorrida na economia brasileira nas duas últimas décadas.' },
    ],
    modelAnswer: [
      'Item a: o Decreto-Lei nº 5.452, de 1º de maio de 1943, a Consolidação das Leis do Trabalho (CLT). Na fábrica, muitos trabalhadores com os mesmos interesses se organizavam em sindicatos, com força para negociar e pressionar governos. Nos serviços, fragmentados e muitas vezes informais, eles ficam dispersos: os sindicatos perdem força, e a sociedade tem menos meios de reivindicar direitos e de participar da política.',
      'Item b: a desindustrialização: a indústria perdeu participação no PIB e no emprego. Cresceram os serviços, em boa parte com vínculos informais e precários, e as exportações de produtos primários (commodities), como soja, minério de ferro e petróleo. Contribuíram a concorrência dos produtos asiáticos, a alta dos preços das commodities nos anos 2000 e a automação.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q03', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Mineração em Rosa e Drummond; espécies endêmicas em Brumadinho',
    prompt: 'Leia os três excertos e responda às questões.\n\nTexto 1: “Mas cachoeira é barranco de chão, e água se caindo por ele, retombando; o senhor consome essa água, ou desfaz o barranco, sobra cachoeira alguma? Viver é negócio muito perigoso...”\n(João Guimarães Rosa, Grande Sertão: Veredas. Rio de Janeiro: Nova Fronteira, 2001, p. 26.)\n\nTexto 2: “Chego à sacada e vejo a minha serra, / a serra de meu pai e meu avô, / (...) a serra que não passa. / (...) / Esta manhã acordo e / não a encontro. / (...) / foge minha serra, vai / deixando no meu corpo e na paisagem / mísero pó de ferro, e este não passa.”\n(Carlos Drummond de Andrade, Boitempo II. Rio de Janeiro: Record, 1994, p. 72.)\n\nTexto 3: “Menor em quilômetros do que o desastre de Mariana, causado pela Samarco, controlada pela mesma Vale, o de Brumadinho é gigante em gravidade: as florestas e rios afetados eram muito mais ricos e importantes para o equilíbrio ambiental, salientam especialistas.”\n(Fonte: O Globo, 2019.)',
    subItems: [
      { letter: 'a', prompt: 'A vida imita a arte. Quando Guimarães Rosa, que se criou nas terras do sertão do Paraopeba, e Drummond escreveram, provavelmente não imaginavam o que ocorreria em Brumadinho e Mariana. Percebe-se uma relação entre um processo de transformação e as expressões “mísero pó de ferro”, em Drummond, e “desfaz o barranco”, em Rosa. Identifique a atividade econômica e descreva o processo de transformação da matéria-prima implícitos nos textos desses autores.' },
      { letter: 'b', prompt: 'Em Brumadinho, a lama afetou espécies endêmicas de “florestas e rios” da Mata Atlântica e do Cerrado mineiros, em área da Reserva da Biosfera da Unesco da Serra do Espinhaço. Considerando a possível extinção das espécies endêmicas afetadas, identifique e explique uma consequência biológica para o equilíbrio ambiental desses ecossistemas.' },
    ],
    modelAnswer: [
      'Item a: mineração de ferro. A serra é escavada (“desfaz o barranco”), e a rocha é britada e moída até virar pó. Depois, os minerais de ferro, como a hematita (Fe₂O₃), são separados do restante; o rejeito, misturado com água, forma a lama guardada nas barragens. Na siderúrgica, o óxido é reduzido a ferro metálico.',
      'Item b: desequilíbrio da teia alimentar. Espécies endêmicas só existem ali; se desaparecem, não há outra população que as reponha. Se for extinto, por exemplo, um peixe que come algas, elas podem proliferar, enquanto os predadores do peixe perdem alimento e diminuem. O efeito passa de um nível trófico a outro e pode levar a novas extinções.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q04', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Arroz com feijão: aminoácidos essenciais e diabetes tipo 2',
    prompt: 'Um dos pratos mais apreciados pelos brasileiros é o tradicional arroz com feijão, uma combinação balanceada de diversos nutrientes importantes para a saúde humana.\n\nTabela adaptada de Marchini e outros, Aminoácidos. São Paulo: ILSI Brasil, 2016, p. 18.',
    figures: [fig('bio-q04', 'Tabela de aminoácidos essenciais. Arroz: baixa quantidade de lisina e treonina, alta de metionina e ideal dos outros. Feijão: alta de lisina e treonina, baixa de metionina e triptofano. Soja: alta de lisina e treonina, baixa de metionina, ideal dos outros. Verduras: baixa de metionina, ideal dos outros. Milho: baixa de lisina, treonina e triptofano. Gelatina: baixa de metionina, lisina e triptofano')],
    subItems: [
      { letter: 'a', prompt: 'A combinação de arroz e feijão fornece todos os aminoácidos essenciais ao organismo. A tabela apresenta variações na quantidade de alguns aminoácidos essenciais por categorias de alimentos. Considere uma época de escassez em que é necessário substituir o feijão do combinado “arroz e feijão” por outro alimento. Tendo como base as informações fornecidas, que alimento da tabela poderia ser escolhido? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Considere a seguinte afirmação: “O arroz, embora seja um alimento saudável, deve ser consumido por uma pessoa com diabetes tipo 2 sob orientação profissional para controle de glicemia.” Explique a afirmação, levando em consideração as transformações que o arroz sofre na digestão e as características do diabetes tipo 2.' },
    ],
    modelAnswer: [
      'Item a: a soja. O que falta no arroz é lisina e treonina, e a soja tem alta quantidade das duas, como o feijão; o arroz, por sua vez, fornece a metionina que falta à soja. As verduras também serviriam, pois têm quantidade ideal de lisina e treonina. Milho não serve, por ser pobre nas duas, nem gelatina, pobre em lisina.',
      'Item b: o arroz é rico em amido, polissacarídeo que as amilases da saliva e do pâncreas (e enzimas do intestino) hidrolisam até glicose, absorvida para o sangue. No diabetes tipo 2, as células respondem mal à insulina, e a produção dela pode ser insuficiente: a glicose entra menos nas células e se acumula no sangue (hiperglicemia). Por isso, a quantidade de arroz precisa ser controlada.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q05', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Exames de vírus: portadores e falsos positivos',
    prompt: 'Dois tipos de exames para a detecção de certo vírus foram aplicados em um grupo de 80 pacientes, dos quais, com certeza, 60 são portadores desse vírus e 20 não são. Os resultados:\n\nEXAME 1\n• Positivo: 42 portadores, 6 não portadores (total 48)\n• Negativo: 18 portadores, 14 não portadores (total 32)\n\nEXAME 2\n• Positivo: 56 portadores, 7 não portadores (total 63)\n• Negativo: 4 portadores, 13 não portadores (total 17)\n\nNote que em cada exame ocorrem tanto falsos positivos (pacientes não portadores do vírus com resultado positivo no exame) quanto falsos negativos (pacientes portadores do vírus com resultado negativo no exame).',
    subItems: [
      { letter: 'a', prompt: 'Calcule a porcentagem de pacientes portadores do vírus no grupo em estudo.' },
      { letter: 'b', prompt: 'Considerando os resultados positivos em cada exame, qual dos dois exames tem a menor porcentagem de falsos positivos? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: 60/80 = 0,75 = 75%.',
      'Item b: a base é o total de positivos de cada exame. Exame 1: 6/48 = 12,5%. Exame 2: 7/63 = 1/9 ≈ 11,1%. O Exame 2 tem a menor porcentagem, embora tenha um falso positivo a mais em número absoluto.',
    ],
    suggestedMinutes: 7,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q06', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Triângulo isósceles: área e circunferência circunscrita',
    prompt: 'A figura exibe um triângulo isósceles com dois lados de comprimento a = 5 cm e um dos ângulos internos igual a θ, em que cos θ = 3/5.',
    figures: [fig('bio-q06', 'Triângulo com dois lados iguais a a; o ângulo θ fica no vértice de cima, entre eles')],
    subItems: [
      { letter: 'a', prompt: 'Calcule a área desse triângulo.' },
      { letter: 'b', prompt: 'Determine o comprimento do raio da circunferência circunscrita a esse triângulo.' },
    ],
    modelAnswer: [
      'Item a: sen²θ = 1 − 9/25 = 16/25; como θ é ângulo de triângulo, sen θ = 4/5. Área = (1/2)·5·5·(4/5) = 10 cm².',
      'Item b: base x, pela lei dos cossenos: x² = 25 + 25 − 2·25·(3/5) = 20, logo x = 2√5 cm. Lei dos senos: 2R = x/sen θ = 2√5/(4/5) = 5√5/2. Então R = 5√5/4 cm ≈ 2,8 cm.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q07', topicId: 'mat_sequencias_matrizes', subject: 'Matemática',
    topic: 'Produto de matrizes e sistema com solução em PA',
    prompt: 'Seja a matriz A, de ordem 2 × 3, dada por:\n\n1ª linha: 1  1  1\n2ª linha: 1  2  3',
    subItems: [
      { letter: 'a', prompt: 'Seja C a matriz de ordem 3 × 2, cujos elementos são dados por cᵢⱼ = (−1)^(i + j), para i = 1, 2, 3 e j = 1, 2. Determine o produto AC.' },
      { letter: 'b', prompt: 'Determine a solução do sistema linear em que o produto de A pela matriz coluna (x, y, z) é a matriz coluna (6, 6), nas variáveis reais x, y e z, em que (x, y, z) é uma progressão aritmética.' },
    ],
    modelAnswer: [
      'Item a: C tem linhas (1, −1), (−1, 1) e (1, −1). AC: 1ª linha, (1 − 1 + 1, −1 + 1 − 1) = (1, −1); 2ª linha, (1 − 2 + 3, −1 + 2 − 3) = (2, −2).',
      'Item b: sistema: x + y + z = 6 e x + 2y + 3z = 6. Em PA, x + z = 2y; na primeira, 3y = 6, logo y = 2. Subtraindo a primeira da segunda: y + 2z = 0, logo z = −1. Então x = 5. Solução: (5, 2, −1), PA de razão −3.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q08', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Gráfico de √x: pontos colineares e distâncias iguais',
    prompt: 'A figura exibe, no plano cartesiano, o gráfico de y = √x para x ≥ 0, em que os pontos A e B têm abscissas x_A = a > 0 e x_B = b > a, e O é a origem do sistema de coordenadas.',
    figures: [fig('bio-q08', 'Curva y = √x, que parte da origem O e cresce. O ponto A fica sobre a curva, acima de a, e o ponto B, mais à direita, acima de b')],
    subItems: [
      { letter: 'a', prompt: 'Prove que os pontos A, B e C = (−√(ab), 0) são colineares.' },
      { letter: 'b', prompt: 'Para b = 3, determine o valor de a para o qual a distância da origem ao ponto A é igual à distância do ponto A ao ponto B.' },
    ],
    modelAnswer: [
      'Item a: A = (a, √a) e B = (b, √b). Inclinação de AB: (√b − √a)/(b − a) = 1/(√a + √b). Inclinação de CA: √a/(a + √(ab)) = √a/[√a(√a + √b)] = 1/(√a + √b). As inclinações são iguais, e as retas têm o ponto A em comum: A, B e C são colineares.',
      'Item b: OA² = AB²: a² + a = (a − 3)² + (√a − √3)². Desenvolvendo: a² + a = a² − 6a + 9 + a − 2√(3a) + 3, logo 6a + 2√(3a) − 12 = 0. Com c = √(3a), 6a = 2c²: c² + c − 6 = 0, então c = 2 (c > 0). De √(3a) = 2 vem a = 4/3, menor que 3, como exigido.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q09', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Função com seno e cosseno: valores e equação',
    prompt: 'Seja a função f(x) = (2 + sen x)/(2 + cos x), definida para todo número real x.',
    subItems: [
      { letter: 'a', prompt: 'Mostre que f(π/2) + f(−π/2) = f(π)·f(π/4).' },
      { letter: 'b', prompt: 'Seja θ um número real tal que f(θ) = 2. Determine os possíveis valores para sen θ.' },
    ],
    modelAnswer: [
      'Item a: f(π/2) = (2 + 1)/2 = 3/2; f(−π/2) = (2 − 1)/2 = 1/2; soma: 2. f(π) = 2/(2 − 1) = 2; f(π/4) = 1, pois seno e cosseno são iguais; produto: 2. A igualdade vale.',
      'Item b: 2 + sen θ = 4 + 2cos θ, logo 2cos θ = sen θ − 2. Elevando ao quadrado: 4(1 − sen²θ) = sen²θ − 4sen θ + 4, ou 5sen²θ − 4sen θ = 0. Então sen θ = 0 ou sen θ = 4/5. Conferindo: com sen θ = 0, cos θ = −1; com sen θ = 4/5, cos θ = −3/5. As duas são possíveis.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q10', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Planificação: prisma com pirâmide, vértices e volume',
    prompt: 'A figura exibe a planificação de um poliedro convexo, com faces triangulares congruentes e faces retangulares, em que são indicados os comprimentos a, b e c.',
    figures: [fig('bio-q10', 'Quatro retângulos lado a lado, de altura b; sobre cada um, um triângulo isósceles de altura a; embaixo do primeiro, um quadrado de lado c')],
    subItems: [
      { letter: 'a', prompt: 'Determine o número de vértices e de arestas desse poliedro.' },
      { letter: 'b', prompt: 'Para a = 13 cm, b = 16 cm e c = 10 cm, calcule o volume desse poliedro.' },
    ],
    modelAnswer: [
      'Item a: montado, é um prisma de base quadrada com uma pirâmide em cima. Vértices: 4 na base, 4 no topo do prisma e 1 no alto da pirâmide: 9. Arestas: 4 + 4 + 4 do prisma e 4 da pirâmide: 16. Confere com Euler: faces 4 + 4 + 1 = 9, e 9 − 16 + 9 = 2.',
      'Item b: como as quatro faces laterais formam a volta da base, esta é um quadrado de lado c = 10. Prisma: 10 × 10 × 16 = 1 600 cm³. Na pirâmide, a = 13 é a altura da face (apótema): h² = 13² − 5² = 144, logo h = 12. Volume: (1/3) × 100 × 12 = 400 cm³. Total: 2 000 cm³.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q11', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'AIDS no Brasil: gráficos, linfócitos T e inibidor de integrase',
    prompt: 'O Ministério da Saúde divulgou em 2018 o boletim epidemiológico que informa a taxa de detecção de AIDS na população brasileira. Os gráficos apresentam a taxa de detecção por 100 mil habitantes em distintas faixas etárias de homens e mulheres. No período entre 2007 e 2017, a taxa de detecção média da AIDS no Brasil apresentou redução de aproximadamente 9,4%. O Ministério da Saúde destacou, porém, a estatística referente a homens adolescentes e jovens adultos de até 29 anos.\n(Fonte: Boletim Epidemiológico - HIV Aids. Ministério da Saúde, v. 49, n. 53, p. 10-14, 2018.)',
    figures: [fig('bio-q11', 'Taxa por 100 mil habitantes, 2007 e 2017. Homens: 15 a 19 anos, 3 e 7; 20 a 24, 16 e 36; 25 a 29, 38 e 51; 30 a 34, 56 e 48; 35 a 39, 63 e 48. Mulheres: 15 a 19, 4 e 3; 20 a 24, 15 e 10; 25 a 29, 27 e 16; 30 a 34, 35 e 17; 35 a 39, 36 e 22')],
    subItems: [
      { letter: 'a', prompt: 'O que é a AIDS? Considerando os dados apresentados nos gráficos, justifique o destaque estatístico feito pelo Ministério da Saúde.' },
      { letter: 'b', prompt: 'Na AIDS, as células mais atingidas são os linfócitos T do tipo CD4. Qual é a relação entre medula óssea, timo e linfócitos T? Medicamentos utilizados no tratamento da AIDS podem envolver distintos mecanismos de ação. Explique por que os inibidores da enzima integrase são alvos farmacológicos no tratamento da AIDS.' },
    ],
    modelAnswer: [
      'Item a: é a síndrome da imunodeficiência adquirida, estágio da infecção pelo HIV em que as defesas do corpo ficam tão baixas que surgem doenças oportunistas. O destaque se justifica porque, enquanto a média do país caiu 9,4%, a taxa subiu nos homens até 29 anos: de 3 para 7 (15 a 19 anos), de 16 para 36 (20 a 24) e de 38 para 51 (25 a 29). Nas mulheres, caiu em todas as faixas.',
      'Item b: os precursores dos linfócitos T são produzidos na medula óssea vermelha e migram para o timo, onde amadurecem. A integrase é a enzima do HIV que insere o DNA viral no DNA da célula. Inibida, o DNA viral não se integra ao cromossomo, não é transcrito, e novos vírus não são produzidos: a carga viral cai, e os linfócitos CD4 são preservados.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q12', topicId: 'bio_estrutura_fisio_celular', subject: 'Biologia',
    topic: 'Células HeLa e nocodazol: fuso mitótico e quantidade de DNA',
    prompt: 'Células imortalizadas são capazes de proliferar em cultura. A imortalização ocorre quando mecanismos de morte celular são desativados, permitindo a manutenção das células. Por meio de técnicas específicas, é possível isolar uma ou mais células e deixá-las proliferarem em cultura, dando origem a outras células com características semelhantes. As células HeLa foram isoladas de um câncer uterino e são as primeiras células humanas a se estabelecerem como linhagem imortalizada.\n(Gráficos: A. S. Borowiec e outros. Biochimica et Biophysica Acta, v. 1843, n. 2, p. 464-472, 2014.)',
    figures: [fig('bio-q12', 'Número de células contra quantidade de DNA. Painel A: pico alto em 40, fase G0/G1, faixa baixa entre 40 e 80, fase S, e pico pequeno em 80, fase G2/M. Painel B: pico pequeno em 40 e pico muito alto em 80')],
    subItems: [
      { letter: 'a', prompt: 'Utilizando células HeLa, um experimento avaliou os efeitos antitumorais do nocodazol, um agente que interfere na polimerização dos microtúbulos. Os gráficos apresentam a quantidade de DNA no grupo HeLa controle (painel A) e no grupo HeLa na presença de nocodazol (painel B). Explique por que no painel B há concentração de células estacionadas na fase G2/M.' },
      { letter: 'b', prompt: 'As células do painel A são originárias de células somáticas. Considerando que sejam células germinativas, qual seria a quantidade de DNA no final da meiose? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: os microtúbulos formam as fibras do fuso, que prendem os cromossomos e separam as cromátides-irmãs na mitose. Com o nocodazol, o fuso não se forma, as cromátides não se separam e a célula não se divide. Como o DNA já foi duplicado na fase S, as células ficam paradas com a quantidade 80, em G2/M.',
      'Item b: 20. A célula em G1 tem 40; na fase S, o DNA duplica e vai a 80. Na meiose I, separam-se os homólogos, e cada célula fica com 40; na meiose II, separam-se as cromátides-irmãs, e cada uma das quatro células fica com 20, metade da quantidade de G1.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q13', topicId: 'bio_fisio_vegetal', subject: 'Biologia',
    topic: 'Plantas no espaço: transcritos e gravitropismo',
    prompt: 'Em 20 de julho de 1969, Neil Armstrong se tornou o primeiro homem a pisar na superfície lunar, após viajar a bordo da Apollo 11 com Edwin Aldrin e Michael Collins. O espaço é um desafio para a Biologia e vários experimentos na área vêm sendo realizados na Estação Espacial Internacional. Pesquisadores compararam o perfil de transcritos em plantas crescidas no espaço, o que permitiu avaliar como os organismos detectam a ausência de gravidade (ou a microgravidade) e desvendar os mecanismos fundamentais envolvidos na resposta das plantas ao voo espacial.\n(Fontes: R. J. Ferl e A. L. Paul, npj Microgravity, v. 2, 15023, 2016; A. L. Paul e outros, Astrobiology, v. 12, n. 1, p. 40-56, 2012.)',
    figures: [fig('bio-q13', 'Fotos de mudas em placas. A: raízes emaranhadas, que crescem em várias direções. B: raízes compridas, quase todas voltadas para baixo')],
    subItems: [
      { letter: 'a', prompt: 'No contexto apresentado, o que é um transcrito? Considerando o processo de síntese proteica para o entendimento do metabolismo celular, qual é a limitação da análise exclusiva do perfil de transcritos?' },
      { letter: 'b', prompt: 'As imagens (A) e (B) mostram plantas cultivadas em ambiente terrestre ou no espaço. Considerando seus conhecimentos sobre tropismo, identifique o ambiente em que cada planta cresceu e justifique a sua resposta.' },
    ],
    modelAnswer: [
      'Item a: é uma molécula de RNA sintetizada a partir de um trecho do DNA, na transcrição. A limitação: ter o RNA mensageiro não garante que a proteína seja produzida nem em que quantidade, porque há controle da tradução, degradação do RNA e modificação da proteína. Como são as proteínas que agem no metabolismo, é preciso analisá-las também.',
      'Item b: A cresceu no espaço; B, na Terra. Na Terra, a gravidade orienta as raízes para baixo (gravitropismo positivo): a auxina se acumula no lado inferior da raiz e inibe ali o alongamento, e ela se curva para baixo. Em microgravidade, falta esse estímulo, a auxina não se distribui desse modo, e as raízes crescem sem direção definida.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q14', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Doença de Chagas: transmissão oral e bloqueio no vetor',
    prompt: 'Os estudos desenvolvidos pelo brasileiro Carlos Chagas (1879-1934) o levaram a descobrir o protozoário Trypanosoma cruzi, sendo o pesquisador responsável por descrever completamente uma doença infecciosa: o patógeno, o vetor, os hospedeiros, as manifestações clínicas e a epidemiologia. Ações realizadas no controle de vetores ajudaram o Brasil a receber a certificação internacional da interrupção de transmissão vetorial da Doença de Chagas.',
    subItems: [
      { letter: 'a', prompt: 'Comparando as formas prováveis de transmissão da Doença de Chagas atualmente no país, observa-se que 72% dos casos da doença ocorreram por transmissão oral, 9% por transmissão vetorial e 19% por forma de transmissão não identificada. Explique como pode ocorrer a transmissão do Trypanosoma cruzi por via oral e quais são as medidas profiláticas recomendadas para a redução dessa forma de transmissão.' },
      { letter: 'b', prompt: 'Em 2018, pesquisadores descobriram um composto capaz de impedir que o Trypanosoma cruzi saísse do intestino do inseto vetor. Além disso, o composto evitou a contaminação dos ovos da fêmea vetor com o Trypanosoma cruzi e reduziu a quantidade de ovos. Explique como essa descoberta pode reduzir o ciclo de transmissão da Doença de Chagas. (Fonte: C. M. Ferreira e outros, PLOS Neglected Tropical Diseases, v. 12, n. 7, e0006661, 2018.)' },
    ],
    modelAnswer: [
      'Item a: pela ingestão de alimentos com o parasita, como açaí ou caldo de cana moídos junto com o barbeiro ou contaminados por suas fezes; também por carne crua de animal infectado. Prevenção: lavar bem os alimentos, proteger o local de preparo dos insetos, pasteurizar polpas e sucos e cozinhar as carnes.',
      'Item b: se o parasita não sai do intestino, as fezes do barbeiro deixam de tê-lo; assim, quando o inseto pica e defeca, a pessoa que coça o local não se infecta. Com menos ovos, nascem menos barbeiros, e a população do vetor diminui. Menos insetos, e insetos que não transmitem, interrompem o ciclo.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q15', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'Peregocetus e a baleia-azul: evolução divergente',
    prompt: 'O fóssil de um vertebrado quadrúpede, Peregocetus pacificus, foi descoberto na costa do Peru. O animal deve ter vivido há aproximadamente 42 milhões de anos. A descoberta fornece novas informações sobre como os ancestrais das baleias fizeram a transição da terra para o mar. Especialistas notaram que os pés com cascos e a forma das pernas permitiam suportar o peso do animal, que apresentava uma grande cauda, indicando um estilo de vida semiaquático.\n(Fonte: O. Lambert e outros, Current Biology, v. 29, n. 8, p. 1352-1359, 2019. Para facilitar a visualização, as duas imagens não estão na mesma escala.)',
    figures: [fig('bio-q15', 'Esqueletos. Peregocetus pacificus: quatro patas com dedos, bacia, cauda comprida e focinho alongado. Balaenoptera musculus, a baleia-azul: membro anterior em forma de nadadeira, com ossos de dedos, sem patas traseiras, e coluna longa')],
    subItems: [
      { letter: 'a', prompt: 'O espécime descoberto preenche uma lacuna crucial no conhecimento sobre a forma como as baleias evoluíram e se espalharam pelos oceanos, pois até então não havia uma indicação clara sobre suas habilidades de caminhada e de natação. Defina evolução divergente. Considerando as imagens e as informações apresentadas, explique por que podemos considerar o caso como um exemplo de evolução divergente.' },
      { letter: 'b', prompt: 'As primeiras baleias totalmente aquáticas teriam surgido entre 41 e 35 milhões de anos atrás, preenchendo um nicho ecológico deixado vago quando os últimos répteis marinhos, juntamente com os dinossauros, foram extintos há 66 milhões de anos. Cite e explique duas características associadas às adaptações das baleias a um meio completamente aquático.' },
    ],
    modelAnswer: [
      'Item a: é o processo em que uma característica herdada de um ancestral comum se modifica de modos diferentes em linhagens submetidas a ambientes diferentes. A pata dianteira do Peregocetus e a nadadeira da baleia-azul são homólogas: têm os mesmos ossos e a mesma origem embrionária. Mas divergiram na função: uma sustentava o corpo em terra e ajudava a nadar; a outra serve só à vida na água.',
      'Item b: 1) corpo fusiforme, com membros anteriores em nadadeiras e sem membros posteriores externos: reduz o atrito com a água e facilita o nado e o equilíbrio. 2) camada espessa de gordura sob a pele: isola do frio, guarda energia e ajuda a flutuar. Também vale a cauda com nadadeira horizontal, que impulsiona o animal.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q16', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Desmatamento, biodiversidade e serviços ecossistêmicos',
    prompt: 'Um estudo associou o nível de desmatamento com a biodiversidade de organismos em duas regiões próximas, com mesma extensão territorial e flora similar. As quantidades de áreas com florestas tropicais conservadas (florestas com estrutura vertical bem definida e sem sinais de perturbação ambiental) e com pastos limpos (pastos com baixa densidade de espécies lenhosas, com uma forrageira dominante) foram avaliadas e estão representadas no gráfico A. O gráfico B apresenta o número de espécies de plantas encontradas nos estratos inferior (espécies de baixo porte) e superior (espécies de alto porte) da vegetação em cada região.\n(Fonte: I. do Vale e outros. Revista Espacios, v. 38, n. 36, p. 29-45, 2017.)',
    figures: [fig('bio-q16', 'Gráfico A, quantidade de áreas. Região 1: 2 de florestas conservadas e 12 de pastos limpos. Região 2: 10 de florestas e 4 de pastos. Gráfico B, número aproximado de espécies. Região X: estrato superior 230, inferior 210. Região Y: superior 370, inferior 300')],
    subItems: [
      { letter: 'a', prompt: 'Considerando a cobertura vegetal e a biodiversidade, associe as regiões 1 e 2 mostradas no gráfico A com as regiões X e Y mostradas no gráfico B. Justifique sua resposta.' },
      { letter: 'b', prompt: 'Serviços ecossistêmicos são os benefícios da natureza para as pessoas, os quais são vitais para o bem-estar humano e para as atividades econômicas. Entre tais serviços, há os classificados como serviços ecossistêmicos de regulação do ambiente, tais como os que afetam o ciclo biogeoquímico. Cite e explique dois serviços ecossistêmicos de regulação afetados pelo desmatamento e por queimadas.' },
    ],
    modelAnswer: [
      'Item a: 1 corresponde a X, e 2, a Y. A região 1 tem 12 das 14 áreas em pasto, onde uma forrageira domina: há menos espécies nos dois estratos, como em X. A região 2 tem 10 das 14 áreas em floresta conservada, com vários estratos e muitos nichos: há mais espécies, como em Y.',
      'Item b: 1) regulação do clima e das chuvas: a transpiração das árvores umedece e refresca o ar; sem elas, chove menos e esquenta mais. 2) controle da erosão: as raízes seguram o solo, e as copas e as folhas caídas amortecem a chuva; sem essa proteção, o solo é levado, e os rios ficam assoreados. Também vale a regulação do carbono: a floresta o armazena, e a queimada o devolve ao ar como CO₂.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q17', topicId: 'qui_organica_fundamentos', subject: 'Química',
    topic: 'Comprimido efervescente: ácido carboxílico e solubilidade',
    prompt: 'A bula de um analgésico e anti-inflamatório informa que na composição de cada comprimido há, além de hidrogenocarbonato de sódio (bicarbonato de sódio), três substâncias orgânicas, cujas estruturas químicas são apresentadas a seguir.',
    figures: [fig('bio-q17', 'A: anel benzênico com um grupo ácido carboxílico, COOH, e um grupo éster, O–CO–CH₃, em carbonos vizinhos. B: anel benzênico com um grupo OH (fenol) e, no lado oposto, um grupo amida, NH–CO–CH₃. C: dois anéis unidos, com quatro nitrogênios, dois grupos C=O e três grupos CH₃ ligados a nitrogênios')],
    subItems: [
      { letter: 'a', prompt: 'Considerando a composição do comprimido, o que deve acontecer quando ele for colocado em água? Descreva o que será observado visualmente e apresente uma equação química que justifique o que você descreveu.' },
      { letter: 'b', prompt: 'Levando em conta a estrutura desses princípios ativos (compostos A, B e C), a solubilidade de qual deles sofrerá maior influência na presença do hidrogenocarbonato de sódio? Justifique sua resposta tendo em vista as possíveis modificações nas moléculas e nas interações intermoleculares soluto-solvente.' },
    ],
    modelAnswer: [
      'Item a: o comprimido se desfaz com efervescência: bolhas de gás carbônico. O ácido carboxílico de A reage com o hidrogenocarbonato: R–COOH + NaHCO₃ → R–COO⁻Na⁺ + H₂O + CO₂(g).',
      'Item b: a de A. É o único com um grupo ácido forte o bastante para reagir com o HCO₃⁻: perde H⁺ e vira o íon carboxilato, R–COO⁻. A molécula neutra interagia com a água por ligações de hidrogênio e tinha uma parte pouco polar grande; o íon interage por forças íon-dipolo, mais intensas, e a solubilidade aumenta. O fenol de B é ácido fraco demais para reagir, e C não tem grupo ácido.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q18', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Água de Flint: íon comum, chumbo e corrosão do ferro',
    prompt: '“Quatro anos atrás, com meu jaleco branco, saí da clínica pediátrica e dei uma entrevista coletiva. Levantando uma mamadeira cheia de água de Flint, Michigan, compartilhei minha pesquisa: o chumbo estava aumentando no sangue das crianças de Flint. Inicialmente, as autoridades tentaram me silenciar, mas persistência, ativismo, trabalho em equipe e ciência prevaleceram. Desde então, Flint segue um caminho lento, mas seguro, em direção à recuperação.”\n\nO trecho acima, publicado no New York Times em 27/08/2019, expõe um grave problema com a água encanada da cidade americana de Flint. Em 2016, foram registrados níveis elevados de íons chumbo e ferro na água, como resultado de uma sequência de erros. Ao mudar a captação de água para um rio local, quantidades maiores de cloro e de cloreto de ferro foram adicionadas à água. Nessa mudança, também deixaram de adicionar à água tratada uma substância para evitar a deterioração da camada protetora no interior dos canos de chumbo. Essa camada protetora resulta da deposição anódica de fosfato de chumbo, um sal muito pouco solúvel em água, nos canos novos.',
    subItems: [
      { letter: 'a', prompt: 'Considerando as informações fornecidas e aspectos relativos ao equilíbrio químico, que substância poderia ter sido adicionada à água tratada para evitar a corrosão e a contaminação por chumbo: íons fosfato (PO₄³⁻), íons chumbo (Pb²⁺) ou fosfato de chumbo? Justifique sua resposta e exemplifique com uma equação química.' },
      { letter: 'b', prompt: 'Essencialmente, a água tratada continha cloro molecular, íons cloreto, oxigênio dissolvido, e apresentava pH abaixo do recomendado. Considerando apenas essas características da água tratada, o que poderia ter promovido a corrosão do encanamento de ferro? Escreva uma equação química adequada à sua resposta e a justifique do ponto de vista químico.' },
    ],
    modelAnswer: [
      'Item a: íons fosfato. A camada está em equilíbrio com a água: Pb₃(PO₄)₂(s) ⇌ 3 Pb²⁺(aq) + 2 PO₄³⁻(aq). Mais fosfato, íon comum, desloca o equilíbrio para a formação do sólido: a camada se mantém, e a água fica com menos Pb²⁺. Íons chumbo também formariam o sólido, mas são o próprio contaminante; o fosfato de chumbo sólido quase não se dissolve e não mudaria o equilíbrio.',
      'Item b: um agente oxidante, como o cloro molecular (serviriam também o O₂ e os íons H⁺ do pH baixo). Fe(s) + Cl₂(aq) → Fe²⁺(aq) + 2 Cl⁻(aq). O ferro perde elétrons e se oxida, de 0 a +2, e o cloro os recebe e se reduz, de 0 a −1; o metal do cano passa para a água como íon. Os íons cloreto não oxidam o ferro, pois o cloro já está em seu menor número de oxidação.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q19', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Tempo de decomposição: informação que engana e reciclagem',
    prompt: 'Frequentemente se alerta contra o impacto negativo do descarte de materiais no meio ambiente, apresentando-se uma Tabela de Tempo de Decomposição dos Materiais (TTDM). Nessa tabela, informa-se o tempo que materiais comuns permanecem no ambiente até sua total decomposição. Para verificar o impacto desse tipo de informação na visão de alunos do ensino médio, um estudo utilizou questionários em dois momentos diferentes. No primeiro questionário (Q1), os alunos deveriam assinalar os materiais que consideravam mais prejudiciais ao meio ambiente, conforme seu conhecimento prévio sobre o assunto. No segundo questionário (Q2), o mesmo pedido foi feito, porém, desta vez, os alunos eram informados sobre o tempo de decomposição dos materiais. O gráfico mostra parte do resultado da pesquisa, considerando apenas os três materiais mais citados.',
    figures: [fig('bio-q19', 'Questionário Q1: só a lista de materiais. Q2: a mesma lista com o tempo de decomposição; plástico 400 anos, pilhas e baterias 50 anos, vidro 1 milhão de anos. Gráfico, em % das respostas: pilha, barra preta 29 e cinza 8; vidro, preta 5 e cinza 36; plástico, preta 31 e cinza 20')],
    subItems: [
      { letter: 'a', prompt: 'Considerando as características da pesquisa, diga a que questionário, Q1 ou Q2, correspondem a barra cinza e a barra preta do gráfico. Justifique sua escolha para Q1 e Q2, deixando claro seu raciocínio.' },
      { letter: 'b', prompt: 'Considerando pilhas e plásticos, comente, separadamente, as dificuldades técnicas em reutilizar, reaproveitar ou reciclar esses dois materiais.' },
    ],
    modelAnswer: [
      'Item a: preta: Q1; cinza: Q2. Sem os tempos, os alunos apontaram o que já sabiam ser nocivo: plástico (31%) e pilha (29%), e quase ninguém o vidro (5%). Com a tabela, o vidro, que leva 1 milhão de anos, saltou para 36%, e a pilha, com 50 anos, caiu para 8%. A informação induziu ao erro: tempo longo não é o mesmo que toxicidade, pois o vidro é inerte, e a pilha libera metais pesados.',
      'Item b: pilhas: descarregadas, não podem ser reutilizadas; reciclar é difícil porque é preciso separar muitos componentes, alguns tóxicos, como metais pesados, com processos caros. Plásticos: podem ser reutilizados, mas a reciclagem exige separar os tipos (PET, PE, PVC), pois misturados dão material de baixa qualidade; além disso, cada novo aquecimento degrada o polímero e piora suas propriedades.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q20', topicId: 'bio_metabolismo_energetico', subject: 'Biologia',
    topic: 'Sabão multienzimático: manchas, temperatura e CO₂',
    prompt: 'Uma pesquisa comparou o desempenho de lavagem (Figura 1) de duas diferentes formulações de sabão líquido em diferentes temperaturas. Esse estudo comparou um sabão convencional, que contém apenas protease, com outro em que 10% do surfactante foi substituído por 1% de uma mistura multienzimática de protease, lipase e amilase. A Figura 2 resume a diferença entre os dois tipos de sabão quanto ao impacto ambiental por lavagem: a barra “Enzima” refere-se ao impacto na produção das enzimas; a barra “Surfactante” refere-se ao impacto decorrente do menor uso de surfactante convencional na formulação multienzimática para se obter o mesmo desempenho de lavagem; a barra “Temperatura” refere-se ao impacto relativo à temperatura de lavagem, ou seja, ao se efetuar a lavagem a 15 °C em vez de 30 °C.',
    figures: [fig('bio-q20', 'Figura 1, desempenho de lavagem. A 15 °C: convencional cerca de 1 040, multienzimático cerca de 1 095. A 30 °C: convencional cerca de 1 095, multienzimático cerca de 1 190. Figura 2, CO₂ equivalente em gramas: enzima +5, surfactante −16, temperatura −300')],
    subItems: [
      { letter: 'a', prompt: 'Considerando-se as informações dadas, manchas de que grupos de substâncias poderiam ser mais facilmente removidas com o uso do sabão multienzimático em comparação com o sabão convencional? Cite os grupos e, para cada grupo, dê um exemplo de material que causa manchas.' },
      { letter: 'b', prompt: 'Do ponto de vista ambiental, qual seria a principal vantagem do uso do sabão multienzimático em comparação com o sabão convencional? Justifique sua resposta levando em conta os dados apresentados nas Figuras 1 e 2.' },
    ],
    modelAnswer: [
      'Item a: lipídios, quebrados pela lipase: manteiga ou óleo de cozinha. Amido (carboidrato), quebrado pela amilase: molho engrossado com amido de milho ou purê de batata. As proteínas não entram, porque o sabão convencional já tem protease.',
      'Item b: lavar em água fria com o mesmo resultado. Pela Figura 1, o multienzimático a 15 °C (cerca de 1 095) iguala o convencional a 30 °C. Pela Figura 2, não aquecer a água evita a emissão de 300 g de CO₂ equivalente por lavagem, a maior parte do ganho: o saldo é de −311 g, contando −16 g do surfactante e +5 g da produção das enzimas. Menos CO₂ significa menor contribuição para o aquecimento global.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q21', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Volta no tempo: biocombustível e saco plástico',
    prompt: 'De Volta para o Futuro ou O Túnel do Tempo são obras de ficção em que personagens são transportadas para o passado. Imagine que você voltasse no tempo algumas décadas, no Brasil. Duas situações com que você se depararia estão resumidas nos Textos 1 e 2. É claro que ninguém iria acreditar que você veio do futuro, mas considerando o que você conhece hoje, que sugestões você daria aos administradores da época? Descreva cada uma delas no item correspondente.',
    figures: [fig('bio-q21', 'Texto 1: gráfico do preço do petróleo, em dólares, de 1950 a 1992; perto de 15 até 1971, sobe a cerca de 55 em 1974 e a cerca de 105 em 1980, e depois cai. Texto 2: notícia “Lixo fica em saco plástico”, que diz que os sacos custam barato, evitam mau cheiro, ratos e moscas e tornam a coleta mais rápida')],
    subItems: [
      { letter: 'a', prompt: 'Para amenizar o problema gerado pelo aumento do preço do petróleo na produção de combustíveis (Texto 1), apresente uma alternativa tecnológica adequada. Aponte uma vantagem e uma desvantagem na adoção dessa tecnologia.' },
      { letter: 'b', prompt: 'O barulho produzido pelas latas nos horários das coletas de lixo tornou-se um dos alvos mais frequentes da seção “Queixas e Reclamações” do jornal O Estado de São Paulo, principalmente nas décadas de 1940 e 1950. Mas as populares latas de lixo já estavam com os dias contados em 1972, quando a Prefeitura de São Paulo fez uma experiência com sacos de polietileno, como mostra a notícia reproduzida no Texto 2. Aponte uma vantagem e uma desvantagem na adoção dessa medida.' },
    ],
    modelAnswer: [
      'Item a: usar etanol de cana-de-açúcar como combustível, puro ou misturado à gasolina. Vantagem: é renovável, e a cana absorve CO₂ ao crescer, o que compensa boa parte do CO₂ da queima. Desvantagem: exige grandes áreas de cultivo, que podem competir com alimentos e avançar sobre a vegetação nativa.',
      'Item b: vantagem: os sacos acabam com o barulho das latas e, fechados, evitam mau cheiro, ratos e moscas. Desvantagem: o polietileno vem do petróleo e não é biodegradável: os próprios sacos viram lixo, que permanece por muito tempo no ambiente, entope bueiros e fere animais.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2020_bio_q22', topicId: 'qui_polaridade_geometria', subject: 'Química',
    topic: 'Manchas de óleo no mar: processos e interações moleculares',
    prompt: 'Em agosto de 2019, manchas de óleo atingiram mais de 130 localidades de 63 municípios em nove Estados do Nordeste brasileiro, afetando diversos ecossistemas marinhos, além de prejudicar a pesca e o turismo na região. O que se via, na ocasião, eram manchas de um material negro amarronzado, muito viscoso, parecido com piche. No ambiente marinho, o petróleo, uma mistura complexa de compostos orgânicos, sofre modificações iniciais em razão de dois processos que o tornam mais viscoso e denso. Quase ao mesmo tempo, a mancha se espalha e parte dela se dispersa, aumentando a viscosidade e a densidade do material. Com o passar do tempo, as manchas de petróleo sofrem um processo de emulsificação, incorporando água, aumentando de volume e mudando de cor (de negro a marrom), para, em seguida, sofrer fotoxidação e biodegradação, sendo este último processo efetuado por organismos marinhos. As drásticas consequências para o meio ambiente, no entanto, vão muito além do que se observou acentuadamente nesse período de 2019.',
    figures: [fig('bio-q22', 'Mancha de óleo no mar, em corte, com seis números. 1: raios do sol chegam à mancha. 2: seta larga sobe da mancha para o ar. 3: gotinhas de óleo logo abaixo da mancha. 4: óleo misturado com água na superfície, ao lado da mancha. 5: moléculas soltas na água. 6: óleo no fundo, perto de um camarão')],
    subItems: [
      { letter: 'a', prompt: 'Alguns processos naturais de interação entre uma mancha de petróleo e o ambiente marinho estão resumidos na figura. Dê os nomes dos processos numerados de 1 a 6 na figura.' },
      { letter: 'b', prompt: 'Dois dos processos que levam à diminuição do tamanho da mancha de óleo ocorrem mais intensamente logo no início do derramamento. Eles também são mais intensos para petróleos mais leves e para derramamentos em águas tropicais. Nomeie os dois processos que, no início do derramamento, levam à significativa diminuição do tamanho da mancha de óleo. Em seguida, escolha uma das situações apontadas (petróleos mais leves ou águas tropicais) e justifique, do ponto de vista das interações intermoleculares, por que tais processos ocorrem mais intensamente na situação escolhida.' },
    ],
    modelAnswer: [
      'Item a: 1, fotoxidação; 2, evaporação; 3, dispersão; 4, emulsificação; 5, dissolução; 6, biodegradação (também se aceita sedimentação).',
      'Item b: evaporação e dissolução. Situação: petróleos mais leves. Eles têm mais moléculas pequenas, de massa molar baixa. Entre elas, as forças de dispersão (dipolo induzido) são fracas, porque há poucos elétrons e pouca superfície de contato: elas se separam com facilidade e passam para o ar ou se misturam à água. Se a escolha fosse águas tropicais: a temperatura maior aumenta a agitação das moléculas, que vencem mais facilmente essas interações.',
    ],
    suggestedMinutes: 13,
  },
];

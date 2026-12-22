// Unicamp 2022, 2ª fase: o 1º dia (comum) e o 2º dia de Ciências Biológicas /
// Saúde, que neste ano teve 22 questões. Respostas escritas para o CRIVO e
// conferidas com a prova comentada da Comvest, item por item, sem copiar o
// texto. Roteiro, rap, publicações de redes sociais e cartuns entram descritos,
// com link para o caderno; Camões, Caminha, Alphonsus de Guimaraens, Agostini e
// Ismael Nery estão em domínio público.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const PROVAS = 'https://www.comvest.unicamp.br/vest2022/F2/provas';
const fig = (nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/unicamp-2022/${nome}.webp`), alt });
// Neste ano o caderno do 1º dia não leva o sufixo "cn"; com ele, o site devolve página de erro.
const dia1 = { board: 'Unicamp / Comvest', year: 2022, sourceUrl: `${PROVAS}/2022F2redporing.pdf` } as const;
const bio = { board: 'Unicamp / Comvest', year: 2022, sourceUrl: `${PROVAS}/2022F2CB.pdf` } as const;

export const unicamp2022Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q01', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Seminário dos Ratos: o banal que vira alegoria',
    prompt: '“Lygia é uma escritora que trabalha com mistérios e pequenas revelações. Porém não se entenda errado: sua escrita não é religiosa, nem mística. Se há religiosidade, é no modo como ela escava a banalidade em busca de seu miolo. Se há misticismo, ele se esconde em sua inclinação para valorizar as zonas subterrâneas da existência.”\n(José Castello, “Lygia na penumbra”, in Seminário dos Ratos. São Paulo: Companhia das Letras, 2009, p. 170.)\n\n“Etimologicamente, o grego alegoria significa ‘dizer o outro’, dizer alguma coisa diferente do sentido literal. Regra geral, a alegoria reporta-se a uma história ou a uma situação que joga com sentidos duplos e figurados, sem limites textuais (pode ocorrer num simples poema como num romance inteiro), pelo que também tem afinidades com a parábola e a fábula.”\n(Adaptado de Carlos Ceia, E-dicionário de termos literários.)',
    subItems: [
      { letter: 'a', prompt: 'No conto “Seminário dos ratos”, há um fato banal que se torna extraordinário no percurso narrativo. Descreva esse fato e apresente dois elementos do enredo que colaboram para a construção do conflito narrado.' },
      { letter: 'b', prompt: 'Há, no conto de Lygia Fagundes Telles, a construção de uma alegoria. Identifique qual é o elemento central dessa alegoria e apresente seu sentido, considerando o período em que o conto foi publicado.' },
    ],
    modelAnswer: [
      'Item a: o fato banal é um ruído estranho no casarão onde vai ocorrer o VII Seminário dos Roedores. Ele cresce até se revelar o barulho dos ratos, que invadem e destroem o lugar: o evento criado para combater a praga é tomado por ela. Dois elementos constroem o conflito: o isolamento da casa, escolhida para afastar a imprensa e a população, que sofre com os ratos; e o luxo da reunião, com lagosta e vinho chileno, sinal de autoridades alheias ao problema.',
      'Item b: o elemento central são os ratos que tomam o seminário das autoridades. O conto é de 1977, no governo Geisel, durante a ditadura militar. A invasão alude a esse regime: mostra um poder burocrático, que gasta em conforto, esconde a informação e não resolve os problemas do povo. Os ratos podem ser lidos como a corrupção que rói o poder por dentro ou como a força reprimida que se volta contra ele.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q02', topicId: 'por_lit_classica_barroca', subject: 'Português',
    topic: 'Camões: o tempo acaba tudo, menos a tristeza',
    prompt: 'O tempo acaba o ano, o mês e a hora,\nA força, a arte, a manha, a fortaleza,\nO tempo acaba a fama e a riqueza,\nO tempo o mesmo tempo de si chora.\n\nO tempo busca, e acaba o onde mora\nQualquer ingratidão, qualquer dureza,\nMas não pode acabar minha tristeza,\nEnquanto não quiserdes vós, senhora.\n\nO tempo o claro dia torna escuro,\nE o mais ledo prazer em choro triste,\nO tempo a tempestade em grã bonança.\n\nMas de abrandar o tempo estou seguro\nO peito de diamante, onde consiste\nA pena e o prazer desta esperança.\n\n(Luís de Camões, 20 sonetos. Campinas: Editora da Unicamp, 2018, p. 121.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique quatro antíteses poéticas constitutivas do núcleo temático desse soneto.' },
      { letter: 'b', prompt: 'Esse soneto de Camões defende uma tese em seu percurso argumentativo. Apresente essa tese e explique as partes que constituem o percurso argumentativo do poema.' },
    ],
    modelAnswer: [
      'Item a: “claro” e “escuro” (o dia); “ledo prazer” e “choro triste”; “tempestade” e “bonança”; “pena” e “prazer” (da esperança).',
      'Item b: tese: o tempo destrói e transforma tudo, menos a tristeza do eu lírico, que só depende da vontade da senhora. Quartetos: listam o que o tempo acaba, da hora à riqueza, até ele próprio; no sétimo verso, o “Mas” abre a exceção, a tristeza de quem não é correspondido. Tercetos: mostram o tempo que muda as coisas em seu contrário e voltam, com outro “Mas”, ao caso amoroso: a esperança de que o tempo abrande o “peito de diamante” da amada, fonte de pena e de prazer.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q03', topicId: 'por_lit_classica_barroca', subject: 'Português',
    topic: 'Carta de Caminha: projeto colonizador e vozes ignoradas',
    prompt: '“Quando o batel alcançou a boca do rio já estavam ali 18 ou 20 homens pardos, todos nus, sem nenhuma coisa que lhes cobrisse suas vergonhas. Traziam arcos nas mãos e suas flechas. Vinham todos rijos para o batel, mas Nicolau Coelho lhes fez sinal para que pousassem os arcos e eles os pousaram. Ali não pudemos entender a fala deles nem os ouvir direito, por o mar quebrar na costa.”\n(Pero Vaz de Caminha, Carta de achamento do Brasil. Campinas: Editora da Unicamp, 2021, p. 64.)\n\n“A primeira cena do contato, em que um imaginado ruído do mar impede a audição, vai se replicar pelo restante da carta, em que outros discursos indígenas, como a possante oratória dos antigos tupi, serão ignorados, não compreendidos ou observados com perplexidade. Numa outra cena da carta de Caminha, um ancião, visivelmente um líder tupi, recepciona os viajantes com um discurso, encarado com espanto por Pedro Álvares Cabral, que lhes vira as costas e segue sua caminhada pela ‘nova terra’.”\n(Adaptado de Sheila Hue, Pero Vaz de Caminha, o ouro e as vozes silenciadas dos indígenas. O Globo, 2021.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique, na Carta de Pero Vaz de Caminha, dois aspectos fundamentais do projeto colonizador português. Explique esses aspectos.' },
      { letter: 'b', prompt: 'Explique as duas cenas mencionadas na Carta de Caminha, relacionando-as à situação atual dos povos indígenas.' },
    ],
    modelAnswer: [
      'Item a: aspecto econômico (mercantil): a busca de riquezas. Aparece na insistência em saber se há ouro e prata, na descrição da terra fértil e nas trocas de objetos com os indígenas. Aspecto religioso: a conversão ao catolicismo, que legitimava a conquista. Aparece nas missas, nos crucifixos distribuídos e na ideia de que o melhor fruto da terra seria salvar aquela gente.',
      'Item b: na primeira cena, os portugueses não entendem os indígenas e culpam o barulho do mar; na segunda, Cabral dá as costas ao ancião que discursa. Nas duas, a fala indígena não é escutada, por indiferença à sua cultura, e não só pela língua diferente. Isso continua: decisões sobre demarcação, garimpo e desmatamento são tomadas sem ouvir os povos indígenas, cujas terras e cujos direitos seguem ameaçados.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q04', topicId: 'por_texto', subject: 'Português',
    topic: 'Roteiro e sinopse de Saneamento Básico, o Filme',
    prompt: 'A questão compara um excerto do roteiro e a sinopse do filme Saneamento Básico, o Filme (2007), com direção e roteiro de Jorge Furtado.\n\nTexto 1 (roteiro; o trecho completo está no caderno oficial). Na “CENA 21 - FÁBRICA”, Joaquim lê em voz alta o roteiro “O monstro da fossa”, que Marina escreveu com a colaboração dele, e discute a autoria:\nMARINA: Quem escreveu fui eu. Você só inventou a história.\nEm seguida ele lê a abertura, que fala de uma brisa que traz do vale “o aroma das corticeiras em flor”, e interrompe a leitura:\nJOAQUIM: E como o Fabrício vai filmar o aroma das corticeiras em flor?\nMARINA: Isso é só um roteiro. A Marcela disse que tem que ter dez páginas, estou enrolando, só tenho três páginas prontas. Não gostou? Escreve você!\n\nTexto 2 (sinopse). “Moradores de uma pequena vila se juntam para pleitear a construção de uma estação de tratamento de esgoto. Para conseguir o dinheiro, eles precisam fazer um filme de ficção.” (globoplay.globo.com)',
    subItems: [
      { letter: 'a', prompt: 'Considerando a função dos gêneros textuais roteiro cinematográfico (texto 1) e sinopse (texto 2), cite duas características que lhes são comuns e duas que os diferenciam.' },
      { letter: 'b', prompt: 'O uso da metalinguagem torna humorística a cena 21 do roteiro. Selecione dois trechos e explique, a partir deles, como o humor é produzido.' },
    ],
    modelAnswer: [
      'Item a: em comum: os dois se ligam ao cinema e contam a mesma história; os dois têm elementos narrativos, como personagens, espaço e conflito. Diferenças: a sinopse resume o enredo, e o roteiro detalha cada cena, com falas e indicações; a sinopse divulga o filme ao público, e o roteiro orienta a equipe e o elenco na filmagem.',
      'Item b: “Quem escreveu fui eu. Você só inventou a história”: ri-se da ideia de autoria, porque inventar a história, que é o principal, é tratado como detalhe. “E como o Fabrício vai filmar o aroma das corticeiras em flor?”: a pergunta expõe um absurdo, pois cheiro não se filma, e a resposta admite que o texto só está “enrolando” para dar dez páginas. Nos dois casos há metalinguagem: um roteiro mostra, com ironia, como se faz um roteiro.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q05', topicId: 'por_texto', subject: 'Português',
    topic: 'Mulambö: “Queria um pincel me deram uma vassoura”',
    prompt: 'A imagem e o excerto abaixo foram extraídos do livro do artista plástico Mulambö.\n\nTexto 1 (descrição; a foto está no caderno oficial). Queria um pincel me deram uma vassoura. Pintura sobre vassoura, 2018, 0,30 m × 1,40 m: uma vassoura comum, de pé, com as cerdas para cima, como um pincel; o cabo e a base estão pintados de vermelho.\n\nTexto 2. “Através da ideia de referências e tudo mais, penso na minha figura como força. Um corpo periférico sorrindo e criando é inspiração porque crescemos sem saber que é possível. (...)\nNo começo do meu trabalho, eu não tive referências de artistas negros, suburbanos ou qualquer outro tipo de coisa que dialogasse comigo. Nossas mãos são normalmente relacionadas a trabalhos braçais, subalternos e tudo mais, então eu sempre procurei mostrar meus braços fazendo os trabalhos. Não no sentido de valorizar o precário, romantizar o processo e blá blá blá, a ideia era justamente o contrário, sabe? Mostrar que para aquele trabalho acontecer tive que catar madeira na rua, porque não tinha dinheiro pra tela. (...)\nSou Mulambö e sou João. Meu trabalho somos nós, mesmo que eu seja um só.”\n(Mulambö - o livro. Edição do autor, 2020, pp. 28-30.)',
    subItems: [
      { letter: 'a', prompt: 'Qual o significado da expressão “blá blá blá”? Explique o sentido que essa escolha lexical assume nesse texto.' },
      { letter: 'b', prompt: 'O texto 1 traz a reprodução da obra Queria um pincel me deram uma vassoura. Relacione a obra e seu título com a ideia de “escassez de referências” de que o artista fala no texto 2.' },
    ],
    modelAnswer: [
      'Item a: “blá blá blá” indica conversa vazia, repetida, sem conteúdo relevante. No texto, vem depois de “valorizar o precário, romantizar o processo” e desqualifica esse discurso: o artista o trata como um clichê já conhecido, que embeleza a pobreza. Ele não quer isso; quer mostrar a dificuldade concreta de quem cata madeira na rua por não ter dinheiro para a tela.',
      'Item b: o título opõe o desejo (pincel, arte) ao que a sociedade oferece (vassoura, trabalho braçal). É o que o texto 2 denuncia: pessoas negras e periféricas são associadas ao serviço subalterno e, por isso, faltam artistas como elas em quem se espelhar. Ao pintar a vassoura e expô-la como obra, Mulambö denuncia essa falta de material e de modelos e se torna, ele mesmo, uma referência.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q06', topicId: 'por_texto', subject: 'Português',
    topic: 'Podcast, escuta e memória das narrativas indígenas',
    prompt: 'Numa questão da 1ª Fase do vestibular Unicamp 2022, você leu que, na tradição dos povos indígenas, todo conhecimento de plantas, de cura, de mitos e narrativas é produzido de maneira oral, transmitido por seus anciãos e anciãs; deste modo, tal conhecimento precisa ser registrado e mantido pelos jovens. Leia, agora, o texto a seguir:\n\nEm junho de 2020, o pesquisador Fernando Cespedes transformou sua tese de doutorado (USP-2019) em podcast para levá-la a um público mais amplo. “É muito importante criar um ambiente sonoro de alta-fidelidade e que faça o ouvinte mergulhar nos sons, porque a ideia é recriar uma experiência de contação de histórias”, explica. Assim como o texto escrito, os sons são elementos narrativos, e tanto o ritmo quanto o desenho de som são essenciais para revelar o ser-sonoro e captar a atenção do ouvinte.\n\n“A escuta nos obriga a reconhecer tudo o que está ao redor, já que ela não reconhece barreiras”, reflete o pesquisador. E aponta a dominação histórica da visão, no mundo europeu, como responsável por isolar e transformar em objeto tudo que está fora. “Não há pálpebras nos ouvidos. Então, o principal ganho de cultivarmos uma relação mais sonora com o mundo é nos aproximarmos e nos incluirmos nele, abandonarmos a ideia de um mundo externo, fora de nós. Foi essa noção de um mundo externo – que pode ser domado ou conquistado – que guiou o colonialismo e a pior face do capitalismo. Não é à toa que sociedades nas quais a escuta é elemento central são mais sustentáveis e integradas aos seus ambientes.”\n(Adaptado de Luiz Prado, Podcasts revelam como a música cria o mundo e a humanidade. Jornal da USP, 31/08/2020.)',
    subItems: [
      { letter: 'a', prompt: 'Considerando o primeiro parágrafo do texto, cite uma proposta que poderia contribuir para a conservação da memória das narrativas dos povos indígenas e justifique sua resposta.' },
      { letter: 'b', prompt: 'Indique dois ganhos e duas perdas em nossas relações com os mundos sonoros e visuais, mencionados no segundo parágrafo.' },
    ],
    modelAnswer: [
      'Item a: criar um acervo de podcasts em que anciãos e anciãs contem suas histórias na própria língua, gravados por jovens da comunidade. O áudio preserva o que a escrita perde: a voz, o ritmo, as pausas e os sons do ambiente, essenciais numa tradição oral. Também leva essas narrativas a mais gente e envolve os jovens na transmissão.',
      'Item b: ganhos da relação sonora: reconhecer tudo o que está ao redor e sentir-se parte do mundo, o que favorece sociedades mais sustentáveis e integradas ao ambiente. Perdas da relação dominada pela visão: o isolamento, que separa a pessoa do mundo “externo”, e a transformação do que está fora em objeto a ser dominado, base do colonialismo.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q07', topicId: 'por_norma_culta', subject: 'Português',
    topic: '“Força de expressão” e “expressão de força”: preconceito na língua',
    prompt: 'Em julho de 2021, a atriz e youtuber Antônia Fontenelle fez um comentário sobre o DJ Ivis, preso por agredir sua ex-mulher, Pamella Holanda. Ao se posicionar contra as agressões, Fontenelle escreveu: “Esses paraíbas fazem um pouquinho de sucesso e acham que pode tudo”, e disse que procuraria as autoridades do Ceará. (Os posts estão reproduzidos no caderno oficial.)\n\nCriticada por celebridades da Paraíba, como o cantor Chico César e a ex-BBB Juliette, pelo uso da expressão preconceituosa “esses paraíbas”, Fontenelle tentou se explicar afirmando, em outro tweet, se tratar de uma força de expressão: “Paraíba eu me refiro a quem faz paraibada, pode ser ele sulista, pode ser ele nordestino, pode ser ele o que for”. Em seguida, recebeu novas críticas:\n\nJuliette: “Não é força de expressão, é xenofobia. Não existe ‘ser Paraíba’ e ‘fazer paraibada’. Existe ser PARAIBANA/O, o que sou com muito orgulho.” Ela pede ainda que a atriz tire o preconceito do caminho, porque os paraibanos vão passar com sua cultura.\n\nChico César: “PARAIBADA não é força de expressão. ‘PARAÍBA’ é que é expressão de FORÇA”. (A Comvest esclareceu depois que o texto é um poema de Titá Moura, artista paraibano, replicado pelo cantor.)',
    subItems: [
      { letter: 'a', prompt: 'Por que a explicação de Fontenelle continuou sendo preconceituosa? Reescreva a primeira frase do primeiro tweet, desfazendo o preconceito enunciado por ela.' },
      { letter: 'b', prompt: 'Explique o jogo de palavras no tweet de Chico César a partir do tweet de Juliette. Em seguida, explique a característica atribuída ao termo “paraíba” pelo artista.' },
    ],
    modelAnswer: [
      'Item a: porque “paraibada” vem de “Paraíba” e é usada para nomear um ato ruim, no caso uma agressão. Mesmo aplicada a pessoas de qualquer região, a palavra continua ligando o povo paraibano ao erro e ao crime. Reescrita: “Esses agressores fazem um pouquinho de sucesso e acham que podem tudo”.',
      'Item b: Juliette nega que se trate de “força de expressão”, isto é, de um simples modo de dizer. O texto postado por Chico César inverte a ordem das palavras: “expressão de força”. Com a troca, “força” deixa de ser parte de uma desculpa e passa a ser o sentido principal. “Paraíba” ganha valor positivo: é um povo forte, resistente e orgulhoso de sua cultura.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q08', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Ismália em Emicida e o voo de Ícaro',
    prompt: 'A questão parte da música Ismália, do artista Emicida, cantada no documentário AmarElo – é tudo pra ontem. O trecho remete à chacina de Costa Barros, no Rio de Janeiro. (A prova data o crime de 2016; ele ocorreu em novembro de 2015.) O documentário conta com a participação especial de Fernanda Montenegro, que declama o poema Ismália, de Alphonsus de Guimaraens (1870-1921), inserido na música do rapper.\n\nIsmália\n\nQuando Ismália enlouqueceu,\nPôs-se na torre a sonhar...\nViu uma lua no céu,\nViu outra lua no mar.\n\nNo sonho em que se perdeu,\nBanhou-se toda em luar...\nQueria subir ao céu,\nQueria descer ao mar...\n\nE, no desvario seu,\nNa torre pôs-se a cantar...\nEstava perto do céu,\nEstava longe do mar...\n\nE como um anjo pendeu\nAs asas para voar...\nQueria a lua do céu,\nQueria a lua do mar...\n\nAs asas que Deus lhe deu\nRuflaram de par em par...\nSua alma subiu ao céu,\nSeu corpo desceu ao mar...\n\nDo rap (a letra está no caderno oficial; aqui, só os versos de que a questão depende): sobre a chacina, “Cinco vida interrompida” e “Quem disparou usava farda”. Depois do poema, o eu lírico se olha no espelho e Ícaro* o encara, com um aviso: “Cuidado, não voa tão perto do sol / Eles num guenta te ver livre, imagina te ver rei”. No fim: “Quis tocar o céu, mas terminou no chão / Ter pele escura é ser Ismália”.\n\n*No mito grego, Ícaro e Dédalo ficaram presos num labirinto, então construíram asas artificiais com cera e penas para fugirem voando. Dédalo alertou o filho para não voar perto do Sol, pois a cera poderia derreter, nem perto do mar, o que deixaria suas asas pesadas fazendo-o cair. Ícaro não ouviu o conselho do pai e morreu no mar.',
    subItems: [
      { letter: 'a', prompt: 'Quem são as “Ismálias” na música de Emicida? Transcreva dois versos do rap que justifiquem a sua resposta.' },
      { letter: 'b', prompt: 'Considerando a imagem simbólica do voo, aponte duas semelhanças e duas diferenças entre as “Ismálias”, na música de Emicida, e Ícaro, no mito grego.' },
    ],
    modelAnswer: [
      'Item a: são as pessoas negras, sobretudo as da periferia, como os cinco jovens mortos na chacina, cujos sonhos são interrompidos pela violência. Versos: “Ter pele escura é ser Ismália” e “Cinco vida interrompida”. Também serve “Quis tocar o céu, mas terminou no chão”.',
      'Item b: semelhanças: os dois querem voar, imagem de liberdade e de ascensão; os dois têm o voo interrompido e terminam em queda e morte. Diferenças: Ícaro cai pela própria imprudência, por ignorar o conselho do pai, enquanto as Ismálias são derrubadas pelo racismo e pela violência de outros (“Eles num guenta te ver livre”); Ícaro é um só, vítima de um acidente, e as Ismálias são um grupo social, cuja queda se repete até hoje.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q09', topicId: 'ing_01', subject: 'Inglês',
    topic: 'The 14-day rule: embriões humanos em laboratório',
    prompt: 'In May 2021, the International Society for Stem Cell Research released new guidelines that relaxed the 14-day rule, an international consensus that human embryos should be cultured and grown in the lab only until 14 days post-fertilization. The change allows scientists, in countries where it is legal, to seek permission to continue research beyond this point. Roughly between days 14 and 22, the embryo enters gastrulation. Studying later stages would allow scientists to better understand the nearly one-third of pregnancy losses and numerous congenital disabilities thought to be triggered at these points in development.\n(Adaptado de The future of lab-grown embryos, Nature News, 03/09/2021.)\n\nAs respostas devem ser apresentadas em português.',
    figures: [fig('d1-q09', 'Estágios: óvulo e espermatozoide, blastocisto, implantação na parede do útero, disco bilaminar e gastrulação, com a linha primitiva e as camadas ectoderm, mesoderm e endoderm. Legenda, em inglês: até agora foi possível estudar embriões até 14 dias de desenvolvimento, cerca de uma semana depois do momento em que costumam se implantar no útero')],
    subItems: [
      { letter: 'a', prompt: 'Explique o que é a regra dos 14 dias. De acordo com o texto, que mudança essa regra sofreu recentemente e quais são os seus impactos?' },
      { letter: 'b', prompt: 'Considerando as informações do texto e a figura dos estágios iniciais da embriogênese humana, qual é o período aproximado da implantação do embrião e onde ela ocorre? Qual é a importância da gastrulação na embriogênese?' },
    ],
    modelAnswer: [
      'Item a: é um consenso internacional segundo o qual embriões humanos só podem ser cultivados em laboratório até 14 dias após a fertilização. Em maio de 2021, a regra foi flexibilizada: onde a lei permite, cientistas podem pedir autorização para ir além desse prazo. O impacto é estudar fases mais avançadas e entender melhor as causas de quase um terço das perdas gestacionais e de muitas doenças congênitas.',
      'Item b: cerca de 7 dias após a fertilização (a legenda diz que o 14º dia fica uma semana depois da implantação), no útero, mais exatamente no endométrio. Na gastrulação formam-se os três folhetos embrionários, ectoderma, mesoderma e endoderma, dos quais se originam todos os tecidos e órgãos do corpo.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2022_d1_q10', topicId: 'ing_01', subject: 'Inglês',
    topic: 'The Genocide Convention: “never again” depois do Holocausto',
    prompt: 'Leia o texto a seguir e responda, em português, às perguntas.\n\nThe Genocide Convention was the first human rights treaty adopted by the United Nations in December 1948 and marked the international community’s commitment to ‘never again’ after the atrocities committed during the Second World War. According to the document, genocide is a crime that can take place both in time of war as well as in time of peace. According to Article II of the Convention, “genocide means any of the following acts committed with intent to destroy, in whole or in part, a national, ethnical, racial or religious group, as such:\n• Killing members of the group;\n• Causing serious bodily or mental harm to members of the group;\n• Deliberately inflicting on the group conditions of life calculated to bring about its physical destruction;\n• Imposing measures intended to prevent births within the group;\n• Forcibly transferring children of the group to another group.”\n(Adaptado de un.org/en/genocideprevention.)',
    subItems: [
      { letter: 'a', prompt: 'Por que a adoção do documento é significativa para a história? Cite e explique o acontecimento histórico que levou à criação desse documento.' },
      { letter: 'b', prompt: 'Além do assassinato de membros de um grupo específico, cite outro ato que, segundo o Artigo II da convenção, caracteriza o genocídio. Em seguida, cite e contextualize um crime de genocídio – ocorrido após a adoção da Convenção – oficialmente reconhecido pela ONU.' },
    ],
    modelAnswer: [
      'Item a: porque foi o primeiro tratado de direitos humanos da ONU e marcou o compromisso internacional de nunca mais repetir as atrocidades da Segunda Guerra. O acontecimento é o Holocausto: o extermínio planejado, pelo regime nazista, de cerca de seis milhões de judeus, além da perseguição e morte de ciganos, pessoas com deficiência e outros grupos, em nome de uma suposta superioridade ariana.',
      'Item b: outro ato é transferir à força crianças de um grupo para outro (também servem causar danos físicos ou mentais graves, impor condições de vida que levem à destruição ou impedir nascimentos). Exemplo: Ruanda, 1994. Em cerca de cem dias, extremistas hutus mataram centenas de milhares de tutsis, com o apoio do governo e de rádios que pregavam o ódio étnico, tensão agravada desde a colonização belga. Outro caso é Srebrenica, em 1995, na Guerra da Bósnia, com o assassinato de cerca de 8 mil bósnios muçulmanos.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q01', topicId: 'his_primeira_republica_vargas', subject: 'História',
    topic: 'Modernismo brasileiro: autorretrato de Ismael Nery',
    prompt: 'Na virada do século XIX para o XX, o Modernismo se constrói com base em um conjunto de ideias que vinha transformando a cultura e a sensibilidade europeias. Predominava o imaginário de ruptura e de libertação do passado, visto como um fardo a ser abandonado. Essa percepção do modernismo como urgência de uma demanda de tornar-se novo foi particularmente experimentada no Brasil.\nRealizada no Teatro Municipal de São Paulo, nos dias 13, 15 e 17 de fevereiro de 1922, a Semana de Arte Moderna assumiu o papel de acontecimento fundador do moderno Brasileiro. Desde o início do século XX, porém, movimentos culturais relacionados ao advento de uma sensibilidade modernista vinham acontecendo em diversas cidades brasileiras. Ocorre que as dinâmicas e os ritmos culturais desses lugares não necessariamente condiziam com o perfil urbano e industrial-tecnológico de São Paulo. A coexistência do arcaico e do moderno, marcando distintas temporalidades, era uma realidade na vida cultural brasileira. (...) Assim, criar o “novo” significava construir vínculos de pertencimento com o repertório das tradições populares. O novo jamais é inteiramente novo.\n(Adaptado de M. Velloso, História e Modernismo. Belo Horizonte: Autêntica, 2010, pp. 20, 21, 28.)\n\nImagem: Ismael Nery (Belém, 1909 – Rio de Janeiro, 1934), Autorretrato, óleo sobre tela, 129 × 84 cm, 1927, coleção particular.',
    figures: [fig('bio-q01', 'Homem sentado numa cadeira de palhinha, de blusa clara de gola alta, entre dois perfis. À esquerda: morro como o Pão de Açúcar, mar, palmeira, casas de telhado colonial e uma mulher dançando. À direita: Torre Eiffel, prédios altos e formas geométricas menos definidas')],
    subItems: [
      { letter: 'a', prompt: 'As interpretações sobre o modernismo enquanto movimento cultural e artístico não raro se concentram em pares de conceitos polarizados como tradicional/moderno ou local/internacional. Identifique, para cada conceito (tradicional, local, moderno, internacional), um elemento presente na imagem. Não repita elementos.' },
      { letter: 'b', prompt: 'A obra de Ismael Nery é representativa do modernismo no Brasil. Com base na leitura do texto e na análise da imagem, identifique e analise a distinção entre o modernismo na Europa e no Brasil.' },
    ],
    modelAnswer: [
      'Item a: tradicional: as casas de tipo colonial. Local: a paisagem carioca, com o Pão de Açúcar e a palmeira. Moderno: a composição geometrizada, com imagens sobrepostas (rostos e cidade). Internacional: a Torre Eiffel.',
      'Item b: na Europa, predominou a ruptura: o passado era um fardo a abandonar, em sociedades já urbanas e industriais. No Brasil, o novo se fez em diálogo com as tradições populares e com o passado colonial, porque arcaico e moderno conviviam no país. O quadro mostra isso: o artista está entre os dois mundos, Paris de um lado e o litoral com casas coloniais de outro, e não abandona nenhum deles.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q02', topicId: 'his_brasil_imperio', subject: 'História',
    topic: 'Exposição Antropológica de 1882: quem é o violento?',
    prompt: 'Transcrição da primeira legenda: “Mas também, quando a gente se lembra que eles assentam um pobre cristão naquele prato que travam no beiço e o engolem como se fosse feijoada!… Que horror!”\nTranscrição da segunda legenda: “Mas quem diria! Esses antropófagos é que ficaram com medo de serem devorados pela curiosidade pública. Só a muito custo o diretor do museu impediu que eles fugissem.”\n(Angelo Agostini, Charge sobre a Exposição Antropológica, Revista Ilustrada, n. 310, 1882, p. 4-5.)\n\n“A Exposição Antropológica Brasileira, ocorrida em 1882, insere-se no quadro das grandes Exposições Internacionais, bem como das exposições etnográficas desenvolvidas ao longo do século XIX. Marcadas pela prática colecionista e pela ambição de conhecer, colonizar e categorizar o mundo, as exposições etnográficas expunham objetos e muitas vezes pessoas de culturas exóticas e distantes. Na ocasião, sete índios botocudos, acompanhados de intérprete, foram enviados para o Rio de Janeiro com a finalidade de serem expostos ao público e também estudados pelos pesquisadores do Museu Nacional.\nOs Botocudos pareciam estar ali para performar o mito do primeiro contato ao serem apresentados como selvagens, bárbaros, violentos e grotescos. Apesar de terem vivido no aldeamento do Mutum, portanto sob o jugo e tutela do Estado, foram lidos pelos habitantes da corte como se estivessem tendo seu primeiro contato com os brancos naquele momento, já que, segundo os jornais, estavam com medo e queriam fugir. Nessa exposição os Botocudos representavam por definição “o outro”, a imagem que espelha exatamente o contrário do Brasil civilizado.”\n(Adaptado de Marina Cavalcanti Vieira, Horizontes antropológicos, n. 53, 2019, p. 317-357.)',
    figures: [fig('bio-q02', 'Charge em duas cenas. À esquerda, um indígena de perfil, com disco no lábio, leva à boca uma pessoa minúscula. À direita, um homem branco de casaco puxa pelo disco do lábio um indígena assustado, que tenta escapar, enquanto o público ri ao fundo')],
    subItems: [
      { letter: 'a', prompt: 'Considerando o contexto das exposições da época, explique qual o objetivo de apresentar os indígenas em um zoológico humano durante a Exposição Antropológica, de 1882. Analise criticamente a proposta da Exposição.' },
      { letter: 'b', prompt: 'Há uma contradição entre os estereótipos sobre os Botocudos representados na charge e sua situação concreta no contexto de 1882. Relacionando a imagem com o excerto, identifique os atores das ações violentas na charge e explique essa contradição.' },
    ],
    modelAnswer: [
      'Item a: o objetivo era exibi-los como exóticos e atrasados, para saciar a curiosidade do público e servir de objeto de estudo. Seguia-se o modelo europeu, ligado ao colonialismo e ao racismo científico: ao mostrar “o outro” como selvagem, a elite do Império se afirmava branca, civilizada e moderna. A proposta é desumana e etnocêntrica: trata pessoas como peças de coleção e chama de ciência o preconceito que quer confirmar.',
      'Item b: na primeira cena, o violento é o indígena, que devora um cristão; na segunda, são o diretor do museu, que o puxa pelo lábio, e o público, que o “devora” com a curiosidade. A contradição: os Botocudos aparecem como antropófagos ferozes ou selvagens assustados num primeiro contato, mas viviam no aldeamento do Mutum, tutelados pelo Estado e em convívio com os brancos. Os que se diziam civilizados é que cometiam a violência.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q03', topicId: 'bio_estrutura_fisio_celular', subject: 'Biologia',
    topic: 'Difusão do ATP: constante no gráfico e transporte pela membrana',
    prompt: 'As células contêm várias estruturas que sintetizam moléculas utilizadas em locais distantes de onde elas foram formadas. Por exemplo, a molécula de adenosina trifosfato (ATP) é sintetizada num local específico da célula e usada em diferentes locais. O mecanismo de transporte molecular mais básico no mundo celular é a difusão, que resulta das colisões da molécula sintetizada com as moléculas que compõem o meio. No movimento de difusão, o deslocamento médio, L, da molécula sintetizada está relacionado com o tempo, t, da seguinte forma:\n\nL² = 6Dt,\n\nonde D é a constante de difusão da molécula sintetizada num determinado meio.',
    figures: [fig('bio-q03', 'Deslocamento quadrático médio, em μm², contra o tempo, em s. Os pontos seguem uma reta que passa por (0,1; 0,04) e (1,0; 0,40)')],
    subItems: [
      { letter: 'a', prompt: 'A relação entre o tempo e o deslocamento quadrático médio, L², é apresentada, para uma molécula de ATP, no gráfico acima. Estime a constante de difusão da molécula.' },
      { letter: 'b', prompt: 'A membrana plasmática, composta por uma bicamada de fosfolipídios, representa uma barreira à difusão, em especial quando tratamos moléculas para as quais a membrana apresenta baixa permeabilidade. Como você explica a difusão dessas moléculas para o interior das células? O que é necessário para o movimento de moléculas contra um gradiente de concentração?' },
    ],
    modelAnswer: [
      'Item a: o eixo vertical já é L², e a inclinação da reta é 6D. Pela reta: 6D = 0,40 μm²/1,0 s, logo D = 0,40/6 ≈ 0,067 μm²/s.',
      'Item b: por difusão facilitada: proteínas da membrana (canais ou carreadoras) deixam essas moléculas passar do meio mais concentrado para o menos concentrado, sem gasto de energia. Contra o gradiente, é preciso transporte ativo: uma proteína transportadora que use energia do metabolismo, em geral do ATP.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q04', topicId: 'fis_calorimetria', subject: 'Física',
    topic: 'Água e temperatura das folhas: calor específico e latente',
    prompt: 'A água é essencial para a vida, não apenas por compor a maior parte do corpo das plantas, mas também pelas suas propriedades. Devido às pontes de hidrogênio formadas entre as moléculas, a água tem um alto calor específico e também um alto calor latente de vaporização. Essas propriedades são essenciais para a regulação térmica das plantas em um ambiente em constante mudança, onde temperatura e disponibilidade de água variam sazonalmente.',
    subItems: [
      { letter: 'a', prompt: 'Tecidos hidratados possuem menor variação da sua temperatura se comparados a tecidos desidratados. Considerando o enunciado, defina a propriedade da água que explica esse fenômeno.' },
      { letter: 'b', prompt: 'Em uma situação de baixa disponibilidade de água no solo, a temperatura das folhas aumenta. Com base no enunciado, explique esse fenômeno.' },
    ],
    modelAnswer: [
      'Item a: é o calor específico: a quantidade de calor necessária para variar em um grau a temperatura de uma unidade de massa da substância (c = Q/(m·ΔT)). O da água é alto; por isso, um tecido hidratado precisa receber ou perder muito calor para que sua temperatura mude.',
      'Item b: na transpiração, a água evapora pelos estômatos e retira da folha muito calor, porque seu calor latente de vaporização é alto. Com pouca água no solo, os estômatos se fecham e a transpiração diminui. Menos calor é retirado, e a folha, que continua a receber radiação do Sol, esquenta.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q05', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Embalagem de shampoo: área, volume e custo',
    prompt: 'Um fabricante de produtos de beleza está modificando as dimensões da embalagem de seu principal produto, o shampoo antipiolhos chamado 100πolho. Atualmente, as embalagens têm o formato de um paralelepípedo com 18 cm de altura e com base retangular de dimensões 2 cm × 3 cm.\n\nSão utilizados dois tipos de materiais para construir a embalagem. O material utilizado tanto para a base quanto para a lateral é mais simples e custa R$ 10,00 o metro quadrado. O material utilizado para a tampa custa R$ 40,00 o metro quadrado, por ser mais resistente.',
    subItems: [
      { letter: 'a', prompt: 'Qual o custo atual do material para construir 100 embalagens?' },
      { letter: 'b', prompt: 'Por questões logísticas, as novas embalagens devem ter o formato de um paralelepípedo com base quadrada e com altura de 12 cm, e precisam ter a mesma capacidade volumétrica que as embalagens atuais. Quais as dimensões da nova embalagem e o custo de produção de 100 delas, considerando os mesmos materiais para produção?' },
    ],
    modelAnswer: [
      'Item a: lateral: 2·(2×18) + 2·(3×18) = 180 cm²; base: 6 cm²; tampa: 6 cm². Em 100 embalagens: 186 cm² × 100 = 1,86 m² a R$ 10,00, ou R$ 18,60; tampas: 0,06 m² a R$ 40,00, ou R$ 2,40. Total: R$ 21,00.',
      'Item b: volume: 2 × 3 × 18 = 108 cm³. Com base de lado x: 12x² = 108, logo x = 3. Dimensões: 3 cm × 3 cm × 12 cm. Lateral e base: 4·(3×12) + 9 = 153 cm²; tampa: 9 cm². Em 100: 1,53 × 10 + 0,09 × 40 = 15,30 + 3,60 = R$ 18,90.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q06', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Corrida na pista circular: período e lei dos cossenos',
    prompt: 'Márcia está fazendo um teste de condicionamento físico e corre numa pista circular de 200 m de comprimento, com velocidade angular constante, e no sentido anti-horário. A distância, em metros, entre Márcia e um equipamento eletrônico localizado na parte externa da pista foi registrada nos primeiros 60 segundos e está representada na Figura 1 (à esquerda). A Figura 2 (à direita) representa a situação considerada no item b.',
    figures: [fig('bio-q06', 'Figura 1: a distância começa em 20 m, sobe até cerca de 74 m, cai ao mínimo de 10 m por volta de 22 s e repete o ciclo a cada 24 s. Figura 2: pista circular de centro C, com o equipamento fora dela; α é o ângulo entre a reta de C ao equipamento e a reta de C a Márcia')],
    subItems: [
      { letter: 'a', prompt: 'Determine quanto tempo Márcia demora para completar uma volta e quantos metros ela percorreu nos primeiros 60 segundos.' },
      { letter: 'b', prompt: 'A Figura 2 representa um determinado instante em que a distância entre Márcia e o centro da pista (ponto C) é igual à distância entre ela e o equipamento eletrônico. Calcule o cosseno do ângulo α indicado na Figura 2.' },
    ],
    modelAnswer: [
      'Item a: o gráfico se repete a cada 24 s: é o tempo de uma volta. Em 60 s são 60/24 = 2,5 voltas: 2,5 × 200 = 500 m.',
      'Item b: raio: r = 200/(2π) = 100/π. A menor distância do gráfico, 10 m, separa a pista do equipamento; logo, C dista r + 10 dele. O triângulo tem lados r, r e r + 10. Lei dos cossenos: r² = r² + (r + 10)² − 2r(r + 10)·cos α, então cos α = (r + 10)/(2r) = (100/π + 10)/(200/π) = (10 + π)/20 ≈ 0,66.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q07', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Urna e sequência: fatoração e probabilidade do 360',
    prompt: 'Heloísa está brincando com uma urna que contém dez bolinhas, sendo três azuis, três verdes e quatro rosas. Ela resolve construir uma sequência numérica x₀, x₁, x₂, … de acordo com as cores das bolinhas que sorteia da urna. O primeiro termo da sequência é x₀ = 1.\n\nA cada sorteio, um novo termo da sequência é determinado multiplicando-se o termo anterior:\n• por 2, se a bolinha sorteada for azul;\n• por 3, se a bolinha sorteada for verde;\n• por 5, se a bolinha sorteada for rosa.\n\nA bolinha sorteada é devolvida para a urna antes do próximo sorteio. Por exemplo, se nos três primeiros sorteios Heloísa retira, respectivamente, uma bolinha rosa, uma verde e uma azul, então a sequência obtida é x₀ = 1, x₁ = 5·x₀ = 5, x₂ = 3·x₁ = 15, x₃ = 2·x₂ = 30.',
    subItems: [
      { letter: 'a', prompt: 'É possível que Heloísa obtenha uma sequência contendo o termo 189? Justifique.' },
      { letter: 'b', prompt: 'Qual a probabilidade de Heloísa obter o número 360 como termo de uma sequência?' },
    ],
    modelAnswer: [
      'Item a: não. Todo termo é um produto de fatores 2, 3 e 5. Como 189 = 3³ × 7, seria preciso um fator 7, que nenhuma cor fornece.',
      'Item b: 360 = 2³ × 3² × 5: é preciso sortear, nos 6 primeiros sorteios, 3 azuis, 2 verdes e 1 rosa, em qualquer ordem. Ordens possíveis: 6!/(3!·2!·1!) = 60. Probabilidade: 60 × (3/10)³ × (3/10)² × (4/10) = 0,05832, ou cerca de 5,8%.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q08', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Função logística: inversa e leitura de parâmetros',
    prompt: 'Por volta de 1845, o matemático belga Pierre Verhulst começou a estudar um tipo de função que hoje é conhecida como função logística. Originalmente utilizada para modelar problemas envolvendo crescimento populacional, atualmente tem muitas outras aplicações em ecologia, biomatemática, sociologia e ciências políticas.\n\nUma função logística pode ser definida por\n\nf(x) = L / [1 + 2^(−k(x − x₀))], x ∈ ℝ,\n\nem que k > 0, L > 0 e x₀ ∈ ℝ.',
    figures: [fig('bio-q08', 'Gráfico da função logística: parte de quase 0 em x = −5, passa por (0, 2), (2, 5) e (4, 8) e se aproxima de 10 em x = 8')],
    subItems: [
      { letter: 'a', prompt: 'Seja f⁻¹ a função inversa de f. Determine a expressão e o domínio de f⁻¹.' },
      { letter: 'b', prompt: 'O gráfico é de uma função logística com L = 10. Determine os valores de x₀ e k.' },
    ],
    modelAnswer: [
      'Item a: de y = L/[1 + 2^(−k(x − x₀))] vem 2^(−k(x − x₀)) = (L − y)/y. O logaritmo só existe se (L − y)/y > 0; como y > 0, é preciso y < L. Aplicando log₂: −k(x − x₀) = log₂[(L − y)/y]. Logo f⁻¹(y) = x₀ − (1/k)·log₂[(L − y)/y], com domínio 0 < y < L.',
      'Item b: em x = x₀, f = 10/(1 + 2⁰) = 5. No gráfico, f(2) = 5, então x₀ = 2. Como f(0) = 2: 10/(1 + 2^(2k)) = 2, logo 2^(2k) = 4 e k = 1.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q09', topicId: 'mat_complexos_polinomios', subject: 'Matemática',
    topic: 'Polinômio com raiz −1: única raiz real e raízes inteiras',
    prompt: 'Seja a um número real e considere o polinômio f(x) = x³ + (a + 1)x² + (a + 2)x + 2, que tem x = −1 como uma de suas raízes.',
    subItems: [
      { letter: 'a', prompt: 'Determine todos os valores de a tais que x = −1 é a única raiz real.' },
      { letter: 'b', prompt: 'Determine todos os valores de a tais que as soluções de f(x) = 0 sejam números inteiros.' },
    ],
    modelAnswer: [
      'Item a: dividindo por x + 1: f(x) = (x + 1)(x² + ax + 2). O fator do 2º grau não pode ter raiz real: Δ = a² − 8 < 0, logo −2√2 < a < 2√2. (Com Δ = 0, a raiz seria √2 ou −√2, diferente de −1; esses valores não servem.)',
      'Item b: as raízes de x² + ax + 2 têm produto 2 e soma −a. Inteiros com produto 2: 1 e 2, ou −1 e −2. No primeiro caso, −a = 3 e a = −3; no segundo, −a = −3 e a = 3. Portanto, a = −3 ou a = 3.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q10', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Região poligonal no plano: área e valor máximo',
    prompt: 'Seja K a região poligonal, no plano cartesiano, dos pontos (x, y) que satisfazem as inequações\n\nx ≥ 0, y ≥ 0, x + y ≤ 3, 3x + y ≤ 5.\n\nA área hachurada da figura representa a região K no plano cartesiano.',
    figures: [fig('bio-q10', 'Região K hachurada, com vértices na origem, em (0, 3), em (1, 2) e em V, no eixo x, entre 1 e 2')],
    subItems: [
      { letter: 'a', prompt: 'Determine as coordenadas do vértice V, indicado na Figura 1, e a área da região K.' },
      { letter: 'b', prompt: 'Determine o maior valor de 2x + y para (x, y) ∈ K.' },
    ],
    modelAnswer: [
      'Item a: V está na reta 3x + y = 5 com y = 0: x = 5/3, logo V = (5/3, 0). Área: retângulo de 1 por 2, 2; triângulo de cima, (1 × 1)/2 = 1/2; triângulo da direita, base 5/3 − 1 = 2/3 e altura 2, área 2/3. Total: 2 + 1/2 + 2/3 = 19/6.',
      'Item b: somando as duas inequações: 4x + 2y ≤ 8, então 2x + y ≤ 4. O valor 4 é atingido no ponto (1, 2), que pertence a K. O maior valor é 4.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q11', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Fogo nos biomas: Cerrado, Mata Atlântica e aves',
    prompt: 'O levantamento realizado pelo Projeto MapBiomas apresenta o impacto do fogo sobre o território nacional. Aproximadamente 167 milhões de hectares de área foram queimados ao menos uma vez no Brasil entre 1985 e 2020, sendo que 65% da área total queimada era ocupada por vegetação nativa.\n(Adaptado de mapbiomas.org.)',
    figures: [fig('bio-q11', 'Mapa do Brasil com os biomas numerados e área queimada acumulada de 1985 a 2020, em milhões de hectares: 1, no Centro do país, 73,3; 2, no Norte, 69; 3, no interior do Nordeste, 8,8; 4, no oeste do Centro-Oeste, 8,6; 5, ao longo da costa leste, 7,1; 6, no extremo Sul, 0,2')],
    subItems: [
      { letter: 'a', prompt: 'O bioma com maior área queimada acumulada possui uma grande variedade de ambientes e de paisagens (fitofisionomias); cite dois tipos de formação vegetal desse bioma. Explique uma motivação para a ação antrópica associada às queimadas nesse bioma.' },
      { letter: 'b', prompt: '“A golpes de machado, derrubam a árvore, à qual, depois de estar no chão, lhe tiram todo o branco; porque no âmago dele está o Brasil”. O trecho retrata o processo de exploração de uma árvore endêmica da floresta, bioma devastado à exaustão desde o início da colonização portuguesa, e que hoje possui a menor cobertura original de vegetação entre todos os biomas brasileiros. Esse bioma abriga o maior número de espécies endêmicas de aves do Brasil, porém muitas estão ameaçadas de extinção. Qual é o bioma retratado no texto? Explique a importância ecológica das aves para a recuperação de áreas degradadas. (Fonte: A. F. Brandão, Diálogos das grandezas do Brasil, 1618.)' },
    ],
    modelAnswer: [
      'Item a: o bioma é o Cerrado (1). Formações: cerradão (florestal) e campo limpo (campestre); também valem campo sujo, campo rupestre, cerrado típico, vereda e mata de galeria. Motivação: eliminar a vegetação nativa de modo rápido e barato para abrir pastagens e lavouras, como a de soja, ou para renovar o pasto.',
      'Item b: Mata Atlântica. As aves que comem frutos voam longas distâncias e eliminam as sementes nas fezes ou as regurgitam: levam espécies nativas da mata conservada até a área degradada. As novas plantas dão sombra e alimento, atraem outros animais e aceleram a volta da vegetação.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q12', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Material particulado, câncer de pulmão e tipos de respiração',
    prompt: 'A queima de biomassa causa intensa produção de poluentes atmosféricos, entre os quais podemos incluir o material particulado. Quanto menor for a partícula, mais ela conseguirá penetrar profundamente no sistema respiratório, chegando aos alvéolos pulmonares. Pesquisadores observaram que a exposição ao material particulado com diâmetro menor que 10 µm (PM10) está associada com danos no DNA das células pulmonares.\n(Fonte: N. de Oliveira Alves e outros, Scientific Reports, v. 7, 2017.)',
    subItems: [
      { letter: 'a', prompt: 'Cite duas estruturas do sistema respiratório que compõem o percurso do ar entre a cavidade nasal e os alvéolos pulmonares em humanos. Considerando o ciclo celular, explique como a exposição ao PM10 pode promover o desenvolvimento de câncer de pulmão.' },
      { letter: 'b', prompt: 'O termo “respiração” pode ser empregado para o processo de trocas gasosas com o meio externo através de superfícies respiratórias. Neste sentido, indique o tipo de respiração de cada animal: minhoca, caranguejo, beija-flor e baleia azul.' },
    ],
    modelAnswer: [
      'Item a: traqueia e brônquios (também faringe, laringe e bronquíolos). O PM10 danifica o DNA; se o dano não for reparado, viram mutações. Quando elas atingem genes que controlam o ciclo celular, a célula passa pelos pontos de checagem sem parar, divide-se demais e escapa da apoptose. O acúmulo dessas células forma o tumor.',
      'Item b: minhoca: cutânea. Caranguejo: branquial. Beija-flor: pulmonar. Baleia azul: pulmonar.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q13', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'Vacina, imunidade celular e variantes do coronavírus',
    prompt: 'É #FAKENEWS que resultado negativo em teste de anticorpos indique que a vacina Coronavac não funciona. Circula, nos grupos de Whatsapp, um vídeo – de autor não identificado – cujo conteúdo explora conceitos e métodos inexatos de desenvolvimento de vacina, indica remédio sem eficácia comprovada para covid-19 e traz informações incorretas sobre a vacina produzida pelo Butantan.\n(Fonte: folha.uol.com.br, junho de 2021.)',
    subItems: [
      { letter: 'a', prompt: 'Qual é a célula responsável pela produção de anticorpos no organismo? Considerando que a resposta imune desenvolvida pela vacinação não depende apenas de anticorpos, explique o mecanismo de resposta imune desconhecido pelo autor do vídeo, incluindo um tipo celular envolvido.' },
      { letter: 'b', prompt: 'A emergência das variantes do SARS-CoV-2 suscitou preocupação quanto à eficácia das vacinas contra as cepas que estão se tornando predominantes na pandemia. Como um exemplo de evolução convergente, a mutação compartilhada N501Y no gene S está presente nas variantes P.1 (Japão), B.1.351 (África do Sul) e B.1.1.7 (Reino Unido). Defina evolução convergente. Do ponto de vista evolutivo, explique por que as variantes estão se tornando predominantes na pandemia.' },
    ],
    modelAnswer: [
      'Item a: o plasmócito, que é o linfócito B diferenciado. O mecanismo ignorado é a imunidade celular: linfócitos T citotóxicos (CD8) reconhecem e destroem as células infectadas pelo vírus, e linfócitos T auxiliares (CD4) coordenam a resposta e ativam macrófagos. A vacina também forma células T de memória; por isso, a pessoa pode estar protegida mesmo com poucos anticorpos no teste.',
      'Item b: evolução convergente é o surgimento independente de características semelhantes em linhagens diferentes, por pressões seletivas parecidas. As mutações ocorrem ao acaso; as que aumentam a capacidade de infectar, de se transmitir ou de se multiplicar dão vantagem. Por seleção natural, as variantes que as têm deixam mais descendentes e substituem as anteriores.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q14', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'McClintock e o crossing-over: paquíteno e distância entre genes',
    prompt: 'Embora a teoria cromossômica mendeliana da hereditariedade estivesse bem fundamentada na década de 1920, buscavam-se evidências celulares de que os cromossomos trocavam partes (crossing-over). Essas evidências justificariam porque algumas observações diferiam do esperado pela segregação independente de cromossomos.\n\nTabela (frequência e fenótipo):\n• 40%: F G H\n• 40%: f g h\n• 2,5%: F g h\n• 2,5%: f G H\n• 7,5%: F G h\n• 7,5%: f g H',
    subItems: [
      { letter: 'a', prompt: 'Diversos estudos sobre a genética de milho, conduzidos por Lowell Fitz Randolph, buscaram identificar evidências celulares do crossing-over em metáfase I. Entretanto, quando Bárbara McClintock investigou o crossing-over em paquíteno (uma das subfases da prófase I), a pesquisadora obteve sucesso junto ao microscópio. Explique uma razão do sucesso nos experimentos de Bárbara McClintock. Cite uma importância do crossing-over.' },
      { letter: 'b', prompt: 'A tabela representa a proporção fenotípica de indivíduos (geração F1), após o cruzamento, em um experimento realizado em milho. Sendo os genes responsáveis pelos fenótipos F, G e H ligados nesta sequência, o que é possível inferir sobre a distância entre os genes? Justifique. Considere que f, g e h representam estados fenotípicos alternativos para os caracteres controlados pelos genes responsáveis por F, G e H, respectivamente. A partir das informações fornecidas e de seus conhecimentos sobre genética e biologia celular, explique por que as frequências observadas diferem do que seria esperado, considerando-se a Segunda Lei de Mendel.' },
    ],
    modelAnswer: [
      'Item a: no paquíteno, os homólogos estão emparelhados e menos condensados que na metáfase I. Mais longos, deixam ver ao microscópio as marcas de cada cromossomo e, assim, a troca de pedaços entre eles. Importância: o crossing-over recombina os genes e forma gametas diferentes dos parentais, o que aumenta a variabilidade genética.',
      'Item b: entre F e G, recombinam F g h e f G H: 2,5% + 2,5% = 5%, ou 5 unidades de recombinação. Entre G e H, recombinam F G h e f g H: 7,5% + 7,5% = 15 unidades. F e G estão, portanto, três vezes mais próximos que G e H. Pela Segunda Lei, os genes se separariam de forma independente e todas as combinações teriam a mesma frequência. Isso não ocorre porque os três estão ligados no mesmo cromossomo: as combinações parentais predominam (80%), e as outras só surgem quando há crossing-over entre eles.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q15', topicId: 'bio_fisio_vegetal', subject: 'Biologia',
    topic: 'CO₂, fotossíntese e estômatos: eficiência do uso da água',
    prompt: 'Como parte do complexo ecossistema terrestre, as espécies vegetais devem responder ao aumento da concentração de dióxido de carbono (CO₂) atmosférico. Todavia, respostas diferenciais ao aumento da concentração de CO₂ são esperadas em função do metabolismo fotossintético. Nas figuras, as variações relativas da fotossíntese (painel A) e da abertura dos estômatos (painel B) em função do aumento da concentração de CO₂ atmosférico (parte por milhão, ppm) são apresentadas para duas espécies. Observe que a fotossíntese máxima da espécie 2 é a metade do valor máximo da espécie 1 e que a abertura estomática máxima é igual nas duas espécies.',
    figures: [fig('bio-q15', 'Painel A, fotossíntese relativa. Espécie 1: 50% a 100 ppm e 100% a partir de 400 ppm. Espécie 2: 10% a 100 ppm e 50% em 700 e 800 ppm. Painel B, abertura estomática relativa: as duas partem de 100%; a 800 ppm, a espécie 1 tem 40% e a espécie 2, 10%')],
    subItems: [
      { letter: 'a', prompt: 'Considerando que a fotossíntese pode ser expressa como uma reação enzimática de carboxilação, qual espécie possui a enzima fotossintética com maior afinidade pelo substrato CO₂? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Qual é a principal função dos estômatos? A eficiência do uso da água pelas plantas – calculada pela relação entre a fotossíntese e a abertura estomática – é um critério para selecionar plantas tolerantes à falta de água. Em uma atmosfera com 800 ppm de CO₂, qual espécie teria maior eficiência do uso da água? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: a espécie 1. Com pouco CO₂, quando o substrato limita a reação, ela faz muito mais fotossíntese: a 100 ppm, 50% contra 10% da espécie 2. Ela também chega à metade do seu máximo já em 100 ppm, enquanto a espécie 2 (metade de 50%, ou 25%) só chega entre 200 e 300 ppm. Precisar de menos substrato indica maior afinidade.',
      'Item b: os estômatos regulam as trocas gasosas: entrada de CO₂ para a fotossíntese e saída de vapor d’água na transpiração. A 800 ppm, a espécie 2 é mais eficiente: 50/10 = 5, contra 100/40 = 2,5 da espécie 1. Ela fixa menos carbono, mas com os estômatos bem mais fechados, e perde menos água por carbono fixado.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q16', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Wolbachia contra a dengue; malária na Amazônia',
    prompt: 'Na cidade de Yogyakarta (Indonésia), foi aplicado um método que usa bactérias Wolbachia em mosquitos. Com isso, reduziram em 77% os casos de dengue. Estudos preliminares com o mesmo método, realizados pela Fundação Oswaldo Cruz (Fiocruz), demonstraram resultados promissores com “redução de até 77% dos casos de dengue [...] nas áreas que receberam os Aedes aegypti com Wolbachia, quando comparado com áreas que não receberam”. Os resultados sugerem que a bactéria Wolbachia compete por recursos e dificulta a replicação do vírus da dengue, sendo, então, menos provável que o mosquito cause a infecção quando pica alguém.\n(Fonte: g1.globo.com, 11/06/2021.)',
    subItems: [
      { letter: 'a', prompt: 'Considerando as informações apresentadas no enunciado, qual é o nome do método de controle de vetores utilizado em Yogyakarta para redução dos casos de dengue? Cite duas vantagens desse método.' },
      { letter: 'b', prompt: 'A malária é transmitida pela picada do mosquito do gênero Anopheles e sabe-se que 99% dos casos são registrados na região amazônica. Explique um fator ambiental que favoreça a manutenção do ciclo de transmissão nessa região. Assim como muitos outros insetos, os mosquitos dos gêneros Anopheles e Aedes possuem uma característica morfológica que lhes permitiu a colonização e a ampla distribuição geográfica. Qual é essa característica morfológica? Justifique a sua resposta.' },
    ],
    modelAnswer: [
      'Item a: controle biológico. Vantagens: dispensa ou reduz inseticidas, o que evita contaminar água, solo e outros seres vivos; e não prejudica a saúde das pessoas. Também não seleciona mosquitos resistentes a inseticidas e tende a se manter, porque a fêmea passa a Wolbachia aos descendentes.',
      'Item b: as chuvas intensas o ano todo, que formam muitas coleções de água limpa e parada, onde o Anopheles põe os ovos e as larvas se desenvolvem; o calor constante também acelera o ciclo. A característica é a presença de asas: voando, o inseto se dispersa, encontra alimento, parceiros e locais de postura e coloniza novos ambientes.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q17', topicId: 'qui_eletroquimica', subject: 'Química',
    topic: 'Hidrogênio verde, azul, cinza e marrom na matriz brasileira',
    prompt: 'O combustível do futuro, o H₂, está sendo anunciado em uma representação que guarda semelhança com o espectro de cores de um arco-íris. O hidrogênio verde é produzido por eletrólise da água, eletrólise esta alimentada só por fontes renováveis de energia como a eólica, a solar e a hidráulica. Todas as outras cores envolvem fontes não renováveis de energia, as quais se utilizam, ou não, da eletrólise. O marrom é produto da gaseificação de carvão mineral, e o cinza é obtido a partir da reforma do gás natural. Para os H₂ marrom e cinza, os gases emitidos na sua produção, inclusive o CO₂, vão para a atmosfera. O azul é uma variante do marrom ou do cinza quando se captura e se armazena o dióxido de carbono. O hidrogênio, contudo, pode ser classificado em outras cores.',
    figures: [fig('bio-q17', 'Matrizes brasileiras em 2020 (Empresa de Pesquisa Energética). Energética: petróleo e derivados 33,1%; derivados da cana 19,1%; hidráulica 12,6%; gás natural 11,8%; lenha e carvão vegetal 8,9%; outras renováveis 7,7%; carvão mineral 4,9%; nuclear 1,3%; outras não renováveis 0,6%. Elétrica: hidráulica 65,2%; biomassa 9,1%; eólica 8,8%; gás natural 8,3%; carvão e derivados 3,1%; nuclear 2,2%; solar 1,7%; derivados de petróleo 1,6%')],
    subItems: [
      { letter: 'a', prompt: 'De acordo com as informações do texto, indique três critérios gerais, utilizados para classificar o H₂ nas diversas cores.' },
      { letter: 'b', prompt: 'Considerando as condições ambientais, climáticas e econômicas em 2021, bem como a composição das matrizes energética e elétrica brasileiras (ano-base: 2020), comente, separadamente, os desafios para a implementação do H₂ verde e azul como fonte de combustível alternativo.' },
    ],
    modelAnswer: [
      'Item a: 1) a matéria-prima de que se obtém o H₂: água, carvão mineral ou gás natural. 2) o tipo de fonte de energia usada na produção: renovável ou não renovável. 3) o destino do CO₂: não produzido, emitido para a atmosfera ou capturado e armazenado.',
      'Item b: verde: a eletrólise gasta muita eletricidade renovável. A matriz elétrica brasileira é favorável, mas depende da fonte hidráulica (65,2%), e em 2021 houve crise hídrica, com reservatórios baixos e energia cara; eólica (8,8%) e solar (1,7%) ainda precisariam crescer muito. Azul: exige captar e armazenar o CO₂, tecnologia cara e pouco difundida; além disso, depende de gás natural (11,8% da matriz energética) e de carvão (4,9%), combustíveis fósseis que ficaram caros em 2021 e não se renovam.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q18', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Acidose ruminal: saliva como tampão e o sal que corrige o pH',
    prompt: 'O pH do rúmen de bovinos varia entre 5,7 e 7,3, valores diretamente dependentes da alimentação. Em vacas leiteiras de alta produção, a acidose (pH ruminal < 6,0) é um problema comum, o que pode levar à acidose láctica, a abscessos hepáticos, à redução na digestão de fibras e à redução da gordura no leite. Isso ocorre quando a vaca ingere alimentos com muitos grãos, alimentos estes que contêm amido ou açúcar rapidamente digerível. Um alto valor de pH (> 7) será observado em dietas com forrageiras de baixa qualidade, suplementadas com ureia. A maior parte do tampão no rúmen vem na forma de saliva, que é gerada quando a vaca mastiga o alimento. A figura mostra esquematicamente o que ocorre com a produção de saliva, a depender do tipo de alimentação.\n\nComposição média da saliva bovina (mmol/L): sódio, 160; potássio, 6,2; cloreto, 7,1; hidrogenocarbonato, 126; fosfato, 26; matéria seca, 1,0.',
    figures: [fig('bio-q18', 'Cabeça de vaca com as glândulas salivares. Com forragens, seta cheia, são produzidos 150 L de saliva; com grãos, seta tracejada, 40 L')],
    subItems: [
      { letter: 'a', prompt: 'Considerando essas informações, aponte e discuta, do ponto de vista químico, duas razões pelas quais uma alimentação rica em grãos pode conduzir a uma acidose ruminal.' },
      { letter: 'b', prompt: 'Numa situação de acidose ruminal, apenas um dos seguintes suplementos alimentares poderia ser fornecido às vacas para solucionar o problema: NH₄Cl, NaCl ou Na₂CO₃·NaHCO₃·2H₂O. Explique, do ponto de vista químico, por que dois deles não poderiam ser usados e um deles seria o único indicado.' },
    ],
    modelAnswer: [
      'Item a: 1) o amido e os açúcares dos grãos fermentam depressa e produzem ácidos, como o láctico; aumenta a concentração de H⁺ e o pH cai. 2) com grãos, a vaca produz menos saliva: 40 L em vez de 150 L. Vai para o rúmen menos tampão: de HCO₃⁻, 40 × 0,126 ≈ 5 mol, contra 150 × 0,126 ≈ 19 mol. Sobra H⁺ sem neutralizar.',
      'Item b: NH₄Cl não serve: o íon NH₄⁺ sofre hidrólise e libera H⁺ (NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺), o que agrava a acidose. NaCl não serve: seus íons não sofrem hidrólise e não mudam o pH. O indicado é Na₂CO₃·NaHCO₃·2H₂O, cujos ânions são básicos e consomem H⁺: CO₃²⁻ + 2 H⁺ → H₂O + CO₂ e HCO₃⁻ + H⁺ → H₂O + CO₂. O pH sobe.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q19', topicId: 'qui_polaridade_geometria', subject: 'Química',
    topic: 'Cloridrato e base livre: solubilidade e leitura de histograma',
    prompt: 'O mercado de drogas lícitas e ilícitas traz uma série de problemas à sociedade moderna, relativamente à saúde pública, evasão de divisas, criminalidade, entre outros. A cocaína, na forma de cloridrato, é um pó branco, muito solúvel em água, parcialmente solúvel em álcool e insolúvel em éter. Como base livre, a cocaína é branca ou ligeiramente amarela, muito pouco solúvel em água, um pouco solúvel em álcool e solúvel em éter. A cocaína de rua (cocaína e crack) geralmente vem adulterada, contendo outras substâncias. Assim, a toxicidade e o efeito de sua ingestão são frequentemente afetados por esses adulterantes.',
    figures: [
      fig('bio-q19b', 'Campo de resposta com duas fórmulas quase iguais e um espaço para nomear cada uma. À esquerda, o nitrogênio é neutro. À direita, o nitrogênio está ligado a mais um H, tem carga positiva e é acompanhado de Cl⁻'),
      fig('bio-q19', 'Histogramas de pureza, em % de ocorrência. Cloridrato: 0 a 5%, 22; 5,1 a 10%, 59; 10,1 a 15%, 14; 15,1 a 20%, 5. Pasta base: 0 a 10%, zero; 10,1 a 20%, 12; 20,1 a 30%, 38; 30,1 a 40%, 50. Valores aproximados'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Considerando as informações do texto e utilizando as fórmulas estruturais dadas pela figura no campo de resposta, complete a referida figura, de forma a transformá-la na equação de equilíbrio entre o cloridrato de cocaína e a pasta base, identificando, na equação, as duas espécies químicas. Explique, levando em conta as interações intermoleculares envolvidas na solubilização, as diferenças de solubilidades descritas no texto.' },
      { letter: 'b', prompt: 'O histograma mostra os resultados dos testes de pureza de muitas amostras dos dois tipos de cocaínas comercializadas nas ruas de um estado brasileiro. De acordo com esses dados, em média, qual produto está mais adulterado: cloridrato de cocaína ou pasta base? Explique.' },
    ],
    modelAnswer: [
      'Item a: pasta base (à esquerda, N neutro) + HCl ⇌ cloridrato (à direita, N com carga positiva, e Cl⁻). O cloridrato é iônico e interage com o solvente por íon-dipolo: quanto mais polar o solvente, mais solúvel, na ordem água > álcool > éter. A base livre é neutra e pouco polar: interage bem com o éter, pouco polar, por forças fracas, mas não compensa as ligações de hidrogênio entre as moléculas de água. A ordem se inverte: éter > álcool > água.',
      'Item b: o cloridrato. Todas as suas amostras têm até 20% de pureza, e cerca de 80% delas têm no máximo 10%. Na pasta base, nenhuma tem menos de 10%, e cerca de 88% têm mais de 20%. Pelos pontos médios das faixas, a pureza média é de uns 8% no cloridrato e de uns 29% na pasta base. Menor pureza significa mais adulterantes.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q20', topicId: 'qui_gases', subject: 'Química',
    topic: 'Navio com célula de combustível: carbono neutro e negativo',
    prompt: 'Navios cargueiros são responsáveis por 3% de todas as emissões de CO₂. Utilizando células de combustível de óxido sólido (SOFC) associadas à captura de CO₂ “on board”, pesquisadores propõem tornar carbono neutro ou mesmo carbono negativo os navios. A SOFC funciona a partir da oxidação do combustível com oxigênio puro, extraído do ar, numa célula eletroquímica que dá origem a uma corrente elétrica. Nesse caso específico, o CO₂ produzido é, então, armazenado no estado líquido, no espaço deixado pelo combustível queimado, num tanque com partição móvel. Esse CO₂ deve ser reutilizado ou então armazenado adequadamente na natureza. A figura mostra como funciona o esquema proposto.',
    figures: [fig('bio-q20', 'Fonte 1, combustível fóssil, e fonte 2, biocombustível, feito de planta que absorve CO₂, chegam à estação de reabastecimento, que também troca combustível e CO₂ com uma produção eletrolítica movida a sol e vento. O navio recebe o combustível, usa-o na SOFC e devolve o CO₂, guardado no mesmo tanque, atrás de uma partição móvel. Da estação, o CO₂ segue para captura de carbono, no subsolo')],
    subItems: [
      { letter: 'a', prompt: 'Considerando o que se informa no texto, qual a importância, para o bom funcionamento da proposta, do uso das células de combustível em relação a motores de explosão interna (como os usados em carros convencionais e navios comuns)? Em condições ambientes, o CO₂ é mais estável no estado gasoso; do ponto de vista prático, o que é preciso fazer, nas condições da proposta, para estocá-lo?' },
      { letter: 'b', prompt: 'De acordo com o texto e a figura acima, qual fonte de combustível (1 e 2) seria classificada como carbono neutro e qual como carbono negativo. Justifique suas escolhas.' },
    ],
    modelAnswer: [
      'Item a: a célula oxida o combustível com oxigênio puro; o motor de explosão usa ar, que tem cerca de 78% de N₂. Na célula, o CO₂ sai sem N₂ misturado: não é preciso separar os gases nem gastar espaço do tanque com nitrogênio. Para estocar o CO₂ líquido, é preciso aumentar a pressão e diminuir a temperatura.',
      'Item b: fonte 1, combustível fóssil: carbono neutro. O carbono sai do subsolo e, após a queima, o CO₂ é capturado e volta a ser armazenado: a atmosfera não ganha nem perde. Fonte 2, biocombustível: carbono negativo. A planta retirou CO₂ da atmosfera ao crescer e, após a queima, esse CO₂ é capturado e armazenado: o saldo é uma redução do CO₂ do ar.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q21', topicId: 'qui_inorganica', subject: 'Química',
    topic: 'Lixo eletrônico: reduzir, reutilizar e minerar metais',
    prompt: 'Os cartuns estão no caderno oficial, no link da fonte; segue a descrição.\n\nCartoon A: duas pessoas andam sobre um mar de aparelhos eletrônicos jogados fora, que cobre a cidade. Um avião puxa a faixa “Novo celular”, e uma delas diz: “Não vai demorar para esse celular chegar aqui!”.\nCartoon B: à beira de um córrego poluído, um homem pesca um vaso sanitário, em meio a embalagens e a um cano de esgoto.\nCartoon C: uma ampulheta. Em cima, a natureza se esgota; embaixo, acumula-se uma montanha com a inscrição “Material descartado”.',
    figures: [fig('bio-q21', 'Fluxograma. Resíduo eletrônico → processo 2→5, que dá duas espécies: uma caixa vazia, em cima, e outra, embaixo. A de baixo → processo 1 → caixa vazia → círculo vazio, que dá uma caixa vazia, à direita, e a espécie D, em cima. D → círculo vazio → espécie F. Processos: 1, dissolução; 2, moagem; 3, eletrodeposição; 4, precipitação; 5, decantação. Espécies: A, M1 em solução, na forma de cátion; B, hidróxido de M1 sólido; C, M1 sólido; D, M2 em solução, na forma de cátion; E, não metais; F, M2 sólido')],
    subItems: [
      { letter: 'a', prompt: 'Para os cartoons A e B, indique, separadamente, uma ação (verbo) que pode ser realizada para superar os desafios impostos pelo cartoon C. Dê um exemplo concreto para cada ação (verbo) indicada. As ações enumeradas não podem corresponder à proposta apresentada no item b, a seguir.' },
      { letter: 'b', prompt: 'O processo de obtenção de metais provenientes de resíduos eletrônicos consiste na mineração urbana, que se baseia no conceito de economia circular. O fluxograma apresenta uma forma de recuperação de metais do lixo eletrônico. Complete-o, utilizando os códigos para processos (números) e espécies (letras), de modo a tornar correto o processo representado. Cada processo ou espécie pode ser representado por um ou mais códigos que podem ser repetidos em campos diferentes.' },
    ],
    modelAnswer: [
      'Item a: cartoon A: reduzir. Exemplo: usar o celular por mais anos e consertá-lo em vez de trocá-lo a cada lançamento. Cartoon B: reutilizar (reaproveitar). Exemplo: doar ou vender um vaso sanitário em bom estado, ou usá-lo como vaso de plantas. As duas ações retiram menos da natureza e geram menos lixo. (Reciclar não vale: é a proposta do item b.)',
      'Item b: após moagem e decantação (2→5), a caixa de cima é E (não metais) e a de baixo é C, F (metais sólidos). Na dissolução (1), formam-se A, D (os dois cátions em solução). O círculo seguinte é 4 (precipitação): M1 sai como B, hidróxido sólido, e D continua em solução. O último círculo é 3 (eletrodeposição), que reduz D a F, o metal M2 sólido.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2022_bio_q22', topicId: 'qui_eletroquimica', subject: 'Química',
    topic: 'Célula eletroquímica a glicose: corrente, carga e mols',
    prompt: 'Recentemente, pesquisadores desenvolveram uma célula eletroquímica que usa glicose como combustível para gerar eletricidade (primeira figura). Na célula usam-se enzimas adsorvidas em eletrodos de papel, onde ocorrem as reações que geram a corrente elétrica. O eletrodo da esquerda é previamente mergulhado em solução de glicose (20 × 10⁻³ mol/L) e, depois de retirado dessa solução, a célula está pronta para funcionar. No seu funcionamento (gráfico), observa-se uma queda da corrente ao longo do tempo, um reflexo da diminuição da concentração da glicose. Assim, para efeito de cálculo, pode-se considerar que a intensidade da corrente elétrica é diretamente proporcional à concentração de glicose.\n\nDados: massa molar da glicose = 180 g/mol; constante de Faraday: 96 500 C/mol (1 C = 1 A·s).',
    figures: [
      fig('bio-q22', 'No eletrodo com glicose oxidase, a glicose vira gluconolactona e libera 2 H⁺ e 2 elétrons. Os elétrons seguem pelo fio, e os H⁺, pelo meio, até o eletrodo com lacase, onde O₂ + 4 H⁺ + 4 e⁻ formam 2 H₂O'),
      fig('bio-q22b', 'Corrente, em μA, contra o tempo, em h: reta de 80, em 0 h, a 60, em 6 h, passando por 70 em 3 h; depois, reta até 10, em 8 h'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Imagine uma situação em que esta célula eletroquímica esteja inserida diretamente na corrente sanguínea de um indivíduo saudável, cuja concentração de glicose é 90 mg/dL. No gráfico, esboce a curva da corrente em função do tempo, produzida pela célula nesta situação. Construa a curva, usando argumentos quantitativos, e justifique seu formato.' },
      { letter: 'b', prompt: 'Com base nas informações do gráfico, calcule a quantidade, em mol de glicose, que foi consumida durante as primeiras 3 horas de funcionamento.' },
    ],
    modelAnswer: [
      'Item a: 90 mg/dL = 0,90 g/L; 0,90/180 = 5 × 10⁻³ mol/L. É 1/4 da concentração inicial da solução (20 × 10⁻³). Como a corrente é proporcional à concentração: 80/4 = 20 μA. O organismo mantém a glicose do sangue quase constante; por isso, a corrente não cai: a curva é uma reta horizontal em 20 μA, de 0 a 8 h.',
      'Item b: a carga é a área sob o gráfico, um trapézio: Q = [(80 + 70)/2] × 10⁻⁶ A × 3 × 3 600 s = 0,81 C. Elétrons: 0,81/96 500 ≈ 8,4 × 10⁻⁶ mol. Cada glicose libera 2 elétrons: 8,4 × 10⁻⁶/2 ≈ 4,2 × 10⁻⁶ mol de glicose.',
    ],
    suggestedMinutes: 15,
  },
];

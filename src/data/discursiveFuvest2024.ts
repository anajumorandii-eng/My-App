// Fuvest 2024, 2ª fase, caderno de Direito: as 10 questões de Português do
// 1º dia e G01–G04, H01–H04 e M01–M04 do 2º dia. Mesmo padrão dos arquivos
// de 2025 e 2026: enunciado transcrito do caderno oficial, resposta-modelo do
// CRIVO conferida com o caderno de respostas esperadas da banca (que não é
// copiado), e figura de terceiros descrita no enunciado.
//
// M02 tem um erro no próprio caderno: as preferências somam 110% (40% + 30% +
// 40%). A banca aceitou tanto "questão impossível", com essa justificativa,
// quanto resoluções que normalizam os dados. O enunciado mantém os números da
// prova e diz isso; corrigir o dado em silêncio seria inventar a questão.

import type { DiscursiveQuestion } from '../types';

const D1 = 'https://www.fuvest.br/wp-content/uploads/fuvest2024_segunda_fase_prova_1dia.pdf';
const D2 = 'https://www.fuvest.br/wp-content/uploads/fuvest2024_segunda_fase_prova_2dia.pdf';

const dia1 = { board: 'Fuvest', year: 2024, subject: 'Português', sourceUrl: D1 } as const;
const dia2 = { board: 'Fuvest', year: 2024, sourceUrl: D2 } as const;

const nota = (codigo: string, dia: 1 | 2, extra = '') =>
  `Questão ${codigo}. Transcrita do caderno oficial da Fuvest (2ª fase, ${dia}º dia).${extra ? ` ${extra}` : ''} A resposta-modelo é do CRIVO, conferida com as respostas esperadas publicadas pela banca.`;

export const fuvest2024Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_fuvest_2024_p01', topicId: 'por_texto',
    topic: 'Estrangeirismo no Museu da Língua Portuguesa — reação nas redes e registro informal',
    prompt: 'Considere o anúncio jornalístico e os comentários do X (antigo Twitter). [Postagem do Estadão, com foto da torre do relógio da Estação da Luz: "Museu da Língua Portuguesa abre café em seu rooftop. O espaço tem vista para o relógio da Estação da Luz, do Parque da Luz e da estação Júlio Prestes." Comentários de usuários: (1) "Pode traduzir pra Língua Portuguesa, por favor?"; (2) "Sabe que estamos no Brasil e a língua portuguesa é a oficial, né?"; (3) "Pode ser TERRAÇO, \'LAJE\', COBERTURA? Meu, tão falando com anglicismo do MUSEU DA LÍNGUA PORTUGUESA."]',
    subItems: [
      { letter: 'a', prompt: 'O anúncio da abertura de um café no Museu da Língua Portuguesa causou muita agitação nas redes sociais. Considerando os comentários retirados do antigo Twitter, como se caracteriza a postura dos usuários em relação à reportagem e ao próprio idioma?' },
      { letter: 'b', prompt: 'Os comentários apresentados revelam o registro informal da língua. Identifique dois exemplos de registros informais e explique de que maneira colaboram para a construção de sentido do texto.' },
    ],
    modelAnswer: [
      'Item a: postura de incômodo e ironia com o uso do anglicismo "rooftop" para nomear um espaço justamente do Museu da Língua Portuguesa. Os usuários pedem "tradução", lembram que o português é a língua oficial e oferecem equivalentes ("terraço", "laje", "cobertura"): defendem o idioma como patrimônio e criticam a adesão ao inglês, vista como submissão cultural num país que já foi colônia.',
      'Item b: dois entre — "né" (redução de "não é"), que interpela o leitor e reforça, com ironia, o óbvio que estaria sendo ignorado; "Meu", vocativo típico da fala paulistana, que chama a atenção do interlocutor e marca indignação; "pra" e "tão" (por "para" e "estão"), formas da oralidade. Esses registros dão ao comentário o tom de conversa, interativo e espontâneo, próprio da rede social, e reforçam a crítica.',
    ],
    suggestedMinutes: 10,
    note: nota('01', 1, 'A postagem e os comentários foram transcritos; os nomes dos usuários, ocultos na prova, não aparecem.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2024_p02', topicId: 'por_texto',
    topic: '"Olhos de ver" na era da (des)informação — vocabulário em contexto',
    prompt: '"Tudo que nos acontece, especialmente nesta era da (Des)Informação, pode ser sintetizado pelas imagens que passam, céleres, pela internet, com destaque para as que estão nas redes sociais. Os textos vão ficando cada vez mais curtos, os vídeos, minúsculos, porém, mais numerosos e cheios de efeitos. As fotos, cada vez mais sofisticadas, mais \'nítidas\' ou elaboradas com técnicas de inteligência artificial, fazem com que duvidemos do que vemos, o que nos torna cada vez mais incrédulos e inseguros daquilo que nos acontece. Quem não se chocou com as imagens de destruição dos prédios dos Três Poderes brasileiros por conta do ataque de vândalos no dia 8 de janeiro? E o que dizer das fotos e vídeos dos Yanomami, exibindo o descaso, o descuido, a crueldade, o genocídio em curso, como já afirmam as diversas instituições responsáveis pelos direitos humanos no Brasil e no mundo? Muitos de nós realmente ficamos sem palavras, e não porque \'uma imagem vale mais do que mil palavras\', mas sobretudo porque ainda há quem questione se estamos vendo o que estamos vendo e, o que é mais preocupante, saindo em defesa ou contrapondo essas imagens com outras, \'fakes\' e eivadas de teorias conspiratórias. Olhar, no mundo em que vivemos, mais do que nunca é buscar e \'fabricar uma significação\'. Nesses tempos em que reinam a desinformação e as teorias conspiratórias, ter \'olhos de ver\' é mais um dos desafios que temos de enfrentar no nosso cotidiano, especialmente se estamos nas mídias sociais. Está cada dia mais complicado pensar sobre o que vemos." (Januária Cristina Alves, Nexo Jornal, 2023, adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Qual o significado no texto da expressão "olhos de ver"? Relacione o seu sentido com a sua importância em tempos de "(Des)Informação".' },
      { letter: 'b', prompt: 'Mantendo o sentido do texto, escreva três palavras que podem substituir, respectivamente, "céleres", "incrédulos" e "eivadas".' },
    ],
    modelAnswer: [
      'Item a: "olhos de ver" é olhar com atenção crítica, indo além do ato físico de enxergar: interpretar o que circula, buscar e "fabricar uma significação", separar o fato do que é montagem ou mentira. Em tempos de (des)informação, em que imagens rápidas, numerosas e às vezes manipuladas por IA chegam a todo instante e há quem negue até o que é evidente (o 8 de janeiro, a crise yanomami), esse olhar é o filtro de que depende a própria compreensão da realidade.',
      'Item b: "céleres" — rápidas (velozes, ligeiras); "incrédulos" — descrentes (céticos, desconfiados); "eivadas" — repletas (impregnadas, contaminadas, carregadas).',
    ],
    suggestedMinutes: 10,
    note: nota('02', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2024_p03', topicId: 'por_norma_culta',
    topic: 'Krenak, A vida não é útil — "humanidade" e "sub-humanidade"; correlação verbal',
    prompt: '"Quando falo de humanidade não estou falando só do Homo sapiens, me refiro a uma imensidão de seres que nós excluímos desde sempre: caçamos baleia, tiramos barbatana de tubarão, matamos leão e o penduramos na parede para mostrar que somos mais bravos que ele. Além da matança de todos os outros humanos que a gente achou que não tinham nada, que estavam aí só para nos suprir com roupa, comida, abrigo. Somos a praga do planeta, uma espécie de ameba gigante. Ao longo da história, os humanos, aliás, esse clube exclusivo da humanidade — que está na declaração universal dos direitos humanos e nos protocolos das instituições —, foram devastando tudo ao seu redor. É como se tivessem elegido uma casta, a humanidade, e todos que estão fora dela são a sub-humanidade. Não são só os caiçaras, quilombolas e povos indígenas, mas toda vida que deliberadamente largamos à margem do caminho. E o caminho é o progresso: essa ideia prospectiva de que estamos indo para algum lugar. Há um horizonte, estamos indo para lá, e vamos largando no percurso tudo que não interessa, o que sobra, a sub-humanidade — alguns de nós fazemos parte dela.\nÉ incrível que esse vírus que está aí agora esteja atingindo só as pessoas. Foi uma manobra fantástica do organismo da Terra tirar a teta da nossa boca e dizer: \'Respirem agora, quero ver\'. Isso denuncia o artifício do tipo de vida que nós criamos, porque chega uma hora que você precisa de uma máscara, de um aparelho para respirar, mas, em algum lugar, o aparelho precisa de uma usina hidrelétrica, nuclear ou de um gerador de energia qualquer.\nE o gerador também pode apagar, independentemente do nosso decreto, da nossa disposição. Estamos sendo lembrados de que somos tão vulneráveis que, se cortarem nosso ar por alguns minutos, a gente morre. Não é preciso nenhum sistema bélico complexo para apagar essa tal de humanidade: se extingue com a mesma facilidade que os mosquitos de uma sala depois de aplicado um aerossol. Nós não estamos com nada: essa é a declaração da Terra." (Ailton Krenak, A vida não é útil, 2020.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique o processo de formação das palavras "humanidade" e "sub-humanidade", bem como o seu sentido no texto.' },
      { letter: 'b', prompt: 'Mantendo a correlação verbal, reescreva o trecho a seguir iniciando por "Estávamos": "Estamos sendo lembrados de que somos tão vulneráveis que, se cortarem nosso ar por alguns minutos, a gente morre."' },
    ],
    modelAnswer: [
      'Item a: as duas derivam de "humano": "humanidade" por sufixação (-idade, qualidade ou conjunto), "sub-humanidade" pelo acréscimo do prefixo sub- (posição inferior) a "humanidade". No texto, "humanidade" deixa de ser o conjunto dos seres humanos e vira "casta", "clube exclusivo" dos que têm poder e proteção das instituições; "sub-humanidade" é tudo o que essa casta deixa à margem do caminho do progresso — povos indígenas, quilombolas, caiçaras, animais, toda vida descartada.',
      'Item b: "Estávamos sendo lembrados de que éramos tão vulneráveis que, se cortassem nosso ar por alguns minutos, a gente morreria." O presente passa ao pretérito imperfeito do indicativo (estávamos, éramos), a condição ao imperfeito do subjuntivo (cortassem) e a consequência ao futuro do pretérito (morreria).',
    ],
    suggestedMinutes: 10,
    note: nota('03', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2024_p04', topicId: 'por_texto',
    topic: 'Verbetes de "travesti" — dicionário e glossário antidiscriminatório',
    prompt: 'Considere os dois verbetes.\n\nDicionário Michaelis (online): "travesti, s.m. + s.f. 1 Pessoa que se veste com roupas do sexo oposto, geralmente, em espetáculos teatrais ou para ter satisfação psicológica. 2 p. ext. Homossexual que se veste de mulher; traveca, travecão, traveco."\n\nGlossário Antidiscriminatório (Ministério Público de Minas Gerais, 2022): "Travesti: É uma identidade de gênero tipicamente latino-americana que possui história e características sociopolíticas próprias. \'Travesti\' não é um termo pejorativo, é uma identidade que a comunidade ostenta com orgulho. O termo \'Traveco\', por sua vez, é ofensivo e não deve ser utilizado. A travestilidade não se restringe ao binarismo de gênero, mas as travestis apresentam expressão de gênero feminina e devem ser tratadas com pronomes femininos, bem como devem ter seus nomes sociais respeitados. Portanto, não existe \'o\' travesti, e sim \'a\' travesti."',
    subItems: [
      { letter: 'a', prompt: 'Qual o tratamento dado ao termo "traveco", na segunda acepção do Dicionário Michaelis, e no Glossário Antidiscriminatório? De que modo os sentidos desse termo, no Dicionário e no Glossário, se aproximam ou se afastam?' },
      { letter: 'b', prompt: 'Redija uma atualização do verbete "travesti" para o Dicionário Michaelis, incluindo sua classe e gênero gramaticais.' },
    ],
    modelAnswer: [
      'Item a: o Michaelis registra "traveco" como sinônimo de "travesti", sem nenhuma marca de uso pejorativo; o Glossário afirma que o termo é ofensivo e não deve ser usado. Os sentidos se afastam: o que o dicionário trata como equivalente neutro, o glossário identifica como xingamento, que não pode substituir "travesti".',
      'Item b: exemplo — "travesti, s.f. Pessoa cuja identidade de gênero, de expressão feminina, não se restringe ao binarismo de gênero; identidade com história e características sociopolíticas próprias, tipicamente latino-americana. Deve ser tratada no feminino (a travesti)." O que se cobra: substantivo feminino, sentido de identidade de gênero (e não de vestimenta) e ausência dos sinônimos pejorativos.',
    ],
    suggestedMinutes: 10,
    note: nota('04', 1, 'Os dois verbetes, lado a lado na prova, foram transcritos em sequência.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2024_p05', topicId: 'por_texto',
    topic: 'Manto tupinambá — o advérbio "ainda" e os objetos que "não são simplesmente objetos"',
    prompt: '"A Dinamarca vai devolver ao Brasil um manto tupinambá que está em Copenhague desde pelo menos 1699. A peça, considerada extremamente rara, será doada para o Museu Nacional, no Rio de Janeiro, pelo Museu Nacional da Dinamarca. O manto é feito de penas vermelhas de guará. Artista, Glicéria Tupinambá está completando sua formação em antropologia no Museu Nacional e vem realizando um trabalho de encontro e pesquisa dos mantos e outros artefatos de seus ancestrais junto às instituições europeias. Em 2006, Glicéria estava trabalhando na composição de um novo manto tupinambá como forma de agradecimento a entidades sagradas, os Encantados, pelo processo de retomada do território indígena. Por meio de fotos, ela vinha tentando entender a técnica para fazer a trama dos mantos da mesma forma que era feita por seus antepassados. \'Eu fui entendendo a questão do ponto, que é o ponto do jereré, que as mulheres tupinambá utilizam para fazer instrumentos de pesca. Só duas mulheres sabiam fazer esse ponto na aldeia, minha madrinha de 97 anos e minha prima de 78 anos. Mulheres detentoras de um saber que está quase extinto\', conta ela. O primeiro manto que Glicéria teve oportunidade de conhecer pessoalmente está — ainda — na França. \'Eu quero ver o avesso\', disse ela à equipe do museu parisiense, em 2018. \'O pessoal fica muito ligado na cor da pena, mas eu queria entender a malha, a técnica, ver o avesso\'. Mas não só isso. Glicéria também queria escutar o manto. \'O manto fala comigo. A gente tem uma relação ancestral\', explica ela. \'Sei que para quem passou a vida inteira ouvindo que objetos não falam, eu pareço uma pessoa louca. Mas eu venho de um contexto de aldeia, e a gente entende que os objetos não são simplesmente objetos, ainda mais quando se tratam de vestimentas usadas no ambiente religioso\'. Glicéria conta que, na ocasião, o manto mostrou a ela três imagens: \'Uma quando ele estava dentro do território, eu via mulheres, crianças, as penas, a feitura. Outra imagem que ele me apresenta era ele dentro de uma embarcação, as pessoas na margem. Eu podia sentir a areia nos meus pés e ver a embarcação sumindo no fio do horizonte. E, depois, eu vejo esse manto saindo da embarcação e desaparecendo por uma viela escura\'." (Isabel Seta, g1, 28/06/2023.)',
    subItems: [
      { letter: 'a', prompt: 'Justifique o uso de "ainda" no trecho "O primeiro manto que Glicéria teve oportunidade de conhecer pessoalmente está — ainda — na França.". Reescreva a frase, substituindo apenas a palavra "ainda", sem prejuízo do sentido.' },
      { letter: 'b', prompt: 'Explique o sentido do trecho "os objetos não são simplesmente objetos" no texto.' },
    ],
    modelAnswer: [
      'Item a: "ainda" indica que a situação continua até agora, mas com a expectativa de que mude: assim como o manto da Dinamarca vai voltar ao Brasil, pressupõe-se que o da França também deveria ser devolvido. Os travessões destacam essa expectativa. Reescrita: "O primeiro manto que Glicéria teve oportunidade de conhecer pessoalmente está — até o momento — na França" (ou "até agora").',
      'Item b: para Glicéria, o manto não é peça de coleção, objeto inerte de museu: é artefato sagrado, ligado aos Encantados, à ancestralidade e à cosmovisão tupinambá, com o qual se estabelece uma relação — ele "fala", "mostra imagens" da própria história. O trecho opõe a visão ocidental, para a qual objetos não falam, à visão indígena, em que vestes rituais têm vida e memória.',
    ],
    suggestedMinutes: 10,
    note: nota('05', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2024_p06', topicId: 'por_texto',
    topic: 'Charge de Benett — gradação e a polissemia de "execução"',
    prompt: '[Charge de Alberto Benett, Folha de S.Paulo, 01/08/2023.] Um policial fardado, de capacete e colete, dispara uma arma para a direita ("POW, POW"; cápsulas caem no chão). Quatro rótulos com setas formam uma gradação da esquerda para a direita: "acusação" aponta para o policial; "julgamento" aponta para a arma; "condenação" aponta para a bala no ar; "execução" aponta para uma grande mancha vermelha de sangue na borda direita.',
    subItems: [
      { letter: 'a', prompt: 'Qual a crítica social explorada pela charge?' },
      { letter: 'b', prompt: 'Explique a polissemia expressa pela última palavra da gradação contida na charge.' },
    ],
    modelAnswer: [
      'Item a: a violência policial e o abuso de poder que resultam em mortes de civis: o mesmo agente acusa, julga, condena e mata, em segundos, sem processo. A charge denuncia a supressão das etapas do Estado Democrático de Direito — acusação, defesa, julgamento por juiz, pena prevista em lei — e a execução sumária praticada por quem deveria proteger a vida.',
      'Item b: "execução" significa tanto o cumprimento de uma sentença judicial (a última etapa da gradação jurídica acusação–julgamento–condenação–execução) quanto o assassinato, a execução sumária. A charge joga com os dois sentidos: a sequência parece um processo legal, mas o "cumprimento da pena" é o tiro que mata.',
    ],
    suggestedMinutes: 10,
    note: nota('06', 1, 'A charge não foi reproduzida, por ter dono; o enunciado descreve o desenho e transcreve os rótulos.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2024_p07', topicId: 'por_lit_modernismo',
    topic: 'Drummond e Caetano — "ser gauche na vida" e "ser virtuoso no vício"; o azul',
    prompt: 'Texto I — "Poema de sete faces": "Quando nasci, um anjo torto / desses que vivem na sombra / disse: Vai, Carlos! ser gauche na vida. // As casas espiam os homens / que correm atrás de mulheres. / A tarde talvez fosse azul, / não houvesse tantos desejos." (Carlos Drummond de Andrade, Alguma poesia.)\n\nTexto II — "Anjos tronchos": "Uns anjos tronchos do Vale do Silício / Desses que vivem no escuro em plena luz / Disseram: Vai ser virtuoso no vício / Das telas dos azuis mais do que azuis // Agora a minha história é um denso algoritmo / Que vende venda a vendedores reais / Neurônios meus ganharam novo ritmo / E mais, e mais, e mais, e mais, e mais" (Caetano Veloso, Meu coco, 2021.)',
    subItems: [
      { letter: 'a', prompt: 'No trecho da canção, Caetano Veloso recria o célebre verso de Drummond, atualizando o seu sentido em tempos de domínio tecnológico. Comente as diferenças de significado que podem sugerir em paralelo "Vai, Carlos! ser gauche na vida" e "Vai ser virtuoso no vício".' },
      { letter: 'b', prompt: 'A cor azul aparece referida nas duas composições. Analise o efeito simbólico que o azul adquire em cada uma delas.' },
    ],
    modelAnswer: [
      'Item a: em Drummond, o anjo torto condena o eu lírico a ser "gauche" — desajeitado, deslocado, à margem —: é um destino de exclusão, a marca do poeta moderno em conflito com o mundo. Em Caetano, os "anjos tronchos do Vale do Silício" (as big techs) dão uma ordem de inclusão: "ser virtuoso no vício", isto é, entrar na massa e ficar excelente no consumo compulsivo das telas. O paradoxo (virtude no vício) mostra a inversão: o excesso ("e mais, e mais") toma o lugar da medida, e o sujeito é capturado pelo algoritmo, em vez de ficar de fora.',
      'Item b: em Drummond, o azul é o da tarde, imagem de serenidade e beleza natural que "talvez" existisse se não houvesse tantos desejos: um repouso perdido, perturbado pela inquietação erótica. Em Caetano, o azul vem "das telas" e é "mais do que azul": cor artificial, luminosa, do mundo digital, que hipnotiza e simula um infinito. O azul natural e possível de um vira o azul fabricado e excessivo do outro.',
    ],
    suggestedMinutes: 12,
    note: nota('07', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2024_p08', topicId: 'por_lit_romantismo_realismo',
    topic: 'Quincas Borba — a mediocridade de Rubião, tragédia e farsa (Quintana e Marx)',
    prompt: 'Texto I — "Quincas Borba: Os personagens de Machado de Assis eram tão medíocres que, enquanto outros loucos do mundo bancavam Napoleão o Grande, o de Machado de Assis contentava-se em ser Napoleão III." (Mario Quintana, Caderno H.)\n\nTexto II — "Hegel observa em uma de suas obras que todos os fatos e personagens de grande importância na história do mundo ocorrem, por assim dizer, duas vezes. E esqueceu-se de acrescentar: a primeira vez como tragédia, a segunda como farsa. (...) Os homens fazem sua própria história, mas não a fazem como querem; não a fazem sob circunstâncias de sua escolha e sim sob aquelas com que se defrontam diretamente, legadas e transmitidas pelo passado. A tradição de todas as gerações mortas oprime como um pesadelo o cérebro dos vivos." (Karl Marx, O 18 Brumário de Luís Bonaparte.)',
    subItems: [
      { letter: 'a', prompt: 'A mediocridade caracteriza, em geral, o sujeito médio, incapaz de se sobrepor às circunstâncias com que se defronta diretamente. Nesse sentido, Rubião é uma personagem medíocre. Comente.' },
      { letter: 'b', prompt: 'Ao comparar os impérios de tio e sobrinho — Napoleão I e Napoleão III —, na França, Marx considera que os dois golpes representaram, respectivamente, uma tragédia e uma farsa. Por que se pode dizer que a loucura do vencido Rubião, vivida na história brasileira, possui aspectos sérios e risíveis? Justifique.' },
    ],
    modelAnswer: [
      'Item a: herdeiro da fortuna de Quincas Borba, Rubião vai para o Rio achando que o dinheiro basta para fazê-lo figura da sociedade e conquistar Sofia. Falta-lhe a astúcia que o meio exige: ingênuo e provinciano, é explorado por Palha, Sofia e os aproveitadores, perde a fortuna e a razão. Nunca domina as circunstâncias — é dominado por elas —, e assim confirma a filosofia de Quincas Borba, o Humanitismo ("ao vencedor, as batatas").',
      'Item b: na loucura, Rubião se julga Napoleão III — já a cópia, a "farsa" de Marx —, o que torna o delírio risível: o provinciano que imita os modelos do centro, como o próprio Brasil imitava a Europa. Mas o fim é também trágico: arruinado e louco, ele volta a Barbacena e morre na miséria, coroando-se com uma coroa imaginária. Machado mistura os dois registros e não deixa o leitor rir sem compaixão — o narrador diz, diante dos mortos: "se tens lágrimas", chora; "se só tens riso, ri-te. É a mesma coisa."',
    ],
    suggestedMinutes: 15,
    note: nota('08', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2024_p09', topicId: 'por_lit_modernismo',
    topic: 'Romanceiro da Inconfidência — Gonzaga e as convenções árcades',
    prompt: 'Ao tratar do drama da personagem de Tomás Antonio Gonzaga, o narrador de Romanceiro da Inconfidência, de Cecília Meireles, descreve-o do seguinte modo:\n\n"Tanto impou de namorado! / E agora, quando se mira / vê-se um mísero coitado... / (como lá diz numa lira...) / – Se nas águas se mirasse, / veria ralo o cabelo / – Um par de esporas, somente. / E murcha e pálida, a face. // – Falta-lhe aquele desvelo / da sua pastora terna... / – Deveria socorrê-lo... / –... a quem dará glória eterna!... – / Ai, que ricos libertinos! / Tudo era Inglaterra e França, / e, em redor, versos latinos... // – lá se lhes foi a esperança! / – Mas segue com seus embargos. / (Quem porfia, sempre alcança...) / – Os argumentos são largos. / – Que tem luzes, ninguém nega, / – Mas são coisas da Fortuna, / que bem se sabe ser cega... // – Não lhe sendo a hora oportuna, / perder-se-á tudo que alega."',
    subItems: [
      { letter: 'a', prompt: 'Quais aspectos do Arcadismo aparecem nessa caracterização?' },
      { letter: 'b', prompt: 'Em que medida o poema de Cecília Meireles contradiz esses aspectos?' },
    ],
    modelAnswer: [
      'Item a: o disfarce pastoril — Gonzaga como Dirceu, o pastor que se mira nas águas, e Marília, a "pastora terna" —, com o fundo autobiográfico cifrado das liras (o envelhecimento de Dirceu e a separação de Marília, tema das liras de Gonzaga, citadas: "como lá diz numa lira"); as referências à tradição greco-latina ("versos latinos", a deusa Fortuna) e às "luzes" do iluminismo europeu ("Tudo era Inglaterra e França"), fontes do arcadismo.',
      'Item b: o poema desmonta a idealização: o pastor galante virou "um mísero coitado", de cabelo ralo e face murcha, preso e sem a pastora para socorrê-lo. A razão iluminista ("argumentos largos", "luzes") nada pode contra a Fortuna "cega", o acaso — o que contradiz a crença árcade na razão e na natureza ordenada (embora a figura da Fortuna, deusa romana, ainda pertença à tradição clássica). A Arcádia ideal cede lugar à realidade da devassa e do processo.',
    ],
    suggestedMinutes: 12,
    note: nota('09', 1, 'Os versos, em duas colunas na prova, foram transcritos em ordem de leitura.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2024_p10', topicId: 'por_lit_classica_barroca',
    topic: 'Lira X de Gonzaga e O embarque para Citera (Watteau) — o Amor perigoso',
    prompt: 'Na sua análise de O embarque para a ilha de Citera (cerca de 1712), de Antoine Watteau, Norbert Elias afirma que "em contraste com o jogo de luz e sombra claro-escuro enevoado que domina todo o quadro, está a luminosidade do sol poente, a radiante claridade à direita, no fundo. Isso confere um caráter de inquietude à composição. E, em contraste com a tranquilidade do antigo jardim com as copas verde-escuras das árvores e sua doce serenidade, a surda movimentação do cortejo dos amantes torna-se ainda mais intensa à medida que aqui, nessa claridade, os contornos de algo desconhecido, que não se deixa conhecer, perfis de construções que, precisamente por reluzirem como sombras através da névoa clara e radiosa, provocam um ligeiro arrepio, como sinal de perigo". [A prova reproduz a tela: casais elegantes num jardim descem para um barco, em direção a uma paisagem clara e enevoada ao fundo.]\n\nLira X (Tomás Antônio Gonzaga): "Se existe um peito, / Que isento viva / Da chama ativa, / Que acende Amor, / Ah! Não habite / Neste montado, / Fuja apressado / Do vil traidor. // Corra, que o ímpio / Aqui se esconde, / Não sei aonde, / Mas sei que o vi. / Traz novas setas, / Arco robusto; / Tremi de susto, / Em vão fugi. // Eu vou mostrar-vos, / Tristes mortais, / Quantos sinais / O ímpio tem. / Oh! Como é justo / Que todo o humano / Um tal tirano / Conheça bem! // No corpo ainda / Menino existe, / Mas quem resiste / Ao braço seu? / Ao negro inferno / Levou a guerra, / Venceu a terra, / Venceu o céu. // Jamais se cobrem / Seus membros belos, / E os seus cabelos / Que lindos são! / Vendados olhos, / Que tudo alcançam, / E jamais lançam / A seta em vão. // As suas faces / São cor da neve, / E a boca breve / Só risos tem. / Mas, ah! respira / Negros venenos, / Que nem ao menos / Os olhos veem. // Aljava grande / Dependurada, / Sempre atacada / De bons farpões. / Fere com estas / Agudas lanças / Pombinhas mansas, / Bravos leões. // Se a seta falta, / Tem outra pronta, / Que a dura ponta / Jamais torceu. / Ninguém resiste / Aos golpes dela: / Marília bela / Foi quem lha deu. // Ah! Não sustente / Dura peleja / O que deseja / Ser vencedor. / Fuja e não olhe, / Que só fugindo / De um rosto lindo / Se vence Amor."',
    subItems: [
      { letter: 'a', prompt: 'Quais são as semelhanças entre a tela de Watteau e a Lira X de Tomás Antonio Gonzaga?' },
      { letter: 'b', prompt: 'De que forma é descrito o "personagem" do poema?' },
    ],
    modelAnswer: [
      'Item a: as duas obras tratam o amor como algo desejado e, ao mesmo tempo, perigoso, que ameaça a tranquilidade de quem se entrega: na tela, a viagem dos amantes a Citera, ilha de Vênus, segue para uma claridade inquietante, com "sinal de perigo"; na lira, quem quer viver em paz deve fugir do Amor. As duas também tratam o tema de modo distanciado e didático, advertindo: a tela divide a cena entre o jardim sereno e o embarque inquieto; a lira enumera os "sinais" do "ímpio" para que todos o reconheçam.',
      'Item b: o "personagem" é o Amor personificado — Eros/Cupido da mitologia greco-latina — descrito de forma contraditória: um menino de membros belos e nus, cabelos lindos, faces cor de neve e boca que só ri, mas também "vil traidor", "ímpio", "tirano", armado de arco, aljava e setas que nunca erram, que venceu a terra e o céu e "respira negros venenos". Sob a beleza inocente, a força que fere e domina; e as setas foram dadas por Marília.',
    ],
    suggestedMinutes: 15,
    note: nota('10', 1, 'A tela de Watteau não foi reproduzida; o colchete a descreve. A Lira X, em cinco colunas na prova, segue em ordem de leitura.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_g01', topicId: 'geo_populacao_urbana_brasil', subject: 'Geografia',
    topic: 'Quilombolas no Censo 2022 — concentração no Nordeste e perda de território',
    prompt: '"O Censo Demográfico do ano de 2022, do IBGE, revela que há 1.327.802 (0,65% da população total do país) de indivíduos que pertencem a uma comunidade tradicional em todo o país. A maior parte dessa população, 68,2% (905 mil pessoas), vive nos estados do Nordeste brasileiro. Ao todo, os territórios desse grupo estão em 1.696 municípios. O estado da Bahia é a Unidade da Federação com maior quantidade de pessoas, com 29,90% da população, em seguida, vem o Maranhão, com 20,26% dessa população. É a primeira vez ao longo dos levantamentos censitários que este dado é incluído." (Agência IBGE Notícias, adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Indique a qual comunidade tradicional o texto faz referência.' },
      { letter: 'b', prompt: 'Aponte dois fatores que contribuem para a presença de 68,2% desse grupo na região Nordeste do Brasil.' },
      { letter: 'c', prompt: 'Indique e explique um fator que contribui para a redução das áreas ocupadas por essas comunidades no Brasil atual.' },
    ],
    modelAnswer: [
      'Item a: as comunidades quilombolas, contadas pela primeira vez no Censo de 2022.',
      'Item b: dois entre — a concentração de africanos escravizados na economia açucareira do Nordeste colonial (Bahia, Pernambuco, Maranhão); a resistência à escravidão com a formação de quilombos desde o século XVII, como Palmares; Salvador como principal porto de chegada de escravizados no período colonial; a permanência dessas comunidades em áreas rurais menos disputadas depois da decadência do açúcar.',
      'Item c: um entre, explicado — o avanço do agronegócio, da pecuária extensiva e da especulação imobiliária sobre terras sem título; a demora do poder público em reconhecer e titular os territórios quilombolas (direito previsto na Constituição de 1988), que os deixa vulneráveis à grilagem; a sobreposição com unidades de conservação ou grandes obras, que gera conflito na demarcação.',
    ],
    suggestedMinutes: 15,
    note: nota('G01', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_g02', topicId: 'geo_globalizacao_economica', subject: 'Geografia',
    topic: 'BRICS — conceito, ampliação de 2023 e a ordem mundial',
    prompt: 'Em agosto de 2023, ocorreu a Cúpula de Johanesburgo, na África do Sul. Entre os principais assuntos, destacou-se o debate sobre a ampliação dos países integrantes dos BRICS. Principais candidatos (Banco Mundial / Infográfico Estadão, 2023):\n• Arábia Saudita: 35,9 milhões de habitantes; PIB de US$ 833 bilhões.\n• Argentina: 45,8 milhões; US$ 487 bilhões.\n• Egito: 109,3 milhões; US$ 404 bilhões.\n• Emirados Árabes Unidos: 9,3 milhões; US$ 415 bilhões.\n• Irã: 87,9 milhões; US$ 359 bilhões.\n\nA partir dos dados e de seus conhecimentos sobre o tema, responda:',
    subItems: [
      { letter: 'a', prompt: 'Conceitue BRICS.' },
      { letter: 'b', prompt: 'Considerando os dados apresentados, indique duas vantagens econômicas, aos atuais países membros, decorrentes da ampliação dos BRICS.' },
      { letter: 'c', prompt: 'Cite e explique uma mudança geopolítica que a ampliação dos BRICS poderia trazer para a atual ordem mundial.' },
    ],
    modelAnswer: [
      'Item a: grupo de cooperação política e econômica entre grandes economias emergentes — Brasil, Rússia, Índia e China, com a entrada da África do Sul em 2011 (o "S" da sigla) —, que coordena posições em fóruns internacionais e criou instrumentos próprios, como o Novo Banco de Desenvolvimento. Não é um bloco com livre comércio ou tarifa comum.',
      'Item b: duas entre — ampliação do mercado consumidor para os produtos dos membros (o Egito, por exemplo, tem mais de 100 milhões de habitantes); acesso a grandes produtores de petróleo e gás (Arábia Saudita, Emirados, Irã) e a seus fundos de investimento, com PIBs elevados; aumento do peso econômico conjunto e possibilidade de reduzir barreiras e comerciar em moedas locais.',
      'Item c: um entre, explicado — maior peso do Sul Global no PIB e no comércio mundiais, desafiando a hegemonia dos EUA e do G7 e a governança de instituições como FMI e Banco Mundial; avanço da influência do grupo (sobretudo da China) no Oriente Médio, área de influência histórica dos EUA; redução da dependência do dólar nas trocas; reforço de uma ordem multipolar.',
    ],
    suggestedMinutes: 15,
    note: nota('G02', 2, 'O quadro da prova foi transcrito como lista.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_g03', topicId: 'geo_climatologia_socioambiental', subject: 'Geografia',
    topic: 'Antropoceno — período geológico, Era Industrial e medidas mitigadoras',
    prompt: 'A figura a seguir apresenta a síntese da evolução do tempo em que as atividades humanas começaram a ter impacto significativo nos sistemas do planeta Terra (tempo conhecido por Antropoceno). As fases desse tempo são destacadas na escala apresentada. [Linha do tempo (Goudie e Viles, Geomorphology in the Anthropocene, 2016, adaptado): "Antropoceno Antigo", de 7.000 a.C. a 1.750 d.C.; "Era Industrial", de 1.750 a 2000; "Medidas Mitigadoras", de 2000 aos dias atuais.]',
    subItems: [
      { letter: 'a', prompt: 'A qual período geológico se refere o Antropoceno?' },
      { letter: 'b', prompt: 'Cite duas causas para a aceleração do impacto humano sobre os sistemas do planeta Terra a partir da Era Industrial.' },
      { letter: 'c', prompt: 'A escala de tempo culmina na fase de Medidas Mitigadoras. Cite e explique uma medida para minimizar o impacto da ação humana sobre os sistemas do planeta Terra.' },
    ],
    modelAnswer: [
      'Item a: ao período Quaternário (da era Cenozoica), o atual, em que se insere o Holoceno.',
      'Item b: duas entre — a máquina a vapor e a mecanização da produção; a queima em larga escala de combustíveis fósseis (carvão, depois petróleo), com aumento das emissões de gases de efeito estufa; o crescimento acelerado da população e da urbanização; o aumento da capacidade de transformar a paisagem (mineração, desmatamento, agricultura intensiva).',
      'Item c: uma, explicada — metas obrigatórias de redução de emissões (como no Acordo de Paris), com transição para fontes renováveis; práticas conservacionistas na agricultura e na indústria; legislação e fiscalização ambiental que protejam florestas, fauna e flora; planejamento do uso racional dos recursos; educação ambiental. A explicação diz como a medida reduz a pressão humana sobre o sistema.',
    ],
    suggestedMinutes: 15,
    note: nota('G03', 2, 'A linha do tempo da prova foi descrita no colchete.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_g04', topicId: 'geo_populacao_urbana_brasil', subject: 'Geografia',
    topic: 'Taxa geométrica de crescimento da população brasileira (1872–2022)',
    prompt: '[Gráfico "Taxa média geométrica de crescimento anual da população — 1872-2022" (O Estado de S. Paulo, 2022, adaptado). A população brasileira, em milhões, sobe de cerca de 10 milhões em 1872 para cerca de 203 milhões em 2022; o tamanho dos círculos indica a taxa de crescimento de cada período. A taxa era de 2,01% no fim do século XIX, chega ao máximo, 2,99%, no período em torno de 1950–1960, e depois cai sem parar até 0,52% em 2022, o menor crescimento anual da série histórica.]\n\nA partir dos seus conhecimentos sobre o tema:',
    subItems: [
      { letter: 'a', prompt: 'Conceitue taxa média geométrica de crescimento anual da população.' },
      { letter: 'b', prompt: 'Indique duas causas para aumento da taxa média geométrica de crescimento anual da população entre os anos de 1872 e 1960.' },
      { letter: 'c', prompt: 'Cite e explique uma consequência da queda da taxa média geométrica de crescimento anual da população brasileira na atualidade.' },
    ],
    modelAnswer: [
      'Item a: é o percentual médio em que a população cresceu a cada ano entre dois censos, calculado como crescimento composto (como juros compostos): a taxa constante que, aplicada ano a ano, leva da população inicial à final.',
      'Item b: duas entre — a queda da mortalidade (vacinas, antibióticos, saneamento, a partir de meados do século XX) com a natalidade ainda alta; a chegada de imigrantes europeus e asiáticos no fim do século XIX e início do XX; o aumento da expectativa de vida e a melhora das condições de saúde; a urbanização inicial, que ampliou o acesso a serviços.',
      'Item c: uma, explicada — o envelhecimento da população, que aumenta os gastos com previdência e saúde e pressiona as contas públicas; a redução, no futuro, da população em idade ativa, com menos trabalhadores para sustentar a economia e o sistema previdenciário; o fim do "bônus demográfico".',
    ],
    suggestedMinutes: 15,
    note: nota('G04', 2, 'O gráfico não foi reproduzido; o colchete traz os valores impressos nele e a tendência.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_h01', topicId: 'his_idade_media', subject: 'História',
    topic: 'Castelo e palácio medievais — Le Goff e o poder senhorial',
    prompt: '"O castelo que se tornou personagem mítica da sociedade medieval e da civilização europeia foi o castelo medieval. [...] Desde a Idade Média, ele às vezes era confundido com o palácio, mas é preciso distingui-lo com cuidado na história da realidade e do mito. O palácio apresenta duas características específicas que o diferenciam do castelo medieval. Primeiro, trata-se essencialmente de uma residência real, ou pelo menos principesca, ao passo que o castelo medieval pertence a um simples senhor, embora os reis possam ter construído castelos medievais enquanto senhores. Além disso, das duas funções essenciais do castelo, a militar e a residencial, é esta última que o palácio privilegia, ao passo que o castelo medieval privilegia a primeira." (Jacques Le Goff, Heróis e maravilhas da Idade Média, 2009.)\n\n[A prova traz uma iluminura de Pierre de Baud representando a edificação de Derval, em 1373: um castelo de muralhas altas e torres, cercado por fosso com água; no primeiro plano, homens armados — arqueiros, besteiros e cavaleiros — sitiam a fortificação.]',
    subItems: [
      { letter: 'a', prompt: 'Cite uma função, mencionada no excerto, do palácio medieval.' },
      { letter: 'b', prompt: 'Indique dois elementos da imagem que permitam caracterizar a edificação como castelo.' },
      { letter: 'c', prompt: 'Como a ênfase militar dos castelos senhoriais se relaciona com a estrutura política dos reinos medievais?' },
    ],
    modelAnswer: [
      'Item a: a função residencial — o palácio é sobretudo moradia de rei ou de príncipe.',
      'Item b: dois entre — as muralhas e torres de defesa; o fosso com água ao redor; a presença de arqueiros, besteiros e cavaleiros armados, em cena de cerco. Todos remetem à função militar, que define o castelo.',
      'Item c: os reinos medievais eram politicamente fragmentados: o poder estava disperso entre senhores feudais que, em seus domínios, exerciam funções militares, judiciais e fiscais, ligados ao rei e entre si por laços de suserania e vassalagem. O castelo fortificado era a base desse poder local — protegia o feudo e os que viviam nele, controlava o território e servia à guerra entre senhores —, enquanto o poder do rei era limitado e dependia das alianças com a nobreza.',
    ],
    suggestedMinutes: 15,
    note: nota('H01', 2, 'A iluminura não foi reproduzida; o colchete descreve o que importa nela.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_h02', topicId: 'his_primeira_republica_vargas', subject: 'História',
    topic: 'Proclamação da República — os "bestializados" e as revoltas da Primeira República',
    prompt: 'Ao estudar a transição do Império para a República, o historiador José Murilo de Carvalho assinalou uma série de tensões entre as bases sociais e as estruturas políticas do novo regime: "Em frase que se tornou famosa, Aristides Lobo, o propagandista da República, manifestou seu desapontamento com a maneira pela qual foi proclamado o novo regime. Segundo ele, o povo, que pelo ideário republicano deveria ser protagonista dos acontecimentos, assistira a tudo bestializado, sem compreender o que se passava, julgando ver talvez uma parada militar". (Os bestializados, 1987.)',
    subItems: [
      { letter: 'a', prompt: 'O que significa a expressão "bestializado", empregada no excerto?' },
      { letter: 'b', prompt: 'Por que razão o excerto utiliza a imagem da "parada militar" para se referir à proclamação da República?' },
      { letter: 'c', prompt: 'Cite e caracterize um evento rural ou urbano que tenha exposto o cenário de tensão social das duas primeiras décadas do regime republicano.' },
    ],
    modelAnswer: [
      'Item a: atônito, espantado, passivo — o povo assistiu sem entender e sem participar. A expressão traduz o distanciamento da população em relação à mudança de regime, feita por um grupo restrito.',
      'Item b: porque a República foi proclamada por militares, liderados por Deodoro da Fonseca, num ato de tomada do poder sem participação popular: os militares eram os protagonistas e o povo, espectador, como numa parada, em que só a tropa desfila. A imagem marca o caráter militar e excludente da mudança.',
      'Item c: um entre, caracterizado e dentro de 1889–1909 — rural: Canudos (1896–1897), comunidade de sertanejos pobres liderada por Antônio Conselheiro, no sertão da Bahia, destruída pelo Exército; urbano: Revolta da Vacina (1904), no Rio, contra a vacinação obrigatória e as reformas urbanas que expulsavam os pobres do centro; Revolta da Armada (1891–1894), de oficiais da Marinha contra o governo de Floriano. Contestado (1912–1916) e Revolta da Chibata (1910) ficam fora das duas primeiras décadas pedidas.',
    ],
    suggestedMinutes: 15,
    note: nota('H02', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_h03', topicId: 'his_guerra_fria_contemporaneo', subject: 'História',
    topic: 'Hiroshima — catástrofe planejada e o início da Guerra Fria',
    prompt: '"Será verdade que só em seu maior infortúnio vemos outros seres humanos como nós mesmos? Será o infortúnio aquilo que os homens possuem em comum? No caso de Hiroshima, trata-se da catástrofe mais concentrada que já se abateu sobre os homens. Numa passagem de seu diário, o médico japonês dr. Hachiya pensa em Pompeia. Mas nem mesmo esta oferece termo de comparação. Sobre Hiroshima se abateu uma catástrofe que foi planejada e executada com a maior precisão por seres humanos. A \'natureza\' está fora do jogo." (Elias Canetti, A consciência das palavras, 1990, adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Qual a diferença entre a catástrofe de Pompeia e a de Hiroshima?' },
      { letter: 'b', prompt: 'Cite dois motivos que justifiquem a afirmação final sobre Hiroshima.' },
      { letter: 'c', prompt: 'Associe a catástrofe de Hiroshima à Guerra Fria.' },
    ],
    modelAnswer: [
      'Item a: Pompeia foi destruída por uma catástrofe natural, a erupção do Vesúvio (79 d.C.); Hiroshima, por uma ação de guerra deliberada, a bomba atômica lançada pelos EUA em 6 de agosto de 1945.',
      'Item b: dois entre — a bomba foi planejada e construída por cientistas e militares (Projeto Manhattan) e lançada por decisão do governo americano, sem nada de "natural"; o objetivo militar de forçar a rendição do Japão e abreviar a guerra no Pacífico, já vencida na Europa; o objetivo político de demonstrar o poder militar e tecnológico dos EUA, especialmente à URSS, e definir a liderança americana no pós-guerra.',
      'Item c: Hiroshima inaugura a era nuclear e é vista como o primeiro ato da Guerra Fria: a demonstração de força dirigida também à URSS levou à corrida armamentista — a bomba soviética veio em 1949 — e ao equilíbrio do terror, em que a ameaça de destruição mútua impedia o confronto direto. O horror da bomba também alimentou tratados de controle de armas e os movimentos pacifista e ambientalista.',
    ],
    suggestedMinutes: 15,
    note: nota('H03', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_h04', topicId: 'his_guerra_fria_contemporaneo', subject: 'História',
    topic: 'Fela Kuti, "No agreement" — pan-africanismo e a África pós-colonial',
    prompt: '[A prova reproduz a capa do álbum "No agreement" (Sem acordo), de 1977, do saxofonista e compositor nigeriano Fela Kuti: o músico, de torso nu, toca saxofone, cercado de palavras escritas em balões coloridos — "Black consciousness", "Total emancipation", "Decolonization", "Justice", "Freedom", "Pan-africanism", entre outras.] Suas canções trazem forte mensagem de repúdio ao passado colonial e à condição pós-colonial.\n\nA partir das mensagens da capa do álbum, responda:',
    subItems: [
      { letter: 'a', prompt: 'O que foi o Pan-africanismo?' },
      { letter: 'b', prompt: 'Como se relacionam as noções de black consciousness e total emancipation?' },
      { letter: 'c', prompt: 'Qual o significado da afirmação No agreement no cenário das sociedades africanas após as emancipações políticas?' },
    ],
    modelAnswer: [
      'Item a: movimento político e cultural surgido no fim do século XIX, entre intelectuais da diáspora africana (como W. E. B. Du Bois) e depois de líderes africanos (Kwame Nkrumah), que defendia a união, a solidariedade e a valorização dos povos africanos e afrodescendentes, contra o colonialismo europeu e, depois das independências, contra o legado colonial.',
      'Item b: a "consciência negra" é a afirmação positiva da negritude, da história e da cultura africanas, contra o racismo e a inferiorização impostos pelo colonizador; ela é condição para a "emancipação total", que vai além da independência formal: libertação política, econômica e cultural dos povos africanos e afrodescendentes.',
      'Item c: "Sem acordo" exprime a recusa e o desencanto diante da África pós-independência: a rejeição das fronteiras artificiais traçadas pelos colonizadores, das elites e ditaduras que mantiveram a exploração (o neocolonialismo), das guerras civis e da dependência econômica herdadas. É oposição crítica aos impasses que a emancipação política não resolveu.',
    ],
    suggestedMinutes: 15,
    note: nota('H04', 2, 'A capa do disco não foi reproduzida; o colchete a descreve.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_m01', topicId: 'mat_aritmetica_proporcionalidade', subject: 'Matemática',
    topic: 'Móbiles em equilíbrio — pesos, braços e equações',
    prompt: 'Um móbile matemático é uma figura que simula móbiles físicos. Ela é formada por segmentos de reta e figuras planas com valores numéricos racionais positivos, de forma a buscar um equilíbrio. Num móbile básico, um triângulo de valor x sustenta uma barra com braço esquerdo a e braço direito b; do braço a pende um círculo de valor c e do braço b, um círculo de valor d. Para ele estar em equilíbrio, os valores devem cumprir as equações x = ac + bd e ac = bd. Quando não aparecem valores para as letras a e b, ambas valem 1.\n\nUm móbile pode ser composto por diversos móbiles básicos. No exemplo da prova, o triângulo 10 sustenta à esquerda o círculo 5 e à direita o círculo 3, do qual pendem dois círculos 1: o lado direito pesa 3 + 1 + 1 = 5, igual ao esquerdo, e 10 = 5 + 5. (O valor de um ramo é o do círculo mais tudo o que pende dele.)\n\nOs móbiles I, II e III vinham desenhados na folha de respostas; descritos em palavras (todos os braços valem 1, salvo indicação):\n• Móbile I: triângulo vazio no topo. À esquerda, o círculo 10, do qual pendem o círculo 3 e um círculo vazio; do círculo 3 pendem um círculo vazio e o círculo 4. À direita, uma barra sem círculo, da qual pendem outra barra sem círculo (com dois círculos vazios) e um círculo vazio.\n• Móbile II: triângulo 912 no topo. À esquerda, um círculo vazio. À direita, uma barra sem círculo, da qual pendem (à esquerda) uma segunda barra e (à direita) um círculo vazio; da segunda barra pendem uma terceira barra e um círculo vazio; da terceira barra pendem o círculo 2n + 3 e um círculo vazio.\n• Móbile III: triângulo 70 no topo, com braços 2 (esquerda) e 5 (direita). Do braço esquerdo pende uma barra com braços 7 e 3, com um círculo vazio em cada ponta; do braço direito, uma barra com braços 2 e 3, também com um círculo vazio em cada ponta.',
    subItems: [
      { letter: 'a', prompt: 'Complete o móbile I, preenchendo as formas geométricas vazias com os valores que faltam para que ele esteja em equilíbrio.' },
      { letter: 'b', prompt: 'Determine n ∈ ℕ para que o móbile II esteja em equilíbrio.' },
      { letter: 'c', prompt: 'Complete o móbile III, preenchendo as formas geométricas vazias com os valores que faltam para que ele esteja em equilíbrio.' },
    ],
    modelAnswer: [
      'Item a: de baixo para cima. Sob o 3, o vazio equilibra o 4: vale 4; o ramo do 3 pesa 3 + 4 + 4 = 11. Sob o 10, o vazio equilibra esse ramo: vale 11; o lado esquerdo pesa 10 + 11 + 11 = 32. À direita, o círculo solto equilibra a barra dos dois vazios, que são iguais entre si: se cada um vale k, o círculo vale 2k e o lado direito pesa 4k = 32, então k = 8 e o círculo vale 16. O triângulo do topo vale 32 + 32 = 64.',
      'Item b: cada barra divide o peso ao meio. Topo 912: cada lado 456 (o círculo da esquerda vale 456). Do lado direito, a segunda barra e o círculo valem 228 cada; da segunda barra, a terceira barra e o círculo valem 114 cada; da terceira, 2n + 3 e o vazio valem 57 cada. Então 2n + 3 = 57 e n = 27.',
      'Item c: sejam x e y os círculos da barra esquerda (braços 7 e 3) e z e w os da direita (braços 2 e 3). Cada sub-móbile vale 7x + 3y e 2z + 3w, com 7x = 3y e 2z = 3w. No topo: 70 = 2(7x + 3y) + 5(2z + 3w) e 2(7x + 3y) = 5(2z + 3w), então cada parcela vale 35: 7x + 3y = 17,5 e 2z + 3w = 7. Daí 7x = 3y = 8,75, logo x = 5/4 e y = 35/12; e 2z = 3w = 3,5, logo z = 7/4 e w = 7/6.',
    ],
    suggestedMinutes: 20,
    note: nota('M01', 2, 'Os móbiles da folha de respostas foram descritos em palavras, conferidos com a ampliação do caderno.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_m02', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Probabilidade total e condicional — kits da padaria (com dado inconsistente)',
    prompt: 'Uma padaria faz parte de um movimento que pretende combater o desperdício de alimentos e vende com descontos seus produtos próximos à data de vencimento. São montados três tipos de kits: A (doces), B (salgados) e C (mistos). No momento da compra, um cliente deve indicar apenas uma preferência entre os kits A, B ou C, mas receberá um kit surpresa (A, B ou C), conforme a disponibilidade de produtos em promoção.\n\nSabendo que 40% dos consumidores preferem o kit A, 30% preferem o kit B e 40% preferem o kit C e que a probabilidade de um cliente ter a sua preferência atendida é de 80% para o kit A, 90% para o kit B e 70% para o kit C, responda:\n\n(Atenção: o enunciado foi transcrito como está na prova. As preferências somam 110%, o que é impossível para escolhas exclusivas. A banca aceitou tanto a resposta "questão impossível", com essa justificativa, quanto resoluções que normalizam os dados.)',
    subItems: [
      { letter: 'a', prompt: 'Qual a probabilidade de um cliente não ter a sua preferência atendida?' },
      { letter: 'b', prompt: 'Dois amigos fazem uma compra cada um, indicando preferências distintas entre si. Qual a probabilidade de ambos terem as suas preferências atendidas?' },
      { letter: 'c', prompt: 'Um cliente teve a sua preferência atendida. Qual a probabilidade de que ele tenha pedido o kit B?' },
    ],
    modelAnswer: [
      'Item a: primeiro, o diagnóstico: como cada cliente indica uma só preferência, os eventos são disjuntos e as probabilidades deveriam somar 1; 0,4 + 0,3 + 0,4 = 1,1. Dizer isso, com essa justificativa, já é resposta aceita. Normalizando as preferências (A = 4/11, B = 3/11, C = 4/11), que mantém as proporções do enunciado: P(não atendido) = (4 · 0,2 + 3 · 0,1 + 4 · 0,3)/11 = 2,3/11 = 23/110 ≈ 0,209 (cerca de 21%).',
      'Item b: com preferências distintas, os pares possíveis são {A, B}, {A, C} e {B, C}, com pesos proporcionais aos produtos das preferências: A·B = 12, A·C = 16, B·C = 12 (em 121 avos). P(ambos atendidos | distintas) = (12 · 0,8 · 0,9 + 16 · 0,8 · 0,7 + 12 · 0,9 · 0,7)/(12 + 16 + 12) = (8,64 + 8,96 + 7,56)/40 = 25,16/40 ≈ 0,629. Esse valor não depende da normalização: com os números brutos da prova, a razão é a mesma.',
      'Item c: P(pediu B | atendido) = (3 · 0,9)/(4 · 0,8 + 3 · 0,9 + 4 · 0,7) = 2,7/8,7 ≈ 0,310 (cerca de 31%). Também independe da normalização, porque o fator comum se cancela na divisão.',
    ],
    suggestedMinutes: 20,
    note: nota('M02', 2, 'O dado inconsistente (110%) é da prova, não da transcrição; o guia da banca registra as resoluções aceitas.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_m03', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Parábola y = x² e retas — interseção, ponto mais próximo e paralelismo',
    prompt: 'Considere a parábola P dada pela equação y = x² e a reta r dada pela equação ax + by + c = 0, onde a, b e c são constantes reais. Denote por O = (0, 0) a origem do sistema de coordenadas cartesiano Oxy.',
    subItems: [
      { letter: 'a', prompt: 'Se a = 2, b = −1 e c = 3, determine todos os pontos do plano cartesiano que pertencem, simultaneamente, à reta r e à parábola P.' },
      { letter: 'b', prompt: 'Se a = 4, b = 3 e c = −7, determine o ponto da reta r que está mais próximo de O.' },
      { letter: 'c', prompt: 'Considere três pontos A, B e C na parábola P, tais que A = (−1, 1), B pertence ao primeiro quadrante e os segmentos AB e OC são paralelos. Determine B e C de forma que a distância de B até C seja √17.' },
    ],
    modelAnswer: [
      'Item a: r: 2x − y + 3 = 0, ou y = 2x + 3. Com y = x²: x² − 2x − 3 = 0, x = 3 ou x = −1. Pontos (3, 9) e (−1, 1).',
      'Item b: o ponto mais próximo é o pé da perpendicular por O. r: 4x + 3y = 7 tem coeficiente angular −4/3; a perpendicular por O é y = (3/4)x. Substituindo: 4x + (9/4)x = 7, (25/4)x = 7, x = 28/25 e y = 21/25. Ponto (28/25, 21/25) — a distância a O é 7/5.',
      'Item c: B = (b, b²) e C = (c, c²). Inclinação de AB: (b² − 1)/(b + 1) = b − 1; de OC: c²/c = c. Paralelos: c = b − 1. Então BC = (1, b² − (b − 1)²) = (1, 2b − 1), e |BC|² = 1 + (2b − 1)² = 17, ou seja, (2b − 1)² = 16 e 2b − 1 = ±4: b = 5/2 ou b = −3/2. No primeiro quadrante, b = 5/2. Resposta: B = (5/2, 25/4) e C = (3/2, 9/4).',
    ],
    suggestedMinutes: 20,
    note: nota('M03', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2024_m04', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Corda entre hastes — y = 2^x + 2^(−x), mínimo e equação exponencial',
    prompt: 'Vamos admitir que uma corda presa nas extremidades de duas hastes paralelas e de mesma altura descreve uma curva que é dada pela equação y = 2ˣ + 2⁻ˣ. Uma representação gráfica dessa equação, limitada por duas retas verticais paralelas ao eixo Oy e onde o eixo Ox indica o solo, é dada pela figura [a curva tem forma de U, simétrica em relação ao eixo Oy, com ponto mais baixo sobre o eixo e as hastes nas duas extremidades]. A unidade de medida é o metro (m).',
    subItems: [
      { letter: 'a', prompt: 'Qual a altura mais baixa que a corda assume?' },
      { letter: 'b', prompt: 'Qual será a altura das hastes se a distância entre elas for de 3 m?' },
      { letter: 'c', prompt: 'Qual a distância entre dois pontos da corda que estão a uma altura de 4 m do solo?' },
    ],
    modelAnswer: [
      'Item a: a curva é simétrica (trocar x por −x não muda y) e o mínimo está em x = 0: y = 2⁰ + 2⁰ = 2 m. Justificativa: para t = 2ˣ > 0, t + 1/t ≥ 2, com igualdade só em t = 1.',
      'Item b: hastes simétricas, a 1,5 m do eixo: y = 2^1,5 + 2^−1,5 = 2√2 + 1/(2√2) = 2√2 + √2/4 = 9√2/4 ≈ 3,18 m.',
      'Item c: 2ˣ + 2⁻ˣ = 4. Com t = 2ˣ: t + 1/t = 4, t² − 4t + 1 = 0, t = 2 ± √3. Como (2 + √3)(2 − √3) = 1, as soluções são x = log₂(2 + √3) e x = −log₂(2 + √3). Distância: 2·log₂(2 + √3) = [log(2 + √3) − log(2 − √3)]/log 2 ≈ 3,80 m.',
    ],
    suggestedMinutes: 18,
    note: nota('M04', 2),
  },
];

export const FUVEST_2024_DIREITO_IDS = fuvest2024Discursive.map((q) => q.id);

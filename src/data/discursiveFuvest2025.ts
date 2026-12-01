// Fuvest 2025, 2ª fase, caderno de Direito: as 10 questões de Português do
// 1º dia e G01–G04, H01–H04 e M01–M04 do 2º dia. Mesmo padrão de
// discursiveFuvest2026.ts: enunciado transcrito do caderno oficial, resposta-
// modelo do CRIVO conferida com o guia de respostas esperadas da banca (que
// não é copiado), e figura de terceiros descrita no enunciado, não reproduzida.
//
// O guia de 2025 traz, em várias questões, quanto vale cada item (Português:
// 2 + 3 ou 3 + 2 pontos; G03, M03: 1 + 2 + 2). A nota está no `note` da
// questão; a correção guiada ainda pesa os itens por igual.

import type { DiscursiveQuestion } from '../types';

const D1 = 'https://www.fuvest.br/wp-content/uploads/fuvest2025_prova_2fase_dia1.pdf';
const D2 = 'https://www.fuvest.br/wp-content/uploads/fuvest2025_prova_2fase_dia2.pdf';

const dia1 = { board: 'Fuvest', year: 2025, subject: 'Português', sourceUrl: D1 } as const;
const dia2 = { board: 'Fuvest', year: 2025, sourceUrl: D2 } as const;

const nota = (codigo: string, dia: 1 | 2, extra = '') =>
  `Questão ${codigo}. Transcrita do caderno oficial da Fuvest (2ª fase, ${dia}º dia).${extra ? ` ${extra}` : ''} A resposta-modelo é do CRIVO, conferida com as respostas esperadas publicadas pela banca.`;

export const fuvest2025Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_fuvest_2025_p01', topicId: 'por_lit_modernismo',
    topic: 'Romanceiro da Inconfidência (Cecília Meireles) — anti-locus amoenus e o refrão "E as ideias"',
    prompt: 'Leia o "Romance XXI ou Das ideias", de Romanceiro da Inconfidência, de Cecília Meireles, tal como aparece na prova (três colunas, transcritas na ordem de leitura):\n\n"A VASTIDÃO desses campos. / A alta muralha das serras. / As lavras inchadas de ouro. / Os diamantes entre as pedras. / Negros, índios e mulatos. / Almocafres* e gamelas. / Os rios todos virados. / Toda revirada, a terra. / Capitães, governadores, / padres, intendentes, poetas. / Carros, liteiras douradas, / cavalos de crina aberta. / A água a transbordar das fontes. / Altares cheios de velas. / Cavalhadas. Luminárias. / Sinos. Procissões. Promessas. / Anjos e santos nascendo / em mãos de gangrena e lepra. / Finas músicas broslando** / as alfaias das capelas. / Todos os sonhos barrocos / deslizando pelas pedras. / Pátios de seixos. Escadas. / Boticas. Pontes. Conversas. / Gente que chega e que passa. / E as ideias."\n\n"(...) / Banquetes. Gamão. Notícias. / Livros. Gazetas. Querelas. / Alvarás. Decretos. Cartas. / A Europa a ferver em guerras. / Portugal todo de luto: / triste Rainha o governa! / Ouro! Ouro! Pedem mais ouro! / E sugestões indiscretas: / Tão longe o trono se encontra! / Quem no Brasil o tivera! / Ah, se D. José II / põe a coroa na testa! / Uns poucos de americanos, / por umas praias desertas, / já libertaram seu povo / da prepotente Inglaterra! / Washington. Jefferson. Franklin. / (Palpita a noite, repleta / de fantasmas, de presságios...) / E as ideias."\n\n"Doces invenções da Arcádia! / Delicada primavera: / pastoras, sonetos, liras, / — entre as ameaças austeras / de mais impostos e taxas / que uns protelam e outros negam. / Casamentos impossíveis. / Calúnias. Sátiras. Essa / paixão da mediocridade / que na sombra se exaspera. / E os versos de asas douradas, / que amor trazem e amor levam... / Anarda. Nise. Marília... / As verdades e as quimeras. / Outras leis, outras pessoas. / Novo mundo que começa. / Nova raça. Outro destino. / Planos de melhores eras. / E os inimigos atentos, / que, de olhos sinistros, velam. / E os aleives***. E as denúncias. / E as ideias."\n\n*almocafre: espécie de enxada utilizada na mineração. **broslar: decorar um tecido, utilizando fios ou ornamentos. ***aleive: acusação feita sem fundamento com o intuito de difamar; calúnia.',
    subItems: [
      { letter: 'a', prompt: 'No "Romance XXI ou Das ideias", de Romanceiro da Inconfidência, o cenário descrito contrasta com o locus amoenus, típico da poesia árcade. Transcreva um exemplo desse contraste e justifique sua escolha.' },
      { letter: 'b', prompt: 'Ao longo do "Romance XXI ou Das ideias", o verso "E as ideias" é várias vezes repetido. A partir das estrofes apresentadas, o que essa repetição indica para a composição do poema?' },
    ],
    modelAnswer: [
      'Item a: um exemplo — "Doces invenções da Arcádia! / Delicada primavera: / pastoras, sonetos, liras, / — entre as ameaças austeras / de mais impostos e taxas". O cenário bucólico dos árcades (primavera, pastoras, liras) aparece cercado pela cobrança do quinto e pela opressão fiscal: o lugar ameno é desmentido pela realidade de Vila Rica. Outro exemplo válido: a "vastidão desses campos" ao lado de "Os rios todos virados. / Toda revirada, a terra", a natureza destruída pela mineração, o oposto da paisagem idealizada.',
      'Item b: "E as ideias" funciona como refrão, quebrando a enumeração e o metro dos outros versos. A repetição insiste no elemento que atravessa tudo — o ouro, a Igreja, o fisco, os poetas —: as ideias ilustradas que chegam da Europa e da independência dos Estados Unidos (Washington, Jefferson, Franklin) e que vão desestabilizar a ordem colonial. Ela prenuncia a Inconfidência e o que vem depois: as denúncias, os processos e a morte de Tiradentes.',
    ],
    suggestedMinutes: 15,
    note: nota('01', 1, 'Pelo guia da banca, o item (a) vale 2 pontos e o (b), 3.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2025_p02', topicId: 'por_lit_modernismo',
    topic: 'Água funda (Ruth Guimarães) — do engenho à usina e a decadência de Sinhá',
    prompt: 'Trecho 1 — "O engenho é do tempo da escravatura. Seu Pedro Gomes, o morador mais antigo do lugar, ainda se lembra quando o paiol, perto da casa grande, era senzala. Antes disso, era só um rancho de tropa, na baixada, e mato virgem subindo morro. A casa grande pode-se dizer que é de ontem. Tem pouco mais de cem anos e ainda dura outros cem." (Capítulo 1)\n\nTrecho 2 — "Já viu como lagarta vira borboleta? Elas são a mesma coisa, e ao mesmo tempo não são. Cada uma é uma. Sinhá andou o caminho de diante para trás. Foi a borboleta que virou lagarta. É por isso que eu digo: ela não veio mais a Olhos D\'Água, nem em corpo, nem em espírito, nem em pensamento. O corpo não é o dela. É duma pobre velha pedideira de esmola. Ela era bonitona, inteligente, orgulhosa. Quebrava, mas não vergava. A Choca já é vergada e não endireita mais." (Capítulo 13)\n\n(Ruth Guimarães, Água funda.)',
    subItems: [
      { letter: 'a', prompt: 'No romance Água funda, a transformação do engenho em usina indica uma passagem de tempo. Explique, a partir dos excertos, como essa transformação interfere na vida dos trabalhadores da propriedade.' },
      { letter: 'b', prompt: 'Há, no romance, um paralelismo entre a conversão do engenho em usina e a transformação de Sinhá em Choquinha. Justifique essa afirmação.' },
    ],
    modelAnswer: [
      'Item a: o engenho é "do tempo da escravatura" — o paiol já foi senzala —, e a usina marca a chegada da modernização ao interior: o trabalho escravizado dá lugar ao trabalho assalariado, sob uma empresa. Para os trabalhadores, muda a relação com a terra e com o patrão: deixam de ter um senhor pessoal e passam a vender a força de trabalho, numa produção maior e mais mecanizada.',
      'Item b: os dois movimentos são paralelos, mas em sentidos opostos. A propriedade "progride": vendida a uma companhia, o engenho vira usina, mais moderna e rentável. Sinhá, a antiga dona, "anda o caminho de diante para trás": depois de uma desilusão, a mulher "bonitona, inteligente, orgulhosa" vira a Choca, velha que pede esmola. É a borboleta que vira lagarta: o progresso econômico do lugar convive com a degradação da pessoa.',
    ],
    suggestedMinutes: 12,
    note: nota('02', 1, 'Pelo guia da banca, o item (a) vale 2 pontos e o (b), 3.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2025_p03', topicId: 'por_lit_romantismo_realismo',
    topic: 'Quincas Borba (Machado de Assis) — Rubião diante do enforcamento e a missa da Abolição',
    prompt: 'Recentemente, pesquisadores identificaram a presença de Machado de Assis entre os convidados da família imperial brasileira para a missa campal realizada em comemoração à abolição da escravatura. A fotografia (Antonio Luiz Ferreira, acervo do Instituto Moreira Salles) mostra participantes da missa ocorrida no dia 17 de maio de 1888 no Campo de São Cristóvão, Rio de Janeiro, com a presença da princesa Isabel, do Conde D\'Eu e de outras celebridades do Império, além do escritor (no destaque, circulado). [Na foto, Machado aparece no palanque das autoridades, entre convidados de casaca e cartola.]\n\nObserve a fotografia e leia o trecho de Quincas Borba:\n\n"Na esquina da Rua dos Ourives deteve-o um ajuntamento de pessoas, e um préstito singular. Um homem, judicialmente trajado, lia em voz alta um papel, a sentença. Havia mais o juiz, um padre, soldados, curiosos. Mas, as principais figuras eram dois pretos. Um deles, mediano, magro, tinha as mãos atadas, os olhos baixos, a cor fula, e levava uma corda enlaçada no pescoço; as pontas do baraço iam nas mãos de outro preto. Este outro olhava para frente e tinha a cor fixa e retinta. Sustentava com galhardia a curiosidade pública. Lido o papel, o préstito seguiu pela Rua dos Ourives adiante; vinha do Aljube e ia para o Largo do Moura.\nRubião naturalmente ficou impressionado. Durante alguns segundos esteve como agora à escolha de um tílburi. Forças íntimas ofereciam-lhe o seu cavalo, umas que voltasse para trás ou descesse para ir aos seus negócios – outras que fosse ver enforcar o preto. Era tão raro ver um enforcado! Senhor, em 20 minutos está tudo findo! – Senhor, vamos tratar de outros negócios! E o nosso homem fechou os olhos, e deixou-se ir ao acaso."\n\nA relação entre a obra de Machado de Assis e a questão afro-brasileira é complexa. Ao longo do século XX, houve o que a crítica chamou de um "branqueamento" da figura desse que é considerado nosso maior escritor.',
    subItems: [
      { letter: 'a', prompt: 'A partir do trecho citado do romance Quincas Borba, é possível caracterizar o personagem Rubião como um apoiador do abolicionismo? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Explique a tensão entre a fotografia e o excerto, considerando a caracterização da sociedade brasileira do fim do século XIX, tal como representada no romance.' },
    ],
    modelAnswer: [
      'Item a: não. Diante do condenado, Rubião oscila entre a curiosidade mórbida ("Era tão raro ver um enforcado!") e a indiferença de quem tem "outros negócios" a tratar, e no fim se deixa "ir ao acaso". A morte de um homem negro é para ele um espetáculo ou um incômodo, nunca uma injustiça. Não há nenhum compromisso com a causa da liberdade.',
      'Item b: a foto mostra Machado, escritor negro, no palanque da família imperial celebrando a Abolição: presença esperada pelo prestígio dele, mas também deslocada, cercada de privilégio branco. O romance expõe a mesma sociedade por dentro: a elite que celebra a liberdade é a que assiste à violência contra os negros com desdém, movida pela conveniência e pelos negócios. A tensão é entre a imagem oficial de um Brasil que se reconcilia e a indiferença racial que persiste — e que o próprio "branqueamento" posterior de Machado repetiu.',
    ],
    suggestedMinutes: 15,
    note: nota('03', 1, 'Pelo guia da banca, o item (a) vale 2 pontos e o (b), 3. A fotografia é do acervo do IMS e não foi reproduzida; o colchete descreve o que importa nela.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2025_p04', topicId: 'por_lit_modernismo',
    topic: 'Os ratos (Dyonélio Machado) — expressionismo e o romance de 1930',
    prompt: '"(...) O Expressionismo foi uma estética que se manifestou primeiro na pintura, na segunda metade do século XIX, tendo entre seus pioneiros o pintor holandês Vincent Van Gogh (1853-1890) e o pintor norueguês Edward Munch (1863-1944). Em Van Gogh é como se o vigor das pinceladas e a violência das cores passassem a ser mais importantes do que a perfeição geométrica do desenho. Isso porque, para o expressionista, bem mais importante do que fotografar objetivamente a realidade, é expressar (daí o adjetivo expressionista) subjetivamente o choque da realidade no ser humano." (Alexandre Rodrigues Gomes, Cartografia do expressionismo na literatura de língua portuguesa, 2018.)',
    subItems: [
      { letter: 'a', prompt: 'A partir do texto, aponte dois aspectos da estética expressionista na obra Os ratos, de Dyonélio Machado. Justifique a sua escolha.' },
      { letter: 'b', prompt: 'Os traços expressionistas de Os ratos aproximam a obra dos padrões literários do chamado regionalismo de 1930? Explique.' },
    ],
    modelAnswer: [
      'Item a: dois entre — a realidade filtrada pela angústia de Naziazeno: o dia inteiro atrás de 53 mil-réis para pagar o leiteiro é narrado como pressão crescente, com distorção da percepção (o tempo que se arrasta, a cidade hostil); a opressão social e econômica do funcionário pobre, humilhado de porta em porta; a animalização, culminando no delírio noturno dos ratos que roeriam o dinheiro do leite, imagem onírica do medo; o ponto de vista subjetivo, que importa mais que o retrato objetivo da cidade.',
      'Item b: não; esses traços afastam Os ratos do padrão dominante. O romance de 1930 é sobretudo regionalista e realista (Graciliano, Jorge Amado, Rachel de Queiroz), voltado ao retrato da seca, do engenho, da luta social no campo. Os ratos é urbano e psicológico: troca o documento social pela expressão subjetiva do choque da pobreza, com clima de pesadelo — o que o torna uma obra singular no período.',
    ],
    suggestedMinutes: 12,
    note: nota('04', 1, 'Pelo guia da banca, o item (a) vale 2 pontos e o (b), 3.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2025_p05', topicId: 'por_lit_contemporanea',
    topic: 'Nós matamos o cão tinhoso! (Honwana) — anticolonialismo e a capa de Bertina Lopes',
    prompt: 'A artista plástica moçambicana Bertina Lopes (1924-2012) foi a ilustradora da 1ª edição do livro Nós matamos o cão tinhoso!, de Luís Bernardo Honwana, publicada em Moçambique em 1964. Assim como Honwana, Bertina participou da luta anticolonial dos moçambicanos contra os portugueses, e suas obras mesclam influências dos movimentos da vanguarda artística europeia do início do século XX com a iconografia africana e os acontecimentos políticos da época. [A ilustração da capa é em preto e branco: sobre fundo preto, figuras humanas brancas, alongadas e fragmentadas, feitas de traços riscados, com mãos e braços erguidos, deslocadas para a direita do quadro, como um negativo de fotografia.]\n\nCom base na imagem e na leitura do livro Nós matamos o cão tinhoso!,',
    subItems: [
      { letter: 'a', prompt: 'Exemplifique, a partir de dois contos da antologia Nós matamos o cão tinhoso!, a perspectiva assumida por essa obra sobre a luta dos moçambicanos contra o domínio colonial português.' },
      { letter: 'b', prompt: 'Aponte um aspecto da obra que se relacione com características da imagem. Justifique a sua resposta.' },
    ],
    modelAnswer: [
      'Item a: dois entre — "Nós matamos o cão tinhoso!": meninos são levados a matar um cão velho e doente, e o narrador, Ginho, se vê cúmplice de uma violência que não quer, alegoria da relação colonizador/colonizado e da violência que o sistema impõe; "Dina": no trabalho na machamba, o capataz português abusa sexualmente da filha de um trabalhador, e a humilhação expõe a violência colonial nas relações de trabalho; "As mãos dos pretos": as explicações absurdas que o menino ouve sobre a palma clara das mãos dos negros mostram o racismo naturalizado, até a resposta da mãe, que desmonta o preconceito. A perspectiva é a do colonizado, frequentemente de uma criança que aprende a opressão.',
      'Item b: um entre — o preto e branco, que traduz a sociedade partida pela linha de cor; a fragmentação dos corpos, ligada à violência física e moral contra os africanos; as mãos em destaque, que remetem a "As mãos dos pretos"; a figura em negativo, que pergunta quem é o positivo e quem o negativo na relação colonial; o deslocamento das figuras para a margem do quadro, como o não lugar do colonizado. A justificativa liga o traço visual a um conto ou ao conjunto.',
    ],
    suggestedMinutes: 15,
    note: nota('05', 1, 'Pelo guia da banca, o item (a) vale 2 pontos e o (b), 3. A ilustração não foi reproduzida; o colchete a descreve.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2025_p06', topicId: 'por_texto',
    topic: 'Variação linguística — norma idealizada versus português brasileiro; inversão sintática',
    prompt: '"Multiplicam-se as situações em que dizem, no Brasil, que vai mal a língua portuguesa. Irá mal, de fato, o vernáculo no Brasil? Claro que não. Vai muito mal a expectativa de alguns, até numerosos, sem dúvida, que, desligados da realidade da nação brasileira, desejam recuperar algo que nunca fomos e, por isso, não assumem de fato o que nos legou e lega a nossa própria história." (Rosa Virgínia Mattos e Silva, O português são dois: novas fronteiras, velhos problemas, 2004.)',
    subItems: [
      { letter: 'a', prompt: 'O texto contrapõe dois posicionamentos sobre o uso da língua portuguesa no Brasil. Quais são eles?' },
      { letter: 'b', prompt: 'Qual o efeito expressivo que a autora obtém ao optar pela inversão sintática em "irá mal, de fato, o vernáculo no Brasil"?' },
    ],
    modelAnswer: [
      'Item a: de um lado, quem diz que a língua "vai mal" no Brasil, por medi-la por uma norma idealizada, de tradição lusitana, que "nunca fomos" e que está distante do uso real; de outro, a posição da autora, que vê a língua como fenômeno dinâmico e plural e assume a variedade brasileira como produto legítimo da nossa história.',
      'Item b: a ordem direta seria "o vernáculo irá mal". Começar pelo predicado põe em destaque justamente o julgamento ("irá mal") que a autora quer contestar, e a pergunta retórica que se segue já prepara a refutação ("Claro que não"). O "de fato" reforça a dúvida sobre a afirmação alheia. A inversão serve ao argumento: expõe a tese adversária para derrubá-la em seguida.',
    ],
    suggestedMinutes: 10,
    note: nota('06', 1, 'Pelo guia da banca, o item (a) vale 3 pontos e o (b), 2.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2025_p07', topicId: 'por_sintaxe',
    topic: 'Tirinha sobre inteligência artificial — humor, crítica e adversativa em concessiva',
    prompt: '[Tirinha em três quadros, de Nanquim.] 1º quadro: um estudante sorridente, ao computador, pensa: "Fiz o trabalho usando inteligência artificial, e o professor me deu nota total!", com um "100" na tela. 2º quadro: de beca e diploma na mão, ele comemora: "Me formei com louvor usando inteligência artificial na minha monografia!". 3º quadro: numa entrevista de emprego, o rapaz, com o currículo na mão, ouve do empregador: "Suas notas são boas, mas infelizmente não temos vagas de emprego no momento!"; ao fundo, um robô ocupa uma mesa de escritório, diante de um computador.',
    subItems: [
      { letter: 'a', prompt: 'Explique de que forma humor e crítica se combinam, na tirinha, para tratar do uso da inteligência artificial na sociedade contemporânea.' },
      { letter: 'b', prompt: 'Construções adversativas e concessivas desempenham funções lógico-semânticas similares. Transforme a fala do empregador, presente no último quadro, em um período com estrutura concessiva, fazendo as alterações necessárias para que o sentido seja mantido em coerência com a tirinha.' },
    ],
    modelAnswer: [
      'Item a: o humor está na ironia da virada: a mesma inteligência artificial que deu ao estudante notas máximas e o diploma com louvor ocupa, no último quadro, a vaga que ele procurava — o robô ao fundo. A expectativa do recém-formado se quebra. A crítica é dupla: usar a IA para obter o diploma não dá formação real, e as máquinas já substituem trabalhadores humanos; o diploma sozinho não garante emprego.',
      'Item b: "Embora suas notas sejam boas, infelizmente não temos vagas de emprego no momento!" (ou: "Infelizmente não temos vagas no momento, ainda que suas notas sejam boas!"). O conectivo concessivo (embora, ainda que, mesmo que, apesar de) vai na oração das notas boas — a que estava antes do "mas" —, com o verbo no subjuntivo. Pôr o "embora" na oração das vagas inverteria a relação e tornaria a fala incoerente com a tira.',
    ],
    suggestedMinutes: 10,
    note: nota('07', 1, 'Pelo guia da banca, o item (a) vale 3 pontos e o (b), 2. A tirinha não foi reproduzida; o colchete transcreve as falas e descreve os quadros.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2025_p08', topicId: 'por_norma_culta',
    topic: 'Neologismos do futebol — personificação, metáfora e o sufixo -ância',
    prompt: '"A bola rola na língua — Valência, volância, centroavância, pressão alta e jogadores frescos. Conheça o novo vernáculo", de Ruy Castro (Folha de S.Paulo, adaptado).\n\n"Se há duas coisas que me empolgam são o futebol e a língua portuguesa. Elas se fundem e se completam na transmissão dos jogos pela televisão. Rara a semana em que não vibro com alguma contribuição à língua pelos narradores e comentaristas — e estou falando sério. O futebol é um universo dinâmico, em permanente expansão, o que obriga os profissionais do microfone a complexos malabarismos imagéticos para fazer jus a ele.\nDois desses malabarismos, hoje em vasto uso, se referem à bola. Ou ela beija a trave ou vai morrer na bochecha da rede. A imagem do beijo na trave poderia ter saído do grande Augusto dos Anjos. Quanto à bochecha da rede, imagino que, se existe, implicará também a existência de uma gengiva, úvula ou amígdala da rede.\nO que mais tenho admirado, no entanto, é o criativo uso da palavra valência para definir esta ou aquela qualidade de um jogador. Imagino que dela tenham saído as novas definições de funções em campo: a volância, referente aos volantes, e a centroavância, aos centroavantes."',
    subItems: [
      { letter: 'a', prompt: 'No segundo parágrafo, o autor trata de duas construções que vêm se destacando na narração de jogos de futebol: (i) a bola beija a trave e (ii) a bola vai morrer na bochecha da rede. Explique, valendo-se dos seus conhecimentos sobre figuras de linguagem, os processos conotativos envolvidos na formação dessas expressões.' },
      { letter: 'b', prompt: 'No último parágrafo, o autor aplica, de forma humorística, um dado esquema de sufixação. Descreva como as palavras volância e centroavância foram formadas e explique qual o significado que se pode atribuir ao sufixo.' },
    ],
    modelAnswer: [
      'Item a: as duas expressões personificam a bola, que "beija" e "morre", ações humanas. Há também metáfora: "beijar" passa a significar encostar de leve; "morrer", parar de se mover; e "bochecha", designar a lateral da rede, por semelhança com a face. "Bochecha da rede" pode ser lida como catacrese, já que o nome emprestado do rosto passa a nomear uma parte que não tinha nome próprio.',
      'Item b: partindo de "volante" e "centroavante", o autor troca o sufixo -nte (que indica o agente, quem exerce a função) por -ância, o mesmo de "valência", "constância", "elegância". O -ância forma substantivos que indicam estado ou qualidade duradoura: "volância" e "centroavância" seriam a qualidade de ser volante ou centroavante, a função convertida em atributo — daí o humor.',
    ],
    suggestedMinutes: 10,
    note: nota('08', 1, 'Pelo guia da banca, o item (a) vale 3 pontos e o (b), 2.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2025_p09', topicId: 'por_texto',
    topic: 'Campanha de coleta seletiva — imagem, palavra e a polissemia de "destino"',
    prompt: 'A composição é parte de uma campanha de incentivo à coleta seletiva promovida pela Secretaria do Meio Ambiente do Distrito Federal. Campanhas dessa natureza se valem de uma diversidade de recursos imagéticos e verbais para atrair a atenção do público-alvo e persuadi-lo a adotar novos hábitos em relação a alguma pauta de relevância social; no caso, em relação ao meio ambiente.\n\n[A peça mostra, num parque, um coco verde com olhos e, separado dele, um canudo plástico também com olhos. O texto diz: "Eles se conheceram no parque. Agora, um será RECICLADO e o outro irá para o lixo orgânico." — a palavra "reciclado" num recorte de papel rasgado. Embaixo, em letras grandes: "SEPARADOS pelo DESTINO", com o "O" final de "destino", em laranja, substituído pelo símbolo da reciclagem.]',
    subItems: [
      { letter: 'a', prompt: 'Explique como os recursos imagéticos e verbais são combinados para persuadir o público-alvo da campanha a fazer a coleta seletiva.' },
      { letter: 'b', prompt: 'Uma das estratégias para captar a atenção do público-alvo é o humor, e um dos recursos eficazes para gerar esse efeito é a polissemia. Explique como a polissemia da palavra "destino" gera efeito humorístico e capta a atenção do leitor.' },
    ],
    modelAnswer: [
      'Item a: a peça conta uma história de amor que termina: coco e canudo, personificados com olhos, "se conheceram no parque" (onde se toma água de coco de canudinho) e agora vão para lados opostos. A imagem os separa fisicamente, e o texto diz para onde vai cada um — o canudo para a reciclagem, o coco para o orgânico. A narrativa afetiva ensina a regra de descarte, e os destaques visuais ("reciclado" no papel rasgado, o símbolo da reciclagem no "O") reforçam a mensagem de que cada resíduo tem o seu lugar e cada um é responsável pelo próprio lixo.',
      'Item b: "destino" tem dois sentidos na peça. Na história do casal, é a fatalidade que separa os amantes, como num melodrama; na coleta seletiva, é o encaminhamento final de cada resíduo. O humor nasce de tratar o descarte do lixo como tragédia romântica, e o símbolo da reciclagem no "O" de "destino" amarra o segundo sentido, o que importa para a campanha.',
    ],
    suggestedMinutes: 10,
    note: nota('09', 1, 'Pelo guia da banca, o item (a) vale 3 pontos e o (b), 2. A peça da campanha não foi reproduzida; o colchete transcreve o texto e descreve a imagem.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2025_p10', topicId: 'por_texto',
    topic: 'Entrevista de Ailton Krenak — "necropolítica" e "jogar pérolas aos porcos"',
    prompt: 'Fragmento de entrevista do escritor e ativista socioambiental Ailton Krenak à jornalista Carol Macário (UOL, adaptado):\n\n"Dados estatísticos são importantes para entender que metade das pessoas que votam no Brasil acreditam em fake news. Acreditam que está tudo bem na Amazônia e que quem atrapalha são as ONGs. Eu penso: será que essas pessoas são tão ignorantes que não são capazes de ver o que está acontecendo lá?\nNão, elas não são. Porque elas não querem. Elas são negacionistas. A gente não pode ser ingênuo de achar que as pessoas estão querendo uma informação para que então possam mudar de ideia.\nPor isso que eu acho que a ideia de combater deveria ser questionada. Em vez de jogar pérolas para os porcos, a gente deveria descobrir as camadas resilientes da sociedade e trabalhar com elas.\nQuem sabe é possível identificar, na complexa sociedade moderna, os campos de resiliência social e investir neles. Seria uma comunicação pacífica e empática, para a gente ampliar o campo do conhecimento e não perder tempo com baixaria.\nA gente precisa experimentar um outro fluir da vida. Porque a própria ideia de combater é uma ideia engajada na necropolítica. Quando a gente convoca uns aos outros ao combate, nós estamos aderindo à narrativa necropolítica. Porque o combate pressupõe um vencedor e um vencido.\nA ideia da expressão embate é menos violenta do que combate, porque você pode experimentar uma situação onde as ideias estão em questão. Conceitos, ideias e narrativas são embates. Quando a gente vai para esse lugar do combate, a gente já está armado até os dentes. A gente não ouve o outro e nem o outro vê. É no escuro, na treva."',
    subItems: [
      { letter: 'a', prompt: 'Levando-se em consideração os elementos presentes na formação da palavra "necropolítica" e os argumentos utilizados no texto, explique por que "a ideia de combater é uma ideia engajada na necropolítica".' },
      { letter: 'b', prompt: 'Em sua fala, Ailton Krenak utiliza a expressão "jogar pérolas para os porcos". De acordo com o texto, a que se referem as palavras "pérolas" e "porcos"?' },
    ],
    modelAnswer: [
      'Item a: "necropolítica" junta o elemento grego necro- ("morte") a "política": é a política da morte. Para Krenak, combater pressupõe "um vencedor e um vencido", quem chega "armado até os dentes" para eliminar o adversário, sem ouvi-lo. Levar o debate de ideias para o combate é adotar a mesma lógica de aniquilação do outro — por isso ele propõe o "embate", em que as ideias se confrontam sem que as pessoas precisem ser vencidas.',
      'Item b: as "pérolas" são as informações e os dados valiosos que se oferecem no debate; os "porcos" são os negacionistas, que, segundo o texto, não querem a informação e por isso não reconhecem o valor dela. Insistir em convencê-los é desperdício: melhor investir nas "camadas resilientes" da sociedade.',
    ],
    suggestedMinutes: 10,
    note: nota('10', 1, 'Pelo guia da banca, o item (a) vale 3 pontos e o (b), 2.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_g01', topicId: 'geo_fisica_brasil', subject: 'Geografia',
    topic: 'Calçada do Lorena — a Serra do Mar e a ligação de São Paulo ao porto',
    prompt: '"Resiste, ainda, em meio à densa vegetação do local, a Calçada construída em 1792, com curioso traçado em ziguezague e calçamento com laje de pedra, técnica de pavimentação que veio assegurar o trânsito permanente de tropas de muares. Situada entre o rio das Pedras e o rio Cubatão, trecho mais árduo da ligação de São Paulo com o Porto de Cubatão, essa estrada destinava-se a dar escoamento aos produtos das terras interiores. A iniciativa da sua construção coube ao governador da capitania de São Paulo, entre 1788 e 1798, tendo sua execução ficado a cargo do Real Corpo de Engenheiros. A obra ficou conhecida por Calçada do Lorena, empreendimento que assinalou o início da constituição de uma infraestrutura destinada a colocar São Paulo no comércio internacional. Essa Calçada veio romper o isolamento em que se encontravam os paulistas devido às péssimas ligações com o litoral." (Revista do IEB, adaptado.)\n\n[Mapa "Os caminhos mais usados entre a capital e o litoral" (Revista Pesquisa Fapesp): de São Paulo, no planalto, até Santos e Cubatão, no litoral, aparecem a Calçada do Lorena, a Rodovia Caminho do Mar, a Rodovia Anchieta e a Rodovia dos Imigrantes, todas descendo o trecho entre a represa Billings e a baixada.]\n\nA partir do texto e da figura, responda:',
    subItems: [
      { letter: 'a', prompt: 'Qual a principal estrutura do meio físico que teve de ser vencida durante a construção da Calçada do Lorena?' },
      { letter: 'b', prompt: 'Indique um produto e um destino quanto ao comércio internacional. Justifique a construção da obra do ponto de vista da formação territorial.' },
      { letter: 'c', prompt: 'Explique um fator da natureza que dificultou a construção da obra e um fator social que ajudou a viabilizá-la.' },
    ],
    modelAnswer: [
      'Item a: a escarpa da Serra do Mar, o degrau de cerca de 800 m entre o planalto paulista e a baixada santista.',
      'Item b: o açúcar (e, em menor medida, o ouro), destinado ao mercado europeu, via Portugal. A obra se justifica porque o planalto, onde ficava São Paulo e a produção do interior, estava isolado do litoral; ligar a capitania ao porto de Santos, pelo de Cubatão, integrou São Paulo ao comércio atlântico e organizou o território em torno desse eixo de exportação.',
      'Item c: fator natural, um entre — a alta declividade e o desnível da escarpa; as chuvas abundantes e a umidade da encosta, que causam deslizamentos e erosão; os muitos rios a transpor; a mata densa. Fator social — o trabalho de pessoas escravizadas, que forneceu a mão de obra da construção (sob direção do Real Corpo de Engenheiros).',
    ],
    suggestedMinutes: 18,
    note: nota('G01', 2, 'O mapa não foi reproduzido; o colchete descreve o que mostra.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_g02', topicId: 'geo_economica_brasil', subject: 'Geografia',
    topic: 'Rodovia Rio–Santos — integração nacional na ditadura e os quilombolas do litoral',
    prompt: '"A rodovia Rio-Santos, trecho da BR-101, foi construída ao longo da região litorânea paulista e sul-fluminense como parte de um projeto nacional vigente e imposto naquele período. Desde então, uma série de empreendimentos foram instalados, como a Usina Nuclear de Angra dos Reis (RJ) e o Porto e Terminal Almirante Barroso da Petrobrás (SP). O discurso de que a Rio-Santos estaria favorecendo uma região praticamente desabitada também está presente nas publicações oficiais do Ministério dos Transportes. Na Biblioteca Nacional, é possível ter acesso a uma publicação, elaborada em 1973 na Escola Superior de Guerra, que caracteriza a Rio-Santos como rodovia com aspectos pioneiros de colonização." (Marina de Mello Fontanelli, Revista Tempos Históricos, 2018, adaptado.)\n\n[Mapa "Localização de comunidades quilombolas em Ubatuba (SP), Paraty, Angra dos Reis e Rio de Janeiro (RJ)" (IBGE, Censo 2022): ao longo do traçado da Rio–Santos, de Ubatuba ao Rio de Janeiro, aparecem dezenas de pontos vermelhos de comunidades quilombolas, muitos colados à rodovia.]\n\nRelacione o excerto e o mapa para responder:',
    subItems: [
      { letter: 'a', prompt: 'Cite um aspecto econômico atrativo no eixo considerado.' },
      { letter: 'b', prompt: 'Explique um impacto cultural negativo da construção da rodovia.' },
      { letter: 'c', prompt: 'Aponte e explique um aspecto do contexto histórico no qual ocorreu a construção da rodovia em questão.' },
    ],
    modelAnswer: [
      'Item a: um entre — o turismo, pela paisagem de praias, baías e Mata Atlântica entre Ubatuba, Paraty e Angra; a ligação entre o litoral paulista e o sul-fluminense e entre os portos de Santos e do Rio; a instalação de grandes empreendimentos de energia (usinas nucleares, terminal da Petrobras).',
      'Item b: a rodovia trouxe especulação imobiliária e loteamentos de veraneio sobre terras ocupadas por quilombolas, caiçaras e indígenas, que foram pressionados a vender ou expulsos. O discurso oficial de região "praticamente desabitada" ignorava esses povos — o mapa mostra dezenas de quilombos ao longo do eixo —, e a perda do território desorganizou modos de vida ligados à pesca, à roça e às festas tradicionais.',
      'Item c: a obra é da ditadura militar, no início dos anos 1970, e integra o projeto de "integração nacional" do período do "milagre econômico": grandes obras de infraestrutura (rodovias, usinas, portos) financiadas com crédito externo farto, sob uma visão geopolítica de ocupar e controlar o território, formulada na Escola Superior de Guerra — por isso a rodovia é descrita como "pioneira de colonização".',
    ],
    suggestedMinutes: 18,
    note: nota('G02', 2, 'O mapa do IBGE não foi reproduzido; o colchete descreve o que mostra.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_g03', topicId: 'geo_geopolitica_regional', subject: 'Geografia',
    topic: 'República Democrática do Congo — minérios, conflitos e subdesenvolvimento',
    prompt: '"Desde o período colonial, a exploração de minérios é o motor da economia da República Democrática do Congo (RDC). Atualmente, a mineração contribui com 80% das receitas de exportação e alimenta um forte crescimento do PIB, de acordo com o Banco Mundial. No entanto, a RDC enfrenta problemas com a flutuação dos preços mundiais dos minérios, assim como outros países cuja economia é baseada no setor primário. Com um PIB per capita de 1.143 dólares em 2019, a população está entre as mais pobres do planeta. A esperança de vida atinge pico aos 60 anos e apenas um terço das famílias tem acesso à água potável. Nas atividades de mineração, os trabalhadores recebem de 1 a 2 dólares por dia, havendo o risco de intoxicação e o trabalho infantil nas minas. Os problemas continuam com os mercados clandestinos de minérios, que financiam conflitos internos e o aumento da violência na região." (Atlas Géopolitique Mondial, 2022, adaptado.)\n\n[Figura 1, mapa "Exploração de minérios e conflitos na RDC, 2020": áreas de mineração de ouro, minas de diamante, região de estanho, cobre e cobalto no sul, zonas em que a mineração é proibida por segurança ou proteção ambiental, e uma faixa de conflitos e ataques de milícias no leste do país. Figura 2, gráfico de incidentes notificados no leste da RDC entre novembro de 2018 e dezembro de 2019: a maior categoria é a de incidentes ligados à exploração de minério (cerca de 190), seguida de atos de violência de grupos armados (cerca de 125), trabalho infantil (cerca de 60) e, em números menores, problemas ambientais, corrupção ou fraude, bloqueio de estradas e outros.]\n\nCom base no texto, nas figuras e em seus conhecimentos, responda:',
    subItems: [
      { letter: 'a', prompt: 'Cite um dos recursos minerais cuja exploração está ligada a conflitos na RDC.' },
      { letter: 'b', prompt: 'Aponte duas razões para os incidentes indicados no gráfico.' },
      { letter: 'c', prompt: 'Explique duas razões pelas quais a RDC apresenta um baixo nível de desenvolvimento socioeconômico apesar das riquezas minerais encontradas.' },
    ],
    modelAnswer: [
      'Item a: um entre — ouro, diamante, estanho (cassiterita), coltan (tântalo), cobalto, cobre.',
      'Item b: duas entre — a exploração ilegal e o contrabando de minérios, que financiam milícias e grupos armados; a ausência de controle do Estado no leste do país, inclusive nas áreas em que a mineração é proibida; as condições de trabalho sem segurança, com intoxicação e trabalho infantil; a disputa armada pelo controle das minas.',
      'Item c: duas entre — a economia primário-exportadora, dependente do preço internacional dos minérios, que oscila e deixa o país vulnerável; a renda concentrada em poucos grupos que controlam a produção (e no lucro de empresas estrangeiras), sem se converter em salários, infraestrutura e serviços — os mineiros ganham de 1 a 2 dólares por dia; os conflitos armados e a corrupção, que desviam recursos e impedem investimentos em saúde, água e educação; a herança colonial de economia montada para exportar matéria-prima.',
    ],
    suggestedMinutes: 18,
    note: nota('G03', 2, 'Pelo guia da banca, o item (a) vale 1 ponto e o (b), 2. Mapa e gráfico não foram reproduzidos; o colchete descreve o que mostram, com valores aproximados.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_g04', topicId: 'geo_globalizacao_economica', subject: 'Geografia',
    topic: 'Acordo China–Irã — sanções, comércio e interesses geopolíticos chineses',
    prompt: '"China e Irã estabeleceram acordos econômicos e estratégicos há um ano, reforçando compromissos comerciais em função da Nova Rota da Seda. Segundo o pacto, a China investiria bilhões de dólares no Irã, em setores de petróleo, gás e petroquímica, no sistema de transporte e na infraestrutura fabril. Em troca, a China seria favorecida na compra de petróleo, gás e petroquímicos do Irã, por meio de descontos e outras vantagens econômicas. O acordo permite contornar o sistema dolarizado de pagamentos bancários, controlado pelos Estados Unidos, bem como os embargos implementados contra o Irã. O pacto entre China e Irã também prevê a aproximação deste com a Arábia Saudita, mediada pela China. Em paralelo, cabe destacar o ingresso recente nos BRICS do Irã, Arábia Saudita, Emirados Árabes e Egito, que estabeleceram uma estratégia geopolítica em relação aos EUA e à União Europeia. Em conjunto, essas ações movimentam o eixo geopolítico para a porção mais oriental do globo." (Carto, Le monde en cartes, n. 63, 2021, adaptado.)\n\n[Infográfico "Relações comerciais entre China e Irã", de 1995 a 2018, em bilhões de dólares, com a linha do tempo das sanções: em 1995 os EUA impõem embargo comercial e financeiro ao Irã; em 2006, 2008 e 2010 vêm novas sanções internacionais, e as exportações nos dois sentidos crescem até o pico de 2011–2014; em 2015, com o acordo nuclear, e 2016, com o fim das sanções, o comércio cai; em 2018 os EUA saem do acordo e retomam as sanções.]\n\nRelacione o infográfico com o texto para responder:',
    subItems: [
      { letter: 'a', prompt: 'Por que o pacto entre China e Irã ameniza as sanções econômicas que ocorrem desde 1995?' },
      { letter: 'b', prompt: 'Considerando as relações comerciais entre China e Irã, cite uma razão para o fortalecimento das exportações e uma razão para a diminuição destas entre os dois países.' },
      { letter: 'c', prompt: 'Para além do fornecimento de gás e petróleo do Irã, cite dois interesses geopolíticos da China em reforçar o acordo com o país iraniano.' },
    ],
    modelAnswer: [
      'Item a: porque dá ao Irã um grande comprador e investidor fora do alcance das sanções ocidentais: o comércio pode ser feito em moedas locais, contornando o sistema financeiro dolarizado do qual o Irã foi excluído, e os investimentos chineses em energia e infraestrutura, ligados à Nova Rota da Seda, reduzem o isolamento econômico e político do país.',
      'Item b: fortalecimento — as sanções de 2006, 2008 e 2010 afastaram os parceiros ocidentais, e a China ocupou o espaço deixado por eles, comprando petróleo e vendendo manufaturados. Diminuição — com o acordo nuclear de 2015 e a suspensão das sanções em 2016, o Irã voltou a negociar com a Europa e outros parceiros, e a fatia chinesa caiu (e a retomada das sanções americanas em 2018 também deprimiu o comércio).',
      'Item c: dois entre — a posição estratégica do Irã no Estreito de Ormuz, por onde passa cerca de 20% do petróleo mundial; o Irã como corredor terrestre e marítimo da Nova Rota da Seda, com fronteiras com a Ásia Central, o Cáucaso e o Oriente Médio e saída ao Cáspio e ao Mar Arábico; ampliar a influência chinesa no Oriente Médio, inclusive como mediadora entre Irã e Arábia Saudita; fortalecer um bloco (BRICS ampliado) que reduza a hegemonia dos EUA e do dólar.',
    ],
    suggestedMinutes: 18,
    note: nota('G04', 2, 'O infográfico não foi reproduzido; o colchete descreve a linha do tempo e a tendência dos valores.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_h01', topicId: 'his_idade_media', subject: 'História',
    topic: 'Crise do século XIV e caça às bruxas — Silvia Federici',
    prompt: '"As coisas mudaram drasticamente logo que o controle das mulheres sobre a reprodução começou a ser percebido como uma ameaça à estabilidade econômica e social, tal como ocorreu no período subsequente à catástrofe demográfica produzida pela Peste Negra, a praga apocalíptica que, entre 1347 e 1352, destruiu mais de um terço da população europeia. Depois da disseminação da praga, os aspectos sexuais da heresia adquiriram maior importância em sua perseguição. Coincidindo com este processo, que marcou a transição da perseguição à heresia para a caça às bruxas, a figura do herege se tornou, cada vez mais, a de uma mulher, de forma que, no início do século XV, a bruxa se transformou no principal alvo de perseguição aos hereges." (Silvia Federici, Calibã e a bruxa, 2017, adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'O que fez com que as mulheres se tornassem os principais alvos da perseguição às heresias?' },
      { letter: 'b', prompt: 'Cite dois elementos da crise do século XIV mencionados no excerto.' },
      { letter: 'c', prompt: 'Indique qual foi a principal instituição responsável pela condenação das heresias e explique seu papel na chamada "caça às bruxas".' },
    ],
    modelAnswer: [
      'Item a: segundo a autora, o controle que as mulheres exerciam sobre a reprodução (contracepção, aborto, saberes sobre o parto) passou a ser visto como ameaça depois da Peste Negra, quando a população despencou e a força de trabalho ficou escassa. Perseguir a mulher como herege — e depois como bruxa — foi uma forma de retirar dela o controle do próprio corpo e submeter a reprodução aos interesses econômicos e sociais.',
      'Item b: a Peste Negra (1347–1352) e a catástrofe demográfica que ela causou, com a morte de mais de um terço da população europeia.',
      'Item c: a Igreja Católica, por meio do Tribunal do Santo Ofício (a Inquisição). Ela investigava, acusava, julgava e condenava as mulheres tidas como feiticeiras, entregando-as ao poder secular para a execução, muitas vezes na fogueira, por considerá-las um desvio das normas religiosas e morais da Igreja.',
    ],
    suggestedMinutes: 15,
    note: nota('H01', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_h02', topicId: 'his_brasil_colonia', subject: 'História',
    topic: 'Albert Eckhout — Brasil holandês e o olhar europeu sobre tupis e tapuias',
    prompt: 'As imagens são reproduções de pinturas de Albert Eckhout, um artista holandês que viveu no nordeste do Brasil no século XVII. [(I) "Mulher Tupi", 1641: mulher com um tecido branco da cintura aos joelhos, uma criança no colo e um cesto na cabeça, junto a uma bananeira; ao fundo, uma plantação organizada em linhas e uma casa de fazenda. (II) "Mulher Tapuia", 1641: mulher nua, coberta só por folhas, segurando uma mão humana decepada e com um pé humano no cesto às costas; ao fundo, paisagem de mata e rio sem sinal de ocupação europeia, com um cão a seus pés.]',
    subItems: [
      { letter: 'a', prompt: 'Cite um fator que explique a presença de Eckhout no Brasil.' },
      { letter: 'b', prompt: 'Mencione dois elementos na imagem (I) que indiquem a presença de padrões europeus.' },
      { letter: 'c', prompt: 'Indique dois aspectos constantes na imagem (II) que caracterizem a mulher tapuia como "selvagem".' },
    ],
    modelAnswer: [
      'Item a: a ocupação holandesa do Nordeste açucareiro pela Companhia das Índias Ocidentais (1630–1654). Eckhout veio na comitiva de Maurício de Nassau, governador do Brasil holandês a partir de 1637, encarregado de registrar para os europeus a terra, a natureza e os povos da colônia.',
      'Item b: dois entre — o tecido que cobre o corpo da cintura aos joelhos, segundo o pudor cristão; a plantação ordenada e a casa ao fundo, que mostram a organização europeia do cultivo; a bananeira, planta trazida pelos colonizadores; os objetos de uso doméstico. A mulher tupi aparece como indígena "aldeada", integrada à ordem colonial.',
      'Item c: dois entre — a referência ao canibalismo, com a mão e o pé humanos decepados; o corpo nu, coberto só por folhas; a paisagem selvagem, sem nenhuma marca da ação europeia. A tapuia representa o indígena não submetido, que o olhar colonial classifica como bárbaro.',
    ],
    suggestedMinutes: 15,
    note: nota('H02', 2, 'As pinturas não foram reproduzidas; o colchete descreve o que mostram.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_h03', topicId: 'his_republica_liberal_atual', subject: 'História',
    topic: 'Ditadura militar — "Pesadelo" (MPB4, 1972), censura e resistência',
    prompt: 'Analise a letra da canção "Pesadelo", composta por Maurício Tapajós e Paulo César Pinheiro, que integrou o disco "Cicatrizes", do grupo MPB4:\n\n"Quando um muro separa uma ponte une / Se a vingança encara o remorso pune / Você vem me agarra, alguém vem me solta / Você vai na marra, ela um dia volta / E se a força é tua ela um dia é nossa / Olha o muro, olha a ponte, olha o dia de ontem chegando / Que medo você tem de nós, olha aí // Você corta um verso, eu escrevo outro / Você me prende vivo, eu escapo morto / De repente olha eu de novo / Perturbando a paz, exigindo o troco / Vamos por aí eu e meu cachorro / Olha um verso, olha o outro / Olha o velho, olha o moço chegando / Que medo você tem de nós, olha aí!"\n\nConsiderando que a canção foi composta em 1972, durante a ditadura militar,',
    subItems: [
      { letter: 'a', prompt: 'Identifique qual é o protagonista chamado de "você" na letra da canção.' },
      { letter: 'b', prompt: 'Cite duas reivindicações apresentadas na letra da canção.' },
      { letter: 'c', prompt: 'Justifique os títulos dados ao disco e à canção.' },
    ],
    modelAnswer: [
      'Item a: o regime militar e seus agentes — os censores, a polícia política, os governantes da ditadura.',
      'Item b: duas entre, com o verso que as sustenta — fim da censura e liberdade de expressão ("Você corta um verso, eu escrevo outro"); fim das prisões arbitrárias ("Você vem me agarra, alguém vem me solta"); fim da tortura e dos assassinatos de presos políticos ("Você me prende vivo, eu escapo morto"); reparação ("exigindo o troco"); retorno da democracia e do poder ao povo ("E se a força é tua ela um dia é nossa").',
      'Item c: "Pesadelo" nomeia a experiência de viver sob o autoritarismo, com medo e violência — e, do ponto de vista do regime, a resistência que não se cala ("Que medo você tem de nós"). "Cicatrizes" remete às marcas deixadas pela repressão: tortura, exílio, censura, mortes, feridas que permanecem mesmo quando o golpe passa.',
    ],
    suggestedMinutes: 15,
    note: nota('H03', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_h04', topicId: 'his_imperialismo_guerras', subject: 'História',
    topic: 'Imperialismo — propaganda do sabão Pears, racismo científico e a África do Sul',
    prompt: 'A imagem apresentada é uma propaganda vitoriana de sabão (Pears\' Soap). [Em dois quadros redondos, um menino branco dá banho num menino negro numa banheira; no segundo quadro, depois do banho, o corpo do menino negro saiu branco, e só o rosto continua negro, enquanto ele se olha num espelho. Os dizeres falam no sabão "incomparável para as mãos e a pele".] Ao analisá-la, Anne McClintock, historiadora zimbabuense-sul-africana, afirma que, no espelho do menino branco, "o menino negro testemunha seu destino predeterminado de metamorfose imperial, mas continua um híbrido racial passivo, parte branco, parte negro, levado à beira da civilização pelos fetiches mercantis gêmeos do sabão e do espelho". (Couro imperial, 2010.)\n\nA partir da análise da imagem e da leitura do excerto, responda:',
    subItems: [
      { letter: 'a', prompt: 'Qual o fundamento pseudo-científico usado para justificar a eficácia do produto propagandeado?' },
      { letter: 'b', prompt: 'Qual o significado das expressões "metamorfose imperial" e "híbrido racial passivo"?' },
      { letter: 'c', prompt: 'Cite e explique um fator de tensão entre duas nações europeias que participaram da colonização da África do Sul.' },
    ],
    modelAnswer: [
      'Item a: o racismo científico e a eugenia do século XIX, que hierarquizavam as "raças" e associavam a brancura à limpeza e à civilização. O sabão que "branqueia" o menino é a alegoria dessa ideia: ser negro aparece como sujeira a ser lavada.',
      'Item b: "metamorfose imperial" é a transformação que o império promete aos povos colonizados — torná-los "civilizados" pelos produtos e valores europeus. "Híbrido racial passivo" é o resultado incompleto e subordinado: o menino fica meio branco, meio negro, sem ação própria, transformado pelo outro; a expressão denuncia a hierarquia racista em que o africano nunca chega à igualdade.',
      'Item c: um entre — a disputa entre britânicos e bôeres (colonos de origem holandesa, com franceses huguenotes): a Grã-Bretanha tomou a Colônia do Cabo e aboliu a escravidão (1834), o que levou os bôeres à Grande Jornada para o interior; a descoberta de diamantes e de ouro no Transvaal e em Kimberley, no fim do século XIX, levou às Guerras dos Bôeres (1880–1881 e 1899–1902), vencidas pelos britânicos.',
    ],
    suggestedMinutes: 15,
    note: nota('H04', 2, 'A propaganda não foi reproduzida; o colchete descreve a imagem.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_m01', topicId: 'mat_equacoes', subject: 'Matemática',
    topic: 'Sistema linear — três promoções de papelaria',
    prompt: 'Uma papelaria oferece três diferentes promoções:\n• Promoção I: 2 cadernos de capa dura + 1 caixa de lápis de cor + 1 conjunto de canetas, por R$ 86,00.\n• Promoção II: 3 cadernos de capa dura + 3 caixas de lápis de cor + 3 conjuntos de canetas, por R$ 174,00.\n• Promoção III: 3 cadernos de capa dura + 2 caixas de lápis de cor + 2 conjuntos de canetas, por R$ 142,00.\n\nCom base nessas informações, responda:',
    subItems: [
      { letter: 'a', prompt: 'Escreva um sistema de três equações cujas incógnitas C, L e N representam, respectivamente, os preços do caderno de capa dura, da caixa de lápis de cor e do conjunto de canetas.' },
      { letter: 'b', prompt: 'Considerando apenas as promoções II e III, qual é a soma dos preços da caixa de lápis de cor e do conjunto de canetas?' },
      { letter: 'c', prompt: 'A soma dos preços da caixa de lápis de cor e do conjunto de canetas é a mesma nas três promoções e o valor dessa soma depende do preço do caderno de capa dura. Suponha que, em apenas duas das promoções, o preço do caderno de capa dura seja o mesmo, sendo esse preço maior que a soma dos preços da caixa de lápis de cor e do conjunto de canetas. Nessas condições, quais promoções possuem o mesmo preço para o caderno de capa dura?' },
    ],
    modelAnswer: [
      'Item a: 2C + L + N = 86; 3C + 3L + 3N = 174; 3C + 2L + 2N = 142.',
      'Item b: seja K = L + N. A promoção II dá 3C + 3K = 174, ou seja, C + K = 58; a III dá 3C + 2K = 142. Multiplicando a primeira por 3 (3C + 3K = 174) e subtraindo a segunda: K = 32. A soma é R$ 32,00 (e o caderno sairia a R$ 26,00). O sistema completo não tem solução única: L + N aparece sempre junto, então as três equações só determinam C e K — e, com as três, são incompatíveis, como mostra o item (c).',
      'Item c: com K igual nas três, o preço do caderno em cada promoção é C(I) = (86 − K)/2, C(II) = 58 − K e C(III) = (142 − 2K)/3. Igualando aos pares: I e II dão 86 − K = 116 − 2K, K = 30 e C = 28, mas 28 < 30 (descarta); II e III dão 174 − 3K = 142 − 2K, K = 32 e C = 26 < 32 (descarta); I e III dão 258 − 3K = 284 − 4K, K = 26 e C = 30 > 26, e a II daria 58 − 26 = 32, diferente. Resposta: promoções I e III (caderno a R$ 30,00, com L + N = R$ 26,00).',
    ],
    suggestedMinutes: 18,
    note: nota('M01', 2, 'A tabela da prova foi transcrita como lista.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_m02', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Probabilidade condicional — risco relativo de doença por exposição química',
    prompt: 'O risco relativo (RR) é um termo estatístico utilizado para comparar as probabilidades condicionais de um determinado evento ocorrer, dado que um grupo está exposto a determinado fenômeno, enquanto outro não está exposto a esse mesmo fenômeno. Em termos matemáticos, RR = P(evento | exposto) / P(evento | não exposto).\n\nUm grupo de pessoas foi exposto, durante um longo período de tempo, a um determinado agente químico que pode representar um fator de risco para uma determinada doença. Outro grupo de pessoas não sofreu essa exposição. Em ambos os grupos, houve indivíduos que desenvolveram essa doença e outros não:\n• Expostas: 500 com a doença, 300 sem a doença, total 800.\n• Não expostas: 100 com a doença, 23.100 sem a doença, total 23.200.\n• Total: 600 com a doença, 23.400 sem a doença, total 24.000.\n\nCom base nesses dados, qual é a estimativa para',
    subItems: [
      { letter: 'a', prompt: 'a probabilidade de que um indivíduo qualquer desenvolva a doença?' },
      { letter: 'b', prompt: 'a probabilidade de que um indivíduo tenha sido exposto, dado que desenvolveu a doença?' },
      { letter: 'c', prompt: 'o risco relativo de que um indivíduo desenvolva a doença, dado que foi exposto ao agente químico?' },
    ],
    modelAnswer: [
      'Item a: P(doença) = 600/24.000 = 1/40 = 0,025 (2,5%).',
      'Item b: o espaço se restringe aos 600 doentes, dos quais 500 foram expostos: P(exposto | doença) = 500/600 = 5/6 ≈ 0,833 (83,3%).',
      'Item c: P(doença | exposto) = 500/800 = 0,625; P(doença | não exposto) = 100/23.200 = 1/232. RR = 0,625 ÷ (1/232) = 0,625 · 232 = 145. Um exposto tem 145 vezes o risco de um não exposto.',
    ],
    suggestedMinutes: 15,
    note: nota('M02', 2, 'A tabela da prova foi transcrita como lista.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_m03', topicId: 'mat_sequencias_matrizes', subject: 'Matemática',
    topic: 'Padrões numa tabela — soma e diferença dos produtos das diagonais',
    prompt: 'Após uma proposta de atividade de uma professora que incentivava estudantes de sua turma a explorar, em uma tabela numérica, o pensamento matemático por meio de atividades investigativas, a turma percebeu diversos padrões interessantes. Considere uma tabela com 10 colunas, em que os números naturais estão dispostos sequencialmente a partir da primeira linha (1 a 10 na primeira linha, 11 a 20 na segunda, 21 a 30 na terceira, e assim por diante). Nessa tabela, a professora destacou um retângulo 2 × 2 formado pelos números 6 e 7 (primeira linha) e 16 e 17 (segunda linha).\n\nPosteriormente, definiu como S a soma dos elementos do retângulo e como D o módulo da diferença do produto dos elementos das diagonais. Para o retângulo destacado, temos: S = 6 + 7 + 16 + 17 = 46 e D = |7 × 16 − 6 × 17| = |112 − 102| = 10. Se esse retângulo for deslocado uma coluna para a direita, teremos S = 50, e se for deslocado uma linha para baixo, teremos S = 86.',
    subItems: [
      { letter: 'a', prompt: 'Se o retângulo destacado da tabela for deslocado n linhas para baixo, qual será o valor de S?' },
      { letter: 'b', prompt: 'Se o retângulo destacado da tabela for deslocado n linhas para baixo, qual será o valor de D?' },
      { letter: 'c', prompt: 'Considere agora que a tabela foi construída com n colunas, sendo n ≥ 2. Qual é o valor de D para um retângulo cujo menor elemento é k, com k ≠ pn (p ∈ ℕ)?' },
    ],
    modelAnswer: [
      'Item a: descer uma linha soma 10 a cada um dos quatro números. Descendo n linhas: S = (6 + 10n) + (7 + 10n) + (16 + 10n) + (17 + 10n) = 46 + 40n (confere com n = 1: 86).',
      'Item b: D = |(7 + 10n)(16 + 10n) − (6 + 10n)(17 + 10n)| = |(112 + 230n + 100n²) − (102 + 230n + 100n²)| = |112 − 102| = 10. D não muda: vale 10 para qualquer n.',
      'Item c: com n colunas, o retângulo de menor elemento k é formado por k e k + 1 numa linha e k + n e k + n + 1 na de baixo (a condição k ≠ pn garante que k não está na última coluna, então k + 1 fica na mesma linha). D = |(k + 1)(k + n) − k(k + n + 1)| = |k² + kn + k + n − k² − kn − k| = n. D é o número de colunas.',
    ],
    suggestedMinutes: 18,
    note: nota('M03', 2, 'Pelo guia da banca, o item (a) vale 1 ponto e os itens (b) e (c), 2 cada. A tabela da prova foi descrita em palavras.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2025_m04', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Sistema Price — financiamento com juros, soma de PG e logaritmo',
    prompt: 'O sistema Price, também conhecido como Sistema Francês de Amortização, é um modelo muito utilizado para financiamentos, como os de celulares e veículos. A principal característica desse sistema é que as parcelas são fixas durante todo o período do financiamento. A parcela é composta por duas partes: amortização e juros; ao longo do tempo, o valor pago a título de juros diminui à medida que o valor pago a título de amortização aumenta, mantendo o valor total da parcela constante, conforme o modelo matemático\n\nV = P/(1 + j) + P/(1 + j)² + P/(1 + j)³ + … + P/(1 + j)ⁿ = [P/(1 + j)] · [1 + 1/(1 + j) + 1/(1 + j)² + … + 1/(1 + j)ⁿ⁻¹],\n\nem que V corresponde ao valor total financiado, j representa a taxa de juros cobrada mensalmente, n é o número de parcelas mensais a serem pagas e P é o valor de cada uma das parcelas.\n\nO valor de n é um número inteiro, dado que é o número de parcelas do financiamento. Contudo, ao modelar matematicamente tal problema, pode-se deparar com valores não inteiros. Existem calculadoras que, mesmo que o valor modelado para n não seja inteiro, apresentam como resposta padrão n como sendo o menor inteiro maior que o valor obtido. Por exemplo, considerando um valor financiado de R$ 19.000,00, que será cobrado a uma taxa de juros de 1% ao mês, com parcelas fixas de R$ 500,00, a calculadora apresenta como solução n = 49.\n\nNote e adote: no item (b), utilize, se necessário, (1,01)⁻⁴⁸ = 0,620260; (1,01)⁻⁴⁹ = 0,614119; (1,01)⁻⁵⁰ = 0,608039. No item (c), a resposta pode ser apresentada em função de logaritmo.',
    subItems: [
      { letter: 'a', prompt: 'Supondo a ausência de juros, ou seja, uma taxa de juros de 0% ao mês, em quantas parcelas de R$ 500,00 poderia ser quitado o financiamento de R$ 19.000,00?' },
      { letter: 'b', prompt: 'Considerando uma taxa de juros de 1% ao mês, parcelas fixas de R$ 500,00 e n = 49, calcule o valor financiado V obtido por meio do modelo matemático apresentado.' },
      { letter: 'c', prompt: 'Assumindo que n não precisa ser inteiro no modelo matemático apresentado, encontre n para um valor financiado de R$ 19.000,00 que será pago em parcelas fixas de R$ 500,00 a uma taxa de juros de 1% ao mês.' },
    ],
    modelAnswer: [
      'Item a: com j = 0, cada termo vale P: V = nP, logo n = 19.000/500 = 38 parcelas.',
      'Item b: a soma é de uma PG com primeiro termo P/(1 + j) e razão 1/(1 + j), que resulta em V = P · [1 − (1 + j)⁻ⁿ]/j. Com P = 500, j = 0,01 e n = 49: V = 500 · (1 − 0,614119)/0,01 = 50.000 · 0,385881 = R$ 19.294,05.',
      'Item c: 19.000 = 50.000 · [1 − (1,01)⁻ⁿ], então 1 − (1,01)⁻ⁿ = 0,38 e (1,01)⁻ⁿ = 0,62. Tomando logaritmos: n = −log 0,62 / log 1,01 = log(1/0,62)/log 1,01 ≈ 48,04. Coerente com a tabela: (1,01)⁻⁴⁸ ≈ 0,6203 está logo acima de 0,62, e por isso a calculadora arredonda para 49.',
    ],
    suggestedMinutes: 20,
    note: nota('M04', 2),
  },
];

export const FUVEST_2025_DIREITO_IDS = fuvest2025Discursive.map((q) => q.id);

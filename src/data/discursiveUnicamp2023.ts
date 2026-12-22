// Unicamp 2023, 2ª fase: o 1º dia (comum) e o 2º dia de Ciências Biológicas /
// Saúde, com 20 questões. Respostas escritas para o CRIVO e conferidas com a
// prova comentada da Comvest, item por item, sem copiar o texto. Charges,
// cartazes e canções entram descritos, com link para o caderno; o soneto de
// Bilac e o trecho de Pompeia estão em domínio público.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const PROVAS = 'https://www.comvest.unicamp.br/vest2023/F2/provas';
const fig = (nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/unicamp-2023/${nome}.webp`), alt });
const dia1 = { board: 'Unicamp / Comvest', year: 2023, sourceUrl: `${PROVAS}/2023F2redporingcn.pdf` } as const;
const bio = { board: 'Unicamp / Comvest', year: 2023, sourceUrl: `${PROVAS}/2023F2CB.pdf` } as const;

export const unicamp2023Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q01', topicId: 'por_texto', subject: 'Português',
    topic: 'Laerte relê “Independência ou Morte”: celulares no lugar de espadas',
    prompt: 'Chargistas fizeram, a convite, releituras da obra de Pedro Américo, publicadas no Caderno Especial Independência 200, da Folha de São Paulo, em 7 de setembro de 2022. Leia o depoimento e a charge da Laerte publicados nesse Caderno. As imagens estão no caderno oficial, no link da fonte; segue a descrição.\n\nTexto 1. Independência ou Morte, de Pedro Américo (1888): no alto de uma colina, D. Pedro I, a cavalo, ergue a espada. À sua volta, a comitiva e os soldados respondem com espadas e chapéus erguidos, em cavalos em movimento. À esquerda, um homem conduz um carro de bois e olha a cena.\n\nTexto 2. Conheci o quadro numa visita escolar ao Museu Paulista, devia ter 10 anos. Me deram uma máquina fotográfica (parecia uma caixa, abria e se colocava o filme lá dentro). Alguém tinha colocado pra mim um filme de 36 poses. Fiz fotos de tudo que me pareceu lindo ou importante, a pintura do Pedro Américo fazia parte. No final da visita, dei uma olhada num pequeno visor que mostrava quantas fotos tinham sido batidas e quantas faltavam para o filme terminar. Abri a máquina pra conferir. Alguém me alertou, mas era tarde. Perdi todas, pobre Pedro Américo. Daí pra frente não consigo pensar no quadro sem lembrar as tecnologias que tanto me desorientam. (Adaptado)\n\nTexto 3. Charge da Laerte: a mesma colina, com os mesmos grupos nos mesmos lugares. Os cavalos estão parados. D. Pedro, os cavaleiros, os soldados e o homem do carro de bois têm a cabeça baixa e olham cada um para o próprio celular.',
    subItems: [
      { letter: 'a', prompt: 'Explique por que a charge (texto 3) pode ser considerada uma releitura da obra de Pedro Américo (texto 1). Fundamente sua explicação com elementos da charge.' },
      { letter: 'b', prompt: 'Transcreva o trecho do texto 2 que traduz o sentimento da Laerte em relação ao quadro, após a visita ao Museu Paulista. Como esse sentimento se reflete na releitura que faz do quadro?' },
    ],
    modelAnswer: [
      'Item a: porque conserva a cena original e a altera para dar outro sentido. Ficam a colina, a posição dos grupos, os cavaleiros e o homem do carro de bois. Mudam os gestos: no lugar das espadas erguidas há celulares, os cavalos estão parados, e as pessoas olham para baixo em vez de olhar para D. Pedro I. O momento heroico vira uma cena de distração.',
      'Item b: “Daí pra frente não consigo pensar no quadro sem lembrar as tecnologias que tanto me desorientam”. A desorientação com a máquina fotográfica, que apagou as fotos do quadro, reaparece na charge: a tecnologia, agora o celular, faz todos perderem o acontecimento diante deles. Há também uma ironia: no dia da Independência, as personagens aparecem dependentes do aparelho.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q02', topicId: 'por_norma_culta', subject: 'Português',
    topic: 'O bordão “é sobre isso”: pronome e duas visões',
    prompt: 'É sobre isso e (não) está tudo bem\n\nDe tanto que o bordão se espalhou, os brasileiros querem saber: o tão falado “é sobre isso” é sobre o quê? A frase está por todo lado e em qualquer contexto – e sua principal função parece ser confirmar o que foi dito anteriormente. Há quem não suporte mais ouvi-lo. Como que prevendo essa discordância entre adeptos e detratores, os usuários da expressão passaram a acrescentar “e tá tudo bem” ao final da frase.\n\nSegundo Luana de Conto, professora de Linguística na UFPR, a peculiaridade do bordão é o uso do “isso” como termo coringa, que remete a entidades abstratas. Essa abstração permite que se encaixe em basicamente qualquer assunto.\n– O “isso” pode às vezes retomar um fato, uma afirmação, e todo um contexto comunicativo, explica de Conto.\n\nO bordão pode também ser associado a uma cultura de positividade.\n– Para mim, a frase remete a algo positivo, sim – diz a influenciadora Larissa Tomásia, que participou do BBB22. – Ela conforta. Uso em todos os meus vídeos nas redes sociais.\n\nTanta positividade pode não ser muito... positivo. Frases feitas repetidas à exaustão podem acabar escondendo sentimentos como a tristeza e a dor.\n– Hoje, com as redes sociais, há uma necessidade de mostrar que estamos sempre bem o tempo todo – diz Larissa Polejack Brambatti, professora da UnB e especialista em saúde mental. – Só que ninguém está sempre bem. É preciso tomar cuidado com uma cultura de não entrar em contato com os sentimentos.\n(Adaptado de B. Torres, O Globo, Segundo Caderno, 24/4/2022.)',
    subItems: [
      { letter: 'a', prompt: 'A partir do exemplo mencionado no texto e dos seus conhecimentos, defina o que é um “bordão”. O que teria facilitado, de acordo com o texto, o uso de “é sobre isso” como um bordão?' },
      { letter: 'b', prompt: 'O texto menciona visões distintas sobre os usos de “é sobre isso”. Quais são essas visões? Como o texto remete implicitamente a tais visões antes de explicitá-las?' },
    ],
    modelAnswer: [
      'Item a: bordão é uma palavra ou frase repetida muitas vezes, em contextos variados, que fica conhecida e produz um efeito próprio, como o de confirmar ou de fazer rir. O que facilitou foi o pronome “isso”: como termo coringa, ele retoma um fato, uma afirmação ou uma situação inteira. Assim, a frase se encaixa em quase qualquer assunto.',
      'Item b: a visão positiva é a de que a frase conforta, como diz a influenciadora. A negativa é a de que ela esconde a tristeza e a dor e reforça a obrigação de parecer sempre bem, como diz a professora da UnB. O texto antecipa as duas no título: com o “não” entre parênteses, lê-se tanto “está tudo bem” quanto “não está tudo bem”.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q03', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Bilac e Caetano Veloso: “Língua Portuguesa” e “Língua”',
    prompt: 'O livro Tarde (1919), de Olavo Bilac, abriga um de seus sonetos mais conhecidos, “Língua Portuguesa”, transcrito a seguir. Décadas depois, Caetano Veloso evocou esse poema na canção “Língua”.\n\nLíngua Portuguesa\n\nÚltima flor do Lácio, inculta e bela,\nÉs, a um tempo, esplendor e sepultura:\nOuro nativo, que na ganga impura\nA bruta mina entre os cascalhos vela...\n\nAmo-te assim, desconhecida e obscura,\nTuba de alto clangor, lira singela,\nQue tens o trom e o silvo da procela,\nE o arrolo da saudade e da ternura!\n\nAmo o teu viço agreste e o teu aroma\nDe virgens selvas e de oceano largo!\nAmo-te, ó rude e doloroso idioma,\n\nEm que da voz materna ouvi: “meu filho!”\nE em que Camões chorou, no exílio amargo,\nO gênio sem ventura e amor sem brilho!\n\nGanga: material sem valor comercial, misturado aos minérios. Clangor: som forte e agudo de alguns instrumentos de sopro. Trom: estrondo. Procela: forte tempestade marítima. Arrolo: canto para adormecer crianças.\n\n“Língua” (1984; a letra está no caderno oficial, aqui só os versos de que a questão depende). O eu lírico diz que gosta “de sentir a minha língua roçar a língua de Luís de Camões” e que quer “criar confusões de prosódias / E uma profusão de paródias”. Cita Pessoa e Rosa, repete “Minha pátria é minha língua”, chama a Mangueira a falar e brinca: “Flor do Lácio Sambódromo Lusamérica Latim em pó”. O refrão pergunta: “O que quer / O que pode esta língua?”.',
    subItems: [
      { letter: 'a', prompt: 'Considerando o poema “Língua Portuguesa”, de Bilac, identifique os paradoxos nos versos “És, a um tempo, esplendor e sepultura” e “Amo-te, ó rude e doloroso idioma”. A seguir, explique o conflito que eles expressam.' },
      { letter: 'b', prompt: 'Comparando os textos de Olavo Bilac e de Caetano Veloso, identifique e explique uma das formas pelas quais o segundo autor revisita o primeiro.' },
    ],
    modelAnswer: [
      'Item a: no primeiro verso, a língua é ao mesmo tempo “esplendor” (brilho, vida) e “sepultura” (morte). No segundo, o eu lírico ama um idioma que chama de rude e doloroso. O conflito é o de uma língua ambivalente: bela e expressiva, mas ainda inculta, pouco conhecida, em que muita coisa fica enterrada. Ela serve ao carinho da mãe e à dor de Camões no exílio, e o poeta a ama com essas contradições.',
      'Item b: pela paródia da expressão “flor do Lácio”. Bilac a usa num soneto solene, para exaltar a origem latina da língua. Caetano a junta a “Sambódromo” e “Lusamérica” e transforma o latim em “pó”: a língua de origem nobre se mistura à cultura popular brasileira. Os dois a celebram e citam Camões; mas Bilac o reverencia, e Caetano “roça” sua língua na dele, com intimidade e invenção.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q04', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'O Ateneu: enumeração, incêndio e crítica à escola',
    prompt: 'Após reler o parágrafo final de O Ateneu, de Raul Pompeia, responda às questões abaixo.\n\n“Lá estava; em roda amontoavam-se figuras torradas de geometria, aparelhos de cosmografia partidos, enormes cartas murais em tiras, queimadas, enxovalhadas, vísceras dispersas das lições de anatomia, gravuras quebradas da história santa em quadros, cronologias da história pátria, ilustrações zoológicas, preceitos morais pelo ladrilho, como ensinamentos perdidos, esferas terrestres contundidas, esferas celestes rachadas; borra, chamusco por cima de tudo: despojos negros da vida, da história, da crença tradicional, da vegetação de outro tempo, lascas de continentes calcinados, planetas exorbitados de uma astronomia morta, sóis de ouro destronados e incinerados.”\n(R. Pompeia. O Ateneu. São Paulo: Publifolha, 1997.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique o principal recurso estilístico da prosa de Raul Pompeia neste trecho e explique como essa técnica é responsável por criar uma certa atmosfera de destruição da escola “O Ateneu”, frequentada pelo jovem Sérgio.' },
      { letter: 'b', prompt: 'Relacione o trecho acima com a crítica institucional que o romance realiza, comentando o episódio central do desfecho.' },
    ],
    modelAnswer: [
      'Item a: a enumeração. O narrador acumula, um após o outro, objetos de várias disciplinas (geometria, cosmografia, anatomia, história, moral), todos acompanhados de termos de ruína: “torradas”, “partidos”, “queimadas”, “rachadas”, “calcinados”. A lista longa, quase sem pausa, reproduz o amontoado de destroços e dá a sensação de que nada foi poupado: o saber inteiro da escola virou entulho.',
      'Item b: o episódio é o incêndio do colégio, durante as férias, atribuído ao aluno Américo. Aristarco, o diretor vaidoso que tratava o ensino como negócio e propaganda, assiste à sua obra arder. O fogo destrói mais que o prédio: atinge uma educação autoritária, de aparências, que reproduzia a hierarquia e a hipocrisia da sociedade. Como o Ateneu é um retrato em miniatura do Império, os “sóis de ouro destronados” sugerem também a queda da monarquia, criticada pelo republicano Pompeia.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q05', topicId: 'por_texto', subject: 'Português',
    topic: 'Aporofobia: arquitetura, discurso e a voz do catador',
    prompt: 'A palavra aporofobia, ainda não dicionarizada, é definida pela Academia Brasileira de Letras como: s.f. repúdio, aversão ou desprezo pelos pobres ou desfavorecidos; hostilidade para com pessoas em situação de pobreza ou miséria. [Do grego á-poros, ‘pobre, desamparado, sem recursos’ + -fobia.]\n\nAtualmente, a palavra tem sido usada para denunciar não só atitudes individuais, mas também arquiteturas, discursos e movimentos que expressem aversão aos mais pobres. Quando essa luta se espalhou pelas redes sociais, o Padre Júlio Lancellotti passou a usar o termo em suas falas e a receber imagens de situações aporofóbicas, trazendo luz a um debate até então invisível. Padre Júlio cita um exemplo: “Se o Gil do Vigor sentar lá na porta da vitrine de um shopping, alguém vai chamar a polícia para tirá-lo? Não, mas se for um catador de papel, ele nem vai entrar no shopping. O Gil é negro e o catador é negro. Por que um pode sentar e outro não?”\n(Adaptado de T. Borges, Correio 24horas, 22/1/2022.)\n\nImagem 1 (descrição): banco de rua de madeira com barras de ferro que dividem o assento em partes.\nImagem 2 (descrição): cartaz com a foto de uma mão que recebe moedas e a frase “Seu dinheiro e sua doação me mantém na rua!”.',
    subItems: [
      { letter: 'a', prompt: 'As imagens 1 e 2 denunciam formas de aporofobia. Diga qual o tipo de aporofobia em cada caso, recorrendo, em sua explicação, a elementos das imagens.' },
      { letter: 'b', prompt: 'Você deseja se posicionar, nas suas redes sociais, a respeito da matéria. Assuma a voz do catador de papel envolvido na situação relatada e responda à pergunta do Padre Júlio Lancellotti. Esse texto deverá ter entre 40 e 50 palavras. Atenção: não copie trechos da matéria.' },
    ],
    modelAnswer: [
      'Item a: na imagem 1, a aporofobia está na arquitetura: as barras de ferro no assento não ajudam quem se senta, só impedem que alguém sem casa se deite ali. Na imagem 2, está no discurso: junto da mão que recebe moedas, a frase culpa quem doa pela permanência das pessoas na rua. Ela desestimula a solidariedade e esconde as causas sociais da pobreza.',
      'Item b (exemplo de resposta, com 47 palavras): Padre, eu respondo: porque ele tem fama e eu carrego uma carroça. Ontem parei perto da entrada para descansar e, em dois minutos, um segurança mandou eu circular. Minha cor é igual à do famoso. O que incomoda aquela gente é a minha roupa gasta, minha pobreza.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q06', topicId: 'por_texto', subject: 'Português',
    topic: 'Favela ou comunidade: trocar o nome muda a realidade?',
    prompt: 'Fiquei pensando em algo para escrever na estreia da minha coluna aqui no portal da Agência de Notícias das Favelas - ANF. Pensei em vários temas, e todos, obviamente, com assuntos relacionados à favela. Na busca sobre o que escrever, resolvi abordar os dois termos usados para denominar as áreas carentes do Estado do Rio de Janeiro: favela e comunidade.\n\nMas, por qual motivo esse assunto me chamaria atenção se, afinal, é tudo a mesma coisa? E que diferença faz chamar de comunidade ou favela? Chamar de comunidade não é o mais correto, o mais bonito? Comunidade carente e morador de comunidade são termos ditos politicamente corretos pelas autoridades governamentais para substituir os termos favela e favelado. Mesmo os moradores usam esses termos sem questionar se essa mudança de nome traria benefícios. A alteração foi decidida em meados de 1990, pelo então Prefeito do Rio de Janeiro, sem uma consulta aos principais interessados: os moradores das favelas.\n\nEssa mudança fez com que acabasse o preconceito que existia desde o surgimento da primeira favela? A resposta obviamente é “não”. Fizeram questão de substituir o nome favela por comunidade, mas não mudaram a realidade das áreas, que ainda sofrem com a falta de saneamento básico, moradias, pavimentação, saúde, educação, segurança pública, entre tantos outros problemas.\n\nCaro leitor, já parou para refletir sobre todas as vezes que te chamam de “morador de comunidade” com intenção de não ofender, mas te negam um simples “bom dia”? Ou te olham com desconfiança? Ou aplaudem as invasões policiais?\n(Adaptado de Carla Regina. Favela, comunidade carente formada por favelados. Agência de Notícias das Favelas, 29/10/2019.)',
    subItems: [
      { letter: 'a', prompt: 'Explique por que houve a mudança de termos e por que, na perspectiva da autora da matéria, tal mudança é ineficaz.' },
      { letter: 'b', prompt: 'Imagine que você mora numa favela/comunidade e resolveu se posicionar a respeito da mudança dos termos. Escreva um comentário, concordando com Carla Regina, a ser postado no site que publicou a matéria. Relate brevemente uma situação de preconceito que justifique sua posição. Seu texto deve ter entre 40 e 50 palavras. Atenção: não copie trechos do texto da autora.' },
    ],
    modelAnswer: [
      'Item a: a mudança partiu da prefeitura do Rio, nos anos 1990, que quis adotar um termo tido como politicamente correto, menos ofensivo que “favela”, sem consultar os moradores. Para a autora, ela é ineficaz porque só trocou a palavra: continuam a falta de saneamento, moradia, saúde e segurança e o preconceito. O nome novo disfarça a discriminação, mas não a elimina.',
      'Item b (exemplo de resposta, com 47 palavras): Carla, assino embaixo! Mês passado, fui muito bem numa entrevista de emprego até informar meu endereço. A moça sorriu, disse “ah, você é da comunidade” e nunca mais ligou. A palavra era gentil, mas a porta fechou do mesmo jeito. Queremos respeito e serviços públicos, não apelidos.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q07', topicId: 'ing_01', subject: 'Inglês',
    topic: 'International Year of Glass: vacinas, reciclagem e potência',
    prompt: 'Leia o texto e responda, em português, às questões.\n\nGlass impacts in our lives in myriad ways. To celebrate its pivotal role in moving us towards a more sustainable future and how it supports the evolution of a fairer society, the United Nations has declared 2022 to be the International Year of Glass. Alicia Durán, President of the International Commission on Glass, highlights its importance in the delivery of COVID-19 vaccines: “Glass is vital in making sure we can preserve these vaccines”. That is because glass does not leach chemicals into the vaccine, nor does it alter the chemistry of the drug.\n\nBeing 100% recyclable and inherently sustainable, glass can be infinitely melted and reformed. Melting glass requires considerable energy to reach the necessary high temperatures (>1500°C) and, currently, 95% of all glass melting uses fossil fuels, mostly natural gas or heavy oil. Melting soda-lime-silica glass from raw materials requires a theoretical energy of about 2.6 MJ/kg. When only cullet* is used instead of raw materials, this is reduced to 1.9 MJ/kg.\n\n*cullet: recycled broken or waste glass used in glassmaking\n(Adaptado de saint-gobain.com e de A. Durán e J. M. Parker (eds.), Welcome to the Glass Age, 2022.)',
    subItems: [
      { letter: 'a', prompt: 'Por que o material abordado no texto foi escolhido pelas Nações Unidas como o material do ano de 2022? Cite duas razões que reforçam a relevância desse material na entrega das vacinas contra COVID-19.' },
      { letter: 'b', prompt: 'Um forno é usado para produzir o material descrito acima. Nesse forno, já em operação, são adicionados insumos para produção de uma massa m = 36 kg do referido material, de forma que tais materiais sejam fundidos em um intervalo de tempo ∆t = 2 horas. Para isso, é necessário que haja um aumento na potência fornecida ao forno. Sem considerar qualquer nova perda de calor pelo forno, calcule a diferença entre os aumentos de potência para as duas seguintes situações: i) se o insumo for 100% composto por material reciclado (100% cullet), ii) se o insumo não contiver material reciclado (100% raw materials). Além disso, em qual situação o consumo de potência é menor?' },
    ],
    modelAnswer: [
      'Item a: o vidro foi escolhido por seu papel central no caminho para um futuro mais sustentável e por apoiar uma sociedade mais justa. Nas vacinas, ele é importante porque não libera substâncias químicas para dentro delas e não altera a composição química do medicamento.',
      'Item b: Δt = 2 h = 7 200 s. Reciclado: P = 1,9 × 36/7 200 = 0,0095 MW = 9,5 kW. Matéria-prima: P = 2,6 × 36/7 200 = 0,013 MW = 13 kW. Diferença: 13 − 9,5 = 3,5 kW (3 500 W). O consumo é menor com 100% de material reciclado.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q08', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Hurricanes and rising seas: charge sobre negacionismo',
    prompt: 'Leia os dois textos a seguir e responda, em português, às questões.\n\nTexto A\nThe heat generated by humans is altering the earth’s weather through an increase in temperature, which leads to sea level rise. This increases the threat of extreme weather events, such as hurricanes. To reduce the risk of such events in the future, communities can bolster their resilience to the impacts of hurricanes by:\n• Preserving coastal wetlands, dunes, and reefs to absorb storm surge.\n• Improving beaches infrastructure that affords coastal protection, such as seawalls.\n• Encouraging residents in areas that have had historically low hurricane risk to buy flood insurance.\n• Preparing directly prior to a storm’s arrival by boarding windows, clearing property of potential flying debris, and having an evacuation plan.\n\nTexto B (descrição da charge; a arte está no caderno oficial)\nNuma área costeira tomada pela água, há pessoas num barco com a inscrição “Golf Coast” e uma pequena placa, “Rising seas”. Ao lado, uma placa maior, meio submersa, diz: “Climate change is a hoax”. Alguém comenta: “The rising ocean caused our property value to go down. Then it ruined our sign.”\n(theweek.com)',
    subItems: [
      { letter: 'a', prompt: 'Cite um efeito do aquecimento global citado tanto no texto A quanto no texto B e indique o fenômeno meteorológico extremo abordado no texto A. Em seguida, explique por que os dizeres da placa maior, na charge, evidenciam uma contradição.' },
      { letter: 'b', prompt: 'Aponte uma condição da atmosfera e uma condição do oceano relacionadas à gênese do fenômeno meteorológico abordado no texto A. Cite, ainda com base no texto A, uma medida individual e uma medida coletiva através das quais as comunidades podem se tornar mais resilientes frente aos eventos climáticos extremos.' },
    ],
    modelAnswer: [
      'Item a: o efeito comum é a elevação do nível do mar (“sea level rise”, “rising ocean”). O fenômeno extremo do texto A é o furacão. A placa afirma que a mudança climática é uma farsa, mas está submersa por causa dela. As próprias personagens reconhecem que o oceano subiu, desvalorizou suas propriedades e estragou a placa: os fatos desmentem os dizeres.',
      'Item b: atmosfera: baixa pressão atmosférica, com ar úmido que sobe. Oceano: água superficial quente, acima de cerca de 27 °C, que evapora e fornece energia ao furacão. Medida individual: fazer seguro contra enchentes ou, antes da tempestade, proteger as janelas e ter um plano de evacuação. Medida coletiva: preservar áreas úmidas, dunas e recifes, que absorvem o avanço do mar, ou construir muros de contenção.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q09', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Exame de colesterol: HDL, LDL, IMC e dieta',
    prompt: 'Após analisar os resultados de um exame, o médico faz um breve resumo para sua paciente:\n— “O resultado do seu HDL foi de 55 mg/dL e seu LDL foi de 135 mg/dL”.\n— “E isso é ruim ou bom, doutor?”, pergunta a paciente.\n— “No seu caso, considerando que você é uma mulher que tem 20 anos, e que seu índice de massa corporal (IMC) é de 30 kg/m², o limite utilizado como referência para HDL é de aproximadamente 40 mg/dL, e para o LDL é de 100 mg/dL”, responde o médico.\n\nDado: o IMC é uma métrica adotada pela OMS para classificar questões de saúde relacionadas ao peso, tais como desnutrição e obesidade. O resultado do cálculo indica a faixa em que o indivíduo se encontra:\n• Abaixo do peso: < 18,5 kg/m²\n• Peso normal: 18,5 a 24,9 kg/m²\n• Acima do peso: 25,0 a 29,9 kg/m²\n• Obesidade grau I: 30,0 a 34,9 kg/m²\n• Obesidade grau II: 35,0 a 39,9 kg/m²\n• Obesidade grau III: > 40 kg/m²\n\nEm relação a este diálogo fictício, responda às questões a seguir.',
    subItems: [
      { letter: 'a', prompt: 'Que tipo de exame o médico está comentando com sua paciente? Descreva o significado das siglas HDL e LDL, e aponte o órgão responsável por remover o HDL e o LDL do organismo.' },
      { letter: 'b', prompt: 'Considerando que a dieta desta paciente é majoritariamente composta por proteínas, lipídios e açúcares, que dieta o médico deveria recomendar-lhe tendo em vista os resultados de seu exame e de seu IMC? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: exame de sangue, o perfil lipídico (colesterol). HDL é a lipoproteína de alta densidade, o “colesterol bom”: recolhe o excesso de colesterol dos tecidos e das artérias e o leva ao fígado. LDL é a lipoproteína de baixa densidade, o “colesterol ruim”: leva colesterol aos tecidos e, em excesso, favorece placas nas artérias. O órgão que remove os dois é o fígado.',
      'Item b: dieta com menos lipídios, sobretudo gorduras saturadas, e menos açúcares, com proteínas em quantidade moderada e mais fibras (verduras, frutas, grãos integrais). Justificativa: o LDL está em 135, acima do limite de 100 mg/dL, e precisa cair; o HDL, 55, está bom, acima de 40, e deve ser mantido. O IMC de 30 indica obesidade grau I, e o excesso de açúcar e de gordura vira reserva no tecido adiposo.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2023_d1_q10', topicId: 'fis_energia', subject: 'Física',
    topic: 'Parque eólico: potência, velocidade do vento e impactos',
    prompt: 'A energia eólica tem sido apontada como uma das principais alternativas para a geração de energia limpa. No Brasil, esta fonte de energia representa aproximadamente 10% da matriz energética do país. A potência P gerada num parque eólico depende da velocidade do ar, v, e da área total de pás dos aerogeradores no parque, A, de forma que\n\nP = (1/2)·ρ·A·v³,\n\nonde ρ representa a densidade do ar.\n(Figura modificada de Jones et al., BioScience, 2015.)',
    figures: [fig('d1-q10', 'Número de publicações científicas sobre impactos. Mortalidade: energia eólica, cerca de 87, quase todas sobre pássaros e morcegos; combustíveis fósseis, cerca de 14. Fragmentação e perda de habitat: eólica, cerca de 39; fósseis, cerca de 90. Poluição sonora: eólica, cerca de 14; fósseis, cerca de 11')],
    subItems: [
      { letter: 'a', prompt: 'Considere dois locais possíveis para a instalação de um parque eólico: o local A, onde a velocidade média do vento é de 7,5 m/s, comportando 10 aerogeradores com 3 pás de 60 m de comprimento cada; e o local B, onde a velocidade média do vento é de 6,0 m/s, comportando 10 aerogeradores com 3 pás, no mesmo formato dos aerogeradores do local A, porém com 75 m de comprimento cada. Com o objetivo de obter maior potência energética, qual dos dois locais você indicaria? Explique sua escolha.' },
      { letter: 'b', prompt: 'A figura mostra a quantidade de estudos relativos aos impactos da geração de energia eólica e de combustíveis fósseis. Considerando que a quantidade de publicações científicas reflete o impacto dos problemas causados ao meio ambiente, aponte três desvantagens ambientais da geração de energia eólica, dispondo-as em ordem de relevância, sendo 1 a mais importante e 3 a menos importante. Explique como essas desvantagens impactam o meio ambiente.' },
    ],
    modelAnswer: [
      'Item a: o local A. A potência cresce com o cubo da velocidade e só na proporção da área. Razão das velocidades: 7,5/6,0 = 1,25, logo (1,25)³. Como as pás têm o mesmo formato, a área varia com o quadrado do comprimento: (60/75)² = 1/(1,25)². Então PA/PB = (1,25)³/(1,25)² = 1,25: o local A gera 25% a mais, mesmo com pás menores.',
      'Item b: 1) mortalidade (cerca de 87 estudos): aves e morcegos colidem com as pás, o que reduz populações e, com elas, o controle de insetos e a polinização. 2) fragmentação e perda de habitat (cerca de 39): a retirada da vegetação e as estradas isolam populações e prejudicam a dispersão de sementes. 3) poluição sonora (cerca de 14): o ruído das pás atrapalha a comunicação dos animais e incomoda os moradores.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q01', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Fita de led na pilastra: planificação do cilindro',
    prompt: 'Márcia está decorando sua casa para o Natal e pretende cobrir uma pilastra com um papel de parede de temas natalinos e depois enrolar uma fita de lâmpadas de led na pilastra coberta, dando uma única volta, de modo que o ponto em que a fita começa a ser enrolada esteja exatamente embaixo do ponto onde ela termina, como ilustrado na figura.\n\nA pilastra tem o formato de um cilindro circular reto com 3 m de altura; a medida do perímetro da circunferência da base é 1 m, e sua lateral será coberta completamente com papel de parede colado sem sobreposição.',
    figures: [fig('bio-q01', 'Cilindro com uma linha que dá uma volta completa, do início da fita, na borda de baixo, ao fim da fita, na borda de cima, na mesma vertical')],
    subItems: [
      { letter: 'a', prompt: 'Sabendo que o metro quadrado do papel de parede custa R$ 20,00, determine quanto Márcia terá que gastar em papel de parede para cobrir a pilastra como ela quer.' },
      { letter: 'b', prompt: 'Qual é o menor comprimento que a fita de led precisa ter para ser possível esta instalação?' },
    ],
    modelAnswer: [
      'Item a: a lateral planificada é um retângulo de base 1 m (o perímetro) e altura 3 m. Área: 1 × 3 = 3 m². Custo: 3 × 20 = R$ 60,00.',
      'Item b: na planificação, a volta completa liga um vértice do retângulo ao vértice oposto. O menor caminho é a diagonal: √(1² + 3²) = √10 m ≈ 3,16 m.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q02', topicId: 'mat_sequencias_matrizes', subject: 'Matemática',
    topic: 'Sistema linear com parâmetros: infinitas soluções',
    prompt: 'Considere o sistema\n\nx + p·y = q,\n2x − z = p,\nx + y + z = 3.',
    subItems: [
      { letter: 'a', prompt: 'Para p = q = 1, resolva o sistema.' },
      { letter: 'b', prompt: 'Determine os valores de p, q para que o sistema tenha infinitas soluções.' },
    ],
    modelAnswer: [
      'Item a: a primeira equação dá x + y = 1. Na terceira, 1 + z = 3, logo z = 2. Na segunda, 2x − 2 = 1, logo x = 3/2. Então y = 1 − 3/2 = −1/2. Solução: (3/2, −1/2, 2).',
      'Item b: somando a segunda e a terceira, z desaparece: 3x + y = p + 3, ou x + y/3 = (p + 3)/3. Para haver infinitas soluções, essa equação tem de ser igual à primeira, x + p·y = q. Logo p = 1/3 e q = (1/3 + 3)/3 = 10/9.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q03', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Equação trigonométrica: cos 2x e sen x',
    prompt: 'Considere a função real f(x) = cos(2x) − 2·sen(x), definida para x ∈ [0, 2π].',
    subItems: [
      { letter: 'a', prompt: 'Calcule f(π/4).' },
      { letter: 'b', prompt: 'Encontre todos os valores de x ∈ [0, 2π] tais que f(x) = −1/2.' },
    ],
    modelAnswer: [
      'Item a: f(π/4) = cos(π/2) − 2·sen(π/4) = 0 − 2·(√2/2) = −√2.',
      'Item b: como cos(2x) = 1 − 2sen²x, com s = sen x: 1 − 2s² − 2s = −1/2, ou 4s² + 4s − 3 = 0. As raízes são s = 1/2 e s = −3/2; a segunda não serve, pois −1 ≤ sen x ≤ 1. De sen x = 1/2 em [0, 2π]: x = π/6 ou x = 5π/6.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q04', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Retas sorteadas com dados: probabilidade e interseção',
    prompt: 'Uma estudante está praticando suas habilidades de geometria. Para isso, lança simultaneamente dois dados, um amarelo e um branco, e desenha a reta r dada por y = a₁x + b₁, sendo a₁ o resultado obtido no lançamento do dado amarelo e b₁ o resultado obtido no lançamento do dado branco.\n\nEla repete este processo, lançando novamente ambos os dados, e desenha assim uma segunda reta s dada por y = a₂x + b₂, com a₂ sendo o resultado obtido no segundo lançamento do dado amarelo e b₂ o resultado obtido no segundo lançamento do dado branco.',
    subItems: [
      { letter: 'a', prompt: 'Qual a probabilidade de as retas r e s terem apenas um ponto em comum?' },
      { letter: 'b', prompt: 'Numa rodada do jogo, os resultados dos dados foram a₁ = 2, b₁ = 3, a₂ = 5 e b₂ = 6. Determine o ponto de interseção das retas encontradas.' },
    ],
    modelAnswer: [
      'Item a: duas retas têm um só ponto em comum quando seus coeficientes angulares são diferentes: a₂ ≠ a₁. Qualquer que seja a₁, há 5 resultados favoráveis entre 6 no segundo lançamento do dado amarelo; o dado branco não interfere. Probabilidade: 5/6.',
      'Item b: 2x + 3 = 5x + 6, então −3x = 3 e x = −1. y = 2·(−1) + 3 = 1. O ponto é (−1, 1).',
    ],
    suggestedMinutes: 9,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q05', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Bactérias e medicamento: decaimento exponencial',
    prompt: 'Uma pesquisadora está testando o efeito de um medicamento em uma bactéria. Sabe-se que a função que descreve a quantidade de bactérias vivas na amostra em um tempo t, dado em minutos, é Q(t) = C·10⁻ᵇᵗ, com b e C dependendo de características da bactéria e do medicamento.\n\nDado: log₁₀ 2 ≈ 0,3.',
    subItems: [
      { letter: 'a', prompt: 'Para uma certa amostra com 5 milhões de bactérias, verificou-se que, nos primeiros 10 minutos, 9/10 da quantidade de bactérias na amostra morreram. Qual é a quantidade de bactérias vivas que restaram após 20 minutos?' },
      { letter: 'b', prompt: 'Numa outra amostra, onde foi descoberto experimentalmente que b = 3, quanto tempo levará para que a quantidade de bactérias fique reduzida à metade?' },
    ],
    modelAnswer: [
      'Item a: após 10 minutos resta 1/10: 10^(−10b) = 10⁻¹, logo b = 1/10. Em t = 20: Q = 5 000 000 × 10⁻² = 50 000 bactérias.',
      'Item b: 10^(−3t) = 1/2. Aplicando logaritmo: −3t = −log 2, então t = 0,3/3 = 0,1 minuto, ou 6 segundos.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q06', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Triângulos: área pelo perímetro e lados a, a², a³',
    prompt: 'Considere um triângulo ABC.',
    subItems: [
      { letter: 'a', prompt: 'Supondo que ABC é um triângulo retângulo com perímetro igual a 16 cm e hipotenusa de comprimento 7 cm, calcule sua área.' },
      { letter: 'b', prompt: 'Sabendo que em um triângulo qualquer a soma dos comprimentos de quaisquer dois lados é sempre maior que o comprimento do terceiro lado e assumindo que as medidas dos lados de um certo triângulo são a, a², a³, calcule os possíveis valores de a.' },
    ],
    modelAnswer: [
      'Item a: sejam x e y os catetos: x + y = 16 − 7 = 9 e x² + y² = 49. De (x + y)² = x² + 2xy + y²: 81 = 49 + 2xy, então xy = 16. Área: xy/2 = 8 cm².',
      'Item b: a > 0. Se a = 1, o triângulo é equilátero. Se a > 1, o maior lado é a³: a³ < a + a², ou a² − a − 1 < 0, que dá a < (1 + √5)/2. Se a < 1, o maior lado é a: a < a² + a³, ou a² + a − 1 > 0, que dá a > (√5 − 1)/2. Portanto, (√5 − 1)/2 < a < (1 + √5)/2.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q07', topicId: 'his_guerra_fria_contemporaneo', subject: 'História',
    topic: 'Identidade latino-americana: América invertida e sua releitura',
    prompt: 'Texto 1 (descrição; a imagem está no caderno oficial). Colagem de 2022. Ao fundo, em preto e branco, o desenho “América invertida”, de Joaquín Torres García (1943): a América do Sul de cabeça para baixo, com o polo Sul no alto, a linha do Equador embaixo, o sol, a lua, estrelas e uma caravela perto do Uruguai. Sobre ele foram acrescentados o sol em amarelo, flores e cactos e, na frente, silhuetas de pessoas em marcha que carregam a wiphala, bandeira quadriculada e colorida dos povos indígenas andinos.\n\nTexto 2. “Eu sou apenas um rapaz latino-americano / Sem dinheiro no banco, / Sem parentes importantes, e vindo do interior” (Belchior, Apenas um rapaz latino-americano, Alucinação, 1976.) A canção segue dizendo que sabe que tudo é proibido, para logo se corrigir: tudo é permitido.\n\nTexto 3. A América Latina padece da falta de uma expressão unânime que compreenda a todas as nações situadas ao sul do Rio Bravo e que se estendem pelo vasto continente até a Patagônia e a Terra do Fogo. (Adaptado de V. R. Haya de la Torre, revista Amauta, Lima, 1928.)',
    subItems: [
      { letter: 'a', prompt: '“O Brasil faz parte da identidade latino-americana”. A partir da leitura dos textos e de seus conhecimentos, justifique essa afirmação, apresentando um aspecto econômico e outro cultural como parte de sua resposta.' },
      { letter: 'b', prompt: 'O texto 1 é uma releitura da obra “América invertida”, de 1943, criada pelo uruguaio Joaquín Torres García. A obra original é o mapa ao fundo. Como a obra original dialoga com a produção de certo imaginário latino-americano das décadas de 1960-1970? Como a releitura proposta na imagem de 2022 ressignifica a identidade latino-americana?' },
    ],
    modelAnswer: [
      'Item a: aspecto econômico: como os vizinhos, o Brasil foi colônia de exploração e ainda depende da exportação de produtos primários, com latifúndio e desigualdade, a do rapaz “sem dinheiro no banco”; hoje integra o Mercosul. Aspecto cultural: compartilha a presença e a resistência de povos indígenas e afrodescendentes, a mestiçagem e o catolicismo trazido pela colonização. Também vale a experiência comum das ditaduras militares.',
      'Item b: ao pôr o Sul no alto, Torres García recusa a Europa e os EUA como referência e afirma o continente como centro. Isso inspirou, nos anos 1960-1970, a ideia de uma América Latina unida contra o imperialismo e a dependência, em meio a golpes e ditaduras. A releitura de 2022 troca essa unidade abstrata por sujeitos concretos: cor, natureza e pessoas em marcha com a wiphala põem os povos indígenas no centro. A identidade passa a ser plural e feita de lutas.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q08', topicId: 'his_republica_liberal_atual', subject: 'História',
    topic: 'Fome no Brasil: Josué de Castro e insegurança alimentar',
    prompt: '“Acontece, porém, que a verdade sobre a fome incomoda os governos e fere as suscetibilidades patrióticas e, por isso mesmo, são frequentemente vedadas ao grande público, pelas respectivas censuras políticas. (...) Será a calamidade da fome um fenômeno natural, inerente à própria vida, uma contingência irremovível como a morte? Ou será a fome uma praga social criada pelo próprio homem?”\n(J. de Castro. Geopolítica da Fome, 2ª ed., 1953.)\n\n“Vivemos em um país que produz muito alimento e tem muita gente passando fome. Para além do escândalo ético, isso é uma aberração em termos de organização econômica e social. No plano moral, beira o criminoso: são 33 milhões de pessoas famintas, enquanto exportamos e produzimos mais de três quilos, só de grãos, por pessoa por dia.”\n(L. Dowbor. Fome, uma decisão política e corporativa. In: Da fome à fome: diálogos com Josué de Castro, 2022.)',
    figures: [fig('bio-q08', 'Insegurança alimentar no Brasil, em % da população, em 2004, 2009, 2013, 2017/18 e 2020. Leve: cerca de 18, 19, 15, 24 e 31,7. Moderada: cerca de 10, 6,5, 4,6, 8 e 12,7. Grave: cerca de 7, 5, 3,2, 4,6 e 15,0. Fonte: IBGE; o dado de 2020 é de outra pesquisa, Alimento para Justiça')],
    subItems: [
      { letter: 'a', prompt: 'Para Josué de Castro, há poucos debates sobre a fome. Por que a questão da fome é ocultada dos debates contemporâneos? A insegurança alimentar é uma questão moral e política? A partir dos textos, justifique suas respostas.' },
      { letter: 'b', prompt: 'Cite um aspecto histórico e um social que explicam a existência da fome no Brasil. Analise, a partir do gráfico, o que houve com a questão da insegurança alimentar no país, desde o início do século XXI.' },
    ],
    modelAnswer: [
      'Item a: a fome é ocultada porque incomoda os governos e fere o orgulho nacional: expô-la mostra o fracasso do Estado. Sim, a questão é moral e política. Moral, porque é quase criminoso haver 33 milhões de famintos num país que produz mais de três quilos de grãos por pessoa ao dia. Política, porque não falta alimento: a fome é criada pela sociedade, decorre da distribuição desigual e pode ser combatida por políticas públicas.',
      'Item b: histórico: a concentração de terras desde a colônia, reforçada pela Lei de Terras de 1850, com monocultura para exportação e sem reforma agrária. Social: a desigualdade de renda e o desemprego, que impedem a compra de comida. No gráfico, a insegurança cai até 2013 (a grave, de cerca de 7% para 3,2%), com programas como o Bolsa Família e a valorização do salário mínimo. Depois sobe e, em 2020, chega a 15%, com a crise econômica, o desemprego, os cortes em políticas sociais e a pandemia.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q09', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'Ubirajara jubatus: ornamentos e deriva continental',
    prompt: 'Retirado ilegalmente do Brasil em 1995, o fóssil do dinossauro Ubirajara jubatus, descoberto na Bacia do Araripe – na divisa dos estados do Ceará, Piauí e Pernambuco –, será repatriado da Alemanha. O fóssil – datado do período Cretáceo – serviu de base para a descrição da espécie, que viveu entre 110 e 115 milhões de anos atrás, tornando-se o dinossauro mais antigo da Bacia do Araripe.\n(Adaptado de cnnbrasil.com.br.)\n\nO caderno traz um desenho do animal: um dinossauro pequeno e bípede, com uma juba de filamentos no pescoço e no dorso e duas fitas longas que saem de cada ombro.',
    subItems: [
      { letter: 'a', prompt: 'O Ubirajara jubatus é um dinossauro que se destacava por seus adornos com elaboradas estruturas tegumentares. A espécie possuía monofilamentos delgados (uma forma rudimentar de penas) associados à base do pescoço – que aumentavam em comprimento ao longo da região dorsal – bem como prolongamentos semelhantes a fitas que presumivelmente emergiam dos ombros. Cite e explique uma possível importância dessas estruturas que possa ser associada ao sucesso evolutivo da espécie.' },
      { letter: 'b', prompt: 'A história da Bacia do Araripe começa durante a fragmentação do supercontinente Gondwana. A Bacia do Araripe representa um dos principais afloramentos que permite o estudo dos fósseis do Cretáceo. Defina a deriva continental. Explique como fósseis encontrados na Bacia do Araripe podem auxiliar na comprovação da existência do supercontinente Gondwana.' },
    ],
    modelAnswer: [
      'Item a: exibição para atrair parceiros. Os indivíduos com juba e fitas mais vistosas seriam escolhidos com mais frequência, deixariam mais descendentes e transmitiriam essas características: é a seleção sexual. Outra possibilidade é a termorregulação: os filamentos retêm uma camada de ar que reduz a perda de calor.',
      'Item b: deriva continental é a teoria de que os continentes já estiveram unidos num só bloco e se afastaram ao longo de milhões de anos; hoje, explica-se esse movimento pelo das placas tectônicas. Se fósseis da mesma espécie e da mesma idade aparecem no Araripe e na África, em animais que não atravessariam um oceano, a melhor explicação é que as duas terras estavam juntas em Gondwana.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q10', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Pele na canção “Alma” e vitamina D',
    prompt: 'A questão parte de trechos da música “Alma”, de Zélia Duncan (a letra está no caderno oficial). Neles, o eu lírico pede para ver “a epiderme da alma” e tocá-la com a “superfície da palma” da mão; fala do que fica “sobre a última camada”, chama a pele de “lisa” e menciona “seu suor, o sal que sai do Sol da superfície”.',
    subItems: [
      { letter: 'a', prompt: 'Do ponto de vista morfológico ou funcional, cite dois termos associados à pele que constam nos trechos da música. Justifique sua resposta.' },
      { letter: 'b', prompt: 'A radiação ultravioleta emitida pelo Sol (RUV) é um dos fatores ambientais que influenciam na função e na sobrevivência de muitos tipos celulares. Há evidências crescentes de que a exposição à RUV durante o dia – particularmente pela manhã – é benéfica para a saúde. Explique como a exposição à RUV participa da formação do tecido ósseo. Considerando esse processo, cite uma possível consequência da baixa exposição à RUV para a saúde humana.' },
    ],
    modelAnswer: [
      'Item a: “epiderme” (morfológico): é a camada mais externa da pele, um epitélio de várias camadas de células justapostas, com queratina, que protege contra atrito, microrganismos e perda de água. “Suor” (funcional): produzido pelas glândulas sudoríparas, tem água e sais; ao evaporar, retira calor e ajuda a regular a temperatura.',
      'Item b: a RUV age na pele e inicia a produção de vitamina D a partir de um derivado do colesterol; a vitamina é ativada no fígado e nos rins. Ela aumenta a absorção de cálcio no intestino, e o cálcio é depositado, com o fosfato, na matriz óssea. Com pouca exposição, falta cálcio para mineralizar os ossos, que ficam frágeis ou deformados: raquitismo nas crianças, osteomalácia ou osteoporose nos adultos.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q11', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Aterro sanitário, metano e Acordo de Paris',
    prompt: 'Sancionada em 2010, a Política Nacional de Resíduos Sólidos (PNRS) previa eliminar lixões a céu aberto no país, aumentar os índices de reaproveitamento dos resíduos recicláveis e responsabilizar os grandes produtores de lixo. Porém, em 2019, dados do Panorama dos Resíduos Sólidos no Brasil revelaram que 40% do lixo foi descartado incorretamente em aterros controlados ou lixões a céu aberto.\n(Fonte: abrelpe.org.br/panorama.)',
    subItems: [
      { letter: 'a', prompt: 'Cite e explique dois benefícios para o meio ambiente e/ou para a saúde humana que tornam mais adequados para o descarte de resíduos sólidos os aterros sanitários do que os aterros controlados e lixões a céu aberto.' },
      { letter: 'b', prompt: 'O Protocolo de Kyoto foi um marco no compromisso mundial sobre as alterações climáticas, sendo substituído pelo Acordo de Paris, em vigor desde 2016. Indique o principal gás produzido pela decomposição do lixo orgânico e explique uma forma de utilizá-lo favoravelmente aos compromissos assumidos no âmbito do Acordo de Paris. Indique o nome do processo realizado pelas bactérias para a decomposição da matéria orgânica e obtenção de energia na ausência de oxigênio.' },
    ],
    modelAnswer: [
      'Item a: 1) o solo é impermeabilizado e o chorume é drenado e tratado, o que evita a contaminação do solo e do lençol freático. 2) o lixo é compactado e coberto com terra todos os dias, o que impede a proliferação de ratos, moscas e baratas, vetores de doenças. Também vale a captação dos gases, que reduz o risco de incêndio e a emissão de metano.',
      'Item b: o gás é o metano (CH₄). Captado no aterro, pode ser queimado para gerar eletricidade ou calor. Isso evita que ele chegue à atmosfera, onde retém muito mais calor que o CO₂, e substitui combustíveis fósseis: as duas coisas reduzem o efeito estufa, objetivo do Acordo de Paris. O processo das bactérias é a decomposição (digestão) anaeróbia, por fermentação e metanogênese.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q12', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Coração dos vertebrados: câmaras e endotermia',
    prompt: 'O primeiro órgão semelhante ao coração surgiu em nossa história biológica há mais de 500 milhões de anos e passou por muitas mudanças.\n(Figura: A. L. Kleyte et al., Birth Defects Research Part C, 2014.)',
    figures: [fig('bio-q12', 'Quatro corações com setas do sangue rico (vermelhas) e pobre (azuis) em O₂. I: dois átrios bem separados sobre um único ventrículo, onde as setas se encontram. II: quatro câmaras, com a aorta curvada para a esquerda do animal. III: ventrículo com divisão incompleta, com um vaso roxo entre os outros. IV: quatro câmaras, com a aorta curvada para a direita do animal')],
    subItems: [
      { letter: 'a', prompt: 'Indique a classe de animal vertebrado que apresenta a estrutura do coração correspondente ao esquematizado pelas figuras de I a IV.' },
      { letter: 'b', prompt: 'O surgimento do coração de quatro câmaras e suas subestruturas subjacentes foi um evento crítico na evolução dos vertebrados. Indique um benefício do coração com ventrículos totalmente divididos e associe esse benefício com a rápida expansão e sucesso dos mamíferos.' },
    ],
    modelAnswer: [
      'Item a: I: anfíbio (dois átrios e um ventrículo, onde os sangues se misturam). II: mamífero (quatro câmaras, aorta voltada para a esquerda). III: réptil (ventrículo parcialmente dividido). IV: ave (quatro câmaras, aorta voltada para a direita).',
      'Item b: com os ventrículos separados, o sangue rico em O₂ não se mistura com o pobre em O₂, e os tecidos recebem sangue mais oxigenado. Isso sustenta uma respiração celular mais intensa, cujo calor mantém constante a temperatura do corpo (endotermia). Assim, os mamíferos puderam ficar ativos à noite e em climas frios e ocupar ambientes muito variados.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q13', topicId: 'bio_fisio_vegetal', subject: 'Biologia',
    topic: 'Auxina e citocinina: fototropismo e dominância apical',
    prompt: 'O crescimento e o desenvolvimento das plantas são dependentes dos hormônios vegetais. Situações dependentes da presença e da localização de hormônios vegetais são apresentadas nas figuras 1 e 2. Na figura 2, plantas dos grupos controle e tratamento são idênticas no tempo t1 e houve a remoção do ápice caulinar entre t1 e t2 no grupo tratamento.',
    figures: [fig('bio-q13', 'Figura 1: planta reta em t1 e, em t2, curvada na direção do Sol. Figura 2, controle: de t1 a t3, a planta cresce em altura e as raízes se alongam. Tratamento: em t2, sem a ponta do caule, não cresce em altura e as raízes ficam menores que as do controle; em t3, surgem vários ramos laterais')],
    subItems: [
      { letter: 'a', prompt: 'Em relação à figura 1, explique o fenômeno observado e indique o hormônio vegetal envolvido. Em relação à figura 2, considerando as plantas no tempo t2, explique o efeito do tratamento.' },
      { letter: 'b', prompt: 'Uma vez que o balanço hormonal determina o padrão de ramificação das plantas da figura 2, explique o fenômeno representado no grupo tratamento no tempo t3.' },
    ],
    modelAnswer: [
      'Item a: figura 1: fototropismo positivo, causado pela auxina. Ela migra para o lado menos iluminado do caule, onde as células se alongam mais; o caule se curva para a luz. Figura 2, em t2: a auxina é produzida no ápice caulinar e desce até as raízes. Sem o ápice, falta esse hormônio: o caule para de crescer em altura e as raízes crescem menos que as do controle.',
      'Item b: é a quebra da dominância apical. A auxina que vinha do ápice mantinha as gemas laterais dormentes. Sem ela, a razão auxina/citocinina diminui nessas gemas, e a citocinina, produzida nas raízes, estimula a divisão celular. As gemas brotam e a planta se ramifica. É o princípio da poda.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q14', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Monkeypox: etapas da PCR e duas formas virais',
    prompt: 'A varíola dos macacos é uma zoonose transmitida pelo vírus monkeypox, um vírus de DNA de fita dupla. A transmissão ocorre por contato próximo com lesões, fluidos corporais, gotículas respiratórias e materiais contaminados. O diagnóstico da varíola dos macacos é feito por exames moleculares que confirmam a presença do DNA viral em amostras humanas de lesões cutâneas ou mucosas.\n(Adaptado de bvsms.saude.gov.br. Gráfico adaptado de J. K. Locker et al., Molecular Biology of the Cell, 2000.)',
    figures: [fig('bio-q14', 'Porcentagem de entrada nas células contra o tempo. EEV, linha cheia: 30% em 2 min, 65% em 15 min, 75% em 30 min e 80% em 60 min. IMV, linha tracejada: 25% em 2 min, 35% em 15 min, 50% em 30 min e 66% em 60 min')],
    subItems: [
      { letter: 'a', prompt: 'O exame de Reação em Cadeia da Polimerase (PCR) convencional baseia-se na amplificação do DNA em três etapas sequenciais: desnaturação, anelamento ou hibridização, e extensão ou polimerização. Explique as três etapas do exame de PCR convencional para a detecção do DNA viral.' },
      { letter: 'b', prompt: 'Durante a formação dos vírus da família do monkeypox, duas formas infectantes com o mesmo DNA de fita dupla são produzidas pela célula hospedeira: o vírus maduro intracelular (IMV) e o vírus envelopado extracelular (EEV). A membrana das cisternas do complexo de Golgi faz parte apenas do envoltório do EEV. A figura apresenta os resultados de um experimento de infecção de células em que foi adicionado o mesmo número de partículas virais, e foi analisada a porcentagem de entrada, em função do tempo, das formas IMV e EEV. Considerando os dados apresentados, indique a forma viral com maior capacidade de infecção. Justifique a sua resposta. Cite um mecanismo de liberação para cada forma viral da célula hospedeira.' },
    ],
    modelAnswer: [
      'Item a: 1) desnaturação: o aquecimento (cerca de 95 °C) rompe as ligações de hidrogênio e separa as duas fitas do DNA. 2) anelamento: a temperatura baixa, e os primers se ligam às sequências complementares do DNA viral. 3) extensão: a Taq polimerase, que resiste ao calor, acrescenta nucleotídeos a partir dos primers e forma novas fitas. O ciclo se repete e dobra o número de cópias a cada vez; se não houver vírus, não há amplificação.',
      'Item b: EEV. Com o mesmo número de partículas, ele entra mais depressa e em maior proporção: em 15 minutos, cerca de 65% contra 35% do IMV; em 60, cerca de 80% contra 66%. Liberação: o IMV sai com a lise, o rompimento da célula hospedeira. O EEV sai por exocitose: seu envoltório, vindo do Golgi, se funde com a membrana plasmática.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q15', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Autocura do concreto: carbonato de cálcio e pKa',
    prompt: 'O concreto tem alta tendência a formar fissuras que reduzem sua vida útil e elevam custos de reposição. A autocura do concreto convencional é o preenchimento de suas fissuras, o que ocorre a partir da hidratação do óxido de cálcio presente na composição do próprio concreto. A hidratação produz hidróxido de cálcio, que reage com o dióxido de carbono presente na atmosfera ambiente. O bioconcreto, um novo produto no mercado, é caracterizado pela presença de bactérias cujas cargas negativas em sua superfície atraem íons metálicos positivos que precipitam com ânions do ambiente do concreto; forma-se, com isso, um sólido pouco solúvel, responsável por fechar as fissuras.',
    figures: [fig('bio-q15', 'Bactéria com flagelo, com íons 2+ e 2− ao redor da superfície; em uma das pontas, acumulam-se grãos do sólido formado')],
    subItems: [
      { letter: 'a', prompt: 'A partir do texto acima, equacione os processos químicos descritos na autocura do concreto convencional. Forneça o nome do produto que promove a reparação das fissuras e comente sobre sua solubilidade em água.' },
      { letter: 'b', prompt: 'Em relação aos ânions do ambiente na autocura do bioconcreto, um texto científico relata: “Em pH mais alto, as espécies carbonatadas estão desprotonadas. Como resultado, mais carbonato (CO₃²⁻) está disponível para precipitação. Da mesma forma, o grupo fosfato (PO₄³⁻) estará sujeito a mudanças na protonação, dependendo do pH do meio. O grupo sulfato (SO₄²⁻) normalmente estará desprotonado devido aos seus baixos valores de pKa. Assim, a precipitação em pH baixo é possível, mas se aplica, no ambiente do concreto, principalmente ao fosfato e ao sulfato.” Equacione os equilíbrios ácido-base em que, necessariamente, apareçam esses ânions. Comente comparativamente os valores de pKa do ácido associado ao carbonato com os ácidos associados ao sulfato e ao fosfato.' },
    ],
    modelAnswer: [
      'Item a: hidratação: CaO + H₂O → Ca(OH)₂. Reação com o gás carbônico: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O. O produto que fecha as fissuras é o carbonato de cálcio, pouco solúvel em água: por isso precipita e permanece na fissura.',
      'Item b: HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺; HPO₄²⁻ + H₂O ⇌ PO₄³⁻ + H₃O⁺; HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺. Pelo texto, o carbonato só fica disponível em pH alto, enquanto sulfato e fosfato precipitam também em pH baixo; a banca conclui que o ácido do carbonato é o mais fraco, com o maior pKa. Isso vale para os ácidos de partida: pKa de cerca de 6,4 para o H₂CO₃, 2,1 para o H₃PO₄ e negativo para o H₂SO₄. (A comparação entre HCO₃⁻, cerca de 10,3, e HPO₄²⁻, cerca de 12,3, daria o contrário; em pH baixo, o fosfato que precipita está protonado.)',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q16', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Plástico vira combustível: catalisador de rutênio e pressão de H₂',
    prompt: 'Em um artigo científico, os autores apresentam a figura A com o objetivo de resumir os aspectos mais importantes de um estudo realizado. A figura B mostra alguns resultados.',
    figures: [
      fig('bio-q16b', 'Figura A. No mar, garrafa, sacola e frasco de plástico entram numa seta com a indicação “Em solvente”. Dentro dela, um serrote com a inscrição Ru corta uma longa cadeia de carbonos, cercada de moléculas de H₂. Do outro lado saem barril de combustível, avião e caminhão'),
      fig('bio-q16', 'Figura B. Distribuição de produto, em %, contra a pressão de H₂, em bar; C8-C16, C17-C22 e C23-C38. 0 bar: nada. 10: 37, 24 e 8. 20: 58, 11 e 0. 30: 61, 14 e 0. 40: 54, 25 e 2. 50: 47, 30 e 8. 60: 38, 32 e 18. Valores aproximados'),
    ],
    subItems: [
      { letter: 'a', prompt: 'A partir da figura A, indique a finalidade do experimento, nomeie o processo de transformação e descreva como o experimento foi conduzido. Não deixe de citar aspectos químicos representados pelos elementos gráficos da figura.' },
      { letter: 'b', prompt: 'A figura B mostra alguns resultados obtidos no referido trabalho. Tendo em vista os dados apresentados, proponha a pressão que deve ser escolhida para a produção com maior proporção de hidrocarbonetos mais leves. Justifique sua escolha.' },
    ],
    modelAnswer: [
      'Item a: a finalidade é transformar plástico descartado em combustíveis líquidos, para caminhões e aviões. O processo é um craqueamento catalítico, com hidrogênio. O plástico, um polímero de cadeia longa de carbonos, foi colocado em solvente com um catalisador de rutênio (o serrote “Ru”) e H₂. O catalisador facilita a quebra das ligações C–C, e o hidrogênio completa as pontas: formam-se hidrocarbonetos de cadeia menor.',
      'Item b: 20 bar. Nessa pressão não se forma a fração pesada (C23-C38), e os leves (C8-C16) são cerca de 58 dos 69% de produtos, ou 84% do total. Em 30 bar, a situação é parecida: também sem pesados, com cerca de 81% de leves, e a resposta também é aceita. Acima disso, crescem as frações mais pesadas.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q17', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Bebida láctea: comparar tabelas e conferir a mistura',
    prompt: 'Nos últimos tempos, os consumidores observaram que, nas gôndolas dos supermercados, apareceram vários produtos alternativos derivados de leite, como as bebidas lácteas. Matéria veiculada recentemente em portal de notícias questiona: “Essas bebidas lácteas são saudáveis?”. O entrevistado responde: “O soro de leite pode ser consumido como leite sem problema, já que é similar ao leite desnatado, porém sem gordura”. A reportagem traz ainda uma série de informações sobre a composição do leite, do soro e de uma bebida láctea, conforme apresentado na tabela 1.\n\nComparação para 1 copo de 200 mL\n\nTabela 1 (leite integral; soro; bebida láctea*)\n• Proteínas / g: 6,6; 1,5; 2,4\n• Gorduras / g: 8,0; 0,5; 4,0\n• Lactose / g: 9,8; 9,8; 9,8\n• Cálcio / mg: 280; 70; 95\n\nTabela 2 (leite desnatado**)\n• Proteínas: 5,8 g; gorduras: 1,0 g; lactose: 10 g; cálcio: 260 mg\n\n*A composição da bebida láctea foi calculada considerando uma mistura de 60% de soro de leite e 40% de leite integral.\n**Dados obtidos a partir do rótulo de um produto comercializado.',
    subItems: [
      { letter: 'a', prompt: 'Com base nas informações das duas tabelas, você concorda totalmente, concorda parcialmente ou discorda da declaração atribuída ao entrevistado? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Considerando que os dados da bebida láctea tenham sido calculados em conformidade com o que se informa no rodapé da tabela 1, e que os outros dados dessa tabela estejam corretos, há algum erro nos dados da bebida láctea? Justifique.' },
    ],
    modelAnswer: [
      'Item a: concordo parcialmente. A lactose é praticamente igual (9,8 e 10 g), e o soro tem pouca gordura, embora não zero: 0,5 g. Mas o soro tem muito menos proteína (1,5 contra 5,8 g) e muito menos cálcio (70 contra 260 mg). Nutricionalmente, portanto, ele não substitui o leite desnatado.',
      'Item b: sim, em três dos quatro valores. Média ponderada, 0,6 × soro + 0,4 × leite integral: proteínas, 0,9 + 2,64 = 3,54 g (consta 2,4); gorduras, 0,3 + 3,2 = 3,5 g (consta 4,0); lactose, 5,88 + 3,92 = 9,8 g (correto); cálcio, 42 + 112 = 154 mg (consta 95).',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q18', topicId: 'qui_inorganica', subject: 'Química',
    topic: 'Da Eco-92 à COP-27: catalisador, flex, diesel e gases',
    prompt: 'A linha do tempo apresenta eventos que ocorreram mundialmente com o objetivo comum de tentar estabelecer acordos entre os diferentes países para a mitigação de problemas ambientais – e algumas normativas (ações) adotadas no âmbito brasileiro (caixas de texto).',
    figures: [
      fig('bio-q18', 'Linha do tempo: Eco-92, 1992, obrigatoriedade no uso de catalisadores automotivos; Rio+10, 2003, venda de automóveis com motor a álcool e gasolina (flex); Rio+20, 2012, redução do teor de enxofre no diesel para 10 ppm; COP-27, com um ponto de interrogação'),
      fig('bio-q18b', 'Ilha com campos cultivados, rio e cidade, de onde saem três nuvens em forma de árvore, com CH₄, NO₂ e CO₂'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Cite um benefício, do ponto de vista da diminuição de problemas ambientais, obtido com cada uma das ações apontadas na linha do tempo. Proponha uma ação na mesma direção das ações adotadas anteriormente e justifique seu benefício no contexto atual.' },
      { letter: 'b', prompt: 'Já em 1828, o cientista José Bonifácio de Andrada e Silva, conhecido como Patriarca da Independência, escreveu: “Nossas preciosas matas desaparecem, vítimas do fogo e do machado, da ignorância e do egoísmo. Sem vegetação, nosso belo Brasil ficará reduzido aos desertos áridos da Líbia. Virá então o dia em que a ultrajada natureza se ache vingada de tantos crimes”. Associe a visão de José Bonifácio a exemplos de atividades humanas e aponte, para cada atividade, o(s) gás(es) gerado(s), em conformidade com a segunda figura.' },
    ],
    modelAnswer: [
      'Item a: catalisador (1992): converte CO, NOₓ e hidrocarbonetos do escapamento em CO₂, N₂ e H₂O, menos tóxicos. Carro flex (2003): permite usar etanol, renovável; o CO₂ da queima é em grande parte reabsorvido pela cana. Diesel com 10 ppm de enxofre (2012): emite menos SO₂, causa de chuva ácida. Proposta: ampliar os veículos elétricos ou a hidrogênio verde, que não emitem CO₂ ao rodar; o ganho é grande no Brasil, que tem muita eletricidade renovável.',
      'Item b: o “fogo” são as queimadas para abrir pastos e lavouras: geram CO₂ e óxidos de nitrogênio (NO₂). O “machado” é o desmatamento: a madeira queimada ou decomposta emite CO₂, e a mata deixa de absorvê-lo. A pecuária que ocupa a área gera CH₄, pela digestão do gado. As cidades e os transportes, que também tomam o lugar das matas, emitem CO₂ e NO₂ pela queima de combustíveis.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q19', topicId: 'qui_polaridade_geometria', subject: 'Química',
    topic: 'Mutação do coronavírus: ligação de hidrogênio e contágio',
    prompt: 'Um estudo realizado em 2021 identificou que a troca de um dos aminoácidos da proteína Spark (grafia da prova para a proteína Spike) do novo coronavírus pode ser um dos fatores que influencia uma maior taxa de contágio em uma de suas mutações. Na troca, o aminoácido asparagina (Asn) da posição 501 é substituído por tirosina (Tyr). Essa troca faz com que a cadeia da proteína Spark alterada (Y501) interaja com a cadeia proteica das células receptoras diferentemente de como interage a cadeia da proteína original (N501). A primeira figura ilustra parte das interações intermoleculares entre os receptores celulares e a proteína do vírus original (N501) e a da mutação (Y501).',
    figures: [
      fig('bio-q19', 'Aminoácidos do receptor ligados aos da proteína; traço azul é ligação de hidrogênio, faixa laranja é interação de Van der Waals. N501: Asn501 só tem faixas laranja, com Lys353 e Tyr41. Y501: Tyr501 tem traço azul e faixa laranja com Lys353 e faixa laranja com Tyr41'),
      fig('bio-q19b', 'Fórmulas. Tirosina: anel benzênico com OH, ligado a CH₂, a CH com NH₂ e a COOH. Lisina: NH₂ na ponta de uma cadeia de quatro CH₂, ligada a CH com NH₂ e a COOH'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Identifique as diferenças nas interações intermoleculares entre os aminoácidos citados na troca e os aminoácidos do receptor celular. Justifique a alteração na taxa de contágio, considerando apenas mudanças nas energias das interações intermoleculares.' },
      { letter: 'b', prompt: 'Considerando apenas a tirosina (Tyr501), explique e represente como esse aminoácido se liga ao seu vizinho (Tyr449) na proteína Spark. Escolha um dos tipos de interações que ocorrem entre a (Tyr501) e a (Lys353) do receptor celular e explique e represente como essa interação se estabelece.' },
    ],
    modelAnswer: [
      'Item a: no vírus original, a Asn501 só faz interações de Van der Waals com o receptor. No mutante, a Tyr501 faz Van der Waals e também ligação de hidrogênio com a Lys353. A ligação de hidrogênio é mais forte que as de Van der Waals: a proteína se prende melhor ao receptor, o vírus entra nas células com mais facilidade e o contágio aumenta.',
      'Item b: a banca espera a ligação peptídica: o –COOH de um aminoácido reage com o –NH₂ do outro, sai uma molécula de água e forma-se uma ligação covalente, –CO–NH–. (A rigor, ela une aminoácidos seguidos na cadeia, e 449 e 501 não são consecutivos: só pertencem à mesma cadeia peptídica.) Com a Lys353: ligação de hidrogênio, atração entre o H ligado a um átomo muito eletronegativo e o par de elétrons de outro. Represente com linha pontilhada: –O–H···NH₂–, do OH da tirosina ao N da lisina.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2023_bio_q20', topicId: 'qui_polaridade_geometria', subject: 'Química',
    topic: 'Protetor solar: permeabilidade, massa molar e PFAS',
    prompt: 'Apesar dos benefícios de proteção que o uso de cosméticos e bloqueadores solares traz à pele, sua presença também se conecta a problemas ambientais e de saúde. Para evitar reaplicações desnecessárias de bloqueadores de UV, a permeabilidade do princípio ativo na pele deve ser relativamente baixa. Essa permeabilidade pode ser descrita quantitativamente pelo coeficiente de permeabilidade, Kp (cm/s), que pode ser calculado a partir da massa molar M do produto químico e de seu coeficiente de partição Kow = [soluto em octanol] / [soluto em água]. A relação empírica entre essas grandezas é dada pela equação:\n\nlog Kp = 0,71·log Kow − 0,0061·M − 6,3',
    figures: [fig('bio-q20', 'PFAS em cosméticos como rímel, base e batom. À esquerda, setas ligam os olhos ao canal lacrimal, a pele junto ao nariz aos pulmões e a boca ao estômago. À direita, um caminhão descarta embalagens num aterro; pontos pretos passam do solo para a água subterrânea, de onde uma seta volta ao estômago')],
    subItems: [
      { letter: 'a', prompt: 'De acordo com esse modelo matemático, discuta, do ponto de vista quantitativo, como a massa molar e a hidrofobicidade do princípio ativo se correlacionam com o tempo de reaplicação do protetor.' },
      { letter: 'b', prompt: 'Acredita-se que a presença de compostos per- e poli-fluoroalquis (PFAS) em cosméticos pode aumentar o conforto de uso, a durabilidade e a capacidade de espalhamento do cosmético. Sua presença em cosméticos, no entanto, pode vir de transformações de outros componentes presentes e não da adição intencional. A figura ilustra um trabalho sobre a presença dos PFAS em cosméticos. Interprete a figura levando em conta as informações dadas.' },
    ],
    modelAnswer: [
      'Item a: quanto maior o Kp, mais o princípio ativo entra na pele e mais cedo é preciso reaplicar. Massa molar: o coeficiente é negativo; 100 g/mol a mais reduzem log Kp em 0,61, e Kp cai a cerca de 1/4: o tempo de reaplicação aumenta. Hidrofobicidade: quanto mais hidrofóbico, maior o Kow; um Kow dez vezes maior soma 0,71 a log Kp, e Kp fica cerca de 5 vezes maior: o tempo de reaplicação diminui.',
      'Item b: a figura mostra que os PFAS, adicionados ou formados por transformação de outros componentes, chegam ao corpo por dois caminhos. Direto: do rímel, da base e do batom, eles entram pelo canal lacrimal, pela inalação e pela ingestão. Indireto: as embalagens descartadas no solo liberam PFAS, que se infiltram até a água subterrânea e voltam às pessoas que a bebem. O conforto de uso, portanto, traz risco à saúde e ao ambiente.',
    ],
    suggestedMinutes: 14,
  },
];

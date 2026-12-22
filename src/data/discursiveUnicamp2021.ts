// Unicamp 2021, 2ª fase: o 1º dia (comum) e o 2º dia de Ciências Biológicas /
// Saúde, com 22 questões. Respostas escritas para o CRIVO e conferidas com a
// prova comentada da Comvest, item por item, sem copiar o texto. Rap, poemas
// contemporâneos, vídeos, charge e fotos com direitos entram descritos, só com
// os trechos de que a questão depende e link para o caderno; Vieira, Júlia
// Lopes de Almeida e De Heem estão em domínio público.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const PROVAS = 'https://www.comvest.unicamp.br/vest2021/F2/provas';
const fig = (nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/unicamp-2021/${nome}.webp`), alt });
const dia1 = { board: 'Unicamp / Comvest', year: 2021, sourceUrl: `${PROVAS}/2021F2redporing.pdf` } as const;
const bio = { board: 'Unicamp / Comvest', year: 2021, sourceUrl: `${PROVAS}/2021F2CB.pdf` } as const;

export const unicamp2021Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q01', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Racionais MC’s: “Fórmula mágica da paz” e o estudo do rap',
    prompt: '“É preciso também que nos questionemos sobre a finalidade última das obras que julgamos dignas de serem estudadas. Em regra geral, o leitor não profissional, tanto hoje quanto ontem, lê essas obras para encontrar um sentido que lhe permita compreender melhor o homem e o mundo, para nelas descobrir uma beleza que enriqueça sua existência; ao fazê-lo, ele compreende melhor a si mesmo.”\n(Adaptado de T. Todorov, A literatura em perigo. São Paulo: Difel, 2009, p. 32-33.)\n\nFÓRMULA MÁGICA DA PAZ (Racionais MC’s, Sobrevivendo no inferno. São Paulo: Companhia das Letras, 2018, p. 121 e 129). O excerto completo está no caderno oficial. Nele, o eu lírico afirma o apego à sua área, de onde não quer fugir. Versos de que a questão depende:\n\nEssa porra é um campo minado (...)\nA gente vive se matando, irmão, por quê?\nNão me olhe assim, eu sou igual a você\nDescanse o seu gatilho, descanse o seu gatilho\nEntre no trem da malandragem, meu rap é o trilho [último verso]',
    subItems: [
      { letter: 'a', prompt: 'Identifique, nos versos transcritos acima, uma expressão que se opõe ao título da canção e uma outra que o confirma. Explique o título da canção considerando o último verso.' },
      { letter: 'b', prompt: 'Com base no trecho de Todorov e no excerto da canção, formule dois argumentos (um ético e um estético) que justifiquem o estudo do rap.' },
    ],
    modelAnswer: [
      'Item a: opõe-se: “campo minado”, imagem da favela como território de guerra. Confirma: “descanse o seu gatilho”, pedido para largar as armas. O título fala de uma fórmula “mágica” porque a paz parece difícil de alcançar naquele lugar. O último verso indica o caminho possível: o rap é o “trilho”, a arte que conduz os jovens para fora da violência.',
      'Item b: ético: o rap dá voz a quem vive na periferia e conta a violência de dentro; estudá-lo leva a reconhecer o outro como igual (“eu sou igual a você”) e a compreender melhor o mundo, como quer Todorov. Estético: o rap tem beleza e regras próprias, como o ritmo falado, as rimas, a gíria e as metáforas (“campo minado”, “trem”, “trilho”); conhecê-las amplia a sensibilidade e enriquece a existência do leitor.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q02', topicId: 'por_lit_classica_barroca', subject: 'Português',
    topic: 'Vieira: a peroração do Sermão de 1672',
    prompt: 'Peroração, do latim perorātio, peroratiōnis, de perorāre, significa concluir, arrematar, acabar. Corresponde à parte final do sermão, caracterizada geralmente pela recapitulação, pela amplificação de uma ideia e pela comoção do auditório. Sua finalidade última é comover e mover os ouvintes, isto é, emocionar e mover o ânimo do público para a ação.\n(Adaptado de Flávio Antônio Fernandes Reis, “Peroração”, E-dicionário de termos literários.)\n\n“Mortos, mortos, desenganai estes vivos! Dizei-nos que pensamentos e que sentimentos foram os vossos, quando entrastes e saístes pelas portas da morte. (...) Entre essas duas portas se acha subitamente o homem no momento da morte, sem poder tornar atrás, nem parar, nem fugir, nem dilatar, senão entrar para onde não sabe, e para sempre. Oh que transe tão apertado! Oh que passo tão estreito! Oh que momento tão terrível!”\n(Antonio Vieira, “Sermão de 1672”. Sermões de Quarta-feira de Cinza. A arte de morrer. São Paulo: Nova Alexandria, 1994, p. 65.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique e explique as duas estratégias retóricas utilizadas por Vieira ao encaminhar-se para a conclusão do Sermão de 1672.' },
      { letter: 'b', prompt: 'Com que sentimentos o pregador busca sensibilizar os ouvintes? Que ação procura estimular nos cristãos?' },
    ],
    modelAnswer: [
      'Item a: 1) O chamado aos mortos: Vieira fala com eles e pede que contem o que sentiram. Isso dramatiza a passagem para a morte e dá aos vivos uma testemunha imaginária. 2) A sequência de exclamações iniciadas por “Oh que...”: a repetição e a gradação (“apertado”, “estreito”, “terrível”) amplificam a ideia e aumentam a tensão do momento final.',
      'Item b: medo e aflição diante da morte, que chega de repente, não tem volta e leva a um destino desconhecido e eterno. Com isso, quer levar os cristãos a agir agora: arrepender-se, desapegar-se dos bens e prazeres do mundo e viver conforme a Igreja, para alcançar a salvação.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q03', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'A falência: Ruth, Sancha e o racismo depois da abolição',
    prompt: '“A literatura deve, portanto, ser lida e estudada porque oferece um meio de preservar e transmitir a experiência dos outros, aqueles que estão distantes de nós no espaço e no tempo, ou que diferem de nós por suas condições de vida. Ela nos torna sensíveis ao fato de que os outros são muito diversos e que seus valores se distanciam dos nossos.”\n(Antoine Compagnon, Literatura para quê? Belo Horizonte: Editora UFMG, 2009, p. 46-47.)\n\n“E tudo dela repugnava a Ruth: a estupidez, a humildade, a cor, a forma, o cheiro; mas percebera que também ali havia uma alma e sofrimento, e então, com lágrimas nos olhos, perguntava a Deus, ao grande Pai misericordioso, por que a criara, a ela, tão branca e tão bonita, e fizera com o mesmo sopro aquela carne de trevas, aquele corpo feio da Sancha imunda? Que reparasse aquela injustiça tremenda e alegrasse em felicidade perfeita o coração da negra.\n─ Sim, o coração dela deve ser da mesma cor que o meu, cismava Ruth, confusa, com os olhos no altar.”\n(Júlia Lopes de Almeida, A falência. Campinas: Editora da Unicamp, 2018, p. 235.)',
    subItems: [
      { letter: 'a', prompt: 'Indique duas palavras do texto de A falência que marcam a tensão entre matéria e espírito. Explique como essa tensão é vivida pela personagem.' },
      { letter: 'b', prompt: 'Relacione as duas últimas frases da passagem do romance com as reflexões de Compagnon, considerando as condições de trabalho na sociedade brasileira ao final do século XIX.' },
    ],
    modelAnswer: [
      'Item a: “corpo” (ou “carne”) e “alma” (ou “sopro”). Ruth sente repulsa pelo corpo de Sancha, reflexo do racismo em que foi educada; ao mesmo tempo, percebe nela uma alma que sofre, criada pelo mesmo Deus. Vive, então, um conflito moral: se as duas são iguais em espírito, nada justifica que a cor e a aparência as façam desiguais na vida.',
      'Item b: ao pedir que Deus repare a injustiça e ao supor que os corações têm a mesma cor, Ruth se aproxima de quem é diferente dela, ainda que com preconceito. É o que diz Compagnon: a literatura transmite a experiência dos outros e nos torna sensíveis a eles. O romance mostra o Brasil logo após a abolição, em que mulheres negras como Sancha continuavam em trabalho doméstico sem direitos e sob castigos. Quem o lê hoje conhece essa realidade e os valores que a sustentavam.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q04', topicId: 'por_sintaxe', subject: 'Português',
    topic: '“Mas” e “e”: conjunções, capacitismo e anticapacitismo',
    prompt: 'Leia a definição e o resumo de parte do vídeo feito por Regina Casé e a filha Benedita no dia do surdo.\n\nCa·pa·ci·tis·mo (s.m.): termo usado para descrever a discriminação e a opressão contra pessoas com deficiência, que abrange desde a acessibilidade até a forma como a sociedade trata essas pessoas.\n\nVídeo (a transcrição está no caderno oficial). Regina conta que Benedita tem uma perda auditiva severa e que as duas resolveram ajudar as pessoas a se comunicar com ela. Explica que não se deve falar de costas, porque a pessoa pode depender da leitura labial, e que não é preciso gritar. Continua: “Outra coisa que acontece direto: em vez de falarem com a pessoa surda, perguntam para a pessoa que está do lado. E para terminar, é uma loucura quando alguém fala: ‘Nossa, mas ela é tão linda! Ninguém diz que ela é surda’. Procure saber o que é capacitismo e daqui para frente seja anticapacitista! Ela é linda. E é surda!”.\n(Adaptado de Regina Casé, Instagram.)',
    subItems: [
      { letter: 'a', prompt: 'Considerando as noções de capacitismo e anticapacitismo, explique o uso de “mas” e de “e” nas frases “Nossa, mas ela é tão linda!” “Ela é linda. E é surda!”.' },
      { letter: 'b', prompt: 'Apontando as dificuldades de comunicação com uma pessoa surda, Regina Casé observa que uma situação frequente é o interlocutor dirigir-se a quem está ao lado da pessoa. Nesse caso, trata-se de uma atitude capacitista ou anticapacitista? Explique.' },
    ],
    modelAnswer: [
      'Item a: “mas” é conjunção adversativa: opõe beleza e surdez, como se uma pessoa surda não devesse ser bonita. A surpresa revela capacitismo. “E” é conjunção aditiva: soma as duas características, sem conflito entre elas. Benedita é linda e é surda; ao trocar a oposição pela soma, a mãe faz uma afirmação anticapacitista.',
      'Item b: capacitista. Quem pergunta ao acompanhante supõe que a pessoa surda não é capaz de entender nem de responder por si e a exclui da conversa. Ela pode se comunicar por leitura labial, aparelho, Libras ou escrita; o correto é falar com ela, de frente.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q05', topicId: 'por_texto', subject: 'Português',
    topic: 'O dilema das redes: rede, pescador e a quem “enredados” se refere',
    prompt: 'Texto 1. “O dilema das redes (2020) aborda um dilema comum em documentários desse tipo. É, sem dúvida, importante a denúncia vinda dos empresários desse setor que lucraram muito com a criação de empresas digitais que monopolizam as redes: a revelação de seu funcionamento, de seus preocupantes efeitos sobre as pessoas e de sua perniciosa influência em processos políticos – uma espécie de crise de consciência. Contudo, eles parecem não entender exatamente que são eles os protagonistas. Empenhados em desenvolver uma ‘ferramenta’ capaz de integrar as pessoas, viram-se enredados nessa rede cuja finalidade era prender a atenção e servir de plataforma de marketing.\nOra, é evidente que são empresas que querem lucros, portanto, não são exatamente ‘ferramentas’. O documentário afasta a resposta simples de que o produto que vendem são os dados capturados por essas plataformas. Elas funcionam mapeando comportamentos e padrões de modo a dirigir a oferta do produto com um alto grau de certeza de consumo. E é aqui que a discussão fica interessante: qual é, afinal, o produto? A resposta do documentário é simples: nós.”\n(Adaptado de Mauro Iasi, O dilema do dilema das redes: a internet é o ópio do povo. Blog da Boitempo, 2020.)\n\nTexto 2 (descrição da charge, que está no caderno oficial). De pé num barco, um pescador lança uma grande rede sobre a água. Lá embaixo, um peixe diz a outro: “Sabe... Eu acho que o dilema não é a rede... mas o pescador!!!”.',
    subItems: [
      { letter: 'a', prompt: 'Considerando o primeiro parágrafo do texto 1, indique dois substantivos a que a expressão “viram-se enredados” se refere.' },
      { letter: 'b', prompt: 'Considere a charge (Texto 2) e, com base na finalidade das “ferramentas” (discutidas no primeiro e no segundo parágrafos do Texto 1), explique por que o dilema não é da rede.' },
    ],
    modelAnswer: [
      'Item a: “empresários” e “protagonistas”. O pronome “eles” retoma os empresários do setor, chamados em seguida de protagonistas: são eles que se viram enredados.',
      'Item b: a rede é só um instrumento; o problema é quem a usa e para quê. A ferramenta foi apresentada como meio de integrar pessoas, mas as empresas a usam para prender a atenção, mapear comportamentos e vender, em busca de lucro. A charge joga com os dois sentidos de “rede”: assim como a rede de pesca só captura o peixe porque o pescador a lança, a rede digital só captura o usuário porque os donos a projetam para isso.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q06', topicId: 'por_texto', subject: 'Português',
    topic: 'Audino Vilão: democracia na linguagem da periferia',
    prompt: 'Texto 1. Audino Vilão é o pseudônimo de Marcelo Marques. O universitário paulista de 18 anos cursa Licenciatura em História e produz vídeos em que traduz conceitos filosóficos complexos em linguagem coloquial, com gírias típicas das periferias do Estado de São Paulo. Ele entende que é preciso valorizar a cultura do aluno, o dialeto dele, seu conhecimento de vida.\n(Adaptado de Bárbara Martins, hypeness.com.br, 2020.)\n\nTexto 2 (trechos do vídeo; a transcrição maior está no caderno oficial).\nPrimeiro parágrafo, sobre a origem da democracia em Atenas, depois de governos autoritários: “Aí os caras saíram do poder, o povo se uniu e pensou: Parça, e se nós fizesse esse bagulho agora, e se nós mandasse nesse bagulho aí? (...) Só que, naquela época, pra você participar da democracia você precisava ser homem, maior de 21 anos, precisava possuir terras e... o mais importante: você precisava ser cidadão ateniense. Você não poderia ser nem mulher, nem escravo. Então era um bagulho meio elitista, tá ligado?”\nSegundo parágrafo: “Democracia é uma forma de governo onde todo mundo pode participar. (...) A democracia também acontece quando você vai lá e cobra o político: e aí, mano, cadê as escola?”\n(Adaptado de Audino Vilão, Instagram, 2020.)',
    subItems: [
      { letter: 'a', prompt: 'Cite duas características da democracia grega que, segundo Audino Vilão, a diferenciam do conceito atual de democracia.' },
      { letter: 'b', prompt: 'A quem se dirigem os vocativos “Parça” (no primeiro parágrafo), e “mano” (no segundo parágrafo)?' },
    ],
    modelAnswer: [
      'Item a: na democracia ateniense só participavam homens (mulheres e escravos ficavam de fora) e era preciso possuir terras. Também se exigia ser cidadão ateniense e maior de 21 anos. Hoje, em princípio, todos podem participar, sem distinção de gênero ou de riqueza.',
      'Item b: “Parça” se dirige aos próprios atenienses: é o povo falando entre si, na cena imaginada da criação da democracia. “Mano” se dirige ao político de hoje, de quem o cidadão cobra escolas.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q07', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Penélope, de Ana Martins Marques: traça, traças e tramas',
    prompt: 'Durante anos, Penélope esperou que seu marido, Ulisses, retornasse da Guerra de Troia. Essa viagem é o tema da Odisseia, poema épico grego atribuído a Homero. Como os anos passavam e não havia notícias de Ulisses, o pai de Penélope sugeriu que ela se casasse novamente. Diante da insistência do pai, resolveu aceitar a corte dos pretendentes, com a condição de que o novo casamento somente aconteceria depois que ela terminasse de tecer um sudário, que serviria de mortalha para Laerte, pai de Ulisses. Durante o dia, aos olhos de todos, Penélope tecia, e à noite, secretamente, desmanchava todo o trabalho. Com esse artifício, adiava a escolha de outro marido até a volta de Ulisses.\n(Adaptado de Penélope, Wikipédia.)\n\nO poema “Penélope (I)” (Ana Martins Marques, A vida submarina. Belo Horizonte: Scriptum, 2009, p. 105) tem cinco estrofes de dois versos, que contrapõem o dia e a noite; o texto completo está no caderno oficial. As duas de que a questão depende:\n\n[2ª estrofe]\nO que o dia traça\na noite esgarça.\n\n[3ª estrofe]\nDe dia, tramas,\nde noite, traças.',
    subItems: [
      { letter: 'a', prompt: 'Como as palavras “traça” (na segunda estrofe) e “traças” (na terceira estrofe) constroem uma relação antitética no poema?' },
      { letter: 'b', prompt: 'No poema, a palavra “tramas” remete a Penélope por duas razões. Quais são elas? Explique.' },
    ],
    modelAnswer: [
      'Item a: “traça” é o verbo traçar: desenhar, planejar, compor; está ligado ao dia, quando o tecido é feito. “Traças” é o substantivo que nomeia os insetos que roem panos e papéis; está ligado à noite, quando o tecido é desfeito. Palavras quase iguais no som opõem, assim, construir e destruir.',
      'Item b: 1) trama é o conjunto de fios cruzados do tecido: o sudário que Penélope tece de dia. 2) trama é também um plano, um ardil: o truque de desmanchar o trabalho à noite para enganar os pretendentes e ganhar tempo até a volta de Ulisses.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q08', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Menimelímetros, de Luz Ribeiro: neologismo e jogo de palavras',
    prompt: 'A questão traz excertos do poema Menimelímetros, de Luz Ribeiro, poeta do Slam das Minas de São Paulo, apresentado performaticamente em slams no Brasil. O texto está no caderno oficial. O poema fala dos meninos que “passam liso” por becos e vielas, sonham com coisas pequenas (um picolé, um chinelo) e vivem sob a violência. Versos de que a questão depende:\n\n[2ª estrofe]\nsabe quantos centímetros cabem em um menino?\nsabe de quantos metros ele despenca\nquando uma bala perdida o encontra?\n\n[3ª estrofe]\ntão tudo fora das grades escolares\nnunca tiveram reforço – de ninguém\nmas reforçam a força e a tática\ndo tráfico, mais um refém (...)\n\n[última estrofe]\num aviso: quanto mais retinto o menino\nmais fácil de ser extinto\nseus centímetros não suportam 9 milímetros\nporque esses meninos\nesses meninos sentem metros',
    subItems: [
      { letter: 'a', prompt: 'O título Menimelímetros é um neologismo que funde ao menos duas palavras. Quais são essas palavras? Transcreva os versos que sintetizam o título do poema.' },
      { letter: 'b', prompt: 'Na terceira estrofe, há um jogo de palavras. Identifique esse jogo de palavras e explique a relação de causa e consequência estabelecida por ele.' },
    ],
    modelAnswer: [
      'Item a: “menino” e “milímetros” (há ainda eco de “centímetros” e “metros”). Versos: “um aviso: quanto mais retinto o menino / mais fácil de ser extinto / seus centímetros não suportam 9 milímetros / porque esses meninos / esses meninos sentem metros”. O corpo pequeno do menino negro é medido contra a bala de 9 milímetros.',
      'Item b: o jogo é entre “reforço” e “reforçam”. O substantivo indica o apoio escolar e social que os meninos nunca tiveram; o verbo indica a força que eles dão ao tráfico. A falta do primeiro causa o segundo: sem escola nem amparo, eles acabam aliciados pelo crime, de que são também reféns.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q09', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Microplastics e Guppyfriend: poluição e temperatura da água',
    prompt: 'Texto A. Microplastics are tiny particles composed of plastic that have been becoming a worrisome problem in the oceans. Besides a direct contribution to pollution, microplastics can also release chemicals such as plasticizers and flame retardants into the water they are in. An investigation carried out by the Virginia Institute of Marine Science found that water temperature and salinity can have an effect on how much of these chemicals are released from microplastics, reinforcing the need to keep these materials out of the environment.\n(Adaptado de marinedebris.noaa.gov.)\n\nTexto B. The Guppyfriend Washing Bag is the most effective hands-on solution against microplastic pollution from washing. It reduces fiber shedding and protects your clothes. It filters the few fibers that do break and it’s a reminder to change our washing rituals.\n(us.guppyfriend.com.)\n\nA imagem do produto, no caderno oficial, mostra a embalagem da sacola de lavagem. Na parte inferior, lê-se: “STOP Microwaste for a plastic free nature – Microfiber Filter Solution”.\n\nResponda em português.',
    subItems: [
      { letter: 'a', prompt: 'A partir da leitura do texto A, aponte uma consequência indireta dos microplásticos para a poluição. Justifique quimicamente por que essa consequência é afetada pela temperatura da água.' },
      { letter: 'b', prompt: '“O produto apresentado no texto B é uma medida efetiva para os problemas apontados no texto A”. Você concorda com essa afirmação, concorda parcialmente com ela ou discorda dela? Justifique de acordo com os textos e seus conhecimentos de química.' },
    ],
    modelAnswer: [
      'Item a: eles liberam na água substâncias químicas, como plastificantes e retardantes de chama. Em água mais quente, as moléculas têm mais energia: a degradação do plástico é mais rápida, essas substâncias se difundem mais depressa e, em geral, dissolvem-se mais. A liberação aumenta.',
      'Item b: concordo parcialmente. A sacola retém as fibras sintéticas soltas na lavagem de roupas e impede que esses microplásticos cheguem ao mar. Mas não age sobre os que já estão no oceano, que continuam a liberar aditivos, nem sobre outras fontes, como embalagens descartadas que se fragmentam pela ação do sol e das ondas.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2021_d1_q10', topicId: 'ing_01', subject: 'Inglês',
    topic: 'National Women’s History Museum: um ato de recusa em 1955',
    prompt: 'Durante o período de isolamento social, diversos museus colocaram à disposição do público visitas on-line a seus acervos. A imagem e o texto fazem parte deste contexto.\n\nNATIONAL WOMEN’S HISTORY MUSEUM\nA simple act of defiance in 1955 ignited an important historical and social movement. As a seamstress in Montgomery, Alabama, and an active member of the local NAACP (National Association for the Advancement of Colored People) chapter, the woman in the photo refused to give up her seat in the assigned section for blacks in the bus to a white man. Her actions led to her immediate arrest.\n(Adaptado de artsandculture.google.com.)\n\nA foto, no caderno oficial, é um retrato em preto e branco de uma mulher negra de óculos e chapéu claro.\n\nResponda em português.',
    subItems: [
      { letter: 'a', prompt: 'Que ato levou a mulher da imagem a ter reconhecimento mundial? Cite uma consequência histórica desse acontecimento.' },
      { letter: 'b', prompt: 'Qual é a função de um museu? Explique por que essa foto está presente no referido museu.' },
    ],
    modelAnswer: [
      'Item a: em 1955, em Montgomery, ela se recusou a ceder a um homem branco seu lugar no ônibus, na área reservada a negros, e foi presa. É Rosa Parks. Consequência: o boicote aos ônibus da cidade, que fortaleceu o movimento pelos direitos civis, levou ao fim da segregação nos ônibus e abriu caminho para a Lei dos Direitos Civis, de 1964.',
      'Item b: um museu preserva, pesquisa e expõe a memória de uma sociedade e, com isso, faz pensar sobre o passado e o presente. A foto está ali porque o museu é dedicado à história das mulheres, e ela mostra uma mulher que teve papel decisivo na luta contra a segregação racial nos Estados Unidos.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q01', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'O exótico na pintura holandesa e o pensamento colonial',
    prompt: 'As imagens produzidas por artistas europeus, tal como vemos na pintura do holandês Jan Davidsz de Heem, tiveram um papel importante na construção do conceito de exótico no imaginário da Europa na época moderna.\n\n“Naquele contexto, a pintura apresentava itens obtidos quando se exploravam e se colonizavam países em cantos distantes do mundo. A natureza (os elementos que a representam) é, assim, quase um estudo científico e, novamente, uma alusão à abundância obtida graças ao vitorioso comércio holandês.”\n(Adaptado de Rolf Winkes, Natura Morta. Revista do Museu de Arqueologia e Etnologia, São Paulo, 10, 2000, p. 149.)\n\n“Os colonizadores exerceram diversas operações que levaram à configuração de um novo universo de relações intersubjetivas de dominação entre a Europa e as demais regiões e populações do mundo, às quais estavam sendo atribuídas, no mesmo processo, novas identidades geoculturais.”\n(Adaptado e traduzido de Anibal Quijano, Colonialismo, eurocentrismo y América Latina. Buenos Aires: CLACSO, 2005, p. 209.)\n\nImagem: Jan Davidsz de Heem, Natureza Morta com Papagaios, The Ringling Museum, fim da década de 1640.',
    figures: [fig('bio-q01', 'Mesa farta coberta por tecido vermelho: arara vermelha, papagaio cinza, uvas, melão, romã, limões, ostras, lagosta, grandes conchas do mar, jarro de prata e taça de ouro trabalhada')],
    subItems: [
      { letter: 'a', prompt: 'O exótico é estabelecido a partir de uma relação assimétrica entre universos diferentes. Justifique por que a imagem apresentaria características “exóticas” e relacione essa adjetivação ao pensamento colonial da época.' },
      { letter: 'b', prompt: 'Apresente uma semelhança e uma diferença entre a experiência colonial holandesa e a portuguesa.' },
    ],
    modelAnswer: [
      'Item a: a tela reúne itens raros ou inexistentes na Europa, trazidos de terras distantes: arara, papagaio, conchas tropicais, além de metais preciosos. Chamá-los de exóticos supõe que a Europa é o padrão, e o resto, o diferente. É a lógica colonial: o outro aparece como fonte de luxo e de riqueza a ser explorada, sem as pessoas e o trabalho que produziram aquilo.',
      'Item b: semelhança: as duas potências participaram do tráfico de africanos escravizados (e as duas produziram açúcar no Nordeste do Brasil). Diferença: a colonização portuguesa era dirigida pela Coroa e ligada à catequese católica; a holandesa foi conduzida por companhias de comércio, como a das Índias Ocidentais, com mais foco nas rotas comerciais do que na conversão religiosa.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q02', topicId: 'his_brasil_colonia', subject: 'História',
    topic: 'O trono do Daomé e o incêndio do Museu Nacional',
    prompt: 'Em 10 de outubro de 1810, Adandozan (1797-1818), rei do Daomé, no atual Benim, enviou uma carta para o Brasil endereçada a Dom João, príncipe regente, acompanhada de uma lista de presentes contendo objetos de prestígio cujo uso era privilégio real. Uma parte dos artefatos descritos na carta integrava o acervo do Museu Nacional, que foi destruído em um grande incêndio no ano de 2018. Entre os objetos que Adandozan usou para presentear Dom João, destacavam-se o trono do rei daomeano (imagem), cetros, bengalas, bolsa, sandália e abanos.\n(Adaptado de Mariza de Carvalho Soares, Trocando galanterias: a diplomacia do comércio de escravos, Brasil-Daomé, 1810-1812. Afro-Ásia, Salvador, n. 49, p. 229-271.)\n\nImagem: Acervo do Museu Nacional, Rio de Janeiro, UFRJ.',
    figures: [fig('bio-q02', 'Vitrine de museu com um trono alto de madeira escura, todo vazado em treliça, com assento curvo; ao lado, um bastão, um par de sandálias e uma bolsa bordada')],
    subItems: [
      { letter: 'a', prompt: 'Com base no excerto e na imagem, cite e explique uma das funções assumidas pelos objetos no âmbito da diplomacia estabelecida entre Brasil e África no começo do século XIX.' },
      { letter: 'b', prompt: 'Com base no excerto e na imagem, descreva o impacto da destruição destes objetos no incêndio do Museu Nacional para o Brasil e para o Benim.' },
    ],
    modelAnswer: [
      'Item a: eram presentes diplomáticos, que criavam laços de aliança e reciprocidade entre os governantes. Por serem de uso exclusivo do rei, mostravam o poder de Adandozan e tratavam Dom João como igual. O interesse por trás era manter o comércio de pessoas escravizadas, que enriquecia as elites do Daomé e abastecia o Brasil.',
      'Item b: para o Brasil, perdeu-se um registro material raro das relações com a África e da história do tráfico, patrimônio importante sobretudo para a população negra. Para o Benim, perdeu-se parte da memória de seu reino e dos laços com o Brasil, vivos também entre os agudás, descendentes de libertos que voltaram à África. Nos dois casos, a perda é irreparável: apaga provas de um passado comum.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q03', topicId: 'fis_calorimetria', subject: 'Física',
    topic: 'Panela de pressão: ebulição, tampa e curvas de aquecimento',
    prompt: 'Quando colocada em um recipiente, a água sofre evaporação a partir da sua superfície, tendo como resistência física à evaporação a pressão sobre essa superfície. Se a pressão do vapor de água atinge o valor da pressão que age sobre sua superfície, a evaporação tende à formação de bolhas (ebulição). Nessa situação, a temperatura da água permanece constante até a evaporação total.',
    figures: [fig('bio-q03', 'Temperatura θ da água contra o tempo. As três curvas partem do mesmo ponto. A sobe mais depressa e estabiliza no valor mais alto; B sobe um pouco menos depressa; C sobe devagar. B e C estabilizam no mesmo valor, abaixo de A. Há uma tabela vazia para ligar cada curva a um processo')],
    subItems: [
      { letter: 'a', prompt: 'O cozimento de alimentos é, de uma forma simplificada, uma coleção de processos (reações) químicos. Neste contexto, cite a principal vantagem do uso de uma panela de pressão e explique, do ponto de vista científico, a mudança que seu uso promove em relação a um cozimento em panela comum.' },
      { letter: 'b', prompt: 'Em uma panela de pressão foi colocado determinado volume de água. Considere os três processos, realizados separadamente, para ferver a água, até a evaporação completa: 1. Deixar a panela aberta, sem tampa; ligar o fogo e aquecer a água. 2. Fechar a panela apenas apoiando a tampa na sua parte superior; ligar o fogo e aquecer a água. 3. Fechar a panela encaixando a tampa conforme recomendado pelo fabricante; ligar o fogo e aquecer a água. O gráfico contém três curvas de temperatura da água, θ, em função do tempo. Correlacione os processos 1, 2 e 3 com as curvas A, B ou C. Justifique sua resposta. Desconsidere a contribuição da massa da tampa da panela.' },
    ],
    modelAnswer: [
      'Item a: o cozimento é mais rápido. O vapor preso aumenta a pressão sobre a água, que passa a ferver em temperatura maior, cerca de 120 °C em vez de 100 °C. Em temperatura maior, as reações químicas do cozimento são mais rápidas.',
      'Item b: A – processo 3; B – processo 2; C – processo 1. A panela bem fechada retém o vapor: a pressão sobe, e a água ferve em temperatura mais alta (curva A). Nos processos 1 e 2, a pressão é a atmosférica, e a temperatura de ebulição é a mesma (B e C terminam iguais). Com a tampa apoiada, menos vapor e menos calor escapam para o ambiente, e a água esquenta mais depressa (B); sem tampa, a perda é maior, e o aquecimento, mais lento (C).',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q04', topicId: 'qui_termoquimica', subject: 'Química',
    topic: 'Queimadas: velocidade do fogo e calor de combustão no gráfico',
    prompt: 'Estudos mostram que a taxa de desmatamento nos principais biomas brasileiros tem aumentado significativamente desde 2015, causando a fragmentação da paisagem e tornando esses biomas altamente propensos a incêndios. Apesar dos processos químicos envolvidos na combustão da madeira ocorrerem de forma similar nos diferentes biomas, as diferenças na vegetação fazem com que as queimadas tenham características e consequências distintas em cada bioma.',
    figures: [fig('bio-q04', 'Intensidade do fogo, em kW/m, contra o produto q·r, em kg/(m·s). A reta de tendência vai de cerca de (0,026; 335) a (0,085; 1 110), com pontos espalhados perto dela')],
    subItems: [
      { letter: 'a', prompt: 'A vegetação na Amazônia é caracterizada majoritariamente por florestas altas e densas, enquanto o Pantanal é coberto por vegetação predominantemente aberta. Supondo que todos os outros fatores sejam similares nos dois biomas, compare a velocidade de propagação das queimadas na Amazônia e no Pantanal. O tempo para queimar uma mesma área será maior em qual desses dois biomas? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Um dos parâmetros mais importantes para entender o comportamento do fogo é a intensidade da linha de frente do fogo, I, que representa a quantidade de calor liberado por unidade de tempo por unidade de comprimento da frente do fogo. A intensidade pode ser modelada fisicamente como o produto do calor de combustão do combustível, H, pela quantidade do combustível disponível, q (medida em kg/m²), e pela velocidade de propagação do fogo, r (medida em m/s): I = H·q·r. No gráfico, os pontos representam a intensidade de diferentes queimadas registradas no Cerrado em função do produto q·r. A reta representa a curva de tendência que melhor ajusta os dados. A partir destas informações, estime o calor de combustão do combustível disponível para queima no Cerrado brasileiro.' },
    ],
    modelAnswer: [
      'Item a: o fogo se propaga mais depressa no Pantanal. A vegetação aberta deixa o ar circular, e o oxigênio, reagente da combustão, chega com facilidade às chamas. Na floresta alta e densa, a entrada de oxigênio é menor, e a combustão avança mais devagar. O tempo para queimar uma mesma área é, portanto, maior na Amazônia.',
      'Item b: como I = H·(q·r), H é a inclinação da reta. Entre os extremos: H ≈ (1 110 − 335)/(0,085 − 0,026) ≈ 1,3 × 10⁴. Unidade: (kW/m)/(kg/(m·s)) = kJ/kg. O calor de combustão é de cerca de 1,3 × 10⁴ kJ/kg (liberados).',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q05', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Média móvel de casos de Covid-19: recuperar dados perdidos',
    prompt: 'Durante a pandemia de Covid-19, a imprensa tem utilizado a “média móvel” para divulgar a evolução do número de casos notificados da doença.\n\nPara calcular a média móvel do dia d com respeito aos últimos k dias, somamos o número de casos do dia d com o número de casos registrados nos k − 1 dias anteriores e dividimos por k.\n\nA seguir, para uma dada cidade, a quantidade de casos notificados em cada dia de um determinado mês e a média móvel de cada dia com respeito aos últimos 4 dias. Alguns dados foram perdidos e aparecem como “?”.\n\nDia: casos; média móvel\n1: 16; –\n2: 18; –\n3: 22; –\n4: 24; 20\n5: 24; 22\n6: 26; 24\n7: 22; 24\n8: ?; ?\n9: 32; ?\n10: ?; 28\n11: ?; 31\n12: 28; 32\n13: 32; ?\n14: 30; ?\n15: 30; 30\n16: 28; 30\n17: 28; 29\n18: 26; ?\n19: 22; 26\n20: 20; 24\n21: 20; 22',
    subItems: [
      { letter: 'a', prompt: 'Analisando a tabela, calcule a média móvel do dia 18.' },
      { letter: 'b', prompt: 'Analisando a tabela, calcule a quantidade de casos notificados nos dias 8, 10 e 11.' },
    ],
    modelAnswer: [
      'Item a: dias 15 a 18: (30 + 28 + 28 + 26)/4 = 112/4 = 28.',
      'Item b: sejam x, y e z os casos dos dias 8, 10 e 11. Dia 10: 22 + x + 32 + y = 4 × 28, logo x + y = 58. Dia 11: x + 32 + y + z = 4 × 31, logo x + y + z = 92 e z = 34. Dia 12: 32 + y + z + 28 = 4 × 32, logo y + z = 68 e y = 34. Então x = 24. Casos: 24 no dia 8, 34 no dia 10 e 34 no dia 11.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q06', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Canhotos na escola: probabilidade por turma e por aluno',
    prompt: 'Uma escola com 960 alunos decidiu renovar seu mobiliário. Para decidir quantas cadeiras de canhotos será necessário comprar, fez-se um levantamento do número de alunos canhotos em cada turma.\n\nNúmero de canhotos na turma: número de turmas\n• 0 canhoto: 1 turma\n• 1 canhoto: 2 turmas\n• 2 canhotos: 5 turmas\n• 3 canhotos: 12 turmas\n• 4 canhotos: 8 turmas\n• 5 canhotos: 2 turmas',
    subItems: [
      { letter: 'a', prompt: 'Qual a probabilidade de que uma turma escolhida ao acaso tenha pelo menos 3 alunos canhotos?' },
      { letter: 'b', prompt: 'Qual a probabilidade de que um aluno escolhido ao acaso na escola seja canhoto?' },
    ],
    modelAnswer: [
      'Item a: são 1 + 2 + 5 + 12 + 8 + 2 = 30 turmas; com 3 ou mais canhotos, 12 + 8 + 2 = 22. Probabilidade: 22/30 = 11/15 ≈ 73%.',
      'Item b: canhotos: 0·1 + 1·2 + 2·5 + 3·12 + 4·8 + 5·2 = 90. Probabilidade: 90/960 = 3/32 ≈ 9,4%.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q07', topicId: 'mat_sequencias_matrizes', subject: 'Matemática',
    topic: 'Matriz de reflexão: determinante e arco duplo',
    prompt: 'Considere um número real t ∈ [0, 2π) e defina a matriz H = I − 2M, em que I é a matriz identidade de ordem 2 e M é a matriz\n\n1ª linha: cos²(t)    cos(t)·sen(t)\n2ª linha: cos(t)·sen(t)    sen²(t)',
    subItems: [
      { letter: 'a', prompt: 'Mostre que a matriz H é invertível.' },
      { letter: 'b', prompt: 'Determine valores de t tais que o produto de H pela matriz coluna (3, 2) seja a matriz coluna (2, 3).' },
    ],
    modelAnswer: [
      'Item a: as entradas de H são, na 1ª linha, 1 − 2cos²t = −cos 2t e −2 sen t cos t = −sen 2t; na 2ª linha, −sen 2t e 1 − 2sen²t = cos 2t. Então det H = −cos²(2t) − sen²(2t) = −1. Como o determinante é diferente de zero para todo t, H é invertível.',
      'Item b: o sistema é −3cos 2t − 2sen 2t = 2 e −3sen 2t + 2cos 2t = 3. Multiplicando a primeira por 2, a segunda por 3 e somando: −13 sen 2t = 13, logo sen 2t = −1 e cos 2t = 0 (que satisfaz as duas equações). Com 2t em [0, 4π): 2t = 3π/2 ou 7π/2. Portanto, t = 3π/4 ou t = 7π/4.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q08', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Polígonos em escada: perímetro, lados e razão de áreas',
    prompt: 'Sejam a, b números reais positivos. Considere a sequência de polígonos P₁, P₂, …, Pₙ, … construídos da seguinte forma:\n• P₁ é um retângulo de lados a e b, como mostra a figura 1;\n• P₂ é obtido de P₁, retirando dele um retângulo de lados medindo a/2 e b/2, como mostra a figura 2;\n• P₃ é obtido de P₁, retirando dele 3 retângulos de lados medindo a/3 e b/3, como mostra a figura 3;\n• P₄ é obtido de P₁, retirando dele 6 retângulos de lados medindo a/4 e b/4, como mostra a figura 4;\n• E assim, sucessivamente, Pₙ é obtido de P₁, como mostra a figura 5.',
    figures: [fig('bio-q08', 'P₁ é um retângulo de altura a e base b. P₂, P₃ e P₄ têm forma de escada que desce da esquerda para a direita, com 2, 3 e 4 degraus iguais. Pₙ é a escada de n degraus, cada um com altura a/n e largura b/n')],
    subItems: [
      { letter: 'a', prompt: 'Determine o perímetro e o número de lados de P₂₀₂₁.' },
      { letter: 'b', prompt: 'Seja Aₙ a área do polígono Pₙ, e seja A a área do triângulo retângulo de catetos com medidas a e b. Encontre a razão Rₙ = Aₙ/A, para n arbitrário.' },
    ],
    modelAnswer: [
      'Item a: os trechos verticais dos degraus somam a, e os horizontais somam b; com os dois lados inteiros, o perímetro é 2(a + b) para qualquer n. Cada um dos n degraus tem 2 lados, mais os 2 lados inteiros: 2n + 2. Para n = 2021: 2 · 2021 + 2 = 4 044 lados.',
      'Item b: Pₙ é formado por 1 + 2 + … + n = n(n + 1)/2 retângulos de área ab/n². Então Aₙ = ab(n + 1)/(2n). Como A = ab/2: Rₙ = (n + 1)/n = 1 + 1/n.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q09', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Mancha de óleo: área de polígono e distância entre pontos',
    prompt: 'Em 2019, diversas praias brasileiras foram atingidas por manchas de óleo. Pesquisadores concentraram esforços na tentativa de localizar o ponto provável da emissão do óleo. Na figura, a origem do plano cartesiano está localizada no Distrito Federal e cada unidade equivale a 1.000 km.',
    figures: [fig('bio-q09', 'Plano cartesiano sobre o contorno da costa brasileira. Pontos: F(8, 14), G(8, −4), A(16, 9), B(19, 5), C(24, 9), D(24, 15) e E(19, h), acima de D. O polígono ABCDE, no Oceano Atlântico, está hachurado')],
    subItems: [
      { letter: 'a', prompt: 'Numa primeira investigação sobre a origem do óleo, um navio fez uma sondagem numa área poligonal de 63.000.000 km², com vértices A, B, C, D e E, conforme indica a figura. Calcule o valor da ordenada h do ponto E = (19, h).' },
      { letter: 'b', prompt: 'Após a investigação dos resíduos encontrados nas praias indicadas pelos pontos F e G, descobriu-se que a fonte provável do óleo encontrava-se no Oceano Atlântico, a uma distância de 12.000 km do ponto F e 18.000 km do ponto G. Encontre as coordenadas (x, y) da provável fonte do óleo.' },
    ],
    modelAnswer: [
      'Item a: cada unidade de área vale 10⁶ km², então a área é 63. O segmento BE, vertical, mede h − 5 e divide o polígono em duas partes. Triângulo ABE: altura 19 − 16 = 3, área 3(h − 5)/2. Trapézio BCDE: bases h − 5 e 15 − 9 = 6, altura 24 − 19 = 5, área 5(h + 1)/2. Soma: 3h − 15 + 5h + 5 = 126, logo 8h = 136 e h = 17.',
      'Item b: (x − 8)² + (y − 14)² = 144 e (x − 8)² + (y + 4)² = 324. Subtraindo: (y + 4)² − (y − 14)² = 180, ou 36y − 180 = 180, logo y = 10. Então (x − 8)² = 144 − 16 = 128 e x = 8 ± 8√2. O ponto fica no oceano, a leste: (8 + 8√2, 10).',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q10', topicId: 'mat_complexos_polinomios', subject: 'Matemática',
    topic: 'Reta tangente a uma cúbica: paralelismo e interseções',
    prompt: 'Seja f(x) = x³ − 2x + 1 uma função polinomial real. A reta tangente ao gráfico de y = f(x) no ponto (a, f(a)) é definida pela equação y = mx + f(a) − ma, onde m = 3a² − 2.',
    subItems: [
      { letter: 'a', prompt: 'Encontre os pontos do gráfico de y = f(x) cuja reta tangente é paralela à reta definida por x − y = 0.' },
      { letter: 'b', prompt: 'Sabendo que a > 0 e que o coeficiente angular da reta tangente ao gráfico de y = f(x) no ponto (a, f(a)) é 10, determine os pontos de interseção da reta tangente com o gráfico de y = f(x).' },
    ],
    modelAnswer: [
      'Item a: a reta y = x tem coeficiente angular 1. De 3a² − 2 = 1 vem a = 1 ou a = −1. Como f(1) = 0 e f(−1) = 2, os pontos são (1, 0) e (−1, 2).',
      'Item b: 3a² − 2 = 10, com a > 0, dá a = 2; f(2) = 5. Reta: y = 10x − 15. Interseção: x³ − 2x + 1 = 10x − 15, ou x³ − 12x + 16 = 0. Como 2 é raiz: (x − 2)(x² + 2x − 8) = (x − 2)²(x + 4) = 0. Para x = 2, y = 5; para x = −4, y = −55. Pontos: (2, 5) e (−4, −55).',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q11', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Ciclo de replicação do SARS-CoV-2 e imunização ativa',
    prompt: 'Em 11 de março de 2020 a Organização Mundial de Saúde declarou a pandemia da Covid-19, uma doença causada pela infecção pelo novo coronavírus (SARS-CoV-2). No mundo, até 22/01/2021, mais de 97 milhões de casos foram confirmados em 192 países e regiões, contabilizando mais de 2 milhões de mortes.\n(Fontes: OMS, 11/03/2020; COVID-19 Dashboard, Johns Hopkins University, 22/01/2021.)\n\nFigura adaptada de C. D. Funk, C. Laferrière e A. Ardakani. Frontiers in Pharmacology, v. 11, 937, 2020.',
    figures: [fig('bio-q11', 'Ciclo do SARS-CoV-2 numa célula. 1: a proteína Spike se liga ao receptor ECA2. 2: o vírus fica dentro de uma vesícula. 3: o RNA sai da vesícula para o citosol. 4: o RNA livre no citosol. 5: novo vírus completo dentro de uma vesícula. 6: o vírus sai da célula')],
    subItems: [
      { letter: 'a', prompt: 'Defina pandemia. O vírus SARS-CoV-2 usa a proteína Spike, presente em sua superfície, para se ligar ao receptor ECA2 na superfície das células humanas. Com base na figura, descreva as etapas 3 e 4 indicadas no ciclo de replicação do SARS-CoV-2.' },
      { letter: 'b', prompt: 'Vários laboratórios estão envolvidos no desenvolvimento de vacinas para a Covid-19, com a utilização de diferentes estratégias. Explique como ocorre a imunização ativa pela vacinação no indivíduo.' },
    ],
    modelAnswer: [
      'Item a: pandemia é a disseminação de uma doença por muitos países e continentes. Etapa 3: o envelope do vírus se funde à membrana da vesícula, e o RNA viral é liberado no citosol. Etapa 4: os ribossomos da célula traduzem o RNA viral e produzem as proteínas do vírus, entre elas a enzima que copia o seu RNA.',
      'Item b: a vacina apresenta ao organismo um antígeno do vírus (ou a instrução para produzi-lo), sem causar a doença. Os linfócitos o reconhecem e fazem a resposta primária: produção de anticorpos específicos e de células de memória. Se o vírus entrar depois, a resposta secundária é mais rápida e intensa e evita ou atenua a doença. É ativa porque o próprio corpo produz a defesa.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q12', topicId: 'bio_estrutura_fisio_celular', subject: 'Biologia',
    topic: 'Esferoides 3D: difusão, vasos e epitélio intestinal',
    prompt: 'Muitas células do corpo humano interagem entre si e com os componentes da matriz extracelular para estabelecerem uma organização tridimensional (3D). O processo de agregação celular permite a realização de experimentos em um modelo 3D de esferoides. A figura I representa, em plano 2D, a agregação celular 3D no esferoide. Conforme crescem, os esferoides exibem geometria esférica com organização concêntrica de células nas zonas de proliferação, de transição, e de células mortas. As concentrações de gases e outras moléculas diferem entre essas zonas, como representado na figura II em plano 2D.\n(Adaptado de R-Z. Lin e H-Y. Chang. Biotechnology Journal, v. 3, p. 1172-84, 2008.)',
    figures: [fig('bio-q12', 'I: células em suspensão se agregam até formar um esferoide. II: corte do esferoide, com zona de proliferação por fora, zona de transição e zona de células mortas no centro. O₂, nutrientes e fatores de crescimento diminuem de fora para dentro; CO₂ e resíduos aumentam')],
    subItems: [
      { letter: 'a', prompt: 'Explique a razão da organização dos esferoides com células proliferativas na região externa e células mortas na região interna, como mostra a figura II. Como o corpo humano, em situações fisiológicas, evita o surgimento de zona de células mortas representadas na figura II?' },
      { letter: 'b', prompt: 'Os enteroides são esferoides originados das células de revestimento do intestino humano e apresentam similaridade com as células epiteliais que os originaram. Cite duas características morfológicas das células de revestimento interno do intestino humano e suas respectivas funções.' },
    ],
    modelAnswer: [
      'Item a: as substâncias entram e saem do esferoide por difusão, que só é eficiente em distâncias curtas. Por fora, há O₂, nutrientes e fatores de crescimento, e as células se dividem. No centro, eles quase não chegam, o CO₂ e os resíduos se acumulam, e as células morrem. No corpo, os vasos sanguíneos evitam isso: os capilares passam perto das células, levam O₂ e nutrientes e retiram CO₂ e resíduos.',
      'Item b: microvilosidades na superfície voltada para o interior do intestino: aumentam a área de absorção de nutrientes. Células cilíndricas justapostas, unidas por junções: formam uma barreira que separa o conteúdo do intestino do meio interno e controla o que passa.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q13', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Isolamento social, qualidade do ar e chuva ácida',
    prompt: 'Um estudo monitorou o impacto das medidas de isolamento social na qualidade do ar em áreas urbanas da cidade de São Paulo (Marginal Tietê, Marginal Pinheiros e Centro). O monitoramento diário da composição do ar entre 24 de março e 20 de abril de 2020 detectou uma redução das concentrações de monóxido de carbono (CO), monóxido de nitrogênio (NO) e dióxido de nitrogênio (NO₂) de aproximadamente 53%, 66% e 44%, respectivamente, em comparação com os valores médios registrados no mês de abril nos anos de 2015 a 2019.\n(Adaptado de L. Y. K. Nakada e R. C. Urban. Science of the Total Environment, v. 730, 139087, 2020.)',
    subItems: [
      { letter: 'a', prompt: 'Explique a relação entre a produção de CO e a utilização de veículos automotores movidos a combustível de origem fóssil. Descreva um benefício ambiental do Programa Nacional do Álcool (Proálcool) para o Brasil.' },
      { letter: 'b', prompt: 'A água da chuva é uma combinação da composição química das gotículas que formam as nuvens e das substâncias que se incorporam às gotas de chuva durante a precipitação. Explique como um dos poluentes citados no enunciado pode levar à formação de precipitação ácida. Indique e explique um prejuízo da precipitação ácida para o ecossistema aquático.' },
    ],
    modelAnswer: [
      'Item a: no motor, parte da gasolina ou do diesel queima com oxigênio insuficiente: é a combustão incompleta, que libera CO. Com menos carros nas ruas, a concentração caiu. O Proálcool promoveu o etanol de cana, combustível renovável: a cana absorve CO₂ da atmosfera ao crescer, o que compensa boa parte do CO₂ da queima, e o etanol emite menos poluentes que a gasolina.',
      'Item b: o NO₂ reage com a água (e com o O₂) da atmosfera e forma ácido nítrico, HNO₃, que se dissolve nas gotas e baixa o pH da chuva. (O NO se oxida a NO₂ e segue o mesmo caminho.) Nos lagos e rios, a acidez prejudica gametas, ovos e larvas de peixes e anfíbios: a reprodução cai, as populações diminuem, e a cadeia alimentar é afetada.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q14', topicId: 'bio_fisio_vegetal', subject: 'Biologia',
    topic: 'NDVI: clorofila, luz vermelha e vigor das plantas',
    prompt: 'O avanço da tecnologia torna possível a análise das coberturas vegetais com sensores remotos. O Índice de Vegetação da Diferença Normalizada (NDVI) usa bandas do espectro eletromagnético captadas por satélite que são modificadas pela presença da vegetação, devido aos pigmentos das plantas que absorvem energia luminosa. Com base no padrão de energia refletida pelas plantas, é possível avaliar o vigor vegetativo em grandes extensões, tanto em campos agrícolas como em florestas. Especificamente, o NDVI considera a refletância das folhas nas bandas do vermelho (RED, faixa de comprimento de onda de 625 a 740 nm) e infravermelho próximo (NIR, faixa de comprimento de onda de 740 a 2500 nm). Os valores de NDVI de vegetações variam de 0 a 1, sendo calculados de acordo com a equação:\n\nNDVI = (NIR − RED)/(NIR + RED)',
    figures: [fig('bio-q14', 'Absorbância das clorofilas a e b contra o comprimento de onda. As duas têm picos altos no azul, entre 400 e 500 nm, e picos menores no vermelho, entre 640 e 680 nm; quase não absorvem no verde e no amarelo')],
    subItems: [
      { letter: 'a', prompt: 'O espectro de absorção de luz pelas plantas é apresentado na figura. O NDVI seria maior em uma planta saudável ou doente? Justifique sua resposta. Considere a refletância no NIR igual entre plantas saudáveis e doentes, e que a doença causa o amarelecimento das folhas.' },
      { letter: 'b', prompt: 'Explique como a energia luminosa absorvida pelos pigmentos das plantas é transformada em energia química. Por que é possível associar o NDVI ao vigor da comunidade de plantas estudadas?' },
    ],
    modelAnswer: [
      'Item a: na planta saudável. Ela tem mais clorofila, que absorve luz vermelha; reflete, então, pouco vermelho (RED pequeno), e o NDVI se aproxima de 1. Na doente, as folhas amareladas têm menos clorofila, absorvem menos vermelho e o refletem mais: com o mesmo NIR, RED maior diminui o numerador e aumenta o denominador.',
      'Item b: a luz excita elétrons das clorofilas, nos tilacoides dos cloroplastos. O transporte desses elétrons permite formar ATP e NADPH, usados no ciclo de Calvin para fixar CO₂ em açúcares: a energia da luz fica guardada nas ligações químicas. NDVI alto indica muita clorofila e, assim, mais fotossíntese, mais biomassa e plantas mais vigorosas.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q15', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Cromatóforos: microtúbulos, mimetismo e camuflagem',
    prompt: 'A capacidade de mudança de cor existe em algumas espécies de peixes, anfíbios e répteis. As mudanças envolvem a mobilização de grânulos de pigmentos em células especializadas, originadas da crista neural, chamadas cromatóforos. A depender da coloração e do mecanismo de atuação, os cromatóforos recebem diferentes denominações.\n\nFigura adaptada de L. Sheets e outros. Current Biology, v. 17, n. 20, p. 1721-34, 2007.',
    figures: [fig('bio-q15', 'Duas células vistas ao microscópio. Agregação: os grânulos escuros estão juntos no centro, e o resto da célula é claro. Dispersão: os grânulos estão espalhados por toda a célula, que fica escura')],
    subItems: [
      { letter: 'a', prompt: 'Qual é o folheto embrionário de origem dos cromatóforos? A mobilização dos pigmentos é realizada por proteínas motoras associadas a componentes do citoplasma celular. Qual componente celular permite os padrões de agregação e de dispersão apresentados nos cromatóforos da figura?' },
      { letter: 'b', prompt: 'Os xantóforos, cromatóforos preenchidos por pigmentos amarelos, são encontrados em animais não venenosos como a falsa cobra coral. Já os iridóforos, cromatóforos reflexivos, são encontrados no camaleão. Explique um comportamento ou hábito associado à cor em cada um desses dois animais. Cite uma característica associada à reprodução desses vertebrados que os diferencia dos anfíbios.' },
    ],
    modelAnswer: [
      'Item a: a ectoderma, da qual se origina a crista neural. O componente são os microtúbulos do citoesqueleto: funcionam como trilhos por onde as proteínas motoras levam os grânulos ao centro da célula (agregação) ou à periferia (dispersão).',
      'Item b: falsa coral: mimetismo. Suas cores imitam a coloração de advertência da coral verdadeira, venenosa, e os predadores a evitam. Camaleão: camuflagem. Ele muda de cor e se confunde com o ambiente, o que dificulta ser visto por predadores e presas; também usa a cor para se comunicar com outros camaleões. Reprodução: os répteis têm ovo com casca e âmnio, que não depende da água (também valem a fecundação interna e o desenvolvimento direto).',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q16', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Endogamia e cleistogamia: homozigose e cruzamento dirigido',
    prompt: 'A endogamia promove o aumento de homozigose nos descendentes. Os primeiros estudos sobre os efeitos da endogamia em plantas foram realizados por Charles Darwin. O estudo da endogamia teve seu interesse inicial em sistemas reprodutivos de plantas, para explicar por que as numerosas espécies de plantas têm sistemas que impedem a autofecundação, e por que a reprodução por cruzamento prevalece na natureza.\n(Adaptado de G. Álvarez, F. C. Ceballos e T. M. Berra. Biological Journal of the Linnean Society, v. 114, p. 474-83, 2015.)\n\nEsquema:\nGeração S₀: Aa\nGeração S₁: 1/4 AA, 2/4 Aa, 1/4 aa',
    subItems: [
      { letter: 'a', prompt: 'Defina homozigose. A partir de uma planta com genótipo Aa (geração S₀), representada no esquema, qual é a porcentagem de homozigose na terceira geração (geração S₃) de autofecundação? Considere que as plantas de genótipo AA, Aa e aa apresentam igual probabilidade de sobrevivência, a ocorrência exclusiva de autofecundação, e que os tamanhos das progênies das gerações S₁, S₂ e S₃ são infinitos.' },
      { letter: 'b', prompt: 'Plantas autógamas autofecundam-se e plantas alógamas dependem da polinização cruzada para o sucesso do processo reprodutivo. A cleistogamia, principal mecanismo de autofecundação, é um fenômeno observado em flores hermafroditas, em que a polinização ocorre antes mesmo da abertura floral. Como as flores e a polinização devem ser manipuladas pelo pesquisador em um programa de melhoramento genético que visa a aumentar a heterozigose em plantas com cleistogamia?' },
    ],
    modelAnswer: [
      'Item a: homozigose é a presença de dois alelos iguais de um gene (AA ou aa). A cada autofecundação, os heterozigotos caem à metade, pois Aa × Aa dá metade de Aa e os homozigotos só geram homozigotos. Heterozigotos: S₁, 50%; S₂, 25%; S₃, 12,5%. Homozigose em S₃: 100% − 12,5% = 87,5%.',
      'Item b: é preciso abrir o botão antes que a flor se autopolinize e retirar os estames (emasculação), antes que o estigma esteja receptivo. Depois, o pesquisador põe no estigma o pólen de outra planta, geneticamente diferente, e protege a flor com um saquinho para evitar pólen indesejado. O cruzamento forma descendentes com mais heterozigose.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q17', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Hemoglobina fetal e efeito Bohr: afinidade e pH',
    prompt: 'A hemoglobina é uma proteína composta por quatro cadeias polipeptídicas. Cada cadeia está associada a um grupo heme que contém ferro, capaz de se ligar reversivelmente ao oxigênio, permitindo assim sua função primária, que é a do transporte de oxigênio dos pulmões aos tecidos periféricos.',
    figures: [fig('bio-q17', 'Saturação da hemoglobina contra a pressão parcial de O₂, em mmHg. Figura 1: a curva fetal, sólida, fica acima da curva do adulto, tracejada; a 40 mmHg, cerca de 79% e 60%. Figura 2: a curva sólida, de pH 7,6, fica acima da tracejada, de pH 7,2')],
    subItems: [
      { letter: 'a', prompt: 'A Figura 1 apresenta a curva de dissociação para duas hemoglobinas humanas: em adultos (linha tracejada) e fetais (linha sólida). Considerando elementos de equilíbrio químico e esse gráfico, indique qual hemoglobina tem maior afinidade com o oxigênio: a do adulto ou a fetal? Justifique sua resposta.' },
      { letter: 'b', prompt: 'O efeito Bohr, representado na Figura 2, ocorre quando células com metabolismo aumentado liberam maiores quantidades de CO₂ no sangue. Entre as curvas do gráfico (linhas sólida ou tracejada), identifique aquela que representa o resultado final do efeito Bohr. Explique, do ponto de vista químico, como você chegou a esta conclusão.' },
    ],
    modelAnswer: [
      'Item a: a fetal. Para uma mesma pressão de O₂, sua saturação é maior: a 40 mmHg, cerca de 79% contra 60%. No equilíbrio Hb + O₂ ⇌ HbO₂, isso significa que o lado da ligação é mais favorecido: a constante de associação é maior. Assim, o sangue do feto capta O₂ do sangue da mãe.',
      'Item b: a tracejada, de pH 7,2. O CO₂ reage com a água: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Mais CO₂ desloca o equilíbrio para a formação de H⁺, e o pH cai de 7,6 para 7,2. Em pH menor, a saturação é menor para a mesma pressão de O₂: a hemoglobina libera mais O₂, justamente no tecido que mais o consome.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q18', topicId: 'qui_termoquimica', subject: 'Química',
    topic: 'Gás natural: melhor e pior fonte, em energia e em ambiente',
    prompt: 'O gás natural (GN) é uma fonte de energia eficiente e limpa, considerando-se uma queima completa desse gás na sua forma purificada. No entanto, o metano, na origem, vem misturado com muitas outras substâncias que precisam ser retiradas no processo de purificação, pois, na queima, teriam baixa ou nenhuma eficiência energética, ou então gerariam produtos com características indesejáveis. A lista mostra a eficiência energética de cada componente e a composição aproximada (V/V %) de três fontes de gás natural.\n\nComponente (energia, em MJ/m³): Laeq; Uch; Uthmaniyah\n• CH₄ (37): 69; 27,3; 55,5\n• C₂H₆ (65): 3; 0,7; 18\n• C₃H₈ (92): 0,9; 0,3; 9,8\n• C₄H₁₀ (120): 0,5; 0,3; 4,5\n• C₅+ (147): 0,5; –; 1,6\n• N₂ (0): 1,5; 25,2; 0,2\n• H₂S (22): 15,3; –; 1,5\n• CO₂ (0): 9,3; 46,2; 8,9\n\nConsidere a queima de gases naturais (GN) na composição em que se apresentam nas fontes, em condições idênticas de temperatura e pressão e considerando tais gases como ideais.',
    subItems: [
      { letter: 'a', prompt: 'Do ponto de vista energético, qual seria a melhor e a pior fonte, por volume de gás queimado? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Do ponto de vista ambiental, qual seria a melhor e a pior fonte, por volume de gás queimado? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: a energia por m³ é a soma de cada fração pela sua energia. Laeq: 0,69·37 + 0,03·65 + 0,009·92 + 0,005·120 + 0,005·147 + 0,153·22 ≈ 33 MJ. Uch: 0,273·37 + 0,007·65 + 0,003·92 + 0,003·120 ≈ 11 MJ. Uthmaniyah: 0,555·37 + 0,18·65 + 0,098·92 + 0,045·120 + 0,016·147 + 0,015·22 ≈ 49 MJ. Melhor: Uthmaniyah, rica em hidrocarbonetos de cadeia maior. Pior: Uch, com 71% de N₂ e CO₂, que não queimam.',
      'Item b: melhor: Uch, que não tem H₂S. Pior: Laeq, com 15,3% de H₂S. Na queima, 2 H₂S + 3 O₂ → 2 SO₂ + 2 H₂O; o SO₂ é tóxico e forma ácidos na atmosfera, causa da chuva ácida.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q19', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Biodiesel de pó de café e de farinha de penas',
    prompt: 'Pesquisadores da Universidade de Nevada estudaram a utilização de pó de café e farinha de penas de galinha, fontes baratas de matéria prima, abundantes e ambientalmente amigáveis, na produção de biodiesel. Num dos estudos, os cientistas coletaram o pó de café e separaram o óleo nele contido. No processo de extração do óleo, o pó passou por um processo de secagem por 12 horas. Em seguida, foi aquecido por 1 hora com um solvente orgânico em ebulição e então filtrado para remover o sólido. O solvente foi separado do óleo por destilação. Em seguida, os cientistas usaram um processo barato de transesterificação para converter 100% do óleo em biodiesel.\n(Adaptado de A. King, Journal of Chemical Education 87, 2010, p. 243-244.)',
    figures: [fig('bio-q19', 'Dois gráficos de barras. Porcentagem de óleo no resíduo, em massa: café 15, farinha de penas 11. Estimativa de produção mundial de biodiesel, em 10⁷ L: café cerca de 1,3, farinha de penas cerca de 2,2')],
    subItems: [
      { letter: 'a', prompt: 'Considerando o estudo e os dados que constam nos gráficos, qual seria o material disponível em maior quantidade no mundo para a produção de biodiesel: pó de café ou farinha de penas? Justifique.' },
      { letter: 'b', prompt: 'Considerando o texto apresentado, aponte e comente um aspecto positivo e um aspecto negativo da proposta dos autores da pesquisa.' },
    ],
    modelAnswer: [
      'Item a: a farinha de penas. O biodiesel produzido é proporcional à massa de resíduo vezes o teor de óleo. A farinha rende menos óleo (11% contra 15%), mas a produção estimada é maior (2,2 contra 1,3 × 10⁷ L); isso só é possível com mais material. Comparando: 2,2/0,11 = 20 e 1,3/0,15 ≈ 8,7, ou cerca de 2,3 vezes mais farinha que café.',
      'Item b: positivo: aproveita resíduos baratos e abundantes da indústria de alimentos, que seriam descartados, para obter um combustível renovável. Negativo: a extração do óleo tem muitas etapas (secagem de 12 h, aquecimento com solvente, filtração, destilação), que gastam energia e usam um solvente orgânico, possível poluente.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q20', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Química verde: Fator-E, eficiência mássica e toxicidade',
    prompt: 'Métricas simples, como o Fator-E e a Eficiência Mássica Reacional (EMR), são úteis para avaliar o impacto ambiental e econômico de um dado processo químico.\n\nFator-E = massa de resíduos / massa de produto\nEMR = massa de produto / massa de reagentes\n\nUma indústria pretende produzir um dos sais imidazólicos (sal 1 ou sal 2) sintetizados em seu laboratório de desenvolvimento. Ambos os sais teriam a mesma finalidade e serviriam para os mesmos propósitos. Considere os dados para a reação de produção dos sais citados empregando-se dois haletos de alquila distintos, conforme a equação.',
    figures: [fig('bio-q20', '1-metil-imidazol + haleto de hexila (X) → sal imidazólico. Sal 1, X = Cl: Fator-E 1,0 e EMR 0,5. Sal 2, X = Br: Fator-E 0,5 e EMR 0,6. Efeitos do 1-cloro-hexano: toxicidade humana baixa a média, aquática média, persistência baixa a média, bioacumulação média a alta. Do 1-bromo-hexano: humana média, aquática média a alta, persistência alta, bioacumulação média a alta')],
    subItems: [
      { letter: 'a', prompt: 'Considerando as métricas Fator-E e EMR, indique qual desses sais (1 ou 2) você recomendaria para a produção. Justifique considerando valores e definições.' },
      { letter: 'b', prompt: 'Considerando os efeitos tóxico-ambientais apresentados no quadro, indique qual desses sais (1 ou 2) você recomendaria para a produção. Explique.' },
    ],
    modelAnswer: [
      'Item a: o sal 2. Seu Fator-E é menor (0,5 contra 1,0): gera 0,5 kg de resíduo por kg de produto, metade do sal 1. Sua EMR é maior (0,6 contra 0,5): uma fração maior da massa dos reagentes vira produto. Menos resíduo e mais aproveitamento reduzem impacto e custo.',
      'Item b: o sal 1. O 1-metil-imidazol é comum às duas reações; a diferença está no haleto. O 1-cloro-hexano, usado no sal 1, é menos tóxico para humanos e para organismos aquáticos e persiste menos no ambiente que o 1-bromo-hexano; a bioacumulação dos dois é igual.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q21', topicId: 'qui_cinetica', subject: 'Química',
    topic: 'Farmacocinética: janela terapêutica e metabolismo',
    prompt: 'A Farmacocinética estuda a absorção de um fármaco, sua distribuição nos líquidos corporais e tecidos, sua metabolização e eliminação. Saber o que acontece com um fármaco no interior de um organismo vivo é crucial para garantir sua biodisponibilidade e, consequentemente, sua eficácia e segurança, considerando possíveis efeitos tóxicos. Para que um fármaco seja eficaz, ou seja, exerça a ação desejada, sua concentração no sangue deve estar dentro da “janela terapêutica”. Assim, conhecendo-se o perfil de absorção e de metabolização de um fármaco, essa faixa de concentração pode ser assegurada levando-se em consideração a concentração da dose aplicada, bem como a frequência de administração do fármaco, indicada pelas setas na figura. A figura apresenta as curvas de concentração-tempo de certo fármaco no sangue.',
    figures: [fig('bio-q21', 'Concentração do fármaco contra o tempo, com setas nas doses. Curva 1: picos baixos, que voltam a zero antes da dose seguinte, abaixo da janela terapêutica. Curva 2: sobe e desce dentro da janela. Curva 3: sobe a cada dose, cai pouco e ultrapassa a janela')],
    subItems: [
      { letter: 'a', prompt: 'Considerando o enunciado, associe as curvas 1, 2 e 3 do gráfico com os tipos de metabolismos: normal, lento e acelerado. Justifique.' },
      { letter: 'b', prompt: 'Considerando o perfil apresentado pelo fármaco, como os parâmetros poderiam ser alterados para garantir segurança e eficácia na administração do fármaco em duas situações: (S1) indivíduo com metabolismo lento e (S2) indivíduo com metabolismo acelerado. Explique.' },
    ],
    modelAnswer: [
      'Item a: curva 1: acelerado; o fármaco é eliminado antes da dose seguinte e nunca chega à janela terapêutica. Curva 2: normal; o que se elimina equilibra o que se administra, e a concentração oscila dentro da janela. Curva 3: lento; pouco é eliminado entre as doses, o fármaco se acumula e ultrapassa a janela, com risco de efeito tóxico.',
      'Item b: S1, lento: diminuir a dose ou aumentar o intervalo entre as doses, para dar tempo à eliminação e evitar o acúmulo tóxico. S2, acelerado: aumentar a dose ou diminuir o intervalo entre elas, para que a concentração alcance a janela e permaneça nela.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2021_bio_q22', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Armazenar hidrogênio: isoterma de adsorção e massa de Mg₂Ni',
    prompt: 'Um dos grandes desafios para a consolidação de uso do hidrogênio como combustível é seu armazenamento seguro e em grande quantidade. O hidrogênio pode ser armazenado puro, como gás ou líquido. Atualmente, parece mais adequado armazenar o hidrogênio na forma de hidretos metálicos ou adsorvido em materiais porosos nanoestruturados. Para que o armazenamento seja considerado eficiente, o material deve apresentar capacidade de armazenamento máxima em pressão constante e boa reversibilidade; ou seja, o armazenamento (adsorção) e a liberação (dessorção) devem ocorrer em condições similares. Essas características do armazenamento podem ser observadas em um gráfico denominado “isoterma de adsorção”, que é uma curva de composição de hidrogênio no material (C, kg de H₂/kg de material) em função da pressão.\n\nDados do Mg₂Ni: capacidade de armazenamento de H₂ = 3,6 kg de H₂ por 100 kg de Mg₂Ni; densidade = 3.400 kg·m⁻³.',
    figures: [fig('bio-q22', 'Pressão de H₂, em bar e escala logarítmica, contra C. Cada material tem uma linha de adsorção e outra de dessorção, com trecho horizontal. A: linhas próximas, por volta de 0,5 bar, trecho até C ≈ 0,55. B: linhas próximas, por volta de 0,9 bar, trecho até C ≈ 0,8. C: linhas afastadas, em cerca de 5 e 2,7 bar, trecho até C ≈ 0,85')],
    subItems: [
      { letter: 'a', prompt: 'A figura mostra a isoterma de três materiais que poderiam ser empregados para armazenar H₂. Qual curva (A, B ou C) representa o melhor material para se armazenar o hidrogênio? Justifique sua escolha.' },
      { letter: 'b', prompt: 'Um carro com motor a combustão interna consome 24 kg de gasolina (d = 700 kg·m⁻³) ou 8 kg de hidrogênio para percorrer uma distância de 400 km, adsorvido em um material intermetálico do tipo Mg₂Ni. Considerando que a massa e o volume de um carro médio são aproximadamente de 6 m³ e 1.000 kg, respectivamente, uma possível desvantagem desta tecnologia alternativa estaria relacionada à massa ou ao volume relativamente ocupado pelo Mg₂Ni? Justifique. (O caderno traz os dois valores nessa ordem: leia 1.000 kg de massa e 6 m³ de volume.)' },
    ],
    modelAnswer: [
      'Item a: a B. Seu trecho de pressão constante vai até C ≈ 0,8, grande capacidade, e as linhas de adsorção e dessorção quase coincidem: boa reversibilidade. O material A é reversível, mas armazena menos (até cerca de 0,55); o C armazena muito, mas adsorve a cerca de 5 bar e só libera a 2,7 bar.',
      'Item b: à massa. Mg₂Ni necessário: 8 × 100/3,6 ≈ 222 kg, ou cerca de 22% da massa do carro, contra 24 kg de gasolina (2,4%). Volume: 222/3 400 ≈ 0,065 m³, cerca de 1% dos 6 m³ do carro; a gasolina ocupa 24/700 ≈ 0,034 m³. O volume quase não pesa na comparação; a massa extra faz o carro gastar mais energia para se mover.',
    ],
    suggestedMinutes: 13,
  },
];

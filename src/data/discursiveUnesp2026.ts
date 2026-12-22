// Unesp 2026, 2ª fase (VNSP2504): as 36 discursivas dos dois dias, com
// respostas-modelo escritas e calculadas do zero. Letra de canção, prefácio e
// tirinha de autor vivo não são reproduzidos por inteiro: o enunciado traz só
// os trechos cobrados, e o link leva ao caderno oficial.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unesp/2026/2fase/UNESP2026_2fase_';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unesp-2026/q${String(n).padStart(2, '0')}.webp`), alt }];
const dia1 = { board: 'Unesp / Vunesp', year: 2026, sourceUrl: `${SRC}1dia_prova.pdf` } as const;
const dia2 = { board: 'Unesp / Vunesp', year: 2026, sourceUrl: `${SRC}2dia_prova.pdf` } as const;

const munduruku = 'Trecho do prefácio “O apanhador de absurdos”, do livro Crônicas indígenas para rir e refletir na escola (2020), do escritor indígena Daniel Munduruku. O texto completo está no caderno oficial. No 1º parágrafo, o autor conta que aprendeu o valor do bom humor com Sócrates, filósofo grego que se dizia “parteiro das ideias”. No 2º, fala de uma realidade contraditória, em que “todos vivemos no mesmo tempo, num espaço único, numa mesma canoa”, mas “há pessoas que acham que merecem mais vida que outras”. No 3º, diz que quis “fazer um caminho como observador dos absurdos, especialmente no que diz respeito aos povos indígenas, meu lugar de fala”, e que se especializou em registrar as “ignorâncias” que as pessoas não percebem que cometem. No 4º e último, pergunta: “Para que servem estes pequenos textos que aqui lhes apresento?”. Responde que o que nos ensinaram é “a tal da história única contada por uma voz estridente que nunca nos ofereceu outras versões” e que, por isso, “acabamos ficando apenas com as sombras e nunca vemos a realidade”, como mostrou Platão no Mito da Caverna: pessoas acorrentadas, de costas para a saída, viam só sombras na parede e precisaram ser libertadas para olhar a realidade de frente.';
const cancao = 'A questão se baseia na letra da canção “Resposta ao tempo” (1998), de Aldir Blanc e Cristóvão Bastos, gravada por Nana Caymmi. A letra completa está no caderno oficial. Nela, o eu lírico recebe a visita do tempo, que bate “na porta da frente”, ri, zomba do choro dele, gira em volta, “sussurra que apaga os caminhos / Que amores terminam no escuro / Sozinhos”. O eu lírico responde que o tempo aprisiona e adormece as paixões, enquanto ele liberta e desperta. O tempo “se rói com inveja” e o vigia, “querendo aprender / Como eu morro de amor / Pra tentar reviver”. Versos finais: “No fundo é uma eterna criança / Que não soube amadurecer / Eu posso, ele não vai poder / Me esquecer”.';
const casimiro = 'Leia o poema de Casimiro de Abreu (1839-1860), escrito originalmente em 1858.\n\nEu era a flor desfolhada\nDos vendavais ao correr;\nTu foste a gota dourada\nE o lírio pôde viver.\n\nPoeta, dormia pálido\nNo meu sepulcro, bem só;\nTu disseste: — Ergue-te, Lázaro! —\nE o morto surgiu do pó!\n\nEu era sombrio e triste...\nContente, minh’alma é;\nEu duvidava... sorriste,\nJá no amor tenho fé.\n\nA fronte que ardia em brasas\nA seus delírios pôs fim\nSentindo o roçar das asas,\nO sopro dum querubim.\n\nUm anjo veio e deu vida\nAo peito de amores nu:\nMinh’alma agora remida\nAdora o anjo — que és tu!\n\n(As primaveras, 2002.)';
const coffee = 'Leia o texto e examine a imagem para responder em português. “Monitoring coffee production in Brazil. This Copernicus Sentinel-2 satellite image from May 2, 2025 shows Três Pontas, a municipality in the Brazilian state of Minas Gerais. Situated in one of Brazil’s top coffee-producing regions, the city benefits from a combination of high altitudes and a mild climate, ideal conditions for growing coffee. The South of Minas region, where Três Pontas is located, contains the highest density of coffee plants per square meter, with over 400,000 hectares under cultivation. In the image, coffee plants are visible surrounding the city. Recent bouts of heat and drought in Brazil have impacted the country’s production of coffee, affecting global prices of the commodity.” (www.copernicus.eu, 07.05.2025. Adaptado.)';
const frida = 'Leia o texto publicado pelo museu Tate Modern, de Londres, para responder em português. “Tate Modern Exhibition. Frida: The Making of an Icon. 25 June 2026 – 3 Jan 2027. Discover the extraordinary story of how Frida Kahlo became one of the most influential artists of all time, a cultural phenomenon, and an internationally recognized commercial icon. [2º parágrafo] Frida Kahlo: The Making of an Icon will showcase works by the artist that introduce her ‘many selves’ — the dedicated wife, the intellectual, the modern artist, and the political activist. Featuring over 130 works, including some of her most well-known paintings, the exhibition will also feature documents, photographs and memorabilia taken from Kahlo’s archives, as well as the work of more than 80 of her contemporaries and artists she inspired from later generations.” (www.tate.org.uk. Adaptado.)';

export const unesp2026Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unesp_2026_q01', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'Thompson e o trabalho na Revolução Industrial inglesa',
    prompt: '“Toda avaliação acerca da qualidade de vida requer antes a determinação da experiência de vida como um todo, relacionada com as múltiplas satisfações ou privações, tanto culturais quanto materiais, do povo em questão. [...] Todo processo de industrialização é necessariamente doloroso, porque envolve a erosão de padrões de vida tradicionais. Contudo, na Grã-Bretanha, ele ocorreu com uma violência excepcional [...]. Sua única ideologia foi a dos patrões. [3º parágrafo] O que ocorreu, na realidade, foi uma violência contra a natureza humana. De acordo com uma certa perspectiva, esta violência pode ser considerada como o resultado da ânsia pelo lucro, numa época em que a cobiça dos proprietários dos meios de produção estava livre das antigas restrições e não tinha ainda sido limitada pelos novos instrumentos de controle social. [Último parágrafo] Não foram nem a pobreza, nem a doença os responsáveis pelas mais negras sombras que cobriram os anos da Revolução Industrial, mas sim o próprio trabalho.” (Edward P. Thompson. A formação da classe operária inglesa, 1987.)',
    subItems: [
      { letter: 'a', prompt: 'Explique a conclusão presente no último parágrafo do excerto e a justifique a partir do que é dito no terceiro parágrafo.' },
      { letter: 'b', prompt: 'Cite dois exemplos de “privações” ou de “erosão de padrões de vida tradicionais” ocorridos durante a Revolução Industrial inglesa no século XVIII.' },
    ],
    modelAnswer: [
      'Item a: para Thompson, o que mais degradou a vida dos operários foi a forma do trabalho fabril: jornadas longas, disciplina rígida, ritmo da máquina e perda do controle sobre o próprio tempo. O 3º parágrafo explica por quê: a ânsia de lucro dos donos dos meios de produção já não tinha o freio das regras antigas (como as das corporações) e ainda não encontrava limites novos, como leis trabalhistas e sindicatos.',
      'Item b: bastam dois. Expulsão de camponeses com os cercamentos e perda das terras comunais; declínio do artesanato e do saber de ofício diante da fábrica; troca do tempo da natureza pelo do relógio; moradias insalubres e superlotadas nas cidades; trabalho de mulheres e crianças com salários menores; má alimentação.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q02', topicId: 'his_brasil_imperio', subject: 'História',
    topic: 'Corte no Rio de Janeiro: transformações econômicas',
    prompt: '“As transformações econômicas vivenciadas ao longo da permanência da Corte portuguesa no Rio de Janeiro foram cruciais para as características que o Estado no Brasil assumiria após a proclamação de sua Independência em 1822. Colocadas em um novo sentido e contexto, as instituições e novidades tributárias implementadas desde 1808 serviram como base para o desenvolvimento econômico nas primeiras décadas do século XIX.” (Eduardo Silva Ramos. “A economia e a política econômica na época da Independência”. In: João Paulo Pimenta (org.). E deixou de ser colônia, 2022.)',
    subItems: [
      { letter: 'a', prompt: 'Cite duas transformações econômicas ocorridas no Brasil durante a permanência da Corte portuguesa no Rio de Janeiro.' },
      { letter: 'b', prompt: 'Qual foi o resultado do conjunto de transformações econômicas promovidas pela Corte nos últimos anos da colonização portuguesa do Brasil? Explique o impacto destas transformações.' },
    ],
    modelAnswer: [
      'Item a: bastam duas. Abertura dos portos às nações amigas (1808); fim da proibição de manufaturas (1808); criação do Banco do Brasil (1808); tratados de 1810, com tarifa de 15% para produtos ingleses; novos impostos.',
      'Item b: o fim, na prática, do pacto colonial: acabou o monopólio comercial de Portugal. O Rio de Janeiro virou centro político e econômico, o comércio cresceu e as elites locais ganharam autonomia. Elas resistiram à tentativa das Cortes de Lisboa de desfazer essas mudanças, o que abriu caminho para a Independência. A contrapartida foi a dependência da Inglaterra, cujos produtos baratos dificultaram as manufaturas brasileiras.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q03', topicId: 'his_republica_liberal_atual', subject: 'História',
    topic: 'Charge de Belmonte: voto de cabresto e redemocratização',
    prompt: 'Analise a charge de Belmonte, com a respectiva legenda, publicada em 12.01.1946. Nela, um homem de chapéu e bengala aponta para uma fila de cinco homens de orelhas de burro e olhos vendados, com papéis na mão, e conversa com um homem de terno. Legenda: “Vai ser reformada a Lei Eleitoral.” (Dos jornais) “— Mas isso é uma violência, seu Juca! Então não se respeita a vontade soberana do povo?!” (Gonçalo Junior. Belmonte: vida e obra de um dos maiores cartunistas brasileiros de todos os tempos, 2017. Adaptado.)',
    figures: fig(3, 'Charge de Belmonte: homem de chapéu à frente de uma fila de homens com orelhas de burro e olhos vendados, diante de um homem de terno'),
    subItems: [
      { letter: 'a', prompt: 'O que os cinco personagens em fila, à direita na charge, representam acerca da experiência política brasileira do período retratado?' },
      { letter: 'b', prompt: 'Caracterize o contexto político brasileiro em que tal charge foi publicada.' },
    ],
    modelAnswer: [
      'Item a: representam eleitores conduzidos por um chefe político. As orelhas de burro indicam a falta de instrução; a venda, o voto sem consciência; a fila, a obediência. A charge critica a manipulação do voto, herança do coronelismo e do voto de cabresto, e ironiza quem fala em “vontade soberana do povo” para manter essa situação.',
      'Item b: é a redemocratização depois do Estado Novo. Vargas foi deposto em outubro de 1945. Em dezembro houve eleições para presidente e para a Assembleia Constituinte, com novos partidos nacionais, como PSD, UDN e PTB. Dutra venceu e tomou posse no fim de janeiro de 1946; a nova Constituição saiu em setembro. Analfabetos continuavam sem direito a voto.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q04', topicId: 'his_imperialismo_guerras', subject: 'História',
    topic: 'Torres-García: Escola do Sul e o lugar da América Latina',
    prompt: 'Analise o desenho do uruguaio Joaquín Torres-García, realizado em 1943 e intitulado Escola do sul. É um mapa da América do Sul de cabeça para baixo: o Polo Sul fica no alto e a linha do Equador, embaixo. (Museu de Arte Moderna, Nova Iorque. Latin American Artists of the Twentieth Century, 1993.)',
    figures: fig(4, 'Desenho da América do Sul invertida, com “Polo S” no alto, “Ecuador” embaixo, sol, lua, barco e peixe'),
    subItems: [
      { letter: 'a', prompt: 'Com base no desenho, apresente uma característica do contexto mundial e uma do contexto nas Américas no período em que o artista produziu a obra.' },
      { letter: 'b', prompt: 'Apresente dois significados produzidos pelo desenho, relativos à ideia e ao lugar da América Latina no continente americano.' },
    ],
    modelAnswer: [
      'Item a: no mundo, a Segunda Guerra Mundial (1939-1945), com a crise da Europa como modelo de civilização. Nas Américas, a crescente influência dos Estados Unidos, com a Política da Boa Vizinhança, que buscava apoio dos países latino-americanos contra o Eixo.',
      'Item b: (1) inversão da hierarquia: o Sul no alto contesta a ideia de que o Norte é superior e mostra que a orientação dos mapas é uma convenção. (2) afirmação da identidade e da autonomia cultural: a América Latina passa a ser sua própria referência, em vez de copiar a Europa e os Estados Unidos.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q05', topicId: 'geo_geopolitica_regional', subject: 'Geografia',
    topic: 'Caxemira: Partição da Índia e disputa pela água',
    prompt: '“O ataque com mísseis da Índia ao Paquistão nas primeiras horas de 7 de maio de 2025 é mais um episódio de um longo conflito com raízes que remontam a mais de sete décadas. A Caxemira, onde ocorreram alguns dos bombardeios, é o centro da discordância entre os dois países.” (www.bbc.com, 07.05.2025. Adaptado.) “Além da disputa religiosa, a região da Caxemira é considerada estratégica do ponto de vista hídrico. A Índia anunciou, no início de maio de 2025, o bloqueio de um tratado de compartilhamento de água entre os dois países.” (www.brasildefato.com.br, 07.05.2025. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique o evento que, há mais de sete décadas, deu origem ao conflito entre Índia e Paquistão. Explique como a disputa religiosa guarda relação com esse conflito.' },
      { letter: 'b', prompt: 'Por que a questão hídrica é estratégica para o controle da região da Caxemira? Cite uma consequência, para o Paquistão, da interrupção do tratado mencionado no segundo excerto.' },
    ],
    modelAnswer: [
      'Item a: a Partição de 1947, na independência da Índia britânica. O território foi dividido por critério religioso: Índia, de maioria hindu, e Paquistão, de maioria muçulmana. A Caxemira tinha população de maioria muçulmana, mas seu governante, hindu, optou pela Índia. Os dois países passaram a disputá-la.',
      'Item b: pela Caxemira passam rios da bacia do Indo, alimentados pelo degelo das montanhas. Quem controla a parte alta pode reter ou liberar a água que segue para o Paquistão. Consequência (basta uma): menos água para a irrigação e queda da produção de alimentos; risco ao abastecimento; redução da geração hidrelétrica; falta de aviso sobre cheias e secas.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q06', topicId: 'geo_populacao_urbana_brasil', subject: 'Geografia',
    topic: 'Déficit habitacional: regularização fundiária e direito à moradia',
    prompt: '“Todos sabem que o Brasil vive um déficit habitacional histórico. No entanto, um dos problemas que parecem emperrar a solução para esse drama da falta de moradias passa justamente por compreender as complexidades do tema. [...] ‘A tendência é que a falta de moradia se resolva sempre num só programa que faça milhares de casinhas iguais, porque isso responde à demanda política, é mais visível, mas normalmente acaba não se adequando’, afirmou João Sette Whitaker Ferreira, doutor em urbanismo. [...] Para muitos participantes do evento, a regularização fundiária deveria ser ponto central na discussão.” (João Vitor Santos et al. www.ihu.unisinos.br, 29.04.2022. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Defina o que é regularização fundiária e apresente um exemplo de problema urbano por ela solucionado.' },
      { letter: 'b', prompt: 'Cite um tipo de política habitacional no Brasil e mencione, para além da habitação, um outro aspecto contemplado pelo direito à moradia.' },
    ],
    modelAnswer: [
      'Item a: é o conjunto de medidas jurídicas, urbanísticas, ambientais e sociais que legaliza ocupações informais e dá aos moradores o título de propriedade ou de posse. Exemplo (basta um): a insegurança de quem pode ser despejado; a falta de endereço e de acesso a crédito; a ausência de água, esgoto e luz em ocupações irregulares.',
      'Item b: política (basta uma): construção e financiamento de moradias populares, como o Minha Casa, Minha Vida; urbanização de favelas; aluguel social; locação social em prédios vazios do centro. Outro aspecto (basta um): saneamento básico, transporte, acesso a escola, saúde e trabalho, segurança da posse.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q07', topicId: 'geo_fisica_brasil', subject: 'Geografia',
    topic: 'Planalto da Borborema: relevo, estrutura e chuva orográfica',
    prompt: 'O mapa apresenta um recorte do território brasileiro, com destaque ao Planalto da Borborema, que se estende perto do litoral leste do Nordeste, entre o Rio Grande do Norte e Alagoas. (https://biblioteca.ibge.gov.br, 2019. Adaptado.)',
    figures: fig(7, 'Mapa dos compartimentos de relevo do Nordeste, com o Planalto da Borborema próximo ao litoral do RN, da PB, de PE e de AL'),
    subItems: [
      { letter: 'a', prompt: 'Segundo a atual classificação do relevo brasileiro proposta por Jurandyr Luciano Sanches Ross, qual a definição de planalto? Cite o tipo de estrutura geológica que compõe o Planalto da Borborema.' },
      { letter: 'b', prompt: 'Considerando que o Planalto da Borborema é uma barreira orográfica, apresente duas consequências dessa condição, uma à barlavento e uma à sotavento, para o clima de parte da região Nordeste do Brasil.' },
    ],
    modelAnswer: [
      'Item a: planalto é uma superfície irregular, em geral acima de 300 m, em que a erosão predomina sobre a sedimentação. A Borborema é formada por estrutura cristalina antiga (rochas ígneas e metamórficas, de dobramentos antigos muito desgastados).',
      'Item b: barlavento (leste, voltado para o oceano): o ar úmido sobe, esfria e condensa, com chuvas orográficas na Zona da Mata e em parte do Agreste. Sotavento (oeste): o ar chega mais seco e desce, aquecendo-se; chove pouco, o que contribui para o clima semiárido do Sertão.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q08', topicId: 'geo_economica_brasil', subject: 'Geografia',
    topic: 'Chico Mendes: seringueiros e Reservas Extrativistas',
    prompt: '“Francisco Alves Mendes Filho (Chico Mendes) foi um seringueiro, sindicalista e ativista ambiental brasileiro, conhecido mundialmente. Sua luta chamou a atenção internacional para a destruição da Amazônia, mas também o colocou sob ameaças. Em 1988, Chico Mendes foi assassinado. Sua atuação e seu legado continuam a inspirar muitas pessoas e movimentos de conservação ambiental e justiça social ao redor do mundo.” (www.gov.br. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique a atividade econômica desenvolvida por Chico Mendes e a pauta social defendida por ele.' },
      { letter: 'b', prompt: 'O trabalho de Chico Mendes em defesa do meio ambiente proporcionou a criação de um importante instrumento de proteção ambiental. Nomeie esse instrumento e descreva seu objetivo.' },
    ],
    modelAnswer: [
      'Item a: extrativismo vegetal: a coleta do látex da seringueira. Defendia o direito dos seringueiros e dos povos da floresta à terra e ao modo de vida deles, uma reforma agrária adequada à Amazônia, contra o avanço do desmatamento e da pecuária.',
      'Item b: a Reserva Extrativista (Resex), unidade de conservação de uso sustentável. É área pública com uso concedido às populações tradicionais. O objetivo é proteger seus meios de vida e sua cultura e garantir o uso sustentável dos recursos naturais.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q09', topicId: 'fil_origem_pre_socraticos', subject: 'Filosofia',
    topic: 'O que é filosofia: definição e atitude filosófica',
    prompt: 'Texto 1: “Perguntar-se sobre o que é a filosofia é uma questão complexa, porque o conteúdo mesmo da filosofia mudou ao longo do tempo. [...] Qual é a razão de a filosofia ter conteúdos e interesses tão diferentes? Temos duas tentativas de resposta, a primeira está relacionada ao homem que faz filosofia; a segunda à filosofia em si mesma. [...] É propensão do ser humano aceitar ideias que circulam no seu lugar onde foi criado e rejeitar aquelas que vêm de fora.” (Barbara Botter. Fazer filosofia, 2013.) Texto 2: “A filosofia sempre será polifonia, dissonância, convivência com o ruído da vida. Para fazer filosofia é preciso transformar nossas mentes em laboratórios imaginários a fim de realizar experimentos mentais, percorrer labirintos que podem não ter saída e, no entanto, estarmos sempre dispostos a recomeçar a tarefa do pensamento.” (João de Fernandes Teixeira. Por que estudar filosofia?, 2016. Adaptado.) Polifonia: combinação de várias vozes simultâneas. Dissonância: falta de harmonia ou de acordo.',
    subItems: [
      { letter: 'a', prompt: 'Segundo os textos, por que é difícil definir o que é filosofia? Como o texto 1 justifica tal dificuldade?' },
      { letter: 'b', prompt: 'De acordo com o texto 2, como se caracteriza a atitude filosófica? De que maneira essa atitude faz do filosofar um exercício permanente de pensamento?' },
    ],
    modelAnswer: [
      'Item a: porque ela não tem um conteúdo único e fixo: reúne temas, vozes e posições diferentes, até opostas. O texto 1 dá duas razões: o conteúdo da filosofia mudou ao longo do tempo, e quem filosofa é um ser humano situado, que tende a aceitar as ideias do lugar onde foi criado e a rejeitar as de fora.',
      'Item b: é a disposição de investigar, experimentar ideias e conviver com o desacordo e a dúvida, sem garantia de chegar a uma resposta. Como nenhum “labirinto” tem saída certa, nenhuma resposta encerra a questão: é preciso estar sempre pronto a recomeçar, e pensar vira tarefa contínua.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q10', topicId: 'fil_socrates_platao', subject: 'Filosofia',
    topic: 'Platão e Byung-Chul Han: a democracia em crise',
    prompt: 'Texto 1: “Platão incorpora a postura intelectualista de Sócrates em seu pensamento, dando a ela uma amplitude política magistral, sobretudo em a República. [...] Se Sócrates está certo, não é possível pensar a política conforme os parâmetros convencionais da democracia ateniense, como uma prática qualquer e corriqueira, destituída de orientação cognitiva e de pressupostos epistemológicos. Pelo contrário, [...] é preciso admitir que, na esfera política, toda ação correta depende da visão fornecida por um saber, de forma que o único regime que pode ser tido como legítimo é a sofocracia.” (Richard Romeiro Oliveira. “Platão e a questão da democracia na República”, 2014. Adaptado.) Texto 2: “A democracia em tempo real, sonhada nos inícios da digitalização como democracia do futuro, mostra-se como uma ilusão completa. Enxames digitais não formam um coletivo responsável, que age politicamente. Os followers (seguidores) [...] ficam despolitizados. A comunicação dirigida pelos algoritmos nas mídias sociais não é nem livre, nem democrática. [...] Cria, mais propriamente, zumbis de consumo e comunicação como se fossem cidadãos emancipados.” (Byung-Chul Han. Infocracia, 2022. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Qual é o problema comum discutido nos textos 1 e 2? Que causa é apontada em ambos os textos como a responsável por esse problema?' },
      { letter: 'b', prompt: 'Qual era o modelo de democracia vigente na Atenas clássica? Justifique, com base no texto 1, por que a sofocracia seria um regime político verdadeiramente justo, segundo Platão.' },
    ],
    modelAnswer: [
      'Item a: a crise ou os limites da democracia. A causa comum é a falta de conhecimento e de reflexão crítica de quem participa: em Platão, a política feita sem saber, guiada pela opinião; em Han, seguidores conduzidos por algoritmos, sem autonomia nem ação responsável.',
      'Item b: democracia direta: os cidadãos votavam as decisões na assembleia. Eram só homens adultos, livres e filhos de atenienses. Na sofocracia, governam os sábios, os filósofos. Para Platão, agir bem na política depende de conhecer o bem e a justiça; quem tem esse saber governa pelo bem comum, e não por opinião ou interesse.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q11', topicId: 'fil_kant_idealismo', subject: 'Filosofia',
    topic: 'Kant: imperativo hipotético e categórico',
    prompt: '“Se moralidade significa agir em função do dever, resta saber em que consiste o dever. Compreender isso, segundo Kant, é compreender o princípio supremo da moralidade. [...] Kant distingue duas maneiras pelas quais a razão pode comandar a vontade, dois tipos diferentes de imperativo. ‘Se a ação for boa apenas como um meio para atingir uma determinada coisa’, escreve Kant, ‘o imperativo será hipotético. Se a ação for boa em si, e, portanto, necessária para uma vontade que, por si só, esteja em sintonia com a razão, o imperativo, nesse caso, será categórico’. [...] Uma versão do imperativo categórico é o que Kant denomina fórmula da lei universal: ‘Aja apenas segundo um determinado princípio que, na sua opinião, deveria constituir uma lei universal’.” (Michael J. Sandel. Justiça: o que é fazer a coisa certa?, 2020. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'A que área da filosofia pertence a temática discutida no excerto? De acordo com o excerto, qual a diferença entre imperativo hipotético e imperativo categórico, segundo Kant?' },
      { letter: 'b', prompt: 'Por que o imperativo categórico, tal como formulado por Kant, não permite que uma ação moral seja determinada por interesses pessoais? Em que sentido a universalização é um critério para avaliar a moralidade do princípio da ação?' },
    ],
    modelAnswer: [
      'Item a: à ética (filosofia moral). O hipotético é condicional: manda agir como meio para obter outra coisa (“se quer X, faça Y”). O categórico é incondicional: manda praticar a ação porque ela é boa em si, por dever.',
      'Item b: porque interesses são particulares e variam de pessoa para pessoa; uma ação guiada por eles é só um meio, e o imperativo seria hipotético. A ação moral obedece à razão, igual para todos. A universalização é o teste: pergunta-se se o princípio poderia valer como lei para todos, sem contradição. Se não pode, como no caso da promessa falsa, a ação é imoral.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q12', topicId: 'fil_moderna_racionalismo_empirismo', subject: 'Filosofia',
    topic: 'Locke: empirismo e tábula rasa',
    prompt: 'Texto 1: “Suponhamos, pois, que a mente é, como dissemos, um papel em branco, desprovida de todos os caracteres, sem nenhuma ideia; como ela será suprida? [...] De onde apreende todos os materiais da razão e do conhecimento? A isso respondo: da experiência. Todo o nosso conhecimento está nela fundado, e dela deriva fundamentalmente o próprio conhecimento. Empregada tanto nos objetos sensíveis externos como nas operações internas de nossas mentes, que são por nós mesmos percebidas e refletidas, nossa observação supre nossos entendimentos com todos os materiais do pensamento.” (John Locke. Ensaio acerca do entendimento humano, 1999.) Texto 2: “Retire um livro retangular da sua estante e olhe para a capa. Qual é a cor predominante, e quantos lados tem? [...] Para saber a cor do livro, temos de observá-lo (ou pedir a alguém que o faça por nós). A justificação para a nossa crença acerca da sua cor é fornecida pela experiência (nossa ou de outrem).” (Dan O’Brien. Introdução à teoria do conhecimento, 2006. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Que problema central da filosofia moderna é comum aos textos 1 e 2? Acerca dos debates epistemológicos, cite o nome da corrente de pensamento da qual John Locke faz parte.' },
      { letter: 'b', prompt: 'Qual é o nome dado à teoria de Locke, representada no texto 1? Explique de que maneira essa teoria se opõe ao inatismo.' },
    ],
    modelAnswer: [
      'Item a: o problema do conhecimento: qual é a sua origem e o que o justifica. Locke faz parte do empirismo.',
      'Item b: tábula rasa (a mente como folha em branco). O inatismo, defendido por racionalistas como Descartes, afirma que nascemos com certas ideias. Para Locke, não há ideias inatas: a mente nasce vazia, e todas as ideias vêm da experiência, pela sensação (objetos externos) e pela reflexão (operações da própria mente).',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q13', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Haber-Bosch: nitrogênio, eutrofização e leguminosas',
    prompt: '“Em 1907, o químico alemão Fritz Haber foi o primeiro a extrair nitrogênio diretamente do ar e a produzir o principal nutriente de que as plantas precisam para crescer. O que Haber conseguira em laboratório, o engenheiro Carl Bosch transformou em um processo industrial capaz de produzir centenas de toneladas desse composto em uma fábrica. [...] Hoje, cerca da metade dos átomos de nitrogênio dos nossos corpos são oriundos desse processo, e mais da metade da população mundial depende de alimentos que são fertilizados graças ao processo químico desenvolvido por Haber.” (Benjamín Labatut. Quando deixamos de entender o mundo, 2022. Adaptado.) Na figura do item a, um nucleotídeo: 1 é um círculo ligado a 2, um pentágono, que está ligado a 3.',
    figures: fig(13, 'Esquema de um nucleotídeo: círculo 1, pentágono 2 e peça alongada 3'),
    subItems: [
      { letter: 'a', prompt: 'Qual nutriente nitrogenado é produzido no processo Haber-Bosch? A figura representa um nucleotídeo. Escreva o número (1, 2 ou 3) que nessa figura corresponde a uma molécula composta por átomos de nitrogênio.' },
      { letter: 'b', prompt: 'Cite um impacto ecológico causado em ambientes aquáticos devido ao uso intensivo de fertilizantes na agricultura. Por que o cultivo de plantas leguminosas requer menor quantidade de fertilizantes nitrogenados?' },
    ],
    modelAnswer: [
      'Item a: amônia (NH₃). O número é 3, a base nitrogenada; 1 é o fosfato e 2, a pentose.',
      'Item b: eutrofização: o excesso de nutrientes faz algas proliferarem; a decomposição delas consome o oxigênio da água e mata peixes e outros aeróbios. As leguminosas têm, em nódulos das raízes, bactérias do gênero Rhizobium, que fixam o N₂ do ar e fornecem à planta compostos nitrogenados.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q14', topicId: 'bio_fisio_vegetal', subject: 'Biologia',
    topic: 'Fototropismo: auxina e base giratória',
    prompt: 'Analise um experimento realizado para demonstrar o efeito da luz unilateral sobre o crescimento das plantas, que é mediado pelo hormônio ácido indolilacético (AIA) produzido no caule. Nesse experimento, duas plantas frutíferas da mesma espécie foram mantidas por três semanas em condições ideais de temperatura, hidratação do solo e de gases atmosféricos. Ambas foram colocadas em caixas de papelão opaco com pequena abertura lateral que permitia a entrada de luz, conforme as figuras. A planta 1 foi mantida sobre uma base fixa, enquanto a planta 2 foi colocada sobre uma base giratória, com movimento circular contínuo e velocidade angular constante. A planta 1 se curvou para a luz; a planta 2 cresceu reta. (https://eskola.edu.mt. Adaptado.)',
    figures: fig(14, 'Duas caixas com abertura lateral para a luz: a planta 1, em base fixa, curvada para a luz; a planta 2, em base giratória, ereta'),
    subItems: [
      { letter: 'a', prompt: 'Qual processo metabólico das plantas é dependente de luz? Em que região do caule ocorre a produção do hormônio AIA nas plantas?' },
      { letter: 'b', prompt: 'Por que a planta 2 não se encurvou em direção à luz? Qual o efeito da queda na concentração de AIA nas folhas?' },
    ],
    modelAnswer: [
      'Item a: a fotossíntese. O AIA é produzido no ápice do caule, no meristema apical (gema apical).',
      'Item b: na luz unilateral, o AIA migra para o lado sombreado, que se alonga mais e curva o caule. Com a base girando, todos os lados receberam luz por igual; o AIA se distribuiu de modo uniforme e o caule cresceu reto. A queda de AIA na folha provoca a abscisão: forma-se a camada de abscisão no pecíolo e a folha cai.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q15', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Envelhecimento ovariano: autofagia, ovócito e aneuploidia',
    prompt: 'A figura apresenta os principais fatores críticos que contribuem para a infertilidade humana e que estão associados ao envelhecimento ovariano, desde a 20ª semana do desenvolvimento embrionário até a menopausa. A espessura da linha relativa a um fator crítico é diretamente proporcional à frequência com que esse fator ocorre no ovário humano ao longo do tempo. Fatores: inflamação crônica, deficiência na autofagia, danos ao DNA, aneuploidia e disfunção mitocondrial; todos aumentam até a menopausa. Na linha do tempo, X marca a primeira “ovulação”, depois do nascimento. (Jessie M. Sutherland e Eileen A. McLaughlin. Ovarian ageing, 2021. Adaptado.)',
    figures: fig(15, 'Linha do tempo do envelhecimento ovariano, da 20ª semana à menopausa, com cinco fatores críticos cada vez mais frequentes e o ponto X na primeira “ovulação”'),
    subItems: [
      { letter: 'a', prompt: 'Qual organela celular participa dos processos de autofagia? A letra X representada na figura corresponde a que fase da vida da mulher?' },
      { letter: 'b', prompt: 'Por que o uso do termo “ovulação” não representa com exatidão o estágio do gameta feminino liberado pelo ovário humano? Com base nas informações da figura, justifique por que o aumento da idade materna eleva a probabilidade de um casal gerar uma criança com síndrome de Down.' },
    ],
    modelAnswer: [
      'Item a: o lisossomo, que digere partes da própria célula. X corresponde à puberdade, quando ocorrem as primeiras ovulações.',
      'Item b: o ovário libera um ovócito secundário, parado na metáfase II. A meiose só termina, com a formação do óvulo, se houver fecundação. Na figura, a faixa da aneuploidia engrossa com a idade: erros na separação dos cromossomos ficam mais frequentes. Aumenta, assim, a chance de um gameta com dois cromossomos 21, que origina a trissomia do 21, a síndrome de Down.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q16', topicId: 'qui_eletroquimica', subject: 'Química',
    topic: 'Alumínio: sulfato no tratamento de água e eletrólise ígnea',
    prompt: 'A bauxita é o principal minério de alumínio. A partir desse minério, obtêm-se diversos compostos de alumínio, dentre eles o hidróxido de alumínio, Al(OH)₃, a partir do qual se obtém o sulfato de alumínio, Al₂(SO₄)₃. O principal uso desse sulfato ocorre nas estações de tratamento de água (ETA). Outro composto obtido a partir do Al(OH)₃ é a alumina, Al₂O₃, a partir da qual é obtido o alumínio metálico, Al, por eletrólise ígnea. O esquema resume essas informações. Massa molar do Al = 27 g/mol; número atômico = 13.',
    figures: fig(16, 'Esquema: bauxita, hidróxido de alumínio, que forma sulfato de alumínio com H₂SO₄ ou alumina por calcinação, e alumínio metálico por eletrólise ígnea'),
    subItems: [
      { letter: 'a', prompt: 'Escreva a equação balanceada da reação química que ocorre entre hidróxido de alumínio e ácido sulfúrico produzindo sulfato de alumínio e água. Qual é a função desse sal nas estações de tratamento de água?' },
      { letter: 'b', prompt: 'Represente a distribuição eletrônica em camadas do íon Al³⁺. Considerando a constante de Faraday igual a 9,65 × 10⁴ C/mol, calcule a quantidade de carga elétrica, expressa em coulombs, necessária para produzir 54 kg de alumínio metálico pela eletrólise ígnea da alumina.' },
    ],
    modelAnswer: [
      'Item a: 2 Al(OH)₃ + 3 H₂SO₄ → Al₂(SO₄)₃ + 6 H₂O. O sal é o coagulante: forma flocos gelatinosos de Al(OH)₃, que agregam as partículas em suspensão e facilitam a decantação e a filtração.',
      'Item b: Al³⁺ tem 10 elétrons: K = 2, L = 8. Redução: Al³⁺ + 3 e⁻ → Al. 54.000/27 = 2.000 mol de Al, que exigem 6.000 mol de elétrons. Q = 6.000 × 9,65 × 10⁴ = 5,79 × 10⁸ C.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q17', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Gasogênio: monóxido de carbono, Kp e Le Châtelier',
    prompt: 'Ao longo da Segunda Guerra Mundial, o Brasil passou pela falta de combustíveis derivados do petróleo. Uma das soluções foi a adaptação dos motores dos automóveis por meio dos aparelhos de gasogênio, que utilizavam gás produzido a partir de carvão. Um dos problemas ambientais decorrentes do uso do gasogênio é a geração de monóxido de carbono, um poluente tóxico para o ser humano. (www.curitibahistorica.com.br. Adaptado.) Uma das reações responsáveis pela produção do gás de carvão é a formação do “gás de água” (mistura de CO e H₂), realizada em temperaturas elevadas, próximas de 1.000 ºC: C(s) + H₂O(g) ⇌ CO(g) + H₂(g), com ∆H positivo (+13.570 kcal, segundo o caderno). A combustão do “gás de água” produz a energia necessária para o funcionamento do motor do automóvel.',
    subItems: [
      { letter: 'a', prompt: 'A qual classe de óxidos pertence o monóxido de carbono? Por que a inalação desse gás pelo organismo humano pode ser fatal?' },
      { letter: 'b', prompt: 'Escreva a expressão da constante de equilíbrio Kp da reação de equilíbrio envolvida na obtenção do “gás de água” a partir da interação entre carvão sólido e vapor de água. Com base no princípio de Le Châtelier, apresente o motivo pelo qual a reação de obtenção do “gás de água” é realizada em temperaturas elevadas.' },
    ],
    modelAnswer: [
      'Item a: óxido neutro (não reage com água, ácidos ou bases). O CO se liga à hemoglobina com afinidade muito maior que a do O₂ e forma a carboxiemoglobina, estável. O sangue transporta menos oxigênio, e os tecidos podem morrer por asfixia.',
      'Item b: Kp = (p(CO) × p(H₂))/p(H₂O); o carvão, sólido, não entra. A reação direta é endotérmica (∆H > 0): o aumento da temperatura desloca o equilíbrio no sentido que absorve calor, o da formação de CO e H₂.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q18', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Ibuprofeno: função orgânica, fórmula e titulação',
    prompt: 'O ibuprofeno, massa molar = 206 g/mol, é um fármaco utilizado como analgésico e anti-inflamatório. Sua fórmula estrutural está representada na figura: um anel benzênico com um grupo –CH₂–CH(CH₃)₂ e, na posição oposta, um grupo –CH(CH₃)–COOH. Considere um comprimido que contenha 600 mg de ibuprofeno. Essa dosagem pode ser verificada por titulação direta com uma solução aquosa de NaOH 0,10 mol/L, em uma neutralização na proporção de 1 mol de ibuprofeno para 1 mol de NaOH, que forma o sal de sódio e água.',
    figures: fig(18, 'Fórmula estrutural do ibuprofeno'),
    subItems: [
      { letter: 'a', prompt: 'Qual é a função orgânica oxigenada que está presente na estrutura do ibuprofeno? Escreva a fórmula molecular desse fármaco.' },
      { letter: 'b', prompt: 'Calcule a quantidade, em mol, de ibuprofeno presente em um comprimido contendo 600 mg desse fármaco. Calcule o volume, em mL, da solução de NaOH 0,10 mol/L necessário para neutralizar estequiometricamente essa quantidade de ibuprofeno.' },
    ],
    modelAnswer: [
      'Item a: ácido carboxílico. C₁₃H₁₈O₂. Conferência: 13 × 12 + 18 + 2 × 16 = 206.',
      'Item b: n = 0,600/206 ≈ 2,9 × 10⁻³ mol. Na proporção 1 : 1, V = 2,9 × 10⁻³/0,10 = 2,9 × 10⁻² L ≈ 29 mL.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q19', topicId: 'fis_gravitacao_circular', subject: 'Física',
    topic: 'Duas pedras em círculo vertical: energia e trações',
    prompt: 'Duas pedras idênticas, A e B, com 0,2 kg cada uma, estão ligadas uma à outra, amarradas em dois fios ideais, 1 e 2, de comprimentos iguais a 0,8 m cada um. Uma das extremidades do fio 2 está presa a um ponto fixo, O. O fio 2 liga O a B, e o fio 1 liga B a A. As pedras giram em torno do ponto O, em trajetórias circulares contidas em um mesmo plano vertical. Durante todo o movimento, os dois fios mantêm-se sempre alinhados e as dimensões das pedras podem ser desprezadas. No instante em que a pedra A passa pelo ponto mais alto de sua trajetória, ela apresenta velocidade escalar v_A = 8 m/s, como mostra a figura. Adotando g = 10 m/s² e desprezando a resistência do ar, calcule, no instante representado na figura:',
    figures: fig(19, 'Pedras A e B alinhadas acima do ponto O, ligadas pelos fios 1 e 2, com A no ponto mais alto da trajetória'),
    subItems: [
      { letter: 'a', prompt: 'a energia mecânica da pedra A, em joules, em relação ao nível horizontal que passa pelo centro da trajetória das pedras (ponto O).' },
      { letter: 'b', prompt: 'as intensidades das trações nos fios 1 e 2, em newtons.' },
    ],
    modelAnswer: [
      'Item a: A está a 1,6 m de O. E = m·v²/2 + m·g·h = 0,2 × 64/2 + 0,2 × 10 × 1,6 = 6,4 + 3,2 = 9,6 J.',
      'Item b: pedra A: peso e T₁ apontam para O. T₁ + 2 = m·v²/r = 0,2 × 64/1,6 = 8, logo T₁ = 6 N. Pedra B: mesma velocidade angular e metade do raio, então v = 4 m/s. T₂ e o peso apontam para O, e T₁, para fora: T₂ + 2 – 6 = 0,2 × 16/0,8 = 4, logo T₂ = 8 N.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q20', topicId: 'fis_optica_geometrica', subject: 'Física',
    topic: 'Espelho plano na barbearia: imagem e distância',
    prompt: 'Uma pessoa está em uma barbearia, sentada em uma cadeira fixa no solo horizontal, de frente para um espelho plano pendurado em uma parede vertical. Um raio de luz R, emitido pelo ponto P do avental que cobre o corpo dessa pessoa, incide no espelho e, após sofrer reflexão, atinge o olho da pessoa, que está a uma distância d do espelho, conforme a figura. O ponto P está a 0,7 m do solo e a 0,3 m do espelho; os olhos estão 0,5 m acima do nível de P.',
    figures: fig(20, 'Pessoa sentada diante de um espelho plano: ponto P a 0,3 m do espelho e 0,7 m do solo, olhos 0,5 m acima de P e à distância d do espelho'),
    subItems: [
      { letter: 'a', prompt: 'Qual é a distância, em metros, entre as imagens dos olhos da pessoa e o solo? Calcule a distância, em metros, entre a imagem do ponto P e o espelho.' },
      { letter: 'b', prompt: 'Sabendo que a distância entre a imagem do ponto P, conjugada pelo espelho, e os olhos da pessoa sentada nessa cadeira é 1,3 m, calcule o valor de d, em metros.' },
    ],
    modelAnswer: [
      'Item a: o espelho plano vertical mantém a altura: 0,7 + 0,5 = 1,2 m. A imagem é simétrica em relação ao espelho: a de P fica 0,3 m atrás dele.',
      'Item b: entre a imagem de P e os olhos há 0,5 m na vertical e d + 0,3 na horizontal. Por Pitágoras, 1,3² = 0,5² + (d + 0,3)²: d + 0,3 = 1,2, logo d = 0,9 m.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q21', topicId: 'fis_circuitos', subject: 'Física',
    topic: 'Reostato: potência da lâmpada e comprimento da mola',
    prompt: 'O circuito da figura mostra um dispositivo cuja função é controlar o brilho de uma lâmpada que, quando acesa, apresenta uma resistência elétrica constante de 180 Ω. Esse dispositivo, conhecido como reostato, contém uma mola ABC feita de um material homogêneo, de espessura constante, e um cursor que pode tocar a mola em qualquer posição entre o ponto B e o ponto C. O cursor e os demais elementos desse circuito apresentam resistências desprezíveis, e o conjunto está submetido a uma diferença de potencial constante de 120 V. A corrente percorre a mola de A até o ponto tocado pelo cursor, em série com a lâmpada. Sabe-se que, quando o cursor toca a mola no ponto B, a resistência equivalente do circuito é 240 Ω e que, quando o cursor toca a mola no ponto C, a resistência equivalente do circuito é 600 Ω.',
    figures: fig(21, 'Lâmpada de 180 Ω em série com um reostato de mola ABC e cursor, ligados a 120 V'),
    subItems: [
      { letter: 'a', prompt: 'Calcule as potências máxima e mínima, em watts, com que a lâmpada desse circuito pode brilhar.' },
      { letter: 'b', prompt: 'Sabendo que o comprimento do trecho BC da mola mede L, calcule, em função de L, o comprimento do trecho AB da mola.' },
    ],
    modelAnswer: [
      'Item a: máxima, com o cursor em B: i = 120/240 = 0,5 A; P = 180 × 0,5² = 45 W. Mínima, em C: i = 120/600 = 0,2 A; P = 180 × 0,2² = 7,2 W.',
      'Item b: R(AB) = 240 – 180 = 60 Ω; R(AC) = 600 – 180 = 420 Ω; R(BC) = 360 Ω. Com o mesmo material e a mesma espessura, a resistência é proporcional ao comprimento: AB/L = 60/360, logo AB = L/6.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q22', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Papiro de Rhind: tronco de pirâmide e equação do 2º grau',
    prompt: 'No problema 44 do Papiro de Rhind, um dos documentos mais antigos sobre problemas matemáticos, seu autor, Ahmes, propõe a seguinte fórmula para o cálculo do volume V de um celeiro em formato de tronco de pirâmide reta, de base quadrangular, usando um cubo de aresta 10 u (unidades de comprimento) em seu interior: V = 1,5·S_b·h, em que S_b denota a área da base menor e h a altura do tronco de pirâmide. Na figura, a base menor do tronco é a face inferior do cubo, e a altura do tronco é a aresta do cubo.',
    figures: fig(22, 'Tronco de pirâmide com a base menor embaixo e um cubo de aresta 10 u no interior, ao lado de um fragmento do papiro'),
    subItems: [
      { letter: 'a', prompt: 'Calcule o volume, em u³, do tronco de pirâmide não ocupado pelo volume do cubo de aresta 10 u, levando em conta a fórmula de Ahmes.' },
      { letter: 'b', prompt: 'Considere que a fórmula do volume de um tronco de pirâmide seja dada por (h/3)·(S_B + S_b + √(S_B·S_b)), sendo h a altura do tronco e S_B e S_b as áreas das bases maior e menor do tronco, respectivamente, e que a fórmula de Ahmes reproduza corretamente esse cálculo. Determine uma equação quadrática da forma x² + bx + c = 0, em que b e c são números inteiros, que tem como uma de suas raízes o valor, em u², da área S_B da base maior do tronco de pirâmide que representa a forma do celeiro no problema 44 do Papiro.' },
    ],
    modelAnswer: [
      'Item a: S_b = 10² = 100 e h = 10: V = 1,5 × 100 × 10 = 1.500 u³. O cubo ocupa 10³ = 1.000 u³. Sobram 500 u³.',
      'Item b: com x = S_B: (10/3)(x + 100 + 10√x) = 1.500, logo x + 100 + 10√x = 450 e 10√x = 350 – x. Elevando ao quadrado: 100x = 122.500 – 700x + x². Equação: x² – 800x + 122.500 = 0.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q23', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Investimentos: juros compostos, imposto e inflação',
    prompt: 'Um estudante recebeu R$ 10.000,00 de presente dos seus pais e tem o objetivo de investir esse montante por 2 anos, a fim de usá-lo para custear o início do seu curso de ensino superior. Opção A: investir todo o dinheiro a uma taxa de rendimento mensal de 0,5%, com isenção de imposto. Opção B: investir todo o dinheiro em um fundo com taxa de rendimento anual de 13% e desconto de 15% de imposto anual sobre o rendimento anual. Após o primeiro ano, o saldo da aplicação, já descontado o imposto, é reinvestido nas mesmas condições. Utilize as aproximações: 1,005² = 1,010 e 1,005²⁴ = 1,127; 1,048² = 1,098 e 1,048²⁴ = 3,081; 1,1105² = 1,233 e 1,1105²⁴ = 12,37.',
    subItems: [
      { letter: 'a', prompt: 'Desconsiderando a inflação, calcule o valor aproximado da diferença entre os rendimentos líquidos (rendimentos com o desconto de impostos) nas opções B e A do dinheiro do estudante ao final de 2 anos.' },
      { letter: 'b', prompt: 'Define-se o poder de compra do dinheiro aplicado em um investimento como sendo o valor líquido resgatado ao final do investimento ajustado pela inflação, ou seja, é o valor que, corrigido pela inflação futura, resulta no valor líquido futuro. Calcule o valor aproximado do poder de compra do dinheiro aplicado pelo estudante na opção A ao final de 2 anos, assumindo uma taxa de inflação anual de 4,8%.' },
    ],
    modelAnswer: [
      'Item a: A: 24 meses: 10.000 × 1,127 = 11.270; rendimento de R$ 1.270. B: taxa líquida anual 13% × 0,85 = 11,05%: 10.000 × 1,1105² = 12.330; rendimento de R$ 2.330. Diferença: R$ 1.060,00.',
      'Item b: P × 1,048² = 11.270, logo P = 11.270/1,098 ≈ R$ 10.264,00.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unesp_2026_q24', topicId: 'mat_combinatoria', subject: 'Matemática',
    topic: 'Senhas de cadeados: arranjos e casos a excluir',
    prompt: 'Observe três modelos de cadeados, com as respectivas instruções e recomendações de registro da senha. Cadeado 1: cada um dos 4 cilindros contém algarismos de 0 a 9. Seleciona-se um algarismo em cada um dos 4 cilindros, sendo permitido repetir algarismos. Não se recomenda o uso do dia e mês de nascimento como senha. Cadeado 2: cada cilindro contém 26 letras distintas. Seleciona-se uma letra em cada um dos 5 cilindros, não sendo possível escolher letras repetidas. Cadeado 3: digitam-se 6 algarismos dentre os 8 botões, não podendo repetir mais do que três vezes qualquer algarismo digitado.',
    subItems: [
      { letter: 'a', prompt: 'Calcule o número de possibilidades de senhas distintas dos cadeados 1 e 2, seguindo as instruções e recomendações dos fabricantes. No caso do cadeado 2, sua resposta pode ser dada na forma fatorial x!/y!, sem necessidade de conta.' },
      { letter: 'b', prompt: 'Calcule o número de possibilidades de senhas distintas do cadeado 3, seguindo as instruções do fabricante.' },
    ],
    modelAnswer: [
      'Item a: cadeado 1: 10⁴ = 10.000 sequências; tirando a que corresponde ao dia e mês de nascimento da pessoa, 9.999. Cadeado 2: 26 × 25 × 24 × 23 × 22 = 26!/21!.',
      'Item b: total: 8⁶ = 262.144. Excluem-se as senhas com um algarismo repetido 4, 5 ou 6 vezes. Seis vezes: 8. Cinco: 8 × C(6, 5) × 7 = 336. Quatro: 8 × C(6, 4) × 7² = 5.880. Soma: 6.224. Resultado: 262.144 – 6.224 = 255.920.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q25', topicId: 'por_texto', subject: 'Português',
    topic: 'Tirinha Bicudinho: ambiguidade de “antes”',
    prompt: 'A tirinha do cartunista Caco Galhardo (Bicudinho, 2024) mostra um diálogo entre o professor Rocha (o homem) e o empresário Valter (o pássaro). No primeiro quadro, Rocha afirma, com o dedo erguido: “As pessoas vêm antes do lucro.” No segundo, Valter responde: “Sim. Exploramos as pessoas e depois vem o lucro.” Rocha leva a mão ao rosto.',
    subItems: [
      { letter: 'a', prompt: 'Depreendem-se das falas de Rocha e de Valter duas visões de mundo bastante distintas. Explicite essas distintas visões de mundo.' },
      { letter: 'b', prompt: 'Que termo empregado por Rocha permite que o empresário Valter subverta o sentido original da fala do professor? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: Rocha tem uma visão humanista: o bem-estar das pessoas importa mais que o ganho econômico. Valter tem uma visão centrada no lucro: as pessoas são um meio, exploradas para gerar ganho.',
      'Item b: o advérbio “antes”. Na fala de Rocha, “vêm antes de” indica prioridade, ordem de importância. Valter o entende como ordem no tempo: primeiro a exploração, depois (“e depois”) o lucro. A troca de sentido produz o humor.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q26', topicId: 'por_texto', subject: 'Português',
    topic: 'Munduruku: o apanhador de absurdos e o sentido figurado', prompt: munduruku,
    subItems: [
      { letter: 'a', prompt: 'Quem é “o apanhador de absurdos” a que o título do prefácio faz referência? E o que são esses “absurdos”?' },
      { letter: 'b', prompt: 'Cite do segundo parágrafo uma palavra empregada em sentido figurado. Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: é o próprio autor, Daniel Munduruku, que se define como “observador dos absurdos”. Os absurdos são as ideias equivocadas, os estereótipos e preconceitos sobre os povos indígenas, que as pessoas repetem sem perceber.',
      'Item b: “canoa”. Não se trata da embarcação: a palavra é metáfora da condição que todos compartilham, a de viver no mesmo tempo e no mesmo espaço, com destino comum.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q27', topicId: 'por_texto', subject: 'Português',
    topic: 'Munduruku: intertextualidade e Mito da Caverna', prompt: munduruku,
    subItems: [
      { letter: 'a', prompt: 'Em quais parágrafos o escritor indígena recorre a uma intertextualidade explícita? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Na comparação estabelecida no último parágrafo, a que componente do Mito da Caverna corresponderia a “história única contada por uma voz estridente”? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: no 1º e no 4º (último). No 1º, cita Sócrates e a expressão “parteiro das ideias”; no 4º, cita Platão e resume o Mito da Caverna. É explícita porque os autores são nomeados.',
      'Item b: às sombras projetadas na parede. Assim como elas eram a única coisa que os prisioneiros viam e tomavam por realidade, a história única é uma versão parcial e distorcida, aceita como verdade por falta de outras.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q28', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Munduruku: referentes e reescrita', prompt: munduruku,
    subItems: [
      { letter: 'a', prompt: 'Identifique os referentes dos termos “aqui” e “lhes” em “estes pequenos textos que aqui lhes apresento” (último parágrafo).' },
      { letter: 'b', prompt: 'Reescreva a frase “há pessoas que acham que merecem mais vida que outras, como se umas recebessem privilégios do Universo em detrimento de outras” (2º parágrafo), substituindo os termos “há” e “detrimento” por outros de sentidos equivalentes e sem prejuízo para a sua correção gramatical.' },
    ],
    modelAnswer: [
      'Item a: “aqui” se refere ao livro Crônicas indígenas para rir e refletir na escola, em que estão os textos. “Lhes” se refere aos leitores do livro.',
      'Item b: “Existem pessoas que acham que merecem mais vida que outras, como se umas recebessem privilégios do Universo em prejuízo de outras.” Atenção: “haver” no sentido de existir é impessoal; “existir” concorda com o sujeito “pessoas” e vai para o plural.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q29', topicId: 'por_texto', subject: 'Português',
    topic: 'Resposta ao tempo: personificação e discurso direto', prompt: cancao,
    subItems: [
      { letter: 'a', prompt: 'Qual é a figura de linguagem fundamental na construção da letra da canção? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Na 4ª estrofe, o tempo “Diz que somos iguais / Se eu notei”. Reescreva o verso “Se eu notei” em discurso direto.' },
    ],
    modelAnswer: [
      'Item a: a personificação (prosopopeia): o tempo, noção abstrata, recebe ações e sentimentos humanos: bate à porta, ri, zomba, sussurra, sente inveja. É isso que permite o diálogo entre ele e o eu lírico.',
      'Item b: — Você notou? (ou “Tu notaste?”). O verso é uma pergunta indireta: a conjunção “se” desaparece, a 1ª pessoa vira a pessoa com quem o tempo fala, e a frase ganha ponto de interrogação.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q30', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Resposta ao tempo: visão do amor e função do “que”', prompt: cancao,
    subItems: [
      { letter: 'a', prompt: 'A concepção do interlocutor do eu lírico a respeito do amor pode ser caracterizada como positiva, negativa ou neutra? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Examine os versos: 1. “Respondo que ele aprisiona” (6ª estrofe); 2. “Que ele adormece as paixões” (6ª estrofe); 3. “Que não soube amadurecer” (8ª estrofe). Em qual desses versos o termo “que” retoma uma expressão mencionada anteriormente na letra da canção? Justifique sua resposta a partir de conceitos gramaticais.' },
    ],
    modelAnswer: [
      'Item a: negativa. O interlocutor é o tempo, que afirma que “amores terminam no escuro / Sozinhos”: para ele, o amor acaba em solidão e esquecimento.',
      'Item b: no verso 3. Ali o “que” é pronome relativo: retoma “uma eterna criança” e é sujeito de “soube” (a criança não soube amadurecer). Nos versos 1 e 2, é conjunção integrante: só introduz as orações que completam o verbo “respondo”, sem retomar termo algum.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q31', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Casimiro de Abreu: marcas românticas e rimas ricas', prompt: casimiro,
    subItems: [
      { letter: 'a', prompt: 'Cite duas características que permitem filiar esse poema à estética romântica.' },
      { letter: 'b', prompt: 'Na última estrofe do poema, o eu lírico recorre a duas rimas ricas (ou seja, aquelas formadas entre palavras de classes gramaticais diferentes). Cite essas duas rimas, indicando as classes gramaticais das palavras que as compõem.' },
    ],
    modelAnswer: [
      'Item a: bastam duas. Subjetivismo, com a expressão dos sentimentos em 1ª pessoa; idealização da mulher amada, vista como anjo; amor como salvação do eu lírico; melancolia e imagens de morte (“sepulcro”, “pálido”); religiosidade; natureza como espelho do estado de alma (“flor desfolhada”).',
      'Item b: “vida” (substantivo) e “remida” (adjetivo); “nu” (adjetivo) e “tu” (pronome pessoal).',
    ],
    suggestedMinutes: 8,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q32', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Casimiro de Abreu: referentes e ordem direta', prompt: casimiro,
    subItems: [
      { letter: 'a', prompt: 'No contexto do poema, a quem se referem os termos “lírio” e “Lázaro”?' },
      { letter: 'b', prompt: 'Reescreva os versos “A fronte que ardia em brasas / A seus delírios pôs fim” (4ª estrofe) em ordem direta.' },
    ],
    modelAnswer: [
      'Item a: os dois se referem ao eu lírico, o poeta. Ele era a flor desfolhada que a “gota dourada” (a amada) fez viver, e o morto que ela mandou erguer-se, como Lázaro, ressuscitado por Jesus na Bíblia.',
      'Item b: A fronte que ardia em brasas pôs fim a seus delírios. (Sujeito, verbo, objeto direto e objeto indireto.)',
    ],
    suggestedMinutes: 6,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q33', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Coffee in Brazil: Três Pontas vista por satélite', prompt: coffee,
    figures: fig(33, 'Imagem de satélite de Três Pontas, em Minas Gerais, com a mancha urbana cercada por áreas de cultivo'),
    subItems: [
      { letter: 'a', prompt: 'Por que a cidade de Três Pontas é apresentada no texto? O que a imagem de satélite mostra a respeito da cidade?' },
      { letter: 'b', prompt: 'De acordo com o texto, quais são as características geográficas e climáticas dessa cidade?' },
    ],
    modelAnswer: [
      'Item a: porque fica em uma das principais regiões produtoras de café do Brasil (“one of Brazil’s top coffee-producing regions”). A imagem mostra a cidade cercada por plantações de café.',
      'Item b: altitudes elevadas (“high altitudes”) e clima ameno (“mild climate”), condições ideais para o cultivo do café.',
    ],
    suggestedMinutes: 6,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q34', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Coffee in Brazil: produtividade e efeitos do calor e da seca', prompt: coffee,
    subItems: [
      { letter: 'a', prompt: 'Cite duas informações do texto que demonstram a alta produtividade de café na região sul de Minas Gerais.' },
      { letter: 'b', prompt: 'Conforme o texto, que consequências as recentes ondas de calor e de seca provocaram?' },
    ],
    modelAnswer: [
      'Item a: a região tem a maior densidade de pés de café por metro quadrado e mais de 400 mil hectares cultivados.',
      'Item b: prejudicaram a produção de café do país e, com isso, afetaram os preços do produto no mercado mundial.',
    ],
    suggestedMinutes: 6,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q35', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Frida Kahlo na Tate Modern: facetas da artista', prompt: frida,
    subItems: [
      { letter: 'a', prompt: 'Com base no primeiro parágrafo, cite duas informações das quais o visitante tomará conhecimento ao percorrer a exposição Frida Kahlo: The Making of an Icon.' },
      { letter: 'b', prompt: 'Com base no segundo parágrafo, cite dois exemplos das diversas facetas de Frida Kahlo.' },
    ],
    modelAnswer: [
      'Item a: bastam duas: como ela se tornou uma das artistas mais influentes de todos os tempos, um fenômeno cultural e um ícone comercial reconhecido no mundo todo.',
      'Item b: bastam duas: esposa dedicada, intelectual, artista moderna e ativista política.',
    ],
    suggestedMinutes: 6,
  },
  {
    ...dia2, id: 'disc_unesp_2026_q36', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Frida Kahlo na Tate Modern: itens expostos', prompt: frida,
    subItems: [
      { letter: 'a', prompt: 'Conforme o segundo parágrafo, além das obras de Frida Kahlo, que outros itens da artista serão expostos? Qual a origem desses itens?' },
      { letter: 'b', prompt: 'Conforme o segundo parágrafo, a que se refere a frase “more than 80”?' },
    ],
    modelAnswer: [
      'Item a: documentos, fotografias e objetos de recordação (memorabilia), vindos dos arquivos da própria Frida Kahlo.',
      'Item b: aos mais de 80 artistas que também terão obras na exposição: contemporâneos de Frida e artistas de gerações posteriores inspirados por ela.',
    ],
    suggestedMinutes: 6,
  },
];

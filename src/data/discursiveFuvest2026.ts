// Fuvest 2026, 2ª fase, no recorte de quem presta Direito: as 10 questões de
// Português do 1º dia e as quatro primeiras de Geografia, História e
// Matemática do 2º dia. O Guia de Carreiras põe Direito em G-H-M, e o caderno
// de três disciplinas traz sempre as quatro primeiras de cada uma.
//
// Enunciados transcritos dos cadernos oficiais. As respostas-modelo são do
// CRIVO: foram conferidas com as "respostas esperadas" que a Fuvest publicou,
// mas não copiam aquele texto, que é da banca.
//
// G03, H02, H04 e M04 já estavam em discursiveQuestions.ts, com tentativas
// registradas pelo id; continuam lá para não orfanar esse histórico, e
// FUVEST_2026_DIREITO_IDS junta as 22 na ordem do caderno.
//
// Nenhuma figura foi copiada. A foto de Sebastião Salgado, a charge de Jean
// Galvão e os gráficos e mapas citados por outras fontes têm dono; o enunciado
// descreve o que cada imagem mostra, no nível que a resposta precisa.

import type { DiscursiveQuestion } from '../types';

const D1 = 'https://www.fuvest.br/wp-content/uploads/fuvest2026-fase2-dia1-prova.pdf';
const D2 = 'https://www.fuvest.br/wp-content/uploads/fuvest2026-fase2-dia2-prova.pdf';

const dia1 = { board: 'Fuvest', year: 2026, subject: 'Português', sourceUrl: D1 } as const;
const dia2 = { board: 'Fuvest', year: 2026, sourceUrl: D2 } as const;

const nota = (codigo: string, dia: 1 | 2, extra = '') =>
  `Questão ${codigo}. Transcrita do caderno oficial da Fuvest (2ª fase, ${dia}º dia).${extra ? ` ${extra}` : ''} A resposta-modelo é do CRIVO, conferida com as respostas esperadas publicadas pela banca.`;

export const fuvest2026Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_fuvest_2026_p01', topicId: 'por_lit_romantismo_realismo',
    topic: 'Nebulosas (Narcisa Amália) — cosmos como metáfora e ideal de irmandade',
    prompt: 'Texto 1 — "Algumas estrelas podem estar rodeadas de pequenos mundos rochosos e sem vida, de sistemas planetários congelados durante um estágio inicial da sua evolução. Talvez muitas estrelas possuam sistemas planetários semelhantes ao nosso; na periferia, grandes planetas com anéis gasosos e luas geladas, e, mais próximo do centro, pequenos mundos quentes, azuis-esbranquiçados e cobertos por nuvens. Em alguns, a vida inteligente pode ter evoluído, refazendo a superfície planetária com algum empreendimento massivo de construção. São nossos irmãos e irmãs no Cosmos. Serão muito diferentes de nós? Como será sua forma, bioquímica, neurobiologia, história, política, ciência, tecnologia, arte, música, religião e filosofia? Talvez algum dia o saibamos." (Carl Sagan, Cosmos.)\n\nTexto 2 — "No seio majestoso do infinito, / – Alvos cisnes do mar da imensidade, – / Flutuam tênues sombras fugitivas / Que a multidão supõe densas caligens*, / E a ciência reduz a grupos validos; / Vejo-as surgir à noite, entre os planetas, / Como visões gentis a flux dos sonhos; / E as esferas que curvam-se trementes, / Sobre elas desfolhando flores d\'ouro, / Roubam-me instantes ao sofrer recôndito!" (Narcisa Amália, Nebulosas.) *caligens: nevoeiros densos; névoas.',
    subItems: [
      { letter: 'a', prompt: 'Indique dois elementos do cosmos mencionados por Carl Sagan que estão presentes nos poemas de Nebulosas como metáforas, explicando sua significação no poema de Narcisa Amália citado acima.' },
      { letter: 'b', prompt: 'Aponte uma discussão sobre história, política ou ciência presente na antologia Nebulosas e explique sua relação com um ideal de irmandade ("irmãos e irmãs no Cosmos") no contexto dos poemas.' },
    ],
    modelAnswer: [
      'Item a: dois entre — os "planetas" e "sistemas planetários" de Sagan, que no poema viram "planetas" e "esferas que curvam-se trementes"; as "nuvens" e os "anéis gasosos", que viram as "sombras fugitivas", as "caligens" e os "alvos cisnes do mar da imensidade" (e dão nome ao livro, Nebulosas). Nuvens como cisnes brancos ganham leveza e delicadeza; as esferas que "desfolham flores d\'ouro" fazem do céu um espetáculo luminoso. O sentido do conjunto está no último verso: contemplar o cosmos é uma fuga, ainda que breve, do "sofrer recôndito" do eu lírico, que se integra à imensidão.',
      'Item b: a antologia trata de causas políticas do Brasil do século XIX, como a liberdade, o abolicionismo e a crítica à opressão (inclusive a da mulher). O ideal de irmandade aparece como uma humanidade ampliada, em que povos e raças seriam iguais e livres: a fraternidade que Sagan projeta no cosmos, Narcisa Amália reivindica na Terra, contra a escravidão e as hierarquias que separam as pessoas.',
    ],
    suggestedMinutes: 15,
    note: nota('01', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2026_p02', topicId: 'por_texto',
    topic: 'Divulgação científica — estratégias de acessibilidade e a venda de dados',
    prompt: 'Leia o artigo "Como eu, você e todos nós estamos nos transformando em uma nuvem de dados – e isto não é nada bom", de Marcelo Soares (The Conversation, adaptado).\n\n"Oito em cada dez usuários de internet no Brasil usam as redes sociais com frequência, de acordo com dados de 2024 do Núcleo de Informação e Coordenação do Ponto Br (NIC.Br). Silenciosamente, enquanto você navega, as redes sociais coletam muito mais informação do que aquilo que fornecemos conscientemente.\nCookies são pequenos arquivos que os sites despejam no seu navegador quando você visita uma página. A finalidade é identificá-lo na próxima visita, e com isso eles viram uma espécie de diário de bordo de tudo o que você fez no site.\nEles podem ser do próprio site acessado: ao retornar a um site de notícias, os links em que você já clicou aparecem roxos em vez de azuis. Mas no lucrativo negócio dos cookies de terceiros, os cookies despejados no seu computador pelo site que você visita podem vir de redes de anúncios presentes também em outros sites. A relação dessas redes não é diretamente com você, mas com os sites que acessa. É por isso que tantos sites usam pop-ups pedindo sua autorização para cookies: se não usam cookies de terceiros, não é preciso pedir licença.\nEssas empresas coletam dados da sua navegação para refinar um perfil comercializável seu. Num nível mais alto, esses dados são vendidos e cruzados com bases externas, tipo dados vazados do Serasa, histórico comercial e até dados de saúde. É assim que surgem os corretores de dados (data brokers). Eles não têm relação com o seu uso da internet e nem com os sites por onde você passa. São empresas que compilam tudo isso para vender perfis completos, muitas vezes contendo nome, CPF, telefone ou nomes de parentes. Esse mercado alimenta desde a publicidade legítima até golpes e fraudes. Pessoas que aplicam golpes no WhatsApp, por exemplo, muitas vezes compraram o perfil da vítima, com foto e tudo, num site que fornece isso.\nQuem está nesses bancos de dados nem faz ideia de que está sendo comercializado como produto. Parte das pessoas que faz ideia disso acaba embarcando na ideia falaciosa de que \'todos os nossos dados já são públicos\'. É uma falácia: nesses casos mais graves, eles foram roubados ou obtidos mediante falsas premissas."',
    subItems: [
      { letter: 'a', prompt: 'O texto do jornalista e professor Marcelo Soares é um artigo de divulgação científica. Textos de divulgação científica recontextualizam e didatizam conceitos, procedimentos e dados técnicos e científicos para leitores que, em geral, não são especialistas em uma dada área do conhecimento. Discuta duas estratégias utilizadas pelo professor para tornar o texto mais acessível, exemplificando cada uma delas com um excerto pertinente.' },
      { letter: 'b', prompt: 'De acordo com o artigo, por que é possível afirmar que estamos sendo comercializados como produtos na internet?' },
    ],
    modelAnswer: [
      'Item a: duas entre — (1) analogia com algo concreto do leitor: os cookies "viram uma espécie de diário de bordo de tudo o que você fez no site"; (2) interlocução direta em segunda pessoa, como numa conversa, em vez do tom impessoal da ciência: "ao retornar a um site de notícias, os links em que você já clicou aparecem roxos em vez de azuis" — o exemplo, aliás, vem da experiência cotidiana; (3) definição em vocabulário comum logo que o termo técnico aparece: "Cookies são pequenos arquivos que os sites despejam no seu navegador"; (4) título apelativo que inclui o leitor ("Como eu, você e todos nós..."). Cada estratégia precisa vir com o seu excerto.',
      'Item b: porque, enquanto navegamos, cookies (sobretudo os de terceiros) coletam nossos dados sem que percebamos; esses dados são cruzados com outras bases (até vazadas) por corretores de dados, que montam perfis completos e os vendem — para publicidade e também para golpistas. O produto à venda é o perfil da pessoa, obtido sem que ela saiba ou por falsas premissas.',
    ],
    suggestedMinutes: 15,
    note: nota('02', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2026_p03', topicId: 'por_lit_contemporanea',
    topic: 'As meninas e Canção para ninar menino grande — memória e testemunho',
    prompt: 'Texto 1 — "– Gostaria de entrar para um convento. Acho que seria feliz num convento, ficaria lá quietinha, olhando o mundo lá longe, envelhecendo em paz, sem testemunhas, tenho pavor das testemunhas, descobri que o que mais me apavora, tanto na vida como na morte, são as testemunhas. Sempre estou encontrando alguém que se lembra de mim nesta ou naquela data, as testemunhas são tão atentas, uma memória! Por que as pessoas têm tanta memória? Eu estava num jantar tão alegrinha e veio alguém que me olhou, olhou e começou com aquela conversa que me arrepia inteira, acho que você não está mais se lembrando de mim… Oh Deus, quando ouço esse começo já fico gelada, começa assim, aposto que você não está se lembrando! Faço aquela cara vaga, disfarço mas não adianta, a testemunha é um bico voraz me arrancando os fiapos de carne, tuque-tuque, não vai deixar a presa, uma voracidade, não foi em? ... A data." (Lygia Fagundes Telles, As meninas.)\n\nTexto 2 — "Ouvi direito? O que estou relatando é o que ouvi? (…). A fala suspensa foge da escrita. E mais, a grafia não registra a intensidade de um silêncio intervalar, diante de um renovado estado de estupor, vivido na hora das relembranças. Se contar e recontar são atos marcados por sinais de incompletude, pois difícil é traduzir os intensos sentidos da memória, imaginem escrever. Imaginem perseguir uma escrevivência. Agarrar a vida, a existência, e escrevê-la em seu estado de acontecimentos. Mas persisto nessa intenção. (…) Não descanso, não durmo, não fecho os olhos, não me distraio. Vigio tanto que nem sei se oro. Capto como testemunha ocular ou como ouvinte a dinâmica de vidas que se confundem com a minha, por algum motivo." (Conceição Evaristo, Canção para ninar menino grande, introdução.)\n\nNos excertos apresentados, observe que a memória é uma estratégia narrativa, interferindo nas ações e emoções das personagens que viveram e testemunharam o passado.',
    subItems: [
      { letter: 'a', prompt: 'Identifique como os romances recorrem à memória como recurso narrativo, comparando-os.' },
      { letter: 'b', prompt: 'Aponte duas diferentes consequências dessa estratégia narrativa em ambos os romances.' },
    ],
    modelAnswer: [
      'Item a: os dois romances constroem a narrativa pelo testemunho de mulheres que lembram o que viveram, com a perspectiva marcada por classe, raça, idade e estado civil. Nos dois a memória não é lembrança neutra: é uma força ativa, que molda a consciência e a relação com os outros, e a figura da "testemunha" ocupa o centro.',
      'Item b: a atitude diante da memória se opõe. Em As meninas ela é tormento: a testemunha é uma ameaça, um "bico voraz", de que a personagem quer fugir (o convento). Em Canção para ninar menino grande ela é missão: a narradora se faz testemunha ativa, que vigia e recolhe vidas alheias para escrevê-las (a "escrevivência"). Daí outra diferença: em As meninas a memória é geracional, de jovens de classe média sob a ditadura, e a História condiciona as escolhas; em Canção, ela reúne mulheres de origens diversas numa espécie de irmandade, ligada pela experiência comum com o mesmo homem.',
    ],
    suggestedMinutes: 15,
    note: nota('03', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2026_p04', topicId: 'por_lit_contemporanea',
    topic: 'A visão das plantas (Djaimilia Pereira de Almeida) — violência, culpa e espaço',
    prompt: 'Trecho 1 — "Nenhuma flor lamentava a morte dos escravos que Celestino sufocara em mar alto. Os homens despejaram a cal no porão, saco a saco. Os negros viram que um pó caía sobre eles, mas não entenderam o que se passava. Os sacos de cal foram vazados no porão e a porta fechada por Celestino. Ouviram-se gemidos, pedidos de socorro e, passado algum tempo, um silêncio que apaziguou os piratas. O rapaz que lhes abrira o porão pela calada manteve-se a um canto, aturdido. Entreolhando-se, buscaram na cara uns dos outros um sinal de que podiam voltar a falar. O capitão sorriu, como se estivesse sozinho. Asfixiados, os sessenta e poucos negros que restavam depois da revolta sucumbiram aos vapores corrosivos da cal. Celestino abeirou-se da proa, sem olhar a mortandade. De olho no horizonte que espreitava, ao nascer do dia, sorveu a maresia."\n\nTrecho 2 — "Adormecia de pé, trauteava cantigas da juventude, sonhava de olhos abertos. Os relâmpagos caíram sem clemência no último Outono. Parecia que a velha casa da rua dos choupos era a última casa habitada no mundo, ou uma balsa esquecida nas ondas, ou o porão de escravos de um navio à deriva. Os seus braços, despedidos do dono, esboçavam gestos de marinhar como se, por reflexo, os trovões desencadeassem uma arte antiga, guardada debaixo da sua pele. Deixou de usar a pala, sem vergonha da cara desfigurada. No quintal, não se julgava no mar onde tinha navegado, mas num mar outro, sem homens e sem tempo." (Djaimilia Pereira de Almeida, A visão das plantas. Adaptado.)\n\nNos excertos, Celestino é retratado em dois momentos distintos de sua vida.',
    subItems: [
      { letter: 'a', prompt: 'Compare a sua atitude diante dos atos de violência em sua juventude e o seu estado psicológico na velhice.' },
      { letter: 'b', prompt: 'Explique a relação simbólica entre o espaço do navio e o espaço da casa, tendo em vista a transformação do "mar onde tinha navegado" em um "mar outro, sem homens e sem tempo".' },
    ],
    modelAnswer: [
      'Item a: na juventude, frieza total: depois de matar os escravizados com cal, Celestino sorri "como se estivesse sozinho", vai à proa "sem olhar a mortandade" e respira a maresia — o silêncio dos mortos o apazigua. Na velhice, o estado é de perturbação: dorme de pé, sonha acordado, os trovões reacendem nos braços os gestos do marinheiro, e a própria casa lhe parece "o porão de escravos de um navio à deriva". O passado que ele ignorava passa a persegui-lo.',
      'Item b: a casa repete o navio — "balsa esquecida nas ondas", "porão de escravos" —, isto é, vira projeção do lugar do crime. Mas o mar mudou: o "mar onde tinha navegado" era o espaço da ação e da violência, cheio de homens e de tempo histórico; o "mar outro, sem homens e sem tempo" é interior, o da consciência e do isolamento, onde Celestino, sozinho, tem de encarar a própria história.',
    ],
    suggestedMinutes: 15,
    note: nota('04', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2026_p05', topicId: 'por_lit_modernismo',
    topic: 'Catar feijão (João Cabral) — metalinguagem e neologismo por troca de sufixo',
    prompt: '"Catar Feijão" — 1. "Catar feijão se limita com escrever: / joga-se os grãos na água do alguidar / e as palavras na da folha de papel; / e depois, joga-se fora o que boiar. / Certo, toda palavra boiará no papel, / água congelada, por chumbo seu verbo: / pois para catar esse feijão, soprar nele, / e jogar fora o leve e oco, palha e eco." 2. "Ora, nesse catar feijão entra um risco: / o de que entre os grãos pesados entre / um grão qualquer, pedra ou indigesto, / um grão imastigável, de quebrar dente. / Certo não, quando ao catar palavras: / a pedra dá à frase seu grão mais vivo: / obstrui a leitura fluviante, flutual, / açula a atenção, isca-a como o risco." (João Cabral de Melo Neto, Poesias completas.)',
    subItems: [
      { letter: 'a', prompt: 'No poema, João Cabral de Melo Neto faz uma comparação entre "catar feijão" e "escrever". Aponte uma semelhança e uma diferença entre essas duas ações, justificando sua resposta com fragmentos do texto.' },
      { letter: 'b', prompt: 'Explique como foram formados morfologicamente os adjetivos "fluviante" e "flutual" e indique quais são os seus significados no contexto do poema.' },
    ],
    modelAnswer: [
      'Item a: semelhança — as duas ações são seleção: joga-se grão e palavra na água ("joga-se os grãos na água do alguidar / e as palavras na da folha de papel") e descarta-se "o que boiar", "o leve e oco, palha e eco". Diferença — a pedra: no feijão ela é risco a evitar ("um grão imastigável, de quebrar dente"); na escrita é virtude, porque "dá à frase seu grão mais vivo", trava a leitura fácil e "açula a atenção". A palavra dura obriga o leitor a parar.',
      'Item b: são neologismos por troca de sufixo entre duas palavras existentes: de "fluvial" e "flutuante" o poeta faz "fluviante" (radical de fluvial + -ante de flutuante) e "flutual" (radical de flutuar + -al de fluvial). "Fluviante" sugere a leitura que corre como rio, sem obstáculo; "flutual", a leitura que boia, leve, levada pela corrente. Os dois qualificam justamente a leitura desatenta que a "pedra" vem interromper.',
    ],
    suggestedMinutes: 15,
    note: nota('05', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2026_p06', topicId: 'por_texto',
    topic: 'Fotografia como "memória da sociedade" (Sebastião Salgado) — sentido de "artistismo"',
    prompt: 'Uma das fotografias mais icônicas do fotógrafo brasileiro Sebastião Salgado (1944-2025), "Serra Pelada", foi incluída pelo jornal The New York Times em uma seleção de 25 imagens que definem a modernidade desde 1955. O jornal destacou a escala impressionante e a força visual da composição, registrada em 1986. Serra Pelada, no coração da floresta amazônica, no leste do Pará, ficou conhecida como o maior garimpo a céu aberto do mundo. (g1, adaptado.) [A prova reproduz a foto: uma multidão de garimpeiros, em preto e branco, subindo e descendo as encostas da cava, carregando sacos de terra.]\n\nEm sua última entrevista, Salgado afirmou: "Cada vez que você aperta no botãozinho da câmera e faz uma imagem, você faz um corte representativo do planeta naquele momento, e você só o faz naquele momento. Precisa ter a realidade em frente para essa imagem existir, para ela ser vista como fotografia, senão ela vai ser vista como um objeto criado como um artistismo, mas não como fotografia. Fotografia é a memória da sociedade." "A inteligência artificial não vai mudar nada na fotografia, porque só pode criar a partir do que já existe. Pode imaginar, transformar, mas a fotografia é outra coisa, não são as imagens que você faz com o celular, isso é uma linguagem de comunicação por imagem, mas que não tem nada a ver com a memória. Eu fico com pena dos bebezinhos de hoje que os pais fotografam com isso [smartphones], mandam as imagens para uns e outros, mas a memória não permanece. O dia em que ele perder o telefone, que ele mudar o sistema, uma parte das imagens vai desaparecer, isso não interessa mais." (CartaCapital, adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'A partir da observação da fotografia e da leitura do fragmento, explique por que Sebastião Salgado considera a fotografia como "memória da sociedade".' },
      { letter: 'b', prompt: 'Que significado pode ser atribuído à palavra "artistismo", usada por Sebastião Salgado em sua entrevista?' },
    ],
    modelAnswer: [
      'Item a: para Salgado, a fotografia exige a realidade diante da câmera e registra um "corte representativo do planeta naquele momento", que não se repete. Por isso funciona como documento: guarda para a coletividade como as pessoas viviam e trabalhavam — Serra Pelada fixa a escala do garimpo e a condição de milhares de trabalhadores na Amazônia dos anos 1980. É memória social, e não só objeto estético; e precisa durar, ao contrário das imagens de celular que somem com o aparelho.',
      'Item b: "artistismo" designa a imagem produzida como artifício, por esforço estético ou técnica, sem vínculo com uma realidade registrada — um exagero de "arte" que a torna artificial. O sufixo -ismo dá à palavra um tom pejorativo: é o que a imagem vira quando deixa de ser fotografia (testemunho) e passa a ser apenas construção, como as que a inteligência artificial gera.',
    ],
    suggestedMinutes: 12,
    note: nota('06', 1, 'A foto de Serra Pelada não foi reproduzida, por ter dono; o colchete descreve o que ela mostra.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2026_p07', topicId: 'por_lit_romantismo_realismo',
    topic: 'Memórias de Martha (Júlia Lopes de Almeida) — o cortiço como passagem e a educação',
    prompt: '"O cortiço é o centro de convergência, o lugar por excelência, em função do qual tudo se exprime. Ele é um ambiente, um meio – físico, social, simbólico – vinculado a um certo modo de viver e condicionando certa mecânica das relações. Mas além e acima dele, há outro meio mais amplo, a \'natureza brasileira\', que desempenha papel essencial, o de uma natureza poderosa e transformadora." (Antonio Candido, "De cortiço a cortiço". Adaptado.)\n\nMemórias de Martha é ambientado em um cortiço. Considerando as reflexões de Antonio Candido sobre esse espaço tipicamente urbano e o romance de Júlia Lopes de Almeida, responda:',
    subItems: [
      { letter: 'a', prompt: 'O cortiço, em Memórias de Martha, configura-se como "o centro de convergência, o lugar por excelência, em função do qual tudo se exprime"? Explique a sua resposta.' },
      { letter: 'b', prompt: 'Qual é a força "poderosa e transformadora" que provoca a mudança das condições sociais da protagonista em Memórias de Martha? Justifique a sua resposta.' },
    ],
    modelAnswer: [
      'Item a: não. Martha passa a infância no cortiço com a mãe, mas as duas saem dali para uma casa mais independente e limpa quando ela consegue o primeiro emprego, de professora. O cortiço é um lugar de passagem, uma etapa da trajetória, e não o meio que determina tudo, como em O cortiço de Aluísio Azevedo, que é o romance que Candido analisa.',
      'Item b: a educação. É estudando que Martha se torna professora, ganha o próprio sustento, sai do cortiço e muda de condição social. Em vez do determinismo do meio e da natureza (a leitura naturalista), o romance, do fim do século XIX, aposta na transformação individual pelo estudo — inclusive para a mulher pobre.',
    ],
    suggestedMinutes: 12,
    note: nota('07', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2026_p08', topicId: 'por_lit_romantismo_realismo',
    topic: 'Opúsculo humanitário (Nísia Floresta) — educação feminina e exclusão no século XIX',
    prompt: '[A prova traz duas imagens.] A primeira, do pintor britânico Thomas Brooks (1818-1892), "O aluno novo" (1854), representa a chegada de um novo aluno a uma escola rural do século XIX: uma mãe traz o menino até o professor, com uma menina pequena agarrada à saia dela; na sala, a maioria dos alunos é de meninos. A segunda é uma fotografia anônima de uma sala de aula brasileira em 1895, "Meninas em aula de costura", na Escola Caetano de Campos, em São Paulo: só meninas, sem nenhuma aluna negra ou indígena visível, sentadas em fileiras, costurando, com uma professora ao fundo.\n\nObservando as duas imagens e considerando o direito à educação defendido por Nísia Floresta em Opúsculo humanitário, responda:',
    subItems: [
      { letter: 'a', prompt: 'As imagens apresentam condições que reforçam ou refutam os argumentos de Nísia Floresta a respeito da educação feminina no século XIX? Justifique a sua resposta.' },
      { letter: 'b', prompt: 'Cite dois traços da exclusão social e étnica aos direitos educacionais no Brasil do século XIX apontados em Opúsculo humanitário e representados nas imagens.' },
    ],
    modelAnswer: [
      'Item a: reforçam. Nísia Floresta denuncia que a mulher era educada só para o lar e o casamento, e defende para ela instrução de verdade. A pintura mostra a escola como lugar dos meninos (a menina fica na saia da mãe, a classe é masculina); a foto mostra uma sala só de meninas, mas aprendendo costura, isto é, um ensino feminino voltado às prendas domésticas. As duas imagens documentam a desigualdade que o Opúsculo combate.',
      'Item b: dois entre — o privilégio de gênero (escolarização plena para o homem, formação doméstica para a mulher); a exclusão étnica (nenhum aluno negro ou indígena nas imagens, quando a autora defende educação também para esses grupos, os indígenas por exemplo); e a exclusão social (a escola como privilégio de quem tinha posição econômica, não direito de todos).',
    ],
    suggestedMinutes: 12,
    note: nota('08', 1, 'As duas imagens não foram reproduzidas; o colchete descreve o que mostram.'),
  },
  {
    ...dia1, id: 'disc_fuvest_2026_p09', topicId: 'por_texto',
    topic: 'Crônica — "todo mundo" como figura retórica e expressões idiomáticas',
    prompt: '"É melhor falar sobre o tempo para não arrumar briga com ninguém", de Claudio Manoel (Folha de S.Paulo, adaptado).\n\n"Falar sobre o tempo já virou até clichê do que os gringos chamam de \'small talk\', que pode ser traduzido como conversinha, conversa fiada ou papo furado, mas serve para quebrar os incômodos do silêncio, preâmbulo ou ponte para qualquer outro assunto e, atualmente, como um possível refúgio.\nAfinal, qualquer tema, mote ou troço podem ser problematizados. Para não se meter em confusão, melhor é deixar quieto, falar sobre coisa alguma, tocar a bola para o lado, tentar ficar bem com todo mundo, mesmo que \'todo mundo\' seja, cada vez mais, figura de retórica. A época é dos nichos, das bolhas, cada um nos seus quadrados e tacando pedra nos vizinhos.\nPor isso, é melhor ficar falando sobre o tempo para não arrumar briga com ninguém.\nA não ser, claro, que logo apareça alguém te chamando de \'fasciste\' por falar do clima sem nem sequer mencionar o \'racismo climático\' ou demonstrar alguma preocupação ou consciência de como os problemas ambientais não atingem todos da mesma forma, e que raça e classe social afetam, significativamente, quem sofre mais com as consequências das crises climáticas.\nVixe! E agora? A gente corre para onde? Como se proteger? O jeito é ficar cumprindo tabela, se dedicando à tradicional prática do enchimento de linguiça.\nAff! Cansa, né? Mas não adianta perder a calma. Tem que ter paciência. Reagir ou, justificadamente, xingar ou mandar tomar naquele lugar, é pior."',
    subItems: [
      { letter: 'a', prompt: 'Explique por que, no texto, o autor diz que "todo mundo" é cada vez mais uma "figura de retórica".' },
      { letter: 'b', prompt: 'Explique o significado das expressões metafóricas utilizadas no fragmento "O jeito é ficar cumprindo tabela, se dedicando à tradicional prática do enchimento de linguiça".' },
    ],
    modelAnswer: [
      'Item a: porque "todo mundo" pressupõe um conjunto amplo de pessoas com quem se poderia ficar bem ao mesmo tempo — e isso já não existe. A época é "dos nichos, das bolhas", com cada grupo no seu quadrado atacando os outros; agradar a todos é impossível. A expressão sobrevive só como recurso de linguagem, uma generalização sem correspondência real, que na prática se refere ao próprio grupo de quem fala.',
      'Item b: "cumprir tabela" vem do futebol: é disputar os jogos que restam só para completar o calendário, sem nada em jogo; no texto, é participar da conversa por obrigação, sem envolvimento. "Encher linguiça" é falar muito sem dizer nada relevante, preenchendo o espaço com o que não importa (a origem é o embutido feito com sobras). Juntas, descrevem a conversa esvaziada a que se recorre para não arrumar briga.',
    ],
    suggestedMinutes: 12,
    note: nota('09', 1),
  },
  {
    ...dia1, id: 'disc_fuvest_2026_p10', topicId: 'por_texto',
    topic: 'Charge "Crise climática" — relação verbo-visual e figuras de linguagem',
    prompt: '[A prova reproduz uma charge de Jean Galvão, publicada na Folha de S.Paulo, com o título "Crise climática".] À esquerda, um trecho de floresta tropical com árvores de vários tons de verde e pássaros voando; à direita, um boi branco gigantesco, maior que as árvores, de olhos fechados e expressão satisfeita, abocanha uma árvore inteira. Atrás dele, o chão virou pasto, coberto de tocos de árvores cortadas. Entre as árvores, quase escondida, aparece uma onça muito pequena.',
    subItems: [
      { letter: 'a', prompt: 'Explique de que maneira a composição imagética se relaciona com o enunciado verbal "crise climática".' },
      { letter: 'b', prompt: 'Identifique dois recursos conotativos (em especial, figuras de linguagem) empregados na construção do bovino e discuta seu funcionamento para a geração do efeito de crítica na charge.' },
    ],
    modelAnswer: [
      'Item a: a imagem mostra a causa que o título deixa implícita: a pecuária avança sobre a floresta, que é derrubada para virar pasto (os tocos). O desmatamento libera carbono e o gado emite metano — gases de efeito estufa que agravam o aquecimento global, ou seja, a crise climática. A onça diminuta acrescenta a perda de biodiversidade como outra consequência.',
      'Item b: dois entre — metonímia: um boi representa a atividade pecuária inteira; metáfora: o boi "come" árvores inteiras, o que não acontece literalmente, para dizer que a pecuária devora a floresta; hipérbole: o boi é maior que as árvores, exagero que traduz a escala e o peso do setor no desmatamento. A crítica nasce do contraste entre a cara satisfeita do animal e a devastação que deixa atrás de si.',
    ],
    suggestedMinutes: 12,
    note: nota('10', 1, 'A charge não foi reproduzida, por ter dono; o enunciado descreve o desenho.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2026_g01', topicId: 'geo_climatologia_socioambiental', subject: 'Geografia',
    topic: 'Tuvalu — elevação do nível do mar e países insulares de baixa altitude',
    prompt: 'Na nação insular de Tuvalu, na Polinésia, mais de 3 mil pessoas – quase um terço da população local – estão se candidatando para deixar a ilha. Sua terra natal, uma cadeia de nove atóis no Oceano Pacífico situados a apenas 4,5 metros acima do nível médio do mar, está sendo gradualmente submersa pela água. As imagens indicam a situação das áreas da capital do país em 2024 e projeções para 2050 e 2100. [Três imagens de satélite de Funafuti, a capital: em 2024 a faixa de terra é contínua; em 2050 e, mais ainda, em 2100, partes crescentes dela aparecem cobertas pelo mar.]\n\nEm 2021, o então ministro das Relações Exteriores de Tuvalu, Simon Kofe, colocou-se de pé, com água até os joelhos e gravou seu discurso para a 26ª Conferência das Partes da Convenção-Quadro das Nações Unidas sobre Mudanças Climáticas (COP-UNFCCC), realizada em Glasgow, Escócia, de 31 de outubro a 12 de novembro de 2021. (Tuvalu Foreign Ministry/Reuters. Adaptado.)\n\nCom base nas informações apresentadas e em seus conhecimentos sobre a dinâmica climática global, responda:',
    subItems: [
      { letter: 'a', prompt: 'Que fenômeno é possível identificar nas imagens?' },
      { letter: 'b', prompt: 'Explique dois impactos negativos que esse fenômeno pode representar para os países com baixas altitudes.' },
      { letter: 'c', prompt: 'Indique uma ação ambiental, a ser adotada pela população, e uma ação política, a ser adotada pelos governantes, para mitigar o impacto desse fenômeno.' },
    ],
    modelAnswer: [
      'Item a: a elevação do nível médio do mar, associada ao aquecimento global (dilatação térmica da água do oceano e derretimento de geleiras e mantos de gelo): as áreas emersas diminuem e as submersas aumentam.',
      'Item b: dois entre — perda de moradias e de território, gerando deslocados (refugiados) climáticos, como os tuvaluanos que pedem para sair; salinização do lençol de água doce pela intrusão da água do mar, comprometendo o abastecimento; perda de solo agricultável e da segurança alimentar; erosão costeira e inundações mais frequentes em ressacas e tempestades; queda do turismo e da economia local.',
      'Item c: ação ambiental da população — reduzir o próprio consumo de água, energia e alimentos e preservar a vegetação e os recifes do litoral, que protegem a costa. Ação política dos governantes — adotar medidas de adaptação (barreiras costeiras, aterros, realocação planejada, garantia de água potável e saneamento) e negociar nas COPs metas de corte de emissões e o financiamento de perdas e danos pelos países mais emissores.',
    ],
    suggestedMinutes: 15,
    note: nota('G01', 2, 'As imagens de satélite e a foto do ministro não foram reproduzidas; o colchete descreve o que mostram.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2026_g02', topicId: 'geo_populacao_urbana_brasil', subject: 'Geografia',
    topic: 'Saneamento — estações de tratamento de esgoto no estado de São Paulo',
    prompt: 'O Plano Nacional de Saneamento Básico (PLANSAB) consiste no instrumento de planejamento integrado do saneamento básico, considerando quatro componentes: (I) abastecimento de água potável, (II) esgotamento sanitário, (III) limpeza urbana e manejo de resíduos sólidos, e (IV) drenagem e manejo das águas pluviais urbanas. O PLANSAB foi elaborado em 2013 com horizonte de 20 anos e deve ser avaliado e revisado a cada quatro anos. (gov.br, adaptado.)\n\n[Mapa "Estações de Tratamento de Esgoto (ETE) e dimensão da população atendida (2020)", estado de São Paulo. Cada estação é um ponto colorido pela população atendida: até 20.000 habitantes, 20.001 a 50.000, 50.001 a 100.000, 100.001 a 900.000 e mais de 900.000. O mapa mostra centenas de pequenos pontos (até 20 mil habitantes) espalhados por todo o interior; os pontos de faixas intermediárias se concentram nas cidades médias e no eixo leste; só três estações atendem mais de 900 mil habitantes, todas junto à capital.]\n\nConsiderando o texto e o mapa referente ao estado de São Paulo, responda:',
    subItems: [
      { letter: 'a', prompt: 'Qual a principal função de uma estação de tratamento de efluentes?' },
      { letter: 'b', prompt: 'Indique e explique dois problemas decorrentes da destinação de resíduos líquidos sem tratamento diretamente em corpos d\'água.' },
      { letter: 'c', prompt: 'Indique e explique, de acordo com o mapa apresentado, a situação da distribuição das estações de tratamento de esgoto relacionado à população atendida.' },
    ],
    modelAnswer: [
      'Item a: tratar o esgoto antes de devolvê-lo ao ambiente: separar os sólidos e reduzir a carga orgânica, os nutrientes e os microrganismos, para que a água retorne ao rio sem poluí-lo.',
      'Item b: dois entre — poluição orgânica: a decomposição do esgoto por bactérias consome o oxigênio dissolvido e mata peixes e outros organismos (com eutrofização pelo excesso de nitrogênio e fósforo); contaminação: o rio passa a transmitir doenças de veiculação hídrica (diarreias, hepatite A, leptospirose); encarecimento ou inviabilização do uso da água para abastecimento, irrigação e lazer.',
      'Item c: a distribuição é desigual. Há poucas estações de grande porte — só três acima de 900 mil habitantes, concentradas na capital, onde está a maior população — e um grande número de estações pequenas, a maioria atendendo até 20 mil habitantes, pulverizadas pelos municípios do interior. O número de estações acompanha o número de municípios, não o tamanho da população.',
    ],
    suggestedMinutes: 15,
    note: nota('G02', 2, 'O mapa é de artigo científico e não foi reproduzido; o colchete descreve o que mostra.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2026_g04', topicId: 'geo_globalizacao_economica', subject: 'Geografia',
    topic: 'Centros de processamento de dados — demanda de energia e impactos ambientais',
    prompt: 'A tecnologia digital não para de crescer. Segundo a Agência Internacional de Energia, há necessidade de maior produção de fontes de energia, preferencialmente renováveis. Observe e analise os gráficos. [Gráficos "Consumo de eletricidade em alta" (Revista Pesquisa Fapesp, adaptado). O primeiro mostra o consumo dos centros de processamento de dados subindo de cerca de 280 TWh em 2019 para cerca de 460 TWh em 2022, com três projeções até 2026: baixa (cerca de 620 TWh), média (cerca de 820 TWh) e alta (cerca de 1.050 TWh). O segundo compara 2022 e 2026 por tipo de centro: os tradicionais respondem pela maior parte; os dedicados a criptomoedas e os dedicados à inteligência artificial crescem, e os de IA são os que mais se multiplicam.]\n\nNote e adote: terawatt-hora (TWh) é uma unidade de energia que representa um trilhão de watts-hora.\n\nSobre o contexto apresentado nos gráficos, responda:',
    subItems: [
      { letter: 'a', prompt: 'Qual é o motivo principal da projeção crescente do uso de energia?' },
      { letter: 'b', prompt: 'Cite dois impactos ambientais envolvidos no crescimento observado e no uso dos centros de processamento de dados.' },
      { letter: 'c', prompt: 'Explique duas medidas sustentáveis para reduzir a demanda por energia nos centros de processamento de dados.' },
    ],
    modelAnswer: [
      'Item a: a expansão da demanda por tecnologia digital — armazenamento em nuvem, serviços on-line, criptomoedas e, sobretudo, inteligência artificial, cujo treinamento e uso exigem enorme capacidade de processamento.',
      'Item b: dois entre — aumento das emissões de gases de efeito estufa onde a eletricidade vem de fontes fósseis; consumo de grandes volumes de água para resfriar os servidores; extração de minérios para os componentes eletrônicos (com desmatamento e contaminação na mineração); geração de lixo eletrônico; pressão para ampliar a geração de energia, inclusive renovável, com impactos de hidrelétricas e parques eólicos e solares sobre o território.',
      'Item c: duas entre — resfriamento eficiente (instalar os centros em locais frios, organizar o fluxo de ar quente e frio, usar a água ou o ar externo em vez de refrigeração mecânica), já que boa parte da eletricidade vai para resfriar os servidores; hardware e software mais eficientes, que façam as mesmas operações gastando menos energia; uso racional da capacidade (desligar ou consolidar servidores ociosos, evitar processamento redundante). As respostas esperadas da banca também citam fontes renováveis e equipamentos duráveis e recicláveis, mas essas medidas reduzem emissões e lixo, não a demanda: se usar uma delas, explique o efeito sobre o consumo ou prefira as de eficiência.',
    ],
    suggestedMinutes: 15,
    note: nota('G04', 2, 'Os gráficos não foram reproduzidos; o colchete traz os valores lidos neles, aproximados.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2026_h01', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'Expansão marítima — racionalidade, ciência e o maravilhoso no Portugal quinhentista',
    prompt: '"Durante muito tempo, o descobrimento da América foi visto apenas como o grande feito do homem europeu que se tornava irreversivelmente moderno e crescentemente racionalista. Aprisionando e controlando pela primeira vez o espaço do globo, esse homem passava a ser senhor dos mares e subjugador das culturas estranhas, impondo por toda a parte seu credo, seus hábitos, sua visão de mundo. A descoberta da América apressaria inclusive a consolidação da moderna ciência, assentada no que hoje chamamos de paradigma galileico; garantiria a vitória do cálculo matemático e de uma percepção ordenada do universo, onde fenômenos até então incompreensíveis ou explicados em chave maravilhosa passavam a ter explicação racional.\nSe considerarmos o caso português, veremos que, enquanto as caravelas cruzavam os mares obedecendo a cálculos precisos, multidões se deliciavam, na Corte, com os espetáculos de Gil Vicente, onde se abria espaço às práticas cotidianas do povo comum, eivadas de magismo e de maravilhoso." (Laura de Mello e Souza, Inferno atlântico: demonologia e colonização, 1993.)',
    subItems: [
      { letter: 'a', prompt: 'Dê um exemplo que justifique a afirmação de que a "descoberta da América (...) garantiria a vitória do cálculo matemático e de uma percepção ordenada do universo".' },
      { letter: 'b', prompt: 'Cite duas realizações desse "homem [que] passava a ser senhor dos mares e subjugador das culturas estranhas, impondo por toda a parte seu credo, seus hábitos, sua visão de mundo".' },
      { letter: 'c', prompt: 'Analise a afirmação presente na primeira frase do excerto a partir do que é dito no segundo parágrafo do excerto.' },
    ],
    modelAnswer: [
      'Item a: um entre — a navegação astronômica com astrolábio, quadrante e tábuas de declinação solar, que permitia calcular a latitude em alto-mar; a cartografia baseada em medição (portulanos, projeções, o globo); a viagem de circum-navegação de Fernão de Magalhães, que comprovou na prática a esfericidade da Terra; o próprio desmentido, pela experiência, de crenças antigas (zona tórrida inabitável, mar tenebroso).',
      'Item b: duas entre — a conquista militar dos impérios asteca e inca; a montagem do sistema colonial (feitorias, capitanias, plantations, exploração de metais); a catequese e a evangelização forçada dos povos indígenas pelas ordens religiosas; o tráfico atlântico de africanos escravizados; a imposição da língua, das leis e dos costumes europeus.',
      'Item c: o segundo parágrafo relativiza a primeira frase. A visão de um europeu "irreversivelmente moderno" e racional é parcial: no mesmo Portugal das caravelas guiadas por cálculos, a cultura popular — e a da própria Corte, que aplaudia Gil Vicente — seguia impregnada de magia e de maravilhoso. Racionalidade e pensamento mágico conviveram; a modernidade não substituiu de uma vez a mentalidade anterior. A autora mostra, assim, que o "descobrimento" como triunfo da razão é uma construção posterior, que esconde essa convivência.',
    ],
    suggestedMinutes: 20,
    note: nota('H01', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2026_h03', topicId: 'his_guerra_fria_contemporaneo', subject: 'História',
    topic: 'China — Tiananmen (1989), os Anciãos do PCCh e o socialismo de mercado',
    prompt: '"As agitações de 1989 na China superaram em escala e intensidade quaisquer outras ocorridas na Europa Oriental, para não falar na Rússia, naquele ano ou nos seguintes. A energia rebelde e o idealismo dos estudantes chineses, bem como a solidariedade ativa da população urbana, não tiveram paralelo em outros lugares: um testemunho, a seu modo, da vitalidade política de uma sociedade ainda próxima das suas origens revolucionárias. Na China, porém, energias de dois tipos se chocaram. Quando veio a crise, a liderança pós-revolucionária responsável pela administração diária do Estado e do Partido hesitou e ficou dividida. Mas os Anciãos, veteranos de décadas de luta armada para a conquista do poder, não iriam perdê-lo por indecisão. Eles ainda eram os combatentes de sempre, não hesitando em neutralizar uma ameaça ao poder do Partido, tal como a viam, tão logo se mobilizou a força necessária para tanto. Em junho, o Exército de Libertação Popular recebeu ordens de evacuar a praça, e o movimento foi esmagado numa noite de violência." (Perry Anderson, Duas revoluções: Rússia e China, 2018.)\n\nA partir do excerto e considerando a história da China, responda:',
    subItems: [
      { letter: 'a', prompt: 'O que foram as "agitações de 1989" citadas no excerto?' },
      { letter: 'b', prompt: 'Quem são os Anciãos mencionados no excerto?' },
      { letter: 'c', prompt: 'Após 1989, como se desenvolveu o modelo do socialismo com características chinesas?' },
    ],
    modelAnswer: [
      'Item a: as manifestações da Praça da Paz Celestial (Tiananmen), em Pequim, de abril a junho de 1989: estudantes, apoiados por trabalhadores urbanos, ocuparam a praça pedindo liberdades políticas, fim da corrupção e reformas democráticas, no contexto da abertura econômica e da inflação. Foram reprimidas pelo exército na noite de 3 para 4 de junho, com número de mortos até hoje não esclarecido.',
      'Item b: a velha guarda do Partido Comunista Chinês, veteranos da Longa Marcha e da guerra revolucionária que levou o partido ao poder em 1949, com Deng Xiaoping à frente. Muitos já não tinham cargo formal, mas mantinham a autoridade real e decidiram pela repressão, contra a ala que hesitava, representada pelo secretário-geral Zhao Ziyang, que foi afastado.',
      'Item c: aprofundou-se a abertura econômica sem abertura política: o PCCh manteve o monopólio do poder e o controle da sociedade, mas ampliou o mercado — zonas econômicas especiais, privatização parcial, atração de capital estrangeiro, indústria exportadora e, em 2001, entrada na OMC —, com Estado forte em setores estratégicos. O resultado foi crescimento acelerado e a ascensão da China a segunda economia do mundo, com aumento da desigualdade regional e social.',
    ],
    suggestedMinutes: 20,
    note: nota('H03', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2026_m01', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Probabilidade sem reposição — as letras de ARARA',
    prompt: 'A palavra ARARA, para além da beleza da ave e de ser um palíndromo, é comumente utilizada em exercícios de análise combinatória e probabilidade, pois é formada por cinco letras, com apenas duas letras distintas. Supondo que as letras dessa palavra estão numa urna em que a retirada de cada uma das letras é equiprovável, responda:',
    subItems: [
      { letter: 'a', prompt: 'Qual a probabilidade de sortear duas letras, sem reposição, formando a palavra AR, isto é, sortear a primeira letra A e, sem a reposição, sortear a segunda letra R?' },
      { letter: 'b', prompt: 'Qual a probabilidade de sortear 5 letras, sem reposição, e formar novamente a palavra ARARA?' },
      { letter: 'c', prompt: 'Supondo agora que as letras colocadas na urna são coloridas (cada uma das cinco letras de ARARA com uma cor diferente), qual a probabilidade de sortear novamente, sem reposição, 5 letras que formem a palavra ARARA com a mesma coloração inicial?' },
    ],
    modelAnswer: [
      'Item a: há 3 A e 2 R. P(A na 1ª) = 3/5; restam 4 letras, 2 delas R: P(R na 2ª) = 2/4. P = 3/5 · 2/4 = 6/20 = 3/10 = 30%.',
      'Item b: em ordem A, R, A, R, A: 3/5 · 2/4 · 2/3 · 1/2 · 1/1 = 12/120 = 1/10 = 10%. Conferência por contagem: há 5!/(3!·2!) = 10 anagramas igualmente prováveis e só um é ARARA.',
      'Item c: com cores, as cinco letras ficam distintas e só uma ordem serve: 1/5 · 1/4 · 1/3 · 1/2 · 1/1 = 1/120 ≈ 0,83%. Equivale a uma entre as 5! = 120 permutações.',
    ],
    suggestedMinutes: 12,
    note: nota('M01', 2, 'Na prova, as cores das letras aparecem impressas; o enunciado do item (c) foi reescrito para dizer isso em palavras.'),
  },
  {
    ...dia2, id: 'disc_fuvest_2026_m02', topicId: 'mat_equacoes', subject: 'Matemática',
    topic: 'Sistema linear — frascos de álcool de 1 L e 2 L',
    prompt: 'Uma rede de supermercados vende dois tipos de frascos de um determinado álcool, um com capacidade de 1 litro e outro de 2 litros. Em um certo dia do mês, um dos supermercados da rede vendeu um total de 50 frascos e, nesse dia, o valor arrecadado com as vendas desses frascos foi de R$ 320,00.',
    subItems: [
      { letter: 'a', prompt: 'Se o preço do frasco de álcool de 1 litro é de R$ 6,00 e de 2 litros é de R$ 10,00, quantos frascos de cada tipo foram vendidos nesse dia?' },
      { letter: 'b', prompt: 'Agora suponha que nesse dia o supermercado vendeu 25 frascos de 1 litro pelo valor total de R$ 125,00. Qual era o valor do frasco de 2 litros?' },
      { letter: 'c', prompt: 'Agora imagine que a validade do frasco de 2 litros está próxima do vencimento e que o supermercado anunciou uma promoção em que o valor do frasco de 2 litros será o mesmo do frasco de 1 litro, ou seja, R$ 6,00. É possível que, ao final da promoção, o gerente venda a mesma quantidade de frascos (50 frascos) arrecadando o mesmo valor (R$ 320,00)? Se for possível, quantos frascos de cada tipo foram vendidos?' },
    ],
    modelAnswer: [
      'Item a: sejam x frascos de 1 L e y de 2 L. x + y = 50 e 6x + 10y = 320. Com x = 50 − y: 300 − 6y + 10y = 320, logo 4y = 20, y = 5 e x = 45. Foram 45 frascos de 1 L e 5 de 2 L (conferência: 45·6 + 5·10 = 270 + 50 = 320).',
      'Item b: se 25 foram de 1 L, os outros 25 foram de 2 L, e eles renderam 320 − 125 = 195 reais. Preço do frasco de 2 L: 195/25 = R$ 7,80.',
      'Item c: não é possível. Com os dois a R$ 6,00, 50 frascos rendem sempre 6·50 = R$ 300,00, seja qual for a divisão entre os tipos. O sistema x + y = 50 e 6x + 6y = 320 exigiria x + y = 50 e x + y = 53,33…, ao mesmo tempo: é impossível.',
    ],
    suggestedMinutes: 12,
    note: nota('M02', 2),
  },
  {
    ...dia2, id: 'disc_fuvest_2026_m03', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Trigonometria no triângulo retângulo — sonar esférico de submarino',
    prompt: 'Na parte frontal do casco de um submarino está localizado um sonar esférico de raio 3 m para detectar objetos ao seu redor. O sonar emite ondas que se propagam em todas as direções, formando esferas de raio igual à distância entre o centro do sonar até a superfície do objeto detectado. O centro do sonar está a uma profundidade de 120 m em relação à superfície da água.',
    subItems: [
      { letter: 'a', prompt: 'Qual a distância mínima do centro do sonar até a superfície do objeto para que ele seja detectado?' },
      { letter: 'b', prompt: 'Se o sonar detecta um objeto a uma distância de 10 m do seu centro, em um ponto localizado a 45º acima da linha horizontal que passa pelo centro do sonar, qual é a profundidade do objeto em relação à superfície da água?' },
      { letter: 'c', prompt: 'Se o sonar detecta um objeto a uma profundidade de 170 m abaixo da superfície da água e a 30° abaixo da linha horizontal, que passa pelo centro do sonar, qual é a distância do objeto até o centro do sonar?' },
    ],
    modelAnswer: [
      'Item a: 3 m, o raio do sonar. A onda parte da superfície da esfera, então nada mais perto do centro que isso pode ser detectado.',
      'Item b: a distância de 10 m é a hipotenusa; a subida vertical é o cateto oposto a 45°: 10·sen 45° = 10·√2/2 = 5√2 ≈ 7,07 m. O objeto está acima do centro, então a profundidade é 120 − 5√2 ≈ 112,93 m.',
      'Item c: o objeto está 170 − 120 = 50 m abaixo da horizontal do centro. Esse desnível é o cateto oposto a 30°: sen 30° = 50/d, logo d = 50/(1/2) = 100 m.',
    ],
    suggestedMinutes: 12,
    note: nota('M03', 2),
  },
];

// As 22 questões do caderno de Direito, na ordem da prova. Quatro moram em
// discursiveQuestions.ts desde antes deste arquivo (ver o cabeçalho).
export const FUVEST_2026_DIREITO_IDS = [
  'disc_fuvest_2026_p01', 'disc_fuvest_2026_p02', 'disc_fuvest_2026_p03', 'disc_fuvest_2026_p04', 'disc_fuvest_2026_p05',
  'disc_fuvest_2026_p06', 'disc_fuvest_2026_p07', 'disc_fuvest_2026_p08', 'disc_fuvest_2026_p09', 'disc_fuvest_2026_p10',
  'disc_fuvest_2026_g01', 'disc_fuvest_2026_g02', 'disc_fuvest_geo_2026_manguezal', 'disc_fuvest_2026_g04',
  'disc_fuvest_2026_h01', 'disc_fuvest_his_2026_machado_voto', 'disc_fuvest_2026_h03', 'disc_fuvest_his_2026_universidades_medievais',
  'disc_fuvest_2026_m01', 'disc_fuvest_2026_m02', 'disc_fuvest_2026_m03', 'disc_fuvest_mat_2026_percentual',
] as const;

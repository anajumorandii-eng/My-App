// Unicamp 2024, 2ª fase: o 1º dia (comum) e o 2º dia de Ciências Biológicas /
// Saúde, com 20 questões. Respostas escritas para o CRIVO e conferidas com a
// prova comentada da Comvest, item por item, sem copiar o texto. Tiras,
// postagens e a canção de Cartola entram descritas, com link para o caderno.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const PROVAS = 'https://www.comvest.unicamp.br/vest2024/F2/provas';
const fig = (nome: string, alt: string) => ({ url: mediaUrl(`/question-media/discursivas/unicamp-2024/${nome}.webp`), alt });
const dia1 = { board: 'Unicamp / Comvest', year: 2024, sourceUrl: `${PROVAS}/2024F2redporingcn.pdf` } as const;
const bio = { board: 'Unicamp / Comvest', year: 2024, sourceUrl: `${PROVAS}/2024F2CB.pdf` } as const;

export const unicamp2024Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q01', topicId: 'por_norma_culta', subject: 'Português',
    topic: 'Linguagem neutra e o cartaz em catalão',
    prompt: 'Texto 1. Postagem do perfil oficial do cantor Djavan no Instagram: cartaz de um show em Barcelona, Espanha, com os dizeres “Últimes entrades! Teatre Tivoli, dilluns 3 de juliol”. (A imagem está no caderno oficial, no link da fonte.)\n\nTexto 2. Quando anunciou que ainda estavam disponíveis “últimes entrades” para um show, Djavan sofreu duras críticas. Muitos o ridicularizaram nas redes sociais. Alguns, então, esclareceram que o show seria em Barcelona – e que o post fora escrito na língua local, o catalão. Era tarde demais. Djavan já havia sido arrastado para uma das grandes batalhas culturais do Brasil atual: a batalha em torno do que vem sendo descrito como “linguagem neutra”. (Adaptado de bbc.com.)\n\nTexto 3. O debate pela inclusão de grupos pertencentes a gêneros em alguma medida marginalizados atingiu de cheio a linguagem. Isso repercutiu em propostas/usos, que contemplam: uso de feminino marcado no caso de substantivos comuns de dois gêneros (a presidenta); emprego de formas femininas e masculinas em vez do uso genérico do masculino (alunas e alunos, todas e todos); inclusão de marcas no final de substantivos e adjetivos, como x e @, bem como a ampliação de marcas já existentes, como e (amigx, amig@, amigue); alterações na base ou raiz de pronomes e artigos (ile, nile, dile, aquile, le). Embora nem todos esses exemplos se caracterizem como estratégias de neutralização, dialogam com essa noção, muitas vezes trivializada. (Adaptado de L. C. Schwindt, Revista da Abralin, 2020.)',
    subItems: [
      { letter: 'a', prompt: 'Explique em que consiste a linguagem neutra, mencionada no texto 2. Dentre os exemplos citados no texto 3, indique uma estratégia de neutralização e justifique a sua indicação.' },
      { letter: 'b', prompt: 'Que marca linguística no texto 1 levou ao equívoco noticiado no texto 2? Por que a realização dessa marca em palavras como as que ocorrem no anúncio não pode ser caracterizada como uma forma de neutralização de gênero em português?' },
    ],
    modelAnswer: [
      'Item a: é o uso de recursos da língua que evitam marcar o masculino ou o feminino, para incluir pessoas que não se reconhecem em nenhum dos dois ou que são marginalizadas por seu gênero. Um exemplo é “amigue”: a terminação -e substitui o -o e o -a, e a palavra deixa de indicar o gênero. Já “alunas e alunos” não neutraliza, porque marca os dois gêneros.',
      'Item b: a terminação -e em “últimes entrades” (e em “teatre”), lida como se fosse português. Não há neutralização porque “entrada” e “teatro” têm gênero gramatical fixo: não nomeiam pessoas nem alternam entre masculino e feminino, então não há oposição a neutralizar. O adjetivo “últimes” só concorda com o substantivo. No anúncio, o -e é apenas a forma normal do catalão.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q02', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Povos da floresta ou povos-floresta: crase e pertencimento',
    prompt: 'Texto 1. Comecei este livro usando “povos da floresta”, conceito que costumo usar em meus artigos [...]. Povos da floresta implica que os povos pertencem à floresta, e não a floresta pertence aos povos. A crase no “a” faz toda diferença. [...] Quando compreendemos algo das centenas de diferentes povos indígenas, o algo que os une, e quando compreendemos a origem de beiradeiros e quilombolas, alcançamos uma outra camada de conhecimento. Esses povos não possuem a floresta, a formulação está clara. Afirmar apenas que pertencem a ela, porém, ainda não é exato. Eles não pertencem, eles são, porque ser ribeirinho e quilombola e indígena, para além de qualquer estatuto, é se compreender como natureza. Assim, não são povos da floresta, mas povos-floresta. Deletamos a partícula de pertencimento – “da” – para que possam ser reintegrados também na linguagem.\n(Adaptado de E. Brum. Banzeiro Òkòtó: uma viagem à Amazônia Centro do Mundo, 2021.)\n\nTexto 2. Tirinha do personagem Armandinho, de Alexandre Beck (a arte está no caderno oficial). Uma criança indígena conta a Armandinho que perguntaram se a terra era deles, que sua avó disse que não e que, por isso, foram expulsos. No segundo quadro, explica: “Aquela terra nunca foi ‘nossa’... ...nós que somos daquela terra!”.',
    subItems: [
      { letter: 'a', prompt: 'Duas afirmações do texto 1 se referem a aspectos gramaticais que estão na base das conceituações apresentadas a partir dos termos povos e floresta. Transcreva as duas afirmações e explique por que as expressões construídas a partir desses dois termos indicam conceituações diferentes.' },
      { letter: 'b', prompt: 'Considere a interpretação que a autora do texto 1 propõe para a expressão “povos da floresta”. A partir dessa interpretação, reformule em discurso direto a pergunta feita à avó do personagem no texto 2, de modo que a resposta dada por ela seja “sim”. Justifique a sua reformulação.' },
    ],
    modelAnswer: [
      'Item a: “A crase no ‘a’ faz toda diferença” e “Deletamos a partícula de pertencimento – ‘da’ – para que possam ser reintegrados também na linguagem”. Em “povos da floresta”, a preposição indica pertencimento: os povos pertencem à floresta, e são ainda duas coisas distintas. Em “povos-floresta”, sem a preposição, há identidade: os povos são a própria floresta, parte da natureza.',
      'Item b: “Vocês são desta terra?” ou “Vocês pertencem a esta terra?”. Para a autora, são os povos que pertencem à floresta, e não o contrário. A pergunta original tratava a terra como propriedade, e por isso a avó disse não. Invertida a relação, com a terra como origem e os povos como parte dela, a resposta passa a ser sim, como a criança afirma no fim da tira.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q03', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Alice no País das Maravilhas: a invasora e a brutalidade inconsciente',
    prompt: 'Na verdade, o mais interessante na complexidade que existe no papel de Alice é que ela é muitas vezes vista como uma invasora perturbando um mundo delicado e feliz. [...] Porém, Alice não pode compreender esse mundo e reclama que as pessoas se ofendem muito facilmente. [...] Quando o sentimentalismo é afastado pelas reações das criaturas, a presunção de Alice aparece como brutalidade inconsciente.\n(Adaptado de J. R. Kincaid. Alice’s Invasion of Wonderland, 1973.)',
    subItems: [
      { letter: 'a', prompt: 'A partir dessa citação e da leitura do livro Alice no país das maravilhas, explique por que Alice pode ser considerada uma personagem complexa.' },
      { letter: 'b', prompt: 'Retome a citação acima e a exemplifique, apresentando uma situação que demonstre por que a perspectiva de Alice pode ser compreendida como uma brutalidade pelos outros personagens.' },
    ],
    modelAnswer: [
      'Item a: porque reúne traços opostos. Ela é uma criança sozinha e perdida, que tenta entender um mundo estranho e desperta simpatia. Ao mesmo tempo, é uma invasora: chega sem conhecer as regras do lugar, julga-o pelas suas próprias e, quando magoa alguém, acha que os outros se ofendem à toa. É, portanto, frágil e agressiva, curiosa e presunçosa.',
      'Item b: na lagoa de lágrimas, Alice tenta conversar com o Camundongo e fala de sua gata, Dinah, elogiando-a como ótima caçadora de ratos; depois, elogia um cachorro que também os mata. Para ela, é um assunto carinhoso; para ele, é a descrição de quem devora sua família. Ela não quer ferir, mas ignora o ponto de vista do outro: é a brutalidade inconsciente da citação. Também vale o susto das aves ao ouvirem que Dinah as come, ou o chute que lança o lagarto Bill pela chaminé.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q04', topicId: 'por_lit_modernismo', subject: 'Português',
    topic: 'Cartola, “Sala de Recepção”: a Mangueira responde',
    prompt: 'A questão se baseia na canção “Sala de Recepção”, de Cartola. A letra integral está no caderno oficial, no link da fonte; aqui vão o resumo e os versos de que a questão depende.\n\n1ª estrofe: descreve um lugar “Habitada por gente simples e tão pobre”, que só tem o sol, e pergunta: “Como podes, Mangueira, cantar?”.\n2ª estrofe: “Pois então saiba que não desejamos mais nada”. A noite e a lua, silenciosa, ouvem “as nossas canções”; no alto há um cruzeiro “Onde fazemos nossas orações”; “E temos orgulho de ser os primeiros campeões”.\n3ª estrofe: o eu lírico afirma que ali mora a felicidade, a ponto de as outras escolas a invejarem. “Minha mangueira, és a sala de recepção / Aqui se abraça inimigo / Como se fosse irmão”.',
    subItems: [
      { letter: 'a', prompt: 'A letra da canção inicia-se com uma pergunta. Identifique e explique quem responde a essa pergunta na segunda estrofe. Na sequência, indique os elementos que justificam a resposta daquele sujeito.' },
      { letter: 'b', prompt: 'A partir da leitura de todo o poema, identifique e explique dois traços da sociabilidade do povo mangueirense que exprimem estereótipos do povo brasileiro.' },
    ],
    modelAnswer: [
      'Item a: quem responde é a própria Mangueira, sujeito coletivo: o morro, seus moradores e a escola de samba. Ela foi chamada pelo vocativo (“Como podes, Mangueira, cantar?”) e responde na primeira pessoa do plural: “desejamos”, “nossas canções”, “fazemos”, “temos”. Ela canta, apesar da pobreza, porque tem a música sob a lua, a fé do cruzeiro e o orgulho de ter sido a primeira campeã.',
      'Item b: 1) religiosidade: o cruzeiro no alto e as orações mostram um povo de fé, que nela encontra conforto. 2) cordialidade: a Mangueira é “sala de recepção”, onde até o inimigo é abraçado como irmão, o que retoma a imagem do brasileiro hospitaleiro. Também vale a alegria apesar da pobreza, ligada à música. São estereótipos porque generalizam e podem suavizar a desigualdade.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q05', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: '“Minha terra tem miojo”: paródia e discurso direto',
    prompt: 'Em sua página nas redes sociais, @sebastiao.salgados criou o “Festival Miojo Literário” em comemoração ao Dia do Escritor. O desafio era que seus seguidores assumissem a máscara discursiva de um(a) escritor(a) literário(a) para narrar o ato de comer um miojo. A primeira provocação se deu com a seguinte postagem: − Você é escritora? − Sou sim. − Então fala: “Comi um miojo”. Um internauta assumiu ser o poeta Gonçalves Dias.\n\nTexto 1 (trechos; o texto completo está no caderno oficial)\n“Minha terra tem miojo\nE não é de Sabiá\nÉ galinha caipira\nTempero que aqui não há.”\nNa segunda estrofe, ao “cismar sozinho à noite”, o prazer vem do “fervor em três minutos”.\n\nTexto 2. Canção do exílio (Gonçalves Dias)\nMinha terra tem palmeiras\nOnde canta o Sabiá,\nAs aves, que aqui gorjeiam,\nNão gorjeiam como lá.\n...\nEm cismar, sozinho, à noite,\nMais prazer encontro eu lá;\nMinha terra tem palmeiras,\nOnde canta o Sabiá...',
    subItems: [
      { letter: 'a', prompt: 'Considerando as formas de intertextualidade entre o tema “comer um miojo” e o poema de Gonçalves Dias, pode-se dizer que a produção do internauta é uma paráfrase ou uma paródia? Justifique sua resposta, com base nos textos 1 e 2.' },
      { letter: 'b', prompt: 'Para este Vestibular Unicamp 2024, você leu a obra literária Alice no país das maravilhas, de Lewis Carroll. Aceite o desafio de @sebastiao.salgados, entre no país das maravilhas e elabore um diálogo em discurso direto, entre o Coelho Branco e o Chapeleiro Maluco. O diálogo deve mostrar ao menos uma característica de cada um dos personagens, o Coelho e o Chapeleiro, com mínimo de 3 e máximo de 5 linhas.' },
    ],
    modelAnswer: [
      'Item a: é uma paródia. O internauta mantém a forma do poema (os versos curtos, a rima em -á, “Minha terra tem...”), mas troca as palmeiras e o sabiá por miojo e tempero de galinha caipira. O tom de saudade da pátria vira humor. A paráfrase diria a mesma coisa com outras palavras, conservando o sentimento romântico; aqui, o sentido é subvertido.',
      'Item b (exemplo de resposta):\n— Ai, meus bigodes, estou atrasadíssimo! A Duquesa vai me matar, e nem comi um miojo! — gemeu o Coelho Branco, olhando o relógio.\n— Sente-se, aqui são sempre seis horas — disse o Chapeleiro. — Sabe a semelhança entre um miojo e um corvo?\n— Não tenho três minutos para charadas!\n— Nem eu resposta para ela. Mais chá no seu macarrão?\n(O Coelho aparece pela pressa e pelo medo da Duquesa; o Chapeleiro, pelo tempo parado na hora do chá e pela charada sem resposta.)',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q06', topicId: 'por_texto', subject: 'Português',
    topic: 'Dororidade: palavra, racismo e a Lei 10.639',
    prompt: 'Texto 1. “A língua portuguesa veio com o império, com as conquistas, com as descobertas. Por consequência, é uma linguagem de supremacia colonial. Tem marcas de racismo, de supremacia, de machismo”.\n“O racismo marcou não só a minha escrita, não só o meu trabalho. Marcou toda uma geração, que é a minha. No meu caso, eu uso a escrita para gritar um basta, para fazer uma denúncia, mas, acima de tudo, para criar um debate para uma melhor compreensão entre as diferentes vivências”.\n(Trechos de entrevista da escritora Paulina Chiziane, Folha de S. Paulo, 3/6/2022.)\n\nTexto 2. “Sororidade” é um termo bastante usado para remeter à ideia do acolhimento de mulheres que estão juntas tentando vencer o patriarcado. O termo vem do latim “sorór”, que significa “irmãs”, surge no contexto da Revolução Francesa (1789-1799), e lembra o lema “Liberdade, Igualdade, Fraternidade”. Em 2017, Vilma Piedade publica o livro “Dororidade”, no qual afirma que a sororidade “parece não dar conta da nossa pretitude”. E que, a partir dessa percepção, pensou num novo conceito – especificamente, “a dor que só pode ser sentida a depender da cor da pele. Quanto mais preta, mais racismo, mais dor”. Falando à jornalista Glória Maria, Danila de Jesus, pesquisadora da UFBA, destacou a importância de difundir o uso do termo a partir da ampliação da consciência sobre raças em ambientes formativos, como o da educação. “É possível fazer isso, por exemplo, no cumprimento da Lei 10.639, que obriga o ensino da história e cultura afro-brasileira e africana nas escolas”.\n(Adaptado de Glória Maria, Revista AzMina, 13/6/2022.)',
    subItems: [
      { letter: 'a', prompt: 'Vilma Piedade propõe outro nome para substituir o termo “sororidade” (texto 2). Por que ela faz essa proposta? Explique essa mudança com base na primeira declaração de Paulina Chiziane sobre a língua portuguesa (texto 1).' },
      { letter: 'b', prompt: 'De acordo com o segundo trecho da entrevista de Paulina Chiziane, no texto 1, sua escrita e todo seu trabalho estão marcados pelo racismo. Por que essa declaração se relaciona com o que a Lei 10.639, citada no texto 2, especifica?' },
    ],
    modelAnswer: [
      'Item a: porque “sororidade” não dá conta da experiência das mulheres negras. O termo nasce em contexto europeu e supõe uma irmandade igual para todas; “dororidade” inclui a dor causada pelo racismo, além do machismo. Isso combina com Chiziane: se o português foi imposto pela colonização e traz marcas de racismo e machismo, suas palavras também podem apagar vivências negras. Criar um termo novo é uma forma de reagir a essa herança.',
      'Item b: as duas querem ampliar a consciência sobre o racismo. Chiziane transforma o racismo que marcou sua geração em denúncia e, sobretudo, em debate entre vivências diferentes. A lei leva esse debate para a escola, ao tornar obrigatório o ensino da história e da cultura afro-brasileira e africana. Assim, vozes como a dela podem ser lidas e discutidas na formação dos estudantes.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q07', topicId: 'ing_01', subject: 'Inglês',
    topic: 'ChatGPT and chemistry professors: Kw, alcanos e benzeno',
    prompt: 'Leia o texto e responda, em português, às perguntas.\n\nWill large language models, such as ChatGPT, make chemistry professors obsolete? My experiences in my introductory chemistry classes suggest otherwise. I found that if students can break a question down into component parts, the AI can often assist them; however, identifying the underlying conceptual framework of a given problem is precisely what they struggle with, and which would be directly addressed by a teacher.\n\nIn one experiment, deciding whether a sample of glacial water with a pH of 7 was acidic or basic at a temperature of 5°C proved beyond ChatGPT’s capacity. It insisted that a pH of 7 was neutral, regardless of temperature. When reminded several times that this was not the case, it at last provided a Kw that was not only quantitatively incorrect, but qualitatively so. I stepped in to help the students and gave up the experiment.\n\nIn a different case, two Brazilian chemists probed ChatGPT to undertake straightforward chemistry tasks. It was hard pressed to provide the geometry of coordination compounds more than half of the time, and it failed to properly encode 3D structures into an internationally standardized text format in more than two thirds of cases. In these cases, it was unable to distinguish between alkanes and alkenes or between benzene and cyclohexane, meaning it failed typical introductory chemistry assessments.\n(Michelle Francl, June 19, 2023. Adaptado de nature.com.)',
    subItems: [
      { letter: 'a', prompt: 'Quais argumentos a autora usa, no primeiro parágrafo, para responder ao principal questionamento do texto? Explique também, com base em seus conhecimentos sobre Química, por que a resposta do programa em relação ao equilíbrio químico da água não foi satisfatória.' },
      { letter: 'b', prompt: 'Quais foram as duas falhas nas respostas do ChatGPT nas tarefas do segundo caso? Explique a diferença estrutural entre os dois pares de compostos que o ChatGPT não soube distinguir.' },
    ],
    modelAnswer: [
      'Item a: os professores não ficarão obsoletos. A IA ajuda quando o estudante já consegue dividir a questão em partes, mas a dificuldade dele é justamente reconhecer a base conceitual do problema, e nisso quem ajuda é o professor. A resposta sobre a água falha porque o Kw varia com a temperatura. A autoionização é endotérmica: a 5 °C, o Kw é menor que 10⁻¹⁴ e o pH neutro fica acima de 7. Logo, água com pH 7 a essa temperatura é levemente ácida.',
      'Item b: não forneceu a geometria de compostos de coordenação em mais da metade das vezes e não codificou corretamente estruturas 3D no formato de texto padrão em mais de dois terços dos casos. Alcanos têm só ligações simples entre carbonos; alcenos têm ao menos uma dupla. Benzeno e ciclohexano são anéis de seis carbonos: o ciclohexano (C₆H₁₂) só tem ligações simples; o benzeno (C₆H₆) é aromático, representado com três duplas alternadas.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q08', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Byung-Chul Han: opressão, depressão e autoexploração',
    prompt: 'Leia o texto a seguir e responda, em português, às questões.\n\nThe disciplinary regime works with commands and restraints, while the neoliberal exploits freedom instead of suppressing it. So, we don’t live in a disciplinary society but in a meritocracy. The subjects of neoliberal meritocracy, believing themselves to be free, are in reality servants, exploiting themselves without a master. Self-exploitation is more efficient than exploitation by others, because it goes hand in hand with a feeling of freedom. […] It is especially this internal pressure, this pressure to perform and optimise, that makes us tired and depressed. So, it is not oppression but depression that is the pathological sign of our times. Therefore, only an oppressive regime provokes resistance, which is why the neoliberal regime does not encounter resistance: authority is complete when it masquerades as freedom.\n(Adaptado de Byung-Chul Han. I practice philosophy as art. ArtReview, 2/12/2021.)',
    subItems: [
      { letter: 'a', prompt: 'A quais regimes o autor relaciona a opressão e a depressão? Cite, com base em seus conhecimentos, uma característica de cada um desses regimes.' },
      { letter: 'b', prompt: 'Com base no texto e em seus conhecimentos, explique como se dá, para cada regime citado no texto, a relação entre os conceitos de liberdade e de exploração.' },
    ],
    modelAnswer: [
      'Item a: a opressão, ao regime disciplinar; a depressão, ao regime neoliberal, da meritocracia. O disciplinar funciona por ordens, proibições e vigilância, em instituições como a fábrica, o quartel e a escola. O neoliberal valoriza o desempenho e a concorrência individual, com pouca regulação do trabalho e responsabilidade de cada um pelo próprio sucesso ou fracasso.',
      'Item b: no regime disciplinar, a liberdade é limitada e a exploração vem de fora, de um chefe ou senhor. Como a opressão é visível, ela provoca resistência. No neoliberal, a pessoa se sente livre, mas explora a si mesma, sem um senhor, para render cada vez mais. Essa exploração é mais eficiente porque vem junto com a sensação de liberdade, e por isso quase não há resistência: o poder se disfarça de liberdade.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q09', topicId: 'fis_calorimetria', subject: 'Física',
    topic: 'Microplásticos na areia: calor específico e condutividade',
    prompt: 'Os microplásticos têm grande potencial para alterar a biota e o ecossistema do planeta. Análises apontam que esses materiais já foram encontrados no ar que se respira, em ambientes terrestres, marinhos e em reservas de água doce. Foram também encontrados na água de torneira e na engarrafada, no sal marinho, na cerveja e em peixes consumidos pelo homem. Até mesmo nas fezes humanas os microplásticos foram encontrados. Mesmo com toda essa diversidade, a maior parte dos estudos científicos sobre o potencial danoso dos microplásticos foca o ambiente marinho, repositório de boa parcela dos microplásticos.',
    subItems: [
      { letter: 'a', prompt: 'Identifique duas possíveis origens dos microplásticos e explique como ocorre sua deposição no ambiente marinho.' },
      { letter: 'b', prompt: 'Acreditando que a presença de microplásticos na areia da praia pode alterar o perfil térmico da areia, e que essas alterações podem representar uma ameaça às populações de tartarugas marinhas − pois a produtividade, o desenvolvimento sexual e a aptidão dos filhotes dependem das condições do ninho −, pesquisadores misturaram amostras de areia com microplásticos brancos e pretos e em proporções variadas, deixando essas amostras expostas ao sol. Os estudiosos registraram a temperatura dessas amostras ao longo da exposição. Levando em conta tanto a forma como os pesquisadores conduziram os experimentos, quanto as grandezas físicas (calor específico e condutividade térmica da areia e dos microplásticos), explique como a presença de microplásticos na areia poderia alterar a temperatura e a amplitude térmica nesse local.' },
    ],
    modelAnswer: [
      'Item a: 1) fragmentação de garrafas, sacolas e redes de pesca descartadas, pela ação do sol e do atrito; 2) microfibras soltas na lavagem de tecidos sintéticos. Também valem o desgaste de pneus e as partículas de produtos de limpeza e higiene. Eles chegam ao mar pelos rios, pelo esgoto e pelo vento. Lá, podem afundar e se depositar no fundo ou ser levados pelas ondas até a areia.',
      'Item b: areia e plástico têm calor específico e condutividade diferentes, então a mistura esquenta e esfria de outro modo. Com a mesma energia do sol, quanto menor o calor específico, maior a variação de temperatura, e a amplitude térmica muda. A condutividade define a rapidez com que o calor passa para as camadas vizinhas. O efeito cresce com a proporção de plástico. A cor também conta: o preto absorve mais luz que o branco e deve aquecer mais a areia, o que muda as condições do ninho.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2024_d1_q10', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Relógio inteligente: sístole e diástole pela luz absorvida',
    prompt: 'Dispositivos vestíveis como celulares, relógios inteligentes e pulseiras contam com sensores integrados que permitem capturar dados relacionáveis à fisiologia do nosso corpo. O sensor de fotopletismografia de relógios inteligentes, representado na primeira figura, infere, a partir da quantidade de luz absorvida pelos vasos sanguíneos, a variação no volume de sangue. Assim, quanto maior o volume de sangue, maior a quantidade de luz absorvida – e, portanto, menor a quantidade de luz que chega ao detector.',
    figures: [
      fig('d1-q10', 'Relógio no pulso, com a ampliação do sensor: uma fonte de luz e um detector lado a lado, encostados na pele, sobre uma artéria'),
      fig('d1-q10b', 'Sinal registrado no sensor, em mW, contra o tempo, em s: máximos em a, cerca de 48 mW em 0,33 s, e em c, cerca de 47 mW em 1,0 s; mínimos em b, cerca de 25 mW em 0,5 s, e em d, cerca de 25 mW em 1,2 s'),
    ],
    subItems: [
      { letter: 'a', prompt: 'O gráfico mostra o sinal elétrico relativo à quantidade de luz detectada por um sensor de fotopletismografia durante dois ciclos cardíacos. Identifique quais dos quatro pontos (a, b, c e d) correspondem à sístole e quais correspondem à diástole. Justifique a sua escolha levando em conta o funcionamento do sensor de fotopletismografia.' },
      { letter: 'b', prompt: 'Assumindo que o sensor de fotopletismografia seja fiel ao registrar a sístole e a diástole, apresente uma utilidade, na área de saúde, para esta função do relógio. Considerando o que se observa no gráfico, explique a diferença nos sinais detectados pelo relógio, no caso da utilidade referida anteriormente.' },
    ],
    modelAnswer: [
      'Item a: sístole: b e d; diástole: a e c. Na sístole, o coração se contrai e lança sangue nas artérias: o volume de sangue no pulso aumenta, absorve mais luz e chega menos luz ao detector, o que dá os mínimos do sinal. Na diástole, o coração relaxa, há menos sangue nos vasos, menos luz é absorvida e o sinal chega ao máximo.',
      'Item b: medir a frequência cardíaca e detectar arritmias. Entre a e c há cerca de 0,7 s, ou seja, perto de 90 batimentos por minuto. Num exercício ou numa taquicardia, os picos ficariam mais próximos, com mais ciclos no mesmo tempo; na bradicardia, mais afastados. Numa arritmia, o intervalo entre os picos deixaria de ser regular.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q01', topicId: 'his_republica_liberal_atual', subject: 'História',
    topic: 'Desigualdade e democracia: renda do 1% mais rico e índice de Gini',
    prompt: 'Texto 3. O índice de Gini é um instrumento para medir o grau de concentração de renda. Ele aponta a diferença entre os rendimentos dos mais pobres e os rendimentos dos mais ricos. Numericamente, varia de zero a um. O valor zero representa a situação de igualdade, o que indica, na prática, que todos têm a mesma renda. O valor um está no extremo oposto, devendo ser entendido como representando a situação em que uma só pessoa detém toda a riqueza. (Adaptado de IPEA, Desafios do desenvolvimento, 2004.)\n\nTendo em vista seus conhecimentos sobre o fenômeno da desigualdade e considerando os textos 1, 2 (gráficos) e 3, responda.\n(Fontes: P. F. de Souza, Uma história da desigualdade, 2018, em bbc.com; IPEADATA.)',
    figures: [
      fig('bio-q01', 'Texto 1. Fatia da renda com o 1% mais rico, Brasil, 1926 a 2015: sobe de cerca de 20% para 30% no início dos anos 1940, cai até cerca de 18% no início dos anos 1960, sobe a cerca de 26% por volta de 1970, oscila e volta a cerca de 30% no fim dos anos 1980; depois fica entre 21% e 25%'),
      fig('bio-q01b', 'Texto 2. Índice de Gini, Brasil, 1976 a 2014: cerca de 0,62 em 1976, perto de 0,59 na década de 1980, pico de cerca de 0,635 em 1989, cerca de 0,60 até 2001 e queda contínua até cerca de 0,52 em 2014'),
    ],
    subItems: [
      { letter: 'a', prompt: 'Que relações podem ser identificadas entre a desigualdade e os respectivos períodos de democracia e de ruptura democrática no Brasil? Cite dois exemplos que justifiquem sua resposta.' },
      { letter: 'b', prompt: 'Cite duas políticas de Estado no período que vai desde a promulgação da Constituição de 1988 até 2014, políticas essas que expliquem a tendência observada no índice de Gini. Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: a concentração de renda tende a subir nas rupturas democráticas e a cair na democracia. No Estado Novo (1937-1945), a fatia do 1% mais rico chegou a cerca de 30%; depois de 1945, caiu até cerca de 18% no início dos anos 1960. Com a ditadura de 1964, que conteve os salários e reprimiu os sindicatos, voltou a subir, a cerca de 26% por volta de 1970. Sob a Constituição de 1988, o Gini cai, sobretudo a partir de 2001.',
      'Item b: 1) o Plano Real (1994) conteve a hiperinflação, que corroía sobretudo a renda dos mais pobres, sem acesso a aplicações que os protegessem; o poder de compra deles aumentou. 2) o Bolsa Família (2003) transferiu renda às famílias mais pobres e tirou muitas da extrema pobreza. Também vale a valorização do salário mínimo. Ao elevar a renda da base, essas políticas reduzem a distância até o topo, e o Gini cai de cerca de 0,60 para 0,52.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q02', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'Papéis de gênero: Sevilha do século XVI e Mafalda',
    prompt: 'Texto 1. Em Sevilha, no século XVI, havia um conceito de ordem social calcada nas relações entre os sexos masculino e feminino que eram, ao mesmo tempo, paralelas e assimétricas. Um provérbio comum (“Nem espada quebrada, nem mulher errante”) enfatizava tais relações na justaposição de dois símbolos de desordem: a espada quebrada – simbolizando homens desonrados – e as mulheres errantes – representando a vergonha feminina. A ordem social derivava justamente dessa justaposição que dependia, em primeiro lugar, da honra masculina que, por sua vez, dependia do controle imposto sobre a mulher.\n(Adaptado de M. E. Perry. Gender and Disorder in Early Modern Seville, 1990.)\n\nTexto 2. Tira de Mafalda, de Quino (a arte está no caderno oficial). Mafalda pensa, indignada, que a mãe podia ter um diploma, mas largou os estudos e se casou. Conclui que alguém a convenceu a não se instruir. No quadro seguinte, um escritório: um homem, em sua mesa de trabalho, é chamado ao telefone. Ele atende e ouve, do outro lado: “Obscurantista!”.\n\nO texto 1 e o texto 2 analisam a interdependência dos papéis tradicionais de gênero: o primeiro, na Espanha do século XVI; o segundo, na Argentina dos anos 1960.',
    subItems: [
      { letter: 'a', prompt: 'Identifique pelo menos dois símbolos de controle social presentes nos textos. Explique como eles se relacionam com os ideais de masculinidade e feminilidade de cada período.' },
      { letter: 'b', prompt: 'Segundo os textos 1 e 2, qual é a relação entre os papéis de gênero e os espaços público e privado na Espanha do século XVI e na Argentina dos anos 1960? Justifique.' },
    ],
    modelAnswer: [
      'Item a: no texto 1, a “espada quebrada” simboliza o homem desonrado: o ideal masculino era o do guerreiro que controla a mulher. A “mulher errante” simboliza a vergonha: o ideal feminino era o recato, sob vigilância. No texto 2, o casamento leva a mãe a abandonar os estudos: a mulher ideal era esposa e dona de casa, e o homem ideal, o provedor, representado pelo pai no escritório.',
      'Item b: nos dois casos, o espaço público é dos homens e o privado, das mulheres. Em Sevilha, eles atuam na guerra e na vida pública; a mulher que circula fora do controle, “errante”, ameaça a honra deles. Na Argentina, o pai trabalha fora e a mãe, sem diploma, fica em casa. A diferença é que, nos anos 1960, essa divisão já é contestada: Mafalda, uma menina, critica o pai e supõe que a mulher possa estudar e ter profissão.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q03', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Eleição do grêmio: média ponderada por turma',
    prompt: 'Uma escola tem 4 turmas: A, B, C e D. As turmas B e C têm, cada uma delas, uma quantidade x de alunos, e as turmas A e D têm, cada uma delas, uma quantidade 3x de alunos.\n\nEm determinado momento do ano, foi realizada uma eleição para o Grêmio Estudantil, e havia duas candidaturas: a da Chapa 1 e a da Chapa 2. O gráfico mostra o resultado da votação, em percentual, em cada uma das turmas. Sabe-se que todos os alunos da escola votaram, e não houve nenhum voto branco ou nulo.\n\nHá duas propostas sobre como definir a chapa vencedora da eleição:\n• Proposta 1: vence a eleição a chapa que receber a maior quantidade de votos, considerando o total de votos da escola.\n• Proposta 2: vence a eleição a chapa que ficar em primeiro lugar (isto é, a que receber mais votos) no maior número de salas.',
    figures: [fig('bio-q03', 'Percentual de votos por turma. Turma A: 50% para cada chapa. Turma B: Chapa 1 com 60%, Chapa 2 com 40%. Turma C: Chapa 1 com 55%, Chapa 2 com 45%. Turma D: Chapa 1 com 30%, Chapa 2 com 70%')],
    subItems: [
      { letter: 'a', prompt: 'Qual chapa seria a vencedora se fosse adotada a Proposta 1? Haverá alguma mudança se a Proposta 2 for adotada? Justifique suas respostas.' },
      { letter: 'b', prompt: 'Sabendo que a escola tem 160 alunos, informe quantos alunos cada uma das turmas (A, B, C e D) tem, e justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: Proposta 1: Chapa 1 = 0,5·3x + 0,6x + 0,55x + 0,3·3x = 3,55x; Chapa 2 = 0,5·3x + 0,4x + 0,45x + 0,7·3x = 4,45x. Vence a Chapa 2. Proposta 2: a Chapa 1 vence em B e C, a Chapa 2 só em D, e em A há empate. Vence a Chapa 1, por 2 a 1; portanto, o resultado muda.',
      'Item b: 3x + x + x + 3x = 8x = 160, logo x = 20. Turma A: 60 alunos; turma B: 20; turma C: 20; turma D: 60.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q04', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Função racional: inversa e composta',
    prompt: 'Considere a função f(x) = (ax − 1)/(2x + 3).',
    subItems: [
      { letter: 'a', prompt: 'Para a = 0, calcule f⁻¹(3/5).' },
      { letter: 'b', prompt: 'Determine o(s) valor(es) de a para que f(f(1)) = 1.' },
    ],
    modelAnswer: [
      'Item a: calcular f⁻¹(3/5) é achar x tal que f(x) = 3/5. Com a = 0: −1/(2x + 3) = 3/5, então −5 = 6x + 9 e x = −14/6 = −7/3.',
      'Item b: f(1) = (a − 1)/5. A condição f(f(1)) = 1 dá a·(a − 1)/5 − 1 = 2(a − 1)/5 + 3. Multiplicando por 5: a² − a − 5 = 2a + 13, ou a² − 3a − 18 = 0. As soluções são a = 6 e a = −3. Em ambos os casos o denominador não se anula: f(1) vale 1 e −4/5, respectivamente.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q05', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Pirâmide e cubo com aresta comum: volume e distância',
    prompt: 'A figura mostra uma pirâmide e um cubo, que compartilham uma aresta da base da pirâmide. A pirâmide tem altura medindo 1 m; sua base, bem como os lados do cubo, são quadrados de lados medindo 1 m.',
    figures: [fig('bio-q05', 'Pirâmide de base quadrada à esquerda e cubo à direita, apoiados no mesmo plano e unidos por uma aresta da base; A é o vértice de cima da pirâmide e B, o vértice da frente da base do cubo, no lado oposto ao da pirâmide')],
    subItems: [
      { letter: 'a', prompt: 'Um sólido é formado pela união desses dois objetos. Qual é o seu volume?' },
      { letter: 'b', prompt: 'Determine a distância do ponto A (vértice superior da pirâmide) até o ponto B (vértice “frontal” da base do cubo que não está na aresta em comum com a pirâmide).' },
    ],
    modelAnswer: [
      'Item a: cubo: 1³ = 1 m³. Pirâmide: (1/3)·1²·1 = 1/3 m³. Volume total: 1 + 1/3 = 4/3 m³.',
      'Item b: tomando a pirâmide como regular, A se projeta no centro Q da base. No plano da base, Q está a 1/2 + 1 = 3/2 de B numa direção e a 1/2 na outra: QB² = 9/4 + 1/4 = 10/4. O triângulo AQB é retângulo em Q, com AQ = 1: AB² = 1 + 10/4 = 14/4. AB = √14/2 ≈ 1,87 m. (O enunciado não diz que a pirâmide é reta; a banca aceitou outras posições de A, desde que justificadas.)',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q06', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Robô cortador de grama: cabo, muro e setores circulares',
    prompt: 'Na figura, ABCD representa um terreno quadrado cujos lados medem 10 m, coberto por grama alta. O ponto E é o ponto médio do lado AD; o segmento EF, paralelo ao lado DC, representa um muro de 5 m de comprimento e bem alto, sendo, portanto, intransponível.\n\nUm cortador de grama robótico será usado para cortar a grama do terreno. Ele será ligado na energia no ponto A e seu cabo de energia tem comprimento de 10 m. Para funcionar, ele tem que estar ligado todo o tempo na tomada.',
    figures: [fig('bio-q06', 'Quadrado ABCD, com A no alto à esquerda, B no alto à direita, C embaixo à direita e D embaixo à esquerda; o muro EF sai do meio do lado AD e vai até o centro do quadrado; uma linha curva sai de A e representa o cabo')],
    subItems: [
      { letter: 'a', prompt: 'Ao usar o aparelho para cortar a grama do terreno, uma pessoa tenta se aproximar, ao máximo, do lado CD. Nessa situação, calcule a distância que falta para o cortador de grama alcançar o lado CD. Justifique.' },
      { letter: 'b', prompt: 'O robô não conseguirá cortar a grama do terreno todo, já que seu fio é curto e o muro é um obstáculo. Qual a maior área do terreno que o robô conseguirá cortar a grama?' },
    ],
    modelAnswer: [
      'Item a: para chegar perto de CD, o cabo estica de A até F e, dali, desce perpendicular a CD. AF = √(5² + 5²) = 5√2 m. Sobram 10 − 5√2 m de cabo. Como F está a 5 m de CD, faltam 5 − (10 − 5√2) = 5√2 − 5 = 5(√2 − 1) ≈ 2,07 m.',
      'Item b: são três regiões. 1) Triângulo AEF: 5·5/2 = 25/2. 2) Setor de centro A e raio 10, entre AB e a reta AF, de 45º: π·10²/8 = 25π/2. 3) Setor de centro F e raio 10 − 5√2, do prolongamento de AF até o lado de baixo do muro, de 135º: (3/8)·π·(10 − 5√2)². Área total: 25/2 + 25π/2 + (3π/8)(10 − 5√2)² ≈ 12,5 + 39,3 + 10,1 ≈ 61,9 m².',
    ],
    suggestedMinutes: 16,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q07', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Desnutrição yanomami: garimpo, proteínas e digestão de lipídios',
    prompt: 'Embora os yanomami coletem alimentos no solo, pesquem e cacem, sua sobrevivência vem sendo continuamente ameaçada pela prática do garimpo ilegal. Quadros graves de desnutrição e óbitos marcaram a crise humanitária nas comunidades indígenas que fazem parte da Reserva Yanomami. A maioria das crianças apresentava diminuição de massa muscular e da camada de gordura, pele ressecada e pálida, cabelos ralos, apatia e fraqueza.\n(Adaptado de bbc.com e portal.fiocruz.br.)',
    subItems: [
      { letter: 'a', prompt: 'A desnutrição de causa primária deve-se, basicamente, à falta de alimentos em quantidade e qualidade suficientes para atender à demanda nutricional. Além da contaminação pelo mercúrio, apresente duas possíveis justificativas para a escassez de alimentos causada pelo garimpo ilegal na Reserva Yanomami. A pesca e a caça são importantes fontes de proteínas; cite e explique uma função das proteínas.' },
      { letter: 'b', prompt: 'A digestão é de fundamental importância, pois permite que as grandes moléculas do alimento ingerido sejam separadas em suas unidades estruturais, unidades essas que podem ser absorvidas pelas células. Explique a função do fígado no processo de digestão dos lipídios. Que composto orgânico essencial será obtido desse processo e, por beta-oxidação, será utilizado para produção de energia nos seres humanos?' },
    ],
    modelAnswer: [
      'Item a: 1) o garimpo revolve o leito e as margens, e o assoreamento e a água turva reduzem os peixes. 2) o desmatamento e o barulho destroem o habitat e afastam os animais de caça; também diminuem as áreas de coleta e de roça. Função das proteínas: estrutural, como o colágeno da pele e a actina e a miosina dos músculos. Por isso, a falta delas leva à perda de massa muscular. Também vale a função enzimática ou a de defesa.',
      'Item b: o fígado produz a bile, cujos sais emulsificam as gorduras: dividem as gotas grandes em gotículas. Isso aumenta a superfície de contato para as lipases, sobretudo a do pâncreas, no intestino delgado. A bile não tem enzimas digestivas. O composto obtido é o ácido graxo, que, na beta-oxidação, dentro das mitocôndrias, forma acetil-CoA e abastece a produção de ATP.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q08', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Tambaqui: pesca excessiva e dispersão de sementes',
    prompt: 'No ecossistema amazônico, peixes grandes, que se movimentam por distâncias maiores e consomem frutos maiores, são os preferencialmente pescados. Pesquisadores compararam o tamanho dos peixes (indicados na figura) em áreas próximas a Manaus (1) e em áreas mais distantes (2). Usando modelagem, simularam a relação entre o tamanho do peixe e o do fruto do qual ele se alimenta. Na figura, os círculos pretos (●) indicam os tamanhos máximos dos frutos consumidos pelos tambaquis pescados recentemente; os círculos brancos (○), o tamanho máximo dos frutos consumidos pelo maior tambaqui já pescado em cada área do estudo. A área cinza indica a distribuição dos tamanhos dos frutos das 264 espécies vegetais encontradas na área do estudo.\n(Adaptado de R. Costa-Pereira et al., PNAS, 2018.)',
    figures: [fig('bio-q08', 'Densidade de frutos contra o tamanho, de 0 a 8 cm, com pico em 1 cm e cauda longa para os maiores. Tamanho máximo consumido: tambaquis recentes, cerca de 2,9 cm na área 1 e 3,7 cm na área 2; maiores tambaquis já pescados, cerca de 4,5 cm na área 1 e 5,8 cm na área 2')],
    subItems: [
      { letter: 'a', prompt: 'Com base nos dados apresentados, como a flora amazônica é influenciada pela pesca excessiva?' },
      { letter: 'b', prompt: 'As espécies vegetais citadas no texto pertencem a qual grupo de fanerógamas? Justifique a sua resposta. O consumo dos frutos por dispersores vertebrados, como os peixes, é uma pressão de seleção para características que aumentam a sua detecção pelos animais. Considerando a morfologia dos frutos, qual é a parte responsável por atrair os peixes?' },
    ],
    modelAnswer: [
      'Item a: a pesca retira os peixes grandes, e os que sobram comem só frutos menores. Na área 1, o tamanho máximo caiu de cerca de 4,5 para 2,9 cm; na área 2, de 5,8 para 3,7 cm. As plantas de frutos grandes ficam sem quem disperse suas sementes para longe. Com o tempo, elas se tornam mais raras, e a composição da floresta muda.',
      'Item b: angiospermas, o único grupo de plantas com sementes protegidas por fruto, que se forma a partir do ovário da flor. A parte que atrai os animais é o epicarpo, a camada externa: é nela que ficam a cor e o aspecto percebidos de longe.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q09', topicId: 'bio_biotecnologia', subject: 'Biologia',
    topic: 'Lactase: PCR, eletroforese e amamentação',
    prompt: 'A enzima lactase tem capacidade de hidrolisar lactose em galactose e glicose. A presença de lactase ativa na vida adulta é uma característica autossômica dominante. Alelos diferentes do gene MCM6 determinam a alta ou a baixa expressão de lactase ativa: o alelo T determina alta quantidade de lactase ativa, enquanto o alelo C determina baixa quantidade de lactase ativa.\n(Figura adaptada de M. Arroyo et al., The Open Biology Journal, 2010.)',
    figures: [fig('bio-q09', 'Gel de eletroforese com marcadores de 216, 126 e 90 pares de bases. Indivíduo 1: uma banda, em 216. Indivíduo 2: três bandas, em 216, 126 e 90. Indivíduo 3: duas bandas, em 126 e 90')],
    subItems: [
      { letter: 'a', prompt: 'Um experimento de reação em cadeia da polimerase (PCR) foi realizado para a identificação dos alelos do gene MCM6 em três indivíduos (1, 2 e 3). Neste experimento, uma região do gene é amplificada; na sequência, os pedaços do DNA resultantes são avaliados em um aparato de eletroforese, conforme a figura. Os pedaços de DNA de cada indivíduo são indicados pelos traços mais claros nas canaletas verticais. Se o indivíduo possui um alelo C, é verificado um pedaço de DNA de 216 pares de bases (pb). Se um alelo T está presente, são verificados dois pedaços de DNA, sendo um de 126 pb e outro de 90 pb, respectivamente. Considerando um casal formado pelos indivíduos 1 e 3, qual é a probabilidade de o(a) filho(a) desse casal apresentar alta expressão de lactase ativa? Justifique sua resposta.' },
      { letter: 'b', prompt: 'A Organização Mundial de Saúde (OMS) recomenda que os bebês sejam alimentados exclusivamente com leite materno até os 6 meses de idade. Explique a importância da amamentação para a imunidade dos bebês.' },
    ],
    modelAnswer: [
      'Item a: 100%. O indivíduo 1 só tem a banda de 216 pb: é CC. O indivíduo 3 só tem as de 126 e 90 pb: é TT. Do cruzamento CC × TT, todos os filhos são CT. Como o alelo T é dominante, basta uma cópia para haver alta expressão de lactase.',
      'Item b: o sistema imune do bebê ainda é imaturo e produz poucos anticorpos. O leite, sobretudo o colostro, fornece anticorpos prontos da mãe, principalmente IgA, que protegem as mucosas do intestino e das vias respiratórias. É imunidade passiva natural: protege logo, mas não cria memória no bebê e acaba com o tempo.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q10', topicId: 'bio_biotecnologia', subject: 'Biologia',
    topic: 'Bactérias e etanol: promotores, plasmídeos e engenharia genética',
    prompt: 'Microrganismos podem ser considerados um laboratório biotecnológico. Em Escherichia coli, a galactose permease (GalP) e a glicoquinase (Glk) compõem uma via alternativa que permite, respectivamente, a absorção e a posterior fosforilação da glicose pela célula. A partir da glicose, a bactéria produzirá etanol. Plasmídeos contendo os genes GalP e Glk de E. coli podem ser construídos com variantes de promotores, visando ao aumento da expressão gênica.\n(Adaptado de V. Hernández-Montalvo et al., Biotechnology and Bioengineering, 2003.)\n\nLegenda da figura: GLU = glicose; GLU-6P = glicose-6-fosfato; ADP = adenosina difosfato.',
    figures: [fig('bio-q10', 'GLU passa por 1, um círculo inserido entre as linhas duplas da membrana, e chega a 2. Uma seta leva de 2 a GLU-6P e segue adiante; sobre ela, uma seta curva vai de 3 a ADP; sob ela está o número 4')],
    subItems: [
      { letter: 'a', prompt: 'Defina o que são promotores e plasmídeos. Considerando o esquema, identifique a posição das duas proteínas mencionadas no texto, tendo em vista as possíveis posições de 1 a 4.' },
      { letter: 'b', prompt: 'Zymomonas mobilis e Saccharomyces produzem etanol e CO₂ por uma rota que usa duas enzimas, a piruvato descarboxilase e a álcool desidrogenase. Todavia, Z. mobilis produz mais etanol do que a Saccharomyces, e ambas metabolizam uma variedade limitada de açúcares. Com base em seu conhecimento sobre engenharia genética e tendo em vista o texto apresentado, proponha uma estratégia biotecnológica para aumentar a produção de etanol por microrganismos.' },
    ],
    modelAnswer: [
      'Item a: promotor é a região do DNA em que a RNA-polimerase se liga para iniciar a transcrição; ele regula quanto o gene é expresso. Plasmídeo é uma molécula de DNA circular, separada do cromossomo da bactéria, usada como vetor para levar genes. A galactose permease está em 1, na membrana, onde a glicose entra. A glicoquinase está em 4, como enzima da fosforilação. (2 é a glicose dentro da célula e 3 é o ATP.)',
      'Item b: isolar os genes da piruvato descarboxilase e da álcool desidrogenase de Z. mobilis, que é mais eficiente, e colocá-los num plasmídeo com um promotor forte. Esse plasmídeo é inserido em E. coli, que usa maior variedade de açúcares. Podem-se acrescentar GalP e Glk, para aumentar a entrada e a fosforilação da glicose. As bactérias transformadas são selecionadas e cultivadas: com mais açúcar aproveitado e mais enzimas da rota, sobe a produção de etanol.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q11', topicId: 'bio_metabolismo_energetico', subject: 'Biologia',
    topic: 'Mitocôndria e flores que esquentam: termogênese da magnólia',
    prompt: 'As mitocôndrias têm papel fundamental na respiração celular e na produção de energia. A cadeia de transporte de elétrons nas cristas mitocondriais é possível graças à presença de proteínas que oxidam compostos e permitem a criação de um gradiente de prótons transmembranar, usado na síntese de adenosina trifosfato (ATP).\n(Figura adaptada de R. Wang et al., PLoS One, 2014.)',
    figures: [fig('bio-q11', 'Três gráficos contra o horário, com a faixa cinza de 8 h a 19 h. Excesso de temperatura: 2 ºC às 6 h, 0,5 ºC às 10 h, 1,7 ºC às 15 h e 4,5 ºC das 18 h às 21 h. Compostos voláteis: cerca de 80% às 10 h, 15 h e 18 h. Visitas: abelhas, triângulos brancos, de 0,5 pela manhã a 4,5 às 17 h; besouros, triângulos pretos, de 0 a 1,5')],
    subItems: [
      { letter: 'a', prompt: 'Desenhe a estrutura de uma mitocôndria e indique onde ocorre o ciclo do ácido tricarboxílico e onde ocorre a cadeia de transporte de elétrons. Cite dois compostos com poder redutor, oriundos das fases iniciais da respiração celular, que são oxidados na cadeia transportadora de elétrons na mitocôndria.' },
      { letter: 'b', prompt: 'Em plantas, ocorre uma rota alternativa de oxidação, sendo produzido calor devido à energia liberada durante o transporte de elétrons. A termogênese aumenta a temperatura das flores de algumas espécies. Os gráficos representam: o excesso da temperatura da flor em relação à temperatura do ar; a proporção relativa de compostos voláteis (●); e a frequência de visitação das flores por abelhas (△) e por besouros sugadores (▲) durante a floração da magnólia. As áreas em cinza indicam os momentos em que as flores estão abertas. Estabeleça uma associação entre as variáveis apresentadas nos gráficos. Cite uma importância ecológica da termogênese para as plantas e uma para os insetos.' },
    ],
    modelAnswer: [
      'Item a: desenhe duas membranas: a externa lisa e a interna com dobras, as cristas; o espaço dentro da interna é a matriz. Aponte a matriz para o ciclo do ácido tricarboxílico (ciclo de Krebs) e as cristas (membrana interna) para a cadeia de transporte de elétrons. Os compostos oxidados na cadeia são o NADH e o FADH₂.',
      'Item b: com a flor aberta, os voláteis ficam em alta proporção (cerca de 80%); à tarde, a flor esquenta e as visitas aumentam, sobretudo as das abelhas. O calor facilita a evaporação dos voláteis, e o cheiro atrai os insetos. Para a planta, isso favorece a polinização cruzada. Para os insetos, o cheiro indica alimento, como pólen e néctar, e a flor morna serve de abrigo.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q12', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Miopatia da captura: seleção natural e contração muscular',
    prompt: 'A destruição dos habitats e o aumento da fragmentação ambiental com redução das interações populacionais têm aumentado a necessidade de intervenções para a conservação de espécies de animais. A miopatia da captura é a principal responsável pela morte de animais em intervenções que visam à sua preservação, sendo ocasionada pelo estresse induzido e pelo esforço físico que tipicamente ocorrem durante a perseguição, captura, contenção e transporte dos animais. Como sinais da miopatia da captura, os animais apresentam rigidez muscular, fraqueza, falta de coordenação motora, acidose metabólica e presença de mioglobina na urina.\n(Adaptado de D. Breed et al., Conservation Physiology, 2019.)',
    subItems: [
      { letter: 'a', prompt: 'Foi proposto que a miopatia da captura poderia ser compreendida como um mecanismo inerente aos animais e que os levaria a morrer mais rápido quando capturados por um predador, o que auxiliaria o predador a conservar energia. Essa proposta está de acordo com a teoria da seleção natural? Justifique a sua resposta.' },
      { letter: 'b', prompt: 'A condição da miopatia da captura é frequentemente fatal, e a degeneração do tecido muscular estriado esquelético é induzida por estresse ou esforço. Cite as duas proteínas que compõem os filamentos de uma miofibrila e que são responsáveis pela capacidade de contração do músculo estriado esquelético. Na placa motora, qual é a interação que determina a contração muscular?' },
    ],
    modelAnswer: [
      'Item a: não. A seleção natural favorece características que aumentam a sobrevivência e a reprodução de quem as possui. Morrer mais rápido beneficia o predador, não a presa: o animal morto deixa de se reproduzir e não transmite essa característica. Ela não poderia, portanto, ser selecionada como vantagem para a presa.',
      'Item b: actina e miosina. Na placa motora, o neurônio motor libera acetilcolina, que se liga a receptores na membrana da fibra muscular. Essa ligação gera um potencial de ação, que leva à liberação de cálcio do retículo sarcoplasmático; com o cálcio, a miosina puxa a actina e o músculo se contrai.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q13', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Girinos: apoptose entre os dedos e respiração na terra',
    prompt: 'Os anfíbios moldam seus membros pelo desenvolvimento diferencial de dedos e regiões interdigitais. Foi demonstrado que a disponibilidade de oxigênio regula a formação dos membros em girinos de Rana pirica, sendo essa formação representada esquematicamente na figura.\n(Adaptado de S. F. Ono et al., Zoological Letters, 2023.)',
    figures: [fig('bio-q13', 'Girinos no fundo da água, com membro de dedos curtos e unidos e poucos círculos pretos; girinos perto da superfície, com membro de dedos mais separados e muitos círculos pretos entre eles; e a forma adulta, em terra')],
    subItems: [
      { letter: 'a', prompt: 'Na figura, qual processo celular − que ocorre nas regiões indicadas pelos círculos pretos (●) − é responsável por moldar os membros dos girinos? Justifique a importância desse processo para a formação dos membros desses animais na forma adulta.' },
      { letter: 'b', prompt: 'Cite e explique a principal modificação respiratória para a conquista do ambiente terrestre que ocorre no processo de transformação do girino para a forma adulta em anuros.' },
    ],
    modelAnswer: [
      'Item a: apoptose, a morte celular programada. As células entre os dedos morrem de forma controlada, sem inflamação, e os dedos se separam. Com dedos individualizados, o adulto se apoia, salta e se locomove no ambiente terrestre.',
      'Item b: a troca das brânquias por pulmões. O girino capta o oxigênio dissolvido na água pelas brânquias. Na metamorfose, elas regridem e os pulmões se desenvolvem, o que permite captar o oxigênio do ar. O adulto ainda respira pela pele, que precisa ficar úmida.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q14', topicId: 'bio_codigo_genetico_sintese', subject: 'Biologia',
    topic: 'Expandir o código genético: RNAt e códons de terminação',
    prompt: 'O RNA transportador (RNAt) atua como uma ponte entre RNA mensageiro (RNAm) e os aminoácidos, sendo incorporados nas proteínas produzidas pelo ribossomo. Neste processo, o RNAt lê um códon no RNAm e traz para o ribossomo o aminoácido correspondente (um dos 20 tipos de aminoácidos normalmente encontrados em proteínas). Na tentativa de expandir artificialmente o código genético de um organismo, pesquisadores induziram-no a fabricar um RNAt reprogramado, capaz de acoplar um aminoácido sintético a um RNAt, como representado na figura. Nesse caso, o ribossomo insere o aminoácido sintético na cadeia peptídica crescente sempre que um dos códons de terminação é encontrado no RNAm.\n(Adaptado de D. Kwon, Nature, 2023.)',
    figures: [fig('bio-q14', 'À esquerda, a enzima aminoacil-RNAt sintetase liga um aminoácido sintético a um RNAt, que fica carregado. À direita, no ribossomo, esse RNAt se encaixa no códon de terminação UAG do RNAm, e o aminoácido sintético entra na cadeia peptídica crescente')],
    subItems: [
      { letter: 'a', prompt: 'Defina o que é código genético e explique por que ele é considerado degenerado (ou redundante).' },
      { letter: 'b', prompt: 'Ao expandirem o código genético da forma apresentada, o que os pesquisadores estão permitindo que aconteça com as proteínas? Considerando o código genético universal e as informações apresentadas, por que a técnica pode se limitar à incorporação de até três diferentes aminoácidos sintéticos simultaneamente?' },
    ],
    modelAnswer: [
      'Item a: é a correspondência entre os códons, trincas de bases do RNAm, e os aminoácidos da proteína. É degenerado porque um mesmo aminoácido pode ser codificado por mais de um códon: há 61 códons para 20 aminoácidos. As exceções são a metionina e o triptofano, com um códon cada. Não é ambíguo: cada códon corresponde a um só aminoácido.',
      'Item b: permitem que as proteínas incluam aminoácidos que não existem entre os 20 naturais e ganhem estruturas e funções novas. O códon de terminação, em vez de encerrar a tradução, passa a indicar o aminoácido sintético. Como só há três códons de terminação (UAA, UAG e UGA), há no máximo três códons disponíveis, um para cada aminoácido sintético. E, se os três forem usados, falta um sinal próprio para terminar a proteína.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q15', topicId: 'qui_inorganica', subject: 'Química',
    topic: 'Mercúrio no garimpo: oxirredução, hidrólise e mitigação',
    prompt: 'O garimpo artesanal de ouro é responsável por 37% da emissão global antropogênica de mercúrio, mercúrio este proveniente do processo de recuperação do ouro a partir do aquecimento da amálgama (liga metálica entre o Hg e o Au) usada para separar o ouro do solo. Conforme representado na figura, em um dos processos de contaminação do meio ambiente, o mercúrio metálico reage com o gás ozônio, formando gás oxigênio e óxido de mercúrio (processo 1). Esse óxido formado reage com a água, gerando hidróxido de mercúrio (processo 2), o qual se deposita em ambientes aquáticos e no solo, atingindo o ser humano.',
    figures: [fig('bio-q15', 'Amálgama aquecida ao fogo libera Hg⁰ em vapor e deixa Au. No ar, Hg⁰ passa a Hg²⁺ no processo 1, sob o sol, e a Hg²⁺ em gotas de água no processo 2, que caem com a chuva. O Hg⁰ também se prende a partículas e a folhas e chega ao solo')],
    subItems: [
      { letter: 'a', prompt: 'Nomeie o tipo de reação que ocorre nos processos 1 e 2 identificados na figura e escreva as respectivas equações químicas balanceadas.' },
      { letter: 'b', prompt: 'A política, a ciência e a sociedade civil têm seu papel na preservação ambiental. Oportunidades de pesquisa química para reduzir os impactos da mineração artesanal de ouro passam pelo desenvolvimento de: (1) filtros de ar e máscaras para prevenção de inalação de vapores de mercúrio; (2) ajustes do solo para evitar a absorção de mercúrio nas culturas; (3) processos químicos específicos para extrair ouro de rejeitos e (4) diagnósticos pontuais para exposição e envenenamento por mercúrio. Associe o número de cada desenvolvimento à oportunidade de pesquisa correspondente: detecção de mercúrio; mitigação de riscos; remediação; mineração sem mercúrio. Justifique sua escolha para o desenvolvimento atribuído somente à oportunidade “Mitigação de riscos”.' },
    ],
    modelAnswer: [
      'Item a: processo 1: oxirredução, pois o mercúrio passa de 0 a +2 e o ozônio se reduz: Hg + O₃ → HgO + O₂. Processo 2: hidrólise, a reação do óxido com a água, sem mudança de número de oxidação: HgO + H₂O → Hg(OH)₂.',
      'Item b: detecção de mercúrio: 4; mitigação de riscos: 1; remediação: 2; mineração sem mercúrio: 3. Mitigar é reduzir um dano sem eliminar a sua causa. Filtros e máscaras não acabam com o uso do mercúrio, mas diminuem a quantidade de vapor inalada e, com isso, o risco de intoxicação do garimpeiro.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q16', topicId: 'qui_termoquimica', subject: 'Química',
    topic: 'Balanço de calor da Terra: gelo derretido e aquecimento do oceano',
    prompt: 'De acordo com a Organização Meteorológica Mundial, a temperatura média global para julho de 2023 foi a mais alta já registrada, e este ano poderá ser o mais quente da história. Alguns cientistas afirmam que o sistema climático da Terra está fora do seu balanço energético, com um contínuo acúmulo de calor observado nas últimas décadas. Com base no texto e nas informações apresentadas na figura, responda às questões.\n\nDados: massa de água dos oceanos: 1,4 × 10²¹ kg; calor específico da água: 4180 J/kg·K; entalpia de fusão da água: 3,3 × 10⁵ J/kg; ZJ = 1 × 10²¹ J.',
    figures: [fig('bio-q16', 'Inventário de calor da Terra, 2006 a 2020: ganho total de calor de 381 ZJ, dividido em oceano 89%, terra 5%, criosfera 4% e atmosfera 2%. A figura mostra a radiação solar incidente, a radiação de saída e, na superfície, cidade, fábrica, trator, carro, navio e avião')],
    subItems: [
      { letter: 'a', prompt: 'Para o período de 2006-2020, calcule quantas toneladas de água foram acrescidas aos oceanos por conta do derretimento do gelo, considerando que este tenha sido o único evento térmico ocorrido na criosfera. Calcule o aumento da temperatura média dos oceanos, desconsiderando a água proveniente do derretimento do gelo e considerando a água do mar como sendo água pura.' },
      { letter: 'b', prompt: 'Observando a figura, explique o mecanismo e as causas que levaram ao ganho total extra de energia (381 ZJ) da Terra no período considerado.' },
    ],
    modelAnswer: [
      'Item a: criosfera: 0,04 × 381 × 10²¹ = 1,52 × 10²² J. Massa de gelo derretido: 1,52 × 10²²/(3,3 × 10⁵) ≈ 4,6 × 10¹⁶ kg = 4,6 × 10¹³ toneladas. Oceano: 0,89 × 381 × 10²¹ = 3,39 × 10²³ J. De Q = m·c·ΔT: ΔT = 3,39 × 10²³/(1,4 × 10²¹ × 4180) ≈ 0,06 K, ou 0,06 ºC.',
      'Item b: causas: queima de combustíveis fósseis em indústrias, transportes e cidades, e a atividade agropecuária, todas presentes na figura. Elas aumentam os gases de efeito estufa, como CO₂ e CH₄. Mecanismo: esses gases absorvem parte da radiação infravermelha emitida pela superfície e a reemitem em todas as direções. A radiação que sai para o espaço fica menor que a que entra do Sol, e a diferença se acumula como calor.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q17', topicId: 'qui_polaridade_geometria', subject: 'Química',
    topic: 'Extração do café: temperatura, moagem, polaridade e Kow',
    prompt: 'Uma reportagem afirma: “Se você der o mesmo grão de café a 10 baristas, você vai terminar com 10 diferentes sabores da bebida”. Mesmo que a origem dos grãos seja única, são vários os aromas (substâncias voláteis) e sabores (substâncias pouco voláteis) distintos para esta bebida. Além da composição química da matéria-prima, há outras variáveis que influenciam o processo de extração sólido-líquido na preparação do café: a temperatura, a pressão de extração, a qualidade da água, a relação entre quantidades de pó e água, o tempo de contato e o tamanho dos grãos de pó (moagem) e a vazão de água.\n\nDado: Kow = [soluto em fase orgânica] / [soluto em água].',
    figures: [fig('bio-q17', 'Concentração relativa contra o tempo, de 0 a 26 s. Substância 1, círculos brancos: máximo de 1,00 em 10 s e queda até cerca de 0,33 em 26 s. Substância 2, quadrados cinza: sobe mais devagar, com máximo de cerca de 0,95 em 22 s')],
    subItems: [
      { letter: 'a', prompt: 'Explique as alterações na intensidade do aroma e do sabor do café, quando da sua ingestão imediatamente após o preparo, em cada um dos casos a seguir: (1) utilizando água a 86 °C e 98 °C, e mantendo-se as demais variáveis constantes; e (2) variando o grau de moagem (fino e grosso). Considere que o grão de café torrado apresenta poros.' },
      { letter: 'b', prompt: 'A figura mostra como, durante a extração para preparar um café espresso, a concentração de duas substâncias voláteis varia em função do tempo. O tempo de máxima extração se relaciona diretamente com a solubilidade em água e consequentemente com atributos da substância, como polaridade da molécula e coeficiente de partição, Kow. A partir dessas informações, indique, com as palavras maior ou menor, a polaridade, a solubilidade em água e o Kow de cada substância, de modo a compará-las. Justifique sua escolha.' },
    ],
    modelAnswer: [
      'Item a: (1) a 98 °C, aroma e sabor são mais intensos: em geral, a solubilidade e a rapidez de extração aumentam com a temperatura, e mais substâncias passam para a água; a volatilização dos aromas também é maior. (2) Na moagem fina, são mais intensos que na grossa: a superfície de contato é maior e a água penetra com mais facilidade nos poros.',
      'Item b: substância 1: polaridade maior, solubilidade em água maior, Kow menor. Substância 2: polaridade menor, solubilidade menor, Kow maior. A 1 chega ao máximo em cerca de 10 s, e a 2, em cerca de 22 s: a 1 se dissolve mais depressa na água, que é polar, logo é a mais polar. Como fica mais na água que na fase orgânica, o seu Kow é o menor.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q18', topicId: 'fis_ondas_fundamentos', subject: 'Física',
    topic: 'Janela inteligente: reflexão, absorção e transmissão',
    prompt: 'À medida que as evidências da origem antropogênica do aquecimento global ficam mais claras, o desenvolvimento de tecnologias capazes de produzir trabalho sem gerar CO₂, ou que diminuam essa emissão, torna-se cada vez mais urgente. Dentro deste contexto, em 2018, pesquisadores desenvolveram uma janela inteligente que interage com a radiação eletromagnética conforme a figura. A figura evidencia, de forma simplificada, como essa janela interage com as radiações eletromagnéticas incidentes. As espessuras das setas são proporcionais às intensidades dos fenômenos que ocorrem com essas radiações.',
    figures: [fig('bio-q18', 'Janela ligada por fios a uma lâmpada acesa. Três radiações incidem com a mesma intensidade. Infravermelho: seta de reflexão grossa, de absorção média, de transmissão fina. Visível: reflexão muito fina, absorção grossa, transmissão média. Ultravioleta: reflexão grossa, absorção fina, sem seta de transmissão')],
    subItems: [
      { letter: 'a', prompt: 'Considerando que a figura represente quantitativamente o comportamento do material da janela diante das radiações incidentes, descreva esse comportamento.' },
      { letter: 'b', prompt: 'Como desenvolvedor dessa janela inteligente, você precisa apresentá-la a potenciais compradores. Levando em conta as características da janela, apresente duas aplicações e os benefícios advindos dessas aplicações, que serviriam de argumento para justificar o investimento na compra da janela inteligente.' },
    ],
    modelAnswer: [
      'Item a: as três radiações incidem com a mesma intensidade. Infravermelho: a maior parte é refletida, uma parte é absorvida e muito pouco é transmitido. Visível: quase nada é refletido; a maior parte é absorvida e uma parte considerável é transmitida. Ultravioleta: a maior parte é refletida, uma pequena parte é absorvida e nada é transmitido.',
      'Item b: 1) janelas e portas de casas e edifícios: barram o infravermelho e o ultravioleta. O ambiente esquenta menos, gasta-se menos com ar-condicionado, e a pele e os móveis ficam protegidos, sem perder a luz natural. 2) geração de energia elétrica: a janela converte parte da luz visível absorvida em eletricidade, como mostra a lâmpada acesa. É energia renovável, sem emissão de CO₂ no uso, que reduz a conta de luz.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q19', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Pedra no rim: oxalato de cálcio, supersaturação e citrato',
    prompt: 'O oxalato de cálcio em humanos está associado a calcificações benignas do tecido mamário e a pedras nos rins. Em indivíduos saudáveis, a urina é tipicamente supersaturada em oxalato de cálcio. O desenvolvimento de pedras nos rins, por outro lado, é prevenido por proteínas e pequenas moléculas contendo grupos carboxilatos.\n\nDados: oxalato: C₂O₄²⁻; citrato: C₆H₅O₇³⁻.',
    figures: [fig('bio-q19', 'Cálcio livre, em mmol/L, contra o tempo de adição, em s. Em água: sobe quase na vertical. Com oxalato 2,0 mmol/L: sobe até cerca de 0,058 perto de 1 000 s e cai a cerca de 0,025 em 2 000 s. Com oxalato 2,0 e citrato 5,0 mmol/L: sobe devagar, até cerca de 0,066 em 4 000 s, e cai a cerca de 0,05')],
    subItems: [
      { letter: 'a', prompt: 'Considerando o que se informa no texto, escreva uma equação química e a expressão da constante de equilíbrio associada, que representam a formação da pedra no rim. O texto informa que a urina é supersaturada em oxalato de cálcio; o que isso significa conceitualmente, isto é, do ponto de vista do equilíbrio químico?' },
      { letter: 'b', prompt: 'Pesquisadores avaliaram como a concentração de cálcio livre (Ca²⁺) em solução varia quando se adiciona Ca²⁺(aq) em soluções contendo oxalato de concentração 2 mmol/L e diferentes concentrações de citrato, conforme a figura. Os dados permitem inferir que o citrato pode ser um agente terapêutico na prevenção de pedra no rim. Faça uma descrição quantitativa de modo a justificar, do ponto de vista do equilíbrio químico, a afirmação sobre a função do citrato na prevenção de pedra no rim.' },
    ],
    modelAnswer: [
      'Item a: Ca²⁺(aq) + C₂O₄²⁻(aq) ⇌ CaC₂O₄(s), com K = 1/([Ca²⁺]·[C₂O₄²⁻]); o sólido não entra na expressão. Supersaturada quer dizer que há mais soluto dissolvido do que o previsto no equilíbrio: o produto [Ca²⁺]·[C₂O₄²⁻] é maior que o Kps (1/K). O sistema é instável e tende a precipitar.',
      'Item b: só com oxalato, o cálcio livre sobe até cerca de 0,058 mmol/L e cai perto de 1 000 s, quando o CaC₂O₄ começa a precipitar. Com citrato, a queda só vem perto de 4 000 s, cerca de quatro vezes mais tarde. A subida também é mais lenta, porque o citrato se liga ao Ca²⁺ e deixa menos cálcio livre: em 1 000 s, há cerca de 0,01 mmol/L. Com menos Ca²⁺, o equilíbrio se desloca menos para o sólido e a formação da pedra é retardada.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2024_bio_q20', topicId: 'qui_termoquimica', subject: 'Química',
    topic: 'Explosão em silo: combustão, fermentação e sensores',
    prompt: '“Explosão em silo no Paraná acende alerta para prevenção de acidentes em armazéns” (notícia veiculada na mídia em julho de 2023). As estatísticas para esse tipo de desastre são alarmantes no mundo todo, e não se trata apenas de negligência. Há parâmetros intrínsecos da silagem que a tornam potencialmente perigosa; portanto, devem ser muito bem controlados. Segundo um profissional que atua no controle de incêndios em silos: “Este ano a silagem pode estar muito seca, havendo maior possibilidade de fogo no silo. A combustão interna do material da silagem pode ocorrer se ele for colocado muito seco no silo. Para qualquer coisa pegar fogo são necessários três ingredientes: ...”',
    subItems: [
      { letter: 'a', prompt: 'Por que a baixa umidade favorece o incêndio num silo? Quais os três ingredientes que completariam a fala do profissional ao final do texto e qual o papel de cada um deles no fenômeno em questão?' },
      { letter: 'b', prompt: 'No silo, a fermentação dos grãos pode levar à ignição, combustão e explosão. Considerando a fermentação e a combustão, qual delas é a causa e qual delas é a consequência? Ainda considerando a fermentação e a combustão, no caso da silagem de grãos, por que é necessário usar sensores de umidade, de dióxido de carbono e de temperatura dentro do silo?' },
    ],
    modelAnswer: [
      'Item a: com pouca água, quase nenhum calor é gasto para evaporá-la, e o material atinge logo a temperatura de ignição; o fogo também se espalha mais depressa. Os três ingredientes: combustível, que é oxidado (os grãos e a sua poeira); comburente, que oxida o combustível (o O₂ do ar); e calor, a fonte de ignição, que dá a energia de ativação (uma faísca ou o próprio aquecimento interno).',
      'Item b: a fermentação é a causa, e a combustão, a consequência: a fermentação libera calor, que se acumula na massa de grãos até a ignição. O sensor de umidade avisa quando ela está alta, o que favorece fungos e bactérias e a fermentação, ou baixa demais, o que facilita o fogo. O de CO₂ acusa que a fermentação está ocorrendo, pois ela produz esse gás. O de temperatura mostra o calor acumulado e permite agir antes da ignição.',
    ],
    suggestedMinutes: 13,
  },
];

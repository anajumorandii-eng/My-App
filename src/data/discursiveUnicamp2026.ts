// Unicamp 2026, 2ª fase: o 1º dia (comum) e o 2º dia de Ciências Biológicas /
// Saúde. As respostas foram escritas para o CRIVO e conferidas com a prova
// comentada da Comvest, item por item, sem copiar o texto. Os episódios de
// Gonzaga de Sá foram conferidos na edição de 1919, em domínio público.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const PROVAS = 'https://www.comvest.unicamp.br/vest2026/F2/provas';
const fig = (nome: string, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unicamp-2026/${nome}.webp`), alt }];
const dia1 = { board: 'Unicamp / Comvest', year: 2026, sourceUrl: `${PROVAS}/2026F2redporingcn.pdf` } as const;
const bio = { board: 'Unicamp / Comvest', year: 2026, sourceUrl: `${PROVAS}/2026F2CB.pdf` } as const;

export const unicamp2026Discursive: DiscursiveQuestion[] = [
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q01', topicId: 'por_norma_culta', subject: 'Português',
    topic: 'Cupópia do Cafundó: composição de palavras e gramática do português',
    prompt: 'A cupópia é uma variedade linguística usada na comunidade quilombola do Cafundó, em Salto de Pirapora, a cerca de 150 km de São Paulo. O seu léxico tem em torno de 160 palavras, a maioria de origem africana. Essa variedade, que surgiu provavelmente no período da escravidão, funciona como um código secreto intragrupal, para marcar distância entre os seus falantes e as pessoas que não entendem esse código. (Síntese de A. Jon-And e L. Álvarez-López, Revista de Estudos da Linguagem, 2018.)\n\nPalavras simples: andaru (fogo); avero (leite); cambererá (carne); injequê (saco); nanga (roupa); ngombe (boi); obiquanga (tijolo); pepa (farinha); vava (água); visó (olho).\n\nPalavras compostas: cambererá do vava (peixe); injequê do andaru (panela); injequê do vava (nuvem); nanga do visó (óculos); ngombe de andaru (carro); obiquanga de avero (queijo); obiquanga do pepa (pão).\n\nFrases:\n• Curimei vavuro. = Trabalhei muito.\n• Ele foi cuendar orofim lá no sengue. = Ele foi pegar lenha lá no mato.\n• O vimbundo está cupopiando. = O homem preto está falando.\n• O cafombe cuendou da ambara. = O homem branco veio da cidade.\n• Ele cuendou no ngombe de andaru. = Ele foi embora no carro.\n• O cumbe já estava cuendando. = O sol já estava se pondo.\n(Exemplos adaptados de C. Vogt e P. Fry, Ciência e Cultura, 2005.)',
    subItems: [
      { letter: 'a', prompt: 'Descreva e exemplifique o mecanismo linguístico que permite expandir o vocabulário da cupópia e mantê-la como um código secreto intragrupal.' },
      { letter: 'b', prompt: 'Identifique e exemplifique duas características gramaticais do português presentes nas frases da cupópia.' },
    ],
    modelAnswer: [
      'Item a: é a composição: dois substantivos simples, ligados por “de” ou “do”, formam um nome novo. De ngombe (boi) e andaru (fogo) sai ngombe de andaru, “boi de fogo”, que quer dizer carro. Assim, poucas palavras bastam para nomear muita coisa. O sentido do composto é figurado, não a soma literal das partes. Por isso, quem é de fora não chega a “carro” mesmo que conheça “boi” e “fogo”, e o código continua secreto.',
      'Item b: 1) flexão de verbos no pretérito perfeito, como em “curimei” e “cuendou”. 2) locução com estar + gerúndio, como em “está cupopiando”. Também valem: ir + infinitivo (“foi cuendar”), artigo definido antes do nome (“o vimbundo”), pronome pessoal sujeito (“ele”), preposição contraída com artigo (“no sengue”, “da ambara”) e a ordem sujeito, verbo e complemento (“Ele foi cuendar orofim”).',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q02', topicId: 'por_texto', subject: 'Português',
    topic: 'Tira de May Solimar e “ginecropolítica”: medo e formação de palavras',
    prompt: 'Texto 1: tira de May Solimar, publicada em seu perfil no Instagram em novembro de 2024. A arte está no caderno oficial, no link da fonte; segue a descrição.\nQuadrinhos 1 a 5: à noite, uma mulher de blusa amarela anda sozinha por um lugar vazio, em tons de cinza. Aparecem passos, o braço que ela cruza à frente do corpo e o seu olhar preocupado. Ao longe, outra figura vem em sua direção, como um vulto escuro, sem traços que a identifiquem.\nQuadrinhos 6 a 8: os olhos das duas se encontram; a figura também é uma mulher. As duas pensam, no mesmo balão: “Nossa, ainda bem. É uma mulher.” No último quadrinho, com os rostos relaxados e o fundo claro, lê-se: “Aquele alívio de ver uma mulher que só outra mulher entende.”\n\nTexto 2: em artigo intitulado “Ginecropolítica”, Marcia Tiburi conta que a escritora Margaret Atwood perguntou a um amigo o que os homens temiam nas mulheres e ouviu que eles tinham medo de que elas rissem deles. Ao perguntar a um grupo de mulheres o que temiam nos homens, ouviu que elas tinham medo de serem mortas por eles. (Resumo de M. Tiburi, revista Cult.)',
    subItems: [
      { letter: 'a', prompt: 'Do ponto de vista das personagens retratadas, o texto 1 se divide em dois momentos. Quais são eles? Que recursos verbais e não verbais são explorados para demarcá-los?' },
      { letter: 'b', prompt: 'Explique a formação e o sentido de ginecropolítica, que intitula o texto 2. Que relação essa palavra estabelece com o conteúdo dos dois textos?' },
    ],
    modelAnswer: [
      'Item a: o primeiro momento (quadrinhos 1 a 5) é de medo; o segundo (6 a 8), de alívio, quando cada uma descobre que a outra também é mulher. O medo aparece só em recursos não verbais: o braço que protege o corpo, o olhar preocupado e a outra figura reduzida a um vulto. O alívio une imagem e palavra: os olhares que se reconhecem, os rostos e corpos relaxados, o balão com “Nossa, ainda bem. É uma mulher.” e a legenda final, que fala em “alívio”.',
      'Item b: a palavra junta gine- (mulher) a necropolítica, que já reúne necro- (morte) e política. Nomeia, portanto, as estruturas, políticas e atitudes que expõem as mulheres à violência e à morte. A relação com os textos é direta: a mulher da tira teme quem se aproxima até saber que não é um homem, e as entrevistadas do texto 2 dizem ter medo de serem mortas por homens. Os dois mostram o medo da violência masculina como parte da vida das mulheres.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q03', topicId: 'por_lit_modernismo', subject: 'Português',
    topic: 'Vida e morte de M. J. Gonzaga de Sá: origem social, passado e futuro',
    prompt: '“Penetramos na sala contígua, onde parei um bocado, a ver os retratos de família. O Mestre não rompera com a tradição, que os quer na sala de visitas. Aí os tinha, e não no seu gabinete de trabalho. Havia uma galeria de mais de seis veneráveis retratos de homens de outros tempos, agaloados, uns, e cheios de veneras, todos; e de algumas senhoras. Sem bigodes, de barba em colar, com um olhar imperioso e sobrecenho carregado, um deles me pareceu que ia erguer o braço de sob a moldura dourada, para sublinhar uma ordem que me dizia respeito. Cri que ia ordenar: metam-lhe o bacalhau.”\n(Lima Barreto. Vida e morte de M. J. Gonzaga de Sá, 1919.)\n\nagaloado: que tem a farda guarnecida de galões, distintivos dourados nos ombros. venera: medalha. bacalhau: chicote, açoite.',
    subItems: [
      { letter: 'a', prompt: 'A partir desse excerto e da leitura da obra, indique a origem social de Gonzaga de Sá e de Augusto Machado. Justifique sua resposta com base no excerto.' },
      { letter: 'b', prompt: 'Que percepção cada personagem exprime em relação ao passado ou ao futuro do Brasil? Recupere dois episódios do romance que fundamentem sua resposta, sendo um para cada personagem.' },
    ],
    modelAnswer: [
      'Item a: Gonzaga de Sá, o “Mestre”, vem de família tradicional e prestigiada, ligada à fundação do Rio de Janeiro. Os “veneráveis retratos” de homens com farda de galões e medalhas mostram antepassados com poder e condecorações. Augusto Machado, o narrador, é um homem negro, descendente de escravizados, e trabalha como funcionário público. Por isso ele se vê no lugar de quem receberia a ordem do retratado, “metam-lhe o bacalhau”, isto é, o açoite.',
      'Item b: Gonzaga de Sá tem apego ao passado e uma visão conciliadora do futuro. No jantar em sua casa, ele e a irmã, D. Escolástica, relembram com gosto a ópera do teatro Provisório, no tempo do Império. Machado olha o passado com crítica e o futuro com pessimismo. No velório de Romualdo, ele observa o filho do morto, Aleixo Manuel, menino negro e inteligente, e prevê que nem o estudo o livraria do preconceito. Outro episódio possível para Gonzaga: ele cria o afilhado Aleixo e, com esperança, diz que há de “fazê-lo gente”.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q04', topicId: 'por_lit_contemporanea', subject: 'Português',
    topic: 'Conceição Evaristo, “Ana Davenga”: corpo-mulher-negra e ponto de vista',
    prompt: 'Texto 1: em artigo sobre literatura negra, Conceição Evaristo pensa sobre a própria escrita e afirma a “presença de uma vertente negra feminina” na literatura afro-brasileira. Diz que não se desvencilha de um “corpo-mulher-negra em vivência” e que, por ser esse “o meu corpo, e não outro”, viveu e vive experiências que um corpo não negro, não mulher, jamais experimentaria. (Scripta, 2009.)\n\nTexto 2: “[...] Ana Davenga reconhecera a batida. Ela não havia confundido a senha. O toque prenúncio de samba ou de macumba estava a dizer que tudo estava bem. [...] Davenga não estava ali. Os homens rodearam Ana com cuidado, e as mulheres também. Era preciso cuidado. [...] Todos haviam aprendido a olhar Ana Davenga. Olhavam a mulher buscando não perceber a vida e as delícias que explodiam por todo o seu corpo.” (C. Evaristo. “Ana Davenga”. Olhos d’água, 2016.)',
    subItems: [
      { letter: 'a', prompt: 'A partir da leitura do texto 1, identifique e reconte dois episódios de vivência do “corpo-mulher-negra” no conto “Ana Davenga”.' },
      { letter: 'b', prompt: 'Considere o conceito de “corpo-mulher-negra em vivência”, apresentado no texto 1. Com base nisso, identifique os dois pontos de vista adotados pelo narrador no texto 2. Justifique sua resposta com base no excerto do conto.' },
    ],
    modelAnswer: [
      'Item a: 1) Ana conhece Davenga numa roda de samba, onde dança. Ele se encanta com o corpo dela em movimento, os dois passam a viver juntos no barraco e ela escolhe usar o nome dele. É o corpo como prazer, afeto e cultura. 2) No fim, depois da primeira festa de aniversário de sua vida, preparada por Davenga, a polícia invade o quarto. Grávida, ela protege o ventre com as mãos e morre baleada na cama com ele. É o corpo exposto à violência do Estado.',
      'Item b: o primeiro ponto de vista é o de Ana: o narrador entra na consciência dela, que “reconhecera a batida” e “não havia confundido a senha”; sabemos o que ela percebe e sente. O segundo é o dos homens e das mulheres em volta: ela passa a ser vista de fora, em “haviam aprendido a olhar Ana Davenga” e “olhavam a mulher buscando não perceber a vida e as delícias” de seu corpo. Um mostra o corpo que vive; o outro, o corpo que os demais olham.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q05', topicId: 'por_texto', subject: 'Português',
    topic: 'Banzeiro: personificação e definição jornalística',
    prompt: 'I) “Banzeiro é como o povo do Xingu chama o território de brabeza do rio. É onde com sorte se pode passar, com azar não. É um lugar de perigo entre o de onde se veio e o aonde se quer chegar. Quem rema espera o banzeiro recolher suas garras ou amainar. E silencia porque o barco pode ser virado ou puxado para baixo de repente. Silencia para não acordar a raiva do rio. Não há sinônimos para banzeiro.” (Adaptado de E. Brum, El País, 5/11/2021.)\n\nII) “Banzeiro” é um termo regionalizado que se utiliza para destacar ou descrever quando o rio se movimenta e causa ondulações na água. (Adaptado de D. Oliveira, Portal Amazônia, 15/7/2022.)',
    subItems: [
      { letter: 'a', prompt: 'O excerto I usa a personificação para atribuir características humanas ao fenômeno do “banzeiro”. Identifique duas dessas características e justifique como elas contribuem para personificar o rio.' },
      { letter: 'b', prompt: 'O excerto I e o excerto II definem “banzeiro” de formas diferentes. Considerando o objetivo de cada texto, argumente por que a definição do excerto II é mais adequada para o gênero notícia jornalística.' },
    ],
    modelAnswer: [
      'Item a: a “brabeza” e a “raiva”. São estados de humor de pessoas; atribuídos ao rio, fazem dele alguém que se irrita com quem o atravessa e pode ser acordado pelo barulho. Por isso o remador se cala, como diante de alguém perigoso. As “garras”, que ele estende e recolhe, reforçam a ideia de um ser com vontade própria, capaz de atacar.',
      'Item b: o excerto I quer transmitir a experiência de quem vive no Xingu; usa linguagem figurada e chega a dizer que a palavra não tem sinônimo. O excerto II quer informar: usa linguagem denotativa, diz o que o fenômeno é (movimento do rio que ondula a água) e avisa que o termo é regional. A notícia precisa ser clara e objetiva para um público amplo, que talvez nunca tenha ouvido a palavra. A segunda definição faz isso sem ambiguidade.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q06', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Dois-pontos e coordenação: a vida como “corre”',
    prompt: '“Patrícia Xavier nasceu em 1984, na periferia Sul de São Paulo, onde ela ainda vive. É uma mulher negra, mãe solo de três filhos e empreendedora: faz bolos e doces para festas, dá aulas online de confeitaria, participa de feiras para promover seu trabalho e se conectar com outras mulheres empreendedoras. Sua vida é um incessante “corre” – uma palavra que, como poucas, fornece uma chave de acesso ao cotidiano da maioria dos brasileiros. Para tantos de nós, vida e corre se confundem. Corre e sonho também costumam andar juntos.”\n(Adaptado de J. H. Bortoluci, Piauí, maio de 2025.)',
    subItems: [
      { letter: 'a', prompt: 'No texto, que sinal de pontuação é usado para introduzir uma sequência de orações que caracterizam o empreendedorismo da personagem? Qual a relação de sentido que esse uso estabelece entre as duas partes do período?' },
      { letter: 'b', prompt: 'Explique como a escolha sintática de orações coordenadas contribui para a construção do sentido da palavra “corre” empregada pelo autor no texto.' },
    ],
    modelAnswer: [
      'Item a: os dois-pontos. A relação é de especificação: a primeira parte afirma que ela é “empreendedora” e a segunda detalha o que isso quer dizer, com as ações que ela realiza (faz bolos, dá aulas, participa de feiras). O que vem depois explica e comprova a palavra que vem antes.',
      'Item b: as orações “faz bolos e doces”, “dá aulas” e “participa de feiras” vêm lado a lado, separadas por vírgulas, sem que uma dependa da outra. Essa enumeração acumula tarefas e acelera o ritmo da frase, como se uma atividade começasse logo depois da outra. A sintaxe imita, assim, a rotina de muitas ocupações e sem pausa que a palavra “corre” resume.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q07', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Technochauvinism: algoritmo e notas escolares no Reino Unido',
    prompt: 'Leia os textos a seguir e responda em português.\n\nTexto 1: “Case: In 2020, due to Covid-19, the UK Education Ministry decided to standardize students’ final grades through a computerized system instead of relying solely on teacher-assessed grades.\nTool: Teachers were asked to rank students within each subject based on the estimated grades supplied by those same teachers. Then, an algorithm assigned students’ final grades by looking at student rankings, among other criteria.\nConsequences: Thousands of pupils received grades lower than they had anticipated and the whole issue turned into a public scandal.\nReasons: Government officials argued that basing grades on teacher estimates alone would damage the credibility of that year’s results compared to previous years’ results.” (A. Ponce del Castillo (ed.). Artificial intelligence, labour and society, 2024.)\n\nTexto 2: “Technochauvinism is a kind of bias that considers computational solutions superior to all others. It follows the misleading notion that ‘computers make neutral decisions because they are based on math’. But mathematical fairness and social fairness are different systems of logic, and computers can only calculate the former.” (Adaptado de M. Broussard. More than a glitch, 2023.)',
    subItems: [
      { letter: 'a', prompt: 'Indique um agente humano e o agente não humano envolvidos no texto 1. Descreva as ações desempenhadas por eles.' },
      { letter: 'b', prompt: 'A partir do texto 2, descreva o conceito de tecnochauvinismo. Em seguida, justifique por que o argumento apresentado pelas autoridades governamentais no texto 1 pode ser considerado um exemplo desse conceito.' },
    ],
    modelAnswer: [
      'Item a: agente humano: os professores, que estimaram as notas e, com base nelas, classificaram os estudantes em cada disciplina. Agente não humano: o algoritmo, que atribuiu as notas finais a partir dessa classificação e de outros critérios.',
      'Item b: tecnochauvinismo é o viés de achar que a solução computacional é sempre superior às outras. Apoia-se na ideia enganosa de que o computador é neutro por usar matemática, embora ele só calcule a justiça matemática, e não a social. As autoridades disseram que usar apenas as estimativas dos professores prejudicaria a credibilidade dos resultados. Ao confiar mais no algoritmo do que na avaliação de quem conhecia os alunos, trataram a máquina como superior ao julgamento humano; milhares receberam notas menores que as esperadas.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q08', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Tamara Klink e o Sardinha 2: empuxo e metáfora',
    prompt: 'Leia os textos a seguir e responda em português.\n\nTamara Klink is a 28-year-old Brazilian sailor who, on her own, crossed the North Atlantic and spent 8 months in the Arctic ice. She sailed aboard her ten-meter sailboat “Sardinha 2”, towards Greenland.\n\nTexto 1: “This is the boat that allowed me to go beyond death. She made me feel miserable for knowing so little and yet taught me to embrace the freedom of being a beginner.” (Adaptado de unesco.org.)\n\nTexto 2: “A simple promenade can become dangerous if a bear appears, if I misread the sea ice. But I also find immense freedom as I am the sole artist and listener, people and prefect of my little floating city. I am aware my life is vulnerable. I have a lot to learn, but as I finish this text, I have the feeling that I couldn’t be happier.” (Adaptado de un-glaciers.org.)',
    subItems: [
      { letter: 'a', prompt: 'Considere que veleiros como o “Sardinha 2” possuem, aproximadamente, uma massa de 600 kg para cada metro do seu comprimento. Dessa forma, utilizando os dados do texto, calcule o módulo do empuxo (E) necessário para manter o veleiro flutuando na superfície do mar. Dado: g = 10 m/s².' },
      { letter: 'b', prompt: 'Descreva os dois lados do vínculo existente entre a autora e o barco no texto 1. Em seguida, descreva, de acordo com o texto 2, a metáfora usada pela autora para se referir ao barco.' },
    ],
    modelAnswer: [
      'Item a: o barco tem 10 m (“ten-meter sailboat”), logo m = 600 × 10 = 6 000 kg. Parado na superfície, ele está em equilíbrio, e o empuxo tem o mesmo módulo do peso: E = mg = 6 000 × 10 = 60 000 N = 6 × 10⁴ N.',
      'Item b: de um lado, o barco fez com que ela se sentisse mal por saber tão pouco: é a vulnerabilidade. De outro, ensinou-lhe a aceitar a liberdade de ser iniciante. No texto 2, o barco é a sua “pequena cidade flutuante”: sozinha a bordo, ela é a única artista e a única ouvinte, a população e a prefeita. A metáfora une solidão e autonomia.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q09', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Fármacos na água: degradação e migração do salmão',
    prompt: 'Para prever, regular e compreender os riscos que os produtos farmacêuticos representam para o meio ambiente, é importante determinar seu destino e abundância após sua entrada nesse local. Eles são introduzidos principalmente por meio do descarte de efluentes de estações de tratamento de águas residuais municipais e/ou efluentes hospitalares.',
    subItems: [
      { letter: 'a', prompt: 'Explique duas possíveis formas de degradação que os produtos farmacêuticos podem sofrer no ambiente que reduzem sua concentração ou promovem sua eliminação, evitando, assim, que estejam presentes na água tratada para consumo humano ou nas águas subterrâneas, onde poderiam ser absorvidos por organismos.' },
      { letter: 'b', prompt: 'Comprovou-se que a contaminação das águas por clobazam, um fármaco ansiolítico, influencia o comportamento e a migração de salmões-do-atlântico juvenis (Salmo salar) do Rio Dal, na Suécia, ao Mar Báltico, em um trecho de aproximadamente 28 km: “Os salmões expostos ao clobazam tiveram maior probabilidade de completar sua migração para o mar e passaram por barreiras artificiais, como represas hidrelétricas, mais rapidamente que os peixes que não foram expostos ao fármaco”, segundo evidências do estudo de J. A. Brand e colaboradores (Science, abril de 2025). Considerando o relato desse estudo, do ponto de vista ambiental, cite e explique um aspecto positivo para a população de salmões-do-atlântico e um aspecto negativo para o ecossistema.' },
    ],
    modelAnswer: [
      'Item a: 1) fotólise: a molécula absorve radiação ultravioleta do Sol e suas ligações se rompem. 2) biodegradação: bactérias, fungos ou plantas usam enzimas para metabolizar o fármaco em substâncias mais simples. Também valem a hidrólise (reação com a água, influenciada por pH e temperatura), a oxidação por oxigênio ou ozônio e a decomposição pelo calor. A banca aceita ainda a adsorção em argila ou matéria orgânica, que retira o fármaco da água sem quebrar a molécula.',
      'Item b: positivo: como mais jovens vencem as represas, e mais rápido, mais peixes chegam ao mar, completam o desenvolvimento e podem voltar para se reproduzir; a população tende a crescer. Negativo: o salmão é presa e predador nas teias alimentares. Se passa em maior número e mais depressa, muda a oferta de alimento e a predação nos trechos do percurso e pode desequilibrar outras populações.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...dia1, id: 'disc_unicamp_2026_d1_q10', topicId: 'qui_organica_fundamentos', subject: 'Química',
    topic: 'Gordura saturada e insaturada: o rótulo “alto em”',
    prompt: 'A capacidade de ler e compreender as informações apresentadas nos rótulos de alimentos e bebidas é fundamental para que o cidadão possa fazer suas escolhas alimentares com autonomia e consciência.\n\nTexto 1: “Em um frasco de maionese pode estar lá ‘alto em gorduras saturadas’, mas é importante que o consumidor saiba que esse ‘alto em’ é naquela medida de 100 g, ou no volume líquido de 100 mL. Gente, uma colher de sopa de maionese tem 12 g, então para a gente chegar nesse ‘alto em’, a gente teria que consumir oito colheres de sopa (diárias) de maionese”, disse uma influenciadora que tem quase um milhão de seguidores. (Adaptado de O Joio e O Trigo.)\n\nTexto 2: “As empresas de alimentos criam um ambiente que estimula o consumo excessivo de comida, por meio de publicidade, marketing indireto, brindes, redes sociais [...]. A indústria de alimentos adotou métodos da indústria tabagista, semeando dúvidas sobre pesquisas e recrutando influenciadores”, disse nutricionista e autoridade em política alimentar nos EUA. (Adaptado de BBC.)',
    subItems: [
      { letter: 'a', prompt: 'No texto 1, consta a informação de que a maionese é um produto considerado “alto em gorduras saturadas”. Explique o que é gordura saturada e insaturada, apresentando em sua resposta uma estrutura molecular genérica para cada uma dessas gorduras, de modo a diferenciá-las do ponto de vista químico.' },
      { letter: 'b', prompt: 'Enquanto o texto 1 sugere um determinado raciocínio, o texto 2 nos alerta para a necessidade de fazermos uma reflexão crítica sobre as informações que nos chegam diariamente. A partir disso, explique por que a interpretação do “alto em” apresentada no texto 1 é preocupante e imprecisa para quem busca uma alimentação saudável e balanceada. E, do ponto de vista de uma alimentação saudável e balanceada, exemplifique duas funções da gordura no organismo.' },
    ],
    modelAnswer: [
      'Item a: gorduras são triglicerídeos, ésteres de glicerol com três ácidos graxos de cadeia longa. Na saturada, as cadeias só têm ligações simples entre carbonos; na insaturada, há ao menos uma dupla C=C. Estrutura geral: CH₂(OCOR)–CH(OCOR)–CH₂(OCOR). Saturada: R = –(CH₂)ₙ–CH₃. Insaturada: R = –(CH₂)ₓ–CH=CH–(CH₂)ᵧ–CH₃ em pelo menos uma das cadeias.',
      'Item b: “alto em” indica a concentração de gordura saturada no produto, e não uma quantidade que só faria mal depois de oito colheres. Qualquer porção de maionese já é rica nessa gordura, e ela se soma à dos outros alimentos do dia, que a fala ignora. O raciocínio leva a pessoa a desprezar o alerta, e o texto 2 lembra que influenciadores podem servir à indústria. Funções da gordura: reserva de energia e formação das membranas celulares. Também valem isolamento térmico, proteção de órgãos, síntese de hormônios esteroides e absorção das vitaminas A, D, E e K.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q01', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'Manila, Potosí e a prata: início da globalização',
    prompt: 'Em 1571, a fundação de Manila pelos espanhóis mudou o ritmo do comércio global. O assentamento logo se tornou uma metrópole e um importante ponto de conexão entre a Ásia e as Américas. Os bens, como especiarias e seda, começaram a se mover pelo Pacífico sem passar primeiro pela Europa. A prata era um dos bens que não pagava tributos nessa rota. A mina de Potosí, nos Andes, na atual Bolívia, mostrou ser a maior descoberta de jazida de prata da história, respondendo por mais da metade da produção global durante mais de um século. Mas não foi só na Europa que a fase áurea despontou. Grandes programas de construções foram empreendidos pelo mundo otomano, dos Bálcãs ao Norte da África. Na Índia, construíram o Taj Mahal. A glória da Europa e da Índia ocorreu às custas das Américas.\n(Adaptado de P. Frankopan. O coração do mundo, 2019.)',
    figures: fig('bio-q01', 'Mapa-múndi com cinco letras: A no oeste da América do Sul, B na península Ibérica, C entre o sudeste da Europa e a Ásia Menor, D no sudoeste da Índia e E no arquipélago a leste do Sudeste Asiático'),
    subItems: [
      { letter: 'a', prompt: 'As marcações A, B, C, D e E, no mapa, remetem a localidades importantes para a compreensão do contexto descrito no século XVI. Identifique, para cada letra, as seguintes localidades: Calicute, Istambul, Manila, Madri e Potosí. Em seguida, responda: por que Manila tornou-se estratégica para o comércio da prata pelos espanhóis? Exemplifique como o ritmo do comércio global se alterou depois de sua fundação.' },
      { letter: 'b', prompt: 'Explique a afirmação de Frankopan de que a “glória da Europa e da Índia ocorreu às custas das Américas”, relacionando-a com o início da globalização dos mercados.' },
    ],
    modelAnswer: [
      'Item a: A: Potosí; B: Madri; C: Istambul; D: Calicute; E: Manila. Manila ligava a América à Ásia pelo Pacífico: a prata de Potosí ia direto para o mercado asiático, sem passar pela Europa e sem pagar tributos nessa rota. Com isso, as trocas ficaram mais rápidas: sedas e especiarias orientais passaram a chegar à América em troca da prata, antes de qualquer escala europeia.',
      'Item b: no mercantilismo, a riqueza vinha do acúmulo de metais preciosos. Prata e ouro extraídos da América, com trabalho forçado de indígenas e africanos, enriqueceram as monarquias europeias e, pagos por seda, especiarias e tecidos, também os reinos orientais, que ergueram obras como o Taj Mahal. É o início da globalização porque, pela primeira vez, América, Europa, África e Ásia ficaram ligadas numa mesma rede de circulação de produtos e pessoas, de forma desigual: a América fornecia a riqueza e sofria a exploração.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q02', topicId: 'his_republica_liberal_atual', subject: 'História',
    topic: 'Violência escolar no Brasil: leitura de gráficos e contexto',
    prompt: 'O Brasil enfrenta novo cenário de violência em instituições de ensino, marcado por uma escalada nos casos de agressões na comunidade escolar e pelos ataques a essas instituições. Dados da Secretaria da Educação do Estado de São Paulo mostram que, entre 2019 e 2023, o número de ocorrências relacionadas ao sofrimento psíquico de alunos da rede estadual pulou de 117 para 3,1 mil. Outros dados referentes a essa violência são apresentados nos gráficos.\n(Adaptado de C. Queiroz, Revista Fapesp, n. 350, abril de 2025.)',
    figures: fig('bio-q02', 'Dois gráficos. Pessoas atendidas por violência no ambiente escolar: 3.771 em 2013, 3.746, 3.880, 4.250, 5.647, 6.242, 7.100 em 2019, 1.710 em 2020, 2.282 em 2021, 9.240 em 2022 e 13.117 em 2023. Ataques em escolas: de 0 a 2 por ano entre 2001 e 2018, 4 em 2019, 0 em 2020, 2 em 2021, 10 em 2022, 15 em 2023 e 2 em 2024'),
    subItems: [
      { letter: 'a', prompt: 'O crescimento de 117 para 3,1 mil casos de sofrimento psíquico nas escolas paulistas, entre 2019 e 2023, aponta para a existência de um problema a ser discutido pela sociedade. Cite e explique dois exemplos de sofrimento psíquico entre estudantes no ambiente escolar.' },
      { letter: 'b', prompt: 'Descreva o que os gráficos informam sobre a violência escolar em três períodos (até 2019, 2020−2021 e depois de 2022). O que aconteceu no Brasil nos mesmos períodos? Em seguida, relacione os processos sociais e políticos à evolução dos números apresentados.' },
    ],
    modelAnswer: [
      'Item a: 1) depressão, que pode surgir do bullying e de agressões motivadas por preconceito de raça, gênero, sexualidade ou deficiência, com isolamento e perda de interesse. 2) ansiedade, ligada à cobrança por desempenho e à comparação com padrões de corpo e de vida nas redes sociais, que pode aparecer como crises, faltas e até automutilação.',
      'Item b: até 2019, os atendimentos sobem de 3.771 para 7.100 e os ataques, antes esporádicos, chegam a 4. É um período de polarização política e de maior circulação de discursos de ódio nas redes, sobretudo a partir da eleição de 2018. Em 2020 e 2021, os números caem (1.710 e 2.282 atendimentos; 0 e 2 ataques), porque a pandemia de covid-19 fechou as escolas. De 2022 em diante vêm os recordes (13.117 atendimentos e 15 ataques em 2023): as aulas presenciais voltaram com os efeitos do isolamento, a desigualdade agravada e comunidades extremistas ativas na internet. Em 2024, os ataques caem para 2.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q03', topicId: 'mat_aritmetica_proporcionalidade', subject: 'Matemática',
    topic: 'Bets: odds britânicas e decimais',
    prompt: 'A grande maioria de quem aposta em sites esportivos inevitavelmente vai perder dinheiro se continuar apostando. É só uma questão de tempo. (Adaptado de D. Gallas, BBC News, 30/11/2024.)\n\nPara entender as bets, primeiro é preciso entender o que são as odds. As odds expressam quanto cada apostador ganhará caso sua aposta seja vencedora e podem ser expressas no formato decimal ou no formato britânico.\n• Uma odd britânica de 7|4 indica que, para cada 4 reais apostados, o apostador terá um retorno de 7 reais, além dos 4 reais apostados, em caso de acerto. Ou seja, o retorno total será de 11 reais.\n• Uma odd decimal de 2,75 indica que o retorno total será 2,75 vezes o valor apostado. Ou seja: uma aposta de 4 reais que é vencedora com essa odd dá um retorno total de 11 reais.\nCaso a aposta seja perdedora, o jogador perde todo o valor apostado.',
    subItems: [
      { letter: 'a', prompt: 'O site ComBet apresenta suas odds na forma britânica e o site BetCamp apresenta suas odds como decimais. Para um mesmo jogo, a odd correspondente à vitória de um time é de 5|3 na ComBet e de 1,5 na BetCamp. Qual dos sites está pagando mais pela vitória do time? Justifique.' },
      { letter: 'b', prompt: 'Uma pessoa fez 10 apostas de 100 reais cada em eventos cujas odds decimais são todas iguais a 1,1. Das dez apostas, ganhou em 9. Ela teve lucro ou prejuízo? De quanto? Justifique.' },
    ],
    modelAnswer: [
      'Item a: a ComBet. A odd 5|3 devolve 5 + 3 = 8 reais para cada 3 apostados, ou seja, 8/3 ≈ 2,67 vezes o valor. A BetCamp devolve só 1,5 vez. Como 2,67 > 1,5, a ComBet paga mais.',
      'Item b: apostou 10 × 100 = R$ 1.000. Cada vitória devolve 100 × 1,1 = R$ 110; nove vitórias devolvem R$ 990. Teve prejuízo de 1.000 − 990 = R$ 10, mesmo acertando 90% das apostas.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q04', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Parábola, foco e reta diretriz: triângulo equilátero',
    prompt: 'Considere o gráfico da parábola y = x²/4, a reta r dada por y = −1 e o ponto A = (0, 1). Seja P um ponto qualquer da parábola e Q o ponto de interseção da reta r com uma reta perpendicular à reta r que passa pelo ponto P.',
    subItems: [
      { letter: 'a', prompt: 'Mostre que a distância entre P e A é igual à distância entre P e Q.' },
      { letter: 'b', prompt: 'Encontre o(s) ponto(s) P tais que o triângulo APQ é equilátero.' },
    ],
    modelAnswer: [
      'Item a: P = (x, x²/4) e Q = (x, −1), pois a perpendicular a r é vertical. Então PQ = x²/4 + 1. E PA² = x² + (x²/4 − 1)² = x² + x⁴/16 − x²/2 + 1 = x⁴/16 + x²/2 + 1 = (x²/4 + 1)². Como x²/4 + 1 > 0, PA = x²/4 + 1 = PQ.',
      'Item b: já temos PA = PQ; falta AQ = PQ. AQ² = x² + (1 + 1)² = x² + 4 e PQ² = (x²/4 + 1)² = (x² + 4)²/16. Igualando, (x² + 4)² = 16(x² + 4). Como x² + 4 ≠ 0, x² + 4 = 16, x² = 12 e x = ±2√3. Em ambos, y = 12/4 = 3. Os pontos são P = (2√3, 3) e P = (−2√3, 3), com lado 4.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q05', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Praça de São Pedro: área do losango e perímetro da oval',
    prompt: 'Na arquitetura, uma “oval” é uma figura formada por dois pares de arcos de circunferência com raios distintos. Esses arcos se conectam nos pontos de tangência entre as circunferências.\n\nA Praça de São Pedro, no Vaticano, concebida pelo artista italiano Gian Lorenzo Bernini, é um exemplo notável do uso desse formato na arquitetura. As duas circunferências menores têm o mesmo raio, e o mesmo acontece com as duas circunferências maiores. Os centros das duas circunferências menores (pontos B e D) distam 65 metros um do outro, e o centro de uma circunferência está contido na outra circunferência, e vice-versa. Os centros das circunferências maiores (pontos A e C), por sua vez, estão posicionados nas interseções das circunferências menores, conforme ilustrado na imagem. Os centros das quatro circunferências formam um losango ABCD.',
    figures: fig('bio-q05', 'Oval vermelha formada por arcos de duas circunferências menores, de centros D (acima) e B (abaixo), e de duas maiores, de centros A (à esquerda) e C (à direita); quadradinhos marcam os quatro pontos de tangência'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a área do losango ABCD.' },
      { letter: 'b', prompt: 'Calcule o perímetro da oval (curva em vermelho na imagem).' },
    ],
    modelAnswer: [
      'Item a: cada circunferência menor passa pelo centro da outra, logo o raio menor é r = BD = 65 m. A e C estão nas duas circunferências, então AB = BC = CD = DA = 65 m. A diagonal BD divide o losango em dois triângulos equiláteros de lado 65: área = 2 × 65²√3/4 = 4 225√3/2 ≈ 3 659 m².',
      'Item b: no ponto de tangência T, os centros A e D e o ponto T ficam alinhados: R = AD + DT = 65 + 65 = 130 m. No losango, os ângulos em A e C medem 60º e em B e D, 120º. A oval tem dois arcos de 60º com R = 130 m e dois arcos de 120º com r = 65 m. Perímetro = 2 × (1/6)(2π × 130) + 2 × (1/3)(2π × 65) = 260π/3 + 260π/3 = 520π/3 ≈ 545 m.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q06', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Sistema linear com coeficientes logarítmicos',
    prompt: 'Sejam b e d números positivos distintos de 1 e considere o sistema linear nas variáveis x e y:\n\n(log_b 2) x + (log₄ b) y = k\n(log_d 4) x + (log₂ d) y = 0\n\nNotação: log_b 2 é o logaritmo de 2 na base b; log_d 4 é o logaritmo de 4 na base d.',
    subItems: [
      { letter: 'a', prompt: 'Para k = 1, b = 2 e d = 4, determine x e y.' },
      { letter: 'b', prompt: 'Para k = 0, determine para quais valores de b e d o sistema admite infinitas soluções.' },
    ],
    modelAnswer: [
      'Item a: log₂ 2 = 1, log₄ 2 = 1/2, log₄ 4 = 1 e log₂ 4 = 2. O sistema fica x + y/2 = 1 e x + 2y = 0. Da segunda, x = −2y; na primeira, −2y + y/2 = 1, logo y = −2/3 e x = 4/3.',
      'Item b: com k = 0 o sistema é homogêneo e tem infinitas soluções quando o determinante é zero: (log_b 2)(log₂ d) = (log₄ b)(log_d 4). Seja β = log₂ b e δ = log₂ d, ambos não nulos. Então log_b 2 = 1/β, log₄ b = β/2 e log_d 4 = 2/δ. A condição vira δ/β = β/δ, isto é, δ² = β². Se δ = β, d = b; se δ = −β, d = 1/b. Resposta: b = d ou b = 1/d, com b e d positivos e diferentes de 1.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q07', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Cigarro eletrônico: neurônios, neuroplasticidade e saliva',
    prompt: 'Medidas para proteger as crianças e os jovens dos cigarros eletrônicos são necessárias. No Brasil, a Agência Nacional de Vigilância Sanitária proíbe a comercialização, a importação e a propaganda de todos os tipos de dispositivos eletrônicos para fumar, seja com nicotina ou não. A nicotina causa dependência, podendo influenciar negativamente o desenvolvimento cerebral de crianças e adolescentes, impactando o aprendizado, a memória e a saúde mental. (Adaptado de paho.org.)',
    subItems: [
      { letter: 'a', prompt: 'A adolescência é um período vulnerável do desenvolvimento, marcado por uma neuroplasticidade elevada. A neuroplasticidade é a capacidade do cérebro de se adaptar e se remodelar em resposta a estímulos e experiências. Qual é a principal função dos dendritos e dos axônios? Explique a importância estrutural e funcional dos neurônios para a neuroplasticidade.' },
      { letter: 'b', prompt: 'A deposição inicial de aerossóis dos dispositivos eletrônicos para fumar ocorre na cavidade oral e danos no revestimento bucal podem alterar a ação das glândulas salivares, aumentando o risco de doenças bucais. Cite e explique duas funções da saliva.' },
    ],
    modelAnswer: [
      'Item a: os dendritos recebem os sinais de outros neurônios e do ambiente e os levam ao corpo celular; o axônio conduz o impulso do corpo celular até outra célula. Na neuroplasticidade, a importância estrutural está em mudar a forma: dendritos e ramos do axônio crescem, se ramificam ou se retraem. A funcional está em reorganizar as sinapses: novas se formam, as mais usadas se fortalecem e as pouco usadas se enfraquecem ou são eliminadas.',
      'Item b: 1) lubrificação: água e glicoproteínas (mucina) umedecem o alimento e formam o bolo alimentar, o que facilita engolir. 2) digestão química: a amilase salivar começa a quebrar o amido em maltose. Também vale a proteção: a saliva limpa a boca, tem lisozima e anticorpos contra microrganismos e ajuda a neutralizar os ácidos que atacam os dentes.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q08', topicId: 'bio_fisio_vegetal', subject: 'Biologia',
    topic: 'Rios voadores: ciclo da água e estômatos',
    prompt: 'Um rio voador é um rio que flui no ar. Ele não tem margens nem peixes. É um rio metafórico, formado por uma extensa coluna de vapor d’água. (Adaptado de Revista Pesquisa Fapesp.)',
    figures: fig('bio-q08', 'Esquema do ciclo da água: 1, setas que sobem do lago e do mar; 2, setas que sobem das árvores; 3, setas que chegam à nuvem; 4, gotas que caem da nuvem sobre a serra. Também estão escritos transporte, infiltração, absorção de plantas e lençol freático'),
    subItems: [
      { letter: 'a', prompt: 'Indique o nome dos processos do ciclo da água numerados de 1 a 4 na figura.' },
      { letter: 'b', prompt: 'Na Amazônia, parte de sua umidade gera correntes aéreas que transportam chuva para o centro-sul do continente. Explique como as plantas participam da formação dos rios voadores. Inclua em sua resposta o nome da estrutura anatômica que regula esse processo.' },
    ],
    modelAnswer: [
      'Item a: 1: evaporação; 2: transpiração; 3: condensação; 4: precipitação.',
      'Item b: as raízes absorvem água do solo, o xilema a leva até as folhas e parte dela sai para a atmosfera como vapor, na transpiração. Quem regula essa saída é o estômato, que abre e fecha conforme a água disponível, a luz e o CO₂. Na floresta, a soma de bilhões de árvores lança enormes massas de vapor no ar, e os ventos as transportam como rios voadores até o centro-sul, onde viram chuva.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q09', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Eutrofização: algas, plantas flutuantes e submersas',
    prompt: 'Luz e nutrientes são dois elementos ambientais que determinam a abundância de plantas aquáticas. Na eutrofização, a alta disponibilidade de nutrientes pode aumentar o crescimento de algas, mas também reduzir o crescimento de plantas submersas. Quando há alta densidade de organismos na superfície do meio aquático, a intensidade de luz é bastante reduzida em profundidade. Um estudo avaliou como a presença de plantas flutuantes (Lemna spp.) e o teor de nitrogênio na água influenciaram o crescimento de uma espécie de planta submersa (Ceratophyllum), em (A), e também como a presença de plantas flutuantes influencia as algas, em (B).\n(Adaptado de S. Szabó et al., Hydrobiologia, 2024.)',
    figures: fig('bio-q09', 'Gráfico A: a taxa de crescimento da planta submersa cai com o nitrogênio; sem Lemna, de cerca de 0,027 para −0,005 em 10 mg/L; com Lemna, de 0,027 para cerca de 0,008. Gráfico B: a massa de alga cai de cerca de 460 mg/L, sem Lemna, para 200, 90 e quase zero conforme aumenta a densidade de Lemna'),
    subItems: [
      { letter: 'a', prompt: 'Com base nos resultados apresentados pelo estudo (gráficos A e B) e considerando as interações entre as espécies, descreva como a eutrofização e a presença das plantas flutuantes influenciam as plantas submersas e as algas.' },
      { letter: 'b', prompt: 'Com base nas informações apresentadas, indique uma relação ecológica possível entre dois organismos. Justifique sua resposta citando os dois organismos e classificando a relação ecológica entre eles.' },
    ],
    modelAnswer: [
      'Item a: no gráfico A, quanto mais nitrogênio, menor o crescimento da planta submersa, e a queda é bem maior sem Lemna. No gráfico B, quanto mais Lemna, menos algas. A explicação é a luz: a eutrofização estimula as algas, que sombreiam a planta submersa. A planta flutuante também faz sombra, mas reduz tanto as algas que o efeito final é favorável: a submersa cresce mais com Lemna do que sem ela.',
      'Item b: competição entre Lemna e algas. As duas disputam luz (e também nutrientes): no gráfico B, o aumento de uma reduz a massa da outra. É uma relação interespecífica, entre espécies diferentes, e desarmônica, pois há prejuízo. Também vale a competição por luz entre as algas e a planta submersa Ceratophyllum.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q10', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Bactérias do intestino: oxigênio, respiração e fermentação',
    prompt: 'O trato intestinal dos mamíferos possui múltiplos compartimentos com diferentes condições físico-químicas e de nutrientes e, consequentemente, diferentes comunidades microbianas. O intestino delgado é caracterizado por um tempo de trânsito rápido, por uma ampla variação de pH e pela presença de secreções. Além disso, o intestino delgado apresenta níveis relativamente mais altos de oxigênio, que diminuem gradualmente do duodeno ao íleo até que condições de ausência de oxigênio predominem no lúmen do intestino grosso.\n(Adaptado de L. Zheng et al., 2015, e F. Pereira e D. Berry, 2017.)',
    subItems: [
      { letter: 'a', prompt: 'Qual é a distribuição esperada de bactérias anaeróbias facultativas e anaeróbias obrigatórias nos intestinos delgado e grosso? Justifique sua resposta considerando os processos de respiração e fermentação.' },
      { letter: 'b', prompt: 'O intestino contém secreções próprias, como enzimas e muco, e também recebe secreções de outros órgãos. Cite duas secreções produzidas por outros órgãos que estão presentes no lúmen do intestino delgado. Indique uma função para cada uma dessas secreções.' },
    ],
    modelAnswer: [
      'Item a: as anaeróbias facultativas predominam no intestino delgado: com oxigênio, fazem respiração aeróbia; quando ele falta, passam à fermentação ou à respiração anaeróbia. Por isso se ajustam ao teor que varia do duodeno ao íleo. As anaeróbias obrigatórias predominam no intestino grosso, sem oxigênio, que é tóxico para elas; obtêm energia por fermentação ou respiração anaeróbia.',
      'Item b: 1) suco pancreático, do pâncreas: traz enzimas que digerem carboidratos, lipídios e proteínas, e bicarbonato, que neutraliza a acidez vinda do estômago. 2) bile, produzida no fígado e armazenada na vesícula biliar: emulsifica as gorduras, isto é, as divide em gotas pequenas, o que facilita a ação das lipases.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q11', topicId: 'bio_evolucao', subject: 'Biologia',
    topic: 'Pavão: seleção sexual, e evolução não é progresso',
    prompt: 'As populações, e não os organismos individuais, é que evoluem. As mudanças que ocorrem em um indivíduo ao longo de sua vida estão relacionadas ao seu desenvolvimento. Em algumas espécies de aves, os machos adquirem uma plumagem mais colorida à medida que atingem a maturidade sexual.',
    subItems: [
      { letter: 'a', prompt: 'A espécie de pavão-indiano (Pavo cristatus) apresenta dimorfismo sexual: as fêmeas são predominantemente cinzas, e os machos chamam atenção pela longa e colorida cauda que pode chegar a 2 m de comprimento. Cite uma vantagem e uma desvantagem da coloração para os machos da espécie de pavão-indiano. Em relação às fêmeas, explique uma vantagem de sua cor para a reprodução das aves.' },
      { letter: 'b', prompt: '“A evolução resulta em progresso; os organismos estão sempre melhorando por meio da evolução biológica.” Você concorda com essa afirmação ou discorda dela? Apresente duas justificativas que sustentem sua resposta. (Adaptado de evolution.berkeley.edu.)' },
    ],
    modelAnswer: [
      'Item a: vantagem para o macho: atrai mais fêmeas e deixa mais descendentes (seleção sexual). Desvantagem: fica mais visível para os predadores, e a cauda longa atrapalha a fuga. Para a fêmea, a cor discreta serve de camuflagem: enquanto choca os ovos e cuida dos filhotes, é menos percebida por predadores, o que aumenta a sobrevivência dela e da prole.',
      'Item b: discordo. 1) A evolução não tem meta nem direção: a mutação surge ao acaso, e a deriva genética pode fixar características neutras ou até prejudiciais. 2) A vantagem de uma característica depende do ambiente: se o clima muda ou chega um competidor, o que era favorável pode virar desvantagem e a população pode até se extinguir. A seleção natural favorece quem se reproduz mais naquele momento, não um ser “melhor” em geral.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q12', topicId: 'bio_biotecnologia', subject: 'Biologia',
    topic: 'Arroz com ferritina: transgenia e hemoglobina',
    prompt: 'O arroz apresenta baixos teores de ferro em sua composição, em especial no endosperma da semente (arroz branco). Por ser um doador e aceptor de elétrons, o ferro é um cofator para diversas proteínas envolvidas em vários processos fisiológicos tanto em animais como em plantas. Uma alternativa para aumentar o oferecimento de ferro em dietas seria aumentar a sua disponibilidade nos cereais, em especial nas partes consumíveis, estratégia conhecida como biofortificação.\n(Gráfico adaptado de F. Goto et al., Nature Biotechnology, 1999.)',
    figures: fig('bio-q12', 'Gráfico de barras do ferro em 10 grãos, em microgramas: na planta não transformada, embrião cerca de 1,3 e endosperma cerca de 1,6; na transformada, embrião cerca de 1,15 e endosperma cerca de 3,5'),
    subItems: [
      { letter: 'a', prompt: 'A ferritina é uma proteína que armazena ferro e está presente em animais e plantas. Usando biotecnologia e transformação via Agrobacterium, pesquisadores transferiram o gene da ferritina da soja para o arroz e obtiveram os resultados expostos no gráfico. Com base nos resultados apresentados, por que podemos considerar que a estratégia foi efetiva para a biofortificação? Como se denomina essa tecnologia de transgenia? Explique a importância da Agrobacterium para a produção da planta de arroz transgênica.' },
      { letter: 'b', prompt: 'Em mamíferos, o ferro encontra-se geralmente associado à hemoglobina. Cite a célula que contém hemoglobina e explique a importância dessa proteína em mamíferos.' },
    ],
    modelAnswer: [
      'Item a: porque o ferro no endosperma, a parte que se come no arroz branco, passou de cerca de 1,6 para 3,5 µg em 10 grãos, mais que o dobro; no embrião quase não mudou. A técnica é a do DNA recombinante. A Agrobacterium é o vetor: o gene da ferritina da soja é inserido em seu plasmídeo, e a bactéria transfere esse trecho para a célula vegetal, onde ele se integra ao genoma. A planta gerada dessa célula passa a produzir a ferritina da soja.',
      'Item b: a hemácia (eritrócito). A hemoglobina transporta o oxigênio dos alvéolos pulmonares para os tecidos: o O₂ se liga ao ferro do grupo heme e forma a oxiemoglobina. Ela também leva de volta aos pulmões parte do CO₂ produzido pelas células (carbamino-hemoglobina).',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q13', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Terapia genética e deficiência de CPS1: ciclo da ureia',
    prompt: 'Em 2025, um grupo de pesquisadores desenvolveu e aplicou com sucesso uma terapia genética personalizada para tratar um bebê com uma doença rara e grave causada pela deficiência de carbamoil-fosfato sintetase 1 (CPS1). Essa enzima é essencial para o funcionamento do ciclo da ureia. Os principais sintomas do bebê apareceram nas primeiras 48 horas de vida e incluíam sonolência, hipotonia, dificuldade respiratória e níveis extremamente elevados de amônia no sangue. (Adaptado de science.org.)',
    subItems: [
      { letter: 'a', prompt: 'O bebê apresentava duas mutações diferentes no gene que codifica CPS1, uma herdada do pai e outra da mãe, os quais não apresentavam os sintomas da doença. Para tratar esse bebê, a substituição de uma adenina por uma guanina foi realizada pela técnica de edição de base, uma forma precisa de editar o DNA. O alelo paterno mutado resultava em um códon de parada e foi o alvo na edição de base no bebê. Qual é o significado biológico da mutação resultante em um códon de parada? Considerando o provável genótipo dos pais em relação ao gene CPS1, por que eles não apresentam os sintomas da doença?' },
      { letter: 'b', prompt: 'A deficiência de CPS1 leva ao acúmulo da amônia, um resíduo altamente tóxico no sangue em humanos. Qual é a origem metabólica da amônia? Em condições fisiológicas, o que ocorre com a amônia até ela ser eliminada do corpo?' },
    ],
    modelAnswer: [
      'Item a: o códon de parada fora do lugar interrompe a tradução antes do fim, e a proteína sai incompleta e, em geral, sem função. Os pais são heterozigotos: cada um tem um alelo mutado e um normal. O alelo normal, dominante, produz enzima suficiente para o ciclo da ureia. O bebê recebeu os dois alelos mutados e ficou sem cópia funcional.',
      'Item b: a amônia vem da degradação de compostos com nitrogênio, sobretudo aminoácidos das proteínas, quando perdem o grupo amina. No fígado, o ciclo da ureia a converte em ureia, bem menos tóxica. A ureia passa ao sangue, é filtrada pelos rins e sai na urina.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q14', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Explosão do RDX e consequências de uma guerra nuclear',
    prompt: 'O mundo está explosivo. Quando uma reação química ocorre, geralmente vem acompanhada de evidências macroscópicas perceptíveis. Se o calor liberado (Q) for muito grande, assim como o volume de gases (V), como acontece numa explosão em uma guerra convencional, o poder de detonação (Q × V) pode “ser sentido” à longa distância e por muito tempo. Em uma eventual guerra nuclear, as consequências podem ser muito mais devastadoras, ocorrendo antes mesmo da detonação das ogivas. Adicionalmente, as consequências próximas do local da detonação são a contaminação primária do solo e água e o extermínio da vida, mas há os efeitos de longa distância e tempo, geralmente não levados em conta.',
    subItems: [
      { letter: 'a', prompt: 'Calcule o volume (V) de gases liberados na explosão de uma ogiva de 1200 kg do explosivo RDX (C₃H₆N₆O₆), em uma guerra convencional. Considere que todos os produtos são gasosos e estão nas CNTP. A explosão do RDX, único reagente, produz água, monóxido de carbono e nitrogênio molecular. Dados: massa molar do RDX = 222 g/mol; P = 100 kPa; T = 273 K; R = 8,3 Pa·m³·K⁻¹·mol⁻¹.' },
      { letter: 'b', prompt: 'Uma guerra nuclear pode levar a consequências muito graves em médio e longo prazo. Em uma situação extrema, pode gerar até 150 × 10⁹ kg de fuligem. Há muitas verdades tristes sobre uma guerra nuclear, elencamos apenas duas delas: (i) as armas nucleares prejudicam o meio ambiente, muito antes de serem utilizadas numa guerra; (ii) após uma guerra nuclear, podemos esperar uma insegurança alimentar mundial gigantesca. Aponte duas justificativas para cada afirmação.' },
    ],
    modelAnswer: [
      'Item a: C₃H₆N₆O₆ → 3 CO + 3 H₂O + 3 N₂: 1 mol de RDX dá 9 mol de gases. n(RDX) = 1 200 000/222 ≈ 5 405 mol, logo n(gases) = 9 × 5 405 ≈ 48 650 mol. V = nRT/P = 48 650 × 8,3 × 273/100 000 ≈ 1 100 m³.',
      'Item b: (i) 1: a mineração e o enriquecimento do urânio desmatam, consomem recursos e geram resíduos que contaminam solo e água. 2: a produção e os testes das armas deixam lixo radioativo e espalham radiação. (ii) 1: a fuligem na atmosfera bloqueia a luz do Sol (inverno nuclear); a Terra esfria, a fotossíntese cai e as colheitas falham. 2: a radiação contamina solo, água, plantações e animais, e os alimentos ficam impróprios para consumo por muito tempo.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q15', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Odores corporais: oxidação do nonanal e atração de mosquitos',
    prompt: 'As informações quimiossensoriais transmitidas pelos odores corporais (OCs) podem influenciar as relações sociais entre amigos, parceiros e familiares. De modo especial, os OCs contribuem de forma distinta para a comunicação entre pais e filhos em diferentes fases do desenvolvimento. Além disso, os odores podem desempenhar papel importante nas relações entre espécies animais.\n\nA figura traz os experimentos (i) e (ii) do item b, sobre o comportamento do mosquito da malária, Anopheles gambiae.',
    figures: fig('bio-q15', '(i) Acima, com pontos coloridos de odor no ar, o mosquito voa até um alvo a 35 °C; abaixo, sem os odores, ele voa em voltas e não chega ao alvo a 35 °C, marcado com um X. (ii) Escala de atração de −1,0 a +1,0: a pessoa com muitos pontos de odor ao redor atrai mais (+1,0) e a com poucos pontos atrai menos (−1,0); ao lado, as fórmulas de três ácidos carboxílicos de cadeia curta, cada um com a sua cor'),
    subItems: [
      { letter: 'a', prompt: 'Um estudo científico que compara OCs presentes na cabeça de bebês recém-nascidos revela que o nonanal é o aldeído mais abundante no OC tanto nos bebês recém-nascidos (1 hora) quanto nos bebês de 2 ou 3 dias. Nesse período, o nonanal é produzido constantemente, porém sua quantidade permanece praticamente inalterada, enquanto a quantidade do ácido nonanoico aumenta cinco vezes no mesmo período. Descreva por que as quantidades das substâncias descritas comportam-se dessa forma no período de três dias, incluindo a equação química que justifica esse comportamento.' },
      { letter: 'b', prompt: 'As pessoas costumam se perguntar “Por que os mosquitos são mais atraídos por mim do que pelos meus amigos?”. Para responder a essa pergunta, foram realizados os experimentos (i) e (ii), mostrados na figura. Indique o objetivo e a conclusão de cada um dos dois experimentos, que respondem à pergunta mencionada.' },
    ],
    modelAnswer: [
      'Item a: o oxigênio do ar oxida o nonanal, um aldeído, a ácido nonanoico, um ácido carboxílico: CH₃(CH₂)₇CHO + ½ O₂ → CH₃(CH₂)₇COOH. O corpo produz nonanal o tempo todo, mas parte dele é consumida nessa reação; produção e consumo quase se equilibram, e sua quantidade muda pouco. O ácido é o produto e se acumula ao longo dos dias, por isso aumenta cinco vezes.',
      'Item b: (i) objetivo: saber se o mosquito encontra um alvo quente (35 °C) por causa dos odores corporais. Conclusão: sim; com os odores ele chega ao alvo, e só com o calor, sem odores, não chega. (ii) objetivo: saber se a quantidade de odores, como os ácidos carboxílicos, muda a atração. Conclusão: sim; quanto mais odores a pessoa exala, mais o mosquito é atraído. Por isso ele prefere algumas pessoas a outras.',
    ],
    suggestedMinutes: 15,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q16', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Carro flex: razão ar/combustível e teor de etanol',
    prompt: 'Os carros flex desempenham um papel crucial na mobilidade sustentável no Brasil. Seus motores a combustão permitem o uso de etanol ou gasolina ou mesmo as suas misturas, dando ao consumidor liberdade de escolha conforme o preço e a disponibilidade dos combustíveis. Além disso, o etanol é uma fonte renovável com menor emissão de gases de efeito estufa, contribuindo para a redução do impacto ambiental.\n\nDados: fórmula molecular do octano (gasolina): C₈H₁₈; do etanol: C₂H₆O.',
    subItems: [
      { letter: 'a', prompt: 'No carro flex, há um dispositivo chamado sensor lambda, que ajuda a controlar a relação entre a quantidade de ar e a quantidade de combustível. Essa relação é dada pela estequiometria da reação de combustão. Considere duas situações extremas: um carro usando apenas octano (representando a gasolina) como combustível e outro usando apenas etanol. Em qual situação a relação (quantidade de ar/quantidade de combustível) será maior? Justifique sua resposta matematicamente.' },
      { letter: 'b', prompt: 'Em 2025, o percentual em volume de etanol na gasolina mudou de 27% para 30%. Imagine que se deseje manter o teor de 27% de etanol utilizando a nova gasolina. Para isso, deve-se extrair o etanol da nova gasolina por meio da adição de água, de modo a separar o etanol da mistura (deixando a gasolina com 0% de etanol). Em seguida, deve-se juntar essa gasolina sem álcool a um volume da nova gasolina, para encher completamente o tanque de 60 litros. Calcule o volume mínimo da nova gasolina a ser usado para alcançar êxito. Apresente os cálculos, mostrando claramente cada uma das variáveis.' },
    ],
    modelAnswer: [
      'Item a: com octano. C₈H₁₈ + 25/2 O₂ → 8 CO₂ + 9 H₂O: 12,5 mol de O₂ por mol de combustível. C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O: 3 mol de O₂ por mol. Em massa também é maior: 400 g de O₂/114 g ≈ 3,5 para o octano e 96 g/46 g ≈ 2,1 para o etanol. Como o ar tem proporção fixa de O₂, a relação ar/combustível segue a mesma ordem.',
      'Item b: no tanque, o etanol deve ocupar 0,27 × 60 = 16,2 L, e ele só vem da nova gasolina que entra sem tratamento: V₁ = 16,2/0,30 = 54 L. Faltam 60 − 54 = 6 L de gasolina sem etanol. Cada litro da nova gasolina rende 0,70 L de gasolina sem etanol, logo V₂ = 6/0,70 ≈ 8,57 L. Volume mínimo = 54 + 8,57 ≈ 62,6 L.',
    ],
    suggestedMinutes: 16,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q17', topicId: 'qui_eletroquimica', subject: 'Química',
    topic: 'C8 e outros PFAS: decomposição eletroquímica e adsorção em carvão',
    prompt: 'O filme Dark Waters, ou O Preço da Verdade, de 2019, retrata um processo judicial motivado por uma intensa contaminação ambiental pelo descarte inapropriado do C8, única identificação do composto químico que o advogado sabia no início da acusação formal. Hoje, essa substância, assim como alguns de seus “parentes” próximos, está presente na maioria dos ambientes aquáticos mundo afora. Devido à sua alta estabilidade, essas substâncias apresentam alta persistência ambiental e ausência de vias naturais eficazes de degradação. Além disso, são altamente maléficas à saúde humana e de outros animais.',
    figures: fig('bio-q17', 'Corte do solo com água subterrânea. À esquerda, duas moléculas de cadeia de carbonos toda ligada a flúor: uma termina em ácido carboxílico (COOH) e a outra em ácido sulfônico (SO₃H). A água passa por um anodo (+) e um catodo (−), ligados a uma bateria com placa solar, e do outro lado aparecem CO₂, SO₄²⁻, F⁻ e H₂O'),
    subItems: [
      { letter: 'a', prompt: 'Interprete a figura e indique: (i) objetivo e resultados esperados no processo representado e (ii) método químico utilizado. Além disso, nomeie as substâncias do lado esquerdo da figura. Use a nomenclatura usual, não necessariamente a nomenclatura IUPAC.' },
      { letter: 'b', prompt: 'Estudos mostram que carvão ativo (CA), com ou sem carga, é capaz de adsorver quantidades semelhantes, em meio aquoso e pH 7, das substâncias orgânicas apresentadas à esquerda, na figura. Levando em consideração esses fatos e as interações entre essas substâncias e a superfície do CA, desenhe a orientação da molécula da substância orgânica em relação à superfície de cada partícula de CA: uma com cargas positivas na superfície e outra sem carga. Escolha uma das substâncias orgânicas de modo a representar corretamente o relatado e nomeie, em cada caso, o tipo de interação química dominante. Dado: pKa das substâncias orgânicas menor que 4.' },
    ],
    modelAnswer: [
      'Item a: (i) o objetivo é descontaminar a água, com a quebra dessas moléculas tóxicas e persistentes; espera-se que virem espécies simples (CO₂, F⁻, SO₄²⁻ e H₂O) e que o risco à saúde e ao ambiente diminua. (ii) É uma decomposição eletroquímica (eletrólise), com energia solar. As substâncias são o ácido perfluoro-octanoico (PFOA, o C8) e o ácido perfluoro-octanossulfônico (PFOS), do grupo dos PFAS.',
      'Item b: como o pKa é menor que 4, em pH 7 o ácido está ionizado: no PFOA, a ponta é –COO⁻ (no PFOS, –SO₃⁻). No carvão com cargas positivas, desenhe a ponta –COO⁻ encostada na superfície e a cadeia fluorada para fora; a interação dominante é eletrostática, entre cargas opostas. No carvão sem carga, desenhe a cadeia fluorada, apolar, junto da superfície e a ponta –COO⁻ voltada para a água; a interação dominante é de van der Waals, do tipo dispersão de London (ou dipolo-dipolo induzido).',
    ],
    suggestedMinutes: 16,
  },
  {
    ...bio, id: 'disc_unicamp_2026_bio_q18', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Cálcio no sangue: PTH e equilíbrio químico',
    prompt: 'O cálcio é o elemento metálico mais abundante em nosso corpo. Esse elemento está presente na constituição de nossos ossos, sendo vital em inúmeros processos fisiológicos, atuando, por exemplo, como cofator enzimático e na contração muscular. Dessa forma, conhecer corretamente as diferentes formas em que o cálcio se encontra no sangue torna-se uma ferramenta fundamental na avaliação da saúde humana e animal.',
    subItems: [
      { letter: 'a', prompt: 'Quando o cálcio iônico (livre) extracelular não está no nível normal, alguns mecanismos internos são disparados para corrigir o problema. Em um dos casos, há um aumento rápido da secreção de PTH (hormônio da paratireoide) e um consequente aumento no nível de mRNA para a síntese de PTH. O PTH mobiliza o cálcio ósseo, aumentando o fluxo de cálcio do osso para a circulação sanguínea; reduz a excreção renal de cálcio, e aumenta a produção do metabólito 1,25(OH)₂D₃ a nível renal. Esse metabólito ativo da vitamina D, por sua vez, age no intestino, aumentando a absorção do cálcio proveniente da dieta. Os mecanismos regulatórios internos citados são utilizados para o caso de uma pessoa com problema de hipocalcemia ou hipercalcemia? Justifique.' },
      { letter: 'b', prompt: 'No cálcio sanguíneo total (Ca²⁺ total), há três frações em equilíbrio: o Ca²⁺ livre, o Ca²⁺ ligado a proteínas e o Ca²⁺ ligado a ânions como lactato, fosfato, entre outros. Apenas o Ca²⁺ livre (cerca de 50% do Ca²⁺ total em condições normais) é fisiologicamente ativo. Assim, a concentração de Ca²⁺ livre, quando não é medida diretamente, é calculada como sendo 50% da concentração de Ca²⁺ total. No entanto, há duas situações clínicas em que esse cálculo não pode ser usado com exatidão: (i) quando a concentração de proteína sérica é anormal e (ii) quando a pessoa apresenta uma perturbação no equilíbrio ácido-base sanguíneo. Justifique por que o Ca²⁺ livre não pode ser calculado a partir do Ca²⁺ total em cada uma das situações, levando em conta o conceito de equilíbrio químico. Dado: Ca²⁺ total = Ca²⁺ livre + Ca²⁺ ligado a proteínas + Ca²⁺ ligado a ânions.' },
    ],
    modelAnswer: [
      'Item a: hipocalcemia, falta de cálcio no sangue. Todos os efeitos citados elevam a calcemia: sai cálcio do osso, os rins eliminam menos e o intestino absorve mais, por ação da vitamina D ativa. Na hipercalcemia, isso agravaria o problema.',
      'Item b: (i) Ca²⁺ + proteína ⇌ Ca-proteína. Com proteína em excesso, o equilíbrio se desloca para a direita e sobra menos Ca²⁺ livre; com proteína em falta, desloca-se para a esquerda e a fração livre passa de 50%. (ii) A⁻ + H⁺ ⇌ HA, em que A⁻ é o fosfato ou o lactato. Na acidose, há mais H⁺: os ânions são protonados, restam menos para se ligar ao cálcio e o Ca²⁺ livre aumenta. Na alcalose ocorre o contrário, e o Ca²⁺ livre diminui. Nos dois casos, a fração livre deixa de ser 50% do total.',
    ],
    suggestedMinutes: 15,
  },
];

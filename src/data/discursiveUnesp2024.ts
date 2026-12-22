// Unesp 2024, 2ª fase (VNSP2303): as 36 discursivas dos dois dias, com
// respostas-modelo escritas e calculadas do zero. As questões 5 e 21 já
// existiam soltas e resumidas; aqui estão completas e mantêm os ids antigos,
// para não perder o histórico de quem já as respondeu.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unesp/2024/2fase/UNESP2024_2fase_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unesp-2024/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unesp / Vunesp', year: 2024, sourceUrl: SRC } as const;

const circulo = 'Leia o poema “Círculo vicioso”, de Machado de Assis.\n\nBailando no ar, gemia inquieto vaga-lume:\n— “Quem me dera que fosse aquela loura estrela,\nQue arde no eterno azul, como uma eterna vela!”\nMas a estrela, fitando a lua, com ciúme:\n\n— “Pudesse eu copiar o transparente lume,\nQue, da grega coluna à gótica janela,\nContemplou, suspirosa, a fronte amada e bela!”\nMas a lua, fitando o sol, com azedume:\n\n— “Mísera! tivesse eu aquela enorme, aquela\nClaridade imortal, que toda a luz resume!”\nMas o sol, inclinando a rútila capela:\n\n— “Pesa-me esta brilhante auréola de nume...\nEnfara-me esta azul e desmedida umbela...\nPor que não nasci eu um simples vaga-lume?”\n\n(José Lino Grünewald (org.). Grandes sonetos da nossa língua, 1987.)\n\nLume: luz, brilho. Rútila capela: cintilante grinalda. Nume: divindade. Enfarar: entediar. Umbela: objeto em forma de guarda-chuva.';
const cokwe = 'Leia o conto cokwe “A lebre e o camaleão” (os cokwe são uma etnia banta do nordeste de Angola) e o trecho de uma crônica da escritora angolana Ana Paula Tavares sobre ele. Conto: “Dizem os antigos que a lebre e o camaleão resolveram ir pelos caminhos das caravanas levando borracha para permutar pelos belos tecidos vindos de oriente e ocidente. Muitas vezes a acelerada lebre ultrapassou e cruzou o lento camaleão nos longos caminhos do mato, levando produtos e trazendo panos, gritando-lhe enquanto desaparecia: — Cá vou eu! Ao desafio respondia o camaleão: — Chegarei a meu tempo. Finalmente, a lebre, assim como adquiriu bonitos panos, também os perdeu, nos percalços da desordenada pressa, e anda para aí vestida dum cinzento escuro e sem cor. O lento e pautado camaleão juntou farta fazenda, e tanta e tão diferente, que ainda hoje muda, a todo o instante, panos de variado colorido.” Crônica (1º parágrafo): “Este conto cokwe parece resolver com felicidade questões da história do continente africano [...]. A escolha das personagens da história é, em si, uma das apostas destes contadores e cultores da linguagem que, de uma vez por todas, poupam a tartaruga desta disputa vulgar e da tensão de uma corrida. À tartaruga estão reservados outros papéis, noutras histórias que lidam com os sentidos profundos da vida e da morte, do dia e da noite. [...]” (Ana Paula Tavares. Um rio preso nas mãos, 2019. Adaptado.)';
const giannetti = 'Leia o trecho do ensaio “A corrida armamentista do consumo”, de Eduardo Giannetti. [1º parágrafo] “Imagine uma corrida em que os contendores se afastam cada vez mais do objetivo pelo qual competem. A corrida armamentista stricto sensu tem dinâmica e propriedades conhecidas: um país, por qualquer motivo, decide se armar; os países vizinhos sentem-se vulneráveis e decidem fazer o mesmo a fim de não ficarem defasados [...]. O objetivo da máxima segurança redunda, ao generalizar-se, na insegurança geral [...]. [2º parágrafo] A corrida armamentista do consumo tem uma lógica semelhante. Nenhum consumidor é uma ilha: existe uma forte e intrincada interdependência entre os anseios de consumo das pessoas. Aquilo que cada uma delas sente que ‘precisa’ ou ‘não pode viver sem’ depende não só dos seus ‘reais desejos e necessidades’ (como se quiser defini-los), mas também [...] daquilo que os outros ao seu redor possuem. [...] A cada vez que um novo artigo de consumo é introduzido no mercado e passa a ser usado, desfrutado ou ostentado por aqueles que pertencem ao nosso grupo de referência [...] o desconforto causado pela percepção da falta atiça e impele [...] à ação reativa da compra do bem. Porém, quando todos se empenham em alcançar os que estão em cima [...], eles passam a trabalhar mais (e/ou se endividar) a fim de poder gastar mais, ao passo que o maior nível de gasto e consumo se torna, por sua vez, ‘o novo normal’. A lógica da situação obriga-os a correr cada vez mais depressa, como hamsters confinados a esferas rotatórias, para não sair do lugar. Todos pioraram em relação ao status quo ante [...], e nenhum dos envolvidos, a não ser que adote a opção radical de se tornar um ‘excêntrico’ e ‘pular fora do carrossel’, consegue isoladamente escapar da armadilha.” (Trópicos utópicos, 2016. Adaptado.)';
const valley = 'Leia o texto sobre o “vale da estranheza” para responder em português. “What is the uncanny valley? [Introduction] The uncanny valley is a term used to describe the relationship between the human-like appearance of a robotic object and the emotional response it evokes. In this phenomenon, people feel a sense of discomfort or even repulsion in response to humanoid robots that are highly realistic. [...] They are extremely realistic and lifelike — but when we examine them, we see they are not quite human. When a robotic or animated characterization lies in this ‘valley,’ people tend to feel a sense of discomfort, strangeness, disgust, or creepiness. You’ve probably experienced the feeling before — perhaps while watching a computer-generated animated movie or playing a video game. The animated human might look almost real, but that slight difference between looking ‘almost human’ and ‘fully human’ leaves you feeling discomfort or even repulsion. [Robotics] As people rely more and more on robotic technology, it is important to design devices that do not create discomfort or distrust. This is particularly true in the development of assistive technologies [...]. People are more likely to be receptive to designs that are both useful and appealing. Designs that fall into the uncanny valley are likely to be poorly received and utilized less frequently. [Film] [...] While many animated films are often criticized for their unrealistic characterizations of the human form, such designs featuring overly large eyes and other dramatically exaggerated features may often be an intentional strategy to avoid the uncanny valley. [Game Design] The uncanny valley can also have an impact on how players react to realistic characters in video games. In some cases, designers may take advantage of the uncanny valley to create a sense of antipathy or aversion for villainous characters.” (Kendra Cherry. www.verywellmind.com, 14.11.2022. Adaptado.)';
const music = 'Leia o texto “Investigating the power of music therapy” para responder em português. “[1º parágrafo] Music’s benefits extend beyond entertainment. It can help improve cognitive function, increase the brain’s neuroplasticity, and slow cognitive decline. For people with dementia, music can evoke memories and enhance their sense of identity. [2º parágrafo] Interestingly, silence can also have a profound effect on our health. In the anechoic chamber cited in the Guinness World Records as the world’s quietest room, Beatie Wolfe, a singer, songwriter, and ambassador for Music for Dementia [...], experienced a ‘sensory reset’ where her nervous system calmed down, and she could hear sound in a pure way. This highlights the importance of balancing sound and silence in our lives. [3º parágrafo] However, music therapy can have potential downsides, such as triggering traumatic memories or negative responses to specific types of music. That aside, music’s power deserves further research, not least its potential effect on the progress of dementia.” (Tim Snaith. https://link.medicalnewstoday.com, 30.04.2023. Adaptado.)';

export const unesp2024Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unesp_2024_q01', topicId: 'his_idade_antiga', subject: 'História',
    topic: 'Pintura rupestre no Saara: pastoreio na Pré-História',
    prompt: 'Analise a imagem, obtida no sítio arqueológico de Jabberen, Argélia, e datada de 5500-2000 a.C. (Apud: Regina Claro. Olhar a África: fontes visuais para sala de aula, 2012.)',
    figures: fig(1, 'Pintura em rocha com muitos bovinos claros, escuros e avermelhados e algumas figuras humanas entre eles'),
    subItems: [
      { letter: 'a', prompt: 'Identifique o tipo de representação pictórica que aparece na imagem e cite uma de suas características técnicas ou formais.' },
      { letter: 'b', prompt: 'Indique qual é a cena retratada e o que ela nos permite identificar sobre o grupo que a produziu.' },
    ],
    modelAnswer: [
      'Item a: pintura rupestre, feita sobre a rocha. Característica (basta uma): uso de pigmentos naturais, minerais e vegetais, em tons de ocre, branco e preto; figuras em silhueta e de perfil; traços naturalistas que sugerem movimento; ausência de cenário e de profundidade.',
      'Item b: uma cena de pastoreio: pessoas conduzem um rebanho de bovinos. O grupo já domesticava animais e tinha no gado uma base da economia, característica do Neolítico. A cena também indica que o Saara era então mais úmido, com pastagens.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q02', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'Inglaterra do século XVII: de potência menor a potência mundial',
    prompt: '“A Inglaterra de 1603 era uma potência de segunda classe; a Grã-Bretanha de 1714 era a maior potência mundial. [...] Foi introduzida a batata, além de muitos novos cultivos, como o chá, o café, o chocolate, o açúcar e o tabaco. [...] No final do século, a cerâmica e o vidro utilizados à mesa já haviam substituído o estanho e a madeira [...]. Em 1603, todos os cidadãos ingleses — homens e mulheres — foram considerados membros da Igreja Oficial, e dissidência era delito passível de punição. Heréticos ainda eram queimados na fogueira; suspeitos de traição eram torturados. Em 1714, a dissidência protestante era oficialmente tolerada: a Igreja não mais podia condenar ninguém à fogueira, o Estado não mais podia submeter ninguém à tortura.” (Christopher S. Hill. O século das revoluções: 1603-1714, 2012.)',
    subItems: [
      { letter: 'a', prompt: 'Indique dois motivos internos à Grã-Bretanha que contribuíram para algumas das mudanças citadas no excerto.' },
      { letter: 'b', prompt: 'Indique dois motivos que contribuíram para que a Inglaterra se transformasse de “potência de segunda classe” na “maior potência mundial”.' },
    ],
    modelAnswer: [
      'Item a: bastam dois. As revoluções inglesas (Puritana e Gloriosa), que derrubaram o absolutismo e fortaleceram o Parlamento; o Bill of Rights e o Ato de Tolerância (1689), que limitaram o rei e a perseguição religiosa; as inovações agrícolas e os cercamentos, que aumentaram a produção; o enriquecimento da burguesia e da gentry.',
      'Item b: bastam dois. Os Atos de Navegação (a partir de 1651) e o crescimento da marinha; a expansão colonial e o comércio, inclusive o tráfico de escravizados; as vitórias sobre rivais, como a Holanda; a estabilidade política da monarquia parlamentar; a criação do Banco da Inglaterra (1694); a união com a Escócia (1707).',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q03', topicId: 'his_brasil_imperio', subject: 'História',
    topic: 'Poder Moderador e incertezas da Primeira República',
    prompt: '“Após os fatos confusos do 15 de Novembro, o Brasil mergulhou em uma década de enorme incerteza política e social. Amanheceu em 16 de novembro sem Poder Moderador, até então a chave da organização político-institucional do país. A experiência dessa falta marcou os primeiros anos da infância do que ainda viria a ser um regime.” (Renato Lessa. “A primeira década: República, natureza, desordem”. In: Edmar Bacha et al. (orgs.). 130 anos: em busca da República, 2019.)',
    subItems: [
      { letter: 'a', prompt: 'O que foi o Poder Moderador e como foi sua atuação política ao longo do Segundo Reinado?' },
      { letter: 'b', prompt: 'Indique duas das incertezas políticas e sociais vigentes nos primeiros dez anos da República.' },
    ],
    modelAnswer: [
      'Item a: um quarto poder, criado pela Constituição de 1824 e exclusivo do imperador, acima dos outros três. No Segundo Reinado, D. Pedro II o usou para nomear e demitir gabinetes, dissolver a Câmara e escolher senadores. Assim alternava liberais e conservadores no governo e arbitrava as disputas da elite, no chamado “parlamentarismo às avessas”.',
      'Item b: bastam duas. Que república adotar, entre projetos liberais, positivistas e jacobinos; o papel dos militares no governo; a relação entre União e estados; as revoltas, como a da Armada, a Federalista e Canudos; a crise econômica do Encilhamento; a situação dos ex-escravizados, sem terra nem direitos garantidos.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q04', topicId: 'his_guerra_fria_contemporaneo', subject: 'História',
    topic: 'Mães da Praça de Maio e ditaduras do Cone Sul',
    prompt: 'A imagem da prova é uma fotografia das Mães da Praça de Maio em protesto, com lenços brancos na cabeça e uma faixa que pede a aparição com vida dos desaparecidos. “Há 40 anos, as primeiras Mães da Praça de Maio [...] saíram a reclamar a reaparição, com vida, de seus filhos sequestrados. Naquele já distante 30 de abril de 1977, elas compunham um grupo de apenas 14. [...] decidiram que marchariam todas as quintas-feiras, às 15h30, com panos brancos envolvendo a cabeça, diante da Casa Rosada — sede do governo argentino. O fato de serem logo identificadas como ‘as Loucas da Praça de Maio’ diz muito não apenas sobre o machismo da sociedade argentina daquele tempo, mas também sobre o alto teor de cumplicidade, medo ou covardia de grande parte dos argentinos diante de [...] novas histórias de pessoas que iam sendo sequestradas pelos agentes da repressão da ditadura militar (1976-1983).” (Sylvia Colombo. “No começo, eram as Loucas da Praça de Maio”, 30.04.2017. www.folha.uol.com.br. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique, no excerto, o objetivo do movimento das “Mães da Praça de Maio” e uma reação de parte da sociedade aos protestos por elas realizados.' },
      { letter: 'b', prompt: 'Contextualize a situação política dominante no Cone Sul da América nos anos 1970 e indique um acontecimento essencial para a mudança política na Argentina no início dos anos 1980.' },
    ],
    modelAnswer: [
      'Item a: o objetivo era exigir a reaparição, com vida, dos filhos sequestrados pela ditadura. Parte da sociedade reagiu com preconceito e menosprezo, ao chamá-las de “loucas”, ou se calou, por medo ou cumplicidade.',
      'Item b: o Cone Sul estava sob ditaduras militares (Brasil, Chile, Uruguai, Paraguai e Argentina), apoiadas pelos Estados Unidos na Guerra Fria. Elas praticavam censura, tortura e desaparecimentos e colaboravam entre si na Operação Condor. Na Argentina, foi decisiva a derrota para o Reino Unido na Guerra das Malvinas (1982), que desmoralizou os militares e levou às eleições de 1983.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_geo_2024', topicId: 'geo_populacao_urbana_brasil', subject: 'Geografia',
    topic: 'Índia: crescimento populacional e bônus demográfico',
    prompt: '“A Organização das Nações Unidas (ONU) confirmou, por meio de projeções, que a Índia ultrapassou a China em tamanho de população no mês de abril de 2023. Com isso, a Índia se tornou o país mais populoso do planeta e tirou a preeminência chinesa que durava desde 1950, quando começou a contagem pela ONU. [...] A principal [questão] é se o país conseguirá repetir o sucesso econômico chinês nas últimas décadas, que, impulsionado por uma mão de obra abundante e barata, hoje, segundo analistas, coloca Pequim como uma superpotência em ascensão. Ainda assim, a Índia deve se beneficiar do que é chamado de ‘bônus demográfico’.” (www.estadao.com.br, 29.04.2023. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Identifique os dois conceitos que tratam do crescimento de uma população.' },
      { letter: 'b', prompt: 'Considerando o perfil demográfico indiano, explique o que é “bônus demográfico” e cite um desafio socioeconômico a ser administrado pela Índia diante dessa condição.' },
    ],
    modelAnswer: [
      'Item a: crescimento vegetativo (ou natural), a diferença entre nascimentos e mortes, e crescimento absoluto (ou total), que soma ao vegetativo o saldo migratório.',
      'Item b: é a fase em que a população em idade ativa é proporcionalmente maior que a de dependentes, crianças e idosos. Na Índia, a grande população jovem amplia a mão de obra e pode impulsionar a economia. Desafio (basta um): gerar empregos suficientes; oferecer educação e qualificação; reduzir a pobreza e a desigualdade; preparar saúde e previdência para o envelhecimento futuro.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q06', topicId: 'geo_populacao_urbana_brasil', subject: 'Geografia',
    topic: 'Deslizamentos no litoral norte: terra, moradia e risco',
    prompt: '“As chuvas torrenciais, as mais intensas de que se tem notícia no litoral norte de São Paulo, não são as responsáveis pela morte de 65 pessoas, por mais de 4 mil desabrigados e pela destruição de casas, que ocorreram com os deslizamentos de encostas em fevereiro de 2023. [...] Temos, sim, de nos indignar com as políticas públicas que levaram a essa situação [...] e enfrentar a questão central: a propriedade da terra. Primeiro foram as casas de veraneio e, nos últimos anos, os condomínios que se multiplicaram, adensaram a ocupação desses territórios e expulsaram da orla da praia os caiçaras. Os serviços demandados [...] acabaram atraindo trabalhadores de baixa renda para a região, que se somaram aos caiçaras e ocuparam as encostas dos morros, esses que desabaram. Não há opção. Os preços da terra e dos aluguéis expulsam a população de baixa renda para as encostas.” (Silvio C. Bava. “Com toda urgência”. https://diplomatique.org.br, 02.03.2023. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Sob o ponto de vista do poder público, apresente duas medidas que podem evitar desastres como o problematizado no excerto.' },
      { letter: 'b', prompt: 'Descreva como ocorre a distribuição da propriedade da terra no Brasil e como a especulação imobiliária determina a localização das moradias das pessoas de baixa renda.' },
    ],
    modelAnswer: [
      'Item a: bastam duas. Construir moradia popular em áreas seguras e bem localizadas; mapear áreas de risco e reassentar as famílias; fazer contenção de encostas, drenagem e reflorestamento; implantar sistema de alerta e plano de evacuação; fiscalizar o uso do solo.',
      'Item b: a terra é concentrada: poucos proprietários têm grande parte dela, no campo e na cidade, herança das sesmarias e da Lei de Terras de 1850. A especulação retém e valoriza os terrenos com infraestrutura e boa localização. Sem poder pagar, a população de baixa renda vai para as periferias e áreas de risco, como encostas e várzeas.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q07', topicId: 'geo_fisica_brasil', subject: 'Geografia',
    topic: 'Domínios de natureza e mares de morros',
    prompt: 'Analise o mapa “Brasil: domínios de natureza”, com os domínios amazônico, do cerrado, dos mares de morros, da caatinga, das araucárias e das pradarias, além das faixas de transição. (www.geoambientaljr.com. Adaptado.)',
    figures: fig(7, 'Mapa do Brasil com os seis domínios de natureza e as faixas de transição'),
    subItems: [
      { letter: 'a', prompt: 'Apresente duas características naturais que foram utilizadas para definir as regiões observadas no mapa.' },
      { letter: 'b', prompt: 'Descreva uma característica natural típica dos mares de morros e cite uma das causas que explicam a degradação desse domínio.' },
    ],
    modelAnswer: [
      'Item a: bastam duas: relevo, clima, vegetação, solo e hidrografia. A classificação, de Aziz Ab’Sáber, considera a combinação delas.',
      'Item b: característica (basta uma): relevo de morros arredondados, em “meia-laranja”, formados pelo intemperismo químico em rochas cristalinas sob clima quente e úmido; ou a Mata Atlântica, densa e muito biodiversa. Causa (basta uma): urbanização e industrialização do litoral; desmatamento para cana, café e pastagem; exploração de madeira desde a colonização.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q08', topicId: 'geo_economica_brasil', subject: 'Geografia',
    topic: 'Matriz elétrica e matriz energética do Brasil',
    prompt: 'Examine os gráficos sobre o Brasil em 2021. Matriz elétrica: hidráulica, 56,8%; gás natural, 12,8%; eólica, 10,6%; biomassa, 8,2%; carvão e derivados, 3,9%; derivados de petróleo, 3,0%; solar, 2,5%; nuclear, 2,2%. Matriz energética: petróleo e derivados, 34,4%; derivados da cana-de-açúcar, 16,4%; gás natural, 13,3%; hidráulica, 11,0%; lenha e carvão vegetal, 8,7%; outras renováveis, 8,7%; carvão mineral, 5,6%; nuclear, 1,3%; outras não renováveis, 0,6%. (www.epe.gov.br)',
    figures: fig(8, 'Gráficos de setores da matriz elétrica e da matriz energética do Brasil em 2021'),
    subItems: [
      { letter: 'a', prompt: 'Defina matriz elétrica e matriz energética.' },
      { letter: 'b', prompt: 'Considerando o gráfico referente à matriz elétrica brasileira, apresente duas motivações, uma natural e outra histórica, para a fonte de energia de maior percentual.' },
    ],
    modelAnswer: [
      'Item a: matriz elétrica: o conjunto de fontes usadas para gerar eletricidade. Matriz energética: o conjunto de todas as fontes de energia usadas pelo país, inclusive em transportes, indústrias e residências; a elétrica é parte dela.',
      'Item b: a maior fonte é a hidráulica. Natural: rios extensos e volumosos, alimentados por chuvas abundantes, muitos deles em planaltos, com desníveis que favorecem as quedas-d’água. Histórica: o investimento do Estado em grandes usinas a partir da industrialização dos anos 1950 e, sobretudo, no regime militar, como Itaipu, reforçado pelas crises do petróleo dos anos 1970.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q09', topicId: 'fil_etica_politica_contemporanea', subject: 'Filosofia',
    topic: 'Atividade filosófica e agente moral consciente',
    prompt: 'Texto 1: “A filosofia é diferente da ciência e da matemática. Ao contrário da ciência, ela não se apoia em experimentos ou na observação, mas apenas na reflexão. E, ao contrário da matemática, não dispõe de nenhum método formal de verificação. Ela se faz pela simples indagação e arguição, ensaiando ideias e imaginando possíveis argumentos contra elas [...]. A principal ocupação da filosofia é questionar e entender ideias muito comuns que todos nós usamos no dia a dia sem nem sequer refletir sobre elas.” (Thomas Nagel. Uma breve introdução à filosofia, 2011.) Texto 2: “O agente moral consciente é alguém imparcialmente preocupado com os interesses de cada um afetado pelo que o agente moral faz; [...] alguém que aceita princípios de conduta somente depois de examiná-los para se assegurar de que eles são justificados; alguém que está disposto a ‘ouvir a razão’ mesmo quando signifique rever convicções prévias; e alguém que, finalmente, está disposto a agir com base nos resultados de sua deliberação.” (James Rachels e Stuart Rachels. Os elementos da filosofia moral, 2013. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Com base nos textos 1 e 2, qual a característica central da atividade filosófica e como essa característica pode ser confirmada?' },
      { letter: 'b', prompt: 'Identifique a área da filosofia abordada no texto 2. Explique como a expressão “ouvir a razão” situa-se nessa área.' },
    ],
    modelAnswer: [
      'Item a: a reflexão crítica, o questionamento racional de ideias aceitas sem exame. Confirma-se pela argumentação: no texto 1, ao ensaiar ideias e imaginar objeções a elas; no texto 2, ao aceitar princípios só depois de verificar se são justificados.',
      'Item b: a ética (filosofia moral). “Ouvir a razão” é decidir como agir com base em argumentos e na consideração imparcial dos interesses de todos os afetados, e não por impulso, hábito ou interesse próprio, mesmo que isso obrigue a rever o que se pensava.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q10', topicId: 'fil_etica_politica_contemporanea', subject: 'Filosofia',
    topic: 'Mito da democracia racial e pacto da branquitude',
    prompt: 'Texto 1: “Erigiu-se no Brasil o conceito da democracia racial; […] tal expressão supostamente refletiria determinada relação concreta na dinâmica da sociedade brasileira: que pretos e brancos convivem harmoniosamente, desfrutando iguais oportunidades de existência, sem nenhuma interferência, nesse jogo de paridade social, das respectivas origens raciais ou étnicas.” (Abdias do Nascimento. O genocídio do negro brasileiro, 1978.) Texto 2: “É evidente que os brancos não promovem reuniões secretas às cinco da manhã para definir como vão manter seus privilégios e excluir os negros. Mas é como se assim fosse: as formas de exclusão e de manutenção de privilégios nos mais diferentes tipos de instituições são similares e sistematicamente negadas ou silenciadas. Esse pacto da branquitude possui um componente narcísico, de autopreservação, como se o ‘diferente’ ameaçasse o ‘normal’, o ‘universal’. [...]” (Cida Bento. O pacto da branquitude, 2022.)',
    subItems: [
      { letter: 'a', prompt: 'Explique em que consiste a expressão “democracia racial”, apresentada no texto 1 por Abdias do Nascimento, e em que consiste o conceito de “pacto da branquitude”, cunhado por Cida Bento no texto 2.' },
      { letter: 'b', prompt: 'Como a filosofia concebe tradicionalmente a noção de mito? Com base nos textos 1 e 2, defina o conceito de mito da democracia racial.' },
    ],
    modelAnswer: [
      'Item a: “democracia racial” é a ideia de que, no Brasil, negros e brancos convivem em harmonia e têm as mesmas oportunidades, sem influência da raça; o autor a questiona com o “supostamente”. “Pacto da branquitude” é o acordo não declarado pelo qual pessoas brancas preservam privilégios e excluem as negras nas instituições, enquanto negam ou silenciam essa exclusão.',
      'Item b: tradicionalmente, mito é a narrativa fantástica, aceita por crença, que explica o mundo sem demonstração racional; opõe-se ao logos. O mito da democracia racial é uma crença falsa tratada como verdade: apresenta como harmônica uma sociedade desigual, esconde o racismo e, assim, ajuda a manter os privilégios de que fala o texto 2.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unesp_2024_q11', topicId: 'fil_etica_politica_contemporanea', subject: 'Filosofia',
    topic: 'Hiperconsumo: Mafalda, Lipovetsky e a Escola de Frankfurt',
    prompt: 'Texto 1: na tirinha de Quino (Toda Mafalda, 2010), Mafalda pergunta a Miguelito, sentado diante da televisão: “Oi, Miguelito! Coisa boa na TV?”. Ele responde: “Acabei de ligar. Mas parece que se você passa desodorante, depois come salsichas e aí compra uma máquina de lavar roupas, só não é feliz se for muito idiota”. Texto 2: “O espírito de consumo conseguiu infiltrar-se até na relação com a família e a religião, com a política, com a cultura e o tempo disponível. Daí a condição profundamente paradoxal do hiperconsumidor. De um lado, este se afirma como um consumidor informado e livre, que vê seu leque de escolhas ampliar-se, age procurando otimizar a relação qualidade/preço. Do outro, os modos de vida, os prazeres e os gostos mostram-se cada vez mais sob a dependência do sistema mercantil.” (Gilles Lipovetsky. A felicidade paradoxal: ensaio sobre a sociedade de hiperconsumo, 2007. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Apresente qual crítica os textos 1 e 2 trazem em comum e cite a escola filosófica que tem por foco essa mesma reflexão.' },
      { letter: 'b', prompt: 'Em que consiste o paradoxo do hiperconsumidor e como esse paradoxo está presente no texto 1?' },
    ],
    modelAnswer: [
      'Item a: a crítica à sociedade de consumo, que associa a felicidade à compra de mercadorias e molda desejos e modos de vida. A escola é a de Frankfurt (teoria crítica), com a análise da indústria cultural por Adorno e Horkheimer.',
      'Item b: ele se considera livre e informado para escolher, mas seus gostos e prazeres dependem cada vez mais do mercado. Na tirinha, a publicidade oferece vários produtos, como se bastasse escolhê-los para ser feliz; ao mesmo tempo, dita o que é a felicidade e chama de idiota quem não a alcança assim. Miguelito, com ironia, expõe essa imposição.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q12', topicId: 'fil_moderna_racionalismo_empirismo', subject: 'Filosofia',
    topic: 'Ceticismo e empirismo; Aristóteles e Platão',
    prompt: 'Texto 1: “Examinando as explicações, o cético se depararia com teorias conflitantes, cada qual pretendendo ser a única verdadeira. Dada a falta de um critério para decidir qual dessas teorias assim opostas é a verdadeira [...], considera que todas têm igual peso. Incapaz de decidir entre elas, de fazer uma escolha, o cético se encontra então forçado a não se pronunciar.” (Jaimir Conte. “O início: Sexto Empírico e o ceticismo pirrônico”. https://revistacult.uol.com.br. Adaptado.) Texto 2: “‘Empirismo’ significa uma posição filosófica que toma a experiência como guia e critério de validade de suas afirmações […]. O termo é derivado do grego empeiria, significando basicamente uma forma de saber derivado da experiência sensível [...]. O lema do empirismo é a frase de inspiração aristotélica: ‘Nada está no intelecto que não tenha passado antes pelos sentidos’.” (Danilo Marcondes. Iniciação à história da filosofia, 2004.)',
    subItems: [
      { letter: 'a', prompt: 'Explique como o ceticismo e o empirismo abordam a construção do conhecimento de formas distintas.' },
      { letter: 'b', prompt: 'Cite a área da filosofia responsável pela temática abordada nos textos 1 e 2. Diferencie a ideia de Aristóteles, mencionada no texto 2, do entendimento de Platão sobre a aquisição do conhecimento verdadeiro.' },
    ],
    modelAnswer: [
      'Item a: o cético não encontra critério seguro para decidir entre teorias opostas e, por isso, suspende o juízo: não afirma nem nega. O empirista considera que o conhecimento é possível e tem critério: a experiência sensível, da qual ele nasce e pela qual é validado.',
      'Item b: a epistemologia (teoria do conhecimento). Para Aristóteles, o conhecimento começa nos sentidos: a partir deles o intelecto abstrai os conceitos. Para Platão, os sentidos mostram só o mundo sensível, mutável e enganoso; o conhecimento verdadeiro é o das Ideias, alcançado pela razão, pela dialética, como recordação (reminiscência) do que a alma já conhecia.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q13', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Caramujos cone: moluscos, conopeptídeos e impulso nervoso',
    prompt: '“O gênero Conus inclui mais de 900 espécies de moluscos marinhos conhecidos como caramujos cone, cujos venenos estão entre os mais poderosos descritos até agora. Essa potência deve-se principalmente à ação coordenada de centenas de pequenos peptídeos bioativos, chamados conopeptídeos, que têm como alvo diferentes canais iônicos e receptores de membrana que, assim, interferem em processos fisiológicos cruciais. Cada espécie de caramujo cone produz um veneno único. [...]” (Helena B. Fiorotti et al. Journal of Venomous Animals and Toxins including Tropical Diseases, 2023. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Que tipo de simetria corporal os caramujos apresentam? Cite uma função da concha calcária nesses animais.' },
      { letter: 'b', prompt: 'Suponha que conopeptídeos extraídos de caramujos marinhos sejam injetados no nervo motor de um camundongo. Que tipo de tecido, ligado a esse nervo motor, deixará de responder a estímulos do sistema nervoso central do camundongo? Por que após o bloqueio dos receptores de membrana dos neurônios motores do camundongo a propagação dos impulsos nervosos será impedida?' },
    ],
    modelAnswer: [
      'Item a: simetria bilateral, a dos moluscos; no adulto, ela fica mascarada pela torção do corpo, típica dos gastrópodes. Função da concha (basta uma): proteção contra predadores e choques; apoio para a inserção de músculos; proteção contra a perda de água nas espécies terrestres.',
      'Item b: o tecido muscular estriado esquelético. O impulso depende da abertura de canais iônicos na membrana, com entrada de Na⁺ e despolarização. Com os canais e receptores bloqueados, os íons não atravessam a membrana, o potencial de ação não se forma nem se propaga, e o músculo não recebe o estímulo.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q14', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Diurese após ingestão de água: ADH e néfron',
    prompt: 'Analise os gráficos, que ilustram a diurese em uma pessoa saudável após a ingestão de 1,0 L de água de uma só vez, no instante 0. A concentração osmótica da urina cai de cerca de 600 para cerca de 100 mOsm/L; a do plasma diminui muito pouco. O fluxo urinário sobe de cerca de 1 para cerca de 6 mL/min. A excreção de soluto na urina fica quase constante, pouco acima de 0,6 mOsm/min. Depois de cerca de 150 minutos, os valores voltam aos iniciais. (John E. Hall. Tratado de fisiologia médica, 2017. Adaptado.)',
    figures: fig(14, 'Três gráficos em função do tempo: concentração osmótica da urina e do plasma, taxa de fluxo urinário e excreção de soluto na urina'),
    subItems: [
      { letter: 'a', prompt: 'Em que região do néfron o sangue é filtrado? Cite a principal substância nitrogenada tóxica que é excretada na urina humana.' },
      { letter: 'b', prompt: 'De acordo com o gráfico, como varia a concentração do hormônio antidiurético (ADH) no plasma sanguíneo dessa pessoa durante os primeiros 30 minutos após a ingestão de água? Em relação à fisiologia do néfron, explique por que o resultado na taxa de fluxo urinário não provocou uma intensa excreção de soluto na urina logo após a ingestão de 1,0 L de água.' },
    ],
    modelAnswer: [
      'Item a: no corpúsculo renal: o sangue passa pelo glomérulo, e o filtrado é recolhido pela cápsula renal (de Bowman). A substância é a ureia.',
      'Item b: diminui: a água dilui o plasma, e a hipófise libera menos ADH. Com menos ADH, o ducto coletor e o final do túbulo distal ficam menos permeáveis à água, que deixa de ser reabsorvida: a urina sai em maior volume e diluída. A reabsorção de solutos, como o Na⁺, continua ao longo dos túbulos; por isso, aumenta a perda de água, mas a de soluto quase não muda.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q15', topicId: 'bio_botanica', subject: 'Biologia',
    topic: 'Uva sem semente: transcrição, óvulo e enxertia',
    prompt: '“Conhecidas no Brasil pelo nome de Thompson Seedless, as uvas brancas da variedade Sultanina são resultado de uma mutação natural que as deixou sem sementes. Pesquisadores [...] compararam o padrão de ativação do gene VviAGL11 durante o desenvolvimento de frutos de uma uva com sementes, a branca Chardonnay, usada para fazer vinho, e da Sultanina, e constataram que, na Chardonnay, o gene VviAGL11 é expresso para a formação da casca que reveste as sementes. Na Sultanina, o gene simplesmente não é ativado nessa fase e isso resulta em sementes residuais — na prática, em uvas sem semente. Tal conhecimento poderá permitir que, antes mesmo de produzir o fruto, saiba-se, por meio de testes de DNA, se a uva terá ou não sementes.” (http://revistapesquisa.fapesp.br. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Qual etapa inicial da expressão gênica não ocorre no núcleo das células da Sultanina em decorrência da inativação do gene VviAGL11? Que ácido nucleico não é imediatamente produzido devido à inativação desse gene?' },
      { letter: 'b', prompt: 'Nas uvas Thompson Seedless, que estrutura do carpelo da flor não se desenvolve completamente e resulta em sementes residuais? A enxertia é uma das técnicas empregadas na propagação vegetativa de plantas que produzem frutos sem sementes. Explique em que consiste essa técnica.' },
    ],
    modelAnswer: [
      'Item a: a transcrição. Não é produzido o RNA (o RNA mensageiro desse gene).',
      'Item b: o óvulo, que fica dentro do ovário e, fecundado, origina a semente. Na enxertia, une-se um ramo ou uma gema da planta desejada (enxerto ou cavaleiro) ao caule de outra planta enraizada (porta-enxerto ou cavalo), da mesma espécie ou de espécie próxima. Os tecidos condutores se conectam, a seiva passa, e o enxerto cresce com as características da planta de origem.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q16', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Pentóxido de vanádio: ligação, Nox e aluminotermia',
    prompt: '“O principal uso do metal vanádio é na indústria dos aços especiais, principalmente na forma da liga ferro-vanádio [...]. A empresa Vanádio de Maracás S.A. iniciou, em setembro de 2014, a produção comercial de pentóxido de vanádio, V₂O₅, oriunda de uma mina situada no município de Maracás, BA. Em 2017, a usina produziu cerca de 9 × 10³ t de pentóxido de vanádio em flocos.” (www.gov.br. Adaptado.) Massas atômicas: V = 51; O = 16. O vanádio está no grupo 5 e o oxigênio, no grupo 16.',
    subItems: [
      { letter: 'a', prompt: 'Considerando a posição dos elementos V e O na Classificação Periódica, qual deve ser o tipo de ligação química que ocorre entre esses elementos? Determine o número de oxidação do vanádio no pentóxido de vanádio.' },
      { letter: 'b', prompt: 'Um dos métodos para a obtenção do vanádio metálico é o que se baseia na reação representada pela equação não balanceada: V₂O₅ + Al → V + Al₂O₃. Faça o balanceamento dessa equação, utilizando os menores números inteiros possíveis para os coeficientes estequiométricos. Considerando rendimento de 100%, calcule a massa máxima de vanádio metálico, em t, que pode ser obtida a partir da massa de pentóxido de vanádio que foi produzida em 2017 proveniente da mina de Maracás, BA.' },
    ],
    modelAnswer: [
      'Item a: ligação iônica: o vanádio é metal e o oxigênio, ametal. 2x + 5 × (–2) = 0, logo x = +5.',
      'Item b: 3 V₂O₅ + 10 Al → 6 V + 5 Al₂O₃. Cada mol de V₂O₅ (182 g) fornece 2 mol de V (102 g). m = 9 × 10³ × 102/182 ≈ 5,04 × 10³ t.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q17', topicId: 'qui_equilibrio', subject: 'Química',
    topic: 'Indicador universal: pH e Kb do hidróxido de amônio',
    prompt: 'Um indicador universal de pH é constituído por uma mistura de indicadores ácido-base que apresentam faixas de pH de viragem e cores diferentes. As cores de um desses indicadores, a 25 ºC, são: pH 0 a 3, vermelha; 4, vermelho-alaranjada; 5, alaranjada; 6, amarela; 7, amarelo-esverdeada; 8, verde-azulada; 9, azul; 10, violeta; 11 a 14, violeta-avermelhada.',
    figures: fig(17, 'Quadro de cores do indicador universal para pH de 0 a 14'),
    subItems: [
      { letter: 'a', prompt: 'Sabendo que o hidróxido de potássio é uma base forte e que o ácido nítrico é um ácido forte, quais serão as cores apresentadas por esse indicador em uma solução aquosa 0,01 mol/L de HNO₃ e em uma solução 0,01 mol/L de KNO₃?' },
      { letter: 'b', prompt: 'A 25 ºC, o indicador citado apresentou cor violeta ao ser adicionado a uma solução aquosa 0,001 mol/L de hidróxido de amônio. A partir dessa informação e sabendo que o produto iônico da água, Kw, a 25 ºC, é igual a 1 × 10⁻¹⁴, calcule o valor aproximado da constante de ionização, Kb, do hidróxido de amônio.' },
    ],
    modelAnswer: [
      'Item a: HNO₃: ácido forte, [H⁺] = 10⁻² mol/L, pH = 2: vermelha. KNO₃: sal de ácido forte e base forte, não sofre hidrólise, pH = 7: amarelo-esverdeada.',
      'Item b: violeta indica pH 10: [H⁺] = 10⁻¹⁰ e [OH⁻] = 10⁻⁴ mol/L. NH₄OH ⇌ NH₄⁺ + OH⁻: Kb = (10⁻⁴)²/(10⁻³ – 10⁻⁴) = 10⁻⁸/(9 × 10⁻⁴) ≈ 1,1 × 10⁻⁵, ou seja, cerca de 10⁻⁵.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q18', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: '1-naftol: nitração, redução e função fenol',
    prompt: 'O 1-naftol, ou α-naftol, é uma importante matéria-prima para a produção de diversos compostos bioativos, como fármacos anti-hipertensivos, anti-inflamatórios, antimicrobianos e antimaláricos. A obtenção desse composto envolve as seguintes etapas. Etapa 1: naftaleno + HNO₃ → 1-nitronaftaleno + H₂O. Etapa 2: 1-nitronaftaleno + 3 H₂ → 1-naftilamina + 2 H₂O. Etapa 3: 1-naftilamina + H₂O → 1-naftol + NH₃.',
    figures: fig(18, 'Três etapas da síntese do 1-naftol, com as fórmulas estruturais do naftaleno, do 1-nitronaftaleno, da 1-naftilamina e do 1-naftol'),
    subItems: [
      { letter: 'a', prompt: 'Escreva a fórmula molecular do naftaleno e a função orgânica à qual pertence o 1-naftol.' },
      { letter: 'b', prompt: 'Identifique, dentre as substâncias envolvidas nessas três etapas, qual é o produto orgânico resultante de uma reação de redução e qual é o reagente orgânico de uma reação classificada como substituição aromática.' },
    ],
    modelAnswer: [
      'Item a: C₁₀H₈. Fenol: a hidroxila está ligada diretamente ao anel aromático.',
      'Item b: produto da redução: 1-naftilamina (etapa 2: o grupo –NO₂ ganha H, perde O e vira –NH₂). Reagente da substituição aromática: naftaleno (etapa 1, nitração: um H do anel é trocado por –NO₂).',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q19', topicId: 'fis_dinamica_impulsiva', subject: 'Física',
    topic: 'Bola na cama elástica: energia e impulso',
    prompt: 'Uma bola de boliche de 7 kg é abandonada do repouso, de uma altura h₀, e cai verticalmente sobre uma cama elástica, que se comporta como uma mola ideal, conforme a figura 1. Essa bola toca a cama elástica com 8 m/s de velocidade e, a partir desse instante, sofre a ação de uma força F vertical para cima, de intensidade variável, aplicada pela cama elástica, além da força peso, P. Sob ação apenas dessas duas forças, a bola para 0,5 s após ter tocado a cama elástica, conforme a figura 2. A partir desse ponto, a bola é impulsionada verticalmente para cima, perdendo contato com a cama elástica no momento em que sua velocidade é v, conforme a figura 3. Desprezando todas as forças dissipativas e adotando g = 10 m/s², calcule:',
    figures: fig(19, 'Três momentos: queda da altura h₀ até tocar a cama elástica a 8 m/s; bola parada com as forças F e P; bola subindo com velocidade v'),
    subItems: [
      { letter: 'a', prompt: 'o valor de h₀, em metros, e a energia cinética da bola, em J, no instante em que ela perde contato com a cama elástica, em seu movimento de subida.' },
      { letter: 'b', prompt: 'o valor médio da força F, em N, aplicada pela cama elástica sobre a bola para pará-la em 0,5 s.' },
    ],
    modelAnswer: [
      'Item a: v² = 2·g·h₀: 64 = 20h₀, logo h₀ = 3,2 m. Sem dissipação, a bola volta ao mesmo nível com a mesma energia: Ec = 7 × 8²/2 = 224 J.',
      'Item b: teorema do impulso, com o sentido positivo para cima: (F – P)·Δt = m·Δv. (F – 70) × 0,5 = 7 × 8 = 56, logo F – 70 = 112 e F = 182 N.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q20', topicId: 'fis_ondas_fundamentos', subject: 'Física',
    topic: 'Ondas de gravidade: quando uma onda é rasa',
    prompt: 'Ondas de gravidade são fenômenos periódicos que se manifestam na superfície de separação de dois meios fluidos como a água de um oceano e a atmosfera. Nesse caso, as ondas de gravidade são classificadas como ondas rasas se a profundidade da água do oceano (h) for menor do que a metade do comprimento da onda (λ) e, para ondas rasas, sua velocidade de propagação é dada por v = √(g·h), sendo g a aceleração da gravidade local. Considere um local em que a profundidade da água seja 4.000 m e g = 10 m/s².',
    figures: fig(20, 'Onda na superfície do oceano, com o comprimento de onda λ, a velocidade v e a profundidade h até o fundo'),
    subItems: [
      { letter: 'a', prompt: 'Nesse local, uma onda de gravidade se propaga com frequência f = 1/400 Hz e pode ser classificada como onda rasa. Calcule seu comprimento de onda, em metros.' },
      { letter: 'b', prompt: 'Uma outra onda se propaga nesse mesmo local com velocidade de 30 m/s e tem período de oscilação de 100 s. Essa onda pode ser classificada como uma onda rasa? Justifique sua resposta com base na classificação de ondas rasas.' },
    ],
    modelAnswer: [
      'Item a: v = √(10 × 4.000) = 200 m/s. λ = v/f = 200 × 400 = 80.000 m (8 × 10⁴ m).',
      'Item b: não. λ = v·T = 30 × 100 = 3.000 m, e λ/2 = 1.500 m. A profundidade, 4.000 m, é maior que 1.500 m: a condição h < λ/2 não é satisfeita.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_fis_2024', topicId: 'fis_eletrostatica', subject: 'Física',
    topic: 'Abelha eletrizada: carga, força e campo elétrico',
    prompt: 'Devido ao atrito com o ar, insetos voadores podem acumular uma pequena quantidade de carga elétrica positiva em seu corpo enquanto voam. Considere uma abelha que tenha acumulado uma carga elétrica q = 3,2 × 10⁻¹¹ C voando nas proximidades de uma flor, no centro da qual havia sido colocada uma carga elétrica, também positiva, Q = 4 × 10⁻¹¹ C, em um experimento que investigava a eletrização dos corpos dos insetos. Nesse experimento observou-se que a menor distância a que essa abelha chegava do centro da flor era d = 20 cm = 2 × 10⁻¹ m, a partir da qual se afastava, voando para longe, sugerindo que existia um campo elétrico mínimo (E_mín) ao qual as abelhas são sensíveis. Adote para a carga elétrica elementar o valor 1,6 × 10⁻¹⁹ C e, para a constante eletrostática do ar, o valor 9 × 10⁹ N·m²/C².',
    figures: fig(21, 'Abelha com carga q à distância d de uma flor com carga Q'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a diferença entre o número de prótons e o número de elétrons que essa abelha tem em seu corpo, por estar eletrizada com a carga q positiva. Essa diferença deve-se ao fato de a abelha ter perdido elétrons ou ganhado prótons durante seu voo? Justifique sua resposta com base na posição dessas partículas nos átomos, segundo o modelo atômico clássico.' },
      { letter: 'b', prompt: 'Calcule a intensidade da força de repulsão, em N, entre a abelha e a flor, quando elas estão a 20 cm uma da outra. Calcule, também, a intensidade de E_mín, em N/C.' },
    ],
    modelAnswer: [
      'Item a: n = q/e = 3,2 × 10⁻¹¹/(1,6 × 10⁻¹⁹) = 2 × 10⁸. A abelha perdeu elétrons: eles ficam na eletrosfera, mais afastados do núcleo e menos presos ao átomo, e podem ser arrancados por atrito. Os prótons estão no núcleo e não são transferidos assim.',
      'Item b: F = k·Q·q/d² = 9 × 10⁹ × 4 × 10⁻¹¹ × 3,2 × 10⁻¹¹/(4 × 10⁻²) = 2,88 × 10⁻¹⁰ N. E_mín = F/q = 2,88 × 10⁻¹⁰/(3,2 × 10⁻¹¹) = 9 N/C.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q22', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Roleta: probabilidade proporcional ao ângulo',
    prompt: 'A figura indica uma roleta circular, dividida em cinco setores, com ângulos centrais de 120º, 90º, 75º, 45º e 30º. As posições finais do ponteiro giratório da roleta, após um giro aleatório em torno do centro do círculo, possuem mesmas probabilidades. Se, após o giro, o ponteiro para sobre a linha compartilhada por setores circulares contíguos, ele é girado novamente.',
    figures: fig(22, 'Roleta com cinco setores de 120º, 45º, 30º, 90º e 75º'),
    subItems: [
      { letter: 'a', prompt: 'Girando-se ao acaso o ponteiro da roleta até que ele pare em uma região do interior de algum dos cinco setores, qual a probabilidade de que o ângulo central do setor seja obtuso? E qual a probabilidade de que esse ângulo seja agudo?' },
      { letter: 'b', prompt: 'Girando-se ao acaso duas vezes o ponteiro da roleta e anotando-se os dois ângulos obtidos, qual é a probabilidade de que ao menos um deles seja ângulo interno de um polígono regular?' },
    ],
    modelAnswer: [
      'Item a: a probabilidade de cada setor é seu ângulo sobre 360º. Obtuso: só o de 120º: 120/360 = 1/3. Agudos: 75º + 45º + 30º = 150º: 150/360 = 5/12.',
      'Item b: ângulos internos de polígonos regulares: 60º, 90º, 108º, 120º e assim por diante. Servem 90º (quadrado) e 120º (hexágono). Em um giro, a chance de não sair nenhum dos dois é 150/360 = 5/12. Em dois giros: (5/12)² = 25/144. Resposta: 1 – 25/144 = 119/144.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q23', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Prisma em forma de N: semelhança e volume',
    prompt: 'Um prisma reto, de 10 cm de altura, tem base representada pela letra N, composta por dois retângulos congruentes ABIJ e DEFG, e pelo paralelogramo CDHI, com AJ = 12 cm, BC = x cm, AD = (x – 1) cm e BD = 6 cm, como mostra a figura. C está no lado BI, e H, no lado DG.',
    figures: fig(23, 'Letra N formada pelos retângulos ABIJ e DEFG e pelo paralelogramo CDHI, com as medidas 12 cm, x cm, 6 cm e x – 1 cm'),
    subItems: [
      { letter: 'a', prompt: 'Considerando que os triângulos CBD e JAD são semelhantes, mostre que x = 9.' },
      { letter: 'b', prompt: 'Considerando x = 9 cm, calcule o volume do prisma.' },
    ],
    modelAnswer: [
      'Item a: CB/JA = BD/AD: x/12 = 6/(x – 1). Logo x(x – 1) = 72, isto é, x² – x – 72 = 0, com raízes 9 e –8. Como x é comprimento, x = 9.',
      'Item b: AD = 8, então AB = 8 – 6 = 2 cm. Retângulos: 2 × (2 × 12) = 48 cm². Paralelogramo: base CI = 12 – 9 = 3 cm e altura BD = 6 cm: 18 cm². Base: 66 cm². Volume: 66 × 10 = 660 cm³.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q24', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Função seno: ponto de máximo, raiz e reta',
    prompt: 'Seja f: ℝ → ℝ a função dada por f(x) = 2·sen(3x – π/3). No gráfico de f(x), estão marcados os pontos P, Q e R. O ponto P localiza-se na interseção do gráfico de f(x) com o eixo das ordenadas. Q é o ponto do gráfico de menor abscissa positiva para o qual f(x) é máximo. O ponto R localiza-se na segunda interseção positiva do gráfico de f(x) com o eixo das abscissas. A reta r passa pelos pontos Q e R, como se vê na imagem.',
    figures: fig(24, 'Gráfico da função seno com os pontos P no eixo vertical, Q em um máximo, R em uma raiz e a reta r por Q e R'),
    subItems: [
      { letter: 'a', prompt: 'Determine as coordenadas do ponto P.' },
      { letter: 'b', prompt: 'Determine o coeficiente angular da reta r.' },
    ],
    modelAnswer: [
      'Item a: f(0) = 2·sen(–π/3) = –√3. P = (0, –√3).',
      'Item b: Q: 3x – π/3 = π/2, logo x = 5π/18 e y = 2. Raízes positivas: 3x – π/3 = 0 dá x = π/9; 3x – π/3 = π dá x = 4π/9, que é a segunda: R = (4π/9, 0). m = (0 – 2)/(8π/18 – 5π/18) = –2/(π/6) = –12/π.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2024_q25', topicId: 'por_texto', subject: 'Português',
    topic: 'Charge de Millôr: expressão ao pé da letra e voz passiva',
    prompt: 'A charge de Millôr Fernandes, publicada originalmente em 12.03.1969 (Guia Millôr da filosofia, 2016), mostra dois homens frente a frente. O da esquerda diz: “E eu tive que engolir minhas próprias palavras”. O balão com essa fala não sai da boca dele: a ponta do balão está na altura de seu quadril.',
    subItems: [
      { letter: 'a', prompt: 'Explicite a relação de sentido estabelecida entre a expressão “engolir minhas próprias palavras” e a imagem da charge.' },
      { letter: 'b', prompt: 'Reescreva na voz passiva a fala que compõe a charge.' },
    ],
    modelAnswer: [
      'Item a: “engolir as próprias palavras” é expressão figurada: significa voltar atrás, desdizer-se. A imagem a toma em sentido literal: as palavras foram de fato engolidas, percorreram o corpo e saem não pela boca, mas pela parte de baixo dele. O choque entre os dois sentidos produz o humor.',
      'Item b: E minhas próprias palavras tiveram que ser engolidas por mim. (O objeto direto vira sujeito, e o verbo “ter” concorda com ele, no plural.)',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2024_q26', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Círculo vicioso: inveja e voz do narrador', prompt: circulo,
    subItems: [
      { letter: 'a', prompt: 'Que sentimento permeia todo o poema? O que motiva esse sentimento?' },
      { letter: 'b', prompt: 'Além das vozes do vaga-lume, da estrela, da lua e do sol, que outra voz há no poema? Transcreva um verso em que essa outra voz se manifesta.' },
    ],
    modelAnswer: [
      'Item a: a inveja, ligada à insatisfação consigo mesmo. Cada um vê no outro algo que julga melhor do que o que tem, em geral o brilho, e deseja ser esse outro; o sol, no topo, se cansa do próprio esplendor e quer a simplicidade do vaga-lume.',
      'Item b: a voz do narrador (o eu lírico que conta a cena). Um verso (basta um): “Bailando no ar, gemia inquieto vaga-lume:”; “Mas a estrela, fitando a lua, com ciúme:”; “Mas a lua, fitando o sol, com azedume:”; “Mas o sol, inclinando a rútila capela:”.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2024_q27', topicId: 'por_norma_culta', subject: 'Português',
    topic: 'Círculo vicioso: título e prefixação', prompt: circulo,
    subItems: [
      { letter: 'a', prompt: 'Considerando o conteúdo do poema, justifique o seu título (“Círculo vicioso”).' },
      { letter: 'b', prompt: 'Cite uma palavra do poema formada por prefixação e identifique o sentido de seu prefixo.' },
    ],
    modelAnswer: [
      'Item a: o desejo passa do vaga-lume à estrela, da estrela à lua, da lua ao sol e deste volta ao vaga-lume, onde começou. A sequência se fecha em círculo e pode se repetir sem fim: é viciosa porque a insatisfação nunca se resolve.',
      'Item b: basta uma: “imortal” (im-, negação), “inquieto” (in-, negação) ou “desmedida” (des-, negação: sem medida).',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2024_q28', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Círculo vicioso: forma parnasiana e rimas ricas', prompt: circulo,
    subItems: [
      { letter: 'a', prompt: 'Do ponto de vista formal, a que período literário o poema se alinha? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Rima rica é aquela que ocorre entre palavras de classes gramaticais diferentes. Identifique duas rimas ricas empregadas no poema.' },
    ],
    modelAnswer: [
      'Item a: ao Parnasianismo. O poema é um soneto, em versos alexandrinos (doze sílabas), com rimas regulares, vocabulário raro (“rútila capela”, “nume”, “umbela”) e referência clássica (“grega coluna”): o cuidado com a forma é próprio desse período.',
      'Item b: bastam duas, como “janela” (substantivo) e “bela” (adjetivo); “aquela” (pronome) e “capela” (substantivo); “resume” (verbo) e “nume” (substantivo); “aquela” (pronome) e “umbela” (substantivo).',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q29', topicId: 'por_texto', subject: 'Português',
    topic: 'A lebre e o camaleão: provérbio e discurso indireto', prompt: cokwe,
    subItems: [
      { letter: 'a', prompt: 'Cite um provérbio que poderia servir como “moral da história” para o conto cokwe. Justifique sua resposta.' },
      { letter: 'b', prompt: 'Reescreva em discurso indireto o seguinte trecho do conto cokwe: “Ao desafio respondia o camaleão: — Chegarei a meu tempo.”' },
    ],
    modelAnswer: [
      'Item a: “A pressa é inimiga da perfeição” ou “Devagar se vai ao longe”. A lebre, apressada, perdeu os panos que conseguiu e ficou cinzenta; o camaleão, lento e constante, juntou muitos tecidos e ficou colorido.',
      'Item b: Ao desafio, o camaleão respondia que chegaria a seu tempo. (O futuro do presente passa a futuro do pretérito, e “meu” passa a “seu”.)',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2024_q30', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'A lebre e o camaleão: fábula, personificação e ordem direta', prompt: cokwe,
    subItems: [
      { letter: 'a', prompt: 'Ao se referir à tartaruga no 1º parágrafo de sua crônica, Ana Paula Tavares recorre à intertextualidade. Que gênero literário está implícito no comentário da cronista? Que recurso expressivo ligaria de modo imediato esse gênero literário ao conto cokwe?' },
      { letter: 'b', prompt: 'Reescreva em ordem direta os trechos “Dizem os antigos que a lebre e o camaleão resolveram ir pelos caminhos das caravanas” (conto cokwe) e “À tartaruga estão reservados outros papéis” (crônica de Ana Paula Tavares).' },
    ],
    modelAnswer: [
      'Item a: a fábula: a cronista alude a “A lebre e a tartaruga”, atribuída a Esopo. O recurso é a personificação (prosopopeia): os animais falam e agem como pessoas.',
      'Item b: “Os antigos dizem que a lebre e o camaleão resolveram ir pelos caminhos das caravanas.” “Outros papéis estão reservados à tartaruga.”',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2024_q31', topicId: 'por_texto', subject: 'Português',
    topic: 'Giannetti: a corrida do consumo e a interlocução', prompt: giannetti,
    subItems: [
      { letter: 'a', prompt: 'O que o autor entende por “corrida armamentista do consumo”? De que imagem (ou alegoria) o autor se vale no segundo parágrafo para ilustrar a dinâmica dessa corrida armamentista do consumo?' },
      { letter: 'b', prompt: 'Transcreva um pequeno trecho do texto em que o narrador se dirige diretamente a seu leitor. Justifique sua escolha.' },
    ],
    modelAnswer: [
      'Item a: é a competição em que cada um consome mais para acompanhar o que os outros têm. Como todos fazem o mesmo, o padrão sobe, e ninguém fica satisfeito: só trabalham mais ou se endividam. A imagem é a dos hamsters em esferas rotatórias, que correm cada vez mais sem sair do lugar. O carrossel de que é preciso “pular fora” reforça a ideia.',
      'Item b: “Imagine uma corrida”. O verbo no imperativo se dirige ao leitor (você) e o convida a participar do raciocínio.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2024_q32', topicId: 'por_sintaxe', subject: 'Português',
    topic: 'Giannetti: sinônimos e locução condicional', prompt: giannetti,
    subItems: [
      { letter: 'a', prompt: '“Nenhum consumidor é uma ilha: existe uma forte e intrincada interdependência entre os anseios de consumo das pessoas.” (2º parágrafo) Cite um sinônimo para cada um dos termos sublinhados na prova: “intrincada” e “anseios”.' },
      { letter: 'b', prompt: '“nenhum dos envolvidos, a não ser que adote a opção radical de se tornar um ‘excêntrico’ e ‘pular fora do carrossel’, consegue isoladamente escapar da armadilha.” (2º parágrafo) Reescreva apenas a oração subordinada do trecho transcrito, substituindo a locução conjuntiva por outra de valor semântico equivalente.' },
    ],
    modelAnswer: [
      'Item a: “intrincada”: complexa, complicada ou emaranhada. “Anseios”: desejos, vontades ou aspirações.',
      'Item b: a menos que adote a opção radical de se tornar um “excêntrico” e “pular fora do carrossel”. Também cabe “salvo se adotar”. O valor é de condição.',
    ],
    suggestedMinutes: 6,
  },
  {
    ...base, id: 'disc_unesp_2024_q33', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Uncanny valley: definição e sensações', prompt: valley,
    subItems: [
      { letter: 'a', prompt: 'De acordo com o item “Introduction”, explique o que é “uncanny valley”. Cite duas sensações que podem ser causadas quando as pessoas experimentam o efeito do “vale da estranheza”.' },
      { letter: 'b', prompt: 'De acordo com o item “Introduction”, cite duas situações da vida real que podem fazer com que as pessoas experimentem o efeito do “vale da estranheza”. Por que esse efeito pode acontecer?' },
    ],
    modelAnswer: [
      'Item a: é o termo que descreve a relação entre a aparência humana de um objeto robótico e a reação emocional que ele provoca: robôs humanoides muito realistas causam incômodo. Sensações (bastam duas): desconforto, repulsa, estranheza, nojo, arrepio.',
      'Item b: assistir a um filme de animação feito por computador e jogar videogame. Acontece porque a figura parece quase real, mas a pequena diferença entre “quase humano” e “totalmente humano” é percebida e incomoda.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2024_q34', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Uncanny valley: robótica, cinema e games', prompt: valley,
    subItems: [
      { letter: 'a', prompt: 'De acordo com o item “Robotics”, como as tecnologias assistivas devem ser projetadas para que possam ser aceitas? O que pode acontecer se o design da tecnologia assistiva cair no “vale da estranheza”?' },
      { letter: 'b', prompt: 'De acordo com o item “Film”, qual é a estratégia utilizada em animações para evitar que elas caiam no “vale da estranheza”? De acordo com o item “Game Design”, como o efeito do “vale da estranheza” pode ser útil para criar determinadas sensações nos jogadores de videogames?' },
    ],
    modelAnswer: [
      'Item a: devem ser úteis e atraentes, sem causar desconforto ou desconfiança. Se caírem no “vale da estranheza”, tendem a ser mal recebidas e usadas com menos frequência.',
      'Item b: criar personagens pouco realistas, com olhos grandes demais e outros traços exagerados. Nos games, os criadores podem usar o efeito de propósito, para que os jogadores sintam antipatia ou aversão pelos vilões.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2024_q35', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Music therapy: benefícios e a câmara anecoica', prompt: music,
    subItems: [
      { letter: 'a', prompt: 'De acordo com o primeiro parágrafo, por que os benefícios da música vão além do entretenimento? Para as pessoas com demência, quais podem ser os benefícios da música?' },
      { letter: 'b', prompt: 'Por qual motivo a câmara anecoica citada no segundo parágrafo ganhou destaque internacional? O que aconteceu com Beatie Wolfe nessa câmara anecoica?' },
    ],
    modelAnswer: [
      'Item a: porque a música pode melhorar a função cognitiva, aumentar a neuroplasticidade do cérebro e retardar o declínio cognitivo. Para pessoas com demência, pode evocar memórias e fortalecer o senso de identidade.',
      'Item b: porque aparece no Guinness World Records, o livro dos recordes, como a sala mais silenciosa do mundo. Beatie Wolfe viveu uma “reinicialização sensorial”: seu sistema nervoso se acalmou, e ela pôde ouvir o som de forma pura.',
    ],
    suggestedMinutes: 6,
  },
  {
    ...base, id: 'disc_unesp_2024_q36', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Music therapy: equilíbrio, contraste e riscos', prompt: music,
    subItems: [
      { letter: 'a', prompt: 'De acordo com o segundo parágrafo, que tipo de equilíbrio faz bem à nossa saúde? No início do terceiro parágrafo, o termo “However” estabelece qual tipo de relação com o parágrafo anterior?' },
      { letter: 'b', prompt: 'De acordo com o terceiro parágrafo, quais aspectos negativos podem ser desencadeados na terapia por meio da música? Por que deve haver mais pesquisas sobre o poder da música?' },
    ],
    modelAnswer: [
      'Item a: o equilíbrio entre som e silêncio. “However” (no entanto) estabelece relação de oposição, de contraste: depois dos benefícios, o texto apresenta desvantagens.',
      'Item b: lembranças traumáticas e reações negativas a certos tipos de música. É preciso pesquisar mais por causa do efeito que a música pode ter, sobretudo na evolução da demência.',
    ],
    suggestedMinutes: 6,
  },
];

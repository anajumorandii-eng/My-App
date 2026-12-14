import type { EssayModel } from '../types';

export const ufmsEssayModels: EssayModel[] = [
  {
    year: 2026,
    theme: 'Os impactos da conectividade na convivência social',
    shape: 'O tema pede uma avaliação dos efeitos da conexão digital sobre a convivência. Observe o que muda no modo de cooperar, discordar e lidar com diferenças.',
    thesis: 'A conexão digital facilita a cooperação entre pessoas próximas, mas pode empobrecer a convivência quando transforma divergências em disputas públicas.',
    recorteTraps: [
      'Limitar-se ao tempo de tela ou à saúde individual, sem explicar o efeito nas relações entre as pessoas.',
      'Listar vantagens e desvantagens da internet sem indicar em que condições cada efeito ocorre.',
    ],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'Quando moradores de uma rua trocam avisos pelo celular, uma ferramenta digital passa a fazer parte de relações que já existiam no bairro. A facilidade de comunicação, entretanto, altera tanto a maneira de oferecer ajuda quanto a forma de expor conflitos. Por isso, a conectividade pode fortalecer a cooperação cotidiana ou enfraquecer o diálogo. A diferença depende de quanto o meio digital amplia as oportunidades de encontro e de quanto ele substitui a escuta necessária à convivência.',
        doesWhat: ['Adequação temática: situa a conectividade nas relações cotidianas.', 'Estrutura: formula a tese e anuncia os dois efeitos.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'As redes locais reduzem o esforço de descobrir quem precisa de ajuda e quem pode oferecê-la. Se uma chuva intensa interrompe o trânsito, por exemplo, moradores podem avisar sobre uma rua alagada e combinar o apoio a quem tem mobilidade reduzida. A troca de mensagens permite que pessoas com horários distintos participem da mesma decisão. Nesse caso, a conexão cria condições para uma ação coletiva que continua fora da tela. O ganho para a convivência está na ajuda prestada, que depende da informação compartilhada, mas exige participação concreta.',
        doesWhat: ['Progressão: explica como a facilidade de comunicação se converte em cooperação.', 'Coesão: retoma o exemplo com “nesse caso” e deriva dele uma conclusão parcial.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'A presença de uma plateia, porém, muda o incentivo para resolver discordâncias. Num grupo de moradores, uma crítica sobre barulho pode ganhar respostas de pessoas alheias à situação antes que os envolvidos consigam conversar. O problema original passa a disputar atenção com juízos sobre a reputação dos vizinhos. Quanto mais difícil se torna recuar sem parecer derrotado, menor a chance de negociar. Isso explica por que a velocidade que ajuda numa emergência pode prejudicar um debate que exige contexto e tempo.',
        doesWhat: ['Argumentação: demonstra o mecanismo que amplia um conflito.', 'Coerência: relaciona o segundo argumento ao efeito da velocidade discutido no primeiro.'],
      },
      {
        role: 'Conclusão',
        text: 'A qualidade da convivência, portanto, depende do uso que as pessoas fazem da comunicação rápida. Uma comunidade ganha quando usa a rede para mobilizar ajuda e escolhe conversas mais reservadas quando precisa resolver um desacordo. Preservar essa diferença permite aproveitar a conectividade e manter o espaço em que os vínculos se constroem: a capacidade de escutar e responder pelas próprias decisões diante dos outros.',
        doesWhat: ['Estrutura: fecha a tese com uma consequência dos argumentos.', 'Norma-padrão: mantém registro formal e relações sintáticas claras.'],
      },
    ],
    repertoire: [
      { item: 'Rede de ajuda da vizinhança', proves: 'que a circulação da informação pode facilitar a ação coletiva' },
      { item: 'Efeito de plateia num grupo de mensagens', proves: 'que a publicidade da disputa pode dificultar a negociação' },
    ],
  },
  {
    year: 2025,
    theme: 'Ações individuais no combate às mudanças climáticas: obrigação moral ou solução ineficiente?',
    shape: 'A pergunta exige julgar o alcance das ações individuais. Diferencie responsabilidade moral, efeito agregado e condições que permitem reduzir emissões.',
    thesis: 'A ação individual é uma responsabilidade proporcional às escolhas disponíveis e produz efeito quando se soma a mudanças na infraestrutura e nas regras coletivas.',
    recorteTraps: ['Discutir apenas a gravidade das mudanças climáticas, sem avaliar o papel individual.', 'Atribuir às pessoas a mesma responsabilidade, ignorando diferenças de renda e alternativas disponíveis.'],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'Ao escolher como se deslocar, uma pessoa toma uma decisão cotidiana que se repete milhares de vezes em uma cidade. A repetição dá alcance coletivo a escolhas que parecem pequenas. Ainda assim, as opções disponíveis dependem de fatores como a oferta de transporte público e as distâncias entre moradia e trabalho. Assim, agir individualmente é uma responsabilidade proporcional à liberdade de escolha, cuja eficácia aumenta quando as instituições tornam sustentáveis os hábitos que esperam da população.',
        doesWhat: ['Tema: responde à tensão entre obrigação e eficácia.', 'Estrutura: delimita a tese pela liberdade de escolha e pela escala.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'Uma emissão evitada por uma pessoa parece pouco diante da dimensão do problema climático. Esse raciocínio, aplicado a todos, tornaria aceitável qualquer comportamento que só causa dano relevante quando repetido. Se há uma alternativa viável de transporte coletivo para um trajeto, adotá-la reduz a demanda por deslocamentos individuais. Quando a escolha se torna frequente, pode ainda fortalecer a demanda por linhas mais convenientes. A responsabilidade individual nasce, portanto, da participação num efeito acumulado e da possibilidade de colaborar com uma mudança mais ampla.',
        doesWhat: ['Progressão: desenvolve a passagem do efeito individual ao agregado.', 'Coerência: especifica a condição de haver uma alternativa viável.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'A escala do problema, contudo, exige examinar quem determina as condições de consumo. Uma família que mora longe do emprego e dispõe de ônibus esporádicos pode precisar do automóvel para manter sua renda. Se a cidade amplia a oferta, integra tarifas e organiza o uso do solo, mais pessoas conseguem substituir viagens motorizadas individuais. De modo semelhante, regras para edifícios e veículos podem diminuir a emissão associada a escolhas que os usuários sequer controlam. A infraestrutura dá a muitas pessoas a oportunidade de agir simultaneamente.',
        doesWhat: ['Argumentação: mostra o limite concreto de escolhas isoladas.', 'Coesão: usa o contraste para avançar a tese e mantém o mesmo eixo de análise.'],
      },
      {
        role: 'Conclusão',
        text: 'Cabe, portanto, adotar escolhas de menor impacto quando elas estiverem ao alcance e apoiar políticas que multipliquem essas oportunidades. O dever individual tem sentido porque emissões e mudanças de hábito se acumulam. A eficácia cresce quando empresas e governos assumem responsabilidades maiores sobre a energia, o transporte e a produção. Nessa relação entre decisão pessoal e organização coletiva, a ação cotidiana passa a integrar uma resposta compatível com a escala do desafio.',
        doesWhat: ['Estrutura: sintetiza o julgamento sobre dever e efeito.', 'Norma-padrão: preserva paralelismo ao indicar as duas responsabilidades.'],
      },
    ],
    repertoire: [
      { item: 'Transporte coletivo e localização das moradias', proves: 'que a viabilidade de mudar um hábito depende da organização da cidade' },
      { item: 'Ação coletiva', proves: 'que consequências pequenas se tornam relevantes quando se acumulam' },
    ],
  },
  {
    year: 2024,
    theme: 'O direito às artes como direito à condição humana',
    shape: 'O enunciado pede justificar por que criar e fruir arte faz parte da condição humana e o que esse reconhecimento implica para o acesso.',
    thesis: 'As artes permitem dar forma à experiência, conhecer outros modos de viver e participar da criação cultural. Garantir acesso às artes amplia o exercício dessas capacidades.',
    recorteTraps: ['Defender investimentos apenas pelo retorno econômico, deixando de explicar o valor humano das artes.', 'Reduzir o direito às artes à entrada em museus, sem considerar criação, circulação e diversidade cultural.'],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'Uma peça de teatro reúne pessoas para acompanhar uma experiência que nenhuma delas precisa ter vivido. Durante a apresentação, gestos e palavras dão forma a conflitos que o público pode interpretar e discutir. A cena exemplifica uma capacidade humana: transformar a experiência em linguagem e compartilhá-la. Tratar o acesso às artes como direito significa reconhecer o valor dessa capacidade e criar condições para que ela seja exercida por pessoas de diferentes origens, como público e como produtoras de cultura.',
        doesWhat: ['Tema: liga o acesso à arte a uma capacidade humana.', 'Estrutura: anuncia fruição e criação como eixos do texto.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'As artes ampliam as maneiras de compreender a própria vida e a de outras pessoas. Um romance pode apresentar a mesma situação pelas perspectivas de personagens que ocupam posições sociais distintas. O leitor acompanha motivações e limites que talvez passassem despercebidos em uma notícia ou em seu contato cotidiano. É nesse sentido que a literatura, como sustenta Antonio Candido ao defendê-la como direito, participa da formação humana. O contato com a invenção artística fortalece a capacidade de imaginar, elaborar sentimentos e reconsiderar juízos.',
        doesWhat: ['Argumentação: explica o mecanismo formativo e integra o repertório à tese.', 'Coesão: liga o exemplo do romance ao argumento geral sobre as artes.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'A possibilidade de produzir e compartilhar arte depende também das condições oferecidas pela sociedade. Uma escola que mantém biblioteca, instrumentos e espaço para ensaios permite que estudantes experimentem linguagens às quais talvez não tivessem acesso. Quando a produção circula no bairro, os moradores podem se reconhecer em histórias e vozes com pouca visibilidade. A Constituição brasileira, ao prever o exercício dos direitos culturais e o acesso às fontes da cultura nacional, dá base para que o poder público trate essas condições como parte da cidadania.',
        doesWhat: ['Progressão: passa da fruição individual às condições de criação e circulação.', 'Adequação: usa a referência constitucional para fundamentar a dimensão de direito.'],
      },
      {
        role: 'Conclusão',
        text: 'O acesso às artes é, portanto, parte de uma vida em que as pessoas podem interpretar o mundo, inventar outras possibilidades e participar da vida cultural. Bibliotecas, escolas e espaços comunitários tornam esse direito concreto ao aproximar tanto as obras quanto os meios de produzi-las. Quanto maior a possibilidade de fruir e criar, mais pessoas podem participar da construção das imagens, das histórias e dos sentidos que dão forma à experiência comum.',
        doesWhat: ['Estrutura: conclui retomando os dois eixos da tese.', 'Norma-padrão: organiza a síntese com vocabulário preciso e paralelismo.'],
      },
    ],
    repertoire: [
      { item: 'Antonio Candido, O direito à literatura', proves: 'que a experiência literária participa da formação humana' },
      { item: 'Constituição Federal, artigo 215', proves: 'que direitos culturais abrangem seu exercício e o acesso às fontes da cultura' },
    ],
  },
  {
    year: 2023,
    theme: 'A cultura da paz e da não-violência como alicerce para o verdadeiro desenvolvimento',
    shape: 'A expressão “verdadeiro desenvolvimento” pede definir como a violência afeta as possibilidades de viver, aprender e participar da sociedade.',
    thesis: 'A cultura da paz sustenta o desenvolvimento ao permitir que as pessoas resolvam conflitos com segurança e participem das instituições que afetam sua vida.',
    recorteTraps: ['Confundir paz com silêncio ou obediência e deixar de explicar como resolver conflitos.', 'Medir desenvolvimento apenas pelo crescimento econômico, sem discutir as capacidades humanas.'],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'Uma cidade pode construir escolas e ampliar a produção sem que todos os moradores consigam circular com segurança ou participar de decisões coletivas. Nessa situação, os recursos crescem, mas parte da população permanece impedida de utilizá-los. Por isso, a cultura da paz integra as bases do desenvolvimento: ao favorecer formas seguras de lidar com conflitos e ampliar a confiança nas instituições, ela torna possível usufruir dos bens e oportunidades que a sociedade produz.',
        doesWhat: ['Tema: define desenvolvimento para além do volume de recursos.', 'Estrutura: apresenta segurança e participação como eixos.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'A violência restringe oportunidades mesmo quando os serviços existem. Se o caminho até a escola expõe os alunos a agressões repetidas, faltar às aulas pode parecer a decisão mais segura. A interrupção da aprendizagem diminui as opções de trabalho e limita o acesso a espaços de participação. O economista Amartya Sen entende o desenvolvimento como ampliação de liberdades reais. O exemplo da escola mostra o que isso significa: a vaga só se converte em oportunidade quando o estudante pode frequentá-la com regularidade e segurança.',
        doesWhat: ['Argumentação: demonstra a cadeia entre violência, evasão e perda de oportunidades.', 'Coerência: aplica o conceito de liberdade real ao caso da escola.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'Uma cultura de não violência também depende de instituições que acolham divergências. Uma escola com regras claras contra intimidação, canais de escuta e proteção para quem denuncia permite enfrentar conflitos antes que se agravem. Escutar as partes e responsabilizar quem agride ajuda a reconstruir a confiança em soluções coletivas. Essa ideia se aproxima do Objetivo de Desenvolvimento Sustentável 16, que liga sociedades pacíficas a acesso à justiça e instituições responsáveis. A participação se torna mais provável quando discordar ou reclamar deixa de expor as pessoas a retaliações.',
        doesWhat: ['Progressão: passa do impacto da violência para as condições de enfrentamento.', 'Coesão: articula o caso escolar à relação entre paz e justiça.'],
      },
      {
        role: 'Conclusão',
        text: 'Promover uma cultura da paz exige, assim, enfrentar a violência e dar às pessoas meios de resolver divergências com segurança. O desenvolvimento se torna efetivo quando uma vaga na escola pode ser ocupada, um direito pode ser reivindicado e um conflito pode ser tratado por instituições confiáveis. A qualidade dessas oportunidades indica quanto os recursos de uma sociedade se convertem em liberdade para quem vive nela.',
        doesWhat: ['Estrutura: retoma a definição de desenvolvimento e conclui a argumentação.', 'Norma-padrão: usa estruturas paralelas para encadear a síntese.'],
      },
    ],
    repertoire: [
      { item: 'Amartya Sen, desenvolvimento como liberdade', proves: 'que recursos disponíveis só produzem desenvolvimento quando ampliam oportunidades reais' },
      { item: 'ODS 16 da Agenda 2030', proves: 'que paz, justiça e instituições responsáveis se reforçam' },
    ],
  },
  {
    year: 2022,
    theme: 'A importância do “grito” de D. Pedro I para o Brasil do século XIX e seu significado para o Brasil do século XXI',
    shape: 'A proposta pede dois recortes temporais: o papel histórico do episódio no processo de independência e seu significado para o Brasil contemporâneo.',
    thesis: 'O episódio do Ipiranga simbolizou a ruptura política com Portugal. Hoje, revisitá-lo ajuda a distinguir a conquista da autonomia estatal da ampliação da cidadania.',
    recorteTraps: ['Narrar o episódio de 1822 sem explicar o que ele significa hoje.', 'Tratar o gesto no Ipiranga como causa isolada da independência ou como emancipação imediata de todos os habitantes.'],
    paragraphs: [
      {
        role: 'Introdução',
        text: 'A imagem de D. Pedro às margens do Ipiranga oferece uma cena fácil de lembrar para um processo que envolveu disputas políticas em várias províncias. Sua força simbólica ajuda a entender por que o episódio ocupa lugar central nas comemorações nacionais. No século XIX, ele representou a ruptura com Portugal e a afirmação de uma autoridade própria. No presente, examiná-lo permite reconhecer essa conquista e discutir a distância entre a autonomia do Estado e os direitos de quem nele vivia.',
        doesWhat: ['Adequação temática: contempla o episódio e os dois séculos exigidos.', 'Estrutura: anuncia a distinção entre autonomia e cidadania.'],
      },
      {
        role: 'Desenvolvimento 1',
        text: 'Em 1822, a ruptura ocorreu no contexto das pressões das Cortes portuguesas e das disputas sobre a autonomia do Brasil. A aclamação de D. Pedro e a organização do Império deram forma institucional à separação. A independência, contudo, precisou ser consolidada em conflitos como os da Bahia, onde a vitória das forças favoráveis à separação é celebrada em 2 de julho. A comparação mostra o papel do episódio do Ipiranga: ele representa uma decisão política de grande alcance, inserida em um processo que continuou depois daquele dia.',
        doesWhat: ['Argumentação: distingue o símbolo do processo histórico.', 'Progressão: relaciona 1822 à consolidação da separação em outras regiões.'],
      },
      {
        role: 'Desenvolvimento 2',
        text: 'No século XXI, comemorar a independência oferece a oportunidade de investigar os limites da ordem política criada naquele período. O novo Estado manteve a escravidão, de modo que a soberania externa pôde coexistir com a privação de liberdade de parte da população. A Constituição de 1988, ao afirmar a cidadania e a dignidade da pessoa humana como fundamentos da República, oferece um parâmetro para avaliar essa distância histórica. O significado contemporâneo do episódio inclui, assim, perguntar de que maneira a autonomia conquistada pode servir à realização de direitos.',
        doesWhat: ['Argumentação: sustenta o recorte contemporâneo com um contraste histórico demonstrável.', 'Coesão: retoma a distinção entre o Estado e seus habitantes.'],
      },
      {
        role: 'Conclusão',
        text: 'O grito atribuído a D. Pedro conserva importância pela ruptura política que veio a representar. Sua leitura atual se enriquece quando a cena é colocada ao lado dos conflitos regionais e da exclusão que persistiu no Império. Compreender esses limites valoriza a independência como conquista histórica e permite tratá-la como ponto de partida para discutir participação e direitos, compromissos que dão conteúdo à autonomia de um país.',
        doesWhat: ['Estrutura: sintetiza o sentido histórico e o contemporâneo.', 'Norma-padrão: conclui com referências precisas aos dois argumentos.'],
      },
    ],
    repertoire: [
      { item: 'Independência da Bahia, 2 de julho de 1823', proves: 'que a separação política precisou ser consolidada em disputas fora do Ipiranga' },
      { item: 'Constituição Federal de 1988, artigo 1º', proves: 'que soberania, cidadania e dignidade são fundamentos distintos e complementares da República' },
    ],
  },
];

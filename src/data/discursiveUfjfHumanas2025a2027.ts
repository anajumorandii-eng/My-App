// PISM, Módulo III, caderno de Humanas (o do Direito): edições de 2025 a 2027.
// As quatro discursivas de Português são as mesmas do caderno de Saúde e já
// estão em discursiveUfjf.ts; aqui entram só as dezesseis próprias de Humanas.
import type { Entrada } from './discursiveUfjf';

const SEM_IMAGEM = 'A imagem original não foi reproduzida; a descrição entre colchetes traz o que é preciso para responder.';
const TRECHO = 'O texto literário aparece só nos trechos necessários à resposta; o caderno oficial traz a passagem maior.';

export const h2027: Entrada[] = [
  {
    code: 'lit01', topicId: 'por_lit_contemporanea', topic: 'Torto Arado: desigualdade marcada nos corpos',
    prompt: 'Texto 1: trechos de Torto Arado, de Itamar Vieira Junior (2019). [As irmãs levam à cidade a massa do buriti e o azeite de dendê que a família produz, para vender na feira.]\n\n“Pela estrada, debaixo do sol forte, a massa do buriti aquecido escorria pelas tramas da linhagem e nos besuntava com sua polpa gordurosa e alaranjada. [...] Chegávamos à cidade envergonhadas da sujeira em nosso cabelo e roupas. [...] Não tínhamos animal naquele tempo, então era preciso contar com a força dos braços para carregar as sacolas de taboa com as garrafas cheias de azeite, chegando com as mãos inchadas e dormentes à feira. O sol nos castigava com a fome e nos restava o desalento pelas roças perdidas. Meu pai estava alquebrado [...].”\n\nO romance é ambientado na fictícia fazenda Água Negra, na Chapada Diamantina (Bahia). No fragmento, destacam-se as dificuldades e privações das irmãs Belonísia e Bibiana (a voz narrativa do trecho), de seus familiares e dos demais trabalhadores: barreiras físicas, econômicas e sociais impostas pela ausência de recursos básicos e pelo clima pouco propício ao trabalho braçal no campo.',
    items: [[
      'Com base no fragmento e nas informações acima, identifique como a desigualdade social e a vulnerabilidade econômica são materializadas nas personagens através do trajeto até a cidade, deixando evidente a relação entre as condições precárias e a caracterização dos corpos retratados.',
      'A pobreza aparece no trajeto como falta de meios: sem animal nem outro transporte, as irmãs fazem a pé, sob sol forte e com fome, um percurso em que o próprio corpo vira veículo de carga. Por isso a desigualdade fica gravada nele. O peso deixa as “mãos inchadas e dormentes”; o buriti derretido suja pele, cabelo e roupa; o pai, sem as roças, está “alquebrado”. Na chegada, a marca física vira marca social: elas se sentem “envergonhadas” diante da cidade, porque a sujeira denuncia quem são e de onde vêm. O corpo cansado e manchado é, assim, a forma visível da exclusão econômica.',
      ['Condição precária do trajeto: falta de transporte ou de animal, com a carga levada pela força dos braços.', 'Marca física nos corpos, com apoio no texto (mãos inchadas e dormentes, pele e roupa sujas de buriti ou pai alquebrado).', 'Relaciona essa marca à desigualdade, incluindo a vergonha ou o constrangimento na cidade.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit02', topicId: 'por_lit_modernismo', topic: 'Retirantes, de Portinari, e Torto Arado',
    prompt: 'Texto 2. [Tela Retirantes, de Candido Portinari (1944): uma família de nove pessoas, de pé, ocupa quase todo o quadro. Os corpos são esqueléticos, os rostos encovados e os olhos fundos; os adultos levam trouxas na cabeça e no ombro, e uma criança tem a barriga inchada. Ao fundo, terra árida com ossos espalhados e aves negras no céu.]\n\nTanto o fragmento de Torto Arado (Texto 1) quanto a tela Retirantes (Texto 2) representam a vulnerabilidade social diante do clima seco e quente, o que ocorre em muitos locais da região do nordeste brasileiro. No entanto, utilizando recursos estéticos distintos para expor a relação entre as marcas da vulnerabilidade econômica e os corpos caracterizados, as duas manifestações artísticas apresentam um ponto de divergência sobre a atitude das personagens do romance e da tela.\n\n[Texto 1: em Torto Arado, de Itamar Vieira Junior, trabalhadores quilombolas da fazenda Água Negra enfrentam a seca e a perda das roças; as irmãs levam a pé, à feira da cidade, a massa de buriti e o azeite de dendê “fabricado em nossos quintais”, e a família mantém a prática religiosa do jarê.]',
    items: [[
      'Explique a divergência fundamental que se pode estabelecer entre a representação das personagens da tela de Portinari e do fragmento de Torto Arado, tendo como base a relação entre êxodo/migração e permanência/resistência.',
      'Na tela, a seca expulsa: a família de Portinari está na estrada, com tudo o que tem nas trouxas, e abandona o lugar de origem porque nele já não há como viver. É a imagem do êxodo e do desamparo. No romance, as personagens também passam fome e perdem as roças, mas ficam. Vão à cidade para vender e voltam, porque a terra é o centro da vida delas: é onde plantam, produzem o azeite no quintal e praticam o jarê. A miséria é comum às duas obras; a resposta a ela é oposta, partida em Portinari e permanência como resistência em Torto Arado.',
      ['Retirantes representa o êxodo: a família abandona seu lugar por causa da seca e da miséria.', 'Torto Arado representa a permanência: o grupo resiste na terra, apesar da fome e do trabalho duro.', 'Explica a permanência pelos laços com o lugar (cultivo, ancestralidade, comunidade ou religiosidade).'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'lit03', topicId: 'por_lit_modernismo', topic: 'Vidas Secas e Retirantes: animalização',
    prompt: 'Texto 3: trechos de Vidas Secas, de Graciliano Ramos.\n\n“Olhou em torno, com receio de que, fora os meninos, alguém tivesse percebido a frase imprudente. Corrigiu-a, murmurando: — Você é um bicho, Fabiano. Isto para ele era motivo de orgulho. Sim senhor, um bicho, capaz de vencer dificuldades.”\n\n“Aparecera como um bicho, entocara-se como um bicho, mas criara raízes, estava plantado.”\n\n“Deu estalos com os dedos. A cachorra Baleia, aos saltos, veio lamber-lhe as mãos grossas e cabeludas. Fabiano recebeu a carícia, enterneceu-se: — Você é um bicho, Baleia.”\n\n“Baleia assustou-se. Que faziam aqueles animais soltos de noite? A obrigação dela era levantar-se, conduzi-los ao bebedouro. [...] Uma angústia apertou-lhe o pequeno coração. Precisava vigiar as cabras [...].”\n\n“Lembrou-se da marcha penosa que fizera através dela, com a família, todos esmolambados e famintos. Haviam escapado, e isto lhe parecia um milagre.”\n\n[Texto 2: tela Retirantes, de Candido Portinari, com uma família de corpos esqueléticos, rostos encovados e trouxas nas costas, em terra árida com ossos e aves negras.]',
    items: [[
      'A partir dos trechos de Vidas Secas, de Graciliano Ramos (Texto 3), e da pintura Retirantes (Texto 2), de Candido Portinari, descreva como a representação da seca e da miséria contribui para a construção da animalização dos seres humanos.',
      'Nas duas obras, a seca e a miséria reduzem a vida a sobreviver: comer, andar, abrigar-se. É essa redução que aproxima as pessoas dos animais. Em Vidas Secas, Fabiano se chama de “bicho”, “entocara-se como um bicho” e tem até orgulho disso, porque resistir é a única medida que lhe resta. O contraste com Baleia reforça o processo: a cachorra sente angústia, tem dever e responsabilidade, traços humanos que a miséria vai tirando dos homens. Em Retirantes, a animalização é visual: corpos de pele e osso, rostos sem expressão individual, uma família que caminha como um bando entre ossos e aves de rapina. O que desumaniza não é a natureza das personagens, mas a condição a que foram submetidas.',
      ['A seca e a miséria reduzem as pessoas à luta pela sobrevivência.', 'Vidas Secas: Fabiano se vê ou é descrito como bicho.', 'Contraste com Baleia, que recebe sentimentos ou deveres humanos.', 'Retirantes: corpos esqueléticos ou rostos sofridos mostram a desumanização.'],
    ]],
    note: `${SEM_IMAGEM} ${TRECHO}`,
  },
  {
    code: 'lit04', topicId: 'por_lit_contemporanea', topic: 'Danielle Magalhães: os sentidos de “vingar”',
    prompt: 'Texto 4: versos de Vingar, de Danielle Magalhães (2021).\n\nFragmento 1. [A voz do poema “legado” lembra a violência do pai e do avô contra as mulheres da família.] “hoje / eu faço jus ao legado / que meu pai e meu avô me deixaram / nem hoje nem nunca mais / vou me sentir culpada / por não lamentar / a morte de ambos”\n\nFragmento 2. [A voz se dirige à mulher que a pariu e não a criou.] “escrevo para a mulher que me pariu / para dizer que / eu fui colocada na vida / para morrer / mas eu vinguei”\n\nGlossário. Vingar: 1. Obter desforra de uma ofensa recebida; castigar, punir, desafrontar; 2. Resistir vivo; crescer, desenvolver-se, chegar à maturidade.\n\nO livro é construído a partir de uma voz feminina que transforma experiências dolorosas e traumáticas em matéria poética.',
    items: [[
      'É possível perceber, nos dois fragmentos, a ideia de vingança em diferentes acepções, sendo implícita no primeiro trecho e explícita no segundo. Discuta os sentidos dessa palavra, remetendo a passagens do poema e ao glossário fornecido.',
      'No fragmento 1 vale a acepção 1, a desforra, embora a palavra não apareça. A filha e neta de homens violentos os pune recusando o que se espera dela: não vai “se sentir culpada / por não lamentar / a morte de ambos”. Há ironia em “faço jus ao legado”, pois a dureza herdada se volta contra quem a deixou. No fragmento 2 o verbo é dito, e predomina a acepção 2: “fui colocada na vida / para morrer / mas eu vinguei” quer dizer sobrevivi, cresci. Os sentidos também se tocam, porque sobreviver e escrever isso a quem a abandonou é, em si, uma resposta à ofensa.',
      ['Fragmento 1: vingança como desforra ou punição (acepção 1), implícita.', 'Apoia-se em passagem do fragmento 1, como a recusa de lamentar as mortes ou “faço jus ao legado”.', 'Fragmento 2: vingar como sobreviver, resistir, crescer (acepção 2), explícito em “mas eu vinguei”.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'soc01', topicId: 'soc_cultura_identidade', topic: 'Funk e hibridismo cultural',
    prompt: 'Texto 1: “[...] O funk surgiu nos Estados Unidos entre 1950 e 1960 e contou com a influência de ritmos populares, principalmente entre os negros, como o jazz, blues, gospel e soul [...]. No Brasil, chegou por volta do final da década de 60 e se estabeleceu nos morros cariocas. Com o tempo, o estilo musical passou por transformações e cada vez mais jovens passaram a se interessar pelo ritmo, que se popularizou na periferia e fora dela. Segundo o pesquisador [Meno del Picchia], além [...] do Miami Bass norte-americano, o ritmo conta com aspectos das tradições afro-brasileiras oriundas do Candomblé e da capoeira, como, por exemplo, o toque de maculelê.” (Agência Universitária de Notícias da USP, 6 out. 2022.)\n\nA música constitui uma das expressões fundamentais da cultura de grupos e sociedades. Ela também reflete o espírito de uma época. Com base no Texto 1 e em seus conhecimentos sobre a cultura nas sociedades contemporâneas, responda.',
    items: [[
      'Identifique o conceito desenvolvido para designar esse fenômeno, do qual o funk é um exemplo.',
      'Hibridismo cultural, ou culturas híbridas, conceito associado a Néstor García Canclini. Também se aceita sincretismo cultural.',
      ['Hibridismo cultural, culturas híbridas ou sincretismo cultural.'],
    ], [
      'Explique esse conceito identificado nessa manifestação cultural.',
      'Hibridismo cultural é o processo em que práticas de origens diferentes se combinam e geram uma forma nova, que não é a soma nem a cópia das anteriores. No funk brasileiro, um ritmo negro dos Estados Unidos, o Miami Bass, circula pelos meios de comunicação globais, chega aos morros cariocas e se mistura a tradições afro-brasileiras, como o toque de maculelê, ligado ao candomblé e à capoeira. O resultado é uma linguagem própria, criada pela juventude da periferia, que fala da vida local com elementos locais e globais. O exemplo mostra que a globalização não apaga necessariamente as culturas locais: elas selecionam e recriam o que vem de fora.',
      ['Define hibridismo como mistura de tradições que gera uma expressão cultural nova.', 'Aplica ao funk: elementos estrangeiros (funk, Miami Bass ou soul) combinados a elementos afro-brasileiros ou da periferia.'],
    ]],
  },
  {
    code: 'soc02', topicId: 'soc_estratificacao_desigualdade', topic: 'Etarismo e envelhecimento da população',
    prompt: 'Observe a pirâmide etária do Brasil nos Censos de 2010 e 2022.\n\nConsiderando o paradoxo em que o Brasil se encontra, com a população envelhecendo rapidamente, mas mantendo políticas e culturas discriminatórias para a chamada “terceira idade”, responda.',
    items: [[
      'Como podemos denominar, conceitualmente, a forma discriminatória contra os idosos?',
      'Etarismo, também chamado de idadismo ou ageísmo: preconceito e discriminação com base na idade. A banca também aceitou o conceito mais geral de estigma.',
      ['Etarismo, idadismo, ageísmo ou estigma.'],
    ], [
      'Explique como a inversão da pirâmide demográfica, ou seja, encolhimento da base e alargamento do topo, impacta as estruturas sociais brasileiras, sobretudo no que tange ao sistema de proteção social e às dinâmicas familiares.',
      'Na proteção social, a previdência brasileira funciona por repartição: quem trabalha hoje paga a aposentadoria de quem já parou. Com menos jovens entrando no mercado e mais idosos recebendo por mais tempo, essa conta fica pressionada, o que alimenta reformas com idade mínima maior e regras mais duras, além de aumentar a procura por saúde e assistência. Nas famílias, há menos filhos para dividir o cuidado de pais que vivem mais. Ele recai em geral sobre as mulheres, muitas vezes sem pagamento, ou passa a ser comprado de cuidadoras com vínculos precários. Em muitas casas ocorre o inverso, e é a aposentadoria do idoso que sustenta filhos e netos.',
      ['Proteção social: menos contribuintes e mais beneficiários pressionam a previdência (ou a saúde e a assistência).', 'Dinâmica familiar: maior demanda de cuidado com menos pessoas para dividi-lo, cuidado pago ou precarizado, ou rearranjo entre gerações.'],
    ]],
    figures: [['soc02', 'Pirâmide etária da população residente no Brasil, em porcentagem, por sexo e grupos de idade, comparando 2010 e 2022. Em 2022 as barras da base, até cerca de 30 anos, são mais curtas que em 2010, e as das idades acima de 35 anos são mais longas.']],
  },
  {
    code: 'geo01', topicId: 'geo_geopolitica_regional', topic: 'Encarceramento em massa na América Latina',
    prompt: 'De acordo com reportagem do jornal O Globo de 20 de fevereiro de 2026, a cidade de Medellín, na Colômbia, está construindo uma megaprisão com base no modelo de encarceramento em massa criado pelo presidente de El Salvador, Nayib Bukele, como forma de combater gangues e facções do crime organizado. Equador e Costa Rica também estão construindo esse tipo de prisão.\n\nApesar da redução da violência histórica que assolava a população de El Salvador, organizações internacionais vêm denunciando a violação dos direitos humanos, prisões arbitrárias e a restrição às liberdades civis da população salvadorenha. Nos últimos anos, diversos líderes políticos na América Latina vêm buscando adotar as políticas carcerárias de Bukele em seus respectivos Estados.',
    items: [[
      'Como as políticas de encarceramento em massa podem contribuir para agravar os problemas socioeconômicos nos países latino-americanos?',
      'Prender em massa atinge sobretudo jovens pobres da periferia e, com isso, criminaliza a pobreza. A família perde renda, e quem sai da prisão carrega o estigma e tem dificuldade de conseguir emprego, o que favorece a reincidência. Prisões superlotadas também servem de lugar de recrutamento para as facções, que passam a contar com presos de baixa periculosidade. Além disso, o dinheiro gasto em construir e manter megaprisões deixa de ir para educação, saúde e moradia, justamente as áreas que atacam as causas da violência.',
      ['Efeito sobre os presos e suas famílias, como criminalização da pobreza, prisões arbitrárias ou dificuldade de reinserção.', 'Efeito mais amplo, como fortalecimento das facções nas prisões ou desvio de recursos de educação, saúde e moradia.'],
    ], [
      'Por que, em momentos de crises econômicas e/ou sociais, políticos com tendências autoritárias conseguem ascender ao poder nos países da América Latina?',
      'A crise traz desemprego, pobreza e medo, e o eleitor com medo tende a trocar direitos por promessa de ordem. O político autoritário aproveita isso oferecendo soluções simples e rápidas para problemas estruturais, com um inimigo claro a combater. Na América Latina, essa mensagem encontra terreno preparado: desigualdade antiga, violência crônica, tradição de líderes personalistas e descrença nas instituições, vistas como lentas ou corruptas. Quando a democracia não entrega segurança nem renda, parte da população aceita enfraquecê-la.',
      ['A crise gera insegurança, medo ou perda de renda, que tornam a população receptiva ao discurso de ordem.', 'O discurso autoritário oferece soluções fáceis ou de força para problemas estruturais.', 'Descrença nas instituições democráticas ou histórico latino-americano de desigualdade, violência ou personalismo.'],
    ]],
  },
  {
    code: 'geo02', topicId: 'geo_globalizacao_economica', topic: 'Centros de fraude e crimes transfronteiriços',
    prompt: 'Dois brasileiros foram vítimas de tráfico humano no Camboja após aceitarem falsas propostas de emprego. Estavam em um complexo controlado por criminosos, obrigados a trabalhar aplicando golpes virtuais, sob ameaça e violência. (O Globo, 20 mar. 2026, adaptado.)\n\nNas últimas décadas, as transformações tecnológicas vêm moldando as relações sociais e de trabalho em todo o mundo, com efeitos diretos e indiretos em situações de opressão e violação dos Direitos Humanos. É o caso dos chamados “scam centers”, centros de fraude e atividades criminosas que vieram à tona desde o limiar da década de 2010 em países do Sudeste Asiático, como Camboja, Mianmar, Laos e Tailândia. Diversos trabalhadores, inclusive brasileiros, são seduzidos por propostas atraentes de trabalho, mas se deparam com uma diferente realidade, em que são obrigados a cometer diversas atividades ilícitas, como golpes virtuais.',
    items: [[
      'Como a globalização econômica e o avanço científico, tecnológico e informacional permitiram o aliciamento de trabalhadores em situações de flagrantes violações de direitos humanos, como no caso dos centros de fraude e atividades criminosas no Camboja?',
      'A globalização barateou e acelerou a circulação de pessoas, dinheiro e informação, e o crime usa a mesma infraestrutura. Pela internet, uma quadrilha anuncia no Brasil uma vaga na Ásia, seleciona e convence o candidato sem nunca encontrá-lo, e o trabalho forçado também é digital: do complexo no Camboja se aplicam golpes em vítimas de qualquer país. Do lado da vítima, desemprego e baixos salários tornam a oferta atraente. Do lado dos Estados, a polícia e a lei param na fronteira, enquanto as redes criminosas atuam em vários países ao mesmo tempo.',
      ['A internet ou as tecnologias de informação facilitam recrutar à distância e aplicar golpes em outros países.', 'O aumento dos fluxos de pessoas e capitais da globalização favorece as redes criminosas.', 'A vulnerabilidade socioeconômica dos trabalhadores os expõe às falsas ofertas.'],
    ], [
      'Cite dois exemplos de crimes transfronteiriços facilitados pela globalização econômica.',
      'Tráfico de drogas e tráfico de pessoas. Também servem tráfico de armas, golpes virtuais, lavagem de dinheiro, contrabando e evasão fiscal.',
      ['Primeiro crime transfronteiriço válido, como tráfico de drogas, de pessoas ou de armas, golpe virtual, lavagem de dinheiro ou contrabando.', 'Segundo crime transfronteiriço válido, diferente do primeiro.'],
    ]],
  },
  {
    code: 'geo03', topicId: 'geo_geopolitica_regional', topic: 'Fronteiras coloniais e conflitos na África',
    prompt: 'O final do século XIX e o início do século XX foram caracterizados como o período do neoimperialismo ou neocolonialismo por parte das potências europeias. A África sofreu particularmente com a expansão territorial colonial e a exploração econômica dela decorrente. O continente africano foi ocupado e repartido pelos europeus em quase sua totalidade (com as notórias exceções da Libéria e da Etiópia). Os processos de ocupação do espaço e a formação de territórios e territorialidades não levaram em consideração os desejos e aspirações das populações locais. Um dos legados mais perniciosos do neocolonialismo consiste no estabelecimento, por parte das potências europeias, das fronteiras coloniais, as quais desrespeitavam as configurações étnicas, linguísticas e culturais do continente.\n\nA partir do texto apresentado e dos seus conhecimentos, responda às seguintes questões.',
    items: [[
      'Como a imposição das fronteiras ao continente africano por parte das potências europeias repercute atualmente no cenário de dificuldades sociais, econômicas, políticas e tecnológicas na região?',
      'As fronteiras traçadas pelos europeus juntaram povos rivais no mesmo território e separaram outros que formavam uma unidade. Na independência, essas linhas foram mantidas, e os novos Estados nasceram com disputas internas pelo poder que ainda alimentam guerras civis, golpes e separatismos. A economia colonial, por sua vez, foi montada para exportar minérios e produtos agrícolas, com pouca indústria e pouca escola. Muitos países seguem vendendo produto primário, como ouro, cobalto e urânio, e comprando manufaturado e tecnologia, o que mantém a dependência. Conflito e dependência se reforçam: a guerra consome o recurso que faltaria para sair da pobreza.',
      ['As fronteiras juntaram ou separaram povos sem respeitar etnias, línguas e culturas.', 'Consequência política ou social atual: conflitos étnicos, territoriais ou religiosos, ou instabilidade.', 'Consequência econômica ou tecnológica: exportação de produtos primários e dependência de manufaturados ou tecnologia.'],
    ], [
      'Identifique um país na África acometido por questões separatistas ou por questões que envolvem origens étnicas e religiosas, e explique as causas dessas tensões contemporâneas.',
      'Nigéria. A colonização britânica reuniu em um só país centenas de povos, com um norte de maioria muçulmana (hauçás e fulas) e um sul de maioria cristã (iorubás e igbos). A disputa por poder e pela renda do petróleo, concentrado no sul, já levou à guerra separatista de Biafra (1967-1970). Hoje, a pobreza e a ausência do Estado no nordeste favorecem grupos como o Boko Haram. Também poderiam ser citados Sudão, Mali, Etiópia, Somália, República Democrática do Congo ou o Saara Ocidental, disputado pelo Marrocos.',
      ['Identifica um país africano com tensões desse tipo, como Nigéria, Sudão, Mali, Etiópia, Somália, Marrocos ou República Democrática do Congo.', 'Explica as causas no país escolhido: étnicas, religiosas, territoriais ou disputa por recursos e poder.'],
    ]],
  },
  {
    code: 'geo04', topicId: 'geo_geopolitica_regional', topic: 'Refugiados: definição e fluxos atuais',
    prompt: 'De acordo com o Alto Comissariado das Nações Unidas para Refugiados, em 2024, cerca de 120 milhões de pessoas no mundo estavam fora de suas casas, tendo sido forçadas a deixar seus países de origem. Esse número representa um aumento de 8% em relação ao ano anterior e um recorde histórico desde que a organização começou a fazer esses registros. A organização aponta ainda que cerca de 40% das pessoas deslocadas são menores de idade. “Por trás desses números alarmantes e crescentes estão inúmeras tragédias humanas. Tal sofrimento deve levar a comunidade internacional a agir urgentemente para resolver as causas profundas do deslocamento forçado”, afirmou Filippo Grandi (Alto Comissário das Nações Unidas para os Refugiados).\n\nA partir do texto apresentado, responda às questões.',
    items: [[
      'O que define um refugiado?',
      'Refugiado é quem está fora do seu país por temor fundado de perseguição por raça, religião, nacionalidade, grupo social ou opinião política e não pode ou não quer contar com a proteção desse país. A lei brasileira, como a Declaração de Cartagena, inclui também quem foge de grave e generalizada violação de direitos humanos.',
      ['Está fora de seu país de origem.', 'O motivo é perseguição (raça, religião, nacionalidade, grupo social ou opinião política), conflito armado ou violação grave de direitos humanos.'],
    ], [
      'Cite um fluxo contemporâneo de refugiados na população mundial, seus condicionantes e principais destinos.',
      'O fluxo de ucranianos, causado pela guerra com a Rússia, que invadiu o país em fevereiro de 2022: bombardeios, ocupação de territórios e destruição de cidades levaram milhões a sair. Os principais destinos são países europeus como Alemanha e Polônia, além da própria Rússia. Outros exemplos: sírios, pela guerra civil iniciada em 2011, para Turquia, Líbano e Alemanha; venezuelanos, pela crise política e econômica, para Colômbia e Peru; afegãos, pelos conflitos e pelo regime do Talibã, para Irã e Paquistão.',
      ['Cita um fluxo atual, como o de ucranianos, sírios, venezuelanos ou afegãos.', 'Aponta a causa correta desse fluxo.', 'Indica ao menos um destino importante e coerente com o fluxo.'],
    ]],
    note: 'Atenção ao número do enunciado: os cerca de 120 milhões são o total de deslocados à força, e a maior parte deles continua dentro do próprio país (deslocados internos). Refugiados são só os que cruzaram a fronteira.',
  },
  {
    code: 'his01', topicId: 'his_primeira_republica_vargas', topic: 'Mulheres e política na Primeira República',
    prompt: 'Texto 1: “As notícias mostram candidatas à prefeitura como as principais vítimas de violência, seguidas das vereadoras. O tipo de violência mais comum foi a psicológica e/ou simbólica. No mês de outubro de 2024, por exemplo, ameaças, fraudes e violências contra apoiadores ou familiares figuraram como os subtipos mais frequentes. Nesse período, foram noticiadas duas tentativas de feminicídio, um estupro e uma agressão física.” (Observatório Nacional da Mulher na Política, Câmara dos Deputados.)\n\nO texto acima aborda questões políticas do Brasil contemporâneo que possuem paralelos com a Primeira República brasileira (1889-1930), marcada por um sistema político excludente no qual segmentos da população foram afastados da participação institucional. Considerando tal contexto e as reflexões possíveis sobre as relações entre o passado e o presente, analise',
    items: [[
      'o papel político da mulher no período da Primeira República (1889-1930), abordando suas estratégias de reivindicação de direitos e de inserção.',
      'A Constituição de 1891 não proibia de forma expressa o voto feminino, mas falava em “cidadãos”, e as autoridades negavam o alistamento às mulheres: a exclusão vinha de uma cultura política masculina. Mesmo sem voto, elas fizeram política. Criaram associações, como o Partido Republicano Feminino, de Leolinda Daltro (1910), e a Federação Brasileira pelo Progresso Feminino, de Bertha Lutz (1922); escreveram na imprensa, pressionaram parlamentares e pediram alistamento na Justiça. As operárias participaram de greves, como a de 1917, por salário e condições de trabalho. No Rio Grande do Norte, uma lei estadual permitiu o voto feminino já em 1927.',
      ['As mulheres estavam excluídas do voto na prática, por uma cultura política masculina.', 'Estratégia de organização: associações, partidos, imprensa ou greves.', 'Luta pelo sufrágio feminino.'],
    ], [
      'as permanências e transformações na condição política das mulheres no Brasil, relacionando os desafios atuais à plena participação política feminina.',
      'A grande transformação foi legal: o voto feminino veio com o Código Eleitoral de 1932, a igualdade de direitos foi afirmada em 1988, e hoje há cota mínima de 30% das candidaturas. Mulheres já ocuparam de câmaras municipais à Presidência. A permanência está na resistência à presença delas: seguem minoria nos cargos eletivos, embora sejam a maioria do eleitorado, e enfrentam ameaças, ataques e violência simbólica, como mostra o Texto 1. Antes a exclusão se dava impedindo o voto; hoje, a violência política de gênero tenta afastar quem já conquistou o direito de estar ali.',
      ['Transformação: conquista do voto ou da representação política (1932, 1934 ou cotas).', 'Permanência: violência política de gênero, preconceito ou sub-representação.', 'Relaciona a permanência ao desafio atual de participar plenamente da política.'],
    ]],
  },
  {
    code: 'his02', topicId: 'his_imperialismo_guerras', topic: 'Antissemitismo e nazismo, ontem e hoje',
    prompt: 'Texto 2: em fevereiro de 2022, o apresentador de um podcast de grande audiência defendeu a criação de um partido nazista no Brasil, dizendo se tratar de uma questão de liberdade de expressão: “Se o cara quiser ser antijudeu, eu acho que ele deveria ter o direito de ser”. (Nexo Jornal, adaptado.)\n\nTexto 3: “Qualquer apologia ao nazismo é criminosa, execrável e obscena. O discurso do ódio contraria os valores fundantes da democracia constitucional brasileira”, afirmou Gilmar Mendes. [...] “A Constituição consagra o binômio: liberdade e responsabilidade. O direito fundamental à liberdade de expressão não autoriza a abominável e criminosa apologia ao nazismo”, disse Alexandre de Moraes. (O Globo, adaptado.)\n\nAs declarações geraram ampla repercussão e levaram ministros do STF a reafirmar que a apologia ao nazismo é crime no Brasil. O episódio reacendeu o debate sobre os limites da liberdade de expressão e evidenciou a permanência de discursos que relativizam o nazismo e o antissemitismo.',
    items: [[
      'Explique a relação entre antissemitismo e nazismo na Alemanha de Adolf Hitler, analisando o papel do antissemitismo como base ideológica do regime.',
      'O antissemitismo não foi um detalhe do nazismo, e sim o seu centro. A ideologia dividia a humanidade em raças e punha os judeus como inimigos da “raça ariana”, culpados pela derrota na Primeira Guerra, pela crise econômica e pelo comunismo. Esse bode expiatório unia a população em torno do líder e justificava a perseguição. No poder, a ideia virou política de Estado: as Leis de Nuremberg (1935) tiraram a cidadania dos judeus, a Noite dos Cristais (1938) destruiu lojas e sinagogas, e na guerra vieram os guetos e o extermínio, com cerca de seis milhões de judeus mortos no Holocausto.',
      ['O antissemitismo era central na ideologia racial nazista.', 'Os judeus foram transformados em bode expiatório da crise alemã ou em inimigos da nação.', 'A ideologia virou política de Estado: leis discriminatórias, perseguição ou extermínio (Holocausto).'],
    ], [
      'A partir dos Textos 2 e 3, analise a permanência do antissemitismo nazista na atualidade, considerando seus riscos políticos e sociais.',
      'O Texto 2 mostra a permanência: o ódio aos judeus reaparece disfarçado de opinião, amplificado por mídias de grande alcance. O risco social é normalizar o preconceito e estimular a violência contra judeus e outras minorias. O risco político é a democracia abrir espaço para um projeto que existe para destruí-la, como aconteceu na Alemanha dos anos 1930. Daí a resposta do Texto 3: a liberdade de expressão tem limite quando nega a outros o direito de existir, e no Brasil divulgar o nazismo é crime previsto na Lei do Racismo (Lei 7.716/1989).',
      ['O antissemitismo permanece em discursos atuais apresentados como liberdade de expressão ou opinião.', 'Risco social: normalização do ódio ou violência contra minorias.', 'Risco político: ameaça à democracia, que justifica limitar a apologia ao nazismo.'],
    ]],
    note: 'O caderno cita o apresentador e o programa pelo nome; aqui o caso foi resumido sem identificá-los.',
  },
  {
    code: 'his03', topicId: 'his_guerra_fria_contemporaneo', topic: 'Guerra assimétrica: Vietnã',
    prompt: 'Texto 4 (BBC, adaptado): “Logo após os ataques dos Estados Unidos e de Israel, o Irã passou a adotar medidas estratégicas para responder à ofensiva. Em vez de ir para um confronto direto, o país decidiu investir em táticas com armamentos mais acessíveis e exploração de sua posição geográfica como vantagem estratégica. Uma de suas ações foi bloquear a passagem pelo Estreito de Ormuz, um corredor marítimo por onde passam 20% do petróleo mundial. [...] Essa estratégia adotada pelo Irã durante o conflito recebe o nome de ‘guerra assimétrica’, um conceito clássico da estratégia militar.”\n\nO Texto 4 apresenta o conceito de “guerra assimétrica”, um termo utilizado para descrever um conflito em que táticas e meios não são equivalentes, ou seja, quando há profunda disparidade de objetivos e recursos entre os lados envolvidos. Com base nessa reflexão,',
    items: [[
      'apresente um conflito no contexto da Guerra Fria caracterizado por uma “guerra assimétrica”, que resultou na derrota dos Estados Unidos, e analise as causas dessa derrota abordando os limites da superioridade militar.',
      'A Guerra do Vietnã, com intervenção direta dos Estados Unidos entre 1965 e 1973. Os norte-americanos tinham aviões, helicópteros, napalm e muito mais recursos, mas isso valia pouco contra um inimigo que evitava a batalha aberta. Vietcongues e norte-vietnamitas faziam guerrilha na selva, com emboscadas e túneis, conheciam o terreno, tinham apoio de parte da população e recebiam armas da União Soviética e da China. Lutavam pela independência e pela unificação do país e aceitavam perdas enormes. Bombardear não resolvia o problema político, e os Estados Unidos saíram em 1973 sem alcançar seu objetivo; em 1975 o Norte tomou Saigon.',
      ['Guerra do Vietnã.', 'Os vietnamitas usaram guerrilha e o conhecimento do território.', 'A superioridade em armas e recursos dos Estados Unidos não garantiu a vitória.'],
    ], [
      'analise os impactos e repercussões internas nos Estados Unidos sobre a opinião pública, considerando o referido conflito do item anterior.',
      'A guerra se arrastou, e as baixas, cerca de 58 mil norte-americanos, chegavam às casas pela televisão, junto com imagens de civis vietnamitas mortos. A convocação obrigatória atingia os jovens, e a oposição cresceu nas universidades, com grandes marchas, em contato com o movimento por direitos civis e a contracultura. A confiança no governo caiu: Lyndon Johnson desistiu de disputar a reeleição em 1968, e Nixon foi pressionado a retirar as tropas. A opinião pública interna acabou pesando na saída do país da guerra.',
      ['A longa duração e as baixas desgastaram o apoio à guerra.', 'Cresceu um movimento interno de protesto contra a guerra.', 'O governo perdeu popularidade e foi pressionado a retirar as tropas.'],
    ]],
  },
  {
    code: 'his04', topicId: 'his_guerra_fria_contemporaneo', topic: 'Futebol, ditaduras e política',
    prompt: 'O historiador e ex-jogador de futebol Gerardo Caetano afirma que “no Uruguai o futebol é um grande cenário de mitos”. A partir dessa perspectiva, o futebol pode ser compreendido para além do campo esportivo, articulando-se com projetos políticos, estratégias de legitimação, disputas simbólicas e construção de identidades e narrativas coletivas.\n\nTexto 5: “Para alguns países, a Copa do Mundo representa o momento máximo de expressão do nacionalismo através desse esporte [...].” (Lívia Magalhães, Com a taça nas mãos, 2014.)\n\nTexto 6: “A Argentina vivia duas situações muito distintas em 1978: o medo e a repressão de uma cruel ditadura militar e o êxtase por sediar uma Copa do Mundo [...] os militares viam o Mundial de 78 como uma oportunidade de recrear a população, fazendo-a se esquecer [...] das atrocidades.” (O Globo.)\n\nTexto 7: “Em 1981, o povo uruguaio aproveitava o Mundialito para gritar por liberdade contra a ditadura. O regime tentou usar o torneio comemorativo da Fifa, mas a torcida uruguaia deu sua resposta nas arquibancadas.” (Trivela.)\n\nTexto 8: “Tensões econômicas e políticas entre Estados Unidos e os outros países-sede da Copa do Mundo de 2026, Canadá e México, deixarão o torneio mais emocionante, disse o presidente norte-americano, Donald Trump [...]. [...] o governo Trump impôs tarifas de 25% sobre produtos do Canadá e do México.” (Forbes.)',
    items: [[
      'Explique a relação entre futebol e ditaduras na América Latina (Argentina, Chile e Uruguai), considerando como os regimes autoritários utilizaram o esporte como instrumento de propaganda.',
      'As ditaduras usaram o futebol para parecerem populares e unirem a nação em torno do regime. Na Argentina, a Copa de 1978, vencida em casa, serviu para mostrar ao mundo um país em ordem e alegre enquanto o governo torturava e fazia desaparecer opositores. No Uruguai, o Mundialito, disputado na virada de 1980 para 1981, seguia a mesma ideia. No Chile, o regime de Pinochet transformou o Estádio Nacional em centro de detenção em 1973 e depois buscou associar sua imagem ao futebol. O controle, porém, não era total: no Uruguai, a torcida usou o estádio para gritar contra a ditadura, como mostra o Texto 7.',
      ['Os regimes usaram o futebol como propaganda ou exaltação nacional.', 'O objetivo era legitimar o regime ou desviar a atenção da repressão.', 'Dá um exemplo concreto, como a Copa de 1978 na Argentina ou o Mundialito no Uruguai.'],
    ], [
      'Explique como o futebol continua sendo utilizado como instrumento político-econômico na contemporaneidade',
      'Grandes torneios continuam sendo vitrines de poder. Na Copa de 2026, sediada por Estados Unidos, México e Canadá, o governo Trump usou o evento para se projetar ao mesmo tempo que impunha tarifas de 25% aos dois parceiros de sede e endurecia a política migratória: o torneio que simboliza união foi também palco de pressão comercial e diplomática. Outro uso é o de melhorar a imagem de um país com dinheiro e jogos, o chamado sportswashing, como se discutiu na Copa do Catar, em 2022, e nos investimentos da Arábia Saudita em clubes e jogadores.',
      ['O futebol serve a interesses de projeção, imagem ou pressão de governos.', 'Apresenta um exemplo contemporâneo explicado, como a Copa de 2026 e as tensões dos Estados Unidos com México e Canadá, ou a do Catar.'],
    ]],
  },
  {
    code: 'fil01', topicId: 'fil_socrates_platao', topic: 'Sócrates e a virada da filosofia',
    prompt: 'Texto 1: “Em duas ocasiões, ele foi consultar a Pítia de Delfos. Na primeira vez, ela lhe entregou uma mensagem capital, inscrita no frontispício do templo de Delfos: ‘Gnothi seauton!’ (‘Conhece-te a ti mesmo’). Em vez de procurar conhecer o mundo exterior ou a natureza, é preciso debruçar-se sobre si mesmo. Na segunda vez, um de seus discípulos foi perguntar-lhe se existia um único ser no mundo mais sábio que Sócrates. A Pítia respondeu: ‘Não! Ninguém no mundo é mais sábio que Sócrates!’” (Denis Huisman, Sócrates, 2006, adaptado.)\n\nO Texto 1 fala de manifestações da Pítia, sacerdotisa do Templo de Apolo em Delfos, sobre Sócrates, filósofo grego que viveu no quinto século antes da Era Comum. Na história do pensamento, é comum encontrar uma divisão entre a filosofia que era feita antes de Sócrates e a que se passou a fazer depois dele. Considerando a importância de Sócrates para a história da filosofia, responda.',
    items: [[
      'Qual era o principal objeto de estudo da filosofia dos pensadores gregos pré-socráticos e o que a filosofia depois de Sócrates trouxe de diferente?',
      'Os pré-socráticos estudavam sobretudo a natureza (physis): queriam saber de que o mundo é feito e qual é o princípio (arché) de todas as coisas, como a água para Tales. Com Sócrates, o centro passou a ser o próprio ser humano: como viver bem, o que é a justiça, a virtude, o conhecimento de si. É a passagem da cosmologia para a ética, resumida em “conhece-te a ti mesmo”.',
      ['Pré-socráticos: a natureza, o mundo físico ou o princípio das coisas.', 'A partir de Sócrates: o ser humano, a ética ou o conhecimento de si.'],
    ], [
      'Por que Sócrates era considerado mais sábio que as outras pessoas, e por que essas eram menos sábias do que ele?',
      'Porque ele reconhecia a própria ignorância. Ao interrogar políticos, poetas e artesãos, Sócrates percebeu que eles julgavam saber o que não sabiam e, por isso, nem procuravam aprender. Ele também não sabia, mas tinha consciência disso, e essa consciência é o começo da busca pelo saber.',
      ['Sócrates tinha consciência da própria ignorância (“só sei que nada sei”).', 'As outras pessoas acreditavam possuir um saber que não tinham.'],
    ]],
    note: 'O caderno chama Delfos de ilha, mas a cidade fica no continente, na encosta do monte Parnaso; o enunciado aqui foi ajustado.',
  },
  {
    code: 'fil02', topicId: 'fil_kant_idealismo', topic: 'Kant: menoridade e esclarecimento',
    prompt: 'Texto 2: “Esclarecimento [...] é a saída do homem de sua menoridade, da qual ele próprio é culpado. [...]. É tão cômodo ser menor. Se tenho um livro que faz as vezes de meu entendimento, um diretor espiritual que por mim tem consciência, um médico que por mim decide a respeito de minha dieta, etc., então não preciso esforçar-me eu mesmo. Não tenho necessidade de pensar, quando posso simplesmente pagar; outros se encarregarão em meu lugar dos negócios desagradáveis.” (Immanuel Kant, Textos seletos, adaptado.)\n\nO filósofo alemão Kant escreveu essas palavras em 1783, em resposta a alguém que perguntou o que era “Esclarecimento”. O século em que Kant viveu é conhecido justamente como o “Século das Luzes”, do “Iluminismo” ou do “Esclarecimento”. Considerando o Texto 2, responda ao que se pede.',
    items: [[
      'O que é essa menoridade à qual Kant se refere?',
      'É a incapacidade de usar o próprio entendimento sem a direção de outra pessoa. Não tem relação com idade nem com falta de inteligência: o culpado é o próprio indivíduo quando, por preguiça ou covardia, prefere que outros pensem por ele. Sair dela exige coragem para pensar por si, o “ousa saber” (sapere aude).',
      ['Incapacidade de usar o próprio entendimento, ou a própria razão, sem a direção de outros.', 'É culpa do próprio indivíduo, que se acomoda ou aceita ideias alheias sem reflexão.'],
    ], [
      'Com base em suas próprias observações sobre a nossa realidade, dê exemplos de como essa menoridade se manifesta no mundo contemporâneo.',
      'Ela aparece quando alguém compartilha uma notícia recebida por mensagem sem conferir se é verdadeira, quando adota a opinião de um influenciador sobre política ou saúde sem examinar os argumentos, ou quando entrega a um aplicativo de inteligência artificial a tarefa de pensar, copiando a resposta sem avaliá-la. Nos três casos há acesso à informação, mas falta o que Kant pedia: o exercício do próprio juízo.',
      ['Apresenta exemplos atuais pertinentes, como notícias falsas compartilhadas sem conferir, influenciadores, redes sociais ou uso acrítico de tecnologia.', 'Mostra que, neles, a pessoa abre mão de pensar por si mesma.'],
    ]],
    note: 'O texto de Kant foi publicado em 1784, um ano depois da pergunta que o motivou.',
  },
];

export const h2026: Entrada[] = [
  {
    code: 'lit01', topicId: 'por_lit_contemporanea', topic: 'Angélica Freitas: a mulher segundo o buscador',
    prompt: 'Texto 1: versos de “Três poemas com o auxílio do google”, de Angélica Freitas (Um útero é do tamanho de um punho, 2012).\n\n[Cada poema repete o termo pesquisado no início de todos os versos. Alguns deles:]\n“a mulher pensa com o coração” / “a mulher pensa em engravidar” / “a mulher pensa que a culpa foi dela”\n“a mulher quer ser amada” / “a mulher quer um macho que a lidere”\n“a mulher vai se casar, ter filhos, cuidar do / marido e das crianças” / “a mulher vai ganhar um lugar ao sol”\n\nOs três poemas fazem parte de uma seção que dialoga com os recursos tecnológicos disponíveis em nosso mundo. Conforme sugerido pelo título, o procedimento poético da autora envolveu a montagem dos textos a partir dos resultados que surgissem das pesquisas feitas naquela plataforma, tendo sido utilizadas, como termos de busca, as expressões “a mulher pensa”, “a mulher quer” e “a mulher vai”.',
    items: [[
      'Nesse sentido, analisando o conteúdo presente nos versos dos três poemas escritos por Angélica Freitas, e assumindo que eles sejam reflexos de pesquisas feitas pelos próprios internautas, associe seus possíveis significados às visões sobre a mulher na sociedade contemporânea.',
      'Como os versos vêm do que as pessoas escrevem e procuram na internet, eles funcionam como retrato do senso comum. E esse retrato é antigo: a mulher aparece como emotiva (“pensa com o coração”), culpada (“a culpa foi dela”), submissa ao homem (“quer um macho que a lidere”) e destinada a casar, engravidar e cuidar da família. A repetição de “a mulher” no singular reforça o estereótipo, como se todas fossem uma só. Poucos versos, como “vai ganhar um lugar ao sol”, abrem outra possibilidade. Ao apenas juntar as frases, a autora faz a crítica por ironia: uma tecnologia nova continua repetindo papéis de gênero tradicionais.',
      ['Os versos refletem o senso comum ou os discursos da sociedade sobre a mulher.', 'Predominam visões tradicionais, estereotipadas ou machistas (maternidade, casamento, emoção, submissão).', 'Apoia a leitura em ao menos um verso.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit02', topicId: 'por_lit_contemporanea', topic: 'Caetano Veloso: “anjos tronchos”',
    prompt: 'Texto 2: versos de “Anjos tronchos”, de Caetano Veloso (Meu coco, 2021).\n\n“Uns anjos tronchos do Vale do Silício / Desses que vivem no escuro em plena luz”\n\nTexto 3: definição de troncho no Dicionário Houaiss da Língua Portuguesa: “s.m. 1 membro cortado 2 talo de couve tronchuda adj. 3 a que se cortou um ramo ou membro; mutilado 4 inclinado para um lado; torto de um lado, cambaio 5 que perdeu o jeito com o uso, a idade etc.; malfeito, atamancado.”\n\n[Glossário. Vale do Silício: região da Califórnia, nos Estados Unidos, onde estão as grandes empresas globais de tecnologia. Na canção, esses anjos são “mi ou bi ou trilionários”.]',
    items: [[
      'Associe um dos significados do verbete “troncho”, consoante definição do dicionário Houaiss (Texto 3), ao sentido de “troncho”, na canção de Caetano Veloso (Texto 2), explorando o potencial metafórico empregado na canção.',
      'Serve a acepção 4, “torto de um lado”. Os “anjos” são os donos e criadores das empresas de tecnologia, que se apresentam como mensageiros de um futuro melhor. Chamá-los de tronchos desmonta essa imagem: são anjos tortos, desviados da função de guiar, porque prendem as pessoas às telas para lucrar. O segundo verso reforça a ideia, já que eles “vivem no escuro em plena luz”: brilham em público, mas agem de modo obscuro. A expressão ainda lembra o “anjo torto / desses que vivem na sombra”, de Drummond.',
      ['Escolhe uma acepção adequada de adjetivo, como torto, mutilado ou malfeito.', 'Os anjos representam as empresas ou os líderes de tecnologia do Vale do Silício.', 'Explica a metáfora: o anjo, que deveria ser bom ou iluminado, é moralmente torto ou sombrio.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit03', topicId: 'por_lit_contemporanea', topic: '“Anjos tronchos”: a arte como saída',
    prompt: 'Texto 2: versos de “Anjos tronchos”, de Caetano Veloso (Meu coco, 2021).\n\n[Nas duas primeiras estrofes, os anjos do Vale do Silício anunciam que o sujeito vai ser “virtuoso no vício / Das telas”, e a história dele se torna “um denso algoritmo”.]\n\n[Versos seguintes citados no caderno:]\n“E nós, quando não somos otários / Ouvimos Shoenberg, Webern, Cage, canções”\n“Mas há poemas como jamais / Ou como algum poeta sonhou / Nos tempos em que havia tempos atrás”\n\n[Shoenberg, Webern e Cage são nomes de três músicos.]\n\nOs versos das duas primeiras estrofes enfatizam uma característica dos algoritmos de inteligência artificial presente nas redes sociais. Trata-se da memorização de certos padrões dos usuários e a consequente repetição dessas preferências, fazendo com que as pessoas que utilizam as redes sociais fiquem muito mais tempo nas plataformas do que deveriam, de forma viciante.',
    items: [[
      'Levando em consideração a metáfora de um destino “virtuoso no vício”, marcado por algoritmos, conforme as duas primeiras estrofes do fragmento reforçam, exponha qual é a possibilidade alternativa de redenção sugerida pelo sujeito poético, utilizando até quatro versos da canção para justificar sua resposta.',
      'A saída é a arte, na música e na poesia. Contra a repetição do algoritmo, que devolve ao usuário sempre mais do mesmo, o sujeito poético lembra que é possível escolher: “E nós, quando não somos otários / Ouvimos Shoenberg, Webern, Cage, canções”. São músicos difíceis de prever, o oposto do gosto programado. A poesia tem o mesmo papel: “Mas há poemas como jamais / Ou como algum poeta sonhou”. O “mas” marca a virada: apesar do vício das telas, a criação artística ainda oferece liberdade e novidade.',
      ['A alternativa é a arte (música, canção ou poesia).', 'Justifica com versos da canção (no máximo quatro) que citem os músicos, as canções ou os poemas.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit04', topicId: 'por_lit_contemporanea', topic: 'Caio Fernando Abreu: “Aqueles dois”',
    prompt: 'Texto 4: trechos do conto “Aqueles dois”, de Caio Fernando Abreu (Morangos mofados, 1982).\n\nParte 1. [Dois colegas se aproximam em uma repartição que um deles descreve como “um deserto de almas”.] “Num deserto de almas também desertas, uma alma especial reconhece de imediato a outra — talvez por isso, quem sabe?”\n\nParte 2. [O chefe os chama; recebeu cartas anônimas e se recusa a mostrá-las.] “Pálidos, ouviram expressões como ‘relação anormal e ostensiva’, ‘desavergonhada aberração’, ‘comportamento doentio’, ‘psicologia deformada’, sempre assinadas por Um Atento Guardião da Moral.”\n\nO conto apresenta a história de amizade e proximidade afetiva entre dois colegas de trabalho.',
    items: [[
      'Considerando nos fragmentos apresentados, as falas do chefe e as cartas que ele tinha recebido, relacione a representação literária da homoafetividade ao modo como a sociedade retratada acolhia essa relação, destacando a figura do “Atento Guardião da Moral”.',
      'O narrador trata a relação com delicadeza: em um ambiente vazio de afeto, “uma alma especial reconhece de imediato a outra”. O que o leitor vê é amizade e proximidade. A sociedade retratada vê outra coisa e reage com hostilidade: as cartas falam em “aberração” e “comportamento doentio”, tratando a homoafetividade como imoralidade e doença, e o chefe assume esse discurso. O “Atento Guardião da Moral” não é ninguém em particular. O pseudônimo no lugar do nome representa a sociedade conservadora e homofóbica, que vigia a vida alheia e condena sem se identificar. O contraste entre a ternura e as cartas é a crítica do conto.',
      ['Os trechos mostram uma relação de afeto ou proximidade entre os dois colegas.', 'A sociedade a condena como anormal, doentia ou imoral.', 'O “Atento Guardião da Moral” representa a sociedade conservadora ou homofóbica que vigia e julga.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'soc01', topicId: 'soc_trabalho_sociedade', topic: 'Do fordismo ao toyotismo',
    prompt: '[Esquema em duas faixas, com o fluxo de informações entre origem e fim.\nFaixa de cima, “Produção Empurrada”: Fornecedor → Estoque → Produção → Estoque → Cliente.\nFaixa de baixo, “Produção Puxada”: o Cliente faz a requisição à Produção, que faz a requisição ao Fornecedor; cada requisição volta como entrega, sem etapas de estoque.]\n\nCom base na figura e em seus conhecimentos sociológicos sobre o mundo do trabalho, responda.',
    items: [[
      'A imagem apresenta a evolução dos modelos produtivos. Que modelos ela apresenta?',
      'O fordismo, na produção empurrada, e o toyotismo, na produção puxada.',
      ['Produção empurrada: fordismo (ou taylorismo-fordismo).', 'Produção puxada: toyotismo.'],
    ], [
      'Apresente ao menos duas características do modelo produtivo identificado na imagem como “produção puxada” e analise como ele transformou as relações de produção e trabalho na sociedade.',
      'No toyotismo, a produção segue a demanda (just in time), com estoque mínimo, e o trabalhador é polivalente, opera várias máquinas e atua em equipe. Essa flexibilidade chegou às relações de trabalho. A empresa mantém poucos empregados fixos e contrata ou dispensa conforme os pedidos, por terceirização e contratos temporários. Com a automação, isso elevou o desemprego e a informalidade, enfraqueceu os sindicatos e aumentou a cobrança sobre quem fica, que acumula funções. Em muitos países, as leis trabalhistas foram mudadas na mesma direção.',
      ['Primeira característica correta: produção por demanda, estoque reduzido, automação ou trabalhador polivalente.', 'Segunda característica correta, diferente da primeira.', 'Analisa o efeito no trabalho: flexibilização, terceirização, desemprego, informalidade ou precarização.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'soc02', topicId: 'soc_estratificacao_desigualdade', topic: 'Interseccionalidade e população quilombola',
    prompt: '“Pela primeira vez, a população quilombola foi identificada, enquanto grupo étnico, num censo de população, Censo Demográfico 2022 [...]. A população quilombola residente no Brasil é de 1.330.186 pessoas (0,66%) em 1.700 municípios, 24 estados e no Distrito Federal. [...] Dentro dos territórios quilombolas oficialmente delimitados, a taxa de alfabetização das pessoas quilombolas com no mínimo 15 anos foi de 80,25% - número inferior ao índice de alfabetização da população total do país nessa faixa etária (93,0%). [...] Quanto ao gênero, as mulheres quilombolas (82,89%) apresentaram taxa de alfabetização superior à dos homens quilombolas (79,11%), embora sejam inferiores aos índices das mulheres na população total (93,5%).” (IBGE Educa.)\n\nPara algumas teorias feministas, as desigualdades sociais resultam de uma composição de experiências. Com base no texto acima, responda as questões:',
    items: [[
      'Identifique o conceito sociológico que fundamenta tais teorias.',
      'Interseccionalidade, termo proposto por Kimberlé Crenshaw em 1989.',
      ['Interseccionalidade.'],
    ], [
      'À luz do conceito identificado, avalie os resultados acima relativos à população quilombola.',
      'A interseccionalidade mostra que raça, gênero, classe e território agem juntos e produzem experiências diferentes de desigualdade. Os dados ilustram isso. Ser quilombola pesa muito: a alfabetização nos territórios (80,25%) fica quase 13 pontos abaixo da média do país (93,0%), resultado de racismo, pobreza rural e falta de escola. O gênero sozinho não explica o quadro, pois as mulheres quilombolas são mais alfabetizadas que os homens do grupo (82,89% contra 79,11%). Ainda assim, estão mais de 10 pontos abaixo do conjunto das mulheres (93,5%). Uma política pensada só para “mulheres” ou só para “negros” deixaria de ver essa posição específica.',
      ['Raça ou etnia, gênero e classe ou território se combinam na produção das desigualdades.', 'Usa os dados: quilombolas abaixo da população total, ou mulheres quilombolas abaixo das mulheres em geral.', 'Conclui que as experiências de opressão diferem conforme a combinação dessas identidades.'],
    ]],
  },
  {
    code: 'geo01', topicId: 'geo_globalizacao_economica', topic: 'Uberização e novas exigências do trabalho',
    prompt: '[Charge intitulada “Os empreendedores”: dois entregadores de bicicleta, com mochilas de aplicativo nas costas. Um pergunta: “Você não dorme melhor sabendo que é seu próprio patrão?”. O outro responde: “Eu não durmo.”]\n\nEm períodos de crise, os jovens têm mais chances de perder o emprego do que os adultos e mais dificuldades para encontrar uma nova vaga. Por isso, muitos se submetem a condições de trabalho precarizadas. A “uberização” do trabalho é exemplo disso, e vai além dos serviços de transporte: ela se estende aos serviços de entrega, faxina e muitos outros serviços.\n\nEm 2020, trabalhadores de aplicativos organizaram um movimento nacional chamado “Breque dos App” como forma de luta, por meio do qual denunciaram as dificuldades enfrentadas no exercício da atividade e reivindicaram melhores condições de trabalho. Essa mobilização reacendeu debates sobre os impactos da globalização nas dinâmicas do mundo do trabalho, cada vez mais influenciadas pelo avanço tecnológico e pela flexibilização dos vínculos empregatícios.\n\nConsiderando as transformações no mundo do trabalho, associadas ao desenvolvimento do capitalismo globalizado:',
    items: [[
      'Cite duas qualidades ou habilidades exigidas dos trabalhadores na atualidade, associadas ao desenvolvimento do capitalismo globalizado.',
      'Flexibilidade, para se adaptar a mudanças de função e de horário, e domínio de tecnologias digitais. Também servem multifuncionalidade, proatividade e autogerenciamento.',
      ['Primeira habilidade válida, como flexibilidade, domínio digital, multifuncionalidade, proatividade ou autogerenciamento.', 'Segunda habilidade válida, diferente da primeira.'],
    ], [
      'Cite e explique como a lógica da uberização afeta a qualidade de vida e as condições de trabalho dos trabalhadores das periferias.',
      'O aplicativo trata o trabalhador como autônomo e, com isso, transfere a ele os custos e os riscos: bicicleta ou moto, combustível, celular, acidente e doença. Sem vínculo, não há salário fixo, férias, décimo terceiro nem descanso pago. Como o ganho por entrega é baixo, a pessoa alonga a jornada para fechar o mês, o que tira tempo de sono, estudo e família e aumenta o risco de acidentes. Na periferia pesa ainda a distância até os bairros onde estão os pedidos. É o sentido da charge: o “próprio patrão” não consegue dormir.',
      ['Condições de trabalho: falta de vínculo ou de direitos trabalhistas, renda instável ou custos assumidos pelo trabalhador.', 'Qualidade de vida: jornadas longas, cansaço, adoecimento, acidentes ou menos tempo de descanso.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'geo02', topicId: 'geo_geopolitica_regional', topic: 'Ordem mundial e sua crise',
    prompt: 'Manchete: “Celso Amorim: ‘acabou a ordem mundial’. Em vídeo, assessor internacional do presidente Lula alerta para o momento sombrio”.\n\nApós o ataque dos EUA ao Irã em junho de 2025, o ex-Chanceler do Brasil, Celso Amorim, em entrevista, alertou para a escala dos conflitos recentes entre nações. Ele alerta para o risco das guerras em curso no Oriente Médio se alastrarem e envolverem outros países. Segundo o ex-ministro, para além das perdas humanas, observa-se sucessivas violações ao Direito Internacional. Para ele, o momento representa uma ruptura da ordem mundial desde a Segunda Guerra Mundial, o que o levou a afirmar que essa ordem teria “acabado” tanto no que diz respeito à paz e segurança quanto na esfera comercial.\n\nA partir dos dados expostos e dos seus conhecimentos, responda as questões.',
    items: [[
      'Qual é o conceito de Ordem Mundial e qual a Nova Ordem Mundial que surge após o fim da Guerra Fria?',
      'Ordem mundial é o conjunto de regras, instituições e relações de poder que organiza a convivência entre os Estados em um período, sob a liderança de uma ou mais potências. Durante a Guerra Fria ela foi bipolar, dividida entre Estados Unidos e União Soviética. Depois de 1991, surgiu a Nova Ordem Mundial multipolar, em que o poder econômico se reparte entre vários polos, como Estados Unidos, União Europeia, Japão e, mais tarde, China.',
      ['Ordem mundial: arranjo de poder, regras ou instituições que regula as relações entre os Estados em um período.', 'Após a Guerra Fria: ordem multipolar.'],
    ], [
      'Cite dois exemplos de fatos recentes que justifiquem a fala do ex-Chanceler Brasileiro, Celso Amorim.',
      'Na segurança, o ataque dos Estados Unidos a instalações nucleares do Irã, em junho de 2025, sem autorização do Conselho de Segurança da ONU. No comércio, as tarifas impostas pelo governo Trump a vários países, à margem da Organização Mundial do Comércio, que não consegue arbitrar a disputa. Também caberia citar a invasão da Ucrânia pela Rússia, membro permanente do Conselho de Segurança.',
      ['Primeiro fato recente que mostra desrespeito às regras ou enfraquecimento das instituições internacionais.', 'Segundo fato recente, diferente do primeiro, como as guerras tarifárias ou a paralisia da ONU ou da OMC.'],
    ]],
    note: 'A banca espera “multipolar”. Muitos autores ressalvam que, no plano militar, os anos 1990 foram de predomínio dos Estados Unidos (ordem unipolar ou unimultipolar); vale citar a ressalva, sem deixar de escrever o termo pedido.',
  },
  {
    code: 'geo03', topicId: 'geo_geopolitica_regional', topic: 'Nakba: 1948 e 2025',
    prompt: '[Charge com a palavra “Nakba” no alto, entre as datas 1948 e 2025. De cada lado, uma mão armada aponta para o centro. Embaixo, uma pessoa foge com uma criança no colo diante de uma cidade em ruínas.]\n\nA proclamação do Estado de Israel, em 1948, teve como base a Resolução 181 da ONU, a qual previa a partilha da Palestina entre comunidades árabes e judaicas. Em decorrência dessa decisão, deflagrou-se o conflito que ficou conhecido como Primeira Guerra Árabe Israelense. Entre 700 mil a 800 mil palestinos foram compelidos a deixar suas terras e aproximadamente 400 a 500 vilas palestinas foram destruídas.\n\nCom base na charge e em seu conhecimento sobre o tema, responda as questões.',
    items: [[
      'O que aconteceu nas duas datas representadas na charge (1948 e 2025)?',
      'Em 1948, com a criação de Israel e a Primeira Guerra Árabe-Israelense, centenas de milhares de palestinos foram expulsos ou fugiram de suas terras. Em 2025, a guerra na Faixa de Gaza, iniciada após o ataque do Hamas a Israel em 7 de outubro de 2023, seguia provocando dezenas de milhares de mortes, destruição e o deslocamento de quase toda a população do território. A charge aproxima as datas porque, nas duas, civis palestinos perdem casa e terra em meio à guerra.',
      ['1948: criação de Israel ou Primeira Guerra Árabe-Israelense, com expulsão ou êxodo de palestinos.', '2025: guerra na Faixa de Gaza, com mortes ou deslocamento de palestinos.'],
    ], [
      'Explique o que significa Nakba para a população árabe.',
      'Nakba quer dizer “catástrofe” em árabe. É o nome dado ao êxodo forçado de 1948, quando mais de 700 mil palestinos perderam suas casas e centenas de vilas foram destruídas. Para a população árabe, e em especial para os palestinos, não é só um fato do passado: é a origem da condição de refugiado, transmitida às gerações seguintes, e um marco de identidade e da reivindicação de retorno.',
      ['Significa “catástrofe”.', 'Refere-se à expulsão ou ao êxodo forçado dos palestinos em 1948.', 'É marco da condição de refugiado, da memória ou da identidade palestina.'],
    ]],
    note: `${SEM_IMAGEM} O tema é disputado; a resposta segue o que a banca pede, o sentido do termo para a população árabe.`,
  },
  {
    code: 'geo04', topicId: 'geo_populacao_urbana_brasil', topic: 'Migração venezuelana para o Brasil',
    prompt: '“Com o agravamento da crise econômica e social na Venezuela, o fluxo de cidadãos venezuelanos para o Brasil cresceu maciçamente nos últimos anos. O fluxo dos migrantes no País começou a aumentar de forma significativa a partir de 2015, mas foi em 2017 que se intensificou de maneira notável. [...] A maioria entra no País pela fronteira norte do Brasil, no estado de Roraima, e se concentra nos municípios de Pacaraima e Boa Vista, capital do estado. Apenas entre janeiro e agosto de 2024, mais de 60 mil refugiados e migrantes entraram no Brasil por Pacaraima, representando uma média de 250 pessoas por dia.” (UNICEF, adaptado.)\n\nO processo migratório é uma característica marcante da globalização. Refugiados políticos, migrantes ambientais e trabalhadores em busca de melhores condições de vida circulam por diferentes territórios, muitas vezes enfrentando barreiras sociais, econômicas e geopolíticas. O Brasil tem recebido um número crescente de migrantes, especialmente venezuelanos. Considerando esse fenômeno:',
    items: [[
      'Cite duas consequências socioespaciais da migração venezuelana para o território brasileiro.',
      'Pressão sobre moradia, saúde e escola nas cidades de fronteira, como Pacaraima e Boa Vista, e formação de abrigos e ocupações em áreas periféricas, com aumento da segregação e da xenofobia. Também servem a chegada de trabalhadores a outras cidades do país, muitos na informalidade, e o surgimento de novas comunidades de língua espanhola.',
      ['Primeira consequência válida, como pressão sobre serviços urbanos, segregação, xenofobia ou crescimento da informalidade.', 'Segunda consequência válida, diferente da primeira.'],
    ], [
      'Explique a migração venezuelana para o Brasil, considerando os fatores de expulsão no país de origem e os fatores de atração no país de destino.',
      'Expulsão: a economia venezuelana, dependente do petróleo, entrou em colapso, com hiperinflação, falta de alimentos e remédios, desemprego, violência e crise política. Atração: o Brasil faz fronteira com a Venezuela por Roraima, com ligação por estrada, tem situação econômica e política relativamente mais estável, serviços públicos de saúde e educação abertos aos migrantes e uma política de acolhida, com regularização e interiorização (Operação Acolhida). A combinação dos dois lados explica o fluxo.',
      ['Fatores de expulsão: crise econômica, política ou social na Venezuela, como hiperinflação, escassez ou violência.', 'Fatores de atração: proximidade da fronteira, maior estabilidade ou políticas de acolhimento no Brasil.'],
    ]],
  },
  {
    code: 'his01', topicId: 'his_republica_liberal_atual', topic: 'Forças Armadas e crises da República',
    prompt: '“[...] nesses 133 anos de vida republicana o Brasil passou por várias mudanças de regime e teve cinco constituições – média de uma constituição a cada 26 anos; a mais breve, a de 1934, ficou em vigência cerca de três anos e a mais longeva até aqui, a de 1891, perdurou por 39 anos. Esses dados, isoladamente, dão mostra da instabilidade política na vida republicana, decorrente esta, dentre outros fatores, do ativismo político das Forças Armadas. Constata-se, assim, que em praticamente todos os contextos nos quais ocorreram mudanças de regime e as constituições nacionais foram derrogadas, registrou-se ação de militares – ativismo inaugurado com a proclamação da República.” (Albene Klemi, UnB Notícias.)',
    items: [[
      'Identifique o elemento que caracteriza uma longa permanência na cena política republicana brasileira e indique um episódio que ilustre a tese da historiadora.',
      'A permanência é o ativismo político das Forças Armadas, isto é, a intervenção dos militares na política. Um episódio é o golpe de 1964, que depôs João Goulart e abriu 21 anos de ditadura. Também ilustram a tese a proclamação da República (1889), a Revolução de 1930 e o golpe do Estado Novo (1937).',
      ['Ativismo ou intervenção política das Forças Armadas.', 'Episódio correto, como 1889, 1930, 1937, 1964 ou a tentativa de impedir a posse de Juscelino Kubitschek ou de João Goulart.'],
    ], [
      'Apresente um argumento histórico que ajude a explicar a presença das Forças Armadas em todas as crises que culminaram em mudanças de regime no país e uma HIPÓTESE para a permanência desse risco de intervenção mesmo após a redemocratização.',
      'Argumento: depois da Guerra do Paraguai (1864-1870), o Exército saiu fortalecido e com identidade própria, e parte dos oficiais, influenciada pelo positivismo, passou a se ver como guia da nação. Dali vem a ideia de que caberia aos militares tutelar a política quando os civis falhassem, com a vantagem de terem as armas. Hipótese para hoje: a transição foi negociada, e a Lei da Anistia de 1979 impediu a punição dos agentes do Estado. Sem responsabilização, a intervenção continuou parecendo aceitável para alguns setores, que chegam a ler o artigo 142 da Constituição como se autorizasse um “poder moderador” militar.',
      ['Argumento histórico: protagonismo após a Guerra do Paraguai, monopólio das armas, ideia de tutela da nação ou apoio de setores civis.', 'Hipótese para o presente: anistia sem responsabilização, imagem positiva dos militares, leituras do artigo 142 ou presença de militares na política.'],
    ]],
    note: 'O texto citado conta cinco constituições republicanas. A conta usual é seis (1891, 1934, 1937, 1946, 1967 e 1988), sem incluir a Emenda n.º 1, de 1969.',
  },
  {
    code: 'his02', topicId: 'his_guerra_fria_contemporaneo', topic: 'Pós-Guerra Fria e a guerra na Ucrânia',
    prompt: '“Eu acho que essa guerra já marcou um paradigma que é o seguinte: nós tivemos o fim da Guerra Fria com o final da União Soviética, depois tivemos um período pós-Guerra Fria que foi mais ou menos de aproximação. Aquele mundo bipolar havia acabado, a Rússia não era mais comunista e se aproximou do Ocidente nos anos 1990 com o [Boris] Yeltsin. Isso continuou de certa maneira no período inicial de [Vladimir] Putin, mas pouco a pouco foram se criando tensões. E essas tensões foram aumentando até eclodir nessa guerra aberta, que formalmente é entre Rússia e Ucrânia, mas que na verdade está afetando o bloco da Otan. O conflito [na Ucrânia] parece marcar o final do período pós-Guerra Fria.”\n\nO comentário acima, feito pelo historiador Angelo Segrillo em entrevista ao jornal O Globo, refere-se à Guerra entre Rússia e Ucrânia, que se tornou mais violenta após a ampla invasão do Leste da Ucrânia pela Rússia em 2022. Acerca de temas levantados pelo historiador no fragmento, responda.',
    items: [[
      'Ao dizer que o confronto em questão “formalmente é entre Rússia e Ucrânia”, Segrillo indica que há outras potências envolvidas nessa guerra, mesmo que indiretamente. Apresente um conflito, do contexto da Guerra Fria, que exemplifique a hipótese levantada pelo historiador.',
      'A Guerra da Coreia (1950-1953): formalmente entre Coreia do Norte e Coreia do Sul, mas com tropas dos Estados Unidos ao lado do Sul e com a China e a União Soviética apoiando o Norte. As superpotências mediam forças sem guerra direta entre si. A Guerra do Vietnã é outro exemplo.',
      ['Cita um conflito da Guerra Fria com participação indireta das superpotências, como Coreia, Vietnã, Afeganistão ou Angola.', 'Indica o apoio das potências a lados opostos.'],
    ], [
      'Explique, apresentando um exemplo, o que o historiador quer dizer ao expressar que o “período pós-Guerra Fria (...) foi mais ou menos de aproximação”.',
      'Com o fim da União Soviética, em 1991, a Rússia abandonou o comunismo, adotou a economia de mercado e deixou de ser a rival ideológica do Ocidente. Isso permitiu cooperação política e econômica. Exemplos: a entrada no Fundo Monetário Internacional e no Banco Mundial em 1992 e a participação no G8, a partir de 1997 e 1998. O “mais ou menos” indica o limite dessa aproximação: a expansão da Otan para o Leste já causava atrito, e a Rússia foi suspensa do G8 em 2014, após anexar a Crimeia.',
      ['Com o fim da União Soviética, a Rússia se aproximou política ou economicamente do Ocidente.', 'Exemplo adequado, como a entrada no FMI ou no Banco Mundial, no G8, ou as reformas de mercado de Yeltsin.'],
    ]],
  },
  {
    code: 'his03', topicId: 'his_primeira_republica_vargas', topic: 'CLT: criação e crise dos direitos',
    prompt: '“‘Se tudo der errado, viro CLT’: o que está por trás da aversão dos jovens ao trabalho com carteira assinada. Crianças e adolescentes associam modelo a rotina dura, com ônibus lotado e bronca de chefe, enquanto influenciadores aproveitam para vender ideia de sucesso fácil na internet. [...] Para Paulo Fontes, professor do Instituto de História da Universidade Federal do Rio de Janeiro, ‘É totalmente legítimo que os trabalhadores queiram mais autonomia, não pegar ônibus lotado todo dia... O problema é que a culpa de tudo isso não é da CLT’, diz. O professor ainda afirma: ‘É ilusão achar que, ao atacar a CLT, você vai conquistar direitos. É justamente o contrário’.” (G1, 24 maio 2025, adaptado.)\n\nNa matéria de jornal acima, é possível identificar, em meio à aversão dos jovens à CLT, posicionamentos distintos, como as ponderações do professor e historiador Paulo Fontes. Imagine-se na posição de um historiador e responda o que se pede:',
    items: [[
      'Contextualize o momento político e social de criação da CLT e relacione com a aquisição dos direitos sociais.',
      'A CLT é de 1943, durante o Estado Novo, ditadura de Getúlio Vargas. O país se industrializava, a população das cidades crescia e os trabalhadores, que faziam greves desde a Primeira República, pressionavam por direitos. Vargas respondeu com uma política corporativista: reuniu e ampliou as leis trabalhistas e, em troca, controlou os sindicatos pelo Ministério do Trabalho. A CLT consolidou direitos como salário mínimo, jornada de oito horas, férias pagas, descanso semanal e carteira de trabalho. Foram, portanto, conquista da luta operária e também instrumento de apoio ao regime. Ficaram de fora, na época, trabalhadores rurais e domésticos.',
      ['Governo Vargas, Estado Novo (1943).', 'Contexto: industrialização, urbanização, corporativismo ou controle dos sindicatos.', 'Direitos sociais garantidos, como salário mínimo, férias, jornada, descanso semanal ou carteira de trabalho.'],
    ], [
      'Explique uma mudança no mundo do trabalho atualmente e sua implicação sobre os direitos sociais.',
      'A uberização: empresas de plataforma contratam trabalhadores como autônomos, por tarefa, sem reconhecer vínculo de emprego. Apresentada como autonomia e empreendedorismo, ela tira da pessoa a proteção da CLT: não há salário mínimo garantido, férias, décimo terceiro, FGTS nem afastamento pago, e a contribuição para a aposentadoria depende só dela. O risco do negócio passa da empresa para o trabalhador, e um direito coletivo vira problema individual.',
      ['Mudança atual: uberização, terceirização, flexibilização, pejotização ou discurso do empreendedorismo.', 'Implicação: perda ou enfraquecimento de direitos trabalhistas ou da proteção social.'],
    ]],
  },
  {
    code: 'his04', topicId: 'his_republica_liberal_atual', topic: 'Imprensa e crises políticas',
    prompt: 'Leia o texto sobre a cobertura da mídia no escândalo do “Mensalão”, ocorrido em 2005.\n\n“Com frequência, o comportamento da imprensa em episódios deste tipo (e no caso do ‘mensalão’ em particular) é lido como ‘incendiário’. A imprensa alimentaria as crises políticas, de maneira irresponsável, na busca desenfreada por melhores manchetes. [...] A partir da análise de órgãos da imprensa brasileira ao longo da crise de 2005, [constatou-se] como a crise é constituída enquanto ‘desvio’ a ser corrigido pela punição ou exclusão de determinados atores e comportamentos, impedindo que se coloque em questão os fundamentos do regime político. Assim, a mídia pode ser ‘incendiária’ na conjuntura, mas a perspectiva que apresenta desinfla os elementos potencialmente mais explosivos da crise enquanto possibilidade de contestação ao sistema.” (MIGUEL; COUTINHO, Opinião Pública, 2007.)',
    items: [[
      'Explique a adjetivação da mídia como “incendiária” na política brasileira a partir de um exemplo histórico diferente do citado no texto.',
      'A mídia é chamada de incendiária quando, em vez de só noticiar, age para agravar a crise. Em 1954, a Tribuna da Imprensa, de Carlos Lacerda, fez campanha diária contra Getúlio Vargas, com a expressão “mar de lama”, e pediu a renúncia dele depois do atentado da rua Tonelero. A pressão ajudou a isolar o presidente, que se suicidou em agosto. Outro exemplo é o apoio de grandes jornais à derrubada de João Goulart, em 1964.',
      ['Incendiária: a mídia interfere na política e alimenta ou agrava a crise.', 'Exemplo histórico correto e diferente do Mensalão, como a crise de 1954, o golpe de 1964 ou as eleições de 1989.'],
    ], [
      'Ao criticarem a ideia de crise política como desvio, os autores do texto argumentam que ela é tradicional na vida política brasileira. Tendo como recorte inicial a redemocratização após a Ditadura Civil-Militar, apresente um fato político anterior e um fato político posterior ao “Mensalão” que confirme a hipótese dos autores.',
      'Antes: o processo de impeachment de Fernando Collor, em 1992, após denúncias de corrupção e grandes manifestações de rua. Depois: o impeachment de Dilma Rousseff, em 2016, em meio à crise econômica e à Operação Lava Jato. Com o Mensalão entre os dois, vê-se que a crise não é exceção, mas um traço recorrente da política desde a redemocratização.',
      ['Fato anterior a 2005 e posterior à ditadura, como o impeachment de Collor ou a tensão em torno da posse de Sarney.', 'Fato posterior a 2005, como junho de 2013, o impeachment de Dilma, a Lava Jato ou a tentativa de golpe após as eleições de 2022.'],
    ]],
  },
  {
    code: 'fil01', topicId: 'fil_moderna_racionalismo_empirismo', topic: 'Dedução, indução e a crítica de Hume',
    prompt: '“Argumentos lógicos válidos caracterizam-se pelo fato de que, se a premissa do argumento é verdadeira, então a conclusão deve ser verdadeira. Os argumentos dedutivos possuem este caráter. O princípio de indução certamente se justificaria se argumentos indutivos também o possuíssem. Mas eles não o possuem. Os argumentos indutivos não são argumentos logicamente válidos.” (A. F. Chalmers, O que é ciência, afinal?, 1993.)\n\nA crítica mais conhecida à indução foi formulada pelo filósofo escocês David Hume no século XVIII, que demonstrou a impossibilidade de justificativa da indução com fundamentos puramente racionais. Argumentos indutivos não possuem a mesma validade lógica dos argumentos dedutivos.',
    items: [[
      'Diferencie dedução de indução.',
      'Na dedução, a conclusão decorre necessariamente das premissas, em geral indo de uma afirmação geral para um caso: todo homem é mortal; Sócrates é homem; logo, Sócrates é mortal. Se as premissas são verdadeiras, a conclusão não pode ser falsa. Na indução, parte-se de casos observados para uma afirmação geral: este cisne é branco, aquele também, logo todos os cisnes são brancos. Aqui a conclusão é apenas provável, porque diz mais do que as premissas.',
      ['Dedução: a conclusão decorre necessariamente das premissas (em geral, do geral para o particular).', 'Indução: generaliza a partir de casos particulares observados.'],
    ], [
      'Explique por que argumentos indutivos não são logicamente válidos como os argumentos dedutivos.',
      'Porque as premissas de uma indução podem ser todas verdadeiras e a conclusão, falsa. Nenhum número de casos observados cobre os que ainda não foram vistos: milhares de cisnes brancos não impediram que se encontrassem cisnes negros na Austrália. Hume acrescenta que tentar justificar a indução dizendo que ela sempre funcionou é circular, pois usa a própria indução. Para ele, a expectativa de que o futuro repita o passado vem do hábito, não da razão.',
      ['Mesmo com premissas verdadeiras, a conclusão indutiva pode ser falsa (não há necessidade lógica).', 'Justifica: um número finito de casos não garante um enunciado universal, a justificação da indução é circular ou ela se apoia no hábito (Hume).'],
    ]],
  },
  {
    code: 'fil02', topicId: 'fil_moderna_racionalismo_empirismo', topic: 'Descartes: o cogito e a metafísica',
    prompt: '“É verdadeiro dizer que, apesar da enorme influência da ciência experimental, a distinção entre ciência e filosofia não era clara para os filósofos do tempo de Descartes. O próprio Descartes – apesar de grande conhecedor de física e de ser um autêntico gênio matemático – demorou para perceber a diferença. No entanto, ele chegou a acreditar que, conforme disse, o conhecimento é uma árvore, cujo tronco é a física e a raiz, a metafísica. É somente pela expressão da metafísica que a base do conhecimento humano pode ser discernida. E ‘para fazer filosofia direito (...), é preciso tomar o máximo de cuidado para não admitir como verdade alguma coisa que não possamos provar ser verdade’. Devemos, portanto, adotar um ‘método da dúvida’, a fim de chegarmos a proposições que não possam ser razoavelmente postas em dúvida.” (Roger Scruton, Uma breve história da filosofia moderna, 2008.)\n\nDescartes, filósofo francês que viveu no século XVII, é considerado um dos primeiros representantes da filosofia moderna e seu nome foi associado a uma corrente de pensamento que confia mais na razão do que na experiência sensorial.',
    items: [[
      'Qual foi a proposição metafísica fundamental à qual Descartes chegou com base no uso metódico da dúvida?',
      '“Penso, logo existo” (cogito, ergo sum). Posso duvidar dos sentidos, do mundo e até da matemática, mas não de que estou duvidando; e, se duvido, penso, e se penso, existo.',
      ['O cogito: “penso, logo existo”.'],
    ], [
      'Explique por que, na visão cartesiana, a metafísica é mais fundamental do que a ciência experimental.',
      'Porque a ciência experimental depende dos sentidos, e os sentidos às vezes enganam: sozinha, ela não oferece certeza. A metafísica, pela razão e pela dúvida metódica, chega a uma verdade que resiste a qualquer dúvida, o cogito, e sobre ela se pode reconstruir o resto do saber. Daí a imagem da árvore: a raiz (metafísica) sustenta o tronco (física). Sem esse alicerce, a física seria um conjunto de opiniões prováveis.',
      ['A metafísica se apoia na razão, enquanto a ciência experimental depende dos sentidos, que podem enganar.', 'A metafísica fornece a base ou o ponto de partida certo (cogito, raiz da árvore) para os outros conhecimentos.'],
    ]],
  },
];

export const h2025: Entrada[] = [
  {
    code: 'lit01', topicId: 'por_lit_classica_barroca', topic: 'Camões relido por Geraldo Carneiro: humor',
    prompt: 'Texto I: Os Lusíadas, Canto X, estrofe 145.\n\n“Nô mais, Musa, nô mais, que a Lira tenho\nDestemperada e a voz enrouquecida,\nE não do canto, mas de ver que venho\nCantar a gente surda e endurecida.\nO favor com que mais se acende o engenho\nNão no dá a pátria, não, que está metida\nNo gosto da cobiça e na rudeza\nDüa austera, apagada e vil tristeza.”\n\nTexto II: “Talento e Formosura”, de Geraldo Carneiro. [O poema mostra Camões vivendo “na maior vagabundagem” em Lisboa, cercado de mulheres e com pouco dinheiro da Coroa. Termina assim:]\n\n“na hora de pagar usava o engenho,\nfazia navegar o pensamento\n[...]\ne às vezes ainda maldizia a vida:\n‘no’ mais, Musa, no’ mais que a lira tenho\ndestemperada e a voz enrouquecida.’”\n\nO fragmento de Os Lusíadas (Texto I) corresponde a uma crítica à cobiça de Portugal e a um certo pessimismo em relação ao futuro da nação. O poema de Geraldo Carneiro (Texto II) dá novos ares significativos à estrofe, com tom de humor, aludindo à figura desregrada do poeta Camões.',
    items: [[
      'Explique o humor contido nos dois últimos versos do Texto II, ‘no’ mais, Musa, no’ mais que a lira tenho / destemperada e a voz enrouquecida.’, tendo em vista os versos que os precedem “na hora de pagar usava o engenho, / fazia navegar o pensamento”.',
      'O humor nasce do deslocamento. Em Os Lusíadas, os versos são graves: o poeta para de cantar porque a pátria, tomada pela cobiça, não o escuta. No poema de Carneiro, as mesmas palavras viram desculpa de quem não tem como pagar a conta. Camões “usa o engenho” não para fazer epopeia, mas para enrolar as mulheres com conversa bonita, e a queixa sublime à Musa passa a justificar a falta de dinheiro. O contraste entre o tom elevado dos versos e a situação rebaixada em que são ditos produz o riso.',
      ['Sentido original: cansaço ou desencanto do poeta com a pátria.', 'Novo sentido: desculpa para não pagar, por falta de dinheiro.', 'O humor vem do contraste entre o tom elevado e a situação banal, ou do deslocamento dos versos.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit02', topicId: 'por_lit_contemporanea', topic: 'Pressuposição do advérbio “ainda”',
    prompt: 'Texto II: “Talento e Formosura”, de Geraldo Carneiro. [O poema mostra Camões, “o grande bardo”, que “vivia na maior vagabundagem / à tripa forra”, isto é, em excesso, entre os encantos das damas de Lisboa, contando suas viagens e recebendo da Coroa “15 pratas”. Na hora de pagar, usava a conversa e a imaginação.]\n\n“e às vezes ainda maldizia a vida:\n‘no’ mais, Musa, no’ mais que a lira tenho\ndestemperada e a voz enrouquecida.’”',
    items: [[
      'Em relação ao Texto II, no verso “e às vezes ainda maldizia a vida:”, explique a pressuposição do uso do advérbio “ainda”, justificando a partir de quais precedentes ele se desdobra no contexto do poema, sobretudo tendo em vista o estilo de vida de Camões, ressaltado na versão irreverente de Geraldo Carneiro.',
      'Aqui “ainda” não indica tempo: significa “além de tudo”, “mesmo assim”. Ele pressupõe que Camões não tinha motivo para reclamar. Os versos anteriores dão a razão: o poeta vivia “na maior vagabundagem”, com fartura de prazeres, cercado de mulheres, sustentado pela Coroa e escapando até de pagar a conta. Diante dessa boa vida, a queixa soa descabida, e o advérbio traz o espanto irônico de quem narra: com tudo isso, ele ainda reclamava.',
      ['“Ainda” pressupõe que ele não teria motivo para se queixar (sentido de “apesar disso” ou “além de tudo”).', 'Precedentes: a vida desregrada, sem compromissos, de prazeres, descrita nos versos anteriores.', 'Indica a contradição ou a ironia entre a boa vida e a reclamação.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit03', topicId: 'por_lit_classica_barroca', topic: 'Barroco em Gregório de Matos e Waly Salomão',
    prompt: 'Texto III: “A Jesus Cristo Nosso Senhor”, de Gregório de Matos.\n\n“Pequei, Senhor, mas não porque hei pecado\nDa vossa piedade me despido:\nPorque quanto mais tenho delinquido,\nVos tenho a perdoar mais empenhado.\n[...]\nEu sou, Senhor, ovelha desgarrada;\nCobrai-me; e não queirais, Pastor Divino,\nPerder na vossa ovelha a vossa glória.”\n\nTexto IV: versos de “Barroco”, de Waly Salomão (Pescados vivos).\n\n“Mundo e ego: palcos geminados.\nQuero crer que creio\nE finjo e creio\nQue mundo e ego\nAmbos\nSão teatros\nDíspares\nE antípodas.”\n[O poema segue com espelhos estilhaçados, “ecos de ecos”, o cosmos gerado pelo caos e a imagem final de “uma lasca de palco / em cada gota de sangue”.]\n\nO Barroco é um estilo de época que se caracteriza pelo dualismo ideológico e estilístico, sendo marcado pela oposição e pelo conflito como, por exemplo, nos dualismos entre sagrado x profano, antropocentrismo x teocentrismo, entre outros, que acabam por revelar uma angústia existencial do eu lírico.',
    items: [[
      'Considerando essa informação e os dois textos apresentados (III e IV), justifique o título do poema de Waly Salomão intitulado “Barroco”.',
      'O título se justifica porque o poema retoma o conflito que define o Barroco. Em Gregório de Matos, o eu lírico se divide entre o pecado e o perdão, entre a culpa e a esperança na salvação. Em Waly Salomão, a divisão é entre o eu e o mundo: são “palcos geminados” e, ao mesmo tempo, “díspares e antípodas”. A dúvida aparece até na fé, em “quero crer que creio / e finjo e creio”. Nos dois, os opostos convivem sem se resolver, e disso vem a angústia. O poema contemporâneo é barroco pelo modo de ver o mundo, e não por pertencer ao século XVII.',
      ['O Barroco é marcado por oposições e conflito, presentes no soneto de Gregório de Matos (pecado e perdão).', 'O poema de Waly Salomão opõe o eu e o mundo, ou crer e fingir.', 'Essa oposição revela angústia existencial ou dúvida, o que justifica o título.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'lit04', topicId: 'por_lit_classica_barroca', topic: 'Temas barrocos em Waly Salomão',
    prompt: 'Texto IV: versos de “Barroco”, de Waly Salomão (Pescados vivos).\n\n“Mundo e ego: palcos geminados.\nQuero crer que creio\nE finjo e creio\nQue mundo e ego\nAmbos\nSão teatros\nDíspares\nE antípodas.”\n[...]\n“Aí cosmos são cagados, cuspidos e escarrados pelo opíparo caos”\n[...]\n“Há uma lasca de palco\nem cada gota de sangue”',
    items: [[
      'Quais temáticas barrocas podem ser observadas no poema (Texto IV) de Waly Salomão? Cite ao menos duas.',
      'O mundo como teatro e ilusão, em “são teatros” e “há uma lasca de palco / em cada gota de sangue”; e o conflito entre opostos, em “mundo e ego [...] díspares e antípodas”, cosmos e caos. Também se veem a crise de fé (“quero crer que creio / e finjo e creio”), a angústia existencial e a mistura do sublime com o grotesco, já que o cosmos nasce “cuspido” do caos.',
      ['Primeira temática barroca presente no poema, como dualismo, mundo como teatro, crise de fé, angústia existencial ou união de sublime e grotesco.', 'Segunda temática barroca presente no poema, diferente da primeira.'],
    ]],
    note: TRECHO,
  },
  {
    code: 'soc01', topicId: 'soc_cultura_identidade', topic: 'Teorias raciais, raça e etnia',
    prompt: '“A Raça Negra no Brasil, por maiores que tenham sido os seus incontestáveis serviços à nossa civilização, [...] há de constituir sempre um dos fatores da nossa inferioridade como povo. [...] as vastas proporções do mestiçamento que, entregando o país aos Mestiços, acabará privando-o, por largo prazo pelo menos, da direção suprema da Raça Branca. E esta foi a garantia da civilização nos Estados Unidos.” (Raymundo Nina Rodrigues, Os africanos no Brasil, 1932.)\n\nRepresentante de uma geração de intelectuais atuantes no Brasil entre o final do século XIX e princípio do século XX, dedicados à observação e reflexão sobre os índios, negros e sertanejos, dentre outros participantes da população brasileira, Nina Rodrigues, médico-legista da Escola de Medicina de Salvador, expressa em seu texto uma preocupação em relação à formação do povo brasileiro, e ao futuro do país. Baseando-se neste contexto, responda às seguintes questões:',
    items: [[
      'Identifique e explique a(s) teoria(s) sobre classificação dos grupos humanos e desenvolvimento das sociedades, predominantes no século XIX, que deram legitimidade aos argumentos utilizados pelo autor.',
      'São as teorias raciais do século XIX, ligadas ao evolucionismo social, ao darwinismo social e à eugenia. Elas classificavam os seres humanos em raças biológicas superiores e inferiores e punham as sociedades em uma escala única, da “selvageria” à “civilização”, com a Europa branca no topo. Aplicada ao Brasil, a ideia levava a ver negros, indígenas e mestiços como causa do atraso e a mestiçagem como degeneração. Serviu para justificar o colonialismo, a exclusão dos ex-escravizados e a política de branqueamento. Hoje se sabe que não tem base científica.',
      ['Identifica teorias raciais, racismo científico, darwinismo social, evolucionismo social ou eugenia.', 'Explica a hierarquia entre raças ou sociedades superiores e inferiores.', 'Relaciona ao argumento do autor: negros ou mestiçagem vistos como fator de inferioridade ou degeneração.'],
    ], [
      'O autor inicia o trecho acima se referindo à “raça negra”. Apesar de “raça” ter sido um termo largamente utilizado pelo senso comum, observa-se que o termo “etnia” vem ganhando visibilidade desde o final da II Guerra Mundial. Explique os conceitos de “raça”, conforme utilizado no século XIX, e de “etnia”.',
      'Raça, no século XIX, era uma categoria tida como biológica: dividia as pessoas pela aparência física, como a cor da pele, e supunha que dela decorriam, por herança, inteligência e moral. Etnia é um conceito cultural: designa um grupo que compartilha língua, religião, costumes, história e sentimento de pertencimento, transmitidos pela convivência. Depois do Holocausto e com os avanços da genética, a noção biológica de raça perdeu crédito, e etnia passou a ser preferida. A palavra raça continua em uso nas ciências sociais, mas como construção social que ajuda a entender o racismo.',
      ['Raça no século XIX: classificação biológica, por traços físicos hereditários.', 'Etnia: grupo definido por características culturais compartilhadas, como língua, religião, costumes ou origem comum.'],
    ]],
    note: 'O texto de Nina Rodrigues é racista e está aqui como documento histórico. A banca pede que ele seja explicado criticamente.',
  },
  {
    code: 'soc02', topicId: 'soc_marx_sociologia', topic: 'Marx, capitalismo e natureza',
    prompt: '“As fortes chuvas impactaram mais de 2,3 milhões de pessoas em 478 dos 497 municípios do Rio Grande do Sul. Dados oficiais estimam que mais de 420 mil pessoas foram forçadas a abandonar as suas casas. Além disso, 176 mortes foram confirmadas e mais de 30 pessoas ainda estão desaparecidas.” (ONU News, 2024.)',
    items: [[
      'De acordo com Karl Marx, de que forma o modo de produção capitalista transformou a relação do homem com a natureza? Considere em sua resposta, o desenvolvimento dos conceitos de classes sociais e produção de mercadorias desenvolvidas pelo autor.',
      'Para Marx, o ser humano se relaciona com a natureza pelo trabalho, em uma troca que ele chama de metabolismo. No capitalismo, essa troca muda de finalidade: produz-se mercadoria, para vender e obter lucro, e não para atender à necessidade. A natureza vira matéria-prima barata. A sociedade se divide em duas classes: a burguesia, dona dos meios de produção, inclusive da terra, e o proletariado, que só tem a força de trabalho. A mesma lógica explora o trabalhador e esgota o ambiente, porque a acumulação exige produzir sempre mais. O resultado é desmatamento, emissões e mudança do clima, que tornam mais graves eventos como as enchentes no Rio Grande do Sul, cujo peso é maior sobre os mais pobres, que moram em áreas de risco.',
      ['Produção de mercadorias: o lucro passa a orientar a produção, e a natureza vira recurso ou matéria-prima.', 'Classes sociais: burguesia, dona dos meios de produção, e proletariado, que vende a força de trabalho.', 'Relaciona a exploração capitalista à degradação ambiental ou ao desastre citado.'],
    ]],
  },
  {
    code: 'geo01', topicId: 'geo_geopolitica_regional', topic: 'Avanço da extrema direita',
    prompt: '[Charge: três governantes, com bandeiras do Brasil, dos Estados Unidos e da França, estão pendurados no mesmo galho de árvore, que começa a quebrar (“Créc!”). O presidente francês diz: “Égalité, fraternité e dificultê!”.]\n\n“As eleições para o Parlamento da União Europeia causaram tremores políticos e ganharam as manchetes dos jornais de todo o mundo, muitas delas surpresas com o avanço da extrema direita. Mas para analistas ouvidos pelo Brasil de Fato, mais do que ganhos práticos, a grande vitória da ultradireita europeia é ter aumentado sua visibilidade e movido o eixo de gravidade político, ao atrair o centro para sua direção.” (Brasil de Fato, 2024.)',
    items: [[
      'Considerando o cenário político recente da Europa, Estados Unidos e Brasil, o que a charge acima representa?',
      'Representa a fragilidade de governos de centro e de esquerda diante do avanço da extrema direita em 2024. O galho que quebra é a sustentação política de Lula, Joe Biden e Emmanuel Macron. O francês parece em pior situação porque a extrema direita venceu na França a eleição para o Parlamento Europeu e o primeiro turno das legislativas que ele convocou em seguida. Biden enfrentava a força de Donald Trump na disputa daquele ano, e Lula governava com um Congresso em que a oposição de direita é numerosa.',
      ['Avanço ou ascensão da extrema direita.', 'Dificuldade ou enfraquecimento dos governos de Brasil, Estados Unidos e França.'],
    ], [
      'Cite duas consequências da ascensão da extrema-direita pelo mundo.',
      'Aumento da xenofobia, com políticas mais duras contra imigrantes, e enfraquecimento da democracia, com ataques à imprensa, à Justiça e ao sistema eleitoral. Também servem o recuo em direitos de minorias e em políticas ambientais e a escalada da violência política.',
      ['Primeira consequência válida, como xenofobia, racismo, ataque às instituições, retrocesso de direitos ou violência política.', 'Segunda consequência válida, diferente da primeira.'],
    ]],
    note: `${SEM_IMAGEM} A resposta da banca fala em eleição presidencial na França em 2024, mas a daquele ano foi legislativa; a extrema direita liderou o primeiro turno e terminou em terceiro lugar no segundo.`,
  },
  {
    code: 'geo02', topicId: 'geo_geopolitica_regional', topic: 'Soft power e k-pop',
    prompt: 'Por que a Coreia do Sul poupa seus ídolos do k-pop do serviço militar\n\n“Na Coreia do Sul, todo homem saudável entre 18 e 28 anos deve passar por cerca de 20 meses pelo serviço militar do país. [...] No entanto, nesta terça-feira (1º), a Assembleia Nacional editou o Ato de Serviço Militar permitindo que o artista possa cumprir a obrigação até os 30 anos de idade. [...] Esse aditamento abraça apenas artistas de k-pop que receberam medalhas do governo por ajudar a divulgar a influência cultural e linguística do país para o resto do mundo. Os sete membros do grupo BTS ganharam a Ordem do Mérito Cultural em 2018.”',
    items: [[
      'Identifique e explique, com base no texto acima, qual a estratégia geopolítica adotada pela Coreia do Sul para influenciar outros países.',
      'É o soft power, ou poder brando: influenciar outros países pela atração, com cultura, valores e estilo de vida, em vez de usar força militar ou pressão econômica. O texto mostra isso quando o governo condecora artistas por divulgarem a cultura e a língua coreanas e adia o serviço militar deles. Ou seja, trata o k-pop como interesse de Estado, porque ele melhora a imagem do país, atrai turistas e abre mercado para seus produtos.',
      ['Soft power ou poder brando.', 'Explica: influência pela cultura, valores ou estilo de vida, e não pela força.', 'Usa o texto: apoio do governo aos artistas de k-pop que divulgam a cultura do país.'],
    ], [
      'Cite dois exemplos do uso dessa estratégia por diferentes países.',
      'O Japão, com mangás e animes, e os Estados Unidos, com o cinema de Hollywood. Também servem a Índia, com Bollywood; o Brasil, com o samba e o futebol; e a Arábia Saudita, com o investimento em esportes.',
      ['Primeiro exemplo válido, com país e meio de influência cultural.', 'Segundo exemplo válido, de outro país.'],
    ]],
  },
  {
    code: 'geo03', topicId: 'geo_geopolitica_regional', topic: 'Tentativas de golpe no Brasil e na Bolívia',
    prompt: '[Charge intitulada “Golpismo”: dois tanques de guerra lado a lado, um com a bandeira do Brasil e outro com a da Bolívia. Os canhões dos dois estão murchos, caídos até o chão. O homem no tanque brasileiro pergunta ao militar do tanque boliviano: “Brochou aí também, general?”.]\n\nConsiderando a charge acima, responda:',
    items: [[
      'Quais acontecimentos a charge satiriza? Por que um dos personagens retratados utiliza o termo “brochou”?',
      'Satiriza duas tentativas de golpe de Estado: a do Brasil, com a invasão das sedes dos três poderes em Brasília, em 8 de janeiro de 2023, e a da Bolívia, em 26 de junho de 2024, quando tropas comandadas pelo general Juan José Zúñiga cercaram a sede do governo em La Paz. “Brochou” quer dizer que falhou: nenhuma das duas derrubou o governo. O “também” aproxima os dois fracassos.',
      ['Tentativa de golpe no Brasil, em janeiro de 2023.', 'Tentativa de golpe na Bolívia, em junho de 2024.', '“Brochou” indica que as tentativas fracassaram.'],
    ], [
      'Por que a sátira se dá sobre tanques de guerra?',
      'Porque o tanque simboliza a força militar, e as duas tentativas envolveram militares: na Bolívia, soldados e blindados foram à praça; no Brasil, militares participaram ou deram apoio à trama golpista. A imagem lembra ainda os golpes do século XX na América Latina, feitos com tanques nas ruas. O canhão murcho ridiculariza essa pretensão de força.',
      ['Os tanques representam a participação ou o apoio de militares às tentativas de golpe.'],
    ]],
    note: SEM_IMAGEM,
  },
  {
    code: 'geo04', topicId: 'geo_climatologia_socioambiental', topic: 'Desfossilização e zonas de sacrifício',
    prompt: '“. . . a transição socioecológica deixou de ser uma questão restrita a grupos de ativistas e cientistas para se tornar o eixo central das agendas políticas e econômicas contemporâneas. [...] A transição energética, impulsionada principalmente por grandes corporações, fundações e governos do Norte Global e dos países emergentes em direção à energia supostamente ‘limpa’, está exercendo uma pressão cada vez maior sobre o Sul Global. Para que a China, os Estados Unidos e a Europa avancem em direção à desfossilização, novas zonas de sacrifício estão sendo criadas nas periferias globais.” (Adaptado.)\n\nO excerto acima trata do processo e das contradições da transição energética em curso atualmente no mundo. A respeito desse processo, responda:',
    items: [[
      'O que é desfossilização?',
      'É a redução do uso de combustíveis fósseis (petróleo, carvão mineral e gás natural) na matriz energética, com a substituição por outras fontes, como a solar e a eólica, para diminuir a emissão de gases de efeito estufa.',
      ['Reduzir ou substituir os combustíveis fósseis na matriz energética.'],
    ], [
      'Dê um exemplo de processos associados à desfossilização em países do Sul Global com impactos socioambientais negativos. Explique o exemplo dado.',
      'A extração de lítio nos salares da Argentina, da Bolívia e do Chile. O lítio é usado nas baterias de carros elétricos, vendidos sobretudo na China, na Europa e nos Estados Unidos. Para obtê-lo, bombeia-se a salmoura do subsolo e deixa-se a água evaporar, em uma das regiões mais secas do mundo. Isso ameaça a água de que dependem comunidades indígenas, criadores de animais e a fauna local. O ganho ambiental fica em um lugar e o dano em outro, a chamada zona de sacrifício. Outro exemplo são parques eólicos no Nordeste brasileiro, instalados em terras de comunidades tradicionais.',
      ['Exemplo válido no Sul Global, como extração de lítio na América do Sul ou parques eólicos no Nordeste.', 'Explica a ligação com a transição energética (baterias, energia renovável).', 'Aponta o impacto negativo, como escassez de água, degradação ambiental ou dano a comunidades tradicionais.'],
    ]],
  },
  {
    code: 'his01', topicId: 'his_primeira_republica_vargas', topic: 'Canudos e a cultura sertaneja',
    prompt: 'Versos do samba “Os Sertões”, de Edeor de Paula (1976).\n\n“Marcado pela própria natureza / O Nordeste do meu Brasil”\n[O samba fala de um sertão solitário, de terra seca e sofrimento.]\n“O Homem revoltado com a sorte / do mundo em que vivia / Ocultou-se no sertão / espalhando a rebeldia”\n“Os Jagunços lutaram / Até o final / Defendendo Canudos”\n\nResponda ao que se pede:',
    items: [[
      'Identifique a qual movimento social a música se refere e apresente uma característica do contexto histórico do período.',
      'À Guerra de Canudos (1896-1897), no sertão da Bahia, onde a comunidade de Belo Monte, liderada por Antônio Conselheiro, foi destruída pelo Exército. O contexto é o do início da República, com o poder local nas mãos de grandes proprietários, o coronelismo, em um sertão de seca, pobreza e pouca presença do Estado. A abolição, em 1888, sem terra nem trabalho para os libertos, ampliou essa população sem direitos, que viu em Canudos uma alternativa.',
      ['Movimento ou Guerra de Canudos.', 'Característica do contexto, como início da República, coronelismo, concentração de terras, seca, desigualdade ou pós-abolição.'],
    ], [
      'Cite e analise dois traços da cultura sertaneja do movimento.',
      'O primeiro é a religiosidade popular: o catolicismo do sertão, com beatos, rezas e a espera da salvação, fazia de Antônio Conselheiro um guia, e a fé organizava a vida de Belo Monte, onde a terra era de uso comum. O segundo é o costume de resolver conflitos pelas armas: em uma sociedade dominada por coronéis e com um Estado distante, a violência era tida como natural nas disputas de terra e de honra. Daí a figura do jagunço, que em Canudos passou a defender a comunidade, com grande conhecimento da caatinga.',
      ['Primeiro traço com análise, como religiosidade popular, vida agrária e isolada, solidariedade comunitária ou naturalização da violência.', 'Segundo traço com análise, diferente do primeiro.'],
    ]],
    note: 'A letra do samba aparece só em versos curtos. O título é o mesmo do livro de Euclides da Cunha sobre a guerra, publicado em 1902.',
  },
  {
    code: 'his02', topicId: 'his_imperialismo_guerras', topic: 'Imperialismo, descolonização e migração',
    prompt: 'Chamada de jornal de 29/09/2023: “Migração Europa. Mais de 2.500 migrantes morreram no Mediterrâneo em 2023. Número de mortos na travessia já é 48% maior que no mesmo período de 2022. Cerca de 186 mil migrantes chegaram à Europa partindo da costa do Norte da África, maioria desembarcou na Itália.” (Deutsche Welle.)',
    items: [[
      'Analise como o processo caracterizado pelos interesses imperialistas do final do século XIX e a posterior política de descolonização se relacionam com o atual continente africano',
      'No fim do século XIX, as potências europeias repartiram a África, com regras acertadas na Conferência de Berlim (1884-1885), para obter matérias-primas e mercados. Traçaram fronteiras que juntavam povos rivais e dividiam outros, e montaram economias voltadas à exportação. A descolonização, acelerada depois da Segunda Guerra, ocorreu em plena Guerra Fria: os novos países herdaram as fronteiras, a pobreza e a dependência, e muitas disputas internas foram alimentadas pelas superpotências e pelas ex-metrópoles. Por isso boa parte do continente ainda convive com guerras civis, golpes e economia baseada em produtos primários.',
      ['Imperialismo: partilha, exploração econômica ou fronteiras artificiais.', 'Descolonização: ocorreu sob influência da Guerra Fria ou das ex-metrópoles, com conflitos internos ou dependência.', 'Relaciona isso aos problemas atuais da África, como conflitos, pobreza ou instabilidade.'],
    ], [
      'Analise como esse processo ajuda a explicar o quadro atual demonstrado pela reportagem acima.',
      'Os migrantes que cruzam o Mediterrâneo fogem de problemas com raiz nesse processo: guerras, governos autoritários ou corruptos apoiados por interesses externos, pobreza e falta de emprego. Eles procuram a Europa, que enriqueceu também com a exploração colonial e com a qual muitos têm laços de língua e de comunidades já instaladas. Como os países europeus restringem a entrada legal, sobra a travessia em barcos precários, o que explica o número de mortes.',
      ['Guerras, pobreza ou governos instáveis, heranças do processo, levam as pessoas a migrar.', 'Relaciona esse quadro à busca pela Europa ou aos riscos da travessia do Mediterrâneo.'],
    ]],
  },
  {
    code: 'his03', topicId: 'his_republica_liberal_atual', topic: 'Povos indígenas e a Constituição de 1988',
    prompt: 'Texto I: “Os Povos Indígenas existentes no Brasil, representados na UNIÃO DAS NAÇÕES INDÍGENAS UNI, [se posicionam] perante as autoridades constituídas, à opinião pública e em especial perante os Membros do Congresso Nacional para informar e exigir o seguinte: (...) Nesta reunião decidimos PARTICIPAR DA ELABORAÇÃO DA NOVA CONSTITUIÇÃO, POIS ESTA LEI TRATA DE QUESTÕES DE INTERESSE IMEDIATO DOS POVOS INDÍGENAS, tais como: o direito a terra e a incorporação dos índios à sociedade nacional [...].” (Goiânia, 11 de outubro de 1986.)\n\nTexto II: “Apesar do aumento das candidaturas indígenas de 2016 para 2020, ainda há uma sub-representação nas câmaras municipais. Pré-candidatas indígenas, no Paraná, (...) apontam os desafios para se manterem na política como mulheres indígenas. [...] ‘Acho que o primeiro desafio é ter coragem para estar e se manter sempre na luta em defesa de espaço para as mulheres indígenas e contra o racismo’, diz Jovina Renhga.” (Brasil de Fato Paraná, 2024.)',
    items: [[
      'A partir do texto I, explique como se deu a participação dos povos indígenas na elaboração da Constituição de 1988.',
      'Foi uma participação organizada por eles próprios. Reunidos na União das Nações Indígenas (UNI), os povos decidiram intervir na Constituinte, apresentaram documentos e exigiram do Congresso o direito à terra e o reconhecimento como parte da sociedade nacional. Não elegeram representante próprio, mas acompanharam os trabalhos em Brasília, fizeram alianças e discursaram, como Ailton Krenak, que em 1987 pintou o rosto de preto na tribuna. O resultado está nos artigos 231 e 232, que reconhecem suas organizações, costumes, línguas e o direito às terras que tradicionalmente ocupam.',
      ['Organizaram-se politicamente, por meio da União das Nações Indígenas (UNI).', 'Pressionaram os constituintes ou exigiram participar da elaboração.', 'Apresentaram demandas próprias, como o direito à terra.'],
    ], [
      'A partir do Texto II, identifique UMA mudança e UMA continuidade em relação à participação política dos povos indígenas no Brasil desde a redemocratização até os dias atuais.',
      'Mudança: cresceu o número de candidaturas indígenas, inclusive de mulheres, que passaram a disputar e ocupar cargos. Continuidade: seguem sub-representados e enfrentam racismo e falta de apoio; a defesa da terra também continua no centro da pauta, como em 1986.',
      ['Mudança: aumento das candidaturas ou da participação indígena, incluindo mulheres.', 'Continuidade: preconceito, falta de apoio, sub-representação ou luta pela terra.'],
    ]],
  },
  {
    code: 'his04', topicId: 'his_guerra_fria_contemporaneo', topic: 'O novo proletariado de serviços',
    prompt: 'Texto I: versos de “Rap do motoboy”, de Emicida e Fióti. [A letra acompanha a rotina de quem passa o dia sobre duas rodas, da saída com o sol nascendo às manobras entre as faixas.] “O tempo que passa é sempre pouco (...) / Irmão, motoboy é verbo de ligação.”\n\nTexto II: “Estamos presenciando o advento e a expansão monumental do novo proletariado da era digital, cujos trabalhos, mais ou menos intermitentes [não contínuos], mais ou menos constantes, ganharam novo impulso. [...] A terceirização, a informalidade e a flexibilidade se tornaram partes inseparáveis do léxico da empresa corporativa. Assim, movida por essa lógica que se expande em escala global, estamos presenciando a expansão do que podemos denominar uberização do trabalho.” (Ricardo Antunes, O privilégio da servidão, 2018, com adaptações.)\n\nA partir da leitura do Texto I e do Texto II, responda ao que se pede:',
    items: [[
      'Identifique e explique UMA característica do “novo proletariado de serviços”.',
      'A informalidade: esse trabalhador presta serviço por tarefa ou por chamado, sem contrato de emprego. Na prática, fica sem salário fixo, férias, descanso pago ou proteção em caso de acidente e só ganha enquanto está rodando, o que explica a pressa do motoboy no rap.',
      ['Identifica uma característica, como informalidade, flexibilidade, terceirização, intermitência ou precarização.', 'Explica o efeito dela para o trabalhador, como instabilidade, perda de direitos ou jornadas longas.'],
    ], [
      'Relacione a economia capitalista globalizada ao processo de “uberização do trabalho”.',
      'Na economia globalizada, comandada pelo capital financeiro, as empresas competem em escala mundial e buscam cortar custos o tempo todo. A tecnologia digital permite fazer isso sem contratar: uma plataforma opera em dezenas de países, conecta cliente e trabalhador e transfere a este os custos e os riscos. O desemprego estrutural, ampliado pela automação e pela mudança de fábricas para outros países, garante gente disposta a aceitar essas condições. A uberização é, portanto, resultado dessa lógica, e não um acidente.',
      ['A competição global leva as empresas a reduzir custos, com informalidade ou terceirização.', 'Consequência para o trabalho: desemprego, precarização ou riscos e metas transferidos ao trabalhador.'],
    ]],
    note: 'A letra do rap aparece só em versos curtos, com a descrição entre colchetes.',
  },
  {
    code: 'fil01', topicId: 'fil_aristoteles', topic: 'Realidade, verdade e conhecimento',
    prompt: '“Negar aquilo que é, ou afirmar aquilo que não é, é falso, ao passo que o verdadeiro é afirmar aquilo que é ou negar aquilo que não é”. (Aristóteles, Metafísica, 1011b25)',
    items: [[
      'Defina Realidade, Verdade e Conhecimento. Se desejar, você pode fazer referência direta a um filósofo que tenha estudado.',
      'Realidade é o que existe independentemente de alguém pensar ou falar sobre isso. Verdade é a correspondência entre o que se afirma e a realidade: como diz Aristóteles, é dizer do que é que é, e do que não é que não é. Conhecimento é a crença verdadeira e justificada, definição que vem de Platão: não basta acertar, é preciso ter razões.',
      ['Realidade: o que existe independentemente da mente.', 'Verdade: correspondência entre a afirmação ou o pensamento e a realidade.', 'Conhecimento: crença verdadeira justificada.'],
    ], [
      'Mostre a diferença entre esses conceitos com um exemplo.',
      'Está chovendo lá fora: isso é realidade, mesmo que ninguém perceba. Se alguém em uma sala fechada diz, por palpite, “está chovendo”, a frase é verdadeira, porque corresponde ao fato, mas a pessoa ainda não sabe. Se ela abre a janela e vê a chuva, passa a ter conhecimento, pois sua crença é verdadeira e tem justificativa.',
      ['O exemplo mostra um fato que existe por si (realidade).', 'O exemplo mostra uma afirmação que corresponde a esse fato (verdade).', 'O exemplo mostra a justificação que transforma a afirmação em conhecimento.'],
    ]],
  },
  {
    code: 'fil02', topicId: 'fil_etica_politica_contemporanea', topic: 'Relativismo ético-moral',
    prompt: 'Considere as seguintes premissas:\n\nA – Liberdade pressupõe responsabilidade. Ser livre é responder plenamente pelo que se faz, e pelos resultados positivos ou negativos de suas ações.\n\nB – Ética é a ciência que investiga a adequação das ações, se boas ou más, morais ou imorais, justas ou injustas.',
    items: [[
      'Considerando essas premissas, disserte brevemente sobre a validade e as consequências do relativismo ético-moral, isto é, a crença de que não existe certo ou errado, bem ou mal.',
      'Aceitas as duas premissas, o relativismo definido no enunciado não se sustenta. Se não existe certo ou errado, a ética, que investiga se as ações são boas ou más, perde o objeto. E a responsabilidade também: ninguém pode responder pelo valor do que fez se nada tem valor, de modo que a liberdade vira mero fazer o que se quer. As consequências são graves. Na vida pessoal, não haveria razão para rever uma atitude. Na vida social, não se poderia condenar a escravidão ou a tortura, nem sustentar leis e direitos, e prevaleceria o mais forte. Isso não obriga a pensar que toda regra é eterna: reconhecer que os costumes variam entre as culturas é diferente de negar que haja critérios para avaliá-los.',
      ['O relativismo contradiz a premissa B: sem certo e errado, a ética fica sem objeto.', 'O relativismo contradiz a premissa A: sem critério de valor, não há responsabilidade.', 'Aponta consequência negativa para a vida individual ou social.'],
    ]],
    note: 'O comando já define o relativismo como negação de qualquer certo ou errado. Existem versões mais moderadas, mas a banca avalia a definição dada.',
  },
];

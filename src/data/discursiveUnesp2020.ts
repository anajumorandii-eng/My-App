// Unesp 2020, 2ª fase (VNSP1901): as 36 discursivas dos dois dias, com
// respostas-modelo escritas e calculadas do zero. A edição anterior a esta no
// app é a de 2024 porque, de 2021 a 2023, a 2ª fase da Unesp foi um caderno de
// 60 testes, sem discursivas. Poema, ensaio, cartuns e tiras protegidos entram
// só com os trechos de que a pergunta depende; o resto é descrito, e o link
// leva ao caderno.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unesp/2020/2fase/UNESP2020_2fase_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unesp-2020/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unesp / Vunesp', year: 2020, sourceUrl: SRC } as const;

const sobrevivente = 'Considere o poema “O sobrevivente”, do livro Alguma poesia, de Carlos Drummond de Andrade, publicado em 1930. O texto integral está no caderno oficial, no link da fonte; aqui vão a descrição e os versos de que a questão depende.\n\n1ª estrofe: o eu lírico abre com “Impossível compor um poema a essa altura da evolução da humanidade.”, reforça que é impossível escrever uma linha sequer “de verdadeira poesia” e afirma: “O último trovador morreu em 1914.”, com um nome que ninguém mais lembra.\n\n2ª estrofe: “Há máquinas terrivelmente complicadas para as necessidades mais simples.” Seguem exemplos: charuto aceso por botão, paletó abotoado por eletricidade, amor pelo sem-fio, digestão sem estômago.\n\n3ª estrofe: um sábio declara a um jornal que falta muito para um nível razoável de cultura, e o eu lírico comenta que até lá, felizmente, estará morto.\n\n4ª estrofe: “Os homens não melhoraram / e matam-se como percevejos.” O mundo, inabitável, é cada vez mais habitado. “E se os olhos reaprendessem a chorar seria um segundo dilúvio.”\n\nÚltimo verso, isolado e entre parênteses: “(Desconfio que escrevi um poema.)”';

const maca = 'Considere o ensaio “A maçã da consciência de si”, de Eduardo Giannetti (Trópicos utópicos, 2016). O texto integral está no caderno oficial, no link da fonte; aqui vão a descrição e os trechos de que a questão depende.\n\nO autor parte de cenas de animais (o labrador que salta na grama, o sagui, a arara-azul) e pergunta: “quem nunca sentiu inveja dos animais que não sabem para que vivem nem sabem que não [o] sabem? Inveja dos seres que não sentem continuamente a falta do que não existe; que não [se] exaurem e gemem sobre a sua condição”. Lista então o que esses seres não sofrem: insônia, culpa, castigo do corpo, matança por miragens, mania de possuir.\n\n“O ônus da vida consciente de si desperta no animal humano a nostalgia do simples existir: o desejo intermitente de retornar a uma condição anterior à conquista da consciência.” Mas há uma contradição: “A intenção de se livrar da autoconsciência visando a completa imersão no fluxo espontâneo e irrefletido da vida pressupõe uma aguda consciência de si por parte de quem [a] alimenta.” O autor compara essa intenção ao fruto que sonha em voltar à semente e conclui que a consciência é irreparável: “Desmorder a maçã não existe como opção.”\n\n(Os pronomes entre colchetes aparecem sublinhados no caderno.)';

const cassi = 'Leia o excerto do romance Clara dos Anjos, de Lima Barreto.\n\n[1º parágrafo] “Cassi Jones, sem mais percalços, se viu lançado em pleno Campo de Sant’Ana, no meio da multidão que jorrava das portas da Central, cheia da honesta pressa de quem vai trabalhar. A sua sensação era que estava numa cidade estranha. No subúrbio tinha os seus ódios e os seus amores; no subúrbio, tinha os seus companheiros, e a sua fama de violeiro percorria todo ele, e, em qualquer parte, era apontado; no subúrbio, enfim, ele tinha personalidade, era bem Cassi Jones de Azevedo; mas, ali, sobretudo do Campo de Sant’Ana para baixo, o que era ele? Não era nada. Onde acabavam os trilhos da Central, acabava a sua fama e o seu valimento; a sua fanfarronice evaporava-se, e representava-se a si mesmo como esmagado por aqueles “caras” todos, que nem o olhavam. [...]\n\n[2º parágrafo] Na “cidade”, como se diz, ele percebia toda a sua inferioridade de inteligência, de educação; a sua rusticidade, diante daqueles rapazes a conversar sobre coisas de que ele não entendia e a trocar pilhérias; em face da sofreguidão com que liam os placards dos jornais, tratando de assuntos cuja importância ele não avaliava, Cassi vexava-se de não suportar a leitura; comparando o desembaraço com que os fregueses pediam bebidas variadas e esquisitas, lembrava-se que nem mesmo o nome delas sabia pronunciar; olhando aquelas senhoras e moças que lhe pareciam rainhas e princesas, tal e qual o bárbaro que viu, no Senado de Roma, só reis, sentia-se humilde; enfim, todo aquele conjunto de coisas finas, de atitudes apuradas, de hábitos de polidez e urbanidade, de franqueza no gastar, reduziam-lhe a personalidade de medíocre suburbano, de vagabundo doméstico, a quase coisa alguma.” (Clara dos Anjos, 2012.)\n\nPlacards: tabuletas com resultados de competições esportivas publicados nos jornais.';

const gentri = 'Leia o texto “What is Gentrification?” para responder em português.\n\n[1º parágrafo] “Gentrification is a general term for the arrival of higher-income people in an existing working-class urban district, causing a related increase in rents and property values, and changes in the district’s character and culture. The term is often used negatively, suggesting the displacement of low-income communities by affluent outsiders. But the effects of gentrification are complex and contradictory, and its real impact varies.\n\n[2º parágrafo] Many aspects of the gentrification process are desirable. Who wouldn’t want to see reduced crime, new investment in buildings and infrastructure, and increased economic activity in their neighborhoods? Unfortunately, the benefits of these changes are often enjoyed disproportionately by the new arrivals, while the established residents find themselves economically and socially marginalized.\n\n[3º parágrafo] Although there is not a clear-cut technical definition of gentrification, it is characterized by several changes:\n• Demographics: An increase in median income, a decline in the proportion of ethnic minorities, and a reduction in household size [...].\n• Real estate markets: Large increases in rents and home prices, increases in the number of evictions, conversion of rental units to ownership (condos) and new development of luxury housing.\n• Land use: A decline in industrial uses, an increase in office or multimedia uses, the development of live-work “lofts” and high-end housing, retail, and restaurants.\n• Culture and character: New ideas about what is desirable and attractive, including standards (either informal or legal) for architecture, landscaping, public behavior, noise, and nuisance.” (http://archive.pov.org. Adaptado.)';

export const unesp2020Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unesp_2020_q01', topicId: 'his_idade_antiga', subject: 'História',
    topic: 'Luzia: fóssil, cultura material e reconstituição facial',
    prompt: 'Luzia, com cerca de 12 500 anos, é o fóssil humano mais antigo encontrado no território do atual Brasil. A imagem 1 mostra a reconstituição virtual de sua cabeça, realizada em 1999. A imagem 2 mostra a reconstituição virtual de sua cabeça, realizada em 2018, após estudos mais recentes. (https://oglobo.globo.com)',
    figures: fig(1, 'Duas reconstituições da cabeça de Luzia: a de 1999, com nariz largo e lábios grossos, e a de 2018, com rosto mais alongado e traços diferentes'),
    subItems: [
      { letter: 'a', prompt: 'Defina o que é um fóssil. O que significa “cultura material”?' },
      { letter: 'b', prompt: 'Considerando as imagens, cite uma informação que foi obtida pelos pesquisadores a partir do estudo do fóssil de Luzia. Mencione uma limitação desse tipo de estudo.' },
    ],
    modelAnswer: [
      'Item a: fóssil é o resto ou o vestígio de um ser vivo do passado (ossos, dentes, pegadas, impressões) preservado naturalmente, em geral em rochas ou sedimentos. Cultura material é o conjunto de objetos e marcas concretas produzidos ou transformados por um grupo humano, como ferramentas, cerâmicas, adornos, construções e pinturas, que permite estudar seu modo de vida.',
      'Item b: informação (basta uma): os traços físicos prováveis de Luzia, calculados a partir do crânio; o sexo e a idade aproximada; a antiguidade do povoamento da América; a origem do grupo. Limitação: o estudo trabalha com restos incompletos e depende de interpretação e da técnica disponível. O osso não registra cor da pele, cabelo, nariz ou lábios. Por isso as duas imagens diferem: a de 1999 destacou semelhanças com populações africanas e australianas, e a de 2018, apoiada em estudos genéticos, aproximou o grupo de Luzia dos ancestrais dos povos indígenas.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q02', topicId: 'his_moderna_iluminismo', subject: 'História',
    topic: 'Revolução Francesa: queda da Bastilha e violência popular',
    prompt: 'Leia os dois textos, escritos no final do século XVIII.\n\nTexto 1: “O grande dia, resultado da libertação, começava a me despertar; respirava livremente, quando vi diante de mim uma multidão em tumulto. Não fiquei surpreso... Aproximo-me e... oh! espetáculo de horror! Vejo duas cabeças na ponta de uma lança!... [...] Vejo uma nuvem de males pairar sobre a infeliz capital dos franceses... [...] No meio da Grève, encontro um corpo sem a cabeça estendido no meio do riacho, rodeado por cinco ou seis indiferentes. Faço perguntas... É o governador da Bastilha... Que pensamentos!... Esse homem, outrora impassível diante do desespero dos infelizes enterrados vivos sob sua guarda, por ordem de execráveis ministros, ei-lo!...” (Restif de la Bretonne. As noites revolucionárias, 1989.)\n\nTexto 2: “Oh! Aquela alegria me deu náuseas. Sentia-me ao mesmo tempo satisfeito e descontente. E eu disse, tanto melhor e tanto pior. Eu entendia que o povo comum estava tomando a justiça em suas mãos. Aprovo essa justiça [...] mas poderia não ser cruel? Castigos de todos os tipos, arrastamento e esquartejamento, tortura, a roda, o cavalete, a fogueira, verdugos proliferando por toda parte trouxeram tanto prejuízo aos nossos costumes! Nossos senhores [...] colherão o que semearam.” (Graco Babeuf apud Robert Darnton. O beijo de Lamourette: mídia, cultura e revolução, 1990.)',
    subItems: [
      { letter: 'a', prompt: 'Cite o evento histórico a que o texto 1 se refere e a situação sociopolítica e econômica a que esse evento se opôs.' },
      { letter: 'b', prompt: 'Identifique o elemento comum aos dois textos e explique a última frase do texto 2.' },
    ],
    modelAnswer: [
      'Item a: a tomada da Bastilha, em 14 de julho de 1789, marco inicial da Revolução Francesa. Ela se opôs ao Antigo Regime: monarquia absolutista, sociedade estamental em que clero e nobreza tinham privilégios e isenções, e economia em crise, com dívida do Estado, impostos pesados sobre o Terceiro Estado, más colheitas e pão caro.',
      'Item b: o elemento comum é a violência popular do processo revolucionário, vista com ambiguidade: os dois autores se horrorizam com a crueldade e, ao mesmo tempo, lembram a opressão que a provocou. A frase “colherão o que semearam” diz que os poderosos ensinaram ao povo essa brutalidade: por séculos usaram tortura e execuções públicas, e agora a mesma violência se volta contra eles.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2020_q03', topicId: 'his_primeira_republica_vargas', subject: 'História',
    topic: 'Do Estado Novo à Constituição de 1946',
    prompt: '“A deposição de Getúlio é o fim do regime excepcional estabelecido em 10 de novembro de 1937. […] O governo passa ao Judiciário. O presidente José Linhares esclarece melhor o quadro, com a Lei constitucional nº 13, de 12.11.1945, estabelecendo que ‘os representantes eleitos a 2 de dezembro de 1945 para a Câmara dos Deputados e o Senado Federal reunir-se-ão no Distrito Federal, sessenta dias após as eleições, em Assembleia Constituinte...’” (Francisco Iglésias. Constituintes e constituições brasileiras, 1985.)',
    subItems: [
      { letter: 'a', prompt: 'Indique qual foi o “regime excepcional estabelecido em 10 de novembro de 1937” e cite uma característica da Constituição que esse regime gerou.' },
      { letter: 'b', prompt: 'Contextualize o cenário interno do país no período que se seguiu à “deposição de Getúlio” e cite uma característica da Constituição produzida por essa Assembleia Constituinte.' },
    ],
    modelAnswer: [
      'Item a: o Estado Novo, ditadura de Getúlio Vargas (1937-1945). A Constituição de 1937, a “Polaca”, foi outorgada. Outras características (basta uma): forte concentração de poder no Executivo; interventores nos estados; fechamento do Congresso, com governo por decretos-leis; possibilidade de censura; pena de morte; restrição à greve.',
      'Item b: foi um período de redemocratização. Os partidos se organizaram em nível nacional (PSD, UDN, PTB, e o PCB legalizado até 1947), houve eleições livres e Eurico Gaspar Dutra, apoiado por Vargas, venceu para presidente. O alinhamento aos Estados Unidos no início da Guerra Fria marcou o novo governo. A Constituição de 1946 (basta uma característica) foi promulgada, restabeleceu o equilíbrio entre os três poderes, a autonomia dos estados e as liberdades individuais, manteve direitos trabalhistas e garantiu eleições diretas, com voto secreto e obrigatório; os analfabetos continuaram sem voto.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2020_q04', topicId: 'his_guerra_fria_contemporaneo', subject: 'História',
    topic: 'Guerra da Coreia e as duas Coreias',
    prompt: '“Kim Jong-un atravessou o paralelo 38 que divide a Península Coreana às 9h28, hora local desta sexta-feira, e se tornou o primeiro governante do Norte a pisar no Sul desde o fim da Guerra da Coreia, em 1953. Do outro lado da fronteira, ele foi recebido por Moon Jae-in, o presidente eleito em 2017 com uma plataforma que defende a coexistência pacífica e a cooperação entre os dois lados separados em zonas de influência comunista e capitalista depois da Segunda Guerra.” (Claudia Trevisan. https://internacional.estadao.com.br, 26.04.2018. Adaptado.)\n\nNo caderno, uma foto mostra os dois governantes caminhando em um tapete vermelho diante de uma guarda de honra. Responda sobre a situação da época da prova (dezembro de 2019).',
    subItems: [
      { letter: 'a', prompt: 'Descreva o contexto histórico em que ocorreu a Guerra da Coreia.' },
      { letter: 'b', prompt: 'Caracterize a atual situação da Coreia do Norte e a da Coreia do Sul, indicando para cada uma delas: regime político, organização econômica e postura diplomática.' },
    ],
    modelAnswer: [
      'Item a: a guerra (1950-1953) ocorreu no início da Guerra Fria. Libertada do domínio japonês em 1945, a Coreia foi dividida no paralelo 38: o Norte ficou sob influência soviética e o Sul, sob influência dos Estados Unidos. Em 1950, logo após a Revolução Chinesa, o Norte invadiu o Sul. Tropas da ONU, lideradas pelos Estados Unidos, apoiaram o Sul; a China combateu ao lado do Norte, com apoio soviético. O armistício de 1953 manteve a divisão, sem tratado de paz.',
      'Item b: Coreia do Norte: ditadura de partido único, com poder concentrado na família Kim; economia estatizada e planificada; isolamento diplomático, com programa nuclear, sanções internacionais e proximidade com a China. Em 2018 e 2019 houve uma abertura ao diálogo. Coreia do Sul: república democrática presidencialista, com eleições e vários partidos; economia capitalista industrializada, exportadora e de alta tecnologia, um dos Tigres Asiáticos; diplomacia aberta e aliança militar com os Estados Unidos. Com Moon Jae-in, defendia a aproximação com o Norte.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...base, id: 'disc_unesp_2020_q05', topicId: 'geo_globalizacao_economica', subject: 'Geografia',
    topic: 'Divisão Internacional do Trabalho: Norte e Sul',
    prompt: 'Analise o mapa “Divisão Internacional do Trabalho, século XX”. Nele há dois planisférios: no primeiro, estão destacados em verde América do Norte (Estados Unidos e Canadá), Europa, Japão e Oceania desenvolvida; no segundo, em laranja, América Latina, África e grande parte da Ásia. Duas setas vermelhas ligam um grupo ao outro, nos dois sentidos. (James O. Tamdjian e Ivan L. Mendes. Geografia, 2013. Adaptado.)',
    figures: fig(5, 'Dois mapas-múndi, um com países destacados em verde e outro com países destacados em laranja, ligados por duas setas vermelhas em sentidos opostos'),
    subItems: [
      { letter: 'a', prompt: 'Identifique e caracterize a regionalização socioeconômica representada no mapa.' },
      { letter: 'b', prompt: 'Descreva, em linhas gerais, os fluxos produtivos entre os dois grupos indicados no mapa.' },
    ],
    modelAnswer: [
      'Item a: é a regionalização Norte-Sul, que separa países desenvolvidos (verde) de países subdesenvolvidos ou em desenvolvimento (laranja). O critério é socioeconômico, não a posição em relação ao equador. O Norte reúne industrialização antiga, domínio de tecnologia e capital, renda e indicadores sociais altos. O Sul reúne industrialização tardia ou fraca, dependência tecnológica e financeira e maior desigualdade.',
      'Item b: do Norte para o Sul seguem produtos industrializados de maior valor agregado, tecnologia, investimentos e empréstimos. Do Sul para o Norte seguem matérias-primas, produtos agrícolas e minerais e, desde a segunda metade do século XX, também industrializados de menor tecnologia feitos por filiais de multinacionais, além de lucros, juros e royalties. A troca é desigual: o Sul vende barato e compra caro.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q06', topicId: 'geo_geopolitica_regional', subject: 'Geografia',
    topic: 'Povos tradicionais e direito à terra na Amazônia',
    prompt: '“A partir da Constituição de 1988, diante da frustração com relação às perspectivas de realização de ampla reforma agrária, uma das mudanças verificáveis nos conflitos em torno do controle territorial tem sido a busca de acionamento, cada vez mais intensa, de dispositivos legais que correspondam à garantia de realização de interesses de grupos sociais atingidos por iniciativas governamentais ou privadas. Na busca da manutenção do acesso e controle sobre territórios e recursos naturais, vários grupos sociais têm procurado identificar, na legislação brasileira, instrumentos que lhes facultem a permanência na terra.” (Horácio A. Sant’ana Júnior. “Projetos de desenvolvimento e a criação de reservas extrativistas”. In: Neide Esterci et al (orgs.). Territórios socioambientais em construção na Amazônia brasileira, 2014. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Cite dois grupos sociais da Amazônia que lutam pelos seus direitos de permanência na terra.' },
      { letter: 'b', prompt: 'Apresente dois motivos que justificam a permanência desses grupos sociais na terra.' },
    ],
    modelAnswer: [
      'Item a: dois entre povos indígenas, comunidades quilombolas, seringueiros, castanheiros, ribeirinhos, pescadores artesanais, quebradeiras de coco babaçu e pequenos posseiros.',
      'Item b: dois motivos: a ocupação antiga, com direitos reconhecidos em lei (a Constituição garante as terras indígenas e a propriedade das terras quilombolas, e a legislação criou as reservas extrativistas); a dependência da terra, da floresta e dos rios para a sobrevivência; a preservação da identidade, da memória e dos saberes ligados ao território; o uso sustentável, que ajuda a conservar a floresta diante do avanço de madeireiros, garimpo, pecuária e grandes obras.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2020_q07', topicId: 'geo_climatologia_socioambiental', subject: 'Geografia',
    topic: 'Circulação geral da atmosfera e ZCIT',
    prompt: 'Analise o esquema “Circulação geral da atmosfera”. Ele mostra corrente ascendente, nuvens e chuva na latitude 0º, onde está a ZCIT (Zona de Convergência Intertropical), e correntes descendentes, sem nuvens, nas latitudes 30º S e 30º N. (Fillipe T. P. Torres e Pedro J. O. Machado. Introdução à climatologia, 2011. Adaptado.)',
    figures: fig(7, 'Corte da atmosfera de 90º S a 90º N com corrente ascendente e chuva no 0º, correntes descendentes nos 30º e chuva frontal perto dos 60º'),
    subItems: [
      { letter: 'a', prompt: 'Identifique as pressões atmosféricas nas latitudes 0º e 30º.' },
      { letter: 'b', prompt: 'Explique a dinâmica da ZCIT e indique uma consequência de sua atuação.' },
    ],
    modelAnswer: [
      'Item a: na latitude 0º, baixa pressão, porque o ar aquecido sobe. Nas latitudes de 30º, alta pressão, porque o ar frio e seco desce.',
      'Item b: na ZCIT convergem os ventos alísios de nordeste e de sudeste, que sopram das altas pressões dos 30º para a baixa pressão equatorial. O ar quente e úmido sobe, resfria-se, condensa e forma nuvens carregadas. A faixa se desloca durante o ano, acompanhando a zona mais aquecida: vai mais ao norte no inverno do hemisfério sul e mais ao sul no verão e no outono. Consequência (basta uma): chuvas abundantes na faixa equatorial, como na Amazônia; estação chuvosa do norte do Nordeste entre fevereiro e maio; seca no Sertão quando a ZCIT permanece mais ao norte.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q08', topicId: 'geo_climatologia_socioambiental', subject: 'Geografia',
    topic: 'Aterro sanitário e Mecanismo de Desenvolvimento Limpo',
    prompt: 'A imagem ilustra uma estrutura que atende às diretrizes do Mecanismo de Desenvolvimento Limpo (MDL), criado durante a Conferência de Kyoto, em 1997. As legendas indicam: (1) escavação de um buraco sem atingir o lençol freático; (2) solo compactado, coberto com manta impermeável e pedra britada; (3) calhas que drenam o percolado até a lagoa de acumulação; (4) área cercada e com cinturão verde; (5) tubos verticais que captam os gases; (6) tratamento do percolado; (7) fechamento da estrutura quando se esgota a capacidade. (www.rondonia.ro.gov.br, 15.04.2014. Adaptado.)',
    figures: fig(8, 'Esquema em corte de um grande buraco escavado em etapas, com solo impermeabilizado, camadas compactadas, tubos verticais de gás, lagoa de percolado e cobertura vegetal'),
    subItems: [
      { letter: 'a', prompt: 'Identifique a estrutura esquematizada e cite um dos gases liberados pelo percolado.' },
      { letter: 'b', prompt: 'Apresente a principal meta do MDL e cite outra medida, além da esquematizada, para alcançá-la.' },
    ],
    modelAnswer: [
      'Item a: um aterro sanitário. A decomposição da matéria orgânica sem oxigênio libera principalmente gás metano (CH₄); também se aceitam dióxido de carbono (CO₂) e gás sulfídrico (H₂S).',
      'Item b: a meta é reduzir a emissão de gases do efeito estufa. O MDL permite que países desenvolvidos financiem projetos de redução em países em desenvolvimento e contem os créditos de carbono em suas próprias metas. Outra medida (basta uma): fontes renováveis, como eólica, solar e biomassa; reflorestamento; troca de combustíveis fósseis por biocombustíveis; eficiência energética na indústria e nos transportes; aproveitamento do biogás.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q09', topicId: 'fil_marx_critica_sociedade', subject: 'Filosofia',
    topic: 'Tempo cultural e alienação do trabalho',
    prompt: 'Texto 1: “A distinção entre natureza e cultura leva em conta a maneira como o tempo se realiza: na natureza o tempo é repetição (o dia sempre sucede a noite, as estações do ano se sucedem sempre da mesma maneira etc.); o tempo da cultura é o da transformação (isto é, das mudanças nos costumes, nas leis, nas instituições sociais e políticas etc.). Para vários filósofos e historiadores, a cultura surge quando os homens produzem as primeiras transformações na natureza pela ação do trabalho.” (Marilena Chauí. Convite à filosofia, 2005. Adaptado.)\n\nTexto 2: “Em que consiste, então, a alienação do trabalho? Primeiro, que o trabalho é externo ao trabalhador, isto é, não pertence ao seu ser, que ele não se afirma em seu trabalho, mas nega-se nele, que não se sente bem, mas infeliz, que não desenvolve nenhuma energia física e espiritual livre, mas mortifica seu físico e arruína o seu espírito. [...] O seu trabalho não é, portanto, um trabalho voluntário, mas forçado. O trabalho não é, por isso, a satisfação de uma carência, mas somente um meio de satisfazer necessidades fora dele.” (Karl Marx. Manuscritos econômico-filosóficos, 2008. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Com base no texto 1, diferencie “tempo natural” e “tempo cultural”.' },
      { letter: 'b', prompt: 'Como Karl Marx entende a alienação do trabalho? Relacione o conceito de alienação do trabalho à noção de “tempo cultural” apresentada no texto 1.' },
    ],
    modelAnswer: [
      'Item a: o tempo natural é o da repetição: fenômenos cíclicos e regulares, como dia e noite ou as estações, que não dependem da ação humana. O tempo cultural é o da transformação: costumes, leis e instituições mudam pela ação humana, o que produz história.',
      'Item b: para Marx, há alienação quando o trabalho se torna externo a quem trabalha: a pessoa não se reconhece na atividade nem no produto, que pertencem a outro, e trabalha forçada, só para sobreviver. Relação: segundo o texto 1, o trabalho transforma a natureza e cria cultura, ou seja, é o que faz o ser humano produzir história. Alienado, ele deixa de ser criação livre e vira repetição mecânica, parecida com o tempo da natureza. O trabalhador continua produzindo o mundo cultural, mas não se percebe como seu autor.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2020_q10', topicId: 'fil_etica_politica_contemporanea', subject: 'Filosofia',
    topic: 'Adorno e Horkheimer: esclarecimento e crise ambiental',
    prompt: 'Texto 1: “No sentido mais amplo do progresso do pensamento, o esclarecimento tem perseguido sempre o objetivo de livrar os homens do medo e de investi-los na posição de senhores. Mas a terra totalmente esclarecida resplandece sob o signo de uma calamidade triunfal. O programa do esclarecimento era o desencantamento do mundo. Sua meta era dissolver os mitos e substituir a imaginação pelo saber. Francis Bacon, ‘o pai da filosofia experimental’, capturou bem a mentalidade da ciência que se fez depois dele. [...] O que os homens querem aprender da natureza é como empregá-la para dominar completamente a ela e aos homens. Nada mais importa.” (Theodor W. Adorno e Max Horkheimer. Dialética do esclarecimento, 1985. Adaptado.)\n\nTexto 2: “A crise ambiental para a qual o modelo insustentável de desenvolvimento do ser humano conduziu a Terra tem facetas preocupantes: as mudanças climáticas ameaçadoras e transversais, a perda dramática de biodiversidade, a redução drástica da água doce disponível, a poluição letal do ar, a profusão de plásticos nos mares e oceanos, a pesca excessiva.” (Esther Sánchez e Manuel Planelles. https://brasil.elpais.com, 13.03.2019. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Com base no texto 1, explique o que seria o “desencantamento do mundo” e o “programa do esclarecimento”.' },
      { letter: 'b', prompt: 'Relacione o princípio da ciência moderna, presente no texto 1, com a “crise ambiental”, descrita no texto 2.' },
    ],
    modelAnswer: [
      'Item a: o desencantamento do mundo é a perda das explicações míticas, mágicas e religiosas: a natureza deixa de ser sagrada ou misteriosa e passa a ser explicada pela razão e pela ciência. O programa do esclarecimento era realizar isso: dissolver os mitos, trocar a imaginação pelo saber, livrar as pessoas do medo e torná-las senhoras de si e da natureza.',
      'Item b: na ciência moderna, segundo o texto, saber é poder: conhece-se a natureza para dominá-la e usá-la. Essa razão instrumental reduz a natureza a recurso à disposição do ser humano e do lucro, sem perguntar pelos fins nem pelos limites. A crise ambiental do texto 2 é consequência dessa exploração, e é a “calamidade triunfal” dos autores: a razão que prometia libertar produziu destruição.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2020_q11', topicId: 'fil_kant_idealismo', subject: 'Filosofia',
    topic: 'Estética, sensibilidade e conhecimento em Kant',
    prompt: 'Texto 1: “A Estética sob o aspecto de mera ‘ciência da sensibilidade’ chega ao seu fim no século XX e é progressivamente substituída por um discurso que conjuga racionalidade e afetividade. Agora será preciso tentar compreender aisthesis não mais através da dicotomia tradicional entre senso (razão) e sensível (afetividade), mas como uma experiência simultânea de percepção sensível e percepção de sentido (racional).” (Charles Feitosa. Explicando a filosofia com arte, 2004. Adaptado.)\n\nTexto 2: “Inicialmente Kant opera com o termo estética na Crítica da razão pura segundo o significado de conhecimento sensível, no campo da teoria do conhecimento. Nessa obra, a estética designa uma importante parte da teoria do conhecimento. Segundo Kant, ‘sem sensibilidade nenhum objeto nos seria dado, e sem entendimento nenhum objeto seria pensado. Pensamentos sem conteúdo são vazios, intuições sem conceito são cegas’. O conhecimento possui duas partes.” (Marco Aurélio Werle. “O lugar de Kant na fundamentação da estética como disciplina filosófica”. In: Doispontos, outubro de 2005. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Qual o principal objeto de investigação filosófica da disciplina Estética? Por que a Estética é tradicionalmente associada à sensibilidade?' },
      { letter: 'b', prompt: 'De acordo com o texto 2, quais são as “duas partes” do conhecimento? Qual a importância da estética na produção do conhecimento?' },
    ],
    modelAnswer: [
      'Item a: o objeto principal é o belo e a arte: a experiência estética, o gosto e o juízo sobre o que é belo. Ela é associada à sensibilidade porque o termo vem do grego aisthesis, percepção pelos sentidos, e porque a relação com a arte e a beleza começa no que vemos, ouvimos e sentimos, tradicionalmente separado da razão.',
      'Item b: as duas partes são a sensibilidade, pela qual os objetos nos são dados em intuições, e o entendimento, pelo qual eles são pensados em conceitos. A estética, como estudo do conhecimento sensível, trata da primeira parte: sem ela o pensamento não teria conteúdo e seria vazio. Só a união das duas produz conhecimento, já que intuições sem conceitos são cegas.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2020_q12', topicId: 'fil_medieval', subject: 'Filosofia',
    topic: 'Razão e fé: o dualismo platônico no pensamento cristão',
    prompt: '“Uma questão que acompanha todo o pensamento medieval, e é um foco permanente de tensão na filosofia cristã durante esse período, constitui o que ficou conhecido por ‘conflito entre razão e fé’. Mesmo os defensores da importância da filosofia grega admitirão que os ensinamentos dos textos sagrados têm precedência e, portanto, só podem ser aceitas doutrinas filosóficas compatíveis com esses ensinamentos. Podemos dizer que a leitura que os primeiros pensadores cristãos fazem da filosofia grega é sempre altamente seletiva, tomando aquilo que consideram compatível com o cristianismo enquanto religião revelada. [...] Nesse sentido, privilegia-se sobretudo a metafísica platônica, com seu dualismo entre mundo espiritual e material.” (Danilo Marcondes. Iniciação à história da filosofia, 2004. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Qual o nome da teoria dualista formulada por Platão, indicada no texto? Explique essa teoria.' },
      { letter: 'b', prompt: 'Em que consiste o conflito entre razão e fé, no período medieval, abordado pelo texto? Explique como esse conflito contribuiu para a “seleção” do dualismo platônico pelos primeiros pensadores cristãos.' },
    ],
    modelAnswer: [
      'Item a: a Teoria das Ideias (ou das Formas). Platão distingue dois mundos: o inteligível, das ideias eternas, perfeitas e imutáveis, alcançado pela razão, e o sensível, material, mutável e imperfeito, percebido pelos sentidos. As coisas sensíveis são cópias das ideias.',
      'Item b: o conflito está em saber como conciliar a verdade revelada, aceita pela fé, com a verdade buscada pela razão na filosofia grega. Como a fé tinha precedência, só se aceitavam doutrinas compatíveis com os textos sagrados. O dualismo platônico cabia nesse critério: o mundo inteligível podia ser lido como o plano divino e eterno, e o sensível, como o mundo terreno e passageiro; a superioridade da alma sobre o corpo também combinava com a doutrina cristã. Agostinho é o exemplo mais conhecido dessa leitura.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2020_q13', topicId: 'bio_metabolismo_energetico', subject: 'Biologia',
    topic: 'Etanol e bioeletricidade: ciclo do carbono e fermentação',
    prompt: '“O Brasil é o maior produtor mundial de cana-de-açúcar, que, hoje, é o insumo básico de uma ampla variedade de produtos e serviços de valor agregado, como o etanol e a bioeletricidade. A principal atratividade do etanol é o grande benefício para o meio ambiente: estima-se que, em substituição à gasolina, seja possível evitar até 90% das emissões de gases do efeito estufa. Já a bioeletricidade, mais novo e importante produto do setor sucroenergético, é produzida a partir do bagaço e da palha da cana-de-açúcar, permitindo o aproveitamento desses resíduos para a geração de energia.” (www.unica.com.br. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Uma das razões pelas quais a combustão do etanol é benéfica ao meio ambiente é o fato de ele ser obtido de fonte renovável. Explique por que a queima de um combustível de fonte renovável, como o etanol, em comparação à queima de combustíveis fósseis, contribui para uma menor concentração de CO₂ na atmosfera. Justifique se a produção de bioeletricidade a partir da utilização da palha e do bagaço da cana-de-açúcar aumenta ou diminui essa concentração de CO₂ na atmosfera.' },
      { letter: 'b', prompt: 'Nas usinas, a cana-de-açúcar é moída para a extração do caldo de cana, ou garapa, matéria-prima para a síntese do etanol. Que processo biológico resulta na síntese desse combustível a partir da garapa? Além do etanol, que gás é produzido ao longo desse processo?' },
    ],
    modelAnswer: [
      'Item a: o CO₂ liberado na queima do etanol foi retirado há pouco da atmosfera pela fotossíntese da cana, e a safra seguinte volta a fixá-lo: o ciclo quase se fecha. A queima de fósseis devolve ao ar carbono que estava fora de circulação há milhões de anos, e por isso eleva a concentração. A bioeletricidade contribui para diminuir a concentração, em comparação com a geração por fósseis: palha e bagaço também têm carbono fixado pela cana, que será refixado, e a energia obtida substitui a de termelétricas a óleo, gás ou carvão.',
      'Item b: a fermentação alcoólica, feita por leveduras (Saccharomyces cerevisiae) sem uso de oxigênio, a partir dos açúcares da garapa. O gás produzido é o dióxido de carbono (CO₂).',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q14', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Cariótipos: número diploide e semelhança entre espécies',
    prompt: 'As figuras de 1 a 3 apresentam os conjuntos cromossômicos (cariótipos) de machos de três espécies de mamíferos: Homo sapiens (homem), Canis familiaris (cão) e Felis catus (gato), não necessariamente nessa ordem. As figuras 4 e 5 apresentam, respectivamente, os cariótipos de machos de Bos taurus (boi) e de Capra hircus (bode).\n\nPara a elaboração de cariótipos, os cromossomos em metáfase são fotografados e organizados lado a lado, segundo seus pares homólogos. Nessa sequência (de 1 a 5), os cariótipos estão em escalas diferentes.\n\nPares numerados em cada figura, além do par XY: figura 1, 38; figura 2, 22; figura 3, 18; figuras 4 e 5, 29.',
    figures: fig(14, 'Cinco cariótipos: figura 1 com 38 pares mais XY, figura 2 com 22 pares mais XY, figura 3 com 18 pares mais XY, e figuras 4 e 5 com 29 pares mais XY cada'),
    subItems: [
      { letter: 'a', prompt: 'Sabendo-se que o gato tem um número cromossômico menor que o do cão, qual o número diploide do Homo sapiens, do Canis familiaris e do Felis catus, respectivamente? Cite uma característica, evidente nos cariótipos, que permite afirmar que os cromossomos apresentados são metafásicos.' },
      { letter: 'b', prompt: 'As espécies Bos taurus e Capra hircus apresentam cariótipos muito parecidos, com a mesma ploidia e, à exceção do cromossomo X, têm cromossomos de mesma morfologia. Como se explica o fato de conjuntos cromossômicos tão semelhantes determinarem características fenotípicas tão diferentes quanto aquelas que distinguem os bois dos bodes?' },
    ],
    modelAnswer: [
      'Item a: Homo sapiens, 2n = 46 (22 pares + XY, figura 2); Canis familiaris, 2n = 78 (38 pares + XY, figura 1); Felis catus, 2n = 38 (18 pares + XY, figura 3). Os cromossomos são metafásicos porque estão duplicados, com duas cromátides-irmãs unidas pelo centrômero, e em condensação máxima, bem visíveis e individualizados.',
      'Item b: o cariótipo mostra número, tamanho e forma dos cromossomos, não os genes. Cromossomos de mesma morfologia podem ter sequências de DNA diferentes: ao longo da evolução, as duas linhagens acumularam mutações próprias, e a seleção manteve alelos diferentes. Além disso, varia a regulação, isto é, quando, onde e quanto cada gene se expressa. Genes e proteínas diferentes produzem fenótipos diferentes.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...base, id: 'disc_unesp_2020_q15', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Artrópodes vetores: doenças e cladograma',
    prompt: 'Os artrópodes apresentados nas imagens de 1 a 4 são os vetores da doença de Chagas, da peste bubônica, da leishmaniose e da febre maculosa, não necessariamente nessa ordem. Imagem 1: animal de corpo ovalado, com quatro pares de pernas. Imagem 2: animal sem asas, achatado lateralmente, com pernas traseiras longas. Imagem 3: percevejo de corpo alongado e cabeça afilada. Imagem 4: pequeno inseto alado de pernas finas, com o abdome avermelhado.\n\nNo cladograma, as letras A, B, C e D representam as relações filogenéticas entre os artrópodes das figuras, não necessariamente na mesma ordem em que aparecem nas imagens. A é o primeiro ramo a se separar; depois se separa B; C e D são os ramos mais próximos entre si.',
    figures: fig(15, 'Fotos de quatro artrópodes, numeradas de 1 a 4, e cladograma em que A se separa primeiro, depois B, e por último C e D'),
    subItems: [
      { letter: 'a', prompt: 'Quais imagens apresentam, respectivamente, os artrópodes vetores da doença de Chagas, da peste bubônica, da leishmaniose e da febre maculosa? Qual dessas doenças não é transmitida pela picada do respectivo vetor?' },
      { letter: 'b', prompt: 'Sabendo que, no cladograma apresentado, a letra B corresponde ao artrópode representado na figura 3, a quais números correspondem, respectivamente, as letras A, C e D? Considerando as classes taxonômicas às quais pertencem as espécies de artrópodes apresentadas nas imagens, justifique a posição da espécie representada pela letra A no cladograma.' },
    ],
    modelAnswer: [
      'Item a: doença de Chagas, imagem 3 (barbeiro); peste bubônica, imagem 2 (pulga); leishmaniose, imagem 4 (mosquito-palha); febre maculosa, imagem 1 (carrapato). A doença de Chagas não é transmitida pela picada em si: o Trypanosoma cruzi sai nas fezes do barbeiro e entra pela lesão da picada, por outra ferida ou pelas mucosas.',
      'Item b: A é o 1 (carrapato); C e D são o 2 (pulga) e o 4 (mosquito-palha), e a ordem entre esses dois pode ser trocada, porque são grupos-irmãos no cladograma. O carrapato pertence à classe dos aracnídeos, com quatro pares de pernas e sem antenas; os outros três são insetos, com três pares de pernas e um par de antenas. Por isso ele é o ramo mais distante, que se separou antes do ancestral comum exclusivo dos insetos.',
    ],
    suggestedMinutes: 11,
  },
  {
    ...base, id: 'disc_unesp_2020_q16', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Metais e carbonatos em HCl: ligações e volume de gás',
    prompt: 'Em quatro tubos de ensaio contendo iguais volumes de soluções aquosas ácidas de HCl com mesma concentração em mol/L, foram acrescentadas iguais quantidades, em mol, de quatro substâncias diferentes, sob forma de pó, como ilustra a imagem: Mg (s), Al (s), NaHCO₃ (s) e MgCO₃ (s), uma em cada tubo.\n\nEm cada tubo houve reação química, evidenciada pela produção de gás e pelo desaparecimento total do sólido.',
    figures: fig(16, 'Quatro tubos de ensaio com HCl que recebem, da esquerda para a direita, Mg, Al, NaHCO₃ e MgCO₃ sólidos'),
    subItems: [
      { letter: 'a', prompt: 'Classifique as substâncias sólidas acrescentadas aos tubos de ensaio de acordo com os seguintes critérios: aquelas que são boas condutoras de eletricidade; aquelas que apresentam ligações covalentes.' },
      { letter: 'b', prompt: 'Em qual dos tubos houve produção de maior volume de gás? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: boas condutoras: Mg e Al, metais, com elétrons livres. Com ligações covalentes: NaHCO₃ e MgCO₃. São compostos iônicos, mas os ânions HCO₃⁻ e CO₃²⁻ têm ligações covalentes entre seus átomos.',
      'Item b: no tubo do alumínio. Para 1 mol de cada sólido, todo consumido: Mg + 2 HCl → MgCl₂ + H₂ (1 mol de gás); Al + 3 HCl → AlCl₃ + 3/2 H₂ (1,5 mol); NaHCO₃ + HCl → NaCl + H₂O + CO₂ (1 mol); MgCO₃ + 2 HCl → MgCl₂ + H₂O + CO₂ (1 mol). Nas mesmas condições de temperatura e pressão, o volume é proporcional à quantidade em mol, então o alumínio produz 1,5 vez o volume dos outros.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q17', topicId: 'qui_radioatividade', subject: 'Química',
    topic: 'Areia monazítica: separação, cargas e emissão alfa',
    prompt: '“Parte das areias das praias do litoral sul do Espírito Santo é conhecida pelos depósitos minerais contendo radioisótopos na estrutura cristalina. A inspeção visual, por meio de lupa, de amostras dessas areias revela serem constituídas basicamente de misturas de duas frações: uma, em maior quantidade, com grãos irregulares variando de amarelo escuro a translúcido, que podem ser atribuídos à ocorrência de quartzo, silicatos agregados e monazitas; e outra, com grãos bem mais escuros, facilmente atraídos por um ímã, contendo óxidos de ferro magnéticos associados a minerais não magnéticos.”\n\nAs fórmulas químicas das monazitas presentes nessas areias foram estimadas a partir dos teores elementares de terras raras e tório e são compatíveis com a fórmula Ce³⁺₀,₄₉₄La³⁺₀,₂₄Nd³⁺₀,₂₀Th⁴⁺₀,₀₅(PO₄³⁻), isto é, para cada fosfato há 0,494 de cério, 0,24 de lantânio, 0,20 de neodímio e 0,05 de tório. (Flávia dos Santos Coelho et al. Química Nova, março/abril de 2005. Adaptado.)\n\nDados, da tabela periódica do caderno: Th, Z = 90; Ra, Z = 88.',
    subItems: [
      { letter: 'a', prompt: 'Qual o nome do processo de separação de misturas utilizado para separar as partes escuras das claras da areia monazítica? Com base na fórmula química apresentada, demonstre que a monazita é eletricamente neutra.' },
      { letter: 'b', prompt: 'O principal responsável pela radioatividade da areia monazítica é o tório-232, um emissor de partículas alfa. Escreva a equação que representa essa emissão e calcule o número de nêutrons do nuclídeo formado.' },
    ],
    modelAnswer: [
      'Item a: separação magnética (imantação). Cargas positivas: 3 × (0,494 + 0,24 + 0,20) + 4 × 0,05 = 3 × 0,934 + 0,20 = 2,802 + 0,20 = 3,002 ≈ +3. O fosfato tem carga −3. A soma é praticamente zero (a diferença de 0,002 vem do arredondamento dos teores), logo a monazita é neutra.',
      'Item b: ²³²₉₀Th → ⁴₂α + ²²⁸₈₈Ra. O nuclídeo formado é o rádio-228, com 228 − 88 = 140 nêutrons.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q18', topicId: 'qui_organica_fundamentos', subject: 'Química',
    topic: 'Melatonina: carbono quiral, descarboxilação e quantidade de matéria',
    prompt: 'A melatonina (massa molar = 232 g/mol) é um hormônio produzido pela glândula pineal, conhecido como “hormônio da escuridão” ou “hormônio do sono”. A biossíntese desse hormônio se dá a partir do triptofano, que se transforma em serotonina, e esta em melatonina. Essas transformações ocorrem por ação de enzimas.\n\nEstruturas: triptofano, anel indólico ligado a −CH₂−CH(NH₂)−COOH; serotonina, anel indólico com um −OH, ligado a −CH₂−CH₂−NH₂; melatonina, anel indólico com um −OCH₃, ligado a −CH₂−CH₂−NH−CO−CH₃.\n\nA produção diária de melatonina no organismo humano tem um ritmo sincronizado com o ciclo de iluminação ambiental característico do dia e da noite, de modo que o pico de produção ocorre durante a noite. O gráfico ilustra a concentração de melatonina no plasma, em diferentes horários do dia e da noite. (Josephine Arendt. “Melatonin”. Journal of Biological Rhythms, agosto de 2005. Adaptado.)\n\nDado: constante de Avogadro = 6,0 × 10²³ mol⁻¹.',
    figures: fig(18, 'Fórmulas do triptofano, da serotonina e da melatonina, e gráfico da melatonina no plasma em pg/mL ao longo do dia, com pico perto de 55 às 4h e queda entre 6h e 10h'),
    subItems: [
      { letter: 'a', prompt: 'Identifique na fórmula do triptofano o átomo de carbono quiral e a função amina primária. Considerando a sequência da biossíntese da melatonina, identifique em qual transformação ocorre descarboxilação.' },
      { letter: 'b', prompt: 'Considerando o gráfico e sabendo que 1 pg = 10⁻¹² g, calcule a quantidade em mol e o número de moléculas de melatonina presentes em cada mL de plasma humano às 8 horas da manhã.' },
    ],
    modelAnswer: [
      'Item a: o carbono quiral é o ligado a quatro grupos diferentes: −NH₂, −COOH, −H e −CH₂−(anel indólico). A amina primária é o grupo −NH₂ preso a esse carbono; o NH do anel não é amina primária. A descarboxilação ocorre na transformação do triptofano em serotonina, pois o grupo −COOH desaparece (sai como CO₂).',
      'Item b: às 8 h a curva passa praticamente sobre 25 pg/mL. Em 1 mL há 25 × 10⁻¹² g. Quantidade: n = 25 × 10⁻¹² / 232 ≈ 1,1 × 10⁻¹³ mol. Moléculas: 1,08 × 10⁻¹³ × 6,0 × 10²³ ≈ 6,5 × 10¹⁰ moléculas. Pequenas diferenças na leitura do gráfico são aceitáveis.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2020_q19', topicId: 'fis_estatica', subject: 'Física',
    topic: 'Placa presa a haste: torque e força na articulação',
    prompt: 'Para montar a fachada de seu restaurante, o proprietário considera duas maneiras diferentes de prender uma placa na entrada, conforme as figuras 1 e 2. Nas duas maneiras, uma mesma placa de 4 m de comprimento e massa de 30 kg será presa a uma haste rígida de massa desprezível e de 6 m de comprimento, que será mantida em equilíbrio, na posição horizontal. A placa ocupa os 4 m finais da haste, do lado oposto à parede.\n\nNa situação da figura 1, a haste é presa a uma parede vertical por uma articulação A, de dimensões desprezíveis, e por um fio ideal vertical, fixo em uma marquise horizontal, no ponto B. Na situação da figura 2, a haste é presa à parede vertical pela mesma articulação A e por um fio ideal, preso no ponto C dessa parede, que forma 30º com a haste. Nos dois casos, o fio prende a extremidade livre da haste.\n\nConsidere g = 10 m/s².',
    figures: fig(19, 'Figura 1: haste horizontal articulada em A, com a placa na metade direita e fio vertical da ponta até B. Figura 2: mesma haste, com fio inclinado a 30º da ponta até C, na parede'),
    subItems: [
      { letter: 'a', prompt: 'Represente as forças que atuam na haste e calcule a intensidade, em N, da força de tração no fio que prende a haste à marquise, na situação da figura 1.' },
      { letter: 'b', prompt: 'Calcule a intensidade, em N, da força aplicada pela articulação sobre a haste, na situação da figura 2.' },
    ],
    modelAnswer: [
      'Item a: forças na haste: a força da placa, 300 N para baixo, aplicada a 4 m de A (2 m até o início da placa mais metade dos seus 4 m); a tração T, vertical para cima, na extremidade, a 6 m de A; e a força da articulação, vertical para cima, em A. Torques em relação a A: T × 6 = 300 × 4, logo T = 200 N. A articulação aplica os 100 N restantes.',
      'Item b: agora só a componente vertical da tração equilibra o torque: T sen 30º × 6 = 300 × 4, logo T sen 30º = 200 N e T = 400 N. Na articulação: horizontal, H = T cos 30º = 200√3 N, que empurra a haste para longe da parede; vertical, V = 300 − 200 = 100 N, para cima. F = √[(200√3)² + 100²] = √130 000 = 100√13 ≈ 360 N.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...base, id: 'disc_unesp_2020_q20', topicId: 'fis_optica_geometrica', subject: 'Física',
    topic: 'Espelho côncavo: imagem de uma placa sobre o eixo',
    prompt: 'Uma placa retangular de espessura desprezível e de vértices PQRS é posicionada, em repouso, sobre o eixo principal de um espelho esférico gaussiano de vértice V, foco principal F e centro de curvatura C, de modo que a posição do vértice R da placa coincida com a posição do ponto C, conforme figura. O lado SR está sobre o eixo e o lado PS é o mais próximo do espelho. O raio de curvatura desse espelho mede 160 cm e o comprimento da placa é 40 cm.\n\nNo caderno, o item a é resolvido sobre a figura; aqui, faça o traçado no papel e descreva os raios usados.',
    figures: fig(20, 'Espelho côncavo com vértice V, foco F e centro C sobre o eixo; placa retangular PQRS de 40 cm apoiada no eixo, com R em C e S entre F e C'),
    subItems: [
      { letter: 'a', prompt: 'Construa, traçando raios de luz, a imagem P’S’ do lado PS dessa placa. Identifique, nessa figura, os pontos P’ e S’ e classifique essa imagem como real ou virtual, justificando sua resposta.' },
      { letter: 'b', prompt: 'Calcule, em cm, a distância entre a imagem P’S’, do lado PS, e a imagem Q’R’, do lado QR.' },
    ],
    modelAnswer: [
      'Item a: de P saem dois raios: um paralelo ao eixo, que reflete passando por F; outro que passa por F e reflete paralelo ao eixo (ou um que incide em V e reflete com ângulo igual). Os raios refletidos se cruzam abaixo do eixo, além de C: ali está P’. S’ fica sobre o eixo, na mesma vertical. A imagem é real, porque se forma no cruzamento dos próprios raios refletidos, em frente ao espelho; é também invertida e maior que PS.',
      'Item b: f = R/2 = 80 cm. Lado QR: está em C, p = 160 cm, então sua imagem também se forma a 160 cm. Lado PS: p = 160 − 40 = 120 cm; 1/80 = 1/120 + 1/p’, logo 1/p’ = 1/240 e p’ = 240 cm. Distância: 240 − 160 = 80 cm.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2020_q21', topicId: 'fis_circuitos', subject: 'Física',
    topic: 'Chuveiro e lâmpadas: corrente, resistência e custo',
    prompt: 'O Programa Brasileiro de Etiquetagem (PBE) tem o objetivo de orientar o consumidor quanto ao consumo e à eficiência energética dos principais eletrodomésticos nacionais. A figura 1 ilustra a etiqueta de um chuveiro elétrico, apresentando a tensão nominal de funcionamento (220 V) e as potências nominal (6 000 W) e econômica (2 200 W), que são a potência máxima e a mínima do chuveiro. Em um banheiro, foram instalados esse chuveiro (C) e duas lâmpadas idênticas (L), de valores nominais (110 V – 60 W) cada, conforme a figura 2: cada lâmpada está ligada entre um fio fase e o neutro, e o chuveiro, entre os fios de +110 V e −110 V.',
    figures: fig(21, 'Figura 1: etiqueta do chuveiro com 220 V, potência nominal 6 000 W e econômica 2 200 W. Figura 2: planta do banheiro com duas lâmpadas entre fase e neutro e o chuveiro entre as duas fases'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a intensidade da corrente elétrica, em ampères, que atravessa o chuveiro e determine a resistência elétrica, em Ω, desse chuveiro quando ele opera com sua potência econômica.' },
      { letter: 'b', prompt: 'Considere que as duas lâmpadas desse banheiro fiquem acesas simultaneamente por 30 minutos e que, nesse intervalo de tempo, o chuveiro permaneça ligado por 20 minutos, operando com sua potência nominal. Admitindo que 1 kWh de energia elétrica custe R$ 0,50, calcule o gasto, em reais, gerado nos 30 minutos desse banho, devido ao funcionamento do chuveiro e das lâmpadas.' },
    ],
    modelAnswer: [
      'Item a: a tensão no chuveiro é 110 − (−110) = 220 V. Na potência econômica: i = P/U = 2 200/220 = 10 A. Resistência: R = U/i = 220/10 = 22 Ω.',
      'Item b: lâmpadas, em sua tensão nominal: 2 × 60 W = 0,12 kW; em 0,5 h, 0,06 kWh. Chuveiro: 6 kW × 1/3 h = 2 kWh. Total: 2,06 kWh. Gasto: 2,06 × 0,50 = R$ 1,03.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q22', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Área de preservação: pontos equidistantes e perímetro',
    prompt: 'Um grupo de cientistas estuda os hábitos de uma espécie animal em uma área de preservação. Inicialmente, delimitou-se uma área plana (ABCD, figura 1), na qual deverão ser estabelecidos dois pontos de observação. A figura 2 apresenta um modelo matemático da área delimitada, com dois setores retangulares nos quais serão estabelecidos os pontos de observação, sendo que cada ponto de observação deverá pertencer a apenas um dos setores. Parte do grupo de cientistas ocupar-se-á exclusivamente com os hábitos de reprodução dessa espécie e atuará na região em forma de paralelogramo, indicada na figura 3.\n\nDados das figuras: A(0, 0), B(0, 8), C(15, 8) e D(9, 0). O setor I vai de x = 1 a x = 3 e de y = 1 a y = 6. O setor II vai de x = 4 a x = 11 e de y = 5 a y = 7. No paralelogramo EFGD, F tem coordenadas (9, 6), G está no lado CD, na altura y = 6, e E está no eixo x.',
    figures: fig(22, 'Figura 1: foto aérea com o trapézio ABCD. Figura 2: trapézio no plano cartesiano com os setores I e II. Figura 3: paralelogramo EFGD dentro do trapézio'),
    subItems: [
      { letter: 'a', prompt: 'Para a construção dos dois pontos de observação, considere que a localização do ponto do setor I deverá ser equidistante dos pontos A e B e que a localização do ponto do setor II deverá ser equidistante dos pontos B e C. Utilizando as coordenadas do plano cartesiano da figura 2, determine uma possível localização do ponto de observação para cada um dos setores.' },
      { letter: 'b', prompt: 'Dado que 1 unidade de distância dos planos cartesianos equivale a 200 metros de distância real, determine o perímetro da região em que serão estudados os hábitos de reprodução da espécie (figura 3).' },
    ],
    modelAnswer: [
      'Item a: os pontos equidistantes de A(0, 0) e B(0, 8) estão na mediatriz de AB, a reta y = 4. No setor I, serve qualquer ponto (x, 4) com 1 ≤ x ≤ 3; por exemplo, (2, 4). Os pontos equidistantes de B(0, 8) e C(15, 8) estão na reta x = 7,5. No setor II, serve qualquer ponto (7,5; y) com 5 ≤ y ≤ 7; por exemplo, (7,5; 6).',
      'Item b: a reta DC passa por (9, 0) e (15, 8), com inclinação 8/6 = 4/3. Em y = 6, x = 9 + 6 × 3/4 = 13,5, então G(13,5; 6). FG = 13,5 − 9 = 4,5. DG = √(4,5² + 6²) = √56,25 = 7,5. Perímetro: 2 × (4,5 + 7,5) = 24 unidades, ou 24 × 200 = 4 800 m.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unesp_2020_q23', topicId: 'mat_sequencias_matrizes', subject: 'Matemática',
    topic: 'Sistemas de cor RGB, CMY e YIQ com matrizes',
    prompt: 'A modelagem dos sistemas de cor é essencial na computação gráfica, e um dos maiores desafios dessa área é a conversão de coordenadas de diferentes sistemas. O sistema RGB pressupõe que o sistema de processamento de cor do olho humano seja baseado nas faixas vermelha (red), verde (green) e azul (blue) do espectro visível. Já o modelo CMY usa cores complementares, ciano (cyan), magenta (magenta) e amarelo (yellow), e foi importante no desenvolvimento de impressoras. As cores no sistema CMY ficam delimitadas por um cubo, o cubo CMY, conforme ilustrado.\n\nVértices do cubo: branco (0, 0, 0); ciano (1, 0, 0); magenta (0, 1, 0); amarelo (0, 0, 1); azul (1, 1, 0); verde (1, 0, 1); vermelho (0, 1, 1); preto (1, 1, 1). (http://coopmaco.com.br)',
    figures: fig(23, 'Cubo CMY colorido e o mesmo cubo em linhas, com as oito cores e suas coordenadas nos vértices'),
    subItems: [
      { letter: 'a', prompt: 'A transformação de uma cor no sistema RGB, descrita por (r, g, b), para o sistema CMY, descrita por (c, m, y), é dada, em matrizes coluna, por (c, m, y) = (1, 1, 1) − (r, g, b). Supondo que uma cor no sistema RGB seja descrita por (1/4, 1/100, 0), apresente as coordenadas dessa cor no sistema CMY e indique qual das oito cores detalhadas no cubo CMY está mais próxima dela.' },
      { letter: 'b', prompt: 'O sistema NTSC (National Television Standards Committee), utilizado em emissões para a televisão, baseia-se na separação dos sinais de cor RGB em um sinal de luminosidade e dois sinais de cromaticidade. As cores no espaço YIQ, utilizado nesse sistema, são representadas por (y, i, q). A relação entre os dois sistemas é dada, de modo simplificado, pelo produto da matriz de linhas [0,3  2β  γ], [3α  −β  −0,3] e [α  −0,5  −3γ] pela matriz coluna (r, g, b), que resulta na matriz coluna (y, i, q). Sabendo que uma cor no sistema RGB descrita por (0,2; 0,5; 0,4) está associada a uma cor no sistema YIQ descrita por (0,4; −0,15; −0,33), determine α, β e γ.' },
    ],
    modelAnswer: [
      'Item a: c = 1 − 1/4 = 3/4; m = 1 − 1/100 = 99/100; y = 1 − 0 = 1. A cor é (3/4, 99/100, 1). O vértice mais próximo é o preto (1, 1, 1): distância √(0,25² + 0,01²) ≈ 0,25. O segundo mais próximo, o vermelho (0, 1, 1), fica a cerca de 0,75.',
      'Item b: as linhas dão três equações. 0,06 + β + 0,4γ = 0,4, ou β = 0,34 − 0,4γ. 0,6α − 0,5β − 0,12 = −0,15, ou 0,6α − 0,5β = −0,03. 0,2α − 0,25 − 1,2γ = −0,33, ou α = 6γ − 0,4. Substituindo na segunda: 3,6γ − 0,24 − 0,17 + 0,2γ = −0,03, logo 3,8γ = 0,38 e γ = 0,1. Então α = 0,2 e β = 0,3.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...base, id: 'disc_unesp_2020_q24', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Meia-vida da penicilina: gráfico e logaritmos',
    prompt: 'A penicilina benzatina é um antibiótico indicado no tratamento de certas infecções, e sua meia-vida é de 336 horas. Ou seja, após esse período de tempo a quantidade de medicamento no sangue reduz-se pela metade. O tratamento convencional é feito com uma aplicação de 1 200 000 UI do medicamento e essa dose mantém-se em quantidade adequada no sangue (isto é, não inferior a 300 000 UI) durante os 28 dias seguintes. A dosagem, o número de doses e o intervalo de tempo entre as doses depende da doença a ser tratada.\n\nNo caderno, o gráfico do item a é feito em uma malha; aqui, esboce no papel e registre os pontos principais.',
    subItems: [
      { letter: 'a', prompt: 'Considere um paciente que recebeu 2 doses, cada uma de 1 200 000 UI, desse medicamento, sendo que a segunda dose foi aplicada 28 dias após a primeira dose. Faça um esboço gráfico representando a quantidade desse medicamento no sangue ao longo de 8 semanas de tratamento.' },
      { letter: 'b', prompt: 'Considere outro caso, em que um paciente foi tratado com 2 doses, cada uma de 2 400 000 UI, de penicilina benzatina, sendo a segunda dose aplicada 14 dias após a primeira. Determine a quantidade desse medicamento no sangue do paciente, em UI, logo após ele tomar a segunda dose e indique durante quantos dias completos, após essa segunda dose, a quantidade de medicamento permanecerá em quantidade adequada no sangue desse paciente. Adote em seus cálculos log 2 = 0,30; log 3 = 0,48.' },
    ],
    modelAnswer: [
      'Item a: 336 h = 14 dias = 2 semanas. Pontos: semana 0, 1 200 000 UI; semana 2, 600 000; semana 4, 300 000, quando a segunda dose faz a quantidade saltar para 1 500 000; semana 6, 750 000; semana 8, 375 000. O gráfico tem dois ramos exponenciais decrescentes, curvos e com a concavidade para cima, separados por um salto vertical na semana 4.',
      'Item b: 14 dias são uma meia-vida: restam 1 200 000 UI da primeira dose. Com a segunda: 1 200 000 + 2 400 000 = 3 600 000 UI. Depois de t dias: 3 600 000 × (1/2)^(t/14) ≥ 300 000, ou 2^(t/14) ≤ 12. Então t/14 ≤ log 12/log 2 = (2 × 0,30 + 0,48)/0,30 = 1,08/0,30 = 3,6, e t ≤ 50,4. A quantidade fica adequada por 50 dias completos.',
    ],
    suggestedMinutes: 13,
  },
  {
    ...base, id: 'disc_unesp_2020_q25', topicId: 'por_texto', subject: 'Português',
    topic: 'Cartuns: paradoxo e criação ao acaso',
    prompt: 'Considere os dois cartuns, descritos aqui e reproduzidos no caderno oficial, no link da fonte.\n\nCartum 1 (Millôr Fernandes. Guia Millôr da filosofia, 2016): um pato flutua na água, com a sílaba “PARA” escrita no corpo. Abaixo da linha d’água, no lugar do reflexo, há outra forma, de cabeça para baixo, que não repete o pato de cima; nela se lê, invertido, “DOXO”.\n\nCartum 2 (Quino. Que presente inapresentável!, 2010): ao lado de um piano de cauda, um compositor escreve uma partitura. Enquanto anota com uma das mãos, ergue com a outra um copo de lançar dados; sobre a mesa estão espalhados vários dados com notas musicais nas faces.',
    subItems: [
      { letter: 'a', prompt: 'Explicite o conceito explorado pelo cartum 1. De que modo a imagem ressalta esse conceito?' },
      { letter: 'b', prompt: 'Que princípio comanda o processo de criação artística ilustrado pelo cartum 2? Tal princípio remete a qual vanguarda europeia do início do século XX?' },
    ],
    modelAnswer: [
      'Item a: o conceito é o paradoxo: ideia que reúne elementos contraditórios ou contraria a lógica e o senso comum. A imagem o ressalta pela oposição entre as duas metades: em cima e embaixo da água, na posição normal e de cabeça para baixo. O que deveria ser reflexo fiel é outra coisa, e a própria palavra aparece partida, com a segunda metade invertida.',
      'Item b: o princípio é o acaso, a aleatoriedade: as notas da partitura são definidas pelo lançamento dos dados, não por inspiração ou técnica. Ele remete ao Dadaísmo, que valorizava o acaso, o absurdo e a recusa da lógica na arte, como na receita de Tristan Tzara de fazer um poema sorteando palavras recortadas de um jornal.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2020_q26', topicId: 'por_lit_modernismo', subject: 'Português',
    topic: 'Drummond, “O sobrevivente”: progresso e guerra', prompt: sobrevivente,
    subItems: [
      { letter: 'a', prompt: 'Qual a opinião do eu lírico sobre a “evolução da humanidade”? Justifique sua resposta com base no texto.' },
      { letter: 'b', prompt: 'É possível que o eu lírico, no verso “O último trovador morreu em 1914.”, tenha feito alusão a um importante evento histórico. De que evento se trata e qual é sua relação com o tema geral do poema?' },
    ],
    modelAnswer: [
      'Item a: a opinião é negativa e irônica. Para o eu lírico houve avanço técnico, mas não humano: as máquinas complicam o que é simples, enquanto “os homens não melhoraram / e matam-se como percevejos”. A palavra “evolução” é usada com ironia, pois esse estágio torna impossível até escrever um poema.',
      'Item b: o evento é a Primeira Guerra Mundial, iniciada em 1914. Ela mostrou a técnica a serviço da matança em massa. A morte do último trovador, naquele ano, simboliza o fim da poesia e da sensibilidade em um mundo mecanizado e violento, que é o tema do poema: o progresso material acompanhado de desumanização.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q27', topicId: 'por_lit_modernismo', subject: 'Português',
    topic: 'Drummond, “O sobrevivente”: contradição e voz passiva', prompt: sobrevivente,
    subItems: [
      { letter: 'a', prompt: 'Que relação pode ser estabelecida entre os dois primeiros versos e o último verso do poema?' },
      { letter: 'b', prompt: 'Reescreva, na voz passiva, o trecho “escrevi um poema”, sublinhado no último verso: “(Desconfio que escrevi um poema.)”.' },
    ],
    modelAnswer: [
      'Item a: uma relação de contradição, com ironia. Os dois primeiros versos declaram impossível escrever poesia; o último admite que um poema acabou de ser escrito. Ao falar da própria impossibilidade, o texto a desmente: a poesia sobrevive, o que também ilumina o título.',
      'Item b: “um poema foi escrito por mim”. No verso: “(Desconfio que um poema foi escrito por mim.)”. O verbo “escrevi”, no pretérito perfeito, vira “foi escrito”, e o sujeito oculto “eu” vira agente da passiva.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2020_q28', topicId: 'por_texto', subject: 'Português',
    topic: 'Drummond, “O sobrevivente”: antítese e pressuposto', prompt: sobrevivente,
    subItems: [
      { letter: 'a', prompt: 'Explicite a antítese contida em “Há máquinas terrivelmente complicadas para as necessidades mais simples.” (2ª estrofe).' },
      { letter: 'b', prompt: 'Identifique o pressuposto contido no trecho “E se os olhos reaprendessem a chorar” (4ª estrofe), relacionando-o com o tema geral do poema.' },
    ],
    modelAnswer: [
      'Item a: a antítese opõe “complicadas” a “simples”: máquinas de enorme complexidade servem a necessidades banais. O contraste critica um progresso técnico desproporcional e inútil.',
      'Item b: o prefixo em “reaprendessem” pressupõe que os olhos já souberam chorar e desaprenderam. A humanidade perdeu a sensibilidade e a compaixão. Isso se liga ao tema: o avanço técnico veio junto com a desumanização, e há tanto sofrimento sem pranto que as lágrimas, se voltassem, seriam um dilúvio.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2020_q29', topicId: 'por_texto', subject: 'Português',
    topic: 'Giannetti e Fernando Pessoa: o simples existir', prompt: maca,
    subItems: [
      { letter: 'a', prompt: 'No ensaio, o que o autor entende por “simples existir”?' },
      { letter: 'b', prompt: 'Considere os seguintes trechos de poemas de Fernando Pessoa:\n1. “De resto, nada em mim é certo e está / De acordo comigo próprio. As horas belas / São as dos outros ou as que não há.”\n2. “O essencial é saber ver, / Saber ver sem estar a pensar, / Saber ver quando se vê, / E nem pensar quando se vê / Nem ver quando se pensa.”\n3. “O meu misticismo é não querer saber. / É viver e não pensar nisso. / Não sei o que é a Natureza: canto-a.”\n4. “Venho de longe e trago no perfil, / Em forma nevoenta e afastada, / O perfil de outro ser que desagrada / Ao meu atual recorte humano e vil.”\nEm quais trechos se observa “a intenção de se livrar da autoconsciência visando a completa imersão no fluxo espontâneo e irrefletido da vida”? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: é viver sem consciência de si, como os animais: existir de modo espontâneo e imediato, sem se perguntar pelo sentido da vida e sem culpa, desejo insaciável ou angústia. É a condição anterior à conquista da consciência.',
      'Item b: nos trechos 2 e 3. No 2, o eu lírico propõe ver “sem estar a pensar”, ou seja, perceber o mundo sem a mediação da reflexão. No 3, propõe “viver e não pensar nisso”, recusando saber e explicar. Já os trechos 1 e 4 fazem o contrário: o eu lírico se examina e se sente em desacordo consigo, o que é consciência de si em excesso.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unesp_2020_q30', topicId: 'por_texto', subject: 'Português',
    topic: 'Giannetti: metáfora da maçã e referentes dos pronomes', prompt: maca,
    subItems: [
      { letter: 'a', prompt: 'No contexto do ensaio, o que significa “desmorder a maçã”?' },
      { letter: 'b', prompt: 'Quais são os referentes dos três pronomes sublinhados no ensaio (entre colchetes nos trechos citados)?' },
    ],
    modelAnswer: [
      'Item a: significa desfazer a conquista da consciência e voltar ao estado de inocência, sem consciência de si. A imagem retoma a narrativa bíblica de Adão e Eva, que ao comer o fruto proibido ganharam o conhecimento e perderam o paraíso. Para o autor, isso é impossível: a consciência não tem volta.',
      'Item b: “o” (“nem sabem que não o sabem”) retoma “para que vivem”. “Se” (“que não se exaurem”) retoma “seres”, também retomado pelo “que”. “A” (“por parte de quem a alimenta”) retoma “a intenção de se livrar da autoconsciência”.',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2020_q31', topicId: 'por_lit_romantismo_realismo', subject: 'Português',
    topic: 'Clara dos Anjos e a oposição de espaços no Arcadismo', prompt: cassi,
    subItems: [
      { letter: 'a', prompt: 'No excerto, o narrador contrapõe dois espaços. Identifique-os.' },
      { letter: 'b', prompt: 'Na poesia árcade também ocorre a contraposição de dois espaços, o que vem a ser um importante tópico dessa poesia. Quais são esses espaços?' },
    ],
    modelAnswer: [
      'Item a: o subúrbio, onde Cassi é conhecido e tem fama, e a “cidade”, isto é, o centro do Rio de Janeiro, a partir do Campo de Sant’Ana, onde ele se sente inferior e anônimo.',
      'Item b: o campo e a cidade. Os árcades exaltam a vida simples e tranquila do campo e recusam a agitação e os vícios da cidade: é o tópico do fugere urbem (fugir da cidade), ligado ao locus amoenus (lugar ameno).',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2020_q32', topicId: 'por_norma_culta', subject: 'Português',
    topic: 'Clara dos Anjos: figuras de linguagem e regência', prompt: cassi,
    subItems: [
      { letter: 'a', prompt: '“no meio da multidão que jorrava das portas da Central, cheia da honesta pressa de quem vai trabalhar” (1º parágrafo). Identifique as figuras de linguagem utilizadas pelo narrador nas expressões sublinhadas no caderno: “jorrava” e “honesta pressa”.' },
      { letter: 'b', prompt: 'Reescreva o trecho “lembrava-se que nem mesmo o nome delas sabia pronunciar” (2º parágrafo), empregando a ordem direta e adequando-o à norma-padrão da língua escrita.' },
    ],
    modelAnswer: [
      'Item a: “jorrava”: metáfora, pois a multidão que sai em grande quantidade é tratada como líquido que jorra (há também efeito de exagero, hipérbole). “Honesta pressa”: hipálage, pois a honestidade é das pessoas que vão trabalhar, e o adjetivo foi deslocado para “pressa”.',
      'Item b: “lembrava-se de que não sabia nem mesmo pronunciar o nome delas”. Também cabe “lembrava-se de que nem mesmo sabia pronunciar o nome delas”. O verbo pronominal “lembrar-se” exige a preposição “de”, e na ordem direta o objeto “o nome delas” vem depois do verbo.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2020_q33', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Gentrification: definição e conotação', prompt: gentri,
    subItems: [
      { letter: 'a', prompt: 'Como a pergunta do título do texto é respondida no primeiro parágrafo? Quais consequências da gentrificação para o mercado imobiliário são citadas no primeiro parágrafo?' },
      { letter: 'b', prompt: 'De acordo com o primeiro parágrafo, por que o termo gentrificação pode ter conotação negativa? Qual ponto de vista é apresentado sobre isso no primeiro parágrafo?' },
    ],
    modelAnswer: [
      'Item a: gentrificação é o termo geral para a chegada de pessoas de renda mais alta a um bairro urbano já existente de classe trabalhadora, com mudanças no caráter e na cultura do lugar. Para o mercado imobiliário, as consequências são o aumento dos aluguéis e do valor dos imóveis.',
      'Item b: porque sugere que pessoas ricas vindas de fora expulsam as comunidades de baixa renda. O texto pondera essa visão: afirma que os efeitos da gentrificação são complexos e contraditórios, e que o impacto real varia.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unesp_2020_q34', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Gentrification: benefícios e contradição', prompt: gentri,
    subItems: [
      { letter: 'a', prompt: 'De acordo com as informações apresentadas no segundo parágrafo, cite dois aspectos positivos da gentrificação.' },
      { letter: 'b', prompt: 'O final do segundo parágrafo apresenta uma contradição sobre os benefícios da gentrificação. Qual é essa contradição?' },
    ],
    modelAnswer: [
      'Item a: dois entre: redução da criminalidade; novos investimentos em edifícios e infraestrutura; aumento da atividade econômica no bairro.',
      'Item b: as melhorias beneficiam sobretudo quem acabou de chegar, enquanto os antigos moradores, que já viviam no bairro, ficam econômica e socialmente marginalizados.',
    ],
    suggestedMinutes: 7,
  },
  {
    ...base, id: 'disc_unesp_2020_q35', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Gentrification: tira de Jen Sorensen e o texto',
    prompt: `${gentri}\n\nConsidere também a tira “Summer Refreshment Gentrification”, de Jen Sorensen (https://truthout.org, 14.08.2018), descrita aqui e reproduzida no caderno oficial, no link da fonte. Quadrinho 1: no começo havia uma barraca de sorvete (“ice cream stand”). Quadrinho 2: veio a moda do frozen yogurt com pouca gordura. Quadrinho 3: ele foi trocado pela febre dos smoothies, em uma loja de sucos de frutas. Quadrinho 4: os gostos ficam mais sofisticados (“until tastes go more upscale”), e abre um bar de kombucha com ares de bem-estar. Quadrinho 5: a loja é substituída por condomínios de luxo (“and finally, the shop is replaced by luxury condos”), e alguém comenta que gostaria muito de um sorvete.`,
    subItems: [
      { letter: 'a', prompt: 'Os quadrinhos numerados de 1 a 4 ilustram qual item apresentado no terceiro parágrafo do texto What is Gentrification? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Qual item apresentado no terceiro parágrafo do texto pode ser associado ao último quadrinho? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: “Culture and character”. Os quadrinhos mostram a mudança das ideias sobre o que é desejável e atraente: do sorvete simples ao frozen yogurt, ao smoothie e à kombucha, cada vez mais sofisticados.',
      'Item b: “Real estate markets”, que cita a construção de moradias de luxo (“new development of luxury housing”) e a conversão em condomínios. No último quadrinho, a loja dá lugar a condomínios de luxo. “Land use” também se justifica, porque o espaço comercial passa a ser moradia de alto padrão (“high-end housing”).',
    ],
    suggestedMinutes: 9,
  },
  {
    ...base, id: 'disc_unesp_2020_q36', topicId: 'ing_01', subject: 'Inglês',
    topic: 'Gentrification: tira de Garry Trudeau',
    prompt: 'Considere a tira de Garry Trudeau (www.theguardian.com), descrita aqui e reproduzida no caderno oficial, no link da fonte. Em um estúdio de rádio, a apresentadora pede que o Dr. Dan explique aos ouvintes o que é gentrificação.\n\nQuadrinhos 1 e 2: ele diz que um incorporador (“a developer”) “buys a dilapidated house in a depressed neighborhood” e continua: “He fixes it up and resells it to a young, middle-class couple. This encourages other ‘gentry’ to buy into the neighborhood.” Em pouco tempo, completa, há um ótimo mercado imobiliário onde antes não havia nenhum.\n\nQuadrinho 3: ela pergunta o que acontece com os inquilinos de baixa renda desalojados e se alguém se importa. Ele responde: “Sure, we do. These people are very important to the whole process!”\n\nQuadrinho 4: “They are?”, ela pergunta. “Of course. They move on to devalue other properties. Without them, the whole system falls apart.”\n\nResponda em português.',
    subItems: [
      { letter: 'a', prompt: 'De acordo com o Dr. Dan, como um incorporador imobiliário gentrifica uma área?' },
      { letter: 'b', prompt: 'A resposta do Dr. Dan no quarto quadrinho revela que ele se preocupa com o bem-estar dos moradores de baixa renda? Justifique sua resposta.' },
    ],
    modelAnswer: [
      'Item a: o incorporador compra uma casa deteriorada em um bairro decadente, reforma-a e a revende a um casal jovem de classe média. Isso estimula outras pessoas de renda mais alta a comprar imóveis ali, e logo surge um mercado imobiliário aquecido onde não havia nenhum.',
      'Item b: não. Para ele, esses moradores só importam porque são úteis ao negócio: expulsos, mudam-se para outros lugares e desvalorizam os imóveis de lá, que poderão ser comprados barato, recomeçando o ciclo. Sem eles, diz, o sistema desmorona. A preocupação é com o lucro, não com as pessoas, e daí vem a ironia da tira.',
    ],
    suggestedMinutes: 8,
  },
];

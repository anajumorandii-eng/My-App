// Discursivas do PISM (UFJF), Módulo III, caderno de Saúde, que é o da
// Medicina: 5 de Português e 5 de Biologia no 1º dia, 5 de Física e 5 de
// Química no 2º. Enunciados e respostas esperadas foram conferidos nos PDFs
// publicados pela Copese; as respostas-modelo são escritas pelo CRIVO.
//
// O caderno de Humanas, que é o do Direito, repete as quatro discursivas de
// Português do de Saúde; dele entram Literatura, Sociologia, Geografia,
// História e Filosofia, nos arquivos discursiveUfjfHumanas*.ts.
//
// Critérios e resposta moram no mesmo item porque a banca tem 140 questões de
// três itens: em arquivos separados, a ordem dos itens teria de ser mantida à
// mão em dois lugares.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';
import { y2021, y2022, y2023 } from './discursiveUfjf2021a2023';
import { h2021, h2022, h2023, h2024 } from './discursiveUfjfHumanas2021a2024';
import { h2025, h2026, h2027 } from './discursiveUfjfHumanas2025a2027';

const BOARD = 'UFJF / PISM';
const UPLOADS = 'https://www2.ufjf.br/copese/wp-content/uploads/sites/42/';

const CADERNOS: Record<number, [string, string]> = {
  2027: ['2026/12/Pism-3-Dia-1-Sa%C3%BAde.pdf', '2026/12/Pism-3-Dia-2-Saude.pdf'],
  2026: ['2025/12/Saude-dia-1.pdf', '2025/12/Saude-dia-2.pdf'],
  2025: ['2024/12/Pism-3-Saude-Dia-1.pdf', '2024/12/Pism-3-Saude-Dia-2.pdf'],
  2024: ['2023/12/PROVA-PISM-2024-DIA_1-M%C3%93DULO_III-Sa%C3%BAde.pdf', '2023/12/PROVA-PISM-2024-DIA_2-M%C3%93DULO_III-Saude.pdf'],
  // Em 2023 o caderno que vale é o da errata.
  2023: ['2022/12/ERRATA-PROVA-PISM-2023-DIA_1-M%C3%93DULO_III-Sa%C3%BAde.pdf', '2022/12/ERRATA-PROVA-PISM-2023-DIA_2-M%C3%93DULO_III-Saude-1.pdf'],
  2022: ['2022/02/PROVA-PISM-2022-DIA_1-M%C3%93DULO_III-Sa%C3%BAde.pdf', '2022/02/PROVA-PISM-2022-DIA_2-M%C3%93DULO_III-Sa%C3%BAde.pdf'],
  2021: ['2021/02/PROVA-PISM-2021-DIA_1-M%C3%93DULO_III-SA%C3%9ADE.pdf', '2021/02/PROVA-PISM-2021-DIA_2-M%C3%93DULO_III-SA%C3%9ADE.pdf'],
};

const CADERNOS_HUMANAS: Record<number, [string, string]> = {
  2027: ['2026/12/Pism-3-Dia-1-Humanas.pdf', '2026/12/Pism-3-Dia-2-Humanas.pdf'],
  2026: ['2025/12/Humanas-dia-1.pdf', '2025/12/Humanas-dia-2.pdf'],
  2025: ['2024/12/Pism-3-Humanas-Dia-1.pdf', '2024/12/Pism-3-Humanas-Dia-2.pdf'],
  2024: ['2023/12/PROVA-PISM-2024-DIA_1-M%C3%93DULO_III-Humanas.pdf', '2023/12/PROVA-PISM-2024-DIA_2-M%C3%93DULO_III-Humanas.pdf'],
  2023: ['2022/12/PROVA-PISM-2023-DIA_1-M%C3%93DULO_III-Humanas.pdf', '2022/12/PROVA-PISM-2023-DIA_2-M%C3%93DULO_III-Humanas-1.pdf'],
  2022: ['2022/02/PROVA-PISM-2022-DIA_1-M%C3%93DULO_III-Humanas.pdf', '2022/02/PROVA-PISM-2022-DIA_2-M%C3%93DULO_III-Humanas.pdf'],
  2021: ['2021/02/PROVA-PISM-2021-DIA_1-M%C3%93DULO_III-HUMANAS.pdf', '2021/02/PROVA-PISM-2021-DIA_2-M%C3%93DULO_III-HUMANAS.pdf'],
};

const MATERIAS = { p: 'Língua Portuguesa', b: 'Biologia', f: 'Física', q: 'Química' } as const;
const MATERIAS_HUMANAS: Record<string, string> = { lit: 'Literatura', soc: 'Sociologia', geo: 'Geografia', his: 'História', fil: 'Filosofia' };

/** Comando do item, resposta-modelo e o que o corretor confere. */
type Item = [prompt: string, answer: string, checks: string[]];
type Figura = [nome: string, alt: string];

export interface Entrada {
  code: string;
  topicId: string;
  topic: string;
  prompt: string;
  items: Item[];
  figures?: Figura[];
  note?: string;
}

// O gabarito de 2027 ainda pode mudar: a banca publicou as respostas antes da
// fase de recursos. Em 2024 e 2026 as versões finais tiveram correções.
const PRELIMINAR = 'Conferida com a resposta esperada preliminar da banca, publicada antes dos recursos.';

const SEM_FIGURA = 'A imagem original não foi reproduzida; a descrição entre colchetes traz o que é preciso para responder.';

const y2027: Entrada[] = [
  {
    code: 'p01', topicId: 'por_sintaxe', topic: 'Voz passiva e apagamento do agente',
    prompt: 'Texto 1: trechos da apresentação da campanha Voz Ativa | #MancheteSemViés, da ONU Mulheres Brasil (adaptado). O objetivo é “recolocar o agressor no centro da narrativa jornalística, evitando construções que apaguem autoria e reforcem a revitimização, como manchetes em voz passiva do tipo ‘mulher é morta’ ou ‘mulher é estuprada’”. A proposta “parte do entendimento de que a linguagem não é neutra” e de que, “ao ‘sumir’ com o sujeito da violência, a cobertura pode naturalizar o crime e deslocar simbolicamente o foco para a vítima”. [...] O material reconhece que a voz passiva é necessária em alguns casos, por exemplo quando o autor é desconhecido ou há restrições legais.\n\nManchetes de veículos jornalísticos:\n• “Estudante brasileira de medicina de 23 anos é morta no Paraguai.” (CNN Brasil, 27/04/26)\n• “Mulher é encontrada morta em córrego” (Brasil Urgente, 06/07/2023)\n• “No Brasil, uma mulher é morta a cada duas horas vítima da violência” (Jornal Nacional, 8/03/2019)',
    items: [[
      'Indique a crítica central apresentada no documento da ONU e analise de que maneira a estrutura linguística predominante nas manchetes acima se relaciona a essa crítica.',
      'A crítica central é que a linguagem não é neutra: quando a notícia omite quem cometeu a violência, ela tira o agressor de cena, naturaliza o crime e concentra a atenção na vítima. As três manchetes fazem isso pela sintaxe. Todas usam a voz passiva (“é morta”, “é encontrada morta”) sem o agente da passiva: a mulher, que sofreu a ação, ocupa a posição de sujeito, e ninguém aparece como autor. O leitor fica sabendo que houve uma morte, mas não que alguém matou. São, portanto, exemplos exatos da construção que a campanha pede para evitar.',
      ['A linguagem não é neutra; omitir o agressor naturaliza a violência ou põe o foco na vítima.', 'As manchetes estão na voz passiva.', 'O agente (autor da violência) não aparece em nenhuma delas.'],
    ]],
  },
  {
    code: 'p02', topicId: 'por_sintaxe', topic: 'Transposição de voz passiva para ativa',
    prompt: 'Releia as duas primeiras manchetes, agora com a linha de apoio.\n\nEstudante brasileira de medicina de 23 anos é morta no Paraguai\nNamorado, o maranhense Vitor Rangel Aguiar, de 27 anos, também é estudante de medicina e procurado como suspeito do crime (CNN Brasil, 27/04/26).\n\nMulher é encontrada morta em córrego\nPolícia investiga caso de feminicídio em Parelheiros, na zona sul de São Paulo. Uma mulher foi encontrada morta dentro de um córrego (Brasil Urgente, 06/07/2023).\n\n[A campanha Voz Ativa, da ONU Mulheres Brasil, propõe que as manchetes nomeiem o agressor e evitem a voz passiva que apaga a autoria da violência.]',
    items: [[
      'Partindo da informação de que os textos que se seguem às manchetes reportam casos de violência causada por homens, reescreva as duas manchetes acima (em negrito), modificando sua estrutura linguística, de modo a atender à proposta da campanha da ONU Mulheres Brasil.',
      '1) Homem mata estudante brasileira de medicina de 23 anos no Paraguai. 2) Homem mata mulher e abandona o corpo em córrego na zona sul de São Paulo. Nas duas, o agressor passa a ser o sujeito, o verbo vai para a voz ativa (“mata”) e a vítima passa a objeto direto. Na primeira, também se pode escrever “Namorado mata estudante…”, já que a questão manda tratar o caso como violência causada por homem.',
      ['As duas manchetes estão na voz ativa.', 'O agressor (homem, namorado) é o sujeito das duas.', 'A vítima passa a objeto e a informação principal é mantida.'],
    ]],
    note: 'No enunciado, a pessoa citada na primeira notícia é apenas suspeita. A resposta-modelo usa “homem”, sem repetir o nome, porque fora da prova a manchete real dependeria de confirmação.',
  },
  {
    code: 'p03', topicId: 'por_sintaxe', topic: 'Agente da passiva e efeito de sentido',
    prompt: 'Leia a seguinte manchete.\n\n“Vídeo: mulher é perseguida e atropelada por ex-namorado em SP” (CNN Brasil, 16/04/2026).\n\nO texto da campanha da ONU Mulheres Brasil considera que “a linguagem não é neutra” e que certas construções podem “apagar a autoria” e “naturalizar a violência”. [A campanha propõe pôr o agressor no centro da narrativa e evitar manchetes em voz passiva.]',
    items: [[
      'Com base nessa afirmação e na manchete lida, responda: a presença do agente da ação (“por ex-namorado”) é suficiente para atender às diretrizes defendidas pela campanha da ONU? Justifique sua resposta.',
      'Não. O agente da passiva informa quem cometeu a violência, o que já é melhor do que omiti-lo, mas a manchete continua na voz passiva: a mulher é o sujeito e o foco da frase, e o ex-namorado fica no fim, como um termo que poderia ser retirado sem prejuízo gramatical. A campanha quer o agressor no centro da narrativa, e isso pede a voz ativa: “Ex-namorado persegue e atropela mulher em SP”.',
      ['Responde que não é suficiente.', 'A frase continua na voz passiva, com a vítima em destaque.', 'A diretriz pede o agressor como sujeito, na voz ativa.'],
    ]],
  },
  {
    code: 'p04', topicId: 'por_texto', topic: 'Expressão idiomática e ironia em miniconto',
    prompt: 'Texto 2: miniconto n.º 64, de Maria Pereira de Albuquerque, em Os cem menores contos brasileiros do século (org. Marcelino Freire, 2004).\n\n— Mulher, como estás gorda!\n— É… tô comendo o pão que o Diabo amassou.\n\nA autora utiliza uma conhecida expressão idiomática da língua portuguesa que, no contexto do miniconto, produz um efeito irônico a respeito de uma relevante problemática social.',
    items: [[
      'Escreva um pequeno texto explicando qual é a problemática social subentendida no contexto do miniconto e como ela se relaciona à expressão idiomática utilizada.',
      'O miniconto trata da cobrança estética sobre as mulheres: antes de qualquer outra pergunta, a primeira fala avalia o corpo da interlocutora. A resposta joga com dois sentidos. “Comer o pão que o diabo amassou” é passar por grande sofrimento; ao lado de “como estás gorda”, porém, “comer pão” recupera o sentido literal e parece explicar o ganho de peso. A ironia nasce daí: quem comenta enxerga só a gordura, e a resposta revela que por trás dela há uma vida difícil, que o comentário ignorou e ainda agrava.',
      ['Problemática: imposição de padrão estético ou cobrança sobre o corpo da mulher.', 'Sentido idiomático: passar por sofrimento.', 'Sentido literal reativado: comer e engordar, o que produz a ironia ou ambiguidade.'],
    ]],
  },
  {
    code: 'p05', topicId: 'por_texto', topic: 'Polissemia do verbo ligar e registro coloquial',
    prompt: 'Texto 3. [Postagem do Ministério das Mulheres no Instagram, de fevereiro de 2026, em campanha contra a violência e o feminicídio durante o carnaval. Em letras grandes: “Não é exagero. Não é mimimi. É violência. E tem lei pra isso.” No canto inferior: “Se liga ou eu ligo 180”, com o selo do Ligue 180. Na legenda: “Violência não é um problema individual. Quem presencia pode e deve agir com segurança...”]\n\nO texto emprega expressões pertencentes a diferentes registros de formalidade e informalidade da língua portuguesa, fazendo uso também de expressões polissêmicas e coloquiais.',
    items: [[
      'Considerando o enunciado “Se liga ou eu ligo 180” e a postagem, redija um pequeno texto em que você: explica os diferentes sentidos do verbo contido no enunciado; indica qual desses sentidos é próprio de um registro mais coloquial da língua portuguesa; retira da postagem outra expressão que revela um uso informal da língua portuguesa.',
      'O verbo “ligar” aparece com dois sentidos. Em “eu ligo 180”, significa telefonar, no caso para a central que recebe denúncias de violência contra a mulher. Em “se liga”, significa prestar atenção, ficar esperto, e é um aviso ao possível agressor: ou muda de atitude, ou será denunciado. O segundo sentido é o mais coloquial. Outra marca de informalidade na postagem é “mimimi”, gíria para reclamação sem motivo; também serviria “tem lei pra isso”, pela contração “pra”.',
      ['“Ligo”: telefonar.', '“Se liga”: prestar atenção, ficar atento.', 'O sentido coloquial é o de “se liga”.', 'Outra expressão informal da postagem: “mimimi” ou “tem lei pra isso”.'],
    ]],
    note: SEM_FIGURA,
  },
  {
    code: 'b01', topicId: 'bio_genetica', topic: 'Fenilcetonúria e herança autossômica recessiva',
    prompt: 'O teste do pezinho é realizado para verificar uma série de alterações em recém-nascidos. Uma destas alterações refere-se à fenilcetonúria (PKU), que reduz drasticamente a capacidade enzimática de as pessoas afetadas metabolizarem o aminoácido fenilalanina. Um homem e uma mulher fenotipicamente normais tiveram um filho homem diagnosticado com PKU.\n\nSobre o padrão de herança do gene acima, responda.',
    items: [
      ['Qual é o padrão de herança do gene citado?', 'Autossômica recessiva. Os pais são normais e tiveram um filho afetado; logo, o alelo da doença estava presente nos dois sem se manifestar, e o filho é homozigoto recessivo (aa). A PKU se deve a um gene autossômico, e por isso atinge homens e mulheres na mesma proporção.', ['Herança autossômica.', 'Alelo da PKU recessivo (doença em homozigose, aa).']],
      ['Quantos tipos de RNAm maduro para esse gene são encontrados nas células dos pais? Justifique sua resposta.', 'Dois. Os pais são heterozigotos (Aa), e os dois alelos são transcritos: do alelo A sai o RNAm da enzima funcional, e do alelo a sai um RNAm com a mutação, que leva a uma enzima deficiente. O fenótipo é normal porque a enzima produzida a partir de A basta para metabolizar a fenilalanina.', ['Dois tipos de RNAm.', 'Os pais são heterozigotos (Aa).', 'Cada alelo é transcrito em seu próprio RNAm.']],
      ['Qual a probabilidade de o casal ter uma filha com PKU?', 'Do cruzamento Aa × Aa, a chance de aa é 1/4. A chance de nascer menina é 1/2. Como os eventos são independentes: 1/4 × 1/2 = 1/8 (12,5%).', ['1/4 de ser afetada.', '1/2 de ser menina.', 'Resultado: 1/8 (12,5%).']],
    ],
  },
  {
    code: 'b02', topicId: 'bio_genetica', topic: 'DNA mitocondrial e ancestralidade brasileira',
    prompt: 'O uso de marcadores genéticos vem ajudando a resolver problemas de paternidade e criminais. Além disso, é usado para resolver questões sobre padrões étnicos. No Brasil, um grupo de pesquisadores mostrou que o DNA do brasileiro é fruto de grande diversidade genética. Isso se deve ao fato de o país ter recebido grandes levas de migrantes, mas também mostrou muito de material genético fruto de estupro de mulheres dos povos originários pela presença de marcadores de DNA mitocondrial.\n\nSobre o padrão genético descrito acima, responda.',
    items: [
      ['Existe DNA mitocondrial apenas nas células de mulheres? Justifique sua resposta.', 'Não. Homens e mulheres têm mitocôndrias em suas células, e cada mitocôndria tem DNA próprio. O que difere é a transmissão: o DNA mitocondrial de todos os filhos, de qualquer sexo, vem da mãe.', ['Não: homens e mulheres têm DNA mitocondrial.', 'As mitocôndrias são herdadas da mãe.']],
      ['Por que o DNA mitocondrial consegue mostrar grande presença de DNA de mulheres oriundas dos povos originários?', 'Porque ele é herdado só pela linhagem materna. Na fecundação, as mitocôndrias do zigoto vêm do ovócito, e as do espermatozoide não são transmitidas. Sem recombinação com DNA paterno, a sequência passa de mãe para filhos quase sem mudança, geração após geração. Um marcador mitocondrial típico dos povos originários em um brasileiro de hoje indica, portanto, que a linha de mães dessa pessoa chega a uma mulher indígena, mesmo que os outros ancestrais sejam europeus ou africanos.', ['Herança exclusivamente materna.', 'As mitocôndrias do espermatozoide não são transmitidas.', 'O marcador permite rastrear a linhagem de mães até mulheres indígenas.']],
      ['Por que é possível encontrar DNA de origem nativa e de países africanos e europeus num mesmo genoma?', 'Porque a população se miscigenou por muitas gerações. O genoma nuclear de cada pessoa recebe metade do pai e metade da mãe, e na meiose os cromossomos homólogos se separam ao acaso e trocam trechos (crossing-over). A cada geração formam-se novas combinações, e o mesmo genoma acumula segmentos vindos de ancestrais indígenas, africanos e europeus.', ['Miscigenação entre as populações.', 'Segregação ao acaso e recombinação na meiose.', 'As combinações se somam ao longo das gerações.']],
    ],
  },
  {
    code: 'b03', topicId: 'bio_ecologia', topic: 'Terras raras, cadeia alimentar e biomagnificação',
    prompt: 'Os elementos de terras raras (ETRs) são um grupo de 17 elementos minerais com potencial efeito bioacumulador e contaminante em ambientes aquáticos em função dos rejeitos da mineração que podem conter metais tóxicos e elementos radioativos, facilmente carreados para cursos d’água, chegando até os ambientes marinhos. Estudos têm demonstrado que alguns desses elementos reduzem o número de descendentes após cada geração na população da pulga-d’água (Daphnia magna), um microcrustáceo do zooplâncton. Ele se alimenta do fitoplâncton e é um dos principais recursos alimentares para peixes carnívoros, base alimentar de pescadores que vivem próximos desses ambientes.\n\nCom relação aos impactos relacionados à atividade extrativista de terras raras, responda.',
    items: [
      ['Identifique e explique o que acontece com a densidade populacional do fitoplâncton e dos peixes carnívoros se a população de pulga-d’água sofrer um declínio drástico devido à contaminação pelos elementos de terras raras.', 'O fitoplâncton tende a aumentar, porque diminui o consumo por seu predador, a pulga-d’água. Os peixes carnívoros tendem a diminuir, porque perdem um de seus principais alimentos.', ['Fitoplâncton aumenta: menos consumo pela pulga-d’água.', 'Peixes diminuem: menos alimento.']],
      ['Considerando o fenômeno de biomagnificação trófica, qual nível trófico da cadeia mencionada apresentará a maior concentração de elementos de terras raras e por quê?', 'O dos pescadores, último nível da cadeia (consumidores terciários): fitoplâncton → pulga-d’água → peixes → pescadores. Os ETRs se acumulam no organismo e são pouco eliminados. Como cada consumidor ingere grande quantidade de biomassa do nível anterior, com o contaminante que ela contém, a concentração cresce a cada nível e é maior no topo.', ['Pescadores, no topo da cadeia.', 'O contaminante se acumula e não é eliminado, aumentando a cada nível trófico.']],
      ['Considerando os conceitos de potencial biótico, o que acontece com a taxa de crescimento da população de pulga-d’água se a taxa de mortalidade exceder a taxa de nascimento e as taxas de imigração e de emigração forem zero? Justifique sua resposta.', 'A taxa de crescimento fica negativa e a população diminui. O crescimento é (nascimentos + imigração) − (mortes + emigração). Com imigração e emigração iguais a zero, restam nascimentos − mortes, que é um número negativo quando as mortes superam os nascimentos. Nesse caso, a resistência do meio, com a contaminação, impede que o potencial biótico da espécie se realize.', ['Taxa de crescimento negativa (população diminui).', 'Sem migração, o saldo depende só de nascimentos menos mortes.']],
    ],
  },
  {
    code: 'b04', topicId: 'bio_ecologia', topic: 'Caatinga: nicho, população e ecossistema',
    prompt: 'A Caatinga é um dos biomas mais emblemáticos e importantes do Brasil, localizado predominantemente no Nordeste, e tem sido fortemente afetada pelas mudanças climáticas. O aumento das temperaturas, as secas prolongadas e as chuvas torrenciais estão acelerando a degradação do solo, a perda da biodiversidade e a ameaça crescente da desertificação na Caatinga. Alterações vêm sendo observadas em diferentes aspectos, como a redução de árvores (espécies lenhosas) e sua substituição por uma vegetação de menor porte (principalmente gramíneas), comprometendo a capacidade do bioma de reter carbono, o que contribui para o agravamento do aquecimento global. Além disso, mamíferos como o tatu-bola (Tolypeutes tricinctus) e o guariba-da-caatinga (Alouata ululata) enfrentam o risco de extinção, pois não conseguem migrar para outras regiões devido à falta de conectividade entre os fragmentos de habitat. Com a perda da vegetação e o aumento das secas, esses animais perdem suas fontes de alimento e abrigo, além de enfrentarem dificuldades de encontrar água. (Associação Caatinga, adaptado.)\n\nEmpregando as informações contidas exclusivamente no texto anterior, responda.',
    items: [
      ['Identifique e retire do texto exemplos que conceituam corretamente os termos: nicho ecológico, população biológica e fatores abióticos.', 'Nicho ecológico: “fontes de alimento e abrigo” dos mamíferos, isto é, os recursos que a espécie usa e o modo como vive. População biológica: o conjunto de tatus-bola (Tolypeutes tricinctus) ou o de guaribas-da-caatinga (Alouata ululata), indivíduos da mesma espécie na mesma área. Fatores abióticos: temperatura, água (secas e chuvas) e solo.', ['Nicho: fontes de alimento e abrigo.', 'População: tatu-bola ou guariba-da-caatinga.', 'Fatores abióticos: temperatura, água (seca, chuva) ou solo.']],
      ['Cite duas características morfológicas que caracterizam a vegetação presente no Bioma Caatinga.', 'Folhas reduzidas ou transformadas em espinhos, que diminuem a perda de água por transpiração, e caules suculentos, com tecido que armazena água. Também valem cutícula espessa e impermeável e raízes superficiais e extensas, que absorvem a chuva rapidamente.', ['Duas entre: folhas em espinhos ou reduzidas, caule ou folha suculenta, cutícula espessa, raízes superficiais, xeromorfismo.']],
      ['Quais informações do texto caracterizariam o conceito de ecossistema?', 'As que mostram seres vivos interagindo com o meio físico. No texto, a comunidade é formada pelas árvores, gramíneas e mamíferos (fatores bióticos), e o meio físico, por temperatura, chuva, seca e solo (abióticos). A relação aparece quando a seca reduz a vegetação e, com isso, os animais perdem alimento, abrigo e água.', ['Fatores bióticos: plantas e animais.', 'Fatores abióticos: clima, água ou solo.', 'Interação entre os dois.']],
    ],
    note: 'O item b pede características que o texto não traz, apesar do “exclusivamente” do comando; a banca aceitou o conhecimento sobre plantas xeromórficas.',
  },
  {
    code: 'b05', topicId: 'bio_fisio_animal', topic: 'Hormônios femininos e climatério',
    prompt: 'Alterações hormonais acompanham as mulheres ao longo de toda a vida. Em algumas fases isso se torna mais intenso. Como se sabe, a menarca (primeira menstruação) marca o início da idade reprodutiva da mulher, que se estende até a menopausa, o último sangramento menstrual. Durante toda essa fase reprodutiva, o corpo da mulher produz os hormônios sexuais, que são responsáveis pelo desenvolvimento das características sexuais femininas, entre tantas outras funções. Durante o climatério, já no fim dessa fase reprodutiva, ocorrem alterações hormonais significativas. Elas são ocasionadas pela queda na produção de determinados hormônios [...]. As alterações hormonais podem provocar ondas de calor, cansaço muscular, palpitações no coração, suor noturno, etc. (poisebrasil.com.br, adaptado.)\n\nSobre os hormônios femininos, responda.',
    items: [
      ['Quais são os dois principais hormônios reprodutivos femininos que têm sua produção diminuída durante o climatério?', 'Estrogênio (estrógenos) e progesterona, produzidos pelos ovários. A produção cai porque os folículos ovarianos se esgotam.', ['Estrogênio.', 'Progesterona.']],
      ['Indique uma ação principal que cada hormônio que você citou na letra A realiza no organismo feminino durante a idade reprodutiva.', 'Estrogênio: desenvolve as características sexuais secundárias, como mamas e distribuição de gordura, e faz o endométrio proliferar na primeira metade do ciclo. Progesterona: deixa o endométrio espesso e secretor, pronto para receber o embrião, e o mantém no início da gravidez.', ['Estrogênio: caracteres sexuais secundários, amadurecimento dos órgãos sexuais ou proliferação do endométrio.', 'Progesterona: preparo ou manutenção do endométrio para a gravidez, ou desenvolvimento das glândulas mamárias.']],
      ['Qual é o hormônio que estimula a produção de leite no organismo feminino?', 'A prolactina, secretada pela adeno-hipófise. A ocitocina atua em outra etapa: provoca a ejeção do leite, e não a produção.', ['Prolactina.']],
    ],
  },
  {
    code: 'f01', topicId: 'fis_eletromagnetismo', topic: 'Campo magnético do solenoide',
    prompt: 'Considere um solenoide disposto na horizontal, e operando no vácuo, com N espiras. O solenoide, cujo fio condutor foi enrolado da esquerda para a direita em sentido horário, é alimentado por uma bateria onde o terminal negativo é conectado à extremidade esquerda, e o terminal positivo é conectado à extremidade direita, como mostra a figura. [Nos trechos de fio que passam pela frente do cilindro, o fio liga a parte de baixo, à esquerda, à parte de cima, à direita. O fio da direita sobe da bateria e passa por trás do cilindro.]',
    figures: [['f01', 'Solenoide horizontal em torno de um cilindro cinza, com a extremidade esquerda ligada ao polo negativo da bateria e a direita ligada ao polo positivo.']],
    items: [
      ['Refaça a figura do enunciado e esboce sobre ela as linhas de indução do campo magnético esperadas no interior do solenoide para essa configuração.', 'No interior, as linhas são retas paralelas ao eixo, igualmente espaçadas e orientadas da esquerda para a direita. O sentido sai da regra da mão direita: a corrente deixa o polo positivo, entra pela extremidade direita e desce pela frente das espiras. Com os dedos da mão direita acompanhando esse giro, o polegar aponta para a direita.', ['Linhas paralelas ao eixo, dentro do solenoide.', 'Linhas igualmente espaçadas (campo uniforme).', 'Sentido da esquerda para a direita.']],
      ['Se o número de espiras duplicar, o que acontece com o módulo do campo magnético? Justifique.', 'O módulo dobra. No solenoide, B = μ₀·N·i/L: com a mesma corrente e o mesmo comprimento, B é diretamente proporcional ao número de espiras.', ['O campo dobra.', 'B é diretamente proporcional a N (B = μ₀Ni/L).']],
      ['Considerando que tal sistema funciona como um ímã, indique em que lado do solenoide se encontra o polo norte. Justifique em termos das linhas de indução.', 'No lado direito. Fora de um ímã, as linhas de indução saem do polo norte e entram no polo sul. Como, dentro do solenoide, elas vão da esquerda para a direita, saem pela extremidade direita, que é o norte, e voltam por fora até a esquerda, que é o sul.', ['Polo norte à direita.', 'As linhas saem do norte e entram no sul.']],
    ],
    note: 'O item b supõe corrente e comprimento constantes, o que o enunciado não diz. Se as espiras a mais aumentassem o fio e a resistência, a corrente cairia.',
  },
  {
    code: 'f02', topicId: 'fis_eletrostatica', topic: 'Trabalho da força elétrica e energia cinética',
    prompt: 'Uma carga puntiforme de massa 3 × 10⁻²⁰ kg e carga 4 × 10⁻⁹ C é abandonada num ponto A, onde o potencial elétrico é de 30 V. Sob ação exclusiva do campo elétrico, ela se desloca até um ponto B, onde o potencial elétrico é de −30 V.',
    items: [
      ['Calcule o trabalho realizado pelo campo elétrico sobre a carga.', 'τ = q·(V_A − V_B) = 4 × 10⁻⁹ × [30 − (−30)] = 4 × 10⁻⁹ × 60 = 2,4 × 10⁻⁷ J (240 nJ). O trabalho é positivo: a carga positiva vai espontaneamente para o menor potencial.', ['Usa τ = q(V_A − V_B).', 'Diferença de potencial de 60 V.', 'τ = 2,4 × 10⁻⁷ J (240 nJ).']],
      ['Calcule a velocidade da carga no ponto B devido ao trabalho realizado sobre a carga.', 'A carga parte do repouso, e só a força elétrica realiza trabalho; então τ = m·v²/2. Logo v² = 2 × 2,4 × 10⁻⁷ / (3 × 10⁻²⁰) = 1,6 × 10¹³ e v = 4 × 10⁶ m/s.', ['Usa o teorema da energia cinética, com velocidade inicial nula.', 'v² = 1,6 × 10¹³ m²/s².', 'v = 4 × 10⁶ m/s.']],
    ],
  },
  {
    code: 'f03', topicId: 'fis_eletrostatica', topic: 'Campo e potencial de esfera condutora',
    prompt: 'Um condutor esférico de raio R encontra-se em uma região no vácuo e possui carga Q. Sobre esse sistema físico, esboce o gráfico da intensidade:',
    items: [
      ['do campo elétrico em função da distância ao centro da esfera. Inclua nomes e unidades nos eixos e indique o valor máximo do módulo do campo elétrico no gráfico.', 'Eixo horizontal: distância d ao centro (m). Eixo vertical: módulo do campo E (N/C). De d = 0 até a superfície, E = 0, porque a carga em excesso fica na superfície do condutor em equilíbrio. Em d = R, a curva salta para o valor máximo, E = k₀·|Q|/R². Para d > R, E = k₀·|Q|/d²: curva decrescente, com o inverso do quadrado da distância, que se aproxima de zero.', ['Eixos nomeados com unidades: d (m) e E (N/C ou V/m).', 'E = 0 no interior.', 'Máximo k₀|Q|/R² na superfície.', 'Queda com 1/d² fora da esfera.']],
      ['do potencial elétrico em função da distância ao centro da esfera. Inclua os nomes e as unidades nos eixos e indique o valor máximo do potencial no gráfico.', 'Eixo horizontal: distância d ao centro (m). Eixo vertical: potencial V (V). De d = 0 a d = R, o potencial é constante e máximo, V = k₀·Q/R, pois não há campo no interior. Para d > R, V = k₀·Q/d: curva que parte desse valor, sem salto, e cai com o inverso da distância, tendendo a zero. O gráfico vale para Q > 0; com Q negativa, o potencial seria negativo.', ['Eixos nomeados com unidades: d (m) e V (V).', 'Potencial constante no interior.', 'Valor máximo k₀Q/R.', 'Queda com 1/d fora da esfera, sem salto na superfície.']],
    ],
  },
  {
    code: 'f04', topicId: 'fis_eletromagnetismo', topic: 'Partícula carregada em campo magnético uniforme',
    prompt: 'Uma partícula com carga q = 2 µC e massa m = 1 × 10⁻⁷ kg penetra, através de um orifício P contido no plano XY, em uma região onde há um campo magnético uniforme de intensidade 4 T. O campo magnético aponta para dentro do plano da página. Inicialmente, a partícula se desloca de baixo para cima com velocidade v = 24 m/s, como mostra a figura. Calcule o que se pede. [O orifício P fica em uma linha horizontal que limita a região do campo por baixo. O eixo x aponta para a direita e o eixo y, para cima.]',
    figures: [['f04', 'Partícula positiva no orifício P de uma linha horizontal, com velocidade para cima, entrando em uma região marcada com “x”, que indica campo magnético para dentro da página.']],
    items: [
      ['Refaça a figura do enunciado e esboce sobre ela a trajetória da partícula após ter entrado na região com campo magnético.', 'A trajetória é uma semicircunferência para a esquerda de P: a partícula sobe, curva para a esquerda no sentido anti-horário e volta à linha horizontal à esquerda do orifício. Pela regra da mão, com v para cima e B entrando na página, a força sobre uma carga positiva aponta para a esquerda no instante inicial. Como ela é sempre perpendicular à velocidade, o movimento é circular e uniforme.', ['Arco de circunferência (semicircunferência) que começa em P.', 'Curva para a esquerda.', 'Termina na linha horizontal, à esquerda de P.']],
      ['Calcule o módulo da força magnética que atua sobre a partícula.', 'A velocidade é perpendicular ao campo: F = q·v·B = 2 × 10⁻⁶ × 24 × 4 = 1,92 × 10⁻⁴ N.', ['Usa F = qvB.', 'F = 1,92 × 10⁻⁴ N (192 × 10⁻⁶ N).']],
      ['Calcule o diâmetro da trajetória descrita pela partícula.', 'A força magnética é a resultante centrípeta: q·v·B = m·v²/R, logo R = m·v/(q·B) = (1 × 10⁻⁷ × 24)/(2 × 10⁻⁶ × 4) = 0,3 m. O diâmetro é 2R = 0,6 m.', ['Iguala força magnética e resultante centrípeta.', 'R = 0,3 m.', 'Diâmetro de 0,6 m.']],
    ],
  },
  {
    code: 'f05', topicId: 'fis_fisica_moderna', topic: 'Átomo de Bohr e fóton emitido',
    prompt: 'O modelo atômico de Bohr, proposto em 1913, permitiu determinar níveis de energia no átomo de hidrogênio usando teoria clássica. Nesse modelo, os elétrons se movem em órbitas circulares e os níveis de energia, denominados estados estacionários, são dados por Eₙ = −13,6/n² eV, onde n = 1, 2, 3, ... são números quânticos. Para o átomo de hidrogênio, calcule o que se pede.\n\nDados: constante de Planck h = 6,63 × 10⁻³⁴ J·s; velocidade da luz c = 3 × 10⁸ m/s; 1 eV = 1,6 × 10⁻¹⁹ J.',
    items: [
      ['Calcule a energia do fóton emitido quando há uma transição do terceiro estado excitado para o estado fundamental.', 'O estado fundamental é n = 1; o terceiro excitado é n = 4. E₄ = −13,6/16 = −0,85 eV e E₁ = −13,6 eV. A energia do fóton é a diferença: −0,85 − (−13,6) = 12,75 eV, ou 12,75 × 1,6 × 10⁻¹⁹ = 2,04 × 10⁻¹⁸ J.', ['Terceiro estado excitado é n = 4.', 'E₄ = −0,85 eV.', 'Energia do fóton: 12,75 eV (2,04 × 10⁻¹⁸ J).']],
      ['Calcule o comprimento de onda do fóton emitido.', 'E = h·c/λ, logo λ = h·c/E = (6,63 × 10⁻³⁴ × 3 × 10⁸)/(2,04 × 10⁻¹⁸) ≈ 9,75 × 10⁻⁸ m, cerca de 97,5 nm, no ultravioleta.', ['Usa E = hc/λ com a energia em joules.', 'λ ≈ 9,7 × 10⁻⁸ m.']],
    ],
  },
  {
    code: 'q01', topicId: 'qui_polaridade_geometria', topic: 'Interações intermoleculares: etanol e hexano',
    prompt: 'Considere os compostos orgânicos etanol (C₂H₆O) e hexano (C₆H₁₄). Ambos são líquidos em temperatura ambiente e amplamente usados como solventes. Com base nas interações intermoleculares presentes em cada substância, responda ao que se pede.',
    items: [
      ['Por que o etanol é completamente miscível em água, enquanto o hexano não é miscível?', 'O etanol tem o grupo —OH, polar, que forma ligações de hidrogênio com a água; como sua cadeia é curta, essa parte predomina e os dois se misturam em qualquer proporção. O hexano é apolar e interage apenas por forças de dispersão, que não compensam o rompimento das ligações de hidrogênio entre as moléculas de água. Por isso não se mistura.', ['Etanol: polar, faz ligações de hidrogênio com a água.', 'Hexano: apolar, sem interação forte com a água.']],
      ['Etanol e hexano são miscíveis entre si? Justifique sua resposta.', 'Sim. O etanol também tem uma parte apolar, a cadeia CH₃CH₂—, que interage com o hexano por forças de dispersão de London. Por ter uma parte polar e outra apolar, ele se mistura tanto com a água quanto com o hexano.', ['Sim, são miscíveis.', 'A cadeia carbônica apolar do etanol interage com o hexano.']],
      ['Qual desses compostos deve ter o maior ponto de ebulição? Explique essa diferença.', 'O etanol. Suas moléculas se unem por ligações de hidrogênio, mais fortes que as forças de dispersão de London entre as moléculas de hexano, e é preciso mais energia para separá-las. A diferença é pequena (cerca de 78 °C contra 69 °C) porque o hexano tem massa molar maior, o que reforça suas forças de London.', ['Etanol.', 'Ligações de hidrogênio são mais fortes que forças de London.']],
    ],
  },
  {
    code: 'q02', topicId: 'qui_equilibrio', topic: 'Força de ácidos e efeito do íon comum',
    prompt: 'Considere o ácido fluorídrico (HF, Ka = 6,8 × 10⁻⁴ em 25 °C) e o ácido cianídrico (HCN, Ka = 7,2 × 10⁻¹⁰ em 25 °C), ambos fracos em solução aquosa, e responda ao que se pede.',
    items: [
      ['Escreva a equação de ionização de ambos os ácidos em água, representando corretamente o papel da água no processo.', 'HF(aq) + H₂O(l) ⇌ F⁻(aq) + H₃O⁺(aq)\nHCN(aq) + H₂O(l) ⇌ CN⁻(aq) + H₃O⁺(aq)\nNas duas, a água recebe o próton e atua como base de Brönsted-Lowry. A seta dupla indica que a ionização é parcial.', ['HF + H₂O ⇌ F⁻ + H₃O⁺.', 'HCN + H₂O ⇌ CN⁻ + H₃O⁺.', 'Água como receptora de H⁺, com dupla seta.']],
      ['Com base nos valores de Ka, compare a força relativa desses ácidos e indique qual deles apresenta o maior grau de ionização em solução. Justifique sua resposta.', 'O HF é o mais forte. Seu Ka (6,8 × 10⁻⁴) é quase um milhão de vezes maior que o do HCN (7,2 × 10⁻¹⁰), e um Ka maior significa equilíbrio mais deslocado para os íons. Em soluções de mesma concentração, o HF tem, portanto, o maior grau de ionização.', ['HF é o mais forte e o mais ionizado.', 'Justifica pelo maior valor de Ka.']],
      ['Considere uma solução aquosa de HF em equilíbrio. Indique o sentido do deslocamento se houver adição de fluoreto de sódio (NaF) sobre esse equilíbrio. Justifique com base no princípio de Le Chatelier.', 'Desloca-se para a esquerda, no sentido dos reagentes. O NaF se dissocia e aumenta a concentração de F⁻, que já participa do equilíbrio (íon comum). O sistema consome parte desse F⁻, que se combina com H₃O⁺ e forma HF, e a ionização do ácido diminui.', ['Para a esquerda (reagentes).', 'O NaF aumenta a concentração de F⁻.', 'O sistema responde consumindo F⁻.']],
    ],
  },
  {
    code: 'q03', topicId: 'qui_cinetica', topic: 'Catalisador na hidrogenação de gorduras',
    prompt: 'As margarinas (gorduras saturadas) são formadas por reações de hidrogenação catalítica, como a que está representada na equação química abaixo:\n\nR–CH=CH–R’(l) + H₂(g) → R–CH₂–CH₂–R’(s)\n\nNessa reação de hidrogenação catalítica, o níquel (Ni), que é um metal, atua como catalisador, que ajuda na quebra de ligações químicas.\n\nSobre a reação apresentada, responda ao que se pede.',
    items: [
      ['O níquel atua na quebra de qual ligação química na reação de hidrogenação catalítica?', 'Na ligação H–H do gás hidrogênio (H₂). A molécula fica presa à superfície do metal e se separa em átomos de hidrogênio, que depois se ligam aos carbonos da dupla.', ['Ligação H–H do H₂.']],
      ['Como o catalisador ajuda na quebra da ligação química?', 'Ele oferece outro caminho para a reação, com menor energia de ativação. As moléculas ficam presas na superfície do níquel, o que enfraquece a ligação H–H. O catalisador não é consumido nem altera a variação de entalpia.', ['Diminui a energia de ativação.']],
      ['Cite uma vantagem industrial do uso de catalisadores.', 'A reação fica mais rápida: produz-se mais em menos tempo. Também seria possível citar a operação em temperatura e pressão menores, com economia de energia, e o reaproveitamento do catalisador.', ['Aumento da velocidade ou da produção por tempo, ou menor gasto de energia.']],
    ],
  },
  {
    code: 'q04', topicId: 'qui_inorganica', topic: 'Óxidos de enxofre e chuva ácida',
    prompt: 'A chuva normalmente possui um caráter ácido, com um pH de aproximadamente 5,6. Entretanto, em locais com excesso de emissões de compostos contendo óxidos de nitrogênio e enxofre, pode ocorrer a chuva ácida, com pH abaixo de 5.',
    items: [
      ['O dióxido de enxofre pode ser emitido pela queima de combustíveis fósseis e causar a chuva ácida. Dê a fórmula estrutural desse óxido.', 'SO₂: um átomo de enxofre no centro, com um par de elétrons livre, ligado a dois oxigênios, em geometria angular. Pode ser representado com uma ligação dupla e uma simples (coordenada), O=S→O, em ressonância, ou com duas duplas, O=S=O, desde que apareçam o par livre e o ângulo.', ['Enxofre central ligado aos dois oxigênios.', 'Geometria angular, com par de elétrons livre no enxofre.']],
      ['Indique pelo menos 2 sugestões de como evitar a chuva ácida.', 'Trocar combustíveis fósseis por fontes limpas, como solar e eólica, e instalar filtros ou lavadores de gases nas chaminés das indústrias. Também valem o transporte coletivo e elétrico, a retirada do enxofre dos combustíveis e uma fiscalização mais rigorosa das emissões.', ['Duas medidas que reduzam a emissão de óxidos de enxofre ou de nitrogênio.']],
      ['Para formar a chuva ácida, o dióxido de enxofre reage com o oxigênio do ar, formando o trióxido de enxofre. Em seguida, o trióxido de enxofre reage com a água presente na atmosfera e forma o ácido sulfúrico. Escreva as duas equações completas com os estados físicos e balanceadas das reações desses processos.', '2 SO₂(g) + O₂(g) → 2 SO₃(g)\nSO₃(g) + H₂O(l) → H₂SO₄(aq)', ['SO₂ + ½ O₂ → SO₃, balanceada (ou com coeficientes 2, 1 e 2).', 'SO₃ + H₂O → H₂SO₄.', 'Estados físicos indicados.']],
    ],
  },
  {
    code: 'q05', topicId: 'qui_organica_reacoes', topic: 'Acetato de isoamila: isomeria, oxidação e hidrólise',
    prompt: 'O acetato de isoamila (etanoato de 3-metil-butila), estrutura abaixo, é um flavorizante artificial que possui forte odor de bananas (óleo de banana), sendo usado em alimentos e na indústria de cosméticos. [Fórmula: CH₃CH(CH₃)CH₂CH₂–O–CO–CH₃.]\n\nCom relação a essa molécula, responda ao que se pede.',
    figures: [['q05', 'Fórmula de linha do acetato de isoamila: grupo 3-metilbutila ligado ao oxigênio do éster, cuja carbonila está ligada a um grupo CH₃.']],
    items: [
      ['Forneça a fórmula estrutural de um isômero de posição para esse composto.', 'CH₃CH₂CH(CH₃)CH₂–O–CO–CH₃ (etanoato de 2-metilbutila): mesma fórmula molecular, C₇H₁₄O₂, e mesma função éster, com a ramificação CH₃ em outro carbono da cadeia. A banca também aceitou CH₃CH₂CH₂CH(CH₃)–O–CO–CH₃.', ['Mesma fórmula molecular (C₇H₁₄O₂).', 'Mantém a função éster.', 'Muda a posição da ramificação ou do grupo ligado ao oxigênio.']],
      ['Qual o nome do ácido carboxílico formado após a oxidação do álcool isoamílico (3-metil-1-butanol ou 3-metil-butan-1-ol)?', 'Ácido 3-metilbutanoico. O álcool é primário e, com oxidante em excesso, passa a aldeído e depois a ácido carboxílico, com a mesma cadeia de carbonos.', ['Ácido 3-metilbutanoico.']],
      ['Forneça as fórmulas estruturais dos dois produtos formados quando tratamos esse flavorizante com água em meio ácido (hidrólise ácida).', 'CH₃CH(CH₃)CH₂CH₂OH (3-metilbutan-1-ol) e CH₃COOH (ácido etanoico, ou acético). A hidrólise rompe a ligação entre a carbonila e o oxigênio: o lado da carbonila forma o ácido, e o outro, o álcool.', ['Álcool: CH₃CH(CH₃)CH₂CH₂OH.', 'Ácido: CH₃COOH.']],
    ],
  },
];

const TEXTO_IA = 'Texto 1. [Post do jornal Folha de S.Paulo no Instagram. A ilustração mostra um robô sentado diante de uma pessoa que chora com as mãos no rosto; ele pousa a mão no ombro dela, e há uma caixa de lenços entre os dois.] Título: “Pessoas buscam inteligência artificial para ‘conversar’ e aliviar sofrimento psíquico”. A legenda diz que, segundo a OMS, cerca de 300 milhões de pessoas no mundo sofrem com depressão e que a isso se soma o uso excessivo de mídias digitais. Cita o sociólogo Glauco Arbix (“Estamos fragmentados, isolados, não encontramos nas pessoas relações que nos satisfazem. [...]”) e conclui que, nesse cenário, os brasileiros estão recorrendo à IA para suprir suas necessidades psicológicas.';

const y2026: Entrada[] = [
  {
    code: 'p01', topicId: 'por_texto', topic: 'Produção de comando para IA: vocativo e 1ª pessoa',
    prompt: TEXTO_IA,
    items: [[
      'A partir da interpretação da temática da imagem, do título e da legenda do Texto 1, produza um parágrafo, simulando um comando direcionado a um programa de Inteligência Artificial (IA). Este parágrafo precisa: ser escrito em primeira pessoa do singular, utilizar um vocativo e conter uma introdução, contextualizando uma situação problema e, ao final, uma pergunta, pedindo para a IA sugestões de resolução.',
      'Olá, IA, faz alguns meses que passo quase todo o meu tempo livre nas redes sociais e tenho me sentido cada vez mais sozinho. Converso com muita gente pela tela, mas não consigo falar com ninguém sobre a tristeza e a ansiedade que me tiram o sono. Que mudanças posso fazer na minha rotina e que profissionais devo procurar para lidar com esse sofrimento?',
      ['Primeira pessoa do singular.', 'Vocativo, separado por vírgula.', 'Introdução com uma situação-problema ligada ao tema (isolamento, sofrimento psíquico, excesso de telas).', 'Pergunta final pedindo sugestões de solução.'],
    ]],
    note: SEM_FIGURA,
  },
  {
    code: 'p02', topicId: 'por_texto', topic: 'Objetivo comunicativo e suporte: post e notícia',
    prompt: `${TEXTO_IA} No fim da legenda, o jornal indica o endereço em que se lê mais.\n\nTexto 2 da prova objetiva: a reportagem completa, de mesmo título, publicada no site do jornal. O post do Instagram traz apenas o segundo e o terceiro parágrafos dela.\n\nOs dois textos compartilham uma imagem e veiculam o mesmo assunto, mas de maneiras diferentes em função da mídia de suporte/veiculação e do objetivo de comunicação de cada um.`,
    items: [[
      'A partir dessas informações e explorando os próprios textos, responda: qual o principal objetivo de comunicação do post do Instagram da Folha de São Paulo em relação ao texto 2 da prova objetiva, cujo título é “Pessoas buscam inteligência artificial para ‘conversar’ e aliviar sofrimento psíquico”?',
      'O post serve para divulgar a reportagem: quer despertar a curiosidade do seguidor e levá-lo ao site, onde está o texto completo. Por isso usa os recursos da rede, com imagem em destaque, título e apenas um recorte de dois parágrafos, e termina indicando onde ler mais. A reportagem, por sua vez, tem o objetivo de informar em profundidade.',
      ['Objetivo: divulgar ou chamar a atenção para a matéria.', 'Leva o leitor ao texto completo no site.', 'O post traz só um recorte do texto original.'],
    ]],
    note: 'Na prova, a reportagem completa estava no caderno de objetivas. Aqui, o enunciado resume a relação entre os dois textos com base na resposta da banca. A imagem não foi reproduzida.',
  },
  {
    code: 'p03', topicId: 'por_texto', topic: 'Quadrinhos e crítica à vida digital',
    prompt: 'Texto 2. [Quadrão de João Montanaro, Folha de S.Paulo, 15/06/2025. Dez quadros acompanham o dia de um jovem, das 7h às 23h, narrado com “você”. Ele acorda vendo no celular o vídeo de um homem que carrega restos mortais de crianças; pede ao ChatGPT que escreva uma mensagem recusando o carinho de uma moça; lê a notícia de um garoto que se feriu por incentivo da namorada virtual e pergunta à IA o significado de uma palavra; vê o perfil da ex em um aplicativo de encontros; assiste a trechos de um julgamento sem entender a cena; erra o teste que prova que não é um robô; faz um depósito para alguém que se diz sua ex e escreve de um número novo; volta a ver o vídeo das crianças, agora em versão de anime, e “enfim consegue chorar”; pergunta ao ChatGPT o que fazer contra a sensação de estar “vivendo e morrendo entre fantasmas”; e vai dormir ouvindo a chuva. Em quase todos os quadros está sozinho em casa, com o celular na mão.]',
    items: [[
      'Faça um parágrafo explicando como o quadrão de João Montanaro (Texto 2) elabora uma crítica sobre a forma como a tecnologia, a mídia e a solidão moldam a experiência humana contemporânea.',
      'O quadrão critica uma vida em que tudo passa pela tela. O personagem recebe tragédias e banalidades no mesmo fluxo e perde a capacidade de reagir a elas: só chora pelas crianças mortas quando o vídeo vira anime. As relações também são mediadas, pois é o ChatGPT que escreve a recusa e que ouve seu desabafo, e um pedido de dinheiro com cara de golpe ocupa o lugar da conversa com a ex. A ironia do teste em que ele não consegue provar que é humano resume a crítica. A narração em “você” e a marcação das horas incluem o leitor nessa rotina, de excesso de informação e nenhum contato real, que termina em esgotamento e solidão.',
      ['Rotina dominada por telas e por informação violenta ou absurda.', 'Relações superficiais ou mediadas por IA.', 'Consequência: solidão, anestesia emocional, esgotamento ou desconexão da realidade.', 'Apoia-se em elementos do quadrão.'],
    ]],
    note: SEM_FIGURA,
  },
  {
    code: 'p04', topicId: 'por_texto', topic: 'Intertextualidade: O Pensador e o robô',
    prompt: 'Texto 3: trechos de “O Pensador de Rodin: análise e significado da escultura”, de Rebeca Fuks (adaptado). A escultura, do francês Auguste Rodin, “retrata um homem nu, sentado e apoiando a cabeça em uma das mãos, enquanto a outra descansa sobre o joelho. A pose da figura do Pensador leva à ideia de uma meditação profunda [...]”. O próprio Rodin disse que seu Pensador “pensa não só com o cérebro, mas também com suas sobrancelhas tensas, suas narinas distendidas e seus lábios comprimidos. Ele pensa com cada músculo de seus braços e pernas [...]”.\n\nTexto 4. [Charge do blog Pandata: um robô de peças metálicas, engrenagens e cabos aparentes, sentado e inclinado para a frente, com a cabeça apoiada em uma das mãos, na mesma pose da escultura.]',
    items: [[
      'Qual a relação intertextual estabelecida entre a escultura “O Pensador”, de Auguste Rodin (Texto 3), e a charge (Texto 4)? Justifique sua resposta com elementos desses textos.',
      'A charge retoma a escultura e muda seu sentido. Repete a pose (sentado, corpo inclinado, cabeça apoiada na mão), que virou símbolo da reflexão humana, mas troca o homem por um robô de engrenagens e cabos. O contraste é forte porque Rodin dizia que seu Pensador pensa com cada músculo do corpo, e a máquina não tem músculos. A citação serve, assim, para perguntar se a inteligência artificial de fato pensa e o que ainda distingue o pensamento humano.',
      ['A charge retoma a pose de O Pensador.', 'O homem é substituído por um robô.', 'Efeito: reflexão ou crítica sobre inteligência artificial, consciência e pensamento humano.'],
    ]],
    note: SEM_FIGURA,
  },
  {
    code: 'p05', topicId: 'por_texto', topic: 'Contra-argumento: relações afetivas com IA',
    prompt: 'Texto 5. [Imagem de abertura de um vídeo do YouTube: uma jovem em primeiro plano, um casal ao fundo e ícones de programas de inteligência artificial. Há duas frases na imagem: “largou o namorado para namorar uma ia” e, em destaque, “namore com uma ia.”]\n\nPor meio da frase “namore com uma ia” (Texto 5), a imagem sugere ao leitor que tenha um relacionamento afetivo com um programa de Inteligência Artificial (IA).',
    items: [[
      'Tomando essa informação como referência, produza um parágrafo estabelecendo um contra-argumento à ideia sugerida pela imagem. Neste parágrafo, explicite, ao menos, um PONTO NEGATIVO para relacionamentos afetivos entre humanos e IA.',
      'Embora a imagem apresente o namoro com uma IA como alternativa atraente, essa troca empobrece a vida afetiva. O programa é feito para agradar: não discorda, não se cansa e não tem necessidades próprias. Quem se acostuma a essa companhia sem conflito tende a perder a tolerância à frustração e a capacidade de negociar, indispensáveis em qualquer vínculo real, e pode acabar mais isolado do que antes. Um relacionamento exige reciprocidade, e isso a máquina apenas simula.',
      ['Opõe-se à ideia da imagem (contra-argumento).', 'Traz ao menos um ponto negativo: idealização, intolerância à frustração, isolamento ou falta de reciprocidade.', 'Forma um parágrafo coeso, com conectivo de oposição.'],
    ]],
    note: SEM_FIGURA,
  },
  {
    code: 'b01', topicId: 'bio_ecologia', topic: 'Ciclos biogeoquímicos e as enchentes no RS',
    prompt: 'A fim de avaliar o efeito do desequilíbrio do clima nas chuvas que assolaram o Rio Grande do Sul em 2024, pesquisadores analisaram dados meteorológicos e modelos climáticos com foco na região sul para comparar a influência do clima atual, aproximadamente 1,2 °C mais quente desde o final do século 19, com o clima passado, seguindo métodos revisados por pares. De acordo com a equipe, sem o aquecimento global catalisado por ações humanas, como a queima de combustíveis fósseis, o evento que deixou o Rio Grande do Sul debaixo da água seria mais raro. Outro fator destacado pelos pesquisadores é o desmatamento local, pois as mudanças no uso da terra contribuíram diretamente para as inundações generalizadas. (Observatório do Clima, acesso em 30 jun. 2025.)\n\nConsiderando as informações do texto acima, responda as questões abaixo.',
    items: [
      ['As duas ações humanas citadas no texto como potencializadoras da tragédia climática no Rio Grande do Sul são responsáveis conjuntamente pelo desequilíbrio em qual ciclo biogeoquímico?', 'No ciclo do carbono.', ['Ciclo do carbono.']],
      ['Explique como cada uma das ações humanas citadas no texto contribuiu para o aumento da temperatura e, consequentemente, para o aquecimento global considerando o ciclo citado na questão A.', 'A queima de combustíveis fósseis devolve à atmosfera, como CO₂, um carbono que estava guardado no subsolo havia milhões de anos. O desmatamento reduz a fotossíntese, que retiraria esse CO₂ do ar, e ainda libera o carbono estocado na vegetação quando ela é queimada ou se decompõe. Com mais CO₂ na atmosfera, o efeito estufa se intensifica: mais calor fica retido e a temperatura média sobe.', ['Queima de fósseis: libera CO₂.', 'Desmatamento: menos fotossíntese ou perda do carbono estocado.', 'Mais CO₂ intensifica o efeito estufa.']],
      ['Considerando somente o desmatamento, identifique outro ciclo biogeoquímico que foi afetado por essa ação humana e como a alteração nesse ciclo pode ter potencializado a tragédia.', 'O ciclo da água. A vegetação amortece a chuva, e suas raízes facilitam a infiltração e seguram o solo. Sem ela, a água infiltra menos e escoa depressa pela superfície, chega aos rios de uma vez e carrega sedimentos que os deixam mais rasos. O resultado são cheias maiores e deslizamentos.', ['Ciclo da água, com menor infiltração e maior escoamento ou erosão (ou ciclo do nitrogênio, com menor absorção de nitrato e emissão de N₂O).', 'Relaciona a alteração às enchentes ou ao agravamento do clima.']],
    ],
  },
  {
    code: 'b02', topicId: 'bio_codigo_genetico_sintese', topic: 'Mutações, agentes mutagênicos e células somáticas',
    prompt: 'A técnica CRISPR-Cas9 é uma ferramenta de edição gênica que permite cortar e modificar sequências específicas do DNA com precisão. Quando aplicada em organismos vivos, ela pode ser usada para corrigir mutações genéticas ou introduzir novas características. Com base nessas informações, responda:',
    items: [
      ['O que são mutações?', 'São alterações no material genético: na sequência de bases do DNA (ou do RNA, em certos vírus), por troca, perda ou inserção de nucleotídeos, ou na estrutura e no número dos cromossomos. Podem ser espontâneas ou induzidas.', ['Alteração na sequência de bases do material genético ou nos cromossomos.']],
      ['Atualmente, é conhecida uma série de fatores que aumentam a ocorrência de mutações. Indique dois desses fatores.', 'Radiações, como raios X, raios gama e ultravioleta, e substâncias químicas mutagênicas, como o benzopireno da fumaça do cigarro e o gás mostarda. Também servem certos vírus e falhas na replicação do DNA.', ['Dois entre: radiação, agente químico mutagênico, vírus, erro de replicação, manipulação do DNA.']],
      ['Quando as mutações ocorrem apenas em células somáticas, elas não causam efeitos evolutivos. Justifique essa afirmativa.', 'As células somáticas formam o corpo, mas não originam gametas. A mutação fica restrita ao indivíduo, passa só às células que descendem da que mutou e desaparece com a morte dele. A evolução depende de mudanças herdáveis, que alterem as frequências dos alelos na população ao longo das gerações; para isso, a mutação precisa estar na linhagem germinativa.', ['A mutação somática não passa aos descendentes.', 'Só a de células germinativas é herdável e tem efeito evolutivo.']],
    ],
  },
  {
    code: 'b03', topicId: 'bio_fisio_animal', topic: 'Ciclo menstrual e implantes hormonais',
    prompt: 'Em 18 de outubro de 2024, a Anvisa proibiu a manipulação, comercialização e uso dos chamados “chips da beleza”, implantes hormonais manipulados não registrados. Esses dispositivos frequentemente contêm hormônios como gestrinona (progesterona sintética), testosterona e oxandrolona, os quais podem inibir a ação de hormônios hipofisários do ciclo menstrual. Em alguns casos, fórmulas podem incluir estradiol, metformina, ocitocina ou NADH, conforme adulterações feitas em farmácias. A Anvisa destacou que tais substâncias podem causar alterações hormonais, virilização, hipertensão, arritmia, AVC, dislipidemia e outros efeitos prejudiciais. (gov.br/anvisa, adaptado.)\n\nResponda as questões sobre ciclo menstrual.',
    items: [
      ['Uma estudante com ciclo menstrual de 28 dias teve o início da última menstruação em 11 de novembro de 2025. Estime a provável data em que ocorreu a ovulação no referido ciclo.', '24 de novembro de 2025. Em um ciclo regular de 28 dias, a ovulação ocorre por volta do 14º dia, e o 1º dia é o do início da menstruação. Se 11/11 é o dia 1, o dia 14 cai em 24/11.', ['Ovulação por volta do 14º dia do ciclo.', 'Data: 24 de novembro de 2025.']],
      ['Quais hormônios hipofisários possibilitam a ocorrência da ovulação? Qual a ação de cada um deles no desencadeamento desse processo biológico?', 'FSH (hormônio folículo-estimulante) e LH (hormônio luteinizante). O FSH faz os folículos ovarianos crescerem e amadurecerem. O LH, em um pico no meio do ciclo, provoca o rompimento do folículo maduro e a liberação do ovócito secundário, que é a ovulação.', ['FSH: amadurecimento dos folículos.', 'LH: rompimento do folículo e liberação do ovócito II.']],
      ['Explique uma possível consequência da ação dos “chips da beleza” na secreção dos hormônios ovarianos do ciclo menstrual.', 'Queda na secreção de estrogênio e progesterona. Os hormônios do implante inibem a liberação de FSH e LH. Sem FSH, os folículos, que produzem estrogênio, não se desenvolvem. Sem LH, não há ovulação nem formação do corpo lúteo, que produz a progesterona.', ['Redução de estrogênio e progesterona.', 'Causa: inibição de FSH e LH, sem folículo maduro ou corpo lúteo.']],
    ],
  },
  {
    code: 'b04', topicId: 'bio_evolucao', topic: 'Teoria sintética da evolução em Marchantia',
    prompt: 'A rápida intensificação das mudanças climáticas tem provocado alterações na distribuição e no desempenho de diversas espécies vegetais. Pesquisadores analisaram populações da planta Marchantia polymorpha (um tipo de hepática) em regiões da Europa, Japão e América do Norte. Através do sequenciamento genético, identificaram variantes genéticas associadas à tolerância a temperaturas extremas e padrões de precipitação. Tais variantes foram mais frequentes em populações de ambientes com maior estresse hídrico, sugerindo atuação de fatores evolutivos sobre características adaptativas. Os autores defendem que compreender a base genética dessas adaptações pode contribuir para estratégias para tornar plantas cultivadas mais resilientes às mudanças climáticas. (Dolan, L. et al. Current Biology, v. 35, 2025.)',
    items: [
      ['Segundo a teoria sintética da evolução, quais são os fatores evolutivos que podem atuar em uma população?', 'Mutação, recombinação gênica, fluxo gênico (migração), deriva genética e seleção natural.', ['Mutação.', 'Recombinação gênica.', 'Migração ou fluxo gênico.', 'Deriva genética.', 'Seleção natural.']],
      ['Identifique os fatores evolutivos responsáveis pela geração de variantes genéticas, como observado nas populações de Marchantia polymorpha, e explique como estes fatores atuam na geração dessas variações.', 'Mutação e recombinação gênica. A mutação altera a sequência do DNA e cria alelos que não existiam. A recombinação, na reprodução sexuada, reúne os alelos existentes em novas combinações, pelo crossing-over e pela separação independente dos cromossomos na meiose, seguidos da fecundação. A primeira produz a novidade, e a segunda a distribui em genótipos diferentes.', ['Mutação: origina novos alelos.', 'Recombinação: gera novas combinações de alelos na reprodução sexuada.']],
      ['No fragmento, os autores apresentam que algumas variantes genéticas de Marchantia polymorpha foram mais frequentes em ambientes com maior estresse hídrico. Explique o fator evolutivo responsável por essa constatação.', 'A seleção natural. Em ambiente com pouca água, as plantas que já tinham variantes ligadas à tolerância à seca sobreviveram e se reproduziram mais, e passaram esses alelos aos descendentes. Com as gerações, a frequência dessas variantes aumentou ali. O ambiente selecionou a variação existente; ele não a criou.', ['Seleção natural.', 'Portadores das variantes sobrevivem e se reproduzem mais.', 'Os alelos favoráveis são transmitidos e ficam mais frequentes.']],
    ],
  },
  {
    code: 'b05', topicId: 'bio_genetica', topic: 'Sistemas ABO e Rh em heredograma',
    prompt: 'O heredograma apresenta informações sobre os indivíduos pertencentes a uma determinada família e seus respectivos fenótipos para o Sistema ABO e para o Fator Rh, após a realização de testes de tipagem sanguínea.\n\n[Geração I: homem I1 (AB+) casado com a mulher I2 (O−); homem I3 (AB+), irmão de I2, casado com a mulher I4 (O−). Geração II: I1 e I2 são pais do homem II2 (B+), casado com a mulher II1 (A−); I3 e I4 são pais do homem II3 (A+), da mulher II4 (A+) e do homem II5 (B−). Geração III: II1 e II2 são pais dos homens III1 (A−) e III2 (A−), da mulher III3 (O+) e esperam outro filho, indicado por “?”.]\n\nCom base no heredograma, responda as questões abaixo.',
    figures: [['b05', 'Heredograma de três gerações com os grupos ABO e Rh de cada pessoa, descrito no enunciado.']],
    items: [
      ['Determine os genótipos dos indivíduos I1, II2 e III3.', 'I1: IᴬIᴮ R_, pois é AB e Rh positivo, sem dados que definam o segundo alelo. II2: Iᴮi Rr, porque é B+ e filho de mãe O− (ii rr), de quem só pode ter recebido i e r. III3: ii Rr, porque é O+ e filha de mãe Rh negativo (rr). Com a notação D/d, os genótipos são IᴬIᴮ D_, Iᴮi Dd e ii Dd.', ['I1: IᴬIᴮ R_.', 'II2: Iᴮi Rr.', 'III3: ii Rr.']],
      ['Calcule a probabilidade do próximo filho do casal II1 x II2 ser do sexo feminino e apresentar genótipo capaz de condicionar a doença hemolítica do recém-nascido.', 'A doença exige mãe Rh negativo e feto Rh positivo. A mãe, II1, é rr, e o pai, II2, é Rr: a chance de o filho ser Rr é 1/2. A chance de ser menina é 1/2. Portanto, 1/2 × 1/2 = 1/4 (25%).', ['O feto precisa ser Rh positivo (Rr): 1/2.', 'Sexo feminino: 1/2.', 'Resultado: 1/4 (25%).']],
      ['O indivíduo II5 não apresentou a doença hemolítica do recém-nascido. Explique o porquê.', 'Porque II5 é Rh negativo: suas hemácias não têm o antígeno Rh. Mesmo que a mãe, I4, também Rh negativo, tenha produzido anticorpos anti-Rh depois das gestações de II3 e II4, que são Rh positivos, esses anticorpos não teriam a que se ligar nas hemácias dele, e não haveria hemólise.', ['II5 é Rh negativo.', 'Suas hemácias não têm o antígeno Rh.', 'Os anticorpos anti-Rh da mãe não causam hemólise.']],
    ],
  },
  {
    code: 'f01', topicId: 'fis_eletrostatica', topic: 'Campo uniforme e lei de Coulomb em detector',
    prompt: 'O conceito de campo elétrico uniforme induzido por placas paralelas é utilizado em projetos de detectores de partículas e de instrumentos de diagnóstico médico por imagem. Normalmente, o espaço entre as placas é preenchido com um gás capaz de favorecer a interação de partículas com o meio de maneira a causar um processo de ionização. Neste processo, os elétrons livres resultantes são direcionados à placa positiva por um campo elétrico para então serem coletados por um circuito de leitura. O esquema mostra dois elétrons entre duas placas paralelas com cargas opostas.\n\nNeste contexto, uma partícula que passou por esse detector gerou dois elétrons livres. Eles se encontram entre duas placas paralelas separadas por uma distância de 25 cm, como mostra a figura. Os elétrons se encontram lado a lado, ambos a 5 cm de distância da placa negativa, e distantes entre si de 1 × 10⁻⁶ m. Considere que as cargas positivas já foram capturadas pela placa negativa, restando apenas os dois elétrons citados acima, e use a constante eletrostática do vácuo para os cálculos, caso necessário.\n\nDados: k₀ = 9,0 × 10⁹ N·m²/C²; carga elementar q = 1,6 × 10⁻¹⁹ C.',
    figures: [['f01', 'Duas placas horizontais separadas por 25 cm, a de cima negativa e a de baixo positiva. Dois elétrons lado a lado, a 5 cm da placa negativa e a 1 × 10⁻⁶ m um do outro. Eixo y vertical e eixo x horizontal.']],
    items: [
      ['Qual o módulo da força elétrica vertical (paralela ao eixo y) que atua em cada elétron quando há uma diferença de potencial de 1000 V entre as placas paralelas?', 'O campo entre as placas é uniforme: E = V/d = 1000/0,25 = 4000 V/m. A força é F = q·E = 1,6 × 10⁻¹⁹ × 4000 = 6,4 × 10⁻¹⁶ N, em direção à placa positiva. A distância de 5 cm não interfere, porque o campo é o mesmo em todo o espaço entre as placas.', ['E = V/d = 4000 V/m.', 'Usa F = qE.', 'F = 6,4 × 10⁻¹⁶ N.']],
      ['Qual o módulo da força elétrica horizontal (paralela ao eixo x) que atua em cada elétron?', 'É a repulsão entre os dois elétrons, dada pela lei de Coulomb: F = k₀·q²/d² = 9,0 × 10⁹ × (1,6 × 10⁻¹⁹)²/(10⁻⁶)² ≈ 2,3 × 10⁻¹⁶ N.', ['Usa a lei de Coulomb entre os elétrons.', 'F ≈ 2,3 × 10⁻¹⁶ N.']],
    ],
  },
  {
    code: 'f02', topicId: 'fis_circuitos', topic: 'Queda de tensão em cabos de cobre e alumínio',
    prompt: 'Uma empresa deve executar um projeto de instalação de um ponto de eletricidade para uma fábrica que fica a 200 m de um de seus geradores de acordo com o esquema ilustrado na figura. O ponto deve fornecer uma tensão exata de 120 V para uma corrente de 100 A, considerada a corrente máxima exigida pelo projeto. A tensão no ponto de fábrica terá um valor máximo, que ocorre quando a corrente é nula, ou seja, quando não há nenhum equipamento ligado neste ponto. Já o valor mínimo da tensão ocorrerá quando a corrente for a máxima (100 A). A variação entre os valores máximo e mínimo não pode ser maior do que 2%.\n\nA empresa tem dois tipos de cabos disponíveis para este projeto, ambos com bitola (área da seção transversal do cabo) de 200 mm², porém um é feito de cobre e o outro de alumínio. A empresa, sempre que possível, prefere usar o cabo de alumínio por ser mais leve e econômico.\n\nDados: resistividade elétrica do cobre = 1,7 × 10⁻⁸ Ω·m; do alumínio = 2,8 × 10⁻⁸ Ω·m.\n\nResponda as perguntas abaixo.',
    figures: [['f02', 'Gerador ligado à terra e, por um único cabo de 200 m, ao ponto de eletricidade da fábrica, cujo outro terminal também está ligado à terra.']],
    items: [
      ['Qual a tensão a ser ajustada no gerador para que o projeto atenda às especificações caso seja usado o cabo de cobre?', 'Resistência do cabo: R = ρ·L/A = 1,7 × 10⁻⁸ × 200/(200 × 10⁻⁶) = 0,017 Ω. Com 100 A, a queda de tensão é V = R·i = 1,7 V. Para que cheguem 120 V à fábrica, o gerador deve fornecer 120 + 1,7 = 121,7 V. Sem corrente, a fábrica recebe 121,7 V, uma variação de cerca de 1,4%, dentro do limite.', ['R = 0,017 Ω.', 'Queda de 1,7 V no cabo.', 'Tensão do gerador: 121,7 V.']],
      ['É possível usar o cabo de alumínio de 200 mm² respeitando as especificações do projeto? Justifique.', 'Não. R = 2,8 × 10⁻⁸ × 200/(200 × 10⁻⁶) = 0,028 Ω, e a queda com 100 A é de 2,8 V. O gerador teria de fornecer 122,8 V, valor que apareceria na fábrica com corrente nula. A variação entre 122,8 V e 120 V é 2,8/120 ≈ 2,3%, acima dos 2% permitidos.', ['Não é possível.', 'Queda de 2,8 V no cabo.', 'Variação de cerca de 2,3%, maior que 2%.']],
    ],
  },
  {
    code: 'f03', topicId: 'fis_circuitos', topic: 'Potência em lâmpadas em série com chave',
    prompt: 'A figura mostra um circuito alimentado por uma fonte de 9,0 V utilizado para acender um cordão com cinco pequenas lâmpadas ligadas em série. O circuito é controlado por uma chave que pode alternar entre os pontos A e B, e cada lâmpada possui uma resistência interna de 0,45 Ω. O resistor R₂ possui resistência de 3,0 Ω. [Com a chave em A, a fonte é ligada diretamente ao cordão. Com a chave em B, a corrente passa antes por R₁ e R₂, que estão em paralelo entre si e em série com o cordão.]',
    figures: [['f03', 'Fonte de 9 V, chave com posições A e B, resistores R₁ e R₂ = 3 Ω em paralelo e cordão de cinco lâmpadas de 0,45 Ω cada, em série.']],
    items: [
      ['Quando a chave está ligada ao ponto A, qual a potência aplicada em cada lâmpada?', 'As cinco lâmpadas em série somam 5 × 0,45 = 2,25 Ω. A corrente é i = 9,0/2,25 = 4,0 A. Em cada lâmpada, P = R·i² = 0,45 × 16 = 7,2 W.', ['Resistência do cordão: 2,25 Ω.', 'Corrente de 4,0 A.', 'P = 7,2 W por lâmpada.']],
      ['Para o caso onde a chave é ligada ao ponto B, ache o valor de R₁ para que a potência aplicada em cada lâmpada seja reduzida por um fator de quatro em relação ao item anterior.', 'Como P = R·i², a potência cai a um quarto quando a corrente cai à metade: i = 2,0 A. A resistência total passa a 9,0/2,0 = 4,5 Ω, e a associação de R₁ e R₂ deve valer 4,5 − 2,25 = 2,25 Ω. Em paralelo, 1/2,25 = 1/R₁ + 1/3,0, de onde R₁ = (2,25 × 3,0)/(3,0 − 2,25) = 9,0 Ω.', ['Corrente de 2,0 A.', 'R₁ em paralelo com R₂ vale 2,25 Ω.', 'R₁ = 9,0 Ω.']],
    ],
  },
  {
    code: 'f04', topicId: 'fis_eletromagnetismo', topic: 'Campo magnético de fio longo e o voo do falcão',
    prompt: 'Em uma região distante da cidade passa um fio retilíneo e longo de alta tensão. Por este fio passa uma corrente contínua, gerando um campo magnético cujo módulo é proporcional à corrente e inversamente proporcional à distância do fio. Um falcão-peregrino voa perto desse fio, em trajetórias diversas. Nos primeiros 10 s de voo, ele voa ao redor do fio, fazendo um movimento helicoidal, mantendo uma distância de 5 m entre ele e o fio. Depois disso, o falcão voa numa direção paralela ao fio por mais 10 s e a 5 m de distância dele. Finalmente, nos últimos 10 s de voo, ele voa numa direção perpendicular ao fio e pousa numa árvore a 50 m do fio.\n\nBaseando-se nestas informações e tendo em vista a sensibilidade de alguns animais ao campo magnético, responda as questões.',
    items: [
      ['Nos primeiros 10 s de voo, o vetor campo magnético induzido pelo fio e sentido pelo pássaro varia? Justifique.', 'Sim. O módulo não muda, porque a distância ao fio continua sendo 5 m e a corrente é constante. A direção muda: as linhas de campo são circunferências em torno do fio, e o vetor é tangente a elas; conforme o falcão gira ao redor do fio, a tangente aponta para outra direção. Como o vetor inclui módulo, direção e sentido, ele varia.', ['O módulo é constante (distância fixa).', 'A direção varia: linhas circulares em torno do fio.', 'Conclui que o vetor varia.']],
      ['Faça um desenho das linhas de campo magnético induzido pelo fio, indicando o sentido da corrente. O fio deve estar ao longo da direção perpendicular ao plano do papel.', 'O fio aparece como um ponto no centro, com circunferências concêntricas em volta, cada vez mais afastadas umas das outras porque o campo enfraquece com a distância. Se a corrente sai do papel (⊙), as setas giram no sentido anti-horário; se entra (⊗), no sentido horário, de acordo com a regra da mão direita.', ['Circunferências concêntricas com o fio no centro.', 'Sentido da corrente indicado (⊙ ou ⊗).', 'Setas coerentes: ⊙ anti-horário, ⊗ horário.']],
      ['Esboce um gráfico da intensidade do campo magnético (gerado pela corrente do fio e sentida pelo pássaro) em função do tempo durante os 30 s de voo.', 'De 0 a 20 s, uma reta horizontal no valor máximo, B₀, pois a distância ao fio é sempre 5 m. De 20 s a 30 s, uma curva decrescente, com concavidade para cima: o falcão se afasta e B cai com o inverso da distância. Em 30 s, a 50 m do fio, a distância é dez vezes maior e o campo vale 0,1·B₀; a curva não chega a zero.', ['Constante de 0 a 20 s.', 'Queda em curva (1/r) de 20 a 30 s.', 'Valor final de um décimo do inicial.']],
    ],
  },
  {
    code: 'f05', topicId: 'fis_fisica_moderna', topic: 'Equivalência massa-energia no Sol',
    prompt: 'No interior do Sol, átomos de hidrogênio se combinam para produzir átomos de hélio em um processo de fusão nuclear. Neste processo, a cada quatro átomos de hidrogênio, um átomo de hélio é produzido, causando uma perda de massa que é liberada na forma de energia.\n\nA massa do Sol é estimada em aproximadamente 2 × 10³⁰ kg. Considerando que, atualmente, em um minuto o Sol irradia uma energia aproximada de 6 × 10²⁹ J, responda as questões a seguir.',
    items: [
      ['Qual porcentagem da massa do Sol é consumida em um dia?', 'De E = Δm·c², a massa perdida em um minuto é Δm = 6 × 10²⁹/(3 × 10⁸)² ≈ 6,7 × 10¹² kg. Um dia tem 24 × 60 = 1440 minutos: 1440 × 6,67 × 10¹² = 9,6 × 10¹⁵ kg. Em relação ao total, 9,6 × 10¹⁵/(2 × 10³⁰) = 4,8 × 10⁻¹⁵, ou 4,8 × 10⁻¹³ %.', ['Usa E = mc².', 'Massa consumida por dia: 9,6 × 10¹⁵ kg.', 'Resultado: 4,8 × 10⁻¹³ %.']],
      ['Considerando que a taxa de energia irradiada não varie com o tempo, quantos anos seriam necessários para que a massa do Sol fosse reduzida pela metade?', 'Metade da massa é 1 × 10³⁰ kg. Tempo: 1 × 10³⁰/(9,6 × 10¹⁵) ≈ 1,04 × 10¹⁴ dias. Dividindo por 365, cerca de 2,9 × 10¹¹ anos, quase 300 bilhões.', ['Metade da massa: 1 × 10³⁰ kg.', 'Cerca de 1,04 × 10¹⁴ dias.', 'Cerca de 2,85 × 10¹¹ anos.']],
    ],
    note: 'Os cálculos usam a energia dada na prova. O valor medido é menor: o Sol irradia cerca de 3,8 × 10²⁶ W, ou 2,3 × 10²⁸ J por minuto. O enunciado não fornece c; use 3 × 10⁸ m/s.',
  },
  {
    code: 'q01', topicId: 'qui_organica_reacoes', topic: 'Sabões, detergentes e biodiesel',
    prompt: 'A química orgânica está presente em diversas situações do nosso dia a dia, muitas vezes sem que percebamos, desde os produtos utilizados na limpeza doméstica, como sabões e detergentes, até o setor de transportes, com o uso de gasolina, etanol, diesel e biodiesel. Esses compostos podem impactar tanto a saúde quanto o meio ambiente. Nesse sentido, responda as questões a seguir.',
    items: [
      ['Explique, com base em sua estrutura química, como os sabões e detergentes removem a gordura.', 'São moléculas anfifílicas: têm uma cadeia carbônica longa e apolar (hidrofóbica) e uma extremidade polar ou iônica (hidrofílica). A cadeia apolar se dissolve na gordura, e a parte polar fica voltada para a água. Formam-se micelas, com a gordura no centro, que se dispersam na água e são levadas no enxágue.', ['Parte apolar interage com a gordura.', 'Parte polar interage com a água.', 'A gordura fica dispersa (micelas) e sai no enxágue.']],
      ['O uso indiscriminado de sabões e detergentes pode gerar impactos ambientais e, por isso, é preferível o uso de produtos biodegradáveis. Qual é a principal diferença entre detergentes biodegradáveis e não biodegradáveis?', 'A cadeia carbônica. Nos biodegradáveis ela é linear, e as enzimas dos microrganismos conseguem quebrá-la. Nos não biodegradáveis é ramificada, o que dificulta essa quebra; o produto permanece na água e forma espumas persistentes.', ['Biodegradável: cadeia linear, sem ramificações.', 'Não biodegradável: cadeia ramificada.']],
      ['O biodiesel é um combustível alternativo ao diesel comum derivado do petróleo. Ele pode ser obtido a partir de óleos vegetais ou gorduras animais, por meio de uma reação chamada de transesterificação. Explique, de forma simplificada, o que ocorre na reação de transesterificação e cite duas vantagens do uso do biodiesel em relação ao diesel comum.', 'Os triglicerídeos do óleo ou da gordura, que são ésteres do glicerol, reagem com um álcool de cadeia curta (metanol ou etanol) na presença de catalisador. O álcool toma o lugar do glicerol e formam-se ésteres menores, que são o biodiesel, e glicerol como subproduto. Vantagens: vem de fonte renovável e polui menos, pois praticamente não contém enxofre; além disso, é biodegradável.', ['Éster do óleo + álcool, com catalisador, forma novos ésteres e glicerol.', 'Duas vantagens: renovável e menos poluente (ou biodegradável, sem enxofre).']],
    ],
  },
  {
    code: 'q02', topicId: 'qui_radioatividade', topic: 'Isótopos do urânio e fissão controlada',
    prompt: 'As usinas nucleares utilizam, como combustíveis para geração de energia, o urânio-235 e o urânio-233, por meio do processo de fissão nuclear. Isso só foi possível pelos avanços da pesquisa em estrutura da matéria e das propriedades radioativas dos átomos. Sabendo disso, responda as questões a seguir.',
    items: [
      ['Explique por que o urânio-235 e o urânio-233 são considerados isótopos.', 'Porque são átomos do mesmo elemento: têm o mesmo número de prótons (92), mas números de nêutrons diferentes (143 e 141) e, por isso, números de massa diferentes.', ['Mesmo número de prótons (número atômico).', 'Números de nêutrons ou de massa diferentes.']],
      ['Utilizando as informações da tabela periódica, calcule o número de nêutrons no urânio-235. [Número atômico do urânio: 92.]', 'N = A − Z = 235 − 92 = 143 nêutrons.', ['Z = 92.', '143 nêutrons.']],
      ['O urânio-235 também é utilizado em bombas atômicas. Então, por que não são comuns explosões nos reatores nucleares, assim como acontece nas bombas atômicas?', 'Porque no reator a reação em cadeia é controlada. Barras de controle absorvem parte dos nêutrons liberados, de modo que, em média, cada fissão provoca apenas mais uma, e a energia sai aos poucos. Além disso, o combustível dos reatores tem baixo teor de urânio-235, insuficiente para uma explosão nuclear. Na bomba, o urânio é muito enriquecido e a reação se multiplica sem controle em uma fração de segundo.', ['No reator, a reação em cadeia é controlada.', 'A energia é liberada aos poucos, e não de uma vez como na bomba.']],
    ],
  },
  {
    code: 'q03', topicId: 'qui_equilibrio', topic: 'Pares conjugados de Brönsted-Lowry',
    prompt: 'Em um estudo sobre reações ácido-base, foi apresentada a reação do CH₃COOH(aq) com NaOH(aq).\n\nConsiderando o conceito de Brönsted-Lowry de ácidos e bases responda as seguintes questões.',
    items: [
      ['Escreva a equação química balanceada que descreve a reação ácido-base.', 'CH₃COOH(aq) + OH⁻(aq) ⇌ CH₃COO⁻(aq) + H₂O(l). Com o sódio, que não participa da transferência de próton: CH₃COOH(aq) + NaOH(aq) ⇌ CH₃COONa(aq) + H₂O(l).', ['Reagentes: CH₃COOH e OH⁻ (ou NaOH).', 'Produtos: CH₃COO⁻ (ou CH₃COONa) e H₂O.', 'Equação balanceada.']],
      ['Indique os pares ácido-base conjugados.', 'CH₃COOH/CH₃COO⁻ e H₂O/OH⁻ (ácido/base). As espécies de cada par diferem por um único próton: o ácido acético doa H⁺ e vira acetato; o hidróxido recebe H⁺ e vira água.', ['CH₃COOH / CH₃COO⁻.', 'H₂O / OH⁻.']],
      ['Considerando que o ácido da reação apresentada seja um ácido fraco, explique e justifique, com base no conceito de pares ácido-base conjugados de Brönsted-Lowry, se o ânion resultante da reação é considerado uma base forte ou uma base fraca.', 'Base forte, no sentido relativo da teoria: quanto mais fraco o ácido, mais forte a sua base conjugada. O ácido acético retém bem o próton, o que significa que o íon acetato tem tendência apreciável a recebê-lo de volta e refazer CH₃COOH.', ['Base (conjugada) forte.', 'Ácido fraco tem base conjugada forte: o acetato tende a receber H⁺.']],
    ],
    note: '“Forte” aqui compara o acetato com as bases conjugadas de ácidos fortes, como o cloreto. Em água, em termos absolutos, o acetato é uma base fraca (Kb ≈ 5,6 × 10⁻¹⁰).',
  },
  {
    code: 'q04', topicId: 'qui_organica_reacoes', topic: 'Oxidação de álcoois primários e secundários',
    prompt: 'Duas substâncias orgânicas com cheiro agradável são encontradas em fragrâncias e perfumes: o álcool benzílico (C₆H₅CH₂OH) e o butan-2-ol (CH₃CH(OH)CH₂CH₃). Esses dois álcoois podem ser oxidados na presença de dicromato de potássio (K₂Cr₂O₇) em meio ácido, mas os produtos formados são diferentes. Com base nas estruturas e propriedades desses compostos, responda as questões a seguir.',
    items: [
      ['Escreva a equação química que representa a oxidação do álcool benzílico e indique o grupo funcional do produto final.', 'C₆H₅CH₂OH + 2 [O] → C₆H₅COOH + H₂O, em que [O] representa o oxigênio fornecido pelo dicromato em meio ácido. O produto é o ácido benzoico, com grupo carboxila (—COOH), dos ácidos carboxílicos. A reação passa pelo aldeído (C₆H₅CHO), que continua a se oxidar.', ['Produto: C₆H₅COOH.', 'Função: ácido carboxílico (carboxila).']],
      ['Escreva a equação da oxidação do butan-2-ol sob as mesmas condições, e indique o grupo funcional do produto final.', 'CH₃CH(OH)CH₂CH₃ + [O] → CH₃COCH₂CH₃ + H₂O. O produto é a butanona, com carbonila (C=O) entre dois carbonos, característica das cetonas.', ['Produto: CH₃COCH₂CH₃ (butanona).', 'Função: cetona (carbonila).']],
      ['Justifique, com base na classificação dos álcoois, por que os dois compostos originam produtos diferentes ao serem oxidados.', 'O álcool benzílico é primário: o carbono do —OH tem dois hidrogênios, o que permite oxidá-lo a aldeído e depois a ácido. O butan-2-ol é secundário: o carbono do —OH tem só um hidrogênio e está ligado a dois carbonos. Formada a cetona, não resta hidrogênio nesse carbono, e a oxidação para aí, porque seguir exigiria quebrar a cadeia.', ['Álcool benzílico é primário e chega a ácido carboxílico.', 'Butan-2-ol é secundário e forma cetona.']],
    ],
  },
  {
    code: 'q05', topicId: 'qui_polaridade_geometria', topic: 'Interações em butano, etanol e éter dimetílico',
    prompt: 'Três substâncias orgânicas foram analisadas em laboratório, e uma tabela com suas propriedades foi elaborada como segue.\n\nA: CH₃CH₂CH₂CH₃ (butano) — gasosa em temperatura ambiente.\nB: CH₃CH₂OH (etanol) — tem maior ponto de ebulição que os demais.\nC: CH₃OCH₃ (éter dimetílico) — parcialmente solúvel em água.\n\nCom base nas estruturas e nas propriedades das substâncias, responda as questões abaixo.',
    items: [
      ['Identifique o tipo predominante de interação intermolecular presente em cada uma das substâncias (A, B e C).', 'A (butano): forças de dispersão de London (dipolo induzido–dipolo induzido), porque a molécula é apolar. B (etanol): ligações de hidrogênio, pelo grupo —OH. C (éter dimetílico): dipolo–dipolo, porque a molécula é angular em torno do oxigênio e polar, mas não tem H ligado a O.', ['A: dispersão de London (dipolo induzido).', 'B: ligação de hidrogênio.', 'C: dipolo–dipolo.']],
      ['Justifique por que a substância B apresenta maior ponto de ebulição do que as demais, relacionando com a intensidade das forças intermoleculares envolvidas.', 'As moléculas de etanol se unem por ligações de hidrogênio, mais intensas que as interações dipolo–dipolo do éter e que as forças de London do butano. Para passar ao estado gasoso é preciso vencer essas atrações, e no etanol isso exige mais energia, ou seja, temperatura maior. As massas molares são próximas (46, 46 e 58 g/mol), e o tipo de interação é o que decide.', ['Ligações de hidrogênio são mais fortes que dipolo–dipolo e London.', 'É preciso mais energia para separar as moléculas.']],
      ['Explique, com base nas interações intermoleculares, por que a substância A é insolúvel em água, enquanto a substância C apresenta certa solubilidade em água.', 'O butano é apolar e não oferece interação que compense separar as moléculas de água, unidas por ligações de hidrogênio. O éter é polar: atrai a água por dipolo–dipolo, e os pares livres de seu oxigênio podem receber ligações de hidrogênio dos H da água. Por isso se dissolve em parte.', ['Butano: apolar, não interage com a água polar.', 'Éter: polar, interage com a água por dipolo–dipolo (ou recebe ligação de hidrogênio).']],
    ],
  },
];

const TEXTO_UBER = 'Texto I: trechos da entrevista de Ludmila Abílio, pesquisadora da USP, ao Brasil de Fato, com o título “Uberização traz novo controle dos modos de vida e da luta dos trabalhadores, diz pesquisadora” (2023, adaptado).\n\n“A uberização é uma nova forma de controle, gerenciamento e organização do trabalho. [...] O primeiro [elemento] é a transformação das pessoas em trabalhadores sob demanda. Podemos usar um termo que é o trabalho just in time [...]. É quando a produção é organizada de acordo com a demanda, eliminando uma série de riscos e custos, como estoques. [...] É como o Marx já falava em ‘O Capital’: o ideal do capitalista é uma fábrica que funcione sob encomenda. Isso é uma produção just in time. [...] Grande parte dos riscos e custos que envolvem o trabalho dele são transferidos para ele próprio.\n\nO segundo elemento da uberização se refere à informalização. É tornar o trabalhador formal em informal, mas é mais do que isso. [...] É quando as distinções entre o que é tempo de trabalho, o que não é, [...] o que são custos do trabalho, o que não são, se informalizam. [...]\n\nO trabalhador tenta lidar com essas regras o tempo inteiro, mas ele não tem nenhum poder de negociação, influência e nem de conhecimento sobre o que rege o próprio trabalho dele [...]. É uma transferência de gerenciamento [...]. E você agora é um empreendedor de si, porque você passa a ser inteiramente responsável pela gestão da sua sobrevivência. E, para o lado da empresa e até do próprio Estado, você se torna uma pura força de trabalho.”';

const TEXTO_PALMARES = 'Texto I: trechos de “Aca Inene ajudou a formar Quilombo dos Palmares para resistir à escravidão”, de Ynaê Lopes dos Santos, professora de História da UFF (Folha de S.Paulo, 2023).\n\n“Imagino que poucos já ouviram falar em Aca Inene, uma mulher africana profundamente representativa da história colonial brasileira. Ela foi a mãe de Ganga Zumba, o primeiro rei do Quilombo de Palmares. [...] Poucas mulheres africanas escravizadas tiveram seus nomes registrados em documentos oficiais. [...]\n\nAca Inene foi uma das milhares de vítimas do tráfico. Não temos dados precisos sobre a viagem que a trouxe para o Brasil, muito menos registros ou testemunhos em primeira pessoa. Esse silêncio nos lembra que a escravização africana foi marcada por uma espécie de ‘morte social’, que, entre muitos horrores, reduzia a vida dessas pessoas a números e estatísticas. Mas temos um nome. [...]\n\nNão sabemos mais detalhes da vida de Aca Inene. Mas no mundo organizado pelo tráfico e pela escravidão, reconhecer e entender os sentidos por trás do nome de uma mulher africana pode ser uma pista e tanto para a compreensão mais aprofundada das ações de resistência tecidas pelas mulheres escravizadas.”';

const y2025: Entrada[] = [
  {
    code: 'p01', topicId: 'por_texto', topic: 'Síntese de conceito: uberização',
    prompt: TEXTO_UBER,
    items: [[
      'Escreva, com suas palavras, um conceito para o termo “uberização”, sintetizando os elementos centrais que o constituem de acordo com a entrevistada no texto I, Ludmila Abílio.',
      'Uberização é um modo de organizar e controlar o trabalho em que a pessoa só é chamada, e só recebe, quando há demanda, e arca ela mesma com os riscos e os custos da atividade. Apoia-se em dois elementos: o trabalho sob demanda, no modelo just in time, e a informalização, que apaga os limites entre tempo de trabalho e de descanso e retira as garantias e as regras claras do emprego formal.',
      ['Nova forma de controle, gestão e organização do trabalho.', 'Trabalhador sob demanda (just in time).', 'Informalização, com perda de regras ou garantias.', 'Texto com palavras próprias.'],
    ]],
    note: 'A entrevista foi abreviada; as reticências entre colchetes marcam os cortes.',
  },
  {
    code: 'p02', topicId: 'por_texto', topic: 'Argumento de autoridade',
    prompt: TEXTO_UBER,
    items: [[
      'A entrevistada no texto I, Ludmila Abílio, recorre, nas suas respostas, à citação de autoridade. Explique qual o efeito discursivo desse emprego e transcreva um trecho em que isso ocorre.',
      'A citação de autoridade dá credibilidade ao argumento: ao mostrar que um pensador reconhecido já sustentava a ideia, a entrevistada indica que sua análise não é mera opinião pessoal e reforça a adesão do leitor. Trecho: “É como o Marx já falava em ‘O Capital’: o ideal do capitalista é uma fábrica que funcione sob encomenda.”',
      ['Efeito: conferir credibilidade ou reforçar o argumento.', 'Transcreve o trecho em que Marx é citado.'],
    ]],
    note: 'A entrevista foi abreviada; as reticências entre colchetes marcam os cortes.',
  },
  {
    code: 'p03', topicId: 'por_texto', topic: 'Consequência e posicionamento da entrevistada',
    prompt: TEXTO_UBER,
    items: [[
      'Uma das estratégias argumentativas da entrevistada no texto I é apresentar a consequência dos trabalhos gerenciados por aplicativos, sistemas e algoritmos. Produza um parágrafo explicitando essa consequência apresentada e explicando se, para a entrevistada, trata-se de algo positivo ou negativo.',
      'A consequência é a transferência do gerenciamento para o próprio trabalhador. Sem poder negociar nem conhecer as regras que o comandam, ele passa a responder sozinho pela organização, pelos custos e pelos riscos do trabalho, e, no limite, por sua sobrevivência. A entrevistada vê isso como algo negativo: o nome “empreendedor de si” sugere autonomia, mas o que ocorre é a perda de garantias conquistadas em lutas históricas e a redução da pessoa a “pura força de trabalho”.',
      ['Consequência: o trabalhador assume o gerenciamento, os riscos e os custos.', 'A avaliação da entrevistada é negativa.', 'Justifica com a perda de garantias ou a redução a força de trabalho.'],
    ]],
    note: 'A entrevista foi abreviada; as reticências entre colchetes marcam os cortes.',
  },
  {
    code: 'p04', topicId: 'por_texto', topic: 'Charge sobre trabalho por aplicativo',
    prompt: 'Texto II. [Charge assinada V.T., de 2019. Um entregador de capacete pedala uma bicicleta carregada de caixas, descalço e suado, e puxa por uma corrente uma carruagem antiga. Nela vai sentado um homem mais velho, de cartola com notas de dinheiro na aba, que segura rédeas presas ao entregador. Na lateral da carruagem aparece parte de uma suástica. O homem diz: “mais rápido, empreendedor”, com a última palavra sublinhada. O entregador não fala.]\n\n(outraspalavras.net, acesso em 22 ago. 2024.)',
    items: [[
      'Indique a crítica presente na charge, explicando como os elementos visuais contribuem para a construção do efeito de sentido.',
      'A charge critica a exploração dos trabalhadores de aplicativo, disfarçada pelo discurso do empreendedorismo. O entregador ocupa o lugar do animal de tração: está preso por rédeas e corrente, puxa a carruagem, leva a carga, vai descalço, sua e não fala. O patrão, de cartola com dinheiro, vai sentado e só dá ordens. A carruagem, veículo do passado, sugere que a relação é antiga, apesar da aparência moderna, e a suástica associa esse poder ao autoritarismo. A ironia se completa na fala: chamar de “empreendedor” quem é conduzido por rédeas desmente a autonomia que a palavra promete.',
      ['Crítica: exploração do trabalho por aplicativo.', 'Trabalhador: puxa a carga ou o patrão, suado, descalço, em silêncio.', 'Patrão: cartola com dinheiro, sentado, com rédeas, cobrando pressa.', 'Relaciona os elementos à ironia de “empreendedor”.'],
    ]],
    note: SEM_FIGURA,
  },
  {
    code: 'p05', topicId: 'por_texto', topic: 'Relato como argumento e discurso indireto',
    prompt: 'Texto III: depoimento de Cíntia sobre sua tia Rita (nomes fictícios), em dissertação de mestrado de Enise de Castro Silva (UFMG, 2019, adaptado).\n\n“Vou deixar o relato da minha tia Rita. Ela era doméstica em uma casa onde a patroa tinha uma filha que regulava de idade com minha tia. Quando o pessoal da vizinhança começou a achar minha tia a empregadinha mais bonita que a filha da patroa ela cortou o cabelo da minha tia a força a proibiu de usar qualquer acessórios e começou a tratá-la com pronomes masculinos. Tiveram meses que o pagamento foi feito com chinelas havaianas porque sandalinhas também foram proibidas. Ela não consegue falar o nome da patroa de tanta raiva foi em Mauá - SP nos anos 90.”\n\nDentre as possíveis estratégias argumentativas, uma é a inclusão de relatos pessoais de modo a confirmar, por meio de exemplos reais, a tese defendida.\n\nTese: “Embora o último século tenha apresentado uma mudança significativa nas leis trabalhistas e na defesa dos direitos dos trabalhadores, ainda é comum a exploração em algumas profissões, especialmente de trabalhadores rurais e de domésticas, com regimes de trabalho que configuram a chamada ‘escravidão moderna’.”',
    items: [[
      'Dê continuidade à tese, produzindo, com suas palavras, uma síntese do depoimento de Cíntia, texto III, para o embasamento. Utilize recursos linguísticos de inserção do discurso do outro.',
      'É o que mostra o depoimento de Cíntia. Segundo ela, sua tia Rita, empregada doméstica em Mauá (SP) nos anos 1990, passou a ser humilhada depois que vizinhos a acharam mais bonita que a filha da patroa. Cíntia conta que a patroa cortou o cabelo da tia à força, proibiu-a de usar acessórios e passou a tratá-la no masculino. Relata ainda que, em alguns meses, o salário foi pago em chinelos. O caso confirma que, mesmo com leis de proteção, há quem trate a trabalhadora como propriedade.',
      ['Continua o parágrafo ligando o relato à tese.', 'Usa marcas do discurso alheio: “segundo”, “conforme”, verbos de dizer.', 'Resume os abusos: cabelo cortado, proibições, pagamento em chinelos.', 'Escreve com palavras próprias.'],
    ]],
  },
  {
    code: 'b01', topicId: 'bio_genetica', topic: 'Herança autossômica e alelo letal',
    prompt: 'Ao analisarmos um heredograma de uma doença ligada a cromossomo autossômico, observamos que os pais têm fenótipos idênticos e um filho com fenótipo diferente deles. Com base nessas informações, responda:',
    items: [
      ['De acordo com os genótipos, como os pais podem ser caracterizados?', 'Como heterozigotos (Aa). Se os dois têm o mesmo fenótipo e geram um filho com fenótipo diferente, este é homozigoto recessivo (aa) e recebeu um alelo a de cada um. Os pais têm, portanto, o alelo a, encoberto pelo dominante.', ['Ambos heterozigotos (Aa).', 'O filho é homozigoto recessivo.']],
      ['Na hipótese de se tratar de alelo letal, qual a probabilidade de o casal ter outra criança com o genótipo do primeiro filho?', '1/3 (cerca de 33%). O cruzamento Aa × Aa produz 1 AA : 2 Aa : 1 aa. Se o genótipo AA for letal e não chegar a nascer, restam três possibilidades entre os nascidos, 2 Aa e 1 aa, e a chance de aa passa de 1/4 para 1/3.', ['Um dos quatro genótipos é inviável.', 'Probabilidade de 1/3 (33%).']],
      ['Como você define o termo alelo?', 'Alelos são as versões diferentes de um mesmo gene, que ocupam o mesmo lugar (lócus) em cromossomos homólogos. Surgem por mutação e podem determinar variações de uma característica.', ['Formas ou versões diferentes de um mesmo gene.']],
    ],
    note: 'O item b não diz qual genótipo é letal. A resposta da banca só se aplica se for o homozigoto dominante (AA), já que o primeiro filho, aa, nasceu.',
  },
  {
    code: 'b02', topicId: 'bio_ecologia', topic: 'Savanização da Amazônia',
    prompt: 'A Amazônia é o bioma mais preservado do Brasil, mas atividades humanas como a conversão de florestas em pastagens e plantações, construção de barragem em rios e de rodovias, além de atividades de mineração têm colocado em risco a floresta amazônica. Somados a estas intervenções, os efeitos das mudanças climáticas globais podem afetar a capacidade desta floresta tropical se recuperar dos impactos antrópicos.',
    items: [
      ['Considerando que as mudanças climáticas podem levar ao aumento da sazonalidade (separação entre estações secas e úmidas) e redução da pluviosidade em parte da região Amazônica, qual tipo de bioma brasileiro substituiria a floresta tropical?', 'O Cerrado, a savana brasileira, bioma de clima com estação seca bem marcada. O processo é chamado de savanização.', ['Cerrado ou savana.']],
      ['Descreva três características desse novo bioma que se estabeleceria na região Amazônica dadas as condições apresentadas em (A).', '1) Árvores baixas, esparsas e de tronco retorcido. 2) Casca grossa e outras adaptações ao fogo. 3) Raízes profundas, que alcançam a água do subsolo na estação seca. Também valem o solo coberto por gramíneas e a queda das folhas de parte das árvores na seca.', ['Três entre: árvores pequenas, esparsas e retorcidas; adaptação ao fogo; raízes profundas; cobertura de gramíneas; folhas que caem na seca.']],
      ['A Amazônia é considerada como um dos maiores estoques de carbono do planeta e reguladora do regime hídrico local e regional. Considerando os impactos do desmatamento e conversão da floresta em outros tipos de ecossistemas, descreva duas consequências destas modificações.', '1) O carbono guardado na biomassa vai para a atmosfera como CO₂, quando a vegetação é queimada ou se decompõe, e intensifica o aquecimento global. 2) A evapotranspiração diminui e menos vapor de água vai para o ar; chove menos na região e também em outras, como o Centro-Sul, que recebem essa umidade pelos “rios voadores”. Há ainda a perda de espécies que só existem ali.', ['Liberação de carbono e efeito sobre o clima.', 'Alteração do regime de chuvas, com menos precipitação (ou perda de espécies endêmicas).']],
    ],
  },
  {
    code: 'b03', topicId: 'bio_genetica', topic: 'Intolerância à lactose e expressividade',
    prompt: 'A espécie humana é capaz de utilizar a lactose como fonte de carboidrato há alguns milênios, sendo muitas vezes associada essa capacidade a tribos de pastores de regiões específicas da Europa e da África. Todavia, alguns indivíduos reduzem drasticamente a capacidade de expressar o gene que produz a enzima que degrada a lactose na fase adulta, variando consideravelmente entre os indivíduos. Essa deficiência é denominada intolerância à lactose. Em relação à genética da intolerância citada acima, responda.',
    items: [
      ['Qual a diferença entre as enzimas lactases produzidas pelos indivíduos tolerantes e não tolerantes citados acima?', 'Não há diferença na enzima: é a mesma lactase. O que muda é a quantidade. Nos intolerantes, a expressão do gene cai na fase adulta e pouca enzima é produzida; nos tolerantes, a produção continua em nível normal.', ['A enzima é a mesma.', 'A quantidade produzida é menor nos intolerantes.']],
      ['Considerando indivíduos com capacidade reduzida de metabolizar a lactose, sendo um deles heterozigoto e outro homozigoto recessivo, como seria a degradação da lactose por ambos?', 'O homozigoto recessivo quase não digere a lactose, porque nenhum de seus dois alelos mantém a produção da enzima no adulto. O heterozigoto tem um alelo que a mantém e digere parte da lactose: menos que um homozigoto dominante e mais que o recessivo.', ['Homozigoto recessivo: digestão quase nula.', 'Heterozigoto: digestão parcial ou intermediária.']],
      ['O que indica essa expressividade variada nesses indivíduos intolerantes?', 'Que o mesmo tipo de intolerância se manifesta em graus diferentes de uma pessoa para outra. É a chamada expressividade variável: algumas têm sintomas com pouco leite, e outras toleram quantidades maiores, conforme o nível de lactase que ainda produzem e outros fatores genéticos e ambientais.', ['O grau de intolerância varia entre os indivíduos da população.']],
    ],
  },
  {
    code: 'b04', topicId: 'bio_biotecnologia', topic: 'Transgenia e alelos no arroz tolerante ao calor',
    prompt: 'O aquecimento global vem acarretando uma série de problemas ao atual modo de vida da humanidade, e um dos setores que deve ser bastante afetado é o da produção de alimentos. Uma das alternativas é gerar plantas resistentes à seca e às altas temperaturas através de processos de melhoramento genético. Analise a seguinte situação: um gene de tolerância a altas temperaturas (At) foi identificado em uma variedade de arroz. Para confirmar seu funcionamento, esse gene foi expresso em uma planta transgênica de fumo que passou a ser tolerante a altas temperaturas. Considerando esse cenário, responda as questões:',
    items: [
      ['Essa variedade de arroz pode ser considerada um organismo transgênico?', 'Não. O gene At faz parte naturalmente do genoma dessa variedade. Transgênico é o organismo que recebeu, por engenharia genética, um gene de outra espécie; aqui, é o caso do fumo.', ['Não.', 'O gene ocorre naturalmente no arroz.']],
      ['O fumo transgênico carregava apenas uma cópia do gene do arroz (hemizigoto) e, quando autofecundado, produzirá quantos e quais genótipos tolerantes?', 'Dois. Chamando de “_” a ausência do gene, a autofecundação At_ × At_ resulta em 1 AtAt : 2 At_ : 1 _ _. São tolerantes o AtAt (homozigoto, com duas cópias) e o At_ (hemizigoto, com uma cópia), que somam 3/4 da descendência.', ['Dois genótipos tolerantes.', 'AtAt (homozigoto).', 'At_ (hemizigoto), na proporção 1 : 2.']],
      ['No arroz há várias formas alélicas menos tolerantes às altas temperaturas para este mesmo gene. Assim, todas essas formas alélicas podem estar contidas numa mesma planta diploide tornando-a supertolerante?', 'Não. Uma planta diploide tem dois cromossomos homólogos de cada par e, portanto, no máximo dois alelos em cada lócus. Os demais alelos existem na população, distribuídos em outros indivíduos.', ['Não.', 'Um diploide tem no máximo dois alelos por lócus.', 'Os outros alelos estão em outros indivíduos da população.']],
    ],
  },
  {
    code: 'b05', topicId: 'bio_evolucao', topic: 'Tentilhões de Darwin e Hardy-Weinberg',
    prompt: 'Charles Darwin embarcou em uma viagem entre 1831 e 1836 a bordo de um navio. Após seu retorno, ele descreveria os processos de evolução das espécies. Um dos lugares visitados por Darwin foi Galápagos (um conjunto de ilhas no oceano Pacífico pertencente ao país Equador, na América do Sul). Em Galápagos, ele descobriu 14 espécies de pássaros, que ficaram conhecidas por Tentilhões de Darwin. Darwin concluiu que essas espécies teriam se originado de uma única espécie existente no continente. A partir dessa espécie ancestral, indivíduos migraram para as diferentes ilhas, constituindo populações pequenas e encontrando diferentes ambientes e disponibilidade de alimentos. Os bicos se adaptaram aos recursos alimentares e pelo menos 14 eventos de especiação aconteceram e observamos hoje espécies adaptadas a se alimentar de sementes, brotos e insetos. Diante dessa dinâmica de populações responda:',
    items: [
      ['Explique um dos processos evolutivos envolvidos na especiação dos Tentilhões de Darwin.', 'Seleção natural: em cada ilha, os pássaros cujo bico era mais eficiente para o alimento disponível (sementes, brotos ou insetos) sobreviveram e se reproduziram mais, e seus alelos ficaram mais frequentes, o que diferenciou as populações. Também seria possível explicar a migração, que levou a espécie ancestral às ilhas, ou a deriva genética, forte porque poucos indivíduos fundaram cada população.', ['Escolhe um processo: seleção natural, migração ou deriva genética.', 'Explica como ele mudou as populações das ilhas.']],
      ['Qual o modelo de especiação encontrado neste exemplo? Explique este modelo.', 'Especiação alopátrica. O mar isolou as populações em ilhas diferentes e interrompeu o fluxo gênico entre elas. Cada uma acumulou suas próprias mutações, sob seleção e deriva diferentes, até que as diferenças impedissem o cruzamento (isolamento reprodutivo), quando passam a ser espécies distintas.', ['Especiação alopátrica.', 'Isolamento geográfico entre as populações, que evoluem separadas.']],
      ['Imagine que uma das populações encontradas em uma ilha fosse constituída por indivíduos de bicos grandes (AA) em uma frequência de 0,4; indivíduos de bicos médios (Aa) de 0,5 e indivíduos de bicos pequenos (aa) de 0,1. Se esta população se acasalar ao acaso, quais seriam as frequências genotípicas na descendência (próxima geração)?', 'Frequências dos alelos: p(A) = 0,4 + 0,5/2 = 0,65 e q(a) = 0,1 + 0,5/2 = 0,35. Com acasalamento ao acaso: AA = p² = 0,4225; Aa = 2pq = 0,4550; aa = q² = 0,1225. A soma é 1.', ['p = 0,65 e q = 0,35.', 'AA = 0,4225.', 'Aa = 0,4550.', 'aa = 0,1225.']],
    ],
  },
  {
    code: 'f01', topicId: 'fis_circuitos', topic: 'Energia e autonomia da bateria de carro elétrico',
    prompt: 'Nos últimos anos, carros elétricos estão se tornando populares por causa da sua praticidade, economia com combustível, manutenção e por questões ambientais. Entretanto, alguns de seus pontos negativos estão na demora para carregamento da bateria e na autonomia do carro (distância máxima percorrida com uma carga completa da bateria). Um determinado modelo de carro elétrico popular possui bateria de 45 kWh e pode ser carregado em casa, em uma tomada comum.',
    items: [
      ['Considere o carregamento doméstico realizado com uma fonte de corrente constante fornecendo 20 A de corrente a 100 V de tensão. Calcule o tempo para o carregamento completo da bateria desse modelo a partir da bateria vazia.', 'Potência da tomada: P = V·i = 100 × 20 = 2000 W = 2 kW. Tempo: Δt = E/P = 45/2 = 22,5 h.', ['P = Vi = 2 kW.', 'Usa Δt = E/P.', '22,5 horas.']],
      ['Considerando o consumo médio de 15 kWh a cada 100 km rodados na cidade, calcule a autonomia do carro.', 'Com 45 kWh, o carro faz 45/15 = 3 trechos de 100 km. Autonomia: 300 km.', ['Relaciona 15 kWh a 100 km.', '300 km.']],
    ],
  },
  {
    code: 'f02', topicId: 'fis_gravitacao_circular', topic: 'Pêndulo simples e altitude',
    prompt: 'A partir da lei de gravitação universal de Newton, sabemos que a aceleração da gravidade pode mudar quando nos afastamos do planeta Terra. Um experimento bastante simples, mas que nos permite estudar tal efeito é o pêndulo simples. Ele é formado por um fio inextensível e razoavelmente comprido de comprimento L = 10,0 m em que se pendura uma massa de 10,0 kg, que pode oscilar. Sabendo que a aceleração da gravidade tem módulo g = C/r², onde r é a distância ao centro da Terra para r maior que o raio do planeta e C = 36 × 10¹³ m³/s²,',
    items: [
      ['Determine o período de pequenas oscilações do pêndulo quando posto a oscilar ao nível do mar. Considere o raio da Terra igual a aproximadamente R = 6000 km e π = 3.', 'g = C/R² = 36 × 10¹³/(6 × 10⁶)² = 10 m/s². T = 2π·√(L/g) = 2 × 3 × √(10/10) = 6 s. A massa pendurada não influi.', ['g = 10 m/s².', 'Usa T = 2π√(L/g).', 'T = 6 s.']],
      ['Suponha agora que o experimento anterior seja repetido em Juiz de Fora, a aproximadamente 600 m de altitude em relação ao nível do mar. Calcule a porcentagem relativa de aumento no período do pêndulo.', 'Substituindo g = C/r² no período, T = 2π·r·√(L/C): o período é proporcional à distância r ao centro da Terra. Então T₂/T₁ = (R + h)/R = 1 + h/R, e o aumento relativo é h/R = 600/(6 × 10⁶) = 10⁻⁴ = 0,01%.', ['T é proporcional a r (distância ao centro da Terra).', 'Aumento relativo igual a h/R.', '0,01%.']],
    ],
  },
  {
    code: 'f03', topicId: 'fis_eletrostatica', topic: 'Experimento de Millikan',
    prompt: 'Em um experimento curioso, publicado em 1913, o cientista R. A. Millikan mostrou um resultado surpreendente: qualquer objeto carregado tem a quantidade de carga igual a um múltiplo inteiro da carga elétrica do elétron |e| = 1,6 × 10⁻¹⁹ C. No experimento, borrifam-se gotículas esféricas de óleo carregadas positivamente, com raio r = 1 µm, numa região com campo elétrico uniforme com direção vertical. O campo é originado entre duas placas metálicas paralelas na horizontal de um capacitor. O movimento de queda das gotas é desacelerado até que as gotas param quando o módulo do campo elétrico é ajustado para o valor de E = 1,0 × 10⁵ N/C.\n\nDados: g = 10 m/s²; densidade do óleo = 800 kg/m³; volume da esfera = 4πr³/3. Despreze possíveis efeitos de empuxo e considere π = 3.',
    items: [
      ['Na situação de equilíbrio estático, faça um diagrama de forças para uma das gotículas. Indique no diagrama a direção do campo elétrico na região entre as placas para que haja tal equilíbrio.', 'Duas forças verticais de mesmo módulo agem sobre a gota: o peso P, para baixo, e a força elétrica F, para cima. Como a gota é positiva, a força tem o mesmo sentido do campo; logo, o campo elétrico é vertical e aponta para cima (placa positiva embaixo).', ['Peso para baixo.', 'Força elétrica para cima, com o mesmo módulo.', 'Campo elétrico vertical, para cima.']],
      ['Determine o valor, em múltiplos inteiros de |e|, da carga total de uma gota parada no experimento.', 'Volume: 4 × 3 × (10⁻⁶)³/3 = 4 × 10⁻¹⁸ m³. Massa: 800 × 4 × 10⁻¹⁸ = 3,2 × 10⁻¹⁵ kg. Peso: 3,2 × 10⁻¹⁴ N. No equilíbrio, q·E = P, logo q = 3,2 × 10⁻¹⁴/10⁵ = 3,2 × 10⁻¹⁹ C, que equivale a 2|e|.', ['Iguala peso e força elétrica.', 'Peso de 3,2 × 10⁻¹⁴ N.', 'q = 2|e|.']],
    ],
  },
  {
    code: 'f04', topicId: 'fis_eletromagnetismo', topic: 'Espiras que anulam o campo da Terra',
    prompt: 'Em laboratórios de física atômica e molecular costuma-se blindar o local para anular o campo magnético terrestre construindo-se espiras circulares que envolvem a região espacial em que ocorre o experimento. Considere uma blindagem formada por duas espiras iguais de raio R = 0,3 m, alimentadas pela mesma corrente I, como indica a figura. Elas repousam nos planos xz e yz de um sistema de coordenadas cartesianas com origem no ponto O, que é também o centro de ambas as espiras. Considere µ₀ = 4π × 10⁻⁷ T·m/A, π = 3 e √2 = 1,4.\n\n[Eixos: x para a direita, y para cima e z saindo da página. Na espira do plano yz, a corrente, no ponto mais alto, segue no sentido de +z. Na espira do plano xz, a corrente vai do eixo +z para o eixo +x pela parte da frente.]',
    figures: [['f04', 'Duas espiras circulares de centro O, uma no plano yz e outra no plano xz, com setas que indicam o sentido da corrente I em cada uma.']],
    items: [
      ['Sabendo que o campo magnético resultante no ponto O é nulo, faça um esboço gráfico que represente a direção e o sentido do campo magnético da Terra neste mesmo ponto.', 'Pela regra da mão direita, a espira do plano xz cria em O um campo B₁ no sentido de +y, e a do plano yz, um campo B₂ no sentido de +x. Os dois têm o mesmo módulo, e a soma aponta para a diagonal, a 45°, entre +x e +y. Para anular essa soma, o campo da Terra tem o mesmo módulo e sentido oposto: fica no plano xy, a 45°, apontando entre −x e −y (para baixo e para a esquerda).', ['Campos das espiras em +x e +y.', 'Campo da Terra oposto à soma, no plano xy, a 45° com os eixos.', 'Sentido para −x e −y.']],
      ['Como o módulo do campo magnético terrestre vale 2,8 × 10⁻⁵ T, determine o valor da corrente I que circula por cada espira.', 'Cada espira cria no centro B = µ₀·I/(2R). Como os campos são perpendiculares e iguais, a soma vale √2·µ₀·I/(2R), que deve ser igual ao campo da Terra. I = 2R·B/(µ₀·√2) = (2 × 0,3 × 2,8 × 10⁻⁵)/(12 × 10⁻⁷ × 1,4) = 10 A.', ['Campo no centro da espira: µ₀I/(2R).', 'Soma perpendicular: fator √2.', 'I = 10 A.']],
    ],
  },
  {
    code: 'f05', topicId: 'fis_circuitos', topic: 'Resistor de proteção para LED',
    prompt: 'Uma lanterna simples e de baixo custo pode ser montada a partir de um circuito composto por uma pilha de 5 V, um resistor de resistência R variável e um LED branco (diodo emissor de luz), ligados em série. O LED é um componente eletrônico que emite luz quando uma corrente passa por ele, sendo que a intensidade da luz emitida aumenta com o valor da corrente. A corrente, por sua vez, pode ser ajustada pelo valor de R. Um dos tipos de LED mais baratos suporta, sem queimar, até 30 mA de corrente, submetido a uma tensão de 3,0 V.',
    items: [
      ['No circuito descrito acima, qual o valor da diferença de potencial entre os terminais do resistor, na situação em que a intensidade de luz emitida pelo LED é máxima?', 'Em série, as tensões se somam: 5 = V_R + 3,0. Logo, V_R = 2,0 V.', ['As tensões do LED e do resistor somam 5 V.', 'V_R = 2 V.']],
      ['Qual o valor mínimo da resistência R para que o LED não queime?', 'A corrente é a mesma nos dois componentes e pode chegar a 30 mA. R = V_R/i = 2,0/0,030 ≈ 66,7 Ω. Com resistência menor, a corrente passaria de 30 mA e o LED queimaria.', ['Usa a corrente máxima de 30 mA.', 'R ≈ 67 Ω.']],
    ],
  },
  {
    code: 'q01', topicId: 'qui_eletroquimica', topic: 'Proteção catódica nas latas de alumínio',
    prompt: 'Os lacres das latas de alumínio são formados por uma liga que contém um alto teor de magnésio. Para a reciclagem dessas latas, recomenda-se não retirar os lacres, pois, assim, a oxidação do alumínio pelo oxigênio do ar é dificultada e o rendimento da reciclagem não é prejudicado. A seguir são apresentados os valores do potencial padrão de redução, E⁰, de alguns metais.\n\nLi⁺(aq) + e⁻ ⇌ Li(s): −3,05 V\nK⁺(aq) + e⁻ ⇌ K(s): −2,93 V\nMg²⁺(aq) + 2e⁻ ⇌ Mg(s): −2,36 V\nAl³⁺(aq) + 3e⁻ ⇌ Al(s): −1,66 V\nZn²⁺(aq) + 2e⁻ ⇌ Zn(s): −0,76 V\nCu²⁺(aq) + 2e⁻ ⇌ Cu(s): −0,34 V\nO₂(g) + 4H⁺(aq) + 4e⁻ ⇌ 2H₂O(l): +1,23 V\n\nCom base nos dados, responda:',
    items: [
      ['Por que o magnésio protege o alumínio da oxidação?', 'Porque o magnésio tem o menor potencial de redução dos dois (−2,36 V contra −1,66 V) e, portanto, maior tendência a se oxidar. Em contato com o alumínio, ele perde elétrons primeiro e é consumido no lugar dele, como metal de sacrifício.', ['Potencial de redução do Mg menor que o do Al.', 'O Mg se oxida no lugar do Al.']],
      ['Considerando uma reação de oxi-redução entre o alumínio e o magnésio, indique o agente redutor e o agente oxidante.', 'Agente redutor: magnésio metálico (Mg), que se oxida e fornece elétrons. Agente oxidante: o íon Al³⁺, que recebe elétrons e se reduz. Equação: 3 Mg + 2 Al³⁺ → 3 Mg²⁺ + 2 Al.', ['Redutor: Mg.', 'Oxidante: Al (Al³⁺).']],
      ['Dos metais citados na tabela, indique um que não proteja o alumínio da oxidação.', 'Zinco (ou cobre). Os dois têm potencial de redução maior que o do alumínio, e em contato com ele quem se oxidaria seria o alumínio.', ['Zn ou Cu.']],
    ],
    note: 'O caderno traz −0,34 V para o cobre, mas o valor tabelado é +0,34 V. A troca de sinal não altera nenhuma das respostas.',
  },
  {
    code: 'q02', topicId: 'qui_equilibrio', topic: 'Acidificação dos oceanos e conchas',
    prompt: 'O aumento da acidez da água do mar nos últimos anos tem ocasionado um desequilíbrio no ambiente marinho; dentre seus efeitos destaca-se a destruição das conchas de alguns animais marinhos. As conchas são compostas principalmente por carbonato de cálcio. Esse processo pode ser representado pelo seguinte equilíbrio químico:\n\nCaCO₃(s) + H₃O⁺(aq) ⇌ Ca²⁺(aq) + HCO₃⁻(aq) + H₂O(l)',
    items: [
      ['Como o pH da água do mar tem sido afetado pelo aumento da emissão de gás carbônico na atmosfera?', 'O pH tem diminuído. Parte do CO₂ se dissolve no mar e reage com a água, formando ácido carbônico, que se ioniza e libera H₃O⁺: CO₂ + H₂O ⇌ H₂CO₃; H₂CO₃ + H₂O ⇌ HCO₃⁻ + H₃O⁺.', ['O pH diminui.', 'O CO₂ forma ácido carbônico com a água.']],
      ['Com base na equação química apresentada acima, escreva a expressão da constante de equilíbrio para a reação do carbonato de cálcio em meio ácido.', 'K = [Ca²⁺]·[HCO₃⁻]/[H₃O⁺]. O CaCO₃, sólido, e a água, que é o solvente, não entram na expressão.', ['Numerador: [Ca²⁺][HCO₃⁻].', 'Denominador: [H₃O⁺].', 'Sem o sólido e sem a água.']],
      ['De acordo com o princípio de Le Chatelier, qual a consequência para as conchas dos animais marinhos com o aumento da emissão de gás carbônico para a atmosfera?', 'As conchas se dissolvem. Mais CO₂ aumenta a concentração de H₃O⁺, um dos reagentes; o equilíbrio se desloca para a direita, para consumi-lo, e gasta CaCO₃ sólido. As conchas ficam mais finas e frágeis.', ['A concentração de H₃O⁺ aumenta.', 'O equilíbrio se desloca para os produtos.', 'O CaCO₃ da concha se dissolve.']],
    ],
  },
  {
    code: 'q03', topicId: 'qui_cinetica', topic: 'Teoria das colisões em três recipientes',
    prompt: 'Duas substâncias no estado gasoso, X e Y, reagem em três recipientes fechados. As figuras representam a reação entre X e Y em cada um desses recipientes. [Os três contêm quatro partículas de X e quatro de Y. O recipiente 1 é o menor; os recipientes 2 e 3 têm o mesmo tamanho.]\n\nSabendo-se a relação entre volume (V1 < V2 = V3) e temperatura (T1 = T2 > T3) entre os recipientes, responda os itens de acordo com a teoria das colisões moleculares.',
    figures: [['q03', 'Três recipientes com quatro círculos vazios (X) e quatro cheios (Y) em cada um. O recipiente 1 é menor que os recipientes 2 e 3, iguais entre si.']],
    items: [
      ['Em qual dos recipientes a velocidade de reação será maior? Justifique.', 'No recipiente 1. Ele tem o mesmo número de partículas que os outros, em volume menor: a concentração é maior e as colisões são mais frequentes. Sua temperatura é igual à do recipiente 2 e maior que a do 3. Reúne, portanto, a maior concentração e a maior temperatura.', ['Recipiente 1.', 'Menor volume, maior concentração.', 'Mais colisões por unidade de tempo.']],
      ['Comparando os recipientes que apresentam o mesmo volume, qual apresentará maior velocidade de reação? Justifique.', 'O recipiente 2. Os recipientes 2 e 3 têm a mesma concentração, mas T2 > T3. Em temperatura maior, as partículas se movem mais depressa, colidem mais vezes e uma fração maior das colisões atinge a energia de ativação.', ['Recipiente 2.', 'Maior temperatura, com mais colisões ou colisões mais energéticas.']],
      ['Explique como pode-se aumentar a velocidade dessa reação no recipiente 1, mantendo a temperatura constante.', 'Aumentando a concentração dos gases, por adição de mais X ou Y ou por redução do volume (aumento da pressão), o que eleva a frequência das colisões. Outra opção é usar um catalisador, que diminui a energia de ativação.', ['Aumentar a concentração ou a pressão, reduzir o volume ou usar catalisador.']],
    ],
  },
  {
    code: 'q04', topicId: 'qui_organica_fundamentos', topic: 'Isomeria óptica da carvona',
    prompt: 'Um estudante foi ao laboratório e encontrou dois frascos com a seguinte informação nos rótulos: CARVONA – C₁₀H₁₄O. No entanto, ao abrir os frascos, o estudante percebeu que um deles exalava o cheiro de hortelã e o outro, o cheiro de cominho. Intrigado, ele resolveu determinar algumas propriedades físicas como a solubilidade, ponto de ebulição e desvio da luz plano polarizada. Os dois compostos apresentaram a mesma solubilidade e o mesmo ponto de ebulição, no entanto, o desvio da luz plano polarizada foi observado em sentidos opostos, mas com o mesmo valor numérico em módulo, para os dois compostos. O estudante concluiu que se tratava de isômeros ópticos.\n\n[Carvona: anel de seis carbonos com uma carbonila; ao lado dela, uma dupla C=C cujo primeiro carbono tem um grupo CH₃. No carbono do anel oposto a esse, há um grupo isopropenila, –C(CH₃)=CH₂.]\n\nBaseado nas informações do texto acima e na estrutura química da Carvona, responda.',
    figures: [['q04', 'Fórmula de linha da carvona: anel de seis carbonos com C=O, dupla ligação com um grupo metila e, na parte de baixo, um grupo isopropenila.']],
    items: [
      ['Represente, de forma adequada, os isômeros ópticos da molécula.', 'O único carbono quiral é o do anel que sustenta o grupo isopropenila: ele se liga a H, à isopropenila e a dois lados diferentes do anel. Desenham-se duas estruturas iguais, que diferem só nesse carbono: em uma, a isopropenila aparece em cunha cheia, para a frente do plano, com o H em cunha tracejada; na outra, o contrário. Também se pode desenhar a molécula e sua imagem no espelho.', ['Identifica o carbono ligado à isopropenila como centro quiral.', 'Representa os dois enantiômeros com cunhas opostas ou como imagens especulares.']],
      ['O que deve ocorrer se o estudante realizar o teste do desvio da luz plano polarizada com uma mistura equimolar (igual concentração) dos dois compostos?', 'Não haverá desvio. A mistura é racêmica: cada enantiômero gira o plano da luz no mesmo ângulo, um para a direita e outro para a esquerda, e os efeitos se cancelam. Ela é opticamente inativa.', ['Nenhum desvio (mistura opticamente inativa, racêmica).', 'Desvios iguais em módulo e opostos se anulam.']],
      ['Escreva, utilizando fórmula estrutural de linha, a fórmula estrutural do produto da reação química da Carvona com excesso de água em meio ácido.', 'A água se adiciona às duas ligações duplas C=C, segundo a regra de Markovnikov: o H vai para o carbono mais hidrogenado e o OH para o menos hidrogenado. No anel, o OH fica no carbono que já tem o CH₃, vizinho à carbonila. Na isopropenila, fica no carbono central, que forma o grupo –C(CH₃)₂OH. A carbonila é mantida. Produto: anel cicloexanona com OH e CH₃ no mesmo carbono, ao lado da C=O, e com –C(CH₃)₂OH no lugar da isopropenila (C₁₀H₁₈O₃).', ['Adição de água às duas ligações C=C.', 'OH nos carbonos menos hidrogenados (Markovnikov).', 'Carbonila mantida.']],
    ],
    note: 'O produto do item c segue a resposta da banca. Na prática, a dupla vizinha à carbonila é pobre em elétrons e tende a receber o OH no outro carbono; a regra de Markovnikov é uma simplificação nesse caso.',
  },
  {
    code: 'q05', topicId: 'qui_organica_fundamentos', topic: 'Tolueno: derivados e isomeria de posição',
    prompt: 'Em abril de 2024, a Companhia Estadual de Águas e Esgotos do Rio de Janeiro, a Cedae, interrompeu por 40 horas o abastecimento de água tratada em cinco cidades do estado devido à contaminação por tolueno (ou metilbenzeno, C₇H₈). A quantidade de tolueno detectada na água foi o dobro do que é permitido pela legislação brasileira.',
    items: [
      ['O tolueno pode ser biodegradado por fungos e bactérias na presença de oxigênio. Nesse processo são formados vários compostos químicos, dentre eles o 4-hidroxitolueno, o ácido propanoico e o etanal. Represente, utilizando fórmula estrutural de linha, esses três compostos.', '4-hidroxitolueno: anel benzênico com CH₃ em um carbono e OH no carbono oposto (posição para). Ácido propanoico: CH₃CH₂COOH, em linha, dois traços que terminam em um carbono com C=O e OH. Etanal: CH₃CHO, em linha, um traço que termina em um carbono com C=O e H.', ['4-hidroxitolueno: anel com CH₃ e OH em posições opostas.', 'Ácido propanoico: três carbonos com —COOH na ponta.', 'Etanal: dois carbonos com —CHO.']],
      ['Represente, utilizando fórmula estrutural de linha, os dois isômeros do 4-hidroxitolueno.', '2-hidroxitolueno: OH no carbono vizinho ao do CH₃ (posição orto). 3-hidroxitolueno: OH separado do carbono do CH₃ por um carbono do anel (posição meta).', ['2-hidroxitolueno (orto).', '3-hidroxitolueno (meta).']],
      ['Classifique o tipo de isomeria existente entre os isômeros.', 'Isomeria plana de posição. Os três têm a mesma fórmula molecular (C₇H₈O), a mesma cadeia e a mesma função, fenol; muda apenas a posição do OH em relação ao CH₃.', ['Isomeria de posição.']],
    ],
  },
];

const y2024: Entrada[] = [
  {
    code: 'p01', topicId: 'por_texto', topic: 'Sentido de “morte social”',
    prompt: TEXTO_PALMARES,
    items: [[
      'Explique o sentido da expressão “morte social”, utilizada no texto I por Ynaê Lopes dos Santos.',
      '“Morte social” é o apagamento da pessoa como sujeito enquanto ela ainda vive. A escravização retirava dos africanos o nome, a família, a origem e a voz, e deixava registrados apenas números de um comércio. O caso de Aca Inene mostra isso: não há relato em primeira pessoa nem dados sobre sua viagem, e quase tudo o que restou foi o nome. A palavra “morte” é metafórica: a perda é da existência reconhecida pela sociedade.',
      ['Apagamento ou invisibilização da pessoa escravizada.', 'Redução a números e estatísticas, sem registro da própria história.', 'Relaciona ao caso de Aca Inene ou à falta de testemunhos.'],
    ]],
    note: 'O artigo foi abreviado; as reticências entre colchetes marcam os cortes.',
  },
  {
    code: 'p02', topicId: 'por_texto', topic: 'Tese do artigo sobre Aca Inene',
    prompt: TEXTO_PALMARES,
    items: [[
      'Qual é o principal ponto de vista que Ynaê Lopes dos Santos defende no texto I? Reescreva-o com suas palavras.',
      'A autora defende que recuperar a história de mulheres africanas escravizadas, mesmo a partir de um único nome, é necessário para compreender a resistência à escravidão e a própria história do Brasil. O silêncio dos documentos não significa que elas foram passivas: esconde o papel de liderança que tiveram, como o de Aca Inene em Palmares.',
      ['O apagamento dos registros de pessoas escravizadas, em especial das mulheres.', 'Reconhecê-las permite entender suas lutas e a história do Brasil.', 'Texto com palavras próprias.'],
    ]],
    note: 'O artigo foi abreviado; as reticências entre colchetes marcam os cortes.',
  },
  {
    code: 'p03', topicId: 'por_texto', topic: 'Sequência argumentativa com “No entanto”',
    prompt: `${TEXTO_PALMARES}\n\nLeia outro excerto do mesmo texto:\n\n“Aca Inene provavelmente chegou ao Brasil nas décadas de 1640 e 1650, e decidiu resistir à escravidão por meio da fuga para Palmares, tornando-se uma espécie de matriarca do quilombo que foi muito mais do que um punhado de escravizados fugidos.”`,
    items: [[
      'O trecho lido apresenta um fato sobre Aca Inene. Continue o trecho, escrevendo uma sequência argumentativa iniciada com a conjunção “No entanto”.',
      'No entanto, seu nome quase não aparece nos livros escolares, o que alimenta a ideia falsa de que as mulheres escravizadas aceitaram a violência sem reagir. Ensinar trajetórias como a dela é necessário para que a resistência negra, e o papel das mulheres nela, deixe de ser tratada como exceção.',
      ['Começa com “No entanto” e estabelece oposição ao trecho.', 'Traz argumento (opinião defendida), e não apenas outro fato.', 'Mantém o tema: apagamento ou liderança das mulheres escravizadas.', 'Coesão e norma-padrão.'],
    ]],
    note: 'O artigo foi abreviado; as reticências entre colchetes marcam os cortes.',
  },
  {
    code: 'p04', topicId: 'por_texto', topic: 'Neologismo “aquilombar” em Conceição Evaristo',
    prompt: 'Texto II: poema “Tempo de nos aquilombar”, de Conceição Evaristo (O Globo). [O poema tem quatro estrofes, todas iniciadas por “É tempo de”. As primeiras aconselham cautela diante do perigo: andar em silêncio fingido, buscar a hora certa de gritar, vigiar o caminho. A terceira fala em não soltar a mão de ninguém e em unir as mãos com tática. A última convoca:]\n\n“É tempo de formar novos quilombos,\nem qualquer lugar que estejamos,\n[...]\na mística quilombola persiste afirmando:\n‘a liberdade é uma luta constante’.”',
    items: [[
      'Ao utilizar a palavra “aquilombar”, no texto II, Conceição Evaristo criou um neologismo. Explique o seu sentido e como a palavra operou um efeito argumentativo no âmbito de um texto poético.',
      '“Aquilombar” é um verbo formado a partir de “quilombo” e significa reunir-se, criar coletivos de proteção e de luta, como os quilombos fizeram. O efeito argumentativo está em transformar a memória histórica em ação: o verbo, com o “nos” do título e a repetição de “É tempo de”, convoca o leitor negro a agir agora, em conjunto. A palavra traz nela mesma o argumento do poema, o de que a liberdade ainda exige a organização que os quilombos já praticavam.',
      ['Sentido: unir-se, reunir-se, formar coletivos.', 'Deriva de quilombo e retoma sua resistência.', 'Efeito argumentativo: convocar o leitor à ação ou à luta pela liberdade.'],
    ]],
    note: 'O poema é protegido por direitos autorais e não foi reproduzido na íntegra: o enunciado descreve as estrofes e cita só os versos necessários.',
  },
  {
    code: 'p05', topicId: 'por_norma_culta', topic: 'Classe de palavras: aquilombar e aquilombamento',
    prompt: 'Texto II: no poema “Tempo de nos aquilombar”, Conceição Evaristo convida os leitores a “formar novos quilombos, em qualquer lugar que estejamos”.\n\nTexto III: trecho de “É tempo de se aquilombar”, de Joselicio Junior (Revista Fórum, 2019). “[...] Lutamos contra a escravização dos nossos corpos por mais de três séculos e neste processo construímos alternativas de sociabilidade, que foram os quilombos. O aquilombamento foi uma experiência concreta, que demonstrou na prática que era possível construir uma outra sociedade mais humana, mais justa, mais ambientalmente viável. Os quilombos são o resultado da ousadia, da perspicácia de um povo que não se curvou diante das dificuldades [...].”',
    items: [[
      'Joselicio Junior emprega no texto III, assim como Conceição Evaristo no texto II, um neologismo derivante da palavra “quilombo”. Justifique a relevância da troca de classe de palavras (aquilombar: verbo no infinitivo / aquilombamento: substantivo) de acordo com a intenção comunicativa dos autores dos textos.',
      'Cada classe serve a uma intenção. O verbo “aquilombar” indica ação, e Conceição Evaristo quer que o leitor aja: o poema é um chamado para formar novos coletivos. O substantivo “aquilombamento” dá nome a um processo e o trata como algo acontecido, que se pode analisar. É o que Joselicio Junior precisa, pois ele explica e avalia uma “experiência concreta” do passado para mostrar que outra sociedade foi possível. O primeiro convoca, e o segundo conceitua.',
      ['Verbo: ação, convocação do leitor (Conceição Evaristo).', 'Substantivo: nomeia o processo ou resultado, para explicar (Joselicio Junior).', 'Relaciona a classe de palavras à intenção de cada texto.'],
    ]],
    note: 'O poema de Conceição Evaristo não foi reproduzido na íntegra; o texto III foi abreviado.',
  },
  {
    code: 'b01', topicId: 'bio_fisio_animal', topic: 'Métodos contraceptivos e prevenção de ISTs',
    prompt: '“Estima-se que 225 milhões de mulheres em países em desenvolvimento gostariam de retardar ou parar de engravidar, mas não estão usando qualquer método de contracepção. As razões para isso incluem: escolha limitada de métodos; acesso limitado à contracepção, sobretudo entre os jovens, os segmentos mais pobres da população ou pessoas solteiras; medo ou experiência de efeitos colaterais; oposição cultural ou religiosa; má qualidade dos serviços disponíveis; erros de princípio dos usuários e provedores; as barreiras de gênero. [...]” (rets.epsjv.fiocruz.br, 2022.)\n\nSobre métodos contraceptivos, responda às questões abaixo:',
    items: [
      ['O diafragma é um método contraceptivo de ação mecânica. Indique o local onde o diafragma é colocado (ou inserido) no aparelho reprodutor feminino e como ele funciona.', 'É colocado no fundo da vagina, cobrindo o colo do útero, antes da relação. Funciona como barreira física: impede que os espermatozoides entrem no útero e cheguem ao ovócito. Costuma ser usado com espermicida, que aumenta sua eficácia.', ['Local: fundo da vagina, sobre o colo do útero.', 'Barreira que impede a passagem dos espermatozoides.']],
      ['Explique um (1) mecanismo de ação do dispositivo intrauterino (DIU) de metal.', 'O cobre libera íons tóxicos para os espermatozoides, que perdem a mobilidade ou morrem antes de chegar ao ovócito, e a fecundação não ocorre. O DIU também causa no endométrio uma reação inflamatória local que dificulta a implantação.', ['O cobre inutiliza os espermatozoides e impede a fecundação, ou o DIU dificulta a implantação no útero.']],
      ['Considerando-se todos os métodos contraceptivos, qual é o mais eficiente para evitar também as ISTs (infecções sexualmente transmissíveis) em indivíduos sexualmente ativos?', 'O preservativo (camisinha), masculino ou feminino. Ele impede o contato com secreções e com a maior parte das mucosas; os demais métodos evitam a gravidez, mas não as infecções.', ['Preservativo (camisinha).']],
    ],
  },
  {
    code: 'b02', topicId: 'bio_genetica', topic: 'Herança poligênica e melanina',
    prompt: 'Raças humanas não existem como entidades biológicas, diz geneticista\n\n“Se é inegável concluir que o racismo ainda existe – e tem força – a ideia de que a espécie humana pode ser dividida em raças está cada vez mais obsoleta. [...] Os geneticistas descobriram que a constituição genética de todos os indivíduos é semelhante o suficiente para que a pequena porcentagem de genes que se distinguem (que inclui a aparência física, a cor da pele etc.) não justifique a classificação da sociedade em raças. [...]” (UOL, 2013.)\n\nBaseado no texto acima e nos seus conhecimentos sobre Biologia, responda às seguintes questões:',
    items: [
      ['Qual é o tipo de herança genética responsável pela cor de pele em humanos?', 'Herança quantitativa, também chamada poligênica: vários genes contribuem para a mesma característica, com efeitos que se somam.', ['Herança quantitativa, poligênica ou multifatorial.']],
      ['Relacione esse tipo de herança genética com a grande diversidade fenotípica de cor de pele em humanos.', 'Como muitos genes participam e o efeito de cada alelo se soma ao dos demais, há grande número de combinações possíveis, e cada uma leva a uma quantidade de melanina um pouco diferente. O resultado é uma variação contínua, sem classes separadas. O ambiente aumenta essa variação, porque a exposição ao sol estimula a produção de melanina.', ['Vários genes com efeito somado, muitas combinações.', 'Variação contínua do fenótipo.', 'Influência da radiação solar.']],
      ['A melanina é o pigmento responsável pela cor dos olhos, cabelos e pele. Discuta a função evolutiva da melanina para os humanos.', 'A melanina absorve a radiação ultravioleta e protege as células da pele de danos no DNA. Nas regiões de sol intenso onde a espécie surgiu, na África, a pele escura foi favorecida pela seleção natural. Nas populações que migraram para regiões com menos radiação, a pele clara passou a ser vantajosa: deixa passar mais UV, necessário para a pele produzir vitamina D.', ['A melanina protege da radiação UV.', 'Pele escura favorecida em regiões de muita radiação.', 'Pele clara favorecida onde há pouca, pela produção de vitamina D.']],
    ],
  },
  {
    code: 'b03', topicId: 'bio_ecologia', topic: 'Garimpo e os ciclos do carbono e da água',
    prompt: 'A questão apresenta dois ciclos biogeoquímicos.\n\n[Ciclo do carbono: a seta 1 vai do CO₂ da atmosfera para uma árvore; as setas 2 saem de bois e de uma árvore para a atmosfera; a seta 3 vai de restos de seres vivos no solo para um depósito subterrâneo; a seta 4 sai de uma fábrica para a atmosfera.]\n\n[Ciclo da água: A, setas da superfície para o interior do solo, acima do lençol freático; B, chuva que cai de uma nuvem; C, setas que sobem de árvores para a atmosfera; D, passagem de vapor a nuvem; E, setas que sobem de um lago.]\n\nEm relação a essas imagens, responda às questões que seguem:',
    items: [
      ['Considerando o ciclo do gás carbônico, indique como ocorre a absorção e o retorno do carbono entre os organismos vivos e a atmosfera. Os números da figura podem ser indicados como referência dos processos.', 'A absorção ocorre pela fotossíntese (1): plantas e outros seres autótrofos retiram CO₂ do ar e formam matéria orgânica. O retorno se dá pela respiração de vegetais e animais (2), que oxida essa matéria e devolve CO₂ à atmosfera.', ['Absorção: fotossíntese (1).', 'Retorno: respiração de plantas e animais (2).']],
      ['Considerando o ciclo da água, indique os processos que ocorrem em “A” e “C”.', 'A: infiltração da água no solo, que abastece o lençol freático. C: transpiração das plantas (ou evapotranspiração), que devolve vapor de água à atmosfera.', ['A: infiltração.', 'C: transpiração ou evapotranspiração.']],
      ['“A mineração ilegal em terras indígenas da Amazônia Legal aumentou 1.217% nos últimos 35 anos. De 1985 para 2020, a área atingida pela atividade garimpeira passou de 7,45 km² para 102,16 km². Conforme alerta a Divisão de Observação da Terra e Geoinformática do INPE, o que geralmente ocorre na mineração praticada na Amazônia Legal, incluindo nas terras indígenas, é que o desmatamento precede o garimpo. Quase todo o garimpo ilegal (95%) fica em apenas três terras indígenas: a Kayapó, a Munduruku e a Yanomami.” Observando as figuras acima e levando em consideração a participação da cobertura vegetal nos ciclos do carbono e da água, responda como a atividade do garimpo, em grande escala, interfere no fluxo do carbono e no fluxo hidrológico.', 'O garimpo começa com desmatamento. No ciclo do carbono, há menos plantas para fazer fotossíntese, menos CO₂ é retirado do ar, e a queima ou a decomposição da vegetação derrubada libera ainda mais. No ciclo da água, a transpiração diminui, menos vapor vai para a atmosfera, formam-se menos nuvens e chove menos; o solo descoberto também absorve menos água e sofre mais erosão.', ['Desmatamento reduz a fotossíntese e aumenta o CO₂ atmosférico.', 'Reduz a transpiração, o vapor de água e as chuvas.']],
    ],
    note: SEM_FIGURA,
  },
  {
    code: 'b04', topicId: 'bio_genetica', topic: 'Gene SRY e deleção no cromossomo Y',
    prompt: 'O ser humano possui 2n = 46 cromossomos. As mulheres apresentam 22 pares autossômicos mais dois cromossomos sexuais XX (46, XX) e os homens 22 pares autossômicos mais os sexuais XY (46, XY). O gene SRY está presente no cromossomo Y em uma região que não tem homologia com o cromossomo X. Além disso, esse gene está relacionado com a formação e diferenciação dos testículos no desenvolvimento embrionário. Com a formação dos testículos, estes produzirão testosterona, que, em ação com outros hormônios, promoverá o desenvolvimento dos órgãos genitais masculinos e de outras características masculinas. Dessa forma, responda:',
    items: [
      ['Qual o tipo de herança relacionada ao gene SRY?', 'Herança restrita ao sexo, também chamada holândrica ou ligada ao Y: o gene fica na região do Y sem homologia com o X e passa apenas de pai para filho homem.', ['Herança ligada ao Y, restrita ao sexo ou holândrica.']],
      ['Se um espermatozoide, contendo o cromossomo Y com o gene SRY deletado, fecundar um ovócito, qual será a constituição cromossômica do zigoto formado? O que acontecerá com a expressão do gene SRY no embrião em desenvolvimento?', 'O zigoto será 46, XY: a deleção retira um trecho do Y, mas não o cromossomo inteiro. O gene SRY não será expresso, pois não existe em nenhuma célula do embrião. Sem ele, os testículos não se formam, não há produção de testosterona testicular e os genitais masculinos não se desenvolvem; o desenvolvimento segue o padrão feminino.', ['Constituição 46, XY (44 autossomos + XY).', 'O SRY não será expresso, porque está ausente.', 'Não há formação de testículos nem dos caracteres masculinos.']],
      ['A deleção enquadra-se em qual tipo de alteração cromossômica? Justifique sua resposta.', 'Alteração estrutural. O cromossomo perde um segmento, e sua estrutura muda, mas o número total de cromossomos continua sendo 46. Nas alterações numéricas é a quantidade de cromossomos que varia, como na trissomia do 21.', ['Alteração estrutural.', 'Perda de um segmento, sem mudança no número de cromossomos.']],
    ],
  },
  {
    code: 'b05', topicId: 'bio_ecologia', topic: 'Petróleo na foz do Amazonas e energias limpas',
    prompt: 'Texto III: “Atualmente, estão em tramitação no governo brasileiro propostas e projetos para a extração de petróleo na região onde o rio Amazonas deságua no oceano Atlântico. O projeto liderado pela Petrobras pretende explorar uma extensão de 2.200 km ao longo da costa brasileira, chamada de Margem Equatorial, e prevê a perfuração de 16 poços exploratórios de petróleo.” (petroleohoje, acesso em 20 jun. 2023.)\n\nTexto IV: “A foz do rio Amazonas é uma área de grande importância ambiental, sendo uma das regiões mais biodiversas e ecologicamente sensíveis do planeta. O Ministério Público Federal (MPF) no Amapá recomendou ao [...] IBAMA indeferir licença para exploração de petróleo na região por considerar insuficiente o Estudo de Impacto Ambiental (EIA) que não prevê possíveis impactos ambientais e socioeconômicos.” (camara.leg.br, acesso em 20 jun. 2023.)\n\nDiante dos dados apresentados pelas notícias:',
    items: [
      ['Cite dois exemplos de geração de energia sustentável sem uso de combustíveis fósseis.', 'Energia solar e energia eólica. Também são aceitas hidrelétrica, geotérmica, das marés e de biomassa.', ['Duas fontes renováveis: solar, eólica, hidrelétrica, geotérmica, marés ou biomassa.']],
      ['Indique três possíveis impactos ambientais que podem ocorrer caso o projeto de extração de petróleo na foz do rio Amazonas seja executado.', '1) Vazamentos de óleo, que contaminam a água e intoxicam ou sufocam animais, como aves e peixes. 2) Danos aos recifes de corais e aos manguezais da região, com perda de espécies, algumas ainda desconhecidas. 3) Menor entrada de luz sob a mancha de óleo, que reduz a fotossíntese do fitoplâncton e afeta toda a cadeia alimentar. A queima do petróleo extraído ainda aumentaria a emissão de CO₂.', ['Três impactos distintos: vazamento de óleo, perda de biodiversidade, dano a corais ou manguezais, menos fotossíntese, dano às teias tróficas, mais CO₂.']],
    ],
  },
  {
    code: 'f01', topicId: 'fis_ondas_fundamentos', topic: 'Massa-mola: período e massa',
    prompt: 'Um bloco, de massa m desconhecida, está preso a uma mola, de constante elástica também desconhecida. O bloco realiza um movimento harmônico simples em torno da sua posição de equilíbrio. O período de oscilação, proporcional à raiz quadrada da massa do bloco, é medido como 2,0 s. Adicionando-se 5,0 kg ao bloco de massa desconhecida, o período de oscilação aumenta em 1,0 s.\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    items: [
      ['Determine a nova frequência do movimento.', 'O novo período é 2,0 + 1,0 = 3,0 s. A frequência é o inverso: f = 1/3,0 ≈ 0,33 Hz.', ['Novo período de 3,0 s.', 'f = 1/T ≈ 0,33 Hz.']],
      ['Calcule a massa m do bloco.', 'Como T é proporcional a √m, a razão entre os períodos elimina a constante da mola: 3,0/2,0 = √[(m + 5,0)/m]. Elevando ao quadrado, 2,25 = (m + 5,0)/m, de onde 1,25·m = 5,0 e m = 4,0 kg.', ['Usa T proporcional a √m.', '(3/2)² = (m + 5)/m.', 'm = 4,0 kg.']],
    ],
  },
  {
    code: 'f02', topicId: 'fis_ondulatoria', topic: 'Onda estacionária em corda de violão',
    prompt: 'Uma corda dedilhada de violão vibra num padrão de onda harmônica estacionária de modo que há dois nós entre suas extremidades. As perturbações da corda têm pequena amplitude e se propagam a 200 m/s nessa corda, que tem 90 cm de comprimento.\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    items: [
      ['Calcule o comprimento da onda estacionária, λ.', 'As extremidades são fixas e também são nós. Com mais dois nós entre elas, a corda se divide em três partes, cada uma com meio comprimento de onda: 3·λ/2 = 90 cm, logo λ = 60 cm (0,60 m).', ['Três meios comprimentos de onda na corda (3º harmônico).', 'λ = 60 cm.']],
      ['Calcule o tempo que um ponto arbitrário da corda (com exceção dos nós e das extremidades) leva para realizar um ciclo completo no seu movimento de oscilação transversal.', 'Esse tempo é o período da onda. De v = λ/T, T = 0,60/200 = 0,003 s = 3,0 ms, o que corresponde a cerca de 333 Hz.', ['Identifica o período.', 'T = λ/v.', 'T = 3,0 × 10⁻³ s.']],
    ],
  },
  {
    code: 'f03', topicId: 'fis_fisica_moderna', topic: 'Ionização e transição no átomo de Bohr',
    prompt: 'A energia de ionização de um átomo de hidrogênio no modelo de Bohr é dada por −Eᵢ/n², em que Eᵢ é o módulo da energia de ionização do átomo no estado fundamental e n é o número quântico principal. Somente radiação com a frequência mínima f₀ é capaz de ionizá-lo no estado fundamental.\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    items: [
      ['Determine a frequência mínima de um fóton capaz de ionizar um átomo de hidrogênio no estado n = 3 em função de f₀.', 'No estado fundamental, a energia de ionização é Eᵢ = h·f₀. No nível n = 3, a energia do elétron é −Eᵢ/9, e é preciso fornecer Eᵢ/9 para levá-lo a zero. Assim, h·f = h·f₀/9 e f = f₀/9.', ['Eᵢ = hf₀.', 'Energia necessária em n = 3: Eᵢ/9.', 'f = f₀/9.']],
      ['Determine a frequência de um fóton emitido por este átomo na sua transição de n = 3 para o estado fundamental n = 1 em função de f₀.', 'O fóton leva a diferença de energia entre os níveis: E₃ − E₁ = −Eᵢ/9 + Eᵢ = (8/9)·Eᵢ. Logo, h·f = (8/9)·h·f₀ e f = (8/9)·f₀.', ['Energia do fóton: E₃ − E₁.', 'f = (8/9)f₀.']],
    ],
  },
  {
    code: 'f04', topicId: 'fis_eletromagnetismo', topic: 'Indução em disco metálico',
    prompt: 'Um disco metálico não ferromagnético pode girar em torno do seu centro O. Um campo magnético externo e perpendicular ao disco, orientado para dentro (isto é, afastando-se do observador e entrando na página), é aplicado em toda a extensão da área do disco. O ponto P, mostrado na figura, está localizado na metade do raio do disco e exatamente à direita do ponto central O.\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    figures: [['f04', 'Disco visto de frente, com o centro O e o ponto P à direita de O, na metade do raio.']],
    items: [
      ['Caso o disco gire no sentido horário, indique e justifique a direção e o sentido da corrente elétrica induzida no ponto P devido à rotação do disco sob ação do campo magnético externo.', 'Horizontal, para a direita, isto é, na direção do raio e do centro para a borda. No giro horário, o ponto P, à direita de O, move-se para baixo. Com velocidade para baixo e campo entrando na página, a força magnética sobre cargas positivas aponta para a direita. Os elétrons livres, negativos, vão para a esquerda, e a corrente convencional tem o sentido oposto ao deles: para a direita.', ['Velocidade de P para baixo.', 'Aplica a regra da mão com B entrando.', 'Corrente radial, para a direita (de O para a borda).']],
      ['Caso o disco seja mantido parado, mas o campo magnético comece gradativamente a diminuir sua intensidade, mantendo a direção e o sentido, indique e justifique a direção e o sentido da corrente elétrica induzida no ponto P.', 'Vertical, para baixo. O fluxo que entra na página está diminuindo e, pela lei de Lenz, a corrente induzida cria um campo que se opõe a essa redução, ou seja, também para dentro da página. Pela regra da mão direita, isso exige corrente no sentido horário em torno de O. No ponto P, à direita do centro, o sentido horário corresponde a descer.', ['Lei de Lenz: o campo induzido reforça o que está diminuindo (para dentro).', 'Corrente circular no sentido horário.', 'Em P, para baixo.']],
    ],
  },
  {
    code: 'f05', topicId: 'fis_circuitos', topic: 'Circuito RC: início e regime final',
    prompt: 'Um circuito elétrico é composto por uma bateria V de 120 V conectada a três blocos de componentes, B1, B2 e B3, cada um composto por resistores e capacitores em paralelo, conforme disposto na figura. Uma chave S é conectada em série com a bateria. Todos os resistores R são de 40 Ω, e todos os capacitores C são de 100 µF.\n\n[B1 tem dois resistores em paralelo e está em série com o conjunto formado por B2 e B3, que estão em paralelo entre si. B2 tem um resistor e um capacitor em paralelo. B3 tem dois capacitores em paralelo.]\n\n[Orientação do caderno: a resposta sem desenvolvimento ou justificativa não é considerada.]',
    figures: [['f05', 'Circuito com bateria V, chave S e três blocos: B1 com dois resistores em paralelo, em série com B2 (resistor e capacitor) e B3 (dois capacitores), que estão em paralelo.']],
    items: [
      ['Com os capacitores descarregados, determine a corrente na bateria imediatamente após a chave S ser fechada.', 'Um capacitor descarregado tem tensão nula e, nesse instante, age como um fio. B2 e B3 ficam em curto-circuito e só B1 oferece resistência: dois resistores de 40 Ω em paralelo, 20 Ω. Logo, i = 120/20 = 6,0 A.', ['Capacitor descarregado age como curto-circuito.', 'Resistência de B1: 20 Ω.', 'i = 6 A.']],
      ['Após a chave S ser mantida fechada por um longo tempo, os capacitores estão totalmente carregados. Determine a carga total armazenada nos capacitores.', 'Carregados, os capacitores não deixam passar corrente. Toda ela passa por B1 (20 Ω) e pelo resistor de B2 (40 Ω): 60 Ω no total e i = 120/60 = 2,0 A. A tensão em B2, que é também a de B3, vale 40 × 2,0 = 80 V. Cada capacitor guarda Q = C·U = 100 × 10⁻⁶ × 80 = 8,0 × 10⁻³ C. Como são três, a carga total é 2,4 × 10⁻² C (24 mC).', ['Capacitor carregado age como circuito aberto.', 'i = 2 A e tensão de 80 V nos capacitores.', '8 mC em cada um.', 'Total de 24 mC.']],
    ],
  },
  {
    code: 'q01', topicId: 'qui_cinetica', topic: 'Ferrugem: velocidade e massa formada',
    prompt: 'A reação de oxidação dos materiais ferrosos, como o aço usado na construção de grades e portões, ocorre de maneira mais rápida na presença de água, segundo a equação química abaixo.\n\n2 Fe(s) + O₂(g) + 2 H₂O(l) → 2 Fe(OH)₂(s)\n\nPosteriormente, o hidróxido de ferro (II) sofre nova oxidação, formando óxido de ferro (III) ou Fe₂O₃, que denominamos ferrugem.\n\n[Massas molares, em g/mol, da tabela periódica: Fe = 56; O = 16; H = 1.]\n\nDe acordo com as afirmações acima, responda os itens a seguir:',
    items: [
      ['Se a peça de ferro está exposta a um aumento de temperatura, qual o efeito esperado na velocidade dessa reação?', 'A velocidade aumenta. Em temperatura mais alta, as partículas têm maior energia cinética: colidem mais vezes, e uma fração maior das colisões supera a energia de ativação, isto é, há mais choques efetivos.', ['A velocidade aumenta.', 'Mais choques efetivos.']],
      ['Explique, usando modelos atômicos e moleculares, como irá variar a velocidade de oxidação do ferro presente em uma barra maciça e em uma palha de aço, quando expostas, nas mesmas condições, ao gás oxigênio e à umidade.', 'A palha de aço se oxida mais depressa. A reação ocorre na superfície, onde os átomos de ferro encontram as moléculas de O₂ e de H₂O. Na barra maciça, a maioria dos átomos está no interior e não é alcançada. Na palha, os fios finos expõem uma parte muito maior dos átomos; com mais superfície de contato, há mais colisões por unidade de tempo.', ['A palha de aço se oxida mais rapidamente.', 'Maior superfície de contato.', 'Na barra, os átomos do interior não são alcançados pelos reagentes.']],
      ['Calcule a massa de hidróxido de ferro (II) que se forma após a reação completa de 11,2 g de ferro.', '11,2 g de Fe correspondem a 11,2/56 = 0,20 mol. A proporção entre Fe e Fe(OH)₂ é 2 : 2, então se forma 0,20 mol de Fe(OH)₂. Massa molar: 56 + 2 × 17 = 90 g/mol. Massa: 0,20 × 90 = 18 g.', ['0,20 mol de Fe.', 'Proporção de 1 para 1 entre Fe e Fe(OH)₂.', '18 g.']],
    ],
  },
  {
    code: 'q02', topicId: 'qui_equilibrio', topic: 'Constantes de ionização e pH',
    prompt: 'Os ácidos são substâncias capazes de doar íons H⁺, produzindo o íon hidrônio (H₃O⁺) em água. Os ácidos fracos não se ionizam completamente em água; alguns exemplos de ácidos fracos e seus respectivos valores de constantes de ionização (Ka) são mostrados a seguir:\n\nHClO (ácido hipocloroso): 3,5 × 10⁻⁸\nHCN (ácido cianídrico): 4,0 × 10⁻¹⁰\nHF (ácido fluorídrico): 7,2 × 10⁻⁴\nHNO₂ (ácido nitroso): 4,5 × 10⁻⁴\n\nDe acordo com os valores das constantes de ionização, responda os itens abaixo:',
    items: [
      ['Escreva a equação de ionização do ácido nitroso em água.', 'HNO₂(aq) + H₂O(l) ⇌ NO₂⁻(aq) + H₃O⁺(aq). A dupla seta indica que o ácido é fraco e a ionização, parcial.', ['Produtos: NO₂⁻ e H₃O⁺ (ou H⁺).', 'Dupla seta de equilíbrio.']],
      ['Qual ácido apresentado na tabela é o mais fraco? Justifique sua resposta.', 'O ácido cianídrico (HCN). Ele tem o menor Ka da tabela (4,0 × 10⁻¹⁰), e quanto menor o Ka, menos o ácido se ioniza em água.', ['HCN.', 'Menor valor de Ka, menor ionização.']],
      ['Foram preparadas três soluções aquosas: uma de ácido fluorídrico, uma de ácido hipocloroso e uma de ácido cianídrico, todas com a mesma concentração. Qual solução apresenta o menor valor de pH? Justifique sua resposta.', 'A de ácido fluorídrico. Entre os três, o HF tem o maior Ka (7,2 × 10⁻⁴); na mesma concentração, é o que mais se ioniza e mais libera H₃O⁺. Como pH = −log[H₃O⁺], a maior concentração de H₃O⁺ corresponde ao menor pH.', ['Solução de HF.', 'Maior Ka, maior concentração de H₃O⁺.', 'Maior [H₃O⁺] significa menor pH.']],
    ],
  },
  {
    code: 'q03', topicId: 'qui_equilibrio', topic: 'Decomposição do N₂O₅ e cálculo de Kc',
    prompt: 'Considere os dados mostrados na tabela e no gráfico, que foram obtidos para a decomposição de N₂O₅ em NO₂ e O₂ na temperatura de 80 °C, segundo a equação abaixo:\n\n2 N₂O₅(g) ⇌ 4 NO₂(g) + O₂(g)\n\n[A tabela traz as concentrações de NO₂ e de O₂, em mol/L, de 2 em 2 minutos. Aos 10 min, [NO₂] = 19,2 e [O₂] = 4,8. A partir de 12 min, os valores são constantes: [NO₂] = 20,0 e [O₂] = 5,0. No gráfico, a concentração de N₂O₅ cai desde cerca de 11,5 mol/L e se mantém em 1,5 mol/L a partir de 12 min.]\n\nDe acordo com os dados apresentados, responda os itens abaixo:',
    figures: [['q03', 'Tabela com as concentrações de NO₂ e O₂ de 0 a 18 min e gráfico da concentração de N₂O₅, que cai e se estabiliza em 1,5 mol/L a partir de 12 min.']],
    items: [
      ['Escreva a expressão da constante de equilíbrio (Kc) para a reação.', 'Kc = [NO₂]⁴·[O₂]/[N₂O₅]². Cada concentração é elevada ao coeficiente da equação balanceada, com os produtos no numerador.', ['Numerador: [NO₂]⁴[O₂].', 'Denominador: [N₂O₅]².']],
      ['Em que instante de tempo a reação química atingiu o equilíbrio químico? Justifique sua resposta.', 'Aos 12 minutos. A partir desse instante, as concentrações de NO₂, O₂ e N₂O₅ não mudam mais, sinal de que as velocidades das reações direta e inversa se igualaram.', ['12 minutos.', 'As concentrações ficam constantes.']],
      ['Calcule o valor da constante de equilíbrio Kc para essa reação na temperatura de 80 °C.', 'Com os valores de equilíbrio: Kc = (20,0)⁴ × 5,0/(1,5)² = 160 000 × 5,0/2,25 ≈ 3,6 × 10⁵. O valor alto indica que, no equilíbrio, predominam os produtos.', ['Usa [NO₂] = 20,0, [O₂] = 5,0 e [N₂O₅] = 1,5 mol/L.', 'Kc ≈ 3,6 × 10⁵ (355 555).']],
    ],
  },
  {
    code: 'q04', topicId: 'qui_organica_reacoes', topic: 'Adição a alcenos: hidratação e HBr',
    prompt: 'O alceno mais simples é o eteno, também conhecido por etileno. Os alcenos geralmente são utilizados como reagentes em diferentes processos, por sofrerem diversos tipos de reação de adição.\n\nAnalise o esquema que representa parte do processo da reação de hidratação do 1-hexeno (figura 1). O carbocátion (carbono com carga positiva) é formado como um intermediário da reação. [O 1-hexeno reage com água na presença de H₂SO₄, forma um carbocátion no carbono 2 e resulta no hexan-2-ol.]\n\n[Figura 2, do item a: 3-metil-hexan-3-ol, CH₃CH₂C(OH)(CH₃)CH₂CH₂CH₃. Figura 3, do item c: 1-metilciclo-hexeno, anel de seis carbonos com uma dupla e um grupo CH₃ em um dos carbonos da dupla, reagindo com HBr.]',
    figures: [
      ['q04a', 'Figura 1: hidratação do 1-hexeno em meio ácido, com carbocátion no carbono 2 e formação do hexan-2-ol.'],
      ['q04b', 'Figura 2: fórmula de linha do 3-metil-hexan-3-ol.'],
      ['q04c', 'Figura 3: 1-metilciclo-hexeno mais HBr em solvente, com o produto indicado por um ponto de interrogação.'],
    ],
    items: [
      ['Represente as fórmulas estruturais de três alcenos isoméricos, levando em consideração apenas a isomeria de posição, que poderiam dar origem ao composto da figura 2.', 'O OH fica no carbono em que se formou o carbocátion (C3); logo, a dupla do alceno liga esse carbono a um de seus três vizinhos: CH₃CH=C(CH₃)CH₂CH₂CH₃ (3-metil-hex-2-eno); CH₃CH₂C(CH₃)=CHCH₂CH₃ (3-metil-hex-3-eno); CH₂=C(CH₂CH₃)CH₂CH₂CH₃ (2-etilpent-1-eno).', ['CH₃CH=C(CH₃)CH₂CH₂CH₃.', 'CH₃CH₂C(CH₃)=CHCH₂CH₃.', 'CH₂=C(CH₂CH₃)CH₂CH₂CH₃.']],
      ['Represente um dos isômeros ópticos de fórmula molecular C₄H₁₀O, utilizando a fórmula de linha, a fórmula de traço e a fórmula de cunha.', 'O composto é o butan-2-ol, CH₃CH(OH)CH₂CH₃: seu carbono 2 é quiral, com quatro grupos diferentes (H, OH, CH₃ e CH₂CH₃). Fórmula de traço: todos os átomos e ligações escritos. Fórmula de linha: zigue-zague de quatro carbonos com OH no segundo. Fórmula de cunha: a mesma linha, com o OH em cunha cheia (para a frente) ou tracejada (para trás), cada uma correspondendo a um enantiômero.', ['Butan-2-ol, com o carbono 2 quiral.', 'Fórmula de linha.', 'Fórmula de traço.', 'Fórmula de cunha com o OH para a frente ou para trás.']],
      ['Escreva a fórmula estrutural do produto da reação química mostrada na figura 3.', '1-bromo-1-metilciclo-hexano: anel de seis carbonos, só com ligações simples, com Br e CH₃ no mesmo carbono. O H do HBr se liga ao carbono da dupla que já tem hidrogênio, o que forma o carbocátion terciário, mais estável, e o Br⁻ se liga a ele (regra de Markovnikov).', ['Br no mesmo carbono do CH₃ (1-bromo-1-metilciclo-hexano).', 'Dupla ligação desfeita.']],
      ['Considere que foi utilizado para a reação mostrada na figura 3 5,0 mmol do alceno e que o HBr foi utilizado em excesso de 1,5 equivalentes. Qual a massa, em gramas, de HBr foi utilizada? [Massas molares: H = 1,0 g/mol; Br = 79,9 g/mol.]', 'A reação consome 1 mol de HBr por mol de alceno. Com 1,5 equivalente, usam-se 1,5 × 5,0 = 7,5 mmol de HBr. Massa: 7,5 × 10⁻³ mol × 80,9 g/mol ≈ 0,607 g.', ['7,5 mmol de HBr.', 'Massa molar do HBr: 80,9 g/mol.', '0,607 g (cerca de 0,61 g).']],
    ],
    note: 'No item c, a banca deu metade dos pontos ao produto anti-Markovnikov (Br no carbono vizinho ao do CH₃).',
  },
  {
    code: 'q05', topicId: 'qui_organica_reacoes', topic: 'Aminoácidos, peptídeo e hidrólise de éster',
    prompt: 'Os peptídeos são constituídos por duas ou mais unidades de aminoácidos. Na natureza existe um grande número de aminoácidos naturais e todos eles têm em comum duas funções orgânicas: amina e ácido carboxílico.\n\nAnalise as equações químicas genéricas (figura 1) e responda os itens a seguir. [Amina primária: R–NH₂ + HNO₂ → R–OH + N₂ + H₂O. Amina secundária: R₂NH + HNO₂ → R₂N–N=O + H₂O.]\n\n[Figura 2, do item a: fenilalanina e valina, com grupo –NH₂; prolina, em que o nitrogênio faz parte de um anel de cinco átomos e tem só um hidrogênio. Figura 3, dos itens b e c: H₂N–CH(CH₂CO₂H)–CO–NH–CH(CH₂C₆H₅)–CO–OCH₃.]',
    figures: [
      ['q05a', 'Figura 1: amina primária reage com HNO₂ e forma álcool, N₂ e água; amina secundária reage com HNO₂ e forma uma N-nitrosamina e água.'],
      ['q05b', 'Figura 2: fórmulas estruturais da fenilalanina, da prolina e da valina.'],
      ['q05c', 'Figura 3: dipeptídeo com um grupo CO₂H lateral, uma ligação peptídica, um grupo benzila e um éster metílico na extremidade.'],
    ],
    items: [
      ['Qual dos aminoácidos da figura 2 NÃO formará gás nitrogênio ao reagir com ácido nitroso? Escreva a fórmula estrutural do produto formado.', 'A prolina. Seu nitrogênio pertence ao anel e está ligado a dois carbonos: é uma amina secundária, e pela segunda equação não há liberação de N₂. Produto: o mesmo anel de cinco átomos, com o H do nitrogênio trocado por –N=O (N-nitrosoprolina) e o grupo –COOH mantido no carbono vizinho.', ['Prolina, por ser amina secundária.', 'Produto com o grupo N–N=O no nitrogênio do anel.', 'Grupo COOH mantido.']],
      ['Marque no peptídeo da figura 3 os dois carbonos quirais.', 'São os dois carbonos ligados a nitrogênio: 1) o que tem NH₂, H, CH₂CO₂H e a carbonila da ligação peptídica; 2) o que tem NH, H, CH₂C₆H₅ e a carbonila do éster. Cada um tem quatro grupos diferentes.', ['Carbono ligado ao NH₂.', 'Carbono ligado ao NH e ao CH₂C₆H₅.']],
      ['A hidrólise de um éster em meio ácido produz um ácido carboxílico e um álcool. Escreva a fórmula estrutural dos produtos da hidrólise do éster presente no peptídeo representado no item b.', 'Ácido: H₂N–CH(CH₂CO₂H)–CO–NH–CH(CH₂C₆H₅)–COOH. Álcool: CH₃OH (metanol). Só o éster foi hidrolisado, e a ligação peptídica permanece.', ['Ácido: o dipeptídeo com COOH no lugar de COOCH₃.', 'Álcool: CH₃OH.']],
    ],
    note: 'O peptídeo da figura 3 é o aspartame, um adoçante.',
  },
];

const EDICOES: [number, Entrada[]][] = [[2027, y2027], [2026, y2026], [2025, y2025], [2024, y2024], [2023, y2023], [2022, y2022], [2021, y2021]];
const EDICOES_HUMANAS: [number, Entrada[]][] = [[2027, h2027], [2026, h2026], [2025, h2025], [2024, h2024], [2023, h2023], [2022, h2022], [2021, h2021]];

const LETRAS = ['a', 'b', 'c', 'd'];
const idDe = (ano: number, code: string) => `disc_ufjf_${ano}_${code}`;

function montar(ano: number, e: Entrada, area: 'Saúde' | 'Humanas'): DiscursiveQuestion {
  const humanas = area === 'Humanas';
  const [prefixo, numero] = [e.code.slice(0, -2), Number(e.code.slice(-2))];
  const materia = humanas ? MATERIAS_HUMANAS[prefixo] : MATERIAS[prefixo as keyof typeof MATERIAS];
  const dia = ['p', 'b', 'lit', 'soc'].includes(prefixo) ? 0 : 1;
  const pasta = humanas ? `ufjf-pism-humanas-${ano}` : `ufjf-pism-${ano}`;
  const origem = `PISM ${ano}, Módulo III, área de ${area}, ${dia + 1}º dia, ${materia}, questão ${numero}.`;
  return {
    id: idDe(ano, e.code),
    topicId: e.topicId,
    board: BOARD,
    year: ano,
    subject: materia,
    topic: e.topic,
    prompt: e.prompt,
    subItems: e.items.map(([prompt], i) => ({ letter: LETRAS[i], prompt })),
    modelAnswer: e.items.map(([, answer], i) => (e.items.length > 1 ? `(${LETRAS[i]}) ${answer}` : answer)),
    // 4 h por dia para 20 objetivas e 10 discursivas: cerca de 15 min cada.
    suggestedMinutes: 15,
    sourceUrl: UPLOADS + (humanas ? CADERNOS_HUMANAS : CADERNOS)[ano][dia],
    ...(e.figures ? { figures: e.figures.map(([nome, alt]) => ({ url: mediaUrl(`/question-media/discursivas/${pasta}/${nome}.webp`), alt })) } : {}),
    note: [origem, e.note, ano === 2027 ? PRELIMINAR : ''].filter(Boolean).join(' '),
  };
}

export const ufjfDiscursive: DiscursiveQuestion[] = [
  ...EDICOES.flatMap(([ano, lista]) => lista.map((e) => montar(ano, e, 'Saúde'))),
  ...EDICOES_HUMANAS.flatMap(([ano, lista]) => lista.map((e) => montar(ano, e, 'Humanas'))),
];

/** O que o corretor confere, por item, na ordem dos subItems. */
export const ufjfExpectedChecks: Record<string, string[][]> = Object.fromEntries(
  [...EDICOES, ...EDICOES_HUMANAS].flatMap(([ano, lista]) => lista.map((e) => [idDe(ano, e.code), e.items.map(([, , checks]) => checks)])),
);

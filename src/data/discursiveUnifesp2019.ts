// Unifesp 2019, 2º dia (UFSP1801): as 20 discursivas do caderno oficial, com
// respostas-modelo escritas e calculadas do zero.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unifesp/2019/2dia/unifesp2019_2dia_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unifesp-2019/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unifesp', year: 2019, sourceUrl: SRC } as const;

export const unifesp2019Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unifesp_2019_q01', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Dengue e zika: transmissão e glândulas do sêmen',
    prompt: 'Dengue pode ser transmitida por meio de relações sexuais, aponta estudo. Pesquisa feita na Itália mostrou que o vírus da dengue aparece no sêmen mesmo um mês após um homem contaminado ter apresentado os primeiros sintomas; até então, sabia-se que apenas o vírus da zika poderia ser sexualmente transmissível. (http://ultimosegundo.ig.com.br, 05.05.2018.)',
    subItems: [
      { letter: 'a', prompt: 'Na forma de transmissão da dengue citada no texto, o elemento que falta é o hospedeiro, o vetor ou o agente etiológico da doença? No caso da zika, além da transmissão sexual, de que outra forma a doença pode ser transmitida entre humanos?' },
      { letter: 'b', prompt: 'O texto informa que o vírus aparece no sêmen, fluido formado por espermatozoides e secreções de glândulas do sistema genital masculino. Cite uma dessas glândulas e a função de sua secreção no sêmen.' },
    ],
    modelAnswer: [
      'Item a: o vetor, o mosquito Aedes: o vírus passa direto de uma pessoa a outra. A zika também é transmitida pela picada da fêmea do Aedes aegypti infectada. Também vale citar a passagem da gestante para o feto, pela placenta.',
      'Item b: basta uma. Próstata: secreção alcalina que neutraliza a acidez da vagina e favorece a mobilidade dos espermatozoides. Vesículas seminais: líquido rico em frutose, fonte de energia para eles. Glândulas bulbouretrais: líquido que limpa a uretra, neutraliza restos de urina e lubrifica.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q02', topicId: 'bio_microbiologia', subject: 'Biologia',
    topic: 'Vacina da gripe: ovos embrionados e resposta imune',
    prompt: 'Quem tem alergia ao ovo pode tomar a vacina da gripe? Se fizerem parte dos grupos de risco, os alérgicos podem (e devem) tomar a vacina. Por anos, os médicos contraindicaram o imunizante para quem está proibido de ingerir esse alimento. Mas as recomendações mudaram no ano passado. “Nos últimos anos, tivemos avanços na produção da vacina que permitiram reduzir substancialmente os traços de ovo na produção das doses”, esclarece a coordenadora do Departamento Científico de Imunização da Associação Brasileira de Alergia e Imunologia. Com essa evolução, a probabilidade de um evento adverso alérgico ficou muito pequena, quase nula. (https://saude.abril.com.br, 31.05.2018. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Explique por que, no processo de produção da vacina, são utilizados ovos embrionados nos quais os vírus são inoculados.' },
      { letter: 'b', prompt: 'Excluídos os casos dos alérgicos ao ovo, muitas pessoas ainda relutam em se vacinar contra a gripe, alegando, erroneamente, que o vírus presente na vacina pode causar a doença no vacinado. Explique por que essa alegação é incorreta e explique por que a vacina protege o vacinado contra a gripe.' },
    ],
    modelAnswer: [
      'Item a: o vírus é acelular e não tem metabolismo próprio: só se multiplica dentro de células vivas. O embrião do ovo fornece essas células, com ribossomos, enzimas e nutrientes, e permite obter muitos vírus.',
      'Item b: a vacina leva vírus inativados e fragmentados, que não conseguem se multiplicar nem causar a doença. Ela contém os antígenos do vírus: o sistema imune os reconhece, produz anticorpos e forma células de memória. No contato com o vírus ativo, a resposta é mais rápida e intensa (imunização ativa).',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q03', topicId: 'bio_botanica', subject: 'Biologia',
    topic: 'Flor do Cerrado: angiospermas e adaptações',
    prompt: 'Leia o trecho da letra da canção “Flor do Cerrado”, de Caetano Veloso. “Todo fim de mundo é fim de nada é madrugada e ninguém / tem mesmo nada a perder / Eu quero ver / Olho pra você / Tudo vai nascer / Mas da próxima vez que eu for a Brasília eu trago uma flor / do Cerrado pra você” (www.vagalume.com.br)',
    subItems: [
      { letter: 'a', prompt: 'A que grupo vegetal pertence a planta da qual pretende-se colher a flor referida na música? Além da flor, que outro órgão é exclusivo desse grupo vegetal?' },
      { letter: 'b', prompt: 'Supondo que essa flor tenha sido colhida de uma árvore típica do Cerrado, cite uma característica morfológica adaptativa dessa planta e justifique por que essa característica é importante para a sobrevivência da planta nas condições ambientais do Cerrado.' },
    ],
    modelAnswer: [
      'Item a: angiospermas. O outro órgão exclusivo é o fruto, formado pelo desenvolvimento do ovário.',
      'Item b: basta uma, com a justificativa. Raízes profundas: alcançam a água do lençol freático na estação seca. Casca grossa, com súber espesso: isola os tecidos vivos do calor das queimadas. Caules subterrâneos ou gemas protegidas: permitem rebrotar depois do fogo.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unifesp_2019_q04', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Lactação: hormônios ovarianos e prolactina',
    prompt: 'Amamentação de bebê por mulher transgênero é registrada pela primeira vez em jornal científico. Técnica foi a mesma utilizada em mães que tiveram filho gestado por barriga de aluguel. Cientistas dos Estados Unidos conseguiram fazer com que uma mulher transgênero produzisse leite e amamentasse o filho, que foi gestado no útero de outra mulher. A mulher transgênero, que nasceu com corpo de homem, mas se identifica como mulher, não fez qualquer cirurgia para remoção de órgãos ou troca de sexo, mas passou por um tratamento hormonal que lhe permitiu a lactação. A equipe médica disse que a mulher amamentou incessantemente durante seis semanas e que o bebê estava com níveis normais de desenvolvimento. O caso é o primeiro a ser registrado em um jornal científico. (https://emais.estadao.com.br, 15.02.2018. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Cite um dos hormônios que promove o desenvolvimento das glândulas mamárias e responda, com justificativa, se a mulher transgênero teria a glândula que, no corpo feminino, normalmente o produz.' },
      { letter: 'b', prompt: 'Cite o hormônio que estimula a produção e a secreção de leite e responda, com justificativa, se a mulher transgênero teria a glândula que, no corpo feminino, normalmente o produz.' },
    ],
    modelAnswer: [
      'Item a: estrógeno (ou progesterona), produzido principalmente pelos ovários. Ela não teria essa glândula: nasceu com o sistema genital masculino, cujas gônadas são os testículos. Por isso precisou do tratamento hormonal.',
      'Item b: prolactina, produzida pela adeno-hipófise. Ela teria essa glândula: a hipófise, na base do encéfalo, existe em pessoas dos dois sexos.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q05', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Milho híbrido: uniformidade da F1 e segregação na F2',
    prompt: 'Um agricultor adquiriu um saco de sementes de milho comercializadas por uma indústria agropecuária. O rótulo desse saco informava que as sementes vinham do cruzamento de linhagens diferentes e geneticamente puras, ou seja, para as características fenotípicas de interesse, as linhagens eram homozigotas, mas cada uma delas homozigota para alelos diferentes. O agricultor plantou essas sementes em uma mesma área e obteve uma safra de ótima produção, com espigas uniformes e repletas de grãos. Após a colheita, o agricultor, considerando a qualidade dessas espigas, resolveu guardar algumas delas para plantar a safra seguinte. Contudo, ainda que as condições ambientais tenham se mantido, essa nova safra foi pouco produtiva, gerando espigas não uniformes e sem a mesma qualidade da safra anterior.',
    subItems: [
      { letter: 'a', prompt: 'As “linhagens diferentes”, citadas no rótulo do saco de milho, são da mesma espécie ou de espécies diferentes? Justifique sua resposta.' },
      { letter: 'b', prompt: 'Explique por que as plantas obtidas pela germinação das sementes adquiridas produziram espigas uniformes e explique o porquê das diferenças fenotípicas e de produtividade da segunda safra em relação à primeira.' },
    ],
    modelAnswer: [
      'Item a: da mesma espécie. O cruzamento entre elas gerou descendentes férteis: as plantas adquiridas produziram grãos que germinaram e deram a segunda safra.',
      'Item b: cada linhagem homozigota forma um só tipo de gameta. Todas as sementes compradas (F1) tinham o mesmo genótipo, heterozigoto, e, no mesmo ambiente, o mesmo fenótipo, com alta produção (vigor do híbrido). No cruzamento entre plantas F1, os alelos se separam na meiose e se recombinam na fecundação: a F2 tem genótipos variados, muitos homozigotos, com fenótipos desiguais e menos vigor.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2019_q06', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Cal hidratada ou carbonato: perda de massa no aquecimento',
    prompt: 'Analise as informações sobre a cal hidratada e o carbonato de cálcio. Cal hidratada: Ca(OH)₂; massa molar 74 g/mol; cor branca; sob aquecimento a 1.000 ºC, produz CaO(s) e H₂O(g). Carbonato de cálcio: CaCO₃; massa molar 100 g/mol; cor branca; sob aquecimento a 1.000 ºC, produz CaO(s) e CO₂(g). Massas molares (g/mol): H = 1; C = 12; O = 16.',
    subItems: [
      { letter: 'a', prompt: 'Classifique esses dois compostos de cálcio de acordo com as funções inorgânicas às quais pertencem.' },
      { letter: 'b', prompt: 'Um estudante recebeu uma amostra de 5,0 g de um desses dois compostos para ser aquecida. Após aquecimento prolongado a 1.000 ºC, ele notou que a massa da amostra sofreu uma redução de 2,2 g em relação à inicial. Justifique por que a amostra recebida pelo estudante foi de CaCO₃.' },
    ],
    modelAnswer: [
      'Item a: Ca(OH)₂ é base (hidróxido); CaCO₃ é sal.',
      'Item b: a massa perdida é a do gás liberado. CaCO₃ → CaO + CO₂: 100 g liberam 44 g; 5,0 g liberam 2,2 g, o valor observado. Ca(OH)₂ → CaO + H₂O: 74 g liberam 18 g; 5,0 g liberariam só cerca de 1,2 g. A amostra é de CaCO₃.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q07', topicId: 'qui_modelos_atomicos', subject: 'Química',
    topic: 'Modelos atômicos: conservação da massa e teste de chama',
    prompt: 'Considere os modelos atômicos de Dalton, Thomson e Rutherford-Bohr e os fenômenos: I. Conservação de massa nas transformações químicas. II. Emissão de luz verde quando sais de cobre são aquecidos por uma chama.',
    subItems: [
      { letter: 'a', prompt: 'Quais desses modelos possuem partículas dotadas de carga elétrica?' },
      { letter: 'b', prompt: 'Identifique os modelos atômicos que permitem interpretar cada um dos fenômenos.' },
    ],
    modelAnswer: [
      'Item a: Thomson (elétrons negativos em uma massa positiva) e Rutherford-Bohr (núcleo positivo e elétrons em órbitas). O átomo de Dalton é uma esfera maciça, sem cargas.',
      'Item b: I: os três. A massa se conserva porque os átomos só se rearranjam, sem ser criados nem destruídos, ideia já presente em Dalton e mantida nos outros. II: só Rutherford-Bohr. O calor leva elétrons a níveis de maior energia; ao voltar, eles emitem luz com a energia da diferença entre os níveis, que no cobre corresponde ao verde.',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unifesp_2019_q08', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Xarope de groselha: íon sódio, concentração e diluição',
    prompt: 'Do rótulo de uma garrafa de xarope artificial sabor groselha foram obtidas as informações: 1 litro de xarope rende 9 litros de refresco. Ingredientes: açúcar, água, acidulante ácido cítrico, corantes alimentícios e aroma artificial de groselha. Informação nutricional (quantidade por porção de 20 mL): carboidratos 18 g e sódio 5 mg. Massas molares (g/mol): H = 1; C = 12; O = 16. Número atômico do Na = 11.',
    subItems: [
      { letter: 'a', prompt: 'O elemento sódio está presente nesse xarope sob a forma de cátion ou de ânion? Faça a distribuição eletrônica em camadas do íon sódio, justificando a configuração com base na teoria do octeto.' },
      { letter: 'b', prompt: 'Sabendo que o carboidrato presente nesse xarope é o açúcar sacarose (C₁₂H₂₂O₁₁), calcule a concentração, em g/L, desse açúcar no xarope. Calcule a concentração, em mol/L, de sacarose no refresco preparado pela diluição do xarope com água, conforme informação do rótulo.' },
    ],
    modelAnswer: [
      'Item a: cátion, Na⁺. O átomo neutro tem K = 2, L = 8, M = 1; ao perder o elétron da camada M, fica com K = 2, L = 8. São oito elétrons na última camada, configuração estável de gás nobre (neônio).',
      'Item b: xarope: 18 g/0,020 L = 900 g/L. Refresco: 1 L de xarope, com 900 g, vira 9 L: 100 g/L. Massa molar da sacarose: 342 g/mol. 100/342 ≈ 0,29 mol/L.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q09', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Triglicerídeos: função nutricional e saponificação',
    prompt: 'Considere a fórmula da figura, na qual R, R′ e R″ representam cadeias carbônicas distintas. É um triéster do glicerol: H₂C–O–CO–R, HC–O–CO–R′ e H₂C–O–CO–R″, com os três carbonos do glicerol ligados entre si.',
    figures: fig(9, 'Fórmula estrutural de um triéster do glicerol com cadeias R, R′ e R″'),
    subItems: [
      { letter: 'a', prompt: 'Que classe de nutrientes apresenta moléculas com essa fórmula? Indique qual é a principal função nutricional dessas moléculas no organismo humano.' },
      { letter: 'b', prompt: 'Considere que, em uma substância, R, R′ e R″ correspondam a CH₃–(CH₂)₁₀–. Escreva as fórmulas estruturais dos produtos formados pela reação química dessa substância com hidróxido de sódio.' },
    ],
    modelAnswer: [
      'Item a: lipídios (óleos e gorduras, os triglicerídeos). A principal função é a reserva de energia: fornecem cerca de 9 kcal por grama, mais que o dobro dos carboidratos.',
      'Item b: é uma saponificação, com 3 NaOH por molécula. Produtos: glicerol, HO–CH₂–CH(OH)–CH₂–OH, e três unidades do sal CH₃–(CH₂)₁₀–COO⁻Na⁺, que é o sabão.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q10', topicId: 'qui_cinetica', subject: 'Química',
    topic: 'Escurecimento de frutas: superfície, enzima e oxidação',
    prompt: 'Algumas frutas, como maçãs e bananas, apresentam escurecimento da polpa quando cortadas e expostas ao ar. A etapa inicial desse escurecimento está representada na figura: catecol + O₂ → quinona + H₂O, com a enzima polifenoloxidase. O catecol tem um anel benzênico com dois grupos –OH vizinhos e um grupo R; na quinona, os dois grupos –OH passam a C=O.',
    figures: fig(10, 'Equação da oxidação do catecol a quinona pelo oxigênio, com a enzima polifenoloxidase'),
    subItems: [
      { letter: 'a', prompt: 'Justifique por que a polpa de uma fruta que possui essa característica escurece com maior rapidez quando esmagada com um garfo do que sob a forma de fatias. Qual é o papel da enzima polifenoloxidase nesse escurecimento?' },
      { letter: 'b', prompt: 'Identifique a função orgânica oxigenada presente no catecol. Com base na variação do número de oxidação do oxigênio, justifique por que o O₂ atua como espécie oxidante nessa reação.' },
    ],
    modelAnswer: [
      'Item a: esmagada, a polpa tem maior superfície de contato com o O₂ do ar; há mais colisões efetivas e a reação é mais rápida. A enzima é o catalisador: diminui a energia de ativação e acelera a reação, sem ser consumida.',
      'Item b: fenol (–OH ligado ao anel aromático). O oxigênio passa de 0, no O₂, a –2, na H₂O: recebe elétrons e se reduz. Quem se reduz provoca a oxidação do outro reagente, o catecol: é o oxidante.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q11', topicId: 'fis_cinematica', subject: 'Física',
    topic: 'Queda de um tijolo e tempo de reação',
    prompt: 'Do alto de um edifício em construção, um operário deixa um tijolo cair acidentalmente, a partir do repouso, em uma trajetória vertical que passa pela posição em que outro operário se encontra parado, no solo. Um segundo depois do início da queda do tijolo, o operário no alto grita um alerta para o operário no solo. A distância vertical entre a posição inicial do tijolo e o operário no solo é de 70 m. Considerando o dado da figura, a resistência do ar desprezível, g = 10 m/s², a velocidade do som no ar igual a 350 m/s e √1.400 = 37, calcule:',
    figures: fig(11, 'Operário no alto de um edifício, tijolo em queda e outro operário no solo, 70 m abaixo'),
    subItems: [
      { letter: 'a', prompt: 'a distância percorrida pelo tijolo entre os instantes t = 1 s e t = 3 s após o início de sua queda.' },
      { letter: 'b', prompt: 'o intervalo de tempo, em segundos, que o operário no solo terá para reagir e se movimentar, depois de ter ouvido o grito de alerta emitido pelo operário no alto, e não ser atingido pelo tijolo.' },
    ],
    modelAnswer: [
      'Item a: d = 5t². Em 1 s, 5 m; em 3 s, 45 m. Distância: 45 – 5 = 40 m.',
      'Item b: queda: 70 = 5t², t = √14 = √1.400/10 = 3,7 s. O som leva 70/350 = 0,2 s e parte em t = 1 s: é ouvido em 1,2 s. Sobram 3,7 – 1,2 = 2,5 s.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q12', topicId: 'fis_dinamica_impulsiva', subject: 'Física',
    topic: 'Movimento circular e colisão inelástica',
    prompt: 'Uma esfera A desliza em movimento circular sobre uma mesa horizontal, sem atrito, presa a um pino fixo no centro da mesa por um fio ideal de comprimento L = 1 m. A energia cinética dessa esfera é constante e tem intensidade igual a 4 J. Em um ponto P é colocada, em repouso, uma segunda esfera B, idêntica à primeira, de modo que ocorra uma colisão perfeitamente inelástica entre elas, conforme indica a figura.',
    figures: fig(12, 'Mesa com a trajetória circular da esfera A, presa por fio de comprimento L, e a esfera B parada no ponto P da trajetória'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a intensidade da tração, em N, no fio antes da colisão entre as esferas.' },
      { letter: 'b', prompt: 'Determine a energia cinética, em J, do sistema formado pelas duas esferas juntas, imediatamente após a colisão entre elas.' },
    ],
    modelAnswer: [
      'Item a: a tração é a resultante centrípeta: T = m·v²/L. Como m·v²/2 = 4 J, m·v² = 8 J, e T = 8/1 = 8 N.',
      'Item b: as esferas saem juntas; conserva-se a quantidade de movimento: m·v = 2m·v′, logo v′ = v/2. Ec′ = (2m)(v/2)²/2 = (m·v²/2)/2 = 2 J. A outra metade da energia se dissipa na colisão.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q13', topicId: 'fis_calorimetria', subject: 'Física',
    topic: 'Calorímetro de fluxo: energia e calor específico',
    prompt: 'A figura representa um calorímetro de fluxo, cuja função é medir o calor específico de determinado líquido de densidade 800 kg/m³. Esse líquido flui pelo aparelho com uma vazão constante de 3 L/min, entra à temperatura θ₁ = 25 ºC e sai à temperatura θ₂ = 30 ºC, depois de ter sido aquecido por um aquecedor de potência constante de 320 W. Considere que todo calor fornecido pelo aquecedor seja absorvido pelo líquido.',
    figures: fig(13, 'Calorímetro de fluxo com entrada e saída de líquido a 3 L/min, termômetros θ₁ e θ₂ e aquecedor elétrico de 320 W'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a energia térmica, em J, dissipada pelo aquecedor, necessária para aquecer 6 L do líquido.' },
      { letter: 'b', prompt: 'Determine o calor específico do líquido, em J/(kg·ºC).' },
    ],
    modelAnswer: [
      'Item a: 6 L passam em 6/3 = 2 min = 120 s. Q = P·Δt = 320 × 120 = 38.400 J.',
      'Item b: massa de 6 L: 800 × 6 × 10⁻³ = 4,8 kg. c = Q/(m·Δθ) = 38.400/(4,8 × 5) = 1.600 J/(kg·ºC).',
    ],
    suggestedMinutes: 8,
  },
  {
    ...base, id: 'disc_unifesp_2019_q14', topicId: 'fis_optica_geometrica', subject: 'Física',
    topic: 'Lente convergente: altura e comprimento da imagem',
    prompt: 'Um caminhão de 2 m de altura e 6 m de comprimento está parado a 15 m de uma lente esférica delgada de distância focal igual a 3 m. Na figura, fora de escala, estão representados o caminhão, a lente e a imagem do caminhão conjugada pela lente. A frente do caminhão está voltada para a lente e é dela que se medem os 15 m. Considerando válidas as condições de nitidez de Gauss, calcule, em m:',
    figures: fig(14, 'Caminhão de 6 m de comprimento e 2 m de altura a 15 m de uma lente convergente e sua imagem invertida, de altura y e comprimento x'),
    subItems: [
      { letter: 'a', prompt: 'a altura (y) da imagem da frente do caminhão.' },
      { letter: 'b', prompt: 'o comprimento (x) da imagem do caminhão.' },
    ],
    modelAnswer: [
      'Item a: frente: p = 15 m. 1/3 = 1/15 + 1/p′, logo p′ = 3,75 m. Aumento em módulo: 3,75/15 = 1/4. y = 2/4 = 0,5 m (imagem invertida).',
      'Item b: traseira: p = 15 + 6 = 21 m. 1/3 = 1/21 + 1/p′, logo p′ = 3,5 m. x = 3,75 – 3,5 = 0,25 m.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2019_q15', topicId: 'fis_circuitos', subject: 'Física',
    topic: 'Fios de teia de aranha: resistência e potência',
    prompt: 'Algumas espécies de aranha tecem teias com fios de seda seca revestidos com uma solução que os deixa higroscópicos, ou seja, capazes de absorver a umidade do ar, tornando-os bons condutores elétricos. Para estudar as propriedades elétricas desses fios, um pesquisador tinha disponíveis dois deles (fio A e fio B), idênticos, e ambos originalmente com 5 mm de comprimento. Um desses fios (fio A) foi lentamente esticado até que dobrasse de comprimento, tendo sua espessura diminuída. A resistência elétrica desses dois fios, em função de seu comprimento, está registrada na tabela. Comprimento (mm); resistência (10⁹ Ω): 5; 9 | 7; 19 | 9; 41 | 10; 63.',
    figures: fig(15, 'Fio A, de 10 mm, em série com o fio B, de 5 mm e mais grosso, submetidos a 9 V'),
    subItems: [
      { letter: 'a', prompt: 'Considerando que a condutividade desses fios se deva apenas ao revestimento aquoso de espessura uniforme ao longo de seus comprimentos e que a resistividade desses revestimentos seja constante, qual o valor da relação S₁/S₂, sendo S₁ e S₂ as áreas das secções transversais desse revestimento quando o fio A mede 5 mm e 10 mm, respectivamente?' },
      { letter: 'b', prompt: 'Em seguida, o fio A esticado e com 10 mm de comprimento foi associado em série com o fio B, com seu comprimento original de 5 mm. Essa associação foi submetida a uma diferença de potencial constante de 9 V, conforme a figura. Calcule a potência dissipada, em watts, por essa associação.' },
    ],
    modelAnswer: [
      'Item a: R = ρL/S, logo S = ρL/R. S₁/S₂ = (L₁/R₁) × (R₂/L₂) = (5/9) × (63/10) = 3,5.',
      'Item b: em série: R = (63 + 9) × 10⁹ = 7,2 × 10¹⁰ Ω. P = U²/R = 81/(7,2 × 10¹⁰) = 1,125 × 10⁻⁹ W.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q16', topicId: 'mat_funcoes', subject: 'Matemática',
    topic: 'Pegada e número do calçado: função afim e região no plano',
    prompt: 'Em investigações forenses é possível calcular o número (n) do calçado de uma pessoa a partir do comprimento (c) da sua pegada, em centímetros, encontrada na cena da investigação. A fórmula utilizada pelos peritos é n = (5c + 28)/4. Uma pegada, de comprimento 272 mm, foi encontrada na cena de um crime.',
    subItems: [
      { letter: 'a', prompt: 'Calcule o número do calçado correspondente a essa pegada.' },
      { letter: 'b', prompt: 'Em outra cena criminal, peritos identificaram uma pegada correspondendo aos números de calçados de 38 a 40. Testemunhas disseram que a altura (h) da pessoa que deixou a pegada era de 1,60 m a 1,70 m. Represente, em um gráfico, todos os pares ordenados (c, h) dos possíveis suspeitos desse crime. Considere c, n e h como variáveis reais contínuas na representação gráfica de (c, h). Se responder por texto, descreva a região e seus vértices.' },
    ],
    modelAnswer: [
      'Item a: c = 27,2 cm. n = (5 × 27,2 + 28)/4 = 164/4 = 41.',
      'Item b: c = (4n – 28)/5. n = 38 dá c = 24,8 cm; n = 40 dá c = 26,4 cm. A região é um retângulo cheio, com o contorno incluído: 24,8 ≤ c ≤ 26,4 no eixo horizontal e 1,60 ≤ h ≤ 1,70 no vertical. Vértices: (24,8; 1,60), (26,4; 1,60), (26,4; 1,70) e (24,8; 1,70).',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2019_q17', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Jogo em rodadas: fatores sucessivos e logaritmo',
    prompt: 'Em um jogo disputado em várias rodadas consecutivas, um jogador ganhou metade do dinheiro que tinha a cada rodada ímpar e perdeu metade do dinheiro que tinha a cada rodada par. Tabela para o item b (x; valor aproximado de 10ˣ): 1,5; 32 | 1,55; 35 | 1,6; 40 | 1,65; 45 | 1,7; 50 | 1,75; 56 | 1,8; 63 | 1,85; 71.',
    subItems: [
      { letter: 'a', prompt: 'Sabendo que o jogador saiu do jogo ao término da 4ª rodada com R$ 202,50, calcule com quanto dinheiro ele entrou na 1ª rodada do jogo.' },
      { letter: 'b', prompt: 'Suponha que o jogador tenha entrado na 1ª rodada do jogo com R$ 1.000,00, terminando, portanto, essa rodada com R$ 1.500,00, e que tenha saído do jogo ao término da 20ª rodada. Utilizando log 2 = 0,301, log 3 = 0,477 e os dados da tabela, calcule com quanto dinheiro, aproximadamente, ele saiu do jogo.' },
    ],
    modelAnswer: [
      'Item a: rodada ímpar multiplica por 3/2; par, por 1/2. Cada par de rodadas multiplica por 3/4. Em 4 rodadas: x·(3/4)² = 202,50, logo x = 202,50 × 16/9 = R$ 360,00.',
      'Item b: 20 rodadas são 10 pares: V = 1.000 × (3/4)¹⁰. log V = 3 + 10(0,477 – 2 × 0,301) = 3 – 1,25 = 1,75. Pela tabela, V ≈ R$ 56,00.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2019_q18', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Trapézio, triângulo e circunferência inscrita',
    prompt: 'A figura representa um trapézio retângulo UNFE de altura UE e uma circunferência de centro P inscrita no triângulo SNF, com S pertencente à UE. Sabe-se que SI é perpendicular a NF, que I é o ponto médio de NF e que UN = 8 cm, EF = 6 cm e ES = 8 cm. A região em verde é a parte do triângulo SNF que fica fora do círculo.',
    figures: fig(18, 'Trapézio UNFE com o triângulo SNF, a circunferência inscrita de centro P e a região do triângulo fora do círculo em verde'),
    subItems: [
      { letter: 'a', prompt: 'Calcule NS e a área do trapézio UNFE.' },
      { letter: 'b', prompt: 'Calcule a área da região destacada em verde na figura.' },
    ],
    modelAnswer: [
      'Item a: SI é altura e mediana, então o triângulo SNF é isósceles: NS = FS. No triângulo SEF: FS = √(8² + 6²) = 10 cm, e NS = 10 cm. US = √(10² – 8²) = 6 cm. Altura UE = 6 + 8 = 14 cm. Área: (8 + 6) × 14/2 = 98 cm².',
      'Item b: NF² = 14² + (8 – 6)² = 200 = 10² + 10²: SNF é retângulo em S, com área 10 × 10/2 = 50 cm² e NF = 10√2 cm. Raio: r = (10 + 10 – 10√2)/2 = 10 – 5√2 cm. r² = 150 – 100√2. Área verde: 50 – π(150 – 100√2) = 50[1 – π(3 – 2√2)] ≈ 23 cm².',
    ],
    suggestedMinutes: 16,
  },
  {
    ...base, id: 'disc_unifesp_2019_q19', topicId: 'mat_dados_probabilidade', subject: 'Matemática',
    topic: 'Três dados diferentes: soma múltipla de 3',
    prompt: 'Considere três dados, A, B e C. O dado A é convencional, o dado B tem duas faces numeradas com 2 e quatro faces numeradas com 6, e o dado C possui as seis faces numeradas com 5. As faces de cada dado são equiprováveis.',
    subItems: [
      { letter: 'a', prompt: 'Calcule a probabilidade de que a soma dos números obtidos em um lançamento dos três dados seja múltiplo de 3.' },
      { letter: 'b', prompt: 'Considere que dois dos três dados sejam sorteados ao acaso e que, em seguida, os dados sorteados sejam lançados ao acaso. Qual a probabilidade de que a soma dos números obtidos no lançamento seja um múltiplo de três?' },
    ],
    modelAnswer: [
      'Item a: C dá sempre 5. Se B = 2 (probabilidade 1/3), A + 7 é múltiplo de 3 com A = 2 ou 5: 2/6. Se B = 6 (2/3), A + 11 é múltiplo de 3 com A = 1 ou 4: 2/6. P = (1/3)(1/3) + (2/3)(1/3) = 1/3.',
      'Item b: cada par sai com probabilidade 1/3. A e B: com B = 2, A = 1 ou 4; com B = 6, A = 3 ou 6: 1/3. A e C: A + 5, com A = 1 ou 4: 1/3. B e C: 7 ou 11, nunca múltiplo de 3: 0. P = (1/3)(1/3 + 1/3 + 0) = 2/9.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2019_q20', topicId: 'mat_trigonometria', subject: 'Matemática',
    topic: 'Rampa de acessibilidade: inclinação e Pitágoras',
    prompt: 'De acordo com a norma brasileira de regulamentação de acessibilidade, o rebaixamento de calçadas para travessia de pedestres deve ter inclinação constante e não superior a 8,33% (1:12) em relação à horizontal. Observe o seguinte projeto de rebaixamento de uma calçada cuja guia tem altura BC = 10 cm. Na figura, AB está sobre a calçada, na horizontal, BC é vertical e AC é a rampa.',
    figures: fig(20, 'Calçada rebaixada com o triângulo ABC: AB na horizontal, BC na vertical da guia e AC ao longo da rampa'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a medida de AB na situação limite da regulamentação.' },
      { letter: 'b', prompt: 'Calcule o comprimento de AC na situação em que a inclinação da rampa é de 5%. Deixe a resposta final com raiz quadrada.' },
    ],
    modelAnswer: [
      'Item a: a inclinação é BC/AB. No limite, 10/AB = 1/12, e AB = 120 cm.',
      'Item b: 10/AB = 5/100, e AB = 200 cm. Por Pitágoras, AC = √(200² + 10²) = √40.100 = 10√401 cm.',
    ],
    suggestedMinutes: 8,
  },
];

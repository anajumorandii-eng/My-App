// Unifesp 2022, 2º dia (UFSP2101): as 20 discursivas do caderno oficial, com
// respostas-modelo escritas e calculadas do zero.

import type { DiscursiveQuestion } from '../types';
import { mediaUrl } from '../lib/mediaBase';

const SRC = 'https://www.curso-objetivo.br/vestibular/resolucao-comentada/unifesp/2022/2dia/unifesp2022_2dia_prova.pdf';
const fig = (n: number, alt: string) => [{ url: mediaUrl(`/question-media/discursivas/unifesp-2022/q${String(n).padStart(2, '0')}.webp`), alt }];
const base = { board: 'Unifesp', year: 2022, sourceUrl: SRC } as const;

export const unifesp2022Discursive: DiscursiveQuestion[] = [
  {
    ...base, id: 'disc_unifesp_2022_q01', topicId: 'bio_zoologia', subject: 'Biologia',
    topic: 'Wuchereria bancrofti: transmissão e endossimbiose',
    prompt: 'Em 1866, o médico Otto Edward Henry Wucherer (1820-1873), nascido em Portugal e formado na Alemanha, descobriu numerosas microfilárias do parasito hoje conhecido como Wuchereria bancrofti em pacientes com hematúria e quilúria na Bahia, nordeste do Brasil. O parasito é amplamente distribuído na África subsaariana e, até recentemente, encontrado também em focos urbanos no Brasil, especialmente na costa do Nordeste. O tratamento da doença causada pelo W. bancrofti geralmente é feito com alguns anti-helmínticos e, também, com alguns antibióticos. (Marcelo Urbano Ferreira. Parasitologia contemporânea, 2021. Adaptado.)',
    subItems: [
      { letter: 'a', prompt: 'Qual é o hospedeiro definitivo do W. bancrofti? Na natureza, qual a principal forma de transmissão da doença causada pelo W. bancrofti aos seres humanos?' },
      { letter: 'b', prompt: 'Os antibióticos têm a função de eliminar alguns microrganismos endossimbióticos presentes no W. bancrofti. Cite o tipo de interação ecológica interespecífica que há entre esse parasito e os tais microrganismos endossimbióticos. Por que o uso de antibióticos auxilia no tratamento da parasitose causada pelo W. bancrofti?' },
    ],
    modelAnswer: [
      'Item a: o ser humano, em cujos vasos linfáticos os vermes adultos se reproduzem sexuadamente. A filariose (elefantíase) é transmitida pela picada da fêmea do mosquito Culex (pernilongo) infectada, que deixa larvas do verme na pele.',
      'Item b: mutualismo: verme e bactérias dependem um do outro e os dois se beneficiam. O antibiótico mata as bactérias de que o verme precisa para se desenvolver e se reproduzir: sem elas, ele se enfraquece, deixa de produzir microfilárias e pode morrer.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2022_q02', topicId: 'bio_fisio_animal', subject: 'Biologia',
    topic: 'Enzimas digestivas de suínos antes e depois do desmame',
    prompt: 'Um experimento analisou a variação na concentração das enzimas digestivas em suínos saudáveis, desde o nascimento até a sétima semana de vida desses animais. Após o desmame, que ocorre por volta da terceira semana depois do nascimento, os animais passaram a consumir uma ração rica em grãos, como milho, soja e outros nutrientes. A seguir são apresentados três gráficos, dos quais apenas um apresenta a correta variação da concentração das enzimas digestivas observada durante o experimento. Gráfico 1: a lactase sobe até a 5ª semana e fica alta; amilase e protease caem depois da 3ª. Gráfico 2: a amilase é constante; a lactase cai após a 3ª semana; a protease sobe até a 3ª e depois cai. Gráfico 3: a lactase cai muito após a 3ª semana; amilase, lipase e protease sobem.',
    figures: fig(2, 'Três gráficos da concentração de lactase, lipase, protease e amilase em suínos da 1ª à 7ª semana'),
    subItems: [
      { letter: 'a', prompt: 'Qual gráfico ilustra a variação da concentração das enzimas que ocorreu nos suínos que passaram do desmame para o consumo de ração? Justifique sua resposta utilizando um dado do gráfico.' },
      { letter: 'b', prompt: 'Que órgão do suíno adulto contém todas as enzimas atuando simultaneamente? Qual dessas enzimas possibilita, após as hidrólises, o aumento de dissacarídeos nos suínos adultos?' },
    ],
    modelAnswer: [
      'Item a: o gráfico 3. Depois da 3ª semana a lactase cai, porque o animal deixa de receber a lactose do leite, e a amilase aumenta, porque a ração de grãos é rica em amido. A protease e a lipase também sobem, com as proteínas e os lipídios da ração.',
      'Item b: o intestino delgado, que recebe a amilase, a lipase e as proteases do suco pancreático e tem a lactase em sua mucosa. A amilase: ela hidrolisa o amido e produz maltose, um dissacarídeo.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2022_q03', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Espermatogênese, meiose e fertilização in vitro',
    prompt: 'Na fertilização in vitro, o procedimento mais comum é o ovócito II ser colocado em contato com os espermatozoides para que a fertilização ocorra espontaneamente. Em casos específicos, pode ser feita a injeção intracitoplasmática, quando um espermatozoide é artificialmente introduzido no citoplasma do gameta feminino. Quando um homem não produz espermatozoides viáveis, pode ser feita a injeção de uma espermátide no citoplasma do ovócito II, mas não a injeção de um espermatócito II. A figura representa, de forma simplificada, a espermatogênese humana: um espermatócito I (2n) sofre a meiose I e origina dois espermatócitos II (n), que sofrem a meiose II e originam quatro espermátides (n), que se diferenciam em espermatozoides.',
    figures: fig(3, 'Esquema da espermatogênese: espermatócito I, meiose I, espermatócitos II, meiose II, espermátides e espermatozoides'),
    subItems: [
      { letter: 'a', prompt: 'Em qual gônada ocorre a espermatogênese humana? Em qual fase da meiose I diferenciam-se os gametas que terão o cromossomo X dos que terão o cromossomo Y?' },
      { letter: 'b', prompt: 'Por que, na fertilização in vitro, a injeção intracitoplasmática não pode ser feita com um espermatócito II? Que tipo de mutação numérica teria um embrião inviável que resultasse de uma fertilização entre um espermatócito II e um ovócito II com 23 cromossomos?' },
    ],
    modelAnswer: [
      'Item a: nos testículos. Na anáfase I, quando os cromossomos homólogos se separam: X vai para um polo e Y para o outro.',
      'Item b: o espermatócito II ainda não fez a meiose II: tem 23 cromossomos duplicados, com duas cromátides cada um, e o dobro do DNA de um gameta. Quando essas cromátides se separassem, dariam 46 cromossomos, que se somariam aos 23 do ovócito: 69 cromossomos (3n). É uma euploidia, do tipo triploidia.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2022_q04', topicId: 'bio_genetica', subject: 'Biologia',
    topic: 'Frutos: segregação independente, ligação gênica e permutação',
    prompt: 'Determinada espécie vegetal apresenta dois pares de genes, dos quais o alelo A determina a formação de um fruto redondo e o alelo a determina um fruto alongado. Já o alelo B determina a cor vermelha do fruto e o alelo b determina a cor branca. Uma planta duplo-heterozigota foi cruzada com uma planta duplo-recessiva, o que resultou numa descendência de 1/4 de plantas com frutos redondos e vermelhos, 1/4 de plantas com frutos redondos e brancos, 1/4 de plantas com frutos alongados e vermelhos e 1/4 de plantas com frutos alongados e brancos.',
    subItems: [
      { letter: 'a', prompt: 'Qual o genótipo da planta descendente que produziu frutos redondos e brancos? De acordo com os dados do texto, com qual lei de Mendel as proporções fenotípicas estão relacionadas?' },
      { letter: 'b', prompt: 'Caso os dois alelos dominantes estivessem em um mesmo cromossomo e os alelos recessivos estivessem no cromossomo homólogo, e não ocorresse permutação, qual seria o resultado fenotípico esperado na descendência das plantas utilizadas no cruzamento? Caso tivesse ocorrido uma permutação, que resultados fenotípicos observados na descendência poderiam evidenciar tal fenômeno?' },
    ],
    modelAnswer: [
      'Item a: Aabb: recebeu ab da planta duplo-recessiva e Ab da outra. A proporção 1:1:1:1 no cruzamento-teste corresponde à 2ª lei de Mendel, da segregação independente.',
      'Item b: com AB/ab e sem permutação, só se formam gametas AB e ab: 1/2 de plantas com frutos redondos e vermelhos e 1/2 com frutos alongados e brancos. A permutação seria evidenciada pelos recombinantes, redondos e brancos (Aabb) e alongados e vermelhos (aaBb), em geral em proporção menor que a dos parentais.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2022_q05', topicId: 'bio_ecologia', subject: 'Biologia',
    topic: 'Comunicação entre plantas: controle, taninos e ambiente',
    prompt: 'Um experimento foi realizado para verificar se as plantas podem comunicar-se por meio de substâncias voláteis. Foram utilizadas plantas da mesma espécie, das quais três tiveram duas folhas danificadas, simulando uma ação de herbívoros, enquanto as demais plantas ficaram intactas. As plantas com as folhas danificadas ficaram em uma câmara próxima das plantas que estavam intactas. Em outra câmara ficaram outras plantas, que constituíram o grupo de controle, ao lado de uma câmara vazia. O gráfico ilustra a produção de taninos, substâncias de proteção contra os herbívoros, encontrada nas folhas das plantas analisadas, em % equivalente de ácido tânico por grama de folha seca: grupo de controle, cerca de 1,8; plantas danificadas, cerca de 4; grupo experimental (intactas, próximas das danificadas), cerca de 2,6. (James Morris et al. Biology: how life works, 2013. Adaptado.)',
    figures: fig(5, 'Esquema das câmaras com fluxo de ar e gráfico de barras dos taninos nas plantas de controle, danificadas e experimentais'),
    subItems: [
      { letter: 'a', prompt: 'De acordo com os dados representados no gráfico, os resultados obtidos referendam ou refutam a hipótese testada no experimento? Justifique sua resposta, de acordo com uma informação apresentada no gráfico.' },
      { letter: 'b', prompt: 'Explique se a quantidade de tanino produzido pelas folhas dessas plantas é determinada pelo ambiente, pela constituição genética da planta ou por ambos os fatores.' },
    ],
    modelAnswer: [
      'Item a: referendam. As plantas do grupo experimental, sem danos, produziram mais taninos (cerca de 2,6) que as do controle, também sem danos (cerca de 1,8). A diferença entre os grupos é o ar vindo das plantas danificadas, o que indica que substâncias voláteis levaram o sinal.',
      'Item b: por ambos. A planta só produz tanino porque tem genes que codificam as enzimas dessa via, mas a quantidade varia com o ambiente: plantas da mesma espécie produziram mais quando sofreram danos ou receberam o sinal das vizinhas.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2022_q06', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Etanol e salmoura: substância pura, destilação e pressão de vapor',
    prompt: 'Considere os seguintes materiais líquidos: etanol anidro, etanol hidratado a 70% em massa e salmoura concentrada sem corpo de fundo.',
    subItems: [
      { letter: 'a', prompt: 'Cite, entre os materiais líquidos apresentados, qual é considerado uma substância pura. Qual desses materiais líquidos pode ter seus componentes separados por destilação simples?' },
      { letter: 'b', prompt: 'Três tiras idênticas de papel absorvente foram igualmente embebidas com esses materiais líquidos, um em cada tira, e todos à mesma temperatura. Em seguida, essas tiras foram expostas ao ar até a secagem completa. Qual tira deve ter sido a última a secar completamente? Justifique sua resposta, considerando as diferenças entre pressões de vapor dos líquidos.' },
    ],
    modelAnswer: [
      'Item a: substância pura: etanol anidro. Destilação simples: a salmoura, em que a água evapora e o sal, não volátil, fica no balão. No etanol hidratado os dois componentes são voláteis e formam mistura azeotrópica.',
      'Item b: a tira com salmoura. Quanto menor a pressão de vapor, mais lenta a evaporação. A água tem pressão de vapor menor que a do etanol, e o sal dissolvido a reduz ainda mais (efeito tonoscópico): a salmoura tem a menor das três.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2022_q07', topicId: 'qui_estequiometria', subject: 'Química',
    topic: 'Ácido nítrico: redutor, volume de O₂ e energia',
    prompt: 'O ácido nítrico (HNO₃) é um dos produtos mais importantes da indústria química, por ser matéria-prima fundamental para a obtenção de diversos produtos, desde medicamentos até explosivos. A produção desse ácido se dá a partir da amônia, por meio de um processo em etapas cuja reação global é representada por: NH₃(g) + 2 O₂(g) → HNO₃(aq) + H₂O(l), ΔH = –434 kJ/mol de HNO₃. Massas molares (g/mol): H = 1; N = 14; O = 16.',
    subItems: [
      { letter: 'a', prompt: 'Qual reagente atua como redutor no processo de produção do ácido nítrico? Justifique sua resposta, com base na variação dos números de oxidação.' },
      { letter: 'b', prompt: 'Admitindo rendimento de 100% e sabendo que o volume molar de gás medido nas CATP (condições ambientais de temperatura e pressão) é igual a 25 L/mol, calcule o volume de O₂(g), medido nessas condições, necessário para produzir 6,3 toneladas de HNO₃. Calcule a quantidade de energia, em kJ, envolvida nessa reação.' },
    ],
    modelAnswer: [
      'Item a: a amônia, NH₃. O nitrogênio passa de –3 no NH₃ a +5 no HNO₃: perde elétrons, oxida-se, e por isso o NH₃ é o redutor. O oxigênio passa de 0 a –2.',
      'Item b: 6,3 × 10⁶ g/63 g/mol = 1,0 × 10⁵ mol de HNO₃. O₂: 2 × 10⁵ mol × 25 L/mol = 5 × 10⁶ L (5.000 m³). Energia: 1,0 × 10⁵ × 434 = 4,34 × 10⁷ kJ, liberados, porque ΔH é negativo.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2022_q08', topicId: 'qui_inorganica', subject: 'Química',
    topic: 'Azul de bromotimol: gases, pH e polaridade',
    prompt: 'O azul de bromotimol muda de cor no intervalo de pH entre 6,0 e 7,6: é amarelo abaixo de 6,0, verde em torno de 7 e azul acima de 7,6. (http://qnint.sbq.org.br) Em três frascos rotulados de 1 a 3, contendo, cada um, água destilada e solução do indicador azul de bromotimol, foram borbulhados, não necessariamente nessa ordem, os gases dióxido de carbono, metano e amônia, um em cada frasco. Resultados: frasco 1, azul; frasco 2, verde; frasco 3, amarelo.',
    figures: fig(8, 'Escala de cores do azul de bromotimol de pH 0 a 14 e três frascos: 1 azul, 2 verde e 3 amarelo'),
    subItems: [
      { letter: 'a', prompt: 'Identifique o gás que foi borbulhado em cada um dos frascos, 1, 2 e 3.' },
      { letter: 'b', prompt: 'Escreva a fórmula estrutural do gás borbulhado cujas moléculas apresentam geometria linear. Identifique qual dos três gases é constituído por moléculas polares.' },
    ],
    modelAnswer: [
      'Item a: frasco 1: amônia (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, meio básico, azul). Frasco 2: metano, que não reage com a água e deixa o meio praticamente neutro, verde. Frasco 3: dióxido de carbono (CO₂ + H₂O ⇌ H⁺ + HCO₃⁻, meio ácido, amarelo).',
      'Item b: O=C=O (CO₂). Moléculas polares: amônia, de geometria piramidal e com par de elétrons não ligante no nitrogênio. CO₂ (linear) e CH₄ (tetraédrico) são apolares pela simetria.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2022_q09', topicId: 'qui_solucoes', subject: 'Química',
    topic: 'Sacarose: solubilidade, molalidade e condutividade',
    prompt: 'Analise o quadro que fornece informações sobre a sacarose, o açúcar de cana. Massa molar: 342 g/mol. Solubilidade em água a 20 ºC: ≈ 2,0 g de sacarose/mL de água. Condutibilidade elétrica das soluções aquosas: muito baixa, praticamente igual à da água pura. A fórmula estrutural, na figura, mostra vários grupos –OH. Considere a densidade da água igual a 1,0 g/mL.',
    figures: fig(9, 'Quadro com a fórmula estrutural da sacarose, massa molar, solubilidade e condutibilidade elétrica'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a concentração de uma solução aquosa saturada de sacarose a 20 ºC, em g/L de solvente e em mol/kg de solvente.' },
      { letter: 'b', prompt: 'Justifique a alta solubilidade da sacarose em água e a baixa condutibilidade elétrica de suas soluções aquosas.' },
    ],
    modelAnswer: [
      'Item a: 2,0 g/mL = 2.000 g por litro de água. Um litro de água tem 1 kg: 2.000/342 ≈ 5,8 mol/kg.',
      'Item b: a molécula de sacarose tem muitos grupos –OH, que fazem ligações de hidrogênio com a água: daí a alta solubilidade. É um composto molecular que não se ioniza nem se dissocia em água: a solução não tem íons livres além dos da própria água, e quase não conduz corrente.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2022_q10', topicId: 'qui_organica_reacoes', subject: 'Química',
    topic: 'Benzocaína e PABA: funções e esterificação',
    prompt: 'As fórmulas representam as estruturas moleculares da benzocaína, substância empregada como anestésico local, e do ácido para-aminobenzóico (PABA), uma das vitaminas do complexo B. Na benzocaína, o anel benzênico tem um grupo –NH₂ e, na posição para, um grupo –COO–CH₂–CH₃. No PABA, o anel tem um grupo –NH₂ e, na posição para, um grupo –COOH.',
    figures: fig(10, 'Fórmulas estruturais da benzocaína e do ácido para-aminobenzóico (PABA)'),
    subItems: [
      { letter: 'a', prompt: 'Escreva o nome da função orgânica nitrogenada presente nas duas substâncias e o nome da função orgânica oxigenada presente no PABA.' },
      { letter: 'b', prompt: 'A benzocaína é obtida a partir da reação: PABA + reagente X → benzocaína + produto Y. Escreva a fórmula estrutural do reagente X, mostrando todas as ligações entre os átomos, e apresente a fórmula molecular do produto Y.' },
    ],
    modelAnswer: [
      'Item a: amina (–NH₂ ligado ao anel) nas duas. No PABA, ácido carboxílico (–COOH).',
      'Item b: é uma esterificação: ácido carboxílico + álcool → éster + água. X é o etanol, CH₃–CH₂–OH: um carbono ligado a três H e ao outro carbono; este ligado a dois H e ao O; o O ligado a H. Y é H₂O.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2022_q11', topicId: 'fis_dinamica_impulsiva', subject: 'Física',
    topic: 'Avião na área de escape: frenagem, força e impulso',
    prompt: 'Nas duas extremidades da pista de pouso e decolagem de alguns aeroportos há áreas de escape, cujo objetivo é reter os aviões caso eles não consigam parar até o final da pista. A superfície dessas áreas de escape é composta por um material que se deforma devido ao peso da aeronave, de modo a dificultar o seu deslocamento. Considere que um avião chegou à área de escape com velocidade de 54 km/h, percorrendo uma trajetória retilínea, com aceleração média de 5,0 m/s² em sentido contrário ao da velocidade, e que parou após um intervalo de tempo igual a 3,0 s.',
    subItems: [
      { letter: 'a', prompt: 'Converta a velocidade inicial do avião para m/s e determine a distância, em metros, que ele percorreu na área de escape.' },
      { letter: 'b', prompt: 'Suponha que a massa desse avião seja 2,4 × 10⁴ kg e que apenas as forças de resistência atuem sobre ele durante a frenagem. Calcule, em newtons, a intensidade média da resultante das forças de resistência que atuaram sobre o avião durante a sua frenagem na área de escape. Determine a intensidade média do impulso, em N·s, aplicado por essa resultante sobre o avião.' },
    ],
    modelAnswer: [
      'Item a: 54/3,6 = 15 m/s. Com aceleração constante até parar: d = (15 + 0)/2 × 3,0 = 22,5 m.',
      'Item b: F = m·a = 2,4 × 10⁴ × 5,0 = 1,2 × 10⁵ N. Impulso: I = F·Δt = 1,2 × 10⁵ × 3,0 = 3,6 × 10⁵ N·s, igual à variação da quantidade de movimento, 2,4 × 10⁴ × 15.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2022_q12', topicId: 'fis_energia', subject: 'Física',
    topic: 'Voo suborbital: energia mecânica e trabalho',
    prompt: 'Uma das empresas norte-americanas que levou turistas em voo suborbital em 2021 utiliza uma cápsula, onde acomoda os passageiros, acoplada a um propulsor. Após o lançamento, quando o conjunto atinge a altura de 75 km e velocidade de 1.000 m/s, a cápsula se desprende do propulsor e continua sua trajetória até a altura aproximada de 105 km. Em seguida, a cápsula retorna à superfície, amparada por paraquedas. (aretestemfoundation.org. Adaptado.) Considerando a aceleração da gravidade constante e igual a 10 m/s² e a massa da cápsula igual a 4,0 × 10³ kg, calcule:',
    figures: fig(12, 'Etapas do voo suborbital: lançamento, separação, voo livre da cápsula, pouso do propulsor e pouso da cápsula com paraquedas'),
    subItems: [
      { letter: 'a', prompt: 'a energia cinética e a energia mecânica total da cápsula, em relação ao solo, no instante em que ocorre a sua separação do propulsor, ambas em joules.' },
      { letter: 'b', prompt: 'o trabalho realizado pelo peso da cápsula, em joules, entre o momento em que ela se desprende do propulsor até o momento em que ela atinge o ponto mais alto da trajetória. Determine o trabalho realizado pelas forças de resistência que atuaram sobre a cápsula, em joules, desde a altura máxima até o seu pouso, desprezando a energia cinética da cápsula na altura máxima e no instante do pouso.' },
    ],
    modelAnswer: [
      'Item a: Ec = 4,0 × 10³ × (10³)²/2 = 2,0 × 10⁹ J. Ep = 4,0 × 10³ × 10 × 75 × 10³ = 3,0 × 10⁹ J. Energia mecânica: 5,0 × 10⁹ J.',
      'Item b: a cápsula sobe 30 km, contra o peso: W = –4,0 × 10⁴ × 30 × 10³ = –1,2 × 10⁹ J. Na descida, a energia cinética é desprezível no início e no fim, então a soma dos trabalhos é zero: o peso realiza +4,0 × 10⁴ × 105 × 10³ = +4,2 × 10⁹ J, e as forças de resistência, –4,2 × 10⁹ J.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2022_q13', topicId: 'fis_calorimetria', subject: 'Física',
    topic: 'Glicerina aquecida: calor e dilatação aparente',
    prompt: 'Em um recipiente de vidro de capacidade 250 cm³, são colocados 200 cm³ de glicerina, ambos inicialmente a 20 ºC. Em seguida, esse conjunto é aquecido até 70 ºC.',
    subItems: [
      { letter: 'a', prompt: 'Calcule a massa de glicerina, em gramas, colocada no recipiente e a quantidade de calor, em calorias, absorvida pela glicerina durante o aquecimento, desprezando as perdas de calor e sabendo que a massa específica e o calor específico da glicerina são, respectivamente, 1,26 g/cm³ e 0,60 cal/(g·ºC).' },
      { letter: 'b', prompt: 'Calcule, em cm³, o aumento do volume da glicerina durante o aquecimento e o volume da região do recipiente não ocupada pela glicerina quando o conjunto encontra-se a 70 ºC, considerando que, devido ao aquecimento, o recipiente tenha se dilatado 0,30 cm³ e que o coeficiente de dilatação volumétrica da glicerina seja igual a 5,0 × 10⁻⁴ ºC⁻¹.' },
    ],
    modelAnswer: [
      'Item a: m = 1,26 × 200 = 252 g. Q = m·c·Δθ = 252 × 0,60 × 50 = 7.560 cal.',
      'Item b: ΔV = V₀·γ·Δθ = 200 × 5,0 × 10⁻⁴ × 50 = 5,0 cm³. A 70 ºC: recipiente, 250,3 cm³; glicerina, 205 cm³. Volume livre: 250,3 – 205 = 45,3 cm³.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2022_q14', topicId: 'fis_ondulatoria', subject: 'Física',
    topic: 'Tubo sonoro fechado e nível sonoro',
    prompt: 'A figura 1 mostra um instrumento musical constituído por vários tubos, abertos em uma extremidade e fechados na outra, colocados lado a lado, e a figura 2 mostra a forma da onda sonora estacionária que corresponde à frequência fundamental de vibração desses tubos, com um nó na extremidade fechada e um ventre na aberta. (www.instrumentosnativos.com.br)',
    figures: fig(14, 'Figura 1: flauta de vários tubos. Figura 2: onda estacionária fundamental em um tubo fechado em uma extremidade'),
    subItems: [
      { letter: 'a', prompt: 'Considerando que a velocidade de propagação das ondas sonoras no ar seja 340 m/s e que a frequência fundamental da onda emitida por um dos tubos desse instrumento seja 170 Hz, calcule, em metros, o comprimento de onda dessa onda e o comprimento desse tubo.' },
      { letter: 'b', prompt: 'A intensidade sonora (I) exprime a quantidade média de energia transportada por uma onda sonora (ΔE) através de uma unidade de área (ΔS) perpendicular à direção de propagação da onda, por unidade de tempo (Δt): I = ΔE/(ΔS·Δt). O nível sonoro (β) indica a intensidade do som percebido pelo sistema auditivo humano e é definido, quando medido em dB, como β = 10·log(I/I₀), sendo I₀ = 10⁻¹² W/m². Supondo que a superfície da membrana timpânica de uma pessoa seja perpendicular à direção de propagação das ondas sonoras e tenha área de 6,0 × 10⁻⁵ m², calcule a quantidade de energia, em joules, que atinge essa membrana, em um segundo, quando essa pessoa ouve um som de nível sonoro igual a 60 dB.' },
    ],
    modelAnswer: [
      'Item a: λ = v/f = 340/170 = 2,0 m. No tubo fechado em uma ponta, o modo fundamental tem 1/4 do comprimento de onda: L = 2,0/4 = 0,50 m.',
      'Item b: 60 = 10·log(I/I₀), logo I/I₀ = 10⁶ e I = 10⁻⁶ W/m². ΔE = I·ΔS·Δt = 10⁻⁶ × 6,0 × 10⁻⁵ × 1 = 6,0 × 10⁻¹¹ J.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2022_q15', topicId: 'fis_circuitos', subject: 'Física',
    topic: 'Bateria real com três resistores',
    prompt: 'Um circuito elétrico é composto por uma bateria, de força eletromotriz ε e resistência interna R_i, e por três resistores, R₁, R₂ e R₃, como ilustrado na figura: R₁ está em série com a associação em paralelo de R₂ e R₃, e os terminais da bateria são os pontos A e B. A intensidade da corrente elétrica que se estabelece no resistor R₁ é igual a 0,25 A.',
    figures: fig(15, 'Circuito com bateria de resistência interna R_i entre A e B, R₁ em série com R₂ e R₃ em paralelo'),
    subItems: [
      { letter: 'a', prompt: 'Considerando a resistência elétrica dos resistores R₂ e R₃ respectivamente iguais a 200 Ω e 50 Ω, calcule a diferença de potencial, em volts, entre os terminais do resistor R₃ e determine a intensidade da corrente elétrica, em amperes, que nele se estabelece.' },
      { letter: 'b', prompt: 'Sabendo que a força eletromotriz da bateria é 12,0 V e que a diferença de potencial entre os pontos A e B, indicados na figura, é de 11,9 V, calcule o valor da resistência interna da bateria, em ohms, e determine a potência dissipada na forma de calor, em watts, pela bateria.' },
    ],
    modelAnswer: [
      'Item a: R₂ e R₃ em paralelo: 200 × 50/250 = 40 Ω. A corrente total, 0,25 A, passa por essa associação: U = 40 × 0,25 = 10 V. Em R₃: i = 10/50 = 0,20 A.',
      'Item b: U = ε – R_i·i: 11,9 = 12,0 – 0,25·R_i, logo R_i = 0,4 Ω. Potência dissipada: R_i·i² = 0,4 × 0,25² = 0,025 W.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2022_q16', topicId: 'mat_geometria_plana', subject: 'Matemática',
    topic: 'Cordas paralelas em um círculo',
    prompt: 'A figura representa um círculo de centro C com duas cordas paralelas, PQ e RS, cujas medidas são PQ = 8 cm e RS = 6 cm. As cordas estão em lados opostos do centro. A distância entre C e a corda PQ é igual a d cm.',
    figures: fig(16, 'Círculo de centro C com a corda PQ acima do centro, a uma distância d, e a corda RS abaixo dele'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a área do círculo para o caso em que d = 3 cm.' },
      { letter: 'b', prompt: 'Calcule a medida do raio da circunferência para o caso em que a distância entre PQ e RS seja de 4 cm.' },
    ],
    modelAnswer: [
      'Item a: a perpendicular do centro divide a corda ao meio: r² = 3² + 4² = 25. Área = 25π cm².',
      'Item b: seja d a distância de C a PQ; a de C a RS é 4 – d. r² = d² + 4² = (4 – d)² + 3². Então d² + 16 = 25 – 8d + d², e d = 9/8. r² = 81/64 + 16 = 1.105/64, logo r = √1105/8 ≈ 4,2 cm.',
    ],
    suggestedMinutes: 12,
  },
  {
    ...base, id: 'disc_unifesp_2022_q17', topicId: 'mat_geometria_analitica', subject: 'Matemática',
    topic: 'Retas que formam 30º no plano cartesiano',
    prompt: 'No plano cartesiano de eixos ortogonais, as retas r e s se intersectam no ponto de coordenadas (2, 4) e formam um ângulo de 30º entre si, como indica a figura. Sabe-se, ainda, que a reta s intersecta o eixo x no ponto de coordenadas (–10, 0) e a reta r, mais inclinada que s, intersecta o eixo y no ponto de coordenadas (0, n).',
    figures: fig(17, 'Retas r e s que se cruzam em (2, 4) e formam 30º; s passa por (–10, 0) e r passa por (0, n)'),
    subItems: [
      { letter: 'a', prompt: 'Determine a equação da reta s.' },
      { letter: 'b', prompt: 'Determine o valor numérico de n.' },
    ],
    modelAnswer: [
      'Item a: coeficiente angular: (4 – 0)/(2 + 10) = 1/3. y = (x + 10)/3, ou x – 3y + 10 = 0.',
      'Item b: r forma com o eixo x o ângulo α + 30º, com tg α = 1/3 e tg 30º = √3/3. tg(α + 30º) = (1/3 + √3/3)/(1 – √3/9) = (6 + 5√3)/13. Como r passa por (2, 4): n = 4 – 2·(6 + 5√3)/13 = (40 – 10√3)/13 ≈ 1,74.',
    ],
    suggestedMinutes: 14,
  },
  {
    ...base, id: 'disc_unifesp_2022_q18', topicId: 'mat_combinatoria', subject: 'Matemática',
    topic: 'Preço da gasolina: porcentagem e contagem com moedas',
    prompt: 'Considere que, na primeira semana de setembro de 2021, o preço médio do litro da gasolina para o consumidor era de R$ 6,00. O infográfico mostra a composição desse preço médio, segundo informações oficiais da Petrobrás. Foram omitidos dois números, representados no infográfico por X e Y. Realização da Petrobrás: 33,8%, R$ 2,028. Custo do etanol (a gasolina comum tem 27% de etanol em volume): 17,2%, R$ X. Distribuição e revenda: 9,8%, R$ 0,588. Tributos federais: Y%, R$ 0,684. Tributos estaduais (ICMS): R$ 1,668. O infográfico traz 27 moedas: 4 de R$ 1, 3 de 50 centavos, 2 de 10 centavos, 3 de 5 centavos e 15 de 1 centavo. (www.nexojornal.com.br. Adaptado.)',
    figures: fig(18, 'Infográfico da composição do preço da gasolina, com 27 moedas distribuídas entre Petrobrás, etanol, distribuição, tributos federais e ICMS'),
    subItems: [
      { letter: 'a', prompt: 'Calcule o valor de X com três casas decimais e o valor de Y com uma casa decimal.' },
      { letter: 'b', prompt: 'Adotando R$ 1,03 como custo do etanol utilizado na composição de 1 litro de gasolina, determine o valor, em R$, do litro de etanol, também com duas casas decimais. De quantas formas diferentes é possível formar um subconjunto do conjunto das 27 moedas com valor monetário total igual ao preço de 1 litro de etanol? Considere que a troca de moedas de mesmo valor não constitui novos subconjuntos.' },
    ],
    modelAnswer: [
      'Item a: X = 17,2% de 6,00 = 1,032. Y = 0,684/6,00 = 0,114 = 11,4.',
      'Item b: um litro de gasolina tem 0,27 L de etanol: 1,03/0,27 ≈ R$ 3,81. Para somar 3,81: com 4 moedas de R$ 1 passa; com 3 de R$ 1 faltam 0,81, e cabe 1 de 50, restando 0,31; com 2 de R$ 1 faltam 1,81, e cabem 3 de 50, restando 0,31. Em outras divisões, as moedas de 10, 5 e 1 somam no máximo 0,50 e não completam. Para 0,31: com duas de 10 restam 0,11 (nenhuma, uma ou duas de 5, e o resto de 1): 3 formas; com uma de 10 restam 0,21 (duas ou três de 5, pois há só 15 de 1): 2 formas; sem moedas de 10, 5 e 1 somam no máximo 0,30: nenhuma. São 5 formas em cada um dos 2 casos: 10 formas.',
    ],
    suggestedMinutes: 18,
  },
  {
    ...base, id: 'disc_unifesp_2022_q19', topicId: 'mat_log_exponenciais', subject: 'Matemática',
    topic: 'Queda de cabelo: decaimento exponencial e logaritmo',
    prompt: 'Um estudo de caso acompanhou um homem que tinha 30 anos de vida e possuía inicialmente 100 mil fios de cabelo. Ao longo desse estudo, foi possível observar que, para esse homem, a taxa média de queda de cabelo foi de 4% ao ano.',
    subItems: [
      { letter: 'a', prompt: 'Sendo N o número médio de fios de cabelo desse homem e t o tempo, em anos, decorrido desde os seus 30 anos de idade, determine a função N(t) e utilize-a para calcular o número de fios de cabelo observados nesse homem quando ele completou 31 anos de vida.' },
      { letter: 'b', prompt: 'Decorrido certo número de anos após os 30 anos de idade desse homem, ele terá a metade dos fios de cabelo que tinha aos 30 anos. Utilizando log₁₀2 = 0,30 e log₁₀3 = 0,48, determine qual será sua idade nessa ocasião.' },
    ],
    modelAnswer: [
      'Item a: a cada ano restam 96%: N(t) = 100.000 × 0,96ᵗ. Aos 31 anos, t = 1: N(1) = 96.000 fios.',
      'Item b: 0,96ᵗ = 1/2, logo t·log 0,96 = –log 2. Como 0,96 = 96/100 = 2⁵ × 3/10²: log 0,96 = 5 × 0,30 + 0,48 – 2 = –0,02. t = 0,30/0,02 = 15 anos. Idade: 30 + 15 = 45 anos.',
    ],
    suggestedMinutes: 10,
  },
  {
    ...base, id: 'disc_unifesp_2022_q20', topicId: 'mat_geometria_espacial', subject: 'Matemática',
    topic: 'Prisma regular triangular: áreas das bases e lateral',
    prompt: 'A figura mostra um prisma reto regular ABCTQP, de bases triangulares ABC e PQT, em que BQ, AP e CT são arestas laterais. Sabe-se que AC = 12 cm, que M é ponto médio de PT e que a medida de BM é igual a 20 cm.',
    figures: fig(20, 'Prisma reto de bases triangulares ABC e PQT, com AC de 12 cm e o segmento BM de 20 cm até o ponto médio de PT'),
    subItems: [
      { letter: 'a', prompt: 'Calcule a soma das áreas das bases do prisma, indicadas em azul na figura.' },
      { letter: 'b', prompt: 'Calcule a área lateral do prisma.' },
    ],
    modelAnswer: [
      'Item a: as bases são triângulos equiláteros de lado 12: cada uma tem área 12²·√3/4 = 36√3 cm². Soma: 72√3 cm².',
      'Item b: QM é altura da base: 12√3/2 = 6√3 cm. O triângulo BQM é retângulo em Q, porque a aresta BQ é perpendicular à base: BQ² = 20² – (6√3)² = 400 – 108 = 292, logo BQ = 2√73 cm. Área lateral: 3 × 12 × 2√73 = 72√73 cm² ≈ 615 cm².',
    ],
    suggestedMinutes: 12,
  },
];
